import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  siteToWorld, WATER_Y, POND_BOUNDS, LIAN_LAKE_BOUNDS, FULLMAP_LIMIT,
  SPACE_START_Y, SPACE_STATION_Y, isInWaterXZ, isInLianLakeXZ,
} from '../../engine/CampusCoords.js';

/**
 * SDZGTA V2.0 陆、水、空、天 四域全图 1.4km 写实可驾控载具系统：
 * 支持校园主干道 + 新民西路/北环/东环 1.4km 公路网 + 砚池 & 680m 练湖双水域快艇 + 东环/成达4F/田径场直升机 + SDZ-LEO 空天穿梭机！
 */
export const VEHICLE_SPECS = {
  suv: {
    domain: 'ground',
    name: '猛士 CTV 4×4 战术突击车',
    maxSpeed: 33,
    accel: 17,
    turnRate: 2.15,
    hp: 650,
    camDist: 7.4,
    camHeight: 2.8,
  },
  coupe: {
    domain: 'ground',
    name: '猎影 GT 高速巡逻轿跑',
    maxSpeed: 45,
    accel: 24,
    turnRate: 2.45,
    hp: 450,
    camDist: 6.8,
    camHeight: 2.3,
  },
  boat: {
    domain: 'water',
    name: '蛟龙 RIB 战术高速快艇',
    maxSpeed: 28,
    accel: 15,
    turnRate: 1.95,
    hp: 420,
    camDist: 8.2,
    camHeight: 3.0,
  },
  heli: {
    domain: 'air',
    name: '蜂鸟 MH-6 轻型战术直升机',
    maxSpeed: 52,
    accel: 24,
    turnRate: 1.9,
    hp: 580,
    camDist: 11.5,
    camHeight: 4.0,
  },
  vtol: {
    domain: 'air',
    name: '苍穹 VTOL 垂直起降战机',
    maxSpeed: 94,
    accel: 44,
    turnRate: 2.1,
    hp: 720,
    camDist: 14.0,
    camHeight: 4.5,
  },
  shuttle: {
    domain: 'space',
    name: '天梭 SSTO 空天轨道穿梭机',
    maxSpeed: 260,
    accel: 120,
    turnRate: 1.65,
    hp: 1200,
    camDist: 18.5,
    camHeight: 5.8,
  },
};

function buildVehicleMesh(type) {
  const g = new THREE.Group();
  const bodyColor =
    type === 'suv' ? 0x3b443b :
    type === 'coupe' ? 0x263242 :
    type === 'boat' ? 0x37414a :
    type === 'heli' ? 0x2d343a :
    type === 'vtol' ? 0x4b535c : 0xe4e8ee;

  const paintMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: type === 'coupe' || type === 'shuttle' ? 0.58 : 0.35, roughness: type === 'coupe' ? 0.24 : 0.42 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x181c20, metalness: 0.65, roughness: 0.48 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x161719, roughness: 0.86, metalness: 0.05 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1d313d, metalness: 0.35, roughness: 0.14, transparent: true, opacity: 0.72 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff5db, emissive: 0xffe9b5, emissiveIntensity: 2.4 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xff1e1e, emissiveIntensity: 2.0 });
  const plumeMat = new THREE.MeshBasicMaterial({ color: 0x4ae8ff, transparent: true, opacity: 0.82 });

  const refs = { wheels: [], frontWheels: [], rotors: [], plumes: [], hasHeadlight: false, headlightOffsetZ: 0 };
  const staticBuckets = new Map();
  const _m = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const _vPos = new THREE.Vector3();
  const _vScale = new THREE.Vector3();
  const _eul = new THREE.Euler();

  const addStatic = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) => {
    const ng = geo.index ? geo.toNonIndexed() : geo.clone();
    geo.dispose();
    for (const k of Object.keys(ng.attributes)) {
      if (k !== 'position' && k !== 'normal') ng.deleteAttribute(k);
    }
    if (!ng.attributes.normal) ng.computeVertexNormals();
    _vPos.set(pos[0], pos[1], pos[2]);
    _eul.set(rot[0], rot[1], rot[2]);
    _q.setFromEuler(_eul);
    _vScale.set(scale[0], scale[1], scale[2]);
    _m.compose(_vPos, _q, _vScale);
    ng.applyMatrix4(_m);
    if (!staticBuckets.has(mat)) staticBuckets.set(mat, []);
    staticBuckets.get(mat).push(ng);
  };

  if (type === 'suv' || type === 'coupe') {
    const isSuv = type === 'suv';
    const w = isSuv ? 2.15 : 1.98;
    const len = isSuv ? 4.65 : 4.45;
    const h = isSuv ? 0.92 : 0.66;
    addStatic(new THREE.BoxGeometry(w, h, len), paintMat, [0, isSuv ? 0.86 : 0.62, 0]);
    addStatic(new THREE.BoxGeometry(w * 0.88, isSuv ? 0.78 : 0.56, len * (isSuv ? 0.54 : 0.46)), glassMat, [0, isSuv ? 1.66 : 1.18, isSuv ? 0.22 : 0.18]);
    addStatic(new THREE.BoxGeometry(w * 0.86, 0.08, len * (isSuv ? 0.52 : 0.42)), paintMat, [0, isSuv ? 2.06 : 1.46, isSuv ? 0.22 : 0.18]);
    addStatic(new THREE.BoxGeometry(w + 0.08, 0.3, 0.28), darkMat, [0, isSuv ? 0.52 : 0.38, -len * 0.5]);
    for (const sx of [-0.72, 0.72]) {
      addStatic(new THREE.BoxGeometry(0.32, 0.14, 0.08), headMat, [sx, isSuv ? 0.92 : 0.68, -len * 0.5 - 0.02]);
      addStatic(new THREE.BoxGeometry(0.36, 0.12, 0.08), tailMat, [sx, isSuv ? 0.94 : 0.68, len * 0.5 + 0.02]);
    }
    // SDZGTA V3.8: Shared single SpotLight pool in VehicleSystem replaces 5 per-car SpotLights (NUM_SPOT_LIGHTS: 5 -> 1)!
    refs.hasHeadlight = true;
    refs.headlightOffsetZ = -len * 0.52;

    const wheelR = isSuv ? 0.44 : 0.36;
    const wheelW = isSuv ? 0.30 : 0.26;
    const wheelGeo = new THREE.CylinderGeometry(wheelR, wheelR, wheelW, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const [sx, sz, isFront] of [[-1, -1.45, true], [1, -1.45, true], [-1, 1.45, false], [1, 1.45, false]]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * (w * 0.5 + 0.03), wheelR, sz);
      const mesh = new THREE.Mesh(wheelGeo, tireMat);
      mesh.castShadow = true;
      pivot.add(mesh);
      g.add(pivot);
      refs.wheels.push(mesh);
      if (isFront) refs.frontWheels.push(pivot);
    }
  } else if (type === 'boat') {
    addStatic(new THREE.BoxGeometry(2.4, 0.62, 5.4), paintMat, [0, 0.25, 0]);
    addStatic(new THREE.ConeGeometry(1.22, 1.9, 4), paintMat, [0, 0.32, -3.5], [-Math.PI / 2, Math.PI / 4, 0], [1.38, 1.0, 0.46]);
    for (const sx of [-1.22, 1.22]) {
      addStatic(new THREE.CylinderGeometry(0.28, 0.28, 5.2, 10), darkMat, [sx, 0.46, 0.0], [Math.PI / 2, 0, 0]);
    }
    addStatic(new THREE.BoxGeometry(1.1, 0.95, 0.85), darkMat, [0, 0.85, -0.35]);
    addStatic(new THREE.BoxGeometry(1.06, 0.55, 0.08), glassMat, [0, 1.45, -0.68], [-0.35, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.42, 0.82, 0.55), darkMat, [0, 0.48, 2.85]);
  } else if (type === 'heli') {
    addStatic(new THREE.SphereGeometry(1.35, 16, 12), paintMat, [0, 1.48, 0], [0, 0, 0], [0.86, 0.9, 1.55]);
    addStatic(new THREE.SphereGeometry(1.18, 14, 10), glassMat, [0, 1.56, -0.78], [0, 0, 0], [0.84, 0.78, 1.15]);
    addStatic(new THREE.CylinderGeometry(0.14, 0.32, 4.6, 10), paintMat, [0, 1.58, 3.3], [Math.PI / 2, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.12, 1.35, 0.65), paintMat, [0, 1.95, 5.45]);
    for (const sx of [-0.95, 0.95]) {
      addStatic(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 8), darkMat, [sx, 0.14, 0], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.18, 0.18, 1.35, 10), darkMat, [sx * 1.28, 1.05, -0.2], [Math.PI / 2, 0, 0]);
    }
    addStatic(new THREE.CylinderGeometry(0.11, 0.14, 0.85, 8), darkMat, [0, 2.75, 0.1]);
    const mainRotor = new THREE.Group();
    mainRotor.position.set(0, 3.15, 0.1);
    const bladeGeos = [];
    for (let i = 0; i < 4; i++) {
      const bg = new THREE.BoxGeometry(7.8, 0.04, 0.24).toNonIndexed();
      bg.rotateY((i * Math.PI) / 4);
      bladeGeos.push(bg);
    }
    const mergedBlades = mergeGeometries(bladeGeos, false);
    for (const bg of bladeGeos) bg.dispose();
    mainRotor.add(new THREE.Mesh(mergedBlades, darkMat));
    const blurDisc = new THREE.Mesh(
      new THREE.CircleGeometry(3.9, 24),
      new THREE.MeshBasicMaterial({ color: 0x1d2226, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
    );
    blurDisc.rotation.x = -Math.PI / 2;
    mainRotor.add(blurDisc);
    g.add(mainRotor);
    refs.rotors.push(mainRotor);

    const tailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.45, 0.14), darkMat);
    tailRotor.position.set(0.24, 2.05, 5.55);
    g.add(tailRotor);
    refs.rotors.push(tailRotor);
  } else if (type === 'vtol' || type === 'shuttle') {
    const isSpace = type === 'shuttle';
    const scale = isSpace ? 1.38 : 1.0;
    addStatic(new THREE.CylinderGeometry(0.82 * scale, 1.22 * scale, 9.2 * scale, 14), paintMat, [0, 1.55 * scale, 0], [Math.PI / 2, 0, 0]);
    addStatic(new THREE.ConeGeometry(0.82 * scale, 3.2 * scale, 14), isSpace ? darkMat : paintMat, [0, 1.55 * scale, -6.2 * scale], [-Math.PI / 2, 0, 0]);
    addStatic(new THREE.SphereGeometry(0.82 * scale, 12, 10), glassMat, [0, 2.15 * scale, -2.8 * scale], [0, 0, 0], [0.9, 0.62, 2.1]);
    addStatic(new THREE.BoxGeometry(8.8 * scale, 0.22 * scale, 4.2 * scale), isSpace ? darkMat : paintMat, [0, 1.25 * scale, 1.2 * scale]);
    for (const sx of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.18 * scale, 2.1 * scale, 1.8 * scale), paintMat, [sx * 2.2 * scale, 2.35 * scale, 3.5 * scale], [0, 0, -sx * 0.22]);
      addStatic(new THREE.CylinderGeometry(0.45 * scale, 0.56 * scale, 1.1 * scale, 12), darkMat, [sx * 0.72 * scale, 1.45 * scale, 4.9 * scale], [Math.PI / 2, 0, 0]);
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.48 * scale, 4.5 * scale, 10), plumeMat);
      plume.rotation.x = Math.PI / 2;
      plume.position.set(sx * 0.72 * scale, 1.45 * scale, 7.3 * scale);
      plume.visible = false;
      g.add(plume);
      refs.plumes.push(plume);
    }
    if (isSpace) {
      addStatic(new THREE.BoxGeometry(2.6, 0.18, 12.2), darkMat, [0, 0.88, 0.2]);
    }
  }

  for (const [mat, geos] of staticBuckets) {
    if (!geos.length) continue;
    const merged = mergeGeometries(geos, false);
    for (const bg of geos) bg.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = !mat.transparent;
    mesh.receiveShadow = true;
    g.add(mesh);
  }

  return { group: g, refs };
}

