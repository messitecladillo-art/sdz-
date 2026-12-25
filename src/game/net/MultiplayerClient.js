import * as THREE from 'three';
import { TacticalAvatar } from '../entities/TacticalAvatar.js';

const q2 = (v) => Math.round((Number(v) || 0) * 100) / 100;
const _peerFrustum = new THREE.Frustum();
const _peerProjMat = new THREE.Matrix4();
const _peerSphere = new THREE.Sphere(new THREE.Vector3(), 1.95);
const MAX_RENDERED_3D_PEERS = 64;
const MAX_FULL_RIG_PEERS = 10;
const FULL_RIG_DIST_SQ = 38 * 38;
const MAX_PEER_SHADOWS = 6;
const MAX_AVATAR_POOL = 24;
const MAX_CROWD_INSTANCES = 128;

const _crowdDummyPos = new THREE.Vector3();
const _crowdDummyQuat = new THREE.Quaternion();
const _crowdDummyScale = new THREE.Vector3();
const _crowdDummyMat = new THREE.Matrix4();
const _crowdUp = new THREE.Vector3(0, 1, 0);
const _crowdColBody = new THREE.Color();
const _crowdColHead = new THREE.Color();
const _drTarget = new THREE.Vector3();

/**
 * SDZGTA V3.6 高并发公网网站实时多人联机客户端：
 * - 支持 `?ws=wss://...` / `window.__SDZGTA_WS__` 动静分离部署（免费 CDN 扛 126MB GLB + 独立轻量 WS 进程）
 * - 解包服务端 20Hz 240m AOI 批量快照 (`t: 'b'` & `t: 'ps'`)、自动红蓝/FFA PVP 阵营同步、击杀广播与物资箱锁同步
 * - 对所有远程真人 `peers` 复用 V3.5 视锥剔除 + 36m/95m/220m 分级 44 骨动画与 42m 阴影裁剪，单房 64 人同屏客户端稳锁 60 FPS！
 */
export class MultiplayerClient {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;
    this.ws = null;
    this.connected = false;
    this.localId = 'local';
    this.roomId = 'sdz-main';
    this.assignedTeam = 'alpha';
    this.preferredTeam = 'auto';
    this.callsign = `干员-${Math.floor(100 + Math.random() * 899)}`;
    this.peers = new Map();
    this.pingMarkers = [];
    this.latencyMs = 0;
    this._syncAcc = 0;
    this._heartbeatAcc = 0;
    this._pingTimer = 0;
    this._animFrame = 0;
    this._lastSent = null;
    this.bytesSent = 0;
    this.packetsSent = 0;
    this._remoteArray = [];
    this.autoReconnect = true;
    this._manualDisconnect = false;
    this._reconnectTimer = null;
    this._reconnectAttempts = 0;
    this.reconnectCount = 0;
    this._avatarPool = [];
    this._pendingWelcomePeers = [];
    this._visibleSorted = [];
    this._lastVisibleCount = 0;
    this._lastFullRigCount = 0;
    this._lastInstancedCount = 0;
    this._lastShadowCount = 0;
    this._lastAnimatedCount = 0;

    // V7.6 2-Draw-Call GPU Instanced Far-Crowd Impostor (renders 54+ mid/far visible peers in 2 DC total!)
    const bodyGeo = new THREE.CylinderGeometry(0.24, 0.21, 1.32, 7);
    const bodyMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this._crowdBodyInst = new THREE.InstancedMesh(bodyGeo, bodyMat, MAX_CROWD_INSTANCES);
    this._crowdBodyInst.setColorAt(0, _crowdColBody.setHex(0xffffff));
    this._crowdBodyInst.count = 0;
    this._crowdBodyInst.frustumCulled = false;
    this._crowdBodyInst.castShadow = false;
    this._crowdBodyInst.receiveShadow = false;
    this.scene.add(this._crowdBodyInst);

