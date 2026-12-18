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

// In-memory compressed cache for static assets to give instant mobile/LAN streaming
const gzipCache = new Map();

function resolveStaticPath(urlPath) {
  let clean = decodeURIComponent(urlPath.split('?')[0]);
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
  const rooms = new Map(); // roomId -> Map(clientId -> { ws, state })
  let clientSeq = 1;

  function getRoom(roomId) {
    const id = String(roomId || 'sdz-main').slice(0, 32);
    if (!rooms.has(id)) rooms.set(id, new Map());
    return { id, members: rooms.get(id) };
  }

  function broadcast(roomId, payload, excludeId = null) {
    const members = rooms.get(roomId);
    if (!members) return;
    const raw = JSON.stringify(payload);
    for (const [cid, entry] of members) {
      if (cid === excludeId || entry.ws.readyState !== 1) continue;
      entry.ws.send(raw);
    }
  }

  const server = http.createServer((req, res) => {
    const url = req.url || '/';
    if (url === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }
    if (url.startsWith('/api/health')) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, game: 'SDZGTA', rooms: rooms.size, uptimeSec: Math.round(process.uptime()) }));
      return;
    }
    if (url.startsWith('/api/rooms')) {
      const list = [];
      for (const [id, members] of rooms) {
        list.push({ id, players: members.size });
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ rooms: list }));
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
    };

    const acceptEnc = String(req.headers['accept-encoding'] || '');
    if (COMPRESSIBLE.has(ext) && acceptEnc.includes('gzip') && stat.size > 1024) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      const cacheKey = `${filePath}:${stat.mtimeMs}`;
      if (stat.size < 40 * 1024 * 1024 && gzipCache.has(cacheKey)) {
        const buf = gzipCache.get(cacheKey);
        headers['Content-Length'] = buf.length;
        res.writeHead(200, headers);
        res.end(buf);
        return;
      }
      if (stat.size < 40 * 1024 * 1024 && (ext === '.glb' || ext === '.bin' || ext === '.js')) {
        const raw = fs.readFileSync(filePath);
        zlib.gzip(raw, { level: 5 }, (err, gz) => {
          if (err) {
            res.writeHead(500); res.end('Compression Error'); return;
          }
          gzipCache.set(cacheKey, gz);
          headers['Content-Length'] = gz.length;
          res.writeHead(200, headers);
          res.end(gz);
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

  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws, req) => {
    const clientId = `p_${clientSeq++}`;
    const u = new URL(req.url || '/ws', 'http://localhost');
    const roomId = u.searchParams.get('room') || 'sdz-main';
    const callsign = (u.searchParams.get('name') || `特勤-${clientId}`).slice(0, 20);
    const { members } = getRoom(roomId);

    const entry = {
      ws,
      state: {
        id: clientId,
        name: callsign,
        team: 'alpha',
        x: -29.1, y: 0.1, z: 180.1,
        yaw: 0, pitch: 0,
        speed: 0, crouch: false,
        weaponId: 'qbz191',
        operatorId: 'watcher',
        vehicleId: null,
        hp: 100, armor: 100, alive: true,
      },
    };
    members.set(clientId, entry);

    const peers = [];
    for (const [cid, m] of members) {
      if (cid !== clientId) peers.push(m.state);
    }
    ws.send(JSON.stringify({ type: 'welcome', id: clientId, roomId, peers, serverTime: Date.now() }));
    broadcast(roomId, { type: 'peer_join', peer: entry.state }, clientId);

    ws.on('message', (buf) => {
      let msg;
      try { msg = JSON.parse(buf.toString()); } catch { return; }
      if (!msg) return;

      // V2.0 Compact delta-quantized state packet (`t: 's'`) — cuts mobile WS bandwidth by >64%!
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

        const out = { t: 'ps', id: clientId, p, f: flags };
        if (msg.w) out.w = msg.w;
        if (msg.o) out.o = msg.o;
        if (msg.v !== undefined) out.v = msg.v;
        broadcast(roomId, out, clientId);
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
          operatorId: msg.operatorId || entry.state.operatorId || 'watcher',
          vehicleId: msg.vehicleId || null,
          hp: Number(msg.hp ?? 100),
          alive: msg.alive !== false,
          mode: msg.mode || 'hazard',
        });
        broadcast(roomId, { type: 'peer_state', peer: entry.state }, clientId);
      } else if (msg.type === 'fire') {
        broadcast(roomId, {
          type: 'peer_fire',
          id: clientId,
          weaponId: msg.weaponId,
          origin: msg.origin,
          dir: msg.dir,
        }, clientId);
      } else if (msg.type === 'hit') {
        // Relay damage to target player with attacker 3D position for directional cinnabar hit arcs!
        broadcast(roomId, {
          type: 'peer_hit',
          attackerId: clientId,
          attackerName: entry.state.name,
          attackerPos: { x: entry.state.x, y: entry.state.y, z: entry.state.z },
          targetId: msg.targetId,
          damage: Math.min(250, Math.max(1, Number(msg.damage) || 20)),
          zone: msg.zone || 'torso',
          weaponId: msg.weaponId || 'qbz191',
        }, clientId);
      } else if (msg.type === 'ping') {
        broadcast(roomId, {
          type: 'tactical_ping',
          id: clientId,
          name: entry.state.name,
          pos: msg.pos,
          label: String(msg.label || '战术标记').slice(0, 32),
        });
      } else if (msg.type === 'voice') {
        broadcast(roomId, {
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
      members.delete(clientId);
      broadcast(roomId, { type: 'peer_leave', id: clientId });
      if (members.size === 0) rooms.delete(roomId);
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
    console.log(`[SDZGTA] Multiplayer & Compressed Asset Server running at http://localhost:${port}`);
    console.log(`[SDZGTA] LAN/Mobile join URL: http://<本机局域网IP>:${port}/?room=sdz-main`);
  });
}
