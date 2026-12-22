import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { siteToWorld } from '../../engine/CampusCoords.js';

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();
const _mat = new THREE.Matrix4();
const _scale = new THREE.Vector3(1, 1, 1);
const _col = new THREE.Color();

function paintZipGeo(raw, hex) {
  const g = raw.index ? raw.toNonIndexed() : raw;
  if (g.attributes.uv) g.deleteAttribute('uv');
  const n = g.attributes.position.count;
  const cols = new Float32Array(n * 3);
  _col.setHex(hex);
  for (let i = 0; i < n; i++) {
    cols[i * 3] = _col.r;
    cols[i * 3 + 1] = _col.g;
    cols[i * 3 + 2] = _col.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

function resolveZipPoint(pt) {
  if (pt.site) return siteToWorld(pt.site[0], pt.site[1], pt.site[2]);
  return new THREE.Vector3(pt.world[0], pt.world[1], pt.world[2]);
}

/**
 * SDZGTA V9.0 — 12 条高空跨街/屋顶双向战术滑索网络（校园 2 条 + 外环 2 条 + 丹阳全城 8 条）
 * - 校内/外环与丹阳主城分别合批为 2 个单 Draw Call 顶点色网格；丹阳 8 条滑索挂于 danyangCity.root 下（南门校内 0 额外 DC！）
 * - 支持双向 [E] 挂钩疾行（14.5 m/s）、滑行途中 360° 自由腰射/开镜射击、[Space] 空中飞身跃下免摔伤与 5.0s 破敌窗口！
 */
export const TACTICAL_ZIPLINE_SPECS = [
  // --- 省丹中校园 (2 条) ---
  {
    id: 'zip_campus_chengda_laixiu',
    scope: 'campus',
    name: '成达4F天台 ⇄ 来秀北广场滑索',
    a: { site: [127.5, 114.2, 11.24] },
    b: { site: [118.5, 196.0, 0.14] },
  },
  {
    id: 'zip_campus_gym_track',
    scope: 'campus',
    name: '体育馆2F外廊 ⇄ 田径场西棚滑索',
    a: { site: [254.0, 168.0, 5.76] },
    b: { site: [186.0, 168.0, 0.14] },
  },
  // --- 1.4km 丹阳外环 (2 条) ---
  {
    id: 'zip_ring_crane_freight',
    scope: 'campus',
    name: '北环1号龙门吊 ⇄ 货运撤离场滑索',
    a: { world: [-46.0, 11.2, -349.0] },
    b: { world: [-14.0, -0.58, -326.0] },
  },
  {
    id: 'zip_ring_helipad_xinmin',
    scope: 'campus',
    name: '东环停机坪 ⇄ 东环主道街角滑索',
    a: { world: [343.5, 5.80, -14.0] },
    b: { world: [262.0, -0.56, -14.0] },
  },
  // --- 23.07km² 丹阳全城 (8 条 · 挂于 danyangCity.root -> 校内 0 DC!) ---
  {
    id: 'zip_city_xinmin_1',
    scope: 'danyang',
    name: '云阳新村1幢天台 ⇄ 云阳书局2F露台滑索',
    a: { world: [590.0, 9.18, -47.2] },
    b: { world: [642.0, 3.26, -48.6] },
  },
  {
    id: 'zip_city_xinmin_2',
    scope: 'danyang',
    name: '丹凤花园3幢天台 ⇄ 益丰药房2F露台滑索',
    a: { world: [1060.0, 9.18, -85.8] },
    b: { world: [985.0, 3.26, -48.6] },
  },
  {
    id: 'zip_city_yunyang_s',
    scope: 'danyang',
    name: '城南花苑6幢天台 ⇄ 江南糕团店2F露台滑索',
    a: { world: [359.0, 9.18, 410.0] },
    b: { world: [395.6, 3.26, 320.0] },
  },
  {
    id: 'zip_city_wanshan',
    scope: 'danyang',
    name: '运河佳苑1幢天台 ⇄ 万善茶韵阁2F露台滑索',
    a: { world: [1646.0, 9.18, 96.0] },
    b: { world: [1676.2, 3.26, 36.0] },
  },
  {
    id: 'zip_city_oldeast_kaitai',
    scope: 'danyang',
    name: '老东街听雨茶楼2F ⇄ 开泰桥南岸滑索',
    a: { world: [503.5, 3.36, 120.4] },
    b: { world: [546.0, -0.52, 162.0] },
  },
  {
    id: 'zip_city_station_plaza',
    scope: 'danyang',
    name: '锦绣花园2幢天台 ⇄ 站前大道广场滑索',
    a: { world: [670.0, 9.18, -1294.0] },
    b: { world: [748.0, -0.48, -1302.0] },
  },
  {
    id: 'zip_city_chezhan_optical',
    scope: 'danyang',
    name: '眼镜城佳苑8幢天台 ⇄ 车站路商圈滑索',
    a: { world: [1123.0, 9.18, -740.0] },
    b: { world: [1154.0, -0.48, -812.0] },
  },
  {
    id: 'zip_city_qiliang',
    scope: 'danyang',
    name: '兰陵雅居1幢天台 ⇄ 齐梁大道文化廊滑索',
    a: { world: [2340.0, 9.18, -305.0] },
    b: { world: [2426.0, -0.48, -310.0] },
  },
];

export class TacticalZiplineSystem {
  constructor(scene, danyangRoot = null) {
    this.scene = scene;
    this.danyangRoot = danyangRoot;
    this.ziplines = [];
    this.campusRingMesh = null;
    this.danyangCityMesh = null;
    this._build();
  }

  _build() {
    const campusGeos = [];
    const cityGeos = [];
    const cableOffsetH = 2.42;

    const pushAnchor = (arr, pt, dirToward) => {
      const yaw = Math.atan2(dirToward.x, dirToward.z);
      // Heavy gunmetal vertical pylon post
      const post = paintZipGeo(new THREE.CylinderGeometry(0.075, 0.105, 2.60, 8), 0x2c343d);
      post.translate(pt.x, pt.y + 1.30, pt.z);
      arr.push(post);
      // High-visibility tactical hazard yellow pulley head & collar
      const collar = paintZipGeo(new THREE.BoxGeometry(0.26, 0.30, 0.26), 0xe8b62c);
      collar.rotateY(yaw);
      collar.translate(pt.x, pt.y + 2.42, pt.z);
      arr.push(collar);
      // Ground anchor base flange
      const base = paintZipGeo(new THREE.CylinderGeometry(0.26, 0.30, 0.14, 8), 0x3f4750);
      base.translate(pt.x, pt.y + 0.07, pt.z);
      arr.push(base);
    };

    const pushCable = (arr, cA, cB) => {
      _dir.subVectors(cB, cA);
      const len = _dir.length();
      if (len < 1.0) return;
      _mid.addVectors(cA, cB).multiplyScalar(0.5);
      _quat.setFromUnitVectors(_up, _dir.clone().normalize());
      _mat.compose(_mid, _quat, _scale);
      const cable = paintZipGeo(new THREE.CylinderGeometry(0.018, 0.018, len, 5), 0x1e242b);
      cable.applyMatrix4(_mat);
      arr.push(cable);
      // Mid-span bright amber aviation marker bead so cable reads cleanly against sky/sunset
      const bead = paintZipGeo(new THREE.BoxGeometry(0.14, 0.14, 0.14), 0xf2b830);
      bead.translate(_mid.x, _mid.y, _mid.z);
      arr.push(bead);
    };

    for (const sp of TACTICAL_ZIPLINE_SPECS) {
      const pA = resolveZipPoint(sp.a);
      const pB = resolveZipPoint(sp.b);
      const cA = pA.clone().add(new THREE.Vector3(0, cableOffsetH, 0));
      const cB = pB.clone().add(new THREE.Vector3(0, cableOffsetH, 0));
      const delta = new THREE.Vector3().subVectors(pB, pA);
      const length = delta.length();
      const targetArr = sp.scope === 'danyang' ? cityGeos : campusGeos;

      pushAnchor(targetArr, pA, delta);
      pushAnchor(targetArr, pB, delta.clone().negate());
      pushCable(targetArr, cA, cB);

      this.ziplines.push({
        id: sp.id,
        scope: sp.scope,
        name: sp.name,
        a: pA,
        b: pB,
        cableA: cA,
        cableB: cB,
        length,
      });
    }

    const zipMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.44,
      metalness: 0.56,
    });

    if (campusGeos.length) {
      const m = mergeGeometries(campusGeos, false);
      campusGeos.forEach((g) => g.dispose());
      if (m) {
        m.computeBoundingSphere();
        this.campusRingMesh = new THREE.Mesh(m, zipMat);
        this.campusRingMesh.name = 'sdz_campus_ring_ziplines';
        this.campusRingMesh.castShadow = false;
        this.campusRingMesh.receiveShadow = true;
        this.scene?.add(this.campusRingMesh);
      }
    }

    if (cityGeos.length) {
      const m = mergeGeometries(cityGeos, false);
      cityGeos.forEach((g) => g.dispose());
      if (m) {
        m.computeBoundingSphere();
        this.danyangCityMesh = new THREE.Mesh(m, zipMat);
        this.danyangCityMesh.name = 'sdz_danyang_city_ziplines';
        this.danyangCityMesh.castShadow = false;
        this.danyangCityMesh.receiveShadow = true;
        (this.danyangRoot || this.scene)?.add(this.danyangCityMesh);
      }
    }
  }

  /**
   * Bidirectional [E] Zipline Anchor Detector (checks both A and B endpoints within maxDist)
   */
  findNearestAnchor(pos, maxDist = 3.5) {
    if (!pos) return null;
    let best = null;
    let bestD = maxDist;
    for (let i = 0; i < this.ziplines.length; i++) {
      const z = this.ziplines[i];
      for (const endKey of ['a', 'b']) {
        const pt = endKey === 'a' ? z.a : z.b;
        if (Math.abs(pos.y - pt.y) > 2.45) continue;
        const d = Math.hypot(pos.x - pt.x, pos.z - pt.z);
        if (d < bestD) {
          bestD = d;
          const isA = endKey === 'a';
          const startPos = isA ? z.a : z.b;
          const endPos = isA ? z.b : z.a;
          const cableStart = isA ? z.cableA : z.cableB;
          const cableEnd = isA ? z.cableB : z.cableA;
          const dir = new THREE.Vector3().subVectors(cableEnd, cableStart).normalize();
          const yaw = Math.atan2(-dir.x, -dir.z);
          best = {
            zipline: z,
            id: z.id,
            fromEnd: endKey,
            startPos: startPos.clone(),
            endPos: endPos.clone(),
            cableStart: cableStart.clone(),
            cableEnd: cableEnd.clone(),
            length: z.length,
            dir,
            yaw,
            label: `${z.name}（${Math.round(z.length)}m）`,
          };
        }
      }
    }
    return best;
  }

  createRideState(anchor) {
    if (!anchor) return null;
    return {
      id: anchor.id,
      label: anchor.label,
      fromEnd: anchor.fromEnd,
      startPos: anchor.startPos.clone(),
      endPos: anchor.endPos.clone(),
      cableStart: anchor.cableStart.clone(),
      cableEnd: anchor.cableEnd.clone(),
      dir: anchor.dir.clone(),
      yaw: anchor.yaw,
      length: Math.max(2.0, anchor.length),
      dist: 0.4,
      elapsed: 0,
    };
  }

  sampleRidePose(ride, dt, speed = 14.5) {
    if (!ride) return null;
    ride.elapsed += dt;
    ride.dist = Math.min(ride.length, ride.dist + speed * dt);
    const t = Math.min(1, ride.dist / ride.length);
    // Subtle realistic steel-cable catenary sag (max 0.72m at midpoint)
    const sag = Math.sin(t * Math.PI) * Math.min(0.72, ride.length * 0.011);
    const cableX = ride.cableStart.x + (ride.cableEnd.x - ride.cableStart.x) * t;
    const cableY = ride.cableStart.y + (ride.cableEnd.y - ride.cableStart.y) * t - sag;
    const cableZ = ride.cableStart.z + (ride.cableEnd.z - ride.cableStart.z) * t;
    // Lateral +0.22m harness offset keeps the steel wire in diagonal 3D perspective instead of splitting screen center X=0!
    const horizLen = Math.hypot(ride.dir.x, ride.dir.z) || 1;
    const rightX = -ride.dir.z / horizLen;
    const rightZ = ride.dir.x / horizLen;
    return {
      finished: t >= 0.992,
      t,
      x: cableX + rightX * 0.22,
      y: cableY - 2.18,
      z: cableZ + rightZ * 0.22,
      cableX,
      cableY,
      cableZ,
      yaw: ride.yaw,
      roll: Math.sin(ride.elapsed * 6.8) * 0.032,
      dirX: ride.dir.x,
      dirY: ride.dir.y,
      dirZ: ride.dir.z,
    };
  }

  getStats() {
    return {
      totalZiplines: this.ziplines.length,
      campusRingCount: this.ziplines.filter((z) => z.scope === 'campus').length,
      danyangCityCount: this.ziplines.filter((z) => z.scope === 'danyang').length,
    };
  }
}