const _vRayOrig = new THREE.Vector3();
const _vRayDir = new THREE.Vector3();
const _vLocalOrig = new THREE.Vector3();
const _vLocalDir = new THREE.Vector3();
const _vInvQuat = new THREE.Quaternion();
const _vQuat = new THREE.Quaternion();
const _vUp = new THREE.Vector3(0, 1, 0);
const _vHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
const _vPush = new THREE.Vector3();
const _vehFrustum = new THREE.Frustum();
const _vehProjMat = new THREE.Matrix4();
const _vehSphere = new THREE.Sphere();

const VEHICLE_BOUNDS = {
  suv: { hx: 1.18, hy: 1.12, hz: 2.42, cy: 1.08, rad: 1.95 },
  coupe: { hx: 1.08, hy: 0.85, hz: 2.32, cy: 0.82, rad: 1.85 },
  boat: { hx: 1.38, hy: 0.92, hz: 3.10, cy: 0.72, rad: 2.15 },
  heli: { hx: 1.65, hy: 1.65, hz: 3.25, cy: 1.65, rad: 2.45 },
  vtol: { hx: 3.90, hy: 1.50, hz: 5.10, cy: 1.55, rad: 3.40 },
  shuttle: { hx: 5.10, hy: 2.10, hz: 6.60, cy: 2.10, rad: 4.20 },
};

function getOperatorHandColors(operatorId) {
  if (operatorId === 'xiaoyizi_frog') {
    return { sleeve: 0x134733, cuff: 0x0f3929, hand: 0xf7b810 };
  }
  if (operatorId === 'xiaoyizi_human') {
    return { sleeve: 0x134733, cuff: 0x0f3929, hand: 0xd9a88b };
  }
  if (operatorId === 'student') {
    return { sleeve: 0xdce4ee, cuff: 0x243b55, hand: 0xdbb196 };
  }
  return { sleeve: 0x2c3640, cuff: 0x181f26, hand: 0x1e242a };
}

const _cWrist = new THREE.Vector3();
const _cElbow = new THREE.Vector3();
const _cSpan = new THREE.Vector3();
const _cUp = new THREE.Vector3(0, 1, 0);

