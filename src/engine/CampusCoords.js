import * as THREE from 'three';

/**
 * 江苏省丹阳高级中学旧校区（新民西路138号）统一坐标体系
 * 源仓库规范（MODEL.md）：
 *   站点平面坐标 (siteX, siteY, heightZ) 单位为米
 *   Three.js WebGL 坐标 = (siteX - 150, heightZ, siteY - 213)
 */
export const ORIGIN_X = 150;
export const ORIGIN_Y = 213;
export const WATER_Y = -1.194;
export const ORBIT_START_Y = 420;
export const SPACE_START_Y = 1450;
export const SPACE_STATION_Y = 2100;

export function siteToWorld(sx, sy, sz = 0, out = new THREE.Vector3()) {
  return out.set(sx - ORIGIN_X, sz, sy - ORIGIN_Y);
}

export function worldToSite(wx, wy, wz) {
  return { x: wx + ORIGIN_X, y: wz + ORIGIN_Y, z: wy };
}

export const POND_BOUNDS = {
  minX: -139,
  maxX: -27,
  minZ: 22,
  maxZ: 104,
  waterY: WATER_Y,
  bedY: -1.55,
};

export function isInPondXZ(wx, wz) {
  return wx >= POND_BOUNDS.minX && wx <= POND_BOUNDS.maxX && wz >= POND_BOUNDS.minZ && wz <= POND_BOUNDS.maxZ;
}

/** 已精细实景建模、允许无缝步入的室内建筑区域（禁用旧外壳绕数阻挡） */
export const OPEN_INTERIOR_ZONES = [
  // 1. 成达楼：东门厅 + 科创中心三层挑空厅 + 卷铁双梯 + 四层双草坪连廊 + 013高三教室
  { name: '成达楼', minX: 105.0 - ORIGIN_X, maxX: 141.5 - ORIGIN_X, minZ: 91.5 - ORIGIN_Y, maxZ: 116.5 - ORIGIN_Y, minY: -0.2, maxY: 22.0 },
  // 2. 文昌楼：挑空西门厅 + 44级大台阶 + 青花瓶 + 圆洞连廊 + 302语文组
  { name: '文昌楼西厅', minX: 149.8 - ORIGIN_X, maxX: 170.5 - ORIGIN_X, minZ: 236.0 - ORIGIN_Y, maxZ: 260.5 - ORIGIN_Y, minY: -0.2, maxY: 16.0 },
  // 3. 北苑蓝檐学生食堂：室外双折返梯 + 二层彩色连排餐桌大厅
  { name: '北苑学生食堂', minX: 37.0 - ORIGIN_X, maxX: 89.5 - ORIGIN_X, minZ: 106.0 - ORIGIN_Y, maxZ: 133.5 - ORIGIN_Y, minY: 3.5, maxY: 12.0 },
  // 4. 文昌苑一层售餐大厅（8窗口红屏）
  { name: '文昌苑售餐厅', minX: 152.0 - ORIGIN_X, maxX: 205.0 - ORIGIN_X, minZ: 336.0 - ORIGIN_Y, maxZ: 372.0 - ORIGIN_Y, minY: -0.2, maxY: 6.5 },
];

export function isInsideOpenZone(wx, wy, wz) {
  for (let i = 0; i < OPEN_INTERIOR_ZONES.length; i++) {
    const z = OPEN_INTERIOR_ZONES[i];
    if (wx >= z.minX && wx <= z.maxX && wz >= z.minZ && wz <= z.maxZ && wy >= z.minY && wy <= z.maxY) {
      return z.name;
    }
  }
  return '';
}

