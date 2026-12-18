import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { batchCampus } from '../viewer/batching.js';
import { makeScenery } from '../viewer/scenery.js';
import { CampusCollider, openTacticalPortals } from './physics/CampusCollider.js';
import { applyCampusSurfaces } from './render/CampusSurfaces.js';
import { loadNatureAssets, attachCampusNature } from './render/CampusNature.js';
import { makeCampusPond } from './render/CampusPond.js';
import { WorldPartitionHLOD } from './render/PerformanceOptimizer.js';
import { buildFullMapUrbanRing } from './world/FullMapUrbanRing.js';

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
    const name = obj.name || obj.parent?.name || '';
    const tier =
      obj.userData?.sdz_tier === 'micro' ||
      /书脊|单车|自行车|踏板车|花束|课桌|餐桌|回收车|铁树|塑料凳|吹塑联椅|盆栽|球拍|吸声板|吊灯/.test(name)
        ? 'micro'
        : 'struct';
    const zone = getZone(name);
    const isExterior =
      zone === 'campus_detail' || zone === 'pond_hill' || zone === 'plaza' || zone === 'arts' || zone === 'dacheng' || zone === 'library';
    const me = obj.matrixWorld.elements;
    const cellKey = `${Math.floor(me[12] / 64)}_${Math.floor(me[14] / 64)}`;
    const hasEmissive = mat.emissive && mat.emissive.getHex() !== 0 && mat.emissiveIntensity > 0.01;
    const kind = mat.transparent
      ? `glass_${Math.round(mat.opacity * 6)}`
      : hasEmissive
      ? `emit_${mat.emissive.getHexString()}_${Math.round(mat.emissiveIntensity * 3)}`
      : `pbr_${Math.round(mat.roughness * 3)}_${Math.round(mat.metalness * 3)}`;
    const sig = `${sectorTag}|${cellKey}|${tier}|${isExterior ? 'ext' : 'ind'}|${kind}`;

    let g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
    g.applyMatrix4(obj.matrixWorld);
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
      const mergedMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        vertexColors: true,
        roughness: mat.roughness,
        metalness: mat.metalness,
        transparent: mat.transparent,
        opacity: mat.opacity,
        emissive: hasEmissive ? mat.emissive.clone() : new THREE.Color(0x000000),
        emissiveIntensity: hasEmissive ? mat.emissiveIntensity : 0,
        side: mat.transparent ? THREE.DoubleSide : THREE.FrontSide,
      });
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
    mesh.castShadow = entry.isExterior && entry.tier !== 'micro' && !entry.mat.transparent;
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
    this.interiorsGroup.name = 'SDZ_All_Interiors_V5';
    this.urbanRing = null;
    this.scenery = null;
    this.surfaces = null;
    this.nature = null;
    this.pond = null;
    this.interiorsLoaded = false;
    this.interiorsReady = null;
    this.stats = {
      portalCuts: 0,
      campusBatched: null,
      interiorDrawCalls: 0,
      sectorsLoaded: 0,
      outerBuildings: 0,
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
    onProgress(5, '正在连接省丹中全图数字孪生底座 (1.4km)…');
    const [campusBuf, natureAssets] = await Promise.all([
      this._fetchWithProgress('/assets/campus.glb', (got, total) => {
        const pct = 8 + Math.round((got / total) * 44);
        onProgress(pct, `加载核心校园地形与建筑群 (${(got / 1048576).toFixed(1)} / ${(total / 1048576).toFixed(1)} MB)`);
      }),
      loadNatureAssets('/assets'),
    ]);

    onProgress(56, '正在解析门洞裁剪与全图 4m 空间碰撞哈希…');
    const gltf = await this.loader.parseAsync(campusBuf, '');
    const root = gltf.scene;
    root.updateMatrixWorld(true);

    this.stats.portalCuts = openTacticalPortals(root);
    this.collider.ingestCampus(root);
    this.stats.campusBatched = batchCampus(gltf);

    const _sb = new THREE.Box3();
    root.traverse((obj) => {
      if (obj.isMesh) {
        obj.receiveShadow = true;
        if (!obj.isInstancedMesh && obj.geometry) {
          if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
          _sb.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
          obj.castShadow = (_sb.max.y - _sb.min.y) >= 0.38;
        } else {
          obj.castShadow = true;
        }
      }
    });

    this.campusRoot = root;
    this.scene.add(root);
    this.scene.add(this.interiorsGroup);

    // Wide recessed distant apron beneath outer ring (below Lian Lake bed so zero water Z-fighting!)
    const plinth = new THREE.Mesh(
      new THREE.PlaneGeometry(4200, 4200),
      new THREE.MeshStandardMaterial({ color: 0xa6a89e, roughness: 0.96, metalness: 0.0 })
    );
    plinth.rotation.x = -Math.PI / 2;
    plinth.position.set(0, -2.85, 5);
    plinth.receiveShadow = true;
    this.scene.add(plinth);

    this.surfaces = applyCampusSurfaces(root, this.renderer, this.atmosphere.wetnessUniform);
    this.nature = attachCampusNature(root, natureAssets, this.breezeUniform, this.isMobile ? 22 : 52);
    this.pond = makeCampusPond(root, this.breezeUniform, this.isMobile);
    this.scenery = makeScenery();
    this.scene.add(this.scenery);

    onProgress(68, '正在构建 1.4km 丹阳老城外环、练湖水域与货运撤离区…');
    this.urbanRing = buildFullMapUrbanRing(this.breezeUniform);
    this.scene.add(this.urbanRing.root);
    this.collider.ingestUrbanRing(this.urbanRing);
    this.stats.outerBuildings = this.urbanRing.buildingCount;

    onProgress(76, '正在并行流式加载全校 23 模块精细室内建筑 (NW / SW / East)…');
    this.interiorsReady = this._loadAllV5Sectors(onProgress).catch((err) => {
      console.warn('[SDZGTA V3.5] V5 interiors load warning:', err);
    });
    await Promise.race([this.interiorsReady, new Promise((r) => setTimeout(r, 24000))]);
    onProgress(100, '全图 1.4km 三角洲梦核演训场就绪！');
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

  update(cam, nowMs, dt, governor, pipActive = false) {
    this.breezeUniform.value = nowMs * 0.001;
    const alt = cam.position.y;
    const nearby = alt < 180;
    if (this.scenery) this.scenery.visible = alt < 520;
    if (this.urbanRing) {
      this.urbanRing.root.visible = alt < 1350;
      this.urbanRing.update(nowMs);
    }
    if (this.nature) this.nature.update(cam, governor.nearTrees);
    if (this.interiorsLoaded) this.hlod.update(cam.position, governor.microRange);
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