function createCockpitRig() {
  const root = new THREE.Group();
  root.visible = false;

  const dashMat = new THREE.MeshStandardMaterial({ color: 0x161b21, roughness: 0.62, metalness: 0.34 });
  const hoodPaintMat = new THREE.MeshStandardMaterial({ color: 0x354038, roughness: 0.44, metalness: 0.38 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xf2c47e, emissive: 0x704c1c, emissiveIntensity: 0.48, roughness: 0.35, metalness: 0.5 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x101419, roughness: 0.52, metalness: 0.25 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x3b444f, roughness: 0.32, metalness: 0.78 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0xdce4ee, roughness: 0.85, metalness: 0.04 });
  const cuffMat = new THREE.MeshStandardMaterial({ color: 0x243b55, roughness: 0.82, metalness: 0.05 });
  const handMat = new THREE.MeshStandardMaterial({ color: 0xdbb196, roughness: 0.54, metalness: 0.02 });

  // Live 16:40 CRT Instrument Cluster Canvas (shared between ground/water speedometer & air/space MFD)
  let crtCanvas = null;
  let crtCtx = null;
  let crtTex = null;
  if (typeof document !== 'undefined') {
    crtCanvas = document.createElement('canvas');
    crtCanvas.width = 256;
    crtCanvas.height = 96;
    crtCtx = crtCanvas.getContext('2d');
    crtTex = new THREE.CanvasTexture(crtCanvas);
    crtTex.colorSpace = THREE.SRGBColorSpace;
  }
  const crtMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    map: crtTex || null,
    transparent: false,
  });

  // Compact stylized hand gripping steering wheel rim or flight stick
  const buildGripHand = (sideSign) => {
    const g = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.044, 0.050), handMat);
    g.add(palm);
    for (let f = 0; f < 4; f++) {
      const fMesh = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.032, 0.018), handMat);
      fMesh.position.set(-0.014 + f * 0.0095, -0.004, -0.024);
      fMesh.rotation.x = 0.72;
      g.add(fMesh);
    }
    const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.028, 0.015), handMat);
    thumb.position.set(-sideSign * 0.025, 0.010, -0.010);
    thumb.rotation.z = sideSign * 0.52;
    g.add(thumb);
    return g;
  };

  // Dynamically oriented forearm sleeve + cuff connecting any live wrist position down to fixed driver elbow!
  const buildDynamicForearm = () => {
    const g = new THREE.Group();
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.042, 12), cuffMat);
    cuff.position.y = 0.38;
    g.add(cuff);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.044, 0.76, 12), sleeveMat);
    g.add(sleeve);
    return g;
  };

  // =========================================================================
  // 1. Ground / Water 1P Cockpit (Clean Low Hood + 16:40 CRT Speedo + Animated Wheel + IK Forearms!)
  // =========================================================================
  const groundRig = new THREE.Group();
  // Subtle sloped military vehicle front hood outside windshield (leaves >72% panoramic view clear!)
  const extHood = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.09, 0.88), hoodPaintMat);
  extHood.position.set(0, -0.34, -1.06);
  extHood.rotation.x = 0.05;
  groundRig.add(extHood);

  const dashBody = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.14, 0.24), dashMat);
  dashBody.position.set(0, -0.355, -0.58);
  dashBody.rotation.x = 0.10;
  groundRig.add(dashBody);

  const dashTrim = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.008, 0.012), trimMat);
  dashTrim.position.set(0, -0.282, -0.465);
  groundRig.add(dashTrim);

  // Clean raised CRT gauge binnacle right above steering hub so KM/H & RPM are 100% readable!
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.285, 0.092, 0.10), dashMat);
  hood.position.set(0, -0.215, -0.545);
  groundRig.add(hood);

  const crtScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.255, 0.082), crtMat);
  crtScreen.position.set(0, -0.215, -0.492);
  crtScreen.rotation.x = -0.10;
  groundRig.add(crtScreen);

  // Slim side A-pillars at far windshield edges
  for (const sx of [-0.66, 0.66]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.72, 0.05), dashMat);
    pillar.position.set(sx, 0.04, -0.56);
    pillar.rotation.z = sx > 0 ? 0.15 : -0.15;
    pillar.rotation.x = 0.24;
    groundRig.add(pillar);
  }

  // Steering Column + Animated 3-Spoke Wheel + Hands at 9:30 & 2:30
  const wheelCol = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.15, 10), metalMat);
  wheelCol.rotation.x = Math.PI * 0.44;
  wheelCol.position.set(0, -0.295, -0.49);
  groundRig.add(wheelCol);

  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(0, -0.285, -0.425);
  wheelPivot.rotation.x = -0.22;
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.0135, 10, 28), wheelMat);
  wheelPivot.add(wheelRim);
  const wheelCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.036, 0.022, 14), dashMat);
  wheelCenter.rotation.x = Math.PI / 2;
  wheelPivot.add(wheelCenter);
  const wheelBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.025, 10), trimMat);
  wheelBadge.rotation.x = Math.PI / 2;
  wheelPivot.add(wheelBadge);
  for (const ang of [0, Math.PI, -Math.PI * 0.5]) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.016, 0.011), metalMat);
    sp.position.set(Math.cos(ang) * 0.062, Math.sin(ang) * 0.062, -0.002);
    sp.rotation.z = ang;
    wheelPivot.add(sp);
  }
  const leftWheelHand = buildGripHand(-1);
  leftWheelHand.position.set(-0.124, 0.022, 0.012);
  const rightWheelHand = buildGripHand(1);
  rightWheelHand.position.set(0.124, 0.022, 0.012);
  wheelPivot.add(leftWheelHand, rightWheelHand);
  groundRig.add(wheelPivot);

  // Dynamically stretched downward forearms so steering NEVER rotates sleeves up into the camera!
  const leftWheelArm = buildDynamicForearm();
  const rightWheelArm = buildDynamicForearm();
  groundRig.add(leftWheelArm, rightWheelArm);
  root.add(groundRig);

  // =========================================================================
  // 2. Air / Space 1P Cockpit (Glareshield + Emerald Flight HUD + Animated Cyclic Stick + Throttle!)
  // =========================================================================
  const airRig = new THREE.Group();
  const airDash = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.24), dashMat);
  airDash.position.set(0, -0.35, -0.56);
  airRig.add(airDash);

  const airCrt = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.078), crtMat);
  airCrt.position.set(0, -0.258, -0.468);
  airCrt.rotation.x = -0.18;
  airRig.add(airCrt);

  // Translucent Emerald Holographic Pitch-Ladder HUD (subtle, ultra-clear center sightline!)
  const hudMat = new THREE.MeshBasicMaterial({ color: 0x52ffb8, transparent: true, opacity: 0.65, depthWrite: false });
  const hudGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.20),
    new THREE.MeshBasicMaterial({ color: 0x26d8a8, transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide })
  );
  hudGlass.position.set(0, -0.04, -0.58);
  airRig.add(hudGlass);

  const hudHorizon = new THREE.Group();
  hudHorizon.position.set(0, -0.04, -0.576);
  for (const sx of [-0.072, 0.072]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.0032, 0.001), hudMat);
    bar.position.x = sx;
    hudHorizon.add(bar);
  }
  for (const sy of [-0.042, 0.042]) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.0022, 0.001), hudMat);
    tick.position.y = sy;
    hudHorizon.add(tick);
  }
  airRig.add(hudHorizon);

  // Fixed boresight chevron + side brackets
  for (const sx of [-0.145, 0.145]) {
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.16, 0.001), hudMat);
    br.position.set(sx, -0.04, -0.576);
    airRig.add(br);
  }
  const boreDot = new THREE.Mesh(new THREE.RingGeometry(0.006, 0.009, 12), hudMat);
  boreDot.position.set(0, -0.04, -0.575);
  airRig.add(boreDot);

  // Animated Center Cyclic Stick + Right Pilot Hand + Dynamic Downward Forearm
  const stickPivot = new THREE.Group();
  stickPivot.position.set(0.11, -0.37, -0.43);
  const stickShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.17, 10), metalMat);
  stickShaft.position.y = 0.075;
  stickPivot.add(stickShaft);
  const stickGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.078, 10), wheelMat);
  stickGrip.position.y = 0.155;
  stickPivot.add(stickGrip);
  const triggerCap = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.018), trimMat);
  triggerCap.position.set(0, 0.182, -0.014);
  stickPivot.add(triggerCap);
  const rightStickHand = buildGripHand(1);
  rightStickHand.position.set(0.008, 0.152, 0.010);
  stickPivot.add(rightStickHand);
  airRig.add(stickPivot);

  // Left Collective / Thrust Lever + Left Pilot Hand
  const throttlePivot = new THREE.Group();
  throttlePivot.position.set(-0.20, -0.35, -0.44);
  const throttleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.11, 8), metalMat);
  throttleBar.position.y = 0.05;
  throttlePivot.add(throttleBar);
  const throttleKnob = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.024, 0.032), wheelMat);
  throttleKnob.position.y = 0.105;
  throttlePivot.add(throttleKnob);
  const leftThrottleHand = buildGripHand(-1);
  leftThrottleHand.position.set(-0.008, 0.108, 0.012);
  throttlePivot.add(leftThrottleHand);
  airRig.add(throttlePivot);

  const leftAirArm = buildDynamicForearm();
  const rightAirArm = buildDynamicForearm();
  airRig.add(leftAirArm, rightAirArm);
  root.add(airRig);

  return {
    root,
    groundRig,
    airRig,
    wheelPivot,
    leftWheelHand,
    rightWheelHand,
    leftWheelArm,
    rightWheelArm,
    stickPivot,
    throttlePivot,
    rightStickHand,
    leftThrottleHand,
    leftAirArm,
    rightAirArm,
    hudHorizon,
    sleeveMat,
    cuffMat,
    handMat,
    hoodPaintMat,
    crtCanvas,
    crtCtx,
    crtTex,
    crtAcc: 0,
    activeMode: null,
    activeOperator: null,
  };
}

