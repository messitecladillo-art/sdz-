import * as THREE from 'three';
import {
  ORIGIN_X, ORIGIN_Y, WATER_Y, POND_BOUNDS, LIAN_LAKE_BOUNDS, FULLMAP_LIMIT,
  DANYANG_BOUNDS, isInsideDanyangBounds, isInsideOpenZone, isInWaterXZ, isInLianLakeXZ, isInPondXZ, pondBasinBedY,
} from '../CampusCoords.js';

const CELL = 4;
const RADIUS = 0.28;
const STEP_HEIGHT = 0.42;
const STAND_HEAD = 1.68;
const CROUCH_HEAD = 1.15;
const DIR_EPS = 1e-7;
const DEFLECT_ANGLES = [0.48, -0.48, 0.96, -0.96, 1.38, -1.38];

const cellKey = (i, j) => i + j * 65536;

// Pre-allocated zero-GC scratch objects
const _v = new THREE.Vector3();
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _e1 = new THREE.Vector3();
const _e2 = new THREE.Vector3();
const _pvec = new THREE.Vector3();
const _tvec = new THREE.Vector3();
const _qvec = new THREE.Vector3();
const _localBox = new THREE.Box3();
const _localMat = new THREE.Matrix4();
const _clipA = new Float64Array(18);
const _clipB = new Float64Array(18);
const _contact = { x: 0, z: 0 };
const _tmpContact = { x: 0, z: 0 };
const _escPush = { x: 0, z: 0 };
const _upOrig = new THREE.Vector3();
const _upDir = new THREE.Vector3(0, 1, 0);
const _upHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
const _probeOrig = new THREE.Vector3();
const _probeDir = new THREE.Vector3();
const _probeHitA = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
const _probeHitB = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };

/**
 * 门洞与改造区外壳裁剪表（精确世界坐标，同步对应 archviz v2/v3/v4 全部实拍室内外改造）
 */
const SERVICE_RAMP_RAD = (8.5 * Math.PI) / 180;
const PORTAL_CUTS = [
  // 1. 环青桥北端冲突铁栏（兼容补底，连同整体旧环青桥移除双重保障）
  {
    matchName: /环青桥/,
    matchMat: /^#(?:A19F90|C2C0B1|BEBCAC|C4C0B1|D1CAB9)$/i,
    minX: -53.58, maxX: -51.12, minZ: 27.35, maxZ: 29.15, minY: -2, maxY: 5,
  },
  // 2. 成达楼旧内庭连桥、东门厅门洞、四层南露台全宽门洞（教室 + 北梯口 + 高三集备室）与北翼梯井楼板开洞
  {
    matchName: /内庭与北楼/,
    minX: 105.5 - ORIGIN_X, maxX: 140.5 - ORIGIN_X,
    minZ: 100.05 - ORIGIN_Y, maxZ: 115.65 - ORIGIN_Y,
    minY: -0.2, maxY: 11.4,
  },
  {
    matchName: /内庭与北楼/,
    minX: 114.6 - ORIGIN_X, maxX: 138.2 - ORIGIN_X,
    minZ: 99.4 - ORIGIN_Y, maxZ: 100.9 - ORIGIN_Y,
    minY: 11.0, maxY: 14.5,
  },
  {
    matchName: /内庭与北楼/,
    minY: 3.40, maxY: 15.05,
    horizontalSlabOverlap: {
      minX: 130.86 - ORIGIN_X, maxX: 134.60 - ORIGIN_X,
      minZ: 90.25 - ORIGIN_Y, maxZ: 96.12 - ORIGIN_Y,
    },
  },
  // 3. 文昌楼西门挑空厅（严格对齐 archviz/wenchang_v4.py limit）+ 旧跨路过街廊剥离（siteX <= 150.72，完整保留文昌楼西墙）
  {
    matchName: /过街廊与文体楼/,
    minX: 150.2 - ORIGIN_X, maxX: 169.9 - ORIGIN_X,
    minZ: 236.4 - ORIGIN_Y, maxZ: 259.65 - ORIGIN_Y,
    minY: -0.1, maxY: 11.05,
  },
  {
    matchName: /过街廊与文体楼/,
    minX: 139.5 - ORIGIN_X, maxX: 150.72 - ORIGIN_X,
    minZ: 210.5 - ORIGIN_Y, maxZ: 226.5 - ORIGIN_Y,
    minY: -0.2, maxY: 20.5,
  },
  // 4. 北苑学生食堂二层折返梯入口到底裁剪与旧实心二层箱体
  {
    matchName: /学生食堂/,
    minX: 38.0 - ORIGIN_X, maxX: 88.2 - ORIGIN_X,
    minZ: 107.2 - ORIGIN_Y, maxZ: 132.2 - ORIGIN_Y,
    minY: 4.42, maxY: 9.8,
  },
  {
    matchName: /学生食堂/,
    minX: 87.2 - ORIGIN_X, maxX: 88.5 - ORIGIN_X,
    minZ: 107.2 - ORIGIN_Y, maxZ: 132.2 - ORIGIN_Y,
    minY: 3.82, maxY: 9.8,
  },
  // 5. 学思桥南岸旧步道段防 Z-fighting
  {
    matchName: /环池步道与花架/,
    minX: 88.8 - ORIGIN_X, maxX: 93.2 - ORIGIN_X,
    minZ: 300.6 - ORIGIN_Y, maxZ: 320.2 - ORIGIN_Y,
    minY: -0.8, maxY: 1.5,
  },
  // 6. 东区体育馆主比赛场与底层乒乓球活动室旧实心外壳裁剪（minY=0.28 保留1F原有地面基底）
  {
    matchName: /体育馆与看台/,
    minX: 258.0 - ORIGIN_X, maxX: 297.0 - ORIGIN_X,
    minZ: 137.0 - ORIGIN_Y, maxZ: 185.5 - ORIGIN_Y,
    minY: 0.28, maxY: 15.6,
  },
  // 7. 来秀楼：彻底剥离 V1 旧南向外廊、西楼梯间未开洞封板(#B1B8B9)、旧正门大阶、旧高女儿墙与三层七教室隔墙
  {
    matchName: /来秀楼/,
    minX: 80.5 - ORIGIN_X, maxX: 141.5 - ORIGIN_X,
    minZ: 218.08 - ORIGIN_Y, maxZ: 226.5 - ORIGIN_Y,
    minY: -0.2, maxY: 19.18,
  },
  {
    matchName: /来秀楼/,
    minX: 80.5 - ORIGIN_X, maxX: 141.5 - ORIGIN_X,
    minZ: 220.08 - ORIGIN_Y, maxZ: 226.5 - ORIGIN_Y,
    minY: 19.15, maxY: 22.2,
  },
  {
    matchName: /来秀楼/,
    minX: 80.5 - ORIGIN_X, maxX: 141.0 - ORIGIN_X,
    minZ: 208.2 - ORIGIN_Y, maxZ: 218.8 - ORIGIN_Y,
    minY: 7.75, maxY: 11.45,
  },
  // 来秀楼附属旧构件剥离（旧网架、旧推测圆盘、旧外廊扶手、旧悬空排水管、阶前冲突花箱）
  {
    matchName: /通廊网架与外墙分缝/,
    minX: 110.0 - ORIGIN_X, maxX: 151.4 - ORIGIN_X,
    minZ: 211.3 - ORIGIN_Y, maxZ: 222.5 - ORIGIN_Y,
    minY: -0.2, maxY: 16.5,
  },
  {
    matchName: /通廊网架与外墙分缝|西端楼翼/,
    minX: 68.0 - ORIGIN_X, maxX: 78.0 - ORIGIN_X,
    minZ: 226.5 - ORIGIN_Y, maxZ: 228.2 - ORIGIN_Y,
    minY: 11.5, maxY: 20.5,
  },
  {
    matchName: /外廊扶手与排窗细部/,
    minX: 80.5 - ORIGIN_X, maxX: 141.2 - ORIGIN_X,
    minZ: 219.88 - ORIGIN_Y, maxZ: 220.28 - ORIGIN_Y,
    minY: 4.5, maxY: 17.0,
  },
  {
    matchName: /屋顶天窗、散热百叶与排水管/,
    minX: 80.5 - ORIGIN_X, maxX: 141.2 - ORIGIN_X,
    minZ: 220.05 - ORIGIN_Y, maxZ: 220.65 - ORIGIN_Y,
    minY: -0.1, maxY: 19.35,
  },
  {
    matchName: /宣传橱窗、花箱与立柱/,
    minX: 120.5 - ORIGIN_X, maxX: 138.5 - ORIGIN_X,
    minZ: 221.5 - ORIGIN_Y, maxZ: 226.5 - ORIGIN_Y,
    minY: -0.1, maxY: 3.5,
  },
  // 8. 省丹中南门伸缩门、西侧值班室东侧盲窗封板（完整保留南侧题字石墙）、消防通道旧像素字与北门道闸全开
  {
    matchName: /南门/,
    minX: 116.5 - ORIGIN_X, maxX: 130.5 - ORIGIN_X,
    minZ: 368.0 - ORIGIN_Y, maxZ: 386.0 - ORIGIN_Y,
    minY: 0.24, maxY: 3.1,
  },
  {
    matchName: /西侧铭墙与值守窗/,
    minX: 118.65 - ORIGIN_X, maxX: 119.50 - ORIGIN_X,
    minZ: 368.25 - ORIGIN_Y, maxZ: 372.35 - ORIGIN_Y,
    minY: 0.12, maxY: 3.72,
  },
  {
    matchName: /西侧铭墙与值守窗/,
    matchMat: /^#A39E8E$/i,
    minX: 110.50 - ORIGIN_X, maxX: 119.55 - ORIGIN_X,
    minZ: 366.80 - ORIGIN_Y, maxZ: 372.65 - ORIGIN_Y,
    minY: 0.10, maxY: 5.55,
  },
  {
    matchName: /消防车道与禁停黄格/,
    matchMat: /^#E0B957$/i,
    minX: 112.0 - ORIGIN_X, maxX: 132.0 - ORIGIN_X,
    minZ: 371.0 - ORIGIN_Y, maxZ: 395.0 - ORIGIN_Y,
    minY: -0.2, maxY: 0.5,
  },
  {
    matchName: /北门|北苑/,
    minX: 138.0 - ORIGIN_X, maxX: 150.0 - ORIGIN_X,
    minZ: 42.0 - ORIGIN_Y, maxZ: 64.0 - ORIGIN_Y,
    minY: 0.24, maxY: 3.2,
  },
  // 9. 图书馆南侧旧排窗与校史陈列室入口裁剪
  {
    matchName: /临操场钟楼/,
    minX: 110.0 - ORIGIN_X, maxX: 139.0 - ORIGIN_X,
    minZ: 169.0 - ORIGIN_Y, maxZ: 172.0 - ORIGIN_Y,
    minY: 0.0, maxY: 8.2,
  },
  // 10. 南区文昌苑：移除与 V5 十一层重面冲突的旧 45m 塔楼，并掏空 1F/2F 旧裙房以贯通八窗口售餐大厅
  {
    matchName: /文昌苑.*高层与裙房/,
    minX: 156.5 - ORIGIN_X, maxX: 218.0 - ORIGIN_X,
    minZ: 354.5 - ORIGIN_Y, maxZ: 386.5 - ORIGIN_Y,
    minY: 8.00, maxY: 46.0,
  },
  {
    matchName: /文昌苑.*高层与裙房/,
    minX: 157.0 - ORIGIN_X, maxX: 195.6 - ORIGIN_X,
    minZ: 355.0 - ORIGIN_Y, maxZ: 382.6 - ORIGIN_Y,
    minY: 0.18, maxY: 7.76,
  },
  // 11. 南区国际部：剥离旧玻璃连桥与旧三层挑檐（对齐濂溪楼双层平顶与英文弧厅）
  {
    matchName: /玻璃连桥与辅房/,
    minX: 157.0 - ORIGIN_X, maxX: 166.5 - ORIGIN_X,
    minZ: 329.0 - ORIGIN_Y, maxZ: 355.8 - ORIGIN_Y,
    minY: 4.40, maxY: 8.50,
  },
  {
    matchName: /西立面玻璃门厅/,
    minX: 148.5 - ORIGIN_X, maxX: 174.5 - ORIGIN_X,
    minZ: 280.5 - ORIGIN_Y, maxZ: 333.0 - ORIGIN_Y,
    minY: 9.95, maxY: 14.0,
  },
  // 12. 笔架山：剥离旧东西亭与旧山顶长廊上部木构，100% 保留 #C0B49D 山体坡地
  {
    matchName: /西读书亭|东读书亭/,
    minX: 48.0 - ORIGIN_X, maxX: 83.0 - ORIGIN_X,
    minZ: 271.5 - ORIGIN_Y, maxZ: 279.5 - ORIGIN_Y,
    minY: 6.35, maxY: 12.5,
  },
  {
    matchName: /山顶读书长廊/,
    notMat: /^#C0B49D$/i,
    minX: 53.0 - ORIGIN_X, maxX: 78.0 - ORIGIN_X,
    minZ: 273.5 - ORIGIN_Y, maxZ: 277.5 - ORIGIN_Y,
    minY: 6.20, maxY: 11.0,
  },
  // 13. 后勤地下非机动车坡道口地面开槽（8.5° 旋转局部矩形精确对齐 service_v4）
  {
    matchName: /场地与街廓|蓝底小场及球网/,
    minY: -0.25, maxY: 0.25,
    rotRect: {
      cx: 211.85 - ORIGIN_X,
      cz: 288.45 - ORIGIN_Y,
      cosA: Math.cos(SERVICE_RAMP_RAD),
      sinA: Math.sin(SERVICE_RAMP_RAD),
      minU: -1.42, maxU: 1.42,
      minV: -13.60, maxV: 0.08,
    },
  },
];

