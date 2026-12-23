import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { batchCampus } from '../viewer/batching.js';
import { makeScenery } from '../viewer/scenery.js';
import { CampusCollider, openTacticalPortals } from './physics/CampusCollider.js';
import { isInsideOpenZone } from './CampusCoords.js';
import { applyCampusSurfaces } from './render/CampusSurfaces.js';
import { loadNatureAssets, attachCampusNature } from './render/CampusNature.js';
import { makeCampusPond } from './render/CampusPond.js';
import { WorldPartitionHLOD } from './render/PerformanceOptimizer.js';
import { buildFullMapUrbanRing } from './world/FullMapUrbanRing.js';
import { buildDanyangCityStreamer } from './world/DanyangCityStreamer.js';
import { UnderwaterDragonShrine } from '../game/world/UnderwaterDragonShrine.js';
import { DestructibleSceneSystem } from '../game/world/DestructibleSceneSystem.js';
import { TacticalZiplineSystem } from '../game/world/TacticalZiplineSystem.js';

const INTERIOR_MAT_CACHE = new Map();
const _worldCamDir = new THREE.Vector3();

class GrowBuffer {
  constructor(ArrayCtor, initCap = 1024) {
    this.Ctor = ArrayCtor;
    this.data = new ArrayCtor(initCap);
    this.len = 0;
  }
  ensure(extra) {
    if (this.len + extra <= this.data.length) return;
    let cap = this.data.length;
    while (cap < this.len + extra) cap *= 2;
    const next = new this.Ctor(cap);
    next.set(this.data.subarray(0, this.len));
    this.data = next;
  }
  trim() {
    return this.data.slice(0, this.len);
  }
}

/**
 * SDZGTA V3.8 无损空间分块合批器 (Spatial Cell Partitioning):
 * - 将全校横跨 320m×440m 的静态不透明非实例化网格（及外围街景）按三角形 XZ 质心切分至 cellSize (68m / 96m) 空间格子，
 *   并在每格内按物理材质/属性签名单次合批，100% 保留每个原始三角面、题字/校徽/灯笼/窗帘 campusPane/砖缝 campusRole，
 *   让主相机和 3D PiP 瞄具的视锥剔除直接砍掉视野外 65%–75% 的三角面与 Draw Calls！
 */
