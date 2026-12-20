import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);
const _euler = new THREE.Euler();
const _color = new THREE.Color();

function makeHeadlessDummyTex() {
  const dt = new THREE.DataTexture(new Uint8Array(16), 2, 2);
  dt.wrapS = dt.wrapT = THREE.RepeatWrapping;
  dt.needsUpdate = true;
  return dt;
}

const SHOP_SIGNS = [
  ['丹阳精工眼镜', 'OPTICAL & LENSES', '#0f4c81', '#f7f4ec'],
  ['视光配镜中心', 'VISION CARE 16:40', '#165a72', '#fff4d6'],
  ['曲阿封缸老酒', 'DANYANG RICE WINE', '#6e231c', '#f2cf88'],
  ['延陵肴肉面馆', 'NOODLES & DELI', '#7d2e22', '#f8efe0'],
  ['云阳书局 · 文具', 'BOOKS & STATIONERY', '#24473b', '#f2e8d2'],
  ['益丰便民药房', 'PHARMACY 24H', '#1d6646', '#ffffff'],
  ['练湖生鲜超市', 'FRESH MARKET', '#2e5d38', '#ffe89e'],
  ['老东街茶社', 'JIANGNAN TEA HOUSE', '#4d3525', '#efe2c6'],
  ['丹阳五金机电', 'HARDWARE & TOOLS', '#2d4664', '#f5c754'],
  ['中国邮政便民站', 'CHINA POST', '#17613a', '#f7e16d'],
  ['新民数码通讯', 'DIGITAL SERVICE', '#1a3d66', '#98e0f5'],
  ['江南糕团老店', 'TRADITIONAL PASTRY', '#783424', '#fae8c8'],
  ['明眸光学镜片', 'PRECISION OPTICS', '#1b4965', '#e8f4fa'],
  ['万善文创咖啡', 'CANAL COFFEE', '#3c3028', '#f0dec0'],
  ['苏南百货商行', 'GENERAL STORE', '#842b24', '#ffe9a8'],
  ['齐梁工艺石艺', 'HERITAGE CRAFT', '#3d3c39', '#e5cfa0'],
];

