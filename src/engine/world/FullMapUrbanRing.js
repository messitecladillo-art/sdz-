import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WATER_Y, LIAN_LAKE_BOUNDS, isInDanyangCanalXZ, isInLianLakeXZ } from '../CampusCoords.js';
import { createOrganicTreeGeos } from './DanyangBuildingArchitect.js';

const _ringFrustum = new THREE.Frustum();
const _ringProj = new THREE.Matrix4();

function makeUrbanTexture(kind) {
  if (typeof document === 'undefined') {
    const dt = new THREE.DataTexture(new Uint8Array(16), 2, 2);
    dt.wrapS = dt.wrapT = THREE.RepeatWrapping;
    dt.needsUpdate = true;
    return dt;
  }
  const c = document.createElement('canvas');
  const isWide = kind === 'container' || kind === 'container_bump';
  c.width = 512;
  c.height = isWide ? 256 : 512;
  const ctx = c.getContext('2d');

  if (kind === 'asphalt') {
    ctx.fillStyle = '#3c4045';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6500; i++) {
      const x = (i * 197) % 512;
      const y = (i * 353) % 512;
      const v = 52 + ((i * 29) % 24);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      ctx.fillRect(x, y, 2, 2);
    }
    // Crisp highway yellow double center line & white lane edge dashes
    ctx.fillStyle = '#d4a63a';
    ctx.fillRect(247, 0, 6, 512);
    ctx.fillRect(259, 0, 6, 512);
    ctx.fillStyle = '#d8dcd9';
    for (let y = 16; y < 512; y += 64) {
      ctx.fillRect(118, y, 6, 36);
      ctx.fillRect(388, y, 6, 36);
    }
    ctx.fillRect(22, 0, 8, 512);
    ctx.fillRect(482, 0, 8, 512);
  } else if (kind === 'facade') {
    // V8.9 Articulated outer-ring facade: recessed window casements, AC grilles, masonry belt courses & 1F shopfront transoms
    ctx.fillStyle = '#c8c3b8';
    ctx.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 8; row++) {
      const y = row * 64;
      const isGround = row === 7;
      ctx.fillStyle = isGround ? '#7d7a72' : row % 2 === 0 ? '#bcb8ad' : '#c6c2b7';
      ctx.fillRect(0, y, 512, 62);
      // Subtle vertical masonry expansion joints
      ctx.fillStyle = 'rgba(72,70,64,0.14)';
      for (let mx = 0; mx < 512; mx += 82) ctx.fillRect(mx + 4, y, 2, 60);
      // Horizontal concrete floor-slab belt course & shadow lip
      ctx.fillStyle = '#828078';
      ctx.fillRect(0, y + 59, 512, 5);
      ctx.fillStyle = 'rgba(35,38,42,0.18)';
      ctx.fillRect(0, y + 62, 512, 2);
      for (let col = 0; col < 6; col++) {
        const x = 14 + col * 82;
        if (isGround) {
          // Ground-floor commercial storefront roller-shutter header + display glass transom
          ctx.fillStyle = '#38434c';
          ctx.fillRect(x - 2, y + 6, 62, 52);
          ctx.fillStyle = col % 2 === 0 ? '#5c7585' : '#8da2ad';
          ctx.fillRect(x + 2, y + 16, 54, 40);
          ctx.fillStyle = '#d4cbb8';
          ctx.fillRect(x - 2, y + 6, 62, 8);
          ctx.fillStyle = '#2d353c';
          ctx.fillRect(x + 28, y + 16, 3, 40);
        } else {
          // Recessed dark window casing
          ctx.fillStyle = '#3d4952';
          ctx.fillRect(x, y + 10, 56, 38);
          const lit = ((row * 7 + col * 13) % 5) === 0;
          ctx.fillStyle = lit ? '#e9d3a1' : '#738998';
          ctx.fillRect(x + 4, y + 14, 22, 30);
          ctx.fillRect(x + 30, y + 14, 22, 30);
          // Interior curtain/mullion hint
          ctx.fillStyle = 'rgba(28,36,44,0.34)';
          ctx.fillRect(x + 4, y + 27, 48, 2);
          // Concrete sill & drip lip
          ctx.fillStyle = '#d8d4c8';
          ctx.fillRect(x - 3, y + 48, 62, 5);
          // Alternating Sunan AC outdoor louver box beneath sill
          if ((row + col) % 2 === 0) {
            ctx.fillStyle = '#d4d7db';
            ctx.fillRect(x + 42, y + 52, 16, 8);
            ctx.fillStyle = '#606870';
            ctx.fillRect(x + 44, y + 54, 12, 4);
          }
        }
      }
    }
  } else if (kind === 'facade_emissive') {
    // V8.9 "万家灯火" night lit-window emissive map aligned exact-pixel to 'facade' window panes (0 extra DC!)
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 8; row++) {
      const y = row * 64;
      const isGround = row === 7;
      for (let col = 0; col < 6; col++) {
        const x = 14 + col * 82;
        if (isGround) {
          // Warm ground-floor shopfront glow on most storefronts
          if ((col * 5 + 1) % 4 !== 0) {
            ctx.fillStyle = col % 2 === 0 ? '#ffd796' : '#ffe4b5';
            ctx.fillRect(x + 3, y + 17, 24, 38);
            ctx.fillRect(x + 32, y + 17, 23, 38);
          }
        } else {
          const h = (row * 17 + col * 29 + row * col * 7) % 19;
          if (h < 10) {
            // ~53% occupied rooms glowing in warm tungsten / amber / occasional cool TV screen
            const tone = h === 8 ? '#9cd4ff' : h % 3 === 0 ? '#ffb861' : '#ffd38a';
            ctx.fillStyle = tone;
            ctx.fillRect(x + 4, y + 14, 22, 30);
            if (h !== 5) ctx.fillRect(x + 30, y + 14, 22, 30);
          }
        }
      }
    }
  } else if (kind === 'container') {
    // V8.9 Corrugated ISO 45G1 shipping container steel ribs, cargo-door lock bars & hazard corner castings (0 extra DC!)
    ctx.fillStyle = '#eef2f6';
    ctx.fillRect(0, 0, 512, 256);
    for (let x = 24; x < 488; x += 14) {
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(x, 18, 6, 220);
      ctx.fillStyle = 'rgba(18,24,30,0.24)';
      ctx.fillRect(x + 6, 18, 6, 220);
    }
    // Top & bottom structural box rails + end corner posts
    ctx.fillStyle = 'rgba(30,36,42,0.34)';
    ctx.fillRect(0, 0, 512, 18);
    ctx.fillRect(0, 238, 512, 18);
    ctx.fillRect(0, 0, 22, 256);
    ctx.fillRect(490, 0, 22, 256);
    // Mid-height retro-reflective safety stripe for crisp 21:30 night readability
    ctx.fillStyle = 'rgba(255,232,148,0.88)';
    ctx.fillRect(24, 128, 392, 8);
    // Double cargo door seam + vertical steel locking bars on right bay
    ctx.fillStyle = 'rgba(16,20,24,0.52)';
    ctx.fillRect(442, 18, 3, 220);
    ctx.fillStyle = '#c4ccd4';
    ctx.fillRect(422, 22, 5, 212);
    ctx.fillRect(460, 22, 5, 212);
    // Yellow ISO corner hazard markings
    ctx.fillStyle = '#f2c43c';
    ctx.fillRect(4, 4, 16, 12);
    ctx.fillRect(492, 4, 16, 12);
    ctx.fillRect(4, 240, 16, 12);
    ctx.fillRect(492, 240, 16, 12);
    // Crisp stencil markings
    ctx.fillStyle = 'rgba(250,252,255,0.92)';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('SDZ-PORT · ISO 45G1', 42, 74);
    ctx.font = 'bold 16px monospace';
    ctx.fillText('DANYANG CANAL FREIGHT 013', 42, 102);
  } else if (kind === 'container_bump') {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 256);
    for (let x = 24; x < 488; x += 14) {
      ctx.fillStyle = '#e8e8e8';
      ctx.fillRect(x, 18, 6, 220);
      ctx.fillStyle = '#242424';
      ctx.fillRect(x + 6, 18, 6, 220);
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 16);
    ctx.fillRect(0, 240, 512, 16);
    ctx.fillRect(422, 22, 5, 212);
    ctx.fillRect(460, 22, 5, 212);
  } else if (kind === 'bus_sign') {
    ctx.fillStyle = '#0f2847';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#184478';
    ctx.fillRect(18, 18, 476, 130);
    ctx.fillStyle = '#f8f5ea';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText('省丹中站 · 16:40', 36, 98);
    ctx.fillStyle = '#ffcf6e';
    ctx.font = 'bold 30px monospace';
    ctx.fillText('DANYANG BUS 01 / 08 / 16', 36, 195);
    ctx.fillStyle = '#b9d6ee';
    ctx.font = '26px sans-serif';
    ctx.fillText('新民西路 ⇄ 练湖湿地 ⇄ 北环货运 ⇄ 东环站', 34, 260);
    ctx.strokeStyle = '#38e8ff';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 300, 464, 170);
    ctx.fillStyle = '#e7f8ff';
    ctx.font = '28px monospace';
    ctx.fillText('SDZ-TWIN SECTOR RING 1.4KM', 48, 365);
    ctx.fillText('NEXT SHUTTLE: 16:40 LIMINAL', 48, 420);
  } else if (kind === 'helipad') {
    ctx.fillStyle = '#3e4348';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#f2c144';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(256, 256, 210, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#f5f5f0';
    ctx.fillRect(156, 128, 42, 256);
    ctx.fillRect(314, 128, 42, 256);
    ctx.fillRect(156, 236, 200, 40);
  }

  const tex = new THREE.CanvasTexture(c);
  if (kind !== 'container_bump') tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 构建 1.4 km × 1.4 km 丹阳老城外环 + 练湖水域 + 北环货运堆场 + 东环高架与停机坪
 * 采用 GPU InstancedMesh 与大块合并，全 1.4km 拓展仅增 ~10 Draw Calls，且全部纳入物理与弹道碰撞！
 */
