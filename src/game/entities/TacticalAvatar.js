import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { buildWeaponMesh } from '../weapons/WeaponDefs.js';
import { getDreamcoreTextures } from '../render/DreamcorePBR.js';
import {
  HumanoidImpulseSimulator,
  solveFootTerrainIK,
  solveWeaponArmsAndFingersIK,
} from '../physics/HumanoidBiomechanics.js';

const GEO_CACHE = new Map();
const SHARED_SKINNED_MAT_CACHE = new Map();
const SHARED_PROC_MAT_CACHE = new Map();
const MICRO_DETAIL_RE = /Glasses|Cord|WhiteTee|FrogTeeth|FrogTongue/i;
const _tmpEuler = new THREE.Euler();
const _tmpQuat = new THREE.Quaternion();
const SKINNED_ASSETS = {
  student: null,
  xiaoyizi_human: null,
  xiaoyizi_frog: null,
};
let _charLoadPromise = null;

/**
 * SDZGTA V3.8: 清理 SkinnedMesh 上全零位移的无效 MorphTarget（如卫衣/裤子/鞋/眼镜附带的空 Blink/Talk 槽），
 * 仅在真正具备面部表情位移的网格上保留 #define USE_MORPHTARGETS，减少 ~80% 顶点着色器形变采样开销。
 */
export function stripZeroMorphTargets(root) {
  let stripped = 0;
  let kept = 0;
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry?.morphAttributes) return;
    const posMorphs = obj.geometry.morphAttributes.position;
    if (!posMorphs || !posMorphs.length) return;
    let maxAbs = 0;
    for (let mi = 0; mi < posMorphs.length; mi++) {
      const arr = posMorphs[mi]?.array;
      if (!arr) continue;
      for (let k = 0; k < arr.length; k++) {
        const a = Math.abs(arr[k]);
        if (a > maxAbs) maxAbs = a;
      }
      if (maxAbs >= 1e-4) break;
    }
    if (maxAbs < 1e-4) {
      obj.geometry.morphAttributes = {};
      obj.morphTargetInfluences = undefined;
      obj.morphTargetDictionary = undefined;
      stripped++;
    } else {
      kept++;
    }
  });
  return { stripped, kept };
}

function getSharedSkinnedMat(assetKey, team, sourceMat, teamTint) {
  const cacheKey = `${assetKey}|${team}|${sourceMat.name || sourceMat.uuid}`;
  let shared = SHARED_SKINNED_MAT_CACHE.get(cacheKey);
  if (!shared) {
    shared = sourceMat.clone();
    if (teamTint && /Jacket|Sleeve|Pants/.test(shared.name || '')) {
      shared.color.multiply(teamTint);
    }
    SHARED_SKINNED_MAT_CACHE.set(cacheKey, shared);
  }
  return shared;
}

/**
 * 预加载 Blender 4.3.2 原生 44 骨骼角色模型池：
 * - sdz_student.glb (省丹中蓝白校服眼镜男学生)
 * - sdz_xiaoyizi_human.glb (小姨子 · 人形态：真人面部投影 + 墨绿抽绳连帽卫衣)
 * - sdz_xiaoyizi_frog.glb  (小姨子 · 奶蛙形态：金黄奶蛙大眼头 + 墨绿抽绳连帽卫衣)
 */
export function preloadCharacterModels(basePath = '/assets') {
  if (SKINNED_ASSETS.student && SKINNED_ASSETS.xiaoyizi_human && SKINNED_ASSETS.xiaoyizi_frog) {
    return Promise.resolve(SKINNED_ASSETS);
  }
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return Promise.resolve(null);
  if (_charLoadPromise) return _charLoadPromise;
  const loader = new GLTFLoader();
  const specs = [
    ['student', `${basePath}/sdz_student.glb`],
    ['xiaoyizi_human', `${basePath}/sdz_xiaoyizi_human.glb`],
    ['xiaoyizi_frog', `${basePath}/sdz_xiaoyizi_frog.glb`],
  ];
  _charLoadPromise = Promise.all(
    specs.map(([key, url]) =>
      loader.loadAsync(url).then((gltf) => {
        stripZeroMorphTargets(gltf.scene);
        SKINNED_ASSETS[key] = { scene: gltf.scene, animations: gltf.animations || [] };
      }).catch((err) => {
        console.warn(`[SDZGTA] ${url} preload fallback:`, err);
      })
    )
  ).then(() => SKINNED_ASSETS);
  return _charLoadPromise;
}

export function getLoadedCharacterKeys() {
  return Object.keys(SKINNED_ASSETS).filter((k) => Boolean(SKINNED_ASSETS[k]));
}

function cachedGeo(key, builder) {
  if (!GEO_CACHE.has(key)) GEO_CACHE.set(key, builder());
  return GEO_CACHE.get(key);
}

/**
 * 构建平滑解剖学多截面放样几何体（用于 V 型胸背、股四头肌大腿、小腿腓肠肌、三角肌与前臂）
 * rings: Array<[y, rx, rz, offX, offZ]>
 */
function createLoftedGeo(rings, radialSegs = 14) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const rowCount = rings.length;
  const stride = radialSegs + 1;

  for (let r = 0; r < rowCount; r++) {
    const [y, rx, rz, offX = 0, offZ = 0] = rings[r];
    const v = r / Math.max(1, rowCount - 1);
    for (let s = 0; s <= radialSegs; s++) {
      const u = s / radialSegs;
      const a = u * Math.PI * 2;
      const x = offX + Math.cos(a) * rx;
      const z = offZ + Math.sin(a) * rz;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let r = 0; r < rowCount - 1; r++) {
    for (let s = 0; s < radialSegs; s++) {
      const a = r * stride + s;
      const b = a + 1;
      const c = (r + 1) * stride + s;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  // Top and bottom center caps
  const botCenter = positions.length / 3;
  positions.push(rings[0][3] || 0, rings[0][0], rings[0][4] || 0);
  uvs.push(0.5, 0);
  for (let s = 0; s < radialSegs; s++) indices.push(botCenter, s, s + 1);

  const topRow = (rowCount - 1) * stride;
  const topCenter = positions.length / 3;
  positions.push(rings[rowCount - 1][3] || 0, rings[rowCount - 1][0], rings[rowCount - 1][4] || 0);
  uvs.push(0.5, 1);
  for (let s = 0; s < radialSegs; s++) indices.push(topCenter, topRow + s + 1, topRow + s);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * 构建真实 Crye JPC 2.0 切角防弹插板 (SAPI Ballistic Plate)
 */
function createSapiPlateGeo(w = 0.27, h = 0.31, depth = 0.044) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const cut = w * 0.21;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh - cut);
  shape.lineTo(hw - cut, hh);
  shape.lineTo(-hw + cut, hh);
  shape.lineTo(-hw, hh - cut);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 构建写实 Salomon/Lowa 风格立体战术作战靴（厚齿橡胶底、加厚护趾鞋头、系带脚背、脚踝护领）
 * 鞋底精确贴合本地 y = -0.080m，脚尖朝 -Z
 */
function createCombatBootGeo() {
  const parts = [];
  const addPart = (g, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    const ng = g.index ? g.toNonIndexed() : g.clone();
    g.dispose();
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(sx, sy, sz)
    );
    ng.applyMatrix4(m);
    if (!ng.attributes.normal) ng.computeVertexNormals();
    if (!ng.attributes.uv) ng.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(ng.attributes.position.count * 2), 2));
    for (const k of Object.keys(ng.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') ng.deleteAttribute(k);
    parts.push(ng);
  };
  // Thick notched rubber lug sole (y = -0.080 to -0.052)
  addPart(new THREE.BoxGeometry(0.106, 0.028, 0.242), 0, -0.066, -0.048);
  // Sculpted rounded toe cap
  addPart(new THREE.SphereGeometry(0.054, 12, 8), 0, -0.036, -0.145, 0, 0, 0, 1.0, 0.68, 1.08);
  // Midfoot vamp & laced instep slope
  addPart(new THREE.CapsuleGeometry(0.048, 0.11, 6, 10), 0, -0.026, -0.058, Math.PI / 2 - 0.14, 0, 0, 1.06, 1.0, 0.86);
  // Heel counter & padded ankle collar
  addPart(new THREE.CylinderGeometry(0.050, 0.054, 0.115, 12), 0, 0.008, 0.014, 0.05, 0, 0, 1.02, 1.0, 1.08);
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  merged.computeBoundingSphere();
  return merged;
}

function batchSubgroupByMaterial(group) {
  group.updateMatrixWorld(true);
  const byMat = new Map();
  const remove = [];
  for (const ch of [...group.children]) {
    if (!ch.isMesh || !ch.geometry?.attributes?.position) continue;
    let g = ch.geometry.index ? ch.geometry.toNonIndexed() : ch.geometry.clone();
    g.applyMatrix4(ch.matrix);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    for (const k of Object.keys(g.attributes)) {
      if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    }
    const key = ch.material.uuid;
    if (!byMat.has(key)) byMat.set(key, { mat: ch.material, castShadow: ch.castShadow, geos: [] });
    byMat.get(key).geos.push(g);
    if (ch.castShadow) byMat.get(key).castShadow = true;
    remove.push(ch);
  }
  for (const r of remove) group.remove(r);
  for (const entry of byMat.values()) {
    const geo = mergeGeometries(entry.geos, false);
    for (const g of entry.geos) g.dispose();
    if (!geo) continue;
    geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, entry.mat);
    m.castShadow = entry.castShadow;
    m.receiveShadow = true;
    group.add(m);
  }
}

/**
 * SDZGTA V2.0 四大写实中式高中梦核干员（对标三角洲行动干员定位与技能体系）
 */
export const DREAMCORE_OPERATORS = {
  student: {
    id: 'student',
    name: '省丹中少年 · 013',
    shortName: '省丹中少年·013',
    skillId: 'sonar',
    skillName: '声呐脉冲扫描',
    cooldown: 14,
    desc: 'Blender 原生 44 骨做旧蓝白校服眼镜男学生 · 释放全图声呐波透视标红敌军与高价值物资',
  },
  xiaoyizi_human: {
    id: 'xiaoyizi_human',
    name: '小姨子 · 人形态',
    shortName: '小姨子·人',
    skillId: 'morph_frog',
    skillName: '奶蛙变身跃迁',
    cooldown: 5,
    desc: '墨绿抽绳连帽卫衣 + 细黑大框眼镜真人还原 44 骨角色 · 按 X 瞬间切换为「奶蛙形态」并触发高弹跃与护甲回充',
  },
  xiaoyizi_frog: {
    id: 'xiaoyizi_frog',
    name: '小姨子 · 奶蛙形态',
    shortName: '小姨子·奶蛙',
    skillId: 'morph_human',
    skillName: '奶蛙高弹 / 归位',
    cooldown: 5,
    desc: '金黄奶蛙圆润大眼头 + 蓬松黑短发 + 墨绿卫衣 44 骨角色 · 按 X 爆发奶蛙腾跃并可与人形态自由互切',
  },
  watcher: {
    id: 'watcher',
    name: '守望者 · 云影013',
    shortName: '守望者·云影',
    skillId: 'sonar',
    skillName: '声呐脉冲扫描',
    cooldown: 14,
    desc: 'FAST高切防弹盔 + 晴空云影013全息战术护目镜 · 释放全图声呐波透视标红敌军与高价值物资',
  },
  crt: {
    id: 'crt',
    name: '旧校广播员 · CRT',
    shortName: '广播员·CRT',
    skillId: 'slide',
    skillName: '外骨骼喷射滑铲',
    cooldown: 8,
    desc: '1998复古米白CRT微机显示器头 + 青色扫描线梦核之眼 · 爆发高速突击滑铲',
  },
  porcelain: {
    id: 'porcelain',
    name: '砚池巡礼者 · 青花',
    shortName: '巡礼者·青花',
    skillId: 'nanoheal',
    skillName: '纳米医疗烟雾',
    cooldown: 16,
    desc: '青花瓷战术防弹盔 + 悬浮青花医疗无人机 · 释放青雾瞬间恢复生命、护甲与全部位完整度',
  },
  lens: {
    id: 'lens',
    name: '微机室架构师 · 镜头',
    shortName: '架构师·镜头',
    skillId: 'shield',
    skillName: '全息防爆护盾',
    cooldown: 15,
    desc: '老式金属单反镜头光学头冠 + 机械外骨骼背架 · 展开正面高能光学防爆盾抵挡正面弹雨',
  },
};

