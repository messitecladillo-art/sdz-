import * as THREE from 'three';
import { ORBIT_START_Y, SPACE_START_Y, SPACE_STATION_Y, siteToWorld } from '../CampusCoords.js';

/**
 * SDZGTA V2.0 五档写实梦核光影天气系统 + 0m -> 2,600m 无缝天地太空大气穹顶与 SDZ-LEO 近地轨道空间站
 * 首推预设：「梦核 16:40 · 阈限记忆」（中式高中放学后金色斜阳 × 清冷天青漫反射 × 温润走廊荧光管）
 */
export const WEATHER_PRESETS = [
  {
    id: 'dream1640',
    label: '梦核 16:40 · 阈限记忆',
    wetness: 0.68,
    dreamcore: 0.85,
    sunDir: new THREE.Vector3(-0.75, 0.31, 0.58).normalize(),
    sunColor: 0xffc17d,
    sunIntensity: 3.35,
    hemiSky: 0xffe5cc,
    hemiGround: 0x7b8996,
    hemiIntensity: 1.12,
    fillColor: 0x89b7e8,
    fillIntensity: 0.56,
    fogColor: 0xd7c9bc,
    fogNearDensity: 0.00175,
    envIntensity: 0.82,
    exposure: 0.98,
    interiorLights: 0.82,
    skyStops: [[0, '#36588c'], [0.24, '#6b8fbb'], [0.40, '#e9b590'], [0.485, '#ffcb8c'], [0.535, '#d7c8b8'], [0.72, '#7d8380'], [1, '#606665']],
    cloudTint: [255, 232, 204],
    sunAz: 2.40,
    sunElev: 0.28,
  },
  {
    id: 'rain1640',
    label: '雨后 16:40 · 丹中晚晴',
    wetness: 0.78,
    dreamcore: 0.35,
    sunDir: new THREE.Vector3(-0.72, 0.34, 0.60).normalize(),
    sunColor: 0xffc688,
    sunIntensity: 3.15,
    hemiSky: 0xffe8d2,
    hemiGround: 0x8f8377,
    hemiIntensity: 1.08,
    fillColor: 0x9ab8df,
    fillIntensity: 0.48,
    fogColor: 0xd9c7b6,
    fogNearDensity: 0.0018,
    envIntensity: 0.78,
    exposure: 0.96,
    interiorLights: 0.65,
    skyStops: [[0, '#46618e'], [0.28, '#7d92b6'], [0.41, '#e8ae84'], [0.485, '#ffc88c'], [0.53, '#d7c3ab'], [0.70, '#7d7b6f'], [1, '#666258']],
    cloudTint: [255, 224, 188],
    sunAz: 2.38,
    sunElev: 0.30,
  },
  {
    id: 'noon',
    label: '正午晴空 · 演训标准',
    wetness: 0.08,
    dreamcore: 0.15,
    sunDir: new THREE.Vector3(0.67, 0.93, 0.59).normalize(),
    sunColor: 0xffefd2,
    sunIntensity: 2.75,
    hemiSky: 0xe7f2ff,
    hemiGround: 0x9d998c,
    hemiIntensity: 1.24,
    fillColor: 0xa5c7fc,
    fillIntensity: 0.42,
    fogColor: 0xc6d9e5,
    fogNearDensity: 0.0014,
    envIntensity: 0.80,
    exposure: 0.97,
    interiorLights: 0.25,
    skyStops: [[0, '#4574ae'], [0.28, '#729cc9'], [0.42, '#a8c5dc'], [0.495, '#d1dce0'], [0.55, '#bbc5bf'], [0.68, '#949c88'], [1, '#777e6e']],
    cloudTint: [250, 250, 245],
    sunAz: 0.72,
    sunElev: 0.78,
  },
  {
    id: 'dusk',
    label: '暮色霞光 · 18:15',
    wetness: 0.38,
    dreamcore: 0.65,
    sunDir: new THREE.Vector3(-0.84, 0.20, 0.50).normalize(),
    sunColor: 0xff9454,
    sunIntensity: 3.35,
    hemiSky: 0xffd2b3,
    hemiGround: 0x6b5c58,
    hemiIntensity: 0.86,
    fillColor: 0x7b8ec7,
    fillIntensity: 0.44,
    fogColor: 0xdca58d,
    fogNearDensity: 0.0021,
    envIntensity: 0.68,
    exposure: 0.94,
    interiorLights: 1.05,
    skyStops: [[0, '#2e3866'], [0.26, '#6d5e8e'], [0.41, '#d97a66'], [0.48, '#ffa66b'], [0.54, '#9a7a70'], [0.72, '#5a504e'], [1, '#3d3735']],
    cloudTint: [255, 186, 146],
    sunAz: 2.52,
    sunElev: 0.19,
  },
  {
    id: 'night',
    label: '夜间演训 · 21:30',
    wetness: 0.52,
    dreamcore: 0.55,
    sunDir: new THREE.Vector3(0.45, 0.72, -0.52).normalize(),
    sunColor: 0x8eb8ff,
    sunIntensity: 0.85,
    hemiSky: 0x26395c,
    hemiGround: 0x181c22,
    hemiIntensity: 0.54,
    fillColor: 0x3b5882,
    fillIntensity: 0.32,
    fogColor: 0x131c2b,
    fogNearDensity: 0.0025,
    envIntensity: 0.38,
    exposure: 1.06,
    interiorLights: 1.75,
    skyStops: [[0, '#040812'], [0.35, '#0b1529'], [0.48, '#172844'], [0.55, '#121b2c'], [1, '#090d14']],
    cloudTint: [70, 96, 132],
    sunAz: 4.1,
    sunElev: 0.65,
  },
];

function cloudNoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  let u = x - ix, v = y - iy;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const rnd = (a, b) => {
    let h = Math.imul(a, 374761393) + Math.imul(b, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  return THREE.MathUtils.lerp(
    THREE.MathUtils.lerp(rnd(ix, iy), rnd(ix + 1, iy), u),
    THREE.MathUtils.lerp(rnd(ix, iy + 1), rnd(ix + 1, iy + 1), u),
    v
  );
}

function buildSkyTexture(preset) {
  const w = 1024, h = 512;
  const sheet = document.createElement('canvas');
  sheet.width = w; sheet.height = h;
  const ctx = sheet.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  for (const [stop, col] of preset.skyStops) grad.addColorStop(stop, col);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const img = ctx.getImageData(0, 0, w, h);
  const px = img.data;
  const isNight = preset.id === 'night';
  const rayleighZenithTint = isNight ? [8, 16, 36] : [48, 86, 152];
  const mieHorizonTint = isNight ? [28, 42, 68] : [255, 224, 182];
  for (let y = 0; y < h / 2; y++) {
    const elev = Math.PI * (0.5 - y / h);
    const height = Math.sin(elev);
    const radius = Math.cos(elev) / (0.1 + height);
    const nearHorizon = THREE.MathUtils.smoothstep(height, 0.012, 0.14);
    // Physical Rayleigh zenith depth + Mie low-elevation forward horizon scattering band
    const zenithWeight = Math.pow(Math.max(0, height), 1.35) * (isNight ? 0.14 : 0.18);
    const horizonBand = Math.exp(-Math.pow((height - 0.045) / 0.075, 2.0));
    for (let x = 0; x < w; x++) {
      const az = (2 * Math.PI * x) / w;
      const cx = 3.2 * radius * Math.cos(az) + 6.4;
      const cy = 3.2 * radius * Math.sin(az) + 8.9;
      const n = 0.53 * cloudNoise(cx, cy) + 0.26 * cloudNoise(cx * 2.12, cy * 2.12) + 0.14 * cloudNoise(cx * 4.5, cy * 4.5);
      const alpha = (isNight ? 0.35 : 0.80) * nearHorizon * THREE.MathUtils.smoothstep(n, 0.48, 0.70);
      const dot = Math.cos(az - preset.sunAz) * Math.cos(elev) * Math.cos(preset.sunElev) + height * Math.sin(preset.sunElev);
      const sun = isNight
        ? Math.pow(Math.max(0, dot), 180) * 0.65
        : Math.pow(Math.max(0, dot), 16) * 0.44 + Math.pow(Math.max(0, dot), 220) * 0.82 + Math.pow(Math.max(0, dot), 8000) * 1.45;
      const mieW = horizonBand * (0.12 + 0.22 * Math.pow(Math.max(0, Math.cos(az - preset.sunAz)), 2.0));
      const i = (y * w + x) * 4;
      for (let k = 0; k < 3; k++) {
        const sunRGB = isNight ? [120, 155, 220] : [162, 122, 86];
        let base = THREE.MathUtils.lerp(px[i + k], rayleighZenithTint[k], zenithWeight);
        base = THREE.MathUtils.lerp(base, mieHorizonTint[k], mieW);
        px[i + k] = Math.min(255, Math.round(THREE.MathUtils.lerp(base, preset.cloudTint[k], alpha) + sun * sunRGB[k]));
      }
    }
  }
  // V9.1 Lower-Hemisphere Architectural Skyline + Courtyard Bounce (crisp specular horizon break for PBR metallic weapons, optics & car clearcoat)
  const gndBounce = isNight ? [28, 38, 56] : [214, 186, 154];
  const skylineSlate = isNight ? [18, 26, 40] : [116, 126, 138];
  const asphaltDark = isNight ? [10, 14, 20] : [58, 61, 64];
  for (let y = h / 2; y < h; y++) {
    const downT = (y - h / 2) / (h / 2);
    const horizonRim = Math.exp(-downT * 7.2);
    const skylineBand = Math.exp(-Math.pow((downT - 0.14) / 0.11, 2.0));
    const asphaltGrad = THREE.MathUtils.smoothstep(downT, 0.28, 0.92);
    for (let x = 0; x < w; x++) {
      const az = (2 * Math.PI * x) / w;
      const sunSide = Math.max(0, Math.cos(az - preset.sunAz));
      const masonryVar = 0.82 + 0.36 * cloudNoise(x * 0.038, y * 0.052);
      const bounceW = (0.14 + 0.34 * horizonRim) * (0.62 + 0.58 * sunSide) * masonryVar;
      const i = (y * w + x) * 4;
      for (let k = 0; k < 3; k++) {
        let gCol = THREE.MathUtils.lerp(px[i + k], skylineSlate[k], skylineBand * 0.42);
        gCol = THREE.MathUtils.lerp(gCol, gndBounce[k], Math.min(0.68, bounceW));
        gCol = THREE.MathUtils.lerp(gCol, asphaltDark[k], asphaltGrad * 0.62);
        px[i + k] = Math.min(255, Math.round(gCol));
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(sheet);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  return tex;
}

function buildSpaceTexture() {
  const w = 1024, h = 512;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#010308');
  g.addColorStop(0.50, '#030816');
  g.addColorStop(0.56, '#143c7a');
  g.addColorStop(0.61, '#3c8be8');
  g.addColorStop(0.67, '#1d4468');
  g.addColorStop(1, '#0c1c28');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  return tex;
}

function createOrbitalStation() {
  const root = new THREE.Group();
  root.name = 'SDZ_LEO_Orbital_Station';
  root.position.set(0, SPACE_STATION_Y, 0);

  const hullMat = new THREE.MeshStandardMaterial({ color: 0xd8dee6, metalness: 0.62, roughness: 0.34 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x262f3b, metalness: 0.72, roughness: 0.42 });
  const goldFoil = new THREE.MeshStandardMaterial({ color: 0xd9a13b, metalness: 0.85, roughness: 0.28 });
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x102854, metalness: 0.75, roughness: 0.22, emissive: 0x091a3d, emissiveIntensity: 0.4 });
  const beaconCyan = new THREE.MeshStandardMaterial({ color: 0x38e8ff, emissive: 0x28d6ff, emissiveIntensity: 2.2, roughness: 0.2 });
  const beaconAmber = new THREE.MeshStandardMaterial({ color: 0xffaa33, emissive: 0xff8811, emissiveIntensity: 1.9, roughness: 0.2 });

  const core = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 120, 20), hullMat);
  core.rotation.z = Math.PI / 2;
  root.add(core);

  const hub = new THREE.Mesh(new THREE.SphereGeometry(14, 24, 18), hullMat);
  root.add(hub);
  const thermalRing = new THREE.Mesh(new THREE.TorusGeometry(14.5, 1.4, 10, 32), goldFoil);
  root.add(thermalRing);

  const ringGroup = new THREE.Group();
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(58, 4.2, 12, 48), hullMat);
  outerRing.rotation.x = Math.PI / 2;
  ringGroup.add(outerRing);
  const glowRing = new THREE.Mesh(new THREE.TorusGeometry(53.5, 0.55, 8, 48), beaconCyan);
  glowRing.rotation.x = Math.PI / 2;
  ringGroup.add(glowRing);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(114, 2.8, 2.8), darkMat);
    spoke.rotation.y = a;
    ringGroup.add(spoke);
  }
  root.add(ringGroup);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(36, 0.6, 18), solarMat);
      panel.position.set(sx * 44, 0, sz * 24);
      root.add(panel);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 22, 8), darkMat);
      strut.rotation.x = Math.PI / 2;
      strut.position.set(sx * 44, 0, sz * 12);
      root.add(strut);
    }
  }

  const gates = [];
  for (let i = 0; i < 3; i++) {
    const gMesh = new THREE.Mesh(new THREE.TorusGeometry(22, 0.7, 8, 32), i === 2 ? beaconAmber : beaconCyan);
    gMesh.position.set(0, -140 - i * 160, 0);
    gMesh.rotation.x = Math.PI / 2;
    root.add(gMesh);
    gates.push(gMesh);
  }

  const earthRim = new THREE.Mesh(
    new THREE.RingGeometry(750, 2600, 48),
    new THREE.MeshBasicMaterial({ color: 0x3b86d6, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
  );
  earthRim.rotation.x = -Math.PI / 2;
  earthRim.position.y = -SPACE_STATION_Y + 260;
  root.add(earthRim);

  const starPos = new Float32Array(2400 * 3);
  const starCol = new Float32Array(2400 * 3);
  let sseed = 994217;
  const srnd = () => { sseed = (Math.imul(1664525, sseed) + 1013904223) >>> 0; return sseed / 4294967296; };
  for (let i = 0; i < 2400; i++) {
    const th = srnd() * Math.PI * 2;
    const ph = Math.acos(srnd() * 0.92 - 0.12);
    const rad = 1800 + srnd() * 1200;
    starPos[i * 3] = rad * Math.sin(ph) * Math.cos(th);
    starPos[i * 3 + 1] = rad * Math.cos(ph);
    starPos[i * 3 + 2] = rad * Math.sin(ph) * Math.sin(th);
    const tint = 0.72 + srnd() * 0.28;
    starCol[i * 3] = tint;
    starCol[i * 3 + 1] = tint * (0.94 + srnd() * 0.06);
    starCol[i * 3 + 2] = Math.min(1, tint + 0.1);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ size: 2.1, sizeAttenuation: false, vertexColors: true, depthWrite: false })
  );
  root.add(stars);

  return { root, ringGroup, gates };
}

