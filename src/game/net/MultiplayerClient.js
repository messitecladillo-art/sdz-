import * as THREE from 'three';
import { TacticalAvatar } from '../entities/TacticalAvatar.js';

const q2 = (v) => Math.round((Number(v) || 0) * 100) / 100;
const _peerFrustum = new THREE.Frustum();
const _peerProjMat = new THREE.Matrix4();
const _peerSphere = new THREE.Sphere(new THREE.Vector3(), 1.95);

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
  }

  _resolveWsUrl(roomId, callsign, teamPref) {
    const qs = `?room=${encodeURIComponent(roomId)}&name=${encodeURIComponent(callsign)}&team=${encodeURIComponent(teamPref || 'auto')}`;
    const urlParams = new URLSearchParams(location.search);
    const customWs = urlParams.get('ws') || (typeof window !== 'undefined' ? window.__SDZGTA_WS__ : null);
    if (customWs) {
      const base = String(customWs).replace(/\/+$/, '');
      return base.endsWith('/ws') ? `${base}${qs}` : `${base}/ws${qs}`;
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
    for (const p of this.peers.values()) this.scene.remove(p.avatar.root);
    this.peers.clear();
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
      const avatar = new TacticalAvatar({
        team: state.team || 'bravo',
        role: 'operator',
        operatorId: state.operatorId || 'student',
        weaponId: state.weaponId || 'qbz191',
      });
      avatar.upgradeToSkinnedIfReady?.();
      this.scene.add(avatar.root);
      entry = {
        id: state.id,
        name: state.name || state.id,
        team: state.team || 'bravo',
        scale: 1.0,
        state: { ...state },
        pos: new THREE.Vector3(state.x || 0, state.y || 0, state.z || 0),
        targetPos: new THREE.Vector3(state.x || 0, state.y || 0, state.z || 0),
        alive: state.alive !== false,
        crouch: !!state.crouch,
        kills: state.kills || 0,
        _talkTimer: 0,
        avatar,
      };
      avatar.root.position.copy(entry.pos);
      this.peers.set(state.id, entry);
      this.callbacks.onRosterChange?.(this.peers.size + 1);
    } else {
      Object.assign(entry.state, state);
      if (state.team) entry.team = state.team;
      entry.targetPos.set(state.x || 0, state.y || 0, state.z || 0);
      entry.alive = state.alive !== false;
      entry.crouch = !!state.crouch;
      if (!entry.alive) entry.avatar.root.visible = false;
      if (state.weaponId) entry.avatar.setWeapon(state.weaponId);
      if (state.operatorId) entry.avatar.setOperator(state.operatorId);
    }
  }

  _applyCompactPeer(msg) {
    const p = msg.p;
    if (!Array.isArray(p) || p.length < 6) return;
    const flags = msg.f || 0;
    const expanded = {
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
    };
    if (msg.tm) expanded.team = msg.tm;
    if (msg.w) expanded.weaponId = msg.w;
    if (msg.o) expanded.operatorId = msg.o;
    if (msg.v !== undefined) expanded.vehicleId = msg.v;
    if (msg.vs !== undefined) expanded.vehicleSeat = Number(msg.vs);
    if (Array.isArray(msg.vp)) expanded.vp = msg.vp;
    if (msg.v === null) { expanded.vehicleSeat = -1; expanded.vp = null; }
    this._upsertPeer(expanded);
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
      for (const peer of msg.peers || []) this._upsertPeer(peer);
      this.callbacks.onWelcome?.(msg);
      this.callbacks.onRosterChange?.(this.peers.size + 1);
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
        this.scene.remove(p.avatar.root);
        this.peers.delete(msg.id);
        this.callbacks.onRosterChange?.(this.peers.size + 1);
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
      (state.reloading ? 256 : 0);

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

    this._animFrame = (this._animFrame + 1) & 0x7fffffff;
    let hasFrustum = false;
    if (camera) {
      _peerProjMat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      _peerFrustum.setFromProjectionMatrix(_peerProjMat);
      hasFrustum = true;
    }

    const alpha = Math.min(1, dt * 14);
    let idx = 0;
    for (const p of this.peers.values()) {
      idx++;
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
          // V5.2 Real-Time Multiplayer Co-Op Turret Yaw/Pitch Aiming (zero extra packet overhead!)
          if (vehiclesSys.getSeatTurret?.(v, seatIdx)) {
            vehiclesSys.aimTurretWorld(v, seatIdx, p.state.yaw || 0, p.state.pitch || 0, dt);
          }
          const pose = vehiclesSys.getSeatWorldPose(v, seatIdx);
          p.pos.set(pose.hip.x, pose.hip.y - 0.56, pose.hip.z);
          p.targetPos.copy(p.pos);
          p.avatar.root.position.copy(p.pos);
          p.avatar.root.rotation.set(pose.pitch, pose.yaw, pose.roll, 'YXZ');
        } else {
          p.pos.lerp(p.targetPos, alpha);
          p.avatar.root.position.copy(p.pos);
          p.avatar.root.rotation.set(0, p.state.yaw || 0, 0, 'YXZ');
        }
      } else {
        p.pos.lerp(p.targetPos, alpha);
        p.avatar.root.position.copy(p.pos);
        p.avatar.root.rotation.set(0, p.state.yaw || 0, 0, 'YXZ');
      }
      p._talkTimer = Math.max(0, (p._talkTimer || 0) - dt);

      if (!p.alive) {
        p.avatar.root.visible = false;
        continue;
      }

      // V3.6 Frustum + Distance Tiered 44-Bone LOD for 64-Player Website Rooms!
      const distSq = localPos ? p.pos.distanceToSquared(localPos) : 0;
      const inRange = !localPos || distSq < 220 * 220;
      let inView = true;
      if (inRange && hasFrustum && distSq >= 20.25) {
        _peerSphere.center.set(p.pos.x, p.pos.y + 0.95, p.pos.z);
        inView = _peerFrustum.intersectsSphere(_peerSphere);
      }
      const vis = inRange && (distSq < 20.25 || inView);
      p.avatar.root.visible = vis;
      if (!vis) continue;

      p.avatar.setShadowCasting?.(distSq < 42 * 42);
      p.avatar.setDetailDistance?.(distSq);
      let animStepDt = 0;
      if (distSq < 36 * 36) {
        animStepDt = dt; // 60Hz full IK + lip-sync
      } else if (distSq < 95 * 95) {
        if (((idx + this._animFrame) & 1) === 0) animStepDt = dt * 2; // 30Hz staggered
      } else if (((idx + this._animFrame) & 3) === 0) {
        animStepDt = dt * 4; // 15Hz far-range (smooth inside 9.5x AWM PiP!)
      }

      if (animStepDt > 0) {
        const voiceLevel = p._talkTimer > 0
          ? Math.min(1, 0.36 + 0.56 * Math.abs(Math.sin(p._talkTimer * 14.2)))
          : 0;
        p._reloadPhase = p.state.reloading ? Math.min(1, (p._reloadPhase || 0) + animStepDt / 1.55) : 0;
        p._vaultPhase = p.state.vaulting ? Math.min(1, (p._vaultPhase || 0) + animStepDt / 0.40) : 0;
        const dxMove = p.targetPos.x - p.pos.x;
        const dzMove = p.targetPos.z - p.pos.z;
        const pyaw = p.state.yaw || 0;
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
          vaulting: !!p.state.vaulting,
          vaultProgress: p._vaultPhase || 0,
          reloadProg: p._reloadPhase || 0,
          strafeAngle: pStrafe,
          backpedal: pBack,
          lean: p.state.lean || 0,
          pitch: p.state.pitch || 0,
          parachute: !!p.state.parachute,
          seated: !!p.state.vehicleId,
          collider: distSq < 20 * 20 ? collider : null,
          nearCamera: distSq < 20 * 20,
          voiceLevel,
        });
      }
    }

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
