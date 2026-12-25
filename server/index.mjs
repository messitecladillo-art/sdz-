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
const DEFAULT_MAX_CONNS_PER_IP = Number(process.env.MAX_CONNS_PER_IP || 12);
const DEFAULT_MAX_ROOM_PLAYERS = Number(process.env.MAX_ROOM_PLAYERS || 128);
const DEFAULT_MAX_ROOMS = Number(process.env.MAX_ROOMS || 64);
const DEFAULT_TRUST_PROXY = process.env.TRUST_PROXY === '1' || process.env.TRUST_PROXY === 'true';

// V9.2 Server-Side Authoritative Weapon Damage Ceiling (prevents 99999 one-shot tamper hacks!)
const SERVER_WEAPON_MAX_DMG = {
  qbz191: 108,
  akm: 155,
  awm: 385,
  s12k: 185,
  mp5k: 88,
  qsz92: 96,
  karambit: 225,
  frag: 210,
  thermite: 95,
  stun: 35,
  smoke: 15,
  turret_hmg: 145,
  turret_minigun: 65,
  turret_autocannon: 175,
};

function getClientIp(req, trustProxy = false) {
  let raw = '';
  if (trustProxy) {
    raw = String(
      req.headers['cf-connecting-ip']
      || req.headers['x-real-ip']
      || String(req.headers['x-forwarded-for'] || '').split(',')[0]
      || ''
    ).trim();
  }
  if (!raw) raw = String(req.socket?.remoteAddress || 'unknown').trim();
  return raw.startsWith('::ffff:') ? raw.slice(7) : raw;
}

function isLoopbackIp(ip) {
  return ip === '127.0.0.1' || ip === '::1' || ip === 'localhost';
}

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