const _sunWorld = new THREE.Vector3();
const _camFwd = new THREE.Vector3();

export class AtmosphereSystem {
  constructor(scene, renderer, isMobile = false) {
    this.scene = scene;
    this.renderer = renderer;
    this.isMobile = isMobile;
    this.presetIndex = 0;
    this.skyCache = new Map();
    this.pmrem = renderer?.capabilities ? new THREE.PMREMGenerator(renderer) : null;
    this.pmrem?.compileEquirectangularShader();
    this.spaceTex = buildSpaceTexture();
    this.spaceEnvTarget = this.pmrem ? this.pmrem.fromEquirectangular(this.spaceTex) : null;
    this.spaceEnvTex = this.spaceEnvTarget ? this.spaceEnvTarget.texture : this.spaceTex;
    this.wetnessUniform = { value: WEATHER_PRESETS[0].wetness };
    this.inSpace = false;

    this.hemi = new THREE.HemisphereLight(0xffe5cc, 0x7b8996, 1.12);
    scene.add(this.hemi);

    this.key = new THREE.DirectionalLight(0xffc17d, 3.35);
    this.key.castShadow = true;
    const smSize = Math.min(renderer.capabilities.maxTextureSize, isMobile ? 1024 : 2048);
    this.key.shadow.mapSize.set(smSize, smSize);
    this.key.shadow.normalBias = 0.048;
    this.key.shadow.bias = -0.00003;
    scene.add(this.key, this.key.target);

    this.fill = new THREE.DirectionalLight(0x89b7e8, 0.56);
    this.fill.position.set(130, 65, -95);
    scene.add(this.fill);

    this.fog = new THREE.FogExp2(0xd7c9bc, 0.00175);
    scene.fog = this.fog;

    // V3.7 Nearest-2 Dynamic Interior PointLight Pool:
    // Cuts NUM_POINT_LIGHTS across all 4.4M campus triangles + PiP pass from 10 -> 3 (70% less per-pixel BRDF work!)
    // Both slots stay visible=true forever (only intensity=0 when far) so WebGL2 NEVER recompiles shaders mid-game!
    this.interiorLightDefs = [
      { pos: siteToWorld(133.5, 107.84, 3.6), color: 0xffe9c7, dist: 26, intensity: 15 },  // 成达楼科创大厅
      { pos: siteToWorld(119.0, 95.5, 13.8), color: 0xf4f7ff, dist: 22, intensity: 12 },   // 成达楼4F 013教室
      { pos: siteToWorld(154.0, 249.0, 5.2), color: 0xfff0d4, dist: 26, intensity: 14 },   // 文昌楼44级大台阶挑空厅
      { pos: siteToWorld(68.0, 119.7, 7.6), color: 0xfff3de, dist: 28, intensity: 15 },    // 北苑学生食堂二层
      { pos: siteToWorld(176.0, 353.0, 2.9), color: 0xffe4c4, dist: 26, intensity: 13 },   // 文昌苑一层售餐口
      { pos: siteToWorld(277.3, 160.7, 13.4), color: 0xfff7e8, dist: 46, intensity: 30 },  // 体育馆二层主比赛场高顶灯
      { pos: siteToWorld(276.6, 163.4, 4.1), color: 0xeef5ff, dist: 24, intensity: 14 },   // 体育馆一层乒乓球活动室
      { pos: siteToWorld(116.5, 213.5, 10.6), color: 0xf5f9ff, dist: 28, intensity: 14 },  // 来秀楼三层教室群
      { pos: siteToWorld(123.0, 371.0, 5.2), color: 0xffd59c, dist: 32, intensity: 11 },   // 南门门楼夜景照明
    ];
    this.activePointLights = [
      new THREE.PointLight(0xffe9c7, 0, 26, 1.5),
      new THREE.PointLight(0xffe9c7, 0, 26, 1.5),
    ];
    for (const pt of this.activePointLights) {
      pt.castShadow = false;
      pt.visible = true;
      scene.add(pt);
    }
    this._lastLightCamPos = new THREE.Vector3(0, 0, 0);
    // Backward-compatible getter reference
    this.interiorLights = this.activePointLights.map((light) => ({ light, base: 14 }));

    this.station = createOrbitalStation();
    this.station.root.visible = false;
    scene.add(this.station.root);

    this._lastFocus = new THREE.Vector3(1e6, 0, 1e6);
    this._lastMode = '';
    this.applyPreset(0);
  }

