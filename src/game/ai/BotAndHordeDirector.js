import * as THREE from 'three';
import { TACTICAL_STOPS, siteToWorld, campusAreaName } from '../../engine/CampusCoords.js';
import { TacticalAvatar } from '../entities/TacticalAvatar.js';

const _toTarget = new THREE.Vector3();
const _muzzle = new THREE.Vector3();
const _losHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };

const BOT_WEAPONS = ['qbz191', 'akm', 'mp5k', 's12k', 'awm'];
const DIFFICULTY_CFG = {
  recruit: { acc: 0.14, react: 1.15, speed: 3.6, hpMult: 0.8 },
  standard: { acc: 0.08, react: 0.72, speed: 4.4, hpMult: 1.0 },
  ace: { acc: 0.04, react: 0.42, speed: 5.2, hpMult: 1.25 },
};

/**
 * SDZGTA 三大核心模式（GTA5开放世界沙盒 / PUBG大逃杀缩圈 / L4D2智械狂潮PVE）
 * 统一 AI 战术 Bot 与 PVE 导演控制器（含 3 名可救援友军小队 + 特感仿生体 + 电磁缩圈 + 超级空投箱）
 */
export class BotAndHordeDirector {
  constructor(scene, collider, weaponSys, vfx, audio) {
    this.scene = scene;
    this.collider = collider;
    this.weaponSys = weaponSys;
    this.vfx = vfx;
    this.audio = audio;

    this.mode = 'sandbox'; // 'sandbox' | 'pubg' | 'pve'
    this.botCount = 12;
    this.difficulty = 'standard';
    this.bots = [];
    this.nextBotId = 1;

    // Mode 1 (GTA5 Sandbox): Wanted Escalation 0-5 Stars & Stunt Rings
    this.wantedLevel = 0;
    this.wantedScore = 0;
    this.stuntRings = [];
    this.ringsCleared = 0;

    // Mode 2 (PUBG Battle Royale): Electromagnetic Blue-Zone & Supply Airdrops
    this.zoneCenter = siteToWorld(126, 200, 0);
    this.zoneRadius = 210;
    this.zoneTargetRadius = 210;
    this.zonePhase = 1;
    this.zoneTimer = 35;
    this.zoneMesh = this._buildBlueZoneMesh();
    this.scene.add(this.zoneMesh);
    this.airdrops = [];
    this.matchVictory = false;

    // Mode 3 (L4D2 PVE Co-op Horde): Waves, Special Synths, Extraction Zone
    this.pveWave = 1;
    this.pveRemaining = 0;
    this.pveSpawnTimer = 0;
    this.pveExtracted = false;
    this.extractionBeacon = this._buildExtractionBeacon();
    this.scene.add(this.extractionBeacon);

    this.waypoints = TACTICAL_STOPS.map((s) => ({
      name: s.name,
      pos: siteToWorld(s.x, s.y, s.z),
      indoor: s.indoor,
    }));
  }