export function createSdzgtaServer({
  port = PORT,
  host = HOST,
  maxConnsPerIp = DEFAULT_MAX_CONNS_PER_IP,
  maxRoomPlayers = DEFAULT_MAX_ROOM_PLAYERS,
  maxRooms = DEFAULT_MAX_ROOMS,
  trustProxy = DEFAULT_TRUST_PROXY,
  enforceLoopbackIpCap = false,
} = {}) {
  // roomId -> { members: Map(clientId -> entry), seq, tickCount, openedLoot: Set, vehicleDrivers: Map }
  const rooms = new Map();
  const ipCounts = new Map();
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
    ipCapRejects: 0,
    roomShardSpillovers: 0,
    antiCheatClamps: 0,
    antiCheatDrops: 0,
    range206Served: 0,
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

  // V9.2 128-Player Room Auto-Sharding (transparently spills full rooms into <base>-2 .. <base>-16)
  function resolveJoinRoom(requestedRoomId) {
    const baseId = String(requestedRoomId || 'sdz-main').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 28) || 'sdz-main';
    const existing = rooms.get(baseId);
    if (!existing) {
      if (rooms.size >= maxRooms) return null;
      return { ...getRoom(baseId), sharded: false };
    }
    if (existing.members.size < maxRoomPlayers) {
      return { id: baseId, room: existing, sharded: false };
    }
    for (let idx = 2; idx <= 16; idx++) {
      const shardId = `${baseId.slice(0, 28)}-${idx}`;
      const shard = rooms.get(shardId);
      if (!shard) {
        if (rooms.size >= maxRooms) continue;
        netTelemetry.roomShardSpillovers++;
        return { ...getRoom(shardId), sharded: true };
      }
      if (shard.members.size < maxRoomPlayers) {
        netTelemetry.roomShardSpillovers++;
        return { id: shardId, room: shard, sharded: true };
      }
    }
    return null;
  }

  // V9.2 Anti-Cheat NaN & World-Bounds Coordinate Sanitizer
  function sanitizeMotion(rx, ry, rz, ryaw, rpitch, rspd, fallbackState) {
    let clamped = false;
    const checkRange = (raw, min, max, fb) => {
      const n = Number(raw);
      if (!Number.isFinite(n)) { clamped = true; return fb; }
      if (n < min) { clamped = true; return min; }
      if (n > max) { clamped = true; return max; }
      return n;
    };
    const x = checkRange(rx, -3600, 3800, fallbackState.x || -29.1);
    const y = checkRange(ry, -16, 3200, fallbackState.y || 0.1);
    const z = checkRange(rz, -3200, 3200, fallbackState.z || 180.1);
    const yawNum = Number(ryaw);
    const yaw = Number.isFinite(yawNum) ? yawNum : (clamped = true, fallbackState.yaw || 0);
    const pitch = checkRange(rpitch, -1.65, 1.65, fallbackState.pitch || 0);
    const speed = checkRange(rspd, 0, 390, 0);
    if (clamped) netTelemetry.antiCheatClamps++;
    return { x, y, z, yaw, pitch, speed };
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
        version: '9.2.0',
        rooms: rooms.size,
        players: totalPlayers,
        maxRoomPlayers,
        maxConnsPerIp,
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
        version: '9.2.0',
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
      res.end(JSON.stringify({ ok: true, version: '9.2.0', rooms: list }));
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
      'Accept-Ranges': 'bytes',
      'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': '*',
    };

    if (req.method === 'HEAD') {
      headers['Content-Length'] = stat.size;
      res.writeHead(200, headers);
      res.end();
      return;
    }

    // V9.2 RFC 7233 HTTP 206 Partial Content / 416 Range Not Satisfiable (runs BEFORE Gzip for resumable GLB/audio CDN streaming!)
    if (req.method === 'GET' && req.headers.range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range).trim());
      let start = NaN;
      let end = NaN;
      if (m && (m[1] !== '' || m[2] !== '')) {
        if (m[1] === '') {
          const suffix = Number(m[2]);
          if (Number.isFinite(suffix) && suffix > 0 && stat.size > 0) {
            start = Math.max(0, stat.size - suffix);
            end = stat.size - 1;
          }
        } else {
          start = Number(m[1]);
          end = m[2] === '' ? stat.size - 1 : Math.min(stat.size - 1, Number(m[2]));
        }
      }
      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= stat.size || end < start) {
        res.writeHead(416, { ...headers, 'Content-Range': `bytes */${stat.size}` });
        res.end();
        return;
      }
      const chunkLen = end - start + 1;
      netTelemetry.range206Served++;
      res.writeHead(206, {
        ...headers,
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Content-Length': chunkLen,
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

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
    // V9.2 Per-IP Concurrent Connection Cap (loopback exempted by default so local 128p stress tests work seamlessly!)
    const clientIp = getClientIp(req, trustProxy);
    const enforceIp = enforceLoopbackIpCap || !isLoopbackIp(clientIp);
    const activeForIp = ipCounts.get(clientIp) || 0;
    if (enforceIp && maxConnsPerIp > 0 && activeForIp >= maxConnsPerIp) {
      netTelemetry.ipCapRejects++;
      try {
        ws.send(JSON.stringify({ type: 'error', code: 'TOO_MANY_CONNECTIONS', message: '单 IP 并发连接数已达上限' }));
      } catch {}
      ws.close(1008, 'TOO_MANY_CONNECTIONS');
      return;
    }
    ipCounts.set(clientIp, activeForIp + 1);
    let ipReleased = false;
    const releaseIpSlot = () => {
      if (ipReleased) return;
      ipReleased = true;
      const rem = (ipCounts.get(clientIp) || 1) - 1;
      if (rem <= 0) ipCounts.delete(clientIp);
      else ipCounts.set(clientIp, rem);
    };

    const clientId = `p_${clientSeq++}`;
    const u = new URL(req.url || '/ws', 'http://localhost');
    const reqRoomId = u.searchParams.get('room') || 'sdz-main';
    const callsign = (u.searchParams.get('name') || `特勤-${clientId}`).slice(0, 20);
    const reqTeam = u.searchParams.get('team') || 'auto';
    const resolved = resolveJoinRoom(reqRoomId);
    if (!resolved) {
      netTelemetry.ipCapRejects++;
      try {
        ws.send(JSON.stringify({ type: 'error', code: 'ROOM_FULL', message: '当前演训服务器房间已满' }));
      } catch {}
      releaseIpSlot();
      ws.close(1013, 'ROOM_FULL');
      return;
    }
    const { id: roomId, room } = resolved;
    const team = pickBalancedTeam(room, reqTeam);

    const entry = {
      ws,
      clientIp,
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
      hitCount: 0,
      hitWindow: Date.now(),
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

      // V3.6 Compact delta-quantized state packet (`t: 's'`) -> V9.2 Anti-Cheat Sanitized + O(1) mark dirty for 20Hz AOI batched tick!
      if (msg.t === 's' && Array.isArray(msg.p) && msg.p.length >= 6) {
        const p = msg.p;
        const flags = Number(msg.f) || 0;
        const m = sanitizeMotion(p[0], p[1], p[2], p[3], p[4], p[5], entry.state);
        entry.state.x = m.x;
        entry.state.y = m.y;
        entry.state.z = m.z;
        entry.state.yaw = m.yaw;
        entry.state.pitch = m.pitch;
        entry.state.speed = m.speed;
        entry.state.crouch = Boolean(flags & 1);
        entry.state.parachute = Boolean(flags & 2);
        entry.state.alive = Boolean(flags & 4);
        entry.state.lean = ((flags >> 3) & 3) - 1;
        if (msg.w) entry.state.weaponId = String(msg.w).slice(0, 24);
        if (msg.o) entry.state.operatorId = String(msg.o).slice(0, 24);
        if (msg.v !== undefined) entry.state.vehicleId = msg.v;
        if (msg.vs !== undefined) entry.state.vehicleSeat = Number(msg.vs);
        if (Array.isArray(msg.vp) && msg.vp.length >= 4) entry.state.vp = msg.vp;
        else if (msg.v === null) { entry.state.vehicleSeat = -1; entry.state.vp = null; }
        if (VALID_TEAMS.has(msg.tm)) entry.state.team = msg.tm;

        entry.compactP = [m.x, m.y, m.z, m.yaw, m.pitch, m.speed];
        entry.compactF = flags;
        entry.seq = ++room.seq;
        entry.dirty = true;
        return;
      }

      if (typeof msg.type !== 'string') return;

      if (msg.type === 'state') {
        const m = sanitizeMotion(msg.x, msg.y, msg.z, msg.yaw, msg.pitch, msg.speed, entry.state);
        Object.assign(entry.state, {
          x: m.x,
          y: m.y,
          z: m.z,
          yaw: m.yaw,
          pitch: m.pitch,
          speed: m.speed,
          crouch: !!msg.crouch,
          lean: Number(msg.lean) || 0,
          parachute: !!msg.parachute,
          weaponId: String(msg.weaponId || 'qbz191').slice(0, 24),
          operatorId: String(msg.operatorId || entry.state.operatorId || 'student').slice(0, 24),
          vehicleId: msg.vehicleId || null,
          vehicleSeat: msg.vehicleSeat ?? -1,
          vp: Array.isArray(msg.vp) ? msg.vp : null,
          hp: Math.min(100, Math.max(0, Number(msg.hp ?? 100) || 0)),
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
        // V9.2 Anti-Cheat: per-client hit rate cap (<=24/s), melee range check (<=9m), per-weapon damage ceiling!
        if (now - entry.hitWindow >= 1000) {
          entry.hitWindow = now;
          entry.hitCount = 0;
        }
        if (++entry.hitCount > 24) {
          netTelemetry.antiCheatDrops++;
          return;
        }
        const weaponId = String(msg.weaponId || 'qbz191').slice(0, 24);
        const rawDmg = Number(msg.damage);
        if (!Number.isFinite(rawDmg) || rawDmg <= 0) {
          netTelemetry.antiCheatDrops++;
          return;
        }
        const targetEntry = room.members.get(msg.targetId);
        if (weaponId === 'karambit' && targetEntry) {
          const dist3D = Math.hypot(
            targetEntry.state.x - entry.state.x,
            targetEntry.state.y - entry.state.y,
            targetEntry.state.z - entry.state.z
          );
          if (dist3D > 9.0) {
            netTelemetry.antiCheatDrops++;
            return;
          }
        }
        const maxDmg = SERVER_WEAPON_MAX_DMG[weaponId] ?? 120;
        if (rawDmg > maxDmg) netTelemetry.antiCheatClamps++;
        const safeDmg = Math.min(maxDmg, Math.max(1, Math.round(rawDmg)));

        // V3.6 O(1) Direct Target Unicast (zero bystander spam in 64-128 player rooms!)
        const payload = JSON.stringify({
          type: 'peer_hit',
          attackerId: clientId,
          attackerName: entry.state.name,
          attackerTeam: entry.state.team,
          attackerPos: { x: entry.state.x, y: entry.state.y, z: entry.state.z },
          targetId: msg.targetId,
          damage: safeDmg,
          zone: String(msg.zone || 'torso').slice(0, 16),
          weaponId,
        });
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
      releaseIpSlot();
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
    console.log(`[SDZGTA V9.2] Public-Launch Hardened Danyang City 23km² Server running at http://localhost:${port}`);
    console.log(`[SDZGTA V9.2] Public / LAN join URL: http://<服务器域名或IP>:${port}/?room=sdz-main`);
  });
}