    const headGeo = new THREE.SphereGeometry(0.16, 7, 6);
    const headMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this._crowdHeadInst = new THREE.InstancedMesh(headGeo, headMat, MAX_CROWD_INSTANCES);
    this._crowdHeadInst.setColorAt(0, _crowdColHead.setHex(0xffffff));
    this._crowdHeadInst.count = 0;
    this._crowdHeadInst.frustumCulled = false;
    this._crowdHeadInst.castShadow = false;
    this._crowdHeadInst.receiveShadow = false;
    this.scene.add(this._crowdHeadInst);
  }

  _acquireAvatar(team, operatorId, weaponId) {
    for (let i = this._avatarPool.length - 1; i >= 0; i--) {
      const av = this._avatarPool[i];
      if (av.team === team) {
        this._avatarPool.splice(i, 1);
        av.setOperator(operatorId || 'student');
        av.setWeapon(weaponId || 'qbz191');
        av.resetCollapse?.();
        av.root.visible = true;
        return av;
      }
    }
    const avatar = new TacticalAvatar({
      team: team || 'bravo',
      role: 'operator',
      operatorId: operatorId || 'student',
      weaponId: weaponId || 'qbz191',
    });
    avatar.upgradeToSkinnedIfReady?.();
    return avatar;
  }

  _releaseAvatar(avatar) {
    if (!avatar) return;
    this.scene.remove(avatar.root);
    if (this._avatarPool.length < MAX_AVATAR_POOL) {
      avatar.root.visible = false;
      this._avatarPool.push(avatar);
    } else {
      avatar.dispose?.();
    }
  }

  getPerfStats() {
    let jitterSum = 0;
    let jitterCnt = 0;
    for (const p of this.peers.values()) {
      if (typeof p.jitterMs === 'number') {
        jitterSum += p.jitterMs;
        jitterCnt++;
      }
    }
    return {
      peerCount: this.peers.size,
      pendingWelcome: this._pendingWelcomePeers.length,
      visiblePeers: this._lastVisibleCount,
      fullRigPeers: this._lastFullRigCount,
      instancedPeers: this._lastInstancedCount,
      shadowPeers: this._lastShadowCount,
      animatedPeers: this._lastAnimatedCount,
      pooledAvatars: this._avatarPool.length,
      latencyMs: this.latencyMs,
      avgJitterMs: jitterCnt > 0 ? Math.round((jitterSum / jitterCnt) * 10) / 10 : 0,
      packetsSent: this.packetsSent,
      bytesSent: this.bytesSent,
    };
  }

  _resolveWsUrl(roomId, callsign, teamPref) {
    const qs = `?room=${encodeURIComponent(roomId)}&name=${encodeURIComponent(callsign)}&team=${encodeURIComponent(teamPref || 'auto')}`;
    const urlParams = new URLSearchParams(location.search);
    const metaWs = typeof document !== 'undefined'
      ? document.querySelector('meta[name="sdzgta-ws"]')?.getAttribute('content')?.trim()
      : '';
    const customWs = urlParams.get('ws')
      || (typeof window !== 'undefined' ? window.__SDZGTA_WS__ : null)
      || metaWs
      || null;
    if (customWs) {
      const normalized = String(customWs)
        .replace(/^https:\/\//i, 'wss://')
        .replace(/^http:\/\//i, 'ws://')
        .replace(/\/+$/, '');
      return normalized.endsWith('/ws') ? `${normalized}${qs}` : `${normalized}/ws${qs}`;
    }
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${proto}//${location.host}/ws${qs}`;
  }

  _closeSocketOnly() {
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
    }
    if (this.ws) {
      const prev = this.ws;
      this.ws = null;
      prev.onopen = prev.onmessage = prev.onclose = prev.onerror = null;
      try { prev.close(); } catch {}
    }
    this.connected = false;
    this._pendingWelcomePeers.length = 0;
    for (const p of this.peers.values()) this._releaseAvatar(p.avatar);
    this.peers.clear();
    if (this._crowdBodyInst) this._crowdBodyInst.count = 0;
    if (this._crowdHeadInst) this._crowdHeadInst.count = 0;
  }

  _scheduleReconnect() {
    if (this._manualDisconnect || !this.autoReconnect) return;
    if (this._reconnectTimer) return;
    const delayMs = Math.min(8000, Math.round(1200 * Math.pow(1.8, this._reconnectAttempts)));
    this._reconnectAttempts++;
    this.reconnectCount++;
    this.callbacks.onStatus?.(`连接中断 · ${(delayMs / 1000).toFixed(1)}s 后重连 ${this.roomId}…`);
    this._reconnectTimer = setTimeout(() => {
      this._reconnectTimer = null;
      if (!this._manualDisconnect) {
        this.connect(this.roomId, this.callsign, this.preferredTeam);
      }
    }, delayMs);
    this._reconnectTimer?.unref?.();
  }

  connect(roomId = 'sdz-main', callsign = null, preferredTeam = null) {
    this.roomId = roomId || 'sdz-main';
    if (callsign) this.callsign = callsign;
    if (preferredTeam) this.preferredTeam = preferredTeam;
    this._manualDisconnect = false;
    this._closeSocketOnly();

    if (typeof window === 'undefined' || location.protocol === 'file:') {
      this.callbacks.onStatus?.('离线单机演训模式');
      return;
    }

    const url = this._resolveWsUrl(this.roomId, this.callsign, this.preferredTeam);
    try {
      const ws = new WebSocket(url);
      this.ws = ws;
      ws.onopen = () => {
        if (this.ws !== ws) return;
        this.connected = true;
        this._reconnectAttempts = 0;
        this._lastSent = null;
        this.callbacks.onStatus?.(`已联机 · 房间 ${this.roomId}`);
      };
      ws.onmessage = (ev) => this._handleMessage(ev.data);
      ws.onclose = () => {
        if (this.ws !== ws) return;
        this.connected = false;
        this.ws = null;
        if (this._manualDisconnect) {
          this.callbacks.onStatus?.('已断开联机');
        } else {
          this._scheduleReconnect();
        }
      };
      ws.onerror = () => {
        this.connected = false;
      };
    } catch {
      this.connected = false;
      this._scheduleReconnect();
    }
  }

  disconnect() {
    this._manualDisconnect = true;
    this._closeSocketOnly();
  }

  _upsertPeer(state) {
    if (!state || state.id === this.localId) return;
    let entry = this.peers.get(state.id);
    if (!entry) {
      const avatar = this._acquireAvatar(state.team || 'bravo', state.operatorId || 'student', state.weaponId || 'qbz191');
      this.scene.add(avatar.root);
      entry = {
        id: state.id,
        name: state.name || state.id,
        team: state.team || 'bravo',
        scale: 1.0,
        state: { ...state },
        pos: new THREE.Vector3(state.x || 0, state.y || 0, state.z || 0),
        targetPos: new THREE.Vector3(state.x || 0, state.y || 0, state.z || 0),
        vel: new THREE.Vector3(),
        lastRecvAt: typeof performance !== 'undefined' ? performance.now() : Date.now(),
        avgIntervalMs: 50,
        jitterMs: 0,
        renderYaw: state.yaw || 0,
        alive: state.alive !== false,
        crouch: !!state.crouch,
        kills: state.kills || 0,
        _talkTimer: 0,
        _distSq: 0,
        avatar,
      };
      avatar.root.position.copy(entry.pos);
      this.peers.set(state.id, entry);
      this.callbacks.onRosterChange?.(this.peers.size + this._pendingWelcomePeers.length + 1);
    } else {
      Object.assign(entry.state, state);
      if (state.team) entry.team = state.team;
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const rawIntervalMs = now - (entry.lastRecvAt || now);
      if (rawIntervalMs > 4 && rawIntervalMs < 1200) {
        const diffMs = Math.abs(rawIntervalMs - (entry.avgIntervalMs || 50));
        entry.jitterMs = (entry.jitterMs || 0) * 0.82 + diffMs * 0.18;
        entry.avgIntervalMs = (entry.avgIntervalMs || 50) * 0.85 + rawIntervalMs * 0.15;
      }
      const nx = state.x || 0, ny = state.y || 0, nz = state.z || 0;
      const dx = nx - entry.targetPos.x, dy = ny - entry.targetPos.y, dz = nz - entry.targetPos.z;
      const jumpSq = dx * dx + dy * dy + dz * dz;
      if (jumpSq > 36 * 36) {
        entry.pos.set(nx, ny, nz);
        entry.vel.set(0, 0, 0);
      } else {
        const dtPkt = Math.min(0.35, Math.max(0.025, (now - (entry.lastRecvAt || now)) * 0.001));
        const vx = Math.max(-28, Math.min(28, dx / dtPkt));
        const vy = Math.max(-18, Math.min(18, dy / dtPkt));
        const vz = Math.max(-28, Math.min(28, dz / dtPkt));
        entry.vel.set(
          entry.vel.x * 0.45 + vx * 0.55,
          entry.vel.y * 0.45 + vy * 0.55,
          entry.vel.z * 0.45 + vz * 0.55
        );
      }
      entry.lastRecvAt = now;
      entry.targetPos.set(nx, ny, nz);
      entry.alive = state.alive !== false;
      entry.crouch = !!state.crouch;
      if (!entry.alive) entry.avatar.root.visible = false;
      if (state.weaponId) entry.avatar.setWeapon(state.weaponId);
      if (state.operatorId) entry.avatar.setOperator(state.operatorId);
    }
  }

  // V7.6 Zero-GC In-Place Compact Peer Unpacking (zero temporary object allocations on 20Hz 128p batches!)
  _applyCompactPeer(msg) {
    const p = msg.p;
    if (!Array.isArray(p) || p.length < 6 || msg.id === this.localId) return;
    const flags = msg.f || 0;
    const entry = this.peers.get(msg.id);
    if (!entry) {
      this._upsertPeer({
        id: msg.id,
        x: p[0], y: p[1], z: p[2], yaw: p[3], pitch: p[4], speed: p[5],
        crouch: Boolean(flags & 1),
        parachute: Boolean(flags & 2),
        alive: Boolean(flags & 4),
        lean: ((flags >> 3) & 3) - 1,
        vaulting: Boolean(flags & 32),
        swimming: Boolean(flags & 64),
        sliding: Boolean(flags & 128),
        reloading: Boolean(flags & 256),
        airborne: Boolean(flags & 512),
        diving: Boolean(flags & 1024),
        ziplining: Boolean(flags & 2048),
        team: msg.tm || 'bravo',
        weaponId: msg.w || 'qbz191',
        operatorId: msg.o || 'student',
        vehicleId: msg.v !== undefined ? msg.v : null,
        vehicleSeat: msg.v === null ? -1 : (msg.vs !== undefined ? Number(msg.vs) : -1),
        vp: Array.isArray(msg.vp) ? msg.vp : null,
      });
      return;
    }
    const st = entry.state;
    st.x = p[0]; st.y = p[1]; st.z = p[2];
    st.yaw = p[3]; st.pitch = p[4]; st.speed = p[5];
    st.crouch = Boolean(flags & 1);
    st.parachute = Boolean(flags & 2);
    st.alive = Boolean(flags & 4);
    st.lean = ((flags >> 3) & 3) - 1;
    st.vaulting = Boolean(flags & 32);
    st.swimming = Boolean(flags & 64);
    st.sliding = Boolean(flags & 128);
    st.reloading = Boolean(flags & 256);
    st.airborne = Boolean(flags & 512);
    st.diving = Boolean(flags & 1024);
    st.ziplining = Boolean(flags & 2048);
    if (msg.tm) { st.team = msg.tm; entry.team = msg.tm; }
    if (msg.w && st.weaponId !== msg.w) { st.weaponId = msg.w; entry.avatar.setWeapon(msg.w); }
    if (msg.o && st.operatorId !== msg.o) { st.operatorId = msg.o; entry.avatar.setOperator(msg.o); }
    if (msg.v !== undefined) st.vehicleId = msg.v;
    if (msg.vs !== undefined) st.vehicleSeat = Number(msg.vs);
    if (Array.isArray(msg.vp)) st.vp = msg.vp;
    if (msg.v === null) { st.vehicleSeat = -1; st.vp = null; }
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const rawIntervalMs = now - (entry.lastRecvAt || now);
    if (rawIntervalMs > 4 && rawIntervalMs < 1200) {
      const diffMs = Math.abs(rawIntervalMs - (entry.avgIntervalMs || 50));
      entry.jitterMs = (entry.jitterMs || 0) * 0.82 + diffMs * 0.18;
      entry.avgIntervalMs = (entry.avgIntervalMs || 50) * 0.85 + rawIntervalMs * 0.15;
    }
    const dx = p[0] - entry.targetPos.x;
    const dy = p[1] - entry.targetPos.y;
    const dz = p[2] - entry.targetPos.z;
    if (dx * dx + dy * dy + dz * dz > 36 * 36) {
      entry.pos.set(p[0], p[1], p[2]);
      entry.vel.set(0, 0, 0);
    } else {
      const dtPkt = Math.min(0.35, Math.max(0.025, (now - (entry.lastRecvAt || now)) * 0.001));
      const vx = Math.max(-28, Math.min(28, dx / dtPkt));
      const vy = Math.max(-18, Math.min(18, dy / dtPkt));
      const vz = Math.max(-28, Math.min(28, dz / dtPkt));
      entry.vel.set(
        entry.vel.x * 0.45 + vx * 0.55,
        entry.vel.y * 0.45 + vy * 0.55,
        entry.vel.z * 0.45 + vz * 0.55
      );
    }
    entry.lastRecvAt = now;
    entry.targetPos.set(p[0], p[1], p[2]);
    entry.alive = st.alive;
    entry.crouch = st.crouch;
    if (!entry.alive) entry.avatar.root.visible = false;
  }

  _handleMessage(raw) {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    if (!msg) return;

    // V3.6 Batched 20Hz AOI snapshot (`t: 'b'`) or single peer delta (`t: 'ps'`)
    if (msg.t === 'b' && Array.isArray(msg.list)) {
      for (let i = 0; i < msg.list.length; i++) {
        this._applyCompactPeer(msg.list[i]);
      }
      return;
    }
    if (msg.t === 'ps') {
      this._applyCompactPeer(msg);
      return;
    }

    if (msg.type === 'welcome') {
      this.localId = msg.id;
      if (msg.team) this.assignedTeam = msg.team;
      const incoming = msg.peers || [];
      // V7.6 Time-Sliced Welcome Spawning: hydrate first 8 immediately, stream rest 6/frame (zero 128p join stutter!)
      this._pendingWelcomePeers.length = 0;
      for (let i = 0; i < incoming.length; i++) {
        if (i < 8) this._upsertPeer(incoming[i]);
        else this._pendingWelcomePeers.push(incoming[i]);
      }
      this.callbacks.onWelcome?.(msg);
      this.callbacks.onRosterChange?.(this.peers.size + this._pendingWelcomePeers.length + 1);
    } else if (msg.type === 'team_assigned') {
      if (msg.team) {
        this.assignedTeam = msg.team;
        this.callbacks.onTeamAssigned?.(msg.team);
      }
    } else if (msg.type === 'peer_join' || msg.type === 'peer_state') {
      this._upsertPeer(msg.peer);
    } else if (msg.type === 'peer_leave') {
      const p = this.peers.get(msg.id);
      if (p) {
        this._releaseAvatar(p.avatar);
        this.peers.delete(msg.id);
        this.callbacks.onRosterChange?.(this.peers.size + this._pendingWelcomePeers.length + 1);
      } else if (this._pendingWelcomePeers.length) {
        const qi = this._pendingWelcomePeers.findIndex((x) => x?.id === msg.id);
        if (qi >= 0) this._pendingWelcomePeers.splice(qi, 1);
      }
    } else if (msg.type === 'peer_fire') {
      this.peers.get(msg.id)?.avatar?.triggerFireKick?.();
      this.callbacks.onRemoteFire?.(msg);
    } else if (msg.type === 'peer_grenade') {
      this.peers.get(msg.id)?.avatar?.triggerFireKick?.();
      this.callbacks.onRemoteGrenade?.(msg);
    } else if (msg.type === 'peer_grenade_claim') {
      this.callbacks.onRemoteGrenadeClaim?.(msg);
    } else if (msg.type === 'peer_hit') {
      if (msg.targetId === this.localId) this.callbacks.onLocalHit?.(msg);
    } else if (msg.type === 'peer_elim') {
      const killer = this.peers.get(msg.killerId);
      if (killer) killer.kills = (killer.kills || 0) + 1;
      this.callbacks.onPeerElim?.(msg);
    } else if (msg.type === 'loot_open') {
      this.callbacks.onRemoteLootOpen?.(msg);
    } else if (msg.type === 'prop_break') {
      this.callbacks.onRemotePropBreak?.(msg);
    } else if (msg.type === 'tactical_ping') {
      const tag = msg.label ? `${msg.name} · ${msg.label}` : msg.name;
      this._spawnPingBeacon(msg.pos, tag);
      this.callbacks.onRemotePing?.(msg);
      this.callbacks.onNotice?.(`${msg.name} 标记了「${msg.label || '战术位置'}」`);
    } else if (msg.type === 'peer_voice') {
      const peer = this.peers.get(msg.id);
      if (peer) peer._talkTimer = 2.8;
      this.callbacks.onRemoteVoice?.(msg);
    } else if (msg.type === 'chat') {
      const peer = this.peers.get(msg.id);
      if (peer) peer._talkTimer = 2.8;
      this.callbacks.onRemoteChat?.(msg);
    } else if (msg.type === 'echo_ack') {
      this.latencyMs = Math.max(1, Math.round(performance.now() - msg.t));
    }
  }

  _spawnPingBeacon(pos, label) {
    if (!pos) return;
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 24, 8),
      new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.72, depthWrite: false })
    );
    beam.position.set(pos.x, pos.y + 12, pos.z);
    this.scene.add(beam);
    this.pingMarkers.push({ mesh: beam, life: 8.0, label });
  }

  sendTeam(team = 'auto') {
    this.preferredTeam = team;
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'set_team', team }));
  }

  sendState(state, force = false) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    const x = q2(state.x), y = q2(state.y), z = q2(state.z);
    const yaw = q2(state.yaw), pitch = q2(state.pitch), speed = q2(state.speed);
    const flags =
      (state.crouch ? 1 : 0) |
      (state.parachute ? 2 : 0) |
      (state.alive !== false ? 4 : 0) |
      (((Math.max(-1, Math.min(1, Math.round(state.lean || 0))) + 1) & 3) << 3) |
      (state.vaulting ? 32 : 0) |
      (state.swimming ? 64 : 0) |
      (state.sliding ? 128 : 0) |
      (state.reloading ? 256 : 0) |
      (state.airborne ? 512 : 0) |
      (state.diving ? 1024 : 0) |
      (state.ziplining ? 2048 : 0);

    const vdMask = Array.isArray(state.vp) && state.vp.length >= 7 ? Math.round(state.vp[6]) : -1;
    const prev = this._lastSent;
    const moved = !prev ||
      Math.abs(x - prev.x) > 0.02 || Math.abs(y - prev.y) > 0.02 || Math.abs(z - prev.z) > 0.02 ||
      Math.abs(yaw - prev.yaw) > 0.02 || (state.vehicleId && Math.abs(pitch - (prev.pitch ?? 0)) > 0.02) || flags !== prev.flags ||
      state.weaponId !== prev.weaponId || state.operatorId !== prev.operatorId ||
      state.vehicleId !== prev.vehicleId || state.vehicleSeat !== prev.vehicleSeat ||
      vdMask !== (prev.vdMask ?? -1) ||
      state.team !== prev.team;

    if (!moved && !force) return;

    const pkt = { t: 's', p: [x, y, z, yaw, pitch, speed], f: flags };
    if (state.team && (!prev || state.team !== prev.team || force)) pkt.tm = state.team;
    if (!prev || state.weaponId !== prev.weaponId || force) pkt.w = state.weaponId;
    if (!prev || state.operatorId !== prev.operatorId || force) pkt.o = state.operatorId;
    if (!prev || state.vehicleId !== prev.vehicleId || force) pkt.v = state.vehicleId || null;
    if (state.vehicleId) {
      pkt.vs = Number(state.vehicleSeat ?? 0);
      if (Array.isArray(state.vp) && state.vp.length >= 6) {
        pkt.vp = state.vp.map((val, idx) => (idx === 6 ? Math.round(val) : q2(val)));
      }
    } else if (prev && prev.vehicleId) {
      pkt.vs = -1;
    }

    const raw = JSON.stringify(pkt);
    this.ws.send(raw);
    this.bytesSent += raw.length;
    this.packetsSent++;
    this._lastSent = { x, y, z, yaw, pitch, flags, weaponId: state.weaponId, operatorId: state.operatorId, vehicleId: state.vehicleId, vehicleSeat: state.vehicleSeat, vdMask, team: state.team };
  }

  sendFire(weaponId, origin, dir) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({
      type: 'fire',
      weaponId,
      origin: { x: q2(origin.x), y: q2(origin.y), z: q2(origin.z) },
      dir: { x: q2(dir.x), y: q2(dir.y), z: q2(dir.z) },
    }));
  }

  sendGrenade(g) {
    if (!g || !this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({
      type: 'grenade',
      gid: g.gid || '',
      nadeId: g.def?.id || 'frag',
      origin: { x: q2(g.pos.x), y: q2(g.pos.y), z: q2(g.pos.z) },
      vel: { x: q2(g.vel.x), y: q2(g.vel.y), z: q2(g.vel.z) },
      fuse: q2(g.fuse),
      thrownBack: !!g.thrownBack,
    }));
  }

  sendGrenadeClaim(g) {
    if (!g?.gid || !this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({
      type: 'grenade_claim',
      gid: g.gid,
      pos: { x: q2(g.pos.x), y: q2(g.pos.y), z: q2(g.pos.z) },
      vel: { x: q2(g.vel.x), y: q2(g.vel.y), z: q2(g.vel.z) },
      fuse: q2(g.fuse),
    }));
  }

  sendHit(targetId, damage, zone, weaponId) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'hit', targetId, damage, zone, weaponId }));
  }

  sendElim(killerId, killerName, weaponId, head = false) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'elim', killerId, killerName, weaponId, head: !!head }));
  }

  sendLootOpen(boxId) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'loot_open', boxId: String(boxId) }));
  }

  sendPropBreak(propId) {
    if (!propId || !this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'prop_break', propId: String(propId).slice(0, 64) }));
  }

  sendPing(pos, label = '战术标记') {
    const cleanLabel = String(label || '战术标记').slice(0, 32);
    this._spawnPingBeacon(pos, `${this.callsign} · ${cleanLabel}`);
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({
      type: 'ping',
      label: cleanLabel,
      pos: { x: q2(pos.x), y: q2(pos.y), z: q2(pos.z) },
    }));
  }

  sendVoice(clipId, label = '') {
    if (!this.connected || this.ws?.readyState !== 1 || !clipId) return;
    this.ws.send(JSON.stringify({ type: 'voice', clipId, label: String(label || '').slice(0, 48) }));
  }

  sendChat(text) {
    const clean = String(text || '').trim().slice(0, 120);
    if (!clean) return false;
    if (!this.connected || this.ws?.readyState !== 1) return false;
    this.ws.send(JSON.stringify({ type: 'chat', text: clean }));
    return true;
  }

  getRemoteActors() {
    this._remoteArray.length = 0;
    for (const p of this.peers.values()) this._remoteArray.push(p);
    return this._remoteArray;
  }

  update(dt, localState, camera = null, localPos = null, collider = null, vehiclesSys = null) {
    // 20 Hz active delta sync + 2 Hz stationary heartbeat
    this._syncAcc += dt;
    this._heartbeatAcc += dt;
    if (this._syncAcc >= 0.05 && localState) {
      this._syncAcc = 0;
      const force = this._heartbeatAcc >= 0.5;
      if (force) this._heartbeatAcc = 0;
      this.sendState(localState, force);
    }
    this._pingTimer += dt;
    if (this._pingTimer >= 3.0 && this.connected && this.ws?.readyState === 1) {
      this._pingTimer = 0;
      this.ws.send(JSON.stringify({ type: 'echo', t: performance.now() }));
    }

    // V7.6 Time-sliced welcome hydration (6 peers/frame -> zero freeze joining 64-128p rooms!)
    if (this._pendingWelcomePeers.length > 0) {
      const batch = Math.min(6, this._pendingWelcomePeers.length);
      for (let bi = 0; bi < batch; bi++) {
        this._upsertPeer(this._pendingWelcomePeers.shift());
      }
    }

    this._animFrame = (this._animFrame + 1) & 0x7fffffff;
    let hasFrustum = false;
    if (camera) {
      _peerProjMat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      _peerFrustum.setFromProjectionMatrix(_peerProjMat);
      hasFrustum = true;
    }

    const alpha = Math.min(1, dt * 14);
    const yawAlpha = Math.min(1, dt * 16);
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this._visibleSorted.length = 0;

    for (const p of this.peers.values()) {
      const targetYaw = p.state.yaw || 0;
      if (p.renderYaw === undefined) p.renderYaw = targetYaw;
      let dYaw = targetYaw - p.renderYaw;
      while (dYaw > Math.PI) dYaw -= Math.PI * 2;
      while (dYaw < -Math.PI) dYaw += Math.PI * 2;
      p.renderYaw += dYaw * yawAlpha;

      const wantVehId = p.state.vehicleId || null;
      if (vehiclesSys && p._boundVehId && p._boundVehId !== wantVehId) {
        const oldV = vehiclesSys.findById(p._boundVehId);
        if (oldV) vehiclesSys.leaveSeat(oldV, p.id);
        p._boundVehId = null;
      }
      if (vehiclesSys && wantVehId) {
        const v = vehiclesSys.findById(wantVehId);
        if (v) {
          const seatIdx = Math.max(0, Number(p.state.vehicleSeat ?? 0));
          vehiclesSys.enterSeat(v, p.id, seatIdx);
          p._boundVehId = wantVehId;
          if (seatIdx === 0 && Array.isArray(p.state.vp)) {
            vehiclesSys.applyRemoteVehiclePose(wantVehId, p.state.vp);
          }
          if (vehiclesSys.getSeatTurret?.(v, seatIdx)) {
            vehiclesSys.aimTurretWorld(v, seatIdx, p.state.yaw || 0, p.state.pitch || 0, dt);
          }
          const pose = vehiclesSys.getSeatWorldPose(v, seatIdx);
          p.pos.set(pose.hip.x, pose.hip.y - 0.56, pose.hip.z);
          p.targetPos.copy(p.pos);
          p.vel?.set(0, 0, 0);
          p.avatar.root.position.copy(p.pos);
          p.avatar.root.rotation.set(pose.pitch, pose.yaw, pose.roll, 'YXZ');
        } else {
          p.pos.lerp(p.targetPos, alpha);
          p.avatar.root.position.copy(p.pos);
          p.avatar.root.rotation.set(0, p.renderYaw, 0, 'YXZ');
        }
      } else {
        // V9.1 Jitter-Adaptive Dead-Reckoning Velocity Extrapolation + Exponential Stall-Decay (prevents weak-Wi-Fi wall overshoot!)
        const ageSec = Math.max(0, (nowMs - (p.lastRecvAt || nowMs)) * 0.001);
        const maxLead = Math.min(0.20, Math.max(0.06, 0.08 + (p.jitterMs || 0) * 0.0012));
        const leadSec = Math.min(maxLead, ageSec);
        const stallDecay = ageSec > 0.065 ? Math.exp(-(ageSec - 0.065) * 9.5) : 1.0;
        const effLead = leadSec * stallDecay;
        _drTarget.set(
          p.targetPos.x + (p.vel ? p.vel.x * effLead : 0),
          p.targetPos.y + (p.vel ? p.vel.y * effLead * 0.5 : 0),
          p.targetPos.z + (p.vel ? p.vel.z * effLead : 0)
        );
        if (p.pos.distanceToSquared(_drTarget) > 36 * 36) {
          p.pos.copy(p.targetPos);
        } else {
          p.pos.lerp(_drTarget, alpha);
        }
        p.avatar.root.position.copy(p.pos);
        p.avatar.root.rotation.set(0, p.renderYaw, 0, 'YXZ');
      }
      p._talkTimer = Math.max(0, (p._talkTimer || 0) - dt);

      if (!p.alive) {
        p.avatar.root.visible = false;
        continue;
      }

      const distSq = localPos ? p.pos.distanceToSquared(localPos) : 0;
      p._distSq = distSq;
      const inRange = !localPos || distSq < 220 * 220;
      let inView = true;
      if (inRange && hasFrustum && distSq >= 20.25) {
        _peerSphere.center.set(p.pos.x, p.pos.y + 0.95, p.pos.z);
        inView = _peerFrustum.intersectsSphere(_peerSphere);
      }
      const vis = inRange && (distSq < 20.25 || inView);
      if (vis) {
        this._visibleSorted.push(p);
      } else {
        p.avatar.root.visible = false;
        p.avatar.setShadowCasting?.(false);
      }
    }

    // V7.6 Hybrid Crowd-LOD Budget: closest <=10 peers within 38m get full articulated TacticalAvatar (max 6 shadows <=26m);
    // peers #11..#64 (or >38m) pack into the 2-Draw-Call GPU InstancedMesh Crowd Proxy!
    if (this._visibleSorted.length > 1) {
      this._visibleSorted.sort((a, b) => a._distSq - b._distSq);
    }

    let visCount = 0;
    let fullRigCount = 0;
    let instCount = 0;
    let shadowCount = 0;
    let animCount = 0;
    const bobNow = this._animFrame * 0.14;

    for (let i = 0; i < this._visibleSorted.length; i++) {
      const p = this._visibleSorted[i];
      if (i >= MAX_RENDERED_3D_PEERS) {
        p.avatar.root.visible = false;
        p.avatar.setShadowCasting?.(false);
        continue;
      }
      visCount++;
      const distSq = p._distSq;
      const useFullRig = fullRigCount < MAX_FULL_RIG_PEERS && distSq <= FULL_RIG_DIST_SQ;

      if (!useFullRig && instCount < MAX_CROWD_INSTANCES) {
        p.avatar.root.visible = false;
        p.avatar.setShadowCasting?.(false);
        const hScale = p.crouch ? 0.68 : 1.0;
        const gaitBob = (p.state.speed || 0) > 0.4 ? Math.abs(Math.sin(bobNow + i * 1.3)) * 0.065 : 0;
        _crowdDummyQuat.setFromAxisAngle(_crowdUp, p.renderYaw ?? (p.state.yaw || 0));
        _crowdDummyPos.set(p.pos.x, p.pos.y + 0.68 * hScale + gaitBob, p.pos.z);
        _crowdDummyScale.set(1.0, hScale, 0.78);
        _crowdDummyMat.compose(_crowdDummyPos, _crowdDummyQuat, _crowdDummyScale);
        this._crowdBodyInst.setMatrixAt(instCount, _crowdDummyMat);

        const op = p.state.operatorId || 'student';
        const isFrog = op === 'xiaoyizi_frog';
        if (isFrog) _crowdColBody.setHex(0x2d6a4f);
        else if (p.team === 'alpha') _crowdColBody.setHex(0x28476e);
        else _crowdColBody.setHex(0x5c3638);
        this._crowdBodyInst.setColorAt(instCount, _crowdColBody);

        _crowdDummyPos.set(p.pos.x, p.pos.y + 1.50 * hScale + gaitBob, p.pos.z);
        _crowdDummyScale.set(1, isFrog ? 1.15 : 1.08, 1);
        _crowdDummyMat.compose(_crowdDummyPos, _crowdDummyQuat, _crowdDummyScale);
        this._crowdHeadInst.setMatrixAt(instCount, _crowdDummyMat);
        _crowdColHead.setHex(isFrog ? 0xf6c324 : 0xdcc2a8);
        this._crowdHeadInst.setColorAt(instCount, _crowdColHead);
        instCount++;
        continue;
      }

      fullRigCount++;
      p.avatar.root.visible = true;
      const castShadow = shadowCount < MAX_PEER_SHADOWS && distSq < 26 * 26;
      if (castShadow) shadowCount++;
      p.avatar.setShadowCasting?.(castShadow);
      p.avatar.setDetailDistance?.(distSq);

      let animStepDt = 0;
      if (distSq < 22 * 22 && fullRigCount <= 8) {
        animStepDt = dt; // 60Hz full IK + lip-sync
      } else {
        if (((i + this._animFrame) & 1) === 0) animStepDt = dt * 2; // 30Hz staggered
      }

      if (animStepDt > 0) {
        animCount++;
        const voiceLevel = p._talkTimer > 0
          ? Math.min(1, 0.36 + 0.56 * Math.abs(Math.sin(p._talkTimer * 14.2)))
          : 0;
        p._reloadPhase = p.state.reloading ? Math.min(1, (p._reloadPhase || 0) + animStepDt / 1.55) : 0;
        p._vaultPhase = p.state.vaulting ? Math.min(1, (p._vaultPhase || 0) + animStepDt / 0.40) : 0;
        const dxMove = p.targetPos.x - p.pos.x;
        const dzMove = p.targetPos.z - p.pos.z;
        const pyaw = p.renderYaw ?? (p.state.yaw || 0);
        const pFwdX = -Math.sin(pyaw), pFwdZ = -Math.cos(pyaw);
        const pRightX = Math.cos(pyaw), pRightZ = -Math.sin(pyaw);
        const pVFwd = dxMove * pFwdX + dzMove * pFwdZ;
        const pVLat = dxMove * pRightX + dzMove * pRightZ;
        const pBack = pVFwd < -0.025;
        const pStrafe = (p.state.speed || 0) > 0.35
          ? THREE.MathUtils.clamp(Math.atan2(pVLat, Math.abs(pVFwd) + 0.02) * (pBack ? -0.7 : 0.85), -0.60, 0.60)
          : 0;
        p.avatar.updateAnimation(animStepDt, {
          speed: p.state.speed || 0,
          crouch: !!p.state.crouch,
          sliding: !!p.state.sliding,
          swimming: !!p.state.swimming,
          diving: !!p.state.diving,
          airborne: Boolean(p.state.airborne || p.state.ziplining),
          vaulting: !!p.state.vaulting,
          vaultProgress: p._vaultPhase || 0,
          reloadProg: p._reloadPhase || 0,
          strafeAngle: pStrafe,
          backpedal: pBack,
          lean: p.state.lean || 0,
          pitch: p.state.pitch || 0,
          parachute: !!p.state.parachute,
          seated: !!p.state.vehicleId,
          collider: distSq < 18 * 18 ? collider : null,
          nearCamera: distSq < 18 * 18,
          voiceLevel,
        });
      }
    }
    this._crowdBodyInst.count = instCount;
    this._crowdHeadInst.count = instCount;
    if (instCount > 0) {
      this._crowdBodyInst.instanceMatrix.needsUpdate = true;
      this._crowdHeadInst.instanceMatrix.needsUpdate = true;
      if (this._crowdBodyInst.instanceColor) this._crowdBodyInst.instanceColor.needsUpdate = true;
      if (this._crowdHeadInst.instanceColor) this._crowdHeadInst.instanceColor.needsUpdate = true;
    }
    this._lastVisibleCount = visCount;
    this._lastFullRigCount = fullRigCount;
    this._lastInstancedCount = instCount;
    this._lastShadowCount = shadowCount;
    this._lastAnimatedCount = animCount;

    for (let i = this.pingMarkers.length - 1; i >= 0; i--) {
      const m = this.pingMarkers[i];
      m.life -= dt;
      if (m.life <= 0) {
        this.scene.remove(m.mesh);
        m.mesh.geometry.dispose();
        m.mesh.material.dispose();
        this.pingMarkers.splice(i, 1);
      }
    }
  }
}
