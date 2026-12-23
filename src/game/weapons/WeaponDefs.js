import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { getDreamcoreTextures, createWeaponAmmoLCD } from '../render/DreamcorePBR.js';
import { WEAPON_GRIP_SOCKETS } from '../physics/HumanoidBiomechanics.js';

const WEAPON_3P_CACHE = new Map();
let WEAPON_GLB_LIB = null;
let _weaponGlbPromise = null;

/**
 * 预加载 Blender 4.3.2 原生 1:1 高精武器资产库 (public/assets/sdz_weapons.glb)
 * 含 QBZ-191 / AKM / AWM(L115A3) / Saiga-12K / H&K MP5K 五款 1:1 写实枪械与精确握把/护木/光学基准挂点
 */
export function preloadWeaponModels(basePath = '/assets') {
  if (WEAPON_GLB_LIB) return Promise.resolve(WEAPON_GLB_LIB);
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return Promise.resolve(null);
  if (_weaponGlbPromise) return _weaponGlbPromise;
  const loader = new GLTFLoader();
  _weaponGlbPromise = loader.loadAsync(`${basePath}/sdz_weapons.glb`).then((gltf) => {
    const lib = {};
    gltf.scene.updateMatrixWorld(true);
    for (const wid of ['qbz191', 'akm', 'awm', 's12k', 'mp5k']) {
      const node = gltf.scene.getObjectByName(`Weapon_${wid}`);
      if (!node) continue;
      const getSock = (suffix, fallback) => {
        const s = node.getObjectByName(`${wid}_${suffix}`);
        return s ? s.position.clone() : fallback.clone();
      };
      const defSocks = WEAPON_GRIP_SOCKETS[wid] || WEAPON_GRIP_SOCKETS.qbz191;
      lib[wid] = {
        root: node,
        muzzle: getSock('Muzzle', new THREE.Vector3(0, 0.015, -0.45)),
        grip: getSock('GripSocket', defSocks.grip),
        fore: getSock('ForeSocket', defSocks.fore),
        sight: getSock('SightSocket', new THREE.Vector3(0, 0.082, 0.02)),
        peq: getSock('PeqSocket', new THREE.Vector3(0.032, 0.018, -0.28)),
        lcd: getSock('LcdSocket', new THREE.Vector3(-0.026, 0.022, 0.045)),
        charm: getSock('CharmSocket', new THREE.Vector3(-0.026, 0.004, -0.14)),
        verticalFore: wid === 'mp5k',
      };
    }
    WEAPON_GLB_LIB = lib;
    WEAPON_3P_CACHE.clear();
    return WEAPON_GLB_LIB;
  }).catch((err) => {
    console.warn('[SDZGTA] sdz_weapons.glb preload fallback:', err);
    return null;
  });
  return _weaponGlbPromise;
}

export function isWeaponGlbLoaded() {
  return Boolean(WEAPON_GLB_LIB && Object.keys(WEAPON_GLB_LIB).length === 5);
}

/**
 * 将静态 3P 武器 45+ 部件按相同材质零损合批为 ~4 Draw Call 并缓存复用（14 个 Bot 瞬间省 650+ DC！）
 */
function mergeGroupByMaterial(group) {
  group.updateMatrixWorld(true);
  const byMat = new Map();
  const children = [];
  group.traverse((o) => { if (o.isMesh && o.geometry?.attributes?.position) children.push(o); });
  for (const m of children) {
    let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrixWorld);
    if (!g.attributes.normal) g.computeVertexNormals();
    // Ensure consistent UV attribute presence inside each bucket
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    for (const k of Object.keys(g.attributes)) {
      if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    }
    const key = m.material.uuid;
    if (!byMat.has(key)) byMat.set(key, { mat: m.material, geos: [] });
    byMat.get(key).geos.push(g);
  }
  const merged = new THREE.Group();
  for (const entry of byMat.values()) {
    const geo = mergeGeometries(entry.geos, false);
    for (const g of entry.geos) g.dispose();
    if (!geo) continue;
    geo.computeBoundingSphere();
    merged.add(new THREE.Mesh(geo, entry.mat));
  }
  return merged;
}

/**
 * SDZGTA V2.0 三角洲×PUBG 写实梦核 45-55 部件精细枪械库：
 * 每一把武器融合硬核枪械工程（导轨、护木、导气管、消焰器、复进枪机、PEQ-15激光器、半透明弹匣露黄铜弹头）
 * 与省丹中中式高中写实梦核工艺（雨后晚晴16:40釉面、胡桃木钟声、万里澄澈青花瓷、CRT微机荧光绿、千禧透明磁带），
 * 并自带 1P 写实战术手套双臂与动态摇摆「省丹中·013」IC卡枪械挂饰！
 */
export const WEAPON_DEFS = {
  qbz191: {
    id: 'qbz191',
    slot: 1,
    name: 'QBZ-191 · 雨后晚晴 16:40',
    caliber: '5.56×45mm',
    category: 'AR',
    damage: 41,
    headMult: 2.35,
    rpm: 750,
    magSize: 30,
    reserveMax: 180,
    reloadTime: 1.9,
    muzzleVel: 880,
    gravityScale: 1.0,
    spreadHip: 0.022,
    spreadStand: 0.0015,
    spreadMove: 0.024,
    spreadAds: 0.0012,
    moveSpeedMult: 1.0,
    recoilPitch: 0.015,
    recoilYaw: 0.0044,
    auto: true,
    optic: '4x',
    adsFov: 32,
    pellets: 1,
    bodyColor: 0x262d36,
    accentColor: 0x4b749f,
    dreamStyle: 'rain1640',
    lcdColor: '#38e8ff',
    laserColor: 0x38ff8c,
  },
  akm: {
    id: 'akm',
    slot: 2,
    name: 'AKM · 旧校钟声',
    caliber: '7.62×39mm',
    category: 'AR',
    damage: 49,
    headMult: 2.95,
    rpm: 600,
    magSize: 30,
    reserveMax: 150,
    reloadTime: 2.25,
    muzzleVel: 715,
    gravityScale: 1.15,
    spreadHip: 0.027,
    spreadStand: 0.0019,
    spreadMove: 0.030,
    spreadAds: 0.0016,
    moveSpeedMult: 0.95,
    recoilPitch: 0.023,
    recoilYaw: 0.008,
    auto: true,
    optic: 'reddot',
    adsFov: 52,
    pellets: 1,
    bodyColor: 0x222428,
    accentColor: 0x874e2a,
    dreamStyle: 'walnut',
    lcdColor: '#ffbe4f',
    laserColor: 0xff4038,
  },
  awm: {
    id: 'awm',
    slot: 3,
    name: 'AWM · 万里澄澈青花',
    caliber: '.300 Win Mag',
    category: 'SR',
    damage: 148,
    headMult: 2.5,
    rpm: 38,
    magSize: 5,
    reserveMax: 30,
    reloadTime: 2.8,
    muzzleVel: 960,
    gravityScale: 0.9,
    spreadHip: 0.052,
    spreadStand: 0.036,
    spreadMove: 0.048,
    spreadAds: 0.00018,
    moveSpeedMult: 0.88,
    recoilPitch: 0.052,
    recoilYaw: 0.006,
    auto: false,
    optic: '8x',
    adsFov: 14,
    pellets: 1,
    bodyColor: 0xe6edf2,
    accentColor: 0x1d4d8f,
    dreamStyle: 'porcelain',
    lcdColor: '#5ee8ff',
    laserColor: 0x38d9ff,
  },
  s12k: {
    id: 's12k',
    slot: 4,
    name: 'S12K · 微机室回响',
    caliber: '12 Gauge',
    category: 'SG',
    damage: 22,
    headMult: 1.65,
    rpm: 240,
    magSize: 8,
    reserveMax: 48,
    reloadTime: 2.35,
    muzzleVel: 420,
    gravityScale: 1.4,
    spreadHip: 0.056,
    spreadStand: 0.040,
    spreadMove: 0.012,
    spreadAds: 0.032,
    moveSpeedMult: 0.96,
    recoilPitch: 0.044,
    recoilYaw: 0.014,
    auto: false,
    optic: 'holo',
    adsFov: 56,
    pellets: 9,
    bodyColor: 0xd4cebc,
    accentColor: 0x2a333c,
    dreamStyle: 'crt',
    lcdColor: '#38f2a8',
    laserColor: 0x38f2a8,
  },
  mp5k: {
    id: 'mp5k',
    slot: 5,
    name: 'MP5K · 千禧磁带',
    caliber: '9×19mm',
    category: 'SMG',
    damage: 31,
    headMult: 2.0,
    rpm: 900,
    magSize: 35,
    reserveMax: 210,
    reloadTime: 1.6,
    muzzleVel: 480,
    gravityScale: 1.25,
    spreadHip: 0.015,
    spreadStand: 0.0036,
    spreadMove: 0.0085,
    spreadAds: 0.0028,
    moveSpeedMult: 1.12,
    recoilPitch: 0.010,
    recoilYaw: 0.005,
    auto: true,
    optic: 'holo',
    adsFov: 54,
    pellets: 1,
    bodyColor: 0x1f252e,
    accentColor: 0x455a75,
    dreamStyle: 'cassette',
    lcdColor: '#ff70c8',
    laserColor: 0x38e8ff,
  },
  qsz92: {
    id: 'qsz92',
    slot: 6,
    name: 'QSZ-92G · 晚自习银星',
    caliber: '9×19mm DAP92 · 副武器',
    category: 'PISTOL',
    damage: 36,
    headMult: 2.45,
    rpm: 460,
    magSize: 15,
    reserveMax: 90,
    reloadTime: 1.22,
    muzzleVel: 390,
    gravityScale: 1.2,
    spreadHip: 0.013,
    spreadStand: 0.0024,
    spreadMove: 0.0075,
    spreadAds: 0.0016,
    moveSpeedMult: 1.16,
    recoilPitch: 0.014,
    recoilYaw: 0.004,
    auto: false,
    optic: 'iron_pistol',
    adsFov: 60,
    pellets: 1,
    bodyColor: 0x252b33,
    accentColor: 0xc2ccd6,
    dreamStyle: 'silver92',
    lcdColor: '#9ee8ff',
    laserColor: 0x52ff9a,
  },
  karambit: {
    id: 'karambit',
    slot: 7,
    name: '战术爪刀 · 零一三青锋',
    caliber: '钛氮曲刃 · 左轻挥/右重刺背刺',
    category: 'MELEE',
    damage: 55,
    heavyDamage: 98,
    backstabDamage: 210,
    headMult: 1.55,
    rpm: 175,
    magSize: 1,
    reserveMax: 0,
    reloadTime: 0.5,
    muzzleVel: 0,
    gravityScale: 0,
    spreadHip: 0.004,
    spreadStand: 0.004,
    spreadMove: 0.004,
    spreadAds: 0.004,
    moveSpeedMult: 1.24,
    recoilPitch: 0.004,
    recoilYaw: 0.002,
    auto: true,
    optic: 'none',
    adsFov: 74,
    pellets: 0,
    range: 2.55,
    bodyColor: 0x213542,
    accentColor: 0x4de6d4,
    dreamStyle: 'titanium',
    lcdColor: '#7ce2ec',
    laserColor: 0x38e8ff,
  },
  throwable: {
    id: 'throwable',
    slot: 8,
    name: '战术投掷 · 手持预瞄',
    caliber: '左键远投 · 右键低抛 · T切4种雷',
    category: 'THROWABLE',
    damage: 0,
    headMult: 1.0,
    rpm: 90,
    magSize: 1,
    reserveMax: 0,
    reloadTime: 0.4,
    muzzleVel: 22.5,
    gravityScale: 1.0,
    spreadHip: 0.006,
    spreadStand: 0.006,
    spreadMove: 0.006,
    spreadAds: 0.006,
    moveSpeedMult: 1.14,
    recoilPitch: 0,
    recoilYaw: 0,
    auto: false,
    optic: 'none',
    adsFov: 74,
    pellets: 0,
    bodyColor: 0x334036,
    accentColor: 0xff9438,
    dreamStyle: 'ordnance',
    lcdColor: '#ffbe64',
    laserColor: 0xff9438,
  },
};

export const WEAPON_LIST = Object.values(WEAPON_DEFS);

export const THROWABLE_DEFS = [
  { id: 'frag', short: '破片', name: '脉冲破片雷', color: 0xff9438, accent: 0x3f523a, fuse: 2.2, radius: 10.0, damage: 125, impactDetonate: false },
  { id: 'smoke', short: '浓烟', name: '砚池体积烟雾弹', color: 0x9fb8c7, accent: 0x3d8f73, fuse: 1.4, radius: 7.5, damage: 0, impactDetonate: false },
  { id: 'stun', short: '震爆', name: '战术震爆闪光弹', color: 0x45e6ff, accent: 0x26313d, fuse: 1.35, radius: 11.5, damage: 24, impactDetonate: false },
  { id: 'thermite', short: '铝热', name: '铝热破甲燃烧罐', color: 0xff5436, accent: 0xc98a2c, fuse: 3.2, radius: 4.6, damage: 34, impactDetonate: true },
];

