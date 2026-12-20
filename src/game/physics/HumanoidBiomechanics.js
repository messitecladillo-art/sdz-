import * as THREE from 'three';

// Zero-GC module-level scratch math registers
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _vD = new THREE.Vector3();
const _vE = new THREE.Vector3();
const _vU = new THREE.Vector3();
const _vP = new THREE.Vector3();
const _vCurr = new THREE.Vector3();
const _vDes = new THREE.Vector3();
const _vRayOrig = new THREE.Vector3();
const _vRayDir = new THREE.Vector3();
const _vUp = new THREE.Vector3(0, 1, 0);
const _vFwd = new THREE.Vector3();
const _vRight = new THREE.Vector3();
const _gripWorldR = new THREE.Vector3();
const _foreWorldL = new THREE.Vector3();
const _pouchWorldL = new THREE.Vector3();
const _magWellWorldL = new THREE.Vector3();
const _poleR = new THREE.Vector3();
const _poleL = new THREE.Vector3();
const _SIDES = ['L', 'R'];
const _R_FINGERS = ['Middle', 'Ring', 'Pinky'];
const _L_FINGERS = ['Index', 'Middle', 'Ring', 'Pinky'];
const _qParent = new THREE.Quaternion();
const _qParentInv = new THREE.Quaternion();
const _qWorld = new THREE.Quaternion();
const _qSwing = new THREE.Quaternion();
const _qTmp = new THREE.Quaternion();
const _eTmp = new THREE.Euler();
const _hitBuf = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };

// Default per-weapon grip & forend sockets in weapon local coordinates (-Z forward, +Y up, +X right)
// Automatically overridden whenever sdz_weapons.glb sockets are loaded!
export const WEAPON_GRIP_SOCKETS = {
  qbz191:    { grip: new THREE.Vector3(0, -0.078, 0.088), fore: new THREE.Vector3(0, -0.018, -0.235), verticalFore: false },
  akm:       { grip: new THREE.Vector3(0, -0.084, 0.094), fore: new THREE.Vector3(0, -0.026, -0.212), verticalFore: false },
  awm:       { grip: new THREE.Vector3(0, -0.078, 0.118), fore: new THREE.Vector3(0, -0.032, -0.215), verticalFore: false },
  s12k:      { grip: new THREE.Vector3(0, -0.086, 0.095), fore: new THREE.Vector3(0, -0.026, -0.245), verticalFore: false },
  mp5k:      { grip: new THREE.Vector3(0, -0.086, 0.064), fore: new THREE.Vector3(0, -0.066, -0.162), verticalFore: true  },
  qsz92:     { grip: new THREE.Vector3(0, -0.072, 0.048), fore: new THREE.Vector3(-0.014, -0.076, 0.032), verticalFore: true  },
  karambit:  { grip: new THREE.Vector3(0.012, -0.032, 0.016), fore: new THREE.Vector3(-0.14, 0.05, 0.08), verticalFore: true  },
  throwable: { grip: new THREE.Vector3(0, -0.042, 0.010), fore: new THREE.Vector3(-0.06, -0.02, -0.02), verticalFore: true  },
};

/**
 * Closed-form 3D Analytical Two-Bone Limb IK with strict physiological hinge flexion limits.
 * Works directly on Blender-exported glTF bones (any rest orientation, zero Euler guessing!)
 * by rotating bone1 and bone2 via minimal world-space swing quaternions (`setFromUnitVectors`).
 *
 * @param {THREE.Bone} bone1       Upper segment (Thigh or UpperArm)
 * @param {THREE.Bone} bone2       Lower segment (Shin or ForeArm)
 * @param {THREE.Bone} endBone     End effector (Foot or Hand; may be child or grandchild via ForeArmTwist!)
 * @param {THREE.Vector3} targetWorld Desired world-space position of endBone
 * @param {THREE.Vector3} poleDirWorld Desired world-space knee/elbow bend direction
 * @param {number} minFlexRad      Minimum physiological bend angle (e.g. 0.06 rad prevents backward hyperextension!)
 * @param {number} maxFlexRad      Maximum physiological bend angle (e.g. 2.48 rad = 142 deg knee / elbow limit)
 * @returns {{ residual: number, bendAngle: number }}
 */
