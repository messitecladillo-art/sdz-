import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  siteToWorld, WATER_Y, POND_BOUNDS, LIAN_LAKE_BOUNDS, FULLMAP_LIMIT, DANYANG_BOUNDS,
  SPACE_START_Y, SPACE_STATION_Y, isInWaterXZ, isInLianLakeXZ, isInDanyangCanalXZ, isInsideDanyangBounds,
} from '../../engine/CampusCoords.js';

/**
 * SDZGTA V5.1 陆、水、空、天 四域全图 1.4km 精雕镂空座舱 + 多座载人 + 车载 1P 重机枪/六管加特林武器站系统：
 * - 六大载具全量精雕 PBR 镂空真座舱（按材质合批保持低 Draw Call）
 * - 100% 保留载具实模 1P 渲染（v.group.visible = true），全车机鼻/舱盖与车载武器站严格避让 ±18°×[-8°,+15°] 主驾零遮挡
 * - 5 类 1P 车载武器站：12.7mm 车顶重机枪 / 舰艉双联重机枪 / M134 六管加特林(1800 RPM) / 25mm 遥控链炮 / 30mm 轨道电磁炮
 */
export const TURRET_SPECS = {
  hmg_127: {
    id: 'hmg_127',
    weaponId: 'turret_hmg_127',
    name: 'QJZ-89 · 12.7mm 车载重机枪',
    caliber: '12.7×108mm 车顶重机枪',
    rpm: 520,
    damage: 46,
    spread: 0.0055,
    adsSpread: 0.0022,
    muzzleVel: 890,
    heatPerShot: 0.036,
    coolRate: 0.28,
    overheatCoolRate: 0.44,
    spinUpSec: 0,
    rotary: false,
    twin: false,
    splashRadius: 0,
    splashDmg: 0,
    pitchKick: 0.0085,
    adsFov: 48,
  },
  twin_hmg: {
    id: 'twin_hmg',
    weaponId: 'turret_twin_hmg',
    name: '舰艉双联 12.7mm 重机枪',
    caliber: '双联 12.7mm 水上火力站',
    rpm: 660,
    damage: 40,
    spread: 0.0065,
    adsSpread: 0.0028,
    muzzleVel: 870,
    heatPerShot: 0.030,
    coolRate: 0.30,
    overheatCoolRate: 0.45,
    spinUpSec: 0,
    rotary: false,
    twin: true,
    splashRadius: 0,
    splashDmg: 0,
    pitchKick: 0.0075,
    adsFov: 50,
  },
  m134_gatling: {
    id: 'm134_gatling',
    weaponId: 'turret_m134_gatling',
    name: 'M134 · 7.62mm 六管加特林',
    caliber: '7.62×51mm · 1800 RPM 旋管火神',
    rpm: 1800,
    damage: 24,
    spread: 0.0095,
    adsSpread: 0.0042,
    muzzleVel: 860,
    heatPerShot: 0.0125,
    coolRate: 0.32,
    overheatCoolRate: 0.48,
    spinUpSec: 0.16,
    rotary: true,
    twin: false,
    splashRadius: 0,
    splashDmg: 0,
    pitchKick: 0.0042,
    adsFov: 52,
  },
  autocannon_25: {
    id: 'autocannon_25',
    weaponId: 'turret_autocannon_25',
    name: '25mm 苍穹高爆遥控链炮',
    caliber: '25×137mm 高爆微溅射链炮',
    rpm: 400,
    damage: 64,
    spread: 0.0042,
    adsSpread: 0.0018,
    muzzleVel: 920,
    heatPerShot: 0.048,
    coolRate: 0.28,
    overheatCoolRate: 0.42,
    spinUpSec: 0,
    rotary: false,
    twin: false,
    splashRadius: 2.3,
    splashDmg: 28,
    pitchKick: 0.010,
    adsFov: 44,
  },
  orbital_cannon: {
    id: 'orbital_cannon',
    weaponId: 'turret_orbital_cannon',
    name: '30mm 天梭轨道电磁脉冲炮',
    caliber: '30mm 轨道高爆旋管炮',
    rpm: 480,
    damage: 78,
    spread: 0.0036,
    adsSpread: 0.0015,
    muzzleVel: 980,
    heatPerShot: 0.042,
    coolRate: 0.32,
    overheatCoolRate: 0.46,
    spinUpSec: 0.10,
    rotary: true,
    twin: false,
    splashRadius: 2.6,
    splashDmg: 34,
    pitchKick: 0.009,
    adsFov: 42,
  },
};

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
    seats: [
      { label: '主驾', role: 'driver', hip: [-0.46, 0.72, -0.06], eye: [-0.46, 1.54, -0.02], canShoot: false },
      { label: '副驾', role: 'passenger', hip: [0.46, 0.72, -0.06], eye: [0.46, 1.54, -0.02], canShoot: true },
      { label: '左后', role: 'passenger', hip: [-0.46, 0.74, 0.96], eye: [-0.46, 1.56, 1.00], canShoot: true },
      { label: '车顶重机枪', role: 'turret', turret: 'hmg_127', mount: [0.0, 2.08, 0.42], defaultYaw: 0, hip: [0.0, 1.38, 0.68], eye: [0.0, 2.34, 0.88], canShoot: true },
    ],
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
    seats: [
      { label: '主驾', role: 'driver', hip: [-0.42, 0.44, 0.14], eye: [-0.42, 1.18, 0.20], canShoot: false },
      { label: '副驾', role: 'passenger', hip: [0.42, 0.44, 0.14], eye: [0.42, 1.18, 0.20], canShoot: true },
    ],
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
    seats: [
      { label: '舵手', role: 'driver', hip: [-0.30, 0.66, 0.28], eye: [-0.30, 1.54, 0.32], canShoot: false },
      { label: '副舵', role: 'passenger', hip: [0.34, 0.66, 0.28], eye: [0.34, 1.54, 0.32], canShoot: true },
      { label: '左舷', role: 'passenger', hip: [-0.48, 0.66, 1.42], eye: [-0.48, 1.50, 1.46], canShoot: true },
      { label: '舰艉双联重机枪', role: 'turret', turret: 'twin_hmg', mount: [0.0, 1.50, 1.56], defaultYaw: 0, hip: [0.0, 0.82, 1.84], eye: [0.0, 1.78, 1.98], canShoot: true },
    ],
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
    seats: [
      { label: '主飞', role: 'driver', hip: [-0.36, 0.90, -0.72], eye: [-0.36, 1.68, -0.78], canShoot: false },
      { label: '副飞', role: 'passenger', hip: [0.36, 0.90, -0.72], eye: [0.36, 1.68, -0.78], canShoot: true },
      { label: '左舷六管加特林', role: 'turret', turret: 'm134_gatling', mount: [-1.22, 1.30, -0.14], defaultYaw: 0.82, hip: [-1.02, 0.86, 0.14], eye: [-1.18, 1.56, 0.24], canShoot: true },
      { label: '右舷六管加特林', role: 'turret', turret: 'm134_gatling', mount: [1.22, 1.30, -0.14], defaultYaw: -0.82, hip: [1.02, 0.86, 0.14], eye: [1.18, 1.56, 0.24], canShoot: true },
    ],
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
    seats: [
      { label: '主飞', role: 'driver', hip: [0.0, 1.48, -2.55], eye: [0.0, 2.24, -2.62], canShoot: false },
      { label: '25mm 遥控链炮', role: 'turret', turret: 'autocannon_25', mount: [0.0, 2.52, -1.35], defaultYaw: 0, hip: [0.0, 1.62, -1.25], eye: [0.0, 2.78, -0.92], canShoot: true },
    ],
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
    seats: [
      { label: '指令长', role: 'driver', hip: [-0.52, 2.26, -3.55], eye: [-0.52, 3.04, -3.65], canShoot: false },
      { label: '副指令长', role: 'passenger', hip: [0.52, 2.26, -3.55], eye: [0.52, 3.04, -3.65], canShoot: true },
      { label: '左任务席', role: 'passenger', hip: [-0.58, 2.26, -2.25], eye: [-0.58, 3.04, -2.35], canShoot: true },
      { label: '30mm 轨道炮塔', role: 'turret', turret: 'orbital_cannon', mount: [0.0, 3.88, -1.96], defaultYaw: 0, hip: [0.0, 2.66, -1.65], eye: [0.0, 4.14, -1.50], canShoot: true },
    ],
  },
};

const SHARED_VEHICLE_MATS = {
  base: null,
  paint: new Map(),
  accent: new Map(),
};

function getSharedVehicleMaterials(type) {
  if (!SHARED_VEHICLE_MATS.base) {
    SHARED_VEHICLE_MATS.base = {
      darkMat: new THREE.MeshStandardMaterial({ color: 0x1a1f25, metalness: 0.62, roughness: 0.46 }),
      tpsMat: new THREE.MeshStandardMaterial({ color: 0x13161b, metalness: 0.22, roughness: 0.74 }),
      alloyMat: new THREE.MeshStandardMaterial({ color: 0x9aa6b4, metalness: 0.84, roughness: 0.24 }),
      seatMat: new THREE.MeshStandardMaterial({ color: 0x2a2623, metalness: 0.10, roughness: 0.78 }),
      tireMat: new THREE.MeshStandardMaterial({ color: 0x151719, roughness: 0.88, metalness: 0.04 }),
      glassMat: new THREE.MeshStandardMaterial({
        color: 0x9ec8dc,
        metalness: 0.22,
        roughness: 0.08,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      headMat: new THREE.MeshStandardMaterial({ color: 0xfff6dd, emissive: 0xffe8b0, emissiveIntensity: 2.8 }),
      headOffMat: new THREE.MeshStandardMaterial({ color: 0xb8b2a2, emissive: 0x383226, emissiveIntensity: 0.22, roughness: 0.24, metalness: 0.35 }),
      tailMat: new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xff1e1e, emissiveIntensity: 1.8 }),
      tailBrakeMat: new THREE.MeshStandardMaterial({ color: 0xff4538, emissive: 0xff2210, emissiveIntensity: 5.2 }),
      rotorBlurMat: new THREE.MeshBasicMaterial({ color: 0x1d2226, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }),
      plumeMat: new THREE.MeshBasicMaterial({ color: 0x4ae8ff, transparent: true, opacity: 0.82 }),
      turretFlameMat: new THREE.MeshBasicMaterial({
        color: 0xffd27a,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      turretBrassMat: new THREE.MeshStandardMaterial({ color: 0xc99c4e, metalness: 0.82, roughness: 0.28 }),
      trimVertexMat: new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, metalness: 0.42, roughness: 0.54 }),
      wheelVertexMat: new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, metalness: 0.45, roughness: 0.52 }),
    };
  }
  if (!SHARED_VEHICLE_MATS.paint.has(type)) {
    const bodyColor =
      type === 'suv' ? 0x3e483d :
      type === 'coupe' ? 0x263549 :
      type === 'boat' ? 0x3b4854 :
      type === 'heli' ? 0x2b333a :
      type === 'vtol' ? 0x4b5560 : 0xe9edf2;
    SHARED_VEHICLE_MATS.paint.set(type, new THREE.MeshStandardMaterial({
      color: bodyColor,
      metalness: type === 'coupe' ? 0.64 : type === 'shuttle' ? 0.36 : 0.38,
      roughness: type === 'coupe' ? 0.22 : type === 'shuttle' ? 0.32 : 0.44,
    }));
  }
  const accentKey = type === 'shuttle' ? 'shuttle' : 'std';
  if (!SHARED_VEHICLE_MATS.accent.has(accentKey)) {
    SHARED_VEHICLE_MATS.accent.set(accentKey, new THREE.MeshStandardMaterial({
      color: type === 'shuttle' ? 0xc96442 : 0xc8462d,
      metalness: 0.42,
      roughness: 0.36,
    }));
  }
  return {
    ...SHARED_VEHICLE_MATS.base,
    paintMat: SHARED_VEHICLE_MATS.paint.get(type),
    accentMat: SHARED_VEHICLE_MATS.accent.get(accentKey),
  };
}