/**
 * 在 batchCampus 与物理建树前，对 campus.glb 执行精确门洞三角面裁剪。
 * 视觉渲染和物理碰撞共享裁剪结果，保证无空气墙、无重面遮挡。
 */
export function openTacticalPortals(campusRoot) {
  if (campusRoot?.userData?.v75Unified) return 0;
  campusRoot.updateMatrixWorld(true);
  let removedTriangles = 0;

  // Remove legacy outdoor courtyard trees/hedges inside newly opened interiors, AND superseded V1 objects replaced by V2/V3/V4!
  for (let i = campusRoot.children.length - 1; i >= 0; i--) {
    const child = campusRoot.children[i];
    const cname = child.userData?.name || child.name || '';
    if (
      /国际部.*北翼/.test(cname) ||
      /^06[_\s]南苑｜(?:环青桥|池北扶栏与小径|砚池.*临水叠石|砚池.*菖蒲芒苇|砚池.*零星荷叶)/.test(cname)
    ) {
      campusRoot.remove(child);
      continue;
    }
    if (/^~?(cam[012]|cedar|willow|gold|hedge)(?:[.\d_]|$)/i.test(cname)) {
      const sx = child.position.x + ORIGIN_X;
      const sy = child.position.z + ORIGIN_Y;
      const inChengda = sx >= 105.5 && sx <= 139.8 && sy >= 99.5 && sy <= 116.0;
      const inWenchang = sx >= 150.0 && sx <= 170.0 && sy >= 237.0 && sy <= 260.0;
      const inGym = sx >= 258.0 && sx <= 297.0 && sy >= 137.0 && sy <= 185.0;
      const inLaixiuApron = sx >= 119.5 && sx <= 138.5 && sy >= 220.0 && sy <= 235.8;
      const inGymApron = sx >= 264.0 && sx <= 289.5 && sy >= 183.5 && sy <= 196.0;
      const inXuesi = sx >= 86.0 && sx <= 97.0 && sy >= 313.9 && sy <= 321.2;
      const inDiningSouth = sx >= 158.0 && sx <= 196.0 && sy >= 355.0 && sy <= 382.5;
      if (inChengda || inWenchang || inGym || inLaixiuApron || inGymApron || inXuesi || inDiningSouth) {
        campusRoot.remove(child);
        continue;
      }
    }
  }

  for (const owner of campusRoot.children) {
    const ownerName = owner.userData?.name || owner.name || '';
    const activeCuts = PORTAL_CUTS.filter((c) => c.matchName.test(ownerName));
    if (!activeCuts.length) continue;

    owner.traverse((mesh) => {
      if (!mesh.isMesh || !mesh.geometry?.attributes?.position) return;
      const matName = mesh.material?.name || '';
      const meshCuts = activeCuts.filter(
        (c) => (!c.matchMat || c.matchMat.test(matName)) && (!c.notMat || !c.notMat.test(matName))
      );
      if (!meshCuts.length) return;

      const geo = mesh.geometry;
      const pos = geo.attributes.position;
      const index = geo.index;
      const count = index ? index.count : pos.count;
      const xyz = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        _v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
        xyz[i * 3] = _v.x;
        xyz[i * 3 + 1] = _v.y;
        xyz[i * 3 + 2] = _v.z;
      }

      const keep = [];
      let cutCount = 0;
      for (let j = 0; j < count; j += 3) {
        const ia = index ? index.getX(j) : j;
        const ib = index ? index.getX(j + 1) : j + 1;
        const ic = index ? index.getX(j + 2) : j + 2;
        const a = ia * 3, b = ib * 3, c = ic * 3;
        const ax = xyz[a], ay = xyz[a + 1], az = xyz[a + 2];
        const bx = xyz[b], by = xyz[b + 1], bz = xyz[b + 2];
        const cxv = xyz[c], cyv = xyz[c + 1], czv = xyz[c + 2];
        const cx = (ax + bx + cxv) / 3;
        const cy = (ay + by + cyv) / 3;
        const cz = (az + bz + czv) / 3;

        let drop = false;
        for (let k = 0; k < meshCuts.length; k++) {
          const box = meshCuts[k];
          if (cy < box.minY || cy > box.maxY) continue;
          if (box.horizontalSlabOverlap) {
            if (Math.abs(ay - by) < 0.06 && Math.abs(by - cyv) < 0.06) {
              const tMinX = Math.min(ax, bx, cxv), tMaxX = Math.max(ax, bx, cxv);
              const tMinZ = Math.min(az, bz, czv), tMaxZ = Math.max(az, bz, czv);
              const ov = box.horizontalSlabOverlap;
              if (tMaxX >= ov.minX && tMinX <= ov.maxX && tMaxZ >= ov.minZ && tMinZ <= ov.maxZ) {
                drop = true;
                break;
              }
            }
            continue;
          }
          if (box.rotRect) {
            const rr = box.rotRect;
            const dx = cx - rr.cx;
            const dz = cz - rr.cz;
            const u = dx * rr.cosA + dz * rr.sinA;
            const v = -dx * rr.sinA + dz * rr.cosA;
            if (u >= rr.minU && u <= rr.maxU && v >= rr.minV && v <= rr.maxV) {
              drop = true;
              break;
            }
            continue;
          }
          if (cx >= box.minX && cx <= box.maxX && cz >= box.minZ && cz <= box.maxZ) {
            drop = true;
            break;
          }
        }
        if (drop) {
          cutCount++;
        } else {
          keep.push(ia, ib, ic);
        }
      }

      if (cutCount > 0) {
        const cloned = geo.clone();
        const IdxArray = geo.index ? geo.index.array.constructor : (pos.count > 65535 ? Uint32Array : Uint16Array);
        cloned.setIndex(new THREE.BufferAttribute(new IdxArray(keep), 1));
        mesh.geometry = cloned;
        removedTriangles += cutCount;
      }
    });
  }
  return removedTriangles;
}

function clipAt(input, count, output, level, above) {
  let n = 0;
  for (let i = 0; i < count; i++) {
    const j = ((i + count - 1) % count) * 3;
    const k = i * 3;
    const inside = above ? input[k + 1] >= level : input[k + 1] <= level;
    const prev = above ? input[j + 1] >= level : input[j + 1] <= level;
    if (inside !== prev) {
      const denom = input[k + 1] - input[j + 1];
      const t = Math.abs(denom) > 1e-9 ? (level - input[j + 1]) / denom : 0;
      output[n++] = input[j] + t * (input[k] - input[j]);
      output[n++] = level;
      output[n++] = input[j + 2] + t * (input[k + 2] - input[j + 2]);
    }
    if (inside) {
      output[n++] = input[k];
      output[n++] = input[k + 1];
      output[n++] = input[k + 2];
    }
  }
  return n / 3;
}

function intersectsBody(face, x, z, bottom, top, radius, contact) {
  if (
    x < face.minX - radius || x > face.maxX + radius ||
    z < face.minZ - radius || z > face.maxZ + radius ||
    bottom >= face.hi || top <= face.lo
  ) {
    return false;
  }
  let n = clipAt(face.v, 3, _clipA, bottom, true);
  if (!n) return false;
  n = clipAt(_clipA, n, _clipB, top, false);
  if (!n) return false;
  let best = Infinity, vx = 0, vz = 0, positive = false, negative = false;
  for (let i = 0; i < n; i++) {
    const j = i * 3, k = ((i + 1) % n) * 3;
    const ex = _clipB[k] - _clipB[j];
    const ez = _clipB[k + 2] - _clipB[j + 2];
    const px = x - _clipB[j];
    const pz = z - _clipB[j + 2];
    const cross = ex * pz - ez * px;
    if (cross > 1e-8) positive = true;
    if (cross < -1e-8) negative = true;
    const t = Math.max(0, Math.min(1, (px * ex + pz * ez) / (ex * ex + ez * ez || 1)));
    const dx = px - ex * t;
    const dz = pz - ez * t;
    const d = dx * dx + dz * dz;
    if (d < best) { best = d; vx = dx; vz = dz; }
  }
  if (best > radius * radius && (positive === negative || Math.abs(face.ny) < 1e-7)) return false;
  const len = Math.sqrt(best);
  if (len > 1e-6) {
    contact.x = vx / len;
    contact.z = vz / len;
  } else {
    const l = Math.hypot(face.nx, face.nz) || 1;
    contact.x = face.nx / l;
    contact.z = face.nz / l;
  }
  return true;
}

function atXZ(face, x, z) {
  if (x < face.minX - 1e-5 || x > face.maxX + 1e-5 || z < face.minZ - 1e-5 || z > face.maxZ + 1e-5) return null;
  const v = face.v;
  const dx = x - v[0], dz = z - v[2];
  const u = (dx * (v[8] - v[2]) - dz * (v[6] - v[0])) * face.inv;
  const w = ((v[3] - v[0]) * dz - (v[5] - v[2]) * dx) * face.inv;
  if (u < -1e-5 || w < -1e-5 || u + w > 1.00001) return null;
  return v[1] + u * (v[4] - v[1]) + w * (v[7] - v[1]);
}

function inferSurfaceRole(name, matName) {
  const s = `${name} ${matName}`;
  if (/玻璃|glass|@/i.test(s)) return 'glass';
  if (/门|door|414D53/i.test(s)) return 'door';
  if (/砚池|375845|water/i.test(s)) return 'water';
  if (/草|grass|turf|笔架山|林下/i.test(s)) return 'grass';
  if (/木|wood|timber|oak|cherry|桌|椅/i.test(s)) return 'wood';
  if (/铁|钢|铝|steel|iron|metal|车/i.test(s)) return 'metal';
  if (/田径|跑道|球场/i.test(s)) return 'track';
  return 'stone';
}

const F_OUTDOOR = 1;
const F_HILLSIDE = 2;
const F_INTERIOR = 4;
const F_STAIR = 8;
const F_BRIDGE = 16;

const ROLE_BYTE_TO_AUDIO = [
  'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'grass', 'glass',
  'track', 'stone', 'stone', 'wood', 'grass', 'stone', 'stone', 'stone', 'door',
];

export class CampusCollider {
  constructor() {
    this.cells = new Map();
    this.templates = new Map();
    this.samples = [];
    this.bounds = new THREE.Box3();
    this.faceCount = 0;
    this.floorCount = 0;
    this.wallCount = 0;
    this.proxyCount = 0;
    this.v75Unified = false;
    this._lastFloorFlags = 0;
    this._rayStamp = 0;
    this._dynamicPlatformSampler = null;
  }

  /** V8.7 注册动态移动甲板高度采样器（如京杭大运河航行货船甲板） */
  setDynamicPlatformSampler(sampler) {
    this._dynamicPlatformSampler = sampler || null;
  }

  _cellAt(x, z) {
    return this.cells.get(cellKey(Math.floor(x / CELL), Math.floor(z / CELL)));
  }

  _store(face, category, radius = 0) {
    const i0 = Math.floor((face.minX - radius) / CELL);
    const i1 = Math.floor((face.maxX + radius) / CELL);
    const j0 = Math.floor((face.minZ - radius) / CELL);
    const j1 = Math.floor((face.maxZ + radius) / CELL);
    for (let i = i0; i <= i1; i++) {
      for (let j = j0; j <= j1; j++) {
        const id = cellKey(i, j);
        let bucket = this.cells.get(id);
        if (!bucket) {
          bucket = { floor: [], wall: [], shell: [], proxy: [], ray: [], water: [] };
          this.cells.set(id, bucket);
        }
        bucket[category].push(face);
      }
    }
  }

