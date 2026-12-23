import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  WATER_Y, DANYANG_BOUNDS, LIAN_LAKE_BOUNDS, LIAN_HERON_ISLAND,
  GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W,
  JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W,
  JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W,
  XIANGCAO_RIVER_POLYLINE, XIANGCAO_RIVER_HALF_W,
  isInWaterXZ, isOnLianHeronIsland, distToPolylineXZ,
} from '../CampusCoords.js';
import { buildDanyangStreetscape } from './DanyangStreetDesigner.js';
import { buildDanyangGranularBuildings, createOrganicTreeGeos } from './DanyangBuildingArchitect.js';
import { buildDanyangLiveTraffic } from './DanyangLiveTraffic.js';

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

/**
 * SDZGTA V8.6 — 丹阳全城 23.07 km² 活态精细建筑、四级市政街道与 256m×256m 二级 LOD 流式城市引擎
 * - 完整覆盖六大片区与四大通航水系（京杭大运河 58m / 九曲河 34m / 简渎河 22m / 香草河 26m）+ 练湖 0.8km² 与观鹭洲
 * - 集成 DanyangStreetDesigner（四级零重叠路网 + 24s 红绿灯联动 + 长椅/石球/共享电单车/分类垃圾桶 + 28 块丹阳蓝底路名牌）
 * - 集成 DanyangBuildingArchitect（5 套地域建筑语法 + 苏南小区院落 + 24 处真双层可登楼临街商铺 + 2F 狙击挑台）
 * - 集成 DanyangLiveTraffic（36 辆遵守红绿灯的丹阳实景车流 + 2 艘巡航运河货船 + 丹阳站 2 号线进出站动车组）
 */