export class VehicleSystem {
  constructor(scene, collider, pond, vfx) {
    this.scene = scene;
    this.collider = collider;
    this.pond = pond;
    this.vfx = vfx;
    this.vehicles = [];
    this.nextId = 1;
    this.cockpit = createCockpitRig();
    this.wallSlideCount = 0;
    this.airCollisionCount = 0;
    this.knockbackCount = 0;
    this.vehicleBulletHits = 0;

    // Single permanent shared headlight SpotLight (intensity=0 when off -> 0 shader recompiles, -80% SpotLight ALU!)
    this.sharedHeadlight = new THREE.SpotLight(0xfff1d6, 0, 48, Math.PI * 0.28, 0.55, 1.4);
    this.sharedHeadlight.castShadow = false;
    this.sharedHeadlight.visible = true;
    if (this.scene) {
      this.scene.add(this.sharedHeadlight, this.sharedHeadlight.target);
    }
  }

  get list() {
    return this.vehicles;
  }

  attachCockpitToCamera(camera) {
    if (!camera || this.cockpit.root.parent === camera) return;
    camera.add(this.cockpit.root);
  }

  setCockpitMode(vehicle, operatorId = 'student') {
    const c = this.cockpit;
    if (!c) return;
    if (!vehicle) {
      c.root.visible = false;
      c.activeMode = null;
      return;
    }
    const isAir = vehicle.domain === 'air' || vehicle.domain === 'space';
    c.root.visible = true;
    c.groundRig.visible = !isAir;
    c.airRig.visible = isAir;
    c.activeMode = isAir ? 'air' : 'ground';

    if (c.activeOperator !== operatorId) {
      c.activeOperator = operatorId;
      const pal = getOperatorHandColors(operatorId);
      c.sleeveMat.color.setHex(pal.sleeve);
      c.cuffMat.color.setHex(pal.cuff);
      c.handMat.color.setHex(pal.hand);
    }
    this._redrawCockpitCRT(vehicle);
  }

  _redrawCockpitCRT(v) {
    const c = this.cockpit;
    if (!c?.crtCtx || !v) return;
    const ctx = c.crtCtx;
    const w = c.crtCanvas.width, h = c.crtCanvas.height;
    ctx.fillStyle = '#091116';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = v.domain === 'air' || v.domain === 'space' ? '#52ffb8' : '#f2c47e';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    const kmh = Math.round(Math.abs(v.speed || 0) * 3.6);
    const maxKmh = Math.max(40, Math.round(v.spec.maxSpeed * 3.6));
    const rpmFrac = Math.min(1, kmh / maxKmh);
    const hpPct = Math.round((Math.max(0, v.hp) / Math.max(1, v.maxHp)) * 100);
    const isAir = v.domain === 'air' || v.domain === 'space';

    ctx.fillStyle = isAir ? '#52ffb8' : '#f2c47e';
    ctx.font = 'bold 12px monospace';
    ctx.fillText(isAir ? `FLIGHT // REC 16:40` : `SDZ-013 // REC 16:40`, 10, 17);
    ctx.fillStyle = '#7ce2ec';
    ctx.font = 'bold 34px monospace';
    ctx.fillText(String(kmh).padStart(3, '0'), 10, 56);
    ctx.font = 'bold 12px monospace';
    ctx.fillStyle = '#a8bac9';
    ctx.fillText('KM/H', 82, 54);

    ctx.fillStyle = '#f2c47e';
    ctx.fillText(isAir ? `ALT ${Math.round(v.pos.y)}M` : `ARM ${hpPct}%`, 148, 40);
    ctx.fillStyle = isAir ? '#52ffb8' : '#73e6b3';
    ctx.fillText(v.domain.toUpperCase(), 148, 57);

    // Segmented RPM / Thrust bar
    const segs = 16;
    const lit = Math.round(rpmFrac * segs);
    for (let i = 0; i < segs; i++) {
      ctx.fillStyle = i < lit ? (i > 12 ? '#ef6d54' : isAir ? '#52ffb8' : '#7ce2ec') : 'rgba(243,238,226,0.12)';
      ctx.fillRect(10 + i * 14.8, 68, 11.5, 16);
    }
    c.crtTex.needsUpdate = true;
  }

