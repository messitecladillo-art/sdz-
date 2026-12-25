import * as THREE from 'three';
import { WEAPON_DEFS, WEAPON_LIST, THROWABLE_DEFS, buildWeaponMesh, buildGrenade3DMesh } from './WeaponDefs.js';
import { isInsideOpenZone, isInWaterXZ, WATER_Y } from '../../engine/CampusCoords.js';
import { raycastAnatomicalCapsules } from '../physics/HumanoidBiomechanics.js';

const _orig = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _step = new THREE.Vector3();
const _right = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _toCam = new THREE.Vector3();
const _closestPt = new THREE.Vector3();
const _muzzleWorld = new THREE.Vector3();
const _visFrom = new THREE.Vector3();
const _visTo = new THREE.Vector3();
const _wallProbeR = new THREE.Vector3();
const _hit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
const _wbProbe = new THREE.Vector3();
const _wbNegDir = new THREE.Vector3();
const _wbExitHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };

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
    this.meleeSwingDuration = 0.30;
    this.meleeCombo = 0;
    this.meleeComboResetTimer = 0;
    this.meleeHeavy = false;
    this._karambitSpinLoop = 0;
    this._qaMeleeProgress = -1;
    this.throwbackCount = 0;
    this.wallbangShots = 0;
    this.ricochetShots = 0;
    this._nadeSeq = 1;
    this.thermiteZones = [];
    this.smokeVents = [];

    this.fireCooldown = 0;
    this.reloading = false;
    this.reloadTimer = 0;
    this.reloadDuration = 2.0;
    this.reloadFromEmpty = true;
    this.reloadStage = 0;
    this.autoReloadOnEmpty = true;
    this.boltActionTimer = 0;
    this.boltActionDuration = 1.05;
    this.boltAnimDelay = 0;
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
    this._muzzleFlashScale = 1.35;
    this.muzzleRoll = 0;
    this.barrelHeat = 0;
    this.recoilPitch = 0;
    this.recoilYaw = 0;
    this.kickPitch = 0;
    this.kickRoll = 0;
    this.crosshairKick = 0;
    this.spreadBloom = 0;
    this.sprayCount = 0;
    this.sprayResetTimer = 0;
    this._qaReloadProgress = -1;
    this._qaBoltProgress = -1;
    this._qaInspectProgress = -1;

    // CS:GO/CS2 1P Viewmodel Rig + Dreamcore Features: Draw Animation, Organic Idle Breath, Sprint Carry, Multi-Act Inspect (F/I), 3-Mode Pin-Pull & Cookable Throw!
    this.laserEnabled = true;
    this.inspectTimer = 0;
    this.inspectDuration = 3.2;
    this.inspectStage = 0;
    this._interruptPos = new THREE.Vector3();
    this._interruptRot = new THREE.Euler();
    this._curInspectPos = new THREE.Vector3();
    this._curInspectRot = new THREE.Euler();
    this.drawTimer = 0;
    this.drawDuration = 0.26;
    this.swayX = 0;
    this.swayY = 0;
    this.idlePhase = 0;
    this.sprintBlend = 0;
    this.combatHoldTimer = 0;
    this.runGunBlend = 0;
    this.strafeRoll = 0;
    this.throwCookActive = false;
    this.throwCookMode = 'high';
    this.throwCookBlend = 0;
    this.throwPinPulled = false;
    this.throwCookingLive = false;
    this.throwCookFuse = 0;
    this._cookTickHalf = 0;
    this._overcookTriggered = false;
    this.throwAnimTimer = 0;
    this.throwAnimDuration = 0.38;
    this.throwAnimMode = 'high';
    this.jumpOffset = 0;
    this.jumpVel = 0;
    this.walkPhase = 0;
    this.wallPull = 0;
    this.swimBlend = 0;
    this.airborneBlend = 0;
    this.slideBlend = 0;
    this.airPitchFloat = 0;
    this.foliageBrush = 0;
    this.coverBraceBlend = 0;
    this.boltKick = 0;
    this.charmSwing = 0;
    this._shotSeq = 0;
    this.lastFireVisualMuzzle = new THREE.Vector3();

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
    this.fireCooldown = Math.min(this.fireCooldown, weaponId === 'karambit' ? 0.10 : 0.14);
    this.reloading = false;
    this.reloadTimer = 0;
    this.reloadStage = 0;
    this.boltActionTimer = 0;
    this.boltAnimDelay = 0;
    this.kickZ = 0;
    this.kickPitch = 0;
    this.kickRoll = 0;
    this.crosshairKick = 0;
    this.inspectTimer = 0;
    this.inspectStage = 0;
    this._interruptPos.set(0, 0, 0);
    this._interruptRot.set(0, 0, 0);
    this._curInspectPos.set(0, 0, 0);
    this._curInspectRot.set(0, 0, 0);
    this.meleeSwingTimer = 0;
    this._qaMeleeProgress = -1;
    this._karambitSpinLoop = 0;
    this.throwCookActive = false;
    this.throwCookBlend = 0;
    this.throwPinPulled = false;
    this.throwCookingLive = false;
    this.throwCookFuse = 0;
    this._overcookTriggered = false;
    this.throwAnimTimer = 0;
    this.drawDuration = weaponId === 'qsz92' ? 0.15 : weaponId === 'karambit' ? 0.42 : weaponId === 'throwable' ? 0.18 : 0.26;
    this.drawTimer = this.drawDuration;
    if (weaponId === 'karambit') this.audio?.playKnifeDraw?.();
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
    if (this.viewMesh.userData.muzzleFlame) {
      this.viewMesh.userData.muzzleFlame.scale.setScalar(0);
      this.viewMesh.userData.muzzleFlame.visible = false;
    }
    if (this.viewMesh.userData.barrelSmoke) {
      this.viewMesh.userData.barrelSmoke.scale.setScalar(0);
      this.viewMesh.userData.barrelSmoke.visible = false;
    }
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

  getMuzzleWorldPosition(out = null) {
    const dst = out || new THREE.Vector3();
    const ud = this.viewMesh?.userData;
    if (this.viewMesh && this.viewModelPivot.visible && ud?.muzzleRestPos) {
      this.viewModelPivot.updateMatrixWorld(true);
      dst.copy(ud.muzzleRestPos);
      this.viewMesh.localToWorld(dst);
      return dst;
    }
    if (this.camera) {
      this.camera.getWorldDirection(_dir);
      _camRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
      dst.copy(this.camera.position)
        .addScaledVector(_dir, 0.56)
        .addScaledVector(_camRight, 0.14);
      dst.y -= 0.10;
      return dst;
    }
    return dst.set(0, 0, 0);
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
    if (this.activeId === 'karambit') {
      this.drawTimer = 0;
      const curProg = this.inspectTimer > 0 ? (1 - this.inspectTimer / Math.max(0.1, this.inspectDuration)) : 0;
      if (this.inspectTimer > 0 && curProg > 0.22) {
        // CS2 Infinite F-Spam Ring-Spin Flourish Loop!
        this.inspectTimer = this.inspectDuration * 0.92;
        this.inspectStage = 0;
        this._qaInspectProgress = -1;
        this._karambitSpinLoop = (this._karambitSpinLoop + 1) % 4;
        this.audio?.playInspectFoley?.('ringSpin');
        return true;
      }
      this.inspectTimer = this.inspectDuration;
      this.inspectStage = 0;
      this._qaInspectProgress = -1;
      this.audio?.playInspectFoley?.('ringSpin');
      return true;
    }
    this.inspectTimer = this.inspectDuration;
    this.inspectStage = 0;
    this._qaInspectProgress = -1;
    this.charmSwing = Math.min(0.70, this.charmSwing + 0.38);
    this.audio?.playInspectFoley?.('cloth');
    return true;
  }

  setMeleePreviewProgress(prog = -1, heavy = false, combo = 0) {
    this._qaMeleeProgress = prog;
    this.meleeHeavy = !!heavy;
    this.meleeCombo = ((combo % 3) + 3) % 3;
    if (prog >= 0) {
      this.drawTimer = 0;
      this.inspectTimer = 0;
      this._qaInspectProgress = -1;
    }
  }

  setInspectPreviewProgress(prog = -1) {
    this._qaInspectProgress = prog;
    if (prog >= 0) {
      this.inspectTimer = Math.max(0.05, this.inspectDuration * (1 - prog));
      this.reloading = false;
      this.boltActionTimer = 0;
    } else {
      this.inspectTimer = 0;
    }
  }

  _cancelInspectSmooth() {
    if (this.inspectTimer > 0) {
      this._interruptPos.add(this._curInspectPos);
      this._interruptRot.x += this._curInspectRot.x;
      this._interruptRot.y += this._curInspectRot.y;
      this._interruptRot.z += this._curInspectRot.z;
      this._curInspectPos.set(0, 0, 0);
      this._curInspectRot.set(0, 0, 0);
      this.inspectTimer = 0;
      this.inspectStage = 0;
    }
  }

  setThrowPrepare(active, mode = 'high') {
    const on = Boolean(active);
    if (on) {
      if (!this.throwCookActive) {
        this._cancelInspectSmooth();
        if (!this.throwPinPulled) {
          this.throwPinPulled = true;
          this.audio?.playGrenadePinPull?.();
        }
      }
      this.throwCookActive = true;
      this.throwCookMode = mode || 'high';
    } else {
      this.throwCookActive = false;
      this.throwPinPulled = false;
      this.throwCookingLive = false;
      this.throwCookFuse = 0;
      this._overcookTriggered = false;
    }
  }

  /**
   * V5.2 PUBG/Delta-Force Cookable Grenade: press R while holding throw to pop the striker spoon early & tick live fuse!
   */
  cookHeldGrenade() {
    const def = this.activeThrowable;
    if (this.activeId !== 'throwable' || !this.throwCookActive || this.throwCookingLive || !def || def.impactDetonate) {
      return false;
    }
    this.throwCookingLive = true;
    this.throwCookFuse = def.fuse;
    this._cookTickHalf = Math.ceil(this.throwCookFuse * 2);
    this._overcookTriggered = false;
    this.audio?.playInspectFoley?.('check');
    this.audio?.playGrenadeCookTick?.(false);
    if (this.camera) {
      this.camera.getWorldDirection(_dir);
      _right.crossVectors(_dir, new THREE.Vector3(0, 1, 0)).normalize();
      this.vfx?.spawnShellCasing?.(this.camera.position.clone().addScaledVector(_dir, 0.36).addScaledVector(_right, 0.14), _right, 'qsz92', null, 'metal');
    }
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
    this._cancelInspectSmooth();
    return true;
  }

  startReload() {
    const def = this.activeDef;
    const st = this.activeState;
    if (def.category === 'MELEE' || def.category === 'THROWABLE') return false;
    if (this.reloading || st.ammo >= def.magSize || st.reserve <= 0) return false;
    this.reloading = true;
    this._cancelInspectSmooth();
    this.boltActionTimer = 0;
    this.reloadFromEmpty = st.ammo <= 0;
    this.reloadDuration = this.reloadFromEmpty ? def.reloadTime : def.reloadTime * 0.82;
    this.reloadTimer = this.reloadDuration;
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
    this._cancelInspectSmooth();
    this.drawTimer = 0;
    // V7.6 Immediate Sprint-to-Fire Shoulder Snap: zero sideways barrel/laser shooting!
    this.combatHoldTimer = 0.68;
    this.sprintBlend = Math.min(this.sprintBlend, 0.03);
    if (this.viewModelPivot) this.viewModelPivot.rotation.y *= 0.15;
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
    this._shotSeq++;
    const isTracerRound =
      def.id === 'awm' ||
      st.ammo <= 3 ||
      (this._shotSeq % 3 === 0);
    const visMuzzle = opts.visualMuzzle
      ? opts.visualMuzzle.clone()
      : this.getMuzzleWorldPosition(_muzzleWorld).clone();
    this.lastFireVisualMuzzle.copy(visMuzzle);
    const dragK =
      def.id === 's12k' ? 0.55 :
      def.id === 'mp5k' || def.id === 'qsz92' ? 0.18 :
      def.id === 'awm' ? 0.05 : 0.095;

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
        dragK,
        pos: muzzleOrigin.clone(),
        visualOffset: visMuzzle.clone().sub(muzzleOrigin),
        age: 0,
        isTracer: pellets > 1 ? (i === 0) : isTracerRound,
        caliber: def.id === 'awm' ? 1.35 : def.id === 'akm' ? 1.08 : def.id === 's12k' ? 0.65 : 0.92,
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
      pitchScale = 0.80;
      yawPattern = (Math.random() - 0.5) * 0.25;
    } else if (sIdx <= 9) {
      pitchScale = 1.05;
      yawPattern = 0.28 + (Math.random() - 0.45) * 0.45;
    } else if (sIdx <= 16) {
      pitchScale = 0.36;
      yawPattern = -1.65 + (Math.random() - 0.5) * 0.45;
    } else {
      pitchScale = 0.28;
      yawPattern = 1.75 + (Math.random() - 0.5) * 0.55;
    }

    const pitchKick = def.recoilPitch * pitchScale * crouchMult * adsMult;
    const yawKick = def.recoilYaw * yawPattern * crouchMult * adsMult;
    this.recoilPitch += pitchKick;
    this.recoilYaw += yawKick;
    this.spreadBloom = Math.min(0.055, this.spreadBloom + (sIdx <= 2 ? 0.0028 : ads ? 0.0032 : 0.0068) * crouchMult);

    // V9.1.1 Caliber-Specific Visceral 1P Recoil, Muzzle Blast & Crosshair Kick Profile
    const KICK_PROFILE = {
      awm:    { z: 0.135, pitch: 0.165, roll: 0.052, flash: 2.05, xhair: 15.0, camPunch: 0.042, fovKick: 2.1 },
      s12k:   { z: 0.115, pitch: 0.138, roll: 0.044, flash: 1.85, xhair: 13.5, camPunch: 0.034, fovKick: 1.7 },
      akm:    { z: 0.078, pitch: 0.088, roll: 0.028, flash: 1.50, xhair: 8.2,  camPunch: 0.017, fovKick: 0.85 },
      qbz191: { z: 0.064, pitch: 0.066, roll: 0.022, flash: 1.38, xhair: 6.8,  camPunch: 0.013, fovKick: 0.65 },
      qsz92:  { z: 0.062, pitch: 0.105, roll: 0.024, flash: 1.22, xhair: 7.0,  camPunch: 0.013, fovKick: 0.55 },
      mp5k:   { z: 0.048, pitch: 0.048, roll: 0.018, flash: 1.18, xhair: 5.4,  camPunch: 0.009, fovKick: 0.45 },
    };
    const kp = KICK_PROFILE[def.id] || KICK_PROFILE.qbz191;
    const adsKickMul = ads ? 0.58 : 1.0;
    this.kickZ = Math.min(0.165, this.kickZ + kp.z * adsKickMul);
    this.kickPitch = Math.min(0.22, this.kickPitch + kp.pitch * adsKickMul);
    this.kickRoll = THREE.MathUtils.clamp(this.kickRoll + (Math.random() < 0.5 ? -1 : 1) * kp.roll * adsKickMul, -0.09, 0.09);
    this.crosshairKick = Math.min(22, this.crosshairKick + kp.xhair * (ads ? 0.5 : 1.0));
    this.boltKick = def.id === 'awm' ? 0.02 : 0.085;
    this.charmSwing += 0.48;
    this.muzzleFlashVis = 1.0;
    this._muzzleFlashScale = kp.flash;
    this.muzzleRoll = Math.random() * Math.PI * 2;
    this.barrelHeat = Math.min(1.0, this.barrelHeat + (def.id === 'awm' || def.id === 's12k' ? 0.42 : 0.26));

    this.vfx?.spawnMuzzleFlash(visMuzzle || muzzleOrigin, aimDir, def.id);
    _right.crossVectors(aimDir, new THREE.Vector3(0, 1, 0)).normalize();
    if (def.id === 'awm') {
      // Bolt-action sniper: let the massive .300 Win Mag recoil slam register for 110ms BEFORE right hand cycles the bolt!
      this.boltActionTimer = this.boltActionDuration;
      this.boltAnimDelay = 0.11;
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
      camPunch: kp.camPunch,
      fovKick: kp.fovKick,
      origin: muzzleOrigin.clone(),
      dir: aimDir.clone(),
      ammoLeft: st.ammo,
    };
  }

  spawnExternalShot(ownerId, team, weaponId, origin, dir, listenerPos, ignoreVehicleId = null) {
    const TURRET_BALLISTICS = {
      turret_hmg_127: { id: 'turret_hmg_127', damage: 46, headMult: 2.1, muzzleVel: 890, gravityScale: 0.35, splashRadius: 0, splashDmg: 0 },
      turret_twin_hmg: { id: 'turret_twin_hmg', damage: 40, headMult: 2.0, muzzleVel: 870, gravityScale: 0.35, splashRadius: 0, splashDmg: 0 },
      turret_m134_gatling: { id: 'turret_m134_gatling', damage: 24, headMult: 1.9, muzzleVel: 860, gravityScale: 0.32, splashRadius: 0, splashDmg: 0 },
      turret_autocannon_25: { id: 'turret_autocannon_25', damage: 64, headMult: 1.8, muzzleVel: 920, gravityScale: 0.25, splashRadius: 2.3, splashDmg: 28 },
      turret_orbital_cannon: { id: 'turret_orbital_cannon', damage: 78, headMult: 1.9, muzzleVel: 980, gravityScale: 0.12, splashRadius: 2.6, splashDmg: 34 },
    };
    const isTurret = Boolean(TURRET_BALLISTICS[weaponId]);
    const def = TURRET_BALLISTICS[weaponId] || WEAPON_DEFS[weaponId] || WEAPON_DEFS.qbz191;
    const d = dir.clone().normalize();
    this.projectiles.push({
      ownerId,
      team,
      weaponId: def.id,
      damage: isTurret ? def.damage * (ownerId === 'local' ? 1.0 : team === 'alpha' ? 0.85 : 0.45) : def.damage * (team === 'alpha' ? 0.85 : 0.42),
      headMult: def.headMult,
      gravity: 9.81 * def.gravityScale,
      dragK: isTurret ? 0.06 : 0.11,
      pos: origin.clone(),
      visualOffset: null,
      age: 0,
      isTracer: isTurret || (Math.random() < 0.36),
      caliber: isTurret ? 1.45 : 0.95,
      vel: d.multiplyScalar(isTurret ? def.muzzleVel : def.muzzleVel * 0.78),
      life: isTurret ? 2.2 : 1.8,
      ignoreVehicleId: ignoreVehicleId || null,
      splashRadius: def.splashRadius || 0,
      splashDmg: def.splashDmg || 0,
    });
    this.vfx?.spawnMuzzleFlash(origin);
    if (listenerPos) {
      const dist = origin.distanceTo(listenerPos);
      if (dist < 185) {
        if (isTurret) {
          this.audio?.playTurretShot?.(weaponId.replace(/^turret_/, ''), 0, dist);
        } else if (dist < 160) {
          this.audio?.playGunshot(def.id, !!isInsideOpenZone(origin.x, origin.y, origin.z), dist);
        }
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
    this.drawTimer = 0;
    this.meleeCombo = (!heavy && this.meleeComboResetTimer > 0) ? ((this.meleeCombo + 1) % 3) : 0;
    this.meleeComboResetTimer = 0.95;
    this.fireCooldown = heavy ? 0.60 : 0.32;
    this.meleeSwingDuration = heavy ? 0.52 : (this.meleeCombo === 2 ? 0.42 : 0.36);
    this.meleeSwingTimer = this.meleeSwingDuration;
    this.meleeHeavy = heavy;
    this._qaMeleeProgress = -1;
    this.combatHoldTimer = Math.max(this.combatHoldTimer, 0.45);
    this.sprintBlend = Math.min(this.sprintBlend, 0.05);
    this._cancelInspectSmooth();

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
      this.audio?.playMeleeSwing?.(heavy, 'armor', this.meleeCombo, isBackstab);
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
      if (vehicleSys.applyPartDamage) {
        vehicleSys.applyPartDamage(vHit.vehicle, vHit, heavy ? 45 : 22, this.audio, ownerId, opts.onVehicleDestroyed);
      } else {
        vHit.vehicle.hp = Math.max(0, vHit.vehicle.hp - (heavy ? 45 : 22));
      }
      this.vfx?.spawnImpact(vHit.point, vHit.normal, 'metal', 1.1);
      this.audio?.playMeleeSwing?.(heavy, 'metal', this.meleeCombo, false);
      return { hit: true, kind: 'vehicle', heavy, part: vHit.part || 'hull' };
    }

    const dHit = opts.destructibles?.raycastDestructibles?.(origin, dir, range);
    if (dHit) {
      const dRes = opts.destructibles.applyDamage(dHit.prop, heavy ? 68 : 36, dHit.point, dHit.normal, ownerId, opts.onDestructibleExplosion);
      if (dHit.prop.kind === 'shop_glass') this.audio?.playGlassShatter?.(0.8);
      this.audio?.playMeleeSwing?.(heavy, dHit.prop.kind === 'shop_glass' ? 'glass' : dHit.prop.kind === 'barricade' ? 'wood' : 'metal', this.meleeCombo, false);
      return { hit: true, kind: 'destructible', heavy, propKind: dHit.prop.kind, destroyed: Boolean(dRes?.destroyed) };
    }

    const wHit = this.collider?.raycastWorld?.(origin, dir, range, _hit);
    if (wHit) {
      this.vfx?.spawnImpact(wHit.point, wHit.normal, wHit.role, 0.9);
      this.audio?.playMeleeSwing?.(heavy, wHit.role, this.meleeCombo, false);
      if (wHit.role === 'glass') this.audio?.playGlassShatter?.(0.8);
      else if (wHit.role === 'door') this.audio?.playDoorSplinter?.(0.8);
      return { hit: true, kind: 'world', heavy, role: wHit.role };
    }

    this.audio?.playMeleeSwing?.(heavy, null, this.meleeCombo, false);
    return { hit: false, kind: 'air', heavy };
  }

  throwGrenade(origin, dir, ownerId = 'local', team = 'alpha', speedScale = 1.0) {
    const def = this.activeThrowable;
    if ((this.throwableCounts[def.id] || 0) <= 0) return null;
    this.throwableCounts[def.id]--;

    const mesh = buildGrenade3DMesh(def, 1.15);
    if (mesh.userData?.pinRing) mesh.userData.pinRing.visible = false;
    if (mesh.userData?.spoon) mesh.userData.spoon.visible = false;
    mesh.position.copy(origin);
    this.scene.add(mesh);

    // Trigger 3-mode 1P throwing whip animation + audio whoosh + flying metallic striker spoon (if not already popped while cooking!)
    const wasCooked = this.throwCookingLive;
    const liveFuse = wasCooked ? Math.max(0.08, this.throwCookFuse) : def.fuse;
    this.throwAnimDuration = 0.38;
    this.throwAnimTimer = this.throwAnimDuration;
    this.throwAnimMode = speedScale < 0.64 ? 'low' : speedScale < 0.88 ? 'mid' : 'high';
    this.throwCookActive = false;
    this.throwCookBlend = 0;
    this.throwPinPulled = false;
    this.throwCookingLive = false;
    this.throwCookFuse = 0;
    this._overcookTriggered = false;
    this._cancelInspectSmooth();
    this.audio?.playGrenadeThrowWhoosh?.(speedScale);
    if (!wasCooked) {
      _right.crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
      this.vfx?.spawnShellCasing?.(origin.clone().addScaledVector(_right, 0.14), _right, 'qsz92', null, 'metal');
    }

    const vel = dir.clone().normalize().multiplyScalar(21.5 * speedScale);
    vel.y += 5.2 * (0.62 + 0.38 * speedScale);
    const item = {
      gid: `g_${ownerId}_${this._nadeSeq++}_${Date.now().toString(36)}`,
      def,
      ownerId,
      team,
      pos: origin.clone(),
      vel,
      fuse: liveFuse,
      maxFuse: liveFuse,
      cooked: wasCooked,
      thrownBack: false,
      isExternal: false,
      mesh,
      sparkAcc: 0,
      spinRate: 7.5 + speedScale * 4.5,
    };
    this.grenades.push(item);
    return item;
  }

  /**
   * V5.3+V5.4 AI / Remote Ballistic Ordnance Spawner (frag / stun / smoke / thermite) with network gid
   */
  spawnExternalGrenade(defId, origin, velVec, ownerId = 'bot', team = 'bravo', customFuse = null, opts = {}) {
    const def = THROWABLE_DEFS.find((d) => d.id === defId) || THROWABLE_DEFS[0];
    const mesh = buildGrenade3DMesh(def, 1.15);
    if (mesh.userData?.pinRing) mesh.userData.pinRing.visible = false;
    if (mesh.userData?.spoon) mesh.userData.spoon.visible = false;
    mesh.position.copy(origin);
    this.scene.add(mesh);

    const fuse = customFuse != null ? Math.max(0.25, customFuse) : def.fuse;
    const item = {
      gid: opts?.gid || `g_${ownerId}_${this._nadeSeq++}_${Date.now().toString(36)}`,
      def,
      ownerId,
      team,
      pos: origin.clone(),
      vel: velVec.clone(),
      fuse,
      maxFuse: fuse,
      cooked: false,
      thrownBack: Boolean(opts?.thrownBack),
      isExternal: true,
      mesh,
      sparkAcc: 0,
      spinRate: 9.2,
    };
    this.grenades.push(item);
    if (this.camera && origin.distanceTo(this.camera.position) < 28) {
      this.audio?.playGrenadeThrowWhoosh?.(0.95);
    }
    return item;
  }

  /**
   * V5.4 Multiplayer Remote Counter-Throwback Claim: syncs ownership, team, trajectory & fuse across peers
   */
  applyRemoteGrenadeClaim(gid, newOwnerId, newTeam, posObj, velObj, fuse = 1.25) {
    if (!gid) return null;
    const g = this.grenades.find((x) => x && x.gid === gid);
    if (!g) return null;
    g.ownerId = newOwnerId || g.ownerId;
    g.team = newTeam || g.team;
    g.thrownBack = true;
    g.isExternal = true;
    g.fuse = Math.max(0.35, Number(fuse) || 1.25);
    if (posObj) {
      g.pos.set(Number(posObj.x) || g.pos.x, Number(posObj.y) || g.pos.y, Number(posObj.z) || g.pos.z);
      g.mesh?.position.copy(g.pos);
    }
    if (velObj) {
      g.vel.set(Number(velObj.x) || 0, Number(velObj.y) || 0, Number(velObj.z) || 0);
    }
    g.spinRate = 12.5;
    this.vfx?.spawnFuseSpark?.(g.pos, 0x56f0c8, 6, 0.85);
    return g;
  }

  /**
   * V5.3 Find nearest live throwable grenade within reach for [E] Counter-Throwback (以彼之道)
   */
  findNearestThrowbackGrenade(worldPos, viewerTeam = 'alpha', maxDist = 2.95) {
    if (!worldPos || !this.grenades.length) return null;
    let best = null;
    let bestScore = Infinity;
    for (let i = 0; i < this.grenades.length; i++) {
      const g = this.grenades[i];
      if (!g || !g.def || g.fuse <= 0.14) continue;
      if (g.def.id !== 'frag' && g.def.id !== 'stun') continue;
      const isHostile = g.ownerId !== 'local' && (g.team !== viewerTeam || viewerTeam === 'ffa');
      const isOwnBounced = g.ownerId === 'local' && g.fuse < (g.maxFuse || g.def.fuse) - 0.38;
      if (!isHostile && !isOwnBounced) continue;
      const d = g.pos.distanceTo(worldPos);
      if (d <= maxDist) {
        const score = isHostile ? d * 0.5 : d;
        if (score < bestScore) {
          bestScore = score;
          best = { grenade: g, dist: d, isHostile };
        }
      }
    }
    return best;
  }

  /**
   * V5.3 [E] Live Grenade Counter-Throwback: flips ownership/team, extends fuse >= 1.18s & whips back along crosshair!
   */
  throwbackGrenade(g, newDir, newOwnerId = 'local', newTeam = 'alpha') {
    if (!g || !newDir) return null;
    const idx = this.grenades.indexOf(g);
    if (idx < 0) return null;
    g.ownerId = newOwnerId;
    g.team = newTeam;
    g.thrownBack = true;
    g.isExternal = false;
    g.fuse = Math.max(g.fuse, 1.18);
    g.pos.y += 0.24;
    g.vel.copy(newDir).normalize().multiplyScalar(22.5);
    g.vel.y += 4.6;
    g.spinRate = 12.5;
    this.throwAnimDuration = 0.30;
    this.throwAnimTimer = 0.30;
    this.throwAnimMode = 'high';
    this._cancelInspectSmooth();
    this.throwbackCount = (this.throwbackCount || 0) + 1;
    this.audio?.playGrenadeThrowWhoosh?.(1.15);
    this.vfx?.spawnFuseSpark?.(g.pos, 0x56f0c8, 6, 0.85);
    return g;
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
    this.kickZ = THREE.MathUtils.lerp(this.kickZ, 0, Math.min(1, dt * 13.5));
    this.kickPitch = THREE.MathUtils.lerp(this.kickPitch, 0, Math.min(1, dt * 14.5));
    this.kickRoll = THREE.MathUtils.lerp(this.kickRoll, 0, Math.min(1, dt * 17));
    this.crosshairKick = Math.max(0, this.crosshairKick * Math.exp(-22 * dt) - dt * 1.5);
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
    const isEmptyHoldOpen = Boolean(
      this.activeState &&
      this.activeState.ammo <= 0 &&
      def.category !== 'MELEE' &&
      def.category !== 'THROWABLE' &&
      def.id !== 'awm' &&
      !this.reloading
    );
    const emptyLockZ = isEmptyHoldOpen ? (def.id === 'qsz92' ? 0.036 : 0.052) : 0;
    if (ud?.bolt && restBolt) {
      ud.bolt.position.set(
        restBolt.x,
        restBolt.y + (isEmptyHoldOpen && def.id === 'mp5k' ? 0.008 : 0),
        restBolt.z + Math.max(this.boltKick, emptyLockZ)
      );
      ud.bolt.rotation.set(0, 0, isEmptyHoldOpen && def.id === 'mp5k' ? -0.35 : 0);
    } else if (ud?.bolt) {
      ud.bolt.position.z = ud.boltRestZ + Math.max(this.boltKick, emptyLockZ);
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
      if (def.id === 'karambit') {
        const moveFac = isMoving ? Math.min(1, speed / 5.2) : 0;
        const ringPendulumX = Math.sin(this.idlePhase * 1.45) * 0.055
          + Math.sin(this.walkPhase) * (0.18 + this.sprintBlend * 0.12) * moveFac
          - this.jumpOffset * 4.2 + this.swayY * 2.6;
        const ringPendulumY = 0.18 + Math.cos(this.idlePhase * 1.05) * 0.040
          + Math.cos(this.walkPhase * 0.5) * 0.08 * moveFac + this.swayX * 2.8;
        const ringPendulumZ = Math.sin(this.walkPhase) * 0.06 * moveFac - this.swayX * 1.2;
        ud.knifePivot.rotation.set(ringPendulumX, ringPendulumY, ringPendulumZ);
      } else {
        ud.knifePivot.rotation.set(0, 0.18, 0);
      }
    }
    if (ud?.karambitFingers) {
      ud.karambitFingers.rotation.set(0, 0, 0);
    }
    if (ud?.slashTrail) {
      ud.slashTrail.visible = false;
      if (ud.slashTrailMat) ud.slashTrailMat.opacity = 0;
    }
    if (ud?.nadeMesh) {
      ud.nadeMesh.visible = true;
      if (ud.nadeRestPos) ud.nadeMesh.position.copy(ud.nadeRestPos);
      if (ud.nadeRestRot) ud.nadeMesh.rotation.copy(ud.nadeRestRot);
      const nud = ud.nadeMesh.userData;
      if (nud?.pinRing) {
        nud.pinRing.visible = true;
        if (nud.pinRestPos) nud.pinRing.position.copy(nud.pinRestPos);
        if (nud.pinRestRot) nud.pinRing.rotation.copy(nud.pinRestRot);
      }
      if (nud?.spoon) {
        nud.spoon.visible = true;
        if (nud.spoonRestPos) nud.spoon.position.copy(nud.spoonRestPos);
      }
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

    // V3.7+V5.2+V9.1.1 1P Caliber-Scaled HDR 3D Star-Flame & Barrel Smoke (strictly visible=false when idle -> 0 wasted Draw Calls!)
    const flashDecay = (def.id === 'awm' || def.id === 's12k') ? 8.2 : 11.0;
    this.muzzleFlashVis = Math.max(0, this.muzzleFlashVis - dt * flashDecay);
    this.barrelHeat = Math.max(0, this.barrelHeat - dt * 0.42);
    if (ud?.muzzleFlame) {
      if (this.muzzleFlashVis > 0.01) {
        const s = (ud.muzzleBaseScale || 0.20) * (this._muzzleFlashScale || 1.35) * (0.78 + 0.56 * this.muzzleFlashVis) * (isAds ? 0.62 : 1.0);
        ud.muzzleFlame.visible = true;
        ud.muzzleFlame.rotation.z = this.muzzleRoll;
        ud.muzzleFlame.scale.set(s, s, s * (0.95 + 0.45 * this.muzzleFlashVis));
      } else {
        ud.muzzleFlame.scale.setScalar(0);
        ud.muzzleFlame.visible = false;
      }
    }
    if (ud?.barrelSmoke && ud?.barrelSmokeMat) {
      if (this.barrelHeat > 0.16 && this.muzzleFlashVis <= 0.12) {
        const tSmoke = (this.barrelHeat - 0.16) / 0.84;
        const drift = (performance.now() * 0.0022) % 1.0;
        ud.barrelSmoke.visible = true;
        ud.barrelSmokeMat.opacity = Math.min(0.36, tSmoke * 0.34 * (1 - drift * 0.52));
        ud.barrelSmoke.scale.setScalar(0.85 + drift * 0.95);
        if (ud.muzzleRestPos) {
          ud.barrelSmoke.position.set(
            ud.muzzleRestPos.x + Math.sin(drift * 6.28) * 0.010,
            ud.muzzleRestPos.y + 0.022 + drift * 0.068,
            ud.muzzleRestPos.z - 0.018
          );
        }
      } else {
        ud.barrelSmoke.scale.setScalar(0);
        ud.barrelSmoke.visible = false;
        ud.barrelSmokeMat.opacity = 0;
      }
    }

    // V3.7+V5.2 Entity-Aware Raycast Rangefinder + PEQ-15 Laser (strictly 30Hz capped when ADS/PiP/Laser is active!)
    const laserVis = Boolean(ud?.laserPivot && ud.laserPivot.visible && ud.laserBeam && ud.laserDot);
    if (this.collider && this.camera && (isAds || usePip || laserVis)) {
      this._rfAcc += dt;
      if (this._rfAcc >= 0.033) {
        this._rfAcc = 0;
        this.camera.getWorldDirection(_dir);
        this._rfLastDir.copy(_dir);
        const maxRange = usePip ? (this.activeId === 'awm' ? 880 : 560) : 52;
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
    const isKarambit = def.id === 'karambit';
    let tx = THREE.MathUtils.lerp(isKarambit ? 0.185 : 0.235, adsTx, this.adsBlend);
    let ty = THREE.MathUtils.lerp(isKarambit ? -0.125 : -0.195, adsTy, this.adsBlend) + this.kickPitch * (isAds ? 0.032 : 0.068);
    let tz = THREE.MathUtils.lerp(isKarambit ? -0.395 : -0.445, adsTz, this.adsBlend) + this.kickZ;
    let rx = THREE.MathUtils.lerp(isKarambit ? 0.16 : 0.012, 0.0, this.adsBlend) + this.kickPitch * (isAds ? 0.62 : 1.18) + this.kickZ * (isAds ? 0.55 : 0.95);
    let ry = THREE.MathUtils.lerp(isKarambit ? 0.30 : 0.055, 0.0, this.adsBlend);
    let rz = (isKarambit ? 0.14 * (1 - this.adsBlend) : 0) + this.kickRoll * (isAds ? 0.45 : 1.0);

    // V5.1 Organic 1P Weapon Holding Dynamics: Idle Respiratory Micro-Sway, Strafe Banking & Tactical Sprint Carry!
    this.idlePhase += dt * 1.65;
    const idleScale = (1 - this.adsBlend * 0.90) * (isMoving ? 0.40 : 1.0);
    tx += Math.sin(this.idlePhase) * 0.0024 * idleScale;
    ty += Math.cos(this.idlePhase * 2.0) * 0.0019 * idleScale;
    rz += Math.sin(this.idlePhase) * 0.0045 * idleScale;

    // V7.6 Combat Readiness Hold + Asymmetric Sprint-to-Fire Snap (fixes sideways sprint-carry firing!)
    this.combatHoldTimer = Math.max(0, this.combatHoldTimer - dt);
    if (opts.firingHeld && !this.reloading && ((this.activeState?.ammo ?? 0) > 0 || def.category === 'MELEE')) {
      this.combatHoldTimer = Math.max(this.combatHoldTimer, 0.25);
    }
    if (this.boltActionTimer > 0) {
      this.combatHoldTimer = Math.max(this.combatHoldTimer, 0.35);
    }
    const baseSprint = opts.sprinting !== undefined ? Boolean(opts.sprinting) : (isMoving && speed > 4.2);
    const suppressSprint =
      isAds ||
      this.reloading ||
      this.boltActionTimer > 0 ||
      this.combatHoldTimer > 0 ||
      this.fireCooldown > 0.005 ||
      this.throwCookActive ||
      this.throwAnimTimer > 0 ||
      this.inspectTimer > 0 ||
      this.meleeSwingTimer > 0;
    const wantSprint = baseSprint && !suppressSprint;
    const sprintLerpRate = wantSprint ? 7.5 : 28.0;
    this.sprintBlend = THREE.MathUtils.lerp(this.sprintBlend, wantSprint ? 1 : 0, Math.min(1, dt * sprintLerpRate));
    if (this.sprintBlend > 0.005) {
      const sb = this.sprintBlend * (1 - this.adsBlend);
      if (def.id === 'karambit') {
        // V6.0 Agile CQB Reverse-Grip Knife Sprint with figure-8 arm pump (rightHandGroup kept coaxial at 0!)
        const pump = Math.sin(this.walkPhase * 1.15);
        tx += Math.sin(this.walkPhase) * 0.026 * sb - 0.024 * sb;
        ty += Math.abs(Math.cos(this.walkPhase)) * 0.022 * sb - 0.020 * sb;
        tz += 0.018 * sb;
        rx += (0.24 + pump * 0.12) * sb;
        ry += (0.26 - pump * 0.10) * sb;
        rz += (0.18 - pump * 0.10) * sb;
        if (ud?.leftHandGroup) {
          ud.leftHandGroup.position.set(0.030 * sb - 0.018 * pump * sb, -0.018 * pump * sb, 0.032 * pump * sb - 0.016 * sb);
          ud.leftHandGroup.rotation.set(-0.20 * pump * sb, 0.20 * sb, -0.16 * sb);
        }
      } else if (def.category === 'PISTOL' || def.category === 'THROWABLE') {
        ty += 0.022 * sb;
        rx += 0.20 * sb;
        rz += 0.14 * sb;
      } else {
        tx -= 0.062 * sb;
        ty -= 0.044 * sb;
        tz += 0.032 * sb;
        rx += 0.16 * sb;
        ry += 0.42 * sb;
        rz -= 0.24 * sb;
      }
    }

    // V7.6 Tactical Shoulder-Locked Run-and-Gun Combat Stride (coaxial barrel + green laser locked on crosshair!)
    const wantRunGun =
      isMoving &&
      speed > 2.2 &&
      this.combatHoldTimer > 0 &&
      !isAds &&
      !this.reloading &&
      def.category !== 'MELEE' &&
      def.category !== 'THROWABLE'
        ? Math.min(1, speed / 4.6)
        : 0;
    this.runGunBlend = THREE.MathUtils.lerp(this.runGunBlend, wantRunGun, Math.min(1, dt * (wantRunGun > this.runGunBlend ? 18 : 10)));
    if (this.runGunBlend > 0.005) {
      const rg = this.runGunBlend * (1 - this.adsBlend);
      const stepShock = Math.abs(Math.sin(this.walkPhase));
      tx += 0.008 * rg;
      ty += (0.005 - stepShock * 0.0042) * rg;
      tz -= 0.015 * rg;
      rx -= (0.010 + stepShock * 0.010) * rg;
      // Zero ry offset so barrel, muzzle flash, incandescent tracer & green laser remain strictly coaxial with crosshair!
      rz -= 0.046 * rg;
    }

    const strafeVel = opts.strafeVel || 0;
    const targetRoll = THREE.MathUtils.clamp(-strafeVel * 0.014, -0.075, 0.075) + (opts.crouch && !isAds ? -0.042 : 0);
    this.strafeRoll = THREE.MathUtils.lerp(this.strafeRoll, targetRoll, Math.min(1, dt * 10));
    rz += this.strafeRoll * (1 - this.adsBlend * 0.85);

    this.throwCookBlend = THREE.MathUtils.lerp(this.throwCookBlend, this.throwCookActive ? 1 : 0, Math.min(1, dt * 13));
    if (this.throwAnimTimer > 0) this.throwAnimTimer = Math.max(0, this.throwAnimTimer - dt);

    // Subtle organic scoped breathing sway (calmed 85% while holding Shift breath, and 80% when cover-braced!)
    this.coverBraceBlend = THREE.MathUtils.lerp(this.coverBraceBlend, opts.coverBraced ? 1 : 0, Math.min(1, dt * 12));
    if (isAds && !this.reloading && this.boltActionTimer <= 0) {
      const bt = performance.now() * 0.0018;
      const bAmp = (this.breathHold ? 0.00025 : 0.0017) * (1 - this.coverBraceBlend * 0.80);
      tx += Math.sin(bt * 0.85) * bAmp;
      ty += Math.cos(bt * 1.15) * bAmp * 1.15;
    }
    if (this.coverBraceBlend > 0.005) {
      // Strictly zero shift at adsBlend === 1 so 3D PiP & 1x Reflex optical alignment remains 100% dead-center!
      rz -= 0.022 * this.coverBraceBlend * (1 - this.adsBlend);
    }

    // V5.7 1P Aquatic Buoyant High-Water Carry (keeps firearm receiver cleanly above waterline!)
    const targetSwim = opts.swimming ? 1.0 : opts.inWater ? 0.42 : 0.0;
    this.swimBlend = THREE.MathUtils.lerp(this.swimBlend, targetSwim, Math.min(1, dt * 7));
    if (this.swimBlend > 0.005) {
      const sw = this.swimBlend * (1 - this.adsBlend);
      ty += (0.044 + Math.sin(this.idlePhase * 1.6) * 0.008) * sw;
      rx += 0.12 * sw;
      rz -= 0.08 * sw;
    }

    // V5.7 1P Soft-Foliage Barrel Brush Deflection when pushing through campus hedges
    const targetFol = (opts.foliageOverlap || 0) * Math.min(1, speed / 3.2) * (1 - this.adsBlend * 0.85);
    this.foliageBrush = THREE.MathUtils.lerp(this.foliageBrush, targetFol, Math.min(1, dt * 10));
    if (this.foliageBrush > 0.004) {
      ry += this.foliageBrush * 0.14;
      tz += this.foliageBrush * 0.032;
      rz -= this.foliageBrush * 0.075;
    }

    // V7.6 C1-Continuous 1P Airborne Float, Tactical Slide Cant & 60Hz Dual-Ray Near-Wall Anti-Clip Barrel Tuck!
    const targetAir = opts.airborne ? 1.0 : 0.0;
    this.airborneBlend = THREE.MathUtils.lerp(this.airborneBlend, targetAir, Math.min(1, dt * 11));
    const targetAirPitch = opts.airborne ? THREE.MathUtils.clamp(-(opts.velY || 0) * 0.011, -0.048, 0.052) : 0;
    this.airPitchFloat = THREE.MathUtils.lerp(this.airPitchFloat, targetAirPitch, Math.min(1, dt * 12));
    if (this.airborneBlend > 0.004) {
      const ab = this.airborneBlend * (1 - this.adsBlend * 0.72);
      ty += this.airPitchFloat * ab;
      rx += this.airPitchFloat * 1.45 * ab;
    }

    const targetSlide = opts.sliding ? 1.0 : 0.0;
    this.slideBlend = THREE.MathUtils.lerp(this.slideBlend, targetSlide, Math.min(1, dt * 14));
    if (this.slideBlend > 0.004) {
      const sl = this.slideBlend * (1 - this.adsBlend * 0.75);
      tx -= 0.042 * sl;
      ty -= 0.032 * sl;
      rz += 0.24 * sl;
    }

    // 60Hz Dual-Ray Near-Wall Anti-Clip Barrel Tuck (prevents rifle/pistol barrel from penetrating walls!)
    if (this.collider && this.camera && !(opts.vaultProgress > 0.001)) {
      const probeLen = def.category === 'MELEE' ? 0.52 : def.category === 'PISTOL' || def.category === 'THROWABLE' ? 0.68 : 1.06;
      this.camera.getWorldDirection(_dir);
      const wallHitC = this.collider.raycastWorld(this.camera.position, _dir, probeLen, _hit);
      let minWallD = wallHitC ? wallHitC.distance : probeLen;
      _camRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
      _wallProbeR.copy(this.camera.position).addScaledVector(_camRight, 0.14);
      const wallHitR = this.collider.raycastWorld(_wallProbeR, _dir, probeLen, _hit);
      if (wallHitR && wallHitR.distance < minWallD) minWallD = wallHitR.distance;
      const pen = Math.max(0, probeLen - minWallD);
      this._wallTargetPull = pen > 0.01 ? Math.min(0.46, pen * 0.54) : 0;
      this.wallPull = THREE.MathUtils.lerp(this.wallPull, this._wallTargetPull, Math.min(1, dt * 26));
      const adsWallScale = isAds ? 0.32 : 1.0;
      tz += this.wallPull * 0.78 * adsWallScale;
      rx += this.wallPull * 0.62 * adsWallScale;
      ry += this.wallPull * 0.28 * adsWallScale;
    } else {
      this._wallTargetPull = 0;
      this.wallPull = THREE.MathUtils.lerp(this.wallPull, 0, Math.min(1, dt * 20));
    }

    // V5.7 1P Tactical Parkour Vault / Ledge-Mantle One-Handed Right Carry + Left-Hand Obstacle Crest Plant!
    const vaultProg = THREE.MathUtils.clamp(opts.vaultProgress || 0, 0, 1);
    if (vaultProg > 0.001) {
      const venv = Math.sin(vaultProg * Math.PI);
      tx += 0.105 * venv;
      ty -= 0.048 * venv;
      tz += 0.045 * venv;
      rx += 0.20 * venv;
      ry -= 0.34 * venv;
      rz -= 0.28 * venv;
      if (ud?.leftHandGroup) {
        ud.leftHandGroup.position.set(-0.125 * venv, -0.085 * venv, 0.025 * venv);
        ud.leftHandGroup.rotation.set(0.22 * venv, 0.18 * venv, 0.14 * venv);
      }
    }

    // 0.26s CS:GO Flip-Up Weapon Draw Animation (or 0.42s Iconic CS:GO Karambit 360° Finger-Ring Whip-Out!)
    const smooth = (x) => { const c = THREE.MathUtils.clamp(x, 0, 1); return c * c * (3 - 2 * c); };
    if (this.drawTimer > 0) {
      this.drawTimer = Math.max(0, this.drawTimer - dt);
      if (def.id === 'karambit') {
        const dp = 1 - this.drawTimer / Math.max(0.05, this.drawDuration);
        const rise = smooth(Math.min(1, dp / 0.52));
        const invRise = 1 - rise;
        const spinU = smooth(Math.min(1, dp / 0.80));
        const catchJolt = dp > 0.74 ? Math.sin(Math.min(1, (dp - 0.74) / 0.20) * Math.PI) : 0;
        tx += -invRise * 0.16 + Math.sin(spinU * Math.PI) * 0.06;
        ty -= invRise * 0.24 + catchJolt * 0.024;
        tz += invRise * 0.08 - Math.sin(spinU * Math.PI) * 0.05;
        rx += -invRise * 0.48 + Math.sin(spinU * Math.PI) * 0.30 - catchJolt * 0.12;
        ry += invRise * 0.32 - catchJolt * 0.08;
        rz += invRise * 0.38 - catchJolt * 0.14;
        if (ud?.knifePivot) {
          ud.knifePivot.rotation.set(-spinU * Math.PI * 2, 0.18 + Math.sin(spinU * Math.PI) * 0.25, 0);
        }
        if (ud?.karambitFingers) {
          const fOpen = dp < 0.76 ? Math.sin(Math.min(1, dp / 0.76) * Math.PI) : 0;
          ud.karambitFingers.rotation.set(0, -0.82 * fOpen, 0.32 * fOpen);
        }
        if (ud?.leftHandGroup) {
          ud.leftHandGroup.position.set(-0.04 * invRise, -0.09 * invRise, 0.03 * invRise);
        }
      } else {
        const d = this.drawTimer / this.drawDuration;
        const ease = d * d * (1 - this.adsBlend * 0.72);
        ty -= ease * 0.22;
        rx -= ease * 0.62;
        rz += ease * 0.28;
      }
    }

    if (isAds && this.inspectTimer > 0 && this._qaInspectProgress < 0) {
      this._cancelInspectSmooth();
    }

    // =========================================================================
    // Multi-Stage 1P Tactical Reload Animation (Empty Reload w/ Bolt-Lock & Slap vs 0.82x Faster +1 Tactical Reload!)
    // =========================================================================
    let inspectingThisFrame = false;
    if (this.reloading || this._qaReloadProgress >= 0) {
      const fullEmptyReload = this._qaReloadProgress >= 0 || this.reloadFromEmpty;
      const prog = this._qaReloadProgress >= 0
        ? this._qaReloadProgress
        : 1 - Math.max(0, this.reloadTimer / Math.max(0.1, this.reloadDuration));
      const isMp5 = def.id === 'mp5k';
      const isAk = def.id === 'akm' || def.id === 's12k';

      // Trigger crisp mechanical stage sounds in real time!
      if (this._qaReloadProgress < 0) {
        if (this.reloadStage < 1 && prog >= (fullEmptyReload ? 0.54 : 0.62)) {
          this.reloadStage = 1;
          this.audio?.playReloadStage('magIn', def.id);
        } else if (fullEmptyReload && this.reloadStage < 2 && prog >= 0.77) {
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
      // Phase 3 (0.70 -> 1.00): Empty Reload performs MP5K H&K Slap / Bolt Rack; Tactical Reload smoothly re-grips handguard!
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
        } else if (prog < (fullEmptyReload ? 0.68 : 0.80)) {
          const span = fullEmptyReload ? 0.24 : 0.36;
          const k = smooth((prog - 0.44) / span);
          const inv = 1 - k;
          const rock = isAk ? inv * 0.52 : inv * 0.16;
          ud.mag.visible = true;
          ud.mag.position.set(restMag.x - 0.020 * inv, restMag.y - 0.24 * inv, restMag.z - (isAk ? 0.040 : 0.012) * inv);
          ud.mag.rotation.x = rock;
          if (ud.leftHandGroup) {
            ud.leftHandGroup.position.set(0.02 - 0.02 * inv, -0.095 - 0.22 * inv, (isMp5 ? 0.095 : 0.155) - 0.015 * inv);
            ud.leftHandGroup.rotation.set(0.18 + 0.15 * inv, 0.25, 0.12);
          }
          // Crisp upward seating jolt right at magazine lock
          const tapStart = fullEmptyReload ? 0.60 : 0.70;
          if (prog > tapStart) {
            const tap = Math.sin(Math.min(1, (prog - tapStart) / 0.09) * Math.PI);
            ty += tap * 0.016;
            rx += tap * 0.055;
          }
        } else if (!fullEmptyReload) {
          // Tactical (+1) Reload: chamber already hot — briskly return left hand to foregrip!
          const ret = smooth((prog - 0.80) / 0.20);
          if (ud.leftHandGroup) {
            ud.leftHandGroup.position.set(0.02 * (1 - ret), -0.095 * (1 - ret), (isMp5 ? 0.095 : 0.155) * (1 - ret));
            ud.leftHandGroup.rotation.set(0.18 * (1 - ret), 0.25 * (1 - ret), 0.12 * (1 - ret));
          }
        } else {
          // Phase 3 (0.68 -> 1.00): Empty Reload Bolt Release / iconic MP5K H&K Slap!
          const p3 = (prog - 0.68) / 0.32;
          if (isMp5) {
            const slapped = p3 > 0.45;
            if (ud.bolt && restBolt) {
              const lockBack = slapped ? Math.max(0, 1 - (p3 - 0.45) / 0.12) : 1.0;
              ud.bolt.position.set(restBolt.x, restBolt.y + 0.008 * lockBack, restBolt.z + 0.055 * lockBack);
              ud.bolt.rotation.z = -0.35 * lockBack;
            }
            if (ud.leftHandGroup) {
              if (p3 < 0.45) {
                const up = smooth(p3 / 0.34);
                ud.leftHandGroup.position.set(-0.075 * up, 0.115 * up, 0.035 * up);
                ud.leftHandGroup.rotation.set(-0.35 * up, 0.20 * up, -0.65 * up);
              } else if (p3 < 0.68) {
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
      // Keep empty bolt/slide locked back visibly during Phases 1-2 of an Empty Reload!
      if (fullEmptyReload && prog <= 0.68 && ud?.bolt && restBolt && def.id !== 'awm') {
        const lock = isMp5 ? smooth(Math.min(1, prog / 0.14)) : 1.0;
        const lockDist = def.id === 'qsz92' ? 0.036 : isMp5 ? 0.055 : 0.052;
        ud.bolt.position.set(restBolt.x, restBolt.y + (isMp5 ? 0.008 * lock : 0), restBolt.z + lockDist * lock);
        if (isMp5) ud.bolt.rotation.z = -0.35 * lock;
      }
    } else if ((this.boltActionTimer > 0 || this._qaBoltProgress >= 0) && def.id === 'awm') {
      // =======================================================================
      // Authentic AWM / L115A3 Bolt-Action Cycle (110ms Recoil Slam Hold -> Lift 60deg -> Pull Back -> Eject .300 Win Mag -> Push -> Lock!)
      // =======================================================================
      let boltDt = dt;
      if (this._qaBoltProgress < 0 && this.boltAnimDelay > 0) {
        const used = Math.min(this.boltAnimDelay, boltDt);
        this.boltAnimDelay -= used;
        boltDt -= used;
      }
      if (this._qaBoltProgress >= 0 || this.boltAnimDelay <= 0) {
      if (this._qaBoltProgress < 0 && boltDt > 0) {
        this.boltActionTimer = Math.max(0, this.boltActionTimer - boltDt);
      }
      const p = this._qaBoltProgress >= 0
        ? this._qaBoltProgress
        : 1 - this.boltActionTimer / this.boltActionDuration;

      if (!this.boltShellEjected && p >= 0.32 && this._qaBoltProgress < 0 && this.camera) {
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
      }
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
    } else if ((this.meleeSwingTimer > 0 || this._qaMeleeProgress >= 0) && def.category === 'MELEE') {
      // V6.0 Full-Screen Crosshair-Crossing 3-Stage CQB Karambit Combo + Heavy Center Backstab Plunge + 360° Ring-Spin Recovery!
      // Keep rightHandGroup coaxial at (0,0,0) so the index finger NEVER detaches from brass retention ring (0.012, 0.022, 0.010).
      if (this._qaMeleeProgress < 0) {
        this.meleeSwingTimer = Math.max(0, this.meleeSwingTimer - dt);
      }
      const p = this._qaMeleeProgress >= 0
        ? this._qaMeleeProgress
        : 1 - this.meleeSwingTimer / Math.max(0.05, this.meleeSwingDuration);
      let rxTrail = 0, ryTrail = 0, rzTrail = 0;

      if (this.meleeHeavy) {
        // Heavy Reverse-Hook Backstab: High-Right Chamber + Left Parry Thrust -> Dead-Center Crosshair Plunge -> -2π Ring-Spin Recovery!
        const coil = smooth(Math.min(1, p / 0.20)) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.18) / 0.12))));
        const plunge = smooth(Math.min(1, Math.max(0, (p - 0.18) / 0.14))) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.46) / 0.26))));
        const flourishU = smooth(Math.min(1, Math.max(0, (p - 0.50) / 0.42)));
        const flourishOpen = (p > 0.50 && p < 0.92) ? Math.sin(((p - 0.50) / 0.42) * Math.PI) : 0;

        tx += coil * 0.110 - plunge * 0.215;
        ty += coil * 0.090 + plunge * 0.055;
        tz += coil * 0.090 - plunge * 0.190;
        rx += coil * 0.40 - plunge * 0.34;
        ry += -coil * 0.36 + plunge * 0.26;
        rz += coil * 0.24 - plunge * 0.46;
        if (ud?.leftHandGroup) {
          ud.leftHandGroup.position.set(-0.03 * coil - 0.11 * plunge, 0.065 * coil - 0.075 * plunge, -0.135 * coil + 0.135 * plunge);
          ud.leftHandGroup.rotation.set(-0.24 * coil + 0.18 * plunge, 0.26 * coil - 0.18 * plunge, 0.18 * coil);
        }
        if (ud?.knifePivot) {
          ud.knifePivot.rotation.set(coil * 0.42 - plunge * 1.08 - flourishU * Math.PI * 2, 0.18 - coil * 0.22 + plunge * 0.46, -plunge * 0.32);
        }
        if (ud?.karambitFingers) {
          ud.karambitFingers.rotation.set(0, -0.82 * flourishOpen, 0.32 * flourishOpen);
        }
        rxTrail = -0.24; ryTrail = 0.08; rzTrail = -1.05;
      } else {
        // 3-Stage Full-Screen Crosshair-Crossing Light CQB Slash Combo!
        const coil = smooth(Math.min(1, p / 0.17)) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.15) / 0.13))));
        const whip = smooth(Math.min(1, Math.max(0, (p - 0.14) / 0.18))) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.44) / 0.56))));
        const combo = this.meleeCombo % 3;
        if (combo === 0) {
          // Stage 1: 反手外挂大横斩 (Left-of-crosshair coil -> full-screen left-to-right reverse hook!)
          tx += -coil * 0.330 + whip * 0.115;
          ty += -coil * 0.035 + whip * 0.065;
          tz += coil * 0.035 - whip * 0.115;
          rx += coil * 0.10 + whip * 0.20;
          ry += coil * 0.28 - whip * 0.64;
          rz += coil * 0.24 - whip * 0.52;
          if (ud?.leftHandGroup) {
            ud.leftHandGroup.position.set(0.05 * coil - 0.095 * whip, -0.02 * coil - 0.055 * whip, 0.04 * coil + 0.065 * whip);
            ud.leftHandGroup.rotation.set(0.14 * whip, -0.22 * whip, 0.18 * whip);
          }
          if (ud?.knifePivot) {
            ud.knifePivot.rotation.set(coil * 0.34 - whip * 0.92, 0.18 + coil * 0.42 - whip * 0.76, coil * 0.22 - whip * 0.44);
          }
          rxTrail = -0.22; ryTrail = 0.14; rzTrail = 0.24;
        } else if (combo === 1) {
          // Stage 2: 正手回环割喉斩 (High-right coil -> full-screen diagonal right-to-left rip across crosshair!)
          tx += coil * 0.105 - whip * 0.400;
          ty += coil * 0.085 - whip * 0.070;
          tz += coil * 0.040 - whip * 0.125;
          rx += coil * 0.22 + whip * 0.16;
          ry += -coil * 0.42 + whip * 0.28;
          rz += -coil * 0.28 + whip * 0.38;
          if (ud?.leftHandGroup) {
            ud.leftHandGroup.position.set(-0.055 * coil - 0.065 * whip, -0.035 * coil - 0.075 * whip, 0.035 * coil + 0.085 * whip);
            ud.leftHandGroup.rotation.set(0.16 * whip, -0.20 * whip, 0.20 * whip);
          }
          if (ud?.knifePivot) {
            ud.knifePivot.rotation.set(coil * 0.28 - whip * 0.84, 0.18 - coil * 0.52 + whip * 0.82, -coil * 0.24 + whip * 0.46);
          }
          rxTrail = -0.24; ryTrail = -0.14; rzTrail = -0.28;
        } else {
          // Stage 3: 穿环360°旋刃挑劈 (Full -2π mid-combat finger-ring spin + rising diagonal crosshair fang cut!)
          const spinU = smooth(Math.min(1, Math.max(0, (p - 0.02) / 0.68)));
          const spinOpen = p < 0.72 ? Math.sin((p / 0.72) * Math.PI) : 0;
          tx += coil * 0.075 - whip * 0.365;
          ty += -coil * 0.090 + whip * 0.105;
          tz += coil * 0.030 - whip * 0.135;
          rx += -coil * 0.22 + whip * 0.32;
          ry += -coil * 0.34 + whip * 0.26;
          rz += coil * 0.22 - whip * 0.32;
          if (ud?.knifePivot) {
            ud.knifePivot.rotation.set(-spinU * Math.PI * 2 - whip * 0.35, 0.18 + whip * 0.56, -whip * 0.32);
          }
          if (ud?.karambitFingers) {
            ud.karambitFingers.rotation.set(0, -0.84 * spinOpen, 0.34 * spinOpen);
          }
          if (ud?.leftHandGroup) {
            ud.leftHandGroup.position.set(-0.075 * whip, -0.065 * whip, 0.070 * whip);
            ud.leftHandGroup.rotation.set(0.14 * whip, -0.18 * whip, 0.16 * whip);
          }
          rxTrail = -0.26; ryTrail = -0.08; rzTrail = 0.66;
        }
      }

      // Zero-Idle-DC Crescent Blade Slash Ribbon visible ONLY during the crisp whip apex!
      if (ud?.slashTrail && ud.slashTrailMat) {
        const tStart = this.meleeHeavy ? 0.18 : 0.14;
        const tEnd = this.meleeHeavy ? 0.56 : 0.56;
        if (p >= tStart && p <= tEnd) {
          const tu = (p - tStart) / (tEnd - tStart);
          const alpha = Math.sin(tu * Math.PI) * (this.meleeHeavy ? 0.88 : 0.76);
          ud.slashTrail.visible = true;
          ud.slashTrailMat.color.setHex(this.meleeHeavy ? 0xffd982 : 0x7ef6ff);
          ud.slashTrailMat.opacity = alpha;
          const sweepYaw = this.meleeCombo === 0 ? (0.52 - tu * 1.04) : (-0.52 + tu * 1.04);
          ud.slashTrail.rotation.set(rxTrail, ryTrail + sweepYaw, rzTrail);
          ud.slashTrail.scale.setScalar(this.meleeHeavy ? 1.18 : 1.04);
        }
      }
    } else if (def.category === 'THROWABLE' && this.throwAnimTimer > 0) {
      // V5.1 3-Mode 1P Whipping Throw Release & Fresh Grenade Belt Draw!
      const p = 1 - this.throwAnimTimer / Math.max(0.05, this.throwAnimDuration);
      const mode = this.throwAnimMode;
      if (p < 0.42) {
        const w = smooth(p / 0.42);
        if (mode === 'low') {
          tx = THREE.MathUtils.lerp(0.245, 0.095, w);
          ty = THREE.MathUtils.lerp(-0.30, -0.085, w);
          tz = THREE.MathUtils.lerp(-0.38, -0.57, w);
          rx = THREE.MathUtils.lerp(-0.40, 0.48, w);
          rz = THREE.MathUtils.lerp(0.30, 0.06, w);
        } else if (mode === 'mid') {
          tx = THREE.MathUtils.lerp(0.21, 0.075, w);
          ty = THREE.MathUtils.lerp(-0.17, -0.19, w);
          tz = THREE.MathUtils.lerp(-0.37, -0.58, w);
          rx = THREE.MathUtils.lerp(0.18, -0.38, w);
        } else {
          tx = THREE.MathUtils.lerp(0.30, 0.045, w);
          ty = THREE.MathUtils.lerp(-0.08, -0.25, w);
          tz = THREE.MathUtils.lerp(-0.33, -0.60, w);
          rx = THREE.MathUtils.lerp(0.44, -0.72, w);
          ry = THREE.MathUtils.lerp(-0.26, 0.28, w);
        }
        if (ud?.nadeMesh && p > 0.14) ud.nadeMesh.visible = false;
        if (ud?.leftHandGroup) ud.leftHandGroup.position.set(-0.05 * (1 - w), -0.04 * w, -0.08 * (1 - w));
      } else if (p < 0.65) {
        const k = smooth((p - 0.42) / 0.23);
        tx = THREE.MathUtils.lerp(0.06, 0.22, k);
        ty = THREE.MathUtils.lerp(-0.25, -0.36, k);
        tz = THREE.MathUtils.lerp(-0.56, -0.44, k);
        if (ud?.nadeMesh) ud.nadeMesh.visible = false;
      } else {
        const k = smooth((p - 0.65) / 0.35);
        const hasMore = (this.throwableCounts[this.activeThrowable.id] || 0) > 0;
        ty = THREE.MathUtils.lerp(-0.36, ty, k);
        rx = THREE.MathUtils.lerp(-0.35, rx, k);
        if (ud?.nadeMesh) ud.nadeMesh.visible = hasMore;
      }
    } else if (def.category === 'THROWABLE' && this.throwCookBlend > 0.01) {
      // V5.1 3-Mode Pin-Pull + Left Sighting Lead Hand + High/Mid/Low Cocked Wind-Up!
      const cb = smooth(this.throwCookBlend);
      const mode = this.throwCookMode;
      const nud = ud?.nadeMesh?.userData;
      if (nud?.pinRing && nud.pinRestPos) {
        nud.pinRing.position.set(nud.pinRestPos.x - cb * 0.095, nud.pinRestPos.y - cb * 0.024, nud.pinRestPos.z);
        nud.pinRing.rotation.z = cb * 0.85;
        nud.pinRing.visible = cb < 0.72;
      }
      if (this.throwCookingLive && nud?.spoon) {
        nud.spoon.visible = false;
        const urgency = Math.max(0, 1 - this.throwCookFuse / Math.max(0.5, this.activeThrowable.fuse));
        const shake = (0.0015 + urgency * 0.0042) * Math.sin(performance.now() * 0.055);
        tx += shake;
        ty += shake * 0.75;
      }
      if (ud?.leftHandGroup) {
        const pullPhase = Math.sin(Math.min(1, cb * 1.45) * Math.PI);
        ud.leftHandGroup.position.set(-0.055 * pullPhase - 0.145 * cb, -0.018 * cb, -0.055 * cb);
        ud.leftHandGroup.rotation.set(-0.18 * cb, 0.14 * cb, 0.18 * cb);
      }
      if (mode === 'low') {
        tx = THREE.MathUtils.lerp(tx, 0.245, cb);
        ty = THREE.MathUtils.lerp(ty, -0.295, cb);
        tz = THREE.MathUtils.lerp(tz, -0.385, cb);
        rx -= 0.38 * cb;
        rz += 0.30 * cb;
      } else if (mode === 'mid') {
        tx = THREE.MathUtils.lerp(tx, 0.210, cb);
        ty = THREE.MathUtils.lerp(ty, -0.170, cb);
        tz = THREE.MathUtils.lerp(tz, -0.375, cb);
        rx += 0.16 * cb;
        ry -= 0.12 * cb;
      } else {
        tx = THREE.MathUtils.lerp(tx, 0.300, cb);
        ty = THREE.MathUtils.lerp(ty, -0.085, cb);
        tz = THREE.MathUtils.lerp(tz, -0.335, cb);
        rx += 0.42 * cb;
        ry -= 0.26 * cb;
      }
    } else if (def.category !== 'THROWABLE' && (this.throwCookBlend > 0.01 || this.throwAnimTimer > 0)) {
      // Quick-grenade (G) one-hand tactical rifle tuck down-left!
      const tuckAmt = Math.max(this.throwCookBlend, this.throwAnimTimer > 0 ? Math.sin((1 - this.throwAnimTimer / this.throwAnimDuration) * Math.PI) : 0);
      tx -= 0.14 * tuckAmt;
      ty -= 0.16 * tuckAmt;
      rz += 0.38 * tuckAmt;
      rx -= 0.28 * tuckAmt;
    } else if ((this.inspectTimer > 0 || this._qaInspectProgress >= 0) && !isAds) {
      // V5.1+V5.2 4-Class Choreographed Multi-Act Weapon Inspect + Smooth 0.14s Cancel Offset Capture!
      inspectingThisFrame = true;
      const baseTx = tx, baseTy = ty, baseTz = tz, baseRx = rx, baseRy = ry, baseRz = rz;
      if (this._qaInspectProgress < 0) this.inspectTimer = Math.max(0, this.inspectTimer - dt);
      const p = this._qaInspectProgress >= 0
        ? this._qaInspectProgress
        : 1 - this.inspectTimer / Math.max(0.1, this.inspectDuration);
      const inEnv = smooth(Math.min(1, p / 0.14)) * smooth(Math.min(1, (1 - p) / 0.14));

      if (def.id === 'karambit') {
        // V5.9 Authentic 3-Act Open-Finger CS2 Karambit Ring-Spin Inspect:
        // Act 1 (0.00..0.36): Catch fingers OPEN -> +4π double forward index-ring whip-spin (ZERO finger clipping!)
        // Act 2 (0.36..0.72): Fingers cradle G10 grip while blade tilts flat into 16:40 golden sunlight!
        // Act 3 (0.72..1.00): Catch fingers OPEN -> -2π reverse whip-spin -> SNAP shut with tactile palm catch!
        const spin1 = smooth(Math.min(1, p / 0.36));
        const hold2 = smooth(Math.min(1, Math.max(0, (p - 0.32) / 0.14))) * smooth(Math.min(1, Math.max(0, (0.76 - p) / 0.14)));
        const snap3 = smooth(Math.min(1, Math.max(0, (p - 0.72) / 0.24)));
        const open1 = p < 0.37 ? Math.sin(Math.min(1, p / 0.37) * Math.PI) : 0;
        const open3 = (p > 0.70 && p < 0.93) ? Math.sin(Math.min(1, (p - 0.70) / 0.23) * Math.PI) : 0;
        const fingerOpen = Math.max(open1, open3);
        const catchDip = (p > 0.86 && p < 0.98) ? Math.sin(Math.min(1, (p - 0.86) / 0.12) * Math.PI) : 0;

        tx = THREE.MathUtils.lerp(tx, 0.068, inEnv);
        ty = THREE.MathUtils.lerp(ty, -0.078, inEnv) + open1 * 0.024 - catchDip * 0.024;
        tz = THREE.MathUtils.lerp(tz, -0.355, inEnv);
        ry += hold2 * 0.36 + Math.sin(p * Math.PI * 2) * 0.12 * inEnv;
        rz -= hold2 * 0.28 + catchDip * 0.12;
        rx += hold2 * 0.18 + open1 * 0.22;
        if (ud?.knifePivot) {
          ud.knifePivot.rotation.set(spin1 * Math.PI * 4 - snap3 * Math.PI * 2, 0.18 + hold2 * 0.78, -hold2 * 0.32);
        }
        if (ud?.karambitFingers) {
          ud.karambitFingers.rotation.set(0, -0.86 * fingerOpen, 0.34 * fingerOpen);
        }
        if (ud?.leftHandGroup) {
          ud.leftHandGroup.position.set(-0.042 * inEnv, -0.038 * inEnv, 0.028 * inEnv);
          ud.leftHandGroup.rotation.set(0.10 * inEnv, -0.12 * inEnv, 0.12 * inEnv);
        }
        if (this._qaInspectProgress < 0 && this.inspectStage < 1 && p >= 0.18) {
          this.inspectStage = 1;
          this.audio?.playInspectFoley?.('ringSpin');
        } else if (this._qaInspectProgress < 0 && this.inspectStage < 2 && p >= 0.86) {
          this.inspectStage = 2;
          this.audio?.playInspectFoley?.('knifeCatch');
        }
      } else if (def.id === 'throwable') {
        const roll1 = smooth(Math.min(1, p / 0.36)) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.38) / 0.12))));
        const tossU = Math.min(1, Math.max(0, (p - 0.42) / 0.38));
        const tossArc = tossU > 0 && tossU < 1 ? 4 * tossU * (1 - tossU) : 0;
        const catchDip = Math.sin(Math.min(1, Math.max(0, (p - 0.78) / 0.14)) * Math.PI);
        tx = THREE.MathUtils.lerp(tx, 0.09, inEnv);
        ty = THREE.MathUtils.lerp(ty, -0.14, inEnv) - catchDip * 0.022;
        tz = THREE.MathUtils.lerp(tz, -0.36, inEnv);
        ry += roll1 * 0.62;
        rz -= roll1 * 0.24;
        if (ud?.nadeMesh && ud.nadeRestPos && ud.nadeRestRot) {
          ud.nadeMesh.position.y = ud.nadeRestPos.y + tossArc * 0.078;
          ud.nadeMesh.rotation.y = ud.nadeRestRot.y + tossU * Math.PI * 2;
          const pr = ud.nadeMesh.userData?.pinRing;
          if (pr) pr.rotation.z = Math.sin(p * Math.PI * 10) * 0.55 * roll1;
        }
        if (this._qaInspectProgress < 0 && this.inspectStage < 1 && p >= 0.42) {
          this.inspectStage = 1;
          this.audio?.playInspectFoley?.('spin');
        } else if (this._qaInspectProgress < 0 && this.inspectStage < 2 && p >= 0.80) {
          this.inspectStage = 2;
          this.audio?.playInspectFoley?.('cloth');
        }
      } else if (def.id === 'qsz92') {
        // Act 1 (left silver slide admire) -> Act 2 (chamber press-check!) -> Act 3 (snap settle)
        const act1 = smooth(Math.min(1, p / 0.22)) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.34) / 0.14))));
        const act2 = smooth(Math.min(1, Math.max(0, (p - 0.36) / 0.14))) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.74) / 0.14))));
        const pressCheck = Math.sin(Math.min(1, Math.max(0, (p - 0.48) / 0.22)) * Math.PI);
        tx = THREE.MathUtils.lerp(tx, 0.055 * act1 + 0.135 * act2 + tx * (1 - Math.min(1, act1 + act2)), inEnv);
        ty = THREE.MathUtils.lerp(ty, -0.12, inEnv);
        tz = THREE.MathUtils.lerp(tz, -0.34, inEnv);
        ry += act1 * 0.82 - act2 * 0.52;
        rz += -act1 * 0.34 + act2 * 0.38;
        rx += inEnv * 0.14;
        if (ud?.bolt && restBolt) {
          ud.bolt.position.z = restBolt.z + pressCheck * 0.024;
        }
        if (ud?.leftHandGroup) {
          ud.leftHandGroup.position.set(0.012 * act2, 0.082 * act2, -0.078 * act2 + pressCheck * 0.022);
          ud.leftHandGroup.rotation.set(0.24 * act2, -0.18 * act2, 0.28 * act2);
        }
        if (this._qaInspectProgress < 0 && this.inspectStage < 1 && p >= 0.50) {
          this.inspectStage = 1;
          this.audio?.playInspectFoley?.('check');
        }
      } else {
        // Rifles / SMG / Shotgun / Sniper: 3-Act CS2×Delta Force Inspect (Left OLED+Watch+013 Charm -> Right Ejection Port+Half-Bolt Check -> Tactile Re-Grip)
        const act1 = smooth(Math.min(1, p / 0.18)) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.34) / 0.14))));
        const act2 = smooth(Math.min(1, Math.max(0, (p - 0.36) / 0.14))) * (1 - smooth(Math.min(1, Math.max(0, (p - 0.74) / 0.14))));
        const boltCheck = Math.sin(Math.min(1, Math.max(0, (p - 0.50) / 0.20)) * Math.PI);
        const settleTap = Math.sin(Math.min(1, Math.max(0, (p - 0.80) / 0.14)) * Math.PI);
        const targetX = act1 * 0.045 + act2 * 0.165 + (1 - Math.min(1, act1 + act2)) * tx;
        tx = THREE.MathUtils.lerp(tx, targetX, inEnv);
        ty = THREE.MathUtils.lerp(ty, -0.105, inEnv) + settleTap * 0.012;
        tz = THREE.MathUtils.lerp(tz, -0.365, inEnv);
        ry += act1 * 0.76 - act2 * 0.58;
        rz += -act1 * 0.30 + act2 * 0.44;
        rx += inEnv * 0.17;
        if (ud?.bolt && restBolt) {
          ud.bolt.position.z = restBolt.z + boltCheck * 0.026;
        }
        if (ud?.leftHandGroup) {
          ud.leftHandGroup.position.set(
            -0.018 * act1 + 0.036 * boltCheck,
            -0.020 * act1 + 0.064 * boltCheck,
            0.032 * act1 + 0.115 * boltCheck
          );
          ud.leftHandGroup.rotation.set(0.18 * act1 + 0.22 * boltCheck, 0.22 * act1, -0.26 * act1);
        }
        if (this._qaInspectProgress < 0 && this.inspectStage < 1 && p >= 0.52) {
          this.inspectStage = 1;
          this.audio?.playInspectFoley?.('check');
        } else if (this._qaInspectProgress < 0 && this.inspectStage < 2 && p >= 0.80) {
          this.inspectStage = 2;
          this.audio?.playInspectFoley?.('cloth');
        }
      }
      this._curInspectPos.set(tx - baseTx, ty - baseTy, tz - baseTz);
      this._curInspectRot.set(rx - baseRx, ry - baseRy, rz - baseRz);
    }

    if (!inspectingThisFrame) {
      this._curInspectPos.set(0, 0, 0);
      this._curInspectRot.set(0, 0, 0);
    }

    // V5.2 Buttery 0.14s Exponential Interrupt Damper (zero jarring pop when firing/scoping/reloading mid-inspect!)
    const intDecay = Math.exp(-dt * 22);
    this._interruptPos.multiplyScalar(intDecay);
    this._interruptRot.x *= intDecay;
    this._interruptRot.y *= intDecay;
    this._interruptRot.z *= intDecay;
    tx += this._interruptPos.x;
    ty += this._interruptPos.y;
    tz += this._interruptPos.z;
    rx += this._interruptRot.x;
    ry += this._interruptRot.y;
    rz += this._interruptRot.z;

    // CS:GO Figure-8 Lissajous walk bob + crisp diagonal sprint carry cadence
    const speedFactor = isMoving ? Math.min(1, speed / 5.4) : 0;
    if (speedFactor > 0.05) this.walkPhase += dt * (7.2 + speedFactor * 4.2 + this.sprintBlend * 2.4);
    const bobAmp = (isAds ? 0.0014 : (0.0085 + this.sprintBlend * 0.0055)) * speedFactor * (def.id === 'karambit' ? 1.65 : 1.0);
    const bobX = Math.sin(this.walkPhase) * bobAmp * (1 - this.runGunBlend * 0.58);
    const bobY = -Math.abs(Math.cos(this.walkPhase)) * bobAmp * 0.72;

    const qaDirect = this._qaReloadProgress >= 0 || this._qaBoltProgress >= 0 || this._qaInspectProgress >= 0 || this._qaMeleeProgress >= 0;
    const fastKarambit = def.id === 'karambit' && (this.meleeSwingTimer > 0 || this.drawTimer > 0 || this.inspectTimer > 0);
    const combatSnap = this.combatHoldTimer > 0;
    const recoilSnap = this.kickZ > 0.014 || this.kickPitch > 0.018;
    const lerpPos = qaDirect ? 1.0 : Math.min(1, dt * (fastKarambit ? 54 : recoilSnap ? 52 : combatSnap ? 28 : 16));
    const lerpZ = qaDirect ? 1.0 : Math.min(1, dt * (fastKarambit ? 54 : recoilSnap ? 68 : combatSnap ? 30 : 20));
    this.viewModelPivot.position.x = THREE.MathUtils.lerp(this.viewModelPivot.position.x, tx + bobX + this.swayX * (isAds ? 0.22 : 1), lerpPos);
    this.viewModelPivot.position.y = THREE.MathUtils.lerp(this.viewModelPivot.position.y, ty + bobY + this.swayY * (isAds ? 0.22 : 1) + this.jumpOffset, lerpPos);
    this.viewModelPivot.position.z = THREE.MathUtils.lerp(this.viewModelPivot.position.z, tz, lerpZ);
    this.viewModelPivot.rotation.x = THREE.MathUtils.lerp(this.viewModelPivot.rotation.x, rx + this.swayY * (isAds ? 0.35 : 1.4), lerpZ);
    this.viewModelPivot.rotation.y = THREE.MathUtils.lerp(this.viewModelPivot.rotation.y, ry + this.swayX * (isAds ? 0.35 : 1.8), lerpPos);
    this.viewModelPivot.rotation.z = THREE.MathUtils.lerp(this.viewModelPivot.rotation.z, rz - this.swayX * (isAds ? 0.25 : 1.1), lerpZ);
  }

  update(dt, actors, onActorHit, onExplosion, vehicleSys = null, onVehicleHit = null, destructibles = null, onDestructibleExplosion = null) {
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    if (this.sprayResetTimer > 0) {
      this.sprayResetTimer = Math.max(0, this.sprayResetTimer - dt);
      if (this.sprayResetTimer === 0) this.sprayCount = 0;
    }
    if (this.meleeComboResetTimer > 0) this.meleeComboResetTimer = Math.max(0, this.meleeComboResetTimer - dt);
    this.spreadBloom = Math.max(0, this.spreadBloom - dt * 0.068);
    this.recoilPitch = THREE.MathUtils.lerp(this.recoilPitch, 0, Math.min(1, dt * 12));
    this.recoilYaw = THREE.MathUtils.lerp(this.recoilYaw, 0, Math.min(1, dt * 12));

    if (this.reloading) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) {
        const def = this.activeDef;
        const st = this.activeState;
        const plusOne = (!this.reloadFromEmpty && st.ammo > 0 && def.id !== 'awm') ? 1 : 0;
        const cap = def.magSize + plusOne;
        const need = Math.max(0, cap - st.ammo);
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

    // V5.2 Live In-Hand Cooked Grenade Fuse Countdown (0.5s metallic ticks + auto-release at <= 0.08s!)
    if (this.throwCookingLive) {
      this.throwCookFuse = Math.max(0, this.throwCookFuse - dt);
      const nextHalf = Math.ceil(this.throwCookFuse * 2);
      if (nextHalf < this._cookTickHalf && this.throwCookFuse > 0.08) {
        this._cookTickHalf = nextHalf;
        this.audio?.playGrenadeCookTick?.(this.throwCookFuse < 1.0);
      }
      if (this.throwCookFuse <= 0.08) {
        this._overcookTriggered = true;
      }
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.life <= 0) { this.projectiles.splice(i, 1); continue; }

      const prevAge = p.age || 0;
      p.age = prevAge + dt;
      _orig.copy(p.pos);
      // Aerodynamic drag + underwater cavitation deceleration & surface ripple!
      const inWaterNow = p.pos.y < WATER_Y && isInWaterXZ(p.pos.x, p.pos.z);
      const dragRate = inWaterNow ? 8.5 : (p.dragK || 0.095);
      p.vel.multiplyScalar(Math.max(0.05, 1 - dragRate * dt));
      p.vel.y -= p.gravity * (inWaterNow ? 0.35 : 1.0) * dt;
      _step.copy(p.vel).multiplyScalar(dt);
      const stepDist = _step.length();
      if (stepDist < 1e-5) continue;
      if (inWaterNow && stepDist < 0.14) {
        this.projectiles.splice(i, 1);
        continue;
      }
      _dir.copy(_step).divideScalar(stepDist);

      // Crossing waterline triggers realistic surface splash ripple!
      if (!inWaterNow && p.pos.y >= WATER_Y && (p.pos.y + _step.y) < WATER_Y) {
        const tWater = (WATER_Y - p.pos.y) / Math.min(-1e-4, _step.y);
        const wx = p.pos.x + _step.x * tWater;
        const wz = p.pos.z + _step.z * tWater;
        if (isInWaterXZ(wx, wz)) {
          this.pond?.addRipple?.(wx, wz, 0.85);
          this.vfx?.spawnImpact?.(new THREE.Vector3(wx, WATER_Y + 0.03, wz), new THREE.Vector3(0, 1, 0), 'water', 0.95);
        }
      }

      const worldHit = this.collider.raycastWorld(_orig, _dir, stepDist, _hit);
      let maxT = worldHit ? worldHit.distance : stepDist;

      // Bullet-to-Destructible Campus Props Raycast (92 static cars, 18 explosive fuel drums, 18 wooden barricades!)
      let destHit = null;
      if (destructibles?.raycastDestructibles) {
        destHit = destructibles.raycastDestructibles(_orig, _dir, maxT);
        if (destHit) maxT = destHit.distance;
      }

      // Bullet-to-Vehicle Hull Armor Raycast (V5.1: ignores shooter's own occupied vehicle OBB!)
      let vehicleHit = null;
      if (vehicleSys?.raycastVehicles) {
        let ignoreVehId = p.ignoreVehicleId || null;
        if (!ignoreVehId && vehicleSys.vehicles && p.ownerId) {
          for (let vi = 0; vi < vehicleSys.vehicles.length; vi++) {
            const vv = vehicleSys.vehicles[vi];
            if (vv.seats && vv.seats.indexOf(p.ownerId) >= 0) {
              ignoreVehId = vv.id;
              break;
            }
          }
        }
        vehicleHit = vehicleSys.raycastVehicles(_orig, _dir, maxT, ignoreVehId);
        if (vehicleHit) {
          maxT = vehicleHit.distance;
          destHit = null;
        }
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

          // V7.6 O(1) Broadphase Bounding Sphere Pre-Check (eliminates 95% of 9-capsule math in 64-128p rooms!)
          const acx = a.pos.x - _orig.x;
          const acy = (a.pos.y + 0.95) - _orig.y;
          const acz = a.pos.z - _orig.z;
          const projA = acx * _dir.x + acy * _dir.y + acz * _dir.z;
          if (projA < -1.55 || projA > hitDist + 1.55) continue;
          const perpSqA = acx * acx + acy * acy + acz * acz - projA * projA;
          if (perpSqA > 2.35) continue;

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

      // Compute photorealistic barrel-to-reticle converged visual tracer segment (204-240Hz safe!)
      const emitBallisticTracer = (endPt, forceImpact = false) => {
        if (!this.vfx?.spawnTracer) return;
        const isLocal = p.ownerId === 'local';
        const showBeam = p.isTracer || isLocal || (p.weaponId === 'awm') || String(p.weaponId).startsWith('turret_');
        if (!showBeam && (forceImpact || Math.random() > 0.28)) return;
        const blend0 = p.visualOffset ? Math.max(0, 1 - prevAge / 0.032) : 0;
        const blend1 = p.visualOffset ? Math.max(0, 1 - p.age / 0.032) : 0;
        _visFrom.copy(_orig);
        _visTo.copy(endPt);
        if (p.visualOffset) {
          if (blend0 > 0.001) _visFrom.addScaledVector(p.visualOffset, blend0);
          if (blend1 > 0.001 && !forceImpact) _visTo.addScaledVector(p.visualOffset, blend1);
        }
        const segL = _visFrom.distanceTo(_visTo);
        if (segL < 0.22) return;
        const isBrightTracer = p.isTracer || p.weaponId === 'awm' || String(p.weaponId).startsWith('turret_');
        const tracerCol = p.team === 'alpha' ? (isBrightTracer ? 0xfff0b8 : 0xffd584) : 0xff8c52;
        this.vfx.spawnTracer(_visFrom, _visTo, tracerCol, {
          widthScale: (p.caliber || 1.0) * (isBrightTracer ? 1.25 : isLocal ? 0.85 : 0.55),
          brightness: isBrightTracer ? (isLocal ? 1.48 : 1.08) : (isLocal ? 0.92 : 0.45),
          maxLen: isBrightTracer ? 5.6 : 3.2,
          life: isBrightTracer ? 0.062 : 0.044,
        });
        // V9.2 .300 Win Mag Supersonic Mach-Cone Vapor Wake (lingering silvery-gold sniper condensation ribbon, 0 extra DC!)
        if (p.weaponId === 'awm') {
          this.vfx.spawnTracer(_visFrom, _visTo, 0xfff6dc, {
            widthScale: 1.05,
            brightness: 1.28,
            maxLen: 18.0,
            life: 0.16,
          });
        }
      };

      const applyAutocannonSplash = (impactPt, skipActorId = null) => {
        if (!(p.splashRadius > 0)) return;
        this.vfx?.spawnExplosion?.(impactPt, p.splashRadius * 0.72);
        this.vfx?.disperseSmokeByExplosion?.(impactPt, p.splashRadius * 1.15);
        destructibles?.applyExplosionSplash?.(impactPt, p.splashRadius * 1.15, (p.splashDmg || 28) * 1.4, p.ownerId, onDestructibleExplosion);
        vehicleSys?.applyExplosionDamage?.(impactPt, p.splashRadius * 1.2, (p.splashDmg || 28) * 1.8, p.ownerId, this.audio, onVehicleHit ? (v) => onVehicleHit({ vehicle: v, attackerId: p.ownerId, destroyedNow: true }) : null);
        for (let si = 0; si < this.smokeVents.length; si++) {
          if (this.smokeVents[si].pos.distanceTo(impactPt) < p.splashRadius * 1.25) {
            this.smokeVents[si].suppressTimer = Math.max(this.smokeVents[si].suppressTimer || 0, 1.4);
          }
        }
        if (!actors || !onActorHit) return;
        for (let sj = 0; sj < actors.length; sj++) {
          const sa = actors[sj];
          if (!sa || !sa.alive || sa.id === p.ownerId || sa.id === skipActorId) continue;
          if (sa.team === p.team && p.team !== 'ffa') continue;
          const sd = sa.pos.distanceTo(impactPt);
          if (sd < p.splashRadius) {
            const splashRaw = (p.splashDmg || 26) * (1 - sd / p.splashRadius);
            onActorHit({
              attackerId: p.ownerId,
              attackerTeam: p.team,
              target: sa,
              weaponId: p.weaponId,
              zone: 'torso',
              bodyPart: 'chest',
              dir: _dir.clone(),
              rawDamage: splashRaw,
              point: impactPt.clone(),
            });
          }
        }
      };

      // V5.2 CS2 Gunfire & Heavy Turret Bullet Smoke Carving (zero cost when smokeItems is empty!)
      if (this.vfx?.smokeItems?.length > 0) {
        const segDist = hitActor ? hitDist : vehicleHit ? vehicleHit.distance : destHit ? destHit.distance : worldHit ? worldHit.distance : stepDist;
        const carveStr = (String(p.weaponId).startsWith('turret_') || p.weaponId === 'awm' || p.weaponId === 's12k') ? 0.34 : 0.16;
        this.vfx.carveSmokeByRay(_orig, _dir, segDist, carveStr);
      }

      if (hitActor) {
        const hitPt = hitPoint || _orig.clone().addScaledVector(_dir, hitDist);
        const dmgMult = hitZone === 'head' ? p.headMult : hitBodyPart === 'pelvis' ? 0.90 : hitZone === 'limb' ? 0.68 : 1.0;
        emitBallisticTracer(hitPt, true);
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
            penetrated: Boolean(p.penetrated),
          });
        }
        applyAutocannonSplash(hitPt, hitActor.id);
        this.projectiles.splice(i, 1);
      } else if (vehicleHit) {
        const v = vehicleHit.vehicle;
        const partInfo = vehicleSys?.applyPartDamage
          ? vehicleSys.applyPartDamage(v, vehicleHit, p.damage * 0.78, this.audio, p.ownerId)
          : (() => {
              v.hp = Math.max(0, v.hp - p.damage * 0.78);
              vehicleSys.vehicleBulletHits = (vehicleSys.vehicleBulletHits || 0) + 1;
              return { part: vehicleHit.part || 'hull', wheelIdx: vehicleHit.wheelIdx ?? -1, damage: p.damage * 0.78, blownNow: false, tailBrokenNow: false, destroyedNow: v.hp <= 0 };
            })();
        emitBallisticTracer(vehicleHit.point, true);
        this.vfx?.spawnImpact(vehicleHit.point, vehicleHit.normal, 'metal', 1.15);
        if (onVehicleHit) onVehicleHit({ vehicle: v, attackerId: p.ownerId, point: vehicleHit.point, ...partInfo });
        applyAutocannonSplash(vehicleHit.point, null);
        this.projectiles.splice(i, 1);
      } else if (destHit) {
        emitBallisticTracer(destHit.point, true);
        destructibles.applyDamage(destHit.prop, p.damage, destHit.point, destHit.normal, p.ownerId, onDestructibleExplosion);
        if (destHit.prop.kind === 'shop_glass' || destHit.prop.kind === 'street_lamp') {
          const distHit = this.camera ? destHit.point.distanceTo(this.camera.position) : 6;
          this.audio?.playGlassShatter?.(distHit);
        }
        applyAutocannonSplash(destHit.point, null);
        this.projectiles.splice(i, 1);
      } else if (worldHit) {
        const decalScale = p.weaponId === 'awm' ? 1.45 : p.weaponId === 's12k' ? 0.72 : 1.0;
        emitBallisticTracer(worldHit.point, true);
        this.vfx?.spawnImpact(worldHit.point, worldHit.normal, worldHit.role, decalScale);
        if (worldHit.role === 'glass' || worldHit.role === 'door') {
          const distHit = this.camera ? worldHit.point.distanceTo(this.camera.position) : 6;
          if (worldHit.role === 'glass') this.audio?.playGlassShatter?.(distHit);
          else this.audio?.playDoorSplinter?.(distHit);
        }

        // V5.4+V5.5 CS2 Thin-Cover Bullet Penetration (Wallbang through two-sided doors/partitions & all firearms shatter thin glass!)
        let didWallbang = false;
        if (!p.penetrated && worldHit.role !== 'water' && Math.abs(worldHit.normal.y) < 0.72) {
          const wid = String(p.weaponId || '');
          let maxThick = 0;
          let dmgScale = 0.55;
          if (wid.startsWith('turret_') || wid === 'awm') {
            maxThick = 0.62;
            dmgScale = 0.72;
          } else if (wid === 'akm' || wid === 'qbz191') {
            maxThick = 0.38;
            dmgScale = 0.58;
          } else if ((wid === 'mp5k' || wid === 'qsz92') && (worldHit.role === 'wood' || worldHit.role === 'door' || worldHit.role === 'glass')) {
            maxThick = 0.24;
            dmgScale = 0.48;
          }
          if (worldHit.role === 'glass') {
            maxThick = Math.max(maxThick, 0.28);
            dmgScale = Math.max(dmgScale, 0.82);
          }
          if (maxThick > 0) {
            const probeDist = maxThick + 0.06;
            _wbProbe.copy(worldHit.point).addScaledVector(_dir, probeDist);
            const probeOpen = !this.collider.blocked?.(_wbProbe.x, _wbProbe.y - 0.25, _wbProbe.z, 0.45, 0.06);
            if (probeOpen) {
              _wbNegDir.copy(_dir).negate();
              const backHit = this.collider.raycastWorld(_wbProbe, _wbNegDir, probeDist - 0.01, _wbExitHit);
              if (backHit) {
                const thickness = probeDist - backHit.distance;
                if (thickness >= 0.02 && thickness <= maxThick) {
                  this.vfx?.spawnImpact(backHit.point, backHit.normal, backHit.role, decalScale * 0.78);
                  p.penetrated = true;
                  p.damage *= dmgScale;
                  p.vel.multiplyScalar(0.78);
                  p.pos.copy(backHit.point).addScaledVector(_dir, 0.05);
                  this.wallbangShots++;
                  didWallbang = true;
                }
              }
            }
          }
        }
        if (didWallbang) continue;

        // V5.8 Shallow-Angle Grazing Bullet Ricochet off Stone / Metal (< ~16.2 deg, 0 extra DC!)
        if (
          !p.ricocheted &&
          p.weaponId !== 's12k' &&
          (worldHit.role === 'stone' || worldHit.role === 'metal') &&
          Math.abs(_dir.dot(worldHit.normal)) < 0.28
        ) {
          const vn = p.vel.dot(worldHit.normal);
          if (vn < 0) {
            p.vel.addScaledVector(worldHit.normal, -2 * vn);
            p.vel.multiplyScalar(0.54);
            p.pos.copy(worldHit.point).addScaledVector(worldHit.normal, 0.05);
            p.damage *= 0.55;
            p.life = Math.min(p.life ?? 1.2, 0.45);
            p.ricocheted = true;
            this.ricochetShots++;
            this.vfx?.spawnFuseSpark?.(worldHit.point, 0xffd782, 4, 1.05);
            const distR = this.camera ? worldHit.point.distanceTo(this.camera.position) : 6;
            this.audio?.playRicochetWhine?.(distR);
            continue;
          }
        }

        if (worldHit.role === 'water') this.pond?.addRipple(worldHit.point.x, worldHit.point.z, 0.7);
        applyAutocannonSplash(worldHit.point, null);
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
        emitBallisticTracer(p.pos, false);
      }
    }

    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const g = this.grenades[i];
      g.fuse -= dt;
      g.vel.y -= 9.81 * dt;
      const step = g.vel.clone().multiplyScalar(dt);
      const len = step.length();
      if (len > 1e-4) {
        const stepDir = step.clone().divideScalar(len);
        const worldHitG = this.collider.raycastWorld(g.pos, stepDir, len + 0.08, _hit);
        const vehHitG = vehicleSys?.raycastVehicles ? vehicleSys.raycastVehicles(g.pos, stepDir, worldHitG ? worldHitG.distance : len + 0.08) : null;
        const hit = vehHitG
          ? { point: vehHitG.point, normal: vehHitG.normal, role: 'metal' }
          : worldHitG;
        if (hit) {
          g.pos.copy(hit.point).addScaledVector(hit.normal, 0.08);
          if (g.def.impactDetonate) {
            g.fuse = 0;
          } else {
            const vn = g.vel.dot(hit.normal);
            if (Math.abs(vn) > 1.1) {
              this.audio?.playGrenadeBounce?.(hit.role, Math.abs(vn));
              this.vfx?.spawnFuseSpark?.(g.pos, hit.role === 'metal' ? 0xffd27a : 0xcbc2b4, 3, 0.65);
            }
            g.vel.addScaledVector(hit.normal, -1.55 * vn);
            g.vel.multiplyScalar(0.68);
            g.spinRate = (g.spinRate || 8) * 0.72;
          }
        } else {
          g.pos.add(step);
        }
      }
      g.mesh.position.copy(g.pos);
      g.mesh.rotation.x += dt * (g.spinRate || 8);
      g.mesh.rotation.z += dt * (g.spinRate || 8) * 0.42;

      // V5.1 Live in-flight fuse spark trail (amber / white smoke wisp / cyan strobe / molten thermite)
      g.sparkAcc = (g.sparkAcc || 0) + dt;
      if (g.sparkAcc >= 0.045) {
        g.sparkAcc = 0;
        const sparkCol =
          g.def.id === 'stun' ? 0x66f0ff :
          g.def.id === 'smoke' ? 0xd8e0e6 :
          g.def.id === 'thermite' ? 0xff5a24 : 0xffb84d;
        this.vfx?.spawnFuseSpark?.({ x: g.pos.x, y: g.pos.y + 0.07, z: g.pos.z }, sparkCol, 1, g.def.id === 'thermite' ? 0.92 : 0.65);
      }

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
          this.vfx?.spawnSmokeCloud(g.pos, 14.5, 0xdce3e8);
          this.vfx?.spawnFuseSpark?.(g.pos, 0xffaa44, 6, 0.85);
          this.audio?.playSmokeHiss?.(distCam);
          this.smokeVents.push({ pos: g.pos.clone(), life: 2.4, acc: 0 });
        } else if (g.def.id === 'stun') {
          this.vfx?.spawnStunFlash?.(g.pos, g.def.radius);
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
          this.vfx?.disperseSmokeByExplosion?.(g.pos, g.def.radius * 1.15);
          for (let si = 0; si < this.smokeVents.length; si++) {
            if (this.smokeVents[si].pos.distanceTo(g.pos) < g.def.radius * 1.25) {
              this.smokeVents[si].suppressTimer = Math.max(this.smokeVents[si].suppressTimer || 0, 1.4);
            }
          }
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

    // V5.1+V5.2 Progressive Billowing Smoke Canister Vent Emitters (pauses briefly when HE blasts clear the cloud!)
    for (let i = this.smokeVents.length - 1; i >= 0; i--) {
      const sv = this.smokeVents[i];
      sv.life -= dt;
      if (sv.life <= 0) { this.smokeVents.splice(i, 1); continue; }
      if (sv.suppressTimer > 0) {
        sv.suppressTimer = Math.max(0, sv.suppressTimer - dt);
        continue;
      }
      sv.acc += dt;
      if (sv.acc >= 0.42) {
        sv.acc = 0;
        this.vfx?.spawnSmokePuff?.(sv.pos, 2.5, 13.0, 0xdce3e8);
        this.vfx?.spawnFuseSpark?.({ x: sv.pos.x, y: sv.pos.y + 0.08, z: sv.pos.z }, 0xdde5eb, 2, 0.65);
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