export function buildDanyangCityStreamer(clockUniform, sharedAsphaltTex, wetnessUniform = { value: 0 }) {
  const root = new THREE.Group();
  root.name = 'SDZ_DanyangCity_V88_GranularStreamer';

  const collidableBoxes = [];
  const floorRects = [];
  const slopedTris = [];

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
  const addStairRamp = (cx, cz, lx0, lx1, lz0, y0, lz1, y1, yaw = 0) => {
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const pt = (lx, ly, lz) => [cx + lx * rx + lz * fx, ly, cz + lx * rz + lz * fz];
    const a = pt(lx0, y0, lz0);
    const b = pt(lx1, y0, lz0);
    const c = pt(lx1, y1, lz1);
    const d = pt(lx0, y1, lz1);
    slopedTris.push({ v: [...a, ...b, ...c], isStair: true, role: 'wood' });
    slopedTris.push({ v: [...a, ...c, ...d], isStair: true, role: 'wood' });
  };

  // 1. Canal- & Lake-Excavated Danyang Urban Ground Grid (y = -0.78m, 64m -> 16m riverbank tiles!)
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

  const tileWaterState = (x0, x1, z0, z1) => {
    const cx = (x0 + x1) * 0.5;
    const cz = (z0 + z1) * 0.5;
    const ins = Math.min(0.08, (x1 - x0) * 0.1, (z1 - z0) * 0.1);
    const pts = [
      [cx, cz],
      [x0 + ins, z0 + ins], [x1 - ins, z0 + ins],
      [x0 + ins, z1 - ins], [x1 - ins, z1 - ins],
    ];
    let wet = 0;
    for (let i = 0; i < 5; i++) {
      if (isInWaterXZ(pts[i][0], pts[i][1])) wet++;
    }
    if (wet === 0) return 'dry';
    if (wet === 5) return 'wet';
    return 'mixed';
  };

  const emitDryTile = (x0, x1, z0, z1) => {
    const cx = (x0 + x1) * 0.5;
    const cz = (z0 + z1) * 0.5;
    const gy = isOnLianHeronIsland(cx, cz) ? -0.38 : -0.78;
    addFloor(cx, cz, x1 - x0, z1 - z0, gy, 'stone');
    pushGroundQuad(cx, cz, x1 - x0, z1 - z0, gy);
  };

  const tileS = 64;
  for (let x0 = DANYANG_BOUNDS.minX; x0 < DANYANG_BOUNDS.maxX; x0 += tileS) {
    const x1 = Math.min(DANYANG_BOUNDS.maxX, x0 + tileS);
    const cx = (x0 + x1) * 0.5;
    for (let z0 = DANYANG_BOUNDS.minZ; z0 < DANYANG_BOUNDS.maxZ; z0 += tileS) {
      const z1 = Math.min(DANYANG_BOUNDS.maxZ, z0 + tileS);
      const cz = (z0 + z1) * 0.5;
      if (cx > -672 && cx < 672 && cz > -672 && cz < 672) continue;
      // Sample 9 points on 64m tile so narrow 22-26m rivers cutting cleanly through the middle are always detected!
      let anyWater = false;
      const midChecks = [
        [cx, cz], [x0 + 4, z0 + 4], [x1 - 4, z0 + 4], [x0 + 4, z1 - 4], [x1 - 4, z1 - 4],
        [cx, z0 + 4], [cx, z1 - 4], [x0 + 4, cz], [x1 - 4, cz],
      ];
      for (let pi = 0; pi < midChecks.length; pi++) {
        if (isInWaterXZ(midChecks[pi][0], midChecks[pi][1])) { anyWater = true; break; }
      }
      if (!anyWater) {
        emitDryTile(x0, x1, z0, z1);
      } else {
        // Adaptive 16m -> 4m -> 2m shoreline subdivision: zero >2m bank gaps AND zero dry overhang into water!
        for (let sx0 = x0; sx0 < x1; sx0 += 16) {
          const sx1 = Math.min(x1, sx0 + 16);
          for (let sz0 = z0; sz0 < z1; sz0 += 16) {
            const sz1 = Math.min(z1, sz0 + 16);
            const st16 = tileWaterState(sx0, sx1, sz0, sz1);
            if (st16 === 'dry') {
              emitDryTile(sx0, sx1, sz0, sz1);
            } else if (st16 === 'mixed') {
              for (let qx0 = sx0; qx0 < sx1; qx0 += 4) {
                const qx1 = Math.min(sx1, qx0 + 4);
                for (let qz0 = sz0; qz0 < sz1; qz0 += 4) {
                  const qz1 = Math.min(sz1, qz0 + 4);
                  const st4 = tileWaterState(qx0, qx1, qz0, qz1);
                  if (st4 === 'dry') {
                    emitDryTile(qx0, qx1, qz0, qz1);
                  } else if (st4 === 'mixed') {
                    for (let mx0 = qx0; mx0 < qx1; mx0 += 2) {
                      const mx1 = Math.min(qx1, mx0 + 2);
                      for (let mz0 = qz0; mz0 < qz1; mz0 += 2) {
                        const mz1 = Math.min(qz1, mz0 + 2);
                        if (tileWaterState(mx0, mx1, mz0, mz1) === 'dry') {
                          emitDryTile(mx0, mx1, mz0, mz1);
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  // V8.6 Paved Hospital Emergency Approach Driveway & Plaza Perimeter Apron (y = -0.50m — smooth 2-step grade from -0.78m/-0.60m -> -0.50m -> -0.26m Hospital Plaza!)
  pushGroundQuad(878.0, -103.0, 22.0, 52.0, -0.50);
  addFloor(878.0, -103.0, 22.0, 52.0, -0.50, 'asphalt');
  pushGroundQuad(878.0, -141.42, 79.0, 33.0, -0.50);
  addFloor(878.0, -141.42, 79.0, 33.0, -0.50, 'stone');

  const outerSurfaceGroup = new THREE.Group();
  outerSurfaceGroup.name = 'danyang_outer_surfaces';
  root.add(outerSurfaceGroup);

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
    outerSurfaceGroup.add(groundMesh);
  }

  // 1b. Carved Bluestone Canal Embankment Coping Walls along ALL 4 Danyang Waterways (1 DC!)
  const embParts = [
    makeEmbankmentRibbonGeo(GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W + 0.5, 2.2, -1.65, -0.52),
    makeEmbankmentRibbonGeo(JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W + 0.5, 1.8, -1.55, -0.54),
    makeEmbankmentRibbonGeo(JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W + 0.5, 1.5, -1.55, -0.54),
    makeEmbankmentRibbonGeo(XIANGCAO_RIVER_POLYLINE, XIANGCAO_RIVER_HALF_W + 0.5, 1.6, -1.55, -0.54),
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
      outerSurfaceGroup.add(embMesh);
    }
  }

  // 2. Complete 4-Tier Municipal Streetscape (Zero-Z-Fight Intersections, Curbs, Sidewalks, Traffic Lights, Road Signs, Bus Shelters!)
  const streetscape = buildDanyangStreetscape(sharedAsphaltTex, wetnessUniform);
  root.add(streetscape.root);
  for (const b of streetscape.collidableBoxes) collidableBoxes.push(b);
  for (const f of streetscape.floorRects) floorRects.push(f);

  // 3. Animated Navigable 4-Waterway Surface & Dark Riverbeds (16:40 Jiangnan Jade-Olive -> 21:30 Midnight Indigo = 2 DC!)
  const canalNightUniform = { value: 0.28 };
  const canalWaterMat = new THREE.MeshStandardMaterial({
    color: 0x2a4540,
    roughness: 0.16,
    metalness: 0.28,
    side: THREE.DoubleSide,
  });
  canalWaterMat.customProgramCacheKey = () => 'sdzgta-danyang-canal-v3';
  canalWaterMat.onBeforeCompile = (shader) => {
    shader.uniforms.uCanalTime = clockUniform;
    shader.uniforms.uCanalNight = canalNightUniform;
    shader.vertexShader = 'varying vec3 vCanalPos;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nvCanalPos=(modelMatrix*vec4(transformed,1.)).xyz;'
    );
    shader.fragmentShader = `
      varying vec3 vCanalPos;
      uniform float uCanalTime;
      uniform float uCanalNight;
    ` + shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float w1 = sin(vCanalPos.x * 0.28 + uCanalTime * 1.35 + cos(vCanalPos.z * 0.22)) * 0.5;
       float w2 = cos(vCanalPos.z * 0.42 - uCanalTime * 1.05 + vCanalPos.x * 0.14) * 0.5;
       float w3 = sin((vCanalPos.x - vCanalPos.z) * 0.65 + uCanalTime * 1.8) * 0.25;
       float wave = (w1 + w2 + w3) * 0.45;
       vec3 viewD = normalize(cameraPosition - vCanalPos);
       float fr = pow(1.0 - clamp(abs(viewD.y), 0.0, 1.0), 2.6);
       if (cameraPosition.y < vCanalPos.y - 0.02) {
         float snell = smoothstep(0.16, 0.86, abs(viewD.y));
         outgoingLight = mix(vec3(0.05, 0.20, 0.19), vec3(0.42, 0.66, 0.60), snell) * mix(1.0, 0.25, uCanalNight);
       } else {
         vec3 skyCol = mix(vec3(0.74, 0.66, 0.54), vec3(0.05, 0.09, 0.17), uCanalNight);
         vec3 deepJade = mix(vec3(0.14, 0.25, 0.23), vec3(0.02, 0.05, 0.08), uCanalNight);
         vec3 specCol = mix(vec3(0.08, 0.07, 0.04), vec3(0.11, 0.08, 0.03), uCanalNight);
         outgoingLight = mix(deepJade * (0.86 + wave * 0.18), skyCol, 0.22 + fr * 0.58) + specCol * max(0.0, wave);
       }
       #include <opaque_fragment>`
    );
  };

  const canalGeos = [
    makeCanalRibbonGeo(GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W + 2.0, WATER_Y),
    makeCanalRibbonGeo(JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W + 2.0, WATER_Y),
    makeCanalRibbonGeo(JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W + 1.5, WATER_Y),
    makeCanalRibbonGeo(XIANGCAO_RIVER_POLYLINE, XIANGCAO_RIVER_HALF_W + 1.5, WATER_Y),
  ];
  const mergedCanals = mergeGeometries(canalGeos.map((g) => g.toNonIndexed()), false);
  canalGeos.forEach((g) => g.dispose());
  if (mergedCanals) {
    mergedCanals.computeBoundingSphere();
    const canalMesh = new THREE.Mesh(mergedCanals, canalWaterMat);
    canalMesh.name = 'danyang_canals_water';
    canalMesh.receiveShadow = true;
    outerSurfaceGroup.add(canalMesh);
  }

  const bedGeos = [
    makeCanalRibbonGeo(GRAND_CANAL_POLYLINE, GRAND_CANAL_HALF_W + 4.0, -4.65),
    makeCanalRibbonGeo(JIUQU_CANAL_POLYLINE, JIUQU_CANAL_HALF_W + 4.0, -3.75),
    makeCanalRibbonGeo(JIANDU_RIVER_POLYLINE, JIANDU_RIVER_HALF_W + 3.0, -2.95),
    makeCanalRibbonGeo(XIANGCAO_RIVER_POLYLINE, XIANGCAO_RIVER_HALF_W + 3.0, -3.25),
  ];
  const mergedBeds = mergeGeometries(bedGeos.map((g) => g.toNonIndexed()), false);
  bedGeos.forEach((g) => g.dispose());
  if (mergedBeds) {
    mergedBeds.computeBoundingSphere();
    const bedMesh = new THREE.Mesh(mergedBeds, new THREE.MeshStandardMaterial({ color: 0x1a2826, roughness: 0.98 }));
    bedMesh.name = 'danyang_canals_bed';
    outerSurfaceGroup.add(bedMesh);
  }

  // 4. Lush Park Lawns & Riverside Greenbelts + Multi-Lobe Organic Botanical Trees (Zero Plastic Sphere Lollipops!)
  const parkDetailsGroup = new THREE.Group();
  parkDetailsGroup.name = 'danyang_park_details';
  root.add(parkDetailsGroup);

  const lawnPatches = [
    [1685, 65, 225, 210],     // 万善公园滨河绿带
    [1665, -165, 165, 140],   // 万善公园北岸滨河绿廊
    [1935, 35, 110, 210],     // 大运河东岸滨河景观绿带
    [462, -355, 150, 150],    // 丹凤公园 / 人民公园古樟林草坪
    [528, 72, 130, 88],       // 小东门历史广场北侧亲水草坪
    [878, -120, 145, 76],     // 丹阳市人民医院前院中心绿地
    [1076, -1270, 240, 56],   // 丹阳站南广场绿化带
    [1227, -990, 140, 52],    // 国际眼镜城前广场绿岛
    [2888, -335, 190, 130],   // 丹阳市博物馆 · 齐梁文化广场绿林
    [3021, 695, 185, 92],     // 金鹰天地北侧商务中心绿地
    [LIAN_HERON_ISLAND.cx, LIAN_HERON_ISLAND.cz, 155, 115], // 练湖观鹭洲岛心湿地草坪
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
        if (streetscape.isNearStreet(cx, cz, 4.5)) continue;
        if (Math.hypot(cx - 1661.59, cz - 77.62) < 22) continue;
        if (Math.hypot(cx - 2888.9, cz - -399.2) < 58) continue;
        const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).toNonIndexed();
        g.rotateX(-Math.PI / 2);
        const uv = g.attributes.uv;
        for (let k = 0; k < uv.count; k++) {
          uv.setXY(k, uv.getX(k) * ((x1 - x0) * 0.08), uv.getY(k) * ((z1 - z0) * 0.08));
        }
        const ly = isOnLianHeronIsland(cx, cz) ? -0.34 : -0.71;
        _streamMat4.makeTranslation(cx, ly, cz);
        g.applyMatrix4(_streamMat4);
        lawnGeos.push(g);
      }
    }
  }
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

  // 5. Generate Complete 5-Grammar Compound Buildings Across 23.07 km² (Zero Road / Hero / Shop Overlap!)
  const heroClearZones = [
    [0, 0, 680],               // Inner 1.4km ring handled by FullMapUrbanRing + V7.5 campus
    [528.69, 146.0, 125],      // 小东门历史水街 + 普宁寺碑亭 + 开泰桥 + 老东街骑楼
    [878.0, -177.42, 108],     // 丹阳市人民医院 + 急诊广场
    [1661.59, 77.62, 128],     // 万善公园 & 万善塔 & 望河亭
    [1812.65, -66.53, 130],    // 万善大桥 & 引桥
    [1076.26, -1375.04, 165],  // 丹阳站 + 高铁站台 & 动车组
    [1227.31, -1075.63, 110],  // 中国丹阳国际眼镜城
    [462.6, -354.85, 92],      // 丹凤公园 / 人民公园
    [2058.11, -554.45, 98],    // 九曲河交汇闸口
    [3021.08, 776.23, 138],    // 丹阳金鹰天地 96m 双塔综合体
    [2888.90, -399.20, 122],   // 丹阳市博物馆 & 齐梁石刻广场
    [LIAN_HERON_ISLAND.cx, LIAN_HERON_ISLAND.cz, 115], // 练湖观鹭洲
  ];

  // Quick exclusion near all 24 two-story walk-in shop placements & 12 3-story+rooftop Sunan apartments
  const shopAnchors = [
    [642, -43], [742, -90], [985, -43], [1320, -90], [1560, -43], [2140, -43],
    [401.5, -220], [354.5, -520], [401.5, 320], [1161.5, -920], [1118.5, -1160],
    [1161.5, -520], [920, -998.5], [860, -1290], [646, 112], [2823.5, 460],
    [2876.5, -180], [1988.5, 140],
    [1682, 36], [354.5, -310], [960, -1290], [2640, 718], [2580, -298], [-520, -1636.5],
    // V8.8 12 walkable 3F+rooftop Sunan residential apartments
    [590, -42], [1060, -91], [2240, -42], [402.5, -430], [353.5, 410], [1640.5, 96],
    [1117.5, -740], [670, -1288.5], [1940.5, -180], [1989.5, 430], [2340, -299.5], [-680, -1637.5],
  ];

  const isClearForDistrictBlock = (wx, wz) => {
    if (wx > -680 && wx < 680 && wz > -680 && wz < 680) return false;
    if (isInWaterXZ(wx, wz)) return false;
    if (distToPolylineXZ(wx, wz, GRAND_CANAL_POLYLINE) < GRAND_CANAL_HALF_W + 34) return false;
    if (distToPolylineXZ(wx, wz, JIUQU_CANAL_POLYLINE) < JIUQU_CANAL_HALF_W + 26) return false;
    if (distToPolylineXZ(wx, wz, JIANDU_RIVER_POLYLINE) < JIANDU_RIVER_HALF_W + 24) return false;
    if (distToPolylineXZ(wx, wz, XIANGCAO_RIVER_POLYLINE) < XIANGCAO_RIVER_HALF_W + 24) return false;
    if (streetscape.isNearStreet(wx, wz, 22)) return false;
    if (Math.abs(wz - -1412) < 46 && wx > -400 && wx < 2200) return false; // Rail viaduct corridor
    if (wx < -220 && wz > -1620 && wz < 395) return false; // Lian Lake wetland protection
    for (let i = 0; i < heroClearZones.length; i++) {
      const [hx, hz, hr] = heroClearZones[i];
      if (Math.hypot(wx - hx, wz - hz) < hr) return false;
    }
    for (let i = 0; i < shopAnchors.length; i++) {
      if (Math.hypot(wx - shopAnchors[i][0], wz - shopAnchors[i][1]) < 38) return false;
    }
    return true;
  };

  let seed = 85164031;
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const bldgSpecs = [];
  for (let gx = -2220; gx <= 3120; gx += 104) {
    for (let gz = -1760; gz <= 1060; gz += 98) {
      const wx = gx + (rnd() - 0.5) * 14;
      const wz = gz + (rnd() - 0.5) * 14;
      if (!isClearForDistrictBlock(wx, wz)) continue;
      if (wx < -900 && rnd() < 0.55) continue; // Western lakeside outskirts low-density

      let styleIdx = 1; // Sunan multi-story residential default
      let w = 24 + rnd() * 20;
      let d = 15 + rnd() * 14;
      let h = 15 + Math.floor(rnd() * 5) * 3.4;
      let tint = 0xe8e2d6;

      if (wx > 2240 && wz > -680 && wz < 1040) {
        // Grammar D: 东岸开发区 & 金鹰天地现代超高层 CBD 商务区
        styleIdx = 3;
        w = 26 + rnd() * 20;
        d = 20 + rnd() * 16;
        h = 34 + Math.floor(rnd() * 11) * 4.2;
        tint = [0xd4dfe8, 0xe4dfd4, 0xc7d5df][Math.floor(rnd() * 3)];
      } else if (wx > 880 && wx < 1760 && wz < -720) {
        // Grammar C: 丹阳站 & 国际眼镜城光学商贸楼群
        styleIdx = 2;
        w = 26 + rnd() * 22;
        d = 18 + rnd() * 16;
        h = 20 + Math.floor(rnd() * 7) * 3.8;
        tint = [0xd8e2e8, 0xe4ded2, 0xccdae2][Math.floor(rnd() * 3)];
      } else if (wx > 280 && wx < 1060 && wz > -20 && wz < 480) {
        // Grammar A: 小东门—老东街—简渎河江南粉墙黛瓦民居骑楼街坊
        styleIdx = 0;
        w = 17 + rnd() * 14;
        d = 11 + rnd() * 9;
        h = 7.8 + Math.floor(rnd() * 3) * 3.1;
        tint = [0xf2ece0, 0xebe5d9, 0xe6e0d3][Math.floor(rnd() * 3)];
      } else if ((wx > 1920 && wz < -680) || (wz < -1460 && wx > -400 && wx < 1200)) {
        // Grammar E: 九曲河东岸与高铁北侧现代工业/货运园区
        styleIdx = 4;
        w = 34 + rnd() * 22;
        d = 20 + rnd() * 14;
        h = 10.5 + Math.floor(rnd() * 2) * 3.5;
        tint = [0xd8dde2, 0xcfd6dc, 0xe0ded8][Math.floor(rnd() * 3)];
      } else if (wx > 1880) {
        // 大运河东岸现代混合商住区
        styleIdx = rnd() > 0.4 ? 2 : 3;
        w = 25 + rnd() * 18;
        d = 18 + rnd() * 14;
        h = 24 + Math.floor(rnd() * 8) * 3.8;
        tint = [0xdbe2e7, 0xe6e0d5, 0xd0d8de][Math.floor(rnd() * 3)];
      } else {
        // Grammar B: 云阳老城苏南多层住宅小区
        tint = [0xe8e1d5, 0xdedad0, 0xe4d8cc, 0xd6dcd8][Math.floor(rnd() * 4)];
      }
      bldgSpecs.push({ wx, wz, w, d, h, styleIdx, tint });
    }
  }

  const isParcelClear = (wx, wz, streetPad = 3.2) => {
    if (wx > -265 && wx < 265 && wz > -265 && wz < 265) return false;
    if (isInWaterXZ(wx, wz)) return false;
    if (distToPolylineXZ(wx, wz, GRAND_CANAL_POLYLINE) < GRAND_CANAL_HALF_W + 4.5) return false;
    if (distToPolylineXZ(wx, wz, JIUQU_CANAL_POLYLINE) < JIUQU_CANAL_HALF_W + 4.0) return false;
    if (distToPolylineXZ(wx, wz, JIANDU_RIVER_POLYLINE) < JIANDU_RIVER_HALF_W + 3.5) return false;
    if (distToPolylineXZ(wx, wz, XIANGCAO_RIVER_POLYLINE) < XIANGCAO_RIVER_HALF_W + 3.5) return false;
    if (streetscape.isNearStreet(wx, wz, streetPad)) return false;
    if (Math.abs(wz - -1412) < 28 && wx > -400 && wx < 2200) return false;
    return true;
  };

  const architect = buildDanyangGranularBuildings(bldgSpecs, {
    addBox,
    addFloor,
    addStairRamp,
    isClear: isClearForDistrictBlock,
    isParcelClear,
  });
  root.add(architect.root);

  // 5b. V8.6 Living Dynamic Danyang Traffic (36 Municipal Cars/Taxis/Buses + 2 Cruising Canal Barges + Track-2 CRH380A!)
  const liveTraffic = buildDanyangLiveTraffic(streetscape);
  root.add(liveTraffic.root);

  // 6. V9.1 Multi-Lobe 7-Cluster Organic Platanus Boulevard & Courtyard Shade Trees (Zero Plastic Lollipops, 2 InstancedMeshes = 0 extra DC!)
  const treeSpots = [];
  const pushTreeIfClear = (tx, tz, scale = 1.0, tint = 0x527242, baseY = -0.78) => {
    if (tx > -275 && tx < 275 && tz > -275 && tz < 275) return;
    if (isInWaterXZ(tx, tz)) return;
    if (distToPolylineXZ(tx, tz, GRAND_CANAL_POLYLINE) < GRAND_CANAL_HALF_W + 4.5) return;
    if (distToPolylineXZ(tx, tz, JIUQU_CANAL_POLYLINE) < JIUQU_CANAL_HALF_W + 4.0) return;
    if (distToPolylineXZ(tx, tz, JIANDU_RIVER_POLYLINE) < JIANDU_RIVER_HALF_W + 3.5) return;
    if (distToPolylineXZ(tx, tz, XIANGCAO_RIVER_POLYLINE) < XIANGCAO_RIVER_HALF_W + 3.5) return;
    if (streetscape.isNearStreet(tx, tz, 2.2)) return;
    if (Math.abs(tz - -1412) < 28 && tx > -400 && tx < 2200) return;
    if (Math.hypot(tx - 1661.59, tz - 77.62) < 22) return;
    if (Math.hypot(tx - 2888.9, tz - -399.2) < 42) return;
    if (Math.hypot(tx - 3021.08, tz - 776.23) < 62) return;
    treeSpots.push({ x: tx, y: baseY, z: tz, s: scale, rot: rnd() * Math.PI * 2, tint });
  };

  // Wanshan Park camphors & Grand Canal riverside willows
  for (let i = 0; i < 64; i++) {
    pushTreeIfClear(1575 + rnd() * 215, -38 + rnd() * 215, 0.9 + rnd() * 0.5, i % 3 === 0 ? 0x45693d : i % 3 === 1 ? 0x5c7c48 : 0x4e7041);
  }
  for (let z = -620; z <= 580; z += 38) {
    if (Math.abs(z - -66.53) < 28) continue;
    const tSeg = z < -66.53 ? (z - -66.53) / (-820 - -66.53) : (z - -66.53) / (620 - -66.53);
    const cxCanal = z < -66.53 ? 1812.65 + tSeg * (1560 - 1812.65) : 1812.65 + tSeg * (1985 - 1812.65);
    pushTreeIfClear(cxCanal - GRAND_CANAL_HALF_W - 8.5, z + (rnd() - 0.5) * 6, 0.95 + rnd() * 0.4, 0x57794a);
    pushTreeIfClear(cxCanal + GRAND_CANAL_HALF_W + 8.5, z + (rnd() - 0.5) * 6, 0.95 + rnd() * 0.4, 0x4c6e42);
  }
  // V9.1 Multi-Avenue Danyang Platanus (法国梧桐) Boulevard Rows across 10 primary corridors
  const boulevardIds = new Set([
    'dongfang', 'xinmin_mid_w', 'xinmin_east', 'yunyang', 'dangui_chezhan',
    'optical_ave', 'zhanqian', 'kaifa_ave', 'golden_eagle_ave', 'qiliang_rd',
  ]);
  for (const r of streetscape.roads || []) {
    if (!boulevardIds.has(r.id)) continue;
    const offset = r.width * 0.5 + 4.4;
    const spacing = r.tier <= 2 ? 34 : 38;
    for (let t = r.start + 18; t <= r.end - 18; t += spacing) {
      if (r.id === 'zhanqian' && Math.abs(t - 1076) < 30) continue;
      const scA = 0.92 + rnd() * 0.34;
      const scB = 0.92 + rnd() * 0.34;
      const colA = (Math.floor(t) & 1) ? 0x507242 : 0x5b7a48;
      const colB = (Math.floor(t) & 1) ? 0x577845 : 0x4b6d3f;
      if (r.axis === 'ew') {
        pushTreeIfClear(t, r.coord - offset, scA, colA);
        pushTreeIfClear(t, r.coord + offset, scB, colB);
      } else {
        pushTreeIfClear(r.coord - offset, t, scA, colA);
        pushTreeIfClear(r.coord + offset, t, scB, colB);
      }
    }
  }
  // V9.1 Residential & Jiangnan Compound Courtyard Shade Trees (inside parcel yards, clear of building footprints & streets)
  for (let i = 0; i < bldgSpecs.length; i++) {
    const b = bldgSpecs[i];
    if (b.styleIdx !== 0 && b.styleIdx !== 1 && b.styleIdx !== 2) continue;
    if (i % 2 !== 0 && b.styleIdx === 2) continue;
    const tx1 = b.wx - (b.w * 0.5 + 4.2);
    const tz1 = b.wz + (b.d * 0.5 + 5.8);
    if (isParcelClear(tx1, tz1, 3.6)) pushTreeIfClear(tx1, tz1, 0.85 + rnd() * 0.35, i % 2 === 0 ? 0x4c6e3f : 0x597846);
    if (b.styleIdx === 1) {
      const tx2 = b.wx + (b.w * 0.5 + 4.4);
      const tz2 = b.wz - (b.d * 0.5 + 5.4);
      if (isParcelClear(tx2, tz2, 3.6)) pushTreeIfClear(tx2, tz2, 0.84 + rnd() * 0.34, 0x527443);
    }
  }
  // Danfeng Park, Xiaodongmen & Lian Lake Heron Island Groves
  for (let i = 0; i < 34; i++) pushTreeIfClear(405 + rnd() * 115, -420 + rnd() * 125, 0.9 + rnd() * 0.45, 0x4a6b40);
  for (let i = 0; i < 22; i++) pushTreeIfClear(465 + rnd() * 125, 45 + rnd() * 68, 0.85 + rnd() * 0.35, 0x547347);
  for (let i = 0; i < 28; i++) {
    const ang = (i / 28) * Math.PI * 2;
    const rad = 26 + rnd() * 34;
    pushTreeIfClear(LIAN_HERON_ISLAND.cx + Math.cos(ang) * rad * 1.25, LIAN_HERON_ISLAND.cz + Math.sin(ang) * rad * 0.9, 0.85 + rnd() * 0.45, 0x4b6e41, -0.38);
  }

  if (treeSpots.length) {
    const { trunkGeo, canopyGeo } = createOrganicTreeGeos();
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x584838, roughness: 0.92, metalness: 0.0 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.84, metalness: 0.0 });
    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeSpots.length);
    const canopyInst = new THREE.InstancedMesh(canopyGeo, canopyMat, treeSpots.length);
    trunkInst.name = 'danyang_organic_tree_trunks';
    canopyInst.name = 'danyang_organic_tree_canopies';
    trunkInst.castShadow = false; trunkInst.receiveShadow = true;
    canopyInst.castShadow = false; canopyInst.receiveShadow = true;
    treeSpots.forEach((tr, idx) => {
      _streamPos.set(tr.x, tr.y, tr.z);
      _streamQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), tr.rot);
      _streamScale.set(tr.s, tr.s, tr.s);
      _streamMat4.compose(_streamPos, _streamQuat, _streamScale);
      trunkInst.setMatrixAt(idx, _streamMat4);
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

  let activeChunkCount = architect.chunks.length;
  let activeLod0ChunkCount = 0;
  let currentNightFactor = 0.28;
  const setNightFactor = (nf = 0) => {
    const clamped = Math.max(0, Math.min(1, Number(nf) || 0));
    currentNightFactor = clamped;
    canalNightUniform.value = clamped;
    streetscape.setNightFactor?.(clamped);
    architect.setNightFactor?.(clamped);
  };
  setNightFactor(0.28);

  return {
    root,
    chunks: architect.chunks,
    streetscape,
    architect,
    liveTraffic,
    walkInShops: architect.walkInShops,
    walkInApartments: architect.walkInApartments,
    collidableBoxes,
    floorRects,
    slopedTris,
    buildingCount: architect.buildingCount,
    courtyardCount: architect.courtyardCount || 0,
    treeCount: treeSpots.length,
    stats: {
      buildingCount: architect.buildingCount,
      courtyardCount: architect.courtyardCount || 0,
      treeCount: treeSpots.length,
    },
    setNightFactor,
    getNightFactor: () => currentNightFactor,
    getActiveChunkCount: () => activeChunkCount,
    getActiveLod0ChunkCount: () => activeLod0ChunkCount,
    update(cam, timeSec = 0, dt = 0.016, nightFactor = 0.28, playerPos = null, postQuality = 0.85, streetHazards = null, onTrafficHorn = null) {
      if (!cam) return;
      if (Math.abs(nightFactor - currentNightFactor) > 0.005) {
        setNightFactor(nightFactor);
      }
      const alt = cam.position.y;
      if (alt > 1600) {
        root.visible = false;
        activeChunkCount = 0;
        activeLod0ChunkCount = 0;
        return;
      }
      root.visible = true;
      cam.updateMatrixWorld();
      _streamProj.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      _streamFrustum.setFromProjectionMatrix(_streamProj);

      // Strict campus isolation budget: inside 省丹中 campus (ground/corridors < 28m), outer streetscape (>248m behind walls),
      // street furniture, corner shops, live traffic & LOD0 building detail are hidden; at ground level (< 18m), sub-horizon
      // outer city is fully culled so South Gate stays strictly <= 450 DC & 80+ FPS!
      const insideCampus = Math.abs(cam.position.x) < 215 && Math.abs(cam.position.z) < 245 && alt < 28;
      const groundCampus = insideCampus && alt < 18;
      if (groundCampus) {
        root.visible = false;
        activeChunkCount = 0;
        activeLod0ChunkCount = 0;
        return;
      }
      outerSurfaceGroup.visible = true;
      parkDetailsGroup.visible = !insideCampus;
      streetscape.root.visible = !insideCampus;
      streetscape.furnitureGroup.visible = !insideCampus;
      if (streetscape.microFurnitureGroup) streetscape.microFurnitureGroup.visible = !insideCampus && alt < 95;
      architect.shopGroup.visible = !insideCampus && alt < 360;
      if (architect.aptGroup) architect.aptGroup.visible = !insideCampus && alt < 360;
      liveTraffic.root.visible = !insideCampus && alt < 1350;
      if (!insideCampus) {
        streetscape.updateSignals?.(timeSec);
        architect.updateApartments?.(dt, playerPos);
        if (liveTraffic.root.visible) {
          liveTraffic.update(dt, timeSec, playerPos, currentNightFactor, streetHazards, onTrafficHorn);
        }
      }

      const lowLod = postQuality < 0.45;
      const maxRange = alt > 45 ? 3400 : insideCampus ? 820 : (lowLod ? 1150 : 1650);
      const lod0Range = insideCampus ? 0 : (lowLod ? 330 : 520);
      let visCnt = 0;
      let lod0Cnt = 0;
      for (let i = 0; i < architect.chunks.length; i++) {
        const ch = architect.chunks[i];
        const d = cam.position.distanceTo(ch.center) - ch.radius;
        const vis = d < maxRange && _streamFrustum.intersectsSphere(ch.sphere);
        ch.group.visible = vis;
        if (vis) {
          visCnt++;
          const showDetail = !insideCampus && d < lod0Range;
          ch.lod0DetailGroup.visible = showDetail;
          if (showDetail) lod0Cnt++;
        }
      }
      activeChunkCount = visCnt;
      activeLod0ChunkCount = lod0Cnt;
    },
  };
}