  updateCockpit(dt, vehicle, steer = 0, throttle = 0, operatorId = 'student') {
    const c = this.cockpit;
    if (!c) return;
    if (!vehicle) {
      c.root.visible = false;
      return;
    }
    const wantMode = vehicle.domain === 'air' || vehicle.domain === 'space' ? 'air' : 'ground';
    if (!c.root.visible || c.activeMode !== wantMode || c.activeOperator !== operatorId) {
      this.setCockpitMode(vehicle, operatorId);
    }

    const sm = Math.min(1, dt * 12);
    const orientArm = (armMesh, handObj, parentRig, elbowX, elbowY, elbowZ) => {
      if (!armMesh || !handObj) return;
      parentRig.updateMatrixWorld(true);
      handObj.getWorldPosition(_cWrist);
      parentRig.worldToLocal(_cWrist);
      _cElbow.set(elbowX, elbowY, elbowZ);
      _cSpan.subVectors(_cWrist, _cElbow);
      const len = Math.max(0.08, _cSpan.length());
      armMesh.position.copy(_cElbow).addScaledVector(_cSpan, 0.5);
      armMesh.scale.set(1, len / 0.80, 1);
      armMesh.quaternion.setFromUnitVectors(_cUp, _cSpan.divideScalar(len));
    };

    if (wantMode === 'ground') {
      const targetWheelZ = THREE.MathUtils.clamp((vehicle.steerAngle || steer || 0) * 0.65, -0.68, 0.68);
      c.wheelPivot.rotation.z = THREE.MathUtils.lerp(c.wheelPivot.rotation.z, targetWheelZ, sm);
      const vib = Math.sin(performance.now() * 0.032) * (0.0008 + Math.min(0.0022, Math.abs(vehicle.speed || 0) * 0.00009));
      c.groundRig.position.y = vib;
      if (c.hoodPaintMat) {
        c.hoodPaintMat.color.setHex(vehicle.type === 'coupe' ? 0x263242 : vehicle.type === 'boat' ? 0x37414a : 0x3b443b);
      }
      orientArm(c.leftWheelArm, c.leftWheelHand, c.groundRig, -0.28, -0.50, -0.14);
      orientArm(c.rightWheelArm, c.rightWheelHand, c.groundRig, 0.28, -0.50, -0.14);
    } else {
      c.stickPivot.rotation.x = THREE.MathUtils.lerp(c.stickPivot.rotation.x, -throttle * 0.26, sm);
      c.stickPivot.rotation.z = THREE.MathUtils.lerp(c.stickPivot.rotation.z, steer * 0.28, sm);
      c.throttlePivot.rotation.x = THREE.MathUtils.lerp(c.throttlePivot.rotation.x, -0.15 - Math.max(0, throttle) * 0.40, sm);
      c.hudHorizon.rotation.z = -(vehicle.roll || 0) * 0.85;
      c.hudHorizon.position.y = -0.04 + THREE.MathUtils.clamp((vehicle.pitch || 0) * 0.14, -0.055, 0.055);
      orientArm(c.leftAirArm, c.leftThrottleHand, c.airRig, -0.32, -0.52, -0.16);
      orientArm(c.rightAirArm, c.rightStickHand, c.airRig, 0.28, -0.52, -0.16);
    }

    c.crtAcc += dt;
    if (c.crtAcc >= 0.08) {
      c.crtAcc = 0;
      this._redrawCockpitCRT(vehicle);
    }
  }

  raycastVehicles(origin, dir, maxDist, ignoreVehicleId = null) {
    let best = null;
    let bestT = maxDist;
    for (let i = 0; i < this.vehicles.length; i++) {
      const v = this.vehicles[i];
      if (!v || v.id === ignoreVehicleId) continue;
      const b = VEHICLE_BOUNDS[v.type] || VEHICLE_BOUNDS.suv;
      // Fast coarse sphere reject
      const dx = v.pos.x - origin.x;
      const dy = (v.pos.y + b.cy) - origin.y;
      const dz = v.pos.z - origin.z;
      const maxR = Math.max(b.hx, b.hy, b.hz) + 0.6;
      const proj = dx * dir.x + dy * dir.y + dz * dir.z;
      if (proj < -maxR || proj > bestT + maxR) continue;
      const perpSq = dx * dx + dy * dy + dz * dz - proj * proj;
      if (perpSq > maxR * maxR) continue;

      // Exact oriented-box slab test in vehicle local space
      _vQuat.setFromAxisAngle(_vUp, v.yaw);
      _vInvQuat.copy(_vQuat).invert();
      _vLocalOrig.set(origin.x - v.pos.x, origin.y - (v.pos.y + b.cy), origin.z - v.pos.z).applyQuaternion(_vInvQuat);
      _vLocalDir.copy(dir).applyQuaternion(_vInvQuat);

      let tMin = 0.0;
      let tMax = bestT;
      let hitAxis = -1;
      let hitSign = 1;
      const oArr = [_vLocalOrig.x, _vLocalOrig.y, _vLocalOrig.z];
      const dArr = [_vLocalDir.x, _vLocalDir.y, _vLocalDir.z];
      const eArr = [b.hx, b.hy, b.hz];

      let missed = false;
      for (let a = 0; a < 3; a++) {
        if (Math.abs(dArr[a]) < 1e-6) {
          if (oArr[a] < -eArr[a] || oArr[a] > eArr[a]) { missed = true; break; }
        } else {
          let t1 = (-eArr[a] - oArr[a]) / dArr[a];
          let t2 = (eArr[a] - oArr[a]) / dArr[a];
          let s = -1;
          if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
          if (t1 > tMin) { tMin = t1; hitAxis = a; hitSign = s; }
          if (t2 < tMax) tMax = t2;
          if (tMin > tMax) { missed = true; break; }
        }
      }
      if (!missed && tMin >= 0 && tMin < bestT) {
        bestT = tMin;
        const localN = new THREE.Vector3(
          hitAxis === 0 ? hitSign : 0,
          hitAxis === 1 ? hitSign : 0,
          hitAxis === 2 ? hitSign : 0
        );
        if (hitAxis < 0) localN.set(0, 1, 0);
        const normal = localN.applyQuaternion(_vQuat).normalize();
        const point = origin.clone().addScaledVector(dir, tMin);
        best = { vehicle: v, distance: tMin, point, normal };
      }
    }
    return best;
  }

  spawnDefaults() {
    // 1. Ground: 校园主路 + 1.4km 新民西路/北环运河外环车队
    this.spawn('suv', siteToWorld(123.5, 362.0, 0.12), Math.PI);
    this.spawn('suv', siteToWorld(143.5, 188.0, 0.12), 0);
    this.spawn('coupe', siteToWorld(138.0, 294.0, 0.12), Math.PI);
    this.spawn('coupe', new THREE.Vector3(-28, -0.55, 214), Math.PI * 0.5); // 新民西路省丹中站外
    this.spawn('suv', new THREE.Vector3(-6, -0.55, -256), -Math.PI * 0.5);  // 北环运河大道
    // 2. Water: 砚池开阔碧水 + 西侧 680m 练湖湿地码头双快艇！
    this.spawn('boat', siteToWorld(112.5, 274.0, WATER_Y), 0.28);
    this.spawn('boat', siteToWorld(105.0, 296.0, WATER_Y), -0.45);
    this.spawn('boat', new THREE.Vector3(-296, WATER_Y, 130), Math.PI * 0.5); // 练湖亲水码头
    this.spawn('boat', new THREE.Vector3(-310, WATER_Y, -40), Math.PI * 0.35);
    // 3. Air: 田径场 + 成达4F草坪 + 东环高架停机坪直升机 + 苍穹 VTOL
    this.spawn('heli', siteToWorld(192.0, 152.0, 0.15), -Math.PI * 0.5);
    this.spawn('heli', siteToWorld(131.5, 108.0, 11.24), 0);
    this.spawn('heli', new THREE.Vector3(365, 5.82, -20), Math.PI * 0.5); // 东环高架战术停机坪
    this.spawn('vtol', siteToWorld(192.0, 198.0, 0.15), 0);
    // 4. Space: 田径场北端天梭 SSTO 空天穿梭机
    this.spawn('shuttle', siteToWorld(192.0, 102.0, 0.18), 0);
  }

