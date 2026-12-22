import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WATER_Y, GRAND_CANAL_POLYLINE } from '../CampusCoords.js';

const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);
const _euler = new THREE.Euler();
const _color = new THREE.Color();

function paintGeo(g, hex) {
  const geo = g.index ? g.toNonIndexed() : g;
  if (geo.attributes.uv) geo.deleteAttribute('uv');
  const cnt = geo.attributes.position.count;
  const arr = new Float32Array(cnt * 3);
  _color.setHex(hex);
  for (let i = 0; i < cnt; i++) {
    arr[i * 3] = _color.r;
    arr[i * 3 + 1] = _color.g;
    arr[i * 3 + 2] = _color.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

function buildTrafficVehicleBodyGeo() {
  const parts = [];
  const lower = new THREE.BoxGeometry(1.88, 0.66, 4.42).toNonIndexed();
  lower.translate(0, 0.56, 0);
  parts.push(lower);
  const bumperF = new THREE.BoxGeometry(1.90, 0.24, 0.22).toNonIndexed();
  bumperF.translate(0, 0.34, 2.24);
  parts.push(bumperF);
  const bumperR = new THREE.BoxGeometry(1.90, 0.24, 0.22).toNonIndexed();
  bumperR.translate(0, 0.34, -2.24);
  parts.push(bumperR);
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged;
}

function buildTrafficCabinAndWheelsGeo() {
  const parts = [];
  const cab = paintGeo(new THREE.BoxGeometry(1.62, 0.58, 2.22), 0x263846);
  cab.translate(0, 1.16, -0.15);
  parts.push(cab);
  for (const wx of [-0.90, 0.90]) {
    for (const wz of [-1.32, 1.32]) {
      const wh = paintGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.24, 8), 0x1e2226);
      wh.rotateZ(Math.PI * 0.5);
      wh.translate(wx, 0.32, wz);
      parts.push(wh);
    }
  }
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged;
}

function buildTrafficLightsGeo() {
  const parts = [];
  for (const lx of [-0.64, 0.64]) {
    const hl = paintGeo(new THREE.BoxGeometry(0.32, 0.16, 0.08), 0xfff3cc);
    hl.translate(lx, 0.64, 2.25);
    parts.push(hl);
    const tl = paintGeo(new THREE.BoxGeometry(0.34, 0.14, 0.08), 0xff2f28);
    tl.translate(lx, 0.66, -2.25);
    parts.push(tl);
  }
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged;
}

function buildCruisingBargeGeo() {
  const parts = [];
  // 32m Sunan river steel cargo barge hull
  const hull = paintGeo(new THREE.BoxGeometry(7.6, 1.55, 30.0), 0x38434c);
  hull.translate(0, 0.52, 0);
  parts.push(hull);
  const bow = paintGeo(new THREE.BoxGeometry(5.6, 1.45, 3.6), 0x9b362b);
  bow.translate(0, 0.65, 16.4);
  parts.push(bow);
  const cargo = paintGeo(new THREE.BoxGeometry(6.4, 1.05, 18.0), 0xaa9a78);
  cargo.translate(0, 1.55, 1.2);
  parts.push(cargo);
  const cabin = paintGeo(new THREE.BoxGeometry(6.2, 3.1, 5.6), 0xe8e5dc);
  cabin.translate(0, 2.65, -10.8);
  parts.push(cabin);
  const band = paintGeo(new THREE.BoxGeometry(6.35, 0.75, 5.75), 0x244869);
  band.translate(0, 3.15, -10.8);
  parts.push(band);
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged;
}

function buildWupengBoatGeo() {
  const parts = [];
  // 7.4m traditional Jiangnan wooden Wupeng sampan boat (乌篷船) gliding along Jiandu River!
  const hull = paintGeo(new THREE.BoxGeometry(1.92, 0.46, 7.2), 0x5d3d24);
  hull.translate(0, 0.22, 0);
  parts.push(hull);
  const deck = paintGeo(new THREE.BoxGeometry(1.68, 0.08, 6.6), 0x7b5536);
  deck.translate(0, 0.46, 0);
  parts.push(deck);
  // Black woven-bamboo arched canopy (乌篷) over mid-boat
  const canopy = paintGeo(new THREE.CylinderGeometry(0.92, 0.96, 3.2, 8, 1, false, 0, Math.PI), 0x26292d);
  canopy.rotateZ(Math.PI * 0.5);
  canopy.rotateY(Math.PI * 0.5);
  canopy.translate(0, 0.46, -0.2);
  parts.push(canopy);
  // Aft wooden sculling oar (摇橹) + warm red bow lantern
  const oar = paintGeo(new THREE.BoxGeometry(0.10, 0.10, 3.2), 0x8f663f);
  oar.rotateX(0.18);
  oar.translate(0.55, 0.52, -3.9);
  parts.push(oar);
  const lantern = paintGeo(new THREE.BoxGeometry(0.24, 0.34, 0.24), 0xd83b28);
  lantern.translate(0, 0.88, 3.2);
  parts.push(lantern);
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged;
}

