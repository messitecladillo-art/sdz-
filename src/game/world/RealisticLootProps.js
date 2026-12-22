import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { siteToWorld, POND_DRAGON_SHRINE, CANAL_DRAGON_SHRINE } from '../../engine/CampusCoords.js';

const _mergedPropCache = new Map();
const _tmpMat4 = new THREE.Matrix4();
const _tmpPos = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpEuler = new THREE.Euler();
const _tmpScale = new THREE.Vector3(1, 1, 1);

let _mats = null;
function getMats() {
  if (_mats) return _mats;
  _mats = {
    tungsten: new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.34, metalness: 0.84 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd9a846, roughness: 0.24, metalness: 0.88 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xb86b3a, roughness: 0.32, metalness: 0.82 }),
    coreGlow: new THREE.MeshBasicMaterial({ color: 0xff4632, toneMapped: false }),
    glass: new THREE.MeshStandardMaterial({ color: 0x9cd8e8, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.55 }),
    olive: new THREE.MeshStandardMaterial({ color: 0x3b4834, roughness: 0.72, metalness: 0.12 }),
    tanVest: new THREE.MeshStandardMaterial({ color: 0x8f7e5c, roughness: 0.78, metalness: 0.08 }),
    darkFabric: new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.84, metalness: 0.08 }),
    porcelainWhite: new THREE.MeshStandardMaterial({ color: 0xedf1f6, roughness: 0.22, metalness: 0.12 }),
    porcelainBlue: new THREE.MeshStandardMaterial({ color: 0x1b4f9c, roughness: 0.26, metalness: 0.14 }),
    beigePlastic: new THREE.MeshStandardMaterial({ color: 0xd4ccb8, roughness: 0.58, metalness: 0.05 }),
    pcbGreen: new THREE.MeshStandardMaterial({ color: 0x195e34, roughness: 0.44, metalness: 0.22 }),
    silicon: new THREE.MeshStandardMaterial({ color: 0x1c1e22, roughness: 0.36, metalness: 0.45 }),
    kraft: new THREE.MeshStandardMaterial({ color: 0xc29c6b, roughness: 0.88, metalness: 0.02 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xf4eee0, roughness: 0.92, metalness: 0.0 }),
    waxRed: new THREE.MeshStandardMaterial({ color: 0xa61f1c, roughness: 0.40, metalness: 0.12 }),
    ammoSteel: new THREE.MeshStandardMaterial({ color: 0x374330, roughness: 0.46, metalness: 0.64 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd6b04d, roughness: 0.26, metalness: 0.90 }),
    ceramicBlk: new THREE.MeshStandardMaterial({ color: 0x1f2328, roughness: 0.34, metalness: 0.36 }),
    medRed: new THREE.MeshStandardMaterial({ color: 0xb52a28, roughness: 0.62, metalness: 0.08 }),
    medWhite: new THREE.MeshStandardMaterial({ color: 0xf5f7fa, roughness: 0.52, metalness: 0.04 }),
    ampouleCyan: new THREE.MeshBasicMaterial({ color: 0x4df2d8, toneMapped: false }),
    nadeSmoke: new THREE.MeshStandardMaterial({ color: 0x808991, roughness: 0.52, metalness: 0.35 }),
    nadeStun: new THREE.MeshStandardMaterial({ color: 0x2c5c8a, roughness: 0.48, metalness: 0.42 }),
    vertexPbr: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.32 }),
  };
  return _mats;
}