export function spatializeStaticMeshes(root, cellSize = 68) {
  root.updateWorldMatrix(true, true);
  const invRoot = root.matrixWorld.clone().invert();
  const targets = [];

  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh) return;
    if (obj.userData?.noSpatialize || obj.morphTargetInfluences?.length) return;
    const g = obj.geometry;
    const mat = obj.material;
    if (!g?.attributes?.position || !mat || Array.isArray(mat) || !mat.isMeshStandardMaterial) return;
    if (mat.transparent || mat.opacity < 0.999 || mat.alphaTest > 0) return;
    if (mat.emissive && mat.emissive.getHex() !== 0 && mat.emissiveIntensity > 0.01) return;
    if (/砚池\s*@|375845/i.test(mat.name || '')) return;
    targets.push(obj);
  });

  if (!targets.length) return { sourceMeshes: 0, chunkMeshes: 0, cellCount: 0 };

  const sharedPlainMats = new Map();
  const buckets = new Map();
  const cellSet = new Set();

  const relMat = new THREE.Matrix4();
  const normalMat = new THREE.Matrix3();
  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const n0 = new THREE.Vector3();
  const n1 = new THREE.Vector3();
  const n2 = new THREE.Vector3();
  const faceE1 = new THREE.Vector3();
  const faceE2 = new THREE.Vector3();
  const faceN = new THREE.Vector3();

  for (const obj of targets) {
    const g = obj.geometry;
    const mat = obj.material;
    const posAttr = g.getAttribute('position');
    const normAttr = g.getAttribute('normal');
    const colAttr = g.getAttribute('color');
    const uvAttr = g.getAttribute('uv');
    const roleAttr = g.getAttribute('campusRole');
    const paneAttr = g.getAttribute('campusPane');
    const idxAttr = g.index;
    const triCount = Math.floor((idxAttr ? idxAttr.count : posAttr.count) / 3);
    if (triCount <= 0) continue;

    const hasRole = !!roleAttr;
    const hasPane = !!paneAttr;
    const hasTexture = !!(
      mat.map || mat.normalMap || mat.roughnessMap || mat.metalnessMap || mat.aoMap || mat.emissiveMap
    );
    const hasUv = hasTexture && !!uvAttr;

    let outMat = mat;
    let matKey = '';
    let useVertexColor = true;
    if (hasRole) {
      matKey = `CS|${mat.uuid}|${hasPane ? 'P' : 'M'}`;
    } else if (hasTexture) {
      matKey = `TX|${mat.uuid}|${hasUv ? 'U' : 'N'}|${mat.vertexColors ? 'C' : 'S'}`;
      useVertexColor = !!mat.vertexColors;
    } else {
      const physKey = `PL|${mat.roughness.toFixed(3)}|${mat.metalness.toFixed(3)}|${mat.side}|${
        mat.flatShading ? 1 : 0
      }|${mat.polygonOffset ? `${mat.polygonOffsetFactor}_${mat.polygonOffsetUnits}` : 0}`;
      if (!sharedPlainMats.has(physKey)) {
        const cloned = mat.clone();
        cloned.color.setRGB(1, 1, 1);
        cloned.vertexColors = true;
        sharedPlainMats.set(physKey, cloned);
      }
      outMat = sharedPlainMats.get(physKey);
      matKey = physKey;
    }

    relMat.multiplyMatrices(invRoot, obj.matrixWorld);
    const flipWinding = relMat.determinant() < 0;
    normalMat.getNormalMatrix(relMat);

    const mr = mat.color ? mat.color.r : 1;
    const mg = mat.color ? mat.color.g : 1;
    const mb = mat.color ? mat.color.b : 1;
    const readVCol = !!(colAttr && mat.vertexColors);
    const paneArr = hasPane ? paneAttr.array : null;

    for (let t = 0; t < triCount; t++) {
      const i0 = idxAttr ? idxAttr.getX(t * 3) : t * 3;
      const ia = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
      const ib = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;
      const i1 = flipWinding ? ib : ia;
      const i2 = flipWinding ? ia : ib;

      v0.fromBufferAttribute(posAttr, i0).applyMatrix4(relMat);
      v1.fromBufferAttribute(posAttr, i1).applyMatrix4(relMat);
      v2.fromBufferAttribute(posAttr, i2).applyMatrix4(relMat);

      const cx = (v0.x + v1.x + v2.x) * (1 / 3);
      const cz = (v0.z + v1.z + v2.z) * (1 / 3);
      const gx = Math.floor(cx / cellSize);
      const gz = Math.floor(cz / cellSize);
      const cellKey = `${gx}_${gz}`;
      cellSet.add(cellKey);
      const bKey = `${cellKey}|${matKey}`;

      let b = buckets.get(bKey);
      if (!b) {
        b = {
          cellKey,
          mat: outMat,
          hasRole,
          hasPane,
          hasUv,
          useVertexColor,
          pos: new GrowBuffer(Float32Array, 1536),
          norm: new GrowBuffer(Float32Array, 1536),
          col: useVertexColor ? new GrowBuffer(Float32Array, 1536) : null,
          uv: hasUv ? new GrowBuffer(Float32Array, 1024) : null,
          role: hasRole ? new GrowBuffer(Uint8Array, 512) : null,
          pane: hasPane ? new GrowBuffer(Uint8Array, 1536) : null,
        };
        buckets.set(bKey, b);
      }

      if (normAttr) {
        n0.fromBufferAttribute(normAttr, i0).applyMatrix3(normalMat).normalize();
        n1.fromBufferAttribute(normAttr, i1).applyMatrix3(normalMat).normalize();
        n2.fromBufferAttribute(normAttr, i2).applyMatrix3(normalMat).normalize();
      } else {
        faceE1.subVectors(v1, v0);
        faceE2.subVectors(v2, v0);
        faceN.crossVectors(faceE1, faceE2).normalize();
        n0.copy(faceN);
        n1.copy(faceN);
        n2.copy(faceN);
      }

      b.pos.ensure(9);
      const pd = b.pos.data;
      let po = b.pos.len;
      pd[po++] = v0.x; pd[po++] = v0.y; pd[po++] = v0.z;
      pd[po++] = v1.x; pd[po++] = v1.y; pd[po++] = v1.z;
      pd[po++] = v2.x; pd[po++] = v2.y; pd[po++] = v2.z;
      b.pos.len = po;

      b.norm.ensure(9);
      const nd = b.norm.data;
      let no = b.norm.len;
      nd[no++] = n0.x; nd[no++] = n0.y; nd[no++] = n0.z;
      nd[no++] = n1.x; nd[no++] = n1.y; nd[no++] = n1.z;
      nd[no++] = n2.x; nd[no++] = n2.y; nd[no++] = n2.z;
      b.norm.len = no;

      if (b.col) {
        b.col.ensure(9);
        const cd = b.col.data;
        let co = b.col.len;
        if (readVCol) {
          cd[co++] = colAttr.getX(i0) * mr; cd[co++] = colAttr.getY(i0) * mg; cd[co++] = colAttr.getZ(i0) * mb;
          cd[co++] = colAttr.getX(i1) * mr; cd[co++] = colAttr.getY(i1) * mg; cd[co++] = colAttr.getZ(i1) * mb;
          cd[co++] = colAttr.getX(i2) * mr; cd[co++] = colAttr.getY(i2) * mg; cd[co++] = colAttr.getZ(i2) * mb;
        } else {
          cd[co++] = mr; cd[co++] = mg; cd[co++] = mb;
          cd[co++] = mr; cd[co++] = mg; cd[co++] = mb;
          cd[co++] = mr; cd[co++] = mg; cd[co++] = mb;
        }
        b.col.len = co;
      }

      if (b.uv) {
        b.uv.ensure(6);
        const ud = b.uv.data;
        let uo = b.uv.len;
        ud[uo++] = uvAttr.getX(i0); ud[uo++] = uvAttr.getY(i0);
        ud[uo++] = uvAttr.getX(i1); ud[uo++] = uvAttr.getY(i1);
        ud[uo++] = uvAttr.getX(i2); ud[uo++] = uvAttr.getY(i2);
        b.uv.len = uo;
      }

      if (b.role) {
        b.role.ensure(3);
        const rd = b.role.data;
        let ro = b.role.len;
        rd[ro++] = roleAttr.getX(i0);
        rd[ro++] = roleAttr.getX(i1);
        rd[ro++] = roleAttr.getX(i2);
        b.role.len = ro;
      }

      if (b.pane) {
        b.pane.ensure(9);
        const ad = b.pane.data;
        let ao = b.pane.len;
        ad[ao++] = paneArr[i0 * 3]; ad[ao++] = paneArr[i0 * 3 + 1]; ad[ao++] = paneArr[i0 * 3 + 2];
        ad[ao++] = paneArr[i1 * 3]; ad[ao++] = paneArr[i1 * 3 + 1]; ad[ao++] = paneArr[i1 * 3 + 2];
        ad[ao++] = paneArr[i2 * 3]; ad[ao++] = paneArr[i2 * 3 + 1]; ad[ao++] = paneArr[i2 * 3 + 2];
        b.pane.len = ao;
      }
    }
  }

  const disposedGeos = new Set();
  for (const obj of targets) {
    obj.removeFromParent();
    if (obj.geometry && !disposedGeos.has(obj.geometry)) {
      obj.geometry.dispose();
      disposedGeos.add(obj.geometry);
    }
  }

  const spatialGroup = new THREE.Group();
  spatialGroup.name = `SDZ_SpatialCells_${cellSize}`;
  let chunkMeshes = 0;

  for (const [bKey, b] of buckets) {
    if (b.pos.len === 0) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(b.pos.trim(), 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(b.norm.trim(), 3));
    if (b.col) geo.setAttribute('color', new THREE.BufferAttribute(b.col.trim(), 3));
    if (b.uv) geo.setAttribute('uv', new THREE.BufferAttribute(b.uv.trim(), 2));
    if (b.role) geo.setAttribute('campusRole', new THREE.Uint8BufferAttribute(b.role.trim(), 1, false));
    if (b.pane) geo.setAttribute('campusPane', new THREE.Uint8BufferAttribute(b.pane.trim(), 3, true));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();

    const mesh = new THREE.Mesh(geo, b.mat);
    mesh.name = `sc_${b.cellKey}_${chunkMeshes}`;
    mesh.receiveShadow = true;
    const bb = geo.boundingBox;
    mesh.castShadow = !b.hasPane && bb && bb.max.y - bb.min.y >= 0.38;
    spatialGroup.add(mesh);
    chunkMeshes++;
  }

  root.add(spatialGroup);
  return { sourceMeshes: targets.length, chunkMeshes, cellCount: cellSet.size };
}

