import * as THREE from 'three';

/**
 * 江苏省丹阳高级中学旧校区（新民西路138号）+ 1.4km 丹阳老城外环与练湖统一坐标体系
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
export const FULLMAP_LIMIT = 680; // 1.36 km x 1.36 km playable urban & lakeside arena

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

/** 校园西侧 练湖 (Lian Lake) 广阔开放水域（支持高速快艇航行、湿地码头停泊与水上交火） */
export const LIAN_LAKE_BOUNDS = {
  minX: -645,
  maxX: -252,
  minZ: -335,
  maxZ: 355,
  waterY: WATER_Y,
  bedY: -2.4,
};

export function isInPondXZ(wx, wz) {
  return wx >= POND_BOUNDS.minX && wx <= POND_BOUNDS.maxX && wz >= POND_BOUNDS.minZ && wz <= POND_BOUNDS.maxZ;
}

export function isInLianLakeXZ(wx, wz) {
  return wx >= LIAN_LAKE_BOUNDS.minX && wx <= LIAN_LAKE_BOUNDS.maxX && wz >= LIAN_LAKE_BOUNDS.minZ && wz <= LIAN_LAKE_BOUNDS.maxZ;
}

export function isInWaterXZ(wx, wz) {
  return isInPondXZ(wx, wz) || isInLianLakeXZ(wx, wz);
}

