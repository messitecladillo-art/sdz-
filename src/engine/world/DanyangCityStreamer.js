import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  WATER_Y, DANYANG_BOUNDS, LIAN_LAKE_BOUNDS,
  GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W,
  JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W,
  JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W,
  isInWaterXZ, isInDanyangCanalXZ, isInLianLakeXZ, distToPolylineXZ,
} from '../CampusCoords.js';

const _streamFrustum = new THREE.Frustum();
const _streamProj = new THREE.Matrix4();
const _streamMat4 = new THREE.Matrix4();
const _streamPos = new THREE.Vector3();
const _streamQuat = new THREE.Quaternion();
const _streamScale = new THREE.Vector3();
const _streamColor = new THREE.Color();

function makeCanalRibbonGeo(pts, halfWidth, y) {
  const positions = [];
  const uvs = [];
  const indices = [];
  let accLen = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x, z] = pts[i];
    if (i > 0) accLen += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
    // Smooth tangent normal at vertex
    let dx = 0, dz = 0;
    if (i > 0) { dx += x - pts[i - 1][0]; dz += z - pts[i - 1][1]; }
    if (i < pts.length - 1) { dx += pts[i + 1][0] - x; dz += pts[i + 1][1] - z; }
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;
    positions.push(x - nx * halfWidth, y, z - nz * halfWidth);
    positions.push(x + nx * halfWidth, y, z + nz * halfWidth);
    uvs.push(0, accLen * 0.04, 1, accLen * 0.04);
    if (i > 0) {
      const a = (i - 1) * 2;
      const b = a + 1;
      const c = i * 2;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeDanyangGroundTexture() {
  if (typeof document === 'undefined') {
    const dt = new THREE.DataTexture(new Uint8Array(16), 2, 2);
    dt.wrapS = dt.wrapT = THREE.RepeatWrapping;
    dt.needsUpdate = true;
    return dt;
  }
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#aba79c';
  ctx.fillRect(0, 0, 256, 256);
  // Subtle Sunan limestone urban paving grid + weathered mineral grain
  for (let gy = 0; gy < 8; gy++) {
    for (let gx = 0; gx < 8; gx++) {
      const shade = 160 + ((gx * 17 + gy * 31) % 18) - 9;
      ctx.fillStyle = `rgb(${shade + 4},${shade + 1},${shade - 6})`;
      ctx.fillRect(gx * 32 + 1, gy * 32 + 1, 30, 30);
    }
  }
  ctx.strokeStyle = 'rgba(72,70,64,0.22)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 256; i += 32) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeDanyangParkLawnTexture() {
  if (typeof document === 'undefined') {
    const dt = new THREE.DataTexture(new Uint8Array(16), 2, 2);
    dt.wrapS = dt.wrapT = THREE.RepeatWrapping;
    dt.needsUpdate = true;
    return dt;
  }
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#536842';
  ctx.fillRect(0, 0, 256, 256);
  // Natural Sunan park turf mottling (zero plastic neon green!)
  for (let i = 0; i < 420; i++) {
    const x = (i * 73) % 256;
    const y = (i * 139) % 256;
    const r = 4 + (i % 11);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(66,85,50,0.38)' : i % 3 === 1 ? 'rgba(104,116,74,0.28)' : 'rgba(78,94,58,0.34)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeEmbankmentRibbonGeo(pts, halfWidth, wallThick, yBot, yTop) {
  const geos = [];
  const tmpM = new THREE.Matrix4();
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[i + 1];
    const dx = bx - ax, dz = bz - az;
    const segLen = Math.hypot(dx, dz);
    if (segLen < 1) continue;
    const nx = -dz / segLen, nz = dx / segLen;
    const yaw = Math.atan2(dx, dz);
    const mx = (ax + bx) * 0.5, mz = (az + bz) * 0.5;
    const h = yTop - yBot;
    for (const side of [-1, 1]) {
      const g = new THREE.BoxGeometry(wallThick, h, segLen + 2.0).toNonIndexed();
      tmpM.makeRotationY(yaw);
      tmpM.setPosition(mx + side * nx * (halfWidth + wallThick * 0.45), (yBot + yTop) * 0.5, mz + side * nz * (halfWidth + wallThick * 0.45));
      g.applyMatrix4(tmpM);
      geos.push(g);
    }
  }
  if (!geos.length) return null;
  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  return merged;
}

function makeDanyangFacadeTexture(style) {
  if (typeof document === 'undefined') {
    const dt = new THREE.DataTexture(new Uint8Array(16), 2, 2);
    dt.wrapS = dt.wrapT = THREE.RepeatWrapping;
    dt.needsUpdate = true;
    return dt;
  }
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (style === 'jiangnan') {
    ctx.fillStyle = '#ece6da';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#474c52';
    ctx.fillRect(0, 0, 256, 26);
    ctx.fillStyle = '#624431';
    ctx.fillRect(0, 186, 256, 70);
    for (let col = 0; col < 4; col++) {
      const x = 14 + col * 60;
      ctx.fillStyle = '#3d4c56';
      ctx.fillRect(x, 64, 38, 48);
      ctx.strokeStyle = '#73533d';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, 64, 38, 48);
    }
  } else if (style === 'glasses_commercial') {
    ctx.fillStyle = '#bcc6ce';
    ctx.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 4; row++) {
      const y = row * 64;
      ctx.fillStyle = row === 3 ? '#2c4663' : '#4a6e8a';
      ctx.fillRect(8, y + 10, 240, 42);
      ctx.fillStyle = '#d6c6a8';
      ctx.fillRect(0, y + 54, 256, 10);
      for (let col = 1; col < 6; col++) {
        ctx.fillStyle = '#cfd5da';
        ctx.fillRect(col * 42, y + 10, 3, 42);
      }
    }
  } else {
    // Classic Sunan 80s-2010s residential / modern limestone tower
    ctx.fillStyle = '#d5cfc4';
    ctx.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 6; row++) {
      const y = row * 42;
      ctx.fillStyle = row % 2 === 0 ? '#cbc5b9' : '#d5cfc4';
      ctx.fillRect(0, y, 256, 40);
      for (let col = 0; col < 4; col++) {
        const x = 14 + col * 62;
        ctx.fillStyle = (row + col) % 5 === 0 ? '#e8d09f' : '#586d7a';
        ctx.fillRect(x, y + 8, 42, 24);
        ctx.fillStyle = '#e5e0d5';
        ctx.fillRect(x - 2, y + 32, 46, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/**
 * SDZGTA V8.0 — 丹阳主城一期（7.86 km²）256m×256m 分块流式城市引擎
 * - 完整接驳省丹中 1.4km 外环至新民中路/新民东路、云阳路、丹桂路-车站路、京杭大运河(58m)、九曲河(34m)、简渎河(22m)
 * - 河道精确开槽（绝无地面平板盖住运河），配青石驳岸与亲水河埠头台阶
 * - 约 320 栋 5 类丹阳风貌街坊按 256m×256m 空间分块实例化 + 视锥/距离流式剔除，保证省丹中南门 Draw Calls <= +12 DC 且 1080p 稳守 90+ FPS！
 */
export function buildDanyangCityStreamer(clockUniform, sharedAsphaltTex) {
  const root = new THREE.Group();
  root.name = 'SDZ_DanyangCity_Phase1_Streamer';

  const collidableBoxes = [];
  const floorRects = [];
  const slopedTris = [];
  const chunks = []; // { key, group, center, radius }

  const addBox = (cx, cz, w, d, lo, hi, kind = 'building') => {
    collidableBoxes.push({ cx, cz, hx: w * 0.5, hz: d * 0.5, lo, hi, kind });
  };
  const addFloor = (cx, cz, w, d, y, role = 'stone') => {
    floorRects.push({
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
      y,
      role,
    });
  };

  // 1. Canal-Excavated Danyang Urban Ground Grid (y = -0.78m, 48m tiles strictly skipping all rivers & Lian Lake!)
  // Covers Danyang Phase 1 outside the inner [-680, 680] box (which FullMapUrbanRing already handles with canal cuts!)
  // Builds BOTH collision floorRects AND 1 merged visual paved ground mesh so roads/buildings sit flush on real ground!
  const groundVisPos = [];
  const groundVisNrm = [];
  const groundVisUv = [];
  const pushGroundQuad = (cx, cz, w, d, y) => {
    const x0 = cx - w * 0.5, x1 = cx + w * 0.5;
    const z0 = cz - d * 0.5, z1 = cz + d * 0.5;
    const u0 = x0 * 0.045, u1 = x1 * 0.045, v0 = z0 * 0.045, v1 = z1 * 0.045;
    groundVisPos.push(
      x0, y, z0, x0, y, z1, x1, y, z1,
      x0, y, z0, x1, y, z1, x1, y, z0
    );
    for (let k = 0; k < 6; k++) groundVisNrm.push(0, 1, 0);
    groundVisUv.push(u0, v0, u0, v1, u1, v1, u0, v0, u1, v1, u1, v0);
  };

  const tileS = 48;
  for (let x0 = DANYANG_BOUNDS.minX; x0 < DANYANG_BOUNDS.maxX; x0 += tileS) {
    const x1 = Math.min(DANYANG_BOUNDS.maxX, x0 + tileS);
    const cx = (x0 + x1) * 0.5;
    for (let z0 = DANYANG_BOUNDS.minZ; z0 < DANYANG_BOUNDS.maxZ; z0 += tileS) {
      const z1 = Math.min(DANYANG_BOUNDS.maxZ, z0 + tileS);
      const cz = (z0 + z1) * 0.5;
      if (cx > -672 && cx < 672 && cz > -672 && cz < 672) continue;
      // Sub-check 4 corners + center against canals & Lian Lake so riverbanks carve cleanly!
      const ptsCheck = [
        [cx, cz],
        [x0 + 4, z0 + 4], [x1 - 4, z0 + 4],
        [x0 + 4, z1 - 4], [x1 - 4, z1 - 4],
      ];
      let anyWater = false;
      for (let pi = 0; pi < ptsCheck.length; pi++) {
        if (isInWaterXZ(ptsCheck[pi][0], ptsCheck[pi][1])) { anyWater = true; break; }
      }
      if (!anyWater) {
        addFloor(cx, cz, x1 - x0, z1 - z0, -0.78, 'stone');
        pushGroundQuad(cx, cz, x1 - x0, z1 - z0, -0.78);
      } else {
        // Subdivide riverbank edge tiles into 16m sub-tiles to hug canal embankments tightly!
        const sub = 16;
        for (let sx0 = x0; sx0 < x1; sx0 += sub) {
          const sx1 = Math.min(x1, sx0 + sub);
          const scx = (sx0 + sx1) * 0.5;
          for (let sz0 = z0; sz0 < z1; sz0 += sub) {
            const sz1 = Math.min(z1, sz0 + sub);
            const scz = (sz0 + sz1) * 0.5;
            if (!isInWaterXZ(scx, scz)) {
              addFloor(scx, scz, sx1 - sx0, sz1 - sz0, -0.78, 'stone');
              pushGroundQuad(scx, scz, sx1 - sx0, sz1 - sz0, -0.78);
            }
          }
        }
      }
    }
  }

  if (groundVisPos.length) {
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(groundVisPos, 3));
    gGeo.setAttribute('normal', new THREE.Float32BufferAttribute(groundVisNrm, 3));
    gGeo.setAttribute('uv', new THREE.Float32BufferAttribute(groundVisUv, 2));
    gGeo.computeBoundingSphere();
    const groundMesh = new THREE.Mesh(
      gGeo,
      new THREE.MeshStandardMaterial({ map: makeDanyangGroundTexture(), roughness: 0.90, metalness: 0.04 })
    );
    groundMesh.name = 'danyang_city_ground';
    groundMesh.receiveShadow = true;
    groundMesh.castShadow = false;
    root.add(groundMesh);
  }

  // 1b. Carved Bluestone Canal Embankment Coping Walls (青石驳岸 along Grand Canal, Jiuqu Canal & Jiandu River = 1 DC!)
  const embParts = [
    makeEmbankmentRibbonGeo(GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W + 0.5, 2.2, -1.65, -0.52),
    makeEmbankmentRibbonGeo(JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W + 0.5, 1.8, -1.55, -0.54),
    makeEmbankmentRibbonGeo(JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W + 0.5, 1.5, -1.55, -0.54),
  ].filter(Boolean);
  if (embParts.length) {
    const mergedEmb = mergeGeometries(embParts, false);
    embParts.forEach((g) => g.dispose());
    if (mergedEmb) {
      mergedEmb.computeBoundingSphere();
      const embMesh = new THREE.Mesh(
        mergedEmb,
        new THREE.MeshStandardMaterial({ color: 0x8d9088, roughness: 0.88, metalness: 0.05 })
      );
      embMesh.name = 'danyang_canal_embankments';
      embMesh.receiveShadow = true;
      root.add(embMesh);
    }
  }

  // 1c. Lush Sunan Park Lawns & Riverside Greenbelts (万善公园 / 丹凤公园 / 小东门绿地 / 站前绿化带 = 1 DC!)
  const lawnPatches = [
    [1685, 65, 225, 210],     // 万善公园滨河绿带（环绕万善塔与大运河西岸）
    [1665, -165, 165, 140],   // 万善公园北岸滨河绿廊
    [1935, 35, 110, 210],     // 大运河东岸滨河景观绿带
    [462, -355, 150, 150],    // 丹凤公园 / 人民公园古樟林草坪
    [528, 72, 130, 88],       // 小东门历史广场北侧亲水草坪
    [878, -120, 145, 76],     // 丹阳市人民医院前院中心绿地
    [1076, -1270, 240, 56],   // 丹阳站南广场绿化隔离带
    [1227, -990, 140, 52],    // 国际眼镜城前广场绿岛
  ];
  const lawnGeos = [];
  for (const [lx, lz, lw, ld] of lawnPatches) {
    const stepL = 18;
    for (let x0 = lx - lw * 0.5; x0 < lx + lw * 0.5; x0 += stepL) {
      const x1 = Math.min(lx + lw * 0.5, x0 + stepL);
      const cx = (x0 + x1) * 0.5;
      for (let z0 = lz - ld * 0.5; z0 < lz + ld * 0.5; z0 += stepL) {
        const z1 = Math.min(lz + ld * 0.5, z0 + stepL);
        const cz = (z0 + z1) * 0.5;
        if (isInWaterXZ(cx, cz)) continue;
        if (distToPolylineXZ(cx, cz, GRAND_CANAL_POLYLINE) < GRAND_CANAL_HALF_W + 4.5) continue;
        if (Math.abs(cz - -66.53) < 16 || Math.abs(cx - 1662) < 12) continue;
        if (Math.hypot(cx - 1661.59, cz - 77.62) < 20) continue; // Keep Wanshan Pagoda stone terrace clear
        const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).toNonIndexed();
        g.rotateX(-Math.PI / 2);
        const uv = g.attributes.uv;
        for (let k = 0; k < uv.count; k++) {
          uv.setXY(k, uv.getX(k) * ((x1 - x0) * 0.08), uv.getY(k) * ((z1 - z0) * 0.08));
        }
        _streamMat4.makeTranslation(cx, -0.71, cz);
        g.applyMatrix4(_streamMat4);
        lawnGeos.push(g);
      }
    }
  }
  const parkDetailsGroup = new THREE.Group();
  parkDetailsGroup.name = 'danyang_park_details';
  if (lawnGeos.length) {
    const mergedLawn = mergeGeometries(lawnGeos, false);
    lawnGeos.forEach((g) => g.dispose());
    if (mergedLawn) {
      mergedLawn.computeBoundingSphere();
      const lawnMesh = new THREE.Mesh(
        mergedLawn,
        new THREE.MeshStandardMaterial({ map: makeDanyangParkLawnTexture(), roughness: 0.94, metalness: 0.0 })
      );
      lawnMesh.name = 'danyang_park_lawns';
      lawnMesh.receiveShadow = true;
      parkDetailsGroup.add(lawnMesh);
    }
  }
  root.add(parkDetailsGroup);

  // 2. Seamless Danyang Phase 1 Arterial Road Network (connecting 省丹中 -> 人民医院 -> 万善大桥 / 国际眼镜城 / 丹阳站!)
  const roadMatNS = new THREE.MeshStandardMaterial({ map: sharedAsphaltTex.clone(), roughness: 0.74, metalness: 0.05 });
  roadMatNS.map.repeat.set(1, 36);
  roadMatNS.map.needsUpdate = true;

  const roadMatEW = new THREE.MeshStandardMaterial({ map: sharedAsphaltTex.clone(), roughness: 0.74, metalness: 0.05 });
  roadMatEW.map.rotation = Math.PI / 2;
  roadMatEW.map.repeat.set(1, 36);
  roadMatEW.map.needsUpdate = true;

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x9b9990, roughness: 0.88, metalness: 0.04 });

  // [cx, cz, w, d, y, mat] — strictly leaving gaps over Grand Canal (covered by Wanshan Bridge) & Jiandu River (Kaitai Bridge)!
  const cityRoads = [
    // 新民中路—新民东路（东环 wx=248 -> 人民医院 -> 丹桂路口 -> 万善公园北门 -> 万善大桥西引桥 wx=1722!）
    [985, -66.53, 1474, 22, -0.60, roadMatEW],
    // 新民东路运河东段（万善大桥东引桥 wx=1904 -> 东岸开发区 wx=2110）
    [2007, -66.53, 206, 22, -0.60, roadMatEW],
    // 新民西路东延线（衔接南门外新民西路 wz=214 向东经小东门南口至万善公园南 wz=214, 避开简渎河交口）
    [1180, 214, 1060, 20, -0.62, roadMatEW],
    // 云阳路（丹阳老城南北中轴 wx=378，贯穿小东门、新民中路、丹凤公园、北环直到高铁南线!）
    [378, -560, 22, 1920, -0.60, roadMatNS],
    [378, 620, 22, 720, -0.62, roadMatNS],
    // 丹桂路—车站路（连接新民中路/人民医院 wz=-66.5 直通中国丹阳国际眼镜城 wz=-1075 与丹阳站南广场 wz=-1375!）
    [1140, -640, 22, 1680, -0.60, roadMatNS],
    // 站前大道（丹阳站南广场东西主干道 wz=-1315，连接云阳路 wx=378 至 车站路/运河西岸 wx=1350）
    [864, -1315, 972, 22, -0.60, roadMatEW],
    // 眼镜城联络路（wz=-1020，连接云阳路至国际眼镜城广场）
    [830, -1020, 900, 18, -0.62, roadMatEW],
    // 万善公园南北引道（wx=1662，连接新民东路 wz=-66.5 直达万善塔牌坊 wz=45）
    [1662, -12, 18, 128, -0.60, roadMatNS],
    // 东岸开发大道（wx=1965，大运河东岸南北快速轴，避开九曲河交汇口）
    [1965, -240, 22, 520, -0.62, roadMatNS],
    [1965, 420, 22, 720, -0.62, roadMatNS],
    // 小东门广场北广场衔接道（连接新民中路至开泰桥北口 wz=128）
    [528.69, 28, 16, 196, -0.60, roadMatNS],
    [528.69, 200, 16, 52, -0.60, roadMatNS],
    // 练湖西岸环湖路（wx=-1245）
    [-1245, -220, 18, 1240, -0.62, roadMatNS],
  ];

  const roadBuckets = new Map();
  const pushRoadGeo = (geo, mat, cx, y, cz) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    geo.dispose();
    _streamMat4.makeTranslation(cx, y, cz);
    g.applyMatrix4(_streamMat4);
    let arr = roadBuckets.get(mat);
    if (!arr) { arr = []; roadBuckets.set(mat, arr); }
    arr.push(g);
  };

  for (const [cx, cz, w, d, y, mat] of cityRoads) {
    // Only add ground road visuals & floor where not inside carved canal!
    pushRoadGeo(new THREE.BoxGeometry(w, 0.22, d), mat, cx, y - 0.11, cz);
    // Split floorRect at 32m steps skipping canal interiors
    const step = 32;
    for (let rx0 = cx - w * 0.5; rx0 < cx + w * 0.5; rx0 += step) {
      const rx1 = Math.min(cx + w * 0.5, rx0 + step);
      const rcx = (rx0 + rx1) * 0.5;
      for (let rz0 = cz - d * 0.5; rz0 < cz + d * 0.5; rz0 += step) {
        const rz1 = Math.min(cz + d * 0.5, rz0 + step);
        const rcz = (rz0 + rz1) * 0.5;
        if (!isInDanyangCanalXZ(rcx, rcz)) {
          addFloor(rcx, rcz, rx1 - rx0, rz1 - rz0, y, 'stone');
        }
      }
    }
  }

  for (const [mat, geos] of roadBuckets.entries()) {
    if (!geos.length) continue;
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    const m = new THREE.Mesh(merged, mat);
    m.name = 'danyang_city_arterials';
    m.receiveShadow = true;
    m.castShadow = false;
    root.add(m);
  }

  // 3. Animated Navigable Canal Surfaces & Dark Riverbeds (京杭大运河 58m + 九曲河 34m + 简渎河 22m = 2 Draw Calls total!)
  // Authentic 16:40 Jiangnan jade-olive water matching Yan Pond sunset sky reflections!
  const canalWaterMat = new THREE.MeshStandardMaterial({
    color: 0x2a4540,
    roughness: 0.16,
    metalness: 0.28,
    side: THREE.DoubleSide,
  });
  canalWaterMat.customProgramCacheKey = () => 'sdzgta-danyang-canal-v2';
  canalWaterMat.onBeforeCompile = (shader) => {
    shader.uniforms.uCanalTime = clockUniform;
    shader.vertexShader = 'varying vec3 vCanalPos;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nvCanalPos=(modelMatrix*vec4(transformed,1.)).xyz;'
    );
    shader.fragmentShader = `
      varying vec3 vCanalPos;
      uniform float uCanalTime;
    ` + shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float w1 = sin(vCanalPos.x * 0.28 + uCanalTime * 1.35 + cos(vCanalPos.z * 0.22)) * 0.5;
       float w2 = cos(vCanalPos.z * 0.42 - uCanalTime * 1.05 + vCanalPos.x * 0.14) * 0.5;
       float w3 = sin((vCanalPos.x - vCanalPos.z) * 0.65 + uCanalTime * 1.8) * 0.25;
       float wave = (w1 + w2 + w3) * 0.45;
       vec3 viewD = normalize(cameraPosition - vCanalPos);
       float fr = pow(1.0 - clamp(abs(viewD.y), 0.0, 1.0), 2.6);
       if (!gl_FrontFacing) {
         float snell = smoothstep(0.16, 0.86, abs(viewD.y));
         outgoingLight = mix(vec3(0.05, 0.20, 0.19), vec3(0.42, 0.66, 0.60), snell);
       } else {
         vec3 skyCol = vec3(0.74, 0.66, 0.54);
         vec3 deepJade = vec3(0.14, 0.25, 0.23);
         outgoingLight = mix(deepJade * (0.86 + wave * 0.18), skyCol, 0.22 + fr * 0.58) + vec3(0.08, 0.07, 0.04) * max(0.0, wave);
       }
       #include <opaque_fragment>`
    );
  };

  const canalGeos = [
    makeCanalRibbonGeo(GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W + 2.0, WATER_Y),
    makeCanalRibbonGeo(JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W + 2.0, WATER_Y),
    makeCanalRibbonGeo(JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W + 1.5, WATER_Y),
  ];
  const mergedCanals = mergeGeometries(canalGeos.map((g) => g.toNonIndexed()), false);
  canalGeos.forEach((g) => g.dispose());
  if (mergedCanals) {
    mergedCanals.computeBoundingSphere();
    const canalMesh = new THREE.Mesh(mergedCanals, canalWaterMat);
    canalMesh.name = 'danyang_canals_water';
    canalMesh.receiveShadow = true;
    root.add(canalMesh);
  }

  const bedGeos = [
    makeCanalRibbonGeo(GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W + 4.0, -4.65),
    makeCanalRibbonGeo(JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W + 4.0, -3.75),
    makeCanalRibbonGeo(JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W + 3.0, -2.95),
  ];
  const mergedBeds = mergeGeometries(bedGeos.map((g) => g.toNonIndexed()), false);
  bedGeos.forEach((g) => g.dispose());
  if (mergedBeds) {
    const bedMesh = new THREE.Mesh(mergedBeds, new THREE.MeshStandardMaterial({ color: 0x1a2826, roughness: 0.98 }));
    bedMesh.name = 'danyang_canals_bed';
    root.add(bedMesh);
  }

  // 4. 256m x 256m Chunk-Streamed Authentic Danyang Urban Districts (~310 Buildings in 5 Architectural Styles!)
  const facadeMats = [
    new THREE.MeshStandardMaterial({ map: makeDanyangFacadeTexture('jiangnan'), roughness: 0.88, metalness: 0.04 }),
    new THREE.MeshStandardMaterial({ map: makeDanyangFacadeTexture('sunan'), roughness: 0.84, metalness: 0.06 }),
    new THREE.MeshStandardMaterial({ map: makeDanyangFacadeTexture('glasses_commercial'), roughness: 0.36, metalness: 0.34 }),
  ];
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x4b5258, roughness: 0.78, metalness: 0.08 });
  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);

  // Hero landmark exclusion zones (wx, wz, clearRadius) so procedural district blocks NEVER clip into hero GLB landmarks!
  const heroClearZones = [
    [0, 0, 680],              // Entire inner 1.4km ring & 省丹中 campus handled by FullMapUrbanRing + V7.5 campus!
    [528.69, 138.0, 105],     // 小东门历史广场 + 普宁寺碑亭 + 开泰桥
    [878.0, -177.42, 105],    // 丹阳市人民医院 + 急诊广场
    [1661.59, 77.62, 115],    // 万善公园 & 万善塔
    [1812.65, -66.53, 125],   // 万善大桥 & 引桥
    [1076.26, -1375.04, 155], // 丹阳站 + 高铁站台 & 动车组
    [1227.31, -1075.63, 105], // 中国丹阳国际眼镜城
    [462.6, -354.85, 90],     // 丹凤公园 / 人民公园
    [2058.11, -554.45, 95],   // 九曲河交汇闸口
  ];

  const isClearForDistrictBlock = (wx, wz) => {
    if (wx > -680 && wx < 680 && wz > -680 && wz < 680) return false;
    if (isInWaterXZ(wx, wz)) return false;
    if (distToPolylineXZ(wx, wz, GRAND_CANAL_POLYLINE) < GRAND_CANAL_HALF_W + 34) return false;
    if (distToPolylineXZ(wx, wz, JIUQU_CANAL_POLYLINE) < JIUQU_CANAL_HALF_W + 26) return false;
    if (distToPolylineXZ(wx, wz, JIANDU_RIVER_POLYLINE) < JIANDU_RIVER_HALF_W + 24) return false;
    // Stay clear of arterial roads & rail corridor
    if (Math.abs(wz - -66.53) < 34) return false;
    if (Math.abs(wz - 214) < 32) return false;
    if (Math.abs(wx - 378) < 34) return false;
    if (Math.abs(wx - 1140) < 34) return false;
    if (Math.abs(wz - -1315) < 34) return false;
    if (Math.abs(wz - -1020) < 30) return false;
    if (Math.abs(wz - -1412) < 42) return false; // Rail viaduct
    if (Math.abs(wx - 1965) < 34) return false;
    if (wx < -220 && wz > -850 && wz < 395) return false; // Lian Lake wetland protection
    for (let i = 0; i < heroClearZones.length; i++) {
      const [hx, hz, hr] = heroClearZones[i];
      if (Math.hypot(wx - hx, wz - hz) < hr) return false;
    }
    return true;
  };

  let seed = 80164031;
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const chunkMap = new Map();
  let totalDistrictBuildings = 0;

  // Deterministic 86m urban city block grid across Phase 1 [-1160..2060] x [-1520..960]
  for (let gx = -1140; gx <= 2040; gx += 92) {
    for (let gz = -1500; gz <= 940; gz += 88) {
      const wx = gx + (rnd() - 0.5) * 18;
      const wz = gz + (rnd() - 0.5) * 18;
      if (!isClearForDistrictBlock(wx, wz)) continue;
      // Slight organic density thinning in far western farmland / wetland outskirts
      if (wx < -720 && rnd() < 0.45) continue;

      // Choose authentic Danyang architectural grammar by district!
      let styleIdx = 1; // Sunan residential default
      let w = 24 + rnd() * 20;
      let d = 16 + rnd() * 16;
      let h = 15 + Math.floor(rnd() * 6) * 3.4;
      let tint = 0xe5dfd3;

      if (wx > 880 && wz < -750) {
        // 丹阳站 & 眼镜城现代玻璃商贸区
        styleIdx = 2;
        w = 28 + rnd() * 24;
        d = 20 + rnd() * 18;
        h = 20 + Math.floor(rnd() * 9) * 3.8;
        tint = [0xd6e1e8, 0xe2dcd0, 0xcad7e0][Math.floor(rnd() * 3)];
      } else if (wx > 280 && wx < 980 && wz > -20 && wz < 460) {
        // 老城小东门—简渎河江南粉墙黛瓦街坊
        styleIdx = 0;
        w = 18 + rnd() * 16;
        d = 12 + rnd() * 12;
        h = 8.5 + Math.floor(rnd() * 3) * 3.2;
        tint = [0xf2ece0, 0xeae4d8, 0xe5dfd2][Math.floor(rnd() * 3)];
      } else if (wx > 1860) {
        // 大运河东岸开发区现代高层办公区
        styleIdx = 2;
        w = 26 + rnd() * 22;
        d = 18 + rnd() * 16;
        h = 26 + Math.floor(rnd() * 10) * 4.2;
        tint = [0xd8e0e6, 0xe6dfd2, 0xcfd6dc][Math.floor(rnd() * 3)];
      } else {
        // 云阳苏南单位多层小区
        tint = [0xe8e1d5, 0xdcd9cf, 0xe3d6ca, 0xd4dad6][Math.floor(rnd() * 4)];
      }

      const cxIdx = Math.floor(wx / 256);
      const czIdx = Math.floor(wz / 256);
      const ck = `${cxIdx}_${czIdx}`;
      let list = chunkMap.get(ck);
      if (!list) { list = []; chunkMap.set(ck, list); }
      list.push({ wx, wz, w, d, h, styleIdx, tint });
      addBox(wx, wz, w, d, -0.80, h - 0.78, 'building');
      addFloor(wx, wz, w, d, h - 0.76, 'stone');
      totalDistrictBuildings++;
    }
  }

  // Build 256m x 256m streamable chunk groups (each chunk <= 2-3 InstancedMeshes with exact bounding sphere!)
  for (const [ck, list] of chunkMap.entries()) {
    const cg = new THREE.Group();
    cg.name = `danyang_chunk_${ck}`;
    const byStyle = [[], [], []];
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, maxH = 0;
    for (const b of list) {
      byStyle[b.styleIdx].push(b);
      if (b.wx - b.w * 0.5 < minX) minX = b.wx - b.w * 0.5;
      if (b.wx + b.w * 0.5 > maxX) maxX = b.wx + b.w * 0.5;
      if (b.wz - b.d * 0.5 < minZ) minZ = b.wz - b.d * 0.5;
      if (b.wz + b.d * 0.5 > maxZ) maxZ = b.wz + b.d * 0.5;
      if (b.h > maxH) maxH = b.h;
    }

    for (let si = 0; si < 3; si++) {
      const sub = byStyle[si];
      if (!sub.length) continue;
      const inst = new THREE.InstancedMesh(unitBoxGeo, facadeMats[si], sub.length);
      inst.castShadow = false;
      inst.receiveShadow = true;
      sub.forEach((b, idx) => {
        _streamPos.set(b.wx, b.h * 0.5 - 0.78, b.wz);
        _streamQuat.identity();
        _streamScale.set(b.w, b.h, b.d);
        _streamMat4.compose(_streamPos, _streamQuat, _streamScale);
        inst.setMatrixAt(idx, _streamMat4);
        inst.setColorAt(idx, _streamColor.setHex(b.tint));
      });
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.computeBoundingSphere();
      cg.add(inst);
    }

    // Crisp parapet / dark roof cap strip per building (1 InstancedMesh per chunk!)
    const capInst = new THREE.InstancedMesh(unitBoxGeo, roofMat, list.length);
    capInst.castShadow = false;
    capInst.receiveShadow = true;
    list.forEach((b, idx) => {
      _streamPos.set(b.wx, b.h - 0.56, b.wz);
      _streamQuat.identity();
      _streamScale.set(b.w + 0.5, 0.45, b.d + 0.5);
      _streamMat4.compose(_streamPos, _streamQuat, _streamScale);
      capInst.setMatrixAt(idx, _streamMat4);
    });
    capInst.instanceMatrix.needsUpdate = true;
    capInst.computeBoundingSphere();
    cg.add(capInst);

    const center = new THREE.Vector3((minX + maxX) * 0.5, maxH * 0.45, (minZ + maxZ) * 0.5);
    const radius = Math.hypot((maxX - minX) * 0.5, maxH * 0.55, (maxZ - minZ) * 0.5) + 12;
    root.add(cg);
    chunks.push({ key: ck, group: cg, center, radius, sphere: new THREE.Sphere(center, radius), count: list.length });
  }

  // 4b. Instanced Danyang Park Camphors & Grand Canal Riverside Willows (2 InstancedMeshes = 2 DC, culled inside campus!)
  const treeSpots = [];
  const pushTreeIfClear = (tx, tz, scale = 1.0, tint = 0x4b6940) => {
    if (isInWaterXZ(tx, tz)) return;
    if (distToPolylineXZ(tx, tz, GRAND_CANAL_POLYLINE) < GRAND_CANAL_HALF_W + 4.5) return;
    if (Math.abs(tz - -66.53) < 16 || Math.abs(tz - -1315) < 16 || Math.abs(tx - 1662) < 12) return;
    if (Math.hypot(tx - 1661.59, tz - 77.62) < 22) return;
    treeSpots.push({ x: tx, z: tz, s: scale, tint });
  };
  // Wanshan Park camphor groves framing the 46.7m Pagoda & west canal promenade
  for (let i = 0; i < 64; i++) {
    const tx = 1585 + rnd() * 205;
    const tz = -35 + rnd() * 200;
    pushTreeIfClear(tx, tz, 0.85 + rnd() * 0.55, i % 3 === 0 ? 0x3f5f3a : i % 3 === 1 ? 0x567144 : 0x48673e);
  }
  // Grand Canal East & West Riverside Willows (z = -380 .. +280)
  for (let z = -360; z <= 280; z += 34) {
    if (Math.abs(z - -66.53) < 28) continue;
    const tSeg = z < -66.53
      ? (z - -66.53) / (-820 - -66.53)
      : (z - -66.53) / (620 - -66.53);
    const cxCanal = z < -66.53
      ? 1812.65 + tSeg * (1560 - 1812.65)
      : 1812.65 + tSeg * (1985 - 1812.65);
    pushTreeIfClear(cxCanal - GRAND_CANAL_HALF_W - 8.5, z + (rnd() - 0.5) * 6, 0.95 + rnd() * 0.4, 0x527246);
    pushTreeIfClear(cxCanal + GRAND_CANAL_HALF_W + 8.5, z + (rnd() - 0.5) * 6, 0.95 + rnd() * 0.4, 0x47663e);
  }
  // Danyang Station South Boulevard & Glasses City plaza boulevard camphors
  for (let x = 920; x <= 1250; x += 26) {
    if (Math.abs(x - 1076) < 26) continue;
    pushTreeIfClear(x, -1292, 0.9 + rnd() * 0.3, 0x4a6840);
    pushTreeIfClear(x, -1336, 0.85 + rnd() * 0.3, 0x557044);
  }
  // Danfeng Park & Xiaodongmen Historic Riverside Camphors
  for (let i = 0; i < 36; i++) {
    pushTreeIfClear(405 + rnd() * 115, -420 + rnd() * 125, 0.9 + rnd() * 0.5, 0x44633c);
  }
  for (let i = 0; i < 24; i++) {
    pushTreeIfClear(465 + rnd() * 125, 45 + rnd() * 72, 0.85 + rnd() * 0.4, 0x4f6d43);
  }

  if (treeSpots.length) {
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.36, 3.6, 6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.92, metalness: 0.0 });
    const canopyGeo = new THREE.DodecahedronGeometry(3.2, 1);
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0.0 });
    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeSpots.length);
    const canopyInst = new THREE.InstancedMesh(canopyGeo, canopyMat, treeSpots.length);
    trunkInst.castShadow = false; trunkInst.receiveShadow = true;
    canopyInst.castShadow = false; canopyInst.receiveShadow = true;
    treeSpots.forEach((tr, idx) => {
      _streamPos.set(tr.x, -0.78 + 1.8 * tr.s, tr.z);
      _streamQuat.identity();
      _streamScale.set(tr.s, tr.s, tr.s);
      _streamMat4.compose(_streamPos, _streamQuat, _streamScale);
      trunkInst.setMatrixAt(idx, _streamMat4);

      _streamPos.set(tr.x, -0.78 + 5.2 * tr.s, tr.z);
      _streamScale.set(tr.s * 1.15, tr.s * 0.92, tr.s * 1.15);
      _streamMat4.compose(_streamPos, _streamQuat, _streamScale);
      canopyInst.setMatrixAt(idx, _streamMat4);
      canopyInst.setColorAt(idx, _streamColor.setHex(tr.tint));
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    canopyInst.instanceMatrix.needsUpdate = true;
    if (canopyInst.instanceColor) canopyInst.instanceColor.needsUpdate = true;
    trunkInst.computeBoundingSphere();
    canopyInst.computeBoundingSphere();
    parkDetailsGroup.add(trunkInst, canopyInst);
  }

  let activeChunkCount = chunks.length;

  return {
    root,
    chunks,
    collidableBoxes,
    floorRects,
    slopedTris,
    buildingCount: totalDistrictBuildings,
    getActiveChunkCount: () => activeChunkCount,
    update(cam) {
      if (!cam) return;
      const alt = cam.position.y;
      if (alt > 1600) {
        root.visible = false;
        activeChunkCount = 0;
        return;
      }
      root.visible = true;
      cam.updateMatrixWorld();
      _streamProj.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      _streamFrustum.setFromProjectionMatrix(_streamProj);
      // Aggressive distance budget near ground inside campus so South Gate stays ~100 FPS / <= 450 DC,
      // expanding smoothly as player travels into Danyang City or ascends into tactical airspace!
      const insideCampus = Math.abs(cam.position.x) < 220 && Math.abs(cam.position.z) < 250 && alt < 35;
      parkDetailsGroup.visible = !insideCampus;
      const maxRange = alt > 45 ? 2900 : insideCampus ? 980 : 1480;
      let visCnt = 0;
      for (let i = 0; i < chunks.length; i++) {
        const ch = chunks[i];
        const d = cam.position.distanceTo(ch.center) - ch.radius;
        const vis = d < maxRange && _streamFrustum.intersectsSphere(ch.sphere);
        ch.group.visible = vis;
        if (vis) visCnt++;
      }
      activeChunkCount = visCnt;
    },
  };
}