function buildExpressCrh380aGeo() {
  const parts = [];
  // 6-car streamlined Huning Intercity CRH380A along X axis (146m total length!)
  for (let ci = -2; ci <= 3; ci++) {
    const cx = (ci - 0.5) * 23.8;
    const body = paintGeo(new THREE.BoxGeometry(23.0, 3.4, 3.32), 0xf0f4f8);
    body.translate(cx, 1.92, 0);
    parts.push(body);
    const stripe = paintGeo(new THREE.BoxGeometry(23.1, 0.46, 3.38), 0x1a58a6);
    stripe.translate(cx, 1.12, 0);
    parts.push(stripe);
    const win = paintGeo(new THREE.BoxGeometry(21.4, 0.88, 3.38), 0x263d52);
    win.translate(cx, 2.22, 0);
    parts.push(win);
    if (ci === -1 || ci === 2) {
      const pant = paintGeo(new THREE.BoxGeometry(2.0, 0.85, 1.3), 0x4b535c);
      pant.translate(cx, 4.05, 0);
      parts.push(pant);
    }
  }
  for (const side of [-1, 1]) {
    const nx = side * 74.0;
    const n1 = paintGeo(new THREE.BoxGeometry(7.2, 2.3, 3.12), 0xf0f4f8);
    n1.translate(nx, 1.52, 0);
    parts.push(n1);
    const n2 = paintGeo(new THREE.BoxGeometry(4.4, 1.4, 2.42), 0xf0f4f8);
    n2.translate(nx + side * 4.5, 1.06, 0);
    parts.push(n2);
    const hl = paintGeo(new THREE.BoxGeometry(0.45, 0.36, 1.65), 0xfff5d4);
    hl.translate(nx + side * 6.8, 0.92, 0);
    parts.push(hl);
  }
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged;
}

function samplePolyline(pts, tNorm) {
  const t = ((tNorm % 1) + 1) % 1;
  let total = 0;
  const segLens = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLens.push(d);
    total += d;
  }
  let target = t * total;
  for (let i = 0; i < segLens.length; i++) {
    if (target <= segLens[i] || i === segLens.length - 1) {
      const u = segLens[i] > 1e-4 ? Math.max(0, Math.min(1, target / segLens[i])) : 0;
      const ax = pts[i][0], az = pts[i][1];
      const bx = pts[i + 1][0], bz = pts[i + 1][1];
      const dx = bx - ax, dz = bz - az;
      return {
        x: ax + dx * u,
        z: az + dz * u,
        yaw: Math.atan2(dx, dz),
      };
    }
    target -= segLens[i];
  }
  return { x: pts[0][0], z: pts[0][1], yaw: 0 };
}

function wanshanBridgeHeightAtX(x) {
  // Smoothly matches Wanshan Bridge (+6.6m across Grand Canal x ∈ [1718..1908])
  if (x <= 1718 || x >= 1908) return -0.58;
  if (x < 1762) return -0.58 + ((x - 1718) / 44) * 7.18;
  if (x <= 1864) return 6.60;
  return 6.60 - ((x - 1864) / 44) * 7.18;
}

function jianduBridgeHeightAtZ(z) {
  // Smoothly arches over Jiandu River on Yunyang Rd (x=378, z≈141)
  const d = Math.abs(z - 141.0);
  if (d >= 24) return -0.58;
  return -0.58 + Math.cos((d / 24) * Math.PI * 0.5) * 2.85;
}

/**
 * SDZGTA V8.6 — 丹阳全城活体动态交通、运河航运与沪宁城际二股道动车组引擎
 * - 36 台自主市政车流（丹阳绿银出租、丹阳公交、苏南家轿与货运厢车），严格遵循四向红绿灯相位停车/起步与遇玩家礼让（仅 3 DC）
 * - 2 艘 32m 京杭大运河航行货船（自南向北/自北向南穿行万善大桥桥洞，仅 1 DC）
 * - 1 列 6 节编组 CRH380A 高铁动车沿丹阳站北侧二股道（z=-1415.6）周期进站停靠 8s 再加速离站（仅 1 DC）
 * - 全组挂于 DanyangCityStreamer 之下，校内地面层自动剔除（南门 0 额外 DC！）
 */