  spawn(type, worldPos, yaw = 0) {
    const spec = VEHICLE_SPECS[type] || VEHICLE_SPECS.suv;
    const { group, refs } = buildVehicleMesh(type);
    const pos = worldPos.clone();
    if (spec.domain === 'water') {
      pos.y = WATER_Y;
    } else if (this.collider) {
      const fy = this.collider.floorAt(pos.x, pos.z, pos.y + 1.5, pos.y - 2.0);
      if (fy !== null) pos.y = fy + 0.04;
    }
    group.position.copy(pos);
    group.rotation.y = yaw;
    this.scene.add(group);

    const v = {
      id: `veh_${this.nextId++}`,
      type,
      domain: spec.domain,
      spec,
      group,
      refs,
      pos,
      vel: new THREE.Vector3(),
      yaw,
      pitch: 0,
      roll: 0,
      terrainPitch: 0,
      terrainRoll: 0,
      steerAngle: 0,
      vy: 0,
      grounded: spec.domain === 'ground',
      speed: 0,
      hp: spec.hp,
      maxHp: spec.hp,
      driverId: null,
      headlightsOn: false,
      wakeTimer: 0,
      scrapeSparkCd: 0,
      hitCooldowns: new Map(),
      _settledFrames: 0,
      _lastPx: pos.x,
      _lastPy: pos.y,
      _lastPz: pos.z,
    };
    this.vehicles.push(v);
    return v;
  }

  findNearest(worldPos, maxDist = 7.5) {
    let best = null, bestD = maxDist;
    for (const v of this.vehicles) {
      const d = v.pos.distanceTo(worldPos);
      if (d < bestD) { bestD = d; best = v; }
    }
    return best;
  }

  findByType(type) {
    return this.vehicles.find((v) => v.type === type) || null;
  }

  toggleHeadlights(v) {
    if (!v?.refs?.hasHeadlight) return;
    v.headlightsOn = !v.headlightsOn;
  }