/**
 * 构建 4 类高精度 3D 战术投掷物模型（供 Slot 8 手持 1P 视模与投出后的飞行雷体共用！）
 */
export function buildGrenade3DMesh(thDef = THROWABLE_DEFS[0], scale = 1.0) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: thDef.accent || 0x3d4f3a,
    roughness: 0.44,
    metalness: 0.42,
  });
  const bandMat = new THREE.MeshStandardMaterial({
    color: thDef.color || 0xff9438,
    emissive: thDef.color || 0xff9438,
    emissiveIntensity: thDef.id === 'thermite' ? 0.85 : 0.35,
    roughness: 0.32,
    metalness: 0.45,
  });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x222830, roughness: 0.28, metalness: 0.85 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xdfb454, roughness: 0.24, metalness: 0.90 });

  if (thDef.id === 'frag') {
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 12), bodyMat);
    core.scale.set(0.95, 1.18, 0.95);
    g.add(core);
    for (let r = -1; r <= 1; r++) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.041 - Math.abs(r) * 0.005, 0.0038, 6, 14), steelMat);
      rib.rotation.x = Math.PI / 2;
      rib.position.y = r * 0.017;
      g.add(rib);
    }
    const glowBand = new THREE.Mesh(new THREE.TorusGeometry(0.043, 0.0032, 6, 14), bandMat);
    glowBand.rotation.x = Math.PI / 2;
    glowBand.position.y = 0.008;
    g.add(glowBand);
  } else if (thDef.id === 'smoke') {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.124, 14), bodyMat);
    g.add(cyl);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0375, 0.0375, 0.026, 14), bandMat);
    band.position.y = 0.014;
    g.add(band);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.008, 8), steelMat);
      vent.position.set(Math.cos(a) * 0.020, 0.064, Math.sin(a) * 0.020);
      g.add(vent);
    }
  } else if (thDef.id === 'stun') {
    const hex = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.128, 6), bodyMat);
    g.add(hex);
    for (const py of [-0.034, 0.034]) {
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.014, 12), steelMat);
      collar.position.y = py;
      g.add(collar);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.012, 8), bandMat);
      port.rotation.z = Math.PI / 2;
      port.rotation.y = a;
      port.position.set(Math.cos(a) * 0.031, 0, Math.sin(a) * 0.031);
      g.add(port);
    }
  } else {
    // Thermite armor-melting incendiary canister with glowing molten plasma window
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.037, 0.132, 12), steelMat);
    g.add(cyl);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.0372, 0.0372, 0.056, 12), bandMat);
    g.add(core);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.082, 0.008), bodyMat);
      bar.position.set(Math.cos(a) * 0.036, 0, Math.sin(a) * 0.036);
      g.add(bar);
    }
  }

  // Fuse head, striker spoon lever & brass pull-ring pin (common to all 4 tactical ordnance types)
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.020, 0.024, 10), steelMat);
  cap.position.y = 0.068;
  g.add(cap);
  const fuseHead = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.018, 0.032), steelMat);
  fuseHead.position.set(0, 0.084, 0.004);
  g.add(fuseHead);
  const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.095, 0.005), steelMat);
  spoon.position.set(0, 0.036, 0.040);
  spoon.rotation.x = 0.14;
  g.add(spoon);
  const pinRing = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.0026, 6, 14), brassMat);
  pinRing.position.set(-0.024, 0.080, 0.002);
  pinRing.rotation.y = 0.35;
  g.add(pinRing);

  g.userData = {
    pinRing,
    spoon,
    pinRestPos: pinRing.position.clone(),
    pinRestRot: pinRing.rotation.clone(),
    spoonRestPos: spoon.position.clone(),
  };

  g.scale.setScalar(scale);
  return g;
}

function addOrientedLimb(parent, pStart, pEnd, rTop, rBot, mat, isCapsule = false) {
  const dir = pEnd.clone().sub(pStart);
  const len = dir.length();
  const mid = pStart.clone().add(pEnd).multiplyScalar(0.5);
  const geo = isCapsule
    ? new THREE.CapsuleGeometry(rTop, Math.max(0.02, len - rTop * 1.4), 8, 14)
    : new THREE.CylinderGeometry(rTop, rBot, len + 0.022, 14);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(mid);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(mesh);
  return mesh;
}

/**
 * 3D 真·画中画双倍镜 (Picture-in-Picture Dual-Render Optical Scope) GLSL 着色器：
 * - 镜片内采样独立高倍离屏相机纹理 uScopeTex，镜外保留自然原 FOV 校园与 1:1 枪身！
 * - 带真实光学微桶畸变、边缘色差、随镜头后坐力与晃动动态偏移的塔科夫级 Eyebox 眼盒月牙暗影
 * - 精准刻蚀 QMK-152 3x 马蹄形发光分划 / PMII 5-25x56 狙击密位红点分划
 */
