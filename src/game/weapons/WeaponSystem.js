import * as THREE from 'three';
import { WEAPON_DEFS, WEAPON_LIST, THROWABLE_DEFS, buildWeaponMesh } from './WeaponDefs.js';
import { isInsideOpenZone } from '../../engine/CampusCoords.js';

const _orig = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _step = new THREE.Vector3();
const _right = new THREE.Vector3();
const _hit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };

/**
 * SDZGTA V2.0 PUBG×三角洲 级真实弹道、可控压枪、投掷物与写实梦核第一人称视模系统：
 * - 带战术手套与校服袖口的 1P 视模 + 动态 OLED 弹药计 + PEQ-15 可见激光 (U) + 复进枪机与跳壳 + 3.2s 武器检视动画 (I)
 */
export class WeaponSystem {
  constructor(scene, camera, collider, vfx, audio, pond) {
    this.scene = scene;
    this.camera = camera;
    this.collider = collider;
    this.vfx = vfx;
    this.audio = audio;
    this.pond = pond;

    this.inventory = {};
    for (const w of WEAPON_LIST) {
      this.inventory[w.id] = { ammo: w.magSize, reserve: w.reserveMax, auto: w.auto };
    }
    this.activeId = 'qbz191';
    this.throwableIdx = 0;
    this.throwableCounts = { frag: 3, smoke: 3, stun: 2 };
    this.medkits = 3;

    this.fireCooldown = 0;
    this.reloading = false;
    this.reloadTimer = 0;
    this.recoilPitch = 0;
    this.recoilYaw = 0;
    this.spreadBloom = 0;

    // Dreamcore 1P Features: PEQ-15 Laser (U) & Weapon Inspect (I)
    this.laserEnabled = true;
    this.inspectTimer = 0;
    this.inspectDuration = 3.2;
    this.boltKick = 0;
    this.charmSwing = 0;

    this.projectiles = [];
    this.grenades = [];

    // 1P Viewmodel attached to camera
    this.viewModelPivot = new THREE.Group();
    this.viewModelPivot.position.set(0.22, -0.22, -0.44);
    this.camera.add(this.viewModelPivot);
    this.viewMesh = null;
    this.kickZ = 0;
    this.equip('qbz191');
  }

  get activeDef() {
    return WEAPON_DEFS[this.activeId];
  }

  get activeState() {
    return this.inventory[this.activeId];
  }

  get activeThrowable() {
    return THROWABLE_DEFS[this.throwableIdx];
  }

  equip(weaponId) {
    if (!WEAPON_DEFS[weaponId]) return;
    this.activeId = weaponId;
    this.reloading = false;
    this.reloadTimer = 0;
    this.inspectTimer = 0;
    if (this.viewMesh) this.viewModelPivot.remove(this.viewMesh);
    this.viewMesh = buildWeaponMesh(weaponId, true);
    if (this.viewMesh.userData.laserBeam) {
      this.viewMesh.userData.laserBeam.visible = this.laserEnabled;
    }
    this._refreshLCD();
    this.viewModelPivot.add(this.viewMesh);
  }

  _refreshLCD() {
    const lcd = this.viewMesh?.userData?.ammoLCD;
    if (!lcd) return;
    const st = this.activeState;
    const def = this.activeDef;
    lcd.update(st.ammo, st.ammo <= Math.max(2, Math.ceil(def.magSize * 0.25)));
  }

  toggleLaser() {
    this.laserEnabled = !this.laserEnabled;
    if (this.viewMesh?.userData?.laserBeam) {
      this.viewMesh.userData.laserBeam.visible = this.laserEnabled;
    }
    return this.laserEnabled;
  }

  startInspect() {
    if (this.reloading) return false;
    this.inspectTimer = this.inspectDuration;
    return true;
  }

  equipSlot(slotNum) {
    const found = WEAPON_LIST.find((w) => w.slot === slotNum);
    if (found) this.equip(found.id);
  }

  toggleFireMode() {
    const def = this.activeDef;
    if (!def.auto) return false;
    this.activeState.auto = !this.activeState.auto;
    return this.activeState.auto;
  }

  cycleThrowable() {
    this.throwableIdx = (this.throwableIdx + 1) % THROWABLE_DEFS.length;
    return this.activeThrowable;
  }

  startReload() {
    const def = this.activeDef;
    const st = this.activeState;
    if (this.reloading || st.ammo >= def.magSize || st.reserve <= 0) return false;
    this.reloading = true;
    this.inspectTimer = 0;
    this.reloadTimer = def.reloadTime;
    this.audio?.playReload();
    return true;
  }