function collectPart(bucketMap, M, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (!g.attributes.normal) g.computeVertexNormals();
  // Strip UVs if inconsistent so mergeGeometries never fails across primitives
  if (g.attributes.uv) g.deleteAttribute('uv');
  _tmpPos.set(x, y, z);
  _tmpEuler.set(rx, ry, rz);
  _tmpQuat.setFromEuler(_tmpEuler);
  _tmpMat4.compose(_tmpPos, _tmpQuat, _tmpScale);
  g.applyMatrix4(_tmpMat4);
  geo.dispose();
  // Merge all opaque standard parts into 1 single vertex-colored MeshStandardMaterial (1 DC per prop!)
  let bucketMat = mat;
  if (!mat.transparent && !mat.isMeshBasicMaterial) {
    const count = g.attributes.position.count;
    const cols = new Float32Array(count * 3);
    const r = mat.color.r;
    const gr = mat.color.g;
    const b = mat.color.b;
    for (let i = 0; i < count; i++) {
      cols[i * 3] = r;
      cols[i * 3 + 1] = gr;
      cols[i * 3 + 2] = b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    bucketMat = M.vertexPbr;
  }
  let arr = bucketMap.get(bucketMat);
  if (!arr) {
    arr = [];
    bucketMap.set(bucketMat, arr);
  }
  arr.push(g);
  return bucketMat;
}

function getMergedPropParts(propType) {
  if (_mergedPropCache.has(propType)) return _mergedPropCache.get(propType);
  const M = getMats();
  const buckets = new Map();
  let rawPartCount = 0;
  const addPart = (_g, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    rawPartCount++;
    return collectPart(buckets, M, geo, mat, x, y, z, rx, ry, rz);
  };
  let accentMat = null;
  const g = null;

  if (propType === 'mandel_core') {
    // 1:1 曼德尔·16:40阈限磁芯 (0.30m 钨钢屏蔽筒 + 三匝铜线圈 + 透视红炽核心 + 提手)
    addPart(g, new THREE.CylinderGeometry(0.115, 0.125, 0.045, 16), M.tungsten, 0, 0.022, 0);
    addPart(g, new THREE.CylinderGeometry(0.115, 0.115, 0.045, 16), M.tungsten, 0, 0.275, 0);
    addPart(g, new THREE.CylinderGeometry(0.088, 0.088, 0.21, 16), M.glass, 0, 0.148, 0);
    accentMat = addPart(g, new THREE.CylinderGeometry(0.046, 0.046, 0.18, 12), M.coreGlow, 0, 0.148, 0);
    for (let i = 0; i < 3; i++) {
      addPart(g, new THREE.TorusGeometry(0.105, 0.013, 6, 18), M.copper, 0, 0.085 + i * 0.062, 0, Math.PI / 2, 0, 0);
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      addPart(g, new THREE.CylinderGeometry(0.011, 0.011, 0.25, 6), M.gold, Math.cos(a) * 0.106, 0.148, Math.sin(a) * 0.106);
    }
    addPart(g, new THREE.TorusGeometry(0.065, 0.010, 6, 14, Math.PI), M.gold, 0, 0.296, 0);
  } else if (propType === 'gold_armor') {
    // 1:1 四级金钟满配防弹衣 + 三联弹匣袋 + FAST战术头盔（并排陈列）
    addPart(g, new THREE.BoxGeometry(0.36, 0.42, 0.14), M.tanVest, -0.10, 0.21, 0, -0.14, 0.15, 0);
    addPart(g, new THREE.BoxGeometry(0.28, 0.34, 0.16), M.ceramicBlk, -0.10, 0.22, 0.01, -0.14, 0.15, 0);
    for (let i = -1; i <= 1; i++) {
      addPart(g, new THREE.BoxGeometry(0.072, 0.145, 0.055), M.tanVest, -0.10 + i * 0.09, 0.14, 0.095, -0.14, 0.15, 0);
      addPart(g, new THREE.BoxGeometry(0.068, 0.024, 0.060), M.gold, -0.10 + i * 0.09, 0.20, 0.098, -0.14, 0.15, 0);
    }
    // Shoulder straps
    addPart(g, new THREE.BoxGeometry(0.07, 0.06, 0.15), M.gold, -0.22, 0.42, -0.02);
    addPart(g, new THREE.BoxGeometry(0.07, 0.06, 0.15), M.gold, 0.02, 0.42, -0.02);
    // FAST ballistic helmet with NVG shroud beside the plate carrier
    addPart(g, new THREE.SphereGeometry(0.135, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), M.tanVest, 0.22, 0.07, 0.06);
    addPart(g, new THREE.BoxGeometry(0.062, 0.048, 0.036), M.gold, 0.22, 0.15, 0.185);
    accentMat = addPart(g, new THREE.BoxGeometry(0.12, 0.022, 0.022), M.gold, -0.10, 0.34, 0.09);
  } else if (propType === 'porcelain_armor') {
    // 1:1 三级青花陶瓷重甲 (青白釉防弹胸板 + 侧护围 + 领护)
    addPart(g, new THREE.BoxGeometry(0.36, 0.40, 0.13), M.darkFabric, 0, 0.20, 0, -0.12, 0, 0);
    addPart(g, new THREE.BoxGeometry(0.29, 0.34, 0.045), M.porcelainWhite, 0, 0.22, 0.065, -0.12, 0, 0);
    addPart(g, new THREE.BoxGeometry(0.24, 0.055, 0.050), M.porcelainBlue, 0, 0.31, 0.068, -0.12, 0, 0);
    addPart(g, new THREE.BoxGeometry(0.24, 0.045, 0.050), M.porcelainBlue, 0, 0.13, 0.088, -0.12, 0, 0);
    addPart(g, new THREE.BoxGeometry(0.08, 0.18, 0.09), M.porcelainWhite, -0.22, 0.13, 0.02, 0, 0.35, 0);
    addPart(g, new THREE.BoxGeometry(0.08, 0.18, 0.09), M.porcelainWhite, 0.22, 0.13, 0.02, 0, -0.35, 0);
    accentMat = addPart(g, new THREE.CylinderGeometry(0.042, 0.042, 0.02, 12), M.porcelainBlue, 0, 0.22, 0.092, Math.PI / 2, 0, 0);
  } else if (propType === 'retro_crt') {
    // 1:1 1998 复古 CRT 显像管外壳 + 裸露绿色显像主板 (电解电容/金手指/陶瓷CPU/排线)
    addPart(g, new THREE.BoxGeometry(0.34, 0.26, 0.22), M.beigePlastic, -0.06, 0.13, -0.04);
    addPart(g, new THREE.BoxGeometry(0.26, 0.19, 0.03), M.silicon, -0.06, 0.145, 0.066);
    addPart(g, new THREE.BoxGeometry(0.24, 0.17, 0.02), M.glass, -0.06, 0.145, 0.078);
    // Open green PCB motherboard laid right in front of the CRT
    addPart(g, new THREE.BoxGeometry(0.28, 0.016, 0.20), M.pcbGreen, 0.14, 0.012, 0.13, 0, 0.22, 0);
    addPart(g, new THREE.BoxGeometry(0.068, 0.024, 0.068), M.silicon, 0.13, 0.028, 0.12, 0, 0.22, 0);
    addPart(g, new THREE.BoxGeometry(0.16, 0.018, 0.018), M.gold, 0.14, 0.022, 0.22, 0, 0.22, 0);
    for (let i = 0; i < 4; i++) {
      addPart(g, new THREE.CylinderGeometry(0.012, 0.012, 0.038, 8), M.tungsten, 0.05 + i * 0.035, 0.034, 0.07);
    }
    accentMat = addPart(g, new THREE.BoxGeometry(0.03, 0.012, 0.012), M.ampouleCyan, 0.06, 0.035, 0.075);
  } else if (propType === 'secret_exam') {
    // 1:1 高三(013) 绝版金墨牛皮纸密卷袋 + 红蜡封章 + 散落答题纸 + 黄铜钢笔
    addPart(g, new THREE.BoxGeometry(0.32, 0.028, 0.23), M.kraft, 0, 0.016, 0, 0, 0.18, 0);
    addPart(g, new THREE.BoxGeometry(0.29, 0.014, 0.20), M.paper, 0.04, 0.035, -0.02, 0, -0.12, 0);
    addPart(g, new THREE.BoxGeometry(0.28, 0.008, 0.19), M.paper, -0.03, 0.046, 0.02, 0, 0.08, 0);
    // Vermilion wax seal + cotton tie + gold fountain pen
    accentMat = addPart(g, new THREE.CylinderGeometry(0.034, 0.036, 0.012, 12), M.waxRed, 0.06, 0.054, 0.04);
    addPart(g, new THREE.BoxGeometry(0.33, 0.006, 0.012), M.waxRed, 0, 0.032, 0, 0, 0.18, 0);
    addPart(g, new THREE.CylinderGeometry(0.007, 0.005, 0.16, 8), M.gold, -0.10, 0.058, 0.08, 0, 0.45, Math.PI / 2);
  } else if (propType === 'grenade_case') {
    // 1:1 战术四联投掷物敞口托盘 (M67破片 / 白带烟雾 / 蓝带震撼 / 赤红铝热 四枚实体手雷)
    addPart(g, new THREE.BoxGeometry(0.38, 0.055, 0.24), M.darkFabric, 0, 0.028, 0);
    addPart(g, new THREE.BoxGeometry(0.38, 0.16, 0.028), M.olive, 0, 0.11, -0.11, -0.35, 0, 0);
    // 1. M67 Frag (olive sphere + fuse)
    addPart(g, new THREE.SphereGeometry(0.044, 10, 8), M.olive, -0.125, 0.095, 0.01);
    addPart(g, new THREE.CylinderGeometry(0.012, 0.014, 0.035, 8), M.gold, -0.125, 0.145, 0.01);
    // 2. Smoke canister
    addPart(g, new THREE.CylinderGeometry(0.036, 0.036, 0.135, 10), M.nadeSmoke, -0.042, 0.115, 0.01);
    addPart(g, new THREE.CylinderGeometry(0.038, 0.038, 0.022, 10), M.medWhite, -0.042, 0.135, 0.01);
    // 3. Stun / Flashbang
    addPart(g, new THREE.CylinderGeometry(0.033, 0.033, 0.132, 10), M.nadeStun, 0.042, 0.115, 0.01);
    addPart(g, new THREE.CylinderGeometry(0.035, 0.035, 0.020, 10), M.gold, 0.042, 0.142, 0.01);
    // 4. Thermite incendiary
    addPart(g, new THREE.CylinderGeometry(0.037, 0.037, 0.142, 10), M.medRed, 0.125, 0.118, 0.01);
    accentMat = addPart(g, new THREE.CylinderGeometry(0.039, 0.039, 0.024, 10), M.gold, 0.125, 0.145, 0.01);
  } else if (propType === 'ceramic_plates') {
    // 1:1 复合陶瓷防弹插板×2 (双切角黑陶瓷SAPI插板斜倚堆叠 + 尼龙提拉带)
    addPart(g, new THREE.BoxGeometry(0.26, 0.32, 0.028), M.ceramicBlk, -0.04, 0.155, -0.02, -0.26, 0.12, 0);
    addPart(g, new THREE.BoxGeometry(0.26, 0.32, 0.028), M.ceramicBlk, 0.06, 0.148, 0.05, 0.24, -0.18, 0);
    addPart(g, new THREE.BoxGeometry(0.14, 0.036, 0.032), M.medWhite, 0.06, 0.19, 0.052, 0.24, -0.18, 0);
    accentMat = addPart(g, new THREE.BoxGeometry(0.08, 0.022, 0.034), M.gold, -0.04, 0.28, -0.04, -0.26, 0.12, 0);
  } else if (propType === 'ifak_medkit') {
    // 1:1 战术 IFAK 医疗急救包 (血红/沙色拉链包 + 十字白标 + 黑色CAT止血带 + 两支纳米蓝色注射剂)
    addPart(g, new THREE.BoxGeometry(0.24, 0.16, 0.12), M.medRed, -0.04, 0.08, 0, 0, 0.16, 0);
    addPart(g, new THREE.BoxGeometry(0.09, 0.026, 0.014), M.medWhite, -0.04, 0.095, 0.062, 0, 0.16, 0);
    addPart(g, new THREE.BoxGeometry(0.026, 0.09, 0.014), M.medWhite, -0.04, 0.095, 0.062, 0, 0.16, 0);
    // CAT Tourniquet on top
    addPart(g, new THREE.CylinderGeometry(0.024, 0.024, 0.16, 8), M.darkFabric, -0.04, 0.18, 0, 0, 0.16, Math.PI / 2);
    // Two translucent cyan nano-autoinjector pens resting beside the pouch
    accentMat = addPart(g, new THREE.CylinderGeometry(0.012, 0.012, 0.15, 8), M.ampouleCyan, 0.15, 0.014, 0.02, 0, 0.4, Math.PI / 2);
    addPart(g, new THREE.CylinderGeometry(0.012, 0.012, 0.15, 8), M.ampouleCyan, 0.17, 0.014, -0.04, 0, 0.15, Math.PI / 2);
    addPart(g, new THREE.CylinderGeometry(0.014, 0.014, 0.03, 8), M.medWhite, 0.21, 0.014, 0.045, 0, 0.4, Math.PI / 2);
  } else {
    // ammo_can: 1:1 军规 M2A1 5.56/9mm 钢制弹药盒 + 前卡扣 + 提环 + 五发散落黄铜步枪弹
    addPart(g, new THREE.BoxGeometry(0.30, 0.18, 0.15), M.ammoSteel, -0.03, 0.09, 0);
    addPart(g, new THREE.BoxGeometry(0.312, 0.034, 0.162), M.ammoSteel, -0.03, 0.186, 0);
    addPart(g, new THREE.BoxGeometry(0.036, 0.09, 0.025), M.tungsten, -0.186, 0.125, 0);
    addPart(g, new THREE.BoxGeometry(0.18, 0.026, 0.008), M.gold, -0.03, 0.11, 0.077);
    addPart(g, new THREE.TorusGeometry(0.055, 0.008, 6, 12, Math.PI), M.tungsten, -0.03, 0.202, 0, 0, Math.PI / 2, 0);
    // 5 brass rifle cartridges standing/resting beside the ammo can
    for (let i = 0; i < 5; i++) {
      const bx = 0.165 + (i % 3) * 0.026;
      const bz = -0.035 + Math.floor(i / 3) * 0.032;
      addPart(g, new THREE.CylinderGeometry(0.006, 0.007, 0.048, 6), M.brass, bx, 0.024, bz);
      addPart(g, new THREE.ConeGeometry(0.006, 0.022, 6), M.copper, bx, 0.058, bz);
    }
    accentMat = addPart(g, new THREE.BoxGeometry(0.05, 0.012, 0.012), M.gold, -0.03, 0.15, 0.078);
  }

  const mergedParts = [];
  for (const [mat, geos] of buckets.entries()) {
    const mergedGeo = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
    if (geos.length > 1) {
      for (let i = 0; i < geos.length; i++) geos[i].dispose();
    }
    mergedParts.push({ geo: mergedGeo, mat, isAccent: mat === accentMat });
  }
  const entry = { parts: mergedParts, partCount: rawPartCount };
  _mergedPropCache.set(propType, entry);
  return entry;
}

/**
 * SDZGTA V7.6 1:1 真实物理物资 3D 建模器（顶点色按材质合批为 1-3 DC + 零微小投影开销！）
 * 9 种按真实物品尺度与细部特征构造的精细多部件 3D 实体道具。
 */
export function buildRealisticLootProp(propType = 'ammo_can') {
  const { parts, partCount } = getMergedPropParts(propType);
  const g = new THREE.Group();
  g.name = `loot_prop_${propType}`;
  g.userData.propType = propType;
  g.userData.partCount = partCount;
  let accentMesh = null;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    const m = new THREE.Mesh(p.geo, p.mat);
    m.castShadow = false;
    m.receiveShadow = true;
    g.add(m);
    if (p.isAccent) accentMesh = m;
  }
  return { group: g, accentMesh };
}