function createPipScopeMaterial(weaponId) {
  const isSniper = weaponId === 'awm';
  return new THREE.ShaderMaterial({
    transparent: false,
    depthWrite: true,
    depthTest: true,
    uniforms: {
      uScopeTex: { value: null },
      uActive: { value: 0.0 },
      uEyeShift: { value: new THREE.Vector2(0, 0) },
      uZoomStage: { value: 1.0 },
      uIsSniper: { value: isSniper ? 1.0 : 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D uScopeTex;
      uniform float uActive;
      uniform vec2 uEyeShift;
      uniform float uZoomStage;
      uniform float uIsSniper;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        vec2 p = vUv * 2.0 - 1.0;
        float r2 = dot(p, p);
        float r = sqrt(r2);
        if (r > 1.0) discard;

        // Resting un-scoped coated sapphire-emerald glass reflection
        vec3 restGlass = mix(vec3(0.05, 0.14, 0.19), vec3(0.18, 0.42, 0.48), pow(clamp(1.0 - r, 0.0, 1.0), 1.6));
        restGlass += vec3(0.28, 0.62, 0.65) * exp(-dot(p - vec2(-0.34, 0.36), p - vec2(-0.34, 0.36)) * 9.0) * 0.65;

        if (uActive < 0.02) {
          gl_FragColor = vec4(restGlass, 1.0);
          return;
        }

        // Optical barrel micro-distortion + subtle chromatic aberration near outer bezel
        vec2 distP = p * (1.0 + 0.055 * r2);
        vec2 uvC = distP * 0.5 + 0.5;
        vec2 ca = p * 0.0045 * r2;
        vec3 col;
        col.r = texture2D(uScopeTex, clamp(uvC + ca, vec2(0.002), vec2(0.998))).r;
        col.g = texture2D(uScopeTex, clamp(uvC, vec2(0.002), vec2(0.998))).g;
        col.b = texture2D(uScopeTex, clamp(uvC - ca, vec2(0.002), vec2(0.998))).b;

        // Slight crisp optical clarity boost & cool coated glass tint
        col *= vec3(0.985, 1.015, 1.025);

        // Realistic Eyebox parallax crescent shadow (shifts naturally with look sway & recoil!)
        float eyeR = length(p - uEyeShift);
        float eyebox = 1.0 - smoothstep(0.76, 0.99, eyeR);
        float rimBezel = 1.0 - smoothstep(0.91, 0.995, r);

        // Etched Precision Optical Reticle (PMII 5-25x56 vs QMK-152 3x Prismatic)
        vec2 ap = abs(p);
        float retMask = 0.0;
        vec3 retCol = vec3(0.03, 0.04, 0.05);
        float illum = 0.0;
        vec3 illumCol = vec3(1.0, 0.32, 0.22);

        if (uIsSniper > 0.5) {
          // PMII Mil-Dot Sniper Reticle: thin center stadia + heavy outer duplex posts + BDC hash marks!
          float hThin = step(ap.y, 0.0042) * step(ap.x, 0.88);
          float vThin = step(ap.x, 0.0042) * step(ap.y, 0.88);
          float hThick = step(ap.y, 0.014) * step(0.42, ap.x) * step(ap.x, 0.96);
          float vThick = step(ap.x, 0.014) * step(0.42, ap.y) * step(ap.y, 0.96);
          // BDC drop ticks at y = -0.14, -0.28, -0.42, -0.56
          float bdc = 0.0;
          for (int i = 1; i <= 4; i++) {
            float fi = float(i);
            float ty = -0.135 * fi;
            float hw = 0.085 - fi * 0.014;
            bdc += step(abs(p.y - ty), 0.0045) * step(ap.x, hw);
          }
          // Horizontal windage dots
          float wind = step(ap.y, 0.016) * step(abs(fract(ap.x * 7.5 + 0.5) - 0.5), 0.04) * step(0.08, ap.x) * step(ap.x, 0.42);
          retMask = clamp(hThin + vThin + hThick + vThick + bdc + wind, 0.0, 1.0);
          // Crisp illuminated central cross + amber/red dot
          float cDot = 1.0 - smoothstep(0.010, 0.018, r);
          float cCross = (step(ap.y, 0.0045) * step(ap.x, 0.055) + step(ap.x, 0.0045) * step(ap.y, 0.055));
          illum = clamp(cDot + cCross * 0.55, 0.0, 1.0);
          illumCol = mix(vec3(1.0, 0.36, 0.22), vec3(0.45, 0.95, 1.0), step(1.5, uZoomStage) * 0.35);
        } else {
          // QMK-152 3x Prismatic: glowing emerald-cyan tactical horseshoe + chevron + ranging stadia!
          float hPost = step(ap.y, 0.007) * step(0.24, ap.x) * step(ap.x, 0.92);
          float vPost = step(ap.x, 0.006) * step(p.y, -0.10) * step(-0.88, p.y);
          float tick1 = step(abs(p.y + 0.22), 0.005) * step(ap.x, 0.09);
          float tick2 = step(abs(p.y + 0.38), 0.005) * step(ap.x, 0.06);
          retMask = clamp(hPost + vPost + tick1 + tick2, 0.0, 1.0);
          float horse = smoothstep(0.016, 0.005, abs(r - 0.14)) * step(-0.08, p.y);
          float cDot = 1.0 - smoothstep(0.012, 0.022, r);
          illum = clamp(horse * 0.85 + cDot, 0.0, 1.0);
          illumCol = vec3(0.32, 0.98, 0.78);
        }

        col = mix(col, retCol, retMask * 0.88);
        col = mix(col, illumCol * 1.4, illum);
        // Subtle green-amber anti-reflective lens sheen at very rim
        col += vec3(0.18, 0.35, 0.28) * pow(r, 4.0) * 0.22;
        col *= eyebox * rimBezel;

        vec3 finalCol = mix(restGlass, col, uActive);
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `,
  });
}

const PIP_SCOPE_SPECS = {
  qbz191: { pos: new THREE.Vector3(0.0, 0.085, 0.0775), radius: 0.0185, adsZ: -0.156, fov1: 22, fov2: 22 },
  awm:    { pos: new THREE.Vector3(0.0, 0.090, 0.1570), radius: 0.0205, adsZ: -0.236, fov1: 16, fov2: 7.5 },
};

const REFLEX_OPTIC_SPECS = {
  akm:  { sightY: 0.080, glassZ: 0.0212, w: 0.021, h: 0.019, adsZ: -0.22 },
  s12k: { sightY: 0.084, glassZ: 0.0154, w: 0.029, h: 0.025, adsZ: -0.21 },
  mp5k: { sightY: 0.066, glassZ: 0.0115, w: 0.021, h: 0.021, adsZ: -0.19 },
};

/**
 * V3.6 1× 真透明 AR 镀膜光学反射/全息瞄准镜激光分划着色器（带 logdepthbuf 精确深度防穿模 + 叠加发光）：
 * - AKM (Kobra EKP-8-02): 俄式锐利红玉三向 T 字横杠 + 中心激光尖点
 * - S12K (EOTech EXPS3): 经典 68-MOA 镂空全息外环 + 12/3/6/9 点刻度 + 1-MOA 中心微点
 * - MP5K (Aimpoint Micro T-2): 圆形镜筒内锐利 2-MOA 精密红点
 */
function createReflexReticleMaterial(weaponId) {
  const mode = weaponId === 's12k' ? 1.0 : weaponId === 'mp5k' ? 2.0 : 0.0;
  return new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
    uniforms: {
      uEyeShift: { value: new THREE.Vector2(0, 0) },
      uAds: { value: 0.0 },
      uMode: { value: mode },
    },
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform vec2 uEyeShift;
      uniform float uAds;
      uniform float uMode;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        vec2 raw = vUv * 2.0 - 1.0;
        if (uMode > 1.5) {
          if (length(raw) > 0.92) discard;
        } else {
          if (abs(raw.x) > 0.94 || abs(raw.y) > 0.94) discard;
        }

        vec2 p = raw - uEyeShift;
        float r = length(p);
        vec2 ap = abs(p);
        float intensity = 0.0;
        vec3 col = vec3(1.0, 0.16, 0.08);

        if (uMode < 0.5) {
          // AKM Russian Kobra EKP-8-02: sharp ruby center pinpoint + horizontal T-bars + lower vertical post
          float dotCore = 1.0 - smoothstep(0.022, 0.048, r);
          float dotHalo = exp(-r * r * 140.0) * 0.42;
          float hBars = (1.0 - smoothstep(0.012, 0.026, ap.y)) * step(0.14, ap.x) * step(ap.x, 0.44);
          float vPost = (1.0 - smoothstep(0.012, 0.026, ap.x)) * step(p.y, -0.14) * step(-0.46, p.y);
          // Subtle Russian inverted chevron wings below dot
          float ch = (1.0 - smoothstep(0.012, 0.028, abs(p.y + ap.x * 0.78 + 0.015))) * step(0.045, ap.x) * step(ap.x, 0.12);
          intensity = clamp(dotCore * 1.35 + dotHalo + (hBars + vPost) * 0.92 + ch * 0.65, 0.0, 1.6);
          col = vec3(1.0, 0.15, 0.07);
        } else if (uMode < 1.5) {
          // S12K EOTech EXPS3 Holographic: 68-MOA thin ring + 4 cardinal ticks + 1-MOA pinpoint center dot
          float ring = 1.0 - smoothstep(0.012, 0.028, abs(r - 0.42));
          float ticks =
            (1.0 - smoothstep(0.011, 0.024, ap.x)) * step(0.32, ap.y) * step(ap.y, 0.54) +
            (1.0 - smoothstep(0.011, 0.024, ap.y)) * step(0.32, ap.x) * step(ap.x, 0.54);
          float cDot = 1.0 - smoothstep(0.018, 0.040, r);
          float cHalo = exp(-r * r * 180.0) * 0.35;
          intensity = clamp(ring * 0.95 + ticks * 0.95 + cDot * 1.35 + cHalo, 0.0, 1.6);
          col = vec3(1.0, 0.18, 0.09);
        } else {
          // MP5K Aimpoint Micro T-2: crisp 2-MOA pinpoint red dot
          float cDot = 1.0 - smoothstep(0.030, 0.062, r);
          float cHalo = exp(-r * r * 95.0) * 0.45;
          intensity = clamp(cDot * 1.4 + cHalo, 0.0, 1.6);
          col = vec3(1.0, 0.14, 0.09);
        }

        if (intensity < 0.015) discard;
        float gain = mix(0.65, 1.25, uAds);
        gl_FragColor = vec4(col * intensity * gain, clamp(intensity, 0.0, 1.0));
      }
    `,
  });
}

let _muzzleFlameTexCache = null;
let _barrelSmokeTexCache = null;

function getMuzzleFlameTextures() {
  if (_muzzleFlameTexCache !== null) {
    return { star: _muzzleFlameTexCache, smoke: _barrelSmokeTexCache };
  }
  if (typeof document === 'undefined') {
    _muzzleFlameTexCache = false;
    _barrelSmokeTexCache = false;
    return { star: null, smoke: null };
  }
  // 1. Crisp 128x128 HDR additive radial star-petal muzzle flame
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  const core = ctx.createRadialGradient(64, 64, 2, 64, 64, 58);
  core.addColorStop(0.0, 'rgba(255, 255, 245, 1.0)');
  core.addColorStop(0.18, 'rgba(255, 224, 142, 0.96)');
  core.addColorStop(0.45, 'rgba(255, 146, 48, 0.56)');
  core.addColorStop(0.82, 'rgba(220, 74, 18, 0.14)');
  core.addColorStop(1.0, 'rgba(180, 40, 0, 0.0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, 128, 128);
  // 4 sharp directional brake gas petals
  ctx.save();
  ctx.translate(64, 64);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI * 0.5);
    const pg = ctx.createLinearGradient(0, 0, 62, 0);
    pg.addColorStop(0, 'rgba(255, 252, 232, 0.95)');
    pg.addColorStop(0.35, 'rgba(255, 194, 88, 0.72)');
    pg.addColorStop(1.0, 'rgba(255, 110, 28, 0.0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.quadraticCurveTo(32, -4, 62, 0);
    ctx.quadraticCurveTo(32, 4, 0, 10);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  _muzzleFlameTexCache = new THREE.CanvasTexture(c);
  _muzzleFlameTexCache.colorSpace = THREE.SRGBColorSpace;
  _muzzleFlameTexCache.needsUpdate = true;

  // 2. Soft translucent heat-smoke wisp
  const sc = document.createElement('canvas');
  sc.width = 64; sc.height = 64;
  const sctx = sc.getContext('2d');
  const sg = sctx.createRadialGradient(32, 34, 4, 32, 32, 30);
  sg.addColorStop(0, 'rgba(232, 226, 214, 0.48)');
  sg.addColorStop(0.55, 'rgba(195, 190, 182, 0.18)');
  sg.addColorStop(1, 'rgba(180, 175, 170, 0.0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 64, 64);
  _barrelSmokeTexCache = new THREE.CanvasTexture(sc);
  _barrelSmokeTexCache.colorSpace = THREE.SRGBColorSpace;
  _barrelSmokeTexCache.needsUpdate = true;

  return { star: _muzzleFlameTexCache, smoke: _barrelSmokeTexCache };
}

/**
 * V3.7 1P 真实枪口三交叉星焰 + 持续射击枪口热烟（挂载在精确 Blender Muzzle 挂点，零 GC，启动预编译零卡顿）
 */
function createMuzzleFlameRig(weaponId, muzzlePos) {
  const { star, smoke } = getMuzzleFlameTextures();
  const baseHex =
    weaponId === 'awm' ? 0xffa838 :
    weaponId === 's12k' ? 0xff9e32 :
    weaponId === 'mp5k' ? 0xffb85c : 0xffad42;
  const hdrMult =
    weaponId === 'awm' ? 2.85 :
    weaponId === 's12k' ? 2.65 :
    weaponId === 'akm' ? 2.45 :
    weaponId === 'mp5k' ? 1.85 : 2.35;
  const flameColor = new THREE.Color(baseHex).multiplyScalar(hdrMult);
  const baseScale =
    weaponId === 'awm' ? 0.30 :
    weaponId === 's12k' ? 0.28 :
    weaponId === 'akm' ? 0.23 :
    weaponId === 'mp5k' ? 0.12 :
    weaponId === 'qsz92' ? 0.16 : 0.20;

  const muzzleFlame = new THREE.Group();
  muzzleFlame.position.copy(muzzlePos);
  muzzleFlame.position.z -= 0.018;

  const mat = new THREE.MeshBasicMaterial({
    color: flameColor,
    map: star || null,
    transparent: true,
    opacity: weaponId === 'mp5k' ? 0.72 : 0.98,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
  });

  // Front-facing brake star petal
  const frontStar = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), mat);
  frontStar.renderOrder = 12;
  muzzleFlame.add(frontStar);

  // Twin axial forward flame jets extending along -Z (extra-wide horizontal wing on AWM 2-chamber brake!)
  const jetLen = weaponId === 'awm' ? 1.45 : weaponId === 's12k' ? 1.32 : 1.22;
  const jetH = weaponId === 'awm' ? 0.78 : 0.62;
  const jetGeo = new THREE.PlaneGeometry(jetLen, jetH);
  jetGeo.translate(jetLen * 0.42, 0, 0);
  const jetHMesh = new THREE.Mesh(jetGeo, mat);
  jetHMesh.rotation.y = Math.PI * 0.5;
  jetHMesh.renderOrder = 12;
  muzzleFlame.add(jetHMesh);

  const jetVMesh = new THREE.Mesh(jetGeo, mat);
  jetVMesh.rotation.y = Math.PI * 0.5;
  jetVMesh.rotation.x = Math.PI * 0.5;
  jetVMesh.renderOrder = 12;
  muzzleFlame.add(jetVMesh);

  // V9.1.1 Dual angled lateral muzzle-brake V-jets for heavy/high-pressure calibers (AWM / AKM / S12K)
  if (weaponId === 'awm' || weaponId === 'akm' || weaponId === 's12k') {
    const sideLen = weaponId === 'awm' ? 1.15 : 0.92;
    const sideGeo = new THREE.PlaneGeometry(sideLen, 0.52);
    sideGeo.translate(sideLen * 0.40, 0, 0);
    for (const sgn of [-1, 1]) {
      const sJet = new THREE.Mesh(sideGeo, mat);
      sJet.rotation.y = Math.PI * 0.5 + sgn * 0.95;
      sJet.renderOrder = 12;
      muzzleFlame.add(sJet);
    }
  }

  // Keep visible=true & hide via zero scale so boot renderer.compile pre-warms PSO cleanly!
  muzzleFlame.scale.setScalar(0);

  const smokeMat = new THREE.MeshBasicMaterial({
    color: 0xe6e0d4,
    map: smoke || null,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const barrelSmoke = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), smokeMat);
  barrelSmoke.position.copy(muzzlePos);
  barrelSmoke.position.y += 0.025;
  barrelSmoke.position.z -= 0.015;
  barrelSmoke.renderOrder = 11;
  barrelSmoke.scale.setScalar(0);

  return { muzzleFlame, muzzleBaseScale: baseScale, barrelSmoke, barrelSmokeMat: smokeMat };
}

/**
 * 构建极致颗粒度的第一人称写实双臂：
 * - 支持角色服装皮肤联动：省丹中校服（蓝白双杠）/ 小姨子·人形态（墨绿纯棉卫衣）/ 小姨子·奶蛙形态（墨绿卫衣 + 奶蛙金黄手指！）
 * - 3 节指骨（近节/中节/远节 + 指甲床）写实五指，精准抓握每把 1:1 武器专属握把与护木（含 MP5K 垂直前握把！）
 * - 独立暴露 leftGroup / rightGroup，供 1P 分步战术换弹、H&K Slap 拍拉柄与 AWM 旋转拉栓实时动画驱动！
 */
function buildFirstPersonHands(tex, isSmg, gripPos = null, forePos = null, verticalFore = false, operatorId = 'student', gripMode = null) {
  const mode = gripMode || (verticalFore ? 'vfg' : 'rifle');
  const hands = new THREE.Group();
  const isXiaoyizi = operatorId === 'xiaoyizi_human' || operatorId === 'xiaoyizi_frog';
  const isFrog = operatorId === 'xiaoyizi_frog';

  const skinMat = new THREE.MeshStandardMaterial({
    color: isFrog ? 0xfec11a : 0xf7dfcc,
    map: isFrog ? null : (tex.skinTone || null),
    roughness: isFrog ? 0.44 : 0.58,
    metalness: 0.02,
  });
  const nailMat = new THREE.MeshStandardMaterial({
    color: isFrog ? 0xffd54f : 0xfbe8dc,
    roughness: 0.34,
    metalness: 0.04,
  });
  const gloveMat = new THREE.MeshStandardMaterial({
    color: 0x1e242c,
    map: tex.bootLeather || tex.nylon || null,
    bumpMap: tex.clothWrinkleBump || null,
    bumpScale: 0.009,
    roughness: 0.56,
    metalness: 0.14,
  });
  const knuckleMat = new THREE.MeshStandardMaterial({
    color: 0x2c333c,
    map: tex.bootLeather || null,
    roughness: 0.28,
    metalness: 0.58,
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: isXiaoyizi ? 0x1b563c : 0x3b5878,
    map: tex.nylon || null,
    bumpMap: tex.clothWrinkleBump || null,
    bumpScale: 0.011,
    roughness: 0.86,
  });
  const sleeveMat = new THREE.MeshStandardMaterial({
    color: isXiaoyizi ? 0x246e4e : 0x6c92b5,
    map: tex.nylon || null,
    bumpMap: tex.clothWrinkleBump || null,
    bumpScale: 0.015,
    roughness: 0.88,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0xeae5d8,
    roughness: 0.80,
  });
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x15191f, roughness: 0.45, metalness: 0.35 });

  const addThreePhalanxFinger = (parent, p0, p1, p2, p3, r0) => {
    addOrientedLimb(parent, p0, p1, r0, r0 * 0.92, gloveMat, true);
    addOrientedLimb(parent, p1, p2, r0 * 0.90, r0 * 0.82, skinMat, true);
    addOrientedLimb(parent, p2, p3, r0 * 0.80, r0 * 0.66, skinMat, true);
    const nail = new THREE.Mesh(new THREE.SphereGeometry(r0 * 0.58, 7, 6), nailMat);
    nail.scale.set(0.95, 0.45, 1.18);
    nail.position.copy(p3).add(new THREE.Vector3(0, r0 * 0.35, 0));
    parent.add(nail);
  };

  // =========================================================================
  // 1. Right Trigger / Reverse-Grip Karambit Hand (locked to weapon GripSocket!)
  // =========================================================================
  const rGroup = new THREE.Group();
  let karambitFingers = null;
  if (mode === 'karambit') {
    // V5.9 Authentic CS:GO / CS2 Reverse-Grip Karambit Right Hand:
    // - Index finger threads coaxially through the top brass retention ring (0.012, 0.022, 0.010)
    // - Middle/Ring/Pinky + Thumb live inside `karambitFingers` sub-group so they OPEN cleanly during 360° ring-spins!
    const rPalmPos = new THREE.Vector3(0.030, -0.032, 0.026);
    const rWristPos = new THREE.Vector3(0.072, -0.088, 0.112);
    const rElbowPos = new THREE.Vector3(0.185, -0.235, 0.420);
    const rShoulderPos = new THREE.Vector3(0.540, -0.480, 1.080);

    const rPalm = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.038, 8, 14), gloveMat);
    rPalm.rotation.set(0.22, 0.15, -0.18);
    rPalm.scale.set(0.92, 1.04, 1.06);
    rPalm.position.copy(rPalmPos);
    rGroup.add(rPalm);

    const rKnuckle = new THREE.Mesh(new THREE.CapsuleGeometry(0.010, 0.044, 5, 12), knuckleMat);
    rKnuckle.rotation.set(0.16, 0.10, 0.12);
    rKnuckle.position.set(rPalmPos.x + 0.008, rPalmPos.y + 0.008, rPalmPos.z - 0.016);
    rGroup.add(rKnuckle);

    // Fixed 3-phalanx Index Finger hooked coaxially THROUGH the brass ring (hole along X at (0.012, 0.022, 0.010))
    addThreePhalanxFinger(
      rGroup,
      new THREE.Vector3(0.032, 0.018, 0.022),
      new THREE.Vector3(0.012, 0.022, 0.010),
      new THREE.Vector3(-0.006, 0.018, 0.004),
      new THREE.Vector3(-0.006, 0.004, 0.006),
      0.0082
    );

    // Articulated Catch Fingers Pivot (Middle / Ring / Pinky / Thumb open outward when ring-spinning!)
    karambitFingers = new THREE.Group();
    const kfOrigin = new THREE.Vector3(0.030, -0.030, 0.016);
    karambitFingers.position.copy(kfOrigin);
    const rel = (x, y, z) => new THREE.Vector3(x - kfOrigin.x, y - kfOrigin.y, z - kfOrigin.z);
    for (let f = 0; f < 3; f++) {
      const fy = -0.008 - f * 0.018;
      const fz = 0.014 + f * 0.003;
      addThreePhalanxFinger(
        karambitFingers,
        rel(0.028, fy, fz + 0.006),
        rel(0.014, fy - 0.002, fz - 0.018),
        rel(-0.004, fy - 0.003, fz - 0.012),
        rel(0.002, fy - 0.003, fz + 0.002),
        0.0080 - f * 0.0004
      );
    }
    // Opposable thumb capping the upper spine right under the retention ring
    addOrientedLimb(karambitFingers, rel(0.018, -0.004, 0.030), rel(0.002, 0.004, 0.022), 0.0094, 0.0084, gloveMat, true);
    addOrientedLimb(karambitFingers, rel(0.002, 0.004, 0.022), rel(-0.006, 0.000, 0.006), 0.0082, 0.0068, skinMat, true);
    rGroup.add(karambitFingers);

    addOrientedLimb(rGroup, rPalmPos, rWristPos, 0.030, 0.036, cuffMat, false);
    addOrientedLimb(rGroup, rWristPos, rElbowPos, 0.037, 0.044, sleeveMat, true);
    addOrientedLimb(rGroup, rElbowPos, rShoulderPos, 0.044, 0.052, sleeveMat, false);
    if (!isXiaoyizi) {
      for (const off of [-0.009, 0.009]) {
        addOrientedLimb(
          rGroup,
          rWristPos.clone().add(new THREE.Vector3(0.028, 0.024 + off, 0)),
          rElbowPos.clone().add(new THREE.Vector3(0.033, 0.026 + off, 0)),
          0.0046, 0.0046, stripeMat, false
        );
        addOrientedLimb(
          rGroup,
          rElbowPos.clone().add(new THREE.Vector3(0.033, 0.026 + off, 0)),
          rShoulderPos.clone().add(new THREE.Vector3(0.038, 0.028 + off, 0)),
          0.0048, 0.0048, stripeMat, false
        );
      }
    }
  } else {
    const gP = gripPos || new THREE.Vector3(0, -0.082, isSmg ? 0.07 : 0.095);
    const rPalmPos = new THREE.Vector3(gP.x + 0.020, gP.y + 0.002, gP.z + 0.012);
    const rWristPos = rPalmPos.clone().add(new THREE.Vector3(0.044, -0.052, 0.086));
    const rElbowPos = rWristPos.clone().add(new THREE.Vector3(0.095, -0.105, 0.205));

    const rPalm = new THREE.Mesh(new THREE.CapsuleGeometry(0.027, 0.036, 8, 14), gloveMat);
    rPalm.scale.set(0.94, 1.0, 1.14);
    rPalm.position.copy(rPalmPos);
    rGroup.add(rPalm);
    const rKnuckle = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.044, 5, 12), knuckleMat);
    rKnuckle.rotation.z = Math.PI / 2;
    rKnuckle.position.set(rPalmPos.x + 0.006, rPalmPos.y + 0.024, rPalmPos.z - 0.014);
    rGroup.add(rKnuckle);
    // 3-phalanx trigger index finger curved onto trigger!
    addThreePhalanxFinger(
      rGroup,
      new THREE.Vector3(rPalmPos.x + 0.008, rPalmPos.y + 0.026, rPalmPos.z - 0.018),
      new THREE.Vector3(rPalmPos.x + 0.005, rPalmPos.y + 0.032, rPalmPos.z - 0.046),
      new THREE.Vector3(rPalmPos.x - 0.008, rPalmPos.y + 0.028, rPalmPos.z - 0.062),
      new THREE.Vector3(rPalmPos.x - 0.018, rPalmPos.y + 0.022, rPalmPos.z - 0.058),
      0.0082
    );
    // Middle, Ring, Pinky curled tightly around pistol grip
    for (let f = 0; f < 3; f++) {
      const fy = rPalmPos.y + 0.010 - f * 0.0175;
      addThreePhalanxFinger(
        rGroup,
        new THREE.Vector3(rPalmPos.x + 0.006, fy, rPalmPos.z - 0.014),
        new THREE.Vector3(rPalmPos.x - 0.016, fy - 0.002, rPalmPos.z - 0.028),
        new THREE.Vector3(rPalmPos.x - 0.034, fy - 0.004, rPalmPos.z - 0.018),
        new THREE.Vector3(rPalmPos.x - 0.032, fy - 0.004, rPalmPos.z - 0.002),
        0.0080 - f * 0.0005
      );
    }
    // Opposable thumb wrapping over grip backstrap
    addOrientedLimb(rGroup, new THREE.Vector3(rPalmPos.x - 0.010, rPalmPos.y + 0.014, rPalmPos.z + 0.012),
      new THREE.Vector3(rPalmPos.x - 0.026, rPalmPos.y + 0.024, rPalmPos.z - 0.002), 0.0096, 0.0086, gloveMat, true);
    addOrientedLimb(rGroup, new THREE.Vector3(rPalmPos.x - 0.026, rPalmPos.y + 0.024, rPalmPos.z - 0.002),
      new THREE.Vector3(rPalmPos.x - 0.034, rPalmPos.y + 0.020, rPalmPos.z - 0.022), 0.0084, 0.0070, skinMat, true);

    addOrientedLimb(rGroup, rPalmPos, rWristPos, 0.030, 0.036, cuffMat, false);
    addOrientedLimb(rGroup, rWristPos, rElbowPos, 0.037, 0.044, sleeveMat, true);
    if (!isXiaoyizi) {
      for (const off of [-0.009, 0.009]) {
        addOrientedLimb(
          rGroup,
          rWristPos.clone().add(new THREE.Vector3(0.028, 0.024 + off, 0)),
          rElbowPos.clone().add(new THREE.Vector3(0.033, 0.026 + off, 0)),
          0.0046, 0.0046, stripeMat, false
        );
      }
    }
  }
  hands.add(rGroup);

  // =========================================================================
  // 2. Left Support Hand (V5.1: 5 Dedicated Ergonomic Grip Modes — Rifle C-Clamp / MP5K VFG / Combat Thumbs-Forward Pistol / Karambit CQB Parry Guard / Grenade Pin-Ready Hold!)
  // =========================================================================
  const lGroup = new THREE.Group();
  const fP = forePos || new THREE.Vector3(0, -0.026, isSmg ? -0.15 : -0.235);
  const lPalmPos = mode === 'pistol'
    ? new THREE.Vector3(fP.x - 0.022, fP.y - 0.004, fP.z + 0.010)
    : mode === 'karambit'
    ? new THREE.Vector3(fP.x, fP.y, fP.z)
    : mode === 'grenade'
    ? new THREE.Vector3(fP.x - 0.016, fP.y - 0.004, fP.z + 0.012)
    : mode === 'vfg'
    ? new THREE.Vector3(fP.x - 0.022, fP.y - 0.006, fP.z + 0.006)
    : new THREE.Vector3(fP.x - 0.022, fP.y - 0.014, fP.z);
  const lWristPos = mode === 'pistol'
    ? lPalmPos.clone().add(new THREE.Vector3(-0.072, -0.044, 0.086))
    : mode === 'karambit'
    ? lPalmPos.clone().add(new THREE.Vector3(-0.078, -0.068, 0.095))
    : mode === 'grenade'
    ? lPalmPos.clone().add(new THREE.Vector3(-0.068, -0.056, 0.082))
    : lPalmPos.clone().add(new THREE.Vector3(-0.066, -0.064, 0.078));
  const lElbowPos = mode === 'karambit'
    ? lWristPos.clone().add(new THREE.Vector3(-0.165, -0.195, 0.310))
    : lWristPos.clone().add(new THREE.Vector3(-0.148, -0.146, 0.185));

  const lPalm = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.040, 8, 14), gloveMat);
  if (mode === 'pistol') {
    lPalm.rotation.set(0.28, 0.36, 0.18);
  } else if (mode === 'karambit') {
    lPalm.rotation.set(0.45, -0.22, -0.35);
  } else if (mode === 'grenade') {
    lPalm.rotation.set(0.55, 0.42, -0.24);
  } else {
    lPalm.rotation.x = mode === 'vfg' ? 0.15 : Math.PI / 2;
  }
  lPalm.scale.set(1.04, 1.0, 0.84);
  lPalm.position.copy(lPalmPos);
  lGroup.add(lPalm);
  const lThenar = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), skinMat);
  lThenar.scale.set(1.0, 0.85, 1.20);
  lThenar.position.set(lPalmPos.x - 0.005, lPalmPos.y + 0.014, lPalmPos.z + 0.018);
  lGroup.add(lThenar);

  if (mode === 'pistol') {
    // Authentic Thumbs-Forward Combat Pistol Support Grip (wraps cleanly around front of right fingers, ZERO palm clipping!)
    for (let f = 0; f < 4; f++) {
      const fy = lPalmPos.y + 0.022 - f * 0.0155;
      addThreePhalanxFinger(
        lGroup,
        new THREE.Vector3(lPalmPos.x - 0.004, fy, lPalmPos.z - 0.018),
        new THREE.Vector3(lPalmPos.x + 0.018, fy, lPalmPos.z - 0.036),
        new THREE.Vector3(lPalmPos.x + 0.044, fy - 0.002, lPalmPos.z - 0.030),
        new THREE.Vector3(lPalmPos.x + 0.048, fy - 0.003, lPalmPos.z - 0.010),
        0.0078 - f * 0.0004
      );
    }
    // Left support thumb extended forward along pistol frame rail!
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x - 0.002, lPalmPos.y + 0.028, lPalmPos.z + 0.004),
      new THREE.Vector3(lPalmPos.x + 0.008, lPalmPos.y + 0.046, lPalmPos.z - 0.022), 0.0094, 0.0084, gloveMat, true);
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x + 0.008, lPalmPos.y + 0.046, lPalmPos.z - 0.022),
      new THREE.Vector3(lPalmPos.x + 0.010, lPalmPos.y + 0.056, lPalmPos.z - 0.058), 0.0080, 0.0066, skinMat, true);
  } else if (mode === 'karambit') {
    // Open-palm tactical CQB guard / parry hand (natural relaxed arcade, NOT clutching thin air!)
    for (let f = 0; f < 4; f++) {
      const fx = lPalmPos.x - 0.012 + f * 0.014;
      const fz = lPalmPos.z - 0.014 - f * 0.004;
      addThreePhalanxFinger(
        lGroup,
        new THREE.Vector3(fx, lPalmPos.y + 0.016, fz),
        new THREE.Vector3(fx + 0.008, lPalmPos.y + 0.036, fz - 0.022),
        new THREE.Vector3(fx + 0.018, lPalmPos.y + 0.046, fz - 0.038),
        new THREE.Vector3(fx + 0.028, lPalmPos.y + 0.044, fz - 0.046),
        0.0076 - f * 0.0004
      );
    }
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x + 0.014, lPalmPos.y + 0.008, lPalmPos.z + 0.004),
      new THREE.Vector3(lPalmPos.x + 0.034, lPalmPos.y + 0.016, lPalmPos.z - 0.016), 0.0090, 0.0080, gloveMat, true);
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x + 0.034, lPalmPos.y + 0.016, lPalmPos.z - 0.016),
      new THREE.Vector3(lPalmPos.x + 0.046, lPalmPos.y + 0.022, lPalmPos.z - 0.036), 0.0078, 0.0064, skinMat, true);
  } else if (mode === 'grenade') {
    // Pin-ready index finger & thumb poised at brass pull-ring while lower fingers curl naturally!
    addThreePhalanxFinger(
      lGroup,
      new THREE.Vector3(lPalmPos.x + 0.006, lPalmPos.y + 0.022, lPalmPos.z - 0.010),
      new THREE.Vector3(lPalmPos.x + 0.028, lPalmPos.y + 0.036, lPalmPos.z - 0.022),
      new THREE.Vector3(lPalmPos.x + 0.048, lPalmPos.y + 0.038, lPalmPos.z - 0.016),
      new THREE.Vector3(lPalmPos.x + 0.042, lPalmPos.y + 0.028, lPalmPos.z - 0.004),
      0.0080
    );
    for (let f = 1; f < 4; f++) {
      const fy = lPalmPos.y + 0.014 - f * 0.0145;
      addThreePhalanxFinger(
        lGroup,
        new THREE.Vector3(lPalmPos.x + 0.002, fy, lPalmPos.z - 0.012),
        new THREE.Vector3(lPalmPos.x + 0.018, fy - 0.004, lPalmPos.z - 0.022),
        new THREE.Vector3(lPalmPos.x + 0.024, fy - 0.008, lPalmPos.z - 0.010),
        new THREE.Vector3(lPalmPos.x + 0.014, fy - 0.008, lPalmPos.z + 0.002),
        0.0076 - f * 0.0004
      );
    }
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x + 0.008, lPalmPos.y + 0.026, lPalmPos.z + 0.008),
      new THREE.Vector3(lPalmPos.x + 0.028, lPalmPos.y + 0.042, lPalmPos.z - 0.002), 0.0092, 0.0082, gloveMat, true);
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x + 0.028, lPalmPos.y + 0.042, lPalmPos.z - 0.002),
      new THREE.Vector3(lPalmPos.x + 0.044, lPalmPos.y + 0.040, lPalmPos.z - 0.014), 0.0080, 0.0066, skinMat, true);
  } else if (mode === 'vfg') {
    // Wrap 4 sculpted 3-phalanx fingers horizontally around MP5K's signature vertical foregrip!
    for (let f = 0; f < 4; f++) {
      const fy = lPalmPos.y + 0.026 - f * 0.0165;
      addThreePhalanxFinger(
        lGroup,
        new THREE.Vector3(lPalmPos.x - 0.008, fy, lPalmPos.z - 0.014),
        new THREE.Vector3(lPalmPos.x + 0.016, fy, lPalmPos.z - 0.028),
        new THREE.Vector3(lPalmPos.x + 0.036, fy, lPalmPos.z - 0.014),
        new THREE.Vector3(lPalmPos.x + 0.034, fy, lPalmPos.z + 0.004),
        0.0082 - f * 0.0004
      );
    }
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x - 0.006, lPalmPos.y + 0.028, lPalmPos.z + 0.014),
      new THREE.Vector3(lPalmPos.x + 0.016, lPalmPos.y + 0.036, lPalmPos.z + 0.008), 0.010, 0.0088, gloveMat, true);
    addOrientedLimb(lGroup, new THREE.Vector3(lPalmPos.x + 0.016, lPalmPos.y + 0.036, lPalmPos.z + 0.008),
      new THREE.Vector3(lPalmPos.x + 0.032, lPalmPos.y + 0.032, lPalmPos.z - 0.010), 0.0086, 0.0070, skinMat, true);
  } else {
    // Underhand C-clamp cradle on rifle/shotgun handguard (4 sculpted 3-phalanx fingers + opposable thumb!)
    for (let f = 0; f < 4; f++) {
      const fz = lPalmPos.z - 0.027 + f * 0.0182;
      const kPos = new THREE.Vector3(lPalmPos.x - 0.014, lPalmPos.y - 0.008, fz);
      const p1 = new THREE.Vector3(lPalmPos.x + 0.022, lPalmPos.y - 0.012, fz);
      const p2 = new THREE.Vector3(lPalmPos.x + 0.044, lPalmPos.y + 0.008, fz);
      const p3 = new THREE.Vector3(lPalmPos.x + 0.046, lPalmPos.y + 0.026, fz);
      addThreePhalanxFinger(lGroup, kPos, p1, p2, p3, 0.0084 - f * 0.0003);
      const kShell = new THREE.Mesh(new THREE.SphereGeometry(0.0092, 8, 6), knuckleMat);
      kShell.scale.set(0.75, 1.0, 0.95);
      kShell.position.set(lPalmPos.x - 0.022, lPalmPos.y - 0.002, fz);
      lGroup.add(kShell);
    }
    const tBase = new THREE.Vector3(lPalmPos.x - 0.012, lPalmPos.y + 0.018, lPalmPos.z + 0.018);
    const tMid = new THREE.Vector3(lPalmPos.x - 0.010, lPalmPos.y + 0.042, lPalmPos.z + 0.002);
    const tTip = new THREE.Vector3(lPalmPos.x + 0.008, lPalmPos.y + 0.052, lPalmPos.z - 0.020);
    addOrientedLimb(lGroup, tBase, tMid, 0.0102, 0.0090, gloveMat, true);
    addOrientedLimb(lGroup, tMid, tTip, 0.0088, 0.0072, skinMat, true);
  }

  // Retro 1998 Casio-Style Octagonal Digital Watch (16:40 · SDZ) on left wrist!
  const watchPos = lPalmPos.clone().lerp(lWristPos, 0.56);
  const armDir = lElbowPos.clone().sub(lPalmPos).normalize();
  const watchStrap = new THREE.Mesh(new THREE.CylinderGeometry(0.0355, 0.0365, 0.022, 16), strapMat);
  watchStrap.position.copy(watchPos);
  watchStrap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), armDir);
  lGroup.add(watchStrap);

  const watchHead = new THREE.Group();
  watchHead.position.copy(watchPos).add(new THREE.Vector3(0.022, 0.026, -0.008));
  watchHead.rotation.set(-0.55, 0.42, -0.25);
  const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.021, 0.009, 8), knuckleMat);
  bezel.rotation.x = Math.PI / 2;
  bezel.rotation.y = Math.PI / 8;
  watchHead.add(bezel);
  // Metallic side pushers
  for (const sy of [-0.012, 0.012]) {
    const pusher = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.006, 6), nailMat);
    pusher.rotation.z = Math.PI / 2;
    pusher.position.set(0.021, sy, 0);
    watchHead.add(pusher);
  }
  const dial = new THREE.Mesh(
    new THREE.CircleGeometry(0.016, 16),
    new THREE.MeshStandardMaterial({
      map: tex.watchDial || null,
      emissive: 0x7ce2ec,
      emissiveMap: tex.watchDial || null,
      emissiveIntensity: 1.05,
      roughness: 0.14,
    })
  );
  dial.position.z = 0.005;
  watchHead.add(dial);
  lGroup.add(watchHead);

  // Ribbed knit cuff + sleeve (school tracksuit twin stripes OR Xiaoyizi forest-green cotton hoodie!)
  addOrientedLimb(lGroup, lPalmPos, lWristPos, 0.031, 0.036, cuffMat, false);
  addOrientedLimb(lGroup, lWristPos, lElbowPos, 0.037, 0.044, sleeveMat, true);
  const lShoulderPos = mode === 'karambit' ? new THREE.Vector3(-0.540, -0.480, 1.060) : null;
  if (lShoulderPos) {
    addOrientedLimb(lGroup, lElbowPos, lShoulderPos, 0.044, 0.052, sleeveMat, false);
  }
  if (!isXiaoyizi) {
    for (const off of [-0.009, 0.009]) {
      addOrientedLimb(
        lGroup,
        lWristPos.clone().add(new THREE.Vector3(-0.024, 0.024 + off, -0.008)),
        lElbowPos.clone().add(new THREE.Vector3(-0.028, 0.026 + off, -0.010)),
        0.0046, 0.0046, stripeMat, false
      );
      if (lShoulderPos) {
        addOrientedLimb(
          lGroup,
          lElbowPos.clone().add(new THREE.Vector3(-0.028, 0.026 + off, -0.010)),
          lShoulderPos.clone().add(new THREE.Vector3(-0.034, 0.028 + off, -0.012)),
          0.0048, 0.0048, stripeMat, false
        );
      }
    }
  }
  hands.add(lGroup);

  return { group: hands, leftGroup: lGroup, rightGroup: rGroup, karambitFingers };
}