  resupplyAll() {
    for (const w of WEAPON_LIST) {
      this.inventory[w.id].ammo = w.magSize;
      this.inventory[w.id].reserve = w.reserveMax;
    }
    this.throwableCounts.frag = Math.max(this.throwableCounts.frag, 3);
    this.throwableCounts.smoke = Math.max(this.throwableCounts.smoke, 3);
    this.throwableCounts.stun = Math.max(this.throwableCounts.stun, 2);
    this.medkits = Math.max(this.medkits, 3);
    this._refreshLCD();
  }

  fire(muzzleOrigin, aimDir, opts = {}) {
    const def = this.activeDef;
    const st = this.activeState;
    if (this.fireCooldown > 0 || this.reloading) return null;
    if (st.ammo <= 0) {
      this.startReload();
      return null;
    }
    this.inspectTimer = 0;
    st.ammo--;
    this._refreshLCD();
    this.fireCooldown = 60 / def.rpm;

    const ads = !!opts.ads;
    const spread = (ads ? def.spreadAds : def.spreadHip) + this.spreadBloom;
    const pellets = def.pellets || 1;
    const spawned = [];

    for (let i = 0; i < pellets; i++) {
      const rx = (Math.random() - 0.5) * spread * 2;
      const ry = (Math.random() - 0.5) * spread * 2;
      const rz = (Math.random() - 0.5) * spread * 2;
      const dir = aimDir.clone().add(new THREE.Vector3(rx, ry, rz)).normalize();
      const proj = {
        ownerId: opts.ownerId || 'local',
        team: opts.team || 'alpha',
        weaponId: def.id,
        damage: def.damage,
        headMult: def.headMult,
        gravity: 9.81 * def.gravityScale,
        pos: muzzleOrigin.clone(),
        vel: dir.multiplyScalar(def.muzzleVel),
        life: 2.2,
      };
      this.projectiles.push(proj);
      spawned.push(proj);
    }

    const mult = ads ? 0.72 : 1.0;
    const pitchKick = def.recoilPitch * mult;
    const yawKick = (Math.random() - 0.42) * def.recoilYaw * 2 * mult;
    this.recoilPitch += pitchKick;
    this.recoilYaw += yawKick;
    this.spreadBloom = Math.min(0.06, this.spreadBloom + (ads ? 0.0025 : 0.008));
    this.kickZ = Math.min(0.095, this.kickZ + 0.048);
    this.boltKick = 0.075;
    this.charmSwing += 0.35;

    this.vfx?.spawnMuzzleFlash(muzzleOrigin);
    _right.crossVectors(aimDir, new THREE.Vector3(0, 1, 0)).normalize();
    this.vfx?.spawnShellCasing(muzzleOrigin.clone().addScaledVector(_right, 0.14), _right);
    const indoor = !!isInsideOpenZone(muzzleOrigin.x, muzzleOrigin.y, muzzleOrigin.z);
    this.audio?.playGunshot(def.id, indoor, 0);

    return {
      weaponId: def.id,
      pitchKick,
      yawKick,
      origin: muzzleOrigin.clone(),
      dir: aimDir.clone(),
      ammoLeft: st.ammo,
    };
  }

  spawnExternalShot(ownerId, team, weaponId, origin, dir, listenerPos) {
    const def = WEAPON_DEFS[weaponId] || WEAPON_DEFS.qbz191;
    const d = dir.clone().normalize();
    this.projectiles.push({
      ownerId,
      team,
      weaponId: def.id,
      damage: def.damage * (team === 'alpha' ? 0.85 : 0.42),
      headMult: def.headMult,
      gravity: 9.81 * def.gravityScale,
      pos: origin.clone(),
      vel: d.multiplyScalar(def.muzzleVel * 0.78),
      life: 1.8,
    });
    this.vfx?.spawnMuzzleFlash(origin);
    if (listenerPos) {
      const dist = origin.distanceTo(listenerPos);
      if (dist < 160) {
        this.audio?.playGunshot(def.id, !!isInsideOpenZone(origin.x, origin.y, origin.z), dist);
      }
    }
  }