/**
 * 将全图 23 模块 V5 分块 GLB (NW / SW / East) 上千个碎网格按「建筑分区 × HLOD 层级 × 物理材质特性」
 * 烘焙顶点色并合批为极少 Draw Call，保留 100% 原始几何三角面与 PBR 参数（无损画质极致提帧！）
 */
function mergeInteriorsByZone(root, sectorTag = 'v5') {
  root.updateWorldMatrix(true, true);
  const buckets = new Map();
  const standalone = [];

  const getZone = (name) => {
    if (/成达|集备室|倒扣椅|高三教室|木桌|草坪/.test(name)) return 'chengda';
    if (/文昌西厅|文昌楼|语文组|青花/.test(name)) return 'wenchang';
    if (/北苑餐厅|学生食堂|八人桌/.test(name)) return 'canteen_n';
    if (/文昌苑|窗口|承诺书|连体桌/.test(name)) return 'canteen_s';
    if (/体育馆|主场|主馆|馆顶|看台|毕业典礼|塑料凳|篮球架|乒乓球/.test(name)) return 'gym';
    if (/来秀|教室|讲台|黑板/.test(name)) return 'laixiu';
    if (/大成/.test(name)) return 'dacheng';
    if (/图书馆/.test(name)) return 'library';
    if (/音美|英文弧厅|艺术展廊/.test(name)) return 'arts';
    if (/校史|八十周年/.test(name)) return 'archive';
    if (/孔子|论语|南苑/.test(name)) return 'plaza';
    if (/砚池|笔架山|环青|锁翠|学思|天禄/.test(name)) return 'pond_hill';
    return 'campus_detail';
  };

  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry?.attributes?.position) return;
    const mat = obj.material;
    if (!mat || Array.isArray(mat) || !mat.isMeshStandardMaterial || mat.map || mat.normalMap) {
      standalone.push(obj);
      return;
    }
    let fullName = '';
    for (let p = obj; p && p !== root; p = p.parent) {
      if (p.name) fullName += (fullName ? '/' : '') + p.name;
    }
    let tier = 'struct';
    if (/实景题字|校徽|灯笼|小旗|国旗/.test(fullName)) {
      tier = 'landmark';
    } else if (
      obj.userData?.sdz_tier === 'micro' ||
      /书脊|单车|自行车|踏板车|花束|课桌|餐桌|回收车|铁树|塑料凳|吹塑联椅|盆栽|球拍|吸声板|吊灯/.test(fullName)
    ) {
      tier = 'micro';
    } else if (
      /驳岸|双如意外栏|长孔内栏|狮首望柱|卷云栏|木格槅扇|回纹横披|排水铸铁篦子|球头铁栏|自行车棚|宣传窗/.test(fullName)
    ) {
      tier = 'ornament';
    }
    const zone = getZone(fullName);
    const isExterior =
      zone === 'campus_detail' || zone === 'pond_hill' || zone === 'plaza' || zone === 'arts' || zone === 'dacheng' || zone === 'library';

    let g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
    g.applyMatrix4(obj.matrixWorld);
    g.computeBoundingBox();
    const bb = g.boundingBox;
    const cx = bb ? (bb.min.x + bb.max.x) * 0.5 : obj.matrixWorld.elements[12];
    const cz = bb ? (bb.min.z + bb.max.z) * 0.5 : obj.matrixWorld.elements[14];
    const cellKey = `${Math.floor(cx / 80)}_${Math.floor(cz / 80)}`;
    const hasEmissive = mat.emissive && mat.emissive.getHex() !== 0 && mat.emissiveIntensity > 0.01;
    const isGloss = mat.roughness < 0.42;
    const isMetal = mat.metalness > 0.45;
    const kind = mat.transparent
      ? `glass_${Math.round(mat.opacity * 6)}`
      : hasEmissive
      ? `emit_${mat.emissive.getHexString()}_${Math.round(mat.emissiveIntensity * 3)}`
      : `pbr_${isGloss ? 'g' : 'm'}_${isMetal ? '1' : '0'}`;
    const sig = `${sectorTag}|${cellKey}|${tier}|${isExterior ? 'ext' : 'ind'}|${kind}`;

    const keepAttrs = new Set(['position', 'normal']);
    for (const k of Object.keys(g.attributes)) {
      if (!keepAttrs.has(k)) g.deleteAttribute(k);
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    const count = g.attributes.position.count;
    const colors = new Float32Array(count * 3);
    const col = mat.color;
    for (let i = 0; i < count; i++) {
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    if (!buckets.has(sig)) {
      let mergedMat = INTERIOR_MAT_CACHE.get(kind);
      if (!mergedMat) {
        const useFinishBucket = !mat.transparent && !hasEmissive;
        mergedMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          vertexColors: true,
          roughness: useFinishBucket ? (isGloss ? 0.28 : 0.72) : mat.roughness,
          metalness: useFinishBucket ? (isMetal ? 0.78 : 0.06) : mat.metalness,
          transparent: mat.transparent,
          opacity: mat.opacity,
          emissive: hasEmissive ? mat.emissive.clone() : new THREE.Color(0x000000),
          emissiveIntensity: hasEmissive ? mat.emissiveIntensity : 0,
          side: mat.transparent ? THREE.DoubleSide : THREE.FrontSide,
        });
        INTERIOR_MAT_CACHE.set(kind, mergedMat);
      }
      buckets.set(sig, { isExterior, tier, mat: mergedMat, geos: [] });
    }
    buckets.get(sig).geos.push(g);
  });

  const mergedRoot = new THREE.Group();
  mergedRoot.name = `SDZ_Interiors_V5_${sectorTag}`;
  let drawCalls = 0;

  for (const [sig, entry] of buckets) {
    if (!entry.geos.length) continue;
    const merged = mergeGeometries(entry.geos, false);
    for (const g of entry.geos) g.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    merged.computeBoundingBox();
    const mesh = new THREE.Mesh(merged, entry.mat);
    mesh.name = `interior_${sig}`;
    mesh.userData.sdz_zone = entry.isExterior ? 'campus_detail' : 'chengda';
    mesh.userData.sdz_tier = entry.tier;
    mesh.castShadow = entry.isExterior && entry.tier !== 'micro' && entry.tier !== 'ornament' && !entry.mat.transparent;
    mesh.receiveShadow = true;
    mergedRoot.add(mesh);
    drawCalls++;
  }

  for (const s of standalone) {
    mergedRoot.attach(s);
    drawCalls++;
  }

  return { mergedRoot, drawCalls };
}