/**
 * 构建 1:1 高精 Blender 武器模型（浏览器优先加载 public/assets/sdz_weapons.glb，Node 无头回退程序化多部件模型）
 * - isViewModel=true: 克隆完整 1:1 武器（含可动复进枪机 Bolt、独立弹匣 Mag、真画中画 PiP 目镜圆盘、侧置 VFD 弹药屏、PEQ 激光束与落点、摇摆 013 IC 卡挂饰与角色联动 3 指节双手）
 * - isViewModel=false (3P Bot/联机): 材质合批为 2–4 Draw Call 并附带精确 GripSocket / ForeSocket 供 2-Bone 骨骼 IK 抓握！
 */
export function buildWeaponMesh(weaponId, isViewModel = false, operatorId = 'student', subVariant = null) {
  const cacheKey3P = subVariant ? `${weaponId}:${subVariant}` : weaponId;
  if (!isViewModel && WEAPON_3P_CACHE.has(cacheKey3P)) {
    return WEAPON_3P_CACHE.get(cacheKey3P).clone();
  }
  const def = WEAPON_DEFS[weaponId] || WEAPON_DEFS.qbz191;
  const tex = getDreamcoreTextures();

  // =========================================================================
  // V4.0 Dedicated High-Craft Builders for Slot 6 (QSZ-92G Sidearm), Slot 7 (Karambit Melee) & Slot 8 (Equippable Throwables)
  // =========================================================================
  if (def.id === 'qsz92') {
    const g = new THREE.Group();
    const slideMat = new THREE.MeshStandardMaterial({ color: 0xbcc6d0, map: tex.gunmetal || null, metalness: 0.86, roughness: 0.24 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1c2128, map: tex.nylon || null, metalness: 0.26, roughness: 0.56 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x161a20, metalness: 0.88, roughness: 0.22 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdce4ec, metalness: 0.94, roughness: 0.14 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xe3b84f, metalness: 0.88, roughness: 0.22 });
    const tritiumMat = new THREE.MeshBasicMaterial({ color: 0x62ff9e });
    const smokeMagMat = new THREE.MeshStandardMaterial({ color: 0x1e262e, transparent: true, opacity: 0.54, roughness: 0.18 });

    // Sculpted polymer dustcover + beaver-tail lower frame + under-barrel Picatinny rail
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.026, 0.195), frameMat);
    frame.position.set(0, -0.004, -0.026);
    g.add(frame);
    const dustRail = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.008, 0.068), steelMat);
    dustRail.position.set(0, -0.019, -0.088);
    g.add(dustRail);
    for (let i = 0; i < 4; i++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.004, 0.007), frameMat);
      slot.position.set(0, -0.022, -0.064 - i * 0.015);
      g.add(slot);
    }

    // Reciprocating Brushed-Silver Slide (bolt ref kicks back on every shot!)
    const bolt = new THREE.Group();
    const slideMain = new THREE.Mesh(new THREE.BoxGeometry(0.031, 0.030, 0.198), slideMat);
    slideMain.position.set(0, 0.021, -0.028);
    bolt.add(slideMain);
    const slideTop = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.006, 0.194), slideMat);
    slideTop.position.set(0, 0.037, -0.028);
    bolt.add(slideTop);
    // Front & rear cocking serrations
    for (let s = 0; s < 6; s++) {
      const ser = new THREE.Mesh(new THREE.BoxGeometry(0.0325, 0.020, 0.003), steelMat);
      ser.position.set(0, 0.021, 0.020 + s * 0.0075);
      bolt.add(ser);
    }
    // Tritium 3-dot iron sights (rear notch + front post)
    const rearSightL = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.010, 0.012), steelMat);
    rearSightL.position.set(-0.0075, 0.044, 0.056);
    const rearSightR = rearSightL.clone();
    rearSightR.position.x = 0.0075;
    bolt.add(rearSightL, rearSightR);
    for (const sx of [-0.0075, 0.0075]) {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.0018, 8), tritiumMat);
      dot.position.set(sx, 0.044, 0.0625);
      bolt.add(dot);
    }
    const frontPost = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.011, 0.010), steelMat);
    frontPost.position.set(0, 0.044, -0.118);
    bolt.add(frontPost);
    const frontDot = new THREE.Mesh(new THREE.CircleGeometry(0.0020, 8), new THREE.MeshBasicMaterial({ color: 0xff5a38 }));
    frontDot.position.set(0, 0.045, -0.1125);
    bolt.add(frontDot);
    g.add(bolt);

    // Chrome chamber barrel hood & muzzle crown
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.0072, 0.0076, 0.135, 12), chromeMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.022, -0.068);
    g.add(barrel);
    const chamberHood = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.012, 0.036), chromeMat);
    chamberHood.position.set(0.003, 0.034, -0.018);
    g.add(chamberHood);
    const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.016, 0.014), steelMat);
    hammer.position.set(0, 0.022, 0.072);
    hammer.rotation.x = -0.35;
    g.add(hammer);

    // Ergonomic Grip, Trigger Guard, Curved Trigger & Removably Animated 15-rd Magazine!
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.112, 0.046), frameMat);
    grip.position.set(0, -0.066, 0.038);
    grip.rotation.x = 0.24;
    g.add(grip);
    const trigGuardB = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.005, 0.056), frameMat);
    trigGuardB.position.set(0, -0.044, -0.016);
    const trigGuardF = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.032, 0.005), frameMat);
    trigGuardF.position.set(0, -0.028, -0.044);
    const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.022, 0.007), brassMat);
    trigger.position.set(0, -0.028, -0.012);
    trigger.rotation.x = 0.28;
    g.add(trigGuardB, trigGuardF, trigger);

    const mag = new THREE.Group();
    mag.position.set(0, -0.074, 0.040);
    mag.rotation.x = 0.24;
    const magBody = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.110, 0.032), smokeMagMat);
    mag.add(magBody);
    const magPlate = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.010, 0.040), steelMat);
    magPlate.position.y = -0.056;
    mag.add(magPlate);
    for (let r = 0; r < 4; r++) {
      const rd = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.024, 6), brassMat);
      rd.rotation.x = Math.PI / 2;
      rd.position.set(r % 2 ? 0.003 : -0.003, 0.034 - r * 0.018, 0);
      mag.add(rd);
    }
    g.add(mag);

    // Compact under-barrel tactical micro-laser module
    const laserMod = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.020, 0.054), steelMat);
    laserMod.position.set(0, -0.030, -0.088);
    g.add(laserMod);

    const muzzlePos = new THREE.Vector3(0, 0.022, -0.140);
    if (!isViewModel) {
      const batched = mergeGroupByMaterial(g);
      batched.userData = { muzzleZ: -0.145, gripSockets: WEAPON_GRIP_SOCKETS.qsz92 };
      WEAPON_3P_CACHE.set(cacheKey3P, batched);
      return batched.clone();
    }

    // 1P Laser Pivot, Side Mini-OLED Counter, 013 Charm, 1P Two-Handed Pistol Grip & Muzzle Flame
    const laserPivot = new THREE.Group();
    laserPivot.position.set(0, -0.030, -0.116);
    const beamGeo = new THREE.CylinderGeometry(0.0012, 0.0012, 1.0, 6);
    beamGeo.rotateX(Math.PI / 2);
    beamGeo.translate(0, 0, -0.5);
    const laserBeam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({ color: def.laserColor, transparent: true, opacity: 0.36, depthWrite: false })
    );
    laserBeam.scale.z = 26;
    const laserDot = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 5), new THREE.MeshBasicMaterial({ color: def.laserColor }));
    laserDot.position.set(0, 0, -26);
    laserPivot.add(laserBeam, laserDot);
    g.add(laserPivot);

    const ammoLCD = createWeaponAmmoLCD(def.magSize, def.lcdColor);
    const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.018, 0.034), steelMat);
    lcdBezel.position.set(-0.018, 0.021, 0.012);
    const lcdScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.030, 0.015), new THREE.MeshBasicMaterial({ map: ammoLCD.texture || null }));
    lcdScreen.rotation.y = -Math.PI / 2;
    lcdScreen.position.set(-0.0215, 0.021, 0.012);
    g.add(lcdBezel, lcdScreen);

    const charmPivot = new THREE.Group();
    charmPivot.position.set(-0.016, -0.010, -0.052);
    const cRing = new THREE.Mesh(new THREE.TorusGeometry(0.006, 0.0014, 6, 10), brassMat);
    const cCard = new THREE.Mesh(
      new THREE.BoxGeometry(0.003, 0.032, 0.022),
      new THREE.MeshStandardMaterial({ map: tex.icCard || null, emissive: 0x265e78, emissiveIntensity: 0.35, roughness: 0.25 })
    );
    cCard.position.set(-0.003, -0.022, 0);
    charmPivot.add(cRing, cCard);
    g.add(charmPivot);

    const builtHands = buildFirstPersonHands(
      tex,
      true,
      new THREE.Vector3(0, -0.068, 0.044),
      new THREE.Vector3(-0.010, -0.072, 0.032),
      false,
      operatorId,
      'pistol'
    );
    g.add(builtHands.group);

    const flameRig = createMuzzleFlameRig('mp5k', muzzlePos);
    g.add(flameRig.muzzleFlame, flameRig.barrelSmoke);

    g.userData = {
      muzzleZ: -0.145,
      bolt,
      boltRestPos: new THREE.Vector3(0, 0, 0),
      boltRestZ: 0,
      mag,
      magRestPos: mag.position.clone(),
      leftHandGroup: builtHands.leftGroup,
      rightHandGroup: builtHands.rightGroup,
      laserPivot,
      laserBeam,
      laserDot,
      ammoLCD,
      charmPivot,
      sightPos: new THREE.Vector3(0, 0.045, 0.05),
      reflexSpec: { adsZ: -0.31 },
      muzzleFlame: flameRig.muzzleFlame,
      muzzleBaseScale: 0.11,
      barrelSmoke: flameRig.barrelSmoke,
      barrelSmokeMat: flameRig.barrelSmokeMat,
      muzzleRestPos: muzzlePos.clone(),
      gripSockets: WEAPON_GRIP_SOCKETS.qsz92,
    };
    return g;
  }

  if (def.id === 'karambit') {
    const g = new THREE.Group();
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x62d6dc,
      map: tex.gunmetal || null,
      emissive: 0x0d3640,
      emissiveIntensity: 0.26,
      metalness: 0.92,
      roughness: 0.15,
    });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xeef9ff, metalness: 0.96, roughness: 0.09 });
    const fullerMat = new THREE.MeshStandardMaterial({ color: 0x18323e, metalness: 0.85, roughness: 0.28 });
    const g10Mat = new THREE.MeshStandardMaterial({ color: 0x1b2128, map: tex.nylon || null, roughness: 0.62, metalness: 0.18 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xdcb252, metalness: 0.90, roughness: 0.20 });

    // V5.9 Authentic CS:GO/CS2 Reverse-Grip Karambit:
    // Pivot sits coaxially at the top brass index-finger retention ring (0.012, 0.022, 0.010)
    // so knifePivot.rotation.x whips the entire knife cleanly around the index finger!
    const knifePivot = new THREE.Group();
    knifePivot.position.set(0.012, 0.022, 0.010);

    // 1. Top Brass Retention Ring + Pommel Spur at pivot origin (0,0,0)
    const fingerRing = new THREE.Mesh(new THREE.TorusGeometry(0.0175, 0.0042, 10, 22), brassMat);
    fingerRing.rotation.y = Math.PI / 2;
    fingerRing.position.set(0, 0, 0);
    knifePivot.add(fingerRing);
    const ringSpur = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.009, 0.011), brassMat);
    ringSpur.position.set(0, 0.016, 0.012);
    ringSpur.rotation.x = -0.45;
    knifePivot.add(ringSpur);

    // 2. Downward Reverse-Grip Contoured G10 Handle + Full-Tang Titanium Liner + 3 Brass Torx Screws + Pinky Bolster
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.0145, 0.023, 0.027), g10Mat);
      seg.position.set(0, -0.025 - i * 0.019, 0.004 + Math.sin(i * 0.85) * 0.007);
      seg.rotation.x = -0.12 - i * 0.05;
      knifePivot.add(seg);
    }
    const tangLiner = new THREE.Mesh(new THREE.BoxGeometry(0.0048, 0.076, 0.0295), bladeMat);
    tangLiner.position.set(0, -0.054, 0.008);
    tangLiner.rotation.x = -0.18;
    knifePivot.add(tangLiner);
    for (let s = 0; s < 3; s++) {
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.0032, 0.0032, 0.0165, 8), brassMat);
      screw.rotation.z = Math.PI / 2;
      screw.position.set(0, -0.030 - s * 0.022, 0.007 + s * 0.0025);
      knifePivot.add(screw);
    }
    const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.011, 0.031), g10Mat);
    bolster.position.set(0, -0.092, 0.012);
    bolster.rotation.x = -0.28;
    knifePivot.add(bolster);

    // 3. Analytical C1-Tangent Circular-Arc Hawkbill Titanium Claw Blade (emerging from pinky side, curving forward & up!)
    const arcCy = -0.048;
    const arcCz = -0.048;
    const arcR = 0.074;
    const segCount = 8;
    for (let k = 0; k < segCount; k++) {
      const u = k / (segCount - 1);
      const theta = -0.62 + u * 1.84; // -0.62 -> +1.22 rad
      const by = arcCy - arcR * Math.cos(theta);
      const bz = arcCz - arcR * Math.sin(theta);
      const segLen = 0.0265 - u * 0.006;
      const segH = 0.0265 * (1 - u * 0.74);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.0044, segH, segLen), bladeMat);
      b.position.set(0, by, bz);
      b.rotation.x = theta;
      knifePivot.add(b);

      // Gleaming silver inner concave razor bevel along local +Y
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.0018, 0.0042, segLen * 1.04), edgeMat);
      edge.position.set(0, by + Math.cos(theta) * (segH * 0.48), bz + Math.sin(theta) * (segH * 0.48));
      edge.rotation.x = theta;
      knifePivot.add(edge);

      // Machined dark titanium fuller groove along first 5 segments
      if (k < 5) {
        const fl = new THREE.Mesh(new THREE.BoxGeometry(0.0052, segH * 0.24, segLen * 0.84), fullerMat);
        fl.position.set(0, by - Math.cos(theta) * (segH * 0.06), bz - Math.sin(theta) * (segH * 0.06));
        fl.rotation.x = theta;
        knifePivot.add(fl);
      }
    }
    g.add(knifePivot);

    if (!isViewModel) {
      const batched = mergeGroupByMaterial(g);
      batched.userData = { muzzleZ: -0.14, gripSockets: WEAPON_GRIP_SOCKETS.karambit };
      WEAPON_3P_CACHE.set(cacheKey3P, batched);
      return batched.clone();
    }

    const builtHands = buildFirstPersonHands(
      tex,
      true,
      new THREE.Vector3(0.012, -0.032, 0.016),
      new THREE.Vector3(-0.245, -0.115, -0.020),
      false,
      operatorId,
      'karambit'
    );
    g.add(builtHands.group);

    // Pre-allocated Zero-Idle-DC 1P Crescent Blade Slash Ribbon in XZ Forward Cutting Plane (visible ONLY during whip apex!)
    const trailSteps = 14;
    const tPos = new Float32Array((trailSteps + 1) * 2 * 3);
    const tIdx = [];
    for (let i = 0; i <= trailSteps; i++) {
      const u = i / trailSteps;
      const ang = -1.05 + u * 2.10;
      const taper = Math.sin(u * Math.PI);
      const rOut = 0.28;
      const rIn = rOut - 0.056 * taper;
      const s = Math.sin(ang), c = Math.cos(ang);
      tPos[i * 6 + 0] = s * rIn;
      tPos[i * 6 + 1] = 0;
      tPos[i * 6 + 2] = -c * rIn;
      tPos[i * 6 + 3] = s * rOut;
      tPos[i * 6 + 4] = 0;
      tPos[i * 6 + 5] = -c * rOut;
      if (i < trailSteps) {
        const a = i * 2, b = a + 1, cc = a + 2, d = a + 3;
        tIdx.push(a, b, cc, b, d, cc);
      }
    }
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
    trailGeo.setIndex(tIdx);
    const slashTrailMat = new THREE.MeshBasicMaterial({
      color: 0x7ef6ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const slashTrail = new THREE.Mesh(trailGeo, slashTrailMat);
    slashTrail.position.set(-0.01, -0.025, -0.055);
    slashTrail.visible = false;
    g.add(slashTrail);

    g.userData = {
      muzzleZ: -0.14,
      knifePivot,
      karambitFingers: builtHands.karambitFingers,
      slashTrail,
      slashTrailMat,
      gripMode: 'karambit',
      leftHandGroup: builtHands.leftGroup,
      rightHandGroup: builtHands.rightGroup,
      gripSockets: WEAPON_GRIP_SOCKETS.karambit,
    };
    return g;
  }

  if (def.id === 'throwable') {
    const thDef = THROWABLE_DEFS.find((x) => x.id === subVariant) || THROWABLE_DEFS[0];
    const g = new THREE.Group();
    const nadeMesh = buildGrenade3DMesh(thDef, 1.05);
    nadeMesh.position.set(0.006, -0.020, -0.022);
    nadeMesh.rotation.set(0.18, -0.35, 0.12);
    g.add(nadeMesh);

    if (!isViewModel) {
      const batched = mergeGroupByMaterial(g);
      batched.userData = { muzzleZ: -0.08, gripSockets: WEAPON_GRIP_SOCKETS.throwable };
      WEAPON_3P_CACHE.set(cacheKey3P, batched);
      return batched.clone();
    }

    const builtHands = buildFirstPersonHands(
      tex,
      true,
      new THREE.Vector3(0.012, -0.042, -0.008),
      new THREE.Vector3(-0.058, 0.024, -0.014),
      false,
      operatorId,
      'grenade'
    );
    g.add(builtHands.group);

    g.userData = {
      muzzleZ: -0.08,
      nadeMesh,
      nadeRestPos: nadeMesh.position.clone(),
      nadeRestRot: nadeMesh.rotation.clone(),
      gripMode: 'grenade',
      leftHandGroup: builtHands.leftGroup,
      rightHandGroup: builtHands.rightGroup,
      gripSockets: WEAPON_GRIP_SOCKETS.throwable,
    };
    return g;
  }

  // =========================================================================
  // Fast-Path A: True 1:1 Blender 4.3.2 CAD Weapon GLB (sdz_weapons.glb!)
  // =========================================================================
  if (WEAPON_GLB_LIB && WEAPON_GLB_LIB[def.id]) {
    const entry = WEAPON_GLB_LIB[def.id];
    const g = new THREE.Group();
    const cloned = entry.root.clone(true);
    cloned.position.set(0, 0, 0);
    cloned.rotation.set(0, 0, 0);

    // V3.6 Crystal-Clear AR-Coated Optical Glass for all 1x Reflex / Holo sights (replaces opaque Blender WMat_LensCyan/Ruby!)
    const isReflexWeapon = Boolean(REFLEX_OPTIC_SPECS[def.id]);
    const arGlassMat = new THREE.MeshStandardMaterial({
      color: 0x9ee8ff,
      emissive: 0x0e3848,
      emissiveIntensity: 0.10,
      transparent: true,
      opacity: isViewModel ? 0.075 : 0.22,
      roughness: 0.05,
      metalness: 0.10,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    cloned.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = !isViewModel;
        o.receiveShadow = true;
        const matName = o.material?.name || '';
        if (matName === 'WMat_LensCyan' && (isReflexWeapon || !isViewModel)) {
          o.material = arGlassMat;
          o.castShadow = false;
          o.receiveShadow = false;
          o.renderOrder = 10;
        } else if (def.id === 'akm' && matName === 'WMat_LensRuby') {
          // Hide oversized opaque 3D red cylinder inside Kobra window (replaced by collimated laser reticle!)
          o.visible = false;
        } else if (def.id === 's12k' && matName === 'WMat_FiberGreen') {
          // Hide oversized opaque 3D green cylinder inside EOTech window (replaced by 68-MOA holo reticle!)
          o.visible = false;
        } else if (def.id === 'mp5k' && matName === 'WMat_LensRuby') {
          // Hide redundant front disc in 1P viewmodel (avoids double-stacked lens haze inside Micro T-2 tube)
          if (isViewModel) {
            o.visible = false;
          } else {
            o.material = arGlassMat;
            o.castShadow = false;
            o.receiveShadow = false;
            o.renderOrder = 10;
          }
        } else if (def.id === 'mp5k' && matName === 'WMat_Gunmetal' && o.geometry?.index) {
          // Punch open the solid front & rear end-caps of mp5_micro_optic (16+16 cap tris) so Aimpoint Micro T-2 is truly hollow & see-through!
          const srcGeo = o.geometry.clone();
          const pos = srcGeo.attributes.position.array;
          const srcIdx = srcGeo.index.array;
          const kept = [];
          for (let i = 0; i < srcIdx.length; i += 3) {
            const ia = srcIdx[i], ib = srcIdx[i + 1], ic = srcIdx[i + 2];
            const a = ia * 3, b = ib * 3, c = ic * 3;
            const cx = (pos[a] + pos[b] + pos[c]) / 3;
            const cy = (pos[a + 1] + pos[b + 1] + pos[c + 1]) / 3;
            const cz = (pos[a + 2] + pos[b + 2] + pos[c + 2]) / 3;
            const r = Math.hypot(cx, cy - 0.066);
            if (r <= 0.0165 && cz >= -0.038 && cz <= 0.012) {
              const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
              const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
              const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
              const len = Math.hypot(nx, ny, nz) || 1;
              if (Math.abs(nz / len) > 0.92) continue;
            }
            kept.push(ia, ib, ic);
          }
          srcGeo.setIndex(kept);
          o.geometry = srcGeo;
        }
      }
    });
    g.add(cloned);

    // Add machined anodized hollow inner bore liner + beveled end rims for MP5K Aimpoint Micro T-2
    if (def.id === 'mp5k') {
      const boreMat = new THREE.MeshStandardMaterial({ color: 0x101318, roughness: 0.62, metalness: 0.55, side: THREE.BackSide });
      const rimMat = new THREE.MeshStandardMaterial({ color: 0x1b2028, roughness: 0.34, metalness: 0.82, side: THREE.DoubleSide });
      const innerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.0124, 0.0132, 0.046, 24, 1, true), boreMat);
      innerTube.rotation.x = Math.PI / 2;
      innerTube.position.set(0, 0.066, -0.013);
      g.add(innerTube);
      const rearRim = new THREE.Mesh(new THREE.RingGeometry(0.0123, 0.0146, 24), rimMat);
      rearRim.position.set(0, 0.066, 0.0101);
      g.add(rearRim);
      const frontRim = new THREE.Mesh(new THREE.RingGeometry(0.0131, 0.0156, 24), rimMat);
      frontRim.rotation.y = Math.PI;
      frontRim.position.set(0, 0.066, -0.0361);
      g.add(frontRim);
    }

    const gripSockets = {
      grip: entry.grip.clone(),
      fore: entry.fore.clone(),
      verticalFore: entry.verticalFore,
    };

    if (!isViewModel) {
      const batched = mergeGroupByMaterial(g);
      batched.userData = {
        muzzleZ: entry.muzzle.z - 0.03,
        gripSockets,
      };
      WEAPON_3P_CACHE.set(weaponId, batched);
      return batched.clone();
    }

    const bolt = cloned.getObjectByName(`${def.id}_Bolt`) || null;
    const boltRestPos = bolt ? bolt.position.clone() : new THREE.Vector3();
    const boltRestZ = bolt ? bolt.position.z : 0;
    const mag = cloned.getObjectByName(`${def.id}_Mag`) || null;
    const magRestPos = mag ? mag.position.clone() : new THREE.Vector3();

    // True Picture-in-Picture (PiP) Optical Scope Eyepiece Lens Disc (for QBZ-191 QMK-152 3x & AWM PMII 5-25x56!)
    let pipScopeMat = null;
    let pipLensMesh = null;
    const pipSpec = PIP_SCOPE_SPECS[def.id] || null;
    if (pipSpec) {
      pipScopeMat = createPipScopeMaterial(def.id);
      pipLensMesh = new THREE.Mesh(new THREE.CircleGeometry(pipSpec.radius, 40), pipScopeMat);
      pipLensMesh.position.copy(pipSpec.pos);
      pipLensMesh.renderOrder = 6;
      // CircleGeometry naturally faces +Z (directly back toward 1P eye camera!)
      g.add(pipLensMesh);
    }

    // V3.6 True See-Through Collimated Laser Reticle Plane for 1x Sights (AKM Kobra / S12K EOTech / MP5K Micro T-2!)
    let reflexMat = null;
    let reflexMesh = null;
    const reflexSpec = REFLEX_OPTIC_SPECS[def.id] || null;
    const sightPos = entry.sight.clone();
    if (reflexSpec) {
      sightPos.x = 0;
      sightPos.y = reflexSpec.sightY;
      reflexMat = createReflexReticleMaterial(def.id);
      reflexMesh = new THREE.Mesh(new THREE.PlaneGeometry(reflexSpec.w, reflexSpec.h), reflexMat);
      reflexMesh.position.set(0, reflexSpec.sightY, reflexSpec.glassZ);
      reflexMesh.renderOrder = 11;
      g.add(reflexMesh);
    }

    // Real raycast-clamped PEQ-15 visible laser beam from exact PeqSocket (unit length 1.0 along -Z, scaled dynamically!)
    const laserPivot = new THREE.Group();
    laserPivot.position.copy(entry.peq);
    const beamGeo = new THREE.CylinderGeometry(0.0014, 0.0014, 1.0, 6);
    beamGeo.rotateX(Math.PI / 2);
    beamGeo.translate(0, 0, -0.5);
    const laserBeam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({ color: def.laserColor, transparent: true, opacity: 0.36, depthWrite: false })
    );
    laserBeam.scale.z = 26;
    laserPivot.add(laserBeam);
    const laserDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.011, 8, 8),
      new THREE.MeshBasicMaterial({ color: def.laserColor, depthTest: true })
    );
    laserDot.position.set(0, 0, -26);
    laserPivot.add(laserDot);
    g.add(laserPivot);

    // Side-mounted live VFD/OLED ammo counter on left receiver LcdSocket
    const ammoLCD = createWeaponAmmoLCD(def.magSize, def.lcdColor);
    const bezelMat = new THREE.MeshStandardMaterial({ color: 0x1a2026, roughness: 0.38, metalness: 0.72 });
    const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.030, 0.052), bezelMat);
    lcdBezel.position.copy(entry.lcd);
    g.add(lcdBezel);
    const lcdScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.045, 0.023),
      new THREE.MeshBasicMaterial({ map: ammoLCD.texture || null })
    );
    lcdScreen.rotation.y = -Math.PI / 2;
    lcdScreen.position.set(entry.lcd.x - 0.0056, entry.lcd.y, entry.lcd.z);
    g.add(lcdScreen);

    // Swaying "省丹中 · 013" campus IC-card charm mounted to CharmSocket
    const charmPivot = new THREE.Group();
    charmPivot.position.copy(entry.charm);
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd8ae58, roughness: 0.28, metalness: 0.88 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0075, 0.0018, 6, 12), brassMat);
    charmPivot.add(ring);
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(0.0036, 0.042, 0.028),
      new THREE.MeshStandardMaterial({
        map: tex.icCard || null,
        emissive: 0x265e78,
        emissiveIntensity: 0.36,
        roughness: 0.24,
      })
    );
    card.position.set(-0.004, -0.028, 0);
    charmPivot.add(card);
    g.add(charmPivot);

    // High-granularity 3-phalanx 1P hands locked to exact Blender GripSocket & ForeSocket (matches current operator!)
    const builtHands = buildFirstPersonHands(tex, def.id === 'mp5k', entry.grip, entry.fore, entry.verticalFore, operatorId);
    g.add(builtHands.group);

    // V3.7 1P Weapon-Specific 3D Star-Flame & Barrel Heat-Smoke mounted to exact Blender Muzzle socket
    const flameRig = createMuzzleFlameRig(def.id, entry.muzzle);
    g.add(flameRig.muzzleFlame);
    g.add(flameRig.barrelSmoke);

    g.userData = {
      muzzleZ: entry.muzzle.z - 0.03,
      bolt,
      boltRestZ,
      boltRestPos,
      mag,
      magRestPos,
      leftHandGroup: builtHands.leftGroup,
      rightHandGroup: builtHands.rightGroup,
      laserPivot,
      laserBeam,
      laserDot,
      peqLocal: entry.peq.clone(),
      ammoLCD,
      charmPivot,
      sightPos,
      pipScopeMat,
      pipLensMesh,
      pipSpec,
      reflexMat,
      reflexMesh,
      reflexSpec,
      muzzleFlame: flameRig.muzzleFlame,
      muzzleBaseScale: flameRig.muzzleBaseScale,
      barrelSmoke: flameRig.barrelSmoke,
      barrelSmokeMat: flameRig.barrelSmokeMat,
      muzzleRestPos: entry.muzzle.clone(),
      gripSockets,
      isGlbWeapon: true,
    };
    return g;
  }

  // =========================================================================
  // Fallback B: Procedural Multi-Part Builder (for Headless Node CLI QA)
  // =========================================================================
  const g = new THREE.Group();

  const gunMetal = new THREE.MeshStandardMaterial({
    color: def.dreamStyle === 'porcelain' ? 0xffffff : def.bodyColor,
    map: def.dreamStyle === 'porcelain' ? (tex.porcelain || null) : (tex.gunmetal || null),
    bumpMap: tex.gunmetalBump || null,
    bumpScale: 0.004,
    metalness: def.dreamStyle === 'porcelain' ? 0.14 : 0.72,
    roughness: def.dreamStyle === 'porcelain' ? 0.18 : 0.32,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: def.dreamStyle === 'walnut' ? 0xffffff : def.accentColor,
    map: def.dreamStyle === 'walnut' ? (tex.walnut || null) : def.dreamStyle === 'porcelain' ? (tex.porcelain || null) : (tex.nylon || null),
    metalness: def.dreamStyle === 'walnut' ? 0.08 : 0.35,
    roughness: def.dreamStyle === 'walnut' ? 0.44 : 0.46,
  });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x16191e, map: tex.gunmetal || null, metalness: 0.86, roughness: 0.24 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe3b84f, metalness: 0.88, roughness: 0.22 });
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x9ee8ff,
    emissive: 0x0e3848,
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    roughness: 0.06,
    metalness: 0.15,
  });
  const smokeMagMat = new THREE.MeshStandardMaterial({
    color: def.dreamStyle === 'cassette' ? 0x3b6896 : 0x1c242b,
    transparent: true,
    opacity: 0.52,
    roughness: 0.18,
    metalness: 0.15,
  });

  const isSniper = def.id === 'awm';
  const isSmg = def.id === 'mp5k';
  const bodyLen = isSniper ? 0.54 : isSmg ? 0.28 : 0.40;
  const barrelLen = isSniper ? 0.52 : isSmg ? 0.17 : 0.32;

  // 1. Sculpted Upper & Lower Receivers + Chamfered Ribs
  const upperRec = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.048, bodyLen), gunMetal);
  upperRec.position.set(0, 0.022, 0);
  g.add(upperRec);
  const lowerRec = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.044, bodyLen * 0.86), steelMat);
  lowerRec.position.set(0, -0.022, bodyLen * 0.04);
  g.add(lowerRec);
  const magWell = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.055, 0.095), gunMetal);
  magWell.position.set(0, -0.048, -0.05);
  g.add(magWell);

  // Reciprocating Bolt Carrier & Charging Handle (animates on every shot!)
  const bolt = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 0.095), brassMat);
  bolt.position.set(0.026, 0.018, -0.015);
  g.add(bolt);
  const chargeHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.036, 8), steelMat);
  chargeHandle.rotation.z = Math.PI / 2;
  chargeHandle.position.set(0.040, 0.020, -0.045);
  g.add(chargeHandle);

  // 2. Picatinny Top Rail (12 individual milled teeth!)
  const railBase = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.008, bodyLen + barrelLen * 0.55), steelMat);
  railBase.position.set(0, 0.049, -barrelLen * 0.22);
  g.add(railBase);
  const toothCount = isSmg ? 8 : 14;
  for (let i = 0; i < toothCount; i++) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.006, 0.011), steelMat);
    tooth.position.set(0, 0.054, bodyLen * 0.36 - i * 0.032);
    g.add(tooth);
  }

  // 3. Ventilated Handguard / Walnut Shroud + Gas Tube + Barrel Bands
  const hgLen = barrelLen * 0.72;
  const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.050, 0.062, hgLen), accentMat);
  handguard.position.set(0, 0.008, -bodyLen * 0.5 - hgLen * 0.45);
  g.add(handguard);
  for (let s = 0; s < 4; s++) {
    for (const sx of [-0.026, 0.026]) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.012, 0.026), steelMat);
      slot.position.set(sx, 0.010, -bodyLen * 0.5 - 0.04 - s * (hgLen * 0.21));
      g.add(slot);
    }
  }
  const gasTube = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, hgLen * 0.9, 8), steelMat);
  gasTube.rotation.x = Math.PI / 2;
  gasTube.position.set(0, 0.034, -bodyLen * 0.5 - hgLen * 0.45);
  g.add(gasTube);

  // 4. Fluted Barrel + Gas Block + Multi-Chamber Muzzle Brake / Suppressor
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0125, barrelLen, 12), steelMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.018, -bodyLen * 0.5 - barrelLen * 0.55);
  g.add(barrel);
  const gasBlock = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.042, 0.032), steelMat);
  gasBlock.position.set(0, 0.024, -bodyLen * 0.5 - hgLen * 0.95);
  g.add(gasBlock);
  const muzzleZ = -bodyLen * 0.5 - barrelLen - 0.025;
  const brake = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.015, isSniper ? 0.095 : 0.058, 12), steelMat);
  brake.rotation.x = Math.PI / 2;
  brake.position.set(0, 0.018, muzzleZ);
  g.add(brake);
  const muzzleCollar = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0035, 6, 14), brassMat);
  muzzleCollar.position.set(0, 0.018, muzzleZ + 0.024);
  g.add(muzzleCollar);

  // 5. Telescoping Stock + Cheek Riser + Rubber Buttpad + Sling Mount
  const stockLen = isSmg ? 0.16 : 0.25;
  const bufferTube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, stockLen, 10), steelMat);
  bufferTube.rotation.x = Math.PI / 2;
  bufferTube.position.set(0, 0.008, bodyLen * 0.5 + stockLen * 0.45);
  g.add(bufferTube);
  const stockBody = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.092, stockLen * 0.72), accentMat);
  stockBody.position.set(0, -0.018, bodyLen * 0.5 + stockLen * 0.62);
  g.add(stockBody);
  const buttpad = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.105, 0.022), steelMat);
  buttpad.position.set(0, -0.020, bodyLen * 0.5 + stockLen);
  g.add(buttpad);

  // 6. Ergonomic Angled Pistol Grip + Trigger Guard + Trigger
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.115, 0.048), steelMat);
  grip.position.set(0, -0.082, bodyLen * 0.24);
  grip.rotation.x = 0.28;
  g.add(grip);
  const trigGuard = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.068), steelMat);
  trigGuard.position.set(0, -0.062, bodyLen * 0.08);
  g.add(trigGuard);
  const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.026, 0.008), brassMat);
  trigger.position.set(0, -0.048, bodyLen * 0.10);
  trigger.rotation.x = 0.25;
  g.add(trigger);

  // 7. Translucent Smoke-Polymer Magazine with Visible Brass Cartridges Inside!
  const magH = isSniper ? 0.095 : def.id === 's12k' ? 0.175 : 0.168;
  const magGroup = new THREE.Group();
  magGroup.position.set(0, -0.105, -0.05);
  magGroup.rotation.x = def.id === 'akm' ? -0.22 : -0.09;
  const magShell = new THREE.Mesh(new THREE.BoxGeometry(0.032, magH, 0.060), smokeMagMat);
  magGroup.add(magShell);
  const magFloor = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.014, 0.066), steelMat);
  magFloor.position.y = -magH * 0.5;
  magGroup.add(magFloor);
  // 5 visible gleaming brass cartridges stacked inside translucent magazine!
  for (let r = 0; r < 5; r++) {
    const bullet = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.046, 6), brassMat);
    bullet.rotation.x = Math.PI / 2;
    bullet.position.set((r % 2 === 0 ? -0.004 : 0.004), magH * 0.34 - r * 0.022, 0);
    magGroup.add(bullet);
  }
  g.add(magGroup);

  // 8. Optics (8x Precision Scope / 4x ACOG / Open-Frame Holo Sight)
  if (isSniper || def.optic === '4x') {
    const scopeLen = isSniper ? 0.31 : 0.17;
    const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.020, scopeLen, 14), steelMat);
    scopeTube.rotation.x = Math.PI / 2;
    scopeTube.position.set(0, 0.080, -0.03);
    g.add(scopeTube);
    const objBell = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.023, 0.055, 14), steelMat);
    objBell.rotation.x = Math.PI / 2;
    objBell.position.set(0, 0.080, -0.03 - scopeLen * 0.5);
    g.add(objBell);
    // Turrets & twin scope mount rings
    for (const rz of [-0.08, 0.02]) {
      const mount = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.034, 0.018), steelMat);
      mount.position.set(0, 0.065, rz);
      g.add(mount);
    }
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.022, 10), brassMat);
    turret.position.set(0, 0.106, -0.03);
    g.add(turret);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.020, 12), lensMat);
    lens.position.set(0, 0.080, -0.03 + scopeLen * 0.505);
    g.add(lens);
  } else {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.012, 0.074), steelMat);
    base.position.set(0, 0.056, -0.02);
    g.add(base);
    for (const sx of [-0.019, 0.019]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.036, 0.056), steelMat);
      side.position.set(sx, 0.079, -0.02);
      g.add(side);
    }
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.005, 0.056), steelMat);
    topBar.position.set(0, 0.098, -0.02);
    g.add(topBar);
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.034, 0.032),
      new THREE.MeshBasicMaterial({ color: 0x62d6ff, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
    );
    glass.position.set(0, 0.079, -0.02);
    g.add(glass);
    const dot = new THREE.Mesh(
      new THREE.CircleGeometry(0.0028, 10),
      new THREE.MeshBasicMaterial({ color: 0xff2b2b, side: THREE.DoubleSide })
    );
    dot.position.set(0, 0.079, -0.022);
    g.add(dot);
  }

  // 9. Side-Mounted PEQ-15 Tactical Laser Module + Real Toggleable Visible Beam (U key!)
  const peq = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.024, 0.078), steelMat);
  peq.position.set(0.034, 0.024, -bodyLen * 0.5 - hgLen * 0.65);
  g.add(peq);
  const peqLens = new THREE.Mesh(new THREE.CircleGeometry(0.006, 8), new THREE.MeshBasicMaterial({ color: def.laserColor }));
  peqLens.position.set(0.038, 0.024, -bodyLen * 0.5 - hgLen * 0.65 - 0.040);
  peqLens.rotation.y = Math.PI;
  g.add(peqLens);

  let laserBeam = null;
  let ammoLCD = null;
  let charmPivot = null;

  if (isViewModel) {
    // Real translucent laser beam projecting forward from PEQ-15
    const beamLen = 28;
    laserBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0014, 0.0014, beamLen, 6),
      new THREE.MeshBasicMaterial({ color: def.laserColor, transparent: true, opacity: 0.34, depthWrite: false })
    );
    laserBeam.rotation.x = Math.PI / 2;
    laserBeam.position.set(0.038, 0.024, -bodyLen * 0.5 - hgLen * 0.65 - 0.04 - beamLen * 0.5);
    g.add(laserBeam);

    // 10. Side-Mounted Live OLED / Nixie Ammo Counter Screen on Left Receiver!
    ammoLCD = createWeaponAmmoLCD(def.magSize, def.lcdColor);
    const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.034, 0.056), steelMat);
    lcdBezel.position.set(-0.030, 0.026, 0.055);
    g.add(lcdBezel);
    const lcdScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.048, 0.026),
      new THREE.MeshBasicMaterial({ map: ammoLCD.texture || null })
    );
    lcdScreen.rotation.y = -Math.PI / 2;
    lcdScreen.position.set(-0.037, 0.026, 0.055);
    g.add(lcdScreen);

    // 11. Swaying Dreamcore Campus IC-Card Weapon Charm ("省丹中 · 013")!
    charmPivot = new THREE.Group();
    charmPivot.position.set(-0.030, 0.008, -0.10);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.008, 0.002, 6, 12), brassMat);
    charmPivot.add(ring);
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(0.004, 0.044, 0.030),
      new THREE.MeshStandardMaterial({
        map: tex.icCard || null,
        emissive: 0x1a5680,
        emissiveIntensity: 0.35,
        roughness: 0.25,
      })
    );
    card.position.set(-0.004, -0.030, 0);
    charmPivot.add(card);
    g.add(charmPivot);

    // 12. Sculpted 1P Gloved Tactical Hands + Operator-matched Forearms!
    g.add(buildFirstPersonHands(tex, isSmg, null, null, false, operatorId).group);
  }

  if (!isViewModel) {
    const batched = mergeGroupByMaterial(g);
    batched.userData = { muzzleZ: muzzleZ - 0.04 };
    WEAPON_3P_CACHE.set(weaponId, batched);
    return batched.clone();
  }

  const fbMuzzle = new THREE.Vector3(0, 0.018, muzzleZ - 0.03);
  const fbFlame = createMuzzleFlameRig(def.id, fbMuzzle);
  g.add(fbFlame.muzzleFlame);
  g.add(fbFlame.barrelSmoke);

  g.userData = {
    muzzleZ: muzzleZ - 0.04,
    bolt,
    boltRestZ: -0.015,
    laserBeam,
    ammoLCD,
    charmPivot,
    muzzleFlame: fbFlame.muzzleFlame,
    muzzleBaseScale: fbFlame.muzzleBaseScale,
    barrelSmoke: fbFlame.barrelSmoke,
    barrelSmokeMat: fbFlame.barrelSmokeMat,
    muzzleRestPos: fbMuzzle,
  };
  return g;
}