export function makeShopSignboardAtlas() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#222830';
  ctx.fillRect(0, 0, 1024, 512);
  const cw = 256, ch = 128;
  for (let i = 0; i < 16; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const ox = col * cw, oy = row * ch;
    const [cn, en, bg, fg] = SHOP_SIGNS[i];
    ctx.fillStyle = bg;
    ctx.fillRect(ox + 3, oy + 3, cw - 6, ch - 6);
    ctx.strokeStyle = 'rgba(245,235,210,0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(ox + 7, oy + 7, cw - 14, ch - 14);
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.font = 'bold 31px sans-serif';
    ctx.fillText(cn, ox + cw * 0.5, oy + 72);
    ctx.fillStyle = 'rgba(245,240,225,0.82)';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(en, ox + cw * 0.5, oy + 102);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeGranularFacadeTex(style) {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (style === 'jiangnan') {
    // Authentic Jiangnan white lime plaster with subtle rain streaks, timber lattice windows & damp-proof base
    ctx.fillStyle = '#ece6d9';
    ctx.fillRect(0, 0, 512, 512);
    // Subtle vertical rain weathering streaks
    for (let i = 0; i < 48; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(130,124,112,0.08)' : 'rgba(95,98,86,0.06)';
      ctx.fillRect((i * 47) % 512, 0, 6 + (i % 10), 512);
    }
    // Upper eave dark fascia & timber cornice beam
    ctx.fillStyle = '#474c52';
    ctx.fillRect(0, 0, 512, 26);
    ctx.fillStyle = '#5c3c28';
    ctx.fillRect(0, 26, 512, 12);
    // Ground-floor dark timber shopfront arcade + damp granite plinth
    ctx.fillStyle = '#583b28';
    ctx.fillRect(0, 356, 512, 124);
    ctx.fillStyle = '#565c59';
    ctx.fillRect(0, 480, 512, 32);
    // Traditional wooden lattice windows on 2F & 3F
    for (const wy of [74, 214]) {
      for (let col = 0; col < 4; col++) {
        const wx = 26 + col * 122;
        ctx.fillStyle = '#4e3322';
        ctx.fillRect(wx - 5, wy - 5, 76, 86);
        ctx.fillStyle = (col + wy) % 3 === 0 ? '#d8bd8c' : '#354550';
        ctx.fillRect(wx, wy, 66, 76);
        // Lattice wood mullions
        ctx.fillStyle = '#65442d';
        ctx.fillRect(wx + 31, wy, 4, 76);
        ctx.fillRect(wx, wy + 24, 66, 4);
        ctx.fillRect(wx, wy + 50, 66, 4);
      }
    }
    // Ground-floor timber doors & shop windows
    for (let col = 0; col < 4; col++) {
      const gx = 20 + col * 124;
      ctx.fillStyle = col % 2 === 0 ? '#78919c' : '#d6b681';
      ctx.fillRect(gx, 376, 86, 92);
      ctx.strokeStyle = '#3c2618';
      ctx.lineWidth = 4;
      ctx.strokeRect(gx, 376, 86, 92);
    }
  } else if (style === 'sunan') {
    // 80s-00s Sunan ceramic-tile residential apartment with stairwell spine & balcony window cages
    ctx.fillStyle = '#d3cbc0';
    ctx.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 6; row++) {
      const y = row * 85;
      ctx.fillStyle = row % 2 === 0 ? '#cbc3b7' : '#d5cdc1';
      ctx.fillRect(0, y, 512, 83);
      // Floor slab belt course
      ctx.fillStyle = '#999287';
      ctx.fillRect(0, y + 79, 512, 5);
      for (let col = 0; col < 4; col++) {
        const x = 18 + col * 124;
        // Center-right stairwell vertical window bay
        if (col === 2) {
          ctx.fillStyle = '#465864';
          ctx.fillRect(x + 26, y + 4, 38, 74);
          ctx.fillStyle = '#c4beb2';
          ctx.fillRect(x + 26, y + 38, 38, 4);
        } else {
          ctx.fillStyle = '#3f515c';
          ctx.fillRect(x, y + 14, 86, 48);
          const warm = (row * 5 + col * 7) % 4 === 0;
          ctx.fillStyle = warm ? '#e3c794' : '#6b8291';
          ctx.fillRect(x + 4, y + 18, 36, 40);
          ctx.fillRect(x + 46, y + 18, 36, 40);
          // Anti-theft grille bars (防盗窗细栅)
          ctx.fillStyle = 'rgba(218,222,226,0.52)';
          for (let gx = x + 12; gx < x + 82; gx += 12) ctx.fillRect(gx, y + 18, 2, 40);
          // Concrete sill & drip lip
          ctx.fillStyle = '#e5dfd4';
          ctx.fillRect(x - 4, y + 62, 94, 7);
        }
      }
    }
  } else if (style === 'glasses_commercial') {
    // Danyang Optical Commercial curtain-wall + champagne aluminum horizontal spandrels
    ctx.fillStyle = '#b9c1c7';
    ctx.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 5; row++) {
      const y = row * 102;
      ctx.fillStyle = row === 4 ? '#2b435c' : '#3a5d78';
      ctx.fillRect(10, y + 12, 492, 68);
      // Warm interior reflections on select shop floors
      for (let col = 0; col < 6; col++) {
        const x = 14 + col * 81;
        if ((row + col) % 3 === 0) {
          ctx.fillStyle = 'rgba(244,218,162,0.38)';
          ctx.fillRect(x + 4, y + 18, 70, 56);
        }
        ctx.fillStyle = '#d3d9de';
        ctx.fillRect(x, y + 12, 4, 68);
      }
      // Champagne aluminum spandrel band
      ctx.fillStyle = '#cbb99a';
      ctx.fillRect(0, y + 82, 512, 18);
      ctx.fillStyle = '#8b8f94';
      ctx.fillRect(0, y + 98, 512, 4);
    }
  } else if (style === 'cbd_tower') {
    // Modern High-Rise CBD Tower (Dongfang Blvd / Golden Eagle district): deep slate Low-E glass + vertical aluminum fins
    ctx.fillStyle = '#253949';
    ctx.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 8; row++) {
      const y = row * 64;
      ctx.fillStyle = '#2f4b61';
      ctx.fillRect(0, y + 6, 512, 44);
      for (let col = 0; col < 8; col++) {
        const x = col * 64;
        if ((row * 3 + col * 5) % 5 === 0) {
          ctx.fillStyle = 'rgba(242,216,160,0.42)';
          ctx.fillRect(x + 6, y + 10, 50, 36);
        }
        ctx.fillStyle = '#8f9ba6';
        ctx.fillRect(x, y, 5, 64);
      }
      ctx.fillStyle = '#b9a88b';
      ctx.fillRect(0, y + 52, 512, 12);
    }
  } else {
    // Industrial corrugated steel warehouse + clerestory ribbon windows
    ctx.fillStyle = '#a9b0b6';
    ctx.fillRect(0, 0, 512, 512);
    for (let x = 0; x < 512; x += 16) {
      ctx.fillStyle = x % 32 === 0 ? 'rgba(60,68,76,0.16)' : 'rgba(235,240,245,0.14)';
      ctx.fillRect(x, 0, 8, 512);
    }
    ctx.fillStyle = '#294c6e';
    ctx.fillRect(0, 380, 512, 132);
    ctx.fillStyle = '#3f5a6d';
    ctx.fillRect(24, 92, 464, 56);
    for (let x = 24; x <= 488; x += 58) {
      ctx.fillStyle = '#c8cfd6';
      ctx.fillRect(x, 92, 5, 56);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Multi-Lobe Organic Layered Botanical Tree Geometries (Camphor / Willow / Plane) —
 * Completely eliminates plastic single-sphere lollipops while keeping 2 InstancedMeshes total!
 */
export function createOrganicTreeGeos() {
  // Tapered bark trunk + 3 natural upward primary fork limbs
  const tParts = [];
  const mainT = new THREE.CylinderGeometry(0.18, 0.34, 3.6, 7).toNonIndexed();
  mainT.translate(0, 1.8, 0);
  tParts.push(mainT);
  const branches = [
    [0.52, 3.3, 0.25, 0.08, 0.13, 1.65, 0.2, 0, -0.58],
    [-0.48, 3.4, -0.22, 0.07, 0.12, 1.55, -0.25, 0, 0.52],
    [0.08, 3.5, -0.46, 0.07, 0.11, 1.45, -0.52, 0, -0.1],
  ];
  for (const [bx, by, bz, rt, rb, bh, rx, ry, rz] of branches) {
    const bg = new THREE.CylinderGeometry(rt, rb, bh, 5).toNonIndexed();
    bg.rotateX(rx); bg.rotateY(ry); bg.rotateZ(rz);
    bg.translate(bx, by, bz);
    tParts.push(bg);
  }
  const trunkGeo = mergeGeometries(tParts, false);
  tParts.forEach((g) => g.dispose());

  // 5-cluster irregular layered botanical canopy crown (organic asymmetric silhouette!)
  const cParts = [];
  const clusters = [
    [0.0, 5.45, 0.0, 2.35, 1.65, 2.25],     // Upper central dome
    [1.45, 4.55, 0.72, 1.75, 1.25, 1.65],   // East-south bough
    [-1.42, 4.68, 0.45, 1.85, 1.32, 1.70],  // West bough
    [0.45, 4.42, -1.38, 1.70, 1.22, 1.65],  // North bough
    [-0.65, 5.85, -0.55, 1.45, 1.15, 1.40], // Asymmetric upper tuft
  ];
  for (const [cx, cy, cz, sx, sy, sz] of clusters) {
    const rawCg = new THREE.IcosahedronGeometry(1.0, 1);
    const cg = rawCg.index ? rawCg.toNonIndexed() : rawCg;
    const p = cg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
      const bump = 1.0 + 0.14 * Math.sin(vx * 4.3 + vz * 3.7) * Math.cos(vy * 3.9);
      p.setXYZ(i, vx * sx * bump + cx, vy * sy * bump + cy, vz * sz * bump + cz);
    }
    cg.computeVertexNormals();
    cParts.push(cg);
  }
  const canopyGeo = mergeGeometries(cParts, false);
  cParts.forEach((g) => g.dispose());

  return { trunkGeo, canopyGeo };
}

/** Build a true triangular-prism pitched roof geometry normalized to [-0.5..0.5] X/Z, [0..1] Y (ridge along X). */
function createPitchedRoofGeo() {
  const pos = new Float32Array([
    // South slope
    -0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 1, 0,
    -0.5, 0, 0.5, 0.5, 1, 0, -0.5, 1, 0,
    // North slope
    0.5, 0, -0.5, -0.5, 0, -0.5, -0.5, 1, 0,
    0.5, 0, -0.5, -0.5, 1, 0, 0.5, 1, 0,
    // West gable triangle
    -0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 1, 0,
    // East gable triangle
    0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 1, 0,
    // Bottom cap
    -0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5,
    -0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5,
  ]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/**
 * SDZGTA V8.5 — 丹阳全城 256m×256m 二级 LOD 复合建筑群 + 18 处可步入沿街骑楼商铺生成器
 * 每栋建筑均由多部件组合而成（裙房/主楼退台 + 坡顶青瓦/马头墙/电梯机房/太阳能热水器 + LOD0 凸阳台/空调外机/商铺招牌），
 * 彻底消除单方块盒子感，同时保持高帧率分块流式剔除！
 */
export function buildDanyangGranularBuildings(specs, helpers) {
  const { addBox, addFloor, isClear } = helpers;
  const root = new THREE.Group();
  root.name = 'SDZ_Danyang_CompoundBuildings_V85';

  const facadeMats = [
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('jiangnan'), roughness: 0.88, metalness: 0.04 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('sunan'), roughness: 0.84, metalness: 0.06 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('glasses_commercial'), roughness: 0.36, metalness: 0.34 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('cbd_tower'), roughness: 0.26, metalness: 0.44 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('industrial'), roughness: 0.72, metalness: 0.26 }),
  ];
  const pitchedRoofMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.77, metalness: 0.07 });
  const darkTileRoofMat = new THREE.MeshStandardMaterial({ color: 0x3f464d, roughness: 0.76, metalness: 0.08 });
  const podiumStoneMat = new THREE.MeshStandardMaterial({ color: 0xc2bcb0, roughness: 0.82, metalness: 0.05 });
  const trimDetailMat = new THREE.MeshStandardMaterial({ color: 0xe6e1d6, roughness: 0.80, metalness: 0.08 });
  const acUnitMat = new THREE.MeshStandardMaterial({ color: 0xd9dce0, roughness: 0.56, metalness: 0.32 });
  const solarGlassMat = new THREE.MeshStandardMaterial({ color: 0x22384f, roughness: 0.18, metalness: 0.55 });
  const shopSignMat = new THREE.MeshStandardMaterial({ map: makeShopSignboardAtlas(), roughness: 0.34, metalness: 0.12 });
  const interiorTileMat = new THREE.MeshStandardMaterial({ color: 0xd9d3c6, roughness: 0.72, metalness: 0.05 });
  const counterWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b492e, roughness: 0.74, metalness: 0.05 });

  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const pitchedRoofGeo = createPitchedRoofGeo();

  const chunkMap = new Map();
  for (const b of specs) {
    const ck = `${Math.floor(b.wx / 256)}_${Math.floor(b.wz / 256)}`;
    let list = chunkMap.get(ck);
    if (!list) { list = []; chunkMap.set(ck, list); }
    list.push(b);
    addBox(b.wx, b.wz, b.w, b.d, -0.80, b.h - 0.78, 'building');
    addFloor(b.wx, b.wz, b.w, b.d, b.h - 0.76, 'stone');
  }

  const pushAtlasSignQuad = (arr, cx, cy, cz, sw, sh, yaw, signIdx) => {
    const col = signIdx % 4;
    const row = Math.floor(signIdx / 4);
    const u0 = col * 0.25, u1 = u0 + 0.25;
    const v1 = 1.0 - row * 0.25, v0 = v1 - 0.25;
    const cY = Math.cos(yaw), sY = Math.sin(yaw);
    const xf = (lx, ly, lz) => [cx + lx * cY - lz * sY, cy + ly, cz + lx * sY + lz * cY];
    const p0 = xf(-sw * 0.5, -sh * 0.5, 0), p1 = xf(sw * 0.5, -sh * 0.5, 0);
    const p2 = xf(sw * 0.5, sh * 0.5, 0), p3 = xf(-sw * 0.5, sh * 0.5, 0);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...p0, ...p1, ...p2, ...p0, ...p2, ...p3]), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1]), 2));
    g.computeVertexNormals();
    arr.push(g);
  };

  const chunks = [];
  for (const [ck, list] of chunkMap.entries()) {
    const cg = new THREE.Group();
    cg.name = `danyang_chunk_${ck}`;
    const lod1Group = new THREE.Group();
    const lod0DetailGroup = new THREE.Group();
    cg.add(lod1Group, lod0DetailGroup);

    const byStyle = [[], [], [], [], []];
    const podiumItems = [];
    const pitchedRoofs = [];
    const flatParapetCaps = [];
    const balconyItems = [];
    const acItems = [];
    const solarItems = [];
    const signGeos = [];

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, maxH = 0;

    for (let bi = 0; bi < list.length; bi++) {
      const b = list[bi];
      byStyle[b.styleIdx].push(b);
      if (b.wx - b.w * 0.5 - 2 < minX) minX = b.wx - b.w * 0.5 - 2;
      if (b.wx + b.w * 0.5 + 2 > maxX) maxX = b.wx + b.w * 0.5 + 2;
      if (b.wz - b.d * 0.5 - 2 < minZ) minZ = b.wz - b.d * 0.5 - 2;
      if (b.wz + b.d * 0.5 + 2 > maxZ) maxZ = b.wz + b.d * 0.5 + 2;
      if (b.h + 5 > maxH) maxH = b.h + 5;

      const baseY = -0.78;
      if (b.styleIdx === 0) {
        // Grammar A: Jiangnan Pitched Dark-Tile Roof + Stepped Horse-Head Gables (马头墙) + Ground Arcade Pillars!
        pitchedRoofs.push({ x: b.wx, y: baseY + b.h, z: b.wz, w: b.w + 1.2, h: Math.min(3.6, b.d * 0.24), d: b.d + 1.4, tint: 0x3f464d });
        // Stepped white Horse-Head Gables on E/W ends
        for (const side of [-1, 1]) {
          balconyItems.push({ x: b.wx + side * (b.w * 0.5 + 0.1), y: baseY + b.h + 0.9, z: b.wz, w: 0.48, h: 1.8, d: b.d + 0.5 });
          balconyItems.push({ x: b.wx + side * (b.w * 0.5 + 0.1), y: baseY + b.h + 1.9, z: b.wz, w: 0.48, h: 1.0, d: b.d * 0.58 });
        }
        // Timber shopfront fascia sign on front face
        pushAtlasSignQuad(signGeos, b.wx, baseY + 3.65, b.wz + b.d * 0.5 + 0.22, Math.min(8.5, b.w * 0.58), 1.35, 0, (bi * 3 + 2) % 16);
      } else if (b.styleIdx === 1) {
        // Grammar B: Sunan Multi-Story Apartment — Pitched Roof + Protruding Balconies + AC Units + Rooftop Solar Water Heaters!
        if (bi % 2 === 0) {
          pitchedRoofs.push({ x: b.wx, y: baseY + b.h, z: b.wz, w: b.w + 0.9, h: Math.min(3.2, b.d * 0.18), d: b.d + 1.0, tint: 0x7d4c3b });
        } else {
          flatParapetCaps.push({ x: b.wx, y: baseY + b.h + 0.35, z: b.wz, w: b.w + 0.6, h: 0.7, d: b.d + 0.6 });
          // Stairwell rooftop bulkhead + solar water heater racks!
          podiumItems.push({ x: b.wx, y: baseY + b.h + 1.5, z: b.wz - b.d * 0.15, w: 4.2, h: 2.6, d: 3.8 });
          for (let sx = -1; sx <= 1; sx++) {
            solarItems.push({ x: b.wx + sx * (b.w * 0.26), y: baseY + b.h + 1.15, z: b.wz + b.d * 0.22, w: 2.2, h: 1.25, d: 1.6 });
          }
        }
        // Protruding glazed balconies on south/north facade + external AC outdoor units!
        const floors = Math.min(5, Math.max(2, Math.floor(b.h / 3.4) - 1));
        for (let fl = 1; fl <= floors; fl += 2) {
          const fy = baseY + fl * 3.4 + 1.2;
          balconyItems.push({ x: b.wx - b.w * 0.24, y: fy, z: b.wz + b.d * 0.5 + 0.42, w: b.w * 0.30, h: 1.15, d: 0.85 });
          balconyItems.push({ x: b.wx + b.w * 0.24, y: fy, z: b.wz + b.d * 0.5 + 0.42, w: b.w * 0.30, h: 1.15, d: 0.85 });
          acItems.push({ x: b.wx, y: fy + 0.1, z: b.wz + b.d * 0.5 + 0.25, w: 0.85, h: 0.62, d: 0.42 });
        }
        // Ground-floor neighborhood store signboard
        if (bi % 2 === 0) {
          pushAtlasSignQuad(signGeos, b.wx, baseY + 3.45, b.wz + b.d * 0.5 + 0.22, Math.min(9.2, b.w * 0.55), 1.4, 0, (bi * 5 + 4) % 16);
        }
      } else if (b.styleIdx === 2) {
        // Grammar C: Danyang Optical Commercial — 2F Wide Podium + Illuminated Shop Fascia + Rooftop HVAC!
        podiumItems.push({ x: b.wx, y: baseY + 3.6, z: b.wz, w: b.w + 2.4, h: 7.2, d: b.d + 2.4 });
        podiumItems.push({ x: b.wx, y: baseY + b.h + 1.9, z: b.wz, w: b.w * 0.36, h: 3.0, d: b.d * 0.34 });
        flatParapetCaps.push({ x: b.wx, y: baseY + b.h + 0.4, z: b.wz, w: b.w + 0.8, h: 0.8, d: b.d + 0.8 });
        acItems.push({ x: b.wx + b.w * 0.28, y: baseY + b.h + 1.2, z: b.wz, w: 2.6, h: 1.8, d: 2.2 });
        // Wrap-around front & back illuminated Danyang Optical / Store signboards!
        pushAtlasSignQuad(signGeos, b.wx, baseY + 5.8, b.wz + b.d * 0.5 + 1.32, Math.min(12.5, b.w * 0.68), 1.85, 0, (bi * 2) % 16);
        pushAtlasSignQuad(signGeos, b.wx, baseY + 5.8, b.wz - b.d * 0.5 - 1.32, Math.min(12.5, b.w * 0.68), 1.85, Math.PI, (bi * 2 + 1) % 16);
      } else if (b.styleIdx === 3) {
        // Grammar D: Modern High-Rise CBD Tower — 3F Granite Podium + Vertical Fins + Mechanical Penthouse!
        podiumItems.push({ x: b.wx, y: baseY + 5.4, z: b.wz, w: b.w + 3.6, h: 10.8, d: b.d + 3.6 });
        podiumItems.push({ x: b.wx, y: baseY + b.h + 2.6, z: b.wz, w: b.w * 0.44, h: 4.4, d: b.d * 0.42 });
        flatParapetCaps.push({ x: b.wx, y: baseY + b.h + 0.55, z: b.wz, w: b.w + 0.9, h: 1.1, d: b.d + 0.9 });
        // Vertical architectural crown fins on opposite edges
        for (const side of [-1, 1]) {
          balconyItems.push({ x: b.wx + side * (b.w * 0.5 + 0.25), y: baseY + b.h * 0.55, z: b.wz, w: 0.55, h: b.h * 0.85, d: 1.4 });
        }
        pushAtlasSignQuad(signGeos, b.wx, baseY + 9.2, b.wz + b.d * 0.5 + 1.92, Math.min(14.0, b.w * 0.66), 2.1, 0, (bi * 7 + 12) % 16);
      } else {
        // Grammar E: Industrial Warehouse — Pitched Steel Roof + Loading Canopy!
        pitchedRoofs.push({ x: b.wx, y: baseY + b.h, z: b.wz, w: b.w + 0.8, h: Math.min(3.8, b.d * 0.16), d: b.d + 0.8, tint: 0x3f464d });
        podiumItems.push({ x: b.wx, y: baseY + 4.4, z: b.wz + b.d * 0.5 + 1.8, w: b.w * 0.72, h: 0.45, d: 3.6 });
      }
    }

    const addBoxInstances = (parent, geo, mat, items, useTint = false) => {
      if (!items.length) return;
      const inst = new THREE.InstancedMesh(geo, mat, items.length);
      inst.castShadow = false;
      inst.receiveShadow = true;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        _pos.set(it.x ?? it.wx, it.y ?? (it.h * 0.5 - 0.78), it.z ?? it.wz);
        _quat.identity();
        _scale.set(it.w, it.h, it.d);
        _mat4.compose(_pos, _quat, _scale);
        inst.setMatrixAt(i, _mat4);
        if (useTint && it.tint != null) inst.setColorAt(i, _color.setHex(it.tint));
      }
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.computeBoundingSphere();
      parent.add(inst);
    };

    // LOD1 (visible up to 1650m): main articulated bodies + consolidated podiums/penthouses + tinted pitched roofs (-3 DC/chunk!)
    for (let si = 0; si < 5; si++) addBoxInstances(lod1Group, unitBoxGeo, facadeMats[si], byStyle[si], true);
    addBoxInstances(lod1Group, unitBoxGeo, podiumStoneMat, podiumItems);
    addBoxInstances(lod1Group, pitchedRoofGeo, pitchedRoofMat, pitchedRoofs, true);

    // LOD0 Detail Layer (visible ONLY within 520m & hidden inside campus!): parapets, balconies, gables, AC units, solar heaters & Chinese shop signs!
    addBoxInstances(lod0DetailGroup, unitBoxGeo, darkTileRoofMat, flatParapetCaps);
    addBoxInstances(lod0DetailGroup, unitBoxGeo, trimDetailMat, balconyItems);
    addBoxInstances(lod0DetailGroup, unitBoxGeo, acUnitMat, acItems);
    addBoxInstances(lod0DetailGroup, unitBoxGeo, solarGlassMat, solarItems);
    if (signGeos.length) {
      const mergedSigns = mergeGeometries(signGeos, false);
      signGeos.forEach((g) => g.dispose());
      if (mergedSigns) {
        mergedSigns.computeBoundingSphere();
        lod0DetailGroup.add(new THREE.Mesh(mergedSigns, shopSignMat));
      }
    }

    const center = new THREE.Vector3((minX + maxX) * 0.5, maxH * 0.45, (minZ + maxZ) * 0.5);
    const radius = Math.hypot((maxX - minX) * 0.5, maxH * 0.55, (maxZ - minZ) * 0.5) + 14;
    root.add(cg);
    chunks.push({
      key: ck,
      group: cg,
      lod1Group,
      lod0DetailGroup,
      center,
      radius,
      sphere: new THREE.Sphere(center, radius),
      count: list.length,
    });
  }

  // =========================================================================
  // 18 Walk-In Street-Corner Shops (可步入沿街骑楼底商 — True Open Doorway CQB!)
  // Every shop sits flush along a main sidewalk with an unobstructed 3.8m doorway,
  // tiled interior floor, counter, merchandise racks, upper story & Chinese signboard!
  // =========================================================================
  const WALKIN_SHOP_CANDIDATES = [
    // 新民中路—新民东路南/北侧 (facing road wz = -66.53)
    { id: 'shop_xinmin_1', name: '云阳书局 · 沿街店', x: 642, z: -43.0, faceDir: -1, signIdx: 4 },
    { id: 'shop_xinmin_2', name: '延陵肴肉面馆', x: 742, z: -90.0, faceDir: 1, signIdx: 3 },
    { id: 'shop_xinmin_3', name: '益丰便民药房', x: 985, z: -43.0, faceDir: -1, signIdx: 5 },
    { id: 'shop_xinmin_4', name: '曲阿封缸老酒坊', x: 1320, z: -90.0, faceDir: 1, signIdx: 2 },
    { id: 'shop_xinmin_5', name: '万善文创咖啡馆', x: 1560, z: -43.0, faceDir: -1, signIdx: 13 },
    { id: 'shop_xinmin_6', name: '苏南百货商行', x: 2140, z: -43.0, faceDir: -1, signIdx: 14 },
    // 云阳路沿街 (facing road wx = 378, rotated ±90°)
    { id: 'shop_yunyang_1', name: '练湖生鲜超市', x: 401.5, z: -220, faceDir: -2, signIdx: 6 },
    { id: 'shop_yunyang_2', name: '中国邮政便民站', x: 354.5, z: -520, faceDir: 2, signIdx: 9 },
    { id: 'shop_yunyang_3', name: '江南糕团老店', x: 401.5, z: 320, faceDir: -2, signIdx: 11 },
    // 丹桂路—车站路 & 眼镜城商圈
    { id: 'shop_chezhan_1', name: '丹阳精工眼镜旗舰店', x: 1161.5, z: -920, faceDir: -2, signIdx: 0 },
    { id: 'shop_chezhan_2', name: '视光配镜中心', x: 1118.5, z: -1160, faceDir: 2, signIdx: 1 },
    { id: 'shop_chezhan_3', name: '明眸光学镜片行', x: 1161.5, z: -520, faceDir: -2, signIdx: 12 },
    { id: 'shop_optical_1', name: '新民数码通讯', x: 920, z: -998.5, faceDir: -1, signIdx: 10 },
    // 站前大道 & 老东街 & 东方路 CBD
    { id: 'shop_station_1', name: '丹阳五金机电行', x: 860, z: -1290.0, faceDir: -1, signIdx: 8 },
    { id: 'shop_laodong_1', name: '老东街临河茶社', x: 586, z: 112.0, faceDir: 1, signIdx: 7 },
    { id: 'shop_dongfang_1', name: '金鹰奢尚便利店', x: 2823.5, z: 460, faceDir: 2, signIdx: 6 },
    { id: 'shop_dongfang_2', name: '齐梁工艺石艺馆', x: 2876.5, z: -180, faceDir: -2, signIdx: 15 },
    { id: 'shop_kaifa_1', name: '运河东岸便民超市', x: 1988.5, z: 140, faceDir: -2, signIdx: 14 },
  ];

  const walkInShops = [];
  const shopGroup = new THREE.Group();
  shopGroup.name = 'danyang_walkin_corner_shops';
  const shopWallGeos = [];
  const shopFloorGeos = [];
  const shopCounterGeos = [];
  const shopRoofGeos = [];
  const shopSignGeos = [];

  const pushLocalBox = (arr, cx, cy, cz, w, h, d, lx, ly, lz, yaw) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    g.translate(lx, ly, lz);
    _pos.set(cx, cy, cz);
    _euler.set(0, yaw, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    g.applyMatrix4(_mat4);
    arr.push(g);
  };

  for (const s of WALKIN_SHOP_CANDIDATES) {
    // Determine facing yaw (+Z local = front doorway outward toward street!)
    // faceDir: 1 => faces +Z (south), -1 => faces -Z (north), 2 => faces +X (east), -2 => faces -X (west)
    const yaw = s.faceDir === 1 ? 0 : s.faceDir === -1 ? Math.PI : s.faceDir === 2 ? Math.PI * 0.5 : -Math.PI * 0.5;
    const fx = Math.sin(yaw), fz = Math.cos(yaw); // Local +Z in world space
    const rx = Math.cos(yaw), rz = -Math.sin(yaw); // Local +X in world space
    const y0 = -0.56;
    const sw = 12.0, sd = 10.0, h1 = 4.2, hUpper = 6.8;

    // 1. Walkable 1F Interior Tile Floor + Entrance Apron extending out to sidewalk!
    pushLocalBox(shopFloorGeos, s.x, y0, s.z, sw, 0.24, sd + 2.4, 0, -0.12, 1.0, yaw);
    addFloor(s.x, s.z, Math.abs(rx) > 0.5 ? sw : sd + 2.4, Math.abs(rx) > 0.5 ? sd + 2.4 : sw, y0, 'tile');
    // Also add 2F ceiling/roof floor
    addFloor(s.x, s.z, Math.abs(rx) > 0.5 ? sw : sd, Math.abs(rx) > 0.5 ? sd : sw, y0 + h1 + hUpper, 'stone');

    // 2. 3 Solid Perimeter Walls + 2 Front Side Piers (leaving a 3.8m WIDE OPEN DOORWAY in the center!)
    pushLocalBox(shopWallGeos, s.x, y0, s.z, sw, h1, 0.45, 0, h1 * 0.5, -sd * 0.5 + 0.22, yaw); // Back wall
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 0.45, h1, sd, -sw * 0.5 + 0.22, h1 * 0.5, 0, yaw); // Left wall
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 0.45, h1, sd, sw * 0.5 - 0.22, h1 * 0.5, 0, yaw);  // Right wall
    // Front piers flanking the 3.8m doorway (pier width = (12 - 3.8)/2 = 4.1m)
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 4.0, h1, 0.45, -4.0, h1 * 0.5, sd * 0.5 - 0.22, yaw);
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 4.0, h1, 0.45, 4.0, h1 * 0.5, sd * 0.5 - 0.22, yaw);
    // Upper 2F-3F solid architectural massing above the open 1F shop (starts cleanly at y0 + h1!)
    pushLocalBox(shopWallGeos, s.x, y0, s.z, sw + 0.4, hUpper, sd + 0.4, 0, h1 + hUpper * 0.5, 0, yaw);
    // Crisp dark-tile pitched roof over shop building
    const rg = pitchedRoofGeo.clone();
    rg.scale(sw + 1.0, 2.4, sd + 1.0);
    rg.translate(0, h1 + hUpper, 0);
    _pos.set(s.x, y0, s.z);
    _euler.set(0, yaw, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    rg.applyMatrix4(_mat4);
    shopRoofGeos.push(rg);

    // Interior service counter (near back wall, clear of doorway!) & left/right display shelves
    pushLocalBox(shopCounterGeos, s.x, y0, s.z, 4.6, 1.08, 0.85, 0, 0.54, -2.6, yaw);
    pushLocalBox(shopCounterGeos, s.x, y0, s.z, 0.72, 1.85, 4.2, -4.8, 0.92, -0.4, yaw);
    pushLocalBox(shopCounterGeos, s.x, y0, s.z, 0.72, 1.85, 4.2, 4.8, 0.92, -0.4, yaw);

    // Illuminated Chinese Shopfront Signboard directly over the open 3.8m doorway!
    pushAtlasSignQuad(
      shopSignGeos,
      s.x + fx * (sd * 0.5 + 0.28),
      y0 + h1 + 0.65,
      s.z + fz * (sd * 0.5 + 0.28),
      8.6,
      1.48,
      yaw,
      s.signIdx
    );

    // Exact non-blocking OBB colliders for the 3 walls + 2 front piers + upper floors (ZERO box blocking doorway!)
    const addLocalObb = (lx, lz, bw, bd, lo, hi) => {
      const wx = s.x + lx * rx + lz * fx;
      const wz = s.z + lx * rz + lz * fz;
      const rot90 = Math.abs(rx) < 0.5;
      addBox(wx, wz, rot90 ? bd : bw, rot90 ? bw : bd, lo, hi, 'shop_wall');
    };
    addLocalObb(0, -sd * 0.5 + 0.22, sw, 0.55, y0 - 0.2, y0 + h1);     // Back wall
    addLocalObb(-sw * 0.5 + 0.22, 0, 0.55, sd, y0 - 0.2, y0 + h1);     // Left wall
    addLocalObb(sw * 0.5 - 0.22, 0, 0.55, sd, y0 - 0.2, y0 + h1);      // Right wall
    addLocalObb(-4.0, sd * 0.5 - 0.22, 3.8, 0.55, y0 - 0.2, y0 + h1);  // Front left pier
    addLocalObb(4.0, sd * 0.5 - 0.22, 3.8, 0.55, y0 - 0.2, y0 + h1);   // Front right pier
    addLocalObb(0, -2.6, 4.4, 0.8, y0, y0 + 1.08);                     // Back counter cover
    // Upper stories start at y0 + h1 (clear 4.2m 1F headroom!)
    addLocalObb(0, 0, sw + 0.2, sd + 0.2, y0 + h1, y0 + h1 + hUpper);

    walkInShops.push({
      id: s.id,
      name: s.name,
      x: s.x,
      z: s.z,
      entryX: +(s.x + fx * (sd * 0.5 + 2.4)).toFixed(2),
      entryZ: +(s.z + fz * (sd * 0.5 + 2.4)).toFixed(2),
      interiorX: +(s.x + fx * 0.4).toFixed(2),
      interiorZ: +(s.z + fz * 0.4).toFixed(2),
      floorY: y0,
      yaw,
    });
  }

  if (shopWallGeos.length) {
    const mW = mergeGeometries(shopWallGeos, false); shopWallGeos.forEach((g) => g.dispose());
    const mF = mergeGeometries(shopFloorGeos, false); shopFloorGeos.forEach((g) => g.dispose());
    const mC = mergeGeometries(shopCounterGeos, false); shopCounterGeos.forEach((g) => g.dispose());
    const mR = mergeGeometries(shopRoofGeos, false); shopRoofGeos.forEach((g) => g.dispose());
    const mS = mergeGeometries(shopSignGeos, false); shopSignGeos.forEach((g) => g.dispose());
    if (mW) { const o = new THREE.Mesh(mW, facadeMats[0]); o.receiveShadow = true; shopGroup.add(o); }
    if (mF) { const o = new THREE.Mesh(mF, interiorTileMat); o.receiveShadow = true; shopGroup.add(o); }
    if (mC) { const o = new THREE.Mesh(mC, counterWoodMat); o.receiveShadow = true; shopGroup.add(o); }
    if (mR) { const o = new THREE.Mesh(mR, darkTileRoofMat); o.receiveShadow = true; shopGroup.add(o); }
    if (mS) shopGroup.add(new THREE.Mesh(mS, shopSignMat));
  }
  root.add(shopGroup);

  return {
    root,
    chunks,
    shopGroup,
    walkInShops,
    buildingCount: specs.length + walkInShops.length,
  };
}
