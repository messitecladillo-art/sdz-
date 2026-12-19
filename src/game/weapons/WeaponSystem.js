import * as THREE from 'three';
import { WEAPON_DEFS, WEAPON_LIST, THROWABLE_DEFS, buildWeaponMesh, buildGrenade3DMesh } from './WeaponDefs.js';
import { isInsideOpenZone } from '../../engine/CampusCoords.js';
import { raycastAnatomicalCapsules } from '../physics/HumanoidBiomechanics.js';

const _orig = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _step = new THREE.Vector3();
const _right = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _toCam = new THREE.Vector3();
const _closestPt = new THREE.Vector3();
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
    this.primaryId = 'qbz191';
    this.lastWeaponId = 'qsz92';
    this.operatorId = 'student';
    this.throwableIdx = 0;
    this.throwableCounts = { frag: 3, smoke: 3, stun: 2, thermite: 2 };
    this.medkits = 3;
    this.armorPlates = 4;
    this.plateInsertTimer = 0;
    this.plateInsertDuration = 1.05;
    this.meleeSwingTimer = 0;
    this.meleeSwingDuration = 0.28;
    this.meleeCombo = 0;
    this.meleeHeavy = false;
    this.thermiteZones = [];

    this.fireCooldown = 0;
    this.reloading = false;
    this.reloadTimer = 0;
    this.reloadStage = 0;
    this.autoReloadOnEmpty = true;
    this.boltActionTimer = 0;
    this.boltActionDuration = 1.05;
    this.boltShellEjected = false;
    this.adsBlend = 0;
    this.breathHold = false;
    this.rangefinderDist = 0;
    this.rangefinderOnTarget = false;
    this._rfAcc = 0.05;
    this._rfLastDir = new THREE.Vector3();
    this._wallCheckAcc = 0.04;
    this._wallTargetPull = 0;
    this.muzzleFlashVis = 0;
    this.muzzleRoll = 0;
    this.barrelHeat = 0;
    this.recoilPitch = 0;
    this.recoilYaw = 0;
    this.spreadBloom = 0;
    this.sprayCount = 0;
    this.sprayResetTimer = 0;
    this._qaReloadProgress = -1;
    this._qaBoltProgress = -1;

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
    this._viewCache = new Map();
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
    if (WEAPON_DEFS[weaponId].slot <= 5) {
      this.primaryId = weaponId;
    }
    this.fireCooldown = Math.min(this.fireCooldown, 0.14);
    this.reloading = false;
    this.reloadTimer = 0;
    this.reloadStage = 0;
    this.boltActionTimer = 0;
    this.inspectTimer = 0;
    this.meleeSwingTimer = 0;
    this.drawDuration = weaponId === 'qsz92' ? 0.15 : (weaponId === 'karambit' || weaponId === 'throwable') ? 0.18 : 0.26;
    this.drawTimer = this.drawDuration;
    this.sprayCount = 0;
    this._rfAcc = 0.05;
    this.muzzleFlashVis = 0;
    this.barrelHeat = 0;
    this.rangefinderOnTarget = false;
    this.charmSwing = Math.min(0.45, this.charmSwing + 0.30);
    if (this.viewMesh) this.viewModelPivot.remove(this.viewMesh);
    const subVar = weaponId === 'throwable' ? this.activeThrowable.id : null;
    const cacheKey = subVar ? `${this.operatorId}:${weaponId}:${subVar}` : `${this.operatorId}:${weaponId}`;
    let cached = this._viewCache.get(cacheKey);
    if (!cached) {
      cached = buildWeaponMesh(weaponId, true, this.operatorId, subVar);
      this._viewCache.set(cacheKey, cached);
    }
    this.viewMesh = cached;
    if (this.viewMesh.userData.muzzleFlame) this.viewMesh.userData.muzzleFlame.scale.setScalar(0);
    if (this.viewMesh.userData.barrelSmoke) this.viewMesh.userData.barrelSmoke.scale.setScalar(0);
    if (this.viewMesh.userData.laserPivot) {
      this.viewMesh.userData.laserPivot.visible = this.laserEnabled;
    } else if (this.viewMesh.userData.laserBeam) {
      this.viewMesh.userData.laserBeam.visible = this.laserEnabled;
    }
    this._refreshLCD();
    this.viewModelPivot.add(this.viewMesh);
  }

  setOperator(operatorId) {
    if (!operatorId || this.operatorId === operatorId) return;
    this.operatorId = operatorId;
    if (this.activeId) {
      const savedDraw = this.drawTimer;
      this.equip(this.activeId);
      this.drawTimer = savedDraw;
    }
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
    if (this.viewMesh?.userData?.laserPivot) {
      this.viewMesh.userData.laserPivot.visible = this.laserEnabled;
    } else if (this.viewMesh?.userData?.laserBeam) {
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

  equipCsSlot(csSlot) {
    const primaries = ['qbz191', 'akm', 'awm', 's12k', 'mp5k'];
    if (csSlot === 1) {
      if (this.activeDef && this.activeDef.slot <= 5) {
        const idx = primaries.indexOf(this.activeId);
        this.equip(primaries[(idx + 1) % primaries.length]);
      } else {
        this.equip(this.primaryId || 'qbz191');
      }
      return this.activeDef;
    }
    if (csSlot === 2) {
      this.equip('qsz92');
      return this.activeDef;
    }
    if (csSlot === 3) {
      this.equip('karambit');
      return this.activeDef;
    }
    if (csSlot === 4) {
      if (this.activeId === 'throwable') {
        this.cycleThrowable(1);
      } else {
        if ((this.throwableCounts[this.activeThrowable.id] || 0) <= 0) {
          for (let k = 0; k < THROWABLE_DEFS.length; k++) {
            const nxt = this.cycleThrowable(1);
            if ((this.throwableCounts[nxt.id] || 0) > 0) break;
          }
        }
        this.equip('throwable');
      }
      return this.activeDef;
    }
    if (csSlot === 5) {
      return 'plate';
    }
    return null;
  }

  toggleFireMode() {
    const def = this.activeDef;
    if (!def.auto) return false;
    this.activeState.auto = !this.activeState.auto;
    return this.activeState.auto;
  }

  cycleThrowable(step = 1) {
    this.throwableIdx = (this.throwableIdx + step + THROWABLE_DEFS.length) % THROWABLE_DEFS.length;
    if (this.activeId === 'throwable') {
      this.equip('throwable');
    }
    return this.activeThrowable;
  }

  startPlateInsert() {
    this.plateInsertTimer = this.plateInsertDuration;
    this.inspectTimer = 0;
    return true;
  }

  startReload() {
    const def = this.activeDef;
    const st = this.activeState;
    if (def.category === 'MELEE' || def.category === 'THROWABLE') return false;
    if (this.reloading || st.ammo >= def.magSize || st.reserve <= 0) return false;
    this.reloading = true;
    this.inspectTimer = 0;
    this.boltActionTimer = 0;
    this.reloadTimer = def.reloadTime;
    this.reloadStage = 0;
    this.audio?.playReloadStage('magOut', def.id);
    return true;
  }

  setReloadPreviewProgress(prog = -1) {
    this._qaReloadProgress = prog;
    if (prog >= 0) {
      this.reloading = true;
      this.reloadTimer = Math.max(0.05, this.activeDef.reloadTime * (1 - prog));
      this.inspectTimer = 0;
      this.boltActionTimer = 0;
    } else {
      this.reloading = false;
      this.reloadTimer = 0;
    }
  }

  setBoltActionPreview(prog = -1) {
    this._qaBoltProgress = prog;
    if (prog >= 0) {
      this.boltActionTimer = Math.max(0.05, this.boltActionDuration * (1 - prog));
      this.reloading = false;
      this.inspectTimer = 0;
    } else {
      this.boltActionTimer = 0;
    }
  }

  resupplyAll() {
    for (const w of WEAPON_LIST) {
      this.inventory[w.id].ammo = w.magSize;
      this.inventory[w.id].reserve = w.reserveMax;
    }
    this.throwableCounts.frag = Math.max(this.throwableCounts.frag, 3);
    this.throwableCounts.smoke = Math.max(this.throwableCounts.smoke, 3);
    this.throwableCounts.stun = Math.max(this.throwableCounts.stun, 2);
    this.throwableCounts.thermite = Math.max(this.throwableCounts.thermite, 2);
    this.medkits = Math.max(this.medkits, 3);
    this.armorPlates = Math.max(this.armorPlates, 4);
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
    this.muzzleFlashVis = 1.0;
    this.muzzleRoll = Math.random() * Math.PI * 2;
    this.barrelHeat = Math.min(1.0, this.barrelHeat + 0.24);

    this.vfx?.spawnMuzzleFlash(muzzleOrigin, aimDir);
    _right.crossVectors(aimDir, new THREE.Vector3(0, 1, 0)).normalize();
    if (def.id === 'awm') {
      // Bolt-action sniper: cycle bolt & eject gleaming .300 Win Mag brass casing during bolt pull!
      this.boltActionTimer = this.boltActionDuration;
      this.boltShellEjected = false;
      this.audio?.playReloadStage('boltCycle', 'awm');
    } else {
      const surface = this.collider?.surfaceRoleAt?.(muzzleOrigin.x, muzzleOrigin.z, muzzleOrigin.y - 1.45) || 'stone';
      this.vfx?.spawnShellCasing(muzzleOrigin.clone().addScaledVector(_right, 0.14), _right, def.id, null, surface);
    }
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

  /**
   * V4.0 副副武器（Slot 7 战术爪刀）近战轻挥 / 重刺背刺判定
   */
  meleeAttack(origin, aimDir, actors, vehicleSys, onActorHit, opts = {}) {
    const def = WEAPON_DEFS.karambit;
    if (this.fireCooldown > 0) return null;
    const heavy = !!opts.heavy;
    const ownerId = opts.ownerId || 'local';
    const team = opts.team || 'alpha';
    this.fireCooldown = heavy ? 0.64 : 0.33;
    this.meleeSwingDuration = heavy ? 0.44 : 0.28;
    this.meleeSwingTimer = this.meleeSwingDuration;
    this.meleeHeavy = heavy;
    this.meleeCombo = (this.meleeCombo + 1) & 1;
    this.inspectTimer = 0;

    const range = heavy ? 2.65 : 2.45;
    const dir = aimDir.clone().normalize();
    let hitActor = null;
    let hitZone = 'torso';
    let hitBodyPart = 'chest';
    let hitDist = range;
    let hitPoint = null;

    if (actors) {
      for (let i = 0; i < actors.length; i++) {
        const a = actors[i];
        if (!a || !a.alive || a.id === ownerId) continue;
        if (a.team === team && team !== 'ffa') continue;
        const cap = raycastAnatomicalCapsules(a, origin, dir, hitDist);
        if (cap && cap.distance < hitDist) {
          hitDist = cap.distance;
          hitActor = a;
          hitZone = cap.zone;
          hitBodyPart = cap.bodyPart;
          hitPoint = cap.point;
          continue;
        }
        const cx = a.pos.x - origin.x;
        const cy = (a.pos.y + (a.crouch ? 0.85 : 1.18)) - origin.y;
        const cz = a.pos.z - origin.z;
        const d = Math.hypot(cx, cy, cz);
        if (d > 0.15 && d < hitDist) {
          const dot = (cx * dir.x + cy * dir.y + cz * dir.z) / d;
          if (dot > 0.92) {
            hitDist = d;
            hitActor = a;
            hitZone = cy > 0.28 ? 'head' : 'torso';
            hitBodyPart = hitZone === 'head' ? 'head' : 'chest';
            hitPoint = new THREE.Vector3(a.pos.x, a.pos.y + 1.15, a.pos.z);
          }
        }
      }
    }

    if (hitActor) {
      const targetFwdX = -Math.sin(hitActor.yaw || 0);
      const targetFwdZ = -Math.cos(hitActor.yaw || 0);
      const isBackstab = heavy && (dir.x * targetFwdX + dir.z * targetFwdZ) > 0.30;
      const baseDmg = isBackstab ? def.backstabDamage : heavy ? def.heavyDamage : def.damage;
      const rawDamage = hitZone === 'head' && !isBackstab ? baseDmg * def.headMult : baseDmg;
      this.vfx?.spawnImpact(hitPoint, dir.clone().negate(), isBackstab ? 'shield' : 'armor');
      this.audio?.playMeleeSwing?.(heavy, 'armor');
      if (onActorHit) {
        onActorHit({
          attackerId: ownerId,
          attackerTeam: team,
          target: hitActor,
          weaponId: 'karambit',
          zone: isBackstab ? 'head' : hitZone,
          bodyPart: hitBodyPart,
          dir,
          rawDamage,
          point: hitPoint,
          isMelee: true,
          isBackstab,
        });
      }
      return { hit: true, kind: 'actor', isBackstab, heavy, damage: rawDamage, target: hitActor };
    }

    const vHit = vehicleSys?.raycastVehicles?.(origin, dir, range);
    if (vHit) {
      vHit.vehicle.hp = Math.max(0, vHit.vehicle.hp - (heavy ? 45 : 22));
      this.vfx?.spawnImpact(vHit.point, vHit.normal, 'metal', 1.1);
      this.audio?.playMeleeSwing?.(heavy, 'metal');
      return { hit: true, kind: 'vehicle', heavy };
    }

    const wHit = this.collider?.raycastWorld?.(origin, dir, range, _hit);
    if (wHit) {
      this.vfx?.spawnImpact(wHit.point, wHit.normal, wHit.role, 0.9);
      this.audio?.playMeleeSwing?.(heavy, wHit.role);
      return { hit: true, kind: 'world', heavy, role: wHit.role };
    }

    this.audio?.playMeleeSwing?.(heavy, null);
    return { hit: false, kind: 'air', heavy };
  }

  throwGrenade(origin, dir, ownerId = 'local', team = 'alpha', speedScale = 1.0) {
    const def = this.activeThrowable;
    if ((this.throwableCounts[def.id] || 0) <= 0) return null;
    this.throwableCounts[def.id]--;

    const mesh = buildGrenade3DMesh(def, 1.15);
    mesh.position.copy(origin);
    this.scene.add(mesh);

    const vel = dir.clone().normalize().multiplyScalar(21.5 * speedScale);
    vel.y += 5.2 * (0.62 + 0.38 * speedScale);
    const item = { def, ownerId, team, pos: origin.clone(), vel, fuse: def.fuse, mesh };
    this.grenades.push(item);
    return item;
  }

  /**
   * 32 步真实物理弹道手雷落点与反弹轨迹预测（支持左键远投 speedScale=1.0 与右键低抛 speedScale=0.52）
   */
  predictGrenadeTrajectory(origin, dir, steps = 32, stepDt = 0.055, speedScale = 1.0) {
    const pts = [origin.clone()];
    const pos = origin.clone();
    const vel = dir.clone().normalize().multiplyScalar(21.5 * speedScale);
    vel.y += 5.2 * (0.62 + 0.38 * speedScale);
    const tmpStep = new THREE.Vector3();
    const tmpDir = new THREE.Vector3();
    const hitOut = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
    let landingPoint = null;
    let landingNormal = new THREE.Vector3(0, 1, 0);
    let bounceCount = 0;

    for (let s = 0; s < steps; s++) {
      vel.y -= 9.81 * stepDt;
      tmpStep.copy(vel).multiplyScalar(stepDt);
      const len = tmpStep.length();
      if (len > 1e-4 && this.collider) {
        tmpDir.copy(tmpStep).divideScalar(len);
        const hit = this.collider.raycastWorld(pos, tmpDir, len + 0.08, hitOut);
        if (hit) {
          pos.copy(hit.point).addScaledVector(hit.normal, 0.08);
          if (!landingPoint) {
            landingPoint = hit.point.clone();
            landingNormal.copy(hit.normal);
          }
          bounceCount++;
          const vn = vel.dot(hit.normal);
          vel.addScaledVector(hit.normal, -1.55 * vn);
          vel.multiplyScalar(0.68);
        } else {
          pos.add(tmpStep);
        }
      } else {
        pos.add(tmpStep);
      }
      pts.push(pos.clone());
    }
    if (!landingPoint) landingPoint = pos.clone();
    return { points: pts, landingPoint, landingNormal, bounceCount };
  }

  updateViewModel(dt, isFirstPerson, isAds, isMoving, speed, isHidden, opts = {}) {
    const def = this.activeDef;
    const ud = this.viewMesh?.userData;
    const usePip = !!opts.usePip && Boolean(ud?.pipScopeMat && ud?.pipSpec);
    const scopedOverlay = isAds && (def.optic === '4x' || def.optic === '8x') && !usePip;
    this.viewModelPivot.visible = isFirstPerson && !isHidden && !scopedOverlay;
    if (!this.viewModelPivot.visible) return;

    this.breathHold = !!opts.breathHold && isAds;
    this.adsBlend = THREE.MathUtils.lerp(this.adsBlend, isAds ? 1 : 0, Math.min(1, dt * 14));
    this.kickZ = THREE.MathUtils.lerp(this.kickZ, 0, Math.min(1, dt * 18));
    this.boltKick = THREE.MathUtils.lerp(this.boltKick, 0, Math.min(1, dt * 26));
    this.charmSwing = THREE.MathUtils.lerp(this.charmSwing, 0, Math.min(1, dt * 6));
    this.swayX = THREE.MathUtils.lerp(this.swayX, 0, Math.min(1, dt * 11));
    this.swayY = THREE.MathUtils.lerp(this.swayY, 0, Math.min(1, dt * 11));

    // Damped CS:GO jump/landing cushion spring
    this.jumpVel += -this.jumpOffset * 130 * dt;
    this.jumpVel *= Math.exp(-13 * dt);
    this.jumpOffset = THREE.MathUtils.clamp(this.jumpOffset + this.jumpVel * dt, -0.055, 0.055);

    // Reset articulated parts before applying active animation layer (Bolt / Mag / LeftHand / RightHand)
    const restBolt = ud?.boltRestPos;
    const restMag = ud?.magRestPos;
    if (ud?.bolt && restBolt) {
      ud.bolt.position.set(restBolt.x, restBolt.y, restBolt.z + this.boltKick);
      ud.bolt.rotation.set(0, 0, 0);
    } else if (ud?.bolt) {
      ud.bolt.position.z = ud.boltRestZ + this.boltKick;
    }
    if (ud?.mag && restMag) {
      ud.mag.position.copy(restMag);
      ud.mag.rotation.set(0, 0, 0);
      ud.mag.visible = true;
    }
    if (ud?.leftHandGroup) {
      ud.leftHandGroup.position.set(0, 0, 0);
      ud.leftHandGroup.rotation.set(0, 0, 0);
    }
    if (ud?.rightHandGroup) {
      ud.rightHandGroup.position.set(0, 0, 0);
      ud.rightHandGroup.rotation.set(0, 0, 0);
    }
    if (ud?.knifePivot) {
      ud.knifePivot.rotation.set(0, 0, 0);
    }

    if (ud?.charmPivot) {
      const t = performance.now() * 0.0055;
      ud.charmPivot.rotation.z = Math.sin(t) * (0.12 + Math.min(0.4, speed * 0.06) + this.charmSwing);
      ud.charmPivot.rotation.x = Math.cos(t * 0.8) * (0.08 + this.charmSwing * 0.6);
    }

    // Update True Picture-in-Picture (PiP) Optical Scope Shader Uniforms!
    if (ud?.pipScopeMat) {
      const u = ud.pipScopeMat.uniforms;
      u.uScopeTex.value = opts.pipTexture || null;
      u.uActive.value = usePip ? THREE.MathUtils.smoothstep(this.adsBlend, 0.04, 0.58) : 0.0;
      u.uEyeShift.value.set(
        THREE.MathUtils.clamp(-this.swayX * 5.2, -0.26, 0.26),
        THREE.MathUtils.clamp(this.swayY * 5.2 + this.kickZ * 2.2, -0.26, 0.26)
      );
      u.uZoomStage.value = opts.zoomStage || 1.0;
      u.uTime.value = performance.now() * 0.001;
    }

    // Update V3.6 1x Transparent Reflex / Holographic Collimated Laser Reticle Uniforms!
    if (ud?.reflexMat) {
      const ru = ud.reflexMat.uniforms;
      ru.uAds.value = this.adsBlend;
      ru.uEyeShift.value.set(
        THREE.MathUtils.clamp(-this.swayX * 3.8, -0.35, 0.35),
        THREE.MathUtils.clamp(this.swayY * 3.8 + this.kickZ * 1.4, -0.35, 0.35)
      );
    }

    // V3.7 1P Weapon-Specific 3D Star-Flame & Sustained-Fire Barrel Heat Smoke (~65ms crisp flash)
    this.muzzleFlashVis = Math.max(0, this.muzzleFlashVis - dt * 15);
    this.barrelHeat = Math.max(0, this.barrelHeat - dt * 0.52);
    if (ud?.muzzleFlame) {
      if (this.muzzleFlashVis > 0.01) {
        const s = (ud.muzzleBaseScale || 0.16) * (0.72 + 0.42 * this.muzzleFlashVis) * (isAds ? 0.68 : 1.0);
        ud.muzzleFlame.rotation.z = this.muzzleRoll;
        ud.muzzleFlame.scale.set(s, s, s * (0.85 + 0.35 * this.muzzleFlashVis));
      } else {
        ud.muzzleFlame.scale.setScalar(0);
      }
    }
    if (ud?.barrelSmoke && ud?.barrelSmokeMat) {
      if (this.barrelHeat > 0.32 && this.muzzleFlashVis <= 0.02) {
        const tSmoke = (this.barrelHeat - 0.32) / 0.68;
        const drift = (performance.now() * 0.0022) % 1.0;
        ud.barrelSmokeMat.opacity = Math.min(0.32, tSmoke * 0.28 * (1 - drift * 0.55));
        ud.barrelSmoke.scale.setScalar(0.65 + drift * 0.75);
        if (ud.muzzleRestPos) {
          ud.barrelSmoke.position.set(
            ud.muzzleRestPos.x + Math.sin(drift * 6.28) * 0.008,
            ud.muzzleRestPos.y + 0.016 + drift * 0.055,
            ud.muzzleRestPos.z - 0.015
          );
        }
      } else {
        ud.barrelSmoke.scale.setScalar(0);
        ud.barrelSmokeMat.opacity = 0;
      }
    }

    // V3.7 Entity-Aware Raycast Rangefinder + Non-Clipping PEQ-15 Laser Beam & Target Dot (hits Enemies, Vehicles & Campus!)
    const laserVis = Boolean(ud?.laserPivot && ud.laserPivot.visible && ud.laserBeam && ud.laserDot);
    const hasEntities = Boolean(opts.actors?.length || opts.vehicles);
    if (this.collider && this.camera && (usePip || laserVis || hasEntities)) {
      this.camera.getWorldDirection(_dir);
      this._rfAcc += dt;
      if (this._rfAcc >= 0.05 || _dir.distanceToSquared(this._rfLastDir) > 0.000144) {
        this._rfAcc = 0;
        this._rfLastDir.copy(_dir);
        const maxRange = usePip ? 240 : 52;
        const rfHit = this.collider.raycastWorld(this.camera.position, _dir, maxRange, _hit);
        let bestDist = rfHit ? rfHit.distance : maxRange;
        let hitEntity = false;

        if (opts.vehicles?.raycastVehicles) {
          const vHit = opts.vehicles.raycastVehicles(this.camera.position, _dir, bestDist);
          if (vHit && vHit.distance < bestDist) {
            bestDist = vHit.distance;
            hitEntity = true;
          }
        }
        if (opts.actors) {
          for (let j = 0; j < opts.actors.length; j++) {
            const a = opts.actors[j];
            if (!a || !a.alive || a.id === 'local') continue;
            const cHit = raycastAnatomicalCapsules(a, this.camera.position, _dir, bestDist);
            if (cHit && cHit.distance < bestDist) {
              bestDist = cHit.distance;
              hitEntity = true;
            }
          }
        }

        const didHit = bestDist < maxRange - 0.01;
        this.rangefinderDist = didHit ? bestDist : 0;
        this.rangefinderOnTarget = hitEntity;
        if (laserVis) {
          const clampedLen = didHit ? Math.max(0.35, Math.min(48, bestDist - 0.10)) : 32;
          ud.laserBeam.scale.z = clampedLen;
          ud.laserDot.position.set(0, 0, -clampedLen);
          ud.laserDot.visible = Boolean(didHit && bestDist < 48);
          const dotScale = THREE.MathUtils.clamp(0.75 + clampedLen * 0.045, 0.75, 2.4);
          ud.laserDot.scale.setScalar(dotScale);
        }
      }
    }

    // Classic CS:GO lower-right viewmodel framing (or exact PiP / 1x Reflex SightSocket optical centering in ADS!)
    const sightPos = ud?.sightPos || null;
    const pipSpec = usePip ? ud?.pipSpec : null;
    const reflexSpec = ud?.reflexSpec || null;
    const adsTx = pipSpec ? -pipSpec.pos.x : (sightPos ? -sightPos.x : 0.0);
    const adsTy = pipSpec ? -pipSpec.pos.y : (sightPos ? -sightPos.y : -0.145);
    const adsTz = pipSpec ? pipSpec.adsZ : (reflexSpec ? reflexSpec.adsZ : -0.34);
    let tx = THREE.MathUtils.lerp(0.235, adsTx, this.adsBlend);
    let ty = THREE.MathUtils.lerp(-0.195, adsTy, this.adsBlend);
    let tz = THREE.MathUtils.lerp(-0.445, adsTz, this.adsBlend) + this.kickZ;
    let rx = THREE.MathUtils.lerp(0.012, 0.0, this.adsBlend) + this.kickZ * (isAds ? 1.05 : 2.1);
    let ry = THREE.MathUtils.lerp(0.055, 0.0, this.adsBlend);
    let rz = 0;

    // Subtle organic scoped breathing sway (calmed 85% while holding Shift breath!)
    if (isAds && !this.reloading && this.boltActionTimer <= 0) {
      const bt = performance.now() * 0.0018;
      const bAmp = this.breathHold ? 0.00025 : 0.0017;
      tx += Math.sin(bt * 0.85) * bAmp;
      ty += Math.cos(bt * 1.15) * bAmp * 1.15;
    }

    // Near-wall barrel tuck (throttled 25Hz raycast prevents 1P barrel from clipping inside walls!)
    if (this.collider && this.camera && !isAds) {
      this._wallCheckAcc += dt;
      if (this._wallCheckAcc >= 0.04) {
        this._wallCheckAcc = 0;
        this.camera.getWorldDirection(_dir);
        const wallHit = this.collider.raycastWorld(this.camera.position, _dir, 0.85, _hit);
        this._wallTargetPull = wallHit ? Math.max(0, 0.85 - wallHit.distance) * 0.42 : 0;
      }
      this.wallPull = THREE.MathUtils.lerp(this.wallPull, this._wallTargetPull, Math.min(1, dt * 16));
      tz += this.wallPull * 0.65;
      rx += this.wallPull * 0.55;
    } else {
      this._wallTargetPull = 0;
      this.wallPull = THREE.MathUtils.lerp(this.wallPull, 0, Math.min(1, dt * 16));
    }

    // 0.26s CS:GO Flip-Up Weapon Draw Animation (damped cleanly when immediately snapping into ADS)
    if (this.drawTimer > 0) {
      this.drawTimer = Math.max(0, this.drawTimer - dt);
      const d = this.drawTimer / this.drawDuration;
      const ease = d * d * (1 - this.adsBlend * 0.72);
      ty -= ease * 0.22;
      rx -= ease * 0.62;
      rz += ease * 0.28;
    }

    // =========================================================================
    // Multi-Stage 1P Tactical Reload Animation (Mag Removal -> New Mag Insert -> Bolt/H&K Slap!)
    // =========================================================================
    const smooth = (x) => { const c = THREE.MathUtils.clamp(x, 0, 1); return c * c * (3 - 2 * c); };
    if (this.reloading || this._qaReloadProgress >= 0) {
      const prog = this._qaReloadProgress >= 0
        ? this._qaReloadProgress
        : 1 - Math.max(0, this.reloadTimer / def.reloadTime);
      const isMp5 = def.id === 'mp5k';
      const isAk = def.id === 'akm' || def.id === 's12k';

      // Trigger crisp mechanical stage sounds in real time!
      if (this._qaReloadProgress < 0) {
        if (this.reloadStage < 1 && prog >= 0.54) {
          this.reloadStage = 1;
          this.audio?.playReloadStage('magIn', def.id);
        } else if (this.reloadStage < 2 && prog >= 0.77) {
          this.reloadStage = 2;
          this.audio?.playReloadStage(isMp5 ? 'hkSlap' : def.id === 'awm' ? 'boltCycle' : 'boltRelease', def.id);
        }
      }

      // Tilt rifle naturally into tactical workspace so Magwell, Bolt & Left Hand are in full dramatic view!
      const env = Math.sin(prog * Math.PI);
      tx = THREE.MathUtils.lerp(tx, 0.145, env * 0.82);
      ty = THREE.MathUtils.lerp(ty, -0.215, env * 0.85);
      tz = THREE.MathUtils.lerp(tz, -0.415, env * 0.75);
      rx += env * 0.24;
      ry += env * (isMp5 ? 0.34 : 0.22);
      rz += env * (isMp5 ? -0.42 : -0.34);

      // Phase 1 (0.00 -> 0.44): Left hand drops to magazine & strips empty mag downward/forward!
      // Phase 2 (0.44 -> 0.70): Fresh magazine rises from pouch & seats firmly with tactile bump!
      // Phase 3 (0.70 -> 1.00): MP5K iconic H&K Slap on left cocking handle OR bolt-carrier rack!
      if (ud?.mag && restMag) {
        if (prog < 0.16) {
          const k = smooth(prog / 0.16);
          if (ud.leftHandGroup) {
            ud.leftHandGroup.position.set(0.02 * k, -0.095 * k, (isMp5 ? 0.095 : 0.155) * k);
            ud.leftHandGroup.rotation.set(0.18 * k, 0.25 * k, 0.12 * k);
          }
        } else if (prog < 0.44) {
          const k = smooth((prog - 0.16) / 0.28);
          const rock = isAk ? k * 0.55 : k * 0.20;
          ud.mag.position.set(restMag.x - 0.025 * k, restMag.y - 0.24 * k, restMag.z - (isAk ? 0.045 : 0.015) * k);
          ud.mag.rotation.x = rock;
          if (ud.leftHandGroup) {
            ud.leftHandGroup.position.set(0.02 - 0.03 * k, -0.095 - 0.22 * k, (isMp5 ? 0.095 : 0.155) - 0.02 * k);
            ud.leftHandGroup.rotation.set(0.18 + 0.22 * k, 0.25, 0.12);
          }
          if (prog > 0.40) ud.mag.visible = false;
        } else if (prog < 0.68) {
          const k = smooth((prog - 0.44) / 0.24);
          const inv = 1 - k;
          const rock = isAk ? inv * 0.52 : inv * 0.16;
          ud.mag.visible = true;
          ud.mag.position.set(restMag.x - 0.020 * inv, restMag.y - 0.24 * inv, restMag.z - (isAk ? 0.040 : 0.012) * inv);
          ud.mag.rotation.x = rock;
          if (ud.leftHandGroup) {
            ud.leftHandGroup.position.set(0.02 - 0.02 * inv, -0.095 - 0.22 * inv, (isMp5 ? 0.095 : 0.155) - 0.015 * inv);
            ud.leftHandGroup.rotation.set(0.18 + 0.15 * inv, 0.25, 0.12);
          }
          // Crisp upward seating jolt right at 0.65
          if (prog > 0.60) {
            const tap = Math.sin(((prog - 0.60) / 0.08) * Math.PI);
            ty += tap * 0.016;
            rx += tap * 0.055;
          }
        } else {
          // Phase 3 (0.68 -> 1.00): Bolt release / iconic MP5K H&K Slap!
          const p3 = (prog - 0.68) / 0.32;
          if (isMp5) {
            // Hold MP5K cocking handle locked back until slap impact at p3 = 0.45!
            const slapped = p3 > 0.45;
            if (ud.bolt && restBolt) {
              const lockBack = slapped ? Math.max(0, 1 - (p3 - 0.45) / 0.12) : 1.0;
              ud.bolt.position.set(restBolt.x, restBolt.y + 0.008 * lockBack, restBolt.z + 0.055 * lockBack);
              ud.bolt.rotation.z = -0.35 * lockBack;
            }
            if (ud.leftHandGroup) {
              if (p3 < 0.45) {
                // Raise left palm HIGH above left cocking tube, ready for iconic slap!
                const up = smooth(p3 / 0.34);
                ud.leftHandGroup.position.set(-0.075 * up, 0.115 * up, 0.035 * up);
                ud.leftHandGroup.rotation.set(-0.35 * up, 0.20 * up, -0.65 * up);
              } else if (p3 < 0.68) {
                // FAST downward slap strike across cocking handle!
                const strike = smooth((p3 - 0.45) / 0.14);
                ud.leftHandGroup.position.set(-0.075 * (1 - strike * 0.55), 0.115 * (1 - strike * 1.15), 0.035 * (1 - strike * 0.4));
                ud.leftHandGroup.rotation.set(-0.35 * (1 - strike), 0.20 * (1 - strike), -0.65 * (1 - strike * 0.8));
                rz += Math.sin(strike * Math.PI) * 0.16;
                ty -= Math.sin(strike * Math.PI) * 0.022;
              } else {
                const ret = smooth((p3 - 0.68) / 0.32);
                ud.leftHandGroup.position.set(-0.034 * (1 - ret), -0.018 * (1 - ret), 0.020 * (1 - ret));
                ud.leftHandGroup.rotation.set(0, 0, -0.13 * (1 - ret));
              }
            }
          } else {
            // Standard rifle / shotgun bolt rack & return
            const rack = Math.sin(Math.min(1, p3 / 0.72) * Math.PI);
            if (ud.bolt && restBolt) {
              ud.bolt.position.z = restBolt.z + rack * 0.068;
              if (def.id === 'awm') ud.bolt.rotation.z = rack * 0.85;
            }
            if (ud.leftHandGroup) {
              const reach = Math.sin(p3 * Math.PI);
              ud.leftHandGroup.position.set(0.04 * reach, 0.045 * reach, 0.12 * reach + rack * 0.045);
              ud.leftHandGroup.rotation.set(0.25 * reach, 0.30 * reach, -0.25 * reach);
            }
            tz += rack * 0.018;
          }
        }
      }
      // Keep MP5K bolt locked back during Phases 1-2 before the H&K slap!
      if (isMp5 && prog <= 0.68 && ud?.bolt && restBolt) {
        const lock = smooth(Math.min(1, prog / 0.14));
        ud.bolt.position.set(restBolt.x, restBolt.y + 0.008 * lock, restBolt.z + 0.055 * lock);
        ud.bolt.rotation.z = -0.35 * lock;
      }
    } else if ((this.boltActionTimer > 0 || this._qaBoltProgress >= 0) && def.id === 'awm') {
      // =======================================================================
      // Authentic AWM / L115A3 Bolt-Action Cycle (Lift 60deg -> Pull Back -> Eject .300 Win Mag -> Push -> Lock!)
      // =======================================================================
      if (this._qaBoltProgress < 0) {
        this.boltActionTimer = Math.max(0, this.boltActionTimer - dt);
      }
      const p = this._qaBoltProgress >= 0
        ? this._qaBoltProgress
        : 1 - this.boltActionTimer / this.boltActionDuration;

      if (!this.boltShellEjected && p >= 0.36 && this._qaBoltProgress < 0 && this.camera) {
        this.boltShellEjected = true;
        this.camera.getWorldDirection(_dir);
        _right.crossVectors(_dir, new THREE.Vector3(0, 1, 0)).normalize();
        const ejectOrigin = this.camera.position.clone().addScaledVector(_dir, 0.45).addScaledVector(_right, 0.16);
        const surf = this.collider?.surfaceRoleAt?.(ejectOrigin.x, ejectOrigin.z, ejectOrigin.y - 1.45) || 'stone';
        this.vfx?.spawnShellCasing(ejectOrigin, _right, 'awm', null, surf);
      }

      let lift = 0;
      let pull = 0;
      if (p < 0.22) {
        lift = smooth(p / 0.22);
      } else if (p < 0.50) {
        lift = 1.0;
        pull = smooth((p - 0.22) / 0.28);
      } else if (p < 0.78) {
        lift = 1.0;
        pull = 1.0 - smooth((p - 0.50) / 0.28);
      } else {
        lift = 1.0 - smooth((p - 0.78) / 0.22);
      }

      // Rotate bolt handle around receiver bore axis (y = 0.030) and slide rearward along +Z!
      if (ud?.bolt && restBolt) {
        const ang = lift * 0.96;
        const py = 0.030;
        ud.bolt.rotation.set(0, 0, ang);
        // Compensate pivot offset so bolt cylinder rotates cleanly in place around bore center (0, 0.030)
        const dy = py * (1 - Math.cos(ang));
        const dx = py * Math.sin(ang);
        ud.bolt.position.set(restBolt.x + dx, restBolt.y + dy, restBolt.z + pull * 0.076);
      }
      if (ud?.rightHandGroup) {
        const reach = Math.sin(p * Math.PI);
        ud.rightHandGroup.position.set(0.042 * reach + lift * 0.015, 0.088 * reach + lift * 0.032, -0.020 * reach + pull * 0.072);
        ud.rightHandGroup.rotation.set(0.28 * reach, -0.22 * reach, 0.35 * lift);
      }
      // Subtle rifle cant to left so bolt throw looks dramatic even in 1P!
      const env = Math.sin(p * Math.PI);
      rz += env * (isAds ? 0.06 : 0.24);
      ry += env * (isAds ? 0.02 : -0.14);
      tz += pull * 0.022;
    } else if (this.plateInsertTimer > 0) {
      // V4.0 1.05s Ceramic Armor Plate Insertion Animation
      this.plateInsertTimer = Math.max(0, this.plateInsertTimer - dt);
      const p = 1 - this.plateInsertTimer / this.plateInsertDuration;
      const env = Math.sin(p * Math.PI);
      tx = THREE.MathUtils.lerp(tx, 0.10, env * 0.85);
      ty = THREE.MathUtils.lerp(ty, -0.34, env * 0.90);
      tz = THREE.MathUtils.lerp(tz, -0.36, env * 0.65);
      rx -= env * 0.55;
      rz += env * 0.48;
      if (ud?.leftHandGroup) {
        const slide = Math.sin(Math.min(1, Math.max(0, (p - 0.25) / 0.55)) * Math.PI);
        ud.leftHandGroup.position.set(0.10 * env, 0.08 * slide, 0.06 * env);
      }
    } else if (this.meleeSwingTimer > 0 && def.category === 'MELEE') {
      // V4.0 Karambit Light Dual-Combo Slash & Heavy Forward Backstab Lunge!
      this.meleeSwingTimer = Math.max(0, this.meleeSwingTimer - dt);
      const p = 1 - this.meleeSwingTimer / Math.max(0.05, this.meleeSwingDuration);
      const strike = Math.sin(Math.min(1, p * 1.35) * Math.PI);
      if (this.meleeHeavy) {
        tz -= strike * 0.22;
        tx -= strike * 0.14;
        ty += strike * 0.05;
        rx -= strike * 0.45;
        ry += strike * 0.55;
        rz -= strike * 0.72;
      } else {
        const dirSign = this.meleeCombo === 0 ? 1 : -1;
        tx -= dirSign * (p - 0.38) * 0.34 * strike;
        ty -= strike * 0.06;
        tz -= strike * 0.14;
        ry += dirSign * strike * 0.92;
        rz += dirSign * strike * 0.65;
      }
    } else if (this.inspectTimer > 0 && !isAds) {
      // 3.2s Cinematic Weapon Inspect (with iconic CS:GO Karambit finger-ring spin!)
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
      if (ud?.knifePivot) {
        ud.knifePivot.rotation.x = p * Math.PI * 6;
      }
    }

    // CS:GO Figure-8 Lissajous walk bob
    const speedFactor = isMoving ? Math.min(1, speed / 5.4) : 0;
    if (speedFactor > 0.05) this.walkPhase += dt * (7.2 + speedFactor * 4.2);
    const bobAmp = (isAds ? 0.0014 : 0.0085) * speedFactor;
    const bobX = Math.sin(this.walkPhase) * bobAmp;
    const bobY = -Math.abs(Math.cos(this.walkPhase)) * bobAmp * 0.72;

    const lerpPos = this._qaReloadProgress >= 0 || this._qaBoltProgress >= 0 ? 1.0 : Math.min(1, dt * 16);
    this.viewModelPivot.position.x = THREE.MathUtils.lerp(this.viewModelPivot.position.x, tx + bobX + this.swayX * (isAds ? 0.22 : 1), lerpPos);
    this.viewModelPivot.position.y = THREE.MathUtils.lerp(this.viewModelPivot.position.y, ty + bobY + this.swayY * (isAds ? 0.22 : 1) + this.jumpOffset, lerpPos);
    this.viewModelPivot.position.z = THREE.MathUtils.lerp(this.viewModelPivot.position.z, tz, Math.min(1, dt * 20));
    this.viewModelPivot.rotation.x = THREE.MathUtils.lerp(this.viewModelPivot.rotation.x, rx + this.swayY * (isAds ? 0.35 : 1.4), lerpPos);
    this.viewModelPivot.rotation.y = THREE.MathUtils.lerp(this.viewModelPivot.rotation.y, ry + this.swayX * (isAds ? 0.35 : 1.8), lerpPos);
    this.viewModelPivot.rotation.z = THREE.MathUtils.lerp(this.viewModelPivot.rotation.z, rz - this.swayX * (isAds ? 0.25 : 1.1), lerpPos);
  }

  update(dt, actors, onActorHit, onExplosion, vehicleSys = null, onVehicleHit = null) {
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
    } else if (
      this.autoReloadOnEmpty &&
      this.activeDef.category !== 'MELEE' &&
      this.activeDef.category !== 'THROWABLE' &&
      this.boltActionTimer <= 0 &&
      this.fireCooldown <= 0.01 &&
      this.activeState &&
      this.activeState.ammo <= 0 &&
      this.activeState.reserve > 0
    ) {
      this.startReload();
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

      // Bullet-to-Vehicle Hull Armor Raycast (blocks bullets passing through vehicles & sparks off metal!)
      let vehicleHit = null;
      if (vehicleSys?.raycastVehicles) {
        vehicleHit = vehicleSys.raycastVehicles(_orig, _dir, maxT);
        if (vehicleHit) maxT = vehicleHit.distance;
      }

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
      } else if (vehicleHit) {
        const v = vehicleHit.vehicle;
        v.hp = Math.max(0, v.hp - p.damage * 0.75);
        vehicleSys.vehicleBulletHits = (vehicleSys.vehicleBulletHits || 0) + 1;
        this.vfx?.spawnTracer(_orig, vehicleHit.point, p.team === 'alpha' ? 0xffe49e : 0xff7b47);
        this.vfx?.spawnImpact(vehicleHit.point, vehicleHit.normal, 'metal', 1.15);
        if (onVehicleHit) onVehicleHit({ vehicle: v, attackerId: p.ownerId, point: vehicleHit.point, damage: p.damage * 0.75 });
        this.projectiles.splice(i, 1);
      } else if (worldHit) {
        const decalScale = p.weaponId === 'awm' ? 1.45 : p.weaponId === 's12k' ? 0.72 : 1.0;
        this.vfx?.spawnTracer(_orig, worldHit.point, p.team === 'alpha' ? 0xffe49e : 0xff7b47);
        this.vfx?.spawnImpact(worldHit.point, worldHit.normal, worldHit.role, decalScale);
        if (worldHit.role === 'water') this.pond?.addRipple(worldHit.point.x, worldHit.point.z, 0.7);
        this.projectiles.splice(i, 1);
      } else {
        p.pos.add(_step);
        // V3.7 Stereo-Panned Supersonic Bullet Snap & Doppler Whiz-By when hostile round passes within 2.8m of head!
        if (p.ownerId !== 'local' && !p.whizzed && this.camera) {
          _toCam.subVectors(this.camera.position, _orig);
          const projT = THREE.MathUtils.clamp(_toCam.dot(_dir), 0, stepDist);
          _closestPt.copy(_orig).addScaledVector(_dir, projT);
          const nearD = _closestPt.distanceTo(this.camera.position);
          if (nearD > 0.35 && nearD < 2.8) {
            p.whizzed = true;
            _camRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
            _toCam.subVectors(_closestPt, this.camera.position);
            const pan = THREE.MathUtils.clamp(_toCam.dot(_camRight) / 2.2, -0.95, 0.95);
            this.audio?.playBulletWhiz?.(pan, 1 - nearD / 2.8);
          }
        }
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
          if (g.def.impactDetonate) {
            g.fuse = 0;
          } else {
            const vn = g.vel.dot(hit.normal);
            g.vel.addScaledVector(hit.normal, -1.55 * vn);
            g.vel.multiplyScalar(0.68);
          }
        } else {
          g.pos.add(step);
        }
      }
      g.mesh.position.copy(g.pos);
      g.mesh.rotation.x += dt * 7;

      if (g.fuse <= 0) {
        this.scene.remove(g.mesh);
        g.mesh.traverse?.((ch) => {
          if (ch.isMesh) {
            ch.geometry?.dispose?.();
            ch.material?.dispose?.();
          }
        });
        const distCam = this.camera ? g.pos.distanceTo(this.camera.position) : 10;
        if (g.def.id === 'smoke') {
          this.vfx?.spawnSmokeCloud(g.pos, 14.5, 0xd8dfe3);
          this.audio?.playBreathHold?.(false);
        } else if (g.def.id === 'stun') {
          this.vfx?.spawnExplosion(g.pos, 3.8);
          this.audio?.playStunConcussion?.(Math.max(0.2, 1 - distCam / 22));
          if (onExplosion) onExplosion(g);
        } else if (g.def.id === 'thermite') {
          this.vfx?.spawnThermiteBurst?.(g.pos, g.def.radius, true);
          this.audio?.playExplosion?.(distCam);
          this.thermiteZones.push({
            pos: g.pos.clone(),
            radius: g.def.radius,
            life: 6.5,
            tickAcc: 0,
            ownerId: g.ownerId,
            team: g.team,
          });
          if (onExplosion) onExplosion(g);
        } else {
          this.vfx?.spawnExplosion(g.pos, g.def.radius);
          this.audio?.playExplosion?.(distCam);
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

    // V4.0 Active Thermite Armor-Melting Ground Zones (6.5s DoT + zero-DC ember puffs)
    for (let i = this.thermiteZones.length - 1; i >= 0; i--) {
      const z = this.thermiteZones[i];
      z.life -= dt;
      if (z.life <= 0) { this.thermiteZones.splice(i, 1); continue; }
      z.tickAcc += dt;
      if (z.tickAcc >= 0.35) {
        z.tickAcc = 0;
        this.vfx?.spawnThermiteBurst?.(z.pos, z.radius, false);
        if (actors && onActorHit) {
          for (let k = 0; k < actors.length; k++) {
            const a = actors[k];
            if (!a || !a.alive) continue;
            if (Math.abs(a.pos.y - z.pos.y) > 2.2) continue;
            const d = Math.hypot(a.pos.x - z.pos.x, a.pos.z - z.pos.z);
            if (d <= z.radius) {
              onActorHit({
                attackerId: z.ownerId,
                attackerTeam: z.team,
                target: a,
                weaponId: 'thermite',
                zone: 'torso',
                bodyPart: 'chest',
                dir: new THREE.Vector3(0, 1, 0),
                rawDamage: 12,
                point: new THREE.Vector3(a.pos.x, a.pos.y + 0.9, a.pos.z),
                isThermite: true,
              });
            }
          }
        }
      }
    }
  }
}