export function buildFullMapUrbanRing(clockUniform) {
  const root = new THREE.Group();
  root.name = 'SDZ_FullMap_1400m_Ring';

  const collidableBoxes = []; // { cx, cz, hx, hz, lo, hi, kind }
  const floorRects = [];      // { minX, maxX, minZ, maxZ, y, role }

  const addBoxCollider = (cx, cz, w, d, lo, hi, kind = 'building') => {
    collidableBoxes.push({ cx, cz, hx: w * 0.5, hz: d * 0.5, lo, hi, kind });
  };
  const addFloorRect = (cx, cz, w, d, y, role = 'stone') => {
    floorRects.push({
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
      y,
      role,
    });
  };

  const asphaltTex = makeUrbanTexture('asphalt');
  const facadeTex = makeUrbanTexture('facade');
  const facadeEmissiveTex = makeUrbanTexture('facade_emissive');
  const containerTex = makeUrbanTexture('container');
  const containerBumpTex = makeUrbanTexture('container_bump');
  const busTex = makeUrbanTexture('bus_sign');
  const heliTex = makeUrbanTexture('helipad');

  // V8.9 Dedicated frustum- & campus-occlusion-cullable sub-groups (-10..16 DC at South Gate with 0 visual loss!)
  const northFreightGroup = new THREE.Group();
  northFreightGroup.name = 'urban_north_freight_group';
  const eastPadGroup = new THREE.Group();
  eastPadGroup.name = 'urban_east_helipad_group';
  const lakeGroup = new THREE.Group();
  lakeGroup.name = 'urban_lian_lake_group';
  root.add(northFreightGroup, eastPadGroup, lakeGroup);

  // 1. Drivable 1.4 km Road Network (Xinmin West Rd + North Ring + East Expressway + West Lakeside Promenade)
  const roadMatNS = new THREE.MeshStandardMaterial({ map: asphaltTex.clone(), roughness: 0.72, metalness: 0.05 });
  roadMatNS.map.repeat.set(1, 22);
  roadMatNS.map.needsUpdate = true;

  const roadMatEW = new THREE.MeshStandardMaterial({ map: asphaltTex.clone(), roughness: 0.72, metalness: 0.05 });
  roadMatEW.map.rotation = Math.PI / 2;
  roadMatEW.map.repeat.set(1, 24);
  roadMatEW.map.needsUpdate = true;

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x9c9a92, roughness: 0.88, metalness: 0.04 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x2a313a, roughness: 0.44, metalness: 0.65 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x7b5638, roughness: 0.78, metalness: 0.04 });
  const cyanGlow = new THREE.MeshStandardMaterial({ color: 0x5beaff, emissive: 0x26d4ff, emissiveIntensity: 1.5, roughness: 0.2 });
  const warmGlow = new THREE.MeshStandardMaterial({ color: 0xffd58a, emissive: 0xffb347, emissiveIntensity: 1.8, roughness: 0.25 });

  // SDZGTA V3.8+V8.9: Merge static outer-ring geometry by material (separate North Freight & East Pad buckets for zero-loss South Gate occlusion culling!)
  const staticMergeBuckets = new Map();
  const northStaticMergeBuckets = new Map();
  const eastPadMergeBuckets = new Map();
  const _mergeMat = new THREE.Matrix4();
  const _mergePos = new THREE.Vector3();
  const _mergeQuat = new THREE.Quaternion();
  const _mergeScale = new THREE.Vector3(1, 1, 1);
  const _mergeEuler = new THREE.Euler();
  const pushToBucket = (bucketMap, geo, mat, px, py, pz, rotY = 0, opts = {}) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    geo.dispose();
    _mergePos.set(px, py, pz);
    _mergeEuler.set(0, rotY, 0);
    _mergeQuat.setFromEuler(_mergeEuler);
    _mergeMat.compose(_mergePos, _mergeQuat, _mergeScale);
    g.applyMatrix4(_mergeMat);
    let bucket = bucketMap.get(mat);
    if (!bucket) {
      bucket = { mat, geos: [], receiveShadow: false, castShadow: false, name: opts.name || 'urban_merged' };
      bucketMap.set(mat, bucket);
    }
    if (opts.receiveShadow) bucket.receiveShadow = true;
    if (opts.castShadow) bucket.castShadow = true;
    bucket.geos.push(g);
  };
  const pushStaticPart = (geo, mat, px, py, pz, rotY = 0, opts = {}) => pushToBucket(staticMergeBuckets, geo, mat, px, py, pz, rotY, opts);
  const pushNorthStaticPart = (geo, mat, px, py, pz, rotY = 0, opts = {}) => pushToBucket(northStaticMergeBuckets, geo, mat, px, py, pz, rotY, opts);
  const pushEastPadPart = (geo, mat, px, py, pz, rotY = 0, opts = {}) => pushToBucket(eastPadMergeBuckets, geo, mat, px, py, pz, rotY, opts);

  // Road segments: [cx, cz, w, d, y, mat]
  const roads = [
    // 南环 · 新民西路宽幅大道（直接对接省丹中南门伸缩门外）
    [0, 214, 1320, 24, -0.58, roadMatEW],
    // 南外环 · 练湖商业大道
    [0, 440, 1280, 22, -0.62, roadMatEW],
    // 北环 · 丹阳北环货运大道（对接北门单车棚直出通道）
    [0, -256, 1320, 24, -0.58, roadMatEW],
    // 北外环 · 运河堆场路
    [0, -480, 1260, 22, -0.62, roadMatEW],
    // 东环 · 东环高架地面主道
    [248, 0, 24, 1260, -0.58, roadMatNS],
    // 东外环 · 高速联络线（在简渎河与小东门历史水街南北两侧断开，杜绝横切河道！）
    [485, -258, 22, 704, -0.62, roadMatNS],
    [485, 408, 22, 404, -0.62, roadMatNS],
    // 西环 · 练湖滨湖大道（校园西侧与练湖东岸之间）
    [-228, 0, 20, 1260, -0.58, roadMatNS],
    // 南门直连两级缓坡桥接 (从南门外 +0.08m 经 -0.22m / -0.50m 无缝平顺衔接至新民西路 -0.58m!)
    [-26, 189, 16, 12, -0.22, concreteMat],
    [-26, 199, 16, 14, -0.50, concreteMat],
    // 北门直连通道 (从北门 wz=-155 平滑衔接至北环 wz=-256)
    [-6.5, -206, 16, 108, -0.52, concreteMat],
    // 练湖跨湖景观大桥 (东西横穿练湖至西岸 wz=82)
    [-445, 82, 420, 16, 0.85, concreteMat],
  ];

  for (const [cx, cz, w, d, y, mat] of roads) {
    pushStaticPart(new THREE.BoxGeometry(w, 0.24, d), mat, cx, y - 0.12, cz, 0, { receiveShadow: true, name: 'urban_roads' });
    addFloorRect(cx, cz, w, d, y, 'stone');
  }

  // Smooth ground apron outside the campus plinth so players/vehicles can traverse anywhere in [-680, 680],
  // V8.0+V8.8: automatically carving out Jiandu River (简渎河) & Lian Lake AND generating paved concrete visual meshes (0 extra DC)!
  const aprons = [
    [0, 440, 1400, 470, -0.78],     // South apron (wz: 205..675)
    [0, -445, 1400, 460, -0.78],    // North apron (wz: -675..-215)
    [435, 0, 490, 430, -0.78],      // East apron (wx: 190..680, wz: -215..215)
    [-225, 0, 52, 430, -0.78],      // West lakeside bank strip (wx: -251..-199)
  ];
  for (const [cx, cz, w, d, y] of aprons) {
    const x0 = cx - w * 0.5, x1 = cx + w * 0.5;
    const z0 = cz - d * 0.5, z1 = cz + d * 0.5;
    // Subdivide aprons overlapping Jiandu River or Lian Lake into 16m tiles skipping water corridors!
    const touchesCanal = (x1 > 240 && z1 > 110 && z0 < 400) || (x0 < -250 && z1 > -820 && z0 < 370);
    if (!touchesCanal) {
      addFloorRect(cx, cz, w, d, y, 'stone');
      pushStaticPart(new THREE.BoxGeometry(w, 0.16, d), concreteMat, cx, y - 0.10, cz, 0, { receiveShadow: true, name: 'urban_roads' });
    } else {
      const sub = 16;
      for (let sx = x0; sx < x1; sx += sub) {
        const sx1 = Math.min(x1, sx + sub);
        const scx = (sx + sx1) * 0.5;
        for (let sz = z0; sz < z1; sz += sub) {
          const sz1 = Math.min(z1, sz + sub);
          const scz = (sz + sz1) * 0.5;
          if (!isInDanyangCanalXZ(scx, scz) && !isInLianLakeXZ(scx, scz)) {
            addFloorRect(scx, scz, sx1 - sx, sz1 - sz, y, 'stone');
            pushStaticPart(new THREE.BoxGeometry(sx1 - sx, 0.16, sz1 - sz), concreteMat, scx, y - 0.10, scz, 0, { receiveShadow: true, name: 'urban_roads' });
          }
        }
      }
    }
  }

  // 2. Iconic Dreamcore Landmark: 新民西路「省丹中站 · 16:40」公交候车亭 (clean curb placement facing South Gate!)
  // Shelter center (-14, -0.58, 229.0) rotated Math.PI around Y => local (lx, ly, lz) maps to (-14 - lx, -0.58 + ly, 229.0 - lz)
  const shX = -14, shY = -0.58, shZ = 229.0;
  pushStaticPart(new THREE.BoxGeometry(8.6, 0.18, 2.5), darkSteel, shX, shY + 3.05, shZ, Math.PI, { castShadow: true, name: 'urban_steel' });
  for (const sx of [-3.7, 0, 3.7]) {
    pushStaticPart(new THREE.CylinderGeometry(0.07, 0.08, 3.05, 8), darkSteel, shX - sx, shY + 1.52, shZ - 0.88, Math.PI, { name: 'urban_steel' });
  }
  const signBoard = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 2.0, 0.18),
    new THREE.MeshStandardMaterial({ map: busTex, emissive: 0x3b7ca8, emissiveMap: busTex, emissiveIntensity: 0.78, roughness: 0.22 })
  );
  signBoard.position.set(shX - -1.75, shY + 1.58, shZ - 0.80);
  signBoard.rotation.y = Math.PI;
  root.add(signBoard);
  pushStaticPart(new THREE.BoxGeometry(3.3, 0.46, 0.54), timberMat, shX - 1.95, shY + 0.35, shZ - 0.45, Math.PI, { receiveShadow: true, name: 'urban_timber' });
  pushStaticPart(new THREE.BoxGeometry(7.4, 0.07, 0.12), warmGlow, shX, shY + 2.92, shZ - 0.1, Math.PI, { name: 'urban_warm_glow' });
  addBoxCollider(-14, 229.8, 8.6, 1.2, -0.6, 3.3, 'shelter');

  // 3. West District: 练湖 (Lian Lake) Navigable Open Water Basin + Lakeside Boardwalk & Twin Docks
  const lw = LIAN_LAKE_BOUNDS.maxX - LIAN_LAKE_BOUNDS.minX;
  const ld = LIAN_LAKE_BOUNDS.maxZ - LIAN_LAKE_BOUNDS.minZ;
  const lcx = (LIAN_LAKE_BOUNDS.minX + LIAN_LAKE_BOUNDS.maxX) * 0.5;
  const lcz = (LIAN_LAKE_BOUNDS.minZ + LIAN_LAKE_BOUNDS.maxZ) * 0.5;

  // Lakebed dark silt floor
  const lakeBed = new THREE.Mesh(
    new THREE.PlaneGeometry(lw, ld),
    new THREE.MeshStandardMaterial({ color: 0x1b2c2a, roughness: 0.98 })
  );
  lakeBed.rotation.x = -Math.PI / 2;
  lakeBed.position.set(lcx, -4.75, lcz);
  lakeGroup.add(lakeBed);

  // Animated Lian Lake water shader (mirrors sky/sunset glow + ripples, 1 Draw Call!)
  const lakeMat = new THREE.MeshStandardMaterial({
    color: 0x25565c,
    roughness: 0.18,
    metalness: 0.22,
  });
  lakeMat.customProgramCacheKey = () => 'sdzgta-lian-lake-v2';
  lakeMat.onBeforeCompile = (shader) => {
    shader.uniforms.uLakeTime = clockUniform;
    shader.vertexShader = 'varying vec3 vLakePos;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nvLakePos=(modelMatrix*vec4(transformed,1.)).xyz;'
    );
    shader.fragmentShader = `
      varying vec3 vLakePos;
      uniform float uLakeTime;
    ` + shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float w1 = sin(vLakePos.x * 0.31 + uLakeTime * 1.45 + cos(vLakePos.z * 0.22)) * 0.5;
       float w2 = cos(vLakePos.z * 0.44 - uLakeTime * 1.15 + vLakePos.x * 0.13) * 0.5;
       float wave = (w1 + w2) * 0.5;
       vec3 viewD = normalize(cameraPosition - vLakePos);
       float fr = pow(1.0 - clamp(viewD.y, 0.0, 1.0), 3.2);
       vec3 skyCol = vec3(0.42, 0.56, 0.68);
       outgoingLight = mix(outgoingLight * (0.85 + wave * 0.14), skyCol, 0.22 + fr * 0.58) + vec3(0.05, 0.06, 0.04) * max(0.0, wave);
       #include <opaque_fragment>`
    );
  };
  const waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(lw, ld, 24, 24), lakeMat);
  waterMesh.rotation.x = -Math.PI / 2;
  waterMesh.position.set(lcx, WATER_Y, lcz);
  waterMesh.receiveShadow = true;
  lakeGroup.add(waterMesh);

  // Timber Lakeside Boardwalk & Twin Boat Piers at East shore of Lian Lake (wx = -246..-284)
  pushStaticPart(new THREE.BoxGeometry(10, 0.35, 360), timberMat, -246, -0.58, 20, 0, { receiveShadow: true, name: 'urban_timber' });
  addFloorRect(-246, 20, 10, 360, -0.40, 'wood');

  for (const pierZ of [-40, 130]) {
    pushStaticPart(new THREE.BoxGeometry(34, 0.32, 8.5), timberMat, -266, -0.68, pierZ, 0, { receiveShadow: true, name: 'urban_timber' });
    addFloorRect(-266, pierZ, 34, 8.5, -0.52, 'wood');
    pushStaticPart(new THREE.CylinderGeometry(0.12, 0.14, 4.2, 8), darkSteel, -281, 1.4, pierZ, 0, { name: 'urban_steel' });
    pushStaticPart(new THREE.SphereGeometry(0.28, 10, 8), warmGlow, -281, 3.6, pierZ, 0, { name: 'urban_warm_glow' });
  }

  // 4. North District: 北环运河货运堆场 (V8.9 Corrugated ISO Shipping Containers + Gantry Cranes + Radio Tower inside cullable northFreightGroup!)
  const containerGeo = new THREE.BoxGeometry(12.2, 2.9, 2.6);
  const containerMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: containerTex,
    bumpMap: containerBumpTex,
    bumpScale: 0.045,
    roughness: 0.54,
    metalness: 0.38,
  });
  const containerSpecs = [];
  const paletteHex = [0x26547c, 0xa8383b, 0x3b6e52, 0xc77d2b, 0x4b5563];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cx = -135 + col * 58 + (row % 2) * 14;
      const cz = -335 - row * 28;
      const stacks = (row + col) % 3 === 0 ? 2 : 1;
      for (let st = 0; st < stacks; st++) {
        containerSpecs.push({
          x: cx,
          y: -0.62 + 1.45 + st * 2.92,
          z: cz,
          rotY: (row + col) % 4 === 0 ? Math.PI * 0.5 : 0,
          color: paletteHex[(row * 3 + col + st) % paletteHex.length],
        });
      }
      const rot90 = (row + col) % 4 === 0;
      addBoxCollider(cx, cz, rot90 ? 2.6 : 12.2, rot90 ? 12.2 : 2.6, -0.7, -0.62 + stacks * 2.92, 'container');
    }
  }
  const containersInst = new THREE.InstancedMesh(containerGeo, containerMat, containerSpecs.length);
  containersInst.castShadow = false;
  containersInst.receiveShadow = true;
  const _m = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const _p = new THREE.Vector3();
  const _s = new THREE.Vector3(1, 1, 1);
  const _c = new THREE.Color();
  const _up = new THREE.Vector3(0, 1, 0);
  containerSpecs.forEach((cs, idx) => {
    _p.set(cs.x, cs.y, cs.z);
    _q.setFromAxisAngle(_up, cs.rotY);
    _m.compose(_p, _q, _s);
    containersInst.setMatrixAt(idx, _m);
    containersInst.setColorAt(idx, _c.setHex(cs.color));
  });
  containersInst.instanceMatrix.needsUpdate = true;
  if (containersInst.instanceColor) containersInst.instanceColor.needsUpdate = true;
  containersInst.computeBoundingBox();
  containersInst.computeBoundingSphere();
  northFreightGroup.add(containersInst);

  // North Freight Yard Communications & Extraction Tower (wx = -10, wz = -390) + V8.8 Concrete Pad, Perimeter Gate Walls & Twin Rail-Mounted Gantry Cranes!
  pushNorthStaticPart(new THREE.BoxGeometry(392, 0.24, 194), concreteMat, 0, -0.76, -369, 0, { receiveShadow: true, name: 'urban_north_pad' });
  addFloorRect(0, -369, 392, 194, -0.64, 'stone');
  for (let lz = -455; lz <= -323; lz += 28) {
    pushNorthStaticPart(new THREE.BoxGeometry(320, 0.04, 0.42), warmGlow, 0, -0.62, lz, 0, { name: 'urban_north_glow' });
  }
  // Industrial yard perimeter walls along south (z=-272) & north (z=-465) leaving 28m open truck gates at x=-6.5
  for (const wallZ of [-272, -465]) {
    pushNorthStaticPart(new THREE.BoxGeometry(174, 2.2, 0.48), concreteMat, -108, 0.46, wallZ, 0, { receiveShadow: true, name: 'urban_north_pad' });
    addBoxCollider(-108, wallZ, 174, 0.6, -0.7, 1.56, 'wall');
    pushNorthStaticPart(new THREE.BoxGeometry(188, 2.2, 0.48), concreteMat, 102, 0.46, wallZ, 0, { receiveShadow: true, name: 'urban_north_pad' });
    addBoxCollider(102, wallZ, 188, 0.6, -0.7, 1.56, 'wall');
  }
  // 2 Rail-Mounted Steel Container Gantry Cranes (集装箱龙门吊) spanning container bays with exact leg colliders!
  const craneOrangeMat = new THREE.MeshStandardMaterial({ color: 0xc85528, roughness: 0.48, metalness: 0.46 });
  for (const [gx, gz] of [[-46, -349], [58, -405]]) {
    // 4 Portal Legs
    for (const sx of [-21, 21]) {
      for (const sz of [-4.6, 4.6]) {
        pushNorthStaticPart(new THREE.BoxGeometry(1.15, 11.8, 1.15), craneOrangeMat, gx + sx, -0.64 + 5.9, gz + sz, 0, { name: 'urban_crane' });
        addBoxCollider(gx + sx, gz + sz, 1.35, 1.35, -0.7, 11.2, 'tower');
      }
      // Side cross-brace sills & rail bogies
      pushNorthStaticPart(new THREE.BoxGeometry(1.4, 0.85, 11.2), darkSteel, gx + sx, -0.18, gz, 0, { name: 'urban_north_steel' });
      pushNorthStaticPart(new THREE.BoxGeometry(0.9, 0.9, 10.2), craneOrangeMat, gx + sx, 11.0, gz, 0, { name: 'urban_crane' });
    }
    // Overhead twin steel box-girder bridge beams (clear height 11.4m above ground!) + yard floodlight bar + trolley cabin + spreader
    for (const bz of [-2.4, 2.4]) {
      pushNorthStaticPart(new THREE.BoxGeometry(46.0, 1.45, 0.92), craneOrangeMat, gx, 11.85, gz + bz, 0, { name: 'urban_crane' });
    }
    pushNorthStaticPart(new THREE.BoxGeometry(36.0, 0.14, 0.36), warmGlow, gx, 11.12, gz, 0, { name: 'urban_north_glow' });
    pushNorthStaticPart(new THREE.BoxGeometry(4.4, 1.65, 5.4), darkSteel, gx + 4.0, 10.6, gz, 0, { name: 'urban_north_steel' });
    pushNorthStaticPart(new THREE.BoxGeometry(8.5, 0.48, 2.4), craneOrangeMat, gx + 4.0, 6.8, gz, 0, { name: 'urban_crane' });
    for (const cxC of [-3.4, 3.4]) {
      pushNorthStaticPart(new THREE.CylinderGeometry(0.05, 0.05, 3.4, 5), darkSteel, gx + 4.0 + cxC, 8.6, gz, 0, { name: 'urban_north_steel' });
    }
  }
  pushNorthStaticPart(new THREE.CylinderGeometry(1.1, 3.2, 42, 6), darkSteel, -10, -0.62 + 21, -390, 0, { name: 'urban_north_steel' });
  const towerBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3b3b }));
  towerBeacon.position.set(-10, -0.62 + 43, -390);
  northFreightGroup.add(towerBeacon);
  addBoxCollider(-10, -390, 6.4, 6.4, -0.7, 42, 'tower');

  // 5. East District: 东环高架桥与丹阳战术补给停机坪 (wx = +365, wz = -20) inside cullable eastPadGroup!
  const padDeck = new THREE.Mesh(
    new THREE.BoxGeometry(44, 6.4, 44),
    new THREE.MeshStandardMaterial({ color: 0x7b8085, roughness: 0.78, metalness: 0.12 })
  );
  padDeck.position.set(365, 2.58, -20);
  padDeck.castShadow = false;
  padDeck.receiveShadow = true;
  eastPadGroup.add(padDeck);
  addBoxCollider(365, -20, 44, 44, -0.7, 5.4, 'building');
  addFloorRect(365, -20, 44, 44, 5.78, 'stone');

  const padTop = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 28),
    new THREE.MeshStandardMaterial({ map: heliTex, roughness: 0.55, metalness: 0.08 })
  );
  padTop.rotation.x = -Math.PI / 2;
  padTop.position.set(365, 5.81, -20);
  eastPadGroup.add(padTop);

  // Vehicle drive-up ramp onto East Helipad (west edge wx = 315..343)
  const rampSteps = 10;
  for (let i = 0; i < rampSteps; i++) {
    const t = (i + 1) / rampSteps;
    const rh = t * 5.78;
    const rx = 315 + i * 2.9;
    pushEastPadPart(new THREE.BoxGeometry(3.1, rh + 0.6, 10), concreteMat, rx, (rh - 0.6) * 0.5, -20, 0, { receiveShadow: true, name: 'urban_east_ramp' });
    addFloorRect(rx, -20, 3.1, 10, rh, 'stone');
  }

  // Glowing perimeter beacons on Helipad
  for (const sx of [-19, 19]) {
    for (const sz of [-19, 19]) {
      pushEastPadPart(new THREE.BoxGeometry(0.6, 0.5, 0.6), cyanGlow, 365 + sx, 6.05, -20 + sz, 0, { name: 'urban_cyan_glow' });
    }
  }

  // Finalize merged static outer-ring meshes per spatial group
  const flushMergeBuckets = (bucketMap, targetGroup) => {
    for (const bucket of bucketMap.values()) {
      if (!bucket.geos.length) continue;
      const merged = mergeGeometries(bucket.geos, false);
      for (const g of bucket.geos) g.dispose();
      if (!merged) continue;
      merged.computeBoundingBox();
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, bucket.mat);
      mesh.name = bucket.name;
      mesh.receiveShadow = bucket.receiveShadow;
      mesh.castShadow = bucket.castShadow;
      targetGroup.add(mesh);
    }
  };
  flushMergeBuckets(staticMergeBuckets, root);
  flushMergeBuckets(northStaticMergeBuckets, northFreightGroup);
  flushMergeBuckets(eastPadMergeBuckets, eastPadGroup);

  // 6. Outer Danyang Urban Skyline Blocks (V8.9 "万家灯火" Emissive Windows + 5-Part Compound Relief Massing!)
  const bldgGeo = new THREE.BoxGeometry(1, 1, 1);
  const bldgMat = new THREE.MeshStandardMaterial({
    map: facadeTex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: facadeEmissiveTex,
    emissiveIntensity: 0.12,
    roughness: 0.84,
    metalness: 0.06,
  });
  const roofTrimMat = new THREE.MeshStandardMaterial({ color: 0x62686e, roughness: 0.78, metalness: 0.08 });
  const bldgList = [];
  let seed = 20261640;
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Place outer Danyang blocks strictly outside campus + clear of Lian Lake & road corridors
  const zones = [
    // South of Xinmin West Rd (commercial & residential)
    { x0: -560, x1: 560, z0: 275, z1: 395, stepX: 78, stepZ: 68 },
    { x0: -560, x1: 560, z0: 495, z1: 615, stepX: 84, stepZ: 72 },
    // North of North Ring (industrial & old town)
    { x0: -540, x1: 540, z0: -610, z1: -525, stepX: 88, stepZ: 74 },
    // East of East Ring (high-rise Danyang new district)
    { x0: 300, x1: 430, z0: -210, z1: 165, stepX: 74, stepZ: 82 },
    { x0: 540, x1: 635, z0: -380, z1: 380, stepX: 78, stepZ: 86 },
  ];

  const bldgTints = [0xe8e2d6, 0xd8ddd9, 0xe4d7cc, 0xcfd6dc, 0xddd9ce];
  for (const z of zones) {
    for (let x = z.x0; x <= z.x1; x += z.stepX) {
      for (let zz = z.z0; zz <= z.z1; zz += z.stepZ) {
        // Keep clear of East Helipad & ramps
        if (Math.abs(x - 365) < 62 && Math.abs(zz - -20) < 48) continue;
        // Keep clear of North Freight Yard & tower
        if (x > -210 && x < 210 && zz < -280 && zz > -465) continue;
        // Keep clear of Lian Lake
        if (x < -235 && zz > -340 && zz < 365) continue;
        // V8.0+V8.5: Keep clear of Xiaodongmen Historic Plaza, Kaitai Bridge, Jiandu River, Danfeng Park, Old East Street & Yunyang Rd / Xinmin Mid Rd
        if (Math.hypot(x - 528.69, zz - 146.0) < 122) continue;
        if (Math.hypot(x - 462.6, zz - -354.85) < 92) continue;
        if (Math.abs(x - 378) < 38 || Math.abs(zz - -66.53) < 38) continue;
        if (isInDanyangCanalXZ(x, zz)) continue;
        const w = 24 + rnd() * 22;
        const d = 16 + rnd() * 16;
        const h = 14 + Math.floor(rnd() * 8) * 3.4;
        const ox = x + (rnd() - 0.5) * 14;
        const oz = zz + (rnd() - 0.5) * 10;
        bldgList.push({ x: ox, z: oz, w, d, h, color: bldgTints[Math.floor(rnd() * bldgTints.length)] });
        addBoxCollider(ox, oz, w, d, -0.8, h - 0.8, 'building');
        // Rooftop landing surface for helicopters/parachutes!
        addFloorRect(ox, oz, w, d, h - 0.78, 'stone');
      }
    }
  }

  // V8.8 Deterministic Real Collidable Perimeter Streetfront Blocks (replacing removed legacy ghost scenery.js streets!):
  // 100% solid OBB colliders, exact PiP optical scope parity & valid laser rangefinder distance!
  const perimeterFrontage = [
    // South side of Xinmin West Rd (cleanly behind bus shelter z=229, clear of South Gate axis x=-26)
    [-175, 258, 34, 16, 17.5, 0xe8e2d6], [-102, 258, 32, 16, 20.8, 0xd8ddd9],
    [48, 258, 34, 16, 18.0, 0xe4d7cc], [124, 258, 36, 16, 21.2, 0xcfd6dc], [202, 258, 32, 16, 17.8, 0xddd9ce],
    // North of North Freight Terminal (z=-518, clear of north outer road z=-480 — solid backdrop for PiP scope aiming!)
    [-186, -518, 36, 18, 21.0, 0xe8e2d6], [-108, -518, 38, 18, 24.4, 0xd8ddd9],
    [-28, -518, 36, 18, 20.6, 0xe4d7cc], [52, -518, 38, 18, 24.0, 0xcfd6dc], [134, -518, 34, 18, 18.2, 0xddd9ce],
    // North Ring Rd west & east wings (clear of Freight Yard x∈[-196..196] & East Ring x=248 & Yunyang Rd x=378)
    [-312, -304, 34, 16, 20.4, 0xd8ddd9], [-392, -304, 36, 16, 17.6, 0xe8e2d6], [-472, -304, 34, 16, 23.8, 0xddd9ce],
    [292, -304, 32, 16, 20.6, 0xcfd6dc], [432, -304, 32, 16, 18.4, 0xe4d7cc],
  ];
  for (const [px, pz, pw, pd, ph, pcol] of perimeterFrontage) {
    bldgList.push({ x: px, z: pz, w: pw, d: pd, h: ph, color: pcol });
    addBoxCollider(px, pz, pw, pd, -0.8, ph - 0.8, 'building');
    addFloorRect(px, pz, pw, pd, ph - 0.78, 'stone');
  }

  // SDZGTA V3.8+V8.9: Split outer urban skyline into 4 frustum- & occlusion-cullable quadrants + single 5-part architectural relief InstancedMesh (1 DC!)
  const bldgQuadrants = new Map([['NE', []], ['NW', []], ['SE', []], ['SW', []]]);
  for (const b of bldgList) {
    const qk = (b.z < 0 ? 'N' : 'S') + (b.x >= 0 ? 'E' : 'W');
    bldgQuadrants.get(qk).push(b);
  }
  const quadEntries = [];
  for (const [qk, list] of bldgQuadrants) {
    if (!list.length) continue;
    const qInst = new THREE.InstancedMesh(bldgGeo, bldgMat, list.length);
    qInst.name = `urban_bldgs_${qk}`;
    qInst.castShadow = false;
    qInst.receiveShadow = true;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, maxH = 0;
    list.forEach((b, idx) => {
      _p.set(b.x, b.h * 0.5 - 0.78, b.z);
      _q.identity();
      _s.set(b.w, b.h, b.d);
      _m.compose(_p, _q, _s);
      qInst.setMatrixAt(idx, _m);
      qInst.setColorAt(idx, _c.setHex(b.color));
      if (b.x - b.w * 0.5 < minX) minX = b.x - b.w * 0.5;
      if (b.x + b.w * 0.5 > maxX) maxX = b.x + b.w * 0.5;
      if (b.z - b.d * 0.5 < minZ) minZ = b.z - b.d * 0.5;
      if (b.z + b.d * 0.5 > maxZ) maxZ = b.z + b.d * 0.5;
      if (b.h > maxH) maxH = b.h;
    });
    qInst.instanceMatrix.needsUpdate = true;
    if (qInst.instanceColor) qInst.instanceColor.needsUpdate = true;
    qInst.computeBoundingBox();
    qInst.computeBoundingSphere();
    const qCenter = new THREE.Vector3((minX + maxX) * 0.5, maxH * 0.5, (minZ + maxZ) * 0.5);
    const qRadius = Math.hypot((maxX - minX) * 0.5, maxH * 0.5, (maxZ - minZ) * 0.5) + 12;
    quadEntries.push({ key: qk, mesh: qInst, sphere: new THREE.Sphere(qCenter, qRadius) });
    root.add(qInst);
  }
  let allCapInst = null;
  if (bldgList.length) {
    // 5 architectural parts per outer-ring building in 1 single InstancedMesh (0 extra DC!):
    // [0] Roof parapet cap, [1] Rooftop stairwell bulkhead, [2] 1F projecting commercial canopy, [3] Left 3D balcony bay, [4] Right 3D balcony bay
    allCapInst = new THREE.InstancedMesh(bldgGeo, roofTrimMat, bldgList.length * 5);
    allCapInst.name = 'urban_roofs_all';
    allCapInst.castShadow = false;
    allCapInst.receiveShadow = true;
    bldgList.forEach((b, idx) => {
      _q.identity();
      // 0: Roof parapet cap
      _p.set(b.x, b.h - 0.48, b.z);
      _s.set(b.w + 0.7, 0.65, b.d + 0.7);
      _m.compose(_p, _q, _s);
      allCapInst.setMatrixAt(idx * 5, _m);

      // 1: Rooftop elevator/stair bulkhead
      _p.set(b.x + b.w * 0.14, b.h + 1.05, b.z - b.d * 0.1);
      _s.set(Math.min(6.4, b.w * 0.28), 2.5, Math.min(5.2, b.d * 0.30));
      _m.compose(_p, _q, _s);
      allCapInst.setMatrixAt(idx * 5 + 1, _m);

      // 2: 1F projecting commercial podium canopy / fascia belt
      _p.set(b.x, 2.95, b.z);
      _s.set(b.w + 1.15, 0.34, b.d + 1.35);
      _m.compose(_p, _q, _s);
      allCapInst.setMatrixAt(idx * 5 + 2, _m);

      // 3 & 4: Twin horizontal cantilevered floor-slab balcony ledges cleanly between window tiers (never occluding windows!)
      const ySlab1 = Math.max(5.8, Math.round(b.h * 0.44));
      const ySlab2 = Math.max(9.2, Math.round(b.h * 0.72));
      _p.set(b.x, ySlab1, b.z);
      _s.set(b.w * 0.86, 0.28, b.d + 1.02);
      _m.compose(_p, _q, _s);
      allCapInst.setMatrixAt(idx * 5 + 3, _m);

      _p.set(b.x, ySlab2, b.z);
      _s.set(b.w * 0.86, 0.28, b.d + 1.02);
      _m.compose(_p, _q, _s);
      allCapInst.setMatrixAt(idx * 5 + 4, _m);
    });
    allCapInst.instanceMatrix.needsUpdate = true;
    allCapInst.computeBoundingBox();
    allCapInst.computeBoundingSphere();
    root.add(allCapInst);
  }

  // 6b. Multi-Lobe Organic Boulevard Camphor Trees along Xinmin West Rd (single vertex-colored merged InstancedMesh = 1 DC!)
  const ringTrees = [];
  for (let x = -380; x <= 440; x += 36) {
    if (Math.abs(x + 26) < 28) continue; // Keep South Gate entrance wide open
    ringTrees.push([x, 229.5], [x, 198.5]);
  }
  if (ringTrees.length) {
    const { trunkGeo, canopyGeo } = createOrganicTreeGeos();
    const paintGeo = (g, hex) => {
      if (g.attributes.uv) g.deleteAttribute('uv');
      const cnt = g.attributes.position.count;
      const arr = new Float32Array(cnt * 3);
      _c.setHex(hex);
      for (let i = 0; i < cnt; i++) {
        arr[i * 3] = _c.r;
        arr[i * 3 + 1] = _c.g;
        arr[i * 3 + 2] = _c.b;
      }
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
      return g;
    };
    const mergedTreeGeo = mergeGeometries([paintGeo(trunkGeo, 0x584838), paintGeo(canopyGeo, 0x4c6a40)], false);
    trunkGeo.dispose();
    canopyGeo.dispose();
    if (mergedTreeGeo) {
      const treeInst = new THREE.InstancedMesh(
        mergedTreeGeo,
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.0 }),
        ringTrees.length
      );
      treeInst.name = 'urban_ring_organic_trees';
      treeInst.castShadow = false;
      treeInst.receiveShadow = true;
      ringTrees.forEach(([tx, tz], idx) => {
        _p.set(tx, -0.58, tz);
        _q.setFromAxisAngle(_up, idx * 1.13);
        _s.setScalar(0.86 + (idx % 3) * 0.10);
        _m.compose(_p, _q, _s);
        treeInst.setMatrixAt(idx, _m);
      });
      treeInst.instanceMatrix.needsUpdate = true;
      treeInst.computeBoundingBox();
      treeInst.computeBoundingSphere();
      root.add(treeInst);
    }
  }

  // 7. Streetlamps along Xinmin West Rd & North Ring (InstancedMesh -> 2 Draw Calls!)
  const poleCoords = [];
  for (let x = -480; x <= 480; x += 48) {
    poleCoords.push([x, 200.5], [x, 227.5], [x, -242.5], [x, -269.5]);
  }
  const poleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 7.2, 6), darkSteel, poleCoords.length);
  const lampInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.16, 0.35), warmGlow, poleCoords.length);
  poleCoords.forEach(([px, pz], idx) => {
    _q.identity();
    _s.set(1, 1, 1);
    _p.set(px, 3.0, pz);
    _m.compose(_p, _q, _s);
    poleInst.setMatrixAt(idx, _m);
    _p.set(px, 6.6, pz);
    _m.compose(_p, _q, _s);
    lampInst.setMatrixAt(idx, _m);
  });
  poleInst.instanceMatrix.needsUpdate = true;
  lampInst.instanceMatrix.needsUpdate = true;
  poleInst.computeBoundingBox();
  poleInst.computeBoundingSphere();
  lampInst.computeBoundingBox();
  lampInst.computeBoundingSphere();
  root.add(poleInst, lampInst);

  const northFreightSphere = new THREE.Sphere(new THREE.Vector3(0, 18, -372), 245);
  const eastPadSphere = new THREE.Sphere(new THREE.Vector3(365, 3.2, -20), 44);
  const lakeSphere = new THREE.Sphere(new THREE.Vector3(lcx, WATER_Y, lcz), Math.hypot(lw * 0.5, ld * 0.5) + 12);

  // V8.9 Exported sphere-cull entries for PiP 18°/7.2° optical scope render pass!
  const pipCullEntries = [
    { obj: northFreightGroup, center: northFreightSphere.center, radius: northFreightSphere.radius },
    { obj: eastPadGroup, center: eastPadSphere.center, radius: eastPadSphere.radius },
    { obj: lakeGroup, center: lakeSphere.center, radius: lakeSphere.radius },
    { obj: signBoard, center: signBoard.position.clone(), radius: 4.8 },
    ...quadEntries.map((qe) => ({ obj: qe.mesh, center: qe.sphere.center, radius: qe.sphere.radius })),
  ];

  return {
    root,
    northFreightGroup,
    eastPadGroup,
    lakeGroup,
    waterMesh,
    towerBeacon,
    asphaltTex,
    bldgMat,
    containerMat,
    allCapInst,
    quadEntries,
    pipCullEntries,
    collidableBoxes,
    floorRects,
    bldgList,
    containerSpecs,
    buildingCount: bldgList.length,
    update(nowMs, cam = null, nightFactor = 0.28) {
      const nf = Math.max(0, Math.min(1, Number(nightFactor) || 0));
      bldgMat.emissiveIntensity = nf < 0.05 ? 0.0 : 0.10 + nf * 1.25;
      const blink = Math.sin(nowMs * 0.004) > 0;
      towerBeacon.visible = blink;
      if (cam) {
        cam.updateMatrixWorld();
        _ringProj.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
        _ringFrustum.setFromProjectionMatrix(_ringProj);
        const groundCampus = Math.abs(cam.position.x) < 215 && Math.abs(cam.position.z) < 245 && cam.position.y < 16;
        northFreightGroup.visible = !(groundCampus && cam.position.z > 75) && _ringFrustum.intersectsSphere(northFreightSphere);
        eastPadGroup.visible = !(groundCampus && cam.position.x < 80) && _ringFrustum.intersectsSphere(eastPadSphere);
        lakeGroup.visible = !(groundCampus && cam.position.x > -75) && _ringFrustum.intersectsSphere(lakeSphere);
        for (let i = 0; i < quadEntries.length; i++) {
          const qe = quadEntries[i];
          const occludedN = groundCampus && cam.position.z > 95 && qe.key[0] === 'N';
          const occludedS = groundCampus && cam.position.z < -95 && qe.key[0] === 'S';
          qe.mesh.visible = !occludedN && !occludedS && _ringFrustum.intersectsSphere(qe.sphere);
        }
      }
    },
  };
}
