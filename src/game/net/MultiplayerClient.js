import * as THREE from 'three';
import { TacticalAvatar } from '../entities/TacticalAvatar.js';

/**
 * SDZGTA 多人联机实时 WebSocket 客户端（含远程特勤角色插值渲染、3D 战术标点与离线单机无缝回退）
 */
export class MultiplayerClient {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;
    this.ws = null;
    this.connected = false;
    this.localId = 'local';
    this.roomId = 'sdz-main';
    this.callsign = `特勤-${Math.floor(100 + Math.random() * 899)}`;
    this.peers = new Map(); // id -> { state, targetPos, pos, avatar, lastUpdate }
    this.pingMarkers = [];
    this.latencyMs = 0;
    this._syncAcc = 0;
    this._pingTimer = 0;
  }

  connect(roomId = 'sdz-main', callsign = null) {
    this.roomId = roomId || 'sdz-main';
    if (callsign) this.callsign = callsign;
    this.disconnect();

    if (typeof window === 'undefined' || location.protocol === 'file:') {
      this.callbacks.onStatus?.('离线单机演训模式');
      return;
    }

    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const url = `${proto}//${location.host}/ws?room=${encodeURIComponent(this.roomId)}&name=${encodeURIComponent(this.callsign)}`;
    try {
      const ws = new WebSocket(url);
      this.ws = ws;
      ws.onopen = () => {
        this.connected = true;
        this.callbacks.onStatus?.(`已联机 · 房间 ${this.roomId}`);
      };
      ws.onmessage = (ev) => this._handleMessage(ev.data);
      ws.onclose = () => {
        this.connected = false;
        this.callbacks.onStatus?.('本地演训模式（等待重连）');
      };
      ws.onerror = () => {
        this.connected = false;
      };
    } catch {
      this.connected = false;
    }
  }

  disconnect() {
    if (this.ws) {
      try { this.ws.close(); } catch {}
      this.ws = null;
    }
    this.connected = false;
    for (const p of this.peers.values()) this.scene.remove(p.avatar.root);
    this.peers.clear();
  }

  _upsertPeer(state) {
    if (!state || state.id === this.localId) return;
    let entry = this.peers.get(state.id);
    if (!entry) {
      const avatar = new TacticalAvatar({ team: 'alpha', role: 'operator', weaponId: state.weaponId || 'qbz191' });
      this.scene.add(avatar.root);
      entry = {
        id: state.id,
        name: state.name || state.id,
        team: state.team || 'alpha',
        scale: 1.0,
        state: { ...state },
        pos: new THREE.Vector3(state.x || 0, state.y || 0, state.z || 0),
        targetPos: new THREE.Vector3(state.x || 0, state.y || 0, state.z || 0),
        alive: state.alive !== false,
        crouch: !!state.crouch,
        avatar,
      };
      avatar.root.position.copy(entry.pos);
      this.peers.set(state.id, entry);
      this.callbacks.onRosterChange?.(this.peers.size + 1);
    } else {
      Object.assign(entry.state, state);
      entry.targetPos.set(state.x || 0, state.y || 0, state.z || 0);
      entry.alive = state.alive !== false;
      entry.crouch = !!state.crouch;
      entry.avatar.root.visible = entry.alive;
      if (state.weaponId) entry.avatar.setWeapon(state.weaponId);
    }
  }

  _handleMessage(raw) {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    if (msg.type === 'welcome') {
      this.localId = msg.id;
      for (const peer of msg.peers || []) this._upsertPeer(peer);
      this.callbacks.onRosterChange?.(this.peers.size + 1);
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
      this.callbacks.onRemoteFire?.(msg);
    } else if (msg.type === 'peer_hit') {
      if (msg.targetId === this.localId) this.callbacks.onLocalHit?.(msg);
    } else if (msg.type === 'tactical_ping') {
      this._spawnPingBeacon(msg.pos, msg.name);
      this.callbacks.onNotice?.(`${msg.name} 标记了战术位置`);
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

  sendState(state) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'state', ...state }));
  }

  sendFire(weaponId, origin, dir) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({
      type: 'fire',
      weaponId,
      origin: { x: origin.x, y: origin.y, z: origin.z },
      dir: { x: dir.x, y: dir.y, z: dir.z },
    }));
  }

  sendHit(targetId, damage, zone, weaponId) {
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'hit', targetId, damage, zone, weaponId }));
  }

  sendPing(pos) {
    this._spawnPingBeacon(pos, this.callsign);
    if (!this.connected || this.ws?.readyState !== 1) return;
    this.ws.send(JSON.stringify({ type: 'ping', pos: { x: pos.x, y: pos.y, z: pos.z } }));
  }

  getRemoteActors() {
    return Array.from(this.peers.values());
  }

  update(dt, localState) {
    // 20 Hz state sync
    this._syncAcc += dt;
    if (this._syncAcc >= 0.05 && localState) {
      this._syncAcc = 0;
      this.sendState(localState);
    }
    this._pingTimer += dt;
    if (this._pingTimer >= 3.0 && this.connected && this.ws?.readyState === 1) {
      this._pingTimer = 0;
      this.ws.send(JSON.stringify({ type: 'echo', t: performance.now() }));
    }

    // Smooth remote peer interpolation
    const alpha = Math.min(1, dt * 14);
    for (const p of this.peers.values()) {
      p.pos.lerp(p.targetPos, alpha);
      p.avatar.root.position.copy(p.pos);
      p.avatar.root.rotation.y = p.state.yaw || 0;
      p.avatar.updateAnimation(dt, {
        speed: p.state.speed || 0,
        crouch: !!p.state.crouch,
        lean: p.state.lean || 0,
        pitch: p.state.pitch || 0,
        parachute: !!p.state.parachute,
        seated: !!p.state.vehicleId,
      });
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
