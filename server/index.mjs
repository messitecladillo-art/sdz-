import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { WebSocketServer } from 'ws';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const IMAGES_DIR = path.join(ROOT, 'images');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const AOI_RADIUS_SQ = 240 * 240;
const WS_BACKPRESSURE_LIMIT = 65536;
const MAX_GZIP_CACHE_BYTES = 165 * 1024 * 1024;
const VALID_TEAMS = new Set(['alpha', 'bravo', 'ffa']);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.bin': 'application/octet-stream',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.webmanifest': 'application/manifest+json',
};

const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.glb', '.bin', '.svg']);

// Async non-blocking Gzip cache with in-flight deduplication (zero event-loop stall on cold website loads!)
const gzipCache = new Map();
const inFlightGzip = new Map();
let gzipCacheBytes = 0;

function getGzippedAsync(filePath, cacheKey) {
  if (gzipCache.has(cacheKey)) return Promise.resolve(gzipCache.get(cacheKey));
  if (inFlightGzip.has(cacheKey)) return inFlightGzip.get(cacheKey);

  const p = fs.promises.readFile(filePath).then(
    (raw) =>
      new Promise((resolve, reject) => {
        zlib.gzip(raw, { level: 5 }, (err, gz) => {
          if (err) { reject(err); return; }
          if (gzipCacheBytes + gz.length <= MAX_GZIP_CACHE_BYTES) {
            gzipCache.set(cacheKey, gz);
            gzipCacheBytes += gz.length;
          }
          resolve(gz);
        });
      })
  ).finally(() => {
    inFlightGzip.delete(cacheKey);
  });
  inFlightGzip.set(cacheKey, p);
  return p;
}

