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
  bedY: -4.35,
};

/** 校园西侧 练湖 (Lian Lake) 广阔开放水域（支持高速快艇航行、潜渊探索与水上交火） */
export const LIAN_LAKE_BOUNDS = {
  minX: -645,
  maxX: -252,
  minZ: -335,
  maxZ: 355,
  waterY: WATER_Y,
  bedY: -4.60,
};

/** V7.6 砚池水底龙王玄玉坛 & 练湖深水龙渊分坛（3D 潜水交互与古水脉暗河双向潜渡锚点） */
export const POND_DRAGON_SHRINE = {
  name: '砚池水底 · 龙王玄玉坛',
  x: 93.5 - ORIGIN_X,
  y: -4.35,
  z: 252.0 - ORIGIN_Y,
  siteX: 93.5,
  siteY: 252.0,
};

export const LIAN_DRAGON_SHRINE = {
  name: '练湖深渊 · 龙渊分坛',
  x: -310.0,
  y: -4.55,
  z: 20.0,
  siteX: -310.0 + ORIGIN_X,
  siteY: 20.0 + ORIGIN_Y,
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

/** 平滑碗状自然水盆底高程（岸边浅滩涉水过渡 -> 池心/湖心 3.15m~3.4m 自由深潜区） */
export function pondBasinBedY(wx, wz) {
  if (isInPondXZ(wx, wz)) {
    const edgeDist = Math.min(
      wx - POND_BOUNDS.minX,
      POND_BOUNDS.maxX - wx,
      wz - POND_BOUNDS.minZ,
      POND_BOUNDS.maxZ - wz
    );
    const t = Math.max(0, Math.min(1, edgeDist / 5.5));
    const smooth = t * t * (3 - 2 * t);
    return -1.58 + (POND_BOUNDS.bedY - (-1.58)) * smooth;
  }
  if (isInLianLakeXZ(wx, wz)) {
    const edgeDist = Math.min(
      wx - LIAN_LAKE_BOUNDS.minX,
      LIAN_LAKE_BOUNDS.maxX - wx,
      wz - LIAN_LAKE_BOUNDS.minZ,
      LIAN_LAKE_BOUNDS.maxZ - wz
    );
    const t = Math.max(0, Math.min(1, edgeDist / 8.0));
    const smooth = t * t * (3 - 2 * t);
    return -1.65 + (LIAN_LAKE_BOUNDS.bedY - (-1.65)) * smooth;
  }
  return -0.78;
}

/** 已精细实景建模、允许无缝步入的全图室内建筑区域（V7.5 全校教学楼、连桥、梯井与场馆全贯通） */
export const OPEN_INTERIOR_ZONES = [
  // 1. 成达楼：东门厅 + 科创中心挑空厅 + 168座阶梯报告厅 + 食堂侧墨绿门与1-3F侧廊 + 4-5F双草坪连廊与013教室
  { name: '成达楼', minX: 96.0 - ORIGIN_X, maxX: 145.5 - ORIGIN_X, minZ: 86.0 - ORIGIN_Y, maxZ: 128.5 - ORIGIN_Y, minY: -0.3, maxY: 22.5 },
  // 2. 文昌楼：挑空西门厅 + 44级大台阶 + 1-5F南北横翼与东走廊 + 302语文组 + 5F来秀玻璃连桥接口
  { name: '文昌楼', minX: 147.5 - ORIGIN_X, maxX: 204.5 - ORIGIN_X, minZ: 208.0 - ORIGIN_Y, maxZ: 263.5 - ORIGIN_Y, minY: -0.3, maxY: 22.5 },
  // 3. 北苑学生食堂与北苑 2/3/6 号楼、棕榈庭院、北门片区
  { name: '北苑片区与食堂', minX: 36.0 - ORIGIN_X, maxX: 148.0 - ORIGIN_X, minZ: 44.0 - ORIGIN_Y, maxZ: 136.0 - ORIGIN_Y, minY: -0.3, maxY: 18.0 },
  // 4. 文昌苑售餐大厅 + 濂溪楼 1-2F（英语教室、彩阶、文昌苑转角廊）
  { name: '文昌苑与濂溪楼', minX: 145.0 - ORIGIN_X, maxX: 210.0 - ORIGIN_X, minZ: 278.0 - ORIGIN_Y, maxZ: 386.0 - ORIGIN_Y, minY: -0.3, maxY: 16.0 },
  // 5. 东区体育馆：1F 游泳馆门厅与乒乓活动室 + 2F 主比赛场与水磨石侧梯
  { name: '东区体育馆', minX: 254.0 - ORIGIN_X, maxX: 300.0 - ORIGIN_X, minZ: 134.0 - ORIGIN_Y, maxZ: 192.0 - ORIGIN_Y, minY: -0.3, maxY: 18.5 },
  // 6. 来秀楼全楼 1-5F + 东西双梯 + 跨街连廊 + 五层错位玻璃连桥
  { name: '来秀楼', minX: 78.0 - ORIGIN_X, maxX: 154.0 - ORIGIN_X, minZ: 204.0 - ORIGIN_Y, maxZ: 229.0 - ORIGIN_Y, minY: -0.3, maxY: 22.0 },
  // 7. 西端楼翼（实验教学区）：四级弧形门阶 + 中部/东段双北梯 1-5F + 2-5F 连桥
  { name: '西端楼翼', minX: 39.0 - ORIGIN_X, maxX: 83.0 - ORIGIN_X, minZ: 207.0 - ORIGIN_Y, maxZ: 235.0 - ORIGIN_Y, minY: -0.3, maxY: 22.0 },
  // 8. 大成楼全楼 1-5F + 北翼/西翼/北端塔梯 + 二楼红线斜向跨院连廊 + 许杏虎纪念院
  { name: '大成楼与红线连廊', minX: 40.0 - ORIGIN_X, maxX: 146.5 - ORIGIN_X, minZ: 165.0 - ORIGIN_Y, maxZ: 214.0 - ORIGIN_Y, minY: -0.3, maxY: 22.0 },
  // 9. 音美教学翼 1-4F 折返梯与课程基地英文弧厅艺术展廊
  { name: '音美与英文弧厅', minX: 166.0 - ORIGIN_X, maxX: 238.0 - ORIGIN_X, minZ: 278.0 - ORIGIN_Y, maxZ: 332.0 - ORIGIN_Y, minY: -0.3, maxY: 20.0 },
  // 10. 图书馆 1-4F 北梯井、门厅与馆前广场
  { name: '图书馆', minX: 104.0 - ORIGIN_X, maxX: 145.0 - ORIGIN_X, minZ: 139.0 - ORIGIN_Y, maxZ: 178.0 - ORIGIN_Y, minY: -0.3, maxY: 18.0 },
  // 11. 校史陈列室、南门值班室与后勤地下非机动车库
  { name: '校史陈列室', minX: 46.0 - ORIGIN_X, maxX: 70.0 - ORIGIN_X, minZ: 146.0 - ORIGIN_Y, maxZ: 166.0 - ORIGIN_Y, minY: -0.3, maxY: 8.0 },
  { name: '南门值班室', minX: 109.0 - ORIGIN_X, maxX: 135.0 - ORIGIN_X, minZ: 365.0 - ORIGIN_Y, maxZ: 378.0 - ORIGIN_Y, minY: -0.3, maxY: 6.5 },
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

/** 34 处全图精准战术部署点（校园14大地标 + 10处室内据点 + 6处 V7.5 旗舰新连廊/梯厅 + 4处1.4km丹阳外环与练湖据点） */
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

  // V7.5 上游实测旗舰连廊、双梯与新场馆 6 处
  { id: 'v75_dacheng_bridge2', name: '[V7.5] 大成楼2F · 红线斜向跨院连廊', x: 94.0, y: 192.15, z: 4.09, tx: 116.2, ty: 198.05, indoor: true },
  { id: 'v75_laixiu_glass5', name: '[V7.5] 来秀楼5F · 错位玻璃连桥', x: 142.65, y: 215.58, z: 15.74, tx: 149.0, ty: 211.37, indoor: true },
  { id: 'v75_westwing_stairs', name: '[V7.5] 西端楼翼 · 弧形门阶与双北梯', x: 59.4, y: 232.68, z: 0.08, tx: 59.4, ty: 227.64, indoor: false },
  { id: 'v75_chengda_theatre', name: '[V7.5] 成达楼 · 食堂侧墨绿门与报告厅', x: 105.73, y: 116.53, z: 0.06, tx: 131.98, ty: 116.53, indoor: true },
  { id: 'v75_lianxi_corner', name: '[V7.5] 濂溪楼2F · 英语教室与文昌苑转角廊', x: 164.14, y: 330.26, z: 4.82, tx: 161.2, ty: 342.1, indoor: true },
  { id: 'v75_gym_swim', name: '[V7.5] 体育馆1F · 游泳馆门厅与水磨石梯', x: 278.2, y: 183.57, z: 0.12, tx: 278.97, ty: 179.64, indoor: true },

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
  if (x >= 96 && x <= 145 && y >= 88.0 && y <= 128.0) {
    if (wy > 10.2) return y < 100.1 ? '成达楼4F · 高三(013)教室' : '成达楼4-5F · 双草坪露台连廊';
    if (wy > 4.6 && wy < 9.5 && y >= 103.0 && y <= 113.5 && x >= 112.0 && x <= 132.0) return '成达楼 · 168座阶梯报告厅';
    if (y >= 115.0 && x <= 133.0) return wy < 3.0 ? '成达楼1F · 食堂侧墨绿门廊' : '成达楼 · 南翼侧廊与梯厅';
    if (wy > 3.6) return '成达楼 · 卷铁回廊与集备室';
    return '成达楼 · 科创中心门厅';
  }
  if (x >= 149 && x <= 204 && y >= 209 && y <= 262) {
    if (wy > 13.8 && y <= 219.5) return '文昌楼5F · 错位玻璃连桥接口';
    if (wy > 6.5) return '文昌楼 · 高层连廊与302语文组';
    return '文昌楼 · 挑空西厅与44级台阶';
  }
  if (x >= 254 && x <= 300 && y >= 134 && y <= 192) {
    if (wy < 4.0 && y >= 174) return '体育馆1F · 游泳馆门厅';
    return wy > 4.2 ? '体育馆主场 · 毕业典礼与分色看台' : '体育馆1F · 乒乓球活动室';
  }
  if (x >= 141.5 && x <= 152.5 && y >= 209.0 && y <= 219.5 && wy > 14.0) {
    return '来秀楼5F · 错位玻璃连桥';
  }
  if (x >= 80 && x <= 145.5 && y >= 204 && y <= 227.5) {
    if (wy > 7.2 && wy < 11.4 && y <= 218.2) return '来秀楼3F · 教学样段与教室';
    if (x <= 91.5 && y >= 217.5) return '来秀楼 · 开敞西楼梯间';
    if (wy > 1.8) return '来秀楼 · 南向外廊与跨街连廊';
  }
  if (x >= 40 && x <= 82 && y >= 207 && y <= 235) {
    return wy > 2.5 ? '西端楼翼 · 中廊、双北梯与连桥' : '西端楼翼 · 四级弧形门阶';
  }
  if (x >= 93 && x <= 146 && y >= 189 && y <= 208.5 && wy > 2.6 && wy < 6.4) {
    return '大成楼2F · 红线斜向跨院连廊';
  }
  if (x >= 64 && x <= 82 && y >= 184 && y <= 202 && wy < 2.6) {
    return '大成楼片区 · 许杏虎纪念院';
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
  if (x > 150 && y >= 332 && y <= 354 && wy > 3.2 && wy < 6.6) return '濂溪楼2F · 文昌苑转角廊';
  if (x > 150 && y >= 342) return wy < 4.0 ? '文昌苑 · 八窗口售餐大厅' : '文昌苑';
  if (x > 165 && y > 280 && y < 332) return '音美教学翼 · 英文弧厅';
  if (x > 145 && y > 279) return wy > 3.2 ? '濂溪楼2F · 英语教室与彩阶' : '国际部 · 濂溪楼';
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