  _buildBlueZoneMesh() {
    const geo = new THREE.CylinderGeometry(1, 1, 140, 48, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x2699ff,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.y = 65;
    m.visible = false;
    return m;
  }

  _buildExtractionBeacon() {
    const g = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.8, 2.2, 65, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x38f2a8, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
    );
    beam.position.y = 32;
    g.add(beam);
    const pad = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.2, 24),
      new THREE.MeshBasicMaterial({ color: 0x38f2a8, side: THREE.DoubleSide })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = 0.06;
    g.add(pad);
    // 成达楼四层东草坪直升机撤离点
    g.position.copy(siteToWorld(128.0, 108.0, 11.22));
    g.visible = false;
    return g;
  }

  clearAll() {
    for (const b of this.bots) this.scene.remove(b.avatar.root);
    this.bots = [];
    for (const a of this.airdrops) this.scene.remove(a.group);
    this.airdrops = [];
    for (const r of this.stuntRings) this.scene.remove(r.mesh);
    this.stuntRings = [];
    this.zoneMesh.visible = false;
    this.extractionBeacon.visible = false;
    this.matchVictory = false;
    this.pveExtracted = false;
  }

  configureMode(mode, botCount = this.botCount, difficulty = this.difficulty, playerPos = null) {
    this.clearAll();
    this.mode = mode;
    this.botCount = Math.max(0, Math.min(24, Number(botCount) || 0));
    this.difficulty = DIFFICULTY_CFG[difficulty] ? difficulty : 'standard';
    this.wantedLevel = 0;
    this.wantedScore = 0;
    this.ringsCleared = 0;

    if (mode === 'sandbox') {
      this._setupSandboxStuntRings();
      const count = this.botCount;
      for (let i = 0; i < count; i++) {
        const team = i < Math.ceil(count * 0.25) ? 'alpha' : 'bravo';
        this._spawnBot({ team, role: 'operator', stopIdx: (i * 3 + 2) % this.waypoints.length });
      }
    } else if (mode === 'pubg') {
      this.zoneCenter.copy(siteToWorld(128, 195, 0));
      this.zoneRadius = 215;
      this.zoneTargetRadius = 115;
      this.zonePhase = 1;
      this.zoneTimer = 30;
      this.zoneMesh.visible = true;
      this.zoneMesh.position.set(this.zoneCenter.x, 65, this.zoneCenter.z);
      this.zoneMesh.scale.set(this.zoneRadius, 1, this.zoneRadius);

      const count = Math.max(6, this.botCount);
      for (let i = 0; i < count; i++) {
        this._spawnBot({ team: 'ffa', role: 'operator', stopIdx: (i + 1) % this.waypoints.length });
      }
      // Spawn iconic PUBG Airdrop Crates (孔子广场 & 田径场)
      this.spawnAirdrop(siteToWorld(96.0, 336.0, 0.12));
      this.spawnAirdrop(siteToWorld(190.0, 168.0, 0.14));
    } else if (mode === 'pve') {
      // L4D2 Co-op: 3 Friendly AI Squadmates + Wave 1 Rogue Synth Horde
      const basePos = playerPos || siteToWorld(120.88, 390.0, 0.12);
      for (let i = 0; i < 3; i++) {
        const offset = new THREE.Vector3((i - 1) * 2.4, 0, -2.2);
        this._spawnBot({
          team: 'alpha',
          role: 'operator',
          name: `Alpha-${i + 2} 战术队友`,
          customPos: basePos.clone().add(offset),
        });
      }
      this.pveWave = 1;
      this.pveRemaining = 8;
      this.pveSpawnTimer = 1.5;
      this.extractionBeacon.visible = true;
      this._spawnPveWaveBatch(basePos, 5);
    }
  }

  _setupSandboxStuntRings() {
    const ringSpots = [
      siteToWorld(132, 315, 2.6), // 林荫道地面车环
      siteToWorld(82, 268, 1.5),  // 砚池水面快艇环
      siteToWorld(170, 160, 28),  // 田径场上空直升机环
      siteToWorld(124, 108, 22),  // 成达楼上空环
    ];
    const mat = new THREE.MeshBasicMaterial({ color: 0xffc83d, side: THREE.DoubleSide });
    for (const p of ringSpots) {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.22, 8, 24), mat.clone());
      mesh.position.copy(p);
      this.scene.add(mesh);
      this.stuntRings.push({ pos: p, mesh, cleared: false });
    }
  }

  spawnAirdrop(worldPos) {
    const g = new THREE.Group();
    const pos = this.collider ? this.collider.spawn(worldPos.x, worldPos.z, worldPos.y) : worldPos.clone();
    g.position.copy(pos);

    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.35, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x1e4d8a, roughness: 0.52, metalness: 0.25 })
    );
    crate.position.y = 0.68;
    crate.castShadow = true;
    g.add(crate);

    const tarp = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 0.34, 1.56),
      new THREE.MeshStandardMaterial({ color: 0xc22b2b, roughness: 0.65 })
    );
    tarp.position.y = 1.24;
    g.add(tarp);

    // Tall translucent red-cyan flare beacon column
    const flare = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.75, 42, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xff4d4d, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false })
    );
    flare.position.y = 22;
    g.add(flare);

    this.scene.add(g);
    const drop = { id: `drop_${this.airdrops.length + 1}`, pos, group: g, looted: false };
    this.airdrops.push(drop);
    return drop;
  }

  _spawnBot({ team, role = 'operator', name = null, stopIdx = 0, customPos = null }) {
    const wp = this.waypoints[stopIdx % this.waypoints.length];
    const base = customPos || wp.pos;
    const pos = this.collider ? this.collider.spawn(base.x + (Math.random() - 0.5) * 3, base.z + (Math.random() - 0.5) * 3, base.y) : base.clone();

    const cfg = DIFFICULTY_CFG[this.difficulty];
    const weaponId = BOT_WEAPONS[this.nextBotId % BOT_WEAPONS.length];
    const avatar = new TacticalAvatar({ team, role, weaponId });
    avatar.root.position.copy(pos);
    this.scene.add(avatar.root);

    const baseHp =
      role === 'juggernaut' ? 420 :
      role === 'pouncer' ? 145 :
      role === 'disruptor' ? 130 :
      role === 'rusher' ? 75 : 100;

    const bot = {
      id: `bot_${this.nextBotId++}`,
      name: name || (
        team === 'synth'
          ? (role === 'juggernaut' ? '重装巨像 [Tank]' : role === 'pouncer' ? '猎跃仿生体 [Hunter]' : role === 'disruptor' ? '脉冲投掷体 [Spitter]' : `疾袭仿生体-${this.nextBotId}`)
          : `${team === 'alpha' ? 'Alpha' : 'Bravo'}-Bot${this.nextBotId}`
      ),
      team,
      role,
      scale: avatar.scale,
      avatar,
      pos,
      yaw: Math.random() * Math.PI * 2,
      pitch: 0,
      hp: Math.round(baseHp * cfg.hpMult),
      maxHp: Math.round(baseHp * cfg.hpMult),
      armor: team === 'synth' ? (role === 'juggernaut' ? 120 : 0) : 60,
      alive: true,
      crouch: false,
      weaponId,
      fireCd: 0.4 + Math.random() * 0.8,
      targetWp: (stopIdx + 1) % this.waypoints.length,
      strafeDir: Math.random() < 0.5 ? 1 : -1,
      strafeTimer: 2 + Math.random() * 2,
      respawnTimer: 0,
      leapCd: 2.5,
    };
    this.bots.push(bot);
    return bot;
  }

  _spawnPveWaveBatch(playerPos, count) {
    const roles = ['rusher', 'rusher', 'rusher', 'pouncer', 'disruptor', 'juggernaut'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = 24 + Math.random() * 22;
      const candidate = new THREE.Vector3(playerPos.x + Math.cos(a) * dist, playerPos.y, playerPos.z + Math.sin(a) * dist);
      const role = this.pveWave >= 2 && i === count - 1 ? 'juggernaut' : roles[i % (this.pveWave === 1 ? 5 : 6)];
      this._spawnBot({ team: 'synth', role, customPos: candidate });
    }
  }

  triggerWanted(delta = 1, playerPos = null) {
    if (this.mode !== 'sandbox') return;
    this.wantedScore += delta;
    const nextStar = Math.min(5, Math.floor(this.wantedScore / 2) + 1);
    if (nextStar > this.wantedLevel) {
      this.wantedLevel = nextStar;
      if (playerPos) {
        this._spawnBot({
          team: 'bravo',
          role: 'operator',
          name: `警戒响应特勤-${this.wantedLevel}★`,
          customPos: playerPos.clone().add(new THREE.Vector3(24, 0, -18)),
        });
      }
    }
  }

  damageBot(bot, rawDamage, zone, attackerId, onEliminated) {
    if (!bot.alive) return { eliminated: false, damage: 0 };
    const armorMit = bot.armor > 0 ? 0.65 : 1.0;
    const dealt = Math.max(4, Math.round(rawDamage * armorMit));
    if (bot.armor > 0) bot.armor = Math.max(0, bot.armor - Math.round(dealt * 0.45));
    bot.hp -= dealt;

    if (bot.hp <= 0) {
      bot.alive = false;
      bot.avatar.root.visible = false;
      bot.respawnTimer = this.mode === 'sandbox' ? 9.0 : -1;
      // Zero-gore Digital Voxel Deconstruction!
      const color = bot.team === 'synth' ? 0xff622e : bot.team === 'bravo' ? 0xffb833 : 0x38e8ff;
      this.vfx?.spawnDigitalDeconstruct(bot.pos, color);
      if (onEliminated) onEliminated(bot, attackerId, zone === 'head');
      return { eliminated: true, damage: dealt };
    }
    return { eliminated: false, damage: dealt };
  }

  getCombatActors(localActor, remoteActors = []) {
    const out = [];
    if (localActor) out.push(localActor);
    for (const r of remoteActors) out.push(r);
    for (const b of this.bots) if (b.alive) out.push(b);
    return out;
  }

  update(dt, localPlayer, remotePlayers, callbacks) {
    const cfg = DIFFICULTY_CFG[this.difficulty];
    const allTargets = this.getCombatActors(localPlayer, remotePlayers);

    // 1. Sandbox Stunt Rings check
    if (this.mode === 'sandbox') {
      for (const r of this.stuntRings) {
        r.mesh.rotation.y += dt * 1.4;
        if (!r.cleared && localPlayer.pos.distanceTo(r.pos) < 5.5) {
          r.cleared = true;
          r.mesh.material.color.setHex(0x38f2a8);
          this.ringsCleared++;
          callbacks?.onNotice?.(`穿环演训完成 (${this.ringsCleared}/${this.stuntRings.length})`);
        }
      }
    }

    // 2. PUBG Blue-Zone Shrink & Airdrop Pickup
    if (this.mode === 'pubg') {
      this.zoneTimer -= dt;
      if (this.zoneTimer <= 0) {
        this.zonePhase = Math.min(5, this.zonePhase + 1);
        this.zoneTargetRadius = Math.max(18, this.zoneRadius * 0.56);
        this.zoneTimer = 28;
        callbacks?.onNotice?.(`电磁演训圈进入第 ${this.zonePhase} 阶段收缩！`);
      }
      if (this.zoneRadius > this.zoneTargetRadius) {
        this.zoneRadius = Math.max(this.zoneTargetRadius, this.zoneRadius - dt * 3.2);
        this.zoneMesh.scale.set(this.zoneRadius, 1, this.zoneRadius);
      }
      // Electromagnetic ring damage if outside
      const pDist = Math.hypot(localPlayer.pos.x - this.zoneCenter.x, localPlayer.pos.z - this.zoneCenter.z);
      if (localPlayer.alive && pDist > this.zoneRadius) {
        callbacks?.onZoneDamage?.(dt * (2.5 + this.zonePhase * 1.8));
      }
      // Loot Airdrop check
      for (const d of this.airdrops) {
        if (!d.looted && localPlayer.pos.distanceTo(d.pos) < 3.2) {
          d.looted = true;
          d.group.visible = false;
          this.weaponSys.resupplyAll();
          callbacks?.onAirdropLoot?.(d);
        }
      }
      const aliveHostiles = this.bots.filter((b) => b.alive).length;
      if (!this.matchVictory && aliveHostiles === 0 && this.bots.length > 0 && localPlayer.alive) {
        this.matchVictory = true;
        callbacks?.onVictory?.('大吉大利 · 省丹中战术竞技演训优胜！');
      }
    }

    // 3. L4D2 PVE Horde Director & Extraction
    if (this.mode === 'pve') {
      const aliveSynths = this.bots.filter((b) => b.alive && b.team === 'synth').length;
      if (this.pveRemaining > 0 && aliveSynths < 10) {
        this.pveSpawnTimer -= dt;
        if (this.pveSpawnTimer <= 0) {
          const n = Math.min(3, this.pveRemaining);
          this.pveRemaining -= n;
          this._spawnPveWaveBatch(localPlayer.pos, n);
          this.pveSpawnTimer = 5.5;
        }
      } else if (this.pveRemaining <= 0 && aliveSynths === 0 && !this.pveExtracted) {
        this.pveWave++;
        if (this.pveWave <= 3) {
          this.pveRemaining = 6 + this.pveWave * 3;
          this.pveSpawnTimer = 4.0;
          callbacks?.onNotice?.(`第 ${this.pveWave} 波智械狂潮来袭！注意特感仿生体！`);
        }
      }
      // Extraction at Chengda 4F Twin-Lawn Helipad
      if (!this.pveExtracted && localPlayer.pos.distanceTo(this.extractionBeacon.position) < 4.5 && this.pveWave >= 2) {
        this.pveExtracted = true;
        callbacks?.onVictory?.('成达楼四层停机坪撤离成功 · PVE 协同演训通关！');
      }
    }

    // 4. Update all Bots (Navigation + Cover Strafe + Shooting + PVE Squad Revive)
    for (let i = 0; i < this.bots.length; i++) {
      const b = this.bots[i];
      if (!b.alive) {
        if (b.respawnTimer > 0) {
          b.respawnTimer -= dt;
          if (b.respawnTimer <= 0) {
            const wp = this.waypoints[Math.floor(Math.random() * this.waypoints.length)];
            b.pos.copy(this.collider.spawn(wp.pos.x, wp.pos.z, wp.pos.y));
            b.hp = b.maxHp;
            b.armor = 60;
            b.alive = true;
            b.avatar.root.visible = true;
          }
        }
        continue;
      }

      // Friendly PVE squadmate auto-revive if player is downed!
      if (this.mode === 'pve' && b.team === 'alpha' && localPlayer.downed) {
        const dPlayer = b.pos.distanceTo(localPlayer.pos);
        if (dPlayer < 2.8) {
          callbacks?.onSquadRevive?.(b.name);
        }
      }

      // Find nearest visible hostile
      let enemy = null;
      let bestDist = b.team === 'synth' ? 75 : 68;
      for (let j = 0; j < allTargets.length; j++) {
        const t = allTargets[j];
        if (!t.alive || t.id === b.id) continue;
        if (b.team === t.team && b.team !== 'ffa') continue;
        if (this.vfx?.isInsideSmoke(t.pos)) continue; // Volumetric smoke hides from AI!
        const d = b.pos.distanceTo(t.pos);
        if (d < bestDist) {
          bestDist = d;
          enemy = t;
        }
      }

      let moveX = 0, moveZ = 0, moveSpeed = cfg.speed;
      if (b.team === 'synth') {
        // L4D2 Horde pursuit & special attacks
        const chase = enemy || localPlayer;
        _toTarget.subVectors(chase.pos, b.pos);
        const dist = Math.hypot(_toTarget.x, _toTarget.z);
        b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);
        const speedMult = b.role === 'rusher' ? 1.38 : b.role === 'pouncer' ? 1.5 : b.role === 'juggernaut' ? 0.92 : 1.05;
        moveSpeed = cfg.speed * speedMult;

        if (dist > 1.8) {
          moveX = (_toTarget.x / dist) * moveSpeed;
          moveZ = (_toTarget.z / dist) * moveSpeed;
        } else {
          // Melee / Shockwave strike on player or ally bot
          b.fireCd -= dt;
          if (b.fireCd <= 0) {
            b.fireCd = b.role === 'juggernaut' ? 1.45 : 0.95;
            const dmg = b.role === 'juggernaut' ? 32 : b.role === 'pouncer' ? 18 : 11;
            if (chase.id === 'local') callbacks?.onPlayerDamaged?.(dmg, b.name, b.pos);
            else if (chase.avatar) this.damageBot(chase, dmg, 'torso', b.id, callbacks?.onBotEliminated);
          }
        }
        // Disruptor (Spitter-class) ranged EMP pulse lob
        if (b.role === 'disruptor' && dist > 6 && dist < 24) {
          b.fireCd -= dt;
          if (b.fireCd <= 0) {
            b.fireCd = 3.2;
            _muzzle.copy(b.pos).add(new THREE.Vector3(0, 1.4, 0));
            const dir = chase.pos.clone().add(new THREE.Vector3(0, 1.0, 0)).sub(_muzzle).normalize();
            this.weaponSys.spawnExternalShot(b.id, b.team, 'mp5k', _muzzle, dir, localPlayer.pos);
          }
        }
      } else if (b.team === 'alpha' && this.mode === 'pve' && (!enemy || bestDist > 32)) {
        // Follow player smoothly in L4D2 co-op mode
        const dP = b.pos.distanceTo(localPlayer.pos);
        if (dP > 5.5) {
          _toTarget.subVectors(localPlayer.pos, b.pos);
          const len = Math.hypot(_toTarget.x, _toTarget.z) || 1;
          b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);
          moveX = (_toTarget.x / len) * (cfg.speed * 1.15);
          moveZ = (_toTarget.z / len) * (cfg.speed * 1.15);
        }
      } else if (enemy) {
        // Tactical gunfight strafe & fire
        _toTarget.subVectors(enemy.pos, b.pos);
        const dist = Math.hypot(_toTarget.x, _toTarget.z) || 1;
        b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);
        b.strafeTimer -= dt;
        if (b.strafeTimer <= 0) { b.strafeDir *= -1; b.strafeTimer = 1.6 + Math.random() * 2.0; }
        const rx = -_toTarget.z / dist, rz = _toTarget.x / dist;
        moveX = rx * b.strafeDir * 2.6 + (dist > 28 ? (_toTarget.x / dist) * 2.5 : 0);
        moveZ = rz * b.strafeDir * 2.6 + (dist > 28 ? (_toTarget.z / dist) * 2.5 : 0);

        b.fireCd -= dt;
        if (b.fireCd <= 0 && dist < 62) {
          _muzzle.set(b.pos.x, b.pos.y + 1.42, b.pos.z);
          const aim = enemy.pos.clone().add(new THREE.Vector3(0, 1.2, 0)).sub(_muzzle);
          const d3 = aim.length();
          aim.divideScalar(Math.max(0.01, d3));
          // Check Line of Sight before shooting
          const occl = this.collider.raycastWorld(_muzzle, aim, d3 - 0.6, _losHit);
          if (!occl) {
            aim.x += (Math.random() - 0.5) * cfg.acc;
            aim.y += (Math.random() - 0.5) * cfg.acc;
            aim.z += (Math.random() - 0.5) * cfg.acc;
            this.weaponSys.spawnExternalShot(b.id, b.team, b.weaponId, _muzzle, aim, localPlayer.pos);
          }
          b.fireCd = cfg.react * (0.65 + Math.random() * 0.7);
        }
      } else {
        // Patrol campus waypoints or move inward toward PUBG Blue-Zone
        let goal = this.waypoints[b.targetWp].pos;
        if (this.mode === 'pubg' && Math.hypot(b.pos.x - this.zoneCenter.x, b.pos.z - this.zoneCenter.z) > this.zoneRadius * 0.85) {
          goal = this.zoneCenter;
        }
        _toTarget.subVectors(goal, b.pos);
        const dist = Math.hypot(_toTarget.x, _toTarget.z);
        if (dist < 4.5) {
          b.targetWp = (b.targetWp + 1 + Math.floor(Math.random() * 3)) % this.waypoints.length;
        } else {
          b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);
          moveX = (_toTarget.x / dist) * (cfg.speed * 0.85);
          moveZ = (_toTarget.z / dist) * (cfg.speed * 0.85);
        }
      }

      this.collider.moveCharacter(b.pos, moveX * dt, moveZ * dt, { crouch: b.crouch });
      b.avatar.root.position.copy(b.pos);
      b.avatar.root.rotation.y = b.yaw;
      b.avatar.updateAnimation(dt, { speed: Math.hypot(moveX, moveZ), crouch: b.crouch, pitch: b.pitch });
    }
  }
}
