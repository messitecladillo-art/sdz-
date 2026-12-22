import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  DANYANG_BOUNDS,
  isInWaterXZ,
  isInDanyangCanalXZ,
  isInLianLakeXZ,
  distToPolylineXZ,
  GRAND_CANAL_POLYLINE,
  GRAND_CANAL_HALF_W,
  JIUQU_CANAL_POLYLINE,
  JIUQU_CANAL_HALF_W,
  JIANDU_RIVER_POLYLINE,
  JIANDU_RIVER_HALF_W,
  XIANGCAO_RIVER_POLYLINE,
  XIANGCAO_RIVER_HALF_W,
} from '../CampusCoords.js';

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

function makeTrunk6LaneAsphaltTex() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#383c42';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6000; i++) {
    const x = (i * 197) % 512;
    const y = (i * 353) % 512;
    const v = 48 + ((i * 29) % 24);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(x, y, 2, 2);
  }
  // Subtle wheel-track sheen bands
  ctx.fillStyle = 'rgba(28,31,36,0.28)';
  for (const tx of [74, 140, 206, 306, 372, 438]) ctx.fillRect(tx - 10, 0, 20, 512);
  // Central double solid yellow divider bordering median
  ctx.fillStyle = '#d9ac3e';
  ctx.fillRect(240, 0, 5, 512);
  ctx.fillRect(267, 0, 5, 512);
  // Crisp white dashed 6-lane dividers (3 lanes each side)
  ctx.fillStyle = '#dde1de';
  for (let y = 14; y < 512; y += 64) {
    for (const lx of [108, 174, 338, 404]) ctx.fillRect(lx, y, 5, 34);
  }
  // Solid outer bike-lane & edge markings
  ctx.fillRect(20, 0, 6, 512);
  ctx.fillRect(486, 0, 6, 512);
  ctx.fillStyle = 'rgba(220,225,220,0.62)';
  ctx.fillRect(46, 0, 3, 512);
  ctx.fillRect(463, 0, 3, 512);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeIntersectionCrosswalkTex() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#393d43';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const x = (i * 193) % 512;
    const y = (i * 349) % 512;
    const v = 50 + ((i * 23) % 20);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
    ctx.fillRect(x, y, 2, 2);
  }
  // 4-sided crisp Chinese municipal zebra crosswalk bars (斑马线)
  ctx.fillStyle = '#e4e7e2';
  for (let p = 76; p <= 420; p += 28) {
    ctx.fillRect(p, 16, 15, 56);          // North crosswalk
    ctx.fillRect(p, 440, 15, 56);         // South crosswalk
    ctx.fillRect(16, p, 56, 15);          // West crosswalk
    ctx.fillRect(440, p, 56, 15);         // East crosswalk
  }
  // Crisp white stop bars (停止线) right outside crosswalks
  ctx.fillRect(256, 4, 192, 6);
  ctx.fillRect(64, 502, 192, 6);
  ctx.fillRect(4, 64, 6, 192);
  ctx.fillRect(502, 256, 6, 192);
  // Subtle dashed center turning guide box (左转待转虚线框)
  ctx.strokeStyle = 'rgba(226,229,224,0.45)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 10]);
  ctx.strokeRect(168, 168, 176, 176);
  ctx.setLineDash([]);
  // Yellow center diamond warning hash
  ctx.strokeStyle = 'rgba(218,172,62,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 224); ctx.lineTo(288, 256); ctx.lineTo(256, 288); ctx.lineTo(224, 256); ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeSidewalkTactileTex() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  // Warm granite interlocking Chinese municipal sidewalk tiles
  ctx.fillStyle = '#b9b4a8';
  ctx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 16; row++) {
    const off = (row % 2) * 16;
    for (let col = -1; col < 9; col++) {
      const shade = 176 + ((row * 13 + col * 29) % 16) - 8;
      ctx.fillStyle = `rgb(${shade + 5},${shade + 1},${shade - 6})`;
      ctx.fillRect(col * 32 + off + 1, row * 16 + 1, 30, 14);
    }
  }
  // Raised grey granite curbstone edge (花岗岩路缘石)
  ctx.fillStyle = '#8b8e8c';
  ctx.fillRect(0, 0, 24, 256);
  ctx.fillStyle = '#c8c8c4';
  ctx.fillRect(24, 0, 4, 256);
  // Authentic yellow tactile blind-guide strip (黄色盲道砖)
  ctx.fillStyle = '#c9a43d';
  ctx.fillRect(58, 0, 28, 256);
  ctx.fillStyle = '#ab872a';
  for (let x = 62; x <= 80; x += 6) ctx.fillRect(x, 0, 2, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeBluestoneAlleyTex() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#737673';
  ctx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 12; row++) {
    const y = row * 21.33;
    const shift = (row % 2) * 28;
    for (let col = -1; col < 5; col++) {
      const shade = 122 + ((row * 19 + col * 37) % 24) - 12;
      ctx.fillStyle = `rgb(${shade},${shade + 3},${shade + 1})`;
      ctx.fillRect(col * 64 + shift + 2, y + 2, 60, 18);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

const ROAD_SIGN_NAMES = [
  ['新民东路', 'XINMIN E. RD', '西 W', '东 E'],
  ['新民中路', 'XINMIN M. RD', '西 W', '东 E'],
  ['云阳路', 'YUNYANG RD', '北 N', '南 S'],
  ['丹桂路', 'DANGUI RD', '北 N', '南 S'],
  ['车站路', 'CHEZHAN RD', '北 N', '南 S'],
  ['站前大道', 'ZHANQIAN BLVD', '西 W', '东 E'],
  ['眼镜城路', 'OPTICAL CITY RD', '西 W', '东 E'],
  ['万善路', 'WANSHAN RD', '北 N', '南 S'],
  ['东方路', 'DONGFANG BLVD', '北 N', '南 S'],
  ['金鹰大道', 'GOLDEN EAGLE AVE', '西 W', '东 E'],
  ['齐梁文化路', 'QILIANG RD', '西 W', '东 E'],
  ['东岸开发大道', 'KAIFA AVE', '北 N', '南 S'],
  ['练湖大道', 'LIANHU AVE', '北 N', '南 S'],
  ['老东街', 'OLD EAST ST', '西 W', '东 E'],
  ['华阳路', 'HUAYANG RD', '西 W', '东 E'],
  ['新民西路', 'XINMIN W. RD', '西 W', '东 E'],
];

function makeDanyangRoadSignAtlas() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0e4282';
  ctx.fillRect(0, 0, 1024, 512);
  const cw = 256, ch = 128;
  for (let i = 0; i < 16; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const ox = col * cw, oy = row * ch;
    const [cn, en, leftDir, rightDir] = ROAD_SIGN_NAMES[i];
    // Top white directional strip (authentic Chinese municipal T-sign standard!)
    ctx.fillStyle = '#eef2f5';
    ctx.fillRect(ox + 4, oy + 4, cw - 8, 30);
    ctx.fillStyle = '#0d3f7c';
    ctx.font = 'bold 17px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(leftDir, ox + 14, oy + 25);
    ctx.textAlign = 'right';
    ctx.fillText(rightDir, ox + cw - 14, oy + 25);
    // Main blue sign panel
    ctx.fillStyle = '#0f4c94';
    ctx.fillRect(ox + 4, oy + 34, cw - 8, ch - 38);
    ctx.strokeStyle = '#d9e4f0';
    ctx.lineWidth = 2;
    ctx.strokeRect(ox + 6, oy + 6, cw - 12, ch - 12);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = cn.length > 5 ? 'bold 31px sans-serif' : 'bold 36px sans-serif';
    ctx.fillText(cn, ox + cw * 0.5, oy + 82);
    ctx.fillStyle = '#cde2f7';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(en, ox + cw * 0.5, oy + 109);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeBusShelterTimetableTex() {
  if (typeof document === 'undefined') return makeHeadlessDummyTex();
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f3efe5';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#12498a';
  ctx.fillRect(0, 0, 512, 72);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('丹阳公交 · 16:40 城际联线', 24, 48);
  ctx.fillStyle = '#c8422b';
  ctx.fillRect(22, 92, 84, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('1 / 6路', 30, 117);
  ctx.fillStyle = '#24323f';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('省丹中 ⇄ 小东门 ⇄ 人民医院 ⇄ 万善塔 ⇄ 金鹰', 118, 116);
  ctx.fillStyle = '#256c47';
  ctx.fillRect(22, 144, 84, 34);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('2 / 19路', 26, 169);
  ctx.fillStyle = '#24323f';
  ctx.fillText('练湖湿地 ⇄ 丹凤公园 ⇄ 眼镜城 ⇄ 丹阳站', 118, 168);
  ctx.fillStyle = '#5d6975';
  ctx.font = '16px monospace';
  ctx.fillText('DANYANG TRANSIT DIGITAL TWIN // 06:00 - 21:30', 24, 224);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * SDZGTA V8.5 — 丹阳全城 23.07 km² 四级市政街道、零重叠路口斑马线、花岗岩人行道与市政家具设计引擎
 * 彻底告别“裸露沥青条浮在空地”与“十字路口黄线打架”：
 *   - 四级路网（32m 六车道快速轴 / 24m 四车道主干道 / 18-20m 商业次干道 / 9m 社区支路与青石老街）
 *   - 24+ 处独立抬升 8mm 零闪烁十字路口（四向斑马线 + 停止线 + 左转待转虚线）
 *   - 0.14m 抬升花岗岩道牙 + 黄色盲道人行道、中央绿化花坛隔离带、28 块丹阳市政蓝底白字双语路名牌（1 DC 合批）
 *   - 22 处 L 型悬臂红绿灯龙门架、10 座丹阳公交候车亭、~420 盏双臂市政路灯、京式护栏、配电箱与路侧划线停车车辆
 */
export function buildDanyangStreetscape(sharedAsphaltTex, wetnessUniform = { value: 0 }) {
  const root = new THREE.Group();
  root.name = 'SDZ_Danyang_GranularStreetscape_V88';
  const roadNightUniform = { value: 0.28 };
  const applyWetAsphaltShader = (mat) => {
    mat.customProgramCacheKey = () => 'sdzgta-danyang-wet-road-v88';
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uRoadWetness = wetnessUniform;
      shader.uniforms.uRoadNight = roadNightUniform;
      shader.vertexShader = 'varying vec3 vRoadWPos;\n' + shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvRoadWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;'
      );
      shader.fragmentShader = 'varying vec3 vRoadWPos;\nuniform float uRoadWetness;\nuniform float uRoadNight;\n' +
        shader.fragmentShader
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
            {
              float wEff = clamp(uRoadWetness + uRoadNight * 0.22, 0.0, 1.0);
              if (wEff > 0.02) {
                float p1 = sin(vRoadWPos.x * 0.17 + cos(vRoadWPos.z * 0.13) * 1.8) * cos(vRoadWPos.z * 0.19 - vRoadWPos.x * 0.07);
                float p2 = sin(vRoadWPos.x * 0.52 - vRoadWPos.z * 0.41) * 0.5;
                float pud = smoothstep(0.18, 0.68, (p1 * 0.7 + p2 * 0.3) * 0.5 + 0.5);
                roughnessFactor = mix(roughnessFactor, mix(0.28, 0.08, pud), wEff);
              }
            }`
          )
          .replace(
            '#include <opaque_fragment>',
            `{
              float wEff2 = clamp(uRoadWetness + uRoadNight * 0.22, 0.0, 1.0);
              if (wEff2 > 0.02) {
                float p1b = sin(vRoadWPos.x * 0.17 + cos(vRoadWPos.z * 0.13) * 1.8) * cos(vRoadWPos.z * 0.19 - vRoadWPos.x * 0.07);
                float p2b = sin(vRoadWPos.x * 0.52 - vRoadWPos.z * 0.41) * 0.5;
                float pud2 = smoothstep(0.18, 0.68, (p1b * 0.7 + p2b * 0.3) * 0.5 + 0.5);
                vec3 viewR = normalize(cameraPosition - vRoadWPos);
                float frR = pow(1.0 - clamp(viewR.y, 0.0, 1.0), 3.0);
                vec3 reflCol = mix(vec3(0.46, 0.54, 0.60), vec3(0.44, 0.30, 0.15), uRoadNight);
                outgoingLight *= (1.0 - wEff2 * 0.26 * (0.4 + 0.6 * pud2));
                outgoingLight = mix(outgoingLight, reflCol, wEff2 * pud2 * (0.15 + frR * 0.48));
              }
            }
            #include <opaque_fragment>`
          );
    };
    return mat;
  };

  // Surface group stays visible from distance; fine street furniture group auto-culls inside campus for <= 450 DC!
  const surfaceGroup = new THREE.Group();
  surfaceGroup.name = 'danyang_street_surfaces';
  const furnitureGroup = new THREE.Group();
  furnitureGroup.name = 'danyang_street_furniture';
  root.add(surfaceGroup, furnitureGroup);

  const collidableBoxes = [];
  const floorRects = [];
  const addBox = (cx, cz, w, d, lo, hi, kind = 'street_prop') => {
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

  // Canonical Danyang 4-tier municipal road catalog
  // Each road: { id, name, signIdx, axis: 'ew'|'ns', coord, start, end, width, tier: 1|2|3|4, y, bluestone? }
  const ROADS = [
    // Tier 1 — 32m Six-Lane Trunk Boulevards
    { id: 'dongfang', name: '东方路', signIdx: 8, axis: 'ns', coord: 2850, start: -1580, end: 1080, width: 32, tier: 1, y: -0.60 },
    { id: 'zhanqian', name: '站前大道', signIdx: 5, axis: 'ew', coord: -1315, start: -340, end: 1460, width: 28, tier: 1, y: -0.60 },

    // Tier 2 — 24m Four-Lane Primary Arterials
    { id: 'xinmin_mid_w', name: '新民中路', signIdx: 1, axis: 'ew', coord: -66.53, start: 248, end: 1718, width: 24, tier: 2, y: -0.60 },
    { id: 'xinmin_east', name: '新民东路', signIdx: 0, axis: 'ew', coord: -66.53, start: 1908, end: 3120, width: 24, tier: 2, y: -0.60 },
    { id: 'xinmin_ext', name: '新民西路东延', signIdx: 15, axis: 'ew', coord: 214, start: 660, end: 1740, width: 22, tier: 2, y: -0.62 },
    { id: 'golden_eagle_ave', name: '金鹰大道', signIdx: 9, axis: 'ew', coord: 742, start: 1965, end: 3140, width: 24, tier: 2, y: -0.60 },
    { id: 'yunyang', name: '云阳路', signIdx: 2, axis: 'ns', coord: 378, start: -1580, end: 1020, width: 24, tier: 2, y: -0.60 },
    { id: 'kaifa_ave', name: '东岸开发大道', signIdx: 11, axis: 'ns', coord: 1965, start: -1460, end: 1040, width: 24, tier: 2, y: -0.60 },

    // Tier 3 — 18-20m Secondary Commercial & Cultural Avenues
    { id: 'dangui_chezhan', name: '丹桂路—车站路', signIdx: 4, axis: 'ns', coord: 1140, start: -1315, end: 940, width: 20, tier: 3, y: -0.60 },
    { id: 'optical_ave', name: '眼镜城大道', signIdx: 6, axis: 'ew', coord: -1020, start: 378, end: 1560, width: 20, tier: 3, y: -0.62 },
    { id: 'qiliang_rd', name: '齐梁文化大道', signIdx: 10, axis: 'ew', coord: -322.0, start: 1965, end: 3120, width: 20, tier: 3, y: -0.60 },
    { id: 'wanshan_rd', name: '万善路', signIdx: 7, axis: 'ns', coord: 1662, start: -66.53, end: 214, width: 18, tier: 3, y: -0.60 },
    { id: 'lianhu_w', name: '练湖大道西线', signIdx: 12, axis: 'ns', coord: -1245, start: -1615, end: 360, width: 18, tier: 3, y: -0.62 },
    { id: 'lianhu_n', name: '练湖环湖北路', signIdx: 12, axis: 'ew', coord: -1615, start: -2260, end: -240, width: 18, tier: 3, y: -0.62 },
    { id: 'xiaodongmen_n', name: '小东门北街', signIdx: 13, axis: 'ns', coord: 528.69, start: -66.53, end: 126, width: 16, tier: 3, y: -0.60 },
    { id: 'xiaodongmen_s', name: '小东门南街', signIdx: 13, axis: 'ns', coord: 528.69, start: 176, end: 214, width: 16, tier: 3, y: -0.60 },

    // Tier 4 — 9-10m Neighborhood Connector Streets & Jiangnan Bluestone Old Streets (eliminates empty superblock gaps!)
    { id: 'huayang_ew', name: '华阳路', signIdx: 14, axis: 'ew', coord: -640, start: 378, end: 1520, width: 11, tier: 4, y: -0.64 },
    { id: 'chenghe_ew', name: '城河支路', signIdx: 14, axis: 'ew', coord: 520, start: 378, end: 1820, width: 11, tier: 4, y: -0.64 },
    { id: 'kaifa_mid_ew', name: '开发区中街', signIdx: 14, axis: 'ew', coord: 320, start: 1965, end: 3080, width: 12, tier: 4, y: -0.64 },
    { id: 'kaifa_north_ew', name: '高新北街', signIdx: 14, axis: 'ew', coord: -920, start: 1965, end: 3060, width: 12, tier: 4, y: -0.64 },
    { id: 'cbd_sub_ns', name: '金鹰西支路', signIdx: 9, axis: 'ns', coord: 2420, start: -1020, end: 980, width: 12, tier: 4, y: -0.64 },
    { id: 'old_town_sub_ns', name: '老城纵街', signIdx: 13, axis: 'ns', coord: 760, start: -1315, end: 640, width: 11, tier: 4, y: -0.64 },
    { id: 'laodong_alley_n', name: '老东街青石北巷', signIdx: 13, axis: 'ew', coord: 126, start: 458, end: 620, width: 9, tier: 4, y: -0.60, bluestone: true },
    { id: 'laodong_alley_s', name: '老东街青石南巷', signIdx: 13, axis: 'ew', coord: 178, start: 458, end: 620, width: 9, tier: 4, y: -0.60, bluestone: true },
  ];

  // Collect true geometric intersections between EW and NS roads (for zebra crosswalk aprons & traffic gantries!)
  const ewRoads = ROADS.filter((r) => r.axis === 'ew');
  const nsRoads = ROADS.filter((r) => r.axis === 'ns');
  const intersections = [];
  for (const ew of ewRoads) {
    for (const ns of nsRoads) {
      const ix = ns.coord;
      const iz = ew.coord;
      if (ix >= ew.start - 4 && ix <= ew.end + 4 && iz >= ns.start - 4 && iz <= ns.end + 4) {
        if (isInWaterXZ(ix, iz)) continue;
        // Skip inner campus/ring overlaps already covered by FullMapUrbanRing
        if (ix > -240 && ix < 240 && iz > -240 && iz < 240) continue;
        intersections.push({
          x: ix,
          z: iz,
          w: ns.width,
          d: ew.width,
          y: Math.max(ew.y, ns.y) + 0.012,
          major: ew.tier <= 3 && ns.tier <= 3,
          ewName: ew.name,
          nsName: ns.name,
          ewSignIdx: ew.signIdx,
          nsSignIdx: ns.signIdx,
        });
      }
    }
  }

  // Materials (with zero-extra-DC dynamic wet-asphalt micro-puddle & night specular reflection shader!)
  const trunkMatNS = applyWetAsphaltShader(new THREE.MeshStandardMaterial({ map: makeTrunk6LaneAsphaltTex(), roughness: 0.72, metalness: 0.06 }));
  const trunkMatEW = applyWetAsphaltShader(new THREE.MeshStandardMaterial({ map: makeTrunk6LaneAsphaltTex(), roughness: 0.72, metalness: 0.06 }));
  trunkMatEW.map.rotation = Math.PI / 2;
  trunkMatEW.map.needsUpdate = true;

  const primaryMatNS = applyWetAsphaltShader(new THREE.MeshStandardMaterial({ map: sharedAsphaltTex.clone(), roughness: 0.74, metalness: 0.05 }));
  const primaryMatEW = applyWetAsphaltShader(new THREE.MeshStandardMaterial({ map: sharedAsphaltTex.clone(), roughness: 0.74, metalness: 0.05 }));
  primaryMatEW.map.rotation = Math.PI / 2;
  primaryMatEW.map.needsUpdate = true;

  const bluestoneMat = new THREE.MeshStandardMaterial({ map: makeBluestoneAlleyTex(), roughness: 0.86, metalness: 0.04 });
  const intersectionMat = applyWetAsphaltShader(new THREE.MeshStandardMaterial({ map: makeIntersectionCrosswalkTex(), roughness: 0.74, metalness: 0.05 }));
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: makeSidewalkTactileTex(), roughness: 0.86, metalness: 0.04 });
  const medianCurbMat = new THREE.MeshStandardMaterial({ color: 0x999890, roughness: 0.86, metalness: 0.05 });
  const medianPlantMat = new THREE.MeshStandardMaterial({ color: 0x4b6a3f, roughness: 0.90, metalness: 0.0 });
  const roadSignMat = new THREE.MeshStandardMaterial({ map: makeDanyangRoadSignAtlas(), roughness: 0.36, metalness: 0.25 });
  const busLightMat = new THREE.MeshStandardMaterial({
    map: makeBusShelterTimetableTex(),
    emissive: 0x628eb8,
    emissiveMap: makeBusShelterTimetableTex(),
    emissiveIntensity: 0.55,
    roughness: 0.25,
  });

  // Helper: push non-indexed box with world-scaled UVs onto a material bucket
  const surfaceBuckets = new Map();
  const pushSurfBox = (mat, cx, cy, cz, w, h, d, uvScaleU = 1, uvScaleV = 1, rotY = 0) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    const uv = g.attributes.uv;
    if (uv && (uvScaleU !== 1 || uvScaleV !== 1)) {
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, uv.getX(i) * uvScaleU, uv.getY(i) * uvScaleV);
      }
    }
    _pos.set(cx, cy, cz);
    _euler.set(0, rotY, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    g.applyMatrix4(_mat4);
    let arr = surfaceBuckets.get(mat);
    if (!arr) { arr = []; surfaceBuckets.set(mat, arr); }
    arr.push(g);
  };

  // Helper: check if point is blocked by river water where a dedicated bridge handles passage
  const isRiverCut = (wx, wz) => {
    if (isInWaterXZ(wx, wz)) return true;
    if (distToPolylineXZ(wx, wz, GRAND_CANAL_POLYLINE) < GRAND_CANAL_HALF_W + 4.5) return true;
    if (distToPolylineXZ(wx, wz, JIUQU_CANAL_POLYLINE) < JIUQU_CANAL_HALF_W + 4.0) return true;
    if (distToPolylineXZ(wx, wz, JIANDU_RIVER_POLYLINE) < JIANDU_RIVER_HALF_W + 3.5) return true;
    if (distToPolylineXZ(wx, wz, XIANGCAO_RIVER_POLYLINE) < XIANGCAO_RIVER_HALF_W + 3.5) return true;
    return false;
  };

  // Helper: subtract intersection boxes & river cuts along a 1D road range [start, end]
  const splitRoadIntervals = (road) => {
    const cuts = [];
    // Collect intersection exclusion intervals strictly overlapping [road.start, road.end] (prevents phantom segments across collinear split gaps!)
    for (const inter of intersections) {
      if (road.axis === 'ew' && Math.abs(inter.z - road.coord) < 2) {
        const a = inter.x - inter.w * 0.5;
        const b = inter.x + inter.w * 0.5;
        if (b > road.start && a < road.end) {
          cuts.push([Math.max(road.start, a), Math.min(road.end, b)]);
        }
      } else if (road.axis === 'ns' && Math.abs(inter.x - road.coord) < 2) {
        const a = inter.z - inter.d * 0.5;
        const b = inter.z + inter.d * 0.5;
        if (b > road.start && a < road.end) {
          cuts.push([Math.max(road.start, a), Math.min(road.end, b)]);
        }
      }
    }
    // Sample every 10m for river/lake cuts
    const step = 10;
    let inWaterSpan = false;
    let spanStart = road.start;
    for (let t = road.start; t <= road.end; t += step) {
      const wx = road.axis === 'ew' ? t : road.coord;
      const wz = road.axis === 'ew' ? road.coord : t;
      const wet = isRiverCut(wx, wz);
      if (wet && !inWaterSpan) {
        inWaterSpan = true;
        spanStart = Math.max(road.start, t - step * 0.6);
      } else if (!wet && inWaterSpan) {
        inWaterSpan = false;
        cuts.push([spanStart, Math.min(road.end, t + step * 0.4)]);
      }
    }
    if (inWaterSpan) cuts.push([spanStart, road.end]);

    // Merge & subtract cuts from [road.start, road.end]
    cuts.sort((a, b) => a[0] - b[0]);
    const mergedCuts = [];
    for (const c of cuts) {
      if (!mergedCuts.length || c[0] > mergedCuts[mergedCuts.length - 1][1]) {
        mergedCuts.push([c[0], c[1]]);
      } else {
        mergedCuts[mergedCuts.length - 1][1] = Math.max(mergedCuts[mergedCuts.length - 1][1], c[1]);
      }
    }
    const segs = [];
    let cur = road.start;
    for (const [c0, c1] of mergedCuts) {
      const cap = Math.min(c0, road.end);
      if (cap > cur + 4) segs.push([cur, cap]);
      cur = Math.max(cur, c1);
      if (cur >= road.end) break;
    }
    if (road.end > cur + 4) segs.push([cur, road.end]);
    return segs;
  };

  // Streetlamp, guardrail, parked car, cabinet, bench, bollard, e-bike & trash-bin collectors
  const lampSpots = [];      // { x, z, yaw, doubleArm }
  const guardrailSpots = []; // { x, z, len, yaw }
  const parkedCarSpots = []; // { x, z, yaw, tint }
  const cabinetSpots = [];   // { x, z, yaw }
  const benchSpots = [];     // { x, z, yaw }
  const bollardSpots = [];   // { x, z }
  const ebikeSpots = [];     // { x, z, yaw }
  const binSpots = [];       // { x, z, yaw }
  const hydrantSpots = [];   // { x, z, yaw }
  const drainSpots = [];     // { x, z, yaw, isManhole }
  const sidewalkSegments = []; // Track for building frontage alignment

  let seed = 85202616;
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const carPalette = [0xd8dce0, 0x2b313a, 0x4e5b68, 0x9aa3ad, 0x294466, 0x7c2d28, 0xb9b4a6, 0x3b4d44];

  // 1. Build clean segmented roads + raised granite curbs + tactile sidewalks + planted medians!
  for (const road of ROADS) {
    const segs = splitRoadIntervals(road);
    const isEW = road.axis === 'ew';
    const mat = road.bluestone
      ? bluestoneMat
      : road.tier === 1
      ? (isEW ? trunkMatEW : trunkMatNS)
      : (isEW ? primaryMatEW : primaryMatNS);

    for (const [s0, s1] of segs) {
      const len = s1 - s0;
      if (len < 6) continue;
      const mid = (s0 + s1) * 0.5;
      const cx = isEW ? mid : road.coord;
      const cz = isEW ? road.coord : mid;
      const w = isEW ? len : road.width;
      const d = isEW ? road.width : len;
      const uvRepeat = Math.max(1, len / 26);

      if (road.bluestone) {
        pushSurfBox(mat, cx, road.y - 0.11, cz, w, 0.22, d, w * 0.12, d * 0.12);
      } else {
        pushSurfBox(mat, cx, road.y - 0.11, cz, w, 0.22, d, isEW ? uvRepeat : 1, isEW ? 1 : uvRepeat);
      }
      addFloor(cx, cz, w, d, road.y, 'stone');

      // Raised granite curbs & yellow tactile blind-guide sidewalks on Tier 1-3 roads!
      if (road.tier <= 3 && len >= 16) {
        const swW = road.tier === 1 ? 3.4 : 2.8;
        const swY = road.y + 0.14;
        for (const side of [-1, 1]) {
          const off = road.width * 0.5 + swW * 0.5;
          const sx = isEW ? mid : road.coord + side * off;
          const sz = isEW ? road.coord + side * off : mid;
          if (isRiverCut(sx, sz)) continue;
          const swBoxW = isEW ? len - 1.2 : swW;
          const swBoxD = isEW ? swW : len - 1.2;
          pushSurfBox(sidewalkMat, sx, swY - 0.15, sz, swBoxW, 0.30, swBoxD, isEW ? len * 0.16 : 1, isEW ? 1 : len * 0.16);
          addFloor(sx, sz, swBoxW, swBoxD, swY, 'stone');
          sidewalkSegments.push({ cx: sx, cz: sz, w: swBoxW, d: swBoxD, isEW, roadId: road.id });
        }
      }

      // Tier 1 Central Planted Boulevard Median (2.2m wide granite planter + lush hedge!)
      if (road.tier === 1 && len >= 34) {
        const mLen = len - 14;
        const mw = isEW ? mLen : 2.2;
        const md = isEW ? 2.2 : mLen;
        pushSurfBox(medianCurbMat, cx, road.y + 0.16, cz, mw, 0.32, md);
        pushSurfBox(medianPlantMat, cx, road.y + 0.56, cz, isEW ? mLen - 1.2 : 1.5, 0.55, isEW ? 1.5 : mLen - 1.2);
        addBox(cx, cz, mw, md, road.y, road.y + 0.85, 'median');
      }

      // Tier 2 Central White Steel Municipal Median Guardrails (京式白色隔离护栏)
      if (road.tier === 2 && len >= 42) {
        const gLen = len - 18;
        for (let gt = -gLen * 0.5 + 8; gt <= gLen * 0.5 - 8; gt += 16) {
          const gx = isEW ? mid + gt : road.coord;
          const gz = isEW ? road.coord : mid + gt;
          if (Math.abs(gx) < 230 && Math.abs(gz) < 230) continue;
          guardrailSpots.push({ x: gx, z: gz, len: 14.2, yaw: isEW ? Math.PI * 0.5 : 0 });
        }
      }

      // Double-Arm Municipal Streetlamps along Tier 1-3 roads (spaced every 46m)
      if (road.tier <= 3 && len >= 28) {
        const spacing = road.tier === 1 ? 42 : 48;
        const lampOff = road.tier === 1 ? 0.0 : road.width * 0.5 + 0.85;
        for (let lt = s0 + 18; lt <= s1 - 18; lt += spacing) {
          if (road.tier === 1) {
            const lx = isEW ? lt : road.coord;
            const lz = isEW ? road.coord : lt;
            if (!isRiverCut(lx, lz)) {
              lampSpots.push({ x: lx, z: lz, yaw: isEW ? 0 : Math.PI * 0.5, doubleArm: true });
            }
          } else {
            // Alternating single/curbside streetlights on both sidewalks
            const side = Math.floor(lt / spacing) % 2 === 0 ? 1 : -1;
            const lx = isEW ? lt : road.coord + side * lampOff;
            const lz = isEW ? road.coord + side * lampOff : lt;
            if (Math.abs(lx) < 235 && Math.abs(lz) < 235) continue;
            if (!isRiverCut(lx, lz)) {
              lampSpots.push({ x: lx, z: lz, yaw: isEW ? (side > 0 ? 0 : Math.PI) : (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5), doubleArm: false });
            }
          }
        }
      }

      // Roadside Parked Cars in Marked Curb Bays & Telecom Cabinets on Tier 2-3 segments!
      if ((road.tier === 2 || road.tier === 3) && len >= 70) {
        for (let pt = s0 + 32; pt <= s1 - 32; pt += 76) {
          const side = rnd() > 0.5 ? 1 : -1;
          const curbX = isEW ? pt : road.coord + side * (road.width * 0.5 - 1.35);
          const curbZ = isEW ? road.coord + side * (road.width * 0.5 - 1.35) : pt;
          if (Math.abs(curbX) < 320 && Math.abs(curbZ) < 320) continue;
          if (isRiverCut(curbX, curbZ)) continue;
          if (Math.abs(curbX - 878.0) < 16.0 && Math.abs(curbZ - -72.0) < 20.0) continue; // Keep Hospital Emergency Driveway mouth 100% clear!
          if (parkedCarSpots.length < 78 && rnd() < 0.65) {
            const yaw = isEW ? (side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5) : (side > 0 ? 0 : Math.PI);
            parkedCarSpots.push({ x: curbX, z: curbZ, yaw, tint: carPalette[Math.floor(rnd() * carPalette.length)] });
            // V8.9: Dynamic removable OBB collider & explosion handled by DestructibleSceneSystem (zero permanent ghost ray walls after blast!)
          }
          if (cabinetSpots.length < 44 && rnd() < 0.35) {
            const cabX = isEW ? pt + 12 : road.coord - side * (road.width * 0.5 + 2.1);
            const cabZ = isEW ? road.coord - side * (road.width * 0.5 + 2.1) : pt + 12;
            if (!isRiverCut(cabX, cabZ)) {
              cabinetSpots.push({ x: cabX, z: cabZ, yaw: isEW ? 0 : Math.PI * 0.5 });
              addBox(cabX, cabZ, 1.15, 0.72, road.y, road.y + 1.48, 'street_prop');
            }
          }
          // V8.6 Sidewalk tree-pit wooden benches along Tier 1-3 avenues
          if (benchSpots.length < 56 && rnd() < 0.52) {
            const bOff = road.width * 0.5 + 2.45;
            const bx = isEW ? pt - 14 : road.coord + side * bOff;
            const bz = isEW ? road.coord + side * bOff : pt - 14;
            if (!isRiverCut(bx, bz)) {
              benchSpots.push({ x: bx, z: bz, yaw: isEW ? (side > 0 ? Math.PI : 0) : (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) });
            }
          }
          // V8.6 Shared e-bike / scooter sidewalk bays along commercial corridors
          if (ebikeSpots.length < 28 && rnd() < 0.28) {
            const eOff = road.width * 0.5 + 1.85;
            const ex = isEW ? pt + 22 : road.coord - side * eOff;
            const ez = isEW ? road.coord - side * eOff : pt + 22;
            if (!isRiverCut(ex, ez)) {
              ebikeSpots.push({ x: ex, z: ez, yaw: isEW ? 0 : Math.PI * 0.5 });
            }
          }
          // V8.7 Municipal Fire Hydrants (地上红漆消火栓) along commercial sidewalks
          if (hydrantSpots.length < 44 && rnd() < 0.42) {
            const hOff = road.width * 0.5 + 1.15;
            const hx = isEW ? pt - 22 : road.coord + side * hOff;
            const hz = isEW ? road.coord + side * hOff : pt - 22;
            if (!isRiverCut(hx, hz)) {
              hydrantSpots.push({ x: hx, z: hz, yaw: isEW ? 0 : Math.PI * 0.5 });
            }
          }
        }
      }
      // V8.7 Cast-Iron Curbside Storm Drain Grates (雨水篦子) & Centerline Municipal Manhole Covers (井盖) on Tier 1-3 roads
      if (road.tier <= 3 && len >= 36) {
        const drainSpacing = road.tier === 1 ? 56 : 68;
        for (let dtPos = s0 + 20; dtPos <= s1 - 20; dtPos += drainSpacing) {
          if (drainSpots.length >= 220) break;
          const gutterOff = road.width * 0.5 - 0.55;
          const gx1 = isEW ? dtPos : road.coord + gutterOff;
          const gz1 = isEW ? road.coord + gutterOff : dtPos;
          const gx2 = isEW ? dtPos : road.coord - gutterOff;
          const gz2 = isEW ? road.coord - gutterOff : dtPos;
          if (!isRiverCut(gx1, gz1)) {
            drainSpots.push({ x: gx1, z: gz1, y: road.y + 0.008, yaw: isEW ? 0 : Math.PI * 0.5, isManhole: false });
          }
          if (!isRiverCut(gx2, gz2) && drainSpots.length < 220) {
            drainSpots.push({ x: gx2, z: gz2, y: road.y + 0.008, yaw: isEW ? 0 : Math.PI * 0.5, isManhole: false });
          }
          const mx = isEW ? dtPos + 14 : road.coord + (road.tier === 1 ? 5.2 : 2.6);
          const mz = isEW ? road.coord + (road.tier === 1 ? 5.2 : 2.6) : dtPos + 14;
          if (!isRiverCut(mx, mz) && drainSpots.length < 220) {
            drainSpots.push({ x: mx, z: mz, y: road.y + 0.008, yaw: 0, isManhole: true });
          }
        }
      }
      // Also place benches, hydrants & shared e-bikes along Tier 1 trunk boulevards (Dongfang Blvd & Zhanqian Blvd)
      if (road.tier === 1 && len >= 60) {
        for (let pt = s0 + 44; pt <= s1 - 44; pt += 92) {
          const side = Math.floor(Math.abs(pt) / 92) % 2 === 0 ? 1 : -1;
          const bOff = road.width * 0.5 + 2.75;
          const bx = isEW ? pt : road.coord + side * bOff;
          const bz = isEW ? road.coord + side * bOff : pt;
          if (!isRiverCut(bx, bz) && benchSpots.length < 72) {
            benchSpots.push({ x: bx, z: bz, yaw: isEW ? (side > 0 ? Math.PI : 0) : (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) });
          }
          if (!isRiverCut(bx, bz) && hydrantSpots.length < 52) {
            const hOff = road.width * 0.5 + 1.25;
            const hx = isEW ? pt + 18 : road.coord - side * hOff;
            const hz = isEW ? road.coord - side * hOff : pt + 18;
            hydrantSpots.push({ x: hx, z: hz, yaw: isEW ? 0 : Math.PI * 0.5 });
          }
        }
      }
    }
  }

  // 2. Z-Fight-Free Intersection Zebra Crosswalk Aprons + Traffic Signal Gantries + Blue Municipal Road Signs!
  const gantrySpots = [];
  const signGeos = [];
  const signPostGeos = [];
  const pushRoadSign = (sx, sz, yaw, signIdx) => {
    const col = signIdx % 4;
    const row = Math.floor(signIdx / 4);
    const u0 = col * 0.25, u1 = u0 + 0.25;
    // Canvas Y=0 is top -> WebGL UV v=1 is top
    const v1 = 1.0 - row * 0.25, v0 = v1 - 0.25;
    const sw = 1.72, sh = 0.86;
    const cY = Math.cos(yaw), sY = Math.sin(yaw);
    const xf = (lx, ly, lz) => [sx + lx * cY - lz * sY, ly, sz + lx * sY + lz * cY];
    const y0 = 2.65, y1 = y0 + sh;
    // Double-sided crisp sign board quad (front + back)
    const f0 = xf(-sw * 0.5, y0, 0.04), f1 = xf(sw * 0.5, y0, 0.04), f2 = xf(sw * 0.5, y1, 0.04), f3 = xf(-sw * 0.5, y1, 0.04);
    const b0 = xf(sw * 0.5, y0, -0.04), b1 = xf(-sw * 0.5, y0, -0.04), b2 = xf(-sw * 0.5, y1, -0.04), b3 = xf(sw * 0.5, y1, -0.04);
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array([
      ...f0, ...f1, ...f2, ...f0, ...f2, ...f3,
      ...b0, ...b1, ...b2, ...b0, ...b2, ...b3,
    ]);
    const uv = new Float32Array([
      u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1,
      u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1,
    ]);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.computeVertexNormals();
    signGeos.push(g);

    const post = new THREE.CylinderGeometry(0.045, 0.055, 3.65, 6).toNonIndexed();
    _mat4.makeTranslation(sx, 1.15, sz);
    post.applyMatrix4(_mat4);
    signPostGeos.push(post);
  };

  for (const inter of intersections) {
    // Dedicated flush crosswalk apron (+12mm above base road) — ZERO Z-fighting!
    pushSurfBox(intersectionMat, inter.x, inter.y - 0.11, inter.z, inter.w + 0.6, 0.22, inter.d + 0.6);
    addFloor(inter.x, inter.z, inter.w + 0.6, inter.d + 0.6, inter.y, 'stone');

    if (inter.major) {
      // Twin diagonal L-cantilever traffic light gantries at opposite corners (tagged by EW/NS signal phase!)
      gantrySpots.push({
        x: inter.x + inter.w * 0.5 + 1.4,
        z: inter.z + inter.d * 0.5 + 1.4,
        yaw: Math.PI,
        axis: 'ew',
      });
      gantrySpots.push({
        x: inter.x - inter.w * 0.5 - 1.4,
        z: inter.z - inter.d * 0.5 - 1.4,
        yaw: 0,
        axis: 'ns',
      });
      // Pair of authentic bilingual blue Danyang municipal road-name signs at NW & SE corners!
      pushRoadSign(inter.x + inter.w * 0.5 + 2.4, inter.z - inter.d * 0.5 - 2.2, 0, inter.ewSignIdx);
      pushRoadSign(inter.x - inter.w * 0.5 - 2.4, inter.z + inter.d * 0.5 + 2.2, Math.PI * 0.5, inter.nsSignIdx);
      // V8.6 Granite anti-ramming sphere bollards guarding all 4 crosswalk corners!
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          bollardSpots.push({
            x: inter.x + sx * (inter.w * 0.5 + 1.65),
            z: inter.z + sz * (inter.d * 0.5 + 1.65),
          });
        }
      }
      // V8.7 Tier-1 6-Lane Crosswalk Pedestrian Refuge Islands (二次过街安全岛, merged into medianCurbMat = 0 extra DC!)
      if (inter.w >= 28 || inter.d >= 28) {
        if (inter.w >= 28) {
          for (const sz of [-1, 1]) {
            const rz = inter.z + sz * (inter.d * 0.5 - 2.6);
            pushSurfBox(medianCurbMat, inter.x, inter.y + 0.08, rz, 2.2, 0.16, 4.4);
            bollardSpots.push({ x: inter.x, z: rz + sz * 1.6 });
          }
        }
        if (inter.d >= 28) {
          for (const sx of [-1, 1]) {
            const rx = inter.x + sx * (inter.w * 0.5 - 2.6);
            pushSurfBox(medianCurbMat, rx, inter.y + 0.08, inter.z, 4.4, 0.16, 2.2);
            bollardSpots.push({ x: rx + sx * 1.6, z: inter.z });
          }
        }
      }
    }
  }

  // Merge all road surface & sidewalk geometries by material (only ~7 Draw Calls for the entire 23 km² city!)
  for (const [mat, geos] of surfaceBuckets.entries()) {
    if (!geos.length) continue;
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) continue;
    merged.computeBoundingSphere();
    const m = new THREE.Mesh(merged, mat);
    m.name = 'danyang_street_surface_batch';
    m.receiveShadow = true;
    m.castShadow = false;
    surfaceGroup.add(m);
  }

  // Merge all 28+ bilingual road signs into 2 meshes (panels + posts = 2 DC!)
  if (signGeos.length) {
    const mergedSigns = mergeGeometries(signGeos, false);
    signGeos.forEach((g) => g.dispose());
    if (mergedSigns) {
      mergedSigns.computeBoundingSphere();
      const signMesh = new THREE.Mesh(mergedSigns, roadSignMat);
      signMesh.name = 'danyang_municipal_road_signs';
      furnitureGroup.add(signMesh);
    }
  }
  if (signPostGeos.length) {
    const mergedPosts = mergeGeometries(signPostGeos, false);
    signPostGeos.forEach((g) => g.dispose());
    if (mergedPosts) {
      mergedPosts.computeBoundingSphere();
      const postMesh = new THREE.Mesh(mergedPosts, new THREE.MeshStandardMaterial({ color: 0xb4bcc4, roughness: 0.42, metalness: 0.72 }));
      postMesh.name = 'danyang_road_sign_posts';
      furnitureGroup.add(postMesh);
    }
  }

  // 3. Build L-Shaped Cantilever Traffic Signal Gantries with Live 24s Synchronized Phases (InstancedMeshes = 4 DC!)
  const steelPoleMat = new THREE.MeshStandardMaterial({ color: 0xadb5bd, roughness: 0.38, metalness: 0.72 });
  const darkHousingMat = new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.58, metalness: 0.45 });
  const redLedMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const greenLedMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  let redInst = null;
  let greenInst = null;

  if (gantrySpots.length) {
    // Compound L-gantry arm geometry (vertical 6.8m pole + 5.6m cantilevered signal arm)
    const p1 = new THREE.CylinderGeometry(0.11, 0.16, 6.8, 8).toNonIndexed();
    p1.translate(0, 2.8, 0);
    const p2 = new THREE.CylinderGeometry(0.08, 0.10, 5.6, 8).toNonIndexed();
    p2.rotateZ(Math.PI * 0.5);
    p2.translate(-2.75, 5.85, 0);
    const gantryGeo = mergeGeometries([p1, p2], false);
    p1.dispose(); p2.dispose();

    const h1 = new THREE.BoxGeometry(1.55, 0.52, 0.34).toNonIndexed();
    h1.translate(-3.4, 5.45, 0);
    const h2 = new THREE.BoxGeometry(0.45, 0.95, 0.28).toNonIndexed();
    h2.translate(0, 3.85, -0.22);
    const housingGeo = mergeGeometries([h1, h2], false);
    h1.dispose(); h2.dispose();

    const ledGeo = new THREE.BoxGeometry(0.28, 0.28, 0.38);

    const gantryInst = new THREE.InstancedMesh(gantryGeo, steelPoleMat, gantrySpots.length);
    const housingInst = new THREE.InstancedMesh(housingGeo, darkHousingMat, gantrySpots.length);
    redInst = new THREE.InstancedMesh(ledGeo, redLedMat, gantrySpots.length);
    greenInst = new THREE.InstancedMesh(ledGeo, greenLedMat, gantrySpots.length);
    gantryInst.name = 'danyang_traffic_gantries';

    gantrySpots.forEach((g, idx) => {
      _pos.set(g.x, 0, g.z);
      _euler.set(0, g.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      gantryInst.setMatrixAt(idx, _mat4);
      housingInst.setMatrixAt(idx, _mat4);

      const cY = Math.cos(g.yaw), sY = Math.sin(g.yaw);
      const rx = -3.85;
      const gx = -2.95;
      _pos.set(g.x + rx * cY, 5.45, g.z + rx * sY);
      _mat4.compose(_pos, _quat, _scale);
      redInst.setMatrixAt(idx, _mat4);
      _pos.set(g.x + gx * cY, 5.45, g.z + gx * sY);
      _mat4.compose(_pos, _quat, _scale);
      greenInst.setMatrixAt(idx, _mat4);
      redInst.setColorAt(idx, _color.setHex(g.axis === 'ew' ? 0x2a1414 : 0xff3b30));
      greenInst.setColorAt(idx, _color.setHex(g.axis === 'ew' ? 0x30e86b : 0x14261a));
    });
    for (const inst of [gantryInst, housingInst, redInst, greenInst]) {
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.computeBoundingSphere();
      furnitureGroup.add(inst);
    }
  }

  /** Synchronized 24s municipal traffic signal state ('green' | 'amber' | 'red') */
  const getSignalState = (axis, timeSec = 0) => {
    const t = ((timeSec % 24) + 24) % 24;
    if (axis === 'ew') {
      if (t < 10) return 'green';
      if (t < 12) return 'amber';
      return 'red';
    }
    if (t < 12) return 'red';
    if (t < 22) return 'green';
    return 'amber';
  };

  let lastSignalPhase = -1;
  const updateSignals = (timeSec = 0) => {
    if (!redInst || !greenInst || !gantrySpots.length) return;
    const t = ((timeSec % 24) + 24) % 24;
    const phase = t < 10 ? 0 : t < 12 ? 1 : t < 22 ? 2 : 3;
    if (phase === lastSignalPhase) return;
    lastSignalPhase = phase;
    for (let i = 0; i < gantrySpots.length; i++) {
      const st = getSignalState(gantrySpots[i].axis, timeSec);
      const rHex = st === 'red' ? 0xff3b30 : st === 'amber' ? 0xffb326 : 0x2a1414;
      const gHex = st === 'green' ? 0x30e86b : 0x14261a;
      redInst.setColorAt(i, _color.setHex(rHex));
      greenInst.setColorAt(i, _color.setHex(gHex));
    }
    if (redInst.instanceColor) redInst.instanceColor.needsUpdate = true;
    if (greenInst.instanceColor) greenInst.instanceColor.needsUpdate = true;
  };

  // 4. Build 10 Networked Danyang Municipal Bus Shelters (丹阳公交港湾站台 = 3 merged meshes!)
  const BUS_SHELTERS = [
    { name: '丹阳市人民医院站', x: 904, z: -82.5, yaw: 0 },
    { name: '小东门开泰桥站', x: 486, z: -82.5, yaw: 0 },
    { name: '丹凤公园站', x: 394.5, z: -355, yaw: -Math.PI * 0.5 },
    { name: '万善公园站', x: 1620, z: -82.5, yaw: 0 },
    { name: '万善大桥东站', x: 1982, z: -135, yaw: -Math.PI * 0.5 },
    { name: '中国丹阳国际眼镜城站', x: 1154.5, z: -1075, yaw: -Math.PI * 0.5 },
    { name: '丹阳站南广场站', x: 1030, z: -1297, yaw: Math.PI },
    { name: '丹阳金鹰天地站', x: 2871, z: 700, yaw: -Math.PI * 0.5 },
    { name: '丹阳市博物馆站', x: 2926, z: -333.5, yaw: 0 },
    { name: '练湖生态湿地站', x: -1258.5, z: -760, yaw: Math.PI * 0.5 },
  ];
  const shelterSteelGeos = [];
  const shelterBenchGeos = [];
  const shelterSignGeos = [];
  const pushShelterBox = (arr, sx, sy, sz, w, h, d, lx, ly, lz, yaw) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    g.translate(lx, ly, lz);
    _pos.set(sx, sy, sz);
    _euler.set(0, yaw, 0);
    _quat.setFromEuler(_euler);
    _scale.set(1, 1, 1);
    _mat4.compose(_pos, _quat, _scale);
    g.applyMatrix4(_mat4);
    arr.push(g);
  };
  for (const bs of BUS_SHELTERS) {
    const y0 = -0.46;
    pushShelterBox(shelterSteelGeos, bs.x, y0, bs.z, 8.2, 0.16, 2.3, 0, 2.95, 0, bs.yaw);
    for (const px of [-3.5, 0, 3.5]) {
      pushShelterBox(shelterSteelGeos, bs.x, y0, bs.z, 0.14, 2.95, 0.14, px, 1.48, -0.78, bs.yaw);
    }
    pushShelterBox(shelterBenchGeos, bs.x, y0, bs.z, 3.4, 0.44, 0.52, 1.8, 0.32, -0.42, bs.yaw);
    pushShelterBox(shelterSignGeos, bs.x, y0, bs.z, 3.4, 1.75, 0.16, -1.75, 1.52, -0.76, bs.yaw);
    const rot90 = Math.abs(Math.sin(bs.yaw)) > 0.5;
    addBox(bs.x, bs.z, rot90 ? 1.4 : 8.2, rot90 ? 8.2 : 1.4, -0.6, 2.6, 'shelter');
    // Pair a dual-bin sorting trash can & shared e-bike bay beside every bus shelter!
    const cB = Math.cos(bs.yaw), sB = Math.sin(bs.yaw);
    binSpots.push({ x: bs.x + 4.8 * cB, z: bs.z + 4.8 * sB, yaw: bs.yaw });
    ebikeSpots.push({ x: bs.x - 5.8 * cB, z: bs.z - 5.8 * sB, yaw: bs.yaw });
  }
  if (shelterSteelGeos.length) {
    const m1 = mergeGeometries(shelterSteelGeos, false); shelterSteelGeos.forEach((g) => g.dispose());
    const m2 = mergeGeometries(shelterBenchGeos, false); shelterBenchGeos.forEach((g) => g.dispose());
    const m3 = mergeGeometries(shelterSignGeos, false); shelterSignGeos.forEach((g) => g.dispose());
    if (m1) furnitureGroup.add(new THREE.Mesh(m1, darkHousingMat));
    if (m2) furnitureGroup.add(new THREE.Mesh(m2, new THREE.MeshStandardMaterial({ color: 0x7b5638, roughness: 0.78 })));
    if (m3) furnitureGroup.add(new THREE.Mesh(m3, busLightMat));
  }

  // 5. ~401 Double/Single-Arm Swan-Neck Municipal Streetlamps (2 InstancedMeshes = 2 DC; individually shootable per-bulb blackout!)
  const warmLedMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  warmLedMat.emissiveIntensity = 0.85;
  const lampPowered = new Array(lampSpots.length).fill(true);
  let headInst = null;
  const _cLampLit = new THREE.Color(0xffe0a3);
  const _cLampDark = new THREE.Color(0x1a1e24);
  const syncStreetlamps = () => {
    if (!headInst) return;
    const scaleGlow = 0.58 + roadNightUniform.value * 1.45;
    for (let i = 0; i < lampSpots.length; i++) {
      if (lampPowered[i]) _color.copy(_cLampLit).multiplyScalar(scaleGlow);
      else _color.copy(_cLampDark);
      headInst.setColorAt(i, _color);
    }
    if (headInst.instanceColor) headInst.instanceColor.needsUpdate = true;
  };
  if (lampSpots.length) {
    const mast = new THREE.CylinderGeometry(0.08, 0.13, 8.2, 6).toNonIndexed();
    mast.translate(0, 3.5, 0);
    const armL = new THREE.BoxGeometry(0.10, 0.10, 1.65).toNonIndexed();
    armL.translate(0, 7.45, -0.82);
    const singleLampGeo = mergeGeometries([mast, armL], false);
    mast.dispose(); armL.dispose();

    const lampHeadGeo = new THREE.BoxGeometry(0.38, 0.14, 0.78);

    const poleInst = new THREE.InstancedMesh(singleLampGeo, steelPoleMat, lampSpots.length);
    headInst = new THREE.InstancedMesh(lampHeadGeo, warmLedMat, lampSpots.length);
    poleInst.name = 'danyang_municipal_streetlamps';
    headInst.name = 'danyang_municipal_streetlamp_bulbs';
    lampSpots.forEach((ls, idx) => {
      _pos.set(ls.x, 0, ls.z);
      _euler.set(0, ls.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, ls.doubleArm ? 1.15 : 1.0);
      _mat4.compose(_pos, _quat, _scale);
      poleInst.setMatrixAt(idx, _mat4);

      const cY = Math.cos(ls.yaw), sY = Math.sin(ls.yaw);
      const hx = ls.x + 1.55 * sY;
      const hz = ls.z - 1.55 * cY;
      ls.headX = +hx.toFixed(2);
      ls.headY = 7.42;
      ls.headZ = +hz.toFixed(2);
      _pos.set(hx, 7.42, hz);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      headInst.setMatrixAt(idx, _mat4);
    });
    poleInst.instanceMatrix.needsUpdate = true; poleInst.computeBoundingSphere();
    headInst.instanceMatrix.needsUpdate = true; headInst.computeBoundingSphere();
    syncStreetlamps();
    furnitureGroup.add(poleInst, headInst);
  }
  const setStreetlampPower = (lampIdx, powered) => {
    if (lampIdx < 0 || lampIdx >= lampPowered.length) return false;
    lampPowered[lampIdx] = Boolean(powered);
    syncStreetlamps();
    return true;
  };

  // 6. White Steel Municipal Median Guardrails (京式隔离护栏 = 1 InstancedMesh!)
  if (guardrailSpots.length) {
    const railTop = new THREE.BoxGeometry(0.10, 0.12, 1.0).toNonIndexed();
    railTop.translate(0, 0.88, 0);
    const railMid = new THREE.BoxGeometry(0.08, 0.42, 0.96).toNonIndexed();
    railMid.translate(0, 0.48, 0);
    const railGeo = mergeGeometries([railTop, railMid], false);
    railTop.dispose(); railMid.dispose();
    const railMat = new THREE.MeshStandardMaterial({ color: 0xe6e8e5, roughness: 0.45, metalness: 0.35 });
    const railInst = new THREE.InstancedMesh(railGeo, railMat, guardrailSpots.length);
    guardrailSpots.forEach((gr, idx) => {
      _pos.set(gr.x, -0.60, gr.z);
      _euler.set(0, gr.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, gr.len);
      _mat4.compose(_pos, _quat, _scale);
      railInst.setMatrixAt(idx, _mat4);
    });
    railInst.instanceMatrix.needsUpdate = true;
    railInst.computeBoundingSphere();
    furnitureGroup.add(railInst);
  }

  // 7. Curbside Parked Sedans/SUVs (2-tier compound body+glass silhouette = 2 InstancedMeshes; V8.9 all 78 destructible!)
  let parkedCarBodyInst = null;
  let parkedCarCabinInst = null;
  const parkedCarDestroyed = new Array(parkedCarSpots.length).fill(false);
  if (parkedCarSpots.length) {
    const bodyGeo = new THREE.BoxGeometry(1.82, 0.68, 4.35);
    const cabinGeo = new THREE.BoxGeometry(1.58, 0.56, 2.25);
    const carBodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.34, metalness: 0.55 });
    const carGlassMat = new THREE.MeshStandardMaterial({ color: 0x263542, roughness: 0.16, metalness: 0.45 });
    parkedCarBodyInst = new THREE.InstancedMesh(bodyGeo, carBodyMat, parkedCarSpots.length);
    parkedCarCabinInst = new THREE.InstancedMesh(cabinGeo, carGlassMat, parkedCarSpots.length);
    parkedCarBodyInst.name = 'danyang_parked_cars';
    parkedCarSpots.forEach((pc, idx) => {
      _euler.set(0, pc.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _pos.set(pc.x, -0.14, pc.z);
      _mat4.compose(_pos, _quat, _scale);
      parkedCarBodyInst.setMatrixAt(idx, _mat4);
      parkedCarBodyInst.setColorAt(idx, _color.setHex(pc.tint));
      _pos.set(pc.x, 0.44, pc.z);
      _mat4.compose(_pos, _quat, _scale);
      parkedCarCabinInst.setMatrixAt(idx, _mat4);
    });
    parkedCarBodyInst.instanceMatrix.needsUpdate = true;
    if (parkedCarBodyInst.instanceColor) parkedCarBodyInst.instanceColor.needsUpdate = true;
    parkedCarCabinInst.instanceMatrix.needsUpdate = true;
    parkedCarBodyInst.computeBoundingSphere();
    parkedCarCabinInst.computeBoundingSphere();
    furnitureGroup.add(parkedCarBodyInst, parkedCarCabinInst);
  }
  const setParkedCarDestroyed = (carIdx) => {
    if (!parkedCarBodyInst || !parkedCarCabinInst || carIdx < 0 || carIdx >= parkedCarSpots.length) return false;
    parkedCarDestroyed[carIdx] = true;
    const pc = parkedCarSpots[carIdx];
    _euler.set(0.05, pc.yaw + 0.06, -0.07);
    _quat.setFromEuler(_euler);
    _pos.set(pc.x, -0.32, pc.z);
    _scale.set(1.03, 0.62, 1.02);
    _mat4.compose(_pos, _quat, _scale);
    parkedCarBodyInst.setMatrixAt(carIdx, _mat4);
    parkedCarBodyInst.setColorAt(carIdx, _color.setHex(0x1e1c1a));
    parkedCarBodyInst.instanceMatrix.needsUpdate = true;
    if (parkedCarBodyInst.instanceColor) parkedCarBodyInst.instanceColor.needsUpdate = true;

    _pos.set(pc.x, -0.02, pc.z);
    _scale.set(0.92, 0.26, 0.90);
    _mat4.compose(_pos, _quat, _scale);
    parkedCarCabinInst.setMatrixAt(carIdx, _mat4);
    parkedCarCabinInst.instanceMatrix.needsUpdate = true;
    return true;
  };

  // 8. Roadside Green Power/Telecom Cabinets & Dual-Bin Sorting Trash Cans (2 InstancedMeshes!)
  if (cabinetSpots.length) {
    const cabGeo = new THREE.BoxGeometry(1.12, 1.42, 0.68);
    const cabMat = new THREE.MeshStandardMaterial({ color: 0x3d5c48, roughness: 0.62, metalness: 0.22 });
    const cabInst = new THREE.InstancedMesh(cabGeo, cabMat, cabinetSpots.length);
    cabinetSpots.forEach((cb, idx) => {
      _pos.set(cb.x, 0.16, cb.z);
      _euler.set(0, cb.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      cabInst.setMatrixAt(idx, _mat4);
    });
    cabInst.instanceMatrix.needsUpdate = true;
    cabInst.computeBoundingSphere();
    furnitureGroup.add(cabInst);
  }

  // 9. V8.6+V9.0 Sidewalk Micro-Furniture Group (benches/bollards/e-bikes/bins/storm drains auto-culled above alt 95m!)
  const microFurnitureGroup = new THREE.Group();
  microFurnitureGroup.name = 'danyang_micro_furniture';
  furnitureGroup.add(microFurnitureGroup);
  if (benchSpots.length) {
    const seat = new THREE.BoxGeometry(1.85, 0.08, 0.48).toNonIndexed();
    seat.translate(0, 0.44, 0);
    const back = new THREE.BoxGeometry(1.85, 0.36, 0.07).toNonIndexed();
    back.translate(0, 0.68, -0.22);
    const legL = new THREE.BoxGeometry(0.10, 0.44, 0.44).toNonIndexed();
    legL.translate(-0.78, 0.22, 0);
    const legR = new THREE.BoxGeometry(0.10, 0.44, 0.44).toNonIndexed();
    legR.translate(0.78, 0.22, 0);
    const benchGeo = mergeGeometries([seat, back, legL, legR], false);
    seat.dispose(); back.dispose(); legL.dispose(); legR.dispose();
    const benchInst = new THREE.InstancedMesh(
      benchGeo,
      new THREE.MeshStandardMaterial({ color: 0x7b5638, roughness: 0.78, metalness: 0.06 }),
      benchSpots.length
    );
    benchInst.name = 'danyang_sidewalk_benches';
    benchSpots.forEach((bs, idx) => {
      _pos.set(bs.x, -0.46, bs.z);
      _euler.set(0, bs.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      benchInst.setMatrixAt(idx, _mat4);
    });
    benchInst.instanceMatrix.needsUpdate = true;
    benchInst.computeBoundingSphere();
    microFurnitureGroup.add(benchInst);
  }

  // 10. V8.6 Granite Anti-Ramming Sphere Bollards at Crosswalks & Landmark Plazas (1 InstancedMesh!)
  if (bollardSpots.length) {
    const bBase = new THREE.CylinderGeometry(0.20, 0.24, 0.28, 7).toNonIndexed();
    bBase.translate(0, 0.14, 0);
    const rawBall = new THREE.IcosahedronGeometry(0.26, 1);
    const bBall = rawBall.index ? rawBall.toNonIndexed() : rawBall;
    bBall.translate(0, 0.44, 0);
    if (bBase.attributes.uv) bBase.deleteAttribute('uv');
    if (bBall.attributes.uv) bBall.deleteAttribute('uv');
    const bollardGeo = mergeGeometries([bBase, bBall], false);
    bBase.dispose(); bBall.dispose();
    const bollardInst = new THREE.InstancedMesh(
      bollardGeo,
      new THREE.MeshStandardMaterial({ color: 0x9b9991, roughness: 0.72, metalness: 0.08 }),
      bollardSpots.length
    );
    bollardInst.name = 'danyang_granite_bollards';
    bollardSpots.forEach((bl, idx) => {
      _pos.set(bl.x, -0.46, bl.z);
      _quat.identity();
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      bollardInst.setMatrixAt(idx, _mat4);
    });
    bollardInst.instanceMatrix.needsUpdate = true;
    bollardInst.computeBoundingSphere();
    microFurnitureGroup.add(bollardInst);
  }

  // 11. V8.6 Danyang Shared E-Bike Sidewalk Bays (3 neatly parked cyan/yellow e-bikes per bay = 1 InstancedMesh!) & Dual Sorting Trash Cans!
  if (ebikeSpots.length) {
    const parts = [];
    for (const ox of [-0.95, 0.0, 0.95]) {
      const frame = new THREE.BoxGeometry(0.22, 0.62, 1.38).toNonIndexed();
      frame.translate(ox, 0.48, 0);
      const handle = new THREE.BoxGeometry(0.56, 0.08, 0.12).toNonIndexed();
      handle.translate(ox, 0.96, 0.46);
      const seatB = new THREE.BoxGeometry(0.24, 0.10, 0.34).toNonIndexed();
      seatB.translate(ox, 0.84, -0.22);
      parts.push(frame, handle, seatB);
    }
    const ebikeBayGeo = mergeGeometries(parts, false);
    parts.forEach((g) => g.dispose());
    const ebikeInst = new THREE.InstancedMesh(
      ebikeBayGeo,
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.40, metalness: 0.35 }),
      ebikeSpots.length
    );
    ebikeInst.name = 'danyang_shared_ebike_bays';
    ebikeSpots.forEach((eb, idx) => {
      _pos.set(eb.x, -0.46, eb.z);
      _euler.set(0, eb.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      ebikeInst.setMatrixAt(idx, _mat4);
      ebikeInst.setColorAt(idx, _color.setHex(idx % 2 === 0 ? 0x1ea8d6 : 0xe5b12e));
    });
    ebikeInst.instanceMatrix.needsUpdate = true;
    if (ebikeInst.instanceColor) ebikeInst.instanceColor.needsUpdate = true;
    ebikeInst.computeBoundingSphere();
    microFurnitureGroup.add(ebikeInst);
  }
  if (binSpots.length) {
    const binGeo = new THREE.BoxGeometry(0.92, 0.96, 0.44);
    const binInst = new THREE.InstancedMesh(
      binGeo,
      new THREE.MeshStandardMaterial({ color: 0x2b5d82, roughness: 0.54, metalness: 0.25 }),
      binSpots.length
    );
    binSpots.forEach((bn, idx) => {
      _pos.set(bn.x, 0.02, bn.z);
      _euler.set(0, bn.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      binInst.setMatrixAt(idx, _mat4);
    });
    binInst.instanceMatrix.needsUpdate = true;
    binInst.computeBoundingSphere();
    microFurnitureGroup.add(binInst);
  }

  // 12. V8.7+V8.8 Red Municipal Pillar Fire Hydrants (地上消火栓 — shearable into pressurized water geyser!) & Storm Drains
  let hydrantInst = null;
  if (hydrantSpots.length) {
    const hBase = new THREE.CylinderGeometry(0.13, 0.16, 0.72, 8).toNonIndexed();
    hBase.translate(0, 0.36, 0);
    const hCap = new THREE.CylinderGeometry(0.08, 0.14, 0.14, 8).toNonIndexed();
    hCap.translate(0, 0.78, 0);
    const hNoz = new THREE.BoxGeometry(0.36, 0.11, 0.11).toNonIndexed();
    hNoz.translate(0, 0.56, 0);
    const hydrantGeo = mergeGeometries([hBase, hCap, hNoz], false);
    hBase.dispose(); hCap.dispose(); hNoz.dispose();
    hydrantInst = new THREE.InstancedMesh(
      hydrantGeo,
      new THREE.MeshStandardMaterial({ color: 0xb82921, roughness: 0.44, metalness: 0.38 }),
      hydrantSpots.length
    );
    hydrantInst.name = 'danyang_municipal_fire_hydrants';
    hydrantSpots.forEach((hs, idx) => {
      _pos.set(hs.x, -0.46, hs.z);
      _euler.set(0, hs.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      hydrantInst.setMatrixAt(idx, _mat4);
    });
    hydrantInst.instanceMatrix.needsUpdate = true;
    hydrantInst.computeBoundingSphere();
    furnitureGroup.add(hydrantInst);
  }
  const setHydrantSheared = (hydIdx) => {
    if (!hydrantInst || hydIdx < 0 || hydIdx >= hydrantSpots.length) return false;
    const hs = hydrantSpots[hydIdx];
    _pos.set(hs.x, -0.44, hs.z);
    _euler.set(0.38, hs.yaw + 0.4, 0.25);
    _quat.setFromEuler(_euler);
    _scale.set(0.95, 0.34, 0.95);
    _mat4.compose(_pos, _quat, _scale);
    hydrantInst.setMatrixAt(hydIdx, _mat4);
    hydrantInst.instanceMatrix.needsUpdate = true;
    return true;
  };
  if (drainSpots.length) {
    const drainGeo = new THREE.BoxGeometry(0.82, 0.024, 0.44);
    const drainInst = new THREE.InstancedMesh(
      drainGeo,
      new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.62, metalness: 0.64 }),
      drainSpots.length
    );
    drainInst.name = 'danyang_storm_drains_and_manholes';
    drainSpots.forEach((ds, idx) => {
      _pos.set(ds.x, ds.y, ds.z);
      _euler.set(0, ds.yaw, 0);
      _quat.setFromEuler(_euler);
      _scale.set(ds.isManhole ? 0.92 : 1.0, 1.0, ds.isManhole ? 1.72 : 1.0);
      _mat4.compose(_pos, _quat, _scale);
      drainInst.setMatrixAt(idx, _mat4);
    });
    drainInst.instanceMatrix.needsUpdate = true;
    drainInst.computeBoundingSphere();
    microFurnitureGroup.add(drainInst);
  }

  // Helper exported to DanyangBuildingArchitect so buildings align cleanly with zero road overlap!
  const isNearStreet = (wx, wz, extraPad = 14) => {
    for (let i = 0; i < ROADS.length; i++) {
      const r = ROADS[i];
      if (r.axis === 'ew') {
        if (wx >= r.start - 12 && wx <= r.end + 12 && Math.abs(wz - r.coord) < r.width * 0.5 + extraPad) return true;
      } else {
        if (wz >= r.start - 12 && wz <= r.end + 12 && Math.abs(wx - r.coord) < r.width * 0.5 + extraPad) return true;
      }
    }
    return false;
  };

  const setNightFactor = (nf = 0) => {
    roadNightUniform.value = Math.max(0, Math.min(1, Number(nf) || 0));
    warmLedMat.emissiveIntensity = 0.25 + roadNightUniform.value * 2.35;
    busLightMat.emissiveIntensity = 0.35 + roadNightUniform.value * 1.25;
    syncStreetlamps();
  };

  return {
    root,
    surfaceGroup,
    furnitureGroup,
    microFurnitureGroup,
    roads: ROADS,
    intersections,
    busShelters: BUS_SHELTERS,
    lampSpots,
    hydrantSpots,
    parkedCarSpots,
    parkedCarDestroyed,
    lampPowered,
    setStreetlampPower,
    setHydrantSheared,
    setParkedCarDestroyed,
    sidewalkSegments,
    collidableBoxes,
    floorRects,
    isNearStreet,
    getSignalState,
    updateSignals,
    setNightFactor,
    warmLedMat,
    busLightMat,
    wetnessUniform,
    roadNightUniform,
    stats: {
      roadSegments: ROADS.length,
      intersections: intersections.length,
      trafficGantries: gantrySpots.length,
      roadSigns: signGeos.length,
      busShelters: BUS_SHELTERS.length,
      streetlamps: lampSpots.length,
      parkedCars: parkedCarSpots.length,
      benches: benchSpots.length,
      bollards: bollardSpots.length,
      ebikeRacks: ebikeSpots.length,
      fireHydrants: hydrantSpots.length,
      stormDrains: drainSpots.length,
    },
  };
}