function resolveStaticPath(urlPath) {
  let clean;
  try { clean = decodeURIComponent(urlPath.split('?')[0]); } catch { return null; }
  if (clean === '/' || clean === '') clean = '/index.html';
  if (clean.startsWith('/images/')) {
    const p = path.resolve(IMAGES_DIR, clean.slice('/images/'.length));
    if (p.startsWith(IMAGES_DIR) && fs.existsSync(p) && fs.statSync(p).isFile()) return p;
    return null;
  }
  const p = path.resolve(PUBLIC_DIR, clean.slice(1));
  if (p.startsWith(PUBLIC_DIR) && fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  return null;
}

export function createSdzgtaServer({ port = PORT, host = HOST } = {}) {
  // roomId -> { members: Map(clientId -> entry), seq, tickCount, openedLoot: Set, vehicleDrivers: Map }
  const rooms = new Map();
  let clientSeq = 1;
  const netTelemetry = {
    lastTickMs: 0,
    maxTickMs: 0,
    avgTickMs: 0,
    ticks: 0,
    backpressureDrops: 0,
    bytesBroadcast: 0,
    packetsBroadcast: 0,
    aoiCulledEvents: 0,
  };

  function getRoom(roomId) {
    const id = String(roomId || 'sdz-main').slice(0, 32);
    if (!rooms.has(id)) {
      rooms.set(id, {
        members: new Map(),
        seq: 0,
        tickCount: 0,
        openedLoot: new Set(),
        brokenProps: new Set(),
        vehicleDrivers: new Map(),
      });
    }
    return { id, room: rooms.get(id) };
  }

  function pickBalancedTeam(room, requested = 'auto') {
    if (VALID_TEAMS.has(requested)) return requested;
    let alphaN = 0;
    let bravoN = 0;
    for (const m of room.members.values()) {
      if (m.state.team === 'bravo') bravoN++;
      else if (m.state.team === 'alpha') alphaN++;
    }
    return alphaN <= bravoN ? 'alpha' : 'bravo';
  }

  function broadcast(roomId, payload, excludeId = null) {
    const room = rooms.get(roomId);
    if (!room) return;
    const raw = typeof payload === 'string' ? payload : JSON.stringify(payload);
    for (const [cid, entry] of room.members) {
      if (cid === excludeId || entry.ws.readyState !== 1) continue;
      entry.ws.send(raw);
    }
  }

  // V9.0 Spatial Event AOI Broadcast (eliminates cross-city 1-4km combat/voice spam in 23.07 km² Danyang!)
  function broadcastAOI(roomId, ox, oz, radiusSq, payload, excludeId = null) {
    const room = rooms.get(roomId);
    if (!room) return;
    const raw = typeof payload === 'string' ? payload : JSON.stringify(payload);
    const hasOrigin = Number.isFinite(ox) && Number.isFinite(oz);
    for (const [cid, entry] of room.members) {
      if (cid === excludeId || entry.ws.readyState !== 1) continue;
      if ((entry.ws.bufferedAmount || 0) > WS_BACKPRESSURE_LIMIT) {
        netTelemetry.backpressureDrops++;
        continue;
      }
      if (hasOrigin) {
        const dx = (entry.state.x || 0) - ox;
        const dz = (entry.state.z || 0) - oz;
        if (dx * dx + dz * dz > radiusSq) {
          netTelemetry.aoiCulledEvents++;
          continue;
        }
      }
      entry.ws.send(raw);
      netTelemetry.bytesBroadcast += raw.length;
      netTelemetry.packetsBroadcast++;
    }
  }

  // V7.6 20Hz Adaptive-AOI Batched Snapshot Tick + WS Backpressure Guard (smooth up to 128 concurrent players!)
  function tickRooms() {
    const t0 = performance.now();
    for (const room of rooms.values()) {
      const memberCount = room.members.size;
      if (memberCount < 2) continue;
      room.tickCount++;
      const isMidTick = memberCount <= 36 || (room.tickCount & 1) === 0;
      const isRadarTick = (room.tickCount % 10) === 0;
      const aoiR = memberCount <= 36 ? 240 : memberCount <= 72 ? 175 : 135;
      const aoiSq = aoiR * aoiR;
      const closeSq = 48 * 48; // 20Hz close combat; 48m..aoiR = 10Hz mid (>36p); >aoiR = 2Hz radar
      const maxBatchPerTick = memberCount > 48 ? 36 : 96;

      // Pre-serialize every moved player ONCE per tick
      let anyMoved = false;
      for (const m of room.members.values()) {
        if (m.dirty) {
          m.dirty = false;
          anyMoved = true;
          const out = {
            t: 'ps',
            id: m.state.id,
            p: m.compactP,
            f: m.compactF,
            tm: m.state.team,
          };
          if (m.state.weaponId) out.w = m.state.weaponId;
          if (m.state.operatorId) out.o = m.state.operatorId;
          if (m.state.vehicleId !== undefined) out.v = m.state.vehicleId;
          if (m.state.vehicleSeat !== undefined && m.state.vehicleSeat !== null) out.vs = m.state.vehicleSeat;
          if (Array.isArray(m.state.vp)) out.vp = m.state.vp;
          m.cachedRaw = JSON.stringify(out);
        }
      }
      if (anyMoved && !isMidTick) room.pendingMidFlush = true;
      if (!anyMoved && !isRadarTick && !(isMidTick && room.pendingMidFlush)) continue;
      if (isMidTick) room.pendingMidFlush = false;

      const curSeq = room.seq;
      for (const viewer of room.members.values()) {
        if (viewer.ws.readyState !== 1) continue;
        if ((viewer.ws.bufferedAmount || 0) > WS_BACKPRESSURE_LIMIT) {
          netTelemetry.backpressureDrops++;
          continue;
        }
        const vx = viewer.state.x;
        const vz = viewer.state.z;
        const list = [];
        let cappedMid = false;

        for (const peer of room.members.values()) {
          if (peer === viewer || !peer.cachedRaw || peer.seq === 0) continue;
          const dx = peer.state.x - vx;
          const dz = peer.state.z - vz;
          const d2 = dx * dx + dz * dz;
          if (d2 <= closeSq) {
            if (peer.seq > viewer.lastNearSeq) list.push(peer.cachedRaw);
          } else if (list.length >= maxBatchPerTick) {
            cappedMid = true;
          } else if (d2 <= aoiSq) {
            if (isMidTick && peer.seq > (viewer.lastMidSeq || 0)) list.push(peer.cachedRaw);
          } else if (isRadarTick && peer.seq > viewer.lastFarSeq) {
            list.push(peer.cachedRaw);
          }
        }

        viewer.lastNearSeq = curSeq;
        if (isMidTick && !cappedMid) viewer.lastMidSeq = curSeq;
        if (isRadarTick && !cappedMid) viewer.lastFarSeq = curSeq;

        if (list.length === 1) {
          viewer.ws.send(list[0]);
          netTelemetry.bytesBroadcast += list[0].length;
          netTelemetry.packetsBroadcast++;
        } else if (list.length > 1) {
          const payload = `{"t":"b","list":[${list.join(',')}]}`;
          viewer.ws.send(payload);
          netTelemetry.bytesBroadcast += payload.length;
          netTelemetry.packetsBroadcast++;
        }
      }
    }
    const elapsed = performance.now() - t0;
    netTelemetry.lastTickMs = +elapsed.toFixed(3);
    if (elapsed > netTelemetry.maxTickMs) netTelemetry.maxTickMs = +elapsed.toFixed(3);
    netTelemetry.ticks++;
    netTelemetry.avgTickMs = +(netTelemetry.avgTickMs * 0.92 + elapsed * 0.08).toFixed(3);
  }

  // 25s Server Heartbeat Reaper (evicts silently disconnected mobile/website tabs!)
  function sweepHeartbeats() {
    for (const room of rooms.values()) {
      for (const entry of room.members.values()) {
        if (entry.isAlive === false) {
          entry.ws.terminate();
          continue;
        }
        entry.isAlive = false;
        try { entry.ws.ping(); } catch {}
      }
    }
  }

  const tickTimer = setInterval(tickRooms, 50);
  tickTimer.unref?.();
  const pingTimer = setInterval(sweepHeartbeats, 25000);
  pingTimer.unref?.();

  const server = http.createServer((req, res) => {
    const url = req.url || '/';
    if (url === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }
    if (url.startsWith('/api/health')) {
      let totalPlayers = 0;
      for (const r of rooms.values()) totalPlayers += r.members.size;
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(JSON.stringify({
        ok: true,
        game: 'SDZGTA',
        version: '9.0.0',
        rooms: rooms.size,
        players: totalPlayers,
        uptimeSec: Math.round(process.uptime()),
      }));
      return;
    }
    if (url.startsWith('/api/netstats')) {
      let totalPlayers = 0;
      const roomSummary = [];
      for (const [id, r] of rooms) {
        totalPlayers += r.members.size;
        const aoiR = r.members.size <= 36 ? 240 : r.members.size <= 72 ? 175 : 135;
        roomSummary.push({ id, players: r.members.size, aoiRadiusM: aoiR });
      }
      const mem = process.memoryUsage();
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(JSON.stringify({
        ok: true,
        version: '9.0.0',
        players: totalPlayers,
        rooms: roomSummary,
        telemetry: netTelemetry,
        rssMB: +(mem.rss / 1048576).toFixed(1),
        heapUsedMB: +(mem.heapUsed / 1048576).toFixed(1),
      }));
      return;
    }
    if (url.startsWith('/api/rooms')) {
      const list = [];
      for (const [id, room] of rooms) {
        let alpha = 0, bravo = 0, ffa = 0;
        for (const m of room.members.values()) {
          if (m.state.team === 'alpha') alpha++;
          else if (m.state.team === 'bravo') bravo++;
          else ffa++;
        }
        list.push({ id, players: room.members.size, alpha, bravo, ffa });
      }
      list.sort((a, b) => b.players - a.players || a.id.localeCompare(b.id));
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(JSON.stringify({ ok: true, version: '9.0.0', rooms: list }));
      return;
    }

    const filePath = resolveStaticPath(url);
    if (!filePath) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const stat = fs.statSync(filePath);
    const mime = MIME[ext] || 'application/octet-stream';
    const isImmutable = ext === '.glb' || ext === '.bin' || ext === '.jpg' || ext === '.png' || ext === '.webp' || ext === '.woff2' || ext === '.woff' || ext === '.ttf' || ext === '.mp3';
    const headers = {
      'Content-Type': mime,
      'Cache-Control': isImmutable ? 'public, max-age=604800' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': '*',
    };

    const acceptEnc = String(req.headers['accept-encoding'] || '');
    if (COMPRESSIBLE.has(ext) && acceptEnc.includes('gzip') && stat.size > 1024) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      const cacheKey = `${filePath}:${stat.mtimeMs}`;
      if (stat.size < 40 * 1024 * 1024 && (ext === '.glb' || ext === '.bin' || ext === '.js')) {
        getGzippedAsync(filePath, cacheKey).then((gz) => {
          if (res.writableEnded) return;
          headers['Content-Length'] = gz.length;
          res.writeHead(200, headers);
          res.end(gz);
        }).catch(() => {
          if (!res.writableEnded) { res.writeHead(500); res.end('Compression Error'); }
        });
        return;
      }
      res.writeHead(200, headers);
      fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 5 })).pipe(res);
      return;
    }

    headers['Content-Length'] = stat.size;
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  });

  const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });

  wss.on('connection', (ws, req) => {
    const clientId = `p_${clientSeq++}`;
    const u = new URL(req.url || '/ws', 'http://localhost');
    const roomId = u.searchParams.get('room') || 'sdz-main';
    const callsign = (u.searchParams.get('name') || `特勤-${clientId}`).slice(0, 20);
    const reqTeam = u.searchParams.get('team') || 'auto';
    const { room } = getRoom(roomId);
    const team = pickBalancedTeam(room, reqTeam);

    const entry = {
      ws,
      isAlive: true,
      seq: 0,
      dirty: false,
      cachedRaw: null,
      compactP: [-29.1, 0.1, 180.1, 0, 0, 0],
      compactF: 4,
      lastNearSeq: room.seq,
      lastFarSeq: room.seq,
      msgCount: 0,
      msgWindow: Date.now(),
      state: {
        id: clientId,
        name: callsign,
        team,
        x: -29.1, y: 0.1, z: 180.1,
        yaw: 0, pitch: 0,
        speed: 0, crouch: false,
        weaponId: 'qbz191',
        operatorId: 'student',
        vehicleId: null,
        vehicleSeat: -1,
        vp: null,
        hp: 100, armor: 100, alive: true,
      },
    };
    room.members.set(clientId, entry);
    ws.on('pong', () => { entry.isAlive = true; });

    const peers = [];
    for (const [cid, m] of room.members) {
      if (cid !== clientId) peers.push(m.state);
    }
    ws.send(JSON.stringify({
      type: 'welcome',
      id: clientId,
      roomId,
      team,
      peers,
      openedLoot: Array.from(room.openedLoot),
      brokenProps: Array.from(room.brokenProps),
      serverTime: Date.now(),
    }));
    broadcast(roomId, { type: 'peer_join', peer: entry.state }, clientId);

    ws.on('message', (buf) => {
      entry.isAlive = true;
      // Per-client flood guard (drops runaway >65 msg/s tabs without affecting normal 20Hz play)
      const now = Date.now();
      if (now - entry.msgWindow >= 1000) {
        entry.msgWindow = now;
        entry.msgCount = 0;
      }
      if (++entry.msgCount > 65) return;

      let msg;
      try { msg = JSON.parse(buf.toString()); } catch { return; }
      if (!msg) return;

      // V3.6 Compact delta-quantized state packet (`t: 's'`) -> O(1) mark dirty for 20Hz AOI batched tick!
      if (msg.t === 's' && Array.isArray(msg.p) && msg.p.length >= 6) {
        const p = msg.p;
        const flags = Number(msg.f) || 0;
        entry.state.x = Number(p[0]) || 0;
        entry.state.y = Number(p[1]) || 0;
        entry.state.z = Number(p[2]) || 0;
        entry.state.yaw = Number(p[3]) || 0;
        entry.state.pitch = Number(p[4]) || 0;
        entry.state.speed = Number(p[5]) || 0;
        entry.state.crouch = Boolean(flags & 1);
        entry.state.parachute = Boolean(flags & 2);
        entry.state.alive = Boolean(flags & 4);
        entry.state.lean = ((flags >> 3) & 3) - 1;
        if (msg.w) entry.state.weaponId = msg.w;
        if (msg.o) entry.state.operatorId = msg.o;
        if (msg.v !== undefined) entry.state.vehicleId = msg.v;
        if (msg.vs !== undefined) entry.state.vehicleSeat = Number(msg.vs);
        if (Array.isArray(msg.vp) && msg.vp.length >= 4) entry.state.vp = msg.vp;
        else if (msg.v === null) { entry.state.vehicleSeat = -1; entry.state.vp = null; }
        if (VALID_TEAMS.has(msg.tm)) entry.state.team = msg.tm;

        entry.compactP = p;
        entry.compactF = flags;
        entry.seq = ++room.seq;
        entry.dirty = true;
        return;
      }

      if (typeof msg.type !== 'string') return;

      if (msg.type === 'state') {
        Object.assign(entry.state, {
          x: Number(msg.x) || 0,
          y: Number(msg.y) || 0,
          z: Number(msg.z) || 0,
          yaw: Number(msg.yaw) || 0,
          pitch: Number(msg.pitch) || 0,
          speed: Number(msg.speed) || 0,
          crouch: !!msg.crouch,
          lean: Number(msg.lean) || 0,
          parachute: !!msg.parachute,
          weaponId: msg.weaponId || 'qbz191',
          operatorId: msg.operatorId || entry.state.operatorId || 'student',
          vehicleId: msg.vehicleId || null,
          vehicleSeat: msg.vehicleSeat ?? -1,
          vp: Array.isArray(msg.vp) ? msg.vp : null,
          hp: Number(msg.hp ?? 100),
          alive: msg.alive !== false,
          mode: msg.mode || 'hazard',
        });
        broadcast(roomId, { type: 'peer_state', peer: entry.state }, clientId);
      } else if (msg.type === 'set_team') {
        const nextTeam = msg.team === 'auto' ? pickBalancedTeam(room, 'auto') : (VALID_TEAMS.has(msg.team) ? msg.team : entry.state.team);
        entry.state.team = nextTeam;
        entry.seq = ++room.seq;
        entry.dirty = true;
        ws.send(JSON.stringify({ type: 'team_assigned', team: nextTeam }));
        broadcast(roomId, { type: 'peer_state', peer: entry.state }, clientId);
      } else if (msg.type === 'fire') {
        const fx = Number.isFinite(msg.origin?.x) ? msg.origin.x : entry.state.x;
        const fz = Number.isFinite(msg.origin?.z) ? msg.origin.z : entry.state.z;
        broadcastAOI(roomId, fx, fz, 450 * 450, {
          type: 'peer_fire',
          id: clientId,
          team: entry.state.team,
          weaponId: msg.weaponId,
          origin: msg.origin,
          dir: msg.dir,
        }, clientId);
      } else if (msg.type === 'grenade') {
        const gx = Number.isFinite(msg.origin?.x) ? msg.origin.x : entry.state.x;
        const gz = Number.isFinite(msg.origin?.z) ? msg.origin.z : entry.state.z;
        broadcastAOI(roomId, gx, gz, 520 * 520, {
          type: 'peer_grenade',
          id: clientId,
          name: entry.state.name,
          team: entry.state.team,
          nadeId: String(msg.nadeId || 'frag').slice(0, 16),
          gid: String(msg.gid || '').slice(0, 32),
          origin: msg.origin,
          vel: msg.vel,
          fuse: Math.min(5, Math.max(0.15, Number(msg.fuse) || 2.4)),
          thrownBack: !!msg.thrownBack,
        }, clientId);
      } else if (msg.type === 'grenade_claim') {
        const cx = Number.isFinite(msg.pos?.x) ? msg.pos.x : entry.state.x;
        const cz = Number.isFinite(msg.pos?.z) ? msg.pos.z : entry.state.z;
        broadcastAOI(roomId, cx, cz, 520 * 520, {
          type: 'peer_grenade_claim',
          id: clientId,
          name: entry.state.name,
          team: entry.state.team,
          gid: String(msg.gid || '').slice(0, 32),
          pos: msg.pos,
          vel: msg.vel,
          fuse: Math.min(5, Math.max(0.25, Number(msg.fuse) || 1.25)),
        }, clientId);
      } else if (msg.type === 'hit') {
        // V3.6 O(1) Direct Target Unicast (zero bystander spam in 64-player rooms!)
        const payload = JSON.stringify({
          type: 'peer_hit',
          attackerId: clientId,
          attackerName: entry.state.name,
          attackerTeam: entry.state.team,
          attackerPos: { x: entry.state.x, y: entry.state.y, z: entry.state.z },
          targetId: msg.targetId,
          damage: Math.min(250, Math.max(1, Number(msg.damage) || 20)),
          zone: msg.zone || 'torso',
          weaponId: msg.weaponId || 'qbz191',
        });
        const targetEntry = room.members.get(msg.targetId);
        if (targetEntry && targetEntry.ws.readyState === 1) {
          targetEntry.ws.send(payload);
        } else if (!targetEntry) {
          broadcast(roomId, payload, clientId);
        }
      } else if (msg.type === 'elim') {
        broadcast(roomId, {
          type: 'peer_elim',
          killerId: String(msg.killerId || '').slice(0, 24),
          killerName: String(msg.killerName || '联机干员').slice(0, 24),
          victimId: clientId,
          victimName: entry.state.name,
          weaponId: String(msg.weaponId || 'qbz191').slice(0, 16),
          head: !!msg.head,
        });
      } else if (msg.type === 'loot_open') {
        const boxId = String(msg.boxId ?? '').slice(0, 32);
        if (boxId && room.openedLoot.size < 64 && !room.openedLoot.has(boxId)) {
          room.openedLoot.add(boxId);
          broadcast(roomId, { type: 'loot_open', boxId, by: entry.state.name }, clientId);
        }
      } else if (msg.type === 'prop_break') {
        const propId = String(msg.propId ?? '').slice(0, 64);
        if (propId && room.brokenProps.size < 256 && !room.brokenProps.has(propId)) {
          room.brokenProps.add(propId);
          broadcast(roomId, { type: 'prop_break', propId, by: entry.state.name }, clientId);
        }
      } else if (msg.type === 'ping') {
        broadcast(roomId, {
          type: 'tactical_ping',
          id: clientId,
          name: entry.state.name,
          pos: msg.pos,
          label: String(msg.label || '战术标记').slice(0, 32),
        });
      } else if (msg.type === 'voice') {
        broadcastAOI(roomId, entry.state.x, entry.state.z, 380 * 380, {
          type: 'peer_voice',
          id: clientId,
          name: entry.state.name,
          operatorId: entry.state.operatorId,
          clipId: String(msg.clipId || '').slice(0, 40),
          label: String(msg.label || '').slice(0, 48),
          pos: { x: entry.state.x, y: entry.state.y, z: entry.state.z },
        }, clientId);
      } else if (msg.type === 'chat') {
        const cleanText = String(msg.text || '').trim().slice(0, 120);
        if (!cleanText) return;
        broadcast(roomId, {
          type: 'chat',
          id: clientId,
          name: entry.state.name,
          operatorId: entry.state.operatorId,
          text: cleanText,
          pos: { x: entry.state.x, y: entry.state.y, z: entry.state.z },
        });
      } else if (msg.type === 'echo') {
        ws.send(JSON.stringify({ type: 'echo_ack', t: msg.t, serverTime: Date.now() }));
      }
    });

    ws.on('close', () => {
      room.members.delete(clientId);
      for (const [vid, drv] of room.vehicleDrivers) {
        if (drv === clientId) room.vehicleDrivers.delete(vid);
      }
      broadcast(roomId, { type: 'peer_leave', id: clientId });
      if (room.members.size === 0) rooms.delete(roomId);
    });
  });

  return {
    server,
    wss,
    rooms,
    listen: () => new Promise((resolve) => {
      server.listen(port, host, () => {
        const addr = server.address();
        resolve({ port: addr.port, host });
      });
    }),
    close: () => new Promise((resolve) => {
      clearInterval(tickTimer);
      clearInterval(pingTimer);
      for (const client of wss.clients) client.terminate();
      wss.close(() => {
        server.closeAllConnections?.();
        server.close(resolve);
      });
    }),
  };
}

if (import.meta.url === `file:///${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('index.mjs')) {
  const app = createSdzgtaServer();
  app.listen().then(({ port }) => {
    console.log(`[SDZGTA V9.0] High-Concurrency Granular Danyang City 23km² Server running at http://localhost:${port}`);
    console.log(`[SDZGTA V9.0] Public / LAN join URL: http://<服务器域名或IP>:3000/?room=sdz-main`);
  });
}