function buildVehicleMesh(type) {
  const g = new THREE.Group();
  const mats = getSharedVehicleMaterials(type);
  const { paintMat, darkMat, tpsMat, alloyMat, seatMat, accentMat, tireMat, glassMat, headMat, tailMat, plumeMat } = mats;

  const refs = { wheels: [], frontWheels: [], wheelPivots: [], wheelLocals: [], rotors: [], tailRotorLocal: null, plumes: [], turrets: {}, hasHeadlight: false, headlightOffsetZ: 0, headLightMesh: null, tailLightMesh: null };
  const staticBuckets = new Map();
  const _m = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const _vPos = new THREE.Vector3();
  const _vScale = new THREE.Vector3();
  const _eul = new THREE.Euler();

  const stampVertexColor = (geo, colorObj) => {
    const count = geo.attributes.position.count;
    const arr = new Float32Array(count * 3);
    const r = colorObj.r, gCol = colorObj.g, b = colorObj.b;
    for (let i = 0; i < count; i++) {
      arr[i * 3] = r;
      arr[i * 3 + 1] = gCol;
      arr[i * 3 + 2] = b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return geo;
  };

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
    let bucketMat = mat;
    if (mat === darkMat || mat === tpsMat || mat === seatMat || mat === accentMat || mat === tireMat) {
      stampVertexColor(ng, mat.color);
      bucketMat = mats.trimVertexMat;
    }
    if (!staticBuckets.has(bucketMat)) staticBuckets.set(bucketMat, []);
    staticBuckets.get(bucketMat).push(ng);
  };

  const addSeatUnit = (x, y, z, scale = 1.0) => {
    addStatic(new THREE.BoxGeometry(0.48 * scale, 0.11 * scale, 0.48 * scale), seatMat, [x, y + 0.05 * scale, z]);
    addStatic(new THREE.BoxGeometry(0.46 * scale, 0.56 * scale, 0.10 * scale), seatMat, [x, y + 0.34 * scale, z + 0.22 * scale], [-0.14, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.24 * scale, 0.18 * scale, 0.09 * scale), seatMat, [x, y + 0.69 * scale, z + 0.26 * scale]);
    for (const bs of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.06 * scale, 0.44 * scale, 0.14 * scale), darkMat, [x + bs * 0.23 * scale, y + 0.28 * scale, z + 0.18 * scale]);
    }
  };

  const buildDetailedWheel = (wheelR, wheelW, spokes = 5) => {
    const wheelParts = [];
    const tireRaw = new THREE.CylinderGeometry(wheelR, wheelR, wheelW, 18);
    const tireGeo = tireRaw.index ? tireRaw.toNonIndexed() : tireRaw;
    if (tireGeo !== tireRaw) tireRaw.dispose();
    tireGeo.rotateZ(Math.PI / 2);
    for (const k of Object.keys(tireGeo.attributes)) if (k !== 'position' && k !== 'normal') tireGeo.deleteAttribute(k);
    if (!tireGeo.attributes.normal) tireGeo.computeVertexNormals();
    stampVertexColor(tireGeo, tireMat.color);
    wheelParts.push(tireGeo);

    const rimRaw = new THREE.CylinderGeometry(wheelR * 0.62, wheelR * 0.62, wheelW + 0.014, 14);
    const rimGeo = rimRaw.index ? rimRaw.toNonIndexed() : rimRaw;
    if (rimGeo !== rimRaw) rimRaw.dispose();
    rimGeo.rotateZ(Math.PI / 2);
    for (const k of Object.keys(rimGeo.attributes)) if (k !== 'position' && k !== 'normal') rimGeo.deleteAttribute(k);
    if (!rimGeo.attributes.normal) rimGeo.computeVertexNormals();
    stampVertexColor(rimGeo, alloyMat.color);
    wheelParts.push(rimGeo);

    for (let s = 0; s < spokes; s++) {
      const a = (s / spokes) * Math.PI * 2;
      const sgRaw = new THREE.BoxGeometry(wheelW + 0.024, wheelR * 0.56, 0.048);
      const sg = sgRaw.index ? sgRaw.toNonIndexed() : sgRaw;
      if (sg !== sgRaw) sgRaw.dispose();
      sg.rotateX(a);
      sg.translate(0, Math.cos(a) * wheelR * 0.28, Math.sin(a) * wheelR * 0.28);
      for (const k of Object.keys(sg.attributes)) if (k !== 'position' && k !== 'normal') sg.deleteAttribute(k);
      if (!sg.attributes.normal) sg.computeVertexNormals();
      stampVertexColor(sg, alloyMat.color);
      wheelParts.push(sg);
    }
    const mergedWheel = mergeGeometries(wheelParts, false);
    for (const wp of wheelParts) wp.dispose();
    mergedWheel.computeBoundingSphere();
    const wMesh = new THREE.Mesh(mergedWheel, mats.wheelVertexMat);
    wMesh.castShadow = true;
    wMesh.receiveShadow = true;
    return wMesh;
  };

  if (type === 'suv') {
    // === 猛士 CTV 4×4 战术突击车（60+ 部件镂空真座舱，主驾视线 100% 零遮挡）===
    // Underbody chassis frame, floor pan & front/rear axles
    addStatic(new THREE.BoxGeometry(1.76, 0.16, 4.46), darkMat, [0, 0.44, 0.02]);
    addStatic(new THREE.BoxGeometry(2.04, 0.08, 2.72), darkMat, [0, 0.54, 0.36]);
    for (const sz of [-1.45, 1.45]) {
      addStatic(new THREE.CylinderGeometry(0.08, 0.08, 1.98, 8), darkMat, [0, 0.44, sz], [0, 0, Math.PI / 2]);
    }
    // Sloped military engine hood (front tilts DOWN via -0.105 rad: y=1.15 at cowl -> y=1.00 at nose!)
    addStatic(new THREE.BoxGeometry(1.88, 0.48, 1.38), paintMat, [0, 0.78, -1.64]);
    addStatic(new THREE.BoxGeometry(1.82, 0.09, 1.38), paintMat, [0, 1.04, -1.64], [-0.105, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.68, 0.05, 0.44), darkMat, [0, 1.09, -1.44], [-0.105, 0, 0]); // Hood louver scoop
    // Front bullbar, slatted grille, skid plate & winch
    addStatic(new THREE.BoxGeometry(1.52, 0.36, 0.09), darkMat, [0, 0.82, -2.35]);
    for (let gi = -3; gi <= 3; gi++) {
      addStatic(new THREE.BoxGeometry(0.04, 0.32, 0.11), alloyMat, [gi * 0.19, 0.82, -2.36]);
    }
    addStatic(new THREE.BoxGeometry(2.22, 0.24, 0.24), darkMat, [0, 0.56, -2.42]);
    addStatic(new THREE.BoxGeometry(0.92, 0.08, 0.46), alloyMat, [0, 0.42, -2.26], [0.38, 0, 0]);
    addStatic(new THREE.CylinderGeometry(0.04, 0.04, 1.18, 8), darkMat, [0, 0.88, -2.46], [0, 0, Math.PI / 2]);
    for (const sx of [-0.52, 0.52]) {
      addStatic(new THREE.CylinderGeometry(0.036, 0.036, 0.40, 8), darkMat, [sx, 0.72, -2.45]);
    }
    // Flared wheel arches, side running boards & lower door panels (cabin upper side open for hollow interior!)
    for (const sx of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.14, 0.56, 2.74), paintMat, [sx * 1.03, 0.82, 0.42]); // Lower doors
      addStatic(new THREE.BoxGeometry(0.24, 0.08, 1.96), darkMat, [sx * 1.16, 0.46, 0.12]); // Armored side steps
      for (const fz of [-1.45, 1.45]) {
        addStatic(new THREE.BoxGeometry(0.28, 0.10, 0.96), darkMat, [sx * 1.06, 1.04, fz]); // Arch top
        addStatic(new THREE.BoxGeometry(0.26, 0.34, 0.10), darkMat, [sx * 1.06, 0.88, fz - 0.50], [0.32, 0, 0]);
        addStatic(new THREE.BoxGeometry(0.26, 0.34, 0.10), darkMat, [sx * 1.06, 0.88, fz + 0.50], [-0.32, 0, 0]);
      }
      // Side mirrors + snorkel on right A-pillar
      addStatic(new THREE.BoxGeometry(0.22, 0.16, 0.09), darkMat, [sx * 1.16, 1.24, -0.74]);
      addStatic(new THREE.BoxGeometry(0.14, 0.04, 0.04), darkMat, [sx * 1.04, 1.22, -0.74]);
      // Slim raked A-pillars (x=±1.02, completely outside ±31° driver cone!), B/C/D pillars
      addStatic(new THREE.BoxGeometry(0.075, 0.96, 0.085), darkMat, [sx * 1.02, 1.60, -0.66], [-0.52, 0, 0]);
      addStatic(new THREE.BoxGeometry(0.085, 0.92, 0.11), paintMat, [sx * 1.03, 1.56, 0.36]);
      addStatic(new THREE.BoxGeometry(0.095, 0.92, 0.14), paintMat, [sx * 1.03, 1.56, 1.42]);
      addStatic(new THREE.BoxGeometry(0.10, 0.92, 0.16), paintMat, [sx * 1.03, 1.56, 2.18]);
      // Door handles & side armor rub strip
      addStatic(new THREE.BoxGeometry(0.05, 0.05, 0.16), alloyMat, [sx * 1.11, 1.00, 0.18]);
      addStatic(new THREE.BoxGeometry(0.05, 0.05, 0.16), alloyMat, [sx * 1.11, 1.00, 1.18]);
      addStatic(new THREE.BoxGeometry(0.04, 0.08, 2.38), darkMat, [sx * 1.11, 0.70, 0.32]);
    }
    // Right-side desert air snorkel
    addStatic(new THREE.CylinderGeometry(0.055, 0.055, 0.92, 8), darkMat, [1.08, 1.54, -0.82], [-0.22, 0, 0]);
    // Hollow cabin interior: dashboard, center tunnel, 4 sculpted bucket seats, rear tailgate & spare wheel
    addStatic(new THREE.BoxGeometry(1.94, 0.28, 0.44), darkMat, [0, 1.00, -0.86]);
    addStatic(new THREE.BoxGeometry(0.32, 0.34, 1.72), darkMat, [0, 0.72, 0.06]);
    for (const s of VEHICLE_SPECS.suv.seats) addSeatUnit(s.hip[0], s.hip[1] - 0.12, s.hip[2], 1.0);
    // Roof panel (starts at z=-0.38, y=2.04 — far above driver +15° gaze!) + expedition rack + LED lightbar
    addStatic(new THREE.BoxGeometry(2.06, 0.09, 2.66), paintMat, [0, 2.04, 0.94]);
    for (const sx of [-0.88, 0.88]) {
      addStatic(new THREE.CylinderGeometry(0.03, 0.03, 2.48, 8), darkMat, [sx, 2.16, 0.98], [Math.PI / 2, 0, 0]);
    }
    for (const rz of [-0.15, 0.65, 1.45, 2.12]) {
      addStatic(new THREE.CylinderGeometry(0.026, 0.026, 1.76, 8), darkMat, [0, 2.16, rz], [0, 0, Math.PI / 2]);
    }
    addStatic(new THREE.BoxGeometry(1.32, 0.08, 0.09), darkMat, [0, 2.16, -0.32]);
    addStatic(new THREE.BoxGeometry(1.22, 0.05, 0.04), headMat, [0, 2.16, -0.37]);
    // Rear tailgate, bumper, spare tire & twin exhausts
    addStatic(new THREE.BoxGeometry(2.06, 0.64, 0.14), paintMat, [0, 0.84, 2.24]);
    addStatic(new THREE.BoxGeometry(2.16, 0.22, 0.22), darkMat, [0, 0.54, 2.34]);
    addStatic(new THREE.CylinderGeometry(0.41, 0.41, 0.26, 16), tireMat, [0, 1.24, 2.42], [Math.PI / 2, 0, 0]);
    addStatic(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 12), alloyMat, [0, 1.24, 2.42], [Math.PI / 2, 0, 0]);
    for (const sx of [-0.74, 0.74]) {
      addStatic(new THREE.BoxGeometry(0.32, 0.15, 0.08), headMat, [sx, 0.90, -2.35]);
      addStatic(new THREE.BoxGeometry(0.22, 0.26, 0.08), tailMat, [sx * 1.18, 0.96, 2.32]);
      addStatic(new THREE.CylinderGeometry(0.05, 0.05, 0.30, 8), alloyMat, [sx * 0.82, 0.42, 2.36], [Math.PI / 2, 0, 0]);
    }
    // Panoramic crystal-clear windshield & side/rear windows (glassMat: opacity 0.16, depthWrite false)
    addStatic(new THREE.BoxGeometry(1.94, 0.88, 0.03), glassMat, [0, 1.56, -0.66], [-0.52, 0, 0]);
    addStatic(new THREE.BoxGeometry(1.88, 0.78, 0.03), glassMat, [0, 1.56, 2.22]);
    refs.hasHeadlight = true;
    refs.headlightOffsetZ = -2.42;

    for (const [sx, sz, isFront] of [[-1, -1.45, true], [1, -1.45, true], [-1, 1.45, false], [1, 1.45, false]]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * 1.06, 0.44, sz);
      const wheel = buildDetailedWheel(0.44, 0.30, 5);
      pivot.add(wheel);
      g.add(pivot);
      refs.wheels.push(wheel);
      refs.wheelPivots.push(pivot);
      refs.wheelLocals.push({ x: pivot.position.x, y: pivot.position.y, z: pivot.position.z, r: 0.44 });
      if (isFront) refs.frontWheels.push(pivot);
    }
  } else if (type === 'coupe') {
    // === 猎影 GT 高速巡逻轿跑（54+ 部件流线跑车镂空座舱，主驾视线 100% 零遮挡）===
    addStatic(new THREE.BoxGeometry(1.88, 0.12, 4.32), darkMat, [0, 0.32, 0.0]);
    addStatic(new THREE.BoxGeometry(1.82, 0.07, 1.86), darkMat, [0, 0.38, 0.18]); // Cabin floor
    // Sleek low front hood sloping DOWNWARD via -0.145 rad from y=0.79 at cowl down to y=0.58 at nose
    addStatic(new THREE.BoxGeometry(1.86, 0.30, 1.46), paintMat, [0, 0.52, -1.52]);
    addStatic(new THREE.BoxGeometry(1.76, 0.07, 1.46), paintMat, [0, 0.66, -1.52], [-0.145, 0, 0]);
    addStatic(new THREE.BoxGeometry(1.94, 0.06, 0.34), darkMat, [0, 0.24, -2.18]); // Front carbon splitter
    addStatic(new THREE.BoxGeometry(1.42, 0.18, 0.10), darkMat, [0, 0.44, -2.26]); // Lower intake grille
    // Sculpted side doors, skirts, flared fenders & aero mirrors
    for (const sx of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.14, 0.44, 2.02), paintMat, [sx * 0.94, 0.60, 0.12]);
      addStatic(new THREE.BoxGeometry(0.18, 0.07, 2.18), darkMat, [sx * 0.98, 0.28, 0.04]); // Carbon side skirts
      addStatic(new THREE.BoxGeometry(0.24, 0.34, 0.94), paintMat, [sx * 0.94, 0.66, -1.42]); // Front fender
      addStatic(new THREE.BoxGeometry(0.28, 0.40, 1.08), paintMat, [sx * 0.96, 0.72, 1.42]);  // Wide rear haunch
      addStatic(new THREE.BoxGeometry(0.20, 0.11, 0.10), paintMat, [sx * 1.06, 0.92, -0.58]); // Aero mirror
      // Slim swept A-pillars (x=±0.90, outside ±27° driver cone!) & fastback C-pillars
      addStatic(new THREE.BoxGeometry(0.06, 0.78, 0.07), darkMat, [sx * 0.90, 1.15, -0.38], [-0.88, 0, 0]);
      addStatic(new THREE.BoxGeometry(0.09, 0.74, 0.12), paintMat, [sx * 0.88, 1.16, 1.16], [0.76, 0, 0]);
    }
    // Hollow cabin interior: dashboard, center tunnel & 2 racing bucket seats
    addStatic(new THREE.BoxGeometry(1.76, 0.24, 0.38), darkMat, [0, 0.72, -0.66]);
    addStatic(new THREE.BoxGeometry(0.28, 0.28, 1.48), darkMat, [0, 0.56, 0.08]);
    for (const s of VEHICLE_SPECS.coupe.seats) addSeatUnit(s.hip[0], s.hip[1] - 0.10, s.hip[2], 0.96);
    // Low-drag roof panel behind z=-0.04 (above +15° driver gaze!), rear deck, GT wing & diffuser
    addStatic(new THREE.BoxGeometry(1.66, 0.07, 1.18), paintMat, [0, 1.46, 0.55]);
    addStatic(new THREE.BoxGeometry(1.86, 0.44, 1.10), paintMat, [0, 0.74, 1.68]);
    addStatic(new THREE.BoxGeometry(1.88, 0.05, 0.28), darkMat, [0, 1.24, 2.08], [0.08, 0, 0]); // GT Rear Wing
    for (const sx of [-0.94, 0.94]) {
      addStatic(new THREE.BoxGeometry(0.04, 0.18, 0.34), accentMat, [sx, 1.24, 2.08]); // Wing endplates
    }
    for (const sx of [-0.52, 0.52]) {
      addStatic(new THREE.BoxGeometry(0.05, 0.32, 0.14), darkMat, [sx, 1.08, 2.04], [0.16, 0, 0]); // Wing pylons
    }
    addStatic(new THREE.BoxGeometry(1.64, 0.20, 0.22), darkMat, [0, 0.36, 2.22]); // Rear diffuser
    for (const ex of [-0.62, -0.46, 0.46, 0.62]) {
      addStatic(new THREE.CylinderGeometry(0.048, 0.048, 0.24, 8), alloyMat, [ex, 0.38, 2.28], [Math.PI / 2, 0, 0]);
    }
    for (const sx of [-0.72, 0.72]) {
      addStatic(new THREE.BoxGeometry(0.36, 0.09, 0.08), headMat, [sx, 0.66, -2.24]);
      addStatic(new THREE.BoxGeometry(0.46, 0.08, 0.08), tailMat, [sx, 0.84, 2.24]);
    }
    // Crystal-clear raked coupe windshield & rear fastback glass
    addStatic(new THREE.BoxGeometry(1.70, 0.86, 0.025), glassMat, [0, 1.15, -0.38], [-0.88, 0, 0]);
    addStatic(new THREE.BoxGeometry(1.62, 0.80, 0.025), glassMat, [0, 1.18, 1.28], [0.82, 0, 0]);
    refs.hasHeadlight = true;
    refs.headlightOffsetZ = -2.30;

    for (const [sx, sz, isFront] of [[-1, -1.42, true], [1, -1.42, true], [-1, 1.42, false], [1, 1.42, false]]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * 0.96, 0.36, sz);
      const wheel = buildDetailedWheel(0.36, 0.26, 6);
      pivot.add(wheel);
      g.add(pivot);
      refs.wheels.push(wheel);
      refs.wheelPivots.push(pivot);
      refs.wheelLocals.push({ x: pivot.position.x, y: pivot.position.y, z: pivot.position.z, r: 0.36 });
      if (isFront) refs.frontWheels.push(pivot);
    }
  } else if (type === 'boat') {
    // === 蛟龙 RIB 战术高速快艇（48+ 部件开放甲板四座快艇，360° 全景视野）===
    // Deep-V chine fiberglass hull & open non-slip deck
    addStatic(new THREE.BoxGeometry(1.96, 0.36, 5.20), paintMat, [0, 0.16, 0.10]);
    addStatic(new THREE.ConeGeometry(1.06, 2.05, 4), paintMat, [0, 0.24, -3.38], [-Math.PI / 2, 0, Math.PI / 4], [1.22, 1.0, 0.42]);
    addStatic(new THREE.BoxGeometry(1.76, 0.08, 4.76), seatMat, [0, 0.38, 0.18]); // Anti-slip deck floor
    // Multi-segment heavy inflatable hypalon collar tubes + curved bow tube + rub strakes
    for (const sx of [-1, 1]) {
      addStatic(new THREE.CylinderGeometry(0.28, 0.28, 4.90, 12), darkMat, [sx * 1.16, 0.44, 0.18], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.26, 0.28, 1.65, 10), darkMat, [sx * 0.72, 0.45, -2.86], [Math.PI / 2, 0, sx * 0.52]);
      addStatic(new THREE.ConeGeometry(0.28, 0.62, 10), darkMat, [sx * 1.16, 0.44, 2.94], [Math.PI / 2, 0, 0]);
      // Side grab handles & metallic D-rings
      for (const rz of [-1.8, -0.6, 0.6, 1.8]) {
        addStatic(new THREE.BoxGeometry(0.08, 0.07, 0.28), alloyMat, [sx * 1.44, 0.56, rz]);
      }
    }
    addStatic(new THREE.SphereGeometry(0.28, 10, 8), darkMat, [0, 0.46, -3.52], [0, 0, 0], [1.42, 0.88, 1.20]);
    // Bow anchor locker, tactical bollard & LED searchlight (low: top y=0.72, well below helmsman gaze!)
    addStatic(new THREE.BoxGeometry(1.22, 0.24, 0.92), paintMat, [0, 0.48, -2.55]);
    addStatic(new THREE.BoxGeometry(0.26, 0.10, 0.16), headMat, [0, 0.64, -2.96]);
    // Center helm console (top y=1.04) + curved glass windscreen + stainless grab rail
    addStatic(new THREE.BoxGeometry(1.16, 0.64, 0.68), darkMat, [0, 0.70, -0.48]);
    addStatic(new THREE.BoxGeometry(1.10, 0.10, 0.36), paintMat, [0, 1.00, -0.52], [-0.28, 0, 0]);
    addStatic(new THREE.BoxGeometry(1.08, 0.44, 0.03), glassMat, [0, 1.28, -0.66], [-0.42, 0, 0]);
    for (const sx of [-0.66, 0.66]) {
      addStatic(new THREE.CylinderGeometry(0.022, 0.022, 0.48, 8), alloyMat, [sx, 1.24, -0.62], [-0.42, 0, 0]);
    }
    // 4 Shock-mitigating tactical jockey seats
    for (const s of VEHICLE_SPECS.boat.seats) addSeatUnit(s.hip[0], s.hip[1] - 0.16, s.hip[2], 0.90);
    // Rear stainless A-frame radar arch (behind seats at z=2.12 — zero forward obstruction!)
    for (const sx of [-0.94, 0.94]) {
      addStatic(new THREE.CylinderGeometry(0.042, 0.048, 1.62, 8), alloyMat, [sx, 1.24, 2.12], [-0.18, 0, sx * 0.12]);
    }
    addStatic(new THREE.CylinderGeometry(0.042, 0.042, 1.66, 8), alloyMat, [0, 2.02, 2.26], [0, 0, Math.PI / 2]);
    addStatic(new THREE.CylinderGeometry(0.26, 0.28, 0.14, 12), paintMat, [0, 2.14, 2.26]); // Marine radar dome
    addStatic(new THREE.BoxGeometry(0.14, 0.08, 0.10), tailMat, [-0.62, 2.08, 2.26]);
    addStatic(new THREE.BoxGeometry(0.14, 0.08, 0.10), headMat, [0.62, 2.08, 2.26]);
    // Twin V6 250HP tactical outboard motors with lower units & propellers
    for (const sx of [-0.42, 0.42]) {
      addStatic(new THREE.BoxGeometry(0.38, 0.62, 0.52), darkMat, [sx, 0.72, 2.94]);
      addStatic(new THREE.BoxGeometry(0.16, 0.56, 0.28), darkMat, [sx, 0.24, 2.96]);
      addStatic(new THREE.CylinderGeometry(0.06, 0.10, 0.24, 8), alloyMat, [sx, 0.06, 3.10], [Math.PI / 2, 0, 0]);
    }
    refs.hasHeadlight = true;
    refs.headlightOffsetZ = -2.96;
  } else if (type === 'heli') {
    // === 蜂鸟 MH-6 轻型战术直升机（56+ 部件开放气泡玻璃座舱 + 两侧外挂长凳射位）===
    // Hollow cockpit floor, lower avionics chin & rear bulkhead (top of chin <= y=1.02 — zero pilot view block!)
    addStatic(new THREE.BoxGeometry(1.56, 0.16, 2.26), darkMat, [0, 0.62, -0.45]);
    addStatic(new THREE.BoxGeometry(1.24, 0.34, 0.88), paintMat, [0, 0.78, -1.72], [0.22, 0, 0]);
    addStatic(new THREE.BoxGeometry(1.54, 1.56, 0.26), paintMat, [0, 1.44, 0.48]); // Rear cabin firewall
    addStatic(new THREE.BoxGeometry(1.42, 1.24, 1.22), paintMat, [0, 1.56, 1.18]); // Engine bay core
    // Upper roof & turbine intake cowling (starts at z=-0.52, y=2.24 — cleanly behind/above pilot eye!)
    addStatic(new THREE.BoxGeometry(1.54, 0.22, 2.05), paintMat, [0, 2.24, 0.48]);
    addStatic(new THREE.CylinderGeometry(0.36, 0.42, 1.42, 12), darkMat, [0, 2.48, 0.72], [Math.PI / 2, 0, 0]);
    addStatic(new THREE.CylinderGeometry(0.22, 0.26, 0.48, 10), alloyMat, [0, 2.46, 1.54], [Math.PI / 2, 0, 0]); // Exhaust
    // Pilot cockpit seats + dual avionics pedestal
    addSeatUnit(-0.36, 0.76, -0.72, 0.90);
    addSeatUnit(0.36, 0.76, -0.72, 0.90);
    addStatic(new THREE.BoxGeometry(0.30, 0.38, 0.68), darkMat, [0, 0.90, -1.16]);
    // Panoramic MH-6 glass bubble canopy (glassMat: opacity 0.16, depthWrite false — ZERO center post!)
    addStatic(new THREE.SphereGeometry(1.16, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), glassMat, [0, 1.34, -0.96], [0, 0, 0], [0.76, 0.82, 1.16]);
    // Side cabin edge pillars behind pilot eye + iconic MH-6 external tactical troop benches & foot rails!
    for (const sx of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.08, 1.54, 0.10), darkMat, [sx * 0.80, 1.44, -0.34]);
      addStatic(new THREE.BoxGeometry(0.56, 0.08, 1.48), seatMat, [sx * 1.14, 0.78, 0.12]); // External bench seat
      addStatic(new THREE.BoxGeometry(0.06, 0.46, 1.38), darkMat, [sx * 0.86, 1.04, 0.12]); // Bench backrest
      addStatic(new THREE.CylinderGeometry(0.025, 0.025, 1.32, 8), alloyMat, [sx * 1.36, 0.44, 0.12], [Math.PI / 2, 0, 0]);
      // Heavy landing skids + angled shock struts
      addStatic(new THREE.CylinderGeometry(0.055, 0.055, 3.65, 8), darkMat, [sx * 1.04, 0.12, -0.05], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.045, 0.045, 0.68, 8), darkMat, [sx * 0.86, 0.36, -0.85], [0, 0, sx * 0.46]);
      addStatic(new THREE.CylinderGeometry(0.045, 0.045, 0.68, 8), darkMat, [sx * 0.86, 0.36, 0.85], [0, 0, sx * 0.46]);
      // Stub weapon pylons + 7-tube Hydra rocket pods
      addStatic(new THREE.BoxGeometry(0.54, 0.08, 0.36), darkMat, [sx * 1.02, 1.14, -0.58]);
      addStatic(new THREE.CylinderGeometry(0.17, 0.17, 1.24, 12), darkMat, [sx * 1.34, 1.14, -0.62], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 10), accentMat, [sx * 1.34, 1.14, -1.25], [Math.PI / 2, 0, 0]);
    }
    // Chin FLIR optical turret + landing spotlight
    addStatic(new THREE.SphereGeometry(0.18, 12, 10), darkMat, [0, 0.48, -1.96]);
    addStatic(new THREE.BoxGeometry(0.16, 0.10, 0.06), headMat, [0, 0.66, -2.14]);
    // Tapered tail boom, horizontal stabilizer, vertical tail fin & tail guard
    addStatic(new THREE.CylinderGeometry(0.12, 0.30, 4.45, 10), paintMat, [0, 1.66, 3.65], [Math.PI / 2, 0, 0]);
    addStatic(new THREE.BoxGeometry(1.72, 0.07, 0.42), paintMat, [0, 1.66, 4.95]);
    addStatic(new THREE.BoxGeometry(0.10, 1.48, 0.68), paintMat, [0, 2.02, 5.68], [-0.18, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.12, 0.16, 0.12), tailMat, [0, 2.74, 5.82]);
    // Rotor mast + swashplate
    addStatic(new THREE.CylinderGeometry(0.10, 0.15, 0.72, 10), alloyMat, [0, 2.86, 0.15]);
    addStatic(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 12), darkMat, [0, 3.04, 0.15]);

    const mainRotor = new THREE.Group();
    mainRotor.position.set(0, 3.24, 0.15);
    const bladeGeos = [];
    for (let i = 0; i < 4; i++) {
      const bg = new THREE.BoxGeometry(8.2, 0.04, 0.24).toNonIndexed();
      bg.rotateY((i * Math.PI) / 4);
      bladeGeos.push(bg);
    }
    const mergedBlades = mergeGeometries(bladeGeos, false);
    for (const bg of bladeGeos) bg.dispose();
    mainRotor.add(new THREE.Mesh(mergedBlades, darkMat));
    const blurDisc = new THREE.Mesh(
      new THREE.CircleGeometry(4.1, 24),
      mats.rotorBlurMat
    );
    blurDisc.rotation.x = -Math.PI / 2;
    mainRotor.add(blurDisc);
    g.add(mainRotor);
    refs.rotors.push(mainRotor);

    const tailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.48, 0.14), darkMat);
    tailRotor.position.set(0.22, 2.08, 5.76);
    g.add(tailRotor);
    refs.rotors.push(tailRotor);
    refs.tailRotorLocal = { x: 0.22, y: 2.08, z: 5.76, r: 0.92 };
    refs.hasHeadlight = true;
    refs.headlightOffsetZ = -2.14;
  } else if (type === 'vtol') {
    // === 苍穹 VTOL 垂直起降战机（52+ 部件串列气泡座舱，主飞视线高置零遮挡）===
    // Lower stealth fuselage spine & chined forward nose (sloping downward below y=1.70 -> 1.36!)
    addStatic(new THREE.BoxGeometry(1.76, 0.88, 7.60), paintMat, [0, 1.18, 0.65]);
    addStatic(new THREE.ConeGeometry(0.86, 3.65, 8), paintMat, [0, 1.38, -5.05], [-Math.PI / 2 + 0.06, Math.PI / 8, 0], [1.02, 1.0, 0.72]);
    // Open tandem cockpit tub (walls below shoulder, open overhead!) + 2 ejection seats + HUD glareshield
    for (const sx of [-0.62, 0.62]) {
      addStatic(new THREE.BoxGeometry(0.14, 0.56, 2.86), darkMat, [sx, 1.68, -1.96]);
    }
    addStatic(new THREE.BoxGeometry(1.16, 0.14, 2.86), darkMat, [0, 1.34, -1.96]);
    addStatic(new THREE.BoxGeometry(1.12, 0.24, 0.54), darkMat, [0, 1.66, -3.26]); // Low glare shield (y<=1.78, well below eye y=2.24!)
    addSeatUnit(0, 1.44, -2.55, 0.88);
    addSeatUnit(0, 1.58, -1.25, 0.88);
    // Crystal-clear teardrop bubble canopy (glassMat: opacity 0.16, depthWrite false)
    addStatic(new THREE.SphereGeometry(0.76, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), glassMat, [0, 1.88, -1.92], [0, 0, 0], [0.92, 0.86, 2.45]);
    // Dorsal lift-fan bay behind cockpit + chined side intakes + swept delta wings + wingtip rails
    addStatic(new THREE.CylinderGeometry(0.68, 0.68, 0.12, 14), darkMat, [0, 1.66, 0.25]);
    addStatic(new THREE.BoxGeometry(8.80, 0.18, 3.10), paintMat, [0, 1.18, 1.05]);
    addStatic(new THREE.BoxGeometry(6.20, 0.14, 1.45), paintMat, [0, 1.18, -0.75]); // Strake extensions
    for (const sx of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.66, 0.74, 3.40), darkMat, [sx * 1.16, 1.16, -0.35]); // Side air intakes
      addStatic(new THREE.BoxGeometry(0.18, 0.22, 1.55), accentMat, [sx * 4.42, 1.18, 1.35]); // Wingtip missile rails
      addStatic(new THREE.CylinderGeometry(0.14, 0.14, 1.65, 10), darkMat, [sx * 2.55, 0.92, 0.85], [Math.PI / 2, 0, 0]); // Underwing pods
      // Twin canted V-tails + horizontal tailplanes
      addStatic(new THREE.BoxGeometry(0.16, 2.05, 1.72), paintMat, [sx * 1.72, 2.22, 3.55], [-0.18, 0, -sx * 0.26]);
      addStatic(new THREE.BoxGeometry(2.15, 0.12, 1.15), paintMat, [sx * 2.18, 1.18, 3.88]);
      // Twin vectored exhaust nozzles + plasma plumes
      addStatic(new THREE.CylinderGeometry(0.42, 0.54, 1.18, 12), darkMat, [sx * 0.68, 1.24, 4.82], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.36, 0.44, 0.26, 12), alloyMat, [sx * 0.68, 1.24, 5.42], [Math.PI / 2, 0, 0]);
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.44, 4.4, 10), plumeMat);
      plume.rotation.x = Math.PI / 2;
      plume.position.set(sx * 0.68, 1.24, 7.55);
      plume.visible = false;
      g.add(plume);
      refs.plumes.push(plume);
    }
    // Tricycle landing gear struts & wheels + belly tactical searchlight lens
    addStatic(new THREE.BoxGeometry(0.18, 0.10, 0.08), headMat, [0, 0.72, -3.65]);
    for (const [gx, gz] of [[0, -3.6], [-1.45, 1.45], [1.45, 1.45]]) {
      addStatic(new THREE.CylinderGeometry(0.07, 0.07, 0.72, 8), alloyMat, [gx, 0.48, gz]);
      addStatic(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 12), tireMat, [gx, 0.24, gz], [0, 0, Math.PI / 2]);
    }
    refs.hasHeadlight = true;
    refs.headlightOffsetZ = -3.65;
  } else if (type === 'shuttle') {
    // === 天梭 SSTO 空天轨道穿梭机（62+ 部件阶梯全景空天驾驶舱，100% 根治原版圆柱/黑锥挡视野！）===
    // Lower fuselage & black RCC thermal protection system (TPS) belly
    addStatic(new THREE.BoxGeometry(3.40, 0.34, 13.60), tpsMat, [0, 0.92, 0.20]);
    addStatic(new THREE.BoxGeometry(3.16, 1.62, 10.60), paintMat, [0, 1.88, 1.55]); // Aft & payload hull
    // Drooped forward nose & RCC thermal nosecap (strictly sloping DOWNWARD from y=2.36 at z=-4.55 -> y=1.64 at z=-8.6!)
    addStatic(new THREE.BoxGeometry(2.86, 1.26, 2.20), paintMat, [0, 1.64, -5.05], [0.16, 0, 0]);
    addStatic(new THREE.BoxGeometry(2.14, 0.94, 2.00), paintMat, [0, 1.42, -6.92], [0.18, 0, 0]);
    addStatic(new THREE.SphereGeometry(0.88, 14, 10), tpsMat, [0, 1.24, -8.08], [0, 0, 0], [1.05, 0.62, 1.18]);
    // Stepped panoramic upper flight deck (open hollow interior around seats 0..3 at eye y=3.04, z=-3.65/-2.35!)
    addStatic(new THREE.BoxGeometry(2.86, 0.14, 3.45), darkMat, [0, 2.12, -3.05]); // Flight deck floor
    addStatic(new THREE.BoxGeometry(2.74, 0.38, 0.72), darkMat, [0, 2.34, -4.46]); // Forward instrument glareshield (y<=2.53 << eye 3.04!)
    addStatic(new THREE.BoxGeometry(0.32, 0.34, 2.40), darkMat, [0, 2.32, -3.05]); // Center avionics console
    // Upper crown & spine starting behind z=-3.72 at y=3.58 (strictly ABOVE +15° pilot gaze!)
    addStatic(new THREE.BoxGeometry(2.68, 0.24, 3.25), paintMat, [0, 3.60, -2.02]);
    addStatic(new THREE.BoxGeometry(2.96, 0.88, 6.90), paintMat, [0, 3.12, 3.05]); // Dorsal payload bay spine
    for (const sx of [-1, 1]) {
      // Lower flight deck cheek walls (below shoulder) + wide outer corner posts (x=±1.48 -> >47° clear of pilot cone!)
      addStatic(new THREE.BoxGeometry(0.18, 0.62, 3.35), paintMat, [sx * 1.46, 2.46, -2.98]);
      addStatic(new THREE.BoxGeometry(0.14, 1.06, 0.18), darkMat, [sx * 1.44, 3.08, -4.16], [-0.42, 0, 0]);
      addStatic(new THREE.BoxGeometry(0.20, 1.12, 0.24), paintMat, [sx * 1.46, 3.10, -1.52]);
      // Payload bay door hinges & radiator accent stripes
      addStatic(new THREE.BoxGeometry(0.08, 0.12, 6.40), accentMat, [sx * 1.50, 2.86, 3.05]);
      addStatic(new THREE.BoxGeometry(0.44, 0.24, 0.56), darkMat, [sx * 1.12, 1.56, -7.25]); // Forward RCS thruster pods
      // Double-delta swept wings with black RCC thermal leading edges & elevons
      addStatic(new THREE.BoxGeometry(4.65, 0.24, 5.85), paintMat, [sx * 3.85, 1.24, 2.85]);
      addStatic(new THREE.BoxGeometry(2.85, 0.22, 3.25), paintMat, [sx * 2.75, 1.22, -0.75]);
      addStatic(new THREE.BoxGeometry(4.80, 0.28, 0.58), tpsMat, [sx * 3.85, 1.24, 0.18], [0, -sx * 0.54, 0]);
      addStatic(new THREE.BoxGeometry(3.80, 0.14, 0.72), darkMat, [sx * 3.82, 1.22, 5.95]); // Elevons
      // Wingtip vertical winglets & OMS orbital maneuvering pods
      addStatic(new THREE.BoxGeometry(0.18, 1.38, 1.65), paintMat, [sx * 6.18, 1.88, 4.92], [-0.22, 0, -sx * 0.16]);
      addStatic(new THREE.CylinderGeometry(0.54, 0.68, 2.65, 12), paintMat, [sx * 1.38, 2.78, 5.65], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.28, 0.36, 0.68, 10), darkMat, [sx * 1.38, 2.78, 7.18], [Math.PI / 2, 0, 0]);
    }
    // 4 Crew Mission Seats visibly arranged in the panoramic flight deck!
    for (const s of VEHICLE_SPECS.shuttle.seats) addSeatUnit(s.hip[0], s.hip[1] - 0.12, s.hip[2], 0.94);
    // Panoramic wrap-around flight-deck glass (ZERO opaque mullions in ±18° pilot cone!)
    addStatic(new THREE.BoxGeometry(2.74, 1.06, 0.04), glassMat, [0, 3.04, -4.16], [-0.46, 0, 0]);
    for (const sx of [-1.44, 1.44]) {
      addStatic(new THREE.BoxGeometry(0.04, 0.92, 2.45), glassMat, [sx, 3.10, -2.86]);
    }
    // Tall swept vertical tail stabilizer + rudder
    addStatic(new THREE.BoxGeometry(0.28, 3.95, 2.95), paintMat, [0, 4.78, 5.38], [-0.30, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.32, 3.85, 0.42), accentMat, [0, 4.78, 4.18], [-0.30, 0, 0]);
    // 3 RS-25 Main Engine Bell Nozzles + High-Thrust Plasma Plumes
    const mainNozzles = [[0, 2.18, 7.25], [-0.95, 1.48, 7.25], [0.95, 1.48, 7.25]];
    for (const [nx, ny, nz] of mainNozzles) {
      addStatic(new THREE.CylinderGeometry(0.38, 0.66, 1.32, 14), darkMat, [nx, ny, nz], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.62, 0.68, 0.18, 14), alloyMat, [nx, ny, nz + 0.64], [Math.PI / 2, 0, 0]);
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.62, 6.4, 12), plumeMat);
      plume.rotation.x = Math.PI / 2;
      plume.position.set(nx, ny, nz + 3.85);
      plume.visible = false;
      g.add(plume);
      refs.plumes.push(plume);
    }
    // Heavy spaceplane tricycle landing gear bogies + nose belly landing spotlight
    addStatic(new THREE.BoxGeometry(0.24, 0.10, 0.10), headMat, [0, 0.84, -6.80]);
    for (const [gx, gz] of [[0, -5.6], [-2.4, 2.8], [2.4, 2.8]]) {
      addStatic(new THREE.CylinderGeometry(0.11, 0.11, 0.78, 8), alloyMat, [gx, 0.56, gz]);
      addStatic(new THREE.CylinderGeometry(0.32, 0.32, 0.34, 12), tireMat, [gx, 0.32, gz], [0, 0, Math.PI / 2]);
    }
    refs.hasHeadlight = true;
    refs.headlightOffsetZ = -6.80;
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
    mesh.userData.isGlass = Boolean(mat.transparent);
    if (mat === headMat) {
      refs.headLightMesh = mesh;
      mesh.material = mats.headOffMat;
    } else if (mat === tailMat) {
      refs.tailLightMesh = mesh;
    }
    g.add(mesh);
  }

  // V5.2 Articulated 1P Heavy Turret & 6-Barrel M134 Gatling Weapon Stations (shared materials + single culled flame mesh!)
  const specDef = VEHICLE_SPECS[type];
  if (specDef?.seats) {
    const flameMat = mats.turretFlameMat;
    const brassMat = mats.turretBrassMat;
    const buildMergedParts = (parts, mat, useVertexColors = false) => {
      const geos = [];
      for (const [geo, pos, rot, colorObj] of parts) {
        const baked = geo.index ? geo.toNonIndexed() : geo;
        _vPos.set(pos[0], pos[1], pos[2]);
        _eul.set(rot ? rot[0] : 0, rot ? rot[1] : 0, rot ? rot[2] : 0, 'YXZ');
        _q.setFromEuler(_eul);
        _vScale.set(1, 1, 1);
        _m.compose(_vPos, _q, _vScale);
        baked.applyMatrix4(_m);
        if (!baked.attributes.normal) baked.computeVertexNormals();
        if (baked.attributes.uv) baked.deleteAttribute('uv');
        if (useVertexColors) stampVertexColor(baked, colorObj || darkMat.color);
        geos.push(baked);
        if (baked !== geo) geo.dispose();
      }
      const merged = mergeGeometries(geos, false);
      for (const gg of geos) gg.dispose();
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      return mesh;
    };

    specDef.seats.forEach((s, seatIdx) => {
      if (!s.turret || !s.mount) return;
      const tSpec = TURRET_SPECS[s.turret];
      if (!tSpec) return;

      const mountRoot = new THREE.Group();
      mountRoot.position.set(s.mount[0], s.mount[1], s.mount[2]);
      const yawPivot = new THREE.Group();
      yawPivot.rotation.y = s.defaultYaw || 0;
      const pitchPivot = new THREE.Group();
      pitchPivot.position.set(0, 0.16, 0);
      const recoilGroup = new THREE.Group();
      const barrelGroup = new THREE.Group();

      // 1. Turret Ring / Pintle Pedestal on yawPivot
      const cradleParts = [
        [new THREE.CylinderGeometry(0.30, 0.34, 0.08, 14), [0, -0.02, 0]],
        [new THREE.CylinderGeometry(0.065, 0.075, 0.24, 10), [0, 0.09, 0]],
        [new THREE.BoxGeometry(0.18, 0.06, 0.16), [0, 0.18, 0]],
      ];
      yawPivot.add(buildMergedParts(cradleParts, darkMat));

      // 2. Receiver + Side Ammo Drum + Split Open-Sight Gun Shield + Rear Sight Cradle on recoilGroup
      const bodyParts = [
        // Heavy machined receiver & spade grip housing
        [new THREE.BoxGeometry(0.17, 0.16, 0.56), [0, 0, 0.02]],
        [new THREE.BoxGeometry(0.13, 0.12, 0.22), [0, -0.02, 0.34]], // Rear spade grip cradle
        [new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), [-0.095, -0.01, 0.42]], // Left spade grip
        [new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), [0.095, -0.01, 0.42]], // Right spade grip
        // Side ammo drum / linked-belt feed box
        [new THREE.BoxGeometry(0.15, 0.18, 0.24), [-0.18, -0.04, 0.06]],
        [new THREE.BoxGeometry(0.09, 0.06, 0.16), [-0.11, 0.02, 0.06], [0, 0, -0.35]],
        // Sleek low-profile armored cheek wings (panoramic battlefield peripheral view + crystal-clear 1P sightline!)
        [new THREE.BoxGeometry(0.11, 0.17, 0.028), [-0.25, 0.02, -0.18], [0, 0.26, 0]],
        [new THREE.BoxGeometry(0.11, 0.17, 0.028), [0.25, 0.02, -0.18], [0, -0.26, 0]],
        // Compact anti-aircraft iron ring sight posts framing the barrel cleanly below the etched brass HUD reticle
        [new THREE.BoxGeometry(0.014, 0.09, 0.014), [-0.068, 0.115, 0.08]],
        [new THREE.BoxGeometry(0.014, 0.09, 0.014), [0.068, 0.115, 0.08]],
        [new THREE.BoxGeometry(0.15, 0.014, 0.014), [0, 0.078, 0.08]],
        // Brass ammo feed belt & top iron sight rail merged via vertex color (zero extra Draw Call!)
        [new THREE.BoxGeometry(0.06, 0.024, 0.14), [-0.12, 0.055, 0.06], [0, 0, -0.22], brassMat.color],
        [new THREE.BoxGeometry(0.14, 0.014, 0.014), [0, 0.158, 0.08], null, brassMat.color],
      ];
      recoilGroup.add(buildMergedParts(bodyParts, mats.trimVertexMat, true));

      // 3. Articulated Barrel Cluster (6-Barrel Rotary Gatling / Twin HMG / Fluted Heavy Autocannon)
      const barrelParts = [];
      if (tSpec.rotary) {
        const bLen = tSpec.id === 'orbital_cannon' ? 1.08 : 0.94;
        const bRad = tSpec.id === 'orbital_cannon' ? 0.020 : 0.014;
        const ringR = tSpec.id === 'orbital_cannon' ? 0.066 : 0.048;
        for (let bi = 0; bi < 6; bi++) {
          const ang = (bi / 6) * Math.PI * 2;
          barrelParts.push([
            new THREE.CylinderGeometry(bRad, bRad, bLen, 8),
            [Math.cos(ang) * ringR, Math.sin(ang) * ringR, -0.24 - bLen * 0.5],
            [Math.PI / 2, 0, 0],
          ]);
        }
        // 3 rotary barrel clamp collars so barrel spin is unmistakably crisp in 1P!
        for (const cz of [-0.42, -0.78, -0.22 - bLen * 0.92]) {
          barrelParts.push([
            new THREE.CylinderGeometry(ringR + bRad + 0.012, ringR + bRad + 0.012, 0.036, 12),
            [0, 0, cz],
            [Math.PI / 2, 0, 0],
          ]);
        }
      } else if (tSpec.twin) {
        for (const bx of [-0.072, 0.072]) {
          barrelParts.push([new THREE.CylinderGeometry(0.024, 0.032, 0.98, 10), [bx, 0.01, -0.74], [Math.PI / 2, 0, 0]]);
          barrelParts.push([new THREE.CylinderGeometry(0.038, 0.038, 0.28, 10), [bx, 0.01, -0.38], [Math.PI / 2, 0, 0]]);
          barrelParts.push([new THREE.CylinderGeometry(0.036, 0.026, 0.12, 10), [bx, 0.01, -1.24], [Math.PI / 2, 0, 0]]);
        }
      } else {
        const bLen = tSpec.id === 'autocannon_25' ? 1.08 : 1.02;
        barrelParts.push([new THREE.CylinderGeometry(0.028, 0.038, bLen, 12), [0, 0.01, -0.24 - bLen * 0.5], [Math.PI / 2, 0, 0]]);
        barrelParts.push([new THREE.CylinderGeometry(0.052, 0.052, 0.36, 12), [0, 0.01, -0.44], [Math.PI / 2, 0, 0]]);
        barrelParts.push([new THREE.BoxGeometry(0.088, 0.068, 0.14), [0, 0.01, -0.24 - bLen], [0, 0, 0]]); // Slotted muzzle brake
      }
      barrelGroup.add(buildMergedParts(barrelParts, alloyMat));
      recoilGroup.add(barrelGroup);

      // Single Merged Muzzle Star-Flame Mesh (visible=false when idle -> strictly 0 Draw Calls when not firing!)
      const flameGroup = buildMergedParts([
        [new THREE.ConeGeometry(0.11, 0.42, 6), [0, 0, -0.18], [-Math.PI / 2, 0, 0]],
        [new THREE.PlaneGeometry(0.32, 0.32), [0, 0, 0], [0, 0, Math.PI / 4]],
      ], flameMat);
      flameGroup.receiveShadow = false;
      flameGroup.position.set(0, 0.01, -1.28);
      flameGroup.scale.setScalar(0);
      flameGroup.visible = false;
      recoilGroup.add(flameGroup);

      pitchPivot.add(recoilGroup);
      yawPivot.add(pitchPivot);
      mountRoot.add(yawPivot);
      g.add(mountRoot);

      refs.turrets[seatIdx] = {
        seatIdx,
        turretId: s.turret,
        mountRoot,
        yawPivot,
        pitchPivot,
        recoilGroup,
        barrelGroup,
        flameGroup,
        sightLocal: new THREE.Vector3(0, 0.272, 0.48),
        sightAdsLocal: new THREE.Vector3(0, 0.232, 0.34),
        muzzleLocal: new THREE.Vector3(0, 0.01, -1.30),
        defaultYaw: s.defaultYaw || 0,
      };
    });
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
  // 1. Ground / Water 1P Cockpit (Sculpted Open-Cabin Interior + 16:40 CRT Speedo + Animated Wheel + IK Forearms!)
  // =========================================================================
  const groundRig = new THREE.Group();
  const dashBody = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.11, 0.20), dashMat);
  dashBody.position.set(0, -0.355, -0.56);
  dashBody.rotation.x = 0.10;
  groundRig.add(dashBody);

  const dashTrim = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.007, 0.012), trimMat);
  dashTrim.position.set(0, -0.296, -0.462);
  groundRig.add(dashTrim);

  // Clean raised CRT gauge binnacle right above steering hub so KM/H & RPM are 100% readable!
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.265, 0.088, 0.095), dashMat);
  hood.position.set(0, -0.228, -0.540);
  groundRig.add(hood);

  const crtScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.240, 0.078), crtMat);
  crtScreen.position.set(0, -0.228, -0.490);
  crtScreen.rotation.x = -0.10;
  groundRig.add(crtScreen);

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
    this.turretShotsFired = 0;
    this.tiresBlown = 0;
    this.tailRotorsBroken = 0;
    this.repairsCompleted = 0;
    this.skidMarksSpawned = 0;
    this.boostBursts = 0;
    this.vehiclesDestroyed = 0;
    this.onVehicleDestroyed = null;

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
      if (!v || v.destroyed || v.id === ignoreVehicleId) continue;
      const b = VEHICLE_BOUNDS[v.type] || VEHICLE_BOUNDS.suv;
      // Fast coarse sphere reject (expanded for heli tail-boom rotor at z=+5.76)
      const dx = v.pos.x - origin.x;
      const dy = (v.pos.y + b.cy) - origin.y;
      const dz = v.pos.z - origin.z;
      const maxR = Math.max(b.hx, b.hy, b.hz) + (v.type === 'heli' ? 3.4 : 0.6);
      const proj = dx * dir.x + dy * dir.y + dz * dir.z;
      if (proj < -maxR || proj > bestT + maxR) continue;
      const perpSq = dx * dx + dy * dy + dz * dz - proj * proj;
      if (perpSq > maxR * maxR) continue;

      // Exact localized part & oriented-box slab test in vehicle local space
      _vQuat.setFromAxisAngle(_vUp, v.yaw);
      _vInvQuat.copy(_vQuat).invert();
      _vLocalOrig.set(origin.x - v.pos.x, origin.y - (v.pos.y + b.cy), origin.z - v.pos.z).applyQuaternion(_vInvQuat);
      _vLocalDir.copy(dir).applyQuaternion(_vInvQuat);

      // 1. V5.3 Heli Tail-Rotor localized sphere hit test (0.92m hub at [0.22, 2.08, 5.76])
      if (v.type === 'heli' && v.refs?.tailRotorLocal) {
        const tr = v.refs.tailRotorLocal;
        const trX = tr.x;
        const trY = tr.y - b.cy;
        const trZ = tr.z;
        const ocX = _vLocalOrig.x - trX;
        const ocY = _vLocalOrig.y - trY;
        const ocZ = _vLocalOrig.z - trZ;
        const bDot = ocX * _vLocalDir.x + ocY * _vLocalDir.y + ocZ * _vLocalDir.z;
        const cVal = ocX * ocX + ocY * ocY + ocZ * ocZ - tr.r * tr.r;
        const disc = bDot * bDot - cVal;
        if (disc >= 0) {
          const sqrtD = Math.sqrt(disc);
          let tTr = -bDot - sqrtD;
          if (tTr < 0) tTr = -bDot + sqrtD;
          if (tTr >= 0 && tTr < bestT) {
            bestT = tTr;
            const hx = _vLocalOrig.x + _vLocalDir.x * tTr;
            const hy = _vLocalOrig.y + _vLocalDir.y * tTr;
            const hz = _vLocalOrig.z + _vLocalDir.z * tTr;
            const normal = new THREE.Vector3(hx - trX, hy - trY, hz - trZ).normalize().applyQuaternion(_vQuat).normalize();
            const point = origin.clone().addScaledVector(dir, tTr);
            best = { vehicle: v, distance: tTr, point, normal, part: 'tail_rotor', wheelIdx: -1 };
          }
        }
      }

      // 2. V5.3 Direct Tire Sphere hit test (guarantees outer sidewall hits register cleanly)
      if (v.domain === 'ground' && v.refs?.wheelLocals?.length) {
        for (let wi = 0; wi < v.refs.wheelLocals.length; wi++) {
          const wl = v.refs.wheelLocals[wi];
          const wx = wl.x;
          const wy = wl.y - b.cy;
          const wz = wl.z;
          const wr = wl.r + 0.08;
          const ocX = _vLocalOrig.x - wx;
          const ocY = _vLocalOrig.y - wy;
          const ocZ = _vLocalOrig.z - wz;
          const bDot = ocX * _vLocalDir.x + ocY * _vLocalDir.y + ocZ * _vLocalDir.z;
          const cVal = ocX * ocX + ocY * ocY + ocZ * ocZ - wr * wr;
          const disc = bDot * bDot - cVal;
          if (disc >= 0) {
            const sqrtD = Math.sqrt(disc);
            let tW = -bDot - sqrtD;
            if (tW < 0) tW = -bDot + sqrtD;
            if (tW >= 0 && tW < bestT) {
              bestT = tW;
              const hx = _vLocalOrig.x + _vLocalDir.x * tW;
              const hy = _vLocalOrig.y + _vLocalDir.y * tW;
              const hz = _vLocalOrig.z + _vLocalDir.z * tW;
              const normal = new THREE.Vector3(hx - wx, hy - wy, hz - wz).normalize().applyQuaternion(_vQuat).normalize();
              const point = origin.clone().addScaledVector(dir, tW);
              best = { vehicle: v, distance: tW, point, normal, part: 'tire', wheelIdx: wi };
            }
          }
        }
      }

      // 3. Exact oriented-box hull/engine slab test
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

        let part = 'hull';
        let wheelIdx = -1;
        const localHitX = _vLocalOrig.x + _vLocalDir.x * tMin;
        const localHitY = _vLocalOrig.y + _vLocalDir.y * tMin + b.cy;
        const localHitZ = _vLocalOrig.z + _vLocalDir.z * tMin;
        if (v.domain === 'ground' && v.refs?.wheelLocals?.length) {
          let bestWd = Infinity;
          for (let wi = 0; wi < v.refs.wheelLocals.length; wi++) {
            const wl = v.refs.wheelLocals[wi];
            const dWheel = Math.hypot((localHitX - wl.x) * 0.65, localHitY - wl.y, localHitZ - wl.z);
            if (dWheel <= wl.r + 0.18 && dWheel < bestWd) {
              bestWd = dWheel;
              part = 'tire';
              wheelIdx = wi;
            }
          }
        }
        if (part === 'hull' && v.domain === 'ground' && localHitZ < -b.hz * 0.32 && localHitY > 0.42 && localHitY < 1.32) {
          part = 'engine';
        }
        best = { vehicle: v, distance: tMin, point, normal, part, wheelIdx };
      }
    }
    return best;
  }

  /**
   * V5.3 GTA5-Grade Localized Vehicle Part Damage:
   * - Tire blowout: visual deflation + top-speed cap + lateral steering pull + rim sparks
   * - Heli tail-rotor snap: blade shrink + anti-torque spinout + survivable autorotation descent
   * - Engine bay hit: 1.45x critical armor damage
   */
  applyPartDamage(v, hit, rawDamage, audio = null, attackerId = 'local', onDestroyed = null) {
    if (!v || v.destroyed || !hit) return { part: 'hull', wheelIdx: -1, damage: rawDamage, blownNow: false, tailBrokenNow: false, destroyedNow: false };
    const part = hit.part || 'hull';
    const wIdx = typeof hit.wheelIdx === 'number' ? hit.wheelIdx : -1;
    let damage = rawDamage;
    let blownNow = false;
    let tailBrokenNow = false;
    let destroyedNow = false;

    if (part === 'tire' && v.domain === 'ground' && wIdx >= 0 && wIdx < 4) {
      damage = Math.max(4, Math.round(rawDamage * 0.36));
      if (!v.blownTires[wIdx]) {
        v.tireHp[wIdx] = Math.max(0, (v.tireHp[wIdx] ?? 45) - rawDamage);
        if (v.tireHp[wIdx] <= 0) {
          v.blownTires[wIdx] = true;
          v.blownTireCount = v.blownTires.filter(Boolean).length;
          this.tiresBlown++;
          blownNow = true;
          v._settledFrames = 0;
          const wm = v.refs?.wheels?.[wIdx];
          if (wm) {
            wm.scale.set(1.0, 0.74, 0.74);
            wm.position.y = -0.10;
          }
          if (hit.point) {
            this.vfx?.spawnImpact?.(hit.point, hit.normal || _vUp, 'metal', 1.15);
            this.vfx?.spawnFuseSpark?.(hit.point, 0xffa63a, 10, 1.05);
          }
          audio?.playTireBlowout?.(hit.distance ?? 12);
        }
      }
    } else if (part === 'tail_rotor' && v.type === 'heli') {
      damage = Math.max(8, Math.round(rawDamage * 0.65));
      if (!v.tailRotorBroken) {
        v.tailRotorHp = Math.max(0, (v.tailRotorHp ?? 65) - rawDamage);
        if (v.tailRotorHp <= 0) {
          v.tailRotorBroken = true;
          this.tailRotorsBroken++;
          tailBrokenNow = true;
          v._settledFrames = 0;
          const trMesh = v.refs?.rotors?.[1];
          if (trMesh) trMesh.scale.set(1.0, 0.30, 0.48);
          if (hit.point) {
            this.vfx?.spawnImpact?.(hit.point, hit.normal || _vUp, 'metal', 1.35);
            this.vfx?.spawnFuseSpark?.(hit.point, 0xff922e, 14, 1.15);
          }
          audio?.playRotorFailure?.(hit.distance ?? 16);
        }
      }
    } else if (part === 'engine') {
      damage = Math.round(rawDamage * 1.45);
    }

    v.hp = Math.max(0, v.hp - damage);
    this.vehicleBulletHits++;
    if (v.hp <= 0 && !v.destroyed) {
      this.destroyVehicle(v, attackerId, audio, onDestroyed || this.onVehicleDestroyed);
      destroyedNow = true;
    }
    return { part, wheelIdx: wIdx, damage, blownNow, tailBrokenNow, destroyedNow };
  }

  /**
   * V7.6 载具完全摧毁 + 剧烈爆炸 + 20s 焦黑冒烟残骸 + 自动重生循环！
   */
  destroyVehicle(v, attackerId = 'local', audio = null, onDestroyed = null) {
    if (!v || v.destroyed) return false;
    v.hp = 0;
    v.destroyed = true;
    v.respawnTimer = 20.0;
    v.wreckSmokeAcc = 0;
    v.speed = 0;
    v.vy = 0;
    v.vel.set(0, 0, 0);
    v.headlightsOn = false;
    v.braking = false;
    v.aiDriveInput = null;
    v._settledFrames = 0;
    this.vehiclesDestroyed++;

    // Tilt chassis like a blown-out GTA5 wreck & char hull tint
    v.pitch = 0.08;
    v.roll = 0.16;
    if (!v._charredSaved) {
      v._charredSaved = [];
      const wreckMat = new THREE.MeshStandardMaterial({ color: 0x22201e, roughness: 0.92, metalness: 0.28 });
      v.group.traverse((ch) => {
        if (ch.isMesh && ch.material) {
          v._charredSaved.push({ mesh: ch, mat: ch.material });
          ch.material = wreckMat;
        }
      });
    }

    const blastCenter = new THREE.Vector3(v.pos.x, v.pos.y + 1.25, v.pos.z);
    this.vfx?.spawnExplosion?.(blastCenter, 2.2);
    this.vfx?.spawnFuseSpark?.(blastCenter, 0xff8a2b, 16, 1.35);
    audio?.playExplosion?.(4);
    const cb = onDestroyed || this.onVehicleDestroyed;
    cb?.({ vehicle: v, attackerId, center: blastCenter, radius: 7.5, maxDmg: 120 });
    return true;
  }

  respawnVehicle(v) {
    if (!v) return;
    if (v._charredSaved) {
      for (let i = 0; i < v._charredSaved.length; i++) {
        v._charredSaved[i].mesh.material = v._charredSaved[i].mat;
      }
      v._charredSaved = null;
    }
    v.destroyed = false;
    v.respawnTimer = 0;
    v.hp = v.maxHp;
    v.pos.copy(v.homePos);
    v.yaw = v.homeYaw;
    v.pitch = 0;
    v.roll = 0;
    v.speed = 0;
    v.vy = 0;
    v.vel.set(0, 0, 0);
    v._prevSpeed = 0;
    v._prevYaw = v.homeYaw;
    v._wasGrounded = v.domain === 'ground';
    if (v.susp) {
      v.susp.pitch = 0; v.susp.pitchVel = 0;
      v.susp.roll = 0; v.susp.rollVel = 0;
      v.susp.heave = 0; v.susp.heaveVel = 0;
      v.susp.wheelComp.fill(0);
    }
    if (v.refs?.wheelPivots && v.refs?.wheelLocals) {
      for (let wi = 0; wi < v.refs.wheelPivots.length; wi++) {
        if (v.refs.wheelLocals[wi]) v.refs.wheelPivots[wi].position.y = v.refs.wheelLocals[wi].y;
      }
    }
    v.blownTireCount = 0;
    if (v.blownTires) {
      for (let i = 0; i < 4; i++) {
        v.blownTires[i] = false;
        v.tireHp[i] = 45;
        const wm = v.refs?.wheels?.[i];
        if (wm) { wm.scale.set(1, 1, 1); wm.position.y = 0; }
      }
    }
    if (v.type === 'heli') {
      v.tailRotorHp = 65;
      v.tailRotorBroken = false;
      const trMesh = v.refs?.rotors?.[1];
      if (trMesh) trMesh.scale.set(1, 1, 1);
    }
    v.seats.fill(null);
    v.driverId = null;
    v._settledFrames = 0;
    v.group.position.copy(v.pos);
    v.group.rotation.set(0, v.yaw, 0, 'YXZ');
  }

  applyExplosionDamage(center, radius, maxDmg, attackerId = 'local', audio = null, onDestroyed = null) {
    if (!center || radius <= 0) return 0;
    let hitCount = 0;
    for (let i = 0; i < this.vehicles.length; i++) {
      const v = this.vehicles[i];
      if (!v || v.destroyed) continue;
      const d = Math.hypot(v.pos.x - center.x, (v.pos.y + 1.0) - center.y, v.pos.z - center.z);
      if (d > radius + 2.2) continue;
      const falloff = Math.max(0.2, 1 - d / Math.max(0.5, radius + 2.2));
      const dmg = Math.round(maxDmg * falloff);
      v.hp = Math.max(0, v.hp - dmg);
      hitCount++;
      if (v.hp <= 0) {
        this.destroyVehicle(v, attackerId, audio, onDestroyed || this.onVehicleDestroyed);
      }
    }
    return hitCount;
  }

  /**
   * V5.3 Driver-seat Tactical Nano-Repair (R while driving, 6s cooldown):
   * Restores blown tires, broken heli tail rotor, and +260 hull armor.
   */
  repairVehicle(v, audio = null) {
    if (!v) return { ok: false, reason: 'none' };
    const needsRepair =
      v.hp < v.maxHp ||
      (v.blownTireCount || 0) > 0 ||
      Boolean(v.tailRotorBroken);
    if (!needsRepair) return { ok: false, reason: 'full' };
    if ((v.repairCd || 0) > 0) return { ok: false, reason: 'cooldown', remaining: v.repairCd };

    const restoredTires = v.blownTireCount || 0;
    const restoredRotor = Boolean(v.tailRotorBroken);
    if (v.blownTires) {
      for (let i = 0; i < 4; i++) {
        v.blownTires[i] = false;
        v.tireHp[i] = 45;
        const wm = v.refs?.wheels?.[i];
        if (wm) {
          wm.scale.set(1, 1, 1);
          wm.position.y = 0;
        }
      }
    }
    v.blownTireCount = 0;
    if (v.type === 'heli') {
      v.tailRotorHp = 65;
      v.tailRotorBroken = false;
      const trMesh = v.refs?.rotors?.[1];
      if (trMesh) trMesh.scale.set(1, 1, 1);
    }
    v.hp = Math.min(v.maxHp, v.hp + 260);
    v.repairCd = 6.0;
    v._settledFrames = 0;
    this.repairsCompleted++;
    audio?.playArmorPlate?.();
    if (this.vfx) {
      this.vfx.spawnFuseSpark?.(new THREE.Vector3(v.pos.x, v.pos.y + 1.25, v.pos.z), 0x56f0c8, 12, 0.95);
    }
    return { ok: true, restoredTires, restoredRotor, hp: Math.round(v.hp), maxHp: v.maxHp };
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
    // 5. V8.0+V8.5 丹阳全城（23.07 km²）战略车队：运河快艇、万善猛士、丹阳站轿跑、眼镜城猛士、医院58m直升机、金鹰96m VTOL、齐梁广场猛士、东方路轿跑与观鹭洲快艇！
    this.spawn('boat', new THREE.Vector3(1836.0, WATER_Y, 48.0), 0.24);      // 万善塔畔京杭大运河武装快艇
    this.spawn('suv', new THREE.Vector3(1661.59, -0.55, 22.0), Math.PI);     // 万善公园牌坊前猛士突击车
    this.spawn('coupe', new THREE.Vector3(1076.26, -0.55, -1315.0), Math.PI * 0.5); // 丹阳站南广场猎影 GT
    this.spawn('suv', new THREE.Vector3(1140.0, -0.55, -1045.0), 0);         // 中国丹阳国际眼镜城车站路猛士
    this.spawn('heli', new THREE.Vector3(878.0, 58.18, -179.42), -Math.PI * 0.5); // 丹阳市人民医院15F天台停机坪直升机
    this.spawn('vtol', new THREE.Vector3(2999.08, 96.18, 780.23), -Math.PI * 0.5); // 金鹰天地96m云端停机坪苍穹VTOL
    this.spawn('suv', new THREE.Vector3(2888.90, -0.45, -338.0), Math.PI);   // 丹阳市博物馆齐梁石刻广场猛士
    this.spawn('coupe', new THREE.Vector3(2856.0, -0.55, 160.0), 0);         // 东方路六车道CBD高速轿跑
    this.spawn('boat', new THREE.Vector3(-1480.0, WATER_Y, -796.0), Math.PI); // 练湖观鹭洲游艇码头快艇
    this.defaultFleetCount = this.vehicles.length;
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

    const turrets = {};
    if (refs.turrets) {
      for (const [k, rig] of Object.entries(refs.turrets)) {
        const sIdx = Number(k);
        const tSpec = TURRET_SPECS[rig.turretId];
        if (!tSpec) continue;
        turrets[sIdx] = {
          seatIdx: sIdx,
          spec: tSpec,
          rig,
          yaw: rig.defaultYaw || 0,
          pitch: 0,
          heat: 0,
          overheated: false,
          spin: 0,
          spooling: false,
          fireCd: 0,
          flashVis: 0,
          recoilZ: 0,
          shotsFired: 0,
        };
      }
    }

    const v = {
      id: `veh_${this.nextId++}`,
      type,
      domain: spec.domain,
      spec,
      group,
      refs,
      turrets,
      pos,
      homePos: pos.clone(),
      homeYaw: yaw,
      vel: new THREE.Vector3(),
      yaw,
      pitch: 0,
      roll: 0,
      terrainPitch: 0,
      terrainRoll: 0,
      steerAngle: 0,
      vy: 0,
      grounded: spec.domain === 'ground',
      _wasGrounded: spec.domain === 'ground',
      _prevSpeed: 0,
      _prevYaw: yaw,
      susp: {
        pitch: 0,
        pitchVel: 0,
        roll: 0,
        rollVel: 0,
        heave: 0,
        heaveVel: 0,
        wheelComp: [0, 0, 0, 0],
      },
      speed: 0,
      hp: spec.hp,
      maxHp: spec.hp,
      destroyed: false,
      respawnTimer: 0,
      wreckSmokeAcc: 0,
      _charredSaved: null,
      tireHp: [45, 45, 45, 45],
      blownTires: [false, false, false, false],
      blownTireCount: 0,
      tailRotorHp: 65,
      tailRotorBroken: false,
      repairCd: 0,
      damageSmokeAcc: 0,
      rimSparkAcc: 0,
      skidAcc: 0,
      skidSmokeStep: 0,
      boostSparkAcc: 0,
      _lastGroundY: pos.y,
      driverId: null,
      seats: new Array(spec.seats.length).fill(null),
      aiDriveInput: null,
      remoteTarget: null,
      headlightsOn: false,
      braking: false,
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

  getSeatTurret(v, seatIdx) {
    if (!v?.turrets || seatIdx < 0) return null;
    return v.turrets[seatIdx] || null;
  }

  findFirstTurretSeat(v) {
    if (!v?.spec?.seats) return -1;
    return v.spec.seats.findIndex((s) => Boolean(s.turret));
  }

  aimTurretWorld(v, seatIdx, worldYaw, worldPitch, dt = 0.016) {
    const st = this.getSeatTurret(v, seatIdx);
    if (!st) return null;
    const cp = Math.cos(worldPitch);
    const wDir = _vRayDir.set(-Math.sin(worldYaw) * cp, Math.sin(worldPitch), -Math.cos(worldYaw) * cp).normalize();
    const vehEul = new THREE.Euler(v.pitch || 0, v.yaw || 0, v.roll || 0, 'YXZ');
    _vQuat.setFromEuler(vehEul);
    _vInvQuat.copy(_vQuat).invert();
    _vLocalDir.copy(wDir).applyQuaternion(_vInvQuat).normalize();

    const targetYaw = Math.atan2(-_vLocalDir.x, -_vLocalDir.z);
    const targetPitch = THREE.MathUtils.clamp(Math.asin(THREE.MathUtils.clamp(_vLocalDir.y, -0.96, 0.96)), -0.68, 0.82);
    const blend = dt > 0 ? Math.min(1, dt * 26) : 1;
    let dy = targetYaw - st.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    st.yaw += dy * blend;
    st.pitch = THREE.MathUtils.lerp(st.pitch, targetPitch, blend);
    st.rig.yawPivot.rotation.y = st.yaw;
    st.rig.pitchPivot.rotation.x = st.pitch;
    v.group.position.copy(v.pos);
    v.group.rotation.set(v.pitch || 0, v.yaw || 0, v.roll || 0, 'YXZ');
    v.group.updateMatrixWorld(true);
    return st;
  }

  getTurretCameraPose(v, seatIdx, isAds = false, out = null) {
    const st = this.getSeatTurret(v, seatIdx);
    if (!st) return null;
    v.group.position.copy(v.pos);
    v.group.rotation.set(v.pitch || 0, v.yaw || 0, v.roll || 0, 'YXZ');
    v.group.updateMatrixWorld(true);
    const res = out || { eye: new THREE.Vector3(), muzzle: new THREE.Vector3(), forward: new THREE.Vector3() };
    res.eye.copy(isAds ? st.rig.sightAdsLocal : st.rig.sightLocal);
    st.rig.pitchPivot.localToWorld(res.eye);
    res.muzzle.copy(st.rig.muzzleLocal);
    st.rig.recoilGroup.localToWorld(res.muzzle);
    res.forward.set(0, 0, -1).applyQuaternion(st.rig.pitchPivot.getWorldQuaternion(_vQuat)).normalize();
    return res;
  }

  fireTurret(v, seatIdx, weaponSys, vfx, audio, ownerId = 'local', team = 'alpha', opts = {}) {
    const st = this.getSeatTurret(v, seatIdx);
    if (!st || !weaponSys) return null;
    const spec = st.spec;
    st.spooling = true;
    v._settledFrames = 0;

    if (st.overheated) return null;
    if (spec.spinUpSec > 0 && st.spin < 0.82) {
      const stepDt = Math.max(0.016, opts.dt || 0.016);
      st.spin = Math.min(1.0, st.spin + stepDt / spec.spinUpSec);
      if (st.spin < 0.82) return { spooling: true, spin: st.spin, heat: st.heat };
    }
    if (st.fireCd > 0) return null;

    v.group.position.copy(v.pos);
    v.group.rotation.set(v.pitch || 0, v.yaw || 0, v.roll || 0, 'YXZ');
    v.group.updateMatrixWorld(true);
    const muzzle = st.rig.muzzleLocal.clone();
    st.rig.recoilGroup.localToWorld(muzzle);

    const aimDir = opts.overrideDir
      ? opts.overrideDir.clone().normalize()
      : new THREE.Vector3(0, 0, -1).applyQuaternion(st.rig.pitchPivot.getWorldQuaternion(_vQuat)).normalize();

    const spr = opts.ads ? spec.adsSpread : spec.spread;
    aimDir.x += (Math.random() - 0.5) * spr * 2;
    aimDir.y += (Math.random() - 0.5) * spr * 2;
    aimDir.z += (Math.random() - 0.5) * spr * 2;
    aimDir.normalize();

    weaponSys.projectiles.push({
      ownerId,
      team,
      weaponId: spec.weaponId,
      damage: spec.damage * (ownerId === 'local' ? 1.0 : team === 'alpha' ? 0.88 : 0.45),
      headMult: 1.95,
      gravity: 9.81 * 0.28,
      pos: muzzle.clone(),
      vel: aimDir.clone().multiplyScalar(spec.muzzleVel),
      life: 2.3,
      ignoreVehicleId: v.id,
      splashRadius: spec.splashRadius || 0,
      splashDmg: spec.splashDmg || 0,
    });

    st.fireCd = 60 / spec.rpm;
    st.flashVis = 1.0;
    st.rig.flameGroup.visible = true;
    st.rig.flameGroup.scale.setScalar(1.22);
    st.recoilZ = spec.rotary ? 0.028 : 0.062;
    st.shotsFired++;
    this.turretShotsFired++;
    st.heat = Math.min(1.0, st.heat + spec.heatPerShot);
    if (st.heat >= 1.0) {
      st.overheated = true;
      audio?.playTurretOverheat?.();
      vfx?.spawnImpact?.(muzzle, aimDir, 'concrete', 0.65);
    }

    vfx?.spawnMuzzleFlash?.(muzzle, aimDir);
    if (!spec.rotary || (st.shotsFired % 2 === 0)) {
      const right = new THREE.Vector3().crossVectors(aimDir, _vUp).normalize();
      vfx?.spawnShellCasing?.(muzzle.clone().addScaledVector(aimDir, -0.82).addScaledVector(right, 0.18), right, 'akm', null, 'metal');
    }
    audio?.playTurretShot?.(spec.id, st.heat, opts.listenerDist || 0);

    return {
      weaponId: spec.weaponId,
      turretId: spec.id,
      origin: muzzle,
      dir: aimDir,
      pitchKick: spec.pitchKick,
      heat: st.heat,
      overheated: st.overheated,
      shotsFired: st.shotsFired,
    };
  }

  updateTurrets(v, dt) {
    if (!v?.turrets) return false;
    let anyActive = false;
    for (const st of Object.values(v.turrets)) {
      if (st.fireCd > 0) st.fireCd = Math.max(0, st.fireCd - dt);
      if (st.spec.spinUpSec > 0) {
        if (st.spooling) st.spin = Math.min(1.0, st.spin + dt / st.spec.spinUpSec);
        else st.spin = Math.max(0, st.spin - dt * 1.45);
        if (st.spin > 0.005) {
          st.rig.barrelGroup.rotation.z += st.spin * 54 * dt;
          anyActive = true;
        }
      }
      if (st.heat > 0 && st.fireCd <= 0.02) {
        const rate = st.overheated ? st.spec.overheatCoolRate : st.spec.coolRate;
        st.heat = Math.max(0, st.heat - rate * dt);
        if (st.overheated && st.heat <= 0.24) st.overheated = false;
        anyActive = true;
      }
      if (st.flashVis > 0) {
        st.flashVis = Math.max(0, st.flashVis - dt * 18);
        if (st.flashVis > 0.02) {
          st.rig.flameGroup.visible = true;
          st.rig.flameGroup.scale.setScalar(0.72 + st.flashVis * 0.55);
          st.rig.flameGroup.rotation.z = Math.random() * Math.PI * 2;
        } else {
          st.rig.flameGroup.scale.setScalar(0);
          st.rig.flameGroup.visible = false;
        }
        anyActive = true;
      } else if (st.rig.flameGroup.visible || st.rig.flameGroup.scale.x > 0) {
        st.rig.flameGroup.scale.setScalar(0);
        st.rig.flameGroup.visible = false;
      }
      if (st.recoilZ > 0.0005) {
        st.recoilZ = THREE.MathUtils.lerp(st.recoilZ, 0, Math.min(1, dt * 22));
        st.rig.recoilGroup.position.z = st.recoilZ;
        anyActive = true;
      } else if (st.rig.recoilGroup.position.z !== 0) {
        st.rig.recoilGroup.position.z = 0;
      }
      st.spooling = false;
    }
    return anyActive;
  }

  pulseRemoteTurretFire(v, seatIdx) {
    const st = this.getSeatTurret(v, seatIdx);
    if (!st) return false;
    st.flashVis = 1.0;
    st.rig.flameGroup.visible = true;
    st.rig.flameGroup.scale.setScalar(1.15);
    st.recoilZ = st.spec.rotary ? 0.028 : 0.052;
    st.shotsFired++;
    if (st.spec.spinUpSec > 0) {
      st.spin = Math.max(st.spin, 0.95);
      st.spooling = true;
    }
    v._settledFrames = 0;
    return true;
  }

  findById(vehicleId) {
    return this.vehicles.find((v) => v.id === vehicleId) || null;
  }

  enterSeat(v, occupantId, preferredIdx = -1) {
    if (!v || !occupantId || !Array.isArray(v.seats)) return -1;
    const existing = v.seats.indexOf(occupantId);
    if (existing >= 0) {
      if (preferredIdx >= 0 && preferredIdx < v.seats.length && preferredIdx !== existing) {
        return this.switchSeat(v, occupantId, preferredIdx);
      }
      return existing;
    }
    let idx = -1;
    if (preferredIdx >= 0 && preferredIdx < v.seats.length && !v.seats[preferredIdx]) {
      idx = preferredIdx;
    } else if (preferredIdx >= 0 && preferredIdx < v.seats.length && occupantId === 'local' && String(v.seats[preferredIdx]).startsWith('bot_')) {
      // Local player takes priority over AI bot in a seat, sliding AI to another free seat
      const aiId = v.seats[preferredIdx];
      const freeAlt = v.seats.findIndex((s, si) => !s && si !== preferredIdx);
      if (freeAlt >= 0) v.seats[freeAlt] = aiId;
      idx = preferredIdx;
    } else {
      idx = v.seats.findIndex((s) => !s);
    }
    if (idx < 0) return -1;
    v.seats[idx] = occupantId;
    v.driverId = v.seats[0] || null;
    v._settledFrames = 0;
    return idx;
  }

  leaveSeat(v, occupantId) {
    if (!v || !occupantId || !Array.isArray(v.seats)) return false;
    let changed = false;
    for (let i = 0; i < v.seats.length; i++) {
      if (v.seats[i] === occupantId) {
        v.seats[i] = null;
        changed = true;
      }
    }
    v.driverId = v.seats[0] || null;
    if (!v.driverId) v.aiDriveInput = null;
    return changed;
  }

  switchSeat(v, occupantId, targetIdx) {
    if (!v || !occupantId || !Array.isArray(v.seats)) return -1;
    const cur = v.seats.indexOf(occupantId);
    if (cur < 0) return this.enterSeat(v, occupantId, targetIdx);
    const len = v.seats.length;
    const idx = ((targetIdx % len) + len) % len;
    if (idx === cur) return cur;
    const other = v.seats[idx];
    if (!other) {
      v.seats[cur] = null;
      v.seats[idx] = occupantId;
      v.driverId = v.seats[0] || null;
      return idx;
    }
    // Allow seamless swap with AI squadmate (e.g. player switches to passenger -> AI slides into Seat 0 to drive!)
    if (String(other).startsWith('bot_')) {
      v.seats[cur] = other;
      v.seats[idx] = occupantId;
      v.driverId = v.seats[0] || null;
      return idx;
    }
    return cur;
  }

  getOccupantSeat(v, occupantId) {
    if (!v || !occupantId || !Array.isArray(v.seats)) return -1;
    return v.seats.indexOf(occupantId);
  }

  countOccupants(v) {
    if (!v || !Array.isArray(v.seats)) return 0;
    let n = 0;
    for (let i = 0; i < v.seats.length; i++) if (v.seats[i]) n++;
    return n;
  }

  getSeatWorldPose(v, seatIdx = 0, out = null) {
    const seatsSpec = v?.spec?.seats || VEHICLE_SPECS.suv.seats;
    const idx = Math.max(0, Math.min(seatsSpec.length - 1, seatIdx || 0));
    const s = seatsSpec[idx];
    const res = out || {
      hip: new THREE.Vector3(),
      eye: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      yaw: 0,
      pitch: 0,
      roll: 0,
      spec: s,
    };
    const eul = new THREE.Euler(v.pitch || 0, v.yaw || 0, v.roll || 0, 'YXZ');
    res.quat.setFromEuler(eul);
    res.hip.set(s.hip[0], s.hip[1], s.hip[2]).applyQuaternion(res.quat).add(v.pos);
    res.eye.set(s.eye[0], s.eye[1], s.eye[2]).applyQuaternion(res.quat).add(v.pos);
    res.yaw = v.yaw || 0;
    res.pitch = v.pitch || 0;
    res.roll = v.roll || 0;
    res.spec = s;
    return res;
  }

  /**
   * V5.4+V5.6 Zero-Overhead Bitmask Codec for Multiplayer Vehicle Damage & Lighting Sync:
   * - Bits 0..3: blownTires[0..3]
   * - Bit 4: heli tailRotorBroken
   * - Bits 5..11: quantized hull hpPct (0..100)
   * - Bit 12 (4096): headlightsOn / aircraft belly searchlight
   * - Bit 13 (8192): braking tail-lights active
   */
  encodeDamageMask(v) {
    if (!v) return 0;
    let mask = 0;
    if (v.blownTires) {
      for (let i = 0; i < 4; i++) {
        if (v.blownTires[i]) mask |= (1 << i);
      }
    }
    if (v.tailRotorBroken) mask |= 16;
    const hpPct = Math.max(0, Math.min(100, Math.round((Math.max(0, v.hp) / Math.max(1, v.maxHp)) * 100)));
    mask |= (hpPct << 5);
    if (v.headlightsOn) mask |= 4096;
    if (v.braking) mask |= 8192;
    return mask;
  }

  applyRemoteDamageMask(v, mask) {
    if (!v || typeof mask !== 'number' || !Number.isFinite(mask)) return false;
    const m = Math.max(0, Math.round(mask));
    if (v.blownTires) {
      let blownCnt = 0;
      for (let i = 0; i < 4; i++) {
        const blown = (m & (1 << i)) !== 0;
        v.blownTires[i] = blown;
        if (blown) blownCnt++;
        const wm = v.refs?.wheels?.[i];
        if (wm) {
          wm.scale.set(1.0, blown ? 0.74 : 1.0, blown ? 0.74 : 1.0);
          wm.position.y = blown ? -0.10 : 0;
        }
      }
      v.blownTireCount = blownCnt;
    }
    if (v.type === 'heli') {
      const broken = (m & 16) !== 0;
      v.tailRotorBroken = broken;
      const trMesh = v.refs?.rotors?.[1];
      if (trMesh) trMesh.scale.set(1.0, broken ? 0.30 : 1.0, broken ? 0.48 : 1.0);
    }
    const hpPct = (m >> 5) & 127;
    if (hpPct === 0 && !v.destroyed) {
      this.destroyVehicle(v, 'remote', null, null);
    } else if (hpPct > 0) {
      if (v.destroyed) this.respawnVehicle(v);
      v.hp = Math.max(1, Math.min(v.maxHp, Math.round((hpPct / 100) * v.maxHp)));
    }
    v.headlightsOn = (m & 4096) !== 0;
    v.braking = (m & 8192) !== 0;
    this.syncLightMaterials(v);
    return true;
  }

  applyRemoteVehiclePose(vehicleId, poseArr) {
    if (!vehicleId || !Array.isArray(poseArr) || poseArr.length < 4) return null;
    const v = this.findById(vehicleId);
    if (!v) return null;
    if (!v.remoteTarget) {
      v.remoteTarget = { x: poseArr[0], y: poseArr[1], z: poseArr[2], yaw: poseArr[3], pitch: poseArr[4] || 0, roll: poseArr[5] || 0, ttl: 0.45 };
    } else {
      v.remoteTarget.x = poseArr[0];
      v.remoteTarget.y = poseArr[1];
      v.remoteTarget.z = poseArr[2];
      v.remoteTarget.yaw = poseArr[3];
      v.remoteTarget.pitch = poseArr[4] || 0;
      v.remoteTarget.roll = poseArr[5] || 0;
      v.remoteTarget.ttl = 0.45;
    }
    if (poseArr.length >= 7 && typeof poseArr[6] === 'number') {
      this.applyRemoteDamageMask(v, poseArr[6]);
    }
    v._settledFrames = 0;
    return v;
  }

  findNearest(worldPos, maxDist = 7.5) {
    let best = null, bestD = maxDist;
    for (const v of this.vehicles) {
      if (v.destroyed) continue;
      const d = v.pos.distanceTo(worldPos);
      if (d < bestD) { bestD = d; best = v; }
    }
    return best;
  }

  findByType(type) {
    return this.vehicles.find((v) => v.type === type) || null;
  }

  syncLightMaterials(v) {
    if (!v?.refs || !SHARED_VEHICLE_MATS.base) return;
    if (v.refs.headLightMesh) {
      const wantHead = v.headlightsOn ? SHARED_VEHICLE_MATS.base.headMat : SHARED_VEHICLE_MATS.base.headOffMat;
      if (v.refs.headLightMesh.material !== wantHead) v.refs.headLightMesh.material = wantHead;
    }
    if (v.refs.tailLightMesh) {
      const wantTail = v.braking ? SHARED_VEHICLE_MATS.base.tailBrakeMat : SHARED_VEHICLE_MATS.base.tailMat;
      if (v.refs.tailLightMesh.material !== wantTail) v.refs.tailLightMesh.material = wantTail;
    }
  }

  toggleHeadlights(v, audio = null) {
    if (!v?.refs?.hasHeadlight) return false;
    v.headlightsOn = !v.headlightsOn;
    v._settledFrames = 0;
    this.syncLightMaterials(v);
    audio?.playLightSwitch?.(v.headlightsOn);
    return v.headlightsOn;
  }

  update(dt, activeVehicle, input, viewerPos = null, actors = null, onVehicleHitActor = null, camera = null, onVehicleDrift = null, destructibles = null, onDestructibleExplosion = null) {
    const nowSec = (typeof performance !== 'undefined' ? performance.now() : Date.now()) * 0.001;
    let hasFrustum = false;
    if (camera?.projectionMatrix && camera?.matrixWorldInverse) {
      camera.updateMatrixWorld();
      _vehProjMat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      _vehFrustum.setFromProjectionMatrix(_vehProjMat);
      hasFrustum = true;
    }

    for (const v of this.vehicles) {
      const localInput = v === activeVehicle && input ? input : null;
      const effectiveInput = localInput || (v.driverId && String(v.driverId).startsWith('bot_') ? v.aiDriveInput : null);
      const isControlled = Boolean(effectiveInput);
      const isRemoteDriven = Boolean(!localInput && v.remoteTarget && v.remoteTarget.ttl > 0);
      if (viewerPos) {
        // V5.0: ALL 6 vehicles stay visible in 1P (true hollow open cabins + seated passengers visible!)
        if (v === activeVehicle) {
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
      if (v.destroyed) {
        v.respawnTimer = Math.max(0, (v.respawnTimer || 0) - dt);
        if (v.group.visible && this.vfx?.smokeItems) {
          v.wreckSmokeAcc = (v.wreckSmokeAcc || 0) + dt;
          if (v.wreckSmokeAcc >= 0.45) {
            v.wreckSmokeAcc = 0;
            if (this.vfx.smokeItems.length >= 64) this.vfx.smokeItems.shift();
            this.vfx.smokeItems.push({
              x: v.pos.x + (Math.random() - 0.5) * 0.6,
              y: v.pos.y + 1.05,
              z: v.pos.z + (Math.random() - 0.5) * 0.6,
              baseRadius: 0.95 + Math.random() * 0.45,
              color: 0x262422,
              life: 1.85,
              maxLife: 1.85,
              spin: (Math.random() - 0.5) * 1.1,
              phase: Math.random() * 6.28,
              isBlastSmoke: true,
            });
          }
        }
        v.group.position.copy(v.pos);
        v.group.rotation.set(v.pitch, v.yaw, v.roll, 'YXZ');
        if (v.respawnTimer <= 0) this.respawnVehicle(v);
        continue;
      }
      if (v.scrapeSparkCd > 0) v.scrapeSparkCd = Math.max(0, v.scrapeSparkCd - dt);
      if (v.repairCd > 0) v.repairCd = Math.max(0, v.repairCd - dt);
      const turretsActive = this.updateTurrets(v, dt);

      // V5.3 Critical Hull Damage Smoke (<38% HP, decorative isBlastSmoke so it won't block AI LOS!)
      if (v.group.visible && v.hp < v.maxHp * 0.38 && this.vfx?.smokeItems) {
        v.damageSmokeAcc = (v.damageSmokeAcc || 0) + dt;
        if (v.damageSmokeAcc >= 0.42) {
          v.damageSmokeAcc = 0;
          const fxS = -Math.sin(v.yaw);
          const fzS = -Math.cos(v.yaw);
          const noseOff = v.domain === 'ground' ? 1.55 : 0.2;
          if (this.vfx.smokeItems.length >= 64) this.vfx.smokeItems.shift();
          this.vfx.smokeItems.push({
            x: v.pos.x + fxS * noseOff + (Math.random() - 0.5) * 0.3,
            y: v.pos.y + (v.domain === 'air' ? 2.1 : 1.15),
            z: v.pos.z + fzS * noseOff + (Math.random() - 0.5) * 0.3,
            baseRadius: 0.78 + Math.random() * 0.38,
            color: 0x3b3835,
            life: 1.55,
            maxLife: 1.55,
            spin: (Math.random() - 0.5) * 1.2,
            phase: Math.random() * 6.28,
            isBlastSmoke: true,
          });
        }
      }

      if (isRemoteDriven) {
        v.remoteTarget.ttl = Math.max(0, v.remoteTarget.ttl - dt);
        const blend = Math.min(1, dt * 14);
        const prevX = v.pos.x, prevZ = v.pos.z;
        v.pos.x = THREE.MathUtils.lerp(v.pos.x, v.remoteTarget.x, blend);
        v.pos.y = THREE.MathUtils.lerp(v.pos.y, v.remoteTarget.y, blend);
        v.pos.z = THREE.MathUtils.lerp(v.pos.z, v.remoteTarget.z, blend);
        let dyaw = v.remoteTarget.yaw - v.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        v.yaw += dyaw * blend;
        v.pitch = THREE.MathUtils.lerp(v.pitch, v.remoteTarget.pitch, blend);
        v.roll = THREE.MathUtils.lerp(v.roll, v.remoteTarget.roll, blend);
        v.speed = Math.hypot(v.pos.x - prevX, v.pos.z - prevZ) / Math.max(0.008, dt);
        for (const w of v.refs.wheels) w.rotation.x -= (v.speed * dt) / 0.4;
        if ((v.blownTireCount || 0) > 0 && v.speed > 3.2 && v.refs?.wheelLocals?.length) {
          v.rimSparkAcc = (v.rimSparkAcc || 0) + dt;
          if (v.rimSparkAcc >= 0.08) {
            v.rimSparkAcc = 0;
            const cyR = Math.cos(v.yaw), syR = Math.sin(v.yaw);
            for (let wi = 0; wi < 4; wi++) {
              if (!v.blownTires[wi]) continue;
              const wl = v.refs.wheelLocals[wi];
              if (!wl) continue;
              this.vfx?.spawnFuseSpark?.({
                x: v.pos.x + wl.x * cyR + wl.z * syR,
                y: v.pos.y + 0.10,
                z: v.pos.z - wl.x * syR + wl.z * cyR,
              }, 0xff9d2e, 2, 0.78);
            }
          }
        }
        for (let r = 0; r < v.refs.rotors.length; r++) {
          if (r === 0) v.refs.rotors[r].rotation.y += 22 * dt;
          else v.refs.rotors[r].rotation.x += (v.tailRotorBroken ? 3.2 : 28) * dt;
        }
        v._lastPx = v.pos.x; v._lastPy = v.pos.y; v._lastPz = v.pos.z;
        v.group.position.copy(v.pos);
        v.group.rotation.set(v.pitch, v.yaw, v.roll, 'YXZ');
        continue;
      }

      // Wake up sleeping parked vehicle immediately if controlled, moving, or externally repositioned
      const posMovedExternally =
        Math.abs(v.pos.x - (v._lastPx ?? v.pos.x)) > 1e-4 ||
        Math.abs(v.pos.y - (v._lastPy ?? v.pos.y)) > 1e-4 ||
        Math.abs(v.pos.z - (v._lastPz ?? v.pos.z)) > 1e-4;
      const brokenHeliAirborne = v.type === 'heli' && v.tailRotorBroken && v.pos.y > (v._lastGroundY ?? -0.78) + 0.35;
      const suspActive = v.domain === 'ground' && v.susp && (
        Math.abs(v.susp.pitch) > 0.002 ||
        Math.abs(v.susp.pitchVel) > 0.004 ||
        Math.abs(v.susp.roll) > 0.002 ||
        Math.abs(v.susp.rollVel) > 0.004 ||
        Math.abs(v.susp.heave) > 0.002 ||
        Math.abs(v.susp.heaveVel) > 0.004
      );
      const stationary =
        !isControlled &&
        !posMovedExternally &&
        !brokenHeliAirborne &&
        !suspActive &&
        Math.abs(v.speed || 0) < 0.02 &&
        Math.abs(v.vy || 0) < 0.02 &&
        v.vel.lengthSq() < 0.0004 &&
        (v.domain === 'water' || v.grounded || v.domain === 'air' || v.domain === 'space');
      if (stationary) {
        v._settledFrames = (v._settledFrames || 0) + 1;
      } else {
        v._settledFrames = 0;
      }

      if (v._settledFrames > 24 && !turretsActive) {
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

      const throttle = isControlled ? ((effectiveInput.forward || 0) - (effectiveInput.backward || 0)) : 0;
      const steer = isControlled ? ((effectiveInput.left || 0) - (effectiveInput.right || 0)) : 0;
      const ascend = isControlled ? ((effectiveInput.up || 0) - (effectiveInput.down || 0)) : 0;
      const boost = isControlled && effectiveInput.boost ? 1.45 : 1.0;

      if (v.domain === 'ground') {
        const nextBraking = Boolean(
          isControlled && (effectiveInput.handbrake || (throttle < -0.1 && v.speed > 0.35) || (throttle > 0.1 && v.speed < -0.35))
        );
        if (v.braking !== nextBraking) {
          v.braking = nextBraking;
          this.syncLightMaterials(v);
        }
        const blownCount = v.blownTireCount || 0;
        const tireSpeedMult = blownCount > 0 ? Math.max(0.46, 1 - blownCount * 0.14) : 1.0;
        const leftBlown = (v.blownTires?.[0] ? 1 : 0) + (v.blownTires?.[2] ? 1 : 0);
        const rightBlown = (v.blownTires?.[1] ? 1 : 0) + (v.blownTires?.[3] ? 1 : 0);
        v.steerAngle = THREE.MathUtils.lerp(v.steerAngle || 0, steer, Math.min(1, dt * 10));
        const accel = throttle * v.spec.accel * boost * (blownCount > 0 ? Math.max(0.62, 1 - blownCount * 0.09) : 1.0);
        v.speed += accel * dt;
        const drag = isControlled && effectiveInput.handbrake ? 5.5 : throttle === 0 ? 2.6 : 0.7 + blownCount * 0.18;
        v.speed *= Math.max(0, 1 - drag * dt);
        v.speed = THREE.MathUtils.clamp(v.speed, -v.spec.maxSpeed * 0.4 * tireSpeedMult, v.spec.maxSpeed * boost * tireSpeedMult);

        if (Math.abs(v.speed) > 0.25) {
          const steerSign = v.speed >= 0 ? 1 : -1;
          v.yaw += steer * v.spec.turnRate * steerSign * Math.min(1, Math.abs(v.speed) / 6) * dt;
          if (blownCount > 0 && Math.abs(v.speed) > 1.0) {
            const pullSign = leftBlown - rightBlown;
            const wobble = Math.sin(nowSec * 14.5) * 0.18 * blownCount;
            v.yaw += (pullSign * 0.42 + wobble) * steerSign * Math.min(1, Math.abs(v.speed) / 14) * dt;
          }
        }
        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);
        const stepX = fx * v.speed * dt;
        const stepZ = fz * v.speed * dt;
        const nx = THREE.MathUtils.clamp(v.pos.x + stepX, DANYANG_BOUNDS.minX + 12, DANYANG_BOUNDS.maxX - 12);
        const nz = THREE.MathUtils.clamp(v.pos.z + stepZ, DANYANG_BOUNDS.minZ + 12, DANYANG_BOUNDS.maxZ - 12);

        // V7.6+V8.0 3-Sphere Longitudinal Hull Anti-Clip Collision + Bridge-Over-Water Support (万善大桥 / 开泰桥 / 练湖跨湖桥!)
        const hasBridgeDeck = (px, pz) => {
          if (!this.collider) return false;
          const deckY = this.collider.floorAt(px, pz, v.pos.y + 1.45, WATER_Y + 0.15, v.pos.y, false);
          return deckY !== null && deckY > WATER_Y + 0.15;
        };
        const wetBlocked = (px, pz) => isInWaterXZ(px, pz) && !hasBridgeDeck(px, pz);
        const canGo = (tx, tz) => {
          if (wetBlocked(tx, tz) || wetBlocked(tx + fx * 1.35, tz + fz * 1.35) || wetBlocked(tx - fx * 1.30, tz - fz * 1.30)) return false;
          if (!this.collider) return true;
          const yCheck = v.pos.y + 0.24;
          return (
            !this.collider.blocked(tx, yCheck, tz, 1.82, 0.94) &&
            !this.collider.blocked(tx + fx * 1.34, yCheck, tz + fz * 1.34, 1.72, 0.92) &&
            !this.collider.blocked(tx - fx * 1.30, yCheck, tz - fz * 1.30, 1.72, 0.92)
          );
        };
        if (destructibles?.checkVehicleRamming) {
          destructibles.checkVehicleRamming(v, onDestructibleExplosion);
        }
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

        // Realistic 4-Wheel Slope Pitch/Roll Alignment + Ledge Gravity + V9.1 RaycastVehicle 4-Wheel Spring-Damper Suspension
        const fy = this.collider?.floorAt(v.pos.x, v.pos.z, v.pos.y + 1.05, v.pos.y - 3.6);
        const wheelGroundY = [fy ?? v.pos.y, fy ?? v.pos.y, fy ?? v.pos.y, fy ?? v.pos.y];
        const prevVy = v.vy;
        const wasGrounded = v._wasGrounded !== false;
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
          wheelGroundY[0] = yFL; wheelGroundY[1] = yFR; wheelGroundY[2] = yRL; wheelGroundY[3] = yRR;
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

        // V9.1 2nd-Order Spring-Damper Chassis Dynamics (Throttle Squat / Brake Dive / Centrifugal Body Roll / Landing Heave)
        const susp = v.susp || (v.susp = { pitch: 0, pitchVel: 0, roll: 0, rollVel: 0, heave: 0, heaveVel: 0, wheelComp: [0, 0, 0, 0] });
        const dtSafe = Math.max(0.006, Math.min(0.1, dt));
        const subDt = Math.min(0.033, dt);
        const rawALong = (v.speed - (v._prevSpeed ?? v.speed)) / dtSafe;
        v._prevSpeed = v.speed;
        let dYawStep = v.yaw - (v._prevYaw ?? v.yaw);
        while (dYawStep > Math.PI) dYawStep -= Math.PI * 2;
        while (dYawStep < -Math.PI) dYawStep += Math.PI * 2;
        v._prevYaw = v.yaw;
        const yawRate = THREE.MathUtils.clamp(dYawStep / dtSafe, -4.5, 4.5);
        const aLong = v.grounded ? THREE.MathUtils.clamp(rawALong, -30, 26) : 0;
        const aLat = v.grounded ? THREE.MathUtils.clamp(v.speed * yawRate, -28, 28) : 0;

        if (!wasGrounded && v.grounded && prevVy < -1.1) {
          susp.heaveVel += THREE.MathUtils.clamp(prevVy * 0.22, -1.65, -0.18);
        }
        v._wasGrounded = v.grounded;

        const isCoupe = v.type === 'coupe';
        const kPitch = isCoupe ? 56 : 40;
        const cPitch = isCoupe ? 11.8 : 9.2;
        const pitchGain = isCoupe ? 0.0036 : 0.0052;
        const kRoll = isCoupe ? 62 : 38;
        const cRoll = isCoupe ? 12.4 : 8.8;
        const rollGain = isCoupe ? 0.0034 : 0.0054;
        const kHeave = isCoupe ? 68 : 48;
        const cHeave = isCoupe ? 11.5 : 8.6;

        // Under Three.js 'YXZ' with -Z forward & +X right:
        // +pitch lifts nose UP (throttle squat), -pitch dips nose DOWN (brake dive);
        // -roll leans chassis outward to the right on a left turn (aLat > 0 -> yawRate > 0).
        const targetSuspPitch = THREE.MathUtils.clamp(aLong * pitchGain, -0.095, 0.085);
        const targetSuspRoll = THREE.MathUtils.clamp(-aLat * rollGain, -0.115, 0.115);

        susp.pitchVel += ((targetSuspPitch - susp.pitch) * kPitch - susp.pitchVel * cPitch) * subDt;
        susp.pitch = THREE.MathUtils.clamp(susp.pitch + susp.pitchVel * subDt, -0.13, 0.12);
        susp.rollVel += ((targetSuspRoll - susp.roll) * kRoll - susp.rollVel * cRoll) * subDt;
        susp.roll = THREE.MathUtils.clamp(susp.roll + susp.rollVel * subDt, -0.15, 0.15);
        susp.heaveVel += (-susp.heave * kHeave - susp.heaveVel * cHeave) * subDt;
        susp.heave = THREE.MathUtils.clamp(susp.heave + susp.heaveVel * subDt, -0.14, 0.12);

        v.pitch = (v.terrainPitch || 0) + susp.pitch;
        const tireRollLean = (rightBlown - leftBlown) * 0.055;
        v.roll = (v.terrainRoll || 0) + tireRollLean + susp.roll;
        for (const w of v.refs.wheels) w.rotation.x -= (v.speed * dt) / 0.4;
        for (const fw of v.refs.frontWheels) fw.rotation.y = THREE.MathUtils.lerp(fw.rotation.y, steer * 0.45, Math.min(1, dt * 12));

        // Per-wheel independent suspension vertical articulation (keeps tires glued to asphalt during dive/roll/curbs!)
        if (v.refs.wheelPivots?.length === 4 && v.refs.wheelLocals?.length === 4) {
          const refFloor = fy ?? v.pos.y;
          const compLerp = Math.min(1, dt * 18);
          for (let wi = 0; wi < 4; wi++) {
            const pivot = v.refs.wheelPivots[wi];
            const wl = v.refs.wheelLocals[wi];
            if (!pivot || !wl) continue;
            const groundDelta = v.grounded ? THREE.MathUtils.clamp(wheelGroundY[wi] - refFloor, -0.10, 0.12) : -0.06;
            const targetComp = THREE.MathUtils.clamp(
              groundDelta - susp.heave + wl.z * susp.pitch - wl.x * susp.roll - (v.blownTires?.[wi] ? 0.05 : 0),
              -0.11,
              0.14
            );
            susp.wheelComp[wi] = THREE.MathUtils.lerp(susp.wheelComp[wi] || 0, targetComp, compLerp);
            pivot.position.y = wl.y + susp.wheelComp[wi];
          }
        }

        // V5.3 Metal Rim-on-Asphalt Orange Sparks when rolling on blown tires (>3.2 m/s)
        if (blownCount > 0 && Math.abs(v.speed) > 3.2 && v.refs?.wheelLocals?.length) {
          v.rimSparkAcc = (v.rimSparkAcc || 0) + dt;
          if (v.rimSparkAcc >= 0.075) {
            v.rimSparkAcc = 0;
            const cy = Math.cos(v.yaw);
            const sy = Math.sin(v.yaw);
            for (let wi = 0; wi < 4; wi++) {
              if (!v.blownTires[wi]) continue;
              const wl = v.refs.wheelLocals[wi];
              if (!wl) continue;
              const wx = v.pos.x + wl.x * cy + wl.z * sy;
              const wz = v.pos.z - wl.x * sy + wl.z * cy;
              this.vfx?.spawnFuseSpark?.({ x: wx, y: v.pos.y + 0.10, z: wz }, 0xff9d2e, 2, 0.78);
            }
          }
        }

        // V5.5 Ground Drift Rear Tire-Skid Marks (0 extra DC via VFXPool.decals!) + Tire Smoke + Screech
        const isDrifting =
          v.grounded &&
          Math.abs(v.speed) > 7.2 &&
          ((isControlled && effectiveInput.handbrake) || Math.abs(steer) > 0.65);
        if (isDrifting) {
          v.skidAcc = (v.skidAcc || 0) + dt;
          if (v.skidAcc >= 0.055) {
            v.skidAcc = 0;
            const cyS = Math.cos(v.yaw);
            const syS = Math.sin(v.yaw);
            const rearWheels = v.refs?.wheelLocals?.length
              ? v.refs.wheelLocals.filter((wl) => wl && wl.z > 0)
              : [];
            const targets = rearWheels.length >= 2
              ? rearWheels
              : [{ x: -0.92, z: 1.42 }, { x: 0.92, z: 1.42 }];
            for (let rwi = 0; rwi < targets.length; rwi++) {
              const rw = targets[rwi];
              const wx = v.pos.x + rw.x * cyS + rw.z * syS;
              const wz = v.pos.z - rw.x * syS + rw.z * cyS;
              this.vfx?.spawnTireSkid?.({ x: wx, y: v.pos.y, z: wz }, v.yaw, 1.85, 7.4);
              this.skidMarksSpawned++;
            }
            v.skidSmokeStep = ((v.skidSmokeStep || 0) + 1) % 3;
            if (v.skidSmokeStep === 0 && this.vfx?.smokeItems) {
              const rw = targets[0];
              const wx = v.pos.x + rw.x * cyS + rw.z * syS;
              const wz = v.pos.z - rw.x * syS + rw.z * cyS;
              if (this.vfx.smokeItems.length >= 64) this.vfx.smokeItems.shift();
              this.vfx.smokeItems.push({
                x: wx,
                y: v.pos.y + 0.32,
                z: wz,
                baseRadius: 0.56 + Math.random() * 0.24,
                color: 0xd8dce0,
                life: 0.85,
                maxLife: 0.85,
                spin: (Math.random() - 0.5) * 1.4,
                phase: Math.random() * 6.28,
                isBlastSmoke: true,
              });
            }
            if (typeof onVehicleDrift === 'function') onVehicleDrift(v);
          }
        }

        // V5.5 Nitro / Shift Boost Exhaust Afterburner Sparks from rear tailpipes
        if (isControlled && effectiveInput.boost && throttle > 0.2 && Math.abs(v.speed) > 2.2) {
          v.boostSparkAcc = (v.boostSparkAcc || 0) + dt;
          if (v.boostSparkAcc >= 0.05) {
            v.boostSparkAcc = 0;
            const cyB = Math.cos(v.yaw);
            const syB = Math.sin(v.yaw);
            const tailZ = (VEHICLE_BOUNDS[v.type]?.hz || 2.35) + 0.08;
            for (const sideX of [-0.52, 0.52]) {
              const ex = v.pos.x + sideX * cyB + tailZ * syB;
              const ez = v.pos.z - sideX * syB + tailZ * cyB;
              this.vfx?.spawnFuseSpark?.({ x: ex, y: v.pos.y + 0.34, z: ez }, sideX < 0 ? 0x62eeff : 0xff9d3a, 2, 0.88);
            }
            this.boostBursts++;
          }
        }
      } else if (v.domain === 'water') {
        v.steerAngle = THREE.MathUtils.lerp(v.steerAngle || 0, steer, Math.min(1, dt * 10));
        v.speed += throttle * v.spec.accel * boost * dt;
        v.speed *= Math.max(0, 1 - 1.45 * dt);
        v.speed = THREE.MathUtils.clamp(v.speed, -8, v.spec.maxSpeed * boost);
        v.yaw += steer * v.spec.turnRate * (0.35 + 0.65 * Math.min(1, Math.abs(v.speed) / 6)) * dt;

        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        let nx = v.pos.x + fx * v.speed * dt;
        let nz = v.pos.z + fz * v.speed * dt;
        const inCanal = isInDanyangCanalXZ(v.pos.x, v.pos.z);
        if (inCanal) {
          nx = THREE.MathUtils.clamp(nx, DANYANG_BOUNDS.minX + 12, DANYANG_BOUNDS.maxX - 12);
          nz = THREE.MathUtils.clamp(nz, DANYANG_BOUNDS.minZ + 12, DANYANG_BOUNDS.maxZ - 12);
          const waterOk = isInWaterXZ(nx, nz) && isInsideDanyangBounds(nx, nz);
          const blocked = !waterOk || this.collider?.blocked(nx, WATER_Y + 0.35, nz, 1.2, 1.35);
          if (!blocked) {
            v.pos.x = nx;
            v.pos.z = nz;
          } else {
            v.speed *= -0.3;
          }
        } else {
          const bounds = isInLianLakeXZ(v.pos.x, v.pos.z) ? LIAN_LAKE_BOUNDS : POND_BOUNDS;
          nx = THREE.MathUtils.clamp(nx, bounds.minX + 4, bounds.maxX - 4);
          nz = THREE.MathUtils.clamp(nz, bounds.minZ + 4, bounds.maxZ - 4);
          const blocked = !isInWaterXZ(nx, nz) || this.collider?.blocked(nx, WATER_Y + 0.35, nz, 1.2, 1.35);
          if (!blocked) {
            v.pos.x = nx;
            v.pos.z = nz;
          } else {
            v.speed *= -0.3;
          }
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
        const tailBrokenHeli = v.type === 'heli' && v.tailRotorBroken;
        const heliAirborne = v.pos.y > (v._lastGroundY ?? -0.78) + 0.35;
        const yawRate = isControlled ? (((effectiveInput.yawLeft || 0) - (effectiveInput.yawRight || 0)) + steer * 0.65) : 0;
        v.yaw += yawRate * v.spec.turnRate * dt;
        if (tailBrokenHeli && (isControlled || heliAirborne)) {
          v.yaw += 2.95 * dt;
        }

        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);

        const fwdAcc = throttle * v.spec.accel * boost;
        const strafeAcc = isControlled ? ((effectiveInput.strafeRight || 0) - (effectiveInput.strafeLeft || 0)) * v.spec.accel * 0.55 : 0;
        const vertAcc = isControlled
          ? ascend * (isSpace ? (boost > 1 ? 140 : 75) : (tailBrokenHeli ? 4.5 : 24)) * (v.type === 'vtol' ? 1.4 : 1.0)
          : 0;

        v.vel.x += (fx * fwdAcc + rx * strafeAcc) * dt;
        v.vel.z += (fz * fwdAcc + rz * strafeAcc) * dt;
        v.vel.y += vertAcc * dt;

        const damp = inZeroG ? 0.45 : isControlled ? 1.5 : 2.8;
        v.vel.multiplyScalar(Math.max(0, 1 - damp * dt));
        if (!isControlled && !inZeroG) v.vel.y -= 9.81 * dt;
        if (tailBrokenHeli && heliAirborne) {
          v.vel.y = Math.min(v.vel.y - 4.8 * dt, -3.2);
        }

        const maxS = v.spec.maxSpeed * boost;
        if (v.vel.length() > maxS) v.vel.setLength(maxS);

        // Realistic 3D Building & Canopy Collision Rejection below y < 48m (ZERO helicopters flying through buildings!)
        const bSpec = VEHICLE_BOUNDS[v.type] || VEHICLE_BOUNDS.heli;
        let nextX = v.pos.x + v.vel.x * dt;
        let nextY = Math.min(SPACE_STATION_Y + 450, v.pos.y + v.vel.y * dt);
        let nextZ = v.pos.z + v.vel.z * dt;

        if (this.collider && Math.min(v.pos.y, nextY) < 115) {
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
        v._lastGroundY = groundY;
        if (v.pos.y < groundY + 0.08) {
          v.pos.y = groundY + 0.08;
          if (v.vel.y < 0) v.vel.y = 0;
          v.vel.x *= 0.82;
          v.vel.z *= 0.82;
        }
        v.speed = v.vel.length();

        const targetPitch = isControlled ? (-throttle * (isSpace ? 0.42 : 0.24) + (isSpace && ascend > 0 ? 0.35 : 0)) : 0;
        const tailOscRoll = tailBrokenHeli && heliAirborne ? Math.sin(nowSec * 6.4) * 0.24 : 0;
        const targetRoll = (isControlled ? (steer * 0.28) : 0) + tailOscRoll;
        v.pitch = THREE.MathUtils.lerp(v.pitch, targetPitch, Math.min(1, dt * 6));
        v.roll = THREE.MathUtils.lerp(v.roll, targetRoll, Math.min(1, dt * 6));

        if (tailBrokenHeli && v.group.visible && this.vfx?.smokeItems) {
          v.rimSparkAcc = (v.rimSparkAcc || 0) + dt;
          if (v.rimSparkAcc >= 0.18) {
            v.rimSparkAcc = 0;
            const tr = v.refs.tailRotorLocal || { x: 0.22, y: 2.08, z: 5.76 };
            const cy = Math.cos(v.yaw);
            const sy = Math.sin(v.yaw);
            const txW = v.pos.x + tr.x * cy + tr.z * sy;
            const tyW = v.pos.y + tr.y;
            const tzW = v.pos.z - tr.x * sy + tr.z * cy;
            if (this.vfx.smokeItems.length >= 64) this.vfx.smokeItems.shift();
            this.vfx.smokeItems.push({
              x: txW, y: tyW, z: tzW,
              baseRadius: 0.92 + Math.random() * 0.35,
              color: 0x33302d,
              life: 1.75,
              maxLife: 1.75,
              spin: (Math.random() - 0.5) * 1.6,
              phase: Math.random() * 6.28,
              isBlastSmoke: true,
            });
            this.vfx.spawnFuseSpark?.({ x: txW, y: tyW, z: tzW }, 0xff8b2e, 2, 0.85);
          }
        }

        for (let r = 0; r < v.refs.rotors.length; r++) {
          const spin = isControlled || v.pos.y > groundY + 0.5 ? 28 : 2.5;
          if (r === 0) v.refs.rotors[r].rotation.y += spin * dt;
          else v.refs.rotors[r].rotation.x += (tailBrokenHeli ? 3.2 : spin * 1.4) * dt;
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
      v.group.position.set(v.pos.x, v.pos.y + (v.domain === 'ground' ? (v.susp?.heave || 0) : 0), v.pos.z);
      v.group.rotation.set(v.pitch, v.yaw, v.roll, 'YXZ');
    }

    // Update single shared headlight / aircraft belly searchlight SpotLight pool (0 extra SpotLights / 0 shader recompiles!)
    if (this.sharedHeadlight) {
      const litVeh =
        activeVehicle?.headlightsOn && activeVehicle.refs?.hasHeadlight
          ? activeVehicle
          : this.vehicles.find((x) => x.headlightsOn && x.refs?.hasHeadlight && x.group.visible);
      if (litVeh) {
        const fx = -Math.sin(litVeh.yaw);
        const fz = -Math.cos(litVeh.yaw);
        const fwdOff = Math.abs(litVeh.refs.headlightOffsetZ || 2.3);
        const isAir = litVeh.domain === 'air' || litVeh.domain === 'space';
        if (isAir) {
          this.sharedHeadlight.color.setHex(0xe8f7ff);
          this.sharedHeadlight.distance = 128;
          this.sharedHeadlight.angle = Math.PI * 0.22;
          this.sharedHeadlight.penumbra = 0.48;
          this.sharedHeadlight.position.set(litVeh.pos.x + fx * fwdOff, litVeh.pos.y + 0.35, litVeh.pos.z + fz * fwdOff);
          this.sharedHeadlight.target.position.set(litVeh.pos.x + fx * 30, litVeh.pos.y - 34, litVeh.pos.z + fz * 30);
          this.sharedHeadlight.target.updateMatrixWorld();
          this.sharedHeadlight.intensity = 135;
        } else {
          this.sharedHeadlight.color.setHex(0xfff1d6);
          this.sharedHeadlight.distance = 56;
          this.sharedHeadlight.angle = Math.PI * 0.28;
          this.sharedHeadlight.penumbra = 0.55;
          this.sharedHeadlight.position.set(litVeh.pos.x + fx * fwdOff, litVeh.pos.y + 1.0, litVeh.pos.z + fz * fwdOff);
          this.sharedHeadlight.target.position.set(litVeh.pos.x + fx * 26, litVeh.pos.y + 0.25, litVeh.pos.z + fz * 26);
          this.sharedHeadlight.target.updateMatrixWorld();
          this.sharedHeadlight.intensity = 44;
        }
      } else {
        this.sharedHeadlight.intensity = 0;
      }
    }
  }
}