  throwGrenade(origin, dir, ownerId = 'local', team = 'alpha') {
    const def = this.activeThrowable;
    if ((this.throwableCounts[def.id] || 0) <= 0) return null;
    this.throwableCounts[def.id]--;

    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.14, 10),
      new THREE.MeshStandardMaterial({ color: def.color, metalness: 0.4, roughness: 0.4, emissive: def.color, emissiveIntensity: 0.35 })
    );
    mesh.position.copy(origin);
    this.scene.add(mesh);

    const vel = dir.clone().normalize().multiplyScalar(21.5);
    vel.y += 5.2;
    const item = { def, ownerId, team, pos: origin.clone(), vel, fuse: def.fuse, mesh };
    this.grenades.push(item);
    return item;
  }

  updateViewModel(dt, isFirstPerson, isAds, isMoving, speed, isHidden) {
    const def = this.activeDef;
    const scopedOverlay = isAds && (def.optic === '4x' || def.optic === '8x');
    this.viewModelPivot.visible = isFirstPerson && !isHidden && !scopedOverlay;
    if (!this.viewModelPivot.visible) return;

    this.kickZ = THREE.MathUtils.lerp(this.kickZ, 0, Math.min(1, dt * 16));
    this.boltKick = THREE.MathUtils.lerp(this.boltKick, 0, Math.min(1, dt * 24));
    this.charmSwing = THREE.MathUtils.lerp(this.charmSwing, 0, Math.min(1, dt * 6));

    // Animate reciprocating bolt & swaying SDZ-013 campus IC-card charm
    const ud = this.viewMesh?.userData;
    if (ud?.bolt) ud.bolt.position.z = ud.boltRestZ + this.boltKick;
    if (ud?.charmPivot) {
      const t = performance.now() * 0.0055;
      ud.charmPivot.rotation.z = Math.sin(t) * (0.12 + Math.min(0.4, speed * 0.06) + this.charmSwing);
      ud.charmPivot.rotation.x = Math.cos(t * 0.8) * (0.08 + this.charmSwing * 0.6);
    }

    let tx = isAds ? 0.0 : 0.21;
    let ty = isAds ? -0.118 : -0.22;
    let tz = (isAds ? -0.32 : -0.44) + this.kickZ;
    let rx = this.kickZ * 2.2;
    let ry = 0;
    let rz = 0;

    // Reload dip animation
    if (this.reloading) {
      const prog = 1 - Math.max(0, this.reloadTimer / def.reloadTime);
      const dip = Math.sin(prog * Math.PI);
      ty -= dip * 0.14;
      rx -= dip * 0.55;
      rz += dip * 0.35;
    } else if (this.inspectTimer > 0 && !isAds) {
      // 3.2s Delta-Force Cinematic Weapon Inspect (tilts left receiver toward lens: OLED + 013 charm + brass mag!)
      this.inspectTimer = Math.max(0, this.inspectTimer - dt);
      const p = 1 - this.inspectTimer / this.inspectDuration;
      const env = Math.sin(p * Math.PI);
      const twist = Math.sin(p * Math.PI * 2);
      tx = THREE.MathUtils.lerp(tx, 0.02, env);
      ty = THREE.MathUtils.lerp(ty, -0.105, env);
      tz = THREE.MathUtils.lerp(tz, -0.32, env);
      ry = env * 0.64 + twist * 0.14;
      rz = env * -0.18 + twist * 0.14;
      rx = env * 0.14;
    }

    const bob = isMoving ? Math.sin(performance.now() * 0.011) * (isAds ? 0.0025 : 0.009) * Math.min(1, speed / 5) : 0;
    this.viewModelPivot.position.x = THREE.MathUtils.lerp(this.viewModelPivot.position.x, tx + bob, Math.min(1, dt * 14));
    this.viewModelPivot.position.y = THREE.MathUtils.lerp(this.viewModelPivot.position.y, ty + Math.abs(bob) * 0.6, Math.min(1, dt * 14));
    this.viewModelPivot.position.z = THREE.MathUtils.lerp(this.viewModelPivot.position.z, tz, Math.min(1, dt * 18));
    this.viewModelPivot.rotation.x = THREE.MathUtils.lerp(this.viewModelPivot.rotation.x, rx, Math.min(1, dt * 14));
    this.viewModelPivot.rotation.y = THREE.MathUtils.lerp(this.viewModelPivot.rotation.y, ry, Math.min(1, dt * 10));
    this.viewModelPivot.rotation.z = THREE.MathUtils.lerp(this.viewModelPivot.rotation.z, rz, Math.min(1, dt * 10));
  }

  update(dt, actors, onActorHit, onExplosion) {
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    this.spreadBloom = Math.max(0, this.spreadBloom - dt * 0.055);
    this.recoilPitch = THREE.MathUtils.lerp(this.recoilPitch, 0, Math.min(1, dt * 10));
    this.recoilYaw = THREE.MathUtils.lerp(this.recoilYaw, 0, Math.min(1, dt * 10));

    if (this.reloading) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) {
        const def = this.activeDef;
        const st = this.activeState;
        const need = def.magSize - st.ammo;
        const take = Math.min(need, st.reserve);
        st.ammo += take;
        st.reserve -= take;
        this.reloading = false;
        this._refreshLCD();
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.life <= 0) { this.projectiles.splice(i, 1); continue; }

      _orig.copy(p.pos);
      p.vel.y -= p.gravity * dt;
      _step.copy(p.vel).multiplyScalar(dt);
      const stepDist = _step.length();
      if (stepDist < 1e-5) continue;
      _dir.copy(_step).divideScalar(stepDist);

      const worldHit = this.collider.raycastWorld(_orig, _dir, stepDist, _hit);
      let maxT = worldHit ? worldHit.distance : stepDist;

      let hitActor = null;
      let hitZone = 'torso';
      let hitDist = maxT;

      if (actors) {
        for (let j = 0; j < actors.length; j++) {
          const a = actors[j];
          if (!a.alive || a.id === p.ownerId) continue;
          if (a.team === p.team && p.team !== 'ffa') continue;

          const scale = a.scale || 1.0;
          const r = 0.44 * scale;
          const baseY = a.pos.y;
          const topY = baseY + (a.crouch ? 1.25 : 1.78) * scale;

          const dx = a.pos.x - _orig.x;
          const dz = a.pos.z - _orig.z;
          const projT = dx * _dir.x + dz * _dir.z;
          if (projT < 0 || projT > hitDist) continue;
          const cx = _orig.x + _dir.x * projT;
          const cy = _orig.y + _dir.y * projT;
          const cz = _orig.z + _dir.z * projT;
          const distXZ = Math.hypot(cx - a.pos.x, cz - a.pos.z);
          if (distXZ <= r && cy >= baseY && cy <= topY) {
            hitDist = projT;
            hitActor = a;
            hitZone = cy >= baseY + (a.crouch ? 0.92 : 1.38) * scale ? 'head' : cy < baseY + 0.72 * scale ? 'limb' : 'torso';
          }
        }
      }

      if (hitActor) {
        const hitPt = _orig.clone().addScaledVector(_dir, hitDist);
        this.vfx?.spawnTracer(_orig, hitPt, p.team === 'alpha' ? 0xffe49e : 0xff7b47);
        this.vfx?.spawnImpact(hitPt, _dir.clone().negate(), hitZone === 'head' ? 'shield' : 'armor');
        if (onActorHit) {
          onActorHit({
            attackerId: p.ownerId,
            attackerTeam: p.team,
            target: hitActor,
            weaponId: p.weaponId,
            zone: hitZone,
            rawDamage: p.damage * (hitZone === 'head' ? p.headMult : hitZone === 'limb' ? 0.68 : 1.0),
            point: hitPt,
          });
        }
        this.projectiles.splice(i, 1);
      } else if (worldHit) {
        this.vfx?.spawnTracer(_orig, worldHit.point, p.team === 'alpha' ? 0xffe49e : 0xff7b47);
        this.vfx?.spawnImpact(worldHit.point, worldHit.normal, worldHit.role);
        if (worldHit.role === 'water') this.pond?.addRipple(worldHit.point.x, worldHit.point.z, 0.7);
        this.projectiles.splice(i, 1);
      } else {
        p.pos.add(_step);
        if (Math.random() < 0.55) {
          this.vfx?.spawnTracer(_orig, p.pos, p.team === 'alpha' ? 0xffe49e : 0xff7b47);
        }
      }
    }

    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const g = this.grenades[i];
      g.fuse -= dt;
      g.vel.y -= 9.81 * dt;
      const step = g.vel.clone().multiplyScalar(dt);
      const len = step.length();
      if (len > 1e-4) {
        const hit = this.collider.raycastWorld(g.pos, step.clone().divideScalar(len), len + 0.08, _hit);
        if (hit) {
          g.pos.copy(hit.point).addScaledVector(hit.normal, 0.08);
          const vn = g.vel.dot(hit.normal);
          g.vel.addScaledVector(hit.normal, -1.55 * vn);
          g.vel.multiplyScalar(0.68);
        } else {
          g.pos.add(step);
        }
      }
      g.mesh.position.copy(g.pos);
      g.mesh.rotation.x += dt * 7;

      if (g.fuse <= 0) {
        this.scene.remove(g.mesh);
        g.mesh.geometry.dispose();
        g.mesh.material.dispose();
        if (g.def.id === 'smoke') {
          this.vfx?.spawnSmokeCloud(g.pos, 14.0, 0xd8dfe3);
        } else {
          this.vfx?.spawnExplosion(g.pos, g.def.radius);
          this.audio?.playExplosion(g.pos.distanceTo(this.camera.position));
          if (onExplosion) onExplosion(g);
        }
        this.grenades.splice(i, 1);
      }
    }
  }
}