/** 18 处精准部署点（14 处原版校园实景地标 + 4 处 v4 精细室内/轨道战术据点） */
export const TACTICAL_STOPS = [
  { id: 'gate', name: '新民西路 · 南门', x: 120.88, y: 393.1, z: 0.08, tx: 124.27, ty: 370.8, indoor: false },
  { id: 'arch', name: '万里澄澈坊', x: 115.9, y: 341.6, z: 0.12, tx: 93.6, ty: 337.0, indoor: false },
  { id: 'hill', name: '笔架山 · 读书长廊', x: 80.1, y: 253.1, z: 4.5, tx: 79.0, ty: 274.0, indoor: false },
  { id: 'pond', name: '砚池 · 双桥', x: 83.3, y: 239.3, z: 0.05, tx: 97.65, ty: 246.3, indoor: false },
  { id: 'laixiu', name: '来秀楼 · 跨街连廊', x: 147.1, y: 239.7, z: 0.08, tx: 132.9, ty: 214.1, indoor: false },
  { id: 'track', name: '田径场 · 钟楼停机坪', x: 193.1, y: 175.3, z: 0.12, tx: 139.3, ty: 154.7, indoor: false },
  { id: 'intl', name: '国际部 · 濂溪楼', x: 133.55, y: 304.5, z: 0.1, tx: 162.8, ty: 306.6, indoor: false },
  { id: 'history', name: '校史陈列室', x: 58.5, y: 168.7, z: 0.08, tx: 57.1, ty: 150.6, indoor: false },
  { id: 'canteen_ext', name: '北苑 · 学生食堂', x: 106.3, y: 119.35, z: 0.08, tx: 89.1, ty: 119.7, indoor: false },
  { id: 'gym', name: '东区 · 体育馆', x: 222.2, y: 165.0, z: 0.12, tx: 277.5, ty: 159.7, indoor: false },
  { id: 'north_gate', name: '北门 · 单车棚', x: 143.5, y: 67.0, z: 0.08, tx: 143.5, ty: 45.0, indoor: false },
  { id: 'dacheng', name: '大成楼 · 中庭', x: 71.1, y: 204.27, z: 0.12, tx: 55.9, ty: 187.8, indoor: false },
  { id: 'court', name: '篮球场', x: 220.8, y: 266.9, z: 0.08, tx: 233.0, ty: 247.0, indoor: false },
  { id: 'confucius', name: '孔子像广场', x: 77.6, y: 334.2, z: 0.12, tx: 64.6, ty: 332.68, indoor: false },
  // 核心精细室内据点（源自 archviz v3/v4）
  { id: 'chengda_foyer', name: '[室内] 成达楼 · 科创中心挑空厅', x: 135.8, y: 107.84, z: 0.72, tx: 129.5, ty: 107.84, indoor: true },
  { id: 'chengda_4f', name: '[室内] 成达楼4F · 双草坪与013教室', x: 118.2, y: 101.6, z: 11.22, tx: 118.2, ty: 95.0, indoor: true },
  { id: 'wenchang_atrium', name: '[室内] 文昌楼 · 44级大台阶与圆洞廊', x: 153.75, y: 253.1, z: 0.15, tx: 154.1, ty: 243.4, indoor: true },
  { id: 'dining_hall', name: '[室内] 北苑食堂二层 · 彩色连排餐桌', x: 83.4, y: 119.7, z: 4.55, tx: 60.0, ty: 119.7, indoor: true },
];

export function campusAreaName(wx, wy, wz) {
  if (wy > SPACE_START_Y) return 'SDZ-LEO · 近地轨道空间站';
  if (wy > ORBIT_START_Y) return '平流层 · 高空演训空域';
  if (wy > 35) return '丹阳老城上空 · 战术空域';
  const x = wx + ORIGIN_X;
  const y = wz + ORIGIN_Y;
  if (x >= 105 && x <= 141 && y >= 91.5 && y <= 116.5) {
    if (wy > 10.2) return y < 100.1 ? '成达楼4F · 高三(013)教室' : '成达楼4F · 双草坪连廊';
    if (wy > 3.6) return '成达楼 · 卷铁回廊';
    return '成达楼 · 科创中心门厅';
  }
  if (x >= 150 && x <= 170.5 && y >= 236 && y <= 260.5) {
    if (wy > 6.5) return '文昌楼3F · 302语文组圆洞廊';
    return '文昌楼 · 挑空西厅与大台阶';
  }
  if (y > 366 && x < 154) return '新民西路 · 南门';
  if (x > 253 && y < 128) return '东区公寓';
  if (x > 252 && y < 196) return '体育馆';
  if ((x > 202 && y > 232 && y < 287) || (x > 251 && y >= 196 && y <= 232)) return '篮球场';
  if (x > 220 && y > 141 && y < 182) return '体育馆看台';
  if (x >= 159 && y < 232) return '田径场';
  if (x > 150 && y >= 342) return wy < 4.0 ? '文昌苑 · 售餐大厅' : '文昌苑';
  if (x > 145 && y > 279) return '国际部 · 濂溪楼';
  if (x < 122 && y >= 320) return '孔子广场 · 万里澄澈坊';
  if (x < 128 && y > 233 && y < 320) {
    if (Math.abs(y - 246) < 5.7 && Math.abs(x - 80.12) < 2.5) return '锁翠桥';
    if (Math.abs(y - 246) < 5.7 && Math.abs(x - 97.65) < 2.5) return '环青桥';
    if (Math.abs(x - 91.0) < 3.2 && y > 299 && y < 318) return '学思桥';
    if (x > 29 && x < 102 && y > 255 && y < 299) return '笔架山';
    return '砚池';
  }
  if (y > 265 && x < 146) return '南门林荫道';
  if (y < 78) return x < 139 ? '北苑 · 单车棚' : '北门';
  if (y < 139 && x < 118) return wy > 3.8 ? '学生食堂 · 二层大厅' : '学生食堂';
  if (y < 175 && x < 99) return '校史陈列室';
  if (y < 175) return '临操场钟楼';
  if (y < 208 && x < 110) return '大成楼';
  if (y < 253 && x < 151) return '来秀楼';
  return '校园主干道';
}