  _getSkyEntry(preset) {
    if (!this.skyCache.has(preset.id)) {
      const bgTex = buildSkyTexture(preset);
      const pmremTarget = this.pmrem ? this.pmrem.fromEquirectangular(bgTex) : null;
      const envTex = pmremTarget ? pmremTarget.texture : bgTex;
      this.skyCache.set(preset.id, { bgTex, envTex, pmremTarget });
    }
    return this.skyCache.get(preset.id);
  }

  _updateNearestInteriorLights(camPos) {
    const p = this.currentPreset;
    const scale = p.interiorLights ?? 0;
    const defs = this.interiorLightDefs;
    let best0 = null, d0 = Infinity;
    let best1 = null, d1 = Infinity;
    for (let i = 0; i < defs.length; i++) {
      const d = defs[i];
      const dx = camPos.x - d.pos.x;
      const dy = camPos.y - d.pos.y;
      const dz = camPos.z - d.pos.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq < d0) {
        best1 = best0; d1 = d0;
        best0 = d; d0 = distSq;
      } else if (distSq < d1) {
        best1 = d; d1 = distSq;
      }
    }
    const picks = [[best0, d0], [best1, d1]];
    for (let s = 0; s < this.activePointLights.length; s++) {
      const slot = this.activePointLights[s];
      const [def, distSq] = picks[s];
      if (!def || scale <= 0.02) {
        slot.intensity = 0;
        continue;
      }
      const dist = Math.sqrt(distSq);
      const maxR = def.dist * 2.2;
      if (dist >= maxR) {
        slot.intensity = 0;
        continue;
      }
      const fade = 1 - THREE.MathUtils.smoothstep(dist, def.dist * 1.35, maxR);
      slot.position.copy(def.pos);
      slot.color.setHex(def.color);
      slot.distance = def.dist;
      slot.intensity = def.intensity * scale * fade;
    }
  }

  get currentPreset() {
    return WEATHER_PRESETS[this.presetIndex];
  }

  cyclePreset() {
    this.applyPreset((this.presetIndex + 1) % WEATHER_PRESETS.length);
    return this.currentPreset;
  }

  applyPreset(index) {
    this.presetIndex = ((index % WEATHER_PRESETS.length) + WEATHER_PRESETS.length) % WEATHER_PRESETS.length;
    const p = this.currentPreset;
    const entry = this._getSkyEntry(p);
    this.wetnessUniform.value = p.wetness;
    this.hemi.color.setHex(p.hemiSky);
    this.hemi.groundColor.setHex(p.hemiGround);
    this.hemi.intensity = p.hemiIntensity;
    this.key.color.setHex(p.sunColor);
    this.key.intensity = p.sunIntensity;
    this.fill.color.setHex(p.fillColor);
    this.fill.intensity = p.fillIntensity;
    this.fog.color.setHex(p.fogColor);
    this.scene.environmentIntensity = p.envIntensity;
    this.renderer.toneMappingExposure = p.exposure;
    if (!this.inSpace) {
      this.scene.background = entry.bgTex;
      this.scene.environment = entry.envTex;
    }
    this._updateNearestInteriorLights(this._lastLightCamPos);
    this._lastMode = '';
  }

  /** Project 3D sun into screen UV [0..1] + visibility factor for Delta Engine Volumetric God-Rays */
  updateSunScreenUniform(camera, targetVec3) {
    const p = this.currentPreset;
    if (p.id === 'night' || this.inSpace) {
      targetVec3.set(0.5, 0.5, 0.0);
      return;
    }
    camera.getWorldDirection(_camFwd);
    const facing = _camFwd.dot(p.sunDir);
    if (facing <= 0.15) {
      targetVec3.set(0.5, 0.5, 0.0);
      return;
    }
    _sunWorld.copy(camera.position).addScaledVector(p.sunDir, 1000).project(camera);
    const sx = _sunWorld.x * 0.5 + 0.5;
    const sy = _sunWorld.y * 0.5 + 0.5;
    const vis = THREE.MathUtils.smoothstep(facing, 0.15, 0.85) * (p.id === 'noon' ? 0.55 : 0.95);
    targetVec3.set(sx, sy, vis);
  }

  update(camPos, dt, forceShadow = false) {
    const p = this.currentPreset;
    const alt = camPos.y;
    const isSpaceNow = alt > SPACE_START_Y;
    const showStation = alt > 260;
    this.station.root.visible = showStation;
    if (showStation) {
      this.station.ringGroup.rotation.y += dt * 0.14;
    }

    this._lastLightCamPos.copy(camPos);
    this._updateNearestInteriorLights(camPos);

    if (alt > ORBIT_START_Y) {
      const spaceT = THREE.MathUtils.clamp((alt - ORBIT_START_Y) / (SPACE_START_Y - ORBIT_START_Y), 0, 1);
      this.fog.density = THREE.MathUtils.lerp(0.00045, 0.000015, spaceT);
      if (isSpaceNow !== this.inSpace) {
        this.inSpace = isSpaceNow;
        if (isSpaceNow) {
          this.scene.background = this.spaceTex;
          this.scene.environment = this.spaceEnvTex;
        } else {
          const entry = this._getSkyEntry(p);
          this.scene.background = entry.bgTex;
          this.scene.environment = entry.envTex;
        }
      }
    } else {
      if (this.inSpace) {
        this.inSpace = false;
        const entry = this._getSkyEntry(p);
        this.scene.background = entry.bgTex;
        this.scene.environment = entry.envTex;
      }
      const cityFar = Math.hypot(camPos.x, camPos.z) > 360;
      this.fog.density = alt > 64 ? 0.00032 : cityFar ? p.fogNearDensity * 0.42 : p.fogNearDensity;
    }

    const nearMode = alt < 112 ? 'near' : 'far';
    const needsNearSnap =
      nearMode === 'near' &&
      Math.hypot(camPos.x - this._lastFocus.x, camPos.z - this._lastFocus.z) > 48;
    if (forceShadow || this._lastMode !== nearMode || needsNearSnap) {
      this._lastMode = nearMode;
      const sx = nearMode === 'near' ? Math.round(camPos.x / 8) * 8 : 0;
      const sz = nearMode === 'near' ? Math.round(camPos.z / 8) * 8 : 5;
      this._lastFocus.set(sx, Math.max(6, Math.min(58, alt)), sz);
      const radius = nearMode === 'near' ? (this.isMobile ? 84 : 118) : 340;
      this.key.position.copy(this._lastFocus).addScaledVector(p.sunDir, 520);
      this.key.target.position.copy(this._lastFocus);
      Object.assign(this.key.shadow.camera, {
        left: -radius, right: radius, top: radius, bottom: -radius, near: 5, far: 1050,
      });
      this.key.shadow.normalBias = nearMode === 'near' ? 0.052 : 0.12;
      this.key.shadow.bias = nearMode === 'near' ? -0.00004 : -0.00008;
      this.key.shadow.camera.updateProjectionMatrix();
      this.key.target.updateMatrixWorld();
      this.renderer.shadowMap.needsUpdate = true;
    }
  }
}