/** 已精细实景建模、允许无缝步入的全图室内建筑区域（禁用旧外壳绕数阻挡） */
export const OPEN_INTERIOR_ZONES = [
  // 1. 成达楼：东门厅 + 科创中心三层挑空厅 + 卷铁双梯 + 四层双草坪连廊 + 013高三教室 + 集备室
  { name: '成达楼', minX: 105.0 - ORIGIN_X, maxX: 141.5 - ORIGIN_X, minZ: 90.0 - ORIGIN_Y, maxZ: 116.5 - ORIGIN_Y, minY: -0.2, maxY: 22.0 },
  // 2. 文昌楼：挑空西门厅 + 44级大台阶 + 青花瓶 + 圆洞连廊 + 302语文组
  { name: '文昌楼西厅', minX: 149.8 - ORIGIN_X, maxX: 170.5 - ORIGIN_X, minZ: 236.0 - ORIGIN_Y, maxZ: 260.5 - ORIGIN_Y, minY: -0.2, maxY: 16.0 },
  // 3. 北苑蓝檐学生食堂：室外双折返梯 + 二层彩色连排餐桌大厅
  { name: '北苑学生食堂', minX: 37.0 - ORIGIN_X, maxX: 93.0 - ORIGIN_X, minZ: 105.0 - ORIGIN_Y, maxZ: 134.0 - ORIGIN_Y, minY: 0.0, maxY: 12.0 },
  // 4. 文昌苑一层售餐大厅（8窗口红屏）
  { name: '文昌苑售餐厅', minX: 157.0 - ORIGIN_X, maxX: 205.0 - ORIGIN_X, minZ: 336.0 - ORIGIN_Y, maxZ: 383.0 - ORIGIN_Y, minY: -0.2, maxY: 7.9 },
  // 5. 东区体育馆主比赛场（二层 z=5.69m：枫木地板/毕业典礼木台/8排看台/悬臂篮架）+ 底层乒乓球活动室
  { name: '东区体育馆', minX: 257.5 - ORIGIN_X, maxX: 297.5 - ORIGIN_X, minZ: 136.5 - ORIGIN_Y, maxZ: 186.0 - ORIGIN_Y, minY: -0.2, maxY: 16.5 },
  // 6. 来秀楼全楼南廊、西侧开敞楼梯间(1F-5F)、横向大阶、跨街连廊与三层七间连排教室
  { name: '来秀楼', minX: 80.0 - ORIGIN_X, maxX: 151.5 - ORIGIN_X, minZ: 207.5 - ORIGIN_Y, maxZ: 226.8 - ORIGIN_Y, minY: -0.2, maxY: 20.5 },
  // 7. 大成楼西翼沿窗长廊与北翼十一柱回廊
  { name: '大成楼回廊', minX: 42.0 - ORIGIN_X, maxX: 102.0 - ORIGIN_X, minZ: 181.5 - ORIGIN_Y, maxZ: 208.5 - ORIGIN_Y, minY: -0.2, maxY: 19.5 },
  // 8. 音美教学翼与课程基地英文弧厅艺术展廊
  { name: '音美与英文弧厅', minX: 168.0 - ORIGIN_X, maxX: 236.0 - ORIGIN_X, minZ: 280.0 - ORIGIN_Y, maxZ: 325.0 - ORIGIN_Y, minY: -0.2, maxY: 18.0 },
  // 9. 图书馆南门厅与馆前广场
  { name: '图书馆门厅', minX: 108.0 - ORIGIN_X, maxX: 141.0 - ORIGIN_X, minZ: 166.0 - ORIGIN_Y, maxZ: 176.0 - ORIGIN_Y, minY: -0.2, maxY: 10.0 },
  // 10. 校史陈列室、南门值班室与后勤地下非机动车库
  { name: '校史陈列室', minX: 48.0 - ORIGIN_X, maxX: 68.0 - ORIGIN_X, minZ: 148.0 - ORIGIN_Y, maxZ: 164.0 - ORIGIN_Y, minY: -0.2, maxY: 6.0 },
  { name: '南门值班室', minX: 109.0 - ORIGIN_X, maxX: 135.0 - ORIGIN_X, minZ: 365.0 - ORIGIN_Y, maxZ: 378.0 - ORIGIN_Y, minY: -0.2, maxY: 5.8 },
  { name: '后勤地下车库', minX: 177.0 - ORIGIN_X, maxX: 224.5 - ORIGIN_X, minZ: 274.0 - ORIGIN_Y, maxZ: 303.0 - ORIGIN_Y, minY: -3.6, maxY: 1.8 },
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

/** 28 处全图精准战术部署点（校园14大地标 + 10处全图精细室内 + 4处1.4km丹阳外环与练湖据点） */
export const TACTICAL_STOPS = [
  // 校园经典室外 14 处
  { id: 'gate', name: '新民西路 · 南门', x: 120.88, y: 393.1, z: 0.08, tx: 124.27, ty: 370.8, indoor: false },
  { id: 'arch', name: '万里澄澈坊', x: 115.9, y: 341.6, z: 0.12, tx: 93.6, ty: 337.0, indoor: false },
  { id: 'hill', name: '笔架山 · 读书长廊', x: 80.1, y: 253.1, z: 4.5, tx: 79.0, ty: 274.0, indoor: false },
  { id: 'pond', name: '砚池 · 双桥', x: 83.3, y: 239.3, z: 0.05, tx: 97.65, ty: 246.3, indoor: false },
  { id: 'laixiu', name: '来秀楼 · 跨街连廊', x: 147.1, y: 239.7, z: 0.08, tx: 132.9, ty: 214.1, indoor: false },
  { id: 'track', name: '田径场 · 钟楼停机坪', x: 193.1, y: 175.3, z: 0.12, tx: 139.3, ty: 154.7, indoor: false },
  { id: 'intl', name: '国际部 · 濂溪楼', x: 133.55, y: 304.5, z: 0.1, tx: 162.8, ty: 306.6, indoor: false },
  { id: 'history', name: '校史陈列室 · 门廊', x: 58.5, y: 168.7, z: 0.08, tx: 57.1, ty: 150.6, indoor: false },
  { id: 'canteen_ext', name: '北苑 · 学生食堂', x: 106.3, y: 119.35, z: 0.08, tx: 89.1, ty: 119.7, indoor: false },
  { id: 'gym_ext', name: '东区 · 体育馆广场', x: 222.2, y: 165.0, z: 0.12, tx: 277.5, ty: 159.7, indoor: false },
  { id: 'north_gate', name: '北门 · 蓝顶车棚', x: 143.5, y: 67.0, z: 0.08, tx: 143.5, ty: 45.0, indoor: false },
  { id: 'dacheng', name: '大成楼 · 端塔红线庭院', x: 71.1, y: 198.0, z: 0.15, tx: 55.9, ty: 187.8, indoor: false },
  { id: 'court', name: '篮球场', x: 220.8, y: 266.9, z: 0.08, tx: 233.0, ty: 247.0, indoor: false },
  { id: 'confucius', name: '孔子像 · 论语景墙广场', x: 77.6, y: 334.2, z: 0.14, tx: 64.6, ty: 332.68, indoor: false },

  // 全图精细室内 10 处（23 模块 v2/v3/v4 全部贯通！）
  { id: 'chengda_foyer', name: '[室内] 成达楼 · 科创中心挑空厅', x: 135.8, y: 107.84, z: 0.72, tx: 129.5, ty: 107.84, indoor: true },
  { id: 'chengda_4f', name: '[室内] 成达楼4F · 双草坪与013教室', x: 118.2, y: 101.6, z: 11.22, tx: 118.2, ty: 95.0, indoor: true },
  { id: 'wenchang_atrium', name: '[室内] 文昌楼 · 44级大台阶与青花瓶', x: 153.75, y: 253.1, z: 0.15, tx: 154.1, ty: 243.4, indoor: true },
  { id: 'dining_hall', name: '[室内] 北苑食堂二层 · 彩色餐桌厅', x: 83.4, y: 119.7, z: 4.55, tx: 60.0, ty: 119.7, indoor: true },
  { id: 'gym_stage', name: '[室内] 体育馆主场 · 毕业典礼与看台', x: 271.5, y: 151.0, z: 5.75, tx: 288.0, ty: 161.0, indoor: true },
  { id: 'gym_pingpong', name: '[室内] 体育馆1F · 乒乓球活动室', x: 270.8, y: 158.0, z: 0.22, tx: 278.0, ty: 164.0, indoor: true },
  { id: 'laixiu_3f', name: '[室内] 来秀楼3F · 高中教室与南廊', x: 116.5, y: 213.6, z: 7.98, tx: 123.5, ty: 213.3, indoor: true },
  { id: 'library_plaza', name: '[建筑] 图书馆南门厅与广场', x: 124.5, y: 186.5, z: 0.14, tx: 124.5, ty: 171.0, indoor: true },
  { id: 'arts_curve', name: '[建筑] 英文弧厅与音美艺术展廊', x: 186.5, y: 318.0, z: 0.15, tx: 179.0, ty: 304.0, indoor: true },
  { id: 'wenchangyuan', name: '[室内] 文昌苑1F · 八窗口售餐大厅', x: 176.0, y: 353.0, z: 0.15, tx: 186.0, ty: 353.0, indoor: true },

  // 1.4 km 丹阳老城外环与练湖战略据点 4 处
  { id: 'outer_bus', name: '[外环] 新民西路 · 省丹中站16:40', x: 138.0, y: 425.0, z: -0.52, tx: 138.0, ty: 413.0, indoor: false, outer: true },
  { id: 'outer_lianlake', name: '[外环] 练湖湿地 · 亲水码头', x: -102.0, y: 233.0, z: -0.35, tx: -180.0, ty: 233.0, indoor: false, outer: true },
  { id: 'outer_freight', name: '[外环] 北环运河 · 货运集装箱撤离站', x: 140.0, y: -115.0, z: -0.52, tx: 140.0, ty: -177.0, indoor: false, outer: true },
  { id: 'outer_helipad', name: '[外环] 东环高架 · 丹阳战术停机坪', x: 515.0, y: 193.0, z: 5.82, tx: 420.0, ty: 193.0, indoor: false, outer: true },
];

export function campusAreaName(wx, wy, wz) {
  if (wy > SPACE_START_Y) return 'SDZ-LEO · 近地轨道空间站';
  if (wy > ORBIT_START_Y) return '平流层 · 高空演训空域';
  if (wy > 38) return '丹阳老城与练湖上空 · 战术空域';

  // Outer 1.4 km Urban & Lian Lake Districts
  if (isInLianLakeXZ(wx, wz)) return '练湖 · 丹阳水上战术航道';
  if (wx < -215 && wx > -265 && Math.abs(wz) < 360) return '练湖滨湖木栈道与码头';
  if (wz > 192) return Math.abs(wx + 12) < 35 && wz < 245 ? '新民西路 · 省丹中站 16:40' : '丹阳老城 · 新民西路商业街';
  if (wz < -225) return Math.abs(wx) < 190 && wz < -290 ? '北环运河 · 货运集装箱堆场' : '丹阳北环高速联络道';
  if (wx > 220) return Math.hypot(wx - 365, wz + 20) < 42 ? '东环高架 · 战术补给停机坪' : '丹阳东环高架新城';

  const x = wx + ORIGIN_X;
  const y = wz + ORIGIN_Y;
  if (x >= 105 && x <= 141 && y >= 90.0 && y <= 116.5) {
    if (wy > 10.2) return y < 100.1 ? '成达楼4F · 高三(013)教室' : '成达楼4F · 双草坪连廊';
    if (wy > 3.6) return '成达楼 · 卷铁回廊与集备室';
    return '成达楼 · 科创中心门厅';
  }
  if (x >= 150 && x <= 170.5 && y >= 236 && y <= 260.5) {
    if (wy > 6.5) return '文昌楼3F · 302语文组圆洞廊';
    return '文昌楼 · 挑空西厅与44级台阶';
  }
  if (x >= 257 && x <= 298 && y >= 136 && y <= 186) {
    return wy > 4.2 ? '体育馆主场 · 毕业典礼与分色看台' : '体育馆1F · 乒乓球活动室';
  }
  if (x >= 80 && x <= 141.5 && y >= 207 && y <= 226.5) {
    if (wy > 7.2 && wy < 11.4 && y <= 218.2) return '来秀楼3F · 教学样段与教室';
    if (x <= 91.5 && y >= 217.5) return '来秀楼 · 开敞西楼梯间';
    if (wy > 1.8) return '来秀楼 · 南向外廊与跨街连廊';
  }
  if (x >= 110.5 && x <= 120.0 && y >= 366.5 && y <= 373.0 && wy < 5.5) {
    return '南门 · 西侧门卫值班室';
  }
  if (x >= 177 && x <= 224.5 && y >= 274 && y <= 303 && wy < -0.4) {
    return '后勤区 · 地下非机动车库';
  }
  if (y > 366 && x < 154) return '新民西路 · 省丹中南门';
  if (x > 253 && y < 128) return '东区公寓';
  if ((x > 202 && y > 232 && y < 287) || (x > 251 && y >= 196 && y <= 232)) return '篮球场';
  if (x > 220 && y > 141 && y < 182) return '体育馆主席台网架';
  if (x >= 159 && y < 232) return '田径场';
  if (x > 150 && y >= 342) return wy < 4.0 ? '文昌苑 · 八窗口售餐大厅' : '文昌苑';
  if (x > 165 && y > 280 && y < 332) return '音美教学翼 · 英文弧厅';
  if (x > 145 && y > 279) return '国际部 · 濂溪楼';
  if (x < 122 && y >= 320) return '孔子广场 · 论语景墙与万里澄澈坊';
  if (x < 128 && y > 233 && y < 320) {
    if (Math.abs(y - 246) < 5.7 && Math.abs(x - 80.12) < 2.5) return '锁翠桥';
    if (Math.abs(y - 246) < 5.7 && Math.abs(x - 97.65) < 2.5) return '环青桥';
    if (Math.abs(x - 91.0) < 3.2 && y > 299 && y < 318) return '学思桥';
    if (x > 29 && x < 102 && y > 255 && y < 299) return '笔架山 · 读书长廊';
    return '砚池';
  }
  if (y > 265 && x < 146) return '南门林荫道';
  if (y < 78) return x < 139 ? '北苑 · 蓝顶单车棚' : '北门';
  if (y < 139 && x < 118) return wy > 3.8 ? '学生食堂 · 二层彩色餐桌厅' : '学生食堂';
  if (y < 175 && x < 99) return '校史陈列室';
  if (y < 180 && x >= 105 && x <= 145) return '图书馆 · 钟楼广场';
  if (y < 208 && x < 110) return '大成楼 · 端塔与红线庭院';
  if (y < 253 && x < 151) return '来秀楼';
  return '校园主干道';
}