  _addProxy(owner, kind) {
    const meshes = [];
    owner.traverse((o) => { if (o.isMesh) meshes.push(o); });
    if (!meshes.length) return;
    const id = meshes[0].geometry.uuid;
    let shape = this.templates.get(id);
    if (!shape) {
      const box = new THREE.Box3();
      const inv = owner.matrixWorld.clone().invert();
      const trunk = kind === 'tree';
      for (const mesh of meshes) {
        if (trunk && mesh !== meshes[0]) continue;
        const g = mesh.geometry;
        _localMat.multiplyMatrices(inv, mesh.matrixWorld);
        if (trunk) {
          const pos = g.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            _v.fromBufferAttribute(pos, i).applyMatrix4(_localMat);
            if (_v.y > 0.4 && _v.y < 1.35) box.expandByPoint(_v);
          }
        } else {
          if (!g.boundingBox) g.computeBoundingBox();
          _localBox.copy(g.boundingBox).applyMatrix4(_localMat);
          box.union(_localBox);
        }
      }
      if (box.isEmpty()) box.set(new THREE.Vector3(-0.24, 0, -0.24), new THREE.Vector3(0.24, 1, 0.24));
      shape = { box };
      this.templates.set(id, shape);
    }
    const b = shape.box;
    const e = owner.matrixWorld.elements;
    const cx = (b.min.x + b.max.x) * 0.5;
    const cz = (b.min.z + b.max.z) * 0.5;
    _v.set(cx, 0, cz).applyMatrix4(owner.matrixWorld);
    const x = _v.x, z = _v.z;
    const sx = Math.hypot(e[0], e[2]) || 1;
    const sz = Math.hypot(e[8], e[10]) || 1;
    const ux = e[0] / sx, uz = e[2] / sx, vx = e[8] / sz, vz = e[10] / sz;
    const shrink = kind === 'hedge' ? 0.67 : kind === 'car' ? 0.92 : 0.9;
    const rx = Math.max(0.08, (b.max.x - b.min.x) * 0.5 * sx * shrink);
    const rz = Math.max(0.08, (b.max.z - b.min.z) * 0.5 * sz * shrink);
    const ax = Math.abs(ux) * rx + Math.abs(vx) * rz;
    const az = Math.abs(uz) * rx + Math.abs(vz) * rz;
    const base = e[13];
    const lo = base + (kind === 'tree' ? 0 : b.min.y) * e[5];
    const hi = kind === 'tree' ? base + 3.5 * e[5] : base + b.max.y * e[5];
    this._store(
      { x, z, ux, uz, vx, vz, rx, rz, lo, hi, minX: x - ax, maxX: x + ax, minZ: z - az, maxZ: z + az, round: kind !== 'car', kind },
      'proxy',
      RADIUS
    );
    this.proxyCount++;
  }

  /** V7.6 动态注册可摧毁场景刚体代理（油桶/木箱/路障），并返回句柄以便击毁后实时注销阻挡 */
  addDynamicProxy(spec) {
    if (!spec) return null;
    const ux = Math.cos(spec.yaw || 0);
    const uz = -Math.sin(spec.yaw || 0);
    const vx = Math.sin(spec.yaw || 0);
    const vz = Math.cos(spec.yaw || 0);
    const rx = Math.max(0.12, spec.rx || 0.45);
    const rz = Math.max(0.12, spec.rz || 0.45);
    const ax = Math.abs(ux) * rx + Math.abs(vx) * rz;
    const az = Math.abs(uz) * rx + Math.abs(vz) * rz;
    const proxy = {
      x: spec.x,
      z: spec.z,
      ux, uz, vx, vz,
      rx, rz,
      lo: spec.lo ?? (spec.y ?? 0),
      hi: spec.hi ?? ((spec.y ?? 0) + (spec.h || 1.0)),
      minX: spec.x - ax,
      maxX: spec.x + ax,
      minZ: spec.z - az,
      maxZ: spec.z + az,
      round: Boolean(spec.round),
      kind: spec.kind || 'destructible',
      active: true,
    };
    this._store(proxy, 'proxy', RADIUS);
    this.proxyCount++;
    return proxy;
  }

  removeDynamicProxy(proxy) {
    if (!proxy) return false;
    proxy.active = false;
    proxy.hi = proxy.lo - 10;
    return true;
  }

  /** V7.6 击毁指定坐标附近的静态轿车代理（使炸毁的停车场静态车可低矮下沉/清除阻挡） */
  markStaticCarProxyDestroyed(wx, wz, radius = 2.6) {
    const bucket = this._cellAt(wx, wz);
    if (!bucket) return 0;
    let cnt = 0;
    const r2 = radius * radius;
    for (let i = 0; i < bucket.proxy.length; i++) {
      const p = bucket.proxy[i];
      if (p.kind !== 'car' || p.destroyed) continue;
      const dx = p.x - wx, dz = p.z - wz;
      if (dx * dx + dz * dz <= r2) {
        p.destroyed = true;
        p.hi = Math.min(p.hi, p.lo + 0.92); // Scorched sunken wreck acts as realistic low waist cover!
        cnt++;
      }
    }
    return cnt;
  }

  _ingestMesh(mesh, ownerName, isInterior = false) {
    const g = mesh.geometry;
    const p = g?.attributes?.position;
    if (!p) return;
    const matName = mesh.material?.name || '';
    if (/砚池.*@|@375845/i.test(matName)) return;

    const hill = /林下山径/.test(ownerName);
    const bridge = /锁翠桥|环青桥|学思桥/.test(ownerName);
    const summit = /读书亭|山顶读书长廊/.test(ownerName);
    const road = /总图|田径场|球场|岸线与环山水道|池北扶栏与小径|环池步道|禁停黄格/.test(ownerName);
    const building = /教学区|北苑|东区|南区|校史陈列室|南门|孔子广场/.test(ownerName);
    const stair = isInterior || /来秀楼|体育馆与看台|国际部|文昌苑|成达|文昌|食堂|台阶|梯|露台/.test(ownerName);
    const bridgeFloor = /#c4bba6|#c9c0a8|slab|step/i.test(matName);
    const summitFloor = /#afa798|#c6bcac|#82856a|#868673|#a4a192|#bcb3a0/i.test(matName);
    const naturalSlope = hill && /#(?:6b7b47|6e8148|73864e|6a804b|718149)/i.test(matName);
    const rock = /临水叠石/.test(ownerName);
    const role = inferSurfaceRole(ownerName, matName);
    const isMicroProp = mesh.userData?.sdz_tier === 'micro' || /书脊|花束|铁树|单车|吊扇/.test(ownerName);

    const xyz = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      _v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld);
      xyz[3 * i] = _v.x;
      xyz[3 * i + 1] = _v.y;
      xyz[3 * i + 2] = _v.z;
    }

    const ids = g.index;
    const indices = ids?.array;
    const count = ids?.count ?? p.count;

    for (let i = 0; i < count; i += 3) {
      const a = (indices ? indices[i] : i) * 3;
      const b = (indices ? indices[i + 1] : i + 1) * 3;
      const c = (indices ? indices[i + 2] : i + 2) * 3;
      const ax = xyz[a], ay = xyz[a + 1], az = xyz[a + 2];
      const bx = xyz[b], by = xyz[b + 1], bz = xyz[b + 2];
      const cx = xyz[c], cy = xyz[c + 1], cz = xyz[c + 2];

      const lo = Math.min(ay, by, cy);
      const hi = Math.max(ay, by, cy);
      if (hi < -2.0 || lo > 26.0) continue;

      const x1 = bx - ax, y1 = by - ay, z1 = bz - az;
      const x2 = cx - ax, y2 = cy - ay, z2 = cz - az;
      const nx = y1 * z2 - z1 * y2;
      const ny = z1 * x2 - x1 * z2;
      const nz = x1 * y2 - y1 * x2;
      const L = Math.hypot(nx, ny, nz);
      if (L < 1e-6) continue;

      const up = ny / L;
      const minX = Math.min(ax, bx, cx), maxX = Math.max(ax, bx, cx);
      const minZ = Math.min(az, bz, cz), maxZ = Math.max(az, bz, cz);
      const spanX = maxX - minX, spanZ = maxZ - minZ;

      const isFloorCandidate =
        !rock &&
        !isMicroProp &&
        (isInterior
          ? up > 0.56 && L > 0.002 && lo >= -0.35
          : (road || hill || (bridge && (bridgeFloor || spanX > 2.2 || spanZ > 2.2)) || (summit && summitFloor) || stair || hi < 0.42 || hi > 9.5) &&
            (up > 0.56 || (road && hi < 0.35 && Math.abs(up) > 0.97)) &&
            lo >= -0.25 && L > 0.0012);

      // Rooftops & upper terraces (>9.5m) also act as helicopter / parachute landing floors
      const isSolidShell = !isInterior && building && Math.abs(up) > 0.97 && L > 0.065;
      const isWall = !isMicroProp && hi > -0.1 && ((!isFloorCandidate && Math.abs(up) < 0.58) || (up < -0.58 && hi > 0.39 && lo < 18));

      const face = {
        v: [ax, ay, az, bx, by, bz, cx, cy, cz],
        minX, maxX, minZ, maxZ, lo, hi,
        nx, ny, nz,
        inv: ny ? -1 / ny : 0,
        naturalSlope,
        role,
        rayStamp: 0,
      };
      this.faceCount++;

      if (isFloorCandidate) {
        this._store(face, 'floor');
        this.floorCount++;
        this.bounds.expandByPoint(_v.set(ax, ay, az));
        this.bounds.expandByPoint(_v.set(bx, by, bz));
        this.bounds.expandByPoint(_v.set(cx, cy, cz));
        if (!isInterior && L > 3 && road) {
          this.samples.push([(ax + bx + cx) / 3, (az + bz + cz) / 3]);
        }
      }
      if (isWall) {
        this._store(face, 'wall', RADIUS);
        this.wallCount++;
      }
      if (isSolidShell) {
        this._store(face, 'shell');
      }
      // Store larger triangles in ray index for ultra-fast bullet & LOS raycasting
      if ((isFloorCandidate || isWall) && L > 0.004) {
        this._store(face, 'ray');
      }
    }
  }

  ingestCampus(root) {
    root.updateMatrixWorld(true);
    const isCampus = root.children.some((o) => /总图|教学区/.test(o.userData?.name || o.name));
    for (const owner of root.children) {
      const name = owner.userData?.name || owner.name || '';
      const type = /^~?(cam[012]|cedar|willow|gold)(?:[.\d_]|$)/i.test(name)
        ? 'tree'
        : /^~?car[0-9]/i.test(name)
        ? 'car'
        : /^~?hedge/i.test(name)
        ? 'hedge'
        : null;
      if (type) {
        this._addProxy(owner, type);
        continue;
      }
      if (isCampus && (/菖蒲芒苇|岸坡低灌|零星荷叶|铭牌|檐顶校庆|四盏红灯笼/.test(name) || !/｜|南门/.test(name))) {
        continue;
      }
      owner.traverse((o) => {
        if (o.isMesh) this._ingestMesh(o, name, false);
      });
    }
  }

  ingestInteriors(root) {
    root.updateMatrixWorld(true);
    root.traverse((o) => {
      if (!o.isMesh) return;
      const name = o.name || o.parent?.name || 'interior';
      // Desks, dining tables, stools, bleachers, bikes & scooters become lightweight box proxies rather than thousands of tiny wall triangles
      if (/课桌|餐桌|单车|自行车|踏板车|回收车|塑料凳|吹塑联椅|乒乓球桌/.test(name)) {
        this._addProxy(o, 'car');
        return;
      }
      this._ingestMesh(o, name, true);
    });
  }

  /**
   * V7.5 统一全校模型碰撞建树（对齐上游 src/viewer/terrain.js 精度规范：
   * treadStrip 窄踏面保留、minArea2 倒角细条过滤、skipcol 零开销跳过、家具仅墙非地、嵌套楼板免壳检）
   */
  _ingestV75Mesh(mesh, ownerName) {
    const g = mesh.geometry;
    const p = g?.attributes?.position;
    if (!p) return;
    const matName = mesh.material?.name || '';
    if (/Water375845|砚池.*@|@375845/i.test(matName) || ownerName.startsWith('v75_water_')) {
      // Index true V7.5 pond water polygon triangles into bucket.water so we know exact shoreline vs Bijiashan hill!
      const xyzW = new Float32Array(p.count * 3);
      const ew = mesh.matrixWorld.elements;
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i), py = p.getY(i), pz = p.getZ(i);
        xyzW[3 * i] = ew[0] * px + ew[4] * py + ew[8] * pz + ew[12];
        xyzW[3 * i + 1] = ew[1] * px + ew[5] * py + ew[9] * pz + ew[13];
        xyzW[3 * i + 2] = ew[2] * px + ew[6] * py + ew[10] * pz + ew[14];
      }
      const idsW = g.index;
      const idxW = idsW?.array;
      const cntW = idsW?.count ?? p.count;
      for (let i = 0; i < cntW; i += 3) {
        const ia = (idxW ? idxW[i] : i) * 3;
        const ib = (idxW ? idxW[i + 1] : i + 1) * 3;
        const ic = (idxW ? idxW[i + 2] : i + 2) * 3;
        const ax = xyzW[ia], ay = xyzW[ia + 1], az = xyzW[ia + 2];
        const bx = xyzW[ib], by = xyzW[ib + 1], bz = xyzW[ib + 2];
        const cx = xyzW[ic], cy = xyzW[ic + 1], cz = xyzW[ic + 2];
        const x1 = bx - ax, y1 = by - ay, z1 = bz - az;
        const x2 = cx - ax, y2 = cy - ay, z2 = cz - az;
        const ny = z1 * x2 - x1 * z2;
        if (Math.abs(ny) < 1e-6) continue;
        this._store({
          v: [ax, ay, az, bx, by, bz, cx, cy, cz],
          minX: Math.min(ax, bx, cx), maxX: Math.max(ax, bx, cx),
          minZ: Math.min(az, bz, cz), maxZ: Math.max(az, bz, cz),
          lo: Math.min(ay, by, cy), hi: Math.max(ay, by, cy),
          ny, inv: -1 / ny,
        }, 'water');
      }
      return;
    }
    if (ownerName.startsWith('v75_skipcol_')) return;

    const isHillside = ownerName.startsWith('v75_hillside_');
    const isBridgeHill = isHillside || ownerName.startsWith('v75_bridgehill_');
    const isStair = ownerName.startsWith('v75_stair_');
    const isBasement = ownerName.startsWith('v75_basement_');
    const isRoad = ownerName.startsWith('v75_road_');
    const isFurn = ownerName.startsWith('v75_furn_');
    const isOrnament = ownerName.startsWith('v75_ornament_');
    const isInterior = ownerName.startsWith('v75_ind_struct_');
    const isExtStruct = ownerName.startsWith('v75_ext_struct_');

    const minArea2 = isBridgeHill
      ? 1e-6
      : isStair || isBasement
      ? 0.0036
      : isFurn
      ? 0.011
      : 0.018;

    const colAttr = g.getAttribute('color');
    const roleBytes =
      colAttr?.isInterleavedBufferAttribute && colAttr.data?.stride === 4 && colAttr.data.array instanceof Uint8Array
        ? colAttr.data.array
        : null;
    const fallbackRole = inferSurfaceRole(ownerName, matName);

    const xyz = new Float32Array(p.count * 3);
    const e = mesh.matrixWorld.elements;
    for (let i = 0; i < p.count; i++) {
      const px = p.getX(i), py = p.getY(i), pz = p.getZ(i);
      xyz[3 * i] = e[0] * px + e[4] * py + e[8] * pz + e[12];
      xyz[3 * i + 1] = e[1] * px + e[5] * py + e[9] * pz + e[13];
      xyz[3 * i + 2] = e[2] * px + e[6] * py + e[10] * pz + e[14];
    }

    const ids = g.index;
    const indices = ids?.array;
    const count = ids?.count ?? p.count;

    for (let i = 0; i < count; i += 3) {
      const ia = indices ? indices[i] : i;
      const ib = indices ? indices[i + 1] : i + 1;
      const ic = indices ? indices[i + 2] : i + 2;
      const a = ia * 3, b = ib * 3, c = ic * 3;
      const ax = xyz[a], ay = xyz[a + 1], az = xyz[a + 2];
      const bx = xyz[b], by = xyz[b + 1], bz = xyz[b + 2];
      const cx = xyz[c], cy = xyz[c + 1], cz = xyz[c + 2];

      const lo = Math.min(ay, by, cy);
      const hi = Math.max(ay, by, cy);
      if (!isBasement && !isBridgeHill && hi < -0.15) continue;
      if (lo > 48.0) continue;

      const x1 = bx - ax, y1 = by - ay, z1 = bz - az;
      const x2 = cx - ax, y2 = cy - ay, z2 = cz - az;
      const nx = y1 * z2 - z1 * y2;
      const ny = z1 * x2 - x1 * z2;
      const nz = x1 * y2 - y1 * x2;
      const area2 = nx * nx + ny * ny + nz * nz;

      const treadStrip = isStair && (hi - lo) < 0.00025 && ny > 0.037;
      if (area2 < minArea2 && !treadStrip) continue;

      const area = Math.sqrt(area2);
      if (area < 1e-6) continue;
      const up = ny / area;

      const isFloorCandidate =
        !isFurn &&
        !isOrnament &&
        (up > 0.57 || (isRoad && hi < 0.34 && up < -0.98)) &&
        (isBridgeHill || (isRoad && hi < 0.40) || ny > 0.049 || treadStrip) &&
        (isBasement || isBridgeHill || lo >= -0.15);

      const isSolidShell = isExtStruct && Math.abs(up) > 0.97 && area > 0.065;
      const isWall =
        (Math.abs(up) < 0.58 && (hi - lo > 0.08 || area > 0.056)) ||
        (up < -0.58 && area > 0.048 && (isBasement || hi > 0.36));

      if (!isFloorCandidate && !isWall && !isSolidShell) continue;

      const minX = Math.min(ax, bx, cx), maxX = Math.max(ax, bx, cx);
      const minZ = Math.min(az, bz, cz), maxZ = Math.max(az, bz, cz);
      const earth = isBridgeHill || hi < 0.39;
      const flags =
        (isStair ? F_STAIR : 0) |
        (earth ? F_OUTDOOR : 0) |
        (isHillside ? F_HILLSIDE : 0) |
        (isInterior || (!isExtStruct && !isRoad && ny > 0.22) ? F_INTERIOR : 0);

      let role = fallbackRole;
      if (roleBytes) {
        const rb = roleBytes[ia * 4 + 3];
        if (rb > 0 && rb < ROLE_BYTE_TO_AUDIO.length) role = ROLE_BYTE_TO_AUDIO[rb];
      }

      const face = {
        v: [ax, ay, az, bx, by, bz, cx, cy, cz],
        minX, maxX, minZ, maxZ, lo, hi,
        nx, ny, nz,
        inv: Math.abs(ny) > 1e-8 ? -1 / ny : 0,
        naturalSlope: isHillside,
        flags,
        role,
        rayStamp: 0,
      };
      this.faceCount++;

      if (isFloorCandidate) {
        this._store(face, 'floor');
        this.floorCount++;
        this.bounds.expandByPoint(_v.set(minX, lo, minZ));
        this.bounds.expandByPoint(_v.set(maxX, hi, maxZ));
        if (area > 3 && isRoad) {
          this.samples.push([(ax + bx + cx) / 3, (az + bz + cz) / 3]);
        }
      }
      if (isWall) {
        this._store(face, 'wall', RADIUS);
        this.wallCount++;
      }
      if (isSolidShell) {
        this._store(face, 'shell');
      }
      if ((isFloorCandidate || isWall) && area > 0.015) {
        this._store(face, 'ray');
      }
    }
  }

  ingestV75Sector(root) {
    this.v75Unified = true;
    root.updateMatrixWorld(true);
    for (const owner of root.children) {
      const name = owner.userData?.name || owner.name || '';
      if (name.startsWith('v75_skipcol_')) continue;
      const type = /^~?(cam[012]|cedar|willow|gold)(?:[.\d_]|$)/i.test(name)
        ? 'tree'
        : /^~?car[0-9]/i.test(name)
        ? 'car'
        : /^~?hedge/i.test(name)
        ? 'hedge'
        : null;
      if (type) {
        this._addProxy(owner, type);
        continue;
      }
      // Repeated furniture instanced templates become lightweight OBB proxies (desks/chairs/tables) instead of thousands of wall triangles
      if (name.startsWith('v75_furn_inst_')) {
        this._addProxy(owner, 'car');
        continue;
      }
      owner.traverse((o) => {
        if (o.isMesh) {
          const mname = o.name && o.name.startsWith('v75_') ? o.name : name;
          this._ingestV75Mesh(o, mname);
        }
      });
    }
  }

  /**
   * 将 1.4km 丹阳老城外环道路、停机坪坡道、练湖木栈道与96栋外环建筑/集装箱纳入空间碰撞哈希与弹道射线索引
   */
  ingestUrbanRing(urbanRing) {
    if (!urbanRing) return;
    const addQuadFloor = (minX, maxX, minZ, maxZ, y, role) => {
      // Split large floors into 32m tiles so DDA raycast & spatial hash stay ultra-fast
      const step = 32;
      for (let x0 = minX; x0 < maxX; x0 += step) {
        const x1 = Math.min(maxX, x0 + step);
        for (let z0 = minZ; z0 < maxZ; z0 += step) {
          const z1 = Math.min(maxZ, z0 + step);
          const tris = [
            [x0, y, z0, x0, y, z1, x1, y, z1],
            [x0, y, z0, x1, y, z1, x1, y, z0],
          ];
          for (const v of tris) {
            const x1v = v[3] - v[0], y1v = v[4] - v[1], z1v = v[5] - v[2];
            const x2v = v[6] - v[0], y2v = v[7] - v[1], z2v = v[8] - v[2];
            const nx = y1v * z2v - z1v * y2v;
            const ny = z1v * x2v - x1v * z2v;
            const nz = x1v * y2v - y1v * x2v;
            const face = {
              v,
              minX: x0, maxX: x1, minZ: z0, maxZ: z1,
              lo: y, hi: y,
              nx, ny, nz,
              inv: ny ? -1 / ny : 0,
              naturalSlope: false,
              role: role || 'stone',
              rayStamp: 0,
            };
            this._store(face, 'floor');
            this._store(face, 'ray');
            this.floorCount++;
            this.faceCount++;
          }
        }
      }
    };

    for (const r of urbanRing.floorRects || []) {
      addQuadFloor(r.minX, r.maxX, r.minZ, r.maxZ, r.y, r.role);
    }

    // V8.0 Sloped bridge decks & hydrophilic canal steps (raw triangles stored directly into floor + ray!)
    for (const st of urbanRing.slopedTris || []) {
      const v = st.v;
      const e1x = v[3] - v[0], e1y = v[4] - v[1], e1z = v[5] - v[2];
      const e2x = v[6] - v[0], e2y = v[7] - v[1], e2z = v[8] - v[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const len = Math.hypot(nx, ny, nz);
      if (len < 1e-6) continue;
      const face = {
        v: ny === (e1z * e2x - e1x * e2z) ? v : [v[0], v[1], v[2], v[6], v[7], v[8], v[3], v[4], v[5]],
        minX: Math.min(v[0], v[3], v[6]), maxX: Math.max(v[0], v[3], v[6]),
        minZ: Math.min(v[2], v[5], v[8]), maxZ: Math.max(v[2], v[5], v[8]),
        lo: Math.min(v[1], v[4], v[7]), hi: Math.max(v[1], v[4], v[7]),
        nx, ny, nz,
        inv: Math.abs(ny) > 1e-8 ? -1 / ny : 0,
        naturalSlope: false,
        flags: (st.isBridge ? F_BRIDGE : 0) | (st.isStair ? F_STAIR : 0),
        role: st.role || 'stone',
        rayStamp: 0,
      };
      this._store(face, 'floor');
      this._store(face, 'ray');
      this.floorCount++;
      this.faceCount++;
    }

    for (const b of urbanRing.collidableBoxes || []) {
      const proxy = {
        x: b.cx, z: b.cz,
        ux: 1, uz: 0, vx: 0, vz: 1,
        rx: b.hx, rz: b.hz,
        lo: b.lo, hi: b.hi,
        minX: b.cx - b.hx, maxX: b.cx + b.hx,
        minZ: b.cz - b.hz, maxZ: b.cz + b.hz,
        round: false,
        kind: b.kind || 'building',
      };
      this._store(proxy, 'proxy', RADIUS);
      this.proxyCount++;

      // Also add 4 side walls to bullet ray index so bullets spark & stop on containers/outer buildings!
      const x0 = b.cx - b.hx, x1 = b.cx + b.hx;
      const z0 = b.cz - b.hz, z1 = b.cz + b.hz;
      const y0 = b.lo, y1 = b.hi;
      const wallQuads = [
        [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]],
        [[x1, y0, z1], [x0, y0, z1], [x0, y1, z1], [x1, y1, z1]],
        [[x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]],
        [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]],
      ];
      for (const q of wallQuads) {
        const pair = [
          [...q[0], ...q[1], ...q[2]],
          [...q[0], ...q[2], ...q[3]],
        ];
        for (const v of pair) {
          const e1x = v[3] - v[0], e1y = v[4] - v[1], e1z = v[5] - v[2];
          const e2x = v[6] - v[0], e2y = v[7] - v[1], e2z = v[8] - v[2];
          const nx = e1y * e2z - e1z * e2y;
          const ny = e1z * e2x - e1x * e2z;
          const nz = e1x * e2y - e1y * e2x;
          const f = {
            v,
            minX: Math.min(v[0], v[3], v[6]),
            maxX: Math.max(v[0], v[3], v[6]),
            minZ: Math.min(v[2], v[5], v[8]),
            maxZ: Math.max(v[2], v[5], v[8]),
            lo: y0, hi: y1,
            nx, ny, nz, inv: 0,
            naturalSlope: false,
            role: b.kind === 'container' ? 'metal' : 'stone',
            rayStamp: 0,
          };
          this._store(f, 'ray');
        }
      }
    }
  }

  /**
   * V8.0 丹阳主城六大地标量化 GLB 碰撞建树（支持万善塔 7F 46.7m 攀登楼梯、万善大桥/开泰桥立体水陆桥面、医院 58m 停机坪、丹阳站与眼镜城可步入中庭）
   */
  ingestDanyangHeroes(heroRoot) {
    if (!heroRoot) return;
    heroRoot.updateMatrixWorld(true);
    heroRoot.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const g = mesh.geometry;
      const p = g?.attributes?.position;
      if (!p) return;
      const name = `${mesh.name || ''} ${mesh.parent?.name || ''}`;
      if (/skipcol|water|spire|canopy_trim|sign_text|train_glass/i.test(name)) return;
      const isBridge = /bridge|deck|ramp|arch/i.test(name);
      const isStair = /stair|step|pagoda_floor|balcony/i.test(name);
      const isFloorOnly = /walk|floor|pad|deck|ramp|stair|step|plaza|platform/i.test(name);
      const role = /wood|timber|pagoda_rail/i.test(name)
        ? 'wood'
        : /steel|truss|rail|train|sluice/i.test(name)
        ? 'metal'
        : /glass|curtain/i.test(name)
        ? 'glass'
        : 'stone';

      const xyz = new Float32Array(p.count * 3);
      const e = mesh.matrixWorld.elements;
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i), py = p.getY(i), pz = p.getZ(i);
        xyz[3 * i] = e[0] * px + e[4] * py + e[8] * pz + e[12];
        xyz[3 * i + 1] = e[1] * px + e[5] * py + e[9] * pz + e[13];
        xyz[3 * i + 2] = e[2] * px + e[6] * py + e[10] * pz + e[14];
      }
      const ids = g.index;
      const indices = ids?.array;
      const count = ids?.count ?? p.count;
      for (let i = 0; i < count; i += 3) {
        const ia = (indices ? indices[i] : i) * 3;
        const ib = (indices ? indices[i + 1] : i + 1) * 3;
        const ic = (indices ? indices[i + 2] : i + 2) * 3;
        const ax = xyz[ia], ay = xyz[ia + 1], az = xyz[ia + 2];
        const bx = xyz[ib], by = xyz[ib + 1], bz = xyz[ib + 2];
        const cx = xyz[ic], cy = xyz[ic + 1], cz = xyz[ic + 2];
        const lo = Math.min(ay, by, cy);
        const hi = Math.max(ay, by, cy);
        if (hi < -2.2 || lo > 112.0) continue;
        const x1 = bx - ax, y1 = by - ay, z1 = bz - az;
        const x2 = cx - ax, y2 = cy - ay, z2 = cz - az;
        const nx = y1 * z2 - z1 * y2;
        const ny = z1 * x2 - x1 * z2;
        const nz = x1 * y2 - y1 * x2;
        const area = Math.hypot(nx, ny, nz);
        if (area < 0.008) continue;
        const up = ny / area;
        const isFloor = up > 0.54;
        const isWall = !isFloorOnly && ((Math.abs(up) < 0.56 && hi - lo > 0.14) || (up < -0.58 && !isBridge && hi > 0.4));
        if (!isFloor && !isWall) continue;
        const face = {
          v: [ax, ay, az, bx, by, bz, cx, cy, cz],
          minX: Math.min(ax, bx, cx), maxX: Math.max(ax, bx, cx),
          minZ: Math.min(az, bz, cz), maxZ: Math.max(az, bz, cz),
          lo, hi,
          nx, ny, nz,
          inv: Math.abs(ny) > 1e-8 ? -1 / ny : 0,
          naturalSlope: false,
          flags: (isBridge ? F_BRIDGE : 0) | (isStair ? F_STAIR : 0) | F_INTERIOR,
          role,
          rayStamp: 0,
        };
        this.faceCount++;
        if (isFloor) {
          this._store(face, 'floor');
          this.floorCount++;
        }
        if (isWall) {
          this._store(face, 'wall', RADIUS);
          this.wallCount++;
        }
        if (area > 0.04) this._store(face, 'ray');
      }
    });
  }

  /** 查询当前点是否存在高于水面的自然山体/干陆地面（用于严格区分笔架山陆地与真正水面，绝不误判水底！） */
  findHillSurfaceAbove(x, z, refY, maxRise = 7.2) {
    const bucket = this._cellAt(x, z);
    if (!bucket) return null;
    let best = -Infinity;
    const floors = bucket.floor;
    for (let i = 0; i < floors.length; i++) {
      const f = floors[i];
      if (!f.naturalSlope && !(f.flags & F_HILLSIDE)) continue;
      if (f.hi < refY - 0.05 || f.lo > refY + maxRise) continue;
      const y = atXZ(f, x, z);
      if (y !== null && y >= refY - 0.05 && y <= refY + maxRise && y > best) {
        best = y;
      }
    }
    return best === -Infinity ? null : best;
  }

  /** 判断 (x,z) 是否为真正可入水的开放水域（排除笔架山山体与干陆台基，但保留拱桥/跨河桥下方通航水域！） */
  isOpenWaterAt(x, z, refY = WATER_Y) {
    if (!isInWaterXZ(x, z)) return false;
    // In Yan Pond, if a solid hillside surface exists above WATER_Y, it is dry Bijiashan land, NEVER water!
    if (isInPondXZ(x, z)) {
      const hill = this.findHillSurfaceAbove(x, z, WATER_Y - 0.25, 9.5);
      if (hill !== null && hill > WATER_Y + 0.08) return false;
      const bucket = this._cellAt(x, z);
      if (bucket && bucket.water && bucket.water.length > 0) {
        let onWaterTri = false;
        for (let i = 0; i < bucket.water.length; i++) {
          if (atXZ(bucket.water[i], x, z) !== null) { onWaterTri = true; break; }
        }
        if (!onWaterTri) {
          // If no actual pond water triangle covers (x, z) AND there's dry ground above waterline, it's dry shore/plaza!
          const dryY = this.floorAt(x, z, WATER_Y + 4.0, WATER_Y + 0.05, undefined, false);
          if (dryY !== null && refY >= WATER_Y - 0.35) return false;
        }
      }
    }
    return true;
  }

  floorAt(x, z, limit = Infinity, min = -Infinity, hint = undefined, forbidSteepSlope = false) {
    const dynY = this._dynamicPlatformSampler ? this._dynamicPlatformSampler.sampleFloorAt(x, z, limit, min) : null;
    const bucket = this._cellAt(x, z);
    if (!bucket) {
      this._lastFloorFlags = 0;
      return dynY;
    }
    let best = -Infinity;
    let bestCost = Infinity;
    let flags = 0;
    const useHint = Number.isFinite(hint);
    if (dynY !== null) {
      best = dynY;
      bestCost = useHint ? Math.max(0, Math.abs(dynY - hint) - 0.25) - 0.001 * dynY : -dynY;
    }
    const floors = bucket.floor;
    for (let i = 0; i < floors.length; i++) {
      const f = floors[i];
      if (forbidSteepSlope && f.naturalSlope && f.hi > limit + 1e-4) {
        const top = atXZ(f, x, z);
        if (top !== null && top > limit + 1e-4) {
          this._lastFloorFlags = 0;
          return null;
        }
      }
      if (f.lo > limit || f.hi < min) continue;
      if (!useHint && f.hi <= best - 0.012) continue;
      const y = atXZ(f, x, z);
      if (y === null || y > limit + 1e-4 || y < min - 1e-4) continue;
      const fFlags = f.flags || 0;
      const cost = useHint ? Math.max(0, Math.abs(y - hint) - 0.25) - 0.001 * y : -y;
      if (cost < bestCost) {
        bestCost = cost;
        best = y;
        flags = fFlags;
      } else if (Math.abs(y - best) < 0.012) {
        flags |= fFlags;
      }
    }
    this._lastFloorFlags = best === -Infinity ? 0 : flags;
    return best === -Infinity ? null : best;
  }

  /**
   * V7.5 扫掠头部净空探测（对齐 terrain.js limitLift，精准拦截薄门楣与楼梯底板）
   */
  limitLift(pos, extra, headHeight = STAND_HEAD, radius = RADIUS) {
    if (!(extra > 0) || !Number.isFinite(extra)) return 0;
    const bucket = this._cellAt(pos.x, pos.z);
    if (!bucket) return extra;
    const top = pos.y + headHeight;
    let limit = extra;
    const walls = bucket.wall;
    for (let i = 0; i < walls.length; i++) {
      const w = walls[i];
      if (w.hi < top || w.lo >= top + limit) continue;
      if (!intersectsBody(w, pos.x, pos.z, top - 0.0001, top + limit, radius, _tmpContact)) continue;
      let lo = 0, hi = limit;
      while (hi - lo > 0.001) {
        const mid = (lo + hi) * 0.5;
        if (intersectsBody(w, pos.x, pos.z, top - 0.0001, top + mid, radius, _tmpContact)) hi = mid;
        else lo = mid;
      }
      limit = lo;
      if (!limit) break;
    }
    return limit;
  }

  /**
   * 向上探测头顶最低天花板 / 楼板底面 / 门梁高度（V7.6 严格校验朝下法线 <= -0.35，彻底杜绝贴墙/斜坡/楼梯奔跑误判头顶空间不足！）
   */
  ceilingAt(x, z, footY, maxReach = 5.2) {
    let lowest = Infinity;
    const minY = footY + 1.02;
    const maxY = footY + maxReach;

    // 1. Check upward ray against TRUE downward-facing ceilings / undersides / lintels only
    if (maxReach > 1.08) {
      _upOrig.set(x, minY, z);
      const hit = this.raycastWorld(_upOrig, _upDir, maxReach - 1.02, _upHit);
      if (hit && hit.normal.y <= -0.35 && hit.point.y >= footY + 1.18 && hit.point.y < lowest) {
        lowest = hit.point.y;
      }
    }

    // 2. Also inspect upper floor slabs directly above this cell (skip slopes & continuous stair treads)
    const bucket = this._cellAt(x, z);
    if (bucket) {
      const floors = bucket.floor;
      for (let i = 0; i < floors.length; i++) {
        const f = floors[i];
        if (f.naturalSlope || (f.flags & F_STAIR)) continue;
        if (f.hi < footY + 1.28 || f.lo > maxY) continue;
        const y = atXZ(f, x, z);
        if (y !== null && y >= footY + 1.28 && y <= maxY && y < lowest) {
          lowest = y;
        }
      }
    }
    return lowest === Infinity ? null : lowest;
  }

  /**
   * 检查下蹲状态下头顶是否有足够站立净空（防止在课桌/低梁/楼梯底下强制起立穿模）
   */
  canStandUp(x, y, z, radius = RADIUS) {
    const ceil = this.ceilingAt(x, z, y, STAND_HEAD + 0.25);
    if (ceil !== null && ceil < y + STAND_HEAD + 0.08) return false;
    return !this.blocked(x, y, z, STAND_HEAD, radius);
  }

  /**
   * 返回脚下真实地面材质（供不同材质脚步声与黄铜弹壳弹跳音区分）
   */
  surfaceRoleAt(x, z, y) {
    if (isInWaterXZ(x, z) && y < WATER_Y - 0.12) return 'water';
    const bucket = this._cellAt(x, z);
    if (!bucket) return 'stone';
    let bestY = -Infinity;
    let bestRole = 'stone';
    const floors = bucket.floor;
    for (let i = 0; i < floors.length; i++) {
      const f = floors[i];
      if (f.lo > y + STEP_HEIGHT || f.hi < y - 0.65) continue;
      const fy = atXZ(f, x, z);
      if (fy !== null && fy <= y + STEP_HEIGHT + 1e-4 && fy >= y - 0.65 && fy > bestY) {
        bestY = fy;
        bestRole = f.role || 'stone';
      }
    }
    return bestRole;
  }

  /**
   * V5.7 查询刚性道具代理（课桌、餐桌、栏杆、集装箱、停放车辆等，不含灌木与树干）顶部可攀爬/翻越高度
   */
  proxyTopAt(x, z, minY = -Infinity, maxY = Infinity) {
    const bucket = this._cellAt(x, z);
    if (!bucket) return null;
    let best = -Infinity;
    const proxies = bucket.proxy;
    for (let i = 0; i < proxies.length; i++) {
      const p = proxies[i];
      if (p.kind === 'hedge' || p.kind === 'tree') continue;
      if (p.hi < minY || p.hi > maxY || p.hi <= best) continue;
      const dx = x - p.x;
      const dz = z - p.z;
      const u = dx * p.ux + dz * p.uz;
      const v = dx * p.vx + dz * p.vz;
      const ru = p.rx + 0.08;
      const rv = p.rz + 0.08;
      if (p.round) {
        if ((u / ru) ** 2 + (v / rv) ** 2 > 1) continue;
      } else if (Math.abs(u) > ru || Math.abs(v) > rv) {
        continue;
      }
      best = p.hi;
    }
    return best === -Infinity ? null : best;
  }

  /**
   * V5.7 软灌木 / 绿篱身体重叠穿透度检测（0..1，供灌木枝叶拨动音效、树叶飞散 VFX 与轻度阻尼交互）
   */
  queryFoliageOverlap(x, y, z, radius = 0.36) {
    const bucket = this._cellAt(x, z);
    if (!bucket) return 0;
    let best = 0;
    const proxies = bucket.proxy;
    for (let i = 0; i < proxies.length; i++) {
      const p = proxies[i];
      if (p.kind !== 'hedge') continue;
      if (y + 1.45 <= p.lo || y + 0.12 >= p.hi) continue;
      const dx = x - p.x;
      const dz = z - p.z;
      const u = dx * p.ux + dz * p.uz;
      const v = dx * p.vx + dz * p.vz;
      const ru = p.rx + radius;
      const rv = p.rz + radius;
      const nDist = Math.hypot(u / Math.max(0.1, ru), v / Math.max(0.1, rv));
      if (nDist < 1) {
        const pen = 1 - nDist;
        if (pen > best) best = pen;
      }
    }
    return best;
  }

  /**
   * V8.0 全水域丝滑撑岸上岸探测器（砚池 / 练湖 / 京杭大运河 / 简渎河）：
   * 相对水面高度 WATER_Y（而非沉水脚底）前向扇形探测 0.48~2.25m 内的干陆岸堤、码头、石阶或桥沿，
   * 严格验证上岸点无墙体/头顶穿模，生成丝滑两段式撑岸攀爬轨迹！
   */
  probeWaterEdgeClimb(pos, fwdX, fwdZ) {
    const fLen = Math.hypot(fwdX, fwdZ);
    if (!pos || fLen < 1e-4) return null;
    // Must be near water surface (floating or surfacing, not deep on the -4.3m seabed)
    if (pos.y < WATER_Y - 1.95) return null;
    const baseFx = fwdX / fLen;
    const baseFz = fwdZ / fLen;
    const yawOffsets = [0, 0.36, -0.36, 0.72, -0.72];
    const probeDists = [0.50, 0.80, 1.12, 1.48, 1.86, 2.22];

    for (let ai = 0; ai < yawOffsets.length; ai++) {
      const ang = yawOffsets[ai];
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const fx = baseFx * ca - baseFz * sa;
      const fz = baseFx * sa + baseFz * ca;
      const rx = -fz, rz = fx;

      for (let pi = 0; pi < probeDists.length; pi++) {
        const d = probeDists[pi];
        const cx = pos.x + fx * d;
        const cz = pos.z + fz * d;
        // Look for any walkable dry bank / dock / stair / stone rim above waterline
        const floorY = this.floorAt(cx, cz, WATER_Y + 2.50, WATER_Y - 0.38, WATER_Y + 0.95, false);
        const proxyY = this.proxyTopAt(cx, cz, WATER_Y - 0.35, WATER_Y + 2.20);
        const bankY = Math.max(floorY ?? -Infinity, proxyY ?? -Infinity);
        if (!Number.isFinite(bankY)) continue;
        // Target must actually be dry (above waterline or outside deep water!)
        const targetOpenWater = this.isOpenWaterAt(cx, cz, bankY);
        if (targetOpenWater && bankY < WATER_Y + 0.10) continue;

        // Step 0.30m inland from the crest edge so player lands squarely on solid ground and never slides back into water
        const landX = cx + fx * 0.30;
        const landZ = cz + fz * 0.30;
        const inlandY = this.floorAt(landX, landZ, bankY + 0.55, bankY - 0.45, bankY, false);
        const finalY = inlandY !== null ? inlandY : bankY;
        const finalX = inlandY !== null ? landX : cx;
        const finalZ = inlandY !== null ? landZ : cz;

        // Verify upper air path above the bank crest isn't blocked by a tall building wall
        let wallBlocked = false;
        _probeDir.set(fx, 0, fz);
        for (const hOff of [0.35, 0.95]) {
          _probeOrig.set(pos.x, finalY + hOff, pos.z);
          const h = this.raycastWorld(_probeOrig, _probeDir, d + 0.25, _probeHitA);
          if (h && h.role !== 'glass' && h.distance < d + 0.05) {
            wallBlocked = true;
            break;
          }
        }
        if (wallBlocked) continue;

        const mustCrouch = !this.canStandUp(finalX, finalY, finalZ);
        const endHead = mustCrouch ? CROUCH_HEAD : STAND_HEAD;
        if (this.blocked(finalX, finalY + 0.05, finalZ, endHead, RADIUS)) continue;
        const endCeil = this.ceilingAt(finalX, finalY, finalZ, STAND_HEAD + 0.25);
        if (endCeil !== null && endCeil < finalY + CROUCH_HEAD + 0.10) continue;

        // Standoff in water right in front of the seawall so vertical pull-up never penetrates the stone bank
        const standD = Math.max(0, d - 0.46);
        const standoffX = pos.x + fx * standD;
        const standoffZ = pos.z + fz * standD;
        return {
          kind: 'mantle',
          fromWater: true,
          startX: pos.x,
          startY: pos.y,
          startZ: pos.z,
          standoffX,
          standoffZ,
          crestX: cx,
          crestY: finalY,
          crestZ: cz,
          handX: cx - fx * 0.10 - rx * 0.16,
          handY: finalY + 0.02,
          handZ: cz - fz * 0.10 - rz * 0.16,
          endX: finalX,
          endY: finalY,
          endZ: finalZ,
          duration: 0.42,
          mustCrouch,
          surface: this.surfaceRoleAt(finalX, finalZ, finalY),
        };
      }
    }
    return null;
  }

  /**
   * V7.6 战术跑酷翻越（Vault: 0.43–1.16m 低障/栏杆/课桌）与高台攀爬（Mantle: 0.43–1.74m 平台/货箱/窗台）四重防穿模/防闪现探测
   */
  probeVaultOrMantle(pos, fwdX, fwdZ) {
    const fLen = Math.hypot(fwdX, fwdZ);
    if (!pos || fLen < 1e-4) return null;
    const fx = fwdX / fLen;
    const fz = fwdZ / fLen;
    const rx = -fz;
    const rz = fx;
    const probeDists = [0.54, 0.78, 0.98];

    const isUpperPathOccluded = (crestY, checkDist) => {
      _probeDir.set(fx, 0, fz);
      for (const hOff of [0.30, 0.92]) {
        _probeOrig.set(pos.x, crestY + hOff, pos.z);
        const h = this.raycastWorld(_probeOrig, _probeDir, checkDist, _probeHitA);
        if (h && h.role !== 'glass' && h.distance < checkDist - 0.04) {
          return true;
        }
      }
      return false;
    };

    for (let pi = 0; pi < probeDists.length; pi++) {
      const d = probeDists[pi];
      const crestX = pos.x + fx * d;
      const crestZ = pos.z + fz * d;
      const floorTop = this.floorAt(crestX, crestZ, pos.y + 1.74, pos.y + 0.43);
      const proxyTop = this.proxyTopAt(crestX, crestZ, pos.y + 0.43, pos.y + 1.74);
      let crestY = Math.max(floorTop ?? -Infinity, proxyTop ?? -Infinity);
      let fromThinWall = false;

      // Also catch thin railing/barrier wall triangles (no top floor slab) in 0.44m..1.18m range!
      if (!Number.isFinite(crestY) && this.blocked(crestX, pos.y, crestZ, STAND_HEAD, RADIUS)) {
        const bucket = this._cellAt(crestX, crestZ);
        if (bucket) {
          let bestHi = -Infinity;
          const walls = bucket.wall;
          for (let wi = 0; wi < walls.length; wi++) {
            const w = walls[wi];
            if (w.hi < pos.y + 0.44 || w.hi > pos.y + 1.18 || w.hi <= bestHi) continue;
            if (intersectsBody(w, crestX, crestZ, pos.y + 0.25, w.hi, RADIUS + 0.14, _tmpContact)) {
              bestHi = w.hi;
            }
          }
          if (Number.isFinite(bestHi) && !this.blocked(crestX, bestHi + 0.05, crestZ, CROUCH_HEAD, RADIUS * 0.88)) {
            crestY = bestHi;
            fromThinWall = true;
          }
        }
      }

      if (!Number.isFinite(crestY)) continue;
      const deltaY = crestY - pos.y;
      if (deltaY < 0.43 || deltaY > 1.74) continue;

      // Guard 1: Walkable continuous staircase / ramp disambiguation — let player run-jump up stairs naturally!
      if (!fromThinWall && proxyTop === null) {
        const midX = pos.x + fx * (d * 0.5);
        const midZ = pos.z + fz * (d * 0.5);
        const midFloor = this.floorAt(midX, midZ, crestY - 0.05, pos.y + 0.08);
        if (
          midFloor !== null &&
          (midFloor - pos.y) <= STEP_HEIGHT + 0.03 &&
          (crestY - midFloor) <= STEP_HEIGHT + 0.08 &&
          !this.blocked(midX, midFloor, midZ, CROUCH_HEAD, RADIUS * 0.9)
        ) {
          continue;
        }
      }

      // Guard 2: Measure obstacle front face standoff point so Phase-1 vertical lift NEVER penetrates the obstacle!
      _probeOrig.set(pos.x, pos.y + Math.min(0.62, deltaY * 0.62), pos.z);
      _probeDir.set(fx, 0, fz);
      const faceHit = this.raycastWorld(_probeOrig, _probeDir, d + 0.12, _probeHitB);
      const rawFaceDist = faceHit ? faceHit.distance : (d - 0.16);
      const standoffDist = Math.max(0.0, Math.min(d - 0.24, rawFaceDist - RADIUS - 0.06));
      const standoffX = pos.x + fx * standoffDist;
      const standoffZ = pos.z + fz * standoffDist;

      // Ensure headroom directly above current standoff & obstacle crest (never clip upper lintels!)
      const startCeil = this.ceilingAt(standoffX, standoffZ, pos.y, deltaY + CROUCH_HEAD + 0.30);
      if (startCeil !== null && startCeil < crestY + CROUCH_HEAD + 0.12) continue;
      const ceilAtCrest = this.ceilingAt(crestX, crestZ, crestY, STAND_HEAD + 0.25);
      if (ceilAtCrest !== null && ceilAtCrest < crestY + CROUCH_HEAD + 0.10) continue;
      if (this.blocked(crestX, crestY + 0.05, crestZ, CROUCH_HEAD, RADIUS * 0.90)) continue;

      // Probe far side for low-obstacle hurdle vault (thin barrier / railing / desk OR 0.48m masonry windowsill)
      if (deltaY <= 1.16) {
        const farDists = [Math.min(1.48, d + 0.66), Math.min(1.82, d + 1.04)];
        for (let fi = 0; fi < farDists.length; fi++) {
          const farD = farDists[fi];
          const farX = pos.x + fx * farD;
          const farZ = pos.z + fz * farD;
          const farFloorY = this.floorAt(farX, farZ, crestY + 0.20, pos.y - 0.85);
          const farProxyY = this.proxyTopAt(farX, farZ, pos.y + 0.35, crestY + 0.20);
          const farY = Math.max(farFloorY ?? -Infinity, farProxyY ?? -Infinity);
          if (
            Number.isFinite(farY) &&
            farY <= crestY - 0.28 &&
            !isUpperPathOccluded(crestY, farD + 0.22)
          ) {
            const mustCrouchV = !this.canStandUp(farX, farY, farZ);
            const endHeadV = mustCrouchV ? CROUCH_HEAD : STAND_HEAD;
            if (!this.blocked(farX, farY + 0.04, farZ, endHeadV, RADIUS + 0.03)) {
              const endCeil = this.ceilingAt(farX, farZ, farY, STAND_HEAD + 0.25);
              if (endCeil === null || endCeil >= farY + CROUCH_HEAD + 0.10) {
                return {
                  kind: 'vault',
                  startX: pos.x,
                  startY: pos.y,
                  startZ: pos.z,
                  standoffX,
                  standoffZ,
                  crestX,
                  crestY,
                  crestZ,
                  handX: crestX - fx * 0.10 - rx * 0.18,
                  handY: crestY + 0.02,
                  handZ: crestZ - fz * 0.10 - rz * 0.18,
                  endX: farX,
                  endY: farY,
                  endZ: farZ,
                  duration: farD > 1.35 ? 0.44 : 0.38,
                  mustCrouch: mustCrouchV,
                  surface: this.surfaceRoleAt(crestX, crestZ, crestY),
                };
              }
            }
          }
        }
      }

      // Otherwise check high-ledge climb-up (mantle onto container / platform / stage / wide desk)
      if (!fromThinWall && !isUpperPathOccluded(crestY, d + 0.36)) {
        const landX = crestX + fx * 0.20;
        const landZ = crestZ + fz * 0.20;
        const landSupportFloor = this.floorAt(landX, landZ, crestY + 0.20, crestY - 0.22);
        const landSupportProxy = this.proxyTopAt(landX, landZ, crestY - 0.22, crestY + 0.20);
        const landY = Math.max(landSupportFloor ?? -Infinity, landSupportProxy ?? -Infinity);
        const finalY = Number.isFinite(landY) ? landY : crestY;
        const mustCrouchM = !this.canStandUp(landX, finalY, landZ);
        const endHeadM = mustCrouchM ? CROUCH_HEAD : STAND_HEAD;
        if (!this.blocked(landX, finalY + 0.04, landZ, endHeadM, RADIUS + 0.03)) {
          const endCeil = this.ceilingAt(landX, landZ, finalY, STAND_HEAD + 0.25);
          if (endCeil !== null && endCeil < finalY + CROUCH_HEAD + 0.10) continue;
          return {
            kind: 'mantle',
            startX: pos.x,
            startY: pos.y,
            startZ: pos.z,
            standoffX,
            standoffZ,
            crestX,
            crestY,
            crestZ,
            handX: crestX - fx * 0.10 - rx * 0.18,
            handY: crestY + 0.02,
            handZ: crestZ - fz * 0.10 - rz * 0.18,
            endX: landX,
            endY: finalY,
            endZ: landZ,
            duration: THREE.MathUtils.clamp(0.38 + deltaY * 0.08, 0.40, 0.54),
            mustCrouch: mustCrouchM,
            surface: this.surfaceRoleAt(crestX, crestZ, finalY),
          };
        }
      }
    }
    return null;
  }

  /**
   * V5.7 战术掩体架枪稳镜（顶部栏杆/窗台/课桌俯射 + 墙角/门框侧探）双射线探测
   */
  probeCoverBrace(pos, yaw, pitch = 0, crouch = false) {
    if (!pos) return { braced: false, mode: 'none', peekLift: 0, leanSide: 0, dist: 0, surface: 'stone' };
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const rx = Math.cos(yaw);
    const rz = -Math.sin(yaw);
    _probeDir.set(fx, 0, fz);

    // Case A: Waist/chest-high cover top mount (railing / windowsill / desk / barrier)
    _probeOrig.set(pos.x, pos.y + (crouch ? 0.68 : 1.02), pos.z);
    const chestHit = this.raycastWorld(_probeOrig, _probeDir, 0.98, _probeHitA);
    if (chestHit && chestHit.distance >= 0.18 && chestHit.distance <= 0.96) {
      _probeOrig.set(pos.x, pos.y + (crouch ? 1.34 : 1.60), pos.z);
      const upperHit = this.raycastWorld(_probeOrig, _probeDir, 1.30, _probeHitB);
      if (!upperHit || upperHit.distance > chestHit.distance + 0.45) {
        const ceil = this.ceilingAt(pos.x, pos.z, pos.y, 1.95);
        const maxLift = ceil !== null ? Math.max(0, ceil - (pos.y + 1.15) - 0.12) : 0.22;
        return {
          braced: true,
          mode: 'top',
          peekLift: crouch ? Math.min(0.20, maxLift) : 0,
          leanSide: 0,
          dist: +chestHit.distance.toFixed(3),
          surface: chestHit.role || 'stone',
        };
      }
    }

    // Case B: Vertical wall/doorframe/pillar corner mount (suggests peek lean side)
    const eyeY = pos.y + (crouch ? 1.12 : 1.54);
    _probeOrig.set(pos.x, eyeY, pos.z);
    const centerHit = this.raycastWorld(_probeOrig, _probeDir, 0.90, _probeHitA);
    _probeOrig.set(pos.x - rx * 0.36, eyeY, pos.z - rz * 0.36);
    const leftHit = this.raycastWorld(_probeOrig, _probeDir, 1.35, _probeHitB);
    const leftDist = leftHit ? leftHit.distance : 99;
    const leftRole = leftHit ? leftHit.role : 'stone';
    _probeOrig.set(pos.x + rx * 0.36, eyeY, pos.z + rz * 0.36);
    const rightHit = this.raycastWorld(_probeOrig, _probeDir, 1.35, _probeHitB);
    const rightDist = rightHit ? rightHit.distance : 99;
    const rightRole = rightHit ? rightHit.role : 'stone';

    const leftWall = leftDist < 0.88;
    const rightWall = rightDist < 0.88;
    const centerWall = Boolean(centerHit && centerHit.distance < 0.88);
    if ((centerWall || leftWall) && rightDist > 1.30) {
      return {
        braced: true,
        mode: 'corner',
        peekLift: 0,
        leanSide: 1,
        dist: +(centerWall ? centerHit.distance : leftDist).toFixed(3),
        surface: centerWall ? (centerHit.role || 'stone') : leftRole,
      };
    }
    if ((centerWall || rightWall) && leftDist > 1.30) {
      return {
        braced: true,
        mode: 'corner',
        peekLift: 0,
        leanSide: -1,
        dist: +(centerWall ? centerHit.distance : rightDist).toFixed(3),
        surface: centerWall ? (centerHit.role || 'stone') : rightRole,
      };
    }
    return { braced: false, mode: 'none', peekLift: 0, leanSide: 0, dist: 0, surface: 'stone' };
  }

  blocked(x, y, z, headHeight = STAND_HEAD, radius = RADIUS, raisedBase = -Infinity) {
    const bucket = this._cellAt(x, z);
    if (!bucket) return false; // Allow exploring beyond plinth & high altitude / space
    _contact.x = 0;
    _contact.z = 0;
    const bottom = y + STEP_HEIGHT + 0.02;
    const top = Math.max(y, raisedBase) + headHeight;

    const proxies = bucket.proxy;
    for (let i = 0; i < proxies.length; i++) {
      const p = proxies[i];
      // Soft ornamental foliage (shrubs/hedges) & destroyed dynamic props are walk-through!
      if (p.kind === 'hedge' || p.active === false) continue;
      if (bottom >= p.hi || top <= p.lo) continue;
      const dx = x - p.x, dz = z - p.z;
      const u = dx * p.ux + dz * p.uz;
      const v = dx * p.vx + dz * p.vz;
      let du, dv;
      if (p.round) {
        const ru = p.rx + radius, rv = p.rz + radius;
        if ((u / ru) ** 2 + (v / rv) ** 2 >= 1) continue;
        du = u / (ru * ru);
        dv = v / (rv * rv);
      } else {
        du = u - Math.max(-p.rx, Math.min(p.rx, u));
        dv = v - Math.max(-p.rz, Math.min(p.rz, v));
        if (du * du + dv * dv >= radius * radius) continue;
      }
      const len = Math.hypot(du, dv) || 1;
      _contact.x = (du * p.ux + dv * p.vx) / len;
      _contact.z = (du * p.uz + dv * p.vz) / len;
      return true;
    }

    const walls = bucket.wall;
    for (let i = 0; i < walls.length; i++) {
      if (intersectsBody(walls[i], x, z, bottom, top, radius, _contact)) return true;
    }

    // Inside explicitly modelled open tactical interiors or V7.5 upper/interior slabs,
    // skip legacy street-level closed-building shell winding check!
    if (isInsideOpenZone(x, y, z)) return false;
    if (this.v75Unified && (y > 0.38 || y < -0.15 || (this._lastFloorFlags & F_INTERIOR))) return false;

    let winding = 0;
    const sample = y + 0.88;
    const shells = bucket.shell;
    for (let i = 0; i < shells.length; i++) {
      const f = shells[i];
      if (f.lo > sample) continue;
      const h = atXZ(f, x + 0.00019, z + 0.00013);
      if (h !== null && h < sample) winding += f.ny < 0 ? 1 : -1;
    }
    return winding > 0;
  }

  /**
   * 统计角色周围同时接触的刚性障碍物数量（用于识别墙角/栏杆/桌椅多面夹死）
   */
  countContacts(x, y, z, headHeight = STAND_HEAD, radius = RADIUS + 0.09) {
    const bucket = this._cellAt(x, z);
    if (!bucket) return 0;
    let hits = 0;
    const bottom = y + STEP_HEIGHT + 0.02;
    const top = y + headHeight;
    const proxies = bucket.proxy;
    for (let i = 0; i < proxies.length; i++) {
      const p = proxies[i];
      if (p.kind === 'hedge' || bottom >= p.hi || top <= p.lo) continue;
      const dx = x - p.x, dz = z - p.z;
      const u = dx * p.ux + dz * p.uz;
      const v = dx * p.vx + dz * p.vz;
      if (p.round) {
        const ru = p.rx + radius, rv = p.rz + radius;
        if ((u / ru) ** 2 + (v / rv) ** 2 < 1) hits++;
      } else {
        const du = u - Math.max(-p.rx, Math.min(p.rx, u));
        const dv = v - Math.max(-p.rz, Math.min(p.rz, v));
        if (du * du + dv * dv < radius * radius) hits++;
      }
      if (hits >= 3) return hits;
    }
    const walls = bucket.wall;
    for (let i = 0; i < walls.length; i++) {
      if (intersectsBody(walls[i], x, z, bottom, top, radius, _tmpContact)) {
        hits++;
        if (hits >= 3) return hits;
      }
    }
    return hits;
  }

  _computeEscapePush(x, y, z, headHeight, radius, outVec) {
    outVec.x = 0;
    outVec.z = 0;
    const bucket = this._cellAt(x, z);
    if (!bucket) return 0;
    let count = 0;
    const bottom = y + STEP_HEIGHT + 0.02;
    const top = y + headHeight;

    const proxies = bucket.proxy;
    for (let i = 0; i < proxies.length; i++) {
      const p = proxies[i];
      if (p.kind === 'hedge' || bottom >= p.hi || top <= p.lo) continue;
      const dx = x - p.x, dz = z - p.z;
      const u = dx * p.ux + dz * p.uz;
      const v = dx * p.vx + dz * p.vz;
      let du, dv;
      if (p.round) {
        const ru = p.rx + radius, rv = p.rz + radius;
        if ((u / ru) ** 2 + (v / rv) ** 2 >= 1) continue;
        du = u / (ru * ru);
        dv = v / (rv * rv);
      } else {
        du = u - Math.max(-p.rx, Math.min(p.rx, u));
        dv = v - Math.max(-p.rz, Math.min(p.rz, v));
        if (du * du + dv * dv >= radius * radius) continue;
      }
      const len = Math.hypot(du, dv) || 1;
      outVec.x += (du * p.ux + dv * p.vx) / len;
      outVec.z += (du * p.uz + dv * p.vz) / len;
      count++;
    }

    const walls = bucket.wall;
    for (let i = 0; i < walls.length; i++) {
      if (intersectsBody(walls[i], x, z, bottom, top, radius, _tmpContact)) {
        outVec.x += _tmpContact.x;
        outVec.z += _tmpContact.z;
        count++;
        if (count >= 10) break;
      }
    }
    return count;
  }

  /**
   * V4.0 多接触面迭代脱嵌求解器（彻底消除落地嵌墙、锐角夹角与道具重叠导致的地区卡死！）
   */
  depenetrateCharacter(pos, headHeight = STAND_HEAD, radius = RADIUS) {
    if (!this.blocked(pos.x, pos.y, pos.z, headHeight, radius)) return false;

    for (let iter = 0; iter < 6; iter++) {
      const cnt = this._computeEscapePush(pos.x, pos.y, pos.z, headHeight, radius, _escPush);
      const len = Math.hypot(_escPush.x, _escPush.z);
      if (cnt === 0 || len < 1e-5) break;
      const nx = pos.x + (_escPush.x / len) * 0.095;
      const nz = pos.z + (_escPush.z / len) * 0.095;
      const fy = this.floorAt(nx, nz, pos.y + 0.55, pos.y - 0.65);
      pos.x = nx;
      pos.z = nz;
      if (fy !== null) pos.y = fy;
      if (!this.blocked(pos.x, pos.y, pos.z, headHeight, radius)) return true;
    }

    // Still wedged (e.g. deep V-corner or closed shell overlap): spiral probe on the SAME story
    for (let r = 0.25; r <= 2.6; r += 0.25) {
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI * 2 * i) / 12;
        const xx = pos.x + Math.cos(ang) * r;
        const zz = pos.z + Math.sin(ang) * r;
        const fy = this.floorAt(xx, zz, pos.y + 0.65, pos.y - 0.85);
        if (fy !== null && !this.blocked(xx, fy, zz, headHeight, radius)) {
          pos.x = xx;
          pos.y = fy;
          pos.z = zz;
          return true;
        }
      }
    }
    return false;
  }

  /**
   * V4.0 主动脱困（把被锐角栏杆/多面杂物困住的角色平滑移至同楼层最近开阔安全点，绝不穿层）
   */
  unstuckNearest(pos, headHeight = STAND_HEAD, radius = RADIUS) {
    const lowOrWater = pos.y < -0.15 || isInWaterXZ(pos.x, pos.z);
    // If trapped under a hillside (e.g., Bijiashan), pop straight back onto the hillside surface!
    const hillAbove = this.findHillSurfaceAbove(pos.x, pos.z, pos.y, 8.5);
    if (hillAbove !== null && !this.blocked(pos.x, hillAbove + 0.04, pos.z, headHeight, radius)) {
      pos.y = hillAbove;
      return true;
    }
    const maxR = lowOrWater ? 14.0 : 5.6;
    const upLim = lowOrWater ? 8.5 : 0.95;
    for (let r = 0.4; r <= maxR; r += r < 4.0 ? 0.4 : 0.8) {
      for (let i = 0; i < 16; i++) {
        const ang = (Math.PI * 2 * i) / 16;
        const xx = pos.x + Math.cos(ang) * r;
        const zz = pos.z + Math.sin(ang) * r;
        const fy = this.floorAt(xx, zz, pos.y + upLim, pos.y - 1.25, lowOrWater ? 0.25 : undefined, false);
        if (
          fy !== null &&
          (!lowOrWater || fy > WATER_Y + 0.15) &&
          !this.blocked(xx, fy, zz, headHeight, radius) &&
          this.countContacts(xx, fy, zz, headHeight, radius + 0.14) === 0
        ) {
          pos.x = xx;
          pos.y = fy;
          pos.z = zz;
          return true;
        }
      }
    }
    const safe = this.spawn(pos.x, pos.z, lowOrWater ? 0.4 : pos.y);
    pos.copy(safe);
    return true;
  }

  heightAt(x, z, maxY = Infinity) {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return null;
    const y = this.floorAt(x, z, maxY, -Infinity, undefined, false);
    if (y !== null && !this.blocked(x, y, z)) return y;
    // Allow water swimming surface inside Yan Pond, Lian Lake & Danyang Canals
    if (this.isOpenWaterAt(x, z, WATER_Y)) return pondBasinBedY(x, z);
    return null;
  }

  spawn(x, z, hintY = null) {
    if (this.bounds.isEmpty()) return new THREE.Vector3(x, hintY ?? 0.1, z);
    const hasHint = hintY !== null && Number.isFinite(hintY);
    const maxY = hasHint ? hintY + 1.65 : Infinity;
    const minY = hasHint ? hintY - 1.65 : -Infinity;
    let y = this.floorAt(x, z, maxY, minY, hasHint ? hintY : undefined);
    if (y !== null && !this.blocked(x, y, z)) return new THREE.Vector3(x, y, z);

    // Search outward spiral near requested hintY
    for (let r = 0.25; r <= (hasHint ? 6.0 : 18); r += r < 1.2 ? 0.22 : 0.5) {
      const n = Math.ceil((2 * Math.PI * r) / (r < 1.5 ? 0.25 : 0.8));
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n;
        const xx = x + r * Math.cos(a);
        const zz = z + r * Math.sin(a);
        y = this.floorAt(xx, zz, maxY, minY, hasHint ? hintY : undefined);
        if (y !== null && !this.blocked(xx, y, zz)) return new THREE.Vector3(xx, y, zz);
      }
    }
    // Fallback to ground
    y = this.heightAt(x, z);
    return new THREE.Vector3(x, y ?? (hintY ?? 0.12), z);
  }

  /**
   * 角色水平移动 + 楼梯攀爬 + 跌落重力检测（零 GC）
   */
  moveCharacter(pos, dx, dz, opts = {}) {
    const head = opts.crouch ? CROUCH_HEAD : STAND_HEAD;
    const radius = opts.radius ?? RADIUS;
    const airborne = !!opts.airborne;
    const isSwimming = !!opts.swimming;
    if (!Number.isFinite(dx) || !Number.isFinite(dz)) return { grounded: !airborne, inWater: false };

    // V4.0 Auto-depenetrate before moving so characters NEVER stay frozen inside walls, corners or props!
    if (!airborne && !isSwimming) {
      this.depenetrateCharacter(pos, head, radius);
    }

    const length = Math.hypot(dx, dz);
    if (length >= DIR_EPS) {
      const steps = Math.min(24, Math.ceil(length / 0.19));
      const sx = dx / steps;
      const sz = dz / steps;

      const tryStep = (ox, oz) => {
        const nx = pos.x + ox;
        const nz = pos.z + oz;
        // V8.0 Surface swimming smooth walk-out onto hydrophilic stairs / gentle shallow slopes!
        if (isSwimming && pos.y >= WATER_Y - 1.65) {
          const stepOutY = this.floorAt(nx, nz, WATER_Y + 0.48, WATER_Y - 0.55, WATER_Y, false);
          if (stepOutY !== null && !this.blocked(nx, stepOutY + 0.02, nz, head, radius)) {
            pos.x = nx;
            pos.y = stepOutY;
            pos.z = nz;
            return true;
          }
        }
        if (airborne) {
          // Guard against horizontal tunneling straight into a solid hillside while jumping/swimming!
          const hillBlock = this.findHillSurfaceAbove(nx, nz, pos.y + STEP_HEIGHT, 6.5);
          if (hillBlock !== null && !isInsideOpenZone(nx, pos.y, nz)) return false;
          if (this.blocked(nx, pos.y, nz, head, radius)) return false;
          pos.x = nx;
          pos.z = nz;
          return true;
        }
        let y = this.floorAt(nx, nz, pos.y + STEP_HEIGHT, pos.y - 0.55, undefined, true);
        // V7.5 ±7mm bevelled stair riser gap bridging (upstream terrain.js)
        if (y === null || y < pos.y - 0.065) {
          const savedFlags = this._lastFloorFlags;
          let joined = false;
          for (let di = 0; di < 2; di++) {
            const d = di === 0 ? 0 : 0.007;
            const h = 0.007 - d;
            const a = this.floorAt(nx - d, nz - h, pos.y + 0.205, pos.y - 0.205, undefined, true);
            const af = this._lastFloorFlags;
            if (a === null || !(af & F_STAIR)) continue;
            const b = this.floorAt(nx + d, nz + h, pos.y + 0.205, pos.y - 0.205, undefined, true);
            if (b === null || !(this._lastFloorFlags & F_STAIR) || Math.abs(a - b) > 0.205) continue;
            if (y !== null && Math.max(a, b) <= y + 0.004) continue;
            y = Math.max(a, b);
            this._lastFloorFlags |= af;
            joined = true;
            break;
          }
          if (!joined) this._lastFloorFlags = savedFlags;
        }
        // V7.5 ±45mm corridor/landing expansion joint straddling (upstream terrain.js)
        if (y === null) {
          for (let di = 0; di < 2; di++) {
            const d = di === 0 ? 0 : 0.045;
            const h = 0.045 - d;
            const back = this.floorAt(nx - d, nz - h, pos.y + 0.048, pos.y - 0.048, undefined, true);
            if (back === null) continue;
            const front = this.floorAt(nx + d, nz + h, pos.y + 0.048, pos.y - 0.048, undefined, true);
            if (front !== null) {
              y = (back + front) * 0.5;
              break;
            }
          }
        }
        if (y !== null) {
          if (this.blocked(nx, y, nz, head, radius, Math.max(pos.y, y))) return false;
          pos.x = nx;
          pos.y = y;
          pos.z = nz;
          return true;
        }
        // V8.0 P0 Fix: NEVER allow stepping horizontally underneath a steep hillside (e.g. Bijiashan!) into subterranean water!
        const steepHillAhead = this.findHillSurfaceAbove(nx, nz, pos.y + STEP_HEIGHT, 6.8);
        if (steepHillAhead !== null) return false;

        // Check drop off ledge or entering true open water (Yan Pond / Lian Lake / Grand Canal / Jiandu River)
        const lowerY = this.floorAt(nx, nz, pos.y + STEP_HEIGHT, -2.6, undefined, false);
        const inWaterZone = this.isOpenWaterAt(nx, nz, pos.y);
        if ((lowerY !== null && lowerY < pos.y - 0.55) || inWaterZone) {
          if (this.blocked(nx, pos.y, nz, head, radius)) return false;
          pos.x = nx;
          pos.z = nz;
          return true;
        }
        // Outside campus plinth: V8.0/V8.6 Danyang City (23.07 km²) open world dry ground (-0.78m)
        if (!inWaterZone && isInsideDanyangBounds(nx, nz) && pos.y <= -0.78 + STEP_HEIGHT) {
          const outsideCampusCore = nx < -175 || nx > 185 || nz < -195 || nz > 195;
          if (!this._cellAt(nx, nz) || outsideCampusCore) {
            if (this.blocked(nx, -0.78, nz, head, radius, Math.max(pos.y, -0.78))) return false;
            pos.x = nx;
            pos.z = nz;
            pos.y = -0.78;
            return true;
          }
        }
        return false;
      };

      for (let i = 0; i < steps; i++) {
        if (tryStep(sx, sz)) continue;
        const nx = _contact.x, nz = _contact.z;
        const dot = sx * nx + sz * nz;
        if (dot < 0 && Math.hypot(sx - nx * dot, sz - nz * dot) > 1e-5 && tryStep(sx - nx * dot, sz - nz * dot)) continue;
        if (Math.abs(sx) > Math.abs(sz)) {
          if (Math.abs(sx) > DIR_EPS && tryStep(sx, 0)) continue;
          if (Math.abs(sz) > DIR_EPS && tryStep(0, sz)) continue;
        } else {
          if (Math.abs(sz) > DIR_EPS && tryStep(0, sz)) continue;
          if (Math.abs(sx) > DIR_EPS && tryStep(sx, 0)) continue;
        }
        // V4.0 6-angle crease deflection fan glides smoothly out of acute V-corners & railings
        let escapedCorner = false;
        for (let ai = 0; ai < DEFLECT_ANGLES.length; ai++) {
          const ang = DEFLECT_ANGLES[ai];
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const scale = Math.max(0.42, ca);
          const rx = (sx * ca - sz * sa) * scale;
          const rz = (sx * sa + sz * ca) * scale;
          if (tryStep(rx, rz)) { escapedCorner = true; break; }
        }
        if (escapedCorner) continue;
        break;
      }
    }

    // V8.0 P0 Hillside Anti-Tunneling Recovery Guard: if player ever ends up underneath Bijiashan or any naturalSlope mesh, pop back onto hill surface!
    if (!isInsideOpenZone(pos.x, pos.y, pos.z)) {
      const hillAbove = this.findHillSurfaceAbove(pos.x, pos.z, pos.y + 0.02, 7.2);
      if (hillAbove !== null && hillAbove > pos.y + 0.02) {
        pos.y = hillAbove;
      }
    }

    const supportY = this.floorAt(pos.x, pos.z, pos.y + STEP_HEIGHT, -5.2, undefined, false);
    const waterZone = this.isOpenWaterAt(pos.x, pos.z, pos.y);
    const waterBed = waterZone ? pondBasinBedY(pos.x, pos.z) : -0.78;
    // Inside true open water basin (below waterline & NOT on a bridge deck!), use smooth bowl bed for wade -> float -> dive!
    const useBasinBed = waterZone && (supportY === null || supportY < WATER_Y - 0.16);
    const groundY = useBasinBed ? waterBed : (supportY !== null ? supportY : -0.78);
    const waterDepth = waterZone ? Math.max(0, WATER_Y - groundY) : 0;
    const inWater = waterZone && pos.y < WATER_Y - 0.10 && waterDepth > 0.14;
    const swimming = inWater && waterDepth > 0.66 && pos.y < WATER_Y - 0.26;
    const grounded = !swimming && pos.y <= groundY + 0.06;
    const surface = inWater ? 'water' : this.surfaceRoleAt(pos.x, pos.z, pos.y);
    return { grounded, groundY, inWater, swimming, waterDepth, surface };
  }

  /**
   * 3D DDA 网格步进射线检测（弹道/悬挂/AI视线共用，零内存分配）
   */
  raycastWorld(origin, dir, maxDist = 250, outHit = null) {
    const ox = origin.x, oy = origin.y, oz = origin.z;
    const dx = dir.x, dy = dir.y, dz = dir.z;
    const stamp = ++this._rayStamp;

    let bestT = maxDist;
    let hitFace = null;

    // 2D XZ Amanatides-Woo grid traversal across 4m cells
    let gx = Math.floor(ox / CELL);
    let gz = Math.floor(oz / CELL);
    const stepX = dx > 0 ? 1 : dx < 0 ? -1 : 0;
    const stepZ = dz > 0 ? 1 : dz < 0 ? -1 : 0;
    const tDeltaX = Math.abs(dx) > 1e-8 ? Math.abs(CELL / dx) : 1e12;
    const tDeltaZ = Math.abs(dz) > 1e-8 ? Math.abs(CELL / dz) : 1e12;
    let tMaxX = stepX !== 0 ? ((gx + (stepX > 0 ? 1 : 0)) * CELL - ox) / dx : 1e12;
    let tMaxZ = stepZ !== 0 ? ((gz + (stepZ > 0 ? 1 : 0)) * CELL - oz) / dz : 1e12;

    let tCurrent = 0;
    const maxSteps = Math.min(200, Math.ceil(maxDist / CELL) + 4);

    for (let s = 0; s < maxSteps && tCurrent < bestT; s++) {
      const bucket = this.cells.get(cellKey(gx, gz));
      if (bucket) {
        const list = bucket.ray;
        for (let i = 0; i < list.length; i++) {
          const f = list[i];
          if (f.rayStamp === stamp) continue;
          f.rayStamp = stamp;

          // Quick Möller–Trumbore intersection
          const fv = f.v;
          const e1x = fv[3] - fv[0], e1y = fv[4] - fv[1], e1z = fv[5] - fv[2];
          const e2x = fv[6] - fv[0], e2y = fv[7] - fv[1], e2z = fv[8] - fv[2];
          const px = dy * e2z - dz * e2y;
          const py = dz * e2x - dx * e2z;
          const pz = dx * e2y - dy * e2x;
          const det = e1x * px + e1y * py + e1z * pz;
          if (Math.abs(det) < 1e-8) continue;
          const invDet = 1 / det;
          const tx = ox - fv[0], ty = oy - fv[1], tz = oz - fv[2];
          const u = (tx * px + ty * py + tz * pz) * invDet;
          if (u < 0 || u > 1) continue;
          const qx = ty * e1z - tz * e1y;
          const qy = tz * e1x - tx * e1z;
          const qz = tx * e1y - ty * e1x;
          const v = (dx * qx + dy * qy + dz * qz) * invDet;
          if (v < 0 || u + v > 1) continue;
          const t = (e2x * qx + e2y * qy + e2z * qz) * invDet;
          if (t > 0.001 && t < bestT) {
            bestT = t;
            hitFace = f;
          }
        }
      }

      if (tMaxX < tMaxZ) {
        tCurrent = tMaxX;
        tMaxX += tDeltaX;
        gx += stepX;
      } else {
        tCurrent = tMaxZ;
        tMaxZ += tDeltaZ;
        gz += stepZ;
      }
    }

    // Also test Yan Pond & Lian Lake water planes
    if (dy < -1e-5 && oy > WATER_Y) {
      const wt = (WATER_Y - oy) / dy;
      if (wt > 0.001 && wt < bestT) {
        const wx = ox + dx * wt;
        const wz = oz + dz * wt;
        if (isInWaterXZ(wx, wz)) {
          bestT = wt;
          hitFace = { nx: 0, ny: 1, nz: 0, role: 'water' };
        }
      }
    }

    if (!hitFace) return null;
    const hit = outHit || { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
    hit.point.set(ox + dx * bestT, oy + dy * bestT, oz + dz * bestT);
    const nlen = Math.hypot(hitFace.nx, hitFace.ny, hitFace.nz) || 1;
    let nx = hitFace.nx / nlen, ny = hitFace.ny / nlen, nz = hitFace.nz / nlen;
    if (nx * dx + ny * dy + nz * dz > 0) { nx = -nx; ny = -ny; nz = -nz; }
    hit.normal.set(nx, ny, nz);
    hit.distance = bestT;
    hit.role = hitFace.role;
    return hit;
  }
}