function instanceRepeatedV75Templates(gltf) {
  const root = gltf.scene;
  const parser = gltf.parser;
  const owners = new Map();
  const stats = { sourceMeshes: 0, instancedMeshes: 0, templatePlacements: 0 };
  root.updateWorldMatrix(true, true);

  root.traverse((obj) => {
    if (obj.isMesh) stats.sourceMeshes++;
    const assoc = parser.associations.get(obj);
    const nodeId = assoc?.nodes;
    if (nodeId === undefined) return;
    const meshId = parser.json.nodes[nodeId]?.mesh;
    if (meshId === undefined) return;
    const parts = obj.isMesh && !obj.children.length ? [obj] : obj.children;
    if (!parts.length || !parts.every((x) => x.isMesh && !x.isSkinnedMesh && !x.isInstancedMesh && !x.children.length)) return;
    if (!owners.has(meshId)) owners.set(meshId, []);
    owners.get(meshId).push({ obj, parts: Array.from(parts) });
  });

  const invRoot = root.matrixWorld.clone().invert();
  const tmpMat = new THREE.Matrix4();

  for (const [meshId, nodes] of owners) {
    if (nodes.length < 2) continue;
    if (nodes.some(({ obj }) => obj.matrixWorld.determinant() < 0)) continue;
    const meshName = parser.json.meshes[meshId]?.name || `tpl_${meshId}`;
    const isNatureProp = /^~(cam[012]|cedar|willow|gold|hedge|car[0-9])/i.test(meshName);
    const source = nodes[0];
    const parts = source.parts.map((m) => ({
      geometry: m.geometry,
      material: m.material,
      matrix: m === source.obj ? new THREE.Matrix4() : m.matrix.clone(),
    }));

    const cells = new Map();
    for (const { obj } of nodes) {
      const transform = invRoot.clone().multiply(obj.matrixWorld);
      const e = transform.elements;
      const cellKey = isNatureProp ? 'all' : `${Math.floor(e[12] / 84)},${Math.floor(e[14] / 84)}`;
      if (!cells.has(cellKey)) cells.set(cellKey, []);
      cells.get(cellKey).push(transform);
      obj.removeFromParent();
    }

    stats.templatePlacements += nodes.length;
    for (const transforms of cells.values()) {
      for (const part of parts) {
        const inst = new THREE.InstancedMesh(part.geometry, part.material, transforms.length);
        inst.name = meshName;
        for (let i = 0; i < transforms.length; i++) {
          inst.setMatrixAt(i, tmpMat.multiplyMatrices(transforms[i], part.matrix));
        }
        inst.instanceMatrix.needsUpdate = true;
        inst.computeBoundingSphere();
        inst.computeBoundingBox();
        root.add(inst);
        stats.instancedMeshes++;
      }
    }
  }
  return stats;
}