/**
 * 28 处全图隐秘战术藏匿点 (取代路中央显眼物资箱)：
 * 藏身于楼梯转角底、讲台/书架后、围墙花坛暗格、车库立柱阴影、体育馆看台底、砚池水底龙王坛暗格等处！
 */
export const HIDDEN_LOOT_SPOTS = [
  // --- 校园核心建筑隐秘室内/角落暗格 ---
  { id: 'hide_south_hedge', site: [110.8, 368.5, 0.12], label: '南门灌木石墩暗角', isVault: false, propType: 'ammo_can' },
  { id: 'hide_south_guard', site: [134.8, 366.2, 0.12], label: '东保安亭侧窗暗格', isVault: false, propType: 'ifak_medkit' },
  { id: 'hide_confucius_back', site: [95.2, 344.6, 0.12], label: '孔子像台基后暗格', isVault: false, propType: 'secret_exam' },
  { id: 'hide_laixiu_stair', site: [57.2, 276.4, 0.12], label: '来秀楼一楼楼梯底暗格', isVault: false, propType: 'ceramic_plates' },
  { id: 'hide_laixiu_3f_podium', site: [63.5, 253.8, 7.36], label: '来秀3F讲台内侧密档', isVault: true, propType: 'mandel_core' },
  { id: 'hide_wenchang_pillar', site: [122.4, 294.6, 0.12], label: '文昌西厅立柱盲角', isVault: true, propType: 'porcelain_armor' },
  { id: 'hide_wenchang_stairs', site: [143.2, 276.5, 3.74], label: '文昌二楼转角暗室', isVault: false, propType: 'grenade_case' },
  { id: 'hide_library_shelf', site: [73.4, 173.2, 0.12], label: '图书馆阅览书架夹缝', isVault: false, propType: 'retro_crt' },
  { id: 'hide_dacheng_corridor', site: [106.2, 138.4, 0.12], label: '大成楼西连廊暗槽', isVault: false, propType: 'secret_exam' },
  { id: 'hide_chengda_4f_desk', site: [122.8, 102.6, 11.24], label: '成达4F 013集备室倒扣椅下', isVault: true, propType: 'mandel_core' },
  { id: 'hide_chengda_roof_wall', site: [134.6, 113.5, 11.24], label: '成达顶楼草坪矮墙后', isVault: false, propType: 'gold_armor' },
  { id: 'hide_canteen_n_corner', site: [88.5, 92.4, 0.12], label: '北苑食堂后厨暗角', isVault: false, propType: 'ifak_medkit' },
  { id: 'hide_canteen_s_window', site: [112.4, 306.8, 0.12], label: '文昌苑食堂最里窗口底', isVault: false, propType: 'ceramic_plates' },
  { id: 'hide_archive_case', site: [64.8, 128.5, 0.12], label: '校史馆展柜后暗缝', isVault: false, propType: 'retro_crt' },
  { id: 'hide_arts_alcove', site: [232.6, 236.4, 0.12], label: '音美弧厅幕布后', isVault: false, propType: 'porcelain_armor' },
  { id: 'hide_gym_bleacher', site: [276.4, 168.5, 5.75], label: '体育馆主场看台最底层', isVault: true, propType: 'gold_armor' },
  { id: 'hide_gym_storage', site: [256.8, 152.2, 0.14], label: '体育馆器材室门后', isVault: false, propType: 'grenade_case' },
  { id: 'hide_track_dugout', site: [182.4, 156.2, 0.14], label: '田径场西看台顶棚阴影', isVault: false, propType: 'ammo_can' },
  { id: 'hide_garage_pillar', site: [197.4, 302.5, 0.12], label: '地下车库坡道立柱后', isVault: false, propType: 'grenade_case' },
  { id: 'hide_east_wall_bush', site: [258.2, 260.4, 0.12], label: '东围墙灌木丛深处', isVault: false, propType: 'ceramic_plates' },
  { id: 'hide_west_lot_corner', site: [42.5, 329.8, 0.12], label: '西区停车角铁栏后', isVault: false, propType: 'ammo_can' },
  { id: 'hide_north_gate_shed', site: [152.5, 68.4, 0.12], label: '北苑单车棚深处立柱旁', isVault: false, propType: 'ifak_medkit' },
  // --- 砚池水底龙王府沉没秘宝 (需潜水下潜 -4.35m 搜寻！) ---
  {
    id: 'hide_yanchi_dragon_vault',
    world: [POND_DRAGON_SHRINE.x + 2.55, POND_DRAGON_SHRINE.y + 0.08, POND_DRAGON_SHRINE.z + 1.45],
    label: '砚池水底 · 龙王玄玉暗格',
    isVault: true,
    underwater: true,
    propType: 'mandel_core',
  },
  {
    id: 'hide_yanchi_dragon_relic',
    world: [POND_DRAGON_SHRINE.x - 2.35, POND_DRAGON_SHRINE.y + 0.08, POND_DRAGON_SHRINE.z - 1.65],
    label: '砚池深潭 · 沉水青花重甲',
    isVault: true,
    underwater: true,
    propType: 'porcelain_armor',
  },
  // --- 1.4km 丹阳外环隐秘藏匿点 ---
  { id: 'hide_outer_xinmin_bus', world: [-38.5, -0.55, 224.0], label: '新民西路公交站牌后', isVault: false, propType: 'secret_exam' },
  { id: 'hide_outer_freight_crate', world: [-18.5, -0.52, -338.0], label: '北环运河集装箱夹缝', isVault: true, propType: 'gold_armor' },
  { id: 'hide_outer_helipad_edge', world: [374.5, 5.82, -29.5], label: '东环停机坪护栏死角', isVault: true, propType: 'retro_crt' },
  { id: 'hide_outer_lianhu_dock', world: [-264.0, -0.45, 138.0], label: '练湖芦苇栈道底', isVault: false, propType: 'grenade_case' },
  // --- V8.0 丹阳主城一期（7.86 km²）1:1 特色隐秘高价值藏匿点 ---
  { id: 'hide_city_wanshan_7f', world: [1661.59, 31.80, 82.1], label: '万善塔7F · 崇祯古铜塔刹暗龛', isVault: true, propType: 'mandel_core' },
  { id: 'hide_city_canal_shrine', world: [CANAL_DRAGON_SHRINE.x + 2.4, CANAL_DRAGON_SHRINE.y + 0.08, CANAL_DRAGON_SHRINE.z + 1.4], label: '京杭大运河水底 · 镇水玄玉匣', isVault: true, underwater: true, propType: 'porcelain_armor' },
  { id: 'hide_city_glasses_atrium', world: [1227.31, -0.32, -1071.5], label: '国际眼镜城中庭 · 高折射光学镜箱', isVault: true, propType: 'retro_crt' },
  { id: 'hide_city_hospital_er', world: [878.0, -0.42, -171.0], label: '丹阳市人民医院 · 急诊创伤急救箱', isVault: false, propType: 'ifak_medkit' },
  { id: 'hide_city_station_hall', world: [1076.26, -0.28, -1371.0], label: '丹阳站候车厅 · 沪宁城际加密终端', isVault: true, propType: 'gold_armor' },
  { id: 'hide_city_xiaodongmen_pier', world: [550.0, -0.58, 137.0], label: '小东门开泰桥河埠头 · 青花暗匣', isVault: false, propType: 'secret_exam' },
  // --- V8.5 丹阳全城二期（23.07 km²）6 处高价值特色隐秘藏匿点（全图共 40 处 1:1 真实物资！）---
  { id: 'hide_city_golden_eagle_sky', world: [3021.08, 68.08, 780.23], label: '金鹰天地68m玻璃连廊 · 顶奢磁芯金匣', isVault: true, propType: 'mandel_core' },
  { id: 'hide_city_golden_eagle_pad', world: [3003.5, 96.16, 780.23], label: '金鹰天地96m停机坪 · 金钟重甲套组', isVault: true, propType: 'gold_armor' },
  { id: 'hide_city_qiliang_museum', world: [2888.90, 0.72, -415.20], label: '丹阳市博物馆展厅 · 南朝齐梁青花玉盒', isVault: true, propType: 'porcelain_armor' },
  { id: 'hide_city_canal_barge', world: [1848.0, 0.72, 108.0], label: '京杭大运河千吨货船 · 驾驶舱暗格', isVault: false, propType: 'grenade_case' },
  { id: 'hide_city_lianhu_heron', world: [-1480.0, 4.66, -880.0], label: '练湖观鹭阁2F · 湿地观测终端', isVault: false, propType: 'retro_crt' },
  { id: 'hide_city_old_east_shop', world: [646.0, -0.50, 112.0], label: '老东街临河茶社柜台 · 丹阳密卷', isVault: false, propType: 'secret_exam' },
  // --- V8.7 丹阳精细室内战区 & 双层商铺 6 处新增隐秘 1:1 真实物资藏匿点（全图共 46 处！）---
  { id: 'hide_v87_shop_optical_2f', world: [1161.5, 3.30, -920.0], label: '丹阳精工眼镜旗舰店2F · 验光暗柜磁芯', isVault: true, propType: 'mandel_core' },
  { id: 'hide_v87_shop_noodle_2f', world: [742.0, 3.30, -90.0], label: '延陵肴肉面馆2F雅座 · 屏风后金墨密卷', isVault: false, propType: 'secret_exam' },
  { id: 'hide_v87_glasses_optometry', world: [1209.5, 5.66, -1073.0], label: '国际眼镜城2F验光室 · 精密光学主板', isVault: true, propType: 'retro_crt' },
  { id: 'hide_v87_hospital_pharmacy', world: [884.2, -0.40, -171.5], label: '人民医院急诊药房 · 冷链纳米急救箱', isVault: false, propType: 'ifak_medkit' },
  { id: 'hide_v87_museum_mural', world: [2888.9, 0.72, -425.5], label: '丹阳市博物馆 · 竹林七贤壁画暗龛重甲', isVault: true, propType: 'porcelain_armor' },
  { id: 'hide_v87_station_platform2', world: [1076.26, 1.42, -1425.0], label: '丹阳站二站台 · 城际战术投掷补给箱', isVault: false, propType: 'grenade_case' },
  // --- V8.8 苏南3F+天台居民楼、老东街2F听雨茶楼、丹阳站二站台与北环龙门吊 6 处新增隐秘 1:1 物资（全图共 52 处！）---
  { id: 'hide_v88_apt_xinmin_roof', world: [592.2, 9.22, -46.8], label: '云阳新村1幢天台太阳能旁 · 高点狙击磁芯', isVault: true, propType: 'mandel_core' },
  { id: 'hide_v88_apt_wanshan_3f', world: [1647.0, 5.98, 99.2], label: '运河佳苑1幢3F南阳台 · 青花防弹甲', isVault: true, propType: 'porcelain_armor' },
  { id: 'hide_v88_old_east_teahouse_2f', world: [495.5, 3.41, 118.2], label: '老东街听雨茶楼2F凭栏 · 封缸酒坛密卷', isVault: false, propType: 'secret_exam' },
  { id: 'hide_v88_station_overpass', world: [1055.3, 6.66, -1418.0], label: '丹阳站过轨天桥二站台口 · 沪宁急救包', isVault: false, propType: 'ifak_medkit' },
  { id: 'hide_v88_north_freight_crane', world: [-46.0, -0.58, -349.0], label: '北环货运堆场龙门吊下 · 重型金钟战甲', isVault: true, propType: 'gold_armor' },
  { id: 'hide_v88_apt_kaifa_2f', world: [1945.0, 2.74, -176.8], label: '东岸花园9幢2F客厅 · 战术雷箱', isVault: false, propType: 'grenade_case' },
  // --- V8.9 苏南居民楼2F楼道窗台/天台水箱、老东街酒坊2F与2号龙门吊 4 处新增隐秘 1:1 物资（全图共 56 处！）---
  { id: 'hide_v89_apt_yunyang_2f_sill', world: [397.8, 2.74, -433.8], label: '云阳路丹凤新村5幢2F · 楼道窗台防弹插板', isVault: false, propType: 'ceramic_plates' },
  { id: 'hide_v89_apt_zhanqian_roof', world: [670.6, 9.22, -1284.8], label: '站前大道锦绣花园2幢天台 · 水箱暗格金钟重甲', isVault: true, propType: 'gold_armor' },
  { id: 'hide_v89_old_east_wine_2f', world: [566.5, 3.41, 118.2], label: '老东街曲阿老酒坊2F凭栏 · 穿甲弹药箱', isVault: false, propType: 'ammo_can' },
  { id: 'hide_v89_freight_crane_east', world: [79.0, -0.58, -405.0], label: '北环运河2号龙门吊轨枕旁 · 战术投掷箱', isVault: false, propType: 'grenade_case' },
];

export function resolveSpotWorldPos(spot) {
  if (spot.world) return new THREE.Vector3(spot.world[0], spot.world[1], spot.world[2]);
  return siteToWorld(spot.site[0], spot.site[1], spot.site[2]);
}