export function solveTwoBoneIK(bone1, bone2, endBone, targetWorld, poleDirWorld, minFlexRad = 0.06, maxFlexRad = 2.48) {
  if (!bone1 || !bone2 || !endBone || !bone1.parent) {
    return { residual: 0, bendAngle: 0 };
  }

  bone1.parent.updateMatrixWorld(true);
  bone1.getWorldPosition(_vA);      // root joint (Hip / Shoulder)
  bone2.getWorldPosition(_vB);      // mid joint  (Knee / Elbow)
  endBone.getWorldPosition(_vC);    // end joint  (Ankle / Wrist)

  const L1 = _vA.distanceTo(_vB);
  const L2 = _vB.distanceTo(_vC);
  if (L1 < 1e-4 || L2 < 1e-4) return { residual: 0, bendAngle: 0 };

  // Compute reach vector and clamp distance to exact physiological flexion bounds [minFlexRad, maxFlexRad]
  // By Law of Cosines: d^2 = L1^2 + L2^2 + 2*L1*L2*cos(bendAngle) where bendAngle = 0 is straight, PI is folded back
  const dMax = Math.sqrt(Math.max(1e-6, L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(minFlexRad)));
  const dMin = Math.sqrt(Math.max(1e-6, L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(maxFlexRad)));

  _vD.subVectors(targetWorld, _vA);
  const rawDist = _vD.length();
  if (rawDist < 1e-5) return { residual: 0, bendAngle: maxFlexRad };

  const dist = THREE.MathUtils.clamp(rawDist, dMin, dMax);
  _vU.copy(_vD).divideScalar(rawDist);

  // Orthogonalize pole direction (knee forward / elbow down-back-outward) against reach vector u
  _vP.copy(poleDirWorld).addScaledVector(_vU, -poleDirWorld.dot(_vU));
  if (_vP.lengthSq() < 1e-6) {
    _vP.set(0, 0, -1).addScaledVector(_vU, _vU.z);
  }
  _vP.normalize();

  // Law of Cosines: angle alpha at bone1 between u and upper segment (L1)
  const cosAlpha = THREE.MathUtils.clamp((L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist), -1, 1);
  const sinAlpha = Math.sqrt(Math.max(0, 1 - cosAlpha * cosAlpha));
  const cosBend = THREE.MathUtils.clamp((dist * dist - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1);
  const bendAngle = Math.acos(cosBend); // 0 = straight, PI = folded

  // Exact world-space target mid-joint (Knee / Elbow)
  _vE.copy(_vA).addScaledVector(_vU, L1 * cosAlpha).addScaledVector(_vP, L1 * sinAlpha);

  // Rotate bone1 so its segment (vA -> vB) aligns cleanly with (vA -> vE)
  _vCurr.subVectors(_vB, _vA).normalize();
  _vDes.subVectors(_vE, _vA).normalize();
  _qSwing.setFromUnitVectors(_vCurr, _vDes);
  bone1.parent.getWorldQuaternion(_qParent);
  _qParentInv.copy(_qParent).invert();
  bone1.getWorldQuaternion(_qWorld);
  bone1.quaternion.copy(_qParentInv).multiply(_qSwing).multiply(_qWorld).normalize();
  bone1.updateMatrixWorld(true);

  // Re-sample mid & end positions after rotating bone1, then rotate bone2 to place endBone onto targetWorld!
  bone2.getWorldPosition(_vB);
  endBone.getWorldPosition(_vC);
  _vCurr.subVectors(_vC, _vB).normalize();
  _vDes.subVectors(targetWorld, _vB);
  if (_vDes.lengthSq() > 1e-7) {
    _vDes.normalize();
    _qSwing.setFromUnitVectors(_vCurr, _vDes);
    bone2.parent.getWorldQuaternion(_qParent);
    _qParentInv.copy(_qParent).invert();
    bone2.getWorldQuaternion(_qWorld);
    bone2.quaternion.copy(_qParentInv).multiply(_qSwing).multiply(_qWorld).normalize();
    bone2.updateMatrixWorld(true);
  }

  endBone.getWorldPosition(_vC);
  return { residual: _vC.distanceTo(targetWorld), bendAngle };
}

/**
 * Environmental Foot-Ground Terrain & Stair 2-Bone Analytic IK + Ankle Surface Normal Alignment.
 * Adapts Pelvis height, pelvic weight-shift roll, left/right knee flexion & ankle slope to stairs,
 * ramps, bridges, and curbs with strict zero-hyperextension limits.
 */
export function solveFootTerrainIK(avatar, collider, rootPos, rootYaw, crouch, speed, dt, active) {
  const st = avatar._footIk || (avatar._footIk = {
    pelvisDrop: 0,
    pelvisRoll: 0,
    dhL: 0,
    dhR: 0,
    nL: new THREE.Vector3(0, 1, 0),
    nR: new THREE.Vector3(0, 1, 0),
    lastX: 1e9,
    lastZ: 1e9,
    lastYaw: 1e9,
    cacheAge: 1,
    activeDelta: 0,
  });

  const sm = Math.min(1, dt * 14);
  if (!active || !collider || !avatar.bones.Thigh_L || !avatar.bones.Shin_L || !avatar.bones.Foot_L) {
    st.pelvisDrop = THREE.MathUtils.lerp(st.pelvisDrop, 0, sm);
    st.pelvisRoll = THREE.MathUtils.lerp(st.pelvisRoll, 0, sm);
    st.activeDelta = 0;
    return st;
  }

  const footL = avatar.bones.Foot_L;
  const footR = avatar.bones.Foot_R;
  const thighL = avatar.bones.Thigh_L;
  const shinL = avatar.bones.Shin_L;
  const thighR = avatar.bones.Thigh_R;
  const shinR = avatar.bones.Shin_R;

  avatar.root.updateMatrixWorld(true);
  st.cacheAge += dt;
  const movedSq = (rootPos.x - st.lastX) ** 2 + (rootPos.z - st.lastZ) ** 2;
  const turned = Math.abs(rootYaw - st.lastYaw);

  // Throttle raycasts when stationary (0 CPU cost when idle, ~60Hz when traversing stairs!)
  if (movedSq > 0.0004 || turned > 0.04 || st.cacheAge > 0.08) {
    st.lastX = rootPos.x;
    st.lastZ = rootPos.z;
    st.lastYaw = rootYaw;
    st.cacheAge = 0;

    const probeFoot = (footBone, outNormal) => {
      footBone.getWorldPosition(_vA);
      _vRayOrig.set(_vA.x, rootPos.y + 0.92, _vA.z);
      _vRayDir.set(0, -1, 0);
      const hit = collider.raycastWorld(_vRayOrig, _vRayDir, 1.55, _hitBuf);
      if (hit && hit.normal.y > 0.55) {
        outNormal.copy(hit.normal);
        return THREE.MathUtils.clamp(hit.point.y - rootPos.y, -0.38, 0.42);
      }
      outNormal.set(0, 1, 0);
      return 0;
    };

    const rawL = probeFoot(footL, _vB);
    const rawR = probeFoot(footR, _vC);
    st.dhL = THREE.MathUtils.lerp(st.dhL, rawL, 0.65);
    st.dhR = THREE.MathUtils.lerp(st.dhR, rawR, 0.65);
    st.nL.lerp(_vB, 0.5).normalize();
    st.nR.lerp(_vC, 0.5).normalize();
  }

  // Drop pelvis smoothly to lower foot height so the lower leg never stretches past max length!
  const targetDrop = Math.min(0, Math.min(st.dhL, st.dhR));
  const targetRoll = THREE.MathUtils.clamp((st.dhL - st.dhR) * 0.16, -0.13, 0.13);
  st.pelvisDrop = THREE.MathUtils.lerp(st.pelvisDrop, targetDrop, sm);
  st.pelvisRoll = THREE.MathUtils.lerp(st.pelvisRoll, targetRoll, sm);
  st.activeDelta = Math.abs(st.dhL - st.dhR);

  // Apply pelvis vertical ground drop & weight-bearing roll
  if (avatar.skinnedWrap) {
    avatar.skinnedWrap.position.y += st.pelvisDrop;
  }
  if (avatar.bones.Pelvis && Math.abs(st.pelvisRoll) > 0.002) {
    _qTmp.setFromEuler(_eTmp.set(0, 0, st.pelvisRoll, 'XYZ'));
    avatar.bones.Pelvis.quaternion.multiply(_qTmp);
  }

  // Only invoke leg 2-bone IK when standing/moving on actual uneven terrain, stairs, or landing compression
  const landingComp = avatar.impulseSim ? avatar.impulseSim.landOffset : 0;
  const needsIk = st.activeDelta > 0.020 || Math.abs(st.dhL) > 0.025 || Math.abs(st.dhR) > 0.025 || landingComp > 0.015;
  if (!needsIk) return st;

  // Forward knee pole vector in world space (character faces -Z rotated by rootYaw)
  _vFwd.set(-Math.sin(rootYaw), 0, -Math.cos(rootYaw));
  const ankleRestH = 0.084 * (avatar.scale || 1.0);
  // Reduce foot-pinning strength slightly during high-speed sprinting so swing foot clears cleanly
  const ikBlend = speed > 4.2 ? 0.55 : 1.0;

  const solveOneLeg = (thigh, shin, foot, dh, groundNormal) => {
    foot.getWorldPosition(_vD);
    // Preserve animated swing height above ground while anchoring plant height to real terrain!
    const animClearance = Math.max(0, _vD.y - (rootPos.y + ankleRestH + st.pelvisDrop));
    const targetY = rootPos.y + dh + ankleRestH + animClearance * (speed > 0.5 ? 0.85 : 0.0);
    _vD.y = THREE.MathUtils.lerp(_vD.y, targetY, ikBlend);
    // Knee bends forward (+_vFwd) with slight upward bias
    _vE.copy(_vFwd).addScaledVector(_vUp, 0.12).normalize();
    solveTwoBoneIK(thigh, shin, foot, _vD, _vE, crouch ? 0.45 : 0.06, 2.48);

    // Align ankle to terrain slope normal (clamped within human dorsiflexion/inversion limits)
    if (groundNormal.y > 0.65 && groundNormal.y < 0.998) {
      _qSwing.setFromUnitVectors(_vUp, groundNormal);
      // Clamp maximum ankle tilt to ~30 deg
      const halfAngle = Math.acos(THREE.MathUtils.clamp(_qSwing.w, -1, 1));
      if (halfAngle > 0.26) {
        _qSwing.slerp(_qTmp.identity(), 1 - 0.26 / halfAngle);
      }
      foot.parent.getWorldQuaternion(_qParent);
      _qParentInv.copy(_qParent).invert();
      foot.getWorldQuaternion(_qWorld);
      foot.quaternion.copy(_qParentInv).multiply(_qSwing).multiply(_qWorld).normalize();
    }
  };

  avatar.root.updateMatrixWorld(true);
  solveOneLeg(thighL, shinL, footL, st.dhL, st.nL);
  solveOneLeg(thighR, shinR, footR, st.dhR, st.nR);
  return st;
}

/**
 * Weapon-Adaptive 2-Bone Arm IK + Clavicle Scapulohumeral Coupling + ForeArmTwist Pronation
 * + 20-Bone Articulated Finger Wrapping + Physical Wall-Obstacle CQB High-Ready Tuck!
 */
export function solveWeaponArmsAndFingersIK(avatar, weaponId, collider, rootPos, rootYaw, aimPitch, fireKick, dt, mode = 'rifle', extra = null) {
  const diag = avatar._ikDiag || (avatar._ikDiag = { errR: 0, errL: 0, wallTuck: 0, vaultPlant: 0, reloadIk: 0 });
  diag.vaultPlant = 0;
  diag.reloadIk = 0;
  const b = avatar.bones;
  const rq = avatar._restQuat;
  if (!b.UpperArm_R || !b.ForeArm_R || !b.Hand_R || !b.UpperArm_L || !b.ForeArm_L || !b.Hand_L) {
    return diag;
  }

  // Helper to apply rest-relative local Euler rotation on a bone
  const setPoseRel = (name, rx, ry, rz) => {
    const bone = b[name];
    const rest = rq[name];
    if (!bone || !rest) return;
    _qTmp.setFromEuler(_eTmp.set(rx, ry, rz, 'XYZ'));
    bone.quaternion.copy(rest).multiply(_qTmp);
  };

  // Unarmed / Synth mode: keep natural NLA arm swings & relaxed anatomical finger arcade
  if (mode === 'unarmed') {
    diag.wallTuck = THREE.MathUtils.lerp(diag.wallTuck, 0, Math.min(1, dt * 10));
    diag.errR = 0;
    diag.errL = 0;
    return diag;
  }

  // Seated Driver mode: curl fingers onto steering wheel / flight stick
  if (mode === 'seated') {
    const fingerKey = 'seated';
    if (avatar._fingersAnimatedByMixer || avatar._fingerModeApplied !== fingerKey) {
      for (let si = 0; si < _SIDES.length; si++) {
        const side = _SIDES[si];
        setPoseRel(`Thumb1_${side}`, 0.45, 0, 0);
        setPoseRel(`Thumb2_${side}`, 0.55, 0, 0);
        for (let fi = 0; fi < _L_FINGERS.length; fi++) {
          const fn = _L_FINGERS[fi];
          setPoseRel(`${fn}1_${side}`, 1.15, 0, 0);
          setPoseRel(`${fn}2_${side}`, 1.25, 0, 0);
        }
      }
      avatar._fingerModeApplied = fingerKey;
    }
    return diag;
  }

  // V5.7 Aquatic Buoyant Combat Swim / Water-Treading Pose (weapon raised high across upper chest; left arm sculls water!)
  if (mode === 'swim') {
    diag.wallTuck = THREE.MathUtils.lerp(diag.wallTuck, 0, Math.min(1, dt * 10));
    const wm = avatar.skinnedWeaponMount;
    if (wm) {
      wm.position.set(-0.045, 0.205, 0.27);
      wm.rotation.set(0.28, Math.PI + 0.58, -0.22);
    }
    setPoseRel('Clavicle_L', 0.08, 0.18, 0.08);
    setPoseRel('Clavicle_R', 0.04, -0.06, -0.04);
    setPoseRel('UpperArm_R', 0.25, 0, 0.25);
    setPoseRel('ForeArm_R', 0.55, 0, 0);
    setPoseRel('ForeArmTwist_R', 0, 0, 0);
    setPoseRel('UpperArm_L', 0.25, 0, -0.25);
    setPoseRel('ForeArm_L', 0.55, 0, 0);
    setPoseRel('ForeArmTwist_L', 0, 0, 0);
    avatar.root.updateMatrixWorld(true);

    const sockInfo = (avatar.skinnedWeaponMesh?.userData?.gripSockets) || WEAPON_GRIP_SOCKETS[weaponId] || WEAPON_GRIP_SOCKETS.qbz191;
    _gripWorldR.copy(sockInfo.grip);
    if (wm) wm.localToWorld(_gripWorldR);

    const ph = extra?.swimPhase || 0;
    const scullX = 0.24 + Math.cos(ph) * 0.16;
    const scullY = -0.06 + Math.sin(ph) * 0.09;
    const scullZ = 0.36 + Math.sin(ph) * 0.14;
    _foreWorldL.set(scullX, scullY, scullZ);
    if (b.Chest) b.Chest.localToWorld(_foreWorldL);

    _vFwd.set(-Math.sin(rootYaw), 0, -Math.cos(rootYaw));
    _vRight.set(Math.cos(rootYaw), 0, -Math.sin(rootYaw));
    _poleR.set(0, 0, 0).addScaledVector(_vUp, -0.78).addScaledVector(_vRight, 0.48).addScaledVector(_vFwd, -0.35).normalize();
    _poleL.set(0, 0, 0).addScaledVector(_vUp, -0.45).addScaledVector(_vRight, -0.78).addScaledVector(_vFwd, -0.20).normalize();

    const resR = solveTwoBoneIK(b.UpperArm_R, b.ForeArm_R, b.Hand_R, _gripWorldR, _poleR, 0.12, 2.52);
    const resL = solveTwoBoneIK(b.UpperArm_L, b.ForeArm_L, b.Hand_L, _foreWorldL, _poleL, 0.12, 2.52);
    diag.errR = resR.residual;
    diag.errL = resL.residual;
    setPoseRel('ForeArmTwist_R', 0, -0.30, 0);
    setPoseRel('Hand_R', -0.15, -0.20, -0.10);
    setPoseRel('ForeArmTwist_L', 0, 0.15, 0);
    setPoseRel('Hand_L', 0.10, 0.12, 0.06);
    for (let fi = 0; fi < _L_FINGERS.length; fi++) {
      const fn = _L_FINGERS[fi];
      setPoseRel(`${fn}1_L`, 0.22, 0, 0);
      setPoseRel(`${fn}2_L`, 0.20, 0, 0);
    }
    avatar._fingerModeApplied = null;
    return diag;
  }

  // 1. Physical Weapon-Wall Obstacle Collision Detection (CQB High-Ready Retraction!)
  const vaultBlend = extra?.vaultHandWorld ? THREE.MathUtils.clamp(extra.vaultBlend || 0, 0, 1) : 0;
  const reloadProg = THREE.MathUtils.clamp(extra?.reloadProg || 0, 0, 1);
  let targetTuck = 0;
  if (collider && rootPos && vaultBlend < 0.05) {
    _vFwd.set(-Math.sin(rootYaw), 0, -Math.cos(rootYaw));
    _vRayOrig.set(rootPos.x, rootPos.y + 1.36, rootPos.z);
    const wallHit = collider.raycastWorld(_vRayOrig, _vFwd, 0.88, _hitBuf);
    if (wallHit && wallHit.distance < 0.84) {
      targetTuck = THREE.MathUtils.clamp((0.84 - wallHit.distance) / 0.44, 0, 1);
    }
  }
  diag.wallTuck = THREE.MathUtils.lerp(diag.wallTuck, targetTuck, Math.min(1, dt * 14));

  // Position weapon mount cleanly per weapon category (V5.1: dedicated Isosceles pistol, CQB knife guard & grenade cradle alongside exact rifle shoulder pocket!)
  const wm = avatar.skinnedWeaponMount;
  if (wm) {
    const tuck = diag.wallTuck;
    const isLong = weaponId === 'awm';
    const isCompact = weaponId === 'mp5k';
    const isPistol = weaponId === 'qsz92';
    const isKnife = weaponId === 'karambit';
    const isGrenade = weaponId === 'throwable';
    const baseZ = isPistol ? 0.34 : isKnife ? 0.28 : isGrenade ? 0.26 : isLong ? 0.27 : isCompact ? 0.32 : 0.29;
    const baseX = isPistol ? -0.030 : isKnife ? -0.110 : isGrenade ? -0.060 : -0.095;
    const baseY = isPistol ? 0.145 : isKnife ? 0.090 : isGrenade ? 0.130 : 0.130;
    const baseRotY = isPistol ? (Math.PI + 0.18) : isKnife ? (Math.PI + 0.32) : (Math.PI + 0.42);
    const sc = (!isKnife && !isGrenade && !isPistol) ? THREE.MathUtils.clamp(extra?.sprintCarry || 0, 0, 1) : 0;
    const kSlash = (isKnife && fireKick > 0.02) ? Math.sin(Math.min(1, fireKick) * Math.PI) : 0;
    const kSide = avatar._knifeSlashSide || 1;
    wm.position.set(
      baseX - (isKnife ? 0 : fireKick * 0.012) + tuck * 0.035 - vaultBlend * 0.035 + sc * 0.036,
      baseY + tuck * 0.055 + vaultBlend * 0.042 + kSlash * 0.055 - sc * 0.030,
      baseZ - (isKnife ? -kSlash * 0.14 : fireKick * 0.036) - tuck * 0.13 - vaultBlend * 0.04 - sc * 0.042
    );
    wm.rotation.set(
      (isKnife ? -kSlash * 0.36 : fireKick * 0.08) + tuck * 0.62 + vaultBlend * 0.22 + sc * 0.20,
      baseRotY + kSide * kSlash * 0.85 - tuck * 0.28 - vaultBlend * 0.25 + sc * 0.34,
      tuck * 0.22 - vaultBlend * 0.18 - kSide * kSlash * 0.38 - sc * 0.18
    );
  }

  // 2. Scapulohumeral Rhythm: Clavicle_L protracts slightly forward for support reach; Clavicle_R seats stock
  const imp = avatar.impulseSim;
  const armLKick = imp ? imp.armL.pos : 0;
  const armRKick = imp ? imp.armR.pos : 0;
  setPoseRel('Clavicle_L', 0.04, 0.24 - armLKick * 0.45, 0.04);
  setPoseRel('Clavicle_R', 0.02, -0.08 + armRKick * 0.45, -0.03);

  // Reset UpperArm/ForeArm/ForeArmTwist to clean neutral bend before exact 2-bone IK solve
  setPoseRel('UpperArm_R', 0.25, 0, 0.25);
  setPoseRel('ForeArm_R', 0.55, 0, 0);
  setPoseRel('ForeArmTwist_R', 0, 0, 0);
  setPoseRel('UpperArm_L', 0.25, 0, -0.25);
  setPoseRel('ForeArm_L', 0.55, 0, 0);
  setPoseRel('ForeArmTwist_L', 0, 0, 0);

  avatar.root.updateMatrixWorld(true);

  // 3. Read exact per-weapon 3D Pistol-Grip & Forward Handguard/Vertical-Foregrip world target sockets
  const sockInfo = (avatar.skinnedWeaponMesh?.userData?.gripSockets) || WEAPON_GRIP_SOCKETS[weaponId] || WEAPON_GRIP_SOCKETS.qbz191;
  const targetR = _vA.copy(sockInfo.grip);
  const targetL = _vB.copy(sockInfo.fore);
  if (wm) {
    wm.localToWorld(targetR);
    wm.localToWorld(targetL);
  }
  // Apply localized bullet hit impulse displacement onto struck arm target!
  _vFwd.set(-Math.sin(rootYaw), 0, -Math.cos(rootYaw));
  _vRight.set(Math.cos(rootYaw), 0, -Math.sin(rootYaw));
  if (Math.abs(armRKick) > 0.003) targetR.addScaledVector(_vFwd, -armRKick * 0.14);
  if (Math.abs(armLKick) > 0.003) targetL.addScaledVector(_vFwd, -armLKick * 0.14);

  // Save targets into module-level scratch vectors (zero GC; solveTwoBoneIK reuses _vA/_vB!)
  _gripWorldR.copy(targetR);
  _foreWorldL.copy(targetL);
  if (weaponId === 'karambit' && fireKick > 0.02) {
    const kSlash = Math.sin(Math.min(1, fireKick) * Math.PI);
    const kSide = avatar._knifeSlashSide || 1;
    _gripWorldR.addScaledVector(_vFwd, 0.26 * kSlash).addScaledVector(_vRight, kSide * 0.22 * kSlash);
    _gripWorldR.y += 0.06 * kSlash;
  }

  // V5.7 Parkour Vault / Mantle Left-Hand Obstacle Crest Plant IK OR 3P Chest-Pouch Tactical Reload IK!
  if (vaultBlend > 0.05 && extra?.vaultHandWorld) {
    _foreWorldL.lerp(extra.vaultHandWorld, vaultBlend);
    diag.vaultPlant = +vaultBlend.toFixed(3);
  } else if (reloadProg > 0.01 && b.Chest && wm) {
    _pouchWorldL.set(0.02, -0.15, 0.21);
    b.Chest.localToWorld(_pouchWorldL);
    _magWellWorldL.set(sockInfo.grip.x, sockInfo.grip.y - 0.05, sockInfo.grip.z - 0.11);
    wm.localToWorld(_magWellWorldL);
    if (reloadProg < 0.18) {
      _foreWorldL.lerp(_magWellWorldL, reloadProg / 0.18);
    } else if (reloadProg < 0.52) {
      const k = Math.min(1, (reloadProg - 0.18) / 0.24);
      _foreWorldL.copy(_magWellWorldL).lerp(_pouchWorldL, k);
    } else if (reloadProg < 0.84) {
      const k = Math.min(1, (reloadProg - 0.52) / 0.26);
      _foreWorldL.copy(_pouchWorldL).lerp(_magWellWorldL, k);
    } else {
      const k = Math.min(1, (reloadProg - 0.84) / 0.16);
      _foreWorldL.copy(_magWellWorldL).lerp(targetL, k);
    }
    diag.reloadIk = +reloadProg.toFixed(3);
  }

  // Anatomical Elbow Pole Vectors in world space (zero allocations):
  // Right trigger elbow drops DOWN & slightly OUTWARD/BACK by ribs; Left support elbow drops DOWN & OUTWARD-LEFT!
  _poleR.set(0, 0, 0)
    .addScaledVector(_vUp, -0.78)
    .addScaledVector(_vRight, 0.48)
    .addScaledVector(_vFwd, -0.35)
    .normalize();
  _poleL.set(0, 0, 0)
    .addScaledVector(_vUp, vaultBlend > 0.2 ? -0.35 : -0.82)
    .addScaledVector(_vRight, vaultBlend > 0.2 ? -0.72 : -0.44)
    .addScaledVector(_vFwd, -0.18)
    .normalize();

  // 4. Solve Exact 2-Bone Arm IK (ForeArm -> ForeArmTwist -> Hand treated as true forearm length!)
  const resR = solveTwoBoneIK(b.UpperArm_R, b.ForeArm_R, b.Hand_R, _gripWorldR, _poleR, 0.12, 2.52);
  const resL = solveTwoBoneIK(b.UpperArm_L, b.ForeArm_L, b.Hand_L, _foreWorldL, _poleL, 0.12, 2.52);
  diag.errR = resR.residual;
  diag.errL = resL.residual;

  // 5. Anatomical Radius/Ulna Pronation Split (55% ForeArmTwist + 45% Hand) — zero elbow candy-wrapper pinching!
  setPoseRel('ForeArmTwist_R', 0, -0.32, 0);
  setPoseRel('Hand_R', -0.18, -0.22, -0.12);
  if (vaultBlend > 0.35) {
    // Open palm pronation pressing flat onto obstacle crest!
    setPoseRel('ForeArmTwist_L', 0, -0.15, 0);
    setPoseRel('Hand_L', -0.45, 0.0, 0.0);
    for (let fi = 0; fi < _L_FINGERS.length; fi++) {
      const fn = _L_FINGERS[fi];
      setPoseRel(`${fn}1_L`, 0.15, 0.0, 0.0);
      setPoseRel(`${fn}2_L`, 0.12, 0.0, 0.0);
    }
    avatar._fingerModeApplied = null;
    return diag;
  }
  if (sockInfo.verticalFore) {
    // MP5K Vertical Foregrip: palm neutral/inward wrapping vertical cylinder!
    setPoseRel('ForeArmTwist_L', 0, 0.26, 0);
    setPoseRel('Hand_L', -0.10, 0.22, 0.10);
  } else {
    // Standard Rifle Handguard C-Clamp / Underhand Support Cradle: supinate palm upward under handguard!
    setPoseRel('ForeArmTwist_L', 0, 0.68, 0);
    setPoseRel('Hand_L', 0.22, 0.45, 0.14);
  }

  // 6. Articulated 20-Bone Phalangeal Grip Pose (cached per mode+weaponId when NLA clips don't key fingers!)
  const fingerKey = `rifle|${weaponId}|${sockInfo.verticalFore ? 1 : 0}`;
  const needFullFingers = avatar._fingersAnimatedByMixer || avatar._fingerModeApplied !== fingerKey;
  if (needFullFingers) {
    setPoseRel('Thumb1_R', 0.55, 0.15, -0.25);
    setPoseRel('Thumb2_R', 0.72, 0.0, 0.0);
    for (let fi = 0; fi < _R_FINGERS.length; fi++) {
      const fn = _R_FINGERS[fi];
      setPoseRel(`${fn}1_R`, 1.28, 0.0, 0.0);
      setPoseRel(`${fn}2_R`, 1.38, 0.0, 0.0);
    }
    setPoseRel('Thumb1_L', sockInfo.verticalFore ? 0.58 : 0.48, -0.12, 0.22);
    setPoseRel('Thumb2_L', 0.65, 0.0, 0.0);
    const lCurl = sockInfo.verticalFore ? 1.32 : 1.08;
    for (let fi = 0; fi < _L_FINGERS.length; fi++) {
      const fn = _L_FINGERS[fi];
      setPoseRel(`${fn}1_L`, lCurl, 0.0, 0.0);
      setPoseRel(`${fn}2_L`, lCurl * 1.12, 0.0, 0.0);
    }
    avatar._fingerModeApplied = fingerKey;
  }
  if (needFullFingers || fireKick > 0.01 || (avatar._lastFingerKick || 0) > 0.01) {
    setPoseRel('Index1_R', 0.52 + fireKick * 0.25, 0.0, 0.0);
    setPoseRel('Index2_R', 0.85 + fireKick * 0.20, 0.0, 0.0);
    avatar._lastFingerKick = fireKick;
  }

  return diag;
}

/**
 * Multi-Bone Damped Spring-Damper Physical Impulse & Collapse Simulator.
 * Handles kinetic bullet torque, explosion blast waves, landing compression,
 * counter-strafe acceleration inertia lean, and 0.55s joint-constrained collapse!
 */
export class HumanoidImpulseSimulator {
  constructor() {
    this.spinePitch = { pos: 0, vel: 0 };
    this.spineYaw = { pos: 0, vel: 0 };
    this.spineRoll = { pos: 0, vel: 0 };
    this.headPitch = { pos: 0, vel: 0 };
    this.headYaw = { pos: 0, vel: 0 };
    this.armL = { pos: 0, vel: 0 };
    this.armR = { pos: 0, vel: 0 };
    this.land = { pos: 0, vel: 0 };
    this.accelPitch = 0;
    this.accelRoll = 0;

    // 0.55s joint-constrained elimination collapse (zero-gore digital-twin compliant!)
    this.collapsing = false;
    this.collapseT = 0;
    this.collapseDirFwd = -1;
    this.collapseDirLat = 0;
  }

  get landOffset() {
    return Math.max(0, this.land.pos);
  }

  reset() {
    for (const s of [this.spinePitch, this.spineYaw, this.spineRoll, this.headPitch, this.headYaw, this.armL, this.armR, this.land]) {
      s.pos = 0; s.vel = 0;
    }
    this.accelPitch = 0;
    this.accelRoll = 0;
    this.collapsing = false;
    this.collapseT = 0;
  }

  applyLandingImpact(verticalSpeed) {
    const mag = THREE.MathUtils.clamp(Math.abs(verticalSpeed) * 0.24, 0.15, 2.2);
    this.land.vel += mag;
    this.spinePitch.vel += mag * 0.65;
  }

  applyHitImpulse(bodyPart, dirWorld, actorYaw = 0, magnitude = 1.0) {
    // Project world impact vector into character's local frame (fwd = -Z, right = +X)
    const fx = -Math.sin(actorYaw), fz = -Math.cos(actorYaw);
    const rx = Math.cos(actorYaw), rz = -Math.sin(actorYaw);
    const localFwd = dirWorld ? (dirWorld.x * fx + dirWorld.z * fz) : -1;
    const localLat = dirWorld ? (dirWorld.x * rx + dirWorld.z * rz) : (Math.random() < 0.5 ? -0.5 : 0.5);
    const m = THREE.MathUtils.clamp(magnitude, 0.3, 2.5);

    if (bodyPart === 'head') {
      this.headPitch.vel += localFwd * 5.8 * m;
      this.headYaw.vel += localLat * 3.8 * m;
      this.spinePitch.vel += localFwd * 2.2 * m;
    } else if (bodyPart === 'armL') {
      // Left shoulder hit induces realistic torsional twist around Y + left arm knockback!
      this.armL.vel += 6.2 * m;
      this.spineYaw.vel += (-localFwd * 4.8 + localLat * 1.5) * m;
      this.spineRoll.vel += 2.2 * m;
    } else if (bodyPart === 'armR') {
      this.armR.vel += 6.2 * m;
      this.spineYaw.vel += (localFwd * 4.8 + localLat * 1.5) * m;
      this.spineRoll.vel -= 2.2 * m;
    } else if (bodyPart === 'legL' || bodyPart === 'legR') {
      this.land.vel += 1.45 * m;
      this.spinePitch.vel -= localFwd * 2.6 * m;
      this.spineRoll.vel += (bodyPart === 'legL' ? -2.4 : 2.4) * m;
    } else {
      // chest / pelvis
      this.spinePitch.vel += localFwd * 4.2 * m;
      this.spineRoll.vel += localLat * 2.8 * m;
      this.headPitch.vel -= localFwd * 1.8 * m; // inertial head lag!
    }
  }

  triggerCollapse(dirWorld, actorYaw = 0) {
    this.collapsing = true;
    this.collapseT = 0;
    const fx = -Math.sin(actorYaw), fz = -Math.cos(actorYaw);
    const rx = Math.cos(actorYaw), rz = -Math.sin(actorYaw);
    this.collapseDirFwd = dirWorld ? THREE.MathUtils.clamp(dirWorld.x * fx + dirWorld.z * fz, -1, 1) : -1;
    this.collapseDirLat = dirWorld ? THREE.MathUtils.clamp(dirWorld.x * rx + dirWorld.z * rz, -1, 1) : 0.25;
  }

  update(dt, accelLocalFwd = 0, accelLocalLat = 0) {
    const stepSpring = (s, k, c, clampVal) => {
      const a = -k * s.pos - c * s.vel;
      s.vel += a * dt;
      s.pos = THREE.MathUtils.clamp(s.pos + s.vel * dt, -clampVal, clampVal);
    };
    stepSpring(this.spinePitch, 115, 14, 0.42);
    stepSpring(this.spineYaw, 110, 14, 0.48);
    stepSpring(this.spineRoll, 115, 14, 0.36);
    stepSpring(this.headPitch, 140, 16, 0.52);
    stepSpring(this.headYaw, 135, 16, 0.50);
    stepSpring(this.armL, 125, 15, 0.65);
    stepSpring(this.armR, 125, 15, 0.65);
    stepSpring(this.land, 140, 17, 0.22);

    // Counter-strafe / cornering inertia lean (torso lags slightly opposite horizontal acceleration!)
    const sm = Math.min(1, dt * 10);
    this.accelPitch = THREE.MathUtils.lerp(this.accelPitch, THREE.MathUtils.clamp(-accelLocalFwd * 0.012, -0.13, 0.13), sm);
    this.accelRoll = THREE.MathUtils.lerp(this.accelRoll, THREE.MathUtils.clamp(accelLocalLat * 0.012, -0.12, 0.12), sm);

    if (this.collapsing) {
      this.collapseT = Math.min(1.0, this.collapseT + dt / 0.52);
    }
  }
}

/**
 * Exact 3D Ray-vs-Capsule Distance & Intersection Solver (zero heap allocations).
 * Returns distance t along ray [0..maxDist], or -1 if miss.
 */
function intersectRayCapsule(ro, rd, a, b, radius, maxDist, outPt, outNormal) {
  // Closest points between ray R(t) = ro + t*rd (t >= 0) and segment S(s) = a + s*(b-a) (s in [0,1])
  const ux = rd.x, uy = rd.y, uz = rd.z;
  const vx = b.x - a.x, vy = b.y - a.y, vz = b.z - a.z;
  const wx = ro.x - a.x, wy = ro.y - a.y, wz = ro.z - a.z;

  const aa = ux * ux + uy * uy + uz * uz; // 1
  const bb = ux * vx + uy * vy + uz * vz;
  const cc = vx * vx + vy * vy + vz * vz;
  const dd = ux * wx + uy * wy + uz * wz;
  const ee = vx * wx + vy * wy + vz * wz;
  const denom = aa * cc - bb * bb;

  let sN, sD = denom;
  let tN, tD = denom;

  if (denom < 1e-6) {
    tN = 0; tD = 1;
    sN = ee; sD = cc > 1e-6 ? cc : 1;
  } else {
    tN = bb * ee - cc * dd;
    sN = aa * ee - bb * dd;
    if (tN < 0) {
      tN = 0;
      sN = ee;
      sD = cc > 1e-6 ? cc : 1;
    }
  }

  if (sN < 0) {
    sN = 0;
    tN = -dd;
    tD = aa;
  } else if (sN > sD) {
    sN = sD;
    tN = -dd + bb;
    tD = aa;
  }

  const sc = Math.abs(sD) < 1e-6 ? 0 : THREE.MathUtils.clamp(sN / sD, 0, 1);
  const tc = Math.abs(tD) < 1e-6 ? 0 : Math.max(0, tN / tD);
  if (tc > maxDist + radius) return -1;

  // Closest point on capsule axis
  const sx = a.x + sc * vx, sy = a.y + sc * vy, sz = a.z + sc * vz;
  const rx = ro.x + tc * ux, ry = ro.y + tc * uy, rz = ro.z + tc * uz;
  const dx = rx - sx, dy = ry - sy, dz = rz - sz;
  const d2 = dx * dx + dy * dy + dz * dz;
  const r2 = radius * radius;
  if (d2 > r2) return -1;

  const hitT = Math.max(0, tc - Math.sqrt(Math.max(0, r2 - d2)));
  if (hitT > maxDist) return -1;

  if (outPt) outPt.set(ro.x + hitT * ux, ro.y + hitT * uy, ro.z + hitT * uz);
  if (outNormal) {
    outNormal.set(ro.x + hitT * ux - sx, ro.y + hitT * uy - sy, ro.z + hitT * uz - sz).normalize();
  }
  return hitT;
}

const _capA = new THREE.Vector3();
const _capB = new THREE.Vector3();
const _hitPt = new THREE.Vector3();
const _hitN = new THREE.Vector3();

/**
 * 9-Capsule Live Bone-Bound Anatomical Hitbox Raycaster.
 * Broadphase cylinder rejects 99% of actors in 5 ops, then tests 9 exact anatomical bone capsules:
 *   head (Neck->Crown), chest (Spine1->Neck), pelvis (Pelvis), armL/armR (UpperArm->Hand), legL/legR (Thigh->Foot).
 * Falls back cleanly to pose-scaled anatomical capsules in headless Node CLI!
 */
export function raycastAnatomicalCapsules(actor, rayOrig, rayDir, maxDist) {
  const scale = actor.scale || 1.0;
  const basePos = actor.pos;
  if (!basePos) return null;

  // Fast broadphase bounding sphere/cylinder check
  const dx = basePos.x - rayOrig.x;
  const dz = basePos.z - rayOrig.z;
  const projT = dx * rayDir.x + dz * rayDir.z;
  if (projT < -0.75 * scale || projT > maxDist + 0.75 * scale) return null;
  const clampedT = Math.max(0, Math.min(maxDist, projT));
  const cx = rayOrig.x + rayDir.x * clampedT;
  const cy = rayOrig.y + rayDir.y * clampedT;
  const cz = rayOrig.z + rayDir.z * clampedT;
  if (Math.hypot(cx - basePos.x, cz - basePos.z) > 0.68 * scale) return null;
  if (cy < basePos.y - 0.15 || cy > basePos.y + 1.98 * scale) return null;

  const av = actor.avatar;
  const bones = av?.isSkinned ? av.bones : null;
  let best = null;

  const testCap = (a, b, r, bodyPart, zone) => {
    const t = intersectRayCapsule(rayOrig, rayDir, a, b, r * scale, best ? best.distance : maxDist, _hitPt, _hitN);
    if (t >= 0) {
      best = {
        distance: t,
        bodyPart,
        zone,
        point: _hitPt.clone(),
        normal: _hitN.clone(),
      };
    }
  };

  if (bones && bones.Head && bones.Chest && bones.Pelvis) {
    // Live world-space anatomical capsules directly from the 44-bone Blender SkinnedMesh!
    bones.Neck.getWorldPosition(_capA);
    bones.Head.getWorldPosition(_capB);
    _capB.y += 0.13 * scale;
    testCap(_capA, _capB, 0.125, 'head', 'head');

    bones.Spine1.getWorldPosition(_capA);
    bones.Neck.getWorldPosition(_capB);
    testCap(_capA, _capB, 0.185, 'chest', 'torso');

    bones.Pelvis.getWorldPosition(_capA);
    _capB.copy(_capA); _capB.y += 0.12 * scale;
    testCap(_capA, _capB, 0.170, 'pelvis', 'torso');

    if (bones.UpperArm_L && bones.Hand_L) {
      bones.UpperArm_L.getWorldPosition(_capA);
      bones.ForeArm_L.getWorldPosition(_capB);
      testCap(_capA, _capB, 0.082, 'armL', 'limb');
      bones.Hand_L.getWorldPosition(_capA);
      testCap(_capB, _capA, 0.072, 'armL', 'limb');
    }
    if (bones.UpperArm_R && bones.Hand_R) {
      bones.UpperArm_R.getWorldPosition(_capA);
      bones.ForeArm_R.getWorldPosition(_capB);
      testCap(_capA, _capB, 0.082, 'armR', 'limb');
      bones.Hand_R.getWorldPosition(_capA);
      testCap(_capB, _capA, 0.072, 'armR', 'limb');
    }
    if (bones.Thigh_L && bones.Foot_L) {
      bones.Thigh_L.getWorldPosition(_capA);
      bones.Foot_L.getWorldPosition(_capB);
      testCap(_capA, _capB, 0.105, 'legL', 'limb');
    }
    if (bones.Thigh_R && bones.Foot_R) {
      bones.Thigh_R.getWorldPosition(_capA);
      bones.Foot_R.getWorldPosition(_capB);
      testCap(_capA, _capB, 0.105, 'legR', 'limb');
    }
  } else {
    // Pose-aware anatomical fallback capsules (for headless Node CLI & distant LOD bots!)
    const yaw = actor.yaw || 0;
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const drop = actor.crouch ? 0.28 * scale : 0;
    const setOff = (out, lx, ly) => out.set(basePos.x + rx * lx * scale, basePos.y + (ly - (ly > 0.4 ? drop : 0)) * scale, basePos.z + rz * lx * scale);

    // Head
    setOff(_capA, 0, 1.48); setOff(_capB, 0, 1.72);
    testCap(_capA, _capB, 0.13, 'head', 'head');
    // Chest
    setOff(_capA, 0, 1.00); setOff(_capB, 0, 1.42);
    testCap(_capA, _capB, 0.19, 'chest', 'torso');
    // Pelvis
    setOff(_capA, 0, 0.80); setOff(_capB, 0, 0.98);
    testCap(_capA, _capB, 0.17, 'pelvis', 'torso');
    // Arms (Left = -rx, Right = +rx when facing -Z!)
    setOff(_capA, -0.24, 1.36); setOff(_capB, -0.26, 0.96);
    testCap(_capA, _capB, 0.088, 'armL', 'limb');
    setOff(_capA, 0.24, 1.36); setOff(_capB, 0.26, 0.96);
    testCap(_capA, _capB, 0.088, 'armR', 'limb');
    // Legs
    setOff(_capA, -0.10, 0.82); setOff(_capB, -0.10, 0.06);
    testCap(_capA, _capB, 0.105, 'legL', 'limb');
    setOff(_capA, 0.10, 0.82); setOff(_capB, 0.10, 0.06);
    testCap(_capA, _capB, 0.105, 'legR', 'limb');
  }

  return best;
}
