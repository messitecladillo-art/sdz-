import * as THREE from 'three';
import { WEAPON_DEFS, WEAPON_LIST, THROWABLE_DEFS, buildWeaponMesh } from './WeaponDefs.js';
import { isInsideOpenZone } from '../../engine/CampusCoords.js';
import { raycastAnatomicalCapsules } from '../physics/HumanoidBiomechanics.js';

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
    this.lastWeaponId = 'awm';
    this.throwableIdx = 0;
    this.throwableCounts = { frag: 3, smoke: 3, stun: 2 };
    this.medkits = 3;

    this.fireCooldown = 0;
    this.reloading = false;
    this.reloadTimer = 0;
    this.recoilPitch = 0;
    this.recoilYaw = 0;
    this.spreadBloom = 0;
    this.sprayCount = 0;
    this.sprayResetTimer = 0;

    // CS:GO 1P Viewmodel Rig + Dreamcore Features: Draw Animation, Look Sway, Jump Cushion, Laser (U), Inspect (F/I)
    this.laserEnabled = true;
    this.inspectTimer = 0;
    this.inspectDuration = 3.2;
    this.drawTimer = 0;
    this.drawDuration = 0.26;
    this.swayX = 0;
    this.swayY = 0;
    this.jumpOffset = 0;
    this.jumpVel = 0;
    this.walkPhase = 0;
    this.wallPull = 0;
    this.boltKick = 0;
    this.charmSwing = 0;

    this.projectiles = [];
    this.grenades = [];

    // CS:GO Classic Lower-Right 1P Viewmodel attached to camera
    this.viewModelPivot = new THREE.Group();
    this.viewModelPivot.position.set(0.245, -0.205, -0.455);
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
    if (this.activeId && this.activeId !== weaponId) {
      this.lastWeaponId = this.activeId;
    }
    this.activeId = weaponId;
    this.reloading = false;
    this.reloadTimer = 0;
    this.inspectTimer = 0;
    this.drawTimer = this.drawDuration;
    this.sprayCount = 0;
    this.charmSwing = Math.min(0.45, this.charmSwing + 0.30);
    if (this.viewMesh) this.viewModelPivot.remove(this.viewMesh);
    this.viewMesh = buildWeaponMesh(weaponId, true);
    if (this.viewMesh.userData.laserBeam) {
      this.viewMesh.userData.laserBeam.visible = this.laserEnabled;
    }
    this._refreshLCD();
    this.viewModelPivot.add(this.viewMesh);
  }

  quickSwitch() {
    const target = this.lastWeaponId && this.lastWeaponId !== this.activeId
      ? this.lastWeaponId
      : (this.activeId === 'qbz191' ? 'awm' : 'qbz191');
    this.equip(target);
    return this.activeDef;
  }

  cycleWeapon(step = 1) {
    const curSlot = this.activeDef.slot;
    const nextSlot = ((curSlot - 1 + step + WEAPON_LIST.length) % WEAPON_LIST.length) + 1;
    this.equipSlot(nextSlot);
    return this.activeDef;
  }

  addLookSway(dx, dy) {
    this.swayX = THREE.MathUtils.clamp(this.swayX - dx * 0.00028, -0.036, 0.036);
    this.swayY = THREE.MathUtils.clamp(this.swayY + dy * 0.00024, -0.028, 0.028);
  }

  addJumpImpulse(impulse) {
    this.jumpVel = THREE.MathUtils.clamp(this.jumpVel + impulse * 0.14, -0.45, 0.45);
  }

  getDynamicSpread(moveSpeed = 0, grounded = true, crouch = false, ads = false) {
    const def = this.activeDef;
    let spread = ads ? def.spreadAds : (def.spreadStand ?? def.spreadAds);
    if (crouch) spread *= 0.68;
    // Authentic CS:GO counter-strafe (急停) deadzone: <= 1.50 m/s has zero movement penalty!
    if (moveSpeed > 1.50) {
      const moveFrac = Math.min(1, (moveSpeed - 1.50) / 3.8);
      spread += (def.spreadMove ?? 0.024) * moveFrac * (ads ? 0.55 : 1.0);
    }
    if (!grounded) {
      spread += (def.category === 'SMG' || def.category === 'SG') ? 0.018 : 0.052;
    }
    return spread + this.spreadBloom;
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
    this.drawTimer = 0;
    st.ammo--;
    this._refreshLCD();
    this.fireCooldown = 60 / def.rpm;

    const ads = !!opts.ads;
    const crouch = !!opts.crouch;
    const moveSpeed = opts.moveSpeed || 0;
    const grounded = opts.grounded !== false;
    const spread = this.getDynamicSpread(moveSpeed, grounded, crouch, ads);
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

    // Deterministic CS:GO 7/T Spray Pattern (Shots 1-2 crisp tap -> 3-9 vertical climb -> 10-16 sweep left -> 17+ sweep right)
    this.sprayCount++;
    this.sprayResetTimer = 0.30;
    const crouchMult = crouch ? 0.72 : 1.0;
    const adsMult = ads ? 0.78 : 1.0;
    const sIdx = this.sprayCount;
    let pitchScale = 1.0;
    let yawPattern = 0;
    if (sIdx <= 2) {
      pitchScale = 0.58;
      yawPattern = (Math.random() - 0.5) * 0.25;
    } else if (sIdx <= 9) {
      pitchScale = 1.02;
      yawPattern = 0.28 + (Math.random() - 0.45) * 0.45;
    } else if (sIdx <= 16) {
      pitchScale = 0.32;
      yawPattern = -1.65 + (Math.random() - 0.5) * 0.45;
    } else {
      pitchScale = 0.26;
      yawPattern = 1.75 + (Math.random() - 0.5) * 0.55;
    }

    const pitchKick = def.recoilPitch * pitchScale * crouchMult * adsMult;
    const yawKick = def.recoilYaw * yawPattern * crouchMult * adsMult;
    this.recoilPitch += pitchKick;
    this.recoilYaw += yawKick;
    this.spreadBloom = Math.min(0.055, this.spreadBloom + (sIdx <= 2 ? 0.0018 : ads ? 0.0028 : 0.0062) * crouchMult);
    this.kickZ = Math.min(0.095, this.kickZ + 0.046);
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

    this.kickZ = THREE.MathUtils.lerp(this.kickZ, 0, Math.min(1, dt * 18));
    this.boltKick = THREE.MathUtils.lerp(this.boltKick, 0, Math.min(1, dt * 26));
    this.charmSwing = THREE.MathUtils.lerp(this.charmSwing, 0, Math.min(1, dt * 6));
    this.swayX = THREE.MathUtils.lerp(this.swayX, 0, Math.min(1, dt * 11));
    this.swayY = THREE.MathUtils.lerp(this.swayY, 0, Math.min(1, dt * 11));

    // Damped CS:GO jump/landing cushion spring
    this.jumpVel += -this.jumpOffset * 130 * dt;
    this.jumpVel *= Math.exp(-13 * dt);
    this.jumpOffset = THREE.MathUtils.clamp(this.jumpOffset + this.jumpVel * dt, -0.055, 0.055);

    // Animate reciprocating bolt & swaying SDZ-013 campus IC-card charm
    const ud = this.viewMesh?.userData;
    if (ud?.bolt) ud.bolt.position.z = ud.boltRestZ + this.boltKick;
    if (ud?.charmPivot) {
      const t = performance.now() * 0.0055;
      ud.charmPivot.rotation.z = Math.sin(t) * (0.12 + Math.min(0.4, speed * 0.06) + this.charmSwing);
      ud.charmPivot.rotation.x = Math.cos(t * 0.8) * (0.08 + this.charmSwing * 0.6);
    }

    // Classic CS:GO lower-right viewmodel framing (or exact optical SightSocket centering in non-scoped ADS!)
    const sightPos = ud?.sightPos || null;
    let tx = isAds ? (sightPos ? -sightPos.x : 0.0) : 0.235;
    let ty = isAds ? (sightPos ? -sightPos.y : -0.145) : -0.195;
    let tz = (isAds ? -0.34 : -0.445) + this.kickZ;
    let rx = 0.012 + this.kickZ * 2.1;
    let ry = isAds ? 0.0 : 0.055;
    let rz = 0;

    // Near-wall barrel tuck (prevents 1P barrel from clipping inside walls!)
    if (this.collider && this.camera) {
      this.camera.getWorldDirection(_dir);
      const wallHit = this.collider.raycastWorld(this.camera.position, _dir, 0.85, _hit);
      const targetPull = wallHit ? Math.max(0, 0.85 - wallHit.distance) * 0.42 : 0;
      this.wallPull = THREE.MathUtils.lerp(this.wallPull, targetPull, Math.min(1, dt * 16));
      tz += this.wallPull * 0.65;
      rx += this.wallPull * 0.55;
    }

    // 0.26s CS:GO Flip-Up Weapon Draw Animation
    if (this.drawTimer > 0) {
      this.drawTimer = Math.max(0, this.drawTimer - dt);
      const d = this.drawTimer / this.drawDuration;
      const ease = d * d;
      ty -= ease * 0.22;
      rx -= ease * 0.62;
      rz += ease * 0.28;
    }

    // Reload dip animation
    if (this.reloading) {
      const prog = 1 - Math.max(0, this.reloadTimer / def.reloadTime);
      const dip = Math.sin(prog * Math.PI);
      ty -= dip * 0.14;
      rx -= dip * 0.55;
      rz += dip * 0.35;
    } else if (this.inspectTimer > 0 && !isAds) {
      // 3.2s Cinematic Weapon Inspect (tilts 1:1 firearm across center-frame showing receiver, curved mag, wood/porcelain & optic!)
      this.inspectTimer = Math.max(0, this.inspectTimer - dt);
      const p = 1 - this.inspectTimer / this.inspectDuration;
      const env = Math.sin(p * Math.PI);
      const twist = Math.sin(p * Math.PI * 2);
      tx = THREE.MathUtils.lerp(tx, 0.035, env);
      ty = THREE.MathUtils.lerp(ty, -0.095, env);
      tz = THREE.MathUtils.lerp(tz, -0.37, env);
      ry = env * 0.88 + twist * 0.14;
      rz = env * -0.15 + twist * 0.12;
      rx = env * 0.12;
    }

    // CS:GO Figure-8 Lissajous walk bob (subtle, competitive, crisp)
    const speedFactor = isMoving ? Math.min(1, speed / 5.4) : 0;
    if (speedFactor > 0.05) this.walkPhase += dt * (7.2 + speedFactor * 4.2);
    const bobAmp = (isAds ? 0.0022 : 0.0085) * speedFactor;
    const bobX = Math.sin(this.walkPhase) * bobAmp;
    const bobY = -Math.abs(Math.cos(this.walkPhase)) * bobAmp * 0.72;

    this.viewModelPivot.position.x = THREE.MathUtils.lerp(this.viewModelPivot.position.x, tx + bobX + this.swayX, Math.min(1, dt * 16));
    this.viewModelPivot.position.y = THREE.MathUtils.lerp(this.viewModelPivot.position.y, ty + bobY + this.swayY + this.jumpOffset, Math.min(1, dt * 16));
    this.viewModelPivot.position.z = THREE.MathUtils.lerp(this.viewModelPivot.position.z, tz, Math.min(1, dt * 20));
    this.viewModelPivot.rotation.x = THREE.MathUtils.lerp(this.viewModelPivot.rotation.x, rx + this.swayY * 1.4, Math.min(1, dt * 16));
    this.viewModelPivot.rotation.y = THREE.MathUtils.lerp(this.viewModelPivot.rotation.y, ry + this.swayX * 1.8, Math.min(1, dt * 14));
    this.viewModelPivot.rotation.z = THREE.MathUtils.lerp(this.viewModelPivot.rotation.z, rz - this.swayX * 1.1, Math.min(1, dt * 14));
  }

  update(dt, actors, onActorHit, onExplosion) {
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    if (this.sprayResetTimer > 0) {
      this.sprayResetTimer = Math.max(0, this.sprayResetTimer - dt);
      if (this.sprayResetTimer === 0) this.sprayCount = 0;
    }
    this.spreadBloom = Math.max(0, this.spreadBloom - dt * 0.068);
    this.recoilPitch = THREE.MathUtils.lerp(this.recoilPitch, 0, Math.min(1, dt * 12));
    this.recoilYaw = THREE.MathUtils.lerp(this.recoilYaw, 0, Math.min(1, dt * 12));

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
      let hitBodyPart = 'chest';
      let hitDist = maxT;
      let hitPoint = null;

      if (actors) {
        for (let j = 0; j < actors.length; j++) {
          const a = actors[j];
          if (!a.alive || a.id === p.ownerId) continue;
          if (a.team === p.team && p.team !== 'ffa') continue;

          // Exact 9-capsule live bone-bound anatomical hitbox raycast!
          const capHit = raycastAnatomicalCapsules(a, _orig, _dir, hitDist);
          if (capHit && capHit.distance < hitDist) {
            hitDist = capHit.distance;
            hitActor = a;
            hitZone = capHit.zone;
            hitBodyPart = capHit.bodyPart;
            hitPoint = capHit.point;
          }
        }
      }

      if (hitActor) {
        const hitPt = hitPoint || _orig.clone().addScaledVector(_dir, hitDist);
        const dmgMult = hitZone === 'head' ? p.headMult : hitBodyPart === 'pelvis' ? 0.90 : hitZone === 'limb' ? 0.68 : 1.0;
        this.vfx?.spawnTracer(_orig, hitPt, p.team === 'alpha' ? 0xffe49e : 0xff7b47);
        this.vfx?.spawnImpact(hitPt, _dir.clone().negate(), hitZone === 'head' ? 'shield' : 'armor');
        if (onActorHit) {
          onActorHit({
            attackerId: p.ownerId,
            attackerTeam: p.team,
            target: hitActor,
            weaponId: p.weaponId,
            zone: hitZone,
            bodyPart: hitBodyPart,
            dir: _dir.clone(),
            rawDamage: p.damage * dmgMult,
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
          // Radial physical shockwave impulse onto nearby actors' anatomical skeletons!
          if (actors) {
            const blastR = g.def.radius * 1.45;
            for (let k = 0; k < actors.length; k++) {
              const a = actors[k];
              if (!a.alive || !a.avatar?.applyHitImpulse) continue;
              const dist = a.pos.distanceTo(g.pos);
              if (dist < blastR && dist > 0.05) {
                const blastDir = a.pos.clone().sub(g.pos).normalize();
                const falloff = (1 - dist / blastR);
                a.avatar.applyHitImpulse('chest', blastDir, a.yaw || 0, 1.8 * falloff * falloff + 0.35);
              }
            }
          }
          if (onExplosion) onExplosion(g);
        }
        this.grenades.splice(i, 1);
      }
    }
  }
}