  update(dt, activeVehicle, input, viewerPos = null, actors = null, onVehicleHitActor = null, camera = null) {
    const nowSec = (typeof performance !== 'undefined' ? performance.now() : Date.now()) * 0.001;
    let hasFrustum = false;
    if (camera?.projectionMatrix && camera?.matrixWorldInverse) {
      camera.updateMatrixWorld();
      _vehProjMat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      _vehFrustum.setFromProjectionMatrix(_vehProjMat);
      hasFrustum = true;
    }

    for (const v of this.vehicles) {
      const isControlled = v === activeVehicle && input;
      if (viewerPos) {
        // Hide driven ground/water vehicle's external boxy shell in 1P cockpit so our sculpted 1P interior never clips with external roof/hood!
        const hideForCockpit = v === activeVehicle && (v.domain === 'ground' || v.domain === 'water');
        if (hideForCockpit) {
          v.group.visible = false;
        } else if (v === activeVehicle) {
          v.group.visible = true;
        } else {
          const distSq = v.pos.distanceToSquared(viewerPos);
          const maxDistSq = viewerPos.y < 45 ? 195 * 195 : 460 * 460;
          let vis = distSq < maxDistSq;
          if (vis && hasFrustum && distSq > 22 * 22) {
            _vehSphere.center.set(v.pos.x, v.pos.y + 1.4, v.pos.z);
            _vehSphere.radius = (VEHICLE_BOUNDS[v.type]?.rad || 2.5) + 3.0;
            vis = _vehFrustum.intersectsSphere(_vehSphere);
          }
          v.group.visible = vis;
        }
      }
      if (v.scrapeSparkCd > 0) v.scrapeSparkCd = Math.max(0, v.scrapeSparkCd - dt);

      // Wake up sleeping parked vehicle immediately if controlled, moving, or externally repositioned
      const posMovedExternally =
        Math.abs(v.pos.x - (v._lastPx ?? v.pos.x)) > 1e-4 ||
        Math.abs(v.pos.y - (v._lastPy ?? v.pos.y)) > 1e-4 ||
        Math.abs(v.pos.z - (v._lastPz ?? v.pos.z)) > 1e-4;
      const stationary =
        !isControlled &&
        !posMovedExternally &&
        Math.abs(v.speed || 0) < 0.02 &&
        Math.abs(v.vy || 0) < 0.02 &&
        v.vel.lengthSq() < 0.0004 &&
        (v.domain === 'water' || v.grounded || v.domain === 'air' || v.domain === 'space');
      if (stationary) {
        v._settledFrames = (v._settledFrames || 0) + 1;
      } else {
        v._settledFrames = 0;
      }

      if (v._settledFrames > 24) {
        if (v.group.visible) {
          if (v.domain === 'water') {
            v.group.position.set(v.pos.x, WATER_Y + Math.sin(nowSec * 2.2 + v.pos.x * 0.25) * 0.065, v.pos.z);
          } else if (v.refs.rotors.length) {
            for (let r = 0; r < v.refs.rotors.length; r++) {
              if (r === 0) v.refs.rotors[r].rotation.y += 2.5 * dt;
              else v.refs.rotors[r].rotation.x += 3.5 * dt;
            }
          }
        }
        continue;
      }

      const throttle = isControlled ? (input.forward - input.backward) : 0;
      const steer = isControlled ? (input.left - input.right) : 0;
      const ascend = isControlled ? (input.up - input.down) : 0;
      const boost = isControlled && input.boost ? 1.45 : 1.0;

      if (v.domain === 'ground') {
        v.steerAngle = THREE.MathUtils.lerp(v.steerAngle || 0, steer, Math.min(1, dt * 10));
        const accel = throttle * v.spec.accel * boost;
        v.speed += accel * dt;
        const drag = isControlled && input.handbrake ? 5.5 : throttle === 0 ? 2.6 : 0.7;
        v.speed *= Math.max(0, 1 - drag * dt);
        v.speed = THREE.MathUtils.clamp(v.speed, -v.spec.maxSpeed * 0.4, v.spec.maxSpeed * boost);

        if (Math.abs(v.speed) > 0.25) {
          const steerSign = v.speed >= 0 ? 1 : -1;
          v.yaw += steer * v.spec.turnRate * steerSign * Math.min(1, Math.abs(v.speed) / 6) * dt;
        }
        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);
        const stepX = fx * v.speed * dt;
        const stepZ = fz * v.speed * dt;
        const nx = THREE.MathUtils.clamp(v.pos.x + stepX, -FULLMAP_LIMIT + 10, FULLMAP_LIMIT - 10);
        const nz = THREE.MathUtils.clamp(v.pos.z + stepZ, -FULLMAP_LIMIT + 10, FULLMAP_LIMIT - 10);

        const canGo = (tx, tz) => !this.collider?.blocked(tx, v.pos.y + 0.22, tz, 1.85, 1.15) && !isInWaterXZ(tx, tz);
        if (canGo(nx, nz)) {
          v.pos.x = nx;
          v.pos.z = nz;
        } else {
          // Realistic wall-scrape tangential axis sliding + sparks instead of brick-wall dead-stop!
          const okX = Math.abs(stepX) > 1e-4 && canGo(nx, v.pos.z);
          const okZ = Math.abs(stepZ) > 1e-4 && canGo(v.pos.x, nz);
          if (okX || okZ) {
            if (okX) v.pos.x = nx;
            if (okZ) v.pos.z = nz;
            v.speed *= 0.82;
            this.wallSlideCount++;
          } else {
            v.speed *= -0.22;
          }
          if (Math.abs(v.speed) > 2.0 && v.scrapeSparkCd <= 0) {
            v.scrapeSparkCd = 0.14;
            const sparkPt = new THREE.Vector3(v.pos.x + fx * 1.9, v.pos.y + 0.85, v.pos.z + fz * 1.9);
            this.vfx?.spawnImpact(sparkPt, new THREE.Vector3(-fx, 0.35, -fz).normalize(), 'metal', 0.85);
          }
        }

        // Realistic 4-Wheel Slope Pitch/Roll Alignment + Ledge Gravity (ZERO floating off bridges/ramps!)
        const fy = this.collider?.floorAt(v.pos.x, v.pos.z, v.pos.y + 1.05, v.pos.y - 3.6);
        if (fy !== null && v.pos.y <= fy + 0.24 && v.vy <= 0.6) {
          v.grounded = true;
          v.vy = 0;
          v.pos.y = THREE.MathUtils.lerp(v.pos.y, fy + 0.03, Math.min(1, dt * 16));
          const sampleWheel = (wx, wz) => {
            const wy = this.collider?.floorAt(wx, wz, v.pos.y + 1.1, v.pos.y - 1.3);
            return (wy !== null && Math.abs(wy - fy) < 1.15) ? wy : fy;
          };
          const yFL = sampleWheel(v.pos.x + fx * 1.45 - rx * 0.96, v.pos.z + fz * 1.45 - rz * 0.96);
          const yFR = sampleWheel(v.pos.x + fx * 1.45 + rx * 0.96, v.pos.z + fz * 1.45 + rz * 0.96);
          const yRL = sampleWheel(v.pos.x - fx * 1.45 - rx * 0.96, v.pos.z - fz * 1.45 - rz * 0.96);
          const yRR = sampleWheel(v.pos.x - fx * 1.45 + rx * 0.96, v.pos.z - fz * 1.45 + rz * 0.96);
          const slopePitch = THREE.MathUtils.clamp(Math.atan2((yFL + yFR) * 0.5 - (yRL + yRR) * 0.5, 2.90), -0.45, 0.45);
          const slopeRoll = THREE.MathUtils.clamp(Math.atan2((yFR + yRR) * 0.5 - (yFL + yRL) * 0.5, 1.92), -0.38, 0.38);
          v.terrainPitch = THREE.MathUtils.lerp(v.terrainPitch || 0, slopePitch, Math.min(1, dt * 10));
          v.terrainRoll = THREE.MathUtils.lerp(v.terrainRoll || 0, slopeRoll, Math.min(1, dt * 10));
        } else {
          v.grounded = false;
          v.vy -= 14.8 * dt;
          v.pos.y += v.vy * dt;
          if (fy !== null && v.pos.y <= fy + 0.04) {
            v.pos.y = fy + 0.03;
            v.vy = 0;
            v.grounded = true;
            this.vfx?.spawnImpact(v.pos.clone(), _vUp, 'dirt', 1.1);
          }
          if (v.pos.y < -5.0) { v.pos.y = -5.0; v.vy = 0; }
        }

        v.pitch = THREE.MathUtils.lerp(v.pitch, (v.terrainPitch || 0) - throttle * 0.035, Math.min(1, dt * 10));
        v.roll = THREE.MathUtils.lerp(v.roll, (v.terrainRoll || 0) + steer * Math.min(1, Math.abs(v.speed) / 14) * 0.06, Math.min(1, dt * 10));
        for (const w of v.refs.wheels) w.rotation.x -= (v.speed * dt) / 0.4;
        for (const fw of v.refs.frontWheels) fw.rotation.y = THREE.MathUtils.lerp(fw.rotation.y, steer * 0.45, Math.min(1, dt * 12));
      } else if (v.domain === 'water') {
        v.steerAngle = THREE.MathUtils.lerp(v.steerAngle || 0, steer, Math.min(1, dt * 10));
        v.speed += throttle * v.spec.accel * boost * dt;
        v.speed *= Math.max(0, 1 - 1.45 * dt);
        v.speed = THREE.MathUtils.clamp(v.speed, -8, v.spec.maxSpeed * boost);
        v.yaw += steer * v.spec.turnRate * (0.35 + 0.65 * Math.min(1, Math.abs(v.speed) / 6)) * dt;

        const bounds = isInLianLakeXZ(v.pos.x, v.pos.z) ? LIAN_LAKE_BOUNDS : POND_BOUNDS;
        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const nx = THREE.MathUtils.clamp(v.pos.x + fx * v.speed * dt, bounds.minX + 4, bounds.maxX - 4);
        const nz = THREE.MathUtils.clamp(v.pos.z + fz * v.speed * dt, bounds.minZ + 4, bounds.maxZ - 4);
        const blocked = this.collider?.blocked(nx, WATER_Y + 0.35, nz, 1.2, 1.35);
        if (!blocked) {
          v.pos.x = nx;
          v.pos.z = nz;
        } else {
          v.speed *= -0.3;
        }
        const t = performance.now() * 0.0022;
        v.pos.y = WATER_Y + Math.sin(t + v.pos.x * 0.25) * 0.065;
        v.pitch = THREE.MathUtils.lerp(v.pitch, Math.max(0, v.speed / v.spec.maxSpeed) * 0.14, Math.min(1, dt * 6));
        v.roll = THREE.MathUtils.lerp(v.roll, -steer * Math.min(1, Math.abs(v.speed) / 10) * 0.16, Math.min(1, dt * 6));

        if (Math.abs(v.speed) > 1.5) {
          v.wakeTimer -= dt;
          if (v.wakeTimer <= 0) {
            this.pond?.addRipple(v.pos.x - fx * 2.5, v.pos.z - fz * 2.5, Math.min(1.4, Math.abs(v.speed) / 10));
            v.wakeTimer = 0.26;
          }
        }
      } else if (v.domain === 'air' || v.domain === 'space') {
        const isSpace = v.domain === 'space';
        const inZeroG = isSpace && v.pos.y > SPACE_START_Y;
        const yawRate = isControlled ? ((input.yawLeft - input.yawRight) + steer * 0.65) : 0;
        v.yaw += yawRate * v.spec.turnRate * dt;

        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);

        const fwdAcc = throttle * v.spec.accel * boost;
        const strafeAcc = isControlled ? (input.strafeRight - input.strafeLeft) * v.spec.accel * 0.55 : 0;
        const vertAcc = isControlled
          ? ascend * (isSpace ? (boost > 1 ? 140 : 75) : 24) * (v.type === 'vtol' ? 1.4 : 1.0)
          : 0;

        v.vel.x += (fx * fwdAcc + rx * strafeAcc) * dt;
        v.vel.z += (fz * fwdAcc + rz * strafeAcc) * dt;
        v.vel.y += vertAcc * dt;

        const damp = inZeroG ? 0.45 : isControlled ? 1.5 : 2.8;
        v.vel.multiplyScalar(Math.max(0, 1 - damp * dt));
        if (!isControlled && !inZeroG) v.vel.y -= 9.81 * dt;

        const maxS = v.spec.maxSpeed * boost;
        if (v.vel.length() > maxS) v.vel.setLength(maxS);

        // Realistic 3D Building & Canopy Collision Rejection below y < 48m (ZERO helicopters flying through buildings!)
        const bSpec = VEHICLE_BOUNDS[v.type] || VEHICLE_BOUNDS.heli;
        let nextX = v.pos.x + v.vel.x * dt;
        let nextY = Math.min(SPACE_STATION_Y + 450, v.pos.y + v.vel.y * dt);
        let nextZ = v.pos.z + v.vel.z * dt;

        if (this.collider && Math.min(v.pos.y, nextY) < 48) {
          const horizMove = Math.hypot(v.vel.x * dt, v.vel.z * dt);
          let airBlocked = false;
          if (horizMove > 1e-4) {
            _vRayOrig.set(v.pos.x, v.pos.y + 1.55, v.pos.z);
            _vRayDir.set(v.vel.x, 0, v.vel.z).normalize();
            const rHit = this.collider.raycastWorld(_vRayOrig, _vRayDir, horizMove + bSpec.rad, _vHit);
            if (rHit) {
              airBlocked = true;
              this.vfx?.spawnImpact(rHit.point, rHit.normal, 'metal', 1.25);
            }
          }
          if (!airBlocked && this.collider.blocked(nextX, nextY + 0.5, nextZ, 2.3, bSpec.rad * 0.72)) {
            airBlocked = true;
          }
          if (airBlocked) {
            this.airCollisionCount++;
            nextX = v.pos.x;
            nextZ = v.pos.z;
            const impactSpd = Math.hypot(v.vel.x, v.vel.z);
            v.vel.x *= -0.35;
            v.vel.z *= -0.35;
            if (impactSpd > 6) v.hp = Math.max(80, v.hp - impactSpd * 0.8);
          }
          // Ceiling clamp when ascending under overhangs/structures
          if (v.vel.y > 0) {
            const ceilY = this.collider.ceilingAt(nextX, nextZ, v.pos.y, 4.2);
            if (ceilY !== null && nextY + 2.8 > ceilY) {
              nextY = Math.max(v.pos.y, ceilY - 2.85);
              v.vel.y = 0;
            }
          }
        }

        v.pos.set(nextX, nextY, nextZ);

        const groundY = this.collider?.floorAt(v.pos.x, v.pos.z, v.pos.y + 1.2, -1.6) ?? -0.78;
        if (v.pos.y < groundY + 0.08) {
          v.pos.y = groundY + 0.08;
          if (v.vel.y < 0) v.vel.y = 0;
          v.vel.x *= 0.82;
          v.vel.z *= 0.82;
        }
        v.speed = v.vel.length();

        const targetPitch = isControlled ? (-throttle * (isSpace ? 0.42 : 0.24) + (isSpace && ascend > 0 ? 0.35 : 0)) : 0;
        const targetRoll = isControlled ? (steer * 0.28) : 0;
        v.pitch = THREE.MathUtils.lerp(v.pitch, targetPitch, Math.min(1, dt * 6));
        v.roll = THREE.MathUtils.lerp(v.roll, targetRoll, Math.min(1, dt * 6));

        for (let r = 0; r < v.refs.rotors.length; r++) {
          const spin = isControlled || v.pos.y > groundY + 0.5 ? 28 : 2.5;
          if (r === 0) v.refs.rotors[r].rotation.y += spin * dt;
          else v.refs.rotors[r].rotation.x += spin * 1.4 * dt;
        }
        const thrusterOn = isControlled && (Math.abs(throttle) > 0.1 || ascend > 0.1 || boost > 1.0);
        for (const pl of v.refs.plumes) {
          pl.visible = thrusterOn;
          if (thrusterOn) pl.scale.set(1, 0.75 + Math.random() * 0.65, 1);
        }
      }