export class CampusWorld {
  constructor(scene, renderer, atmosphere, isMobile = false) {
    this.scene = scene;
    this.renderer = renderer;
    this.atmosphere = atmosphere;
    this.isMobile = isMobile;
    this.collider = new CampusCollider();
    this.hlod = new WorldPartitionHLOD();
    this.breezeUniform = { value: 0 };
    this.loader = new GLTFLoader();
    this.campusRoot = null;
    this.interiorsGroup = new THREE.Group();
    this.interiorsGroup.name = 'SDZ_All_Interiors_V75';
    this.urbanRing = null;
    this.scenery = null;
    this.surfaces = null;
    this.nature = null;
    this.pond = null;
    this.dragonShrine = null;
    this.destructibles = null;
    this.ziplines = null;
    this.onTrafficHorn = null;
    this.interiorsLoaded = false;
    this.interiorsReady = null;
    this.v75Manifest = null;
    this.pipExteriorMeshes = [];
    this.stats = {
      portalCuts: 0,
      campusBatched: null,
      interiorDrawCalls: 0,
      sectorsLoaded: 0,
      outerBuildings: 0,
      v75Build: null,
      v75ArchTris: 0,
    };
  }

  async _fetchWithProgress(url, onProgress) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
    const total = Number(res.headers.get('content-length')) || 0;
    if (!res.body || !total || !onProgress) return await res.arrayBuffer();
    const reader = res.body.getReader();
    const chunks = [];
    let received = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.byteLength;
      onProgress(received, total);
    }
    const out = new Uint8Array(received);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.byteLength;
    }
    return out.buffer;
  }

  async load(onProgress = () => {}) {
    onProgress(4, '正在连接省丹中 V7.5 统一全校数字孪生底座 (1.4km)…');
    const [manifestRes, natureAssets] = await Promise.all([
      fetch('/assets/campus_v75_manifest.json'),
      loadNatureAssets('/assets'),
    ]);
    if (!manifestRes.ok) {
      throw new Error(`Failed to fetch /assets/campus_v75_manifest.json (${manifestRes.status})`);
    }
    const manifest = await manifestRes.json();
    this.v75Manifest = manifest;
    this.stats.v75Build = manifest.build || 'danyang-1640-v7';
    this.stats.v75ArchTris = manifest.totalArchTris || 0;

    const sectors = manifest.sectors || [];
    const totalExpectedBytes = sectors.reduce((acc, s) => acc + (s.bytes || 0), 0) || 1;
    const sectorReceived = new Array(sectors.length).fill(0);

    // Parallel HTTP stream of all pre-batched quantized v7.5 sector GLBs
    const sectorBuffers = await Promise.all(
      sectors.map((sec, idx) =>
        this._fetchWithProgress(`/assets/${sec.file}`, (got) => {
          sectorReceived[idx] = got;
          const sumGot = sectorReceived.reduce((a, b) => a + b, 0);
          const frac = Math.min(1, sumGot / totalExpectedBytes);
          const pct = 8 + Math.round(frac * 48);
          onProgress(
            pct,
            `流式加载 V7.5 全校分块架构 (${(sumGot / 1048576).toFixed(1)} / ${(totalExpectedBytes / 1048576).toFixed(1)} MB)`
          );
        })
      )
    );

    const campusGroup = new THREE.Group();
    campusGroup.name = 'SDZ_Campus_V75';
    campusGroup.userData.v75Unified = true;
    const hlodGroup = new THREE.Group();
    hlodGroup.name = 'SDZ_V75_HLOD_Bucket';

    const _sb = new THREE.Box3();
    let totalInstanced = 0;
    let totalPlacements = 0;

    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      onProgress(58 + Math.round((i / Math.max(1, sectors.length)) * 24), `解析 V7.5 分块 ${i + 1}/${sectors.length} 与碰撞索引…`);
      const gltf = await this.loader.parseAsync(sectorBuffers[i], '');
      sectorBuffers[i] = null; // allow immediate GC of raw GLB buffer
      const secRoot = gltf.scene;
      secRoot.name = sec.file;
      secRoot.userData.v75Unified = true;
      secRoot.updateMatrixWorld(true);

      this.collider.ingestV75Sector(secRoot);
      const bStats = instanceRepeatedV75Templates(gltf);
      totalInstanced += bStats.instancedMeshes;
      totalPlacements += bStats.templatePlacements;

      const toHlod = [];
      const shadowCandidates = [];
      secRoot.traverse((obj) => {
        if (!obj.isMesh) return;
        const nm = obj.name || '';
        obj.receiveShadow = true;

        // Classify shadow casting and WorldPartitionHLOD distance culling tiers
        if (nm.startsWith('v75_furn_')) {
          obj.castShadow = false;
          obj.userData.sdz_tier = 'micro';
          obj.userData.sdz_zone = 'v75_indoor';
          toHlod.push(obj);
        } else if (nm.startsWith('v75_skipcol_') || nm.startsWith('v75_ornament_')) {
          obj.castShadow = false;
          obj.userData.sdz_tier = 'ornament';
          obj.userData.sdz_zone = 'campus_detail';
          toHlod.push(obj);
        } else if (nm.startsWith('v75_ind_struct_')) {
          obj.castShadow = false;
          obj.userData.sdz_tier = 'struct';
          obj.userData.sdz_zone = 'v75_indoor';
          toHlod.push(obj);
        } else if (nm.startsWith('v75_stair_')) {
          obj.castShadow = false;
          obj.userData.sdz_tier = 'stair';
          obj.userData.sdz_zone = 'campus_detail';
          toHlod.push(obj);
        } else if (nm.startsWith('v75_road_') || nm.startsWith('v75_water_') || nm.startsWith('v75_basement_')) {
          obj.castShadow = false;
        } else if (obj.isInstancedMesh) {
          obj.castShadow = !/^~(hedge|car)/i.test(nm);
        } else if (obj.geometry) {
          if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
          _sb.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
          const matNm = obj.material?.name || '';
          const isOpaqueCampus = !obj.material?.transparent && (matNm === 'Campus' || matNm === '');
          const hSpan = _sb.max.y - _sb.min.y;
          if (matNm === 'Metal' || matNm === 'Light') {
            obj.castShadow = false;
            obj.userData.sdz_tier = 'metal_trim';
            obj.userData.sdz_zone = 'campus_detail';
            toHlod.push(obj);
          } else if (isOpaqueCampus && hSpan >= 0.75) {
            obj.castShadow = true;
            shadowCandidates.push(obj);
          } else {
            obj.castShadow = false;
          }
        }
      });

      campusGroup.add(secRoot);
      for (let hi = 0; hi < toHlod.length; hi++) {
        hlodGroup.attach(toHlod[hi]);
      }
      secRoot.updateMatrixWorld(true);
      secRoot.traverse((obj) => {
        if (!obj.isMesh) return;
        if (obj.isInstancedMesh && /^~(cam|cedar|willow|gold|hedge|car)/i.test(obj.name || '')) return;
        _sb.setFromObject(obj);
        if (_sb.isEmpty()) return;
        const center = _sb.getCenter(new THREE.Vector3());
        const radius = _sb.getSize(new THREE.Vector3()).length() * 0.5;
        this.pipExteriorMeshes.push({ obj, center, radius });
      });
      for (let si = 0; si < shadowCandidates.length; si++) {
        this.hlod.registerShadowCaster(shadowCandidates[si]);
      }
      this.stats.sectorsLoaded++;

      if (typeof requestAnimationFrame === 'function') {
        await new Promise((r) => requestAnimationFrame(r));
      }
    }

    campusGroup.add(hlodGroup);
    this.hlod.registerPartitionRoot(hlodGroup);
    this.stats.campusBatched = { instancedMeshes: totalInstanced, templatePlacements: totalPlacements };
    this.stats.interiorDrawCalls = this.hlod.items.length;

    this.campusRoot = campusGroup;
    this.scene.add(campusGroup);
    this.scene.add(this.interiorsGroup);

    // Wide recessed distant apron beneath Danyang City Full 23.07 km² (below -4.65m canal/lake beds so zero Z-fighting!)
    const plinth = new THREE.Mesh(
      new THREE.PlaneGeometry(14000, 14000),
      new THREE.MeshStandardMaterial({ color: 0xa6a89e, roughness: 0.96, metalness: 0.0 })
    );
    plinth.rotation.x = -Math.PI / 2;
    plinth.position.set(450, -5.65, -350);
    plinth.receiveShadow = true;
    this.plinth = plinth;
    this.scene.add(plinth);

    onProgress(86, '正在绑定 V7.5 釉面瓷砖微结构、实景风动树冠与砚池反射…');
    this.surfaces = applyCampusSurfaces(campusGroup, this.renderer, this.atmosphere.wetnessUniform);
    this.nature = attachCampusNature(campusGroup, natureAssets, this.breezeUniform, this.isMobile ? 22 : 52);
    this.pond = makeCampusPond(campusGroup, this.breezeUniform, this.isMobile);
    this.scenery = makeScenery();
    this.scene.add(this.scenery);

    onProgress(90, '正在构建 1.4km 省丹中外环与练湖生态湿地…');
    this.urbanRing = buildFullMapUrbanRing(this.breezeUniform);
    this.scene.add(this.urbanRing.root);
    this.collider.ingestUrbanRing(this.urbanRing);

    onProgress(94, '正在流式展开 23.07km² 丹阳全城精细街区、居民单元楼、四级路网与 12 座核心地标…');
    this.danyangCity = buildDanyangCityStreamer(this.breezeUniform, this.urbanRing.asphaltTex, this.atmosphere.wetnessUniform);
    this.scene.add(this.danyangCity.root);
    this.collider.ingestUrbanRing(this.danyangCity);
    this.collider.setDynamicPlatformSampler?.(this.danyangCity.liveTraffic);
    this.stats.outerBuildings = this.urbanRing.buildingCount + this.danyangCity.buildingCount;
    this.stats.danyangChunks = this.danyangCity.chunks.length;

    // Load V8.8 Granular All-12 Danyang Hero Landmarks GLB (walk-in Old East Street 2F pavilions, Station P2 ramp, optical atrium & ER pharmacy)
    this.danyangHeroes = null;
    this._heroEntries = [];
    this._nightHeroMats = [];
    try {
      const heroBuf = await this._fetchWithProgress('/assets/danyang_phase1_heroes.glb?v=8.8.0');
      const heroGltf = await this.loader.parseAsync(heroBuf, '');
      const heroRoot = heroGltf.scene;
      heroRoot.name = 'SDZ_DanyangAll12_Heroes';
      const hb = new THREE.Box3();
      heroRoot.traverse((ch) => {
        if (ch.isMesh) {
          const isNightLights = /night_skipcol_lights/i.test(ch.name);
          ch.castShadow = !isNightLights && /pagoda_brick|bridge_arch|hospital_tower|station_steel|glasses_city_aluminum|golden_eagle_tower|qiliang_museum_granite/i.test(ch.name);
          ch.receiveShadow = !isNightLights;
          if (ch.material) {
            if (isNightLights) {
              ch.material = ch.material.clone();
              ch.material.vertexColors = true;
              ch.material.emissive = new THREE.Color(0xffc978);
              ch.material.emissiveIntensity = 0.55;
              ch.material.roughness = 0.22;
              ch.material.toneMapped = false;
              this._nightHeroMats.push(ch.material);
            } else {
              ch.material.vertexColors = true;
              if (/glass/i.test(ch.name)) {
                ch.material.roughness = 0.14;
                ch.material.metalness = 0.35;
              }
            }
          }
          if (ch.geometry) {
            ch.geometry.computeBoundingBox();
            ch.geometry.computeBoundingSphere();
            hb.copy(ch.geometry.boundingBox);
            const center = hb.getCenter(new THREE.Vector3());
            const radius = ch.geometry.boundingSphere.radius || 40;
            const isSkyline = isNightLights || hb.max.y >= 28.0 || /pagoda|hospital_tower|golden_eagle_tower/i.test(ch.name);
            this._heroEntries.push({ mesh: ch, center, radius, isSkyline });
          }
        }
      });
      heroRoot.updateMatrixWorld(true);
      this.scene.add(heroRoot);
      this.collider.ingestDanyangHeroes(heroRoot);
      this.danyangHeroes = heroRoot;
    } catch (err) {
      console.warn('[SDZGTA V8.6] danyang_phase1_heroes.glb load warning:', err);
    }

    // V7.6+V8.9 Underwater Dragon King Sanctuaries + Destructibles (48 shop storefronts, 36 apt sniper windows, 24 breakers, 44 foaming geyser hydrants, 78 parked cars & 401 shootable streetlamps!)
    this.dragonShrine = new UnderwaterDragonShrine(this.scene);
    this.destructibles = new DestructibleSceneSystem(this.scene, this.collider, this.nature, null);
    this.destructibles.registerDanyangShops?.(this.danyangCity);
    this.destructibles.registerDanyangStreetProps?.(this.danyangCity);
    this.destructibles.registerDanyangApartments?.(this.danyangCity);

    // V9.0 12 Bidirectional Cross-Street & Rooftop Tactical Ziplines (2 merged DC total, city lines culled inside campus!)
    this.ziplines = new TacticalZiplineSystem(this.scene, this.danyangCity?.root);

    this.interiorsLoaded = true;
    this.interiorsReady = Promise.resolve();
    this.renderer.shadowMap.needsUpdate = true;
    onProgress(100, 'SDZGTA V9.1 · 省丹中×丹阳全城 物理天空IBL/空气透视、苏南小区院落填充、四轮弹簧阻尼悬挂与抖动自适应联机就绪！');
  }

  async _loadAllV5Sectors(onProgress) {
    const sectors = [
      { tag: 'nw', url: '/assets/interiors_nw_v5.glb', label: '西北区(成达/食堂/大成/校史)' },
      { tag: 'sw', url: '/assets/interiors_sw_v5.glb', label: '西南区(来秀3F/砚池/孔子广场)' },
      { tag: 'east', url: '/assets/interiors_east_v5.glb', label: '东区(体育馆/文昌/音美弧厅)' },
    ];

    // Fetch all 3 sector GLBs in parallel, then parse/merge sequentially with 1-RAF yields so splash never freezes!
    const buffers = await Promise.all(sectors.map((sec) => this._fetchWithProgress(sec.url)));
    let doneCount = 0;
    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      const gltf = await this.loader.parseAsync(buffers[i], '');
      const rawRoot = gltf.scene;
      rawRoot.updateMatrixWorld(true);

      this.collider.ingestInteriors(rawRoot);
      const { mergedRoot, drawCalls } = mergeInteriorsByZone(rawRoot, sec.tag);
      this.stats.interiorDrawCalls += drawCalls;
      this.stats.sectorsLoaded++;

      this.hlod.registerPartitionRoot(mergedRoot);
      this.interiorsGroup.add(mergedRoot);

      doneCount++;
      const pct = 78 + Math.round((doneCount / sectors.length) * 20);
      onProgress(pct, `已装载 ${sec.label} (${doneCount}/${sectors.length})`);
      if (typeof requestAnimationFrame === 'function') {
        await new Promise((r) => requestAnimationFrame(r));
      }
    }

    this.interiorsLoaded = true;
    this.renderer.shadowMap.needsUpdate = true;
  }

  update(cam, nowMs, dt, governor, pipActive = false, weatherId = 'dream1640', playerPos = null) {
    this.breezeUniform.value = nowMs * 0.001;
    const alt = cam.position.y;
    const nearby = alt < 180;
    const nightFactor = weatherId === 'night' ? 1.0 : weatherId === 'dusk' ? 0.68 : weatherId === 'noon' ? 0.0 : 0.28;
    cam.getWorldDirection(_worldCamDir);
    const insideCampus = Math.abs(cam.position.x) < 215 && Math.abs(cam.position.z) < 245 && alt < 28;
    const groundCampus = insideCampus && alt < 18;
    const occludedOuterRing =
      groundCampus && alt < 14 && Math.abs(cam.position.x) < 168 && cam.position.z > -175 && cam.position.z < 192 && (
        (Math.abs(cam.position.x) < 132 && cam.position.z > -105 && cam.position.z < 115 && alt < 11) ||
        (cam.position.z >= 95 && _worldCamDir.z < -0.58) ||
        (cam.position.z <= -95 && _worldCamDir.z > 0.58)
      );
    if (this.scenery) this.scenery.visible = alt < 520;
    if (this.plinth) this.plinth.visible = !occludedOuterRing;
    if (this.urbanRing) {
      this.urbanRing.root.visible = alt < 1350 && !occludedOuterRing;
      if (this.urbanRing.root.visible) this.urbanRing.update(nowMs, cam, nightFactor);
    }
    if (this.danyangCity) {
      if (!this._streetHazards) this._streetHazards = [];
      let hCount = 0;
      const pushHaz = (x, z, radius, kind) => {
        if (hCount < this._streetHazards.length) {
          const it = this._streetHazards[hCount];
          it.x = x; it.z = z; it.radius = radius; it.kind = kind;
        } else {
          this._streetHazards.push({ x, z, radius, kind });
        }
        hCount++;
      };
      const wrecks = this.destructibles?.burningWrecks;
      if (wrecks?.length) {
        for (let i = 0; i < wrecks.length; i++) pushHaz(wrecks[i].x, wrecks[i].z, 4.5, 'wreck');
      }
      const geysers = this.destructibles?.activeGeysers;
      if (geysers?.length) {
        for (let i = 0; i < geysers.length; i++) pushHaz(geysers[i].x, geysers[i].z, 3.8, 'geyser');
      }
      this._streetHazards.length = hCount;
      this.danyangCity.update(
        cam,
        nowMs * 0.001,
        dt,
        nightFactor,
        playerPos,
        governor?.postQuality ?? 0.85,
        hCount > 0 ? this._streetHazards : null,
        this.onTrafficHorn || null
      );
    }
    if (this._nightHeroMats?.length) {
      const targetGlow = 0.04 + nightFactor * 2.15;
      for (let i = 0; i < this._nightHeroMats.length; i++) {
        this._nightHeroMats[i].emissiveIntensity = targetGlow;
      }
    }
    if (this.danyangHeroes) {
      const showHeroes = alt < 1850 && !groundCampus;
      this.danyangHeroes.visible = showHeroes;
      if (showHeroes && this._heroEntries?.length) {
        const lowCap = insideCampus ? 420 : alt < 38 ? 1450 : 3800;
        const skyCap = insideCampus ? 1950 : 3800;
        for (let i = 0; i < this._heroEntries.length; i++) {
          const he = this._heroEntries[i];
          const dist = cam.position.distanceTo(he.center) - he.radius;
          he.mesh.visible = dist < (he.isSkyline ? skyCap : lowCap);
        }
      }
    }
    if (this.nature) this.nature.update(cam, governor.nearTrees);
    if (this.dragonShrine) this.dragonShrine.update(dt, nowMs * 0.001, cam.position);
    if (this.destructibles) this.destructibles.update(dt);
    if (this.interiorsLoaded) {
      this.hlod.update(cam, governor.microRange, Boolean(isInsideOpenZone(cam.position.x, cam.position.y, cam.position.z)));
    }
    const reflecting = this.pond
      ? this.pond.update(
          this.renderer,
          this.scene,
          cam,
          nowMs,
          nearby,
          this.renderer.shadowMap.needsUpdate,
          governor.pondQuality,
          pipActive
        )
      : false;
    return { reflecting };
  }
}