export const OPERATOR_ORDER = ['student', 'xiaoyizi_human', 'xiaoyizi_frog', 'watcher', 'crt', 'porcelain', 'lens'];

/**
 * SDZGTA V2.1 写实解剖级 15 关节多段生物力学 PBR 人物建模与动作系统：
 * - 精细写实解剖轮廓：V型放样胸背与校服褶皱法线凹凸、切角 JPC 2.0 防弹插板、弹匣袋/腿挂枪套/电台天线的全套携行具、
 *   放样股四头肌/小腿腓肠肌轮廓、曲面护膝护肘、立体作战靴与战术手套、真实头盔耳机与眉骨皮肤/巴拉克拉法面罩。
 * - 15 关节真实生物力学动画：双肩+双肘自然弯曲双手持枪抵肩、膝关节不对称迈步屈伸与脚踝蹬地/脚跟着地、
 *   骨盆扭转与胸腔反向稳定、数学闭式 2-Bone IK 精准贴地下蹲（零穿地）、呼吸微动、空中收膝与实弹后坐/受击硬直。
 */
export class TacticalAvatar {
  constructor(opts = {}) {
    this.team = opts.team || 'alpha'; // 'alpha' | 'bravo' | 'synth'
    this.role = opts.role || 'operator'; // 'operator' | 'rusher' | 'juggernaut' | 'pouncer' | 'disruptor'
    this.operatorId = opts.operatorId || (this.team === 'alpha' ? 'student' : 'lens');
    this.scale = this.role === 'juggernaut' ? 1.38 : this.role === 'pouncer' ? 0.94 : 1.0;

    this.root = new THREE.Group();
    this.root.scale.setScalar(this.scale);
    this.procRoot = new THREE.Group();
    this.root.add(this.procRoot);

    this.isSkinned = false;
    this._mountedAssetKey = null;
    this.skinnedWrap = null;
    this.skinnedModel = null;
    this.mixer = null;
    this.actions = {};
    this.bones = {};
    this._restQuat = {};
    this._boneCount = 0;
    this.impulseSim = new HumanoidImpulseSimulator();
    this._footIk = null;
    this._ikDiag = { errR: 0, errL: 0, wallTuck: 0, vaultPlant: 0, reloadIk: 0 };
    this._strafeTwist = 0;
    this._gazeYaw = 0;
    this._gazePitch = 0;
    this._exertion = 0;
    this._swimPhase = 0;
    this._lastSwimming = false;
    this._lastVaulting = false;
    this._skinnedMats = [];
    this._sharedMatPairs = [];
    this._ownsPrivateMats = false;
    this._microMeshes = [];
    this._detailNear = true;
    this._morphMeshes = [];
    this._blinkTimer = 1.6 + Math.random() * 2.6;
    this._blinkPhase = -1;
    this._blinkLevel = 0;
    this._talkLevel = 0;
    this._facialPreview = null;
    this._fingerModeApplied = null;
    this._fingersAnimatedByMixer = false;
    this._lastFingerKick = 0;
    this._castingShadow = true;
    this.skinnedHeadSocket = null;
    this.skinnedWeaponMount = null;
    this.skinnedWeaponMesh = null;
    this._actionWeights = { Idle: 1, Walk: 0, Run: 0, CrouchIdle: 0, CrouchWalk: 0, Jump: 0 };
    this._targetWeights = { Idle: 0, Walk: 0, Run: 0, CrouchIdle: 0, CrouchWalk: 0, Jump: 0 };

    const tex = getDreamcoreTextures();
    const pal = this._palette();
    const procMatKey = `${this.team}|${this.role}`;
    let cachedProcMats = SHARED_PROC_MAT_CACHE.get(procMatKey);
    if (!cachedProcMats) {
      cachedProcMats = {
        armorMat: new THREE.MeshStandardMaterial({
          color: pal.armor,
          map: tex.nylon || null,
          bumpMap: tex.nylonBump || null,
          bumpScale: 0.010,
          roughness: 0.58,
          metalness: 0.22,
        }),
        jacketMat: new THREE.MeshStandardMaterial({
          color: this.team === 'synth' ? pal.cloth : 0xf4f7fb,
          map: this.team === 'synth' ? (tex.nylon || null) : (tex.schoolCloth || null),
          bumpMap: tex.clothWrinkleBump || null,
          bumpScale: 0.012,
          roughness: 0.80,
          metalness: 0.04,
        }),
        pantsMat: new THREE.MeshStandardMaterial({
          color: pal.pants,
          map: tex.nylon || null,
          bumpMap: tex.clothWrinkleBump || null,
          bumpScale: 0.011,
          roughness: 0.82,
          metalness: 0.05,
        }),
        bootMat: new THREE.MeshStandardMaterial({
          color: 0x1a1f25,
          map: tex.bootLeather || tex.nylon || null,
          roughness: 0.50,
          metalness: 0.20,
        }),
        darkMat: new THREE.MeshStandardMaterial({
          color: 0x1d232a,
          map: tex.gunmetal || null,
          roughness: 0.40,
          metalness: 0.64,
        }),
        skinMat: new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: tex.skinTone || null,
          roughness: 0.62,
          metalness: 0.02,
        }),
        porcelainMat: new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: tex.porcelain || null,
          roughness: 0.16,
          metalness: 0.08,
        }),
        brassMat: new THREE.MeshStandardMaterial({
          color: 0xd8ae58,
          roughness: 0.28,
          metalness: 0.84,
        }),
        visorMat: new THREE.MeshStandardMaterial({
          color: pal.visor,
          emissive: pal.visor,
          emissiveIntensity: this.team === 'synth' ? 1.85 : 0.85,
          roughness: 0.14,
          metalness: 0.65,
        }),
      };
      SHARED_PROC_MAT_CACHE.set(procMatKey, cachedProcMats);
    }
    const { armorMat, jacketMat, pantsMat, bootMat, darkMat, skinMat, porcelainMat, brassMat, visorMat } = cachedProcMats;

    this._mats = cachedProcMats;
    this._tex = tex;
    this._jumpTakeoffTimer = 0;

    // =========================================================================
    // 1. Pelvis / Hips Pivot (exact standing height 0.89m -> soles touch y=0.00m)
    // =========================================================================
    this.hips = new THREE.Group();
    this.hips.position.y = 0.89;
    this.procRoot.add(this.hips);

    const pelvisGeo = cachedGeo('pelvis_loft', () => createLoftedGeo([
      [-0.08, 0.145, 0.105, 0, 0.005],
      [-0.02, 0.168, 0.120, 0, 0.012],
      [0.05, 0.162, 0.114, 0, 0.004],
      [0.09, 0.152, 0.106, 0, 0.0],
    ], 16));
    const pelvisMesh = new THREE.Mesh(pelvisGeo, pantsMat);
    pelvisMesh.castShadow = true;
    this.hips.add(pelvisMesh);

    // Tactical Battle Belt + Cobra Brass Buckle + Rear Dump Pouch
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.166, 0.170, 0.054, 18), darkMat);
    belt.scale.set(1.06, 1.0, 0.74);
    belt.position.y = 0.055;
    this.hips.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.048, 0.026), brassMat);
    buckle.position.set(0, 0.055, -0.126);
    this.hips.add(buckle);
    const dumpPouch = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.075, 5, 10), armorMat);
    dumpPouch.position.set(-0.12, -0.02, 0.115);
    this.hips.add(dumpPouch);
    const ifak = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.082, 0.052), armorMat);
    ifak.position.set(0.095, 0.035, 0.132);
    this.hips.add(ifak);

    // =========================================================================
    // 2. Upper Spine / Torso Pivot (Athletic V-Taper Loft + Crye JPC 2.0 Plate Carrier)
    // =========================================================================
    this.torsoPivot = new THREE.Group();
    this.torsoPivot.position.y = 0.07;
    this.hips.add(this.torsoPivot);

    const torsoGeo = cachedGeo('torso_loft', () => createLoftedGeo([
      [0.00, 0.150, 0.106, 0, 0.004],  // waist
      [0.08, 0.162, 0.112, 0, 0.006],  // bloused jacket fold
      [0.18, 0.166, 0.116, 0, 0.002],  // lower ribcage
      [0.31, 0.194, 0.128, 0, -0.006], // broad athletic pectoral/lat V-taper
      [0.42, 0.212, 0.114, 0, -0.002], // clavicles & trapezius shelf
      [0.47, 0.102, 0.088, 0, 0.004],  // neck base
    ], 18));
    const chestMesh = new THREE.Mesh(torsoGeo, jacketMat);
    chestMesh.castShadow = true;
    this.torsoPivot.add(chestMesh);

    // Rolled tactical jacket collar & central zip seam
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.024, 8, 18), jacketMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.468, 0.002);
    this.torsoPivot.add(collar);
    const zipSeam = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.40, 0.010), darkMat);
    zipSeam.position.set(0, 0.24, -0.122);
    this.torsoPivot.add(zipSeam);

    // Authentic Chamfered JPC 2.0 SAPI Front & Back Ballistic Plates + Cummerbund + Shoulder Pads
    const sapiGeo = cachedGeo('sapi_plate', () => createSapiPlateGeo(0.268, 0.305, 0.036));
    const frontPlate = new THREE.Mesh(sapiGeo, armorMat);
    frontPlate.position.set(0, 0.265, -0.132);
    frontPlate.rotation.x = -0.04;
    frontPlate.castShadow = true;
    this.torsoPivot.add(frontPlate);
    const backPlate = new THREE.Mesh(sapiGeo, armorMat);
    backPlate.position.set(0, 0.265, 0.128);
    backPlate.rotation.x = 0.04;
    this.torsoPivot.add(backPlate);

    for (const sx of [-0.108, 0.108]) {
      const strap = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.21, 5, 8), armorMat);
      strap.rotation.x = Math.PI / 2;
      strap.scale.set(1.15, 1.0, 0.58);
      strap.position.set(sx, 0.435, 0);
      this.torsoPivot.add(strap);
    }
    for (const sx of [-0.172, 0.172]) {
      const cummer = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.115, 0.24), armorMat);
      cummer.position.set(sx, 0.19, 0);
      this.torsoPivot.add(cummer);
    }

    // 3 Contoured Tactical Mag Pouches + Bungee Pull-Tabs + Radio + Glowing IFF Strip + SDZ-013 IC Card
    for (let p = -1; p <= 1; p++) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.112, 0.044), darkMat);
      pouch.position.set(p * 0.078, 0.185, -0.165);
      this.torsoPivot.add(pouch);
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.026, 0.048), armorMat);
      tab.position.set(p * 0.078, 0.236, -0.167);
      this.torsoPivot.add(tab);
    }
    const radio = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.125, 0.036), darkMat);
    radio.position.set(-0.145, 0.26, -0.08);
    this.torsoPivot.add(radio);
    const icCardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.056, 0.082, 0.008),
      new THREE.MeshStandardMaterial({ map: tex.icCard || null, roughness: 0.30, emissive: 0x164a70, emissiveIntensity: 0.28 })
    );
    icCardMesh.position.set(0.086, 0.33, -0.158);
    icCardMesh.rotation.z = -0.10;
    this.torsoPivot.add(icCardMesh);

    const iffStrip = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.022, 0.305), visorMat);
    iffStrip.position.set(0, 0.372, 0);
    this.torsoPivot.add(iffStrip);

    // Contoured Hydration / Tactical Assault Pack + Whip Antenna + Rear 013 Patch
    const packGeo = cachedGeo('assault_pack', () => createSapiPlateGeo(0.23, 0.29, 0.095));
    const pack = new THREE.Mesh(packGeo, armorMat);
    pack.position.set(0, 0.265, 0.195);
    pack.castShadow = true;
    this.torsoPivot.add(pack);
    const backPatch = new THREE.Mesh(
      new THREE.PlaneGeometry(0.105, 0.138),
      new THREE.MeshStandardMaterial({ map: tex.icCard || null, emissive: 0x164a70, emissiveIntensity: 0.35, roughness: 0.28 })
    );
    backPatch.position.set(0, 0.275, 0.254);
    this.torsoPivot.add(backPatch);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.42, 6), darkMat);
    ant.position.set(0.092, 0.54, 0.20);
    ant.rotation.x = 0.08;
    this.torsoPivot.add(ant);

    // Batch static meshes per articulated root bone (pelvis & torso stay independent!)
    batchSubgroupByMaterial(this.hips);
    batchSubgroupByMaterial(this.torsoPivot);

    // =========================================================================
    // 3. Head Pivot (Photorealistic Operator / Guard / Clock-Head Boss)
    // =========================================================================
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 0.48, 0);
    this.torsoPivot.add(this.headPivot);

    this.animRefs = { drone: null, halo: null, clockHour: null, clockMin: null, shield: null };
    this._buildDreamcoreHead();

    // =========================================================================
    // 4. Articulated 2-Bone Arms (Shoulder -> UpperArm -> Elbow -> ForeArm -> Sculpted Glove)
    // =========================================================================
    this.leftArm = this._buildArticulatedArm(-0.222, 0.41, jacketMat, armorMat, bootMat, darkMat);
    this.rightArm = this._buildArticulatedArm(0.222, 0.41, jacketMat, armorMat, bootMat, darkMat);
    this.torsoPivot.add(this.leftArm.shoulder, this.rightArm.shoulder);

    // Weapon mount attached to RIGHT HAND on rightElbow (oriented forward along -Z when elbow bends ~80°!)
    this.weaponMount = new THREE.Group();
    this.weaponMount.position.set(-0.025, -0.22, -0.02);
    this.weaponMount.rotation.set(-1.42, 0.08, 0);
    this.rightArm.elbow.add(this.weaponMount);
    this.weaponMesh = null;
    this.weaponId = null;

    // Optional Holographic Riot Shield (activated by Lens Operator X skill!)
    const shieldGroup = new THREE.Group();
    shieldGroup.position.set(-0.02, 0.26, -0.48);
    const shieldGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 1.18, 0.045),
      new THREE.MeshStandardMaterial({
        color: 0x38e8ff,
        emissive: 0x16a8d6,
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.34,
        roughness: 0.1,
      })
    );
    const shieldFrame = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.06, 0.06), darkMat);
    shieldFrame.position.y = 0.58;
    const shieldFrameB = shieldFrame.clone();
    shieldFrameB.position.y = -0.58;
    shieldGroup.add(shieldGlass, shieldFrame, shieldFrameB);
    shieldGroup.visible = false;
    this.torsoPivot.add(shieldGroup);
    this.animRefs.shield = shieldGroup;

    // =========================================================================
    // 5. Articulated 3-Bone Legs (Hip -> Thigh L1=0.40m -> Knee -> Shin L2=0.38m -> Ankle -> Combat Boot 0.08m)
    // =========================================================================
    this.leftLeg = this._buildArticulatedLeg(-0.100, false, pantsMat, bootMat, armorMat, darkMat);
    this.rightLeg = this._buildArticulatedLeg(0.100, true, pantsMat, bootMat, armorMat, darkMat);
    this.hips.add(this.leftLeg.hip, this.rightLeg.hip);

    // Tactical Parachute Canopy
    this.chute = new THREE.Group();
    this.chute.visible = false;
    const canopy = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42),
      new THREE.MeshStandardMaterial({ color: pal.chute, roughness: 0.72, side: THREE.DoubleSide })
    );
    canopy.scale.set(1.35, 0.65, 0.85);
    canopy.position.y = 3.8;
    this.chute.add(canopy);
    for (const sx of [-1.4, 1.4]) {
      for (const sz of [-0.7, 0.7]) {
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 3.0, 4), darkMat);
        cord.position.set(sx * 0.5, 2.3, sz * 0.4);
        cord.rotation.z = sx * 0.26;
        cord.rotation.x = -sz * 0.14;
        this.chute.add(cord);
      }
    }
    this.root.add(this.chute);

    // Grounded soft contact shadow disc
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 18),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.022;
    this.root.add(shadowDisc);
    this.shadowDisc = shadowDisc;

    // Sonar Wall-Highlight Ring
    const sonarRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.032, 6, 24),
      new THREE.MeshBasicMaterial({ color: 0xff3b52, transparent: true, opacity: 0.9, depthTest: false })
    );
    sonarRing.rotation.x = Math.PI / 2;
    sonarRing.position.y = 1.05;
    sonarRing.renderOrder = 999;
    sonarRing.visible = false;
    this.root.add(sonarRing);
    this.sonarRing = sonarRing;

    if (this.team !== 'synth') this.setWeapon(opts.weaponId || 'qbz191');
    this.phase = Math.random() * 6.28;
    this.timeAcc = Math.random() * 10;
    this.fireKick = 0;
    this._combatReadyTimer = 0;
    this._sprintCarry3P = 0;
    this.flinchPitch = 0;
    this.flinchRoll = 0;
    this.landCompress = 0;
    this._wasAirborne = false;

    // Immediately mount matching Blender 4.3.2 44-bone SkinnedMesh if preloaded!
    this.upgradeToSkinnedIfReady();
  }

  triggerJumpTakeoff(horizSpeed = 0) {
    this._jumpTakeoffTimer = 0.28;
    this.impulseSim?.applyLandingImpact?.(-Math.min(2.8, 1.4 + horizSpeed * 0.22));
    if (this.actions?.Jump) {
      this.actions.Jump.reset();
      this.actions.Jump.play();
    }
  }

  dispose() {
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.mixer.uncacheRoot(this.skinnedModel || this.root);
    }
    if (this._ownsPrivateMats) {
      for (const m of this._skinnedMats) m.dispose?.();
      this._ownsPrivateMats = false;
    }
    this.root.removeFromParent();
  }

  _desiredAssetKey() {
    if (this.team === 'synth') return 'student';
    if (this.operatorId === 'xiaoyizi_human' && SKINNED_ASSETS.xiaoyizi_human) return 'xiaoyizi_human';
    if (this.operatorId === 'xiaoyizi_frog' && SKINNED_ASSETS.xiaoyizi_frog) return 'xiaoyizi_frog';
    return 'student';
  }

  upgradeToSkinnedIfReady() {
    const key = this._desiredAssetKey();
    const asset = SKINNED_ASSETS[key] || SKINNED_ASSETS.student;
    if (!asset) return;
    if (this.isSkinned && this._mountedAssetKey === key) return;
    this._mountSkinnedAsset(key, asset);
  }

  _mountSkinnedAsset(assetKey, asset) {
    if (!asset) return;
    // Cleanly swap out previous skinned rig if switching between student <-> xiaoyizi_human <-> xiaoyizi_frog!
    if (this.skinnedWrap) {
      if (this.mixer) this.mixer.stopAllAction();
      if (this._ownsPrivateMats) {
        for (const m of this._skinnedMats) m.dispose?.();
      }
      this.root.remove(this.skinnedWrap);
      this.skinnedWrap = null;
      this.skinnedModel = null;
      this.skinnedHeadSocket = null;
      this.skinnedWeaponMount = null;
      this.skinnedWeaponMesh = null;
      this.actions = {};
      this.bones = {};
      this._restQuat = {};
      this._skinnedMats = [];
      this._sharedMatPairs = [];
      this._ownsPrivateMats = false;
      this._microMeshes = [];
      this._detailNear = true;
      this._morphMeshes = [];
    }

    this.isSkinned = true;
    this._mountedAssetKey = assetKey;
    this._castingShadow = true;
    this.procRoot.visible = false;

    this.skinnedWrap = new THREE.Group();
    // Blender -Y Front exports to glTF +Z; rotate Y by PI so model faces Three.js -Z Forward!
    this.skinnedWrap.rotation.y = Math.PI;
    this.root.add(this.skinnedWrap);

    const cloned = SkeletonUtils.clone(asset.scene);
    this.skinnedModel = cloned;
    this.skinnedWrap.add(cloned);

    // SDZGTA V3.8: Share team materials across all avatars of the same (assetKey, team),
    // only lazily cloning private materials during the 0.52s digital-dissolve collapse!
    const isXiaoyizi = assetKey === 'xiaoyizi_human' || assetKey === 'xiaoyizi_frog';
    const teamTint = this.team === 'synth' ? new THREE.Color(0x525a68) : (!isXiaoyizi && this.team === 'bravo') ? new THREE.Color(0xb8a38a) : null;
    this._boneCount = 0;
    this._skinnedMats = [];
    this._sharedMatPairs = [];
    this._ownsPrivateMats = false;
    this._microMeshes = [];
    this._detailNear = true;
    this._morphMeshes = [];
    cloned.traverse((obj) => {
      if (obj.isBone) {
        this._boneCount++;
        const cleanName = obj.name.replace(/\./g, '');
        this.bones[obj.name] = obj;
        this.bones[cleanName] = obj;
        const rq = obj.quaternion.clone();
        this._restQuat[obj.name] = rq;
        this._restQuat[cleanName] = rq;
      }
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
        if (obj.morphTargetDictionary && obj.morphTargetInfluences) {
          const blinkIdx = obj.morphTargetDictionary.Blink ?? -1;
          const talkIdx = obj.morphTargetDictionary.Talk ?? -1;
          if (blinkIdx >= 0 || talkIdx >= 0) {
            this._morphMeshes.push({ mesh: obj, blinkIdx, talkIdx });
          }
        }
        if (obj.material) {
          const isArr = Array.isArray(obj.material);
          const mats = isArr ? obj.material : [obj.material];
          const matNames = mats.map((m) => m?.name || '').join('|');
          if (MICRO_DETAIL_RE.test(`${obj.name || ''}|${matNames}`)) {
            this._microMeshes.push(obj);
          }
          const sharedMats = mats.map((m) => getSharedSkinnedMat(assetKey, this.team, m, teamTint));
          this._sharedMatPairs.push({ mesh: obj, isArray: isArr, shared: sharedMats });
          obj.material = isArr ? sharedMats : sharedMats[0];
        }
      }
    });

    // Bind 6 Blender NLA Skeletal Animations into THREE.AnimationMixer
    this.mixer = new THREE.AnimationMixer(cloned);
    this._fingerModeApplied = null;
    this._fingersAnimatedByMixer = asset.animations.some((clip) =>
      clip.tracks.some((tr) => /Thumb|Index|Middle|Ring|Pinky/.test(tr.name))
    );
    for (const clip of asset.animations) {
      const act = this.mixer.clipAction(clip);
      act.enabled = true;
      act.setEffectiveWeight(clip.name === 'Idle' ? 1 : 0);
      act.play();
      this.actions[clip.name] = act;
    }

    // Head socket on Blender Head bone (empty for 'student' -> pure handsome face+glasses; Dreamcore gear for others!)
    this.skinnedHeadSocket = new THREE.Group();
    this.skinnedHeadSocket.rotation.y = Math.PI; // align procedural headgear -Z forward with glTF +Z forward
    this.skinnedHeadSocket.position.set(0, -0.02, 0);
    if (this.bones.Head) this.bones.Head.add(this.skinnedHeadSocket);
    else this.skinnedWrap.add(this.skinnedHeadSocket);

    // Weapon mount attached to Chest bone (true 1:1 firearm proportions from sdz_weapons.glb, seated in front right shoulder pocket!)
    this.skinnedWeaponMount = new THREE.Group();
    this.skinnedWeaponMount.scale.setScalar(0.95);
    this.skinnedWeaponMount.position.set(-0.105, 0.132, 0.36);
    this.skinnedWeaponMount.rotation.set(0, Math.PI + 0.42, 0);
    if (this.bones.Chest) this.bones.Chest.add(this.skinnedWeaponMount);
    else this.skinnedWrap.add(this.skinnedWeaponMount);

    // Move holographic riot shield to Chest bone so Lens X-skill works identically on SkinnedMesh
    if (this.animRefs.shield && this.bones.Chest) {
      const shClone = this.animRefs.shield.clone();
      shClone.position.set(0.02, 0.06, 0.50);
      shClone.rotation.y = Math.PI;
      shClone.visible = this.animRefs.shield.visible;
      this.bones.Chest.add(shClone);
      this.animRefs.shield = shClone;
    }

    this._syncSkinnedHeadgear();
    if (this.weaponId && this.team !== 'synth') {
      const curW = this.weaponId;
      this.weaponId = null;
      this.setWeapon(curW);
    }
  }

  _syncSkinnedHeadgear() {
    if (!this.skinnedHeadSocket) return;
    while (this.skinnedHeadSocket.children.length > 0) {
      this.skinnedHeadSocket.remove(this.skinnedHeadSocket.children[0]);
    }
    // Pure uncovered Blender face + glasses for 'student', 'xiaoyizi_human', and 'xiaoyizi_frog'!
    if (this.team !== 'synth' && (this.operatorId === 'student' || this.operatorId === 'xiaoyizi_human' || this.operatorId === 'xiaoyizi_frog')) {
      this.animRefs.drone = null;
      this.animRefs.halo = null;
      this.animRefs.clockHour = null;
      this.animRefs.clockMin = null;
      return;
    }
    // Reuse Dreamcore headgear (FAST helmet / CRT monitor / Qinghua med-drone / SLR lens / Clock-head Boss) on Head bone!
    this._buildDreamcoreHead();
    for (const ch of [...this.headPivot.children]) {
      this.headPivot.remove(ch);
      this.skinnedHeadSocket.add(ch);
    }
  }

  _palette() {
    if (this.team === 'synth') {
      if (this.role === 'juggernaut') return { armor: 0x2f3542, cloth: 0x1e222b, pants: 0x191d24, visor: 0xffc847, chute: 0x333333 };
      if (this.role === 'pouncer') return { armor: 0x453b59, cloth: 0x2a2438, pants: 0x1d1a26, visor: 0xc84bff, chute: 0x333333 };
      if (this.role === 'disruptor') return { armor: 0x2c4a40, cloth: 0x1f302b, pants: 0x182420, visor: 0x4ef2a8, chute: 0x333333 };
      return { armor: 0x3c4a5c, cloth: 0x2a3442, pants: 0x1f252e, visor: 0xff7043, chute: 0x333333 };
    }
    if (this.team === 'bravo') {
      return { armor: 0x73634e, cloth: 0x4d463c, pants: 0x3b3832, visor: 0xffaa2b, chute: 0xc27b38 };
    }
    return { armor: 0x3e4d57, cloth: 0xdce6f0, pants: 0x2e3e50, visor: 0x38e8ff, chute: 0x2d688a };
  }

  _buildArticulatedArm(x, y, sleeveMat, padMat, bootMat, darkMat) {
    const shoulder = new THREE.Group();
    shoulder.position.set(x, y, 0);

    // Sculpted deltoid shoulder cap + anatomical biceps/triceps upper arm (L = 0.26m)
    const upperGeo = cachedGeo('upper_arm_loft', () => createLoftedGeo([
      [-0.26, 0.044, 0.044, 0, 0.0],
      [-0.18, 0.052, 0.055, 0, -0.004],
      [-0.08, 0.058, 0.060, 0, -0.002],
      [0.01, 0.065, 0.066, 0, 0.0],
    ], 12));
    const upperMesh = new THREE.Mesh(upperGeo, sleeveMat);
    upperMesh.castShadow = true;
    shoulder.add(upperMesh);

    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.066, 12, 10), padMat);
    pauldron.scale.set(1.06, 0.84, 1.05);
    pauldron.position.set(x > 0 ? 0.01 : -0.01, 0.005, 0);
    shoulder.add(pauldron);
    batchSubgroupByMaterial(shoulder);

    // Elbow Pivot at y = -0.26m
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.26, 0);
    shoulder.add(elbow);

    // Molded curved elbow pad
    const elbowPad = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), darkMat);
    elbowPad.scale.set(0.95, 1.08, 0.85);
    elbowPad.position.set(0, 0.0, 0.014);
    elbow.add(elbowPad);

    // Anatomical tapered forearm (L = 0.22m)
    const foreGeo = cachedGeo('forearm_loft', () => createLoftedGeo([
      [-0.21, 0.031, 0.029, 0, 0],
      [-0.12, 0.042, 0.041, 0, -0.002],
      [-0.02, 0.049, 0.048, 0, 0],
    ], 12));
    const foreMesh = new THREE.Mesh(foreGeo, sleeveMat);
    foreMesh.castShadow = true;
    elbow.add(foreMesh);

    // Sculpted 3P tactical glove (contoured palm + curled finger block + thumb)
    const palm = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.036, 5, 10), bootMat);
    palm.scale.set(0.88, 1.0, 1.12);
    palm.position.set(0, -0.235, -0.006);
    elbow.add(palm);
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.028, 4, 6), bootMat);
    thumb.position.set(x > 0 ? -0.024 : 0.024, -0.23, -0.022);
    thumb.rotation.x = 0.45;
    elbow.add(thumb);

    batchSubgroupByMaterial(elbow);
    return { shoulder, elbow };
  }

  _buildArticulatedLeg(x, isRight, pantsMat, bootMat, padMat, darkMat) {
    const hip = new THREE.Group();
    hip.position.set(x, -0.03, 0);

    // Anatomical quadriceps/hamstring thigh (L1 = 0.40m)
    const thighGeo = cachedGeo('thigh_loft', () => createLoftedGeo([
      [-0.40, 0.060, 0.062, 0, 0.0],
      [-0.28, 0.072, 0.076, 0, -0.006],
      [-0.14, 0.084, 0.088, 0, -0.008],
      [-0.01, 0.088, 0.086, 0, 0.0],
    ], 14));
    const thighMesh = new THREE.Mesh(thighGeo, pantsMat);
    thighMesh.castShadow = true;
    hip.add(thighMesh);

    // Side cargo pocket (left) or Drop-leg Tactical Holster & straps (right)
    if (isRight) {
      const holster = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.145, 0.086), darkMat);
      holster.position.set(0.082, -0.18, -0.006);
      hip.add(holster);
      for (const sy of [-0.14, -0.23]) {
        const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.082, 0.022, 12), darkMat);
        strap.position.set(0, sy, -0.004);
        hip.add(strap);
      }
    } else {
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.135, 0.098), pantsMat);
      cargo.position.set(-0.080, -0.20, 0);
      hip.add(cargo);
    }
    batchSubgroupByMaterial(hip);

    // Knee Pivot at y = -0.40m
    const knee = new THREE.Group();
    knee.position.set(0, -0.40, 0);
    hip.add(knee);

    // Contoured polymer knee pad
    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), padMat);
    kneeCap.scale.set(0.95, 1.15, 0.65);
    kneeCap.position.set(0, -0.01, -0.044);
    knee.add(kneeCap);

    // Anatomical gastrocnemius calf / shin (L2 = 0.38m)
    const shinGeo = cachedGeo('shin_loft', () => createLoftedGeo([
      [-0.38, 0.043, 0.045, 0, 0.0],
      [-0.25, 0.053, 0.058, 0, 0.008],
      [-0.12, 0.064, 0.072, 0, 0.014], // calf muscle curve
      [-0.01, 0.060, 0.062, 0, 0.0],
    ], 14));
    const shinMesh = new THREE.Mesh(shinGeo, pantsMat);
    shinMesh.castShadow = true;
    knee.add(shinMesh);
    batchSubgroupByMaterial(knee);

    // Ankle Pivot at y = -0.38m (Boot sole bottom sits at local y = -0.08m -> world y = 0.00m!)
    const ankle = new THREE.Group();
    ankle.position.set(0, -0.38, 0);
    knee.add(ankle);

    const bootMesh = new THREE.Mesh(cachedGeo('combat_boot', createCombatBootGeo), bootMat);
    bootMesh.castShadow = true;
    bootMesh.receiveShadow = true;
    ankle.add(bootMesh);

    return { hip, knee, ankle };
  }

  _buildDreamcoreHead() {
    while (this.headPivot.children.length > 0) {
      this.headPivot.remove(this.headPivot.children[0]);
    }
    this.animRefs.drone = null;
    this.animRefs.halo = null;
    this.animRefs.clockHour = null;
    this.animRefs.clockMin = null;

    const { armorMat, bootMat, darkMat, skinMat, porcelainMat, brassMat, visorMat } = this._mats;
    const tex = this._tex;

    // Anatomical neck + tactical neck gaiter
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.068, 0.11, 14), bootMat);
    neck.position.y = 0.042;
    this.headPivot.add(neck);

    // PVE Dreamcore Guards / Bosses
    if (this.team === 'synth') {
      if (this.role === 'juggernaut') {
        const clockCase = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.125, 28), brassMat);
        clockCase.rotation.x = Math.PI / 2;
        clockCase.position.set(0, 0.22, 0);
        clockCase.castShadow = true;
        this.headPivot.add(clockCase);

        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.018, 10, 28), darkMat);
        rim.position.set(0, 0.22, -0.062);
        this.headPivot.add(rim);

        const dial = new THREE.Mesh(
          new THREE.CircleGeometry(0.198, 28),
          new THREE.MeshStandardMaterial({
            map: tex.clockFace || null,
            emissive: 0xffe4b0,
            emissiveMap: tex.clockFace || null,
            emissiveIntensity: 0.65,
            roughness: 0.22,
          })
        );
        dial.position.set(0, 0.22, -0.065);
        dial.rotation.y = Math.PI;
        this.headPivot.add(dial);

        const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.10, 0.012), darkMat);
        hourHand.position.set(0, 0.22, -0.072);
        const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.15, 0.012), new THREE.MeshBasicMaterial({ color: 0xd92626 }));
        minHand.position.set(0, 0.22, -0.076);
        this.headPivot.add(hourHand, minHand);
        this.animRefs.clockHour = hourHand;
        this.animRefs.clockMin = minHand;

        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.016, 8, 32), brassMat);
        halo.position.set(0, 0.26, 0.09);
        this.headPivot.add(halo);
        this.animRefs.halo = halo;
      } else {
        // Sculpted Hooded Porcelain Proctor Guard
        const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.118, 18, 14), bootMat);
        cranium.scale.set(0.95, 1.12, 1.04);
        cranium.position.y = 0.145;
        this.headPivot.add(cranium);

        const mask = new THREE.Mesh(
          new THREE.SphereGeometry(0.124, 18, 14, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.16, Math.PI * 0.72),
          new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.15, metalness: 0.06 })
        );
        mask.rotation.y = -Math.PI / 2;
        mask.scale.set(0.95, 1.12, 1.0);
        mask.position.set(0, 0.145, -0.014);
        this.headPivot.add(mask);

        const slit = new THREE.Mesh(new THREE.BoxGeometry(0.132, 0.020, 0.02), visorMat);
        slit.position.set(0, 0.155, -0.122);
        this.headPivot.add(slit);

        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.01, 6, 24), visorMat);
        halo.rotation.x = Math.PI / 2;
        halo.position.set(0, 0.305, 0);
        this.headPivot.add(halo);
        this.animRefs.halo = halo;
      }
      return;
    }

    // Playable & Bot Dreamcore Operators
    if (this.operatorId === 'crt') {
      const beigeMat = new THREE.MeshStandardMaterial({ color: 0xd9d2be, roughness: 0.48, metalness: 0.08 });
      const bezel = new THREE.Mesh(cachedGeo('crt_bezel', () => createSapiPlateGeo(0.285, 0.25, 0.21)), beigeMat);
      bezel.position.set(0, 0.19, 0.01);
      bezel.castShadow = true;
      this.headPivot.add(bezel);
      const backTube = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.175, 0.12), beigeMat);
      backTube.position.set(0, 0.19, 0.165);
      this.headPivot.add(backTube);
      // Side cooling vent grooves
      for (const sx of [-0.148, 0.148]) {
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.12, 0.10), darkMat);
        vent.position.set(sx, 0.19, 0.04);
        this.headPivot.add(vent);
      }
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.228, 0.188),
        new THREE.MeshStandardMaterial({
          map: tex.crtScreen || null,
          emissive: 0x38e8ff,
          emissiveMap: tex.crtScreen || null,
          emissiveIntensity: 1.45,
          roughness: 0.10,
        })
      );
      screen.position.set(0, 0.192, -0.106);
      screen.rotation.y = Math.PI;
      this.headPivot.add(screen);
      const powerLed = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 6), new THREE.MeshBasicMaterial({ color: 0x38f2a8 }));
      powerLed.position.set(0.102, 0.085, -0.108);
      this.headPivot.add(powerLed);
      for (const sx of [-1, 1]) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.25, 6), darkMat);
        rod.position.set(sx * 0.072, 0.405, 0.02);
        rod.rotation.z = -sx * 0.42;
        this.headPivot.add(rod);
      }
    } else if (this.operatorId === 'porcelain') {
      // Anatomical balaclava head + Contoured Qinghua Ballistic Helmet + Cheek Mandible + ComTac Headset + Drone
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.112, 16, 12), bootMat);
      skull.scale.set(0.94, 1.12, 1.02);
      skull.position.y = 0.145;
      this.headPivot.add(skull);

      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.136, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.60), porcelainMat);
      helm.scale.set(1.0, 1.04, 1.08);
      helm.position.y = 0.155;
      helm.castShadow = true;
      this.headPivot.add(helm);

      const chromeVisor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.124, 0.120, 0.082, 18, 1, true, -Math.PI * 0.36, Math.PI * 0.72),
        new THREE.MeshStandardMaterial({ color: 0xc2e6ff, metalness: 0.92, roughness: 0.08, emissive: 0x164c72, emissiveIntensity: 0.35 })
      );
      chromeVisor.rotation.y = Math.PI;
      chromeVisor.position.set(0, 0.148, -0.008);
      this.headPivot.add(chromeVisor);

      for (const sx of [-0.132, 0.132]) {
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.032, 12), darkMat);
        ear.rotation.z = Math.PI / 2;
        ear.position.set(sx, 0.135, 0.01);
        this.headPivot.add(ear);
      }

      const drone = new THREE.Group();
      drone.position.set(-0.38, 0.32, 0.06);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.082, 16, 12), porcelainMat);
      drone.add(core);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.116, 0.011, 8, 24), visorMat);
      ring.rotation.x = Math.PI / 2;
      drone.add(ring);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.030, 10, 8), new THREE.MeshBasicMaterial({ color: 0x38f2a8 }));
      eye.position.set(0, 0, -0.074);
      drone.add(eye);
      this.headPivot.add(drone);
      this.animRefs.drone = drone;
    } else if (this.operatorId === 'lens') {
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.112, 16, 12), bootMat);
      skull.scale.set(0.95, 1.12, 1.02);
      skull.position.y = 0.145;
      this.headPivot.add(skull);

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.165, 0.155), darkMat);
      body.position.set(0, 0.17, 0.01);
      body.castShadow = true;
      this.headPivot.add(body);
      const pentaprism = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.072, 0.062, 4), darkMat);
      pentaprism.rotation.y = Math.PI / 4;
      pentaprism.position.set(0, 0.28, 0.0);
      this.headPivot.add(pentaprism);
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.076 - i * 0.008, 0.080 - i * 0.008, 0.044, 20), i === 1 ? brassMat : darkMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, 0.17, -0.082 - i * 0.038);
        this.headPivot.add(ring);
      }
      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(0.054, 18),
        new THREE.MeshStandardMaterial({ color: 0x26ffda, emissive: 0x1ad6ba, emissiveIntensity: 1.5, metalness: 0.7, roughness: 0.08 })
      );
      glass.position.set(0, 0.17, -0.182);
      glass.rotation.y = Math.PI;
      this.headPivot.add(glass);
    } else {
      // 1. 守望者 · 云影013: Anatomical Head (Realistic Skin Brow/Eyes + Balaclava Jaw + High-Cut FAST Helmet + ARC Rails + Peltor Headset + 013 Visor)
      const headShape = new THREE.Mesh(new THREE.SphereGeometry(0.108, 18, 14), skinMat);
      headShape.scale.set(0.92, 1.14, 1.02);
      headShape.position.y = 0.145;
      this.headPivot.add(headShape);

      // Lower Tactical Balaclava Mask covering jaw & nose
      const balaclava = new THREE.Mesh(
        new THREE.SphereGeometry(0.112, 16, 12, 0, Math.PI * 2, Math.PI * 0.44, Math.PI * 0.56),
        bootMat
      );
      balaclava.scale.set(0.94, 1.14, 1.04);
      balaclava.position.y = 0.144;
      this.headPivot.add(balaclava);

      // High-Cut FAST Maritime Ballistic Helmet + NVG Shroud + ARC Side Rails + Battery Counterweight
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.136, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), armorMat);
      helmet.scale.set(1.0, 1.04, 1.09);
      helmet.position.set(0, 0.158, 0.004);
      helmet.castShadow = true;
      this.headPivot.add(helmet);

      const nvgMount = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.044, 0.036), darkMat);
      nvgMount.position.set(0, 0.238, -0.128);
      this.headPivot.add(nvgMount);
      const batteryPack = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.046, 0.034), darkMat);
      batteryPack.position.set(0, 0.188, 0.138);
      this.headPivot.add(batteryPack);

      // Curved Panoramic Sky-Cloud 013 Tactical Shooting Goggles
      const cloudMat = new THREE.MeshStandardMaterial({
        map: tex.cloudVisor || null,
        emissive: 0x7cd8ff,
        emissiveMap: tex.cloudVisor || null,
        emissiveIntensity: 0.90,
        roughness: 0.10,
        metalness: 0.35,
      });
      const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.118, 0.072, 18, 1, true, -Math.PI * 0.34, Math.PI * 0.68), cloudMat);
      visor.rotation.y = Math.PI;
      visor.position.set(0, 0.150, -0.012);
      this.headPivot.add(visor);

      // Peltor ComTac Active Ear-pro Cups + Boom Mic
      for (const sx of [-0.132, 0.132]) {
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.034, 12), darkMat);
        ear.rotation.z = Math.PI / 2;
        ear.position.set(sx, 0.135, 0.008);
        this.headPivot.add(ear);
      }
      const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.11, 6), darkMat);
      mic.rotation.set(0, 0, Math.PI * 0.36);
      mic.position.set(-0.075, 0.102, -0.088);
      this.headPivot.add(mic);

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.007, 6, 28),
        new THREE.MeshBasicMaterial({ color: 0x5beeff, transparent: true, opacity: 0.65 })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.set(0, 0.315, 0);
      this.headPivot.add(halo);
      this.animRefs.halo = halo;
    }
  }

  setOperator(operatorId) {
    if (!DREAMCORE_OPERATORS[operatorId] || this.operatorId === operatorId) return;
    this.operatorId = operatorId;
    const desired = this._desiredAssetKey();
    if (this.isSkinned) {
      if (this._mountedAssetKey !== desired && (SKINNED_ASSETS[desired] || SKINNED_ASSETS.student)) {
        this._mountSkinnedAsset(desired, SKINNED_ASSETS[desired] || SKINNED_ASSETS.student);
      } else {
        this._syncSkinnedHeadgear();
      }
    } else {
      this._buildDreamcoreHead();
    }
  }

  setShieldVisible(flag) {
    if (this.animRefs.shield) this.animRefs.shield.visible = !!flag;
  }

  setSonarHighlight(flag) {
    if (this.sonarRing) this.sonarRing.visible = !!flag;
  }

  setShadowCasting(flag) {
    const next = !!flag;
    if (this._castingShadow === next) return;
    this._castingShadow = next;
    const walk = (obj) => {
      if (!obj || obj === this.weaponMount || obj === this.skinnedWeaponMount || obj === this.shadowDisc || obj === this.sonarRing) return;
      if (this.isSkinned && obj === this.hips) return;
      if (obj.isMesh) obj.castShadow = next;
      const ch = obj.children;
      for (let i = 0; i < ch.length; i++) walk(ch[i]);
    };
    walk(this.root);
  }

  setDetailDistance(distSq) {
    const near = distSq < 26 * 26;
    if (this._detailNear !== near) {
      this._detailNear = near;
      if (this.shadowDisc) this.shadowDisc.visible = near;
      if (this._microMeshes && this._microMeshes.length) {
        for (let i = 0; i < this._microMeshes.length; i++) {
          this._microMeshes[i].visible = near;
        }
      }
    }
    // V7.6 Weapon sub-mesh culling beyond 34m (~14 DC saved per mid-range actor with zero visual loss)
    const showWeapon = distSq < 34 * 34;
    if (this._weaponDetailVis !== showWeapon) {
      this._weaponDetailVis = showWeapon;
      if (this.weaponMesh) this.weaponMesh.visible = showWeapon;
      if (this.skinnedWeaponMesh) this.skinnedWeaponMesh.visible = showWeapon;
    }
  }

  _ensurePrivateMats() {
    if (this._ownsPrivateMats || !this._sharedMatPairs?.length) return;
    this._ownsPrivateMats = true;
    this._skinnedMats = [];
    for (let i = 0; i < this._sharedMatPairs.length; i++) {
      const pair = this._sharedMatPairs[i];
      const priv = pair.shared.map((m) => {
        const c = m.clone();
        this._skinnedMats.push(c);
        return c;
      });
      pair.mesh.material = pair.isArray ? priv : priv[0];
    }
  }

  setWeapon(weaponId) {
    if (this.weaponId === weaponId) return;
    if (this.weaponMesh) this.weaponMount.remove(this.weaponMesh);
    if (this.skinnedWeaponMesh && this.skinnedWeaponMount) this.skinnedWeaponMount.remove(this.skinnedWeaponMesh);
    this.weaponId = weaponId;
    this._fingerModeApplied = null;
    this.weaponMesh = buildWeaponMesh(weaponId, false);
    this.weaponMount.add(this.weaponMesh);
    if (this.skinnedWeaponMount) {
      this.skinnedWeaponMesh = buildWeaponMesh(weaponId, false);
      this.skinnedWeaponMount.add(this.skinnedWeaponMesh);
    }
  }

  triggerFireKick(strength = 0.72) {
    this.fireKick = Math.min(1.35, this.fireKick + strength);
    this._combatReadyTimer = 0.85;
    this._sprintCarry3P = Math.min(this._sprintCarry3P || 0, 0.10);
    this._knifeSlashSide = -(this._knifeSlashSide || 1);
  }

  triggerHitFlinch(zone = 'torso') {
    this.flinchPitch = zone === 'head' ? 0.36 : 0.22;
    this.flinchRoll = (Math.random() < 0.5 ? -1 : 1) * (zone === 'head' ? 0.24 : 0.16);
    this.impulseSim.applyHitImpulse(zone === 'torso' ? 'chest' : zone, null, this.root.rotation.y, 1.0);
  }

  applyHitImpulse(bodyPart = 'chest', dirWorld = null, actorYaw = null, magnitude = 1.0) {
    const yaw = actorYaw !== null ? actorYaw : this.root.rotation.y;
    this.impulseSim.applyHitImpulse(bodyPart, dirWorld, yaw, magnitude);
    this.flinchPitch = bodyPart === 'head' ? 0.32 : 0.18;
  }

  applyLandingImpact(verticalSpeed = 4.5) {
    this.impulseSim.applyLandingImpact(verticalSpeed);
    this.landCompress = Math.min(0.18, Math.abs(verticalSpeed) * 0.022);
  }

  triggerEliminationCollapse(dirWorld = null, actorYaw = null) {
    this._ensurePrivateMats();
    const yaw = actorYaw !== null ? actorYaw : this.root.rotation.y;
    this.impulseSim.triggerCollapse(dirWorld, yaw);
  }

  resetCollapse() {
    this.impulseSim.reset();
    if (this._ownsPrivateMats) {
      for (const m of this._skinnedMats) m.dispose?.();
      this._skinnedMats = [];
      this._ownsPrivateMats = false;
      for (let i = 0; i < this._sharedMatPairs.length; i++) {
        const pair = this._sharedMatPairs[i];
        pair.mesh.material = pair.isArray ? pair.shared : pair.shared[0];
      }
    } else {
      for (const m of this._skinnedMats) {
        if (m.emissive) {
          m.emissive.setHex(0x000000);
          m.emissiveIntensity = 0;
        }
      }
    }
    if (this.skinnedWrap) {
      this.skinnedWrap.position.set(0, 0, 0);
      this.skinnedWrap.rotation.set(0, Math.PI, 0);
    }
  }

  setFacialPreview(opts = null) {
    if (!opts) {
      this._facialPreview = null;
      return;
    }
    this._facialPreview = {
      talk: opts.talk != null ? THREE.MathUtils.clamp(Number(opts.talk), 0, 1) : null,
      blink: opts.blink != null ? THREE.MathUtils.clamp(Number(opts.blink), 0, 1) : null,
    };
    this._applyFacialMorphs(0.016, this._facialPreview.talk ?? 0);
  }

  _applyFacialMorphs(dt, voiceLevel = 0) {
    if (!this._morphMeshes || this._morphMeshes.length === 0) return;
    let autoBlink = 0;
    if (this._blinkPhase >= 0) {
      this._blinkPhase += dt;
      if (this._blinkPhase >= 0.16) {
        this._blinkPhase = -1;
        this._blinkTimer = 2.4 + Math.random() * 2.4;
      } else {
        autoBlink = Math.sin((this._blinkPhase / 0.16) * Math.PI);
      }
    } else {
      this._blinkTimer -= dt;
      if (this._blinkTimer <= 0) this._blinkPhase = 0;
    }

    const preview = this._facialPreview;
    const targetBlink = preview && preview.blink !== null ? preview.blink : autoBlink;
    const targetTalk = preview && preview.talk !== null ? preview.talk : THREE.MathUtils.clamp(voiceLevel || 0, 0, 1);

    this._blinkLevel = targetBlink;
    this._talkLevel = preview && preview.talk !== null
      ? targetTalk
      : THREE.MathUtils.lerp(this._talkLevel, targetTalk, Math.min(1, dt * 24));

    for (const entry of this._morphMeshes) {
      const inf = entry.mesh.morphTargetInfluences;
      if (!inf) continue;
      if (entry.blinkIdx >= 0) inf[entry.blinkIdx] = this._blinkLevel;
      if (entry.talkIdx >= 0) inf[entry.talkIdx] = this._talkLevel;
    }
  }

  getRigDiagnostics() {
    return {
      isSkinned: this.isSkinned,
      rigBones: this._boneCount,
      handIkErrR: +(this._ikDiag?.errR || 0).toFixed(4),
      handIkErrL: +(this._ikDiag?.errL || 0).toFixed(4),
      wallTuck: +(this._ikDiag?.wallTuck || 0).toFixed(3),
      footIkDelta: +(this._footIk?.activeDelta || 0).toFixed(4),
      footDhL: +(this._footIk?.dhL || 0).toFixed(4),
      footDhR: +(this._footIk?.dhR || 0).toFixed(4),
      spineImpulsePitch: +(this.impulseSim.spinePitch.pos || 0).toFixed(4),
      spineImpulseYaw: +(this.impulseSim.spineYaw.pos || 0).toFixed(4),
      collapsing: this.impulseSim.collapsing,
      morphCount: this._morphMeshes.length,
      hasBlinkMorph: this._morphMeshes.some((m) => m.blinkIdx >= 0),
      hasTalkMorph: this._morphMeshes.some((m) => m.talkIdx >= 0),
      talkLevel: +this._talkLevel.toFixed(3),
      blinkLevel: +this._blinkLevel.toFixed(3),
      strafeTwist: +this._strafeTwist.toFixed(3),
      gazeYaw: +this._gazeYaw.toFixed(3),
      swimming: Boolean(this._lastSwimming),
      vaulting: Boolean(this._lastVaulting),
      vaultPlant: +(this._ikDiag?.vaultPlant || 0).toFixed(3),
      reloadIk: +(this._ikDiag?.reloadIk || 0).toFixed(3),
      exertion: +this._exertion.toFixed(3),
    };
  }

  /**
   * V3.5 Zero-Overhead First-Person Hidden Update:
   * When local playerAvatar.root.visible === false in unified 1P, skip 44-bone NLA mixer +
   * Foot/Hand IK + 6x updateMatrixWorld(true) while keeping landing impulse & voice telemetry live!
   */
  updateFirstPersonHidden(dt, state = {}) {
    this.timeAcc += dt;
    this.impulseSim.update(dt, state.accelFwd || 0, state.accelLat || 0);
    this.fireKick = THREE.MathUtils.lerp(this.fireKick, 0, Math.min(1, dt * 16));
    this.flinchPitch = THREE.MathUtils.lerp(this.flinchPitch, 0, Math.min(1, dt * 11));
    this.flinchRoll = THREE.MathUtils.lerp(this.flinchRoll, 0, Math.min(1, dt * 11));
    const airborne = !!state.airborne && !state.parachute && !state.seated;
    if (this._wasAirborne && !airborne && !state.seated) {
      this.landCompress = 0.11;
      this.impulseSim.applyLandingImpact(state.impactVy || 4.8);
    }
    this._wasAirborne = airborne;
    this.landCompress = THREE.MathUtils.lerp(this.landCompress, 0, Math.min(1, dt * 12));
    const targetTalk = THREE.MathUtils.clamp(state.voiceLevel || 0, 0, 1);
    this._talkLevel = THREE.MathUtils.lerp(this._talkLevel, targetTalk, Math.min(1, dt * 24));
  }

  updateAnimation(dt, state) {
    const speed = state.speed || 0;
    const crouch = !!state.crouch;
    const sliding = !!state.sliding;
    const lean = state.lean || 0;
    const pitch = state.pitch || 0;
    const seated = !!state.seated;
    const parachute = !!state.parachute;
    const downed = !!state.downed;
    const swimming = !!state.swimming && !seated && !parachute;
    const vaulting = !!state.vaulting && !seated;
    const vaultProgress = THREE.MathUtils.clamp(state.vaultProgress || 0, 0, 1);
    const vaultHandWorld = state.vaultHandWorld || null;
    const strafeAngle = THREE.MathUtils.clamp(state.strafeAngle || 0, -0.62, 0.62);
    const backpedal = !!state.backpedal;
    const reloadProg = THREE.MathUtils.clamp(state.reloadProg || 0, 0, 1);
    const gazeYawTarget = THREE.MathUtils.clamp(state.gazeYaw || 0, -0.78, 0.78);
    const gazePitchTarget = THREE.MathUtils.clamp(state.gazePitch || 0, -0.42, 0.42);
    const limp = state.limp || 0;
    const airborne = !!state.airborne && !parachute && !seated && !swimming && !vaulting;
    const collider = state.collider || null;
    const nearCamera = state.nearCamera !== false;

    this._lastSwimming = swimming;
    this._lastVaulting = vaulting;
    this.timeAcc += dt;
    const sm = Math.min(1, dt * 14);
    const wantTwist = (speed > 0.35 && !swimming && !seated && !sliding && !vaulting) ? strafeAngle : 0;
    this._strafeTwist = THREE.MathUtils.lerp(this._strafeTwist, wantTwist, Math.min(1, dt * 10));
    this._gazeYaw = THREE.MathUtils.lerp(this._gazeYaw, gazeYawTarget, Math.min(1, dt * 8));
    this._gazePitch = THREE.MathUtils.lerp(this._gazePitch, gazePitchTarget, Math.min(1, dt * 8));
    this._exertion = THREE.MathUtils.clamp(
      this._exertion + ((speed > 4.0 || swimming || vaulting) ? dt * 0.45 : -dt * 0.28),
      0,
      1
    );

    // Advance physical multi-bone spring-damper impulse & inertia simulator
    this.impulseSim.update(dt, state.accelFwd || 0, state.accelLat || 0);

    // Decay physical recoil kick, hit-flinch, and landing compression springs
    this.fireKick = THREE.MathUtils.lerp(this.fireKick, 0, Math.min(1, dt * 16));
    this.flinchPitch = THREE.MathUtils.lerp(this.flinchPitch, 0, Math.min(1, dt * 11));
    this.flinchRoll = THREE.MathUtils.lerp(this.flinchRoll, 0, Math.min(1, dt * 11));
    if (this._wasAirborne && !airborne && !seated) {
      this.landCompress = 0.11;
      this.impulseSim.applyLandingImpact(state.impactVy || 4.8);
    }
    this._wasAirborne = airborne;
    this.landCompress = THREE.MathUtils.lerp(this.landCompress, 0, Math.min(1, dt * 12));

    // Animate Dreamcore Head Accents
    if (this.animRefs.drone) {
      this.animRefs.drone.position.y = 0.32 + Math.sin(this.timeAcc * 2.8) * 0.055;
      this.animRefs.drone.rotation.y += dt * 1.4;
    }
    if (this.animRefs.halo) this.animRefs.halo.rotation.z += dt * 0.9;
    if (this.animRefs.clockHour && this.animRefs.clockMin) {
      this.animRefs.clockMin.rotation.z += dt * 1.85;
      this.animRefs.clockHour.rotation.z += dt * 0.22;
    }

    this.chute.visible = parachute;
    this.shadowDisc.visible = !seated && !parachute;

    // =========================================================================
    // 44-Bone Anatomical Blender SkinnedMesh + NLA Mixer + 2-Bone Foot/Hand IK + Physical Impulses!
    // =========================================================================
    if (this.isSkinned && this.mixer) {
      const targetWeights = this._targetWeights;
      targetWeights.Idle = 0;
      targetWeights.Walk = 0;
      targetWeights.Run = 0;
      targetWeights.CrouchIdle = 0;
      targetWeights.CrouchWalk = 0;
      targetWeights.Jump = 0;
      if (this.impulseSim.collapsing) {
        targetWeights.CrouchIdle = 1;
      } else if (airborne || parachute) {
        targetWeights.Jump = 1;
      } else if (crouch) {
        if (speed > 0.35) targetWeights.CrouchWalk = 1;
        else targetWeights.CrouchIdle = 1;
      } else if (speed > 3.6) {
        targetWeights.Run = 1;
      } else if (speed > 0.35) {
        const runMix = Math.max(0, Math.min(1, (speed - 2.4) / 1.4));
        targetWeights.Walk = 1 - runMix;
        targetWeights.Run = runMix;
      } else {
        targetWeights.Idle = 1;
      }

      const fadeBase = Math.min(1, dt * 11);
      const fadeJump = Math.min(1, dt * 18);
      if (this._jumpTakeoffTimer > 0) this._jumpTakeoffTimer = Math.max(0, this._jumpTakeoffTimer - dt);
      const clipNames = ['Idle', 'Walk', 'Run', 'CrouchIdle', 'CrouchWalk', 'Jump'];
      const dirSign = backpedal ? -1 : 1;
      for (let ci = 0; ci < clipNames.length; ci++) {
        const name = clipNames[ci];
        const f = name === 'Jump' ? fadeJump : fadeBase;
        this._actionWeights[name] = THREE.MathUtils.lerp(this._actionWeights[name] || 0, targetWeights[name], f);
        const act = this.actions[name];
        if (act) {
          act.setEffectiveWeight(this._actionWeights[name]);
          if (name === 'Walk') act.setEffectiveTimeScale(dirSign * Math.max(0.65, Math.min(1.6, speed / 2.6)));
          else if (name === 'Run') act.setEffectiveTimeScale(dirSign * Math.max(0.75, Math.min(1.5, speed / 5.1)));
          else if (name === 'CrouchWalk') act.setEffectiveTimeScale(dirSign * Math.max(0.6, Math.min(1.5, speed / 2.0)));
        }
      }

      this.mixer.update(dt);

      const crouchMix = Math.min(1, (this._actionWeights.CrouchIdle || 0) + (this._actionWeights.CrouchWalk || 0));
      const imp = this.impulseSim;

      // Zero-gore 0.52s joint-constrained elimination collapse into cyan/gold digital voxel dissolve!
      if (imp.collapsing) {
        this._ensurePrivateMats();
        const ct = imp.collapseT;
        const ease = ct * ct;
        this.skinnedWrap.position.y = -ease * 0.58;
        this.skinnedWrap.rotation.x = ease * 1.15 * (imp.collapseDirFwd < 0 ? 1 : -0.85);
        this.skinnedWrap.rotation.z = ease * 0.35 * imp.collapseDirLat;
        const glowCol = this.team === 'synth' ? 0xffc847 : this.team === 'bravo' ? 0xff9a38 : 0x7ce2ec;
        for (const m of this._skinnedMats) {
          if (m.emissive) {
            m.emissive.setHex(glowCol);
            m.emissiveIntensity = ease * 2.2;
          }
        }
        return;
      }

      const addBoneRot = (bone, rx, ry, rz) => {
        if (!bone) return;
        _tmpQuat.setFromEuler(_tmpEuler.set(rx, ry, rz, 'XYZ'));
        bone.quaternion.multiply(_tmpQuat);
      };

      // Root vertical cushion + V7.6 C1-Continuous Lerped Stance Transitions across ALL poses (zero snap-pops!)
      this.skinnedWrap.rotation.y = Math.PI + this._strafeTwist;
      let swimHeadComp = 0;
      const smStance = Math.min(1, dt * 16);
      if (sliding) {
        this.skinnedWrap.position.y = THREE.MathUtils.lerp(this.skinnedWrap.position.y, -0.42, smStance);
        this.skinnedWrap.rotation.x = THREE.MathUtils.lerp(this.skinnedWrap.rotation.x, 0.52, smStance);
        this.skinnedWrap.rotation.z = THREE.MathUtils.lerp(this.skinnedWrap.rotation.z, 0, smStance);
      } else if (seated) {
        this.skinnedWrap.position.y = THREE.MathUtils.lerp(this.skinnedWrap.position.y, -0.34, smStance);
        this.skinnedWrap.rotation.x = THREE.MathUtils.lerp(this.skinnedWrap.rotation.x, 0, smStance);
        this.skinnedWrap.rotation.z = THREE.MathUtils.lerp(this.skinnedWrap.rotation.z, 0, smStance);
      } else if (downed) {
        this.skinnedWrap.position.y = THREE.MathUtils.lerp(this.skinnedWrap.position.y, -0.58, smStance);
        this.skinnedWrap.rotation.x = THREE.MathUtils.lerp(this.skinnedWrap.rotation.x, 1.05, smStance);
        this.skinnedWrap.rotation.z = THREE.MathUtils.lerp(this.skinnedWrap.rotation.z, 0, smStance);
      } else if (swimming) {
        this._swimPhase += dt * (2.6 + Math.min(4.2, speed * 1.15));
        const swimTilt = THREE.MathUtils.lerp(0.26, state.diving ? 1.12 : 0.68, Math.min(1, speed / 2.2 + (state.diving ? 0.5 : 0)));
        swimHeadComp = swimTilt;
        this.skinnedWrap.position.y = THREE.MathUtils.lerp(this.skinnedWrap.position.y, -0.16 + Math.sin(this._swimPhase) * 0.032, sm);
        this.skinnedWrap.rotation.x = THREE.MathUtils.lerp(this.skinnedWrap.rotation.x, swimTilt, sm);
        this.skinnedWrap.rotation.z = THREE.MathUtils.lerp(this.skinnedWrap.rotation.z, Math.sin(this._swimPhase * 0.5) * 0.06, sm);
        const kickL = Math.sin(this._swimPhase);
        const kickR = Math.sin(this._swimPhase + Math.PI);
        addBoneRot(this.bones.Thigh_L, 0.34 + kickL * 0.42, 0, -0.14);
        addBoneRot(this.bones.Shin_L, -0.62 - Math.max(0, kickL) * 0.52, 0, 0);
        addBoneRot(this.bones.Foot_L, -0.35, 0, 0);
        addBoneRot(this.bones.Thigh_R, 0.34 + kickR * 0.42, 0, 0.14);
        addBoneRot(this.bones.Shin_R, -0.62 - Math.max(0, kickR) * 0.52, 0, 0);
        addBoneRot(this.bones.Foot_R, -0.35, 0, 0);
      } else if (vaulting) {
        const venv = Math.sin(vaultProgress * Math.PI);
        this.skinnedWrap.position.y = THREE.MathUtils.lerp(this.skinnedWrap.position.y, venv * 0.14, smStance);
        this.skinnedWrap.rotation.x = THREE.MathUtils.lerp(this.skinnedWrap.rotation.x, venv * 0.28, smStance);
        this.skinnedWrap.rotation.z = THREE.MathUtils.lerp(this.skinnedWrap.rotation.z, -venv * 0.10, smStance);
        addBoneRot(this.bones.Thigh_L, 0.95 * venv, 0, -0.12 * venv);
        addBoneRot(this.bones.Shin_L, -1.25 * venv, 0, 0);
        addBoneRot(this.bones.Thigh_R, 0.62 * venv, 0, 0.14 * venv);
        addBoneRot(this.bones.Shin_R, -0.95 * venv, 0, 0);
      } else if (airborne) {
        const vy = state.velY || 0;
        const apexTuck = THREE.MathUtils.clamp(1 - Math.abs(vy) / 5.5, 0.25, 1.0);
        this.skinnedWrap.position.y = THREE.MathUtils.lerp(this.skinnedWrap.position.y, 0.04 * apexTuck, smStance);
        this.skinnedWrap.rotation.x = THREE.MathUtils.lerp(this.skinnedWrap.rotation.x, THREE.MathUtils.clamp(-vy * 0.025, -0.14, 0.14), smStance);
        this.skinnedWrap.rotation.z = THREE.MathUtils.lerp(this.skinnedWrap.rotation.z, 0, smStance);
        addBoneRot(this.bones.Thigh_L, 0.44 * apexTuck, 0, -0.06);
        addBoneRot(this.bones.Shin_L, -0.68 * apexTuck, 0, 0);
        addBoneRot(this.bones.Thigh_R, 0.24 * apexTuck, 0, 0.06);
        addBoneRot(this.bones.Shin_R, -0.42 * apexTuck, 0, 0);
      } else {
        const limpWave = limp !== 0 && speed > 0.25 ? Math.max(0, Math.sin(this.timeAcc * 7.6)) : 0;
        this.skinnedWrap.position.y = THREE.MathUtils.lerp(this.skinnedWrap.position.y, -imp.landOffset * 0.72 - limpWave * 0.046, sm);
        this.skinnedWrap.rotation.x = THREE.MathUtils.lerp(this.skinnedWrap.rotation.x, limpWave * 0.04, sm);
        this.skinnedWrap.rotation.z = THREE.MathUtils.lerp(this.skinnedWrap.rotation.z, limp * limpWave * 0.088, sm);
      }

      // Distributed 3-Segment Anatomical Vertebral Column (Lumbar Spine1 + Lower Thoracic Spine2 + Ribcage Chest + Cervical Neck/Head)
      const aimPitch = THREE.MathUtils.clamp(pitch, -0.75, 0.75);
      const holdingRifle = this.team !== 'synth' && !seated && !downed;
      const breathPitch = Math.sin(this.timeAcc * (2.0 + this._exertion * 2.2)) * (0.010 + this._exertion * 0.022);
      const totPitch = -aimPitch * 0.78 - crouchMix * 0.16 - this.fireKick * 0.08 + imp.spinePitch.pos + imp.accelPitch;
      const totYaw = (holdingRifle ? -0.42 : 0.0) - this._strafeTwist + imp.spineYaw.pos;
      const totRoll = lean * 0.24 + imp.spineRoll.pos + imp.accelRoll;

      addBoneRot(this.bones.Spine1, totPitch * 0.20, totYaw * 0.22, totRoll * 0.40);
      addBoneRot(this.bones.Spine2, totPitch * 0.30, totYaw * 0.30, totRoll * 0.35);
      addBoneRot(this.bones.Chest,  totPitch * 0.38 + breathPitch, totYaw * 0.48, totRoll * 0.25);
      addBoneRot(
        this.bones.Neck,
        -aimPitch * 0.10 - swimHeadComp * 0.45 + this._gazePitch * 0.35 + imp.headPitch.pos * 0.38,
        (holdingRifle ? 0.16 : 0) + this._gazeYaw * 0.35 + imp.headYaw.pos * 0.35,
        0
      );
      addBoneRot(
        this.bones.Head,
        -aimPitch * 0.18 + crouchMix * 0.16 - swimHeadComp * 0.55 + this._gazePitch * 0.65 + imp.headPitch.pos * 0.62,
        (holdingRifle ? 0.26 : 0) + this._gazeYaw * 0.65 + imp.headYaw.pos * 0.65,
        0
      );

      // 1. Environmental Foot-Ground Terrain & Stair 2-Bone Analytic IK + Ankle Normal Alignment
      const footIkActive = nearCamera && !airborne && !parachute && !seated && !sliding && !downed && !swimming && !vaulting;
      solveFootTerrainIK(this, collider, this.root.position, this.root.rotation.y, crouch, speed, dt, footIkActive);

      // 2. Weapon-Adaptive 2-Bone Arm IK + Clavicle Protraction + ForeArmTwist Pronation + 20-Bone Curled Fingers + Wall Tuck / Vault Plant / Reload / Swim / 3P Sprint-to-Fire!
      this._combatReadyTimer = Math.max(0, (this._combatReadyTimer || 0) - dt);
      const wantCarry3P = (holdingRifle && this.weaponId !== 'karambit' && speed > 3.95 && !crouch && !airborne && !swimming && !vaulting && !sliding && this._combatReadyTimer <= 0 && reloadProg <= 0) ? 1 : 0;
      this._sprintCarry3P = THREE.MathUtils.lerp(this._sprintCarry3P || 0, wantCarry3P, Math.min(1, dt * (wantCarry3P ? 7.5 : 26)));
      const armMode = seated ? 'seated' : swimming ? 'swim' : holdingRifle ? 'rifle' : 'unarmed';
      solveWeaponArmsAndFingersIK(
        this,
        this.weaponId || 'qbz191',
        nearCamera ? collider : null,
        this.root.position,
        this.root.rotation.y,
        aimPitch,
        this.fireKick,
        dt,
        armMode,
        {
          vaultHandWorld,
          vaultBlend: vaulting ? Math.sin(vaultProgress * Math.PI) : 0,
          reloadProg,
          swimPhase: this._swimPhase,
          sprintCarry: this._sprintCarry3P,
        }
      );

      // 3. Autonomous Blinking + Real-Time WebAudio Voice Lip-Sync Facial Morphs (Blink / Talk)
      this._applyFacialMorphs(dt, state.voiceLevel || 0);
      return;
    }

    // Right-hand rule reminders for hanging limbs along -Y facing -Z:
    //   +rx swings limb FORWARD toward -Z; -rx bends knee/limb BACKWARD toward +Z.
    //   For torso along +Y: -rx leans chest FORWARD toward -Z.

    if (seated) {
      this.hips.position.set(0, 0.56, 0);
      this.hips.rotation.set(0, 0, 0);
      this.torsoPivot.rotation.set(-0.08, 0, 0);
      this.leftLeg.hip.rotation.x = 1.42;
      this.leftLeg.knee.rotation.x = -1.42;
      this.leftLeg.ankle.rotation.x = 0.0;
      this.rightLeg.hip.rotation.x = 1.42;
      this.rightLeg.knee.rotation.x = -1.42;
      this.rightLeg.ankle.rotation.x = 0.0;
      this.leftArm.shoulder.rotation.set(0.65, 0.15, -0.12);
      this.leftArm.elbow.rotation.set(0.55, 0, 0);
      this.rightArm.shoulder.rotation.set(0.65, -0.15, 0.12);
      this.rightArm.elbow.rotation.set(0.55, 0, 0);
      return;
    }

    if (downed) {
      this.hips.position.set(0, 0.30, 0);
      this.hips.rotation.set(0, 0, 0);
      this.torsoPivot.rotation.set(0.65, 0, 0.18);
      this.leftLeg.hip.rotation.x = 1.25;
      this.leftLeg.knee.rotation.x = -1.1;
      this.leftLeg.ankle.rotation.x = -0.15;
      this.rightLeg.hip.rotation.x = 1.05;
      this.rightLeg.knee.rotation.x = -0.7;
      this.rightLeg.ankle.rotation.x = -0.25;
      this.leftArm.shoulder.rotation.set(-0.45, 0, -0.35);
      this.leftArm.elbow.rotation.set(0.5, 0, 0);
      this.rightArm.shoulder.rotation.set(-0.45, 0, 0.35);
      this.rightArm.elbow.rotation.set(0.5, 0, 0);
      return;
    }

    if (sliding) {
      this.hips.position.set(0, 0.36, 0);
      this.hips.rotation.set(0, 0.25, 0);
      this.torsoPivot.rotation.set(0.46, -0.25, 0.08);
      this.leftLeg.hip.rotation.x = 1.38;
      this.leftLeg.knee.rotation.x = -0.22;
      this.leftLeg.ankle.rotation.x = -0.35;
      this.rightLeg.hip.rotation.x = 0.48;
      this.rightLeg.knee.rotation.x = -1.68;
      this.rightLeg.ankle.rotation.x = 0.55;
      this.rightArm.shoulder.rotation.set(0.45, -0.12, 0.16);
      this.rightArm.elbow.rotation.set(1.05, 0.18, 0);
      this.leftArm.shoulder.rotation.set(0.70, 0.42, -0.16);
      this.leftArm.elbow.rotation.set(0.82, 0.22, 0);
      return;
    }

    if (swimming) {
      this._swimPhase += dt * (2.6 + Math.min(4.2, speed * 1.15));
      const kL = Math.sin(this._swimPhase);
      const kR = Math.sin(this._swimPhase + Math.PI);
      this.hips.position.set(0, 0.72 + Math.sin(this._swimPhase) * 0.03, 0);
      this.hips.rotation.set(-0.55, 0, 0);
      this.torsoPivot.rotation.set(-0.22, 0, 0);
      this.headPivot.rotation.set(0.55, 0, 0);
      this.leftLeg.hip.rotation.x = -0.25 + kL * 0.42;
      this.leftLeg.knee.rotation.x = -0.55 - Math.max(0, kL) * 0.55;
      this.rightLeg.hip.rotation.x = -0.25 + kR * 0.42;
      this.rightLeg.knee.rotation.x = -0.55 - Math.max(0, kR) * 0.55;
      this.leftArm.shoulder.rotation.set(0.85 + Math.cos(this._swimPhase) * 0.45, 0.35, -0.35);
      this.leftArm.elbow.rotation.set(0.65, 0, 0);
      this.rightArm.shoulder.rotation.set(0.75, -0.18, 0.16);
      this.rightArm.elbow.rotation.set(1.12, 0.18, 0);
      return;
    }

    if (vaulting) {
      const venv = Math.sin(vaultProgress * Math.PI);
      this.hips.position.set(0, 0.89 + venv * 0.16, 0);
      this.hips.rotation.set(-0.24 * venv, 0, -0.10 * venv);
      this.torsoPivot.rotation.set(-0.28 * venv, 0, 0);
      this.leftLeg.hip.rotation.x = 1.15 * venv;
      this.leftLeg.knee.rotation.x = -1.45 * venv;
      this.rightLeg.hip.rotation.x = 0.72 * venv;
      this.rightLeg.knee.rotation.x = -1.05 * venv;
      this.leftArm.shoulder.rotation.set(1.05 * venv, 0.15, -0.25);
      this.leftArm.elbow.rotation.set(0.35 * venv, 0, 0);
      this.rightArm.shoulder.rotation.set(0.55, -0.18, 0.22);
      this.rightArm.elbow.rotation.set(1.05, 0.15, 0);
      return;
    }

    // Advance natural cadence phase
    const cadence = speed > 0.25 ? Math.min(13.5, 3.6 + speed * 1.48) : 0;
    this.phase += dt * cadence;
    const stride = Math.min(1, speed / 5.2);
    const breath = Math.sin(this.timeAcc * 1.75) * 0.014;
    const idleShift = (1 - stride) * Math.sin(this.timeAcc * 0.72);

    // =========================================================================
    // Biomechanical Legs: Grounded 2-Bone IK Crouch / Asymmetric Heel-to-Toe Gait / Airborne Tuck
    // =========================================================================
    let targetHipY = 0.89 - this.landCompress;
    let lHipX = 0, lKneeX = 0, lAnkleX = 0;
    let rHipX = 0, rKneeX = 0, rAnkleX = 0;

    if (parachute) {
      targetHipY = 0.86;
      lHipX = 0.28; lKneeX = -0.48; lAnkleX = -0.20;
      rHipX = -0.12; rKneeX = -0.32; rAnkleX = -0.15;
    } else if (airborne) {
      targetHipY = 0.82;
      lHipX = 0.52; lKneeX = -0.92; lAnkleX = -0.25;
      rHipX = 0.26; rKneeX = -0.68; rAnkleX = -0.20;
    } else if (crouch) {
      // Exact closed-form 2-Bone IK crouch: hipY = 0.628 -> soles planted at y = 0.00m!
      const cw = Math.sin(this.phase) * 0.34 * stride;
      targetHipY = 0.628 + Math.abs(Math.cos(this.phase)) * 0.022 * stride;
      lHipX = 1.02 + cw;
      lKneeX = -1.64 - Math.max(0, cw) * 0.35;
      lAnkleX = -(lHipX + lKneeX);
      rHipX = 1.02 - cw;
      rKneeX = -1.64 - Math.max(0, -cw) * 0.35;
      rAnkleX = -(rHipX + rKneeX);
    } else if (stride > 0.04) {
      // True asymmetric human running/walking cycle (swing bends knee back; stance pushes off toe!)
      const sL = Math.sin(this.phase);
      const sR = Math.sin(this.phase + Math.PI);
      const cL = Math.cos(this.phase - 0.38);
      const cR = Math.cos(this.phase + Math.PI - 0.38);

      // Double-frequency COM vertical bob (lowest at double-support, highest at mid-stance)
      targetHipY = 0.885 - 0.032 * stride + Math.cos(this.phase * 2) * 0.026 * stride - this.landCompress;

      lHipX = (sL > 0 ? sL * 0.74 : sL * 0.56) * stride;
      lKneeX = -(Math.max(0, cL) * 1.18 + 0.08) * stride;
      lAnkleX = (sL > 0 ? 0.18 * sL : 0.30 * sL) * stride - lKneeX * 0.22;

      rHipX = (sR > 0 ? sR * 0.74 : sR * 0.56) * stride;
      rKneeX = -(Math.max(0, cR) * 1.18 + 0.08) * stride;
      rAnkleX = (sR > 0 ? 0.18 * sR : 0.30 * sR) * stride - rKneeX * 0.22;
    } else {
      // Natural alert tactical standing stance (left foot slightly forward, knees micro-flexed, alive!)
      targetHipY = 0.882 - this.landCompress + breath * 0.25;
      lHipX = 0.10; lKneeX = -0.18; lAnkleX = 0.08;
      rHipX = -0.08; rKneeX = -0.12; rAnkleX = 0.20;
    }

    // Smooth pelvis position, hip yaw counter-twist & lateral weight shift
    this.hips.position.y = THREE.MathUtils.lerp(this.hips.position.y, targetHipY, sm);
    this.hips.position.x = THREE.MathUtils.lerp(this.hips.position.x, Math.cos(this.phase) * 0.022 * stride + idleShift * 0.012, sm);
    const hipYaw = Math.sin(this.phase) * 0.11 * stride + (1 - stride) * -0.16; // slight tactical bladed stance when idle!
    this.hips.rotation.y = THREE.MathUtils.lerp(this.hips.rotation.y, hipYaw, sm);
    const limpTilt = limp !== 0 && speed > 0.25 ? limp * Math.max(0, Math.sin(this.phase)) * 0.085 : 0;
    this.hips.rotation.z = THREE.MathUtils.lerp(this.hips.rotation.z, Math.cos(this.phase) * 0.042 * stride + idleShift * 0.018 + limpTilt, sm);

    // Smooth leg joints
    this.leftLeg.hip.rotation.x = THREE.MathUtils.lerp(this.leftLeg.hip.rotation.x, lHipX, sm);
    this.leftLeg.knee.rotation.x = THREE.MathUtils.lerp(this.leftLeg.knee.rotation.x, lKneeX, sm);
    this.leftLeg.ankle.rotation.x = THREE.MathUtils.lerp(this.leftLeg.ankle.rotation.x, lAnkleX, sm);
    this.rightLeg.hip.rotation.x = THREE.MathUtils.lerp(this.rightLeg.hip.rotation.x, rHipX, sm);
    this.rightLeg.knee.rotation.x = THREE.MathUtils.lerp(this.rightLeg.knee.rotation.x, rKneeX, sm);
    this.rightLeg.ankle.rotation.x = THREE.MathUtils.lerp(this.rightLeg.ankle.rotation.x, rAnkleX, sm);

    // =========================================================================
    // Spine, Head & Counter-Rotation (keeps rifle steady on target while hips stride!)
    // =========================================================================
    const targetTorsoX = (crouch ? -0.26 : -0.12 * stride) + breath + this.flinchPitch + this.fireKick * 0.06;
    const targetTorsoY = -hipYaw * 0.92; // counter-rotates chest back onto aim vector!
    const targetTorsoZ = -lean * 0.28 + this.flinchRoll;
    this.torsoPivot.rotation.x = THREE.MathUtils.lerp(this.torsoPivot.rotation.x, targetTorsoX, sm);
    this.torsoPivot.rotation.y = THREE.MathUtils.lerp(this.torsoPivot.rotation.y, targetTorsoY, sm);
    this.torsoPivot.rotation.z = THREE.MathUtils.lerp(this.torsoPivot.rotation.z, targetTorsoZ, sm);

    const idleScan = (1 - stride) * Math.sin(this.timeAcc * 0.55) * 0.08;
    this.headPivot.rotation.x = THREE.MathUtils.lerp(this.headPivot.rotation.x, THREE.MathUtils.clamp(pitch * 0.65 - targetTorsoX * 0.5, -0.55, 0.55), sm);
    this.headPivot.rotation.y = THREE.MathUtils.lerp(this.headPivot.rotation.y, idleScan, sm * 0.5);

    // =========================================================================
    // Articulated 2-Bone Arms: Realistic 2-Handed Rifle Shoulder-Pocket Grip vs Synth Stride
    // =========================================================================
    if (this.team === 'synth') {
      const armSw = Math.sin(this.phase) * 0.55 * stride;
      this.leftArm.shoulder.rotation.set(0.65 - armSw, 0.08, -0.18);
      this.leftArm.elbow.rotation.set(0.75 + Math.max(0, -armSw) * 0.3, 0, 0);
      this.rightArm.shoulder.rotation.set(0.65 + armSw, -0.08, 0.18);
      this.rightArm.elbow.rotation.set(0.75 + Math.max(0, armSw) * 0.3, 0, 0);
    } else {
      const aimPitch = THREE.MathUtils.clamp(pitch, -0.75, 0.75);
      const kick = this.fireKick * 0.16;
      const runPump = Math.sin(this.phase) * 0.07 * stride;
      // Right arm: elbow tucked by ribs, forearm bent upward to seat rifle buttstock in shoulder pocket!
      const rShX = 0.42 + aimPitch * 0.52 + kick + runPump;
      const rElX = 1.04 + aimPitch * 0.42 - kick * 0.4;
      // Left support arm: reaches forward & inward across chest, elbow bent to cradle forward handguard!
      const lShX = 0.68 + aimPitch * 0.56 + kick * 0.8 - runPump;
      const lElX = 0.86 + aimPitch * 0.36;

      this.rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(this.rightArm.shoulder.rotation.x, rShX, sm);
      this.rightArm.shoulder.rotation.y = THREE.MathUtils.lerp(this.rightArm.shoulder.rotation.y, -0.14, sm);
      this.rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(this.rightArm.shoulder.rotation.z, 0.14, sm);
      this.rightArm.elbow.rotation.x = THREE.MathUtils.lerp(this.rightArm.elbow.rotation.x, rElX, sm);
      this.rightArm.elbow.rotation.y = THREE.MathUtils.lerp(this.rightArm.elbow.rotation.y, 0.18, sm);

      this.leftArm.shoulder.rotation.x = THREE.MathUtils.lerp(this.leftArm.shoulder.rotation.x, lShX, sm);
      this.leftArm.shoulder.rotation.y = THREE.MathUtils.lerp(this.leftArm.shoulder.rotation.y, 0.46, sm);
      this.leftArm.shoulder.rotation.z = THREE.MathUtils.lerp(this.leftArm.shoulder.rotation.z, -0.16, sm);
      this.leftArm.elbow.rotation.x = THREE.MathUtils.lerp(this.leftArm.elbow.rotation.x, lElX, sm);
      this.leftArm.elbow.rotation.y = THREE.MathUtils.lerp(this.leftArm.elbow.rotation.y, 0.22, sm);
    }
  }
}