export function buildDanyangLiveTraffic(streetscape) {
  const root = new THREE.Group();
  root.name = 'SDZ_Danyang_LiveTraffic_V86';

  const ROUTES = [
    { id: 'dongfang', axis: 'ns', coord: 2850, min: -1460, max: 1000, laneOff: 8.2, count: 6, speed: 15.5 },
    { id: 'xinmin_canal', axis: 'ew', coord: -66.53, min: 410, max: 3040, laneOff: 5.4, count: 6, speed: 13.5, hasWanshanBridge: true },
    { id: 'zhanqian', axis: 'ew', coord: -1315, min: -220, max: 1410, laneOff: 6.5, count: 5, speed: 14.5 },
    { id: 'yunyang', axis: 'ns', coord: 378, min: -1460, max: 940, laneOff: 5.4, count: 4, speed: 12.5, hasJianduBridge: true },
    { id: 'dangui_chezhan', axis: 'ns', coord: 1140, min: -1270, max: 860, laneOff: 4.8, count: 4, speed: 12.0 },
    { id: 'kaifa', axis: 'ns', coord: 1965, min: -1360, max: 960, laneOff: 5.4, count: 4, speed: 14.0 },
    { id: 'golden_eagle_ave', axis: 'ew', coord: 742, min: 2010, max: 3080, laneOff: 5.4, count: 4, speed: 13.0 },
    { id: 'qiliang_rd', axis: 'ew', coord: -322.0, min: 2010, max: 3080, laneOff: 4.8, count: 3, speed: 12.5 },
  ];

  // Pre-index intersection stop coordinates & municipal bus shelter stops for each route
  const intersectionsByRoute = new Map();
  const busStopsByRoute = new Map();
  const busLineByRoute = {
    xinmin_canal: '丹阳公交 1路（省丹中⇄人民医院⇄万善塔⇄金鹰）',
    yunyang: '丹阳公交 2路（丹凤公园⇄小东门⇄云阳老城线）',
    dangui_chezhan: '丹阳公交 6路（国际眼镜城⇄车站路专线）',
    zhanqian: '丹阳公交 19路（丹阳站高铁枢纽接驳线）',
    dongfang: '丹阳公交 8路（东方路CBD⇄金鹰天地⇄博物馆）',
    kaifa: '丹阳公交 12路（东岸开发大道快线）',
    golden_eagle_ave: '丹阳公交 1路（金鹰南岸延长线）',
    qiliang_rd: '丹阳公交 9路（齐梁文化博物馆专线）',
  };
  for (const r of ROUTES) {
    const stops = [];
    for (const inter of streetscape?.intersections || []) {
      if (r.axis === 'ew' && Math.abs(inter.z - r.coord) < 3 && inter.x > r.min + 15 && inter.x < r.max - 15) {
        stops.push({ pos: inter.x, halfSpan: inter.w * 0.5 + 3.2 });
      } else if (r.axis === 'ns' && Math.abs(inter.x - r.coord) < 3 && inter.z > r.min + 15 && inter.z < r.max - 15) {
        stops.push({ pos: inter.z, halfSpan: inter.d * 0.5 + 3.2 });
      }
    }
    stops.sort((a, b) => a.pos - b.pos);
    intersectionsByRoute.set(r.id, stops);

    const bStops = [];
    for (const bs of streetscape?.busShelters || []) {
      if (r.axis === 'ew' && Math.abs(bs.z - r.coord) < 22 && bs.x > r.min + 10 && bs.x < r.max - 10) {
        bStops.push({ pos: bs.x, name: bs.name });
      } else if (r.axis === 'ns' && Math.abs(bs.x - r.coord) < 22 && bs.z > r.min + 10 && bs.z < r.max - 10) {
        bStops.push({ pos: bs.z, name: bs.name });
      }
    }
    busStopsByRoute.set(r.id, bStops);
  }

  // Palette: Danyang emerald taxi, Danyang municipal bus blue, silver/white/obsidian sedans, champagne SUV
  const vehicleSpecs = [
    { tint: 0x268b62, sx: 1.0, sy: 1.0, sz: 1.0, isBus: false },   // 丹阳出租车 (emerald green)
    { tint: 0x2a69a8, sx: 1.24, sy: 1.72, sz: 2.15, isBus: true }, // 丹阳新能源公交大巴 (1路/2路/6路/19路!)
    { tint: 0xe6e8ec, sx: 1.0, sy: 1.02, sz: 1.02, isBus: false },
    { tint: 0x3b4550, sx: 1.04, sy: 1.14, sz: 1.06, isBus: false },
    { tint: 0xb8bec6, sx: 0.98, sy: 0.96, sz: 0.98, isBus: false },
    { tint: 0xc9b48d, sx: 1.08, sy: 1.22, sz: 1.12, isBus: false },
  ];

  const busPrimaryRoutes = new Set(['xinmin_canal', 'yunyang', 'dangui_chezhan', 'zhanqian', 'dongfang']);
  const vehicles = [];
  let vIdx = 0;
  for (const r of ROUTES) {
    const span = r.max - r.min;
    for (let i = 0; i < r.count; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      const tPos = r.min + ((i + 0.35) / r.count) * span;
      // Ensure every bus-shelter corridor gets at least 1 scheduled Danyang municipal bus (8 buses total across 36 vehicles)
      const forceBus = busPrimaryRoutes.has(r.id) && (i === 0 || (r.id === 'xinmin_canal' && i === 3));
      const spec = forceBus ? vehicleSpecs[1] : vehicleSpecs[vIdx % vehicleSpecs.length];
      vIdx++;
      const spdBase = spec.isBus ? r.speed * 0.86 : r.speed * (0.88 + (vIdx % 4) * 0.06);
      vehicles.push({
        id: `traffic_${vIdx}`,
        route: r,
        dir,
        tPos,
        speed: spdBase,
        maxSpeed: spdBase,
        spec,
        isBus: Boolean(spec.isBus),
        busLine: spec.isBus ? (busLineByRoute[r.id] || '丹阳城际公交') : '',
        dwellTimer: 0,
        busStopCooldown: 0,
        atBusStop: '',
        stoppedAtRed: false,
        swerveOffset: 0,
        hazardBraking: false,
        hazardSwerving: false,
        hornCd: 0,
        x: 0,
        y: -0.58,
        z: 0,
        yaw: 0,
      });
    }
  }

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.34, metalness: 0.52 });
  const cabinMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.38 });
  const lightMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    emissive: new THREE.Color(0xfff0d0),
    emissiveIntensity: 0.55,
    roughness: 0.2,
    toneMapped: false,
  });

  const bodyInst = new THREE.InstancedMesh(buildTrafficVehicleBodyGeo(), bodyMat, vehicles.length);
  const cabinInst = new THREE.InstancedMesh(buildTrafficCabinAndWheelsGeo(), cabinMat, vehicles.length);
  const lightInst = new THREE.InstancedMesh(buildTrafficLightsGeo(), lightMat, vehicles.length);
  bodyInst.name = 'danyang_live_traffic_bodies';
  cabinInst.name = 'danyang_live_traffic_cabins';
  lightInst.name = 'danyang_live_traffic_lights';
  bodyInst.frustumCulled = false;
  cabinInst.frustumCulled = false;
  lightInst.frustumCulled = false;
  vehicles.forEach((v, idx) => {
    bodyInst.setColorAt(idx, _color.setHex(v.spec.tint));
    lightInst.setColorAt(idx, _color.setHex(0xffffff));
  });
  if (bodyInst.instanceColor) bodyInst.instanceColor.needsUpdate = true;
  if (lightInst.instanceColor) lightInst.instanceColor.needsUpdate = true;
  root.add(bodyInst, cabinInst, lightInst);

  // 2 Live Cruising 32m Grand Canal Cargo Barges (1 InstancedMesh!)
  const bargeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.24 });
  const bargeInst = new THREE.InstancedMesh(buildCruisingBargeGeo(), bargeMat, 2);
  bargeInst.name = 'danyang_live_canal_barges';
  bargeInst.frustumCulled = false;
  const barges = [
    { u: 0.24, dir: 1, laneOff: 8.5, x: 0, y: WATER_Y, z: 0, yaw: 0, prevX: 0, prevY: WATER_Y, prevZ: 0, prevYaw: 0, dx: 0, dy: 0, dz: 0, dyaw: 0, deckY: WATER_Y + 1.30, cargoY: WATER_Y + 2.08, roofY: WATER_Y + 4.20, primed: false },
    { u: 0.72, dir: -1, laneOff: -8.5, x: 0, y: WATER_Y, z: 0, yaw: 0, prevX: 0, prevY: WATER_Y, prevZ: 0, prevYaw: 0, dx: 0, dy: 0, dz: 0, dyaw: 0, deckY: WATER_Y + 1.30, cargoY: WATER_Y + 2.08, roofY: WATER_Y + 4.20, primed: false },
  ];
  root.add(bargeInst);

  // 2b. V8.8 2 Live Cruising & [E]-Boardable Jiangnan Wupeng Sampan Boats (老东街摇橹乌篷船) along Jiandu River under Kaitai Arch Bridge!
  const WUPENG_ROUTE = [
    [412.0, 143.6],
    [528.69, 152.0],
    [668.0, 191.5],
  ];
  const wupengMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.76, metalness: 0.08 });
  const wupengInst = new THREE.InstancedMesh(buildWupengBoatGeo(), wupengMat, 2);
  wupengInst.name = 'danyang_live_wupeng_boats';
  wupengInst.frustumCulled = false;
  const wupengBoats = [
    { u: 0.36, dir: 1, laneOff: 2.4, x: 520, y: WATER_Y, z: 150, yaw: 0, prevX: 520, prevY: WATER_Y, prevZ: 150, prevYaw: 0, dx: 0, dy: 0, dz: 0, dyaw: 0, deckY: WATER_Y + 0.52, primed: false },
    { u: 0.68, dir: -1, laneOff: -2.4, x: 560, y: WATER_Y, z: 162, yaw: 0, prevX: 560, prevY: WATER_Y, prevZ: 162, prevYaw: 0, dx: 0, dy: 0, dz: 0, dyaw: 0, deckY: WATER_Y + 0.52, primed: false },
  ];
  root.add(wupengInst);

  // 1 Live Track-2 Huning Intercity Express CRH380A EMU Train (north track z = -1415.6, clear of static Track 1 train!)
  const trainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    emissive: new THREE.Color(0xffe9ba),
    emissiveIntensity: 0.08,
    roughness: 0.28,
    metalness: 0.42,
  });
  const trainMesh = new THREE.Mesh(buildExpressCrh380aGeo(), trainMat);
  trainMesh.name = 'danyang_live_crh380a_track2';
  trainMesh.position.set(1076.26, -0.32, -1415.6);
  trainMesh.frustumCulled = false;
  root.add(trainMesh);

  let stoppedAtRedCount = 0;
  let busStopsCompleted = 0;
  let hazardEvades = 0;
  let hazardStops = 0;
  let trainAtStation = false;
  let trainSpeed = 0;
  let trainEtaSec = 13.0;
  let trainDwellRemainingSec = 0;
  let prevTrainX = 1076.26;
  const _cLightNormal = new THREE.Color(0xffffff);
  const _cLightBrake = new THREE.Color(0xff5a4e);
  const _cLightHazard = new THREE.Color(0xffc238);

  const update = (dt, timeSec = 0, playerPos = null, nightFactor = 0.28, hazards = null, onHorn = null) => {
    const safeDt = Math.min(0.1, Math.max(0.001, dt || 0.016));
    streetscape?.updateSignals?.(timeSec);

    lightMat.emissiveIntensity = 0.35 + nightFactor * 2.15;
    trainMat.emissiveIntensity = 0.04 + nightFactor * 0.42;

    // 1. Update 36 Autonomous Road Vehicles obeying red lights, yielding to ahead cars / player,
    //    AND V9.0 reactive hazard braking / horn alerting / lateral lane-swerve evasion around burning car wrecks & hydrant water geysers!
    let redStops = 0;
    const hazardPulse = Math.sin(timeSec * 11.5) > 0;
    const hasHazards = Array.isArray(hazards) && hazards.length > 0;
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      const r = v.route;
      const isEW = r.axis === 'ew';
      const sig = streetscape?.getSignalState ? streetscape.getSignalState(r.axis, timeSec) : 'green';
      const stops = intersectionsByRoute.get(r.id) || [];

      let mustStop = false;
      v.stoppedAtRed = false;
      v.hazardBraking = false;
      v.hazardSwerving = false;
      if (v.hornCd > 0) v.hornCd = Math.max(0, v.hornCd - safeDt);
      // V8.7 Scheduled Danyang Municipal Bus Shelter Dwell (5.0s boarding window at bus shelters!)
      if (v.isBus) {
        if (v.busStopCooldown > 0) v.busStopCooldown = Math.max(0, v.busStopCooldown - safeDt);
        if (v.dwellTimer > 0) {
          v.dwellTimer = Math.max(0, v.dwellTimer - safeDt);
          mustStop = true;
          if (v.dwellTimer <= 0) {
            v.atBusStop = '';
            v.busStopCooldown = 20.0;
          }
        } else if (v.busStopCooldown <= 0) {
          const bStops = busStopsByRoute.get(r.id) || [];
          for (let bsi = 0; bsi < bStops.length; bsi++) {
            const aheadStop = (bStops[bsi].pos - v.tPos) * v.dir;
            if (aheadStop >= -1.5 && aheadStop <= 3.5) {
              v.dwellTimer = 5.0;
              v.atBusStop = bStops[bsi].name;
              busStopsCompleted++;
              mustStop = true;
              break;
            }
          }
        }
      }
      if (!mustStop && sig !== 'green') {
        for (let si = 0; si < stops.length; si++) {
          const st = stops[si];
          const stopLine = st.pos - v.dir * st.halfSpan;
          const ahead = (stopLine - v.tPos) * v.dir;
          if (ahead >= -1.2 && ahead <= 18.0) {
            mustStop = true;
            v.stoppedAtRed = true;
            break;
          }
        }
      }

      // Yield to same-lane car directly ahead
      if (!mustStop) {
        for (let j = 0; j < vehicles.length; j++) {
          if (j === i) continue;
          const o = vehicles[j];
          if (o.route !== r || o.dir !== v.dir) continue;
          const ahead = (o.tPos - v.tPos) * v.dir;
          if (ahead > 0.5 && ahead < 13.5) {
            mustStop = true;
            if (o.stoppedAtRed) v.stoppedAtRed = true;
            break;
          }
        }
      }

      // Compute nominal world coordinates & yield cleanly to player within 11m ahead
      const laneSide = v.dir > 0 ? r.laneOff : -r.laneOff;
      const nomX = isEW ? v.tPos : r.coord + laneSide;
      const nomZ = isEW ? r.coord + laneSide : v.tPos;
      if (!mustStop && playerPos && Math.abs(playerPos.y - v.y) < 3.5) {
        const dxP = playerPos.x - nomX;
        const dzP = playerPos.z - nomZ;
        const fwdDot = isEW ? dxP * v.dir : dzP * v.dir;
        const latDist = isEW ? Math.abs(dzP) : Math.abs(dxP);
        if (fwdDot > 0 && fwdDot < 11.0 && latDist < 3.4) {
          mustStop = true;
        }
      }

      // V9.0 Reactive Hazard Evasion (exploded curbside cars / roaring 5.6m hydrant water geysers!)
      let targetSwerve = 0;
      let speedCap = v.maxSpeed;
      if (hasHazards) {
        for (let hi = 0; hi < hazards.length; hi++) {
          const h = hazards[hi];
          const dxH = h.x - nomX;
          const dzH = h.z - nomZ;
          const fwdDot = isEW ? dxH * v.dir : dzH * v.dir;
          if (fwdDot < -4.5 || fwdDot > 28.0) continue;
          const latDelta = isEW ? dzH : dxH;
          const absLat = Math.abs(latDelta);
          const detectW = (h.radius || 4.0) + 1.6;
          if (absLat >= detectW) continue;
          if (absLat <= 1.15 && fwdDot > 0 && fwdDot < 12.5) {
            mustStop = true;
            v.hazardBraking = true;
            if (v.hornCd <= 0) {
              v.hornCd = 4.5;
              hazardStops++;
              onHorn?.(nomX, nomZ);
            }
            break;
          }
          // Curbside wreck or sidewalk geyser -> smoothly swerve away toward center lane, slow to 48% & honk!
          v.hazardSwerving = true;
          const avoidDir = latDelta >= 0 ? -1 : 1;
          targetSwerve = avoidDir * 3.1;
          speedCap = Math.min(speedCap, v.maxSpeed * 0.48);
          if (v.hornCd <= 0) {
            v.hornCd = 4.5;
            hazardEvades++;
            onHorn?.(nomX, nomZ);
          }
        }
      }

      v.swerveOffset += (targetSwerve - v.swerveOffset) * Math.min(1, safeDt * 4.6);
      if (Math.abs(v.swerveOffset) < 0.01 && targetSwerve === 0) v.swerveOffset = 0;

      const targetSpd = mustStop ? 0 : speedCap;
      v.speed += (targetSpd - v.speed) * Math.min(1, safeDt * (mustStop ? 7.2 : 2.6));
      if (v.speed < 0.08 && mustStop) v.speed = 0;
      if (v.stoppedAtRed && v.speed < 0.6) redStops++;

      v.tPos += v.dir * v.speed * safeDt;
      if (v.tPos > r.max) v.tPos = r.min;
      else if (v.tPos < r.min) v.tPos = r.max;

      const nx = isEW ? v.tPos : r.coord + laneSide + v.swerveOffset;
      const nz = isEW ? r.coord + laneSide + v.swerveOffset : v.tPos;
      let ny = -0.58;
      let pitch = 0;
      if (r.hasWanshanBridge) {
        ny = wanshanBridgeHeightAtX(nx);
        const nyAhead = wanshanBridgeHeightAtX(nx + v.dir * 2.0);
        pitch = -Math.atan2(nyAhead - ny, 2.0);
      } else if (r.hasJianduBridge) {
        ny = jianduBridgeHeightAtZ(nz);
        const nyAhead = jianduBridgeHeightAtZ(nz + v.dir * 2.0);
        pitch = -Math.atan2(nyAhead - ny, 2.0);
      }
      const steerYaw = Math.atan2((targetSwerve - v.swerveOffset) * (isEW ? -v.dir : v.dir), 6.5) * 0.38;
      const yaw = (isEW ? (v.dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5) : (v.dir > 0 ? 0 : Math.PI)) + steerYaw;
      v.x = nx; v.y = ny; v.z = nz; v.yaw = yaw;

      _pos.set(nx, ny, nz);
      _euler.set(pitch, yaw, 0, 'YXZ');
      _quat.setFromEuler(_euler);
      _scale.set(v.spec.sx, v.spec.sy, v.spec.sz);
      _mat4.compose(_pos, _quat, _scale);
      bodyInst.setMatrixAt(i, _mat4);
      cabinInst.setMatrixAt(i, _mat4);
      lightInst.setMatrixAt(i, _mat4);

      if ((v.hazardBraking || v.hazardSwerving) && hazardPulse) {
        lightInst.setColorAt(i, _cLightHazard);
      } else if (mustStop || v.speed < v.maxSpeed * 0.52) {
        lightInst.setColorAt(i, _cLightBrake);
      } else {
        lightInst.setColorAt(i, _cLightNormal);
      }
    }
    stoppedAtRedCount = redStops;
    bodyInst.instanceMatrix.needsUpdate = true;
    cabinInst.instanceMatrix.needsUpdate = true;
    lightInst.instanceMatrix.needsUpdate = true;
    if (lightInst.instanceColor) lightInst.instanceColor.needsUpdate = true;

    // 2. Update 2 Cruising Grand Canal Cargo Barges along GRAND_CANAL_POLYLINE (with exact Moving-Platform delta!)
    for (let bi = 0; bi < barges.length; bi++) {
      const b = barges[bi];
      const prevU = b.u;
      b.u += b.dir * safeDt * 0.00125;
      let wrapped = false;
      if (b.u > 0.92) { b.u = 0.08; wrapped = true; }
      else if (b.u < 0.08) { b.u = 0.92; wrapped = true; }
      const sp = samplePolyline(GRAND_CANAL_POLYLINE, b.u);
      const yaw = b.dir > 0 ? sp.yaw : sp.yaw + Math.PI;
      const nx = Math.cos(sp.yaw), nz = -Math.sin(sp.yaw);
      const nextX = sp.x + nx * b.laneOff;
      const nextZ = sp.z + nz * b.laneOff;
      const bobY = WATER_Y + Math.sin(timeSec * 1.4 + bi * 2.2) * 0.08;
      const roll = Math.sin(timeSec * 1.1 + bi * 1.9) * 0.025;
      if (b.primed && !wrapped && Math.abs(b.u - prevU) < 0.05) {
        b.prevX = b.x; b.prevY = b.y; b.prevZ = b.z; b.prevYaw = b.yaw;
        b.dx = nextX - b.x;
        b.dy = bobY - b.y;
        b.dz = nextZ - b.z;
        let dyaw = yaw - b.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        b.dyaw = dyaw;
      } else {
        b.prevX = nextX; b.prevY = bobY; b.prevZ = nextZ; b.prevYaw = yaw;
        b.dx = 0; b.dy = 0; b.dz = 0; b.dyaw = 0;
        b.primed = true;
      }
      b.x = nextX;
      b.y = bobY;
      b.z = nextZ;
      b.yaw = yaw;
      b.deckY = bobY + 1.30;
      b.cargoY = bobY + 2.08;
      b.roofY = bobY + 4.20;
      _pos.set(b.x, bobY, b.z);
      _euler.set(0, yaw, roll, 'YXZ');
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      bargeInst.setMatrixAt(bi, _mat4);
    }
    bargeInst.instanceMatrix.needsUpdate = true;

    // 2b. Update 2 Cruising Jiangnan Wupeng Boats gliding underneath Kaitai Stone Arch Bridge on Jiandu River!
    for (let wi = 0; wi < wupengBoats.length; wi++) {
      const wb = wupengBoats[wi];
      wb.u += wb.dir * safeDt * 0.0082;
      let reversed = false;
      if (wb.u >= 0.94) { wb.u = 0.94; wb.dir = -1; reversed = true; }
      else if (wb.u <= 0.06) { wb.u = 0.06; wb.dir = 1; reversed = true; }
      const sp = samplePolyline(WUPENG_ROUTE, wb.u);
      const yaw = wb.dir > 0 ? sp.yaw : sp.yaw + Math.PI;
      const nx = Math.cos(sp.yaw), nz = -Math.sin(sp.yaw);
      const nextX = sp.x + nx * wb.laneOff;
      const nextZ = sp.z + nz * wb.laneOff;
      const bobY = WATER_Y + Math.sin(timeSec * 2.1 + wi * 2.6) * 0.05;
      const roll = Math.sin(timeSec * 1.8 + wi * 2.1) * 0.04;
      if (wb.primed && !reversed) {
        wb.prevX = wb.x; wb.prevY = wb.y; wb.prevZ = wb.z; wb.prevYaw = wb.yaw;
        wb.dx = nextX - wb.x; wb.dy = bobY - wb.y; wb.dz = nextZ - wb.z;
        let dyaw = yaw - wb.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        wb.dyaw = dyaw;
      } else {
        wb.prevX = nextX; wb.prevY = bobY; wb.prevZ = nextZ; wb.prevYaw = yaw;
        wb.dx = 0; wb.dy = 0; wb.dz = 0; wb.dyaw = 0;
        wb.primed = true;
      }
      wb.x = nextX; wb.y = bobY; wb.z = nextZ; wb.yaw = yaw;
      wb.deckY = bobY + 0.52;
      _pos.set(wb.x, bobY, wb.z);
      _euler.set(0, yaw, roll, 'YXZ');
      _quat.setFromEuler(_euler);
      _scale.set(1, 1, 1);
      _mat4.compose(_pos, _quat, _scale);
      wupengInst.setMatrixAt(wi, _mat4);
    }
    wupengInst.instanceMatrix.needsUpdate = true;

    // 3. Update Track-2 Express CRH380A High-Speed Rail Schedule (36s loop, 8s dwell at Danyang Station Platform 2!)
    const cyc = ((timeSec % 36) + 36) % 36;
    const stationX = 1076.26;
    let tx = stationX;
    if (cyc < 13.0) {
      const u = cyc / 13.0;
      const easeOut = 1 - Math.pow(1 - u, 3);
      tx = -520.0 + (stationX - (-520.0)) * easeOut;
      trainAtStation = false;
      trainEtaSec = +(13.0 - cyc).toFixed(1);
      trainDwellRemainingSec = 0;
    } else if (cyc < 21.0) {
      tx = stationX;
      trainAtStation = true;
      trainEtaSec = 0;
      trainDwellRemainingSec = +(21.0 - cyc).toFixed(1);
    } else {
      const u = (cyc - 21.0) / 15.0;
      const easeIn = u * u * u;
      tx = stationX + (2680.0 - stationX) * easeIn;
      trainAtStation = false;
      trainEtaSec = +(36.0 - cyc + 13.0).toFixed(1);
      trainDwellRemainingSec = 0;
    }
    const rawTrainDx = tx - prevTrainX;
    trainSpeed = Math.abs(rawTrainDx) < 250 ? Math.abs(rawTrainDx) / safeDt : 0;
    prevTrainX = tx;
    trainMesh.position.x = tx;
  };

  /**
   * V8.7 Moving-Platform Deck Floor Sampler for the 2 live cruising 32m Grand Canal Barges!
   * Broadphase rejects 99.9% of map queries in 1ns; inside barge footprint returns dry walkable deck height > WATER_Y!
   */
  const sampleBargeAt = (wx, wz) => {
    if (wx < 1080 || wx > 2220 || wz < -1940 || wz > 1200) return null;
    for (let bi = 0; bi < barges.length; bi++) {
      const b = barges[bi];
      const dx = wx - b.x;
      const dz = wz - b.z;
      if (dx * dx + dz * dz > 340) continue;
      const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
      // Local +X = right (c, -s), local +Z = forward bow (s, c)
      const lx = dx * c - dz * s;
      const lz = dx * s + dz * c;
      if (Math.abs(lx) > 3.75 || Math.abs(lz) > 15.0) continue;
      let surfaceY = b.deckY;
      if (Math.abs(lx) <= 3.12 && lz >= -13.6 && lz <= -8.0) {
        surfaceY = b.roofY;
      } else if (Math.abs(lx) <= 3.18 && lz >= -7.8 && lz <= 10.2) {
        surfaceY = b.cargoY;
      }
      return { barge: b, bargeIdx: bi, surfaceY, lx, lz };
    }
    return null;
  };

  const sampleWupengAt = (wx, wz) => {
    if (wx < 390 || wx > 700 || wz < 120 || wz > 215) return null;
    for (let wi = 0; wi < wupengBoats.length; wi++) {
      const wb = wupengBoats[wi];
      const dx = wx - wb.x;
      const dz = wz - wb.z;
      if (dx * dx + dz * dz > 22) continue;
      const c = Math.cos(wb.yaw), s = Math.sin(wb.yaw);
      const lx = dx * c - dz * s;
      const lz = dx * s + dz * c;
      if (Math.abs(lx) > 1.02 || Math.abs(lz) > 3.55) continue;
      return { boat: wb, wupengIdx: wi, surfaceY: wb.deckY };
    }
    return null;
  };

  const sampleFloorAt = (wx, wz, limit = Infinity, min = -Infinity) => {
    const hit = sampleBargeAt(wx, wz);
    if (hit && hit.surfaceY <= limit + 1e-4 && hit.surfaceY >= min - 1e-4) {
      return hit.surfaceY;
    }
    const wh = sampleWupengAt(wx, wz);
    if (wh && wh.surfaceY <= limit + 1e-4 && wh.surfaceY >= min - 1e-4) {
      return wh.surfaceY;
    }
    return null;
  };

  const getPlatformCarryAt = (pos) => {
    if (!pos) return null;
    const hit = sampleBargeAt(pos.x, pos.z);
    if (hit && Math.abs(pos.y - hit.surfaceY) <= 0.65) {
      const b = hit.barge;
      const rx = pos.x - b.prevX;
      const rz = pos.z - b.prevZ;
      const cd = Math.cos(b.dyaw), sd = Math.sin(b.dyaw);
      return {
        kind: 'canal_barge',
        bargeIdx: hit.bargeIdx,
        dx: b.dx + ((rx * cd + rz * sd) - rx),
        dy: b.dy,
        dz: b.dz + ((-rx * sd + rz * cd) - rz),
        dyaw: b.dyaw,
        surfaceY: hit.surfaceY,
      };
    }
    const wh = sampleWupengAt(pos.x, pos.z);
    if (wh && Math.abs(pos.y - wh.surfaceY) <= 0.65) {
      const wb = wh.boat;
      const rx = pos.x - wb.prevX;
      const rz = pos.z - wb.prevZ;
      const cd = Math.cos(wb.dyaw), sd = Math.sin(wb.dyaw);
      return {
        kind: 'wupeng_boat',
        wupengIdx: wh.wupengIdx,
        dx: wb.dx + ((rx * cd + rz * sd) - rx),
        dy: wb.dy,
        dz: wb.dz + ((-rx * sd + rz * cd) - rz),
        dyaw: wb.dyaw,
        surfaceY: wh.surfaceY,
      };
    }
    return null;
  };

  /**
   * V8.7+V8.8 Boardable Public Transit Detector (Scheduled Buses + Track-2 CRH380A Train + Old East Street Wupeng Boats!)
   */
  const findNearestBoardableTransit = (pos) => {
    if (!pos) return null;
    // 1. Check dwelling or slowly rolling Track-2 CRH380A Express Train at Danyang Station Platform 2
    const trainX = trainMesh.position.x;
    const trainZ = trainMesh.position.z;
    if (
      Math.abs(pos.z - trainZ) <= 13.5 &&
      Math.abs(pos.x - trainX) <= 74.0 &&
      pos.y >= -0.8 &&
      pos.y <= 4.6 &&
      (trainAtStation || trainSpeed < 6.5)
    ) {
      return {
        kind: 'crh380a',
        label: `登乘 G7068 沪宁城际 CRH380A 动车组${trainAtStation ? `（余 ${trainDwellRemainingSec.toFixed(1)}s）` : ''}`,
        carOffsetX: THREE.MathUtils.clamp(pos.x - trainX, -58, 58),
      };
    }
    // 2. Check nearby cruising Old East Street Jiangnan Wupeng Boat on Jiandu River (from steps/bridge/water)
    if (pos.x > 395 && pos.x < 690 && pos.z > 120 && pos.z < 210 && pos.y < 3.6) {
      let bestW = null;
      let bestWD = 9.5;
      for (let wi = 0; wi < wupengBoats.length; wi++) {
        const wb = wupengBoats[wi];
        const d = Math.hypot(pos.x - wb.x, pos.z - wb.z);
        if (d < bestWD) {
          bestWD = d;
          bestW = {
            kind: 'wupeng',
            wupengIdx: wi,
            label: '搭乘 老东街摇橹乌篷船（简渎河⇄开泰古桥水巷线）',
          };
        }
      }
      if (bestW) return bestW;
    }
    // 3. Check nearby slow/dwelling Danyang Municipal Transit Buses
    let bestBus = null;
    let bestD = 7.8;
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      if (!v.isBus || v.speed > 5.5) continue;
      if (Math.abs(pos.y - v.y) > 3.2) continue;
      const d = Math.hypot(pos.x - v.x, pos.z - v.z);
      if (d < bestD) {
        bestD = d;
        bestBus = {
          kind: 'bus',
          busIdx: i,
          busId: v.id,
          label: `搭乘 ${v.busLine}${v.atBusStop ? ` [${v.atBusStop}]` : ''}`,
        };
      }
    }
    return bestBus;
  };

  const getTransitRidePose = (ride) => {
    if (!ride) return null;
    if (ride.kind === 'bus') {
      const v = vehicles[ride.busIdx];
      if (!v) return null;
      return {
        x: v.x,
        y: v.y + 1.48,
        z: v.z,
        yaw: v.yaw,
        speed: v.speed,
        atStop: v.atBusStop || '',
        label: v.busLine,
        nearTurnaround: false,
      };
    }
    if (ride.kind === 'wupeng') {
      const wb = wupengBoats[ride.wupengIdx];
      if (!wb) return null;
      const fx = Math.sin(wb.yaw), fz = Math.cos(wb.yaw);
      return {
        x: wb.x + fx * 1.9,
        y: wb.deckY + 0.05,
        z: wb.z + fz * 1.9,
        yaw: wb.yaw,
        speed: 2.2,
        atStop: '简渎河 · 老东街水巷巡游',
        label: '老东街摇橹乌篷船',
        nearTurnaround: false,
      };
    }
    if (ride.kind === 'crh380a') {
      const tx = trainMesh.position.x + (ride.carOffsetX || 0);
      return {
        x: tx,
        y: 1.55,
        z: trainMesh.position.z,
        yaw: -Math.PI * 0.5,
        speed: trainSpeed,
        atStop: trainAtStation ? `丹阳站二站台停靠 · 余 ${trainDwellRemainingSec.toFixed(1)}s` : 'G7068 沪宁城际运行中',
        label: 'G7068 沪宁城际 CRH380A 动车组',
        nearTurnaround: trainMesh.position.x > 2580 || trainMesh.position.x < -480,
      };
    }
    return null;
  };

  // Prime initial poses at t=0
  update(0.016, 0, null, 0.28);

  return {
    root,
    vehicles,
    lightInst,
    barges,
    wupengBoats,
    trainMesh,
    update,
    sampleFloorAt,
    getPlatformCarryAt,
    findNearestBoardableTransit,
    getTransitRidePose,
    isTrainAtStation: () => trainAtStation,
    getStats: () => ({
      vehicleCount: vehicles.length,
      busCount: vehicles.filter((v) => v.isBus).length,
      busStopsCompleted,
      stoppedAtRedCount,
      hazardEvades,
      hazardStops,
      trainNumber: 'G7068',
      trainX: +trainMesh.position.x.toFixed(1),
      trainAtStation,
      trainEtaSec,
      trainDwellRemainingSec,
      bargePositions: barges.map((b) => [+b.x.toFixed(1), +b.z.toFixed(1)]),
      wupengPositions: wupengBoats.map((w) => [+w.x.toFixed(1), +w.z.toFixed(1)]),
    }),
  };
}