      // Realistic Vehicle-to-Actor Kinetic Push & High-Speed Knockback (ZERO driving straight through Bots!)
      const absSpd = Math.abs(v.speed || 0);
      if (actors && absSpd > 2.0) {
        const hitR = (VEHICLE_BOUNDS[v.type]?.rad || 2.0) + 0.35;
        for (let ai = 0; ai < actors.length; ai++) {
          const a = actors[ai];
          if (!a || !a.alive || a.vehicle || a.id === v.driverId) continue;
          if (Math.abs(a.pos.y - v.pos.y) > 2.2) continue;
          const adx = a.pos.x - v.pos.x;
          const adz = a.pos.z - v.pos.z;
          const d2 = adx * adx + adz * adz;
          if (d2 > 1e-4 && d2 < hitR * hitR) {
            const d = Math.sqrt(d2);
            const nxPush = adx / d;
            const nzPush = adz / d;
            const pushAmt = Math.min(1.6, (hitR - d) + absSpd * dt * 0.9);
            const tx = a.pos.x + nxPush * pushAmt;
            const tz = a.pos.z + nzPush * pushAmt;
            if (!this.collider?.blocked(tx, a.pos.y, tz)) {
              a.pos.x = tx;
              a.pos.z = tz;
            }
            if (absSpd > 6.5) {
              const cdUntil = v.hitCooldowns.get(a.id) || 0;
              if (nowSec >= cdUntil) {
                v.hitCooldowns.set(a.id, nowSec + 0.6);
                this.knockbackCount++;
                _vPush.set(nxPush, 0.25, nzPush).normalize();
                a.avatar?.applyHitImpulse?.('chest', _vPush, a.yaw || 0, 1.9);
                const dmg = Math.min(110, Math.round(absSpd * 4.5));
                this.vfx?.spawnImpact(a.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), _vPush, 'armor', 1.1);
                onVehicleHitActor?.(v, a, dmg, _vPush.clone());
              }
            }
          }
        }
      }

      v._lastPx = v.pos.x;
      v._lastPy = v.pos.y;
      v._lastPz = v.pos.z;
      v.group.position.copy(v.pos);
      v.group.rotation.set(v.pitch, v.yaw, v.roll, 'YXZ');
    }

    // Update single shared headlight SpotLight pool (zero extra SpotLight BRDF loops across entire scene!)
    if (this.sharedHeadlight) {
      const litVeh =
        activeVehicle?.headlightsOn && activeVehicle.refs?.hasHeadlight
          ? activeVehicle
          : this.vehicles.find((x) => x.headlightsOn && x.refs?.hasHeadlight);
      if (litVeh) {
        const fx = -Math.sin(litVeh.yaw);
        const fz = -Math.cos(litVeh.yaw);
        const fwdOff = Math.abs(litVeh.refs.headlightOffsetZ || 2.3);
        this.sharedHeadlight.position.set(litVeh.pos.x + fx * fwdOff, litVeh.pos.y + 1.0, litVeh.pos.z + fz * fwdOff);
        this.sharedHeadlight.target.position.set(litVeh.pos.x + fx * 24, litVeh.pos.y + 0.3, litVeh.pos.z + fz * 24);
        this.sharedHeadlight.target.updateMatrixWorld();
        this.sharedHeadlight.intensity = 38;
      } else {
        this.sharedHeadlight.intensity = 0;
      }
    }
  }
}
