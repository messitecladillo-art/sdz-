import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { registerDynamicOpenZones } from '../CampusCoords.js';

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
 * SDZGTA V8.9 "万家灯火" 5-Grammar Lit-Window Emissive Map (0 extra Draw Calls!)
 * Pixel-aligned to makeGranularFacadeTex(style) so 21:30 night lights up ~50% of residential/commercial rooms organically!
 */
export function makeGranularFacadeEmissiveTex(style) {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 512, 512);

  if (style === 'jiangnan') {
    for (const wy of [74, 214]) {
      for (let col = 0; col < 4; col++) {
        if ((col * 7 + wy) % 5 < 3) {
          const wx = 26 + col * 122;
          ctx.fillStyle = (col + wy) % 2 === 0 ? '#ffd48a' : '#ffb861';
          ctx.fillRect(wx + 2, wy + 2, 62, 72);
          ctx.fillStyle = '#22160e';
          ctx.fillRect(wx + 31, wy, 4, 76);
          ctx.fillRect(wx, wy + 24, 66, 4);
          ctx.fillRect(wx, wy + 50, 66, 4);
        }
      }
    }
    for (let col = 0; col < 4; col++) {
      if (col !== 2) {
        const gx = 20 + col * 124;
        ctx.fillStyle = col % 2 === 0 ? '#ffdda0' : '#ffcb78';
        ctx.fillRect(gx + 4, 380, 78, 84);
      }
    }
  } else if (style === 'sunan') {
    for (let row = 0; row < 6; row++) {
      const y = row * 85;
      for (let col = 0; col < 4; col++) {
        const x = 18 + col * 124;
        if (col === 2) {
          if (row % 2 === 0) {
            ctx.fillStyle = '#e8b86b';
            ctx.fillRect(x + 28, y + 6, 34, 70);
          }
        } else {
          const h = (row * 13 + col * 19 + row * col * 5) % 17;
          if (h < 9) {
            ctx.fillStyle = h === 7 ? '#9ed4ff' : h % 3 === 0 ? '#ffb861' : '#ffd48e';
            ctx.fillRect(x + 4, y + 18, 36, 40);
            if (h !== 4) ctx.fillRect(x + 46, y + 18, 36, 40);
          }
        }
      }
    }
  } else if (style === 'glasses_commercial') {
    for (let row = 0; row < 5; row++) {
      const y = row * 102;
      for (let col = 0; col < 6; col++) {
        const x = 14 + col * 81;
        const isLowerShop = row >= 3;
        const h = (row * 11 + col * 7) % 11;
        if (isLowerShop ? h < 9 : h < 6) {
          ctx.fillStyle = h % 4 === 0 ? '#b8e8ff' : isLowerShop ? '#fff0cc' : '#ffd996';
          ctx.fillRect(x + 5, y + 16, 70, 58);
        }
      }
    }
  } else if (style === 'cbd_tower') {
    for (let row = 0; row < 8; row++) {
      const y = row * 64;
      for (let col = 0; col < 8; col++) {
        const x = col * 64;
        const h = (row * 17 + col * 23 + row * col * 3) % 19;
        if (h < 9) {
          ctx.fillStyle = h % 3 === 0 ? '#e6f2ff' : h % 3 === 1 ? '#ffd48a' : '#ffbf70';
          ctx.fillRect(x + 6, y + 10, 50, 36);
        }
      }
    }
  } else {
    // Industrial warehouse clerestory ribbon sodium lights
    for (let i = 0; i < 8; i++) {
      if ((i * 5 + 2) % 7 < 4) {
        ctx.fillStyle = '#ffcf75';
        ctx.fillRect(29 + i * 58, 96, 48, 48);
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
 * V9.1 Multi-Lobe Organic Layered Botanical Tree Geometries (7-Cluster Detail-2 Platanus / Camphor Crown
 * with Dappled Per-Cluster Vertex-Color Self-Shading + 4-Limb Bark Trunk) —
 * Completely eliminates faceted/lollipop trees while keeping 2 InstancedMeshes total (0 extra DC)!
 */
export function createOrganicTreeGeos() {
  // Tapered bark trunk + 4 natural upward primary fork limbs
  const tParts = [];
  const mainT = new THREE.CylinderGeometry(0.18, 0.36, 3.7, 7).toNonIndexed();
  mainT.translate(0, 1.85, 0);
  tParts.push(mainT);
  const branches = [
    [0.54, 3.35, 0.28, 0.08, 0.14, 1.75, 0.22, 0, -0.56],
    [-0.50, 3.42, -0.24, 0.07, 0.13, 1.65, -0.24, 0, 0.54],
    [0.12, 3.48, -0.50, 0.07, 0.12, 1.55, -0.52, 0, -0.12],
    [-0.16, 3.28, 0.48, 0.07, 0.12, 1.50, 0.48, 0, 0.18],
  ];
  for (const [bx, by, bz, rt, rb, bh, rx, ry, rz] of branches) {
    const bg = new THREE.CylinderGeometry(rt, rb, bh, 5).toNonIndexed();
    bg.rotateX(rx); bg.rotateY(ry); bg.rotateZ(rz);
    bg.translate(bx, by, bz);
    tParts.push(bg);
  }
  const trunkGeo = mergeGeometries(tParts, false);
  tParts.forEach((g) => g.dispose());

  // 7-cluster detail-2 organic asymmetric Platanus/Camphor crown with dappled sunlit-to-shaded vertex colors
  // (Normalized multiplier tint around 0.72..1.0 so instanceColor supplies species hue without double-darkening!)
  const cParts = [];
  const clusters = [
    [0.0, 5.65, 0.0, 2.38, 1.68, 2.28, 0xf2fad8],       // Upper sunlit central dome
    [-0.68, 6.22, -0.45, 1.55, 1.18, 1.48, 0xf8ffe4],   // Sunlit crown apex tuft
    [0.82, 5.95, 0.58, 1.48, 1.12, 1.44, 0xeaf4d2],     // East sunlit shoulder
    [1.62, 4.62, 0.78, 1.82, 1.28, 1.72, 0xc8deae],     // Southeast mid bough
    [-1.58, 4.74, 0.46, 1.92, 1.34, 1.76, 0xc2d8a8],    // West mid bough
    [0.48, 4.46, -1.52, 1.78, 1.24, 1.70, 0xb0c898],    // North cool bough
    [-0.36, 4.02, 0.92, 1.64, 1.05, 1.54, 0x8ea67c],    // Lower shaded under-bough
  ];
  for (const [cx, cy, cz, sx, sy, sz, vHex] of clusters) {
    const rawCg = new THREE.IcosahedronGeometry(1.0, 2);
    const cg = rawCg.index ? rawCg.toNonIndexed() : rawCg;
    const p = cg.attributes.position;
    const colArr = new Float32Array(p.count * 3);
    _color.setHex(vHex);
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
      const bump = 1.0 + 0.13 * Math.sin(vx * 4.7 + vz * 3.9) * Math.cos(vy * 4.1);
      p.setXYZ(i, vx * sx * bump + cx, vy * sy * bump + cy, vz * sz * bump + cz);
      // Subtle vertical AO gradient inside each lobe (brighter top, darker underside)
      const ao = 0.84 + 0.20 * THREE.MathUtils.clamp(vy * 0.5 + 0.5, 0, 1);
      colArr[i * 3] = Math.min(1.0, _color.r * ao);
      colArr[i * 3 + 1] = Math.min(1.0, _color.g * ao);
      colArr[i * 3 + 2] = Math.min(1.0, _color.b * ao);
    }
    cg.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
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

function makeShopAwningTex() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#9c2d23' : '#f2ead8';
    ctx.fillRect(i * 32, 0, 32, 128);
  }
  ctx.fillStyle = 'rgba(20,16,12,0.22)';
  ctx.fillRect(0, 108, 256, 20);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * SDZGTA V8.6 — 丹阳全城 256m×256m 二级 LOD 复合建筑群 + 苏南小区院落微环境 + 24 处双层可步入沿街 CQB 底商生成器
 * 每栋建筑均由多部件组合而成（裙房/主楼退台 + 坡顶青瓦/马头墙/电梯机房/太阳能热水器 + LOD0 小区围墙/蓝顶电动车棚/凸阳台/空调外机/商铺招牌），
 * 全 24 处沿街底商均配敞开门洞、条纹遮阳棚、1F 货架桌椅、室内实走楼梯与 2F 临街狙击露台（1.14m 栏杆完美触发架枪稳镜）！
 */
export function buildDanyangGranularBuildings(specs, helpers) {
  const { addBox, addFloor, addStairRamp, isParcelClear } = helpers;
  const root = new THREE.Group();
  root.name = 'SDZ_Danyang_CompoundBuildings_V91';
  const checkParcelRect = (cx, cz, w, d) => {
    if (!isParcelClear) return true;
    const hx = w * 0.48, hz = d * 0.48;
    return (
      isParcelClear(cx, cz) &&
      isParcelClear(cx - hx, cz - hz) &&
      isParcelClear(cx + hx, cz - hz) &&
      isParcelClear(cx - hx, cz + hz) &&
      isParcelClear(cx + hx, cz + hz)
    );
  };
  let courtyardCount = 0;

  const facadeMats = [
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('jiangnan'), emissive: new THREE.Color(0xffffff), emissiveMap: makeGranularFacadeEmissiveTex('jiangnan'), emissiveIntensity: 0.12, roughness: 0.88, metalness: 0.04 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('sunan'), emissive: new THREE.Color(0xffffff), emissiveMap: makeGranularFacadeEmissiveTex('sunan'), emissiveIntensity: 0.12, roughness: 0.84, metalness: 0.06 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('glasses_commercial'), emissive: new THREE.Color(0xffffff), emissiveMap: makeGranularFacadeEmissiveTex('glasses_commercial'), emissiveIntensity: 0.12, roughness: 0.36, metalness: 0.34 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('cbd_tower'), emissive: new THREE.Color(0xffffff), emissiveMap: makeGranularFacadeEmissiveTex('cbd_tower'), emissiveIntensity: 0.12, roughness: 0.26, metalness: 0.44 }),
    new THREE.MeshStandardMaterial({ map: makeGranularFacadeTex('industrial'), emissive: new THREE.Color(0xffffff), emissiveMap: makeGranularFacadeEmissiveTex('industrial'), emissiveIntensity: 0.12, roughness: 0.72, metalness: 0.26 }),
  ];
  const pitchedRoofMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.77, metalness: 0.07 });
  const darkTileRoofMat = new THREE.MeshStandardMaterial({ color: 0x3f464d, roughness: 0.76, metalness: 0.08 });
  const podiumStoneMat = new THREE.MeshStandardMaterial({ color: 0xc2bcb0, roughness: 0.82, metalness: 0.05 });
  const trimDetailMat = new THREE.MeshStandardMaterial({ color: 0xe6e1d6, roughness: 0.80, metalness: 0.08 });
  const acUnitMat = new THREE.MeshStandardMaterial({ color: 0xd9dce0, roughness: 0.56, metalness: 0.32 });
  const solarGlassMat = new THREE.MeshStandardMaterial({ color: 0x224668, roughness: 0.18, metalness: 0.52 });
  const courtyardLawnMat = new THREE.MeshStandardMaterial({ color: 0x4f6d41, roughness: 0.92, metalness: 0.0 });
  const shopSignAtlas = makeShopSignboardAtlas();
  const shopSignMat = new THREE.MeshStandardMaterial({
    map: shopSignAtlas,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: shopSignAtlas,
    emissiveIntensity: 0.22,
    roughness: 0.34,
    metalness: 0.12,
  });
  const awningMat = new THREE.MeshStandardMaterial({ map: makeShopAwningTex(), roughness: 0.78, metalness: 0.04 });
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
    const courtyardLawnItems = [];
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
        // Grammar A: Jiangnan Pitched Dark-Tile Roof + Stepped Horse-Head Gables (马头墙) + Bluestone Patio & Garden Walls!
        pitchedRoofs.push({ x: b.wx, y: baseY + b.h, z: b.wz, w: b.w + 1.2, h: Math.min(3.6, b.d * 0.24), d: b.d + 1.4, tint: 0x3f464d });
        // Stepped white Horse-Head Gables on E/W ends
        for (const side of [-1, 1]) {
          balconyItems.push({ x: b.wx + side * (b.w * 0.5 + 0.1), y: baseY + b.h + 0.9, z: b.wz, w: 0.48, h: 1.8, d: b.d + 0.5 });
          balconyItems.push({ x: b.wx + side * (b.w * 0.5 + 0.1), y: baseY + b.h + 1.9, z: b.wz, w: 0.48, h: 1.0, d: b.d * 0.58 });
        }
        // Timber shopfront fascia sign on front face
        pushAtlasSignQuad(signGeos, b.wx, baseY + 3.65, b.wz + b.d * 0.5 + 0.22, Math.min(8.5, b.w * 0.58), 1.35, 0, (bi * 3 + 2) % 16);
        // V9.1 Jiangnan Bluestone Rear Patio + Whitewashed Garden Walls + Pocket Bamboo Lawn (0 extra DC!)
        const patioW = b.w + 9.0, patioD = 10.5;
        const rearZ = b.wz - b.d * 0.5 - patioD * 0.5;
        if (checkParcelRect(b.wx, rearZ, patioW, patioD)) {
          podiumItems.push({ x: b.wx, y: baseY + 0.035, z: rearZ, w: patioW, h: 0.06, d: patioD });
          flatParapetCaps.push({ x: b.wx, y: baseY + 0.052, z: rearZ, w: 4.8, h: 0.06, d: patioD });
          courtyardLawnItems.push({ x: b.wx - patioW * 0.28, y: baseY + 0.075, z: rearZ - 0.8, w: patioW * 0.34, h: 0.08, d: patioD * 0.56 });
          courtyardLawnItems.push({ x: b.wx + patioW * 0.28, y: baseY + 0.075, z: rearZ - 0.8, w: patioW * 0.34, h: 0.08, d: patioD * 0.56 });
          const gw = Math.max(2.2, (patioW - 5.6) * 0.5);
          balconyItems.push({ x: b.wx - (2.8 + gw * 0.5), y: baseY + 0.72, z: rearZ - patioD * 0.5, w: gw, h: 1.44, d: 0.28 });
          balconyItems.push({ x: b.wx + (2.8 + gw * 0.5), y: baseY + 0.72, z: rearZ - patioD * 0.5, w: gw, h: 1.44, d: 0.28 });
          balconyItems.push({ x: b.wx - patioW * 0.5, y: baseY + 0.72, z: rearZ, w: 0.28, h: 1.44, d: patioD });
          balconyItems.push({ x: b.wx + patioW * 0.5, y: baseY + 0.72, z: rearZ, w: 0.28, h: 1.44, d: patioD });
          courtyardCount++;
        }
        const frontApronZ = b.wz + b.d * 0.5 + 4.4;
        if (checkParcelRect(b.wx, frontApronZ, b.w + 8.0, 8.2)) {
          podiumItems.push({ x: b.wx, y: baseY + 0.03, z: frontApronZ, w: b.w + 8.0, h: 0.055, d: 8.2 });
        }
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
        // V9.1 Full Sunan Residential Superblock Compound (paved driveway/parking apron + front & rear greenbelts + 4-sided low perimeter walls with wide 7.6m open front/rear gates + dual blue e-bike sheds — 0 extra DC!)
        const compW = b.w + 15.0;
        const frontD = 12.6, rearD = 10.6;
        const frontCenterZ = b.wz + b.d * 0.5 + frontD * 0.5;
        const rearCenterZ = b.wz - b.d * 0.5 - rearD * 0.5;
        const frontOk = checkParcelRect(b.wx, frontCenterZ, compW, frontD);
        const rearOk = checkParcelRect(b.wx, rearCenterZ, compW, rearD);
        if (frontOk) {
          // Paved residential courtyard driveway & parking apron (stone border + dark-slate asphalt entry & parking lane = 0 extra DC!)
          podiumItems.push({ x: b.wx, y: baseY + 0.035, z: frontCenterZ, w: compW, h: 0.06, d: frontD });
          flatParapetCaps.push({ x: b.wx, y: baseY + 0.052, z: frontCenterZ, w: 6.8, h: 0.06, d: frontD });
          flatParapetCaps.push({ x: b.wx, y: baseY + 0.050, z: b.wz + b.d * 0.5 + 2.4, w: compW - 3.2, h: 0.058, d: 3.6 });
          // Split front greenbelts flanking central 7.6m open vehicle entry
          const lawnW = Math.max(3.4, (compW - 9.4) * 0.5);
          courtyardLawnItems.push({ x: b.wx - (4.4 + lawnW * 0.5), y: baseY + 0.078, z: frontCenterZ - 0.6, w: lawnW, h: 0.08, d: frontD * 0.68 });
          courtyardLawnItems.push({ x: b.wx + (4.4 + lawnW * 0.5), y: baseY + 0.078, z: frontCenterZ - 0.6, w: lawnW, h: 0.08, d: frontD * 0.68 });
          // Low front perimeter walls + gate piers leaving wide 7.6m open vehicle gate
          const sideW = Math.max(2.6, (compW - 7.6) * 0.5);
          const fWallZ = b.wz + b.d * 0.5 + frontD;
          balconyItems.push({ x: b.wx - (3.8 + sideW * 0.5), y: baseY + 0.66, z: fWallZ, w: sideW, h: 1.32, d: 0.28 });
          balconyItems.push({ x: b.wx + (3.8 + sideW * 0.5), y: baseY + 0.66, z: fWallZ, w: sideW, h: 1.32, d: 0.28 });
          balconyItems.push({ x: b.wx - 3.85, y: baseY + 0.98, z: fWallZ, w: 0.56, h: 1.96, d: 0.56 });
          balconyItems.push({ x: b.wx + 3.85, y: baseY + 0.98, z: fWallZ, w: 0.56, h: 1.96, d: 0.56 });
          // Side compound walls framing front yard
          balconyItems.push({ x: b.wx - compW * 0.5, y: baseY + 0.64, z: frontCenterZ, w: 0.28, h: 1.28, d: frontD });
          balconyItems.push({ x: b.wx + compW * 0.5, y: baseY + 0.64, z: frontCenterZ, w: 0.28, h: 1.28, d: frontD });
          courtyardCount++;
        } else if (checkParcelRect(b.wx, b.wz + b.d * 0.5 + 4.4, b.w * 0.92, 7.6)) {
          courtyardLawnItems.push({ x: b.wx, y: baseY + 0.04, z: b.wz + b.d * 0.5 + 4.4, w: b.w * 0.86, h: 0.08, d: 6.4 });
          courtyardCount++;
        }
        if (rearOk) {
          podiumItems.push({ x: b.wx, y: baseY + 0.035, z: rearCenterZ, w: compW, h: 0.06, d: rearD });
          flatParapetCaps.push({ x: b.wx, y: baseY + 0.050, z: rearCenterZ, w: 6.4, h: 0.058, d: rearD });
          const rLawnW = Math.max(3.2, (compW - 8.6) * 0.5);
          courtyardLawnItems.push({ x: b.wx - (4.0 + rLawnW * 0.5), y: baseY + 0.078, z: rearCenterZ + 0.5, w: rLawnW, h: 0.08, d: rearD * 0.66 });
          courtyardLawnItems.push({ x: b.wx + (4.0 + rLawnW * 0.5), y: baseY + 0.078, z: rearCenterZ + 0.5, w: rLawnW, h: 0.08, d: rearD * 0.66 });
          const rWallZ = b.wz - b.d * 0.5 - rearD;
          const rSideW = Math.max(2.6, (compW - 7.6) * 0.5);
          balconyItems.push({ x: b.wx - (3.8 + rSideW * 0.5), y: baseY + 0.64, z: rWallZ, w: rSideW, h: 1.28, d: 0.28 });
          balconyItems.push({ x: b.wx + (3.8 + rSideW * 0.5), y: baseY + 0.64, z: rWallZ, w: rSideW, h: 1.28, d: 0.28 });
          balconyItems.push({ x: b.wx - compW * 0.5, y: baseY + 0.64, z: rearCenterZ, w: 0.28, h: 1.28, d: rearD });
          balconyItems.push({ x: b.wx + compW * 0.5, y: baseY + 0.64, z: rearCenterZ, w: 0.28, h: 1.28, d: rearD });
        }
        // Dual blue polycarbonate e-bike / bicycle parking sheds tucked cleanly inside clear side setbacks
        for (const side of (bi % 2 === 0 ? [1, -1] : [1])) {
          const shedX = b.wx + side * (b.w * 0.5 + 3.6);
          const shedZ = b.wz + b.d * 0.12;
          if (!checkParcelRect(shedX, shedZ, 4.6, 8.8)) continue;
          solarItems.push({ x: shedX, y: baseY + 2.35, z: shedZ, w: 4.4, h: 0.16, d: 8.6 });
          balconyItems.push({ x: shedX - 1.9, y: baseY + 1.15, z: shedZ - 3.8, w: 0.16, h: 2.3, d: 0.16 });
          balconyItems.push({ x: shedX + 1.9, y: baseY + 1.15, z: shedZ - 3.8, w: 0.16, h: 2.3, d: 0.16 });
          balconyItems.push({ x: shedX - 1.9, y: baseY + 1.15, z: shedZ + 3.8, w: 0.16, h: 2.3, d: 0.16 });
          balconyItems.push({ x: shedX + 1.9, y: baseY + 1.15, z: shedZ + 3.8, w: 0.16, h: 2.3, d: 0.16 });
        }
      } else if (b.styleIdx === 2) {
        // Grammar C: Danyang Optical Commercial — 2F Wide Podium + Illuminated Shop Fascia + Granite Forecourt Plaza & Planters!
        podiumItems.push({ x: b.wx, y: baseY + 3.6, z: b.wz, w: b.w + 2.4, h: 7.2, d: b.d + 2.4 });
        podiumItems.push({ x: b.wx, y: baseY + b.h + 1.9, z: b.wz, w: b.w * 0.36, h: 3.0, d: b.d * 0.34 });
        flatParapetCaps.push({ x: b.wx, y: baseY + b.h + 0.4, z: b.wz, w: b.w + 0.8, h: 0.8, d: b.d + 0.8 });
        acItems.push({ x: b.wx + b.w * 0.28, y: baseY + b.h + 1.2, z: b.wz, w: 2.6, h: 1.8, d: 2.2 });
        // Wrap-around front & back illuminated Danyang Optical / Store signboards!
        pushAtlasSignQuad(signGeos, b.wx, baseY + 5.8, b.wz + b.d * 0.5 + 1.32, Math.min(12.5, b.w * 0.68), 1.85, 0, (bi * 2) % 16);
        pushAtlasSignQuad(signGeos, b.wx, baseY + 5.8, b.wz - b.d * 0.5 - 1.32, Math.min(12.5, b.w * 0.68), 1.85, Math.PI, (bi * 2 + 1) % 16);
        // V9.1 Commercial Granite Forecourt + Symmetrical Landscaped Planter Beds (0 extra DC!)
        const plazaW = b.w + 13.0, plazaD = 11.8;
        const plazaZ = b.wz + b.d * 0.5 + 1.2 + plazaD * 0.5;
        if (checkParcelRect(b.wx, plazaZ, plazaW, plazaD)) {
          podiumItems.push({ x: b.wx, y: baseY + 0.04, z: plazaZ, w: plazaW, h: 0.07, d: plazaD });
          flatParapetCaps.push({ x: b.wx, y: baseY + 0.058, z: plazaZ + 2.8, w: plazaW - 2.4, h: 0.065, d: 4.2 });
          for (const sx of [-1, 1]) {
            const px = b.wx + sx * (b.w * 0.36 + 2.4);
            courtyardLawnItems.push({ x: px, y: baseY + 0.34, z: plazaZ + 1.4, w: 6.2, h: 0.28, d: 3.4 });
            balconyItems.push({ x: px, y: baseY + 0.22, z: plazaZ + 1.4, w: 6.6, h: 0.44, d: 3.8 });
          }
          courtyardCount++;
        }
      } else if (b.styleIdx === 3) {
        // Grammar D: Modern High-Rise CBD Tower — 3F Granite Podium + Vertical Fins + Mechanical Penthouse + Plaza Planters!
        podiumItems.push({ x: b.wx, y: baseY + 5.4, z: b.wz, w: b.w + 3.6, h: 10.8, d: b.d + 3.6 });
        podiumItems.push({ x: b.wx, y: baseY + b.h + 2.6, z: b.wz, w: b.w * 0.44, h: 4.4, d: b.d * 0.42 });
        flatParapetCaps.push({ x: b.wx, y: baseY + b.h + 0.55, z: b.wz, w: b.w + 0.9, h: 1.1, d: b.d + 0.9 });
        // Vertical architectural crown fins on opposite edges
        for (const side of [-1, 1]) {
          balconyItems.push({ x: b.wx + side * (b.w * 0.5 + 0.25), y: baseY + b.h * 0.55, z: b.wz, w: 0.55, h: b.h * 0.85, d: 1.4 });
        }
        pushAtlasSignQuad(signGeos, b.wx, baseY + 9.2, b.wz + b.d * 0.5 + 1.92, Math.min(14.0, b.w * 0.66), 2.1, 0, (bi * 7 + 12) % 16);
        // V9.1 Modern CBD Granite Pedestrian Forecourt + Raised Landscaped Hedge Planters
        const cbdW = b.w + 15.0, cbdD = 12.2;
        const cbdZ = b.wz + b.d * 0.5 + 1.8 + cbdD * 0.5;
        if (checkParcelRect(b.wx, cbdZ, cbdW, cbdD)) {
          podiumItems.push({ x: b.wx, y: baseY + 0.045, z: cbdZ, w: cbdW, h: 0.08, d: cbdD });
          flatParapetCaps.push({ x: b.wx, y: baseY + 0.058, z: cbdZ + 2.8, w: cbdW - 2.4, h: 0.065, d: 4.2 });
          for (const sx of [-1, 1]) {
            const px = b.wx + sx * (b.w * 0.38 + 2.6);
            courtyardLawnItems.push({ x: px, y: baseY + 0.36, z: cbdZ + 1.2, w: 7.2, h: 0.30, d: 3.8 });
            balconyItems.push({ x: px, y: baseY + 0.24, z: cbdZ + 1.2, w: 7.6, h: 0.48, d: 4.2 });
          }
          courtyardCount++;
        }
      } else {
        // Grammar E: Industrial Warehouse — Pitched Steel Roof + Loading Canopy + Logistics Concrete Apron!
        pitchedRoofs.push({ x: b.wx, y: baseY + b.h, z: b.wz, w: b.w + 0.8, h: Math.min(3.8, b.d * 0.16), d: b.d + 0.8, tint: 0x3f464d });
        podiumItems.push({ x: b.wx, y: baseY + 4.4, z: b.wz + b.d * 0.5 + 1.8, w: b.w * 0.72, h: 0.45, d: 3.6 });
        const apronW = b.w + 12.0, apronD = 12.5;
        const apronZ = b.wz + b.d * 0.5 + apronD * 0.5;
        if (checkParcelRect(b.wx, apronZ, apronW, apronD)) {
          podiumItems.push({ x: b.wx, y: baseY + 0.035, z: apronZ, w: apronW, h: 0.06, d: apronD });
          flatParapetCaps.push({ x: b.wx, y: baseY + 0.050, z: apronZ, w: 8.8, h: 0.06, d: apronD });
          const gateGap = 10.0;
          const fw = Math.max(2.5, (apronW - gateGap) * 0.5);
          const fz = b.wz + b.d * 0.5 + apronD;
          balconyItems.push({ x: b.wx - (gateGap * 0.5 + fw * 0.5), y: baseY + 0.75, z: fz, w: fw, h: 1.5, d: 0.28 });
          balconyItems.push({ x: b.wx + (gateGap * 0.5 + fw * 0.5), y: baseY + 0.75, z: fz, w: fw, h: 1.5, d: 0.28 });
          courtyardLawnItems.push({ x: b.wx - apronW * 0.42, y: baseY + 0.075, z: apronZ - 1.5, w: 5.2, h: 0.08, d: 6.4 });
          courtyardCount++;
        }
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

    // LOD0 Detail Layer (visible ONLY within 520m & hidden inside campus!): parapets, balconies, courtyards, e-bike sheds, AC units, solar heaters & Chinese shop signs!
    addBoxInstances(lod0DetailGroup, unitBoxGeo, darkTileRoofMat, flatParapetCaps);
    addBoxInstances(lod0DetailGroup, unitBoxGeo, trimDetailMat, balconyItems);
    addBoxInstances(lod0DetailGroup, unitBoxGeo, acUnitMat, acItems);
    addBoxInstances(lod0DetailGroup, unitBoxGeo, solarGlassMat, solarItems);
    addBoxInstances(lod0DetailGroup, unitBoxGeo, courtyardLawnMat, courtyardLawnItems);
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
  // V8.6: 24 Two-Story Walkable CQB Street-Corner Shops (1F Storefront + Awning + Walkable Interior Stairs + 2F Street-Overlook Sniper Balcony!)
  // Every shop has an unobstructed 4.2m 1F doorway, interior furniture, walkable wooden stairs up to +3.24m 2F,
  // and a cantilevered 2F balcony with a 1.14m balustrade that triggers tactical rifle cover-bracing!
  // =========================================================================
  const WALKIN_SHOP_CANDIDATES = [
    // 新民中路—新民东路南/北侧 (facing road wz = -66.53)
    { id: 'shop_xinmin_1', name: '云阳书局 · 沿街双层店', x: 642, z: -43.0, faceDir: -1, signIdx: 4 },
    { id: 'shop_xinmin_2', name: '延陵肴肉面馆 · 二楼雅座', x: 742, z: -90.0, faceDir: 1, signIdx: 3 },
    { id: 'shop_xinmin_3', name: '益丰便民药房', x: 985, z: -43.0, faceDir: -1, signIdx: 5 },
    { id: 'shop_xinmin_4', name: '曲阿封缸老酒坊', x: 1320, z: -90.0, faceDir: 1, signIdx: 2 },
    { id: 'shop_xinmin_5', name: '万善文创咖啡馆', x: 1560, z: -43.0, faceDir: -1, signIdx: 13 },
    { id: 'shop_xinmin_6', name: '苏南百货商行', x: 2140, z: -43.0, faceDir: -1, signIdx: 14 },
    // 云阳路沿街 (facing road wx = 378, rotated ±90°)
    { id: 'shop_yunyang_1', name: '练湖生鲜超市', x: 401.5, z: -220, faceDir: -2, signIdx: 6 },
    { id: 'shop_yunyang_2', name: '中国邮政便民站', x: 354.5, z: -520, faceDir: 2, signIdx: 9 },
    { id: 'shop_yunyang_3', name: '江南糕团老店', x: 401.5, z: 320, faceDir: -2, signIdx: 11 },
    { id: 'shop_danfeng_1', name: '丹凤便民大药房', x: 354.5, z: -310, faceDir: 2, signIdx: 5 },
    // 丹桂路—车站路 & 眼镜城商圈
    { id: 'shop_chezhan_1', name: '丹阳精工眼镜旗舰店', x: 1161.5, z: -920, faceDir: -2, signIdx: 0 },
    { id: 'shop_chezhan_2', name: '视光配镜中心', x: 1118.5, z: -1160, faceDir: 2, signIdx: 1 },
    { id: 'shop_chezhan_3', name: '明眸光学镜片行', x: 1161.5, z: -520, faceDir: -2, signIdx: 12 },
    { id: 'shop_optical_1', name: '新民数码通讯', x: 920, z: -998.5, faceDir: -1, signIdx: 10 },
    // 站前大道 & 老东街 & 万善路 & 东方路 CBD & 练湖西线
    { id: 'shop_station_1', name: '丹阳五金机电行', x: 860, z: -1290.0, faceDir: -1, signIdx: 8 },
    { id: 'shop_station_2', name: '高铁站前延陵面馆', x: 960, z: -1290.0, faceDir: -1, signIdx: 3 },
    { id: 'shop_laodong_1', name: '老东街临河茶社', x: 646, z: 112.0, faceDir: 1, signIdx: 7 },
    { id: 'shop_wanshan_1', name: '万善茶韵古玩阁', x: 1682, z: 36.0, faceDir: -2, signIdx: 7 },
    { id: 'shop_dongfang_1', name: '金鹰奢尚便利店', x: 2823.5, z: 460, faceDir: 2, signIdx: 6 },
    { id: 'shop_dongfang_2', name: '齐梁工艺石艺馆', x: 2876.5, z: -180, faceDir: -2, signIdx: 15 },
    { id: 'shop_goldeneagle_2', name: '金鹰南岸精品眼镜', x: 2640, z: 718.0, faceDir: 1, signIdx: 0 },
    { id: 'shop_qiliang_2', name: '齐梁文化古籍书店', x: 2580, z: -298.0, faceDir: -1, signIdx: 4 },
    { id: 'shop_kaifa_1', name: '运河东岸便民超市', x: 1988.5, z: 140, faceDir: -2, signIdx: 14 },
    { id: 'shop_lianhu_1', name: '练湖湿地观景咖啡', x: -520, z: -1636.5, faceDir: 1, signIdx: 13 },
  ];

  const walkInShops = [];
  const shopOpenZones = [];
  const shopGroup = new THREE.Group();
  shopGroup.name = 'danyang_walkin_corner_shops';
  const shopWallGeos = [];
  const shopFloorGeos = [];
  const shopCounterGeos = [];
  const shopDecorGeos = [];
  const shopRoofGeos = [];
  const shopSignGeos = [];
  const shopAwningGeos = [];
  const shopLampSpots = [];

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

  const pushDecorBox = (cx, cy, cz, w, h, d, lx, ly, lz, yaw, hex) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    if (g.attributes.uv) g.deleteAttribute('uv');
    g.translate(lx, ly, lz);
    _pos.set(cx, cy, cz);
    _euler.set(0, yaw, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    g.applyMatrix4(_mat4);
    const cnt = g.attributes.position.count;
    const cols = new Float32Array(cnt * 3);
    _color.setHex(hex);
    for (let i = 0; i < cnt; i++) {
      cols[i * 3] = _color.r;
      cols[i * 3 + 1] = _color.g;
      cols[i * 3 + 2] = _color.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    shopDecorGeos.push(g);
  };

  const shopArchetypeForSign = (signIdx) => {
    if (signIdx === 0 || signIdx === 1 || signIdx === 12) return 'optical';
    if (signIdx === 2 || signIdx === 3 || signIdx === 7 || signIdx === 11 || signIdx === 13) return 'noodle_tea';
    if (signIdx === 5 || signIdx === 6 || signIdx === 14) return 'pharmacy_market';
    return 'books_craft';
  };

  for (let shopIdx = 0; shopIdx < WALKIN_SHOP_CANDIDATES.length; shopIdx++) {
    const s = WALKIN_SHOP_CANDIDATES[shopIdx];
    const archetype = shopArchetypeForSign(s.signIdx);
    // Determine facing yaw (+Z local = front doorway outward toward street!)
    // faceDir: 1 => faces +Z (south), -1 => faces -Z (north), 2 => faces +X (east), -2 => faces -X (west)
    const yaw = s.faceDir === 1 ? 0 : s.faceDir === -1 ? Math.PI : s.faceDir === 2 ? Math.PI * 0.5 : -Math.PI * 0.5;
    const fx = Math.sin(yaw), fz = Math.cos(yaw); // Local +Z in world space
    const rx = Math.cos(yaw), rz = -Math.sin(yaw); // Local +X in world space
    const rot90 = Math.abs(rx) < 0.5;
    const y0 = -0.56;
    const sw = 12.6, sd = 10.6, h1 = 3.80, h2 = 3.60;
    const y2 = y0 + h1;       // +3.24m walkable 2F floor & street-overlook sniper balcony!
    const yRoof = y2 + h2;    // +6.84m roof eave

    const toWorldXZ = (lx, lz) => [s.x + lx * rx + lz * fx, s.z + lx * rz + lz * fz];
    const addLocalFloor = (lx, lz, bw, bd, y, role = 'tile') => {
      const [wx, wz] = toWorldXZ(lx, lz);
      addFloor(wx, wz, rot90 ? bd : bw, rot90 ? bw : bd, y, role);
    };
    const addLocalObb = (lx, lz, bw, bd, lo, hi, kind = 'shop_wall') => {
      const [wx, wz] = toWorldXZ(lx, lz);
      addBox(wx, wz, rot90 ? bd : bw, rot90 ? bw : bd, lo, hi, kind);
    };

    // 1. Walkable 1F Interior Tile Floor + Entrance Apron extending out to sidewalk!
    pushLocalBox(shopFloorGeos, s.x, y0, s.z, sw, 0.24, sd + 2.6, 0, -0.12, 0.9, yaw);
    addLocalFloor(0, 0.9, sw, sd + 2.6, y0, 'tile');

    // 2. Walkable 2F Slabs cleanly framing the right-hand stairwell opening (lx: +3.5..+6.1, lz: -2.6..+2.65)!
    // 2a. Main 2F Room + Full +1.5m Cantilevered Street-Overlook Sniper Balcony (lx: -6.3..+3.5, lz: -5.3..+6.8)
    pushLocalBox(shopFloorGeos, s.x, y2, s.z, 9.8, 0.22, 12.1, -1.4, -0.11, 0.75, yaw);
    addLocalFloor(-1.4, 0.75, 9.8, 12.1, y2, 'wood');
    // 2b. Rear-Right 2F Stair Top Landing (lx: +3.5..+6.3, lz: -5.3..-2.60)
    pushLocalBox(shopFloorGeos, s.x, y2, s.z, 2.8, 0.22, 2.70, 4.9, -0.11, -3.95, yaw);
    addLocalFloor(4.9, -3.95, 2.8, 2.70, y2, 'wood');
    // 2c. Front-Right 2F Corner & Full-Width Right Balcony Slab (lx: +3.5..+6.3, lz: +2.65..+6.8; 3.58m headroom over 1F stair foot!)
    pushLocalBox(shopFloorGeos, s.x, y2, s.z, 2.8, 0.22, 4.15, 4.9, -0.11, 4.725, yaw);
    addLocalFloor(4.9, 4.725, 2.8, 4.15, y2, 'wood');
    // Roof floor slab
    pushLocalBox(shopFloorGeos, s.x, yRoof, s.z, sw + 0.2, 0.22, sd + 0.2, 0, -0.11, 0, yaw);
    addLocalFloor(0, 0, sw, sd, yRoof, 'stone');

    // 3. Walkable Right-Side Interior Staircase (12 visual stepped wooden treads + smooth slopedTris stair ramp!)
    const stairSteps = 12;
    for (let st = 0; st < stairSteps; st++) {
      const t = (st + 0.5) / stairSteps;
      const stepLz = 2.6 - t * 5.2;
      const stepH = (st + 1) * (h1 / stairSteps);
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 2.3, 0.24, 0.48, 4.75, stepH - 0.12, stepLz, yaw);
    }
    // Inner stair stringer guard rail (lx = +3.52) on 1F + 1.10m 2F stairwell safety balustrades (left & front edges of opening!)
    pushLocalBox(shopCounterGeos, s.x, y0, s.z, 0.14, 1.10, 5.2, 3.52, 0.55, 0.0, yaw);
    pushLocalBox(shopCounterGeos, s.x, y2, s.z, 0.16, 1.10, 5.20, 3.46, 0.55, 0.05, yaw);
    pushLocalBox(shopCounterGeos, s.x, y2, s.z, 2.68, 1.10, 0.16, 4.76, 0.55, 2.62, yaw);
    if (addStairRamp) {
      addStairRamp(s.x, s.z, 3.55, 6.05, 2.65, y0, -2.65, y2, yaw);
    }

    // 4. V8.7 1F Perimeter Walls + Framed Open Storefront Display Windows (flanking 4.2m central doorway!) + Smooth Interior Plaster Liners
    pushLocalBox(shopWallGeos, s.x, y0, s.z, sw, h1 + h2, 0.45, 0, (h1 + h2) * 0.5, -sd * 0.5 + 0.22, yaw); // Full 2-story back wall
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 0.45, h1 + h2, sd, -sw * 0.5 + 0.22, (h1 + h2) * 0.5, 0, yaw); // Full 2-story left wall
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 0.45, h1 + h2, sd, sw * 0.5 - 0.22, (h1 + h2) * 0.5, 0, yaw);  // Full 2-story right wall
    // Thin smooth plaster interior liners (merged into shopFloorGeos = 0 extra DC, hides exterior window texture inside rooms!)
    pushLocalBox(shopFloorGeos, s.x, y0, s.z, sw - 0.96, h1 + h2 - 0.24, 0.06, 0, (h1 + h2) * 0.5, -sd * 0.5 + 0.48, yaw);
    pushLocalBox(shopFloorGeos, s.x, y0, s.z, 0.06, h1 + h2 - 0.24, sd - 0.96, -sw * 0.5 + 0.48, (h1 + h2) * 0.5, 0, yaw);
    pushLocalBox(shopFloorGeos, s.x, y0, s.z, 0.06, h1 + h2 - 0.24, sd - 0.96, sw * 0.5 - 0.48, (h1 + h2) * 0.5, 0, yaw);
    // 1F Front corner pillars, doorway jambs, 0.78m vaultable masonry windowsills & upper transom lintel!
    // Left & right storefront glass apertures span lx ∈ [-5.20..-2.70] and [+2.70..+5.20], ly ∈ [0.78..3.00]!
    const frontLz = sd * 0.5 - 0.22;
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 1.10, h1, 0.45, -5.75, h1 * 0.5, frontLz, yaw); // Outer left corner pillar
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 1.10, h1, 0.45, 5.75, h1 * 0.5, frontLz, yaw);  // Outer right corner pillar
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 0.60, h1, 0.45, -2.40, h1 * 0.5, frontLz, yaw); // Doorway left jamb
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 0.60, h1, 0.45, 2.40, h1 * 0.5, frontLz, yaw);  // Doorway right jamb
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 2.50, 0.78, 0.45, -3.95, 0.39, frontLz, yaw);   // Left 0.78m windowsill
    pushLocalBox(shopWallGeos, s.x, y0, s.z, 2.50, 0.78, 0.45, 3.95, 0.39, frontLz, yaw);    // Right 0.78m windowsill
    pushLocalBox(shopWallGeos, s.x, y0, s.z, sw, 0.80, 0.45, 0, 3.40, frontLz, yaw);         // Full-width upper transom lintel (y0+3.00..y0+3.80)
    // Crisp dark-aluminum window frame mullions outlining both storefront apertures
    for (const wxLocal of [-3.95, 3.95]) {
      pushDecorBox(s.x, y0, s.z, 2.54, 0.08, 0.50, wxLocal, 0.80, frontLz, yaw, 0x3b4147);
      pushDecorBox(s.x, y0, s.z, 2.54, 0.08, 0.50, wxLocal, 2.98, frontLz, yaw, 0x3b4147);
    }

    // 5. 2F Street-Facing Panoramic Archway (6.4m wide!) + Full-Width 12.6m Cantilevered Balcony Waist Balustrade (1.14m = exact probeCoverBrace height!)
    pushLocalBox(shopWallGeos, s.x, y2, s.z, 3.1, h2, 0.45, -4.75, h2 * 0.5, frontLz, yaw);
    pushLocalBox(shopWallGeos, s.x, y2, s.z, 3.1, h2, 0.45, 4.75, h2 * 0.5, frontLz, yaw);
    pushLocalBox(shopWallGeos, s.x, y2, s.z, 6.6, 0.65, 0.45, 0, h2 - 0.32, frontLz, yaw);
    // Full-Width 2F Balcony Balustrade (front + left/right cheeks, 1.14m tall — clean plaster/stone material!)
    pushLocalBox(shopFloorGeos, s.x, y2, s.z, sw, 1.14, 0.24, 0, 0.57, 6.68, yaw);
    pushLocalBox(shopFloorGeos, s.x, y2, s.z, 0.24, 1.14, 1.50, -6.18, 0.57, 6.05, yaw);
    pushLocalBox(shopFloorGeos, s.x, y2, s.z, 0.24, 1.14, 1.50, 6.18, 0.57, 6.05, yaw);

    // 6. Protruding Striped Fabric Shopfront Awning (遮阳雨棚) & Dark-Tile Pitched Roof!
    pushLocalBox(shopAwningGeos, s.x, y0, s.z, 6.8, 0.20, 1.55, 0, 3.30, sd * 0.5 + 0.72, yaw);
    const rg = pitchedRoofGeo.clone();
    rg.scale(sw + 1.1, 2.5, sd + 1.1);
    rg.translate(0, h1 + h2, 0);
    _pos.set(s.x, y0, s.z);
    _euler.set(0, yaw, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    rg.applyMatrix4(_mat4);
    shopRoofGeos.push(rg);

    // 7. V8.7 Regional Danyang Interior Furnishings (4 authentic archetypes; right stair lane lx ∈ [+3.0..+6.1] stays 100% clear!)
    if (archetype === 'optical') {
      // 丹阳眼镜视光旗舰店：蓝白光学展柜、4层眼镜架墙柜、后墙背光 E 字视力表、验光椅与综合验光仪、2F 配镜加工台
      pushDecorBox(s.x, y0, s.z, 4.4, 0.78, 0.88, -2.2, 0.39, -3.1, yaw, 0xeaeef2);
      pushDecorBox(s.x, y0, s.z, 4.3, 0.28, 0.82, -2.2, 0.92, -3.1, yaw, 0x72b6cf);
      pushDecorBox(s.x, y0, s.z, 0.68, 2.05, 4.4, -5.55, 1.02, -0.4, yaw, 0xe8edf2);
      for (let tier = 0; tier < 4; tier++) {
        pushDecorBox(s.x, y0, s.z, 0.16, 0.08, 4.1, -5.18, 0.42 + tier * 0.42, -0.4, yaw, 0x165a72);
      }
      // Illuminated E-Chart optical lightbox on rear plaster wall
      pushDecorBox(s.x, y0, s.z, 0.88, 1.28, 0.10, -2.2, 2.08, -4.74, yaw, 0xf7fbff);
      for (let r = 0; r < 4; r++) {
        pushDecorBox(s.x, y0, s.z, 0.56 - r * 0.08, 0.07, 0.04, -2.2, 2.48 - r * 0.24, -4.67, yaw, 0x1c2530);
      }
      // Optometry refraction chair & instrument stand
      pushDecorBox(s.x, y0, s.z, 0.85, 0.52, 0.85, -2.8, 0.26, 1.2, yaw, 0x26547c);
      pushDecorBox(s.x, y0, s.z, 0.85, 0.72, 0.18, -2.8, 0.82, 0.82, yaw, 0x26547c);
      pushDecorBox(s.x, y0, s.z, 0.24, 1.28, 0.24, -1.85, 0.64, 1.2, yaw, 0xcbd3da);
      pushDecorBox(s.x, y0, s.z, 0.54, 0.34, 0.42, -1.85, 1.38, 1.2, yaw, 0x2d3844);
      // 2F Lens-edging workshop desk
      pushDecorBox(s.x, y2, s.z, 2.4, 0.88, 0.95, -3.7, 0.44, -1.6, yaw, 0xdce4ea);
      pushDecorBox(s.x, y2, s.z, 0.75, 0.42, 0.52, -3.7, 1.09, -1.6, yaw, 0x3b5870);
    } else if (archetype === 'noodle_tea') {
      // 丹阳肴肉锅盖面馆 / 封缸老酒坊 / 老东街茶社：不锈钢锅盖面灶台、木牌菜价条、封缸陶瓷酒坛列、一/二楼方桌雅座
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 4.4, 1.06, 0.88, -2.2, 0.53, -3.1, yaw);
      pushDecorBox(s.x, y0, s.z, 1.45, 0.22, 0.76, -3.2, 1.15, -3.1, yaw, 0xb8c2c8); // Stainless boiler cauldron top
      pushDecorBox(s.x, y0, s.z, 0.92, 0.14, 0.64, -3.2, 1.30, -3.1, yaw, 0x8a5b32); // Authentic wooden pot-lid (锅盖!)
      // Hanging wooden menu plaques above stove counter
      for (let mi = 0; mi < 4; mi++) {
        pushDecorBox(s.x, y0, s.z, 0.44, 0.86, 0.08, -3.6 + mi * 0.92, 2.48, -4.74, yaw, mi % 2 === 0 ? 0x7d2e22 : 0x5c3a21);
      }
      // Left-wall shelf with Danyang terracotta sealed rice-wine jars (封缸酒坛!)
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 0.68, 1.95, 4.4, -5.55, 0.97, -0.4, yaw);
      for (let ji = 0; ji < 4; ji++) {
        pushDecorBox(s.x, y0, s.z, 0.46, 0.54, 0.46, -5.42, 1.38, -2.0 + ji * 1.1, yaw, 0x82442c);
        pushDecorBox(s.x, y0, s.z, 0.28, 0.14, 0.28, -5.42, 1.70, -2.0 + ji * 1.1, yaw, 0xb82e24);
      }
      // 1F Square dining table & 4 stools
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 1.35, 0.76, 1.35, -2.8, 0.38, 1.2, yaw);
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 0.42, 0.46, 0.42, -3.8, 0.23, 1.2, yaw);
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 0.42, 0.46, 0.42, -1.8, 0.23, 1.2, yaw);
      // 2F Street-overlook dining booth table
      pushLocalBox(shopCounterGeos, s.x, y2, s.z, 2.4, 0.84, 0.95, -3.7, 0.42, -1.6, yaw);
      pushDecorBox(s.x, y2, s.z, 0.34, 0.26, 0.34, -3.7, 0.97, -1.6, yaw, 0x9b2c23);
    } else if (archetype === 'pharmacy_market') {
      // 便民大药房 / 生鲜百货超市：绿白发药柜台、红/绿十字灯箱、双排药柜/货架、2F 仓储货架
      pushDecorBox(s.x, y0, s.z, 4.4, 1.06, 0.86, -2.2, 0.53, -3.1, yaw, 0xf2f6f4);
      pushDecorBox(s.x, y0, s.z, 4.44, 0.22, 0.88, -2.2, 0.96, -3.1, yaw, 0x1d7a4c);
      // Back-wall green pharmacy cross emblem
      pushDecorBox(s.x, y0, s.z, 0.82, 0.24, 0.08, -2.2, 2.15, -4.74, yaw, 0x1e8a52);
      pushDecorBox(s.x, y0, s.z, 0.24, 0.82, 0.08, -2.2, 2.15, -4.74, yaw, 0x1e8a52);
      // Left-wall stocked pharmacy / grocery gondola rack with colorful packages
      pushDecorBox(s.x, y0, s.z, 0.68, 1.98, 4.4, -5.55, 0.99, -0.4, yaw, 0xe8ecea);
      for (let ti = 0; ti < 3; ti++) {
        pushDecorBox(s.x, y0, s.z, 0.36, 0.28, 3.9, -5.32, 0.52 + ti * 0.56, -0.4, yaw, ti === 0 ? 0x2f855a : ti === 1 ? 0xd9822b : 0x2b6cb0);
      }
      // Mid-aisle promotional basket table
      pushDecorBox(s.x, y0, s.z, 1.40, 0.78, 1.15, -2.8, 0.39, 1.2, yaw, 0x2a7a50);
      // 2F Stockroom rack
      pushDecorBox(s.x, y2, s.z, 2.4, 0.92, 0.95, -3.7, 0.46, -1.6, yaw, 0x456b58);
    } else {
      // 云阳书局 / 中国邮政 / 五金数码 / 齐梁石艺：书架陈列墙、彩色书脊、服务柜台、2F 阅览长桌
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 4.4, 1.06, 0.85, -2.2, 0.53, -3.1, yaw);
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 0.68, 2.02, 4.4, -5.55, 1.01, -0.4, yaw);
      for (let bi = 0; bi < 4; bi++) {
        pushDecorBox(s.x, y0, s.z, 0.28, 0.30, 4.0, -5.28, 0.36 + bi * 0.46, -0.4, yaw, [0x264f73, 0x8b3a2e, 0x2e6446, 0xb88c3b][bi]);
      }
      pushLocalBox(shopCounterGeos, s.x, y0, s.z, 1.45, 0.76, 1.35, -2.8, 0.38, 1.2, yaw);
      pushDecorBox(s.x, y0, s.z, 0.85, 0.24, 0.62, -2.8, 0.88, 1.2, yaw, s.signIdx === 9 ? 0x17613a : 0x3b4d63);
      pushLocalBox(shopCounterGeos, s.x, y2, s.z, 2.4, 0.88, 0.95, -3.7, 0.44, -1.6, yaw);
    }

    // 8. Illuminated Chinese Shopfront Signboard mounted cleanly above the 1F awning!
    pushAtlasSignQuad(
      shopSignGeos,
      s.x + fx * (sd * 0.5 + 0.30),
      y0 + h1 + 0.12,
      s.z + fz * (sd * 0.5 + 0.30),
      8.8,
      1.42,
      yaw,
      s.signIdx
    );

    // 9. Exact Non-Blocking OBB Colliders for 1F & 2F Walls, Open Storefront Windowsills + Full-Width 2F Balcony & Stairwell Guardrails!
    addLocalObb(0, -sd * 0.5 + 0.22, sw, 0.55, y0 - 0.2, yRoof);            // 1F+2F Back wall
    addLocalObb(-sw * 0.5 + 0.22, 0, 0.55, sd, y0 - 0.2, yRoof);            // 1F+2F Left wall
    addLocalObb(sw * 0.5 - 0.22, 0, 0.55, sd, y0 - 0.2, yRoof);             // 1F+2F Right wall
    // 1F Front corner pillars, doorway jambs & 0.78m vaultable windowsills (aperture [y0+0.78..y0+3.00] is blocked ONLY by shatterable glass proxy!)
    addLocalObb(-5.75, frontLz, 1.10, 0.52, y0 - 0.2, y2);                  // 1F Outer left corner pillar
    addLocalObb(5.75, frontLz, 1.10, 0.52, y0 - 0.2, y2);                   // 1F Outer right corner pillar
    addLocalObb(-2.40, frontLz, 0.60, 0.52, y0 - 0.2, y2);                  // 1F Doorway left jamb
    addLocalObb(2.40, frontLz, 0.60, 0.52, y0 - 0.2, y2);                   // 1F Doorway right jamb
    addLocalObb(-3.95, frontLz, 2.50, 0.48, y0 - 0.2, y0 + 0.78, 'window_sill'); // Left vaultable 0.78m windowsill
    addLocalObb(3.95, frontLz, 2.50, 0.48, y0 - 0.2, y0 + 0.78, 'window_sill');  // Right vaultable 0.78m windowsill
    addLocalObb(0, frontLz, sw, 0.50, y0 + 3.00, y2);                       // 1F Front transom lintel
    addLocalObb(-4.75, frontLz, 3.0, 0.55, y2, yRoof);                      // 2F Front left pier
    addLocalObb(4.75, frontLz, 3.0, 0.55, y2, yRoof);                       // 2F Front right pier
    addLocalObb(0, 6.68, sw, 0.32, y2, y2 + 1.14, 'balcony_rail');          // Full-Width 2F Sniper Balcony front balustrade (1.14m!)
    addLocalObb(-6.18, 6.05, 0.32, 1.50, y2, y2 + 1.14, 'balcony_rail');    // 2F Balcony left cheek
    addLocalObb(6.18, 6.05, 0.32, 1.50, y2, y2 + 1.14, 'balcony_rail');     // 2F Balcony right cheek
    addLocalObb(3.46, 0.05, 0.24, 5.20, y2, y2 + 1.10, 'balcony_rail');     // 2F Stairwell left safety guardrail
    addLocalObb(4.76, 2.62, 2.68, 0.24, y2, y2 + 1.10, 'balcony_rail');     // 2F Stairwell front safety guardrail
    addLocalObb(-2.2, -3.1, 4.3, 0.82, y0, y0 + 1.06, 'shop_counter');      // 1F Counter cover
    addLocalObb(-5.55, -0.4, 0.68, 4.3, y0, y0 + 1.98, 'shop_counter');     // 1F Left wall shelf
    addLocalObb(-3.7, -1.6, 2.3, 0.90, y2, y2 + 0.88, 'shop_counter');      // 2F Desk cover

    const [entryX, entryZ] = toWorldXZ(0, sd * 0.5 + 2.4);
    const [interiorX, interiorZ] = toWorldXZ(0.4, 1.2);
    const [stairBottomX, stairBottomZ] = toWorldXZ(4.75, 2.95);
    const [stairTopX, stairTopZ] = toWorldXZ(4.75, -3.75);
    const [balconyX, balconyZ] = toWorldXZ(-0.8, 5.92);
    const [winLX, winLZ] = toWorldXZ(-3.95, frontLz);
    const [winRX, winRZ] = toWorldXZ(3.95, frontLz);
    const [brkX, brkZ] = toWorldXZ(2.45, -sd * 0.5 + 0.60);
    const [lamp1X, lamp1Z] = toWorldXZ(-1.2, 0.0);
    const [lamp2X, lamp2Z] = toWorldXZ(-1.2, -0.2);
    const balconyFaceYaw = Math.atan2(-fx, -fz);

    shopLampSpots.push(
      { shopIdx, x: lamp1X, y: y0 + 3.58, z: lamp1Z, yaw },
      { shopIdx, x: lamp2X, y: y2 + 3.38, z: lamp2Z, yaw }
    );

    shopOpenZones.push({
      id: `open_${s.id}`,
      name: s.name,
      minX: s.x - 9.0,
      maxX: s.x + 9.0,
      minZ: s.z - 9.0,
      maxZ: s.z + 9.0,
      minY: -1.0,
      maxY: yRoof + 1.5,
    });

    walkInShops.push({
      shopIdx,
      id: s.id,
      name: s.name,
      archetype,
      x: s.x,
      z: s.z,
      entryX: +entryX.toFixed(2),
      entryZ: +entryZ.toFixed(2),
      interiorX: +interiorX.toFixed(2),
      interiorZ: +interiorZ.toFixed(2),
      stairBottomX: +stairBottomX.toFixed(2),
      stairBottomZ: +stairBottomZ.toFixed(2),
      stairTopX: +stairTopX.toFixed(2),
      stairTopZ: +stairTopZ.toFixed(2),
      balconyX: +balconyX.toFixed(2),
      balconyZ: +balconyZ.toFixed(2),
      balconyFaceYaw,
      floorY: y0,
      floor2Y: y2,
      yaw,
      windows: [
        { side: 'left', x: +winLX.toFixed(2), z: +winLZ.toFixed(2), sillY: +(y0 + 0.78).toFixed(2), paneW: 2.50, paneH: 2.22, yaw },
        { side: 'right', x: +winRX.toFixed(2), z: +winRZ.toFixed(2), sillY: +(y0 + 0.78).toFixed(2), paneW: 2.50, paneH: 2.22, yaw },
      ],
      breaker: { x: +brkX.toFixed(2), y: +(y0 + 1.48).toFixed(2), z: +brkZ.toFixed(2), yaw },
      lamp1Pos: [+lamp1X.toFixed(2), +(y0 + 3.58).toFixed(2), +lamp1Z.toFixed(2)],
      lamp2Pos: [+lamp2X.toFixed(2), +(y2 + 3.38).toFixed(2), +lamp2Z.toFixed(2)],
    });
  }

  registerDynamicOpenZones(shopOpenZones);

  const shopDecorMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.16 });
  if (shopWallGeos.length) {
    const mW = mergeGeometries(shopWallGeos, false); shopWallGeos.forEach((g) => g.dispose());
    const mF = mergeGeometries(shopFloorGeos, false); shopFloorGeos.forEach((g) => g.dispose());
    const mC = mergeGeometries(shopCounterGeos, false); shopCounterGeos.forEach((g) => g.dispose());
    const mD = shopDecorGeos.length ? mergeGeometries(shopDecorGeos, false) : null; shopDecorGeos.forEach((g) => g.dispose());
    const mR = mergeGeometries(shopRoofGeos, false); shopRoofGeos.forEach((g) => g.dispose());
    const mS = mergeGeometries(shopSignGeos, false); shopSignGeos.forEach((g) => g.dispose());
    const mA = mergeGeometries(shopAwningGeos, false); shopAwningGeos.forEach((g) => g.dispose());
    if (mW) { const o = new THREE.Mesh(mW, facadeMats[0]); o.receiveShadow = true; shopGroup.add(o); }
    if (mF) { const o = new THREE.Mesh(mF, interiorTileMat); o.receiveShadow = true; shopGroup.add(o); }
    if (mC) { const o = new THREE.Mesh(mC, counterWoodMat); o.receiveShadow = true; shopGroup.add(o); }
    if (mD) { const o = new THREE.Mesh(mD, shopDecorMat); o.name = 'danyang_shop_regional_decor'; o.receiveShadow = true; shopGroup.add(o); }
    if (mR) { const o = new THREE.Mesh(mR, darkTileRoofMat); o.receiveShadow = true; shopGroup.add(o); }
    if (mS) shopGroup.add(new THREE.Mesh(mS, shopSignMat));
    if (mA) { const o = new THREE.Mesh(mA, awningMat); o.receiveShadow = true; shopGroup.add(o); }
  }

  // V8.7 Per-Shop Switchable Warm Ceiling Lamps (48 panels = 1 InstancedMesh inside shopGroup, cuttable via power breaker!)
  const shopPowered = new Array(walkInShops.length).fill(true);
  const shopLampGeo = new THREE.BoxGeometry(2.8, 0.08, 0.58);
  const shopLampMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const shopLampInst = new THREE.InstancedMesh(shopLampGeo, shopLampMat, Math.max(1, shopLampSpots.length));
  shopLampInst.name = 'danyang_shop_ceiling_lamps';
  const _cLampOn = new THREE.Color(0xffe4ad);
  const _cLampOff = new THREE.Color(0x1c2026);
  let _shopNightFactor = 0.28;
  const syncShopLamps = () => {
    const litScale = 0.72 + _shopNightFactor * 0.55;
    for (let i = 0; i < shopLampSpots.length; i++) {
      const lp = shopLampSpots[i];
      if (shopPowered[lp.shopIdx]) {
        _color.copy(_cLampOn).multiplyScalar(litScale);
      } else {
        _color.copy(_cLampOff);
      }
      shopLampInst.setColorAt(i, _color);
    }
    if (shopLampInst.instanceColor) shopLampInst.instanceColor.needsUpdate = true;
  };
  for (let i = 0; i < shopLampSpots.length; i++) {
    const lp = shopLampSpots[i];
    _pos.set(lp.x, lp.y, lp.z);
    _euler.set(0, lp.yaw, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    shopLampInst.setMatrixAt(i, _mat4);
  }
  shopLampInst.instanceMatrix.needsUpdate = true;
  shopLampInst.computeBoundingSphere();
  syncShopLamps();
  shopGroup.add(shopLampInst);

  const setShopPower = (shopIdx, powered) => {
    if (shopIdx < 0 || shopIdx >= shopPowered.length) return false;
    shopPowered[shopIdx] = Boolean(powered);
    syncShopLamps();
    return true;
  };

  root.add(shopGroup);

  // =========================================================================
  // V8.8: 12 Walk-In 3-Story + Rooftop Sunan Residential Apartment Units
  // (1F 单元防盗门厅 + 信报箱 -> 双跑折返步梯 -> 2F/3F 南向生活阳台 -> +9.16m 太阳能女儿墙天台制高点!)
  // Merged into aptGroup (auto-culled inside campus -> 0 DC at South Gate!)
  // =========================================================================
  const WALKIN_APARTMENT_CANDIDATES = [
    { id: 'apt_xinmin_1', name: '新民中路 · 云阳新村1幢', x: 590, z: -42.0, faceDir: -1 },
    { id: 'apt_xinmin_2', name: '新民中路 · 丹凤花园3幢', x: 1060, z: -91.0, faceDir: 1 },
    { id: 'apt_xinmin_3', name: '新民东路 · 东门雅苑2幢', x: 2240, z: -42.0, faceDir: -1 },
    { id: 'apt_yunyang_1', name: '云阳路 · 丹凤新村5幢', x: 402.5, z: -430, faceDir: -2 },
    { id: 'apt_yunyang_2', name: '云阳路 · 城南花苑6幢', x: 353.5, z: 410, faceDir: 2 },
    { id: 'apt_wanshan_1', name: '万善路 · 运河佳苑1幢', x: 1640.5, z: 96.0, faceDir: 2 },
    { id: 'apt_chezhan_1', name: '车站路 · 眼镜城佳苑8幢', x: 1117.5, z: -740, faceDir: 2 },
    { id: 'apt_zhanqian_1', name: '站前大道 · 锦绣花园2幢', x: 670, z: -1288.5, faceDir: -1 },
    { id: 'apt_kaifa_1', name: '开发大道 · 东岸花园9幢', x: 1940.5, z: -180, faceDir: 2 },
    { id: 'apt_kaifa_2', name: '开发大道 · 运河明珠4幢', x: 1989.5, z: 430, faceDir: -2 },
    { id: 'apt_qiliang_1', name: '齐梁大道 · 兰陵雅居1幢', x: 2340, z: -299.5, faceDir: -1 },
    { id: 'apt_lianhu_n1', name: '练湖环湖北路 · 观湖雅苑3幢', x: -680, z: -1637.5, faceDir: 1 },
  ];

  const walkInApartments = [];
  const aptOpenZones = [];
  const aptGroup = new THREE.Group();
  aptGroup.name = 'danyang_walkin_sunan_apartments';
  const aptWallGeos = [];
  const aptFloorGeos = [];
  const aptDecorGeos = [];
  const aptLampSpots = [];

  const pushAptDecor = (cx, cy, cz, w, h, d, lx, ly, lz, yaw, hex, rxTilt = 0) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    if (g.attributes.uv) g.deleteAttribute('uv');
    if (rxTilt !== 0) g.rotateX(rxTilt);
    g.translate(lx, ly, lz);
    _pos.set(cx, cy, cz);
    _euler.set(0, yaw, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    g.applyMatrix4(_mat4);
    const cnt = g.attributes.position.count;
    const cols = new Float32Array(cnt * 3);
    _color.setHex(hex);
    for (let i = 0; i < cnt; i++) {
      cols[i * 3] = _color.r;
      cols[i * 3 + 1] = _color.g;
      cols[i * 3 + 2] = _color.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    aptDecorGeos.push(g);
  };

  for (let ai = 0; ai < WALKIN_APARTMENT_CANDIDATES.length; ai++) {
    const a = WALKIN_APARTMENT_CANDIDATES[ai];
    const yaw = a.faceDir === 1 ? 0 : a.faceDir === -1 ? Math.PI : a.faceDir === 2 ? Math.PI * 0.5 : -Math.PI * 0.5;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const rot90 = Math.abs(rx) < 0.5;
    const aw = 15.6, ad = 11.6, sh = 3.24;
    const y0 = -0.56;
    const y2 = y0 + sh;          // +2.68m (2F)
    const y3 = y0 + sh * 2;      // +5.92m (3F)
    const yRoof = y0 + sh * 3;   // +9.16m (Rooftop Sniper Terrace!)
    const yPent = yRoof + 2.85;  // +12.01m (Stairwell Penthouse Roof)

    const toWorldXZ = (lx, lz) => [a.x + lx * rx + lz * fx, a.z + lx * rz + lz * fz];
    const addAptFloor = (lx, lz, bw, bd, y, role = 'tile') => {
      const [wx, wz] = toWorldXZ(lx, lz);
      addFloor(wx, wz, rot90 ? bd : bw, rot90 ? bw : bd, y, role);
    };
    const addAptObb = (lx, lz, bw, bd, lo, hi, kind = 'apt_wall') => {
      const [wx, wz] = toWorldXZ(lx, lz);
      addBox(wx, wz, rot90 ? bd : bw, rot90 ? bw : bd, lo, hi, kind);
    };

    // 1. 1F Ground Floor + Entry Apron out to Sidewalk
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, aw, 0.24, ad + 2.6, 0, -0.12, 0.9, yaw);
    addAptFloor(0, 0.9, aw, ad + 2.6, y0, 'tile');

    // 2. 2F, 3F & Rooftop Floor Slabs + Cantilevered 2F/3F Street-Facing Balconies (1.14m balustrade!)
    for (const [lvIdx, yLv] of [[1, y2], [2, y3], [3, yRoof]]) {
      // Left Living Bay / Rooftop Open Terrace (lx: -7.8..+1.55, lz: -5.8..+5.8)
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 9.35, 0.20, ad, -3.125, -0.10, 0, yaw);
      addAptFloor(-3.125, 0, 9.35, ad, yLv, lvIdx === 3 ? 'stone' : 'tile');
      // Right Stairwell Front Landing (lx: +1.5..+7.6, lz: +2.4..+5.8 — 3.4m deep, zero overlap with stair ramps!)
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 6.1, 0.20, 3.4, 4.55, -0.10, 4.10, yaw);
      addAptFloor(4.55, 4.10, 6.1, 3.4, yLv, 'stone');
      // Cantilevered 2F & 3F Street-Facing Residential Balconies (lx: -7.2..+0.8, lz: +5.8..+7.3)
      if (lvIdx <= 2) {
        pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 8.0, 0.20, 1.55, -3.2, -0.10, 6.55, yaw);
        addAptFloor(-3.2, 6.55, 8.0, 1.55, yLv, 'stone');
        pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 8.0, 1.14, 0.24, -3.2, 0.57, 7.20, yaw);
        pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 0.24, 1.14, 1.55, -7.08, 0.57, 6.55, yaw);
        pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 0.24, 1.14, 1.55, 0.68, 0.57, 6.55, yaw);
        addAptObb(-3.2, 7.20, 8.0, 0.30, yLv, yLv + 1.14, 'balcony_rail');
        addAptObb(-7.08, 6.55, 0.30, 1.55, yLv, yLv + 1.14, 'balcony_rail');
        addAptObb(0.68, 6.55, 0.30, 1.55, yLv, yLv + 1.14, 'balcony_rail');
        // Authentic Sunan balcony details: outdoor AC compressor + overhead stainless drying pole
        pushAptDecor(a.x, yLv, a.z, 0.88, 0.64, 0.38, -6.4, 0.34, 6.35, yaw, 0xe8e8e2);
        pushAptDecor(a.x, yLv, a.z, 3.8, 0.05, 0.05, -2.6, 2.38, 6.72, yaw, 0xc4ccd2);
      }
    }

    // 3. Three-Story Wide U-Turn Switchback Stairwell Core (Flight A: lx +4.65..+7.45, Rear Mid-Landing, Flight B: lx +1.65..+4.45!)
    for (let fl = 0; fl < 3; fl++) {
      const yBase = y0 + fl * sh;
      const yMid = yBase + sh * 0.5;
      const yTop = yBase + sh;
      // Rear Mid-Landing slab (lx: +1.60..+7.55, lz: -5.65..-2.60)
      pushLocalBox(aptFloorGeos, a.x, yMid, a.z, 5.95, 0.18, 3.05, 4.575, -0.09, -4.125, yaw);
      addAptFloor(4.575, -4.125, 5.95, 3.05, yMid, 'stone');
      // Visual stepped treads for Flight A (going rearward lz +2.4 -> -2.6) & Flight B (going forward lz -2.6 -> +2.4)
      const stepsPerFlight = 8;
      for (let st = 0; st < stepsPerFlight; st++) {
        const t = (st + 0.5) / stepsPerFlight;
        const hStep = (st + 1) * (sh * 0.5 / stepsPerFlight);
        pushLocalBox(aptFloorGeos, a.x, yBase, a.z, 2.72, 0.22, 0.64, 6.05, hStep - 0.11, 2.4 - t * 5.0, yaw);
        pushLocalBox(aptFloorGeos, a.x, yMid, a.z, 2.72, 0.22, 0.64, 3.05, hStep - 0.11, -2.6 + t * 5.0, yaw);
      }
      if (addStairRamp) {
        addStairRamp(a.x, a.z, 4.65, 7.45, 2.45, yBase, -2.65, yMid, yaw);
        addStairRamp(a.x, a.z, 1.65, 4.45, -2.65, yMid, 2.45, yTop, yaw);
      }
    }
    // Center stairwell divider banister between Flight A & Flight B (lx=+4.55, lz∈[-2.50..+2.35]) + Rooftop Flight-A shaft guardrail!
    pushAptDecor(a.x, y0, a.z, 0.16, sh * 3 + 1.08, 4.85, 4.55, (sh * 3 + 1.08) * 0.5, -0.08, yaw, 0xb8b5aa);
    addAptObb(4.55, -0.08, 0.20, 4.85, y0, yRoof + 1.08, 'balcony_rail');
    pushAptDecor(a.x, yRoof, a.z, 2.95, 1.10, 0.16, 6.05, 0.55, 2.45, yaw, 0x7a838c);
    addAptObb(6.05, 2.45, 2.95, 0.24, yRoof, yRoof + 1.10, 'balcony_rail');

    // 4. Exterior Perimeter Walls, Smooth Interior Liners, 1F Unit Security Portal + Rooftop Penthouse & 1.14m Parapets!
    const totalWallH = sh * 3; // 9.72m
    // Outer Left Wall (stops at yRoof + 1.14m parapet!)
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 0.44, totalWallH + 1.14, ad, -aw * 0.5 + 0.22, (totalWallH + 1.14) * 0.5, 0, yaw);
    addAptObb(-aw * 0.5 + 0.22, 0, 0.52, ad, y0 - 0.2, yRoof + 1.14, 'balcony_rail');
    // Outer Right Wall (full stairwell core up to yPent!)
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 0.44, yPent - y0, ad, aw * 0.5 - 0.22, (yPent - y0) * 0.5, 0, yaw);
    addAptObb(aw * 0.5 - 0.22, 0, 0.52, ad, y0 - 0.2, yPent);
    // Back Wall: Left Bay stops at yRoof + 1.14m parapet; Right Stairwell Bay rises to yPent!
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 9.3, totalWallH + 1.14, 0.44, -3.15, (totalWallH + 1.14) * 0.5, -ad * 0.5 + 0.22, yaw);
    addAptObb(-3.15, -ad * 0.5 + 0.22, 9.3, 0.52, y0 - 0.2, yRoof + 1.14, 'balcony_rail');
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 6.3, yPent - y0, 0.44, 4.65, (yPent - y0) * 0.5, -ad * 0.5 + 0.22, yaw);
    addAptObb(4.65, -ad * 0.5 + 0.22, 6.3, 0.52, y0 - 0.2, yPent);
    // Smooth plaster interior liners on left/back/right (0 extra DC via aptFloorGeos — prevents exterior night window emissive bleeding indoors!)
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 0.06, totalWallH - 0.2, ad - 0.96, -aw * 0.5 + 0.48, totalWallH * 0.5, 0, yaw);
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, aw - 0.96, totalWallH - 0.2, 0.06, 0, totalWallH * 0.5, -ad * 0.5 + 0.48, yaw);
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 0.06, yPent - y0 - 0.2, ad - 0.96, aw * 0.5 - 0.48, (yPent - y0) * 0.5, 0, yaw);

    // Front Street Wall (lz = +5.58) — V8.9 Framed 2.40m×1.56m Sniper Windows on 1F Living Room + 2F/3F Stairwell Landings (1.10m Cover-Brace Sills!)
    const fLz = ad * 0.5 - 0.22;
    const inLz = fLz - 0.25;
    const sillH = 1.10;
    const paneH = 1.56;
    const lintelH = sh - (sillH + paneH); // 0.58m
    const aptWindows = [];

    // 1F: Left living-room framed window at lx ∈ [-5.60..-3.20] + Open 3.6m Unit Security Entrance Portal at lx ∈ [0.0..+3.6]!
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 2.20, sh, 0.44, -6.70, sh * 0.5, fLz, yaw);
    addAptObb(-6.70, fLz, 2.20, 0.52, y0 - 0.2, y2);
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 3.20, sh, 0.44, -1.60, sh * 0.5, fLz, yaw);
    addAptObb(-1.60, fLz, 3.20, 0.52, y0 - 0.2, y2);
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 2.40, sillH, 0.44, -4.40, sillH * 0.5, fLz, yaw);
    addAptObb(-4.40, fLz, 2.40, 0.48, y0 - 0.2, y0 + sillH, 'window_sill');
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 2.40, lintelH, 0.44, -4.40, sillH + paneH + lintelH * 0.5, fLz, yaw);
    addAptObb(-4.40, fLz, 2.40, 0.50, y0 + sillH + paneH, y2);
    // 1F Front-wall smooth interior plaster liners (leaving window & doorway apertures 100% open!)
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 2.10, sh - 0.16, 0.06, -6.65, sh * 0.5, inLz, yaw);
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 3.16, sh - 0.16, 0.06, -1.60, sh * 0.5, inLz, yaw);
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 2.44, sillH, 0.06, -4.40, sillH * 0.5, inLz, yaw);
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 2.44, lintelH, 0.06, -4.40, sillH + paneH + lintelH * 0.5, inLz, yaw);
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 4.00, sh - 0.16, 0.06, 5.60, sh * 0.5, inLz, yaw);
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 3.60, 0.59, 0.06, 1.80, sh - 0.295, inLz, yaw);
    pushAptDecor(a.x, y0, a.z, 2.52, 0.08, 0.52, -4.40, sillH + 0.02, fLz, yaw, 0x3b444c);
    pushAptDecor(a.x, y0, a.z, 2.52, 0.08, 0.50, -4.40, sillH + paneH - 0.02, fLz, yaw, 0x3b444c);
    const [w1x, w1z] = toWorldXZ(-4.40, fLz);
    const [b1x, b1z] = toWorldXZ(-4.40, fLz - 0.78);
    aptWindows.push({
      floor: 1,
      x: +w1x.toFixed(2),
      z: +w1z.toFixed(2),
      sillY: +(y0 + sillH).toFixed(2),
      paneW: 2.40,
      paneH,
      yaw,
      bracePos: [+b1x.toFixed(2), +(y0 + 0.05).toFixed(2), +b1z.toFixed(2)],
    });

    pushLocalBox(aptWallGeos, a.x, y0, a.z, 4.2, sh, 0.44, 5.7, sh * 0.5, fLz, yaw);
    addAptObb(5.7, fLz, 4.2, 0.52, y0 - 0.2, y2);
    pushLocalBox(aptWallGeos, a.x, y0, a.z, 3.6, 0.59, 0.44, 1.8, sh - 0.295, fLz, yaw);
    // Entrance concrete canopy + authentic Sunan green unit plaque (1单元) + stainless mailbox bank!
    pushAptDecor(a.x, y0, a.z, 4.4, 0.26, 1.45, 1.8, 2.86, fLz + 0.72, yaw, 0xd8d5cb);
    pushAptDecor(a.x, y0, a.z, 0.85, 0.42, 0.08, 0.65, 2.38, fLz + 0.26, yaw, 0x1e6b48);
    pushAptDecor(a.x, y0, a.z, 1.85, 1.38, 0.28, -1.25, 1.25, fLz - 0.36, yaw, 0xbec5cc);

    // 2F & 3F Front Wall: 4.0m wide balcony doorway at lx ∈ [-5.2..-1.2] + 2.40m×1.56m framed stairwell sniper window at lx ∈ [+2.60..+5.00]!
    for (const [flNum, yLv] of [[2, y2], [3, y3]]) {
      pushLocalBox(aptWallGeos, a.x, yLv, a.z, 2.6, sh, 0.44, -6.5, sh * 0.5, fLz, yaw);
      addAptObb(-6.5, fLz, 2.6, 0.52, yLv, yLv + sh);
      pushLocalBox(aptWallGeos, a.x, yLv, a.z, 3.80, sh, 0.44, 0.70, sh * 0.5, fLz, yaw);
      addAptObb(0.70, fLz, 3.80, 0.52, yLv, yLv + sh);
      pushLocalBox(aptWallGeos, a.x, yLv, a.z, 2.80, sh, 0.44, 6.40, sh * 0.5, fLz, yaw);
      addAptObb(6.40, fLz, 2.80, 0.52, yLv, yLv + sh);
      pushLocalBox(aptWallGeos, a.x, yLv, a.z, 2.40, sillH, 0.44, 3.80, sillH * 0.5, fLz, yaw);
      addAptObb(3.80, fLz, 2.40, 0.48, yLv, yLv + sillH, 'window_sill');
      pushLocalBox(aptWallGeos, a.x, yLv, a.z, 2.40, lintelH, 0.44, 3.80, sillH + paneH + lintelH * 0.5, fLz, yaw);
      addAptObb(3.80, fLz, 2.40, 0.50, yLv + sillH + paneH, yLv + sh);
      // 2F & 3F Front-wall smooth interior plaster liners (zero exterior night window emissive inside stairwells/rooms!)
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 2.45, sh - 0.16, 0.06, -6.45, sh * 0.5, inLz, yaw);
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 3.76, sh - 0.16, 0.06, 0.70, sh * 0.5, inLz, yaw);
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 2.65, sh - 0.16, 0.06, 6.35, sh * 0.5, inLz, yaw);
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 2.44, sillH, 0.06, 3.80, sillH * 0.5, inLz, yaw);
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 2.44, lintelH, 0.06, 3.80, sillH + paneH + lintelH * 0.5, inLz, yaw);
      pushLocalBox(aptFloorGeos, a.x, yLv, a.z, 4.00, 0.58, 0.06, -3.20, sh - 0.29, inLz, yaw);
      pushAptDecor(a.x, yLv, a.z, 2.52, 0.08, 0.52, 3.80, sillH + 0.02, fLz, yaw, 0x3b444c);
      pushAptDecor(a.x, yLv, a.z, 2.52, 0.08, 0.50, 3.80, sillH + paneH - 0.02, fLz, yaw, 0x3b444c);
      pushLocalBox(aptWallGeos, a.x, yLv, a.z, 4.0, 0.58, 0.44, -3.2, sh - 0.29, fLz, yaw);
      const [wxW, wzW] = toWorldXZ(3.80, fLz);
      const [bxW, bzW] = toWorldXZ(3.80, fLz - 0.78);
      aptWindows.push({
        floor: flNum,
        x: +wxW.toFixed(2),
        z: +wzW.toFixed(2),
        sillY: +(yLv + sillH).toFixed(2),
        paneW: 2.40,
        paneH,
        yaw,
        bracePos: [+bxW.toFixed(2), +(yLv + 0.05).toFixed(2), +bzW.toFixed(2)],
      });
    }

    // 3 Motion & Gunshot-Activated Stairwell Induction Dome Lights (楼道声控感应灯 on 1F/2F/3F landings!)
    for (const [flNum, yLv] of [[1, y0], [2, y2], [3, y3]]) {
      const [lxL, lzL] = toWorldXZ(3.80, 3.90);
      aptLampSpots.push({ aptIdx: ai, floor: flNum, x: +lxL.toFixed(2), y: +(yLv + 3.06).toFixed(2), z: +lzL.toFixed(2) });
    }
    // Rooftop Front 1.14m Sniper Parapet Wall (Left Bay lx ∈ [-7.8..+1.5]) + Penthouse Front Wall (Right Bay lx ∈ [+1.5..+7.8])!
    pushLocalBox(aptFloorGeos, a.x, yRoof, a.z, 9.3, 1.14, 0.32, -3.15, 0.57, fLz, yaw);
    addAptObb(-3.15, fLz, 9.3, 0.40, yRoof, yRoof + 1.14, 'balcony_rail');
    pushLocalBox(aptWallGeos, a.x, yRoof, a.z, 6.3, yPent - yRoof, 0.44, 4.65, (yPent - yRoof) * 0.5, fLz, yaw);
    pushLocalBox(aptFloorGeos, a.x, yRoof, a.z, 6.1, yPent - yRoof - 0.1, 0.06, 4.60, (yPent - yRoof) * 0.5, inLz, yaw);
    addAptObb(4.65, fLz, 6.3, 0.52, yRoof, yPent);

    // Internal Stairwell Core Wall at lx = +1.52 (covers lz ∈ [-5.6..+2.4], leaving 3.0m open doorway lz ∈ [+2.4..+5.4] on EVERY floor + rooftop!)
    pushLocalBox(aptFloorGeos, a.x, y0, a.z, 0.24, yPent - y0, 8.0, 1.52, (yPent - y0) * 0.5, -1.6, yaw);
    addAptObb(1.52, -1.6, 0.30, 8.0, y0 - 0.2, yPent);
    // Penthouse roof slab covering Right Stairwell Core (lx ∈ [+1.4..+7.8], lz ∈ [-5.8..+5.8])
    pushLocalBox(aptFloorGeos, a.x, yPent, a.z, 6.5, 0.24, ad + 0.3, 4.6, -0.12, 0, yaw);
    addAptFloor(4.6, 0, 6.5, ad, yPent, 'stone');

    // 5. Interior Living Suite Furnishings (1F/2F/3F sofa + table) & Authentic Sunan Rooftop Vacuum-Tube Solar Water Heaters + Water Tank!
    for (const yLv of [y0, y2, y3]) {
      pushAptDecor(a.x, yLv, a.z, 2.2, 0.72, 0.82, -5.6, 0.36, -4.4, yaw, 0x5c6f7a);
      pushAptDecor(a.x, yLv, a.z, 1.35, 0.46, 0.72, -5.6, 0.23, -2.9, yaw, 0x8a6142);
    }
    // Twin tilted blue vacuum-tube solar water heaters (真空管太阳能热水器) + stainless insulated tank on Rooftop Terrace!
    for (const sxSol of [-5.8, -3.2]) {
      pushAptDecor(a.x, yRoof, a.z, 1.75, 0.14, 1.65, sxSol, 0.86, -2.5, yaw, 0x1b3f66, 0.42);
      pushAptDecor(a.x, yRoof, a.z, 1.82, 0.44, 0.44, sxSol, 1.48, -3.2, yaw, 0xdbe2e8);
      pushAptDecor(a.x, yRoof, a.z, 0.10, 1.32, 0.10, sxSol - 0.75, 0.66, -3.2, yaw, 0x626b73);
      pushAptDecor(a.x, yRoof, a.z, 0.10, 1.32, 0.10, sxSol + 0.75, 0.66, -3.2, yaw, 0x626b73);
    }
    addAptObb(-4.5, -2.6, 4.6, 1.9, yRoof, yRoof + 1.65, 'solar_cover');
    pushAptDecor(a.x, yRoof, a.z, 1.35, 1.65, 1.35, -0.6, 0.82, -3.8, yaw, 0xbec7ce);
    addAptObb(-0.6, -3.8, 1.45, 1.45, yRoof, yRoof + 1.70, 'solar_cover');

    const [entryX, entryZ] = toWorldXZ(1.8, 7.6);
    const [f1FoyerX, f1FoyerZ] = toWorldXZ(1.8, 4.0);
    const [f1LandX, f1LandZ] = toWorldXZ(6.05, 4.0);
    const [midA_X, midA_Z] = toWorldXZ(6.05, -4.0);
    const [midB_X, midB_Z] = toWorldXZ(3.05, -4.0);
    const [upLandX, upLandZ] = toWorldXZ(3.05, 4.0);
    const [roofTerraceX, roofTerraceZ] = toWorldXZ(-2.2, 4.82);
    const [balcony2X, balcony2Z] = toWorldXZ(-3.2, 6.45);
    const parapetFaceYaw = Math.atan2(-fx, -fz);

    aptOpenZones.push({
      id: `open_${a.id}`,
      name: a.name,
      minX: a.x - 10.5,
      maxX: a.x + 10.5,
      minZ: a.z - 10.5,
      maxZ: a.z + 10.5,
      minY: -1.0,
      maxY: yPent + 2.0,
    });

    walkInApartments.push({
      aptIdx: ai,
      id: a.id,
      name: a.name,
      x: a.x,
      z: a.z,
      yaw,
      entryX: +entryX.toFixed(2),
      entryZ: +entryZ.toFixed(2),
      f1FoyerX: +f1FoyerX.toFixed(2),
      f1FoyerZ: +f1FoyerZ.toFixed(2),
      f1LandX: +f1LandX.toFixed(2),
      f1LandZ: +f1LandZ.toFixed(2),
      midA_X: +midA_X.toFixed(2),
      midA_Z: +midA_Z.toFixed(2),
      midB_X: +midB_X.toFixed(2),
      midB_Z: +midB_Z.toFixed(2),
      upLandX: +upLandX.toFixed(2),
      upLandZ: +upLandZ.toFixed(2),
      roofTerraceX: +roofTerraceX.toFixed(2),
      roofTerraceZ: +roofTerraceZ.toFixed(2),
      balcony2X: +balcony2X.toFixed(2),
      balcony2Z: +balcony2Z.toFixed(2),
      floorY: y0,
      floor2Y: y2,
      floor3Y: y3,
      roofY: yRoof,
      parapetFaceYaw,
      windows: aptWindows,
    });
  }

  registerDynamicOpenZones(aptOpenZones);
  if (aptWallGeos.length) {
    const mAW = mergeGeometries(aptWallGeos, false); aptWallGeos.forEach((g) => g.dispose());
    const mAF = mergeGeometries(aptFloorGeos, false); aptFloorGeos.forEach((g) => g.dispose());
    const mAD = aptDecorGeos.length ? mergeGeometries(aptDecorGeos, false) : null; aptDecorGeos.forEach((g) => g.dispose());
    if (mAW) { const o = new THREE.Mesh(mAW, facadeMats[1]); o.name = 'danyang_sunan_apt_walls'; o.receiveShadow = true; aptGroup.add(o); }
    if (mAF) { const o = new THREE.Mesh(mAF, interiorTileMat); o.name = 'danyang_sunan_apt_floors'; o.receiveShadow = true; aptGroup.add(o); }
    if (mAD) { const o = new THREE.Mesh(mAD, shopDecorMat); o.name = 'danyang_sunan_apt_decor'; o.receiveShadow = true; aptGroup.add(o); }
  }

  // V8.9 36 Motion & Gunshot-Activated Stairwell Induction Dome Lights (楼道声控感应灯 = 1 InstancedMesh inside aptGroup -> 0 DC at South Gate!)
  const aptLampTimers = new Float32Array(walkInApartments.length);
  const aptLampLitState = new Uint8Array(walkInApartments.length);
  const aptLampGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.09, 10);
  const aptLampMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const aptInductionLampInst = new THREE.InstancedMesh(aptLampGeo, aptLampMat, Math.max(1, aptLampSpots.length));
  aptInductionLampInst.name = 'danyang_apt_stairwell_induction_lamps';
  const _cAptLampDim = new THREE.Color(0x3d3830);
  const _cAptLampLit = new THREE.Color(0xffe3a1);
  const syncAptInductionLamps = () => {
    const glowScale = 0.88 + _shopNightFactor * 0.65;
    for (let i = 0; i < aptLampSpots.length; i++) {
      const sp = aptLampSpots[i];
      if (aptLampTimers[sp.aptIdx] > 0) {
        _color.copy(_cAptLampLit).multiplyScalar(glowScale);
      } else {
        _color.copy(_cAptLampDim);
      }
      aptInductionLampInst.setColorAt(i, _color);
    }
    if (aptInductionLampInst.instanceColor) aptInductionLampInst.instanceColor.needsUpdate = true;
  };
  for (let i = 0; i < aptLampSpots.length; i++) {
    const sp = aptLampSpots[i];
    _pos.set(sp.x, sp.y, sp.z);
    _quat.identity();
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    aptInductionLampInst.setMatrixAt(i, _mat4);
  }
  aptInductionLampInst.instanceMatrix.needsUpdate = true;
  aptInductionLampInst.computeBoundingSphere();
  syncAptInductionLamps();
  aptGroup.add(aptInductionLampInst);

  const triggerStairwellSound = (wx, wz, radius = 22) => {
    const r2 = radius * radius;
    let triggered = 0;
    let dirty = false;
    for (let i = 0; i < walkInApartments.length; i++) {
      const ap = walkInApartments[i];
      const dx = ap.x - wx;
      const dz = ap.z - wz;
      if (dx * dx + dz * dz <= r2) {
        if (aptLampLitState[i] === 0) {
          aptLampLitState[i] = 1;
          dirty = true;
        }
        aptLampTimers[i] = 12.0;
        triggered++;
      }
    }
    if (dirty) syncAptInductionLamps();
    return triggered;
  };

  const updateApartments = (dt = 0.016, playerPos = null) => {
    let dirty = false;
    for (let i = 0; i < walkInApartments.length; i++) {
      const ap = walkInApartments[i];
      if (playerPos) {
        const dx = ap.x - playerPos.x;
        const dz = ap.z - playerPos.z;
        if (dx * dx + dz * dz <= 14.0 * 14.0) {
          aptLampTimers[i] = 10.0;
          if (aptLampLitState[i] === 0) {
            aptLampLitState[i] = 1;
            dirty = true;
          }
          continue;
        }
      }
      if (aptLampTimers[i] > 0) {
        aptLampTimers[i] = Math.max(0, aptLampTimers[i] - dt);
        if (aptLampTimers[i] === 0 && aptLampLitState[i] === 1) {
          aptLampLitState[i] = 0;
          dirty = true;
        }
      }
    }
    if (dirty) syncAptInductionLamps();
  };

  root.add(aptGroup);

  return {
    root,
    chunks,
    shopGroup,
    aptGroup,
    facadeMats,
    walkInShops,
    walkInApartments,
    aptLampSpots,
    aptLampTimers,
    aptLampLitState,
    aptInductionLampInst,
    triggerStairwellSound,
    updateApartments,
    shopSignMat,
    shopPowered,
    setShopPower,
    setNightFactor(nf = 0) {
      _shopNightFactor = Math.max(0, Math.min(1, Number(nf) || 0));
      shopSignMat.emissiveIntensity = 0.16 + _shopNightFactor * 1.15;
      const winGlow = _shopNightFactor < 0.05 ? 0.0 : 0.08 + _shopNightFactor * 1.32;
      for (let si = 0; si < facadeMats.length; si++) {
        facadeMats[si].emissiveIntensity = winGlow;
      }
      syncShopLamps();
      syncAptInductionLamps();
    },
    buildingCount: specs.length + walkInShops.length + walkInApartments.length,
    courtyardCount,
  };
}
