import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  siteToWorld, WATER_Y, POND_BOUNDS, LIAN_LAKE_BOUNDS, FULLMAP_LIMIT,
  SPACE_START_Y, SPACE_STATION_Y, isInWaterXZ, isInLianLakeXZ,
} from '../../engine/CampusCoords.js';

/**
 * SDZGTA V2.0 陆、水、空、天 四域全图 1.4km 写实可驾控载具系统：
 * 支持校园主干道 + 新民西路/北环/东环 1.4km 公路网 + 砚池 & 680m 练湖双水域快艇 + 东环/成达4F/田径场直升机 + SDZ-LEO 空天穿梭机！
 */
export const VEHICLE_SPECS = {
  suv: {
    domain: 'ground',
    name: '猛士 CTV 4×4 战术突击车',
    maxSpeed: 33,
    accel: 17,
    turnRate: 2.15,
    hp: 650,
    camDist: 7.4,
    camHeight: 2.8,
  },
  coupe: {
    domain: 'ground',
    name: '猎影 GT 高速巡逻轿跑',
    maxSpeed: 45,
    accel: 24,
    turnRate: 2.45,
    hp: 450,
    camDist: 6.8,
    camHeight: 2.3,
  },
  boat: {
    domain: 'water',
    name: '蛟龙 RIB 战术高速快艇',
    maxSpeed: 28,
    accel: 15,
    turnRate: 1.95,
    hp: 420,
    camDist: 8.2,
    camHeight: 3.0,
  },
  heli: {
    domain: 'air',
    name: '蜂鸟 MH-6 轻型战术直升机',
    maxSpeed: 52,
    accel: 24,
    turnRate: 1.9,
    hp: 580,
    camDist: 11.5,
    camHeight: 4.0,
  },
  vtol: {
    domain: 'air',
    name: '苍穹 VTOL 垂直起降战机',
    maxSpeed: 94,
    accel: 44,
    turnRate: 2.1,
    hp: 720,
    camDist: 14.0,
    camHeight: 4.5,
  },
  shuttle: {
    domain: 'space',
    name: '天梭 SSTO 空天轨道穿梭机',
    maxSpeed: 260,
    accel: 120,
    turnRate: 1.65,
    hp: 1200,
    camDist: 18.5,
    camHeight: 5.8,
  },
};

function buildVehicleMesh(type) {
  const g = new THREE.Group();
  const bodyColor =
    type === 'suv' ? 0x3b443b :
    type === 'coupe' ? 0x263242 :
    type === 'boat' ? 0x37414a :
    type === 'heli' ? 0x2d343a :
    type === 'vtol' ? 0x4b535c : 0xe4e8ee;

  const paintMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: type === 'coupe' || type === 'shuttle' ? 0.58 : 0.35, roughness: type === 'coupe' ? 0.24 : 0.42 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x181c20, metalness: 0.65, roughness: 0.48 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x161719, roughness: 0.86, metalness: 0.05 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1d313d, metalness: 0.35, roughness: 0.14, transparent: true, opacity: 0.72 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff5db, emissive: 0xffe9b5, emissiveIntensity: 2.4 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xff1e1e, emissiveIntensity: 2.0 });
  const plumeMat = new THREE.MeshBasicMaterial({ color: 0x4ae8ff, transparent: true, opacity: 0.82 });

  const refs = { wheels: [], frontWheels: [], rotors: [], plumes: [], headlight: null };
  const staticBuckets = new Map();
  const _m = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const _vPos = new THREE.Vector3();
  const _vScale = new THREE.Vector3();
  const _eul = new THREE.Euler();

  const addStatic = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) => {
    const ng = geo.index ? geo.toNonIndexed() : geo.clone();
    geo.dispose();
    for (const k of Object.keys(ng.attributes)) {
      if (k !== 'position' && k !== 'normal') ng.deleteAttribute(k);
    }
    if (!ng.attributes.normal) ng.computeVertexNormals();
    _vPos.set(pos[0], pos[1], pos[2]);
    _eul.set(rot[0], rot[1], rot[2]);
    _q.setFromEuler(_eul);
    _vScale.set(scale[0], scale[1], scale[2]);
    _m.compose(_vPos, _q, _vScale);
    ng.applyMatrix4(_m);
    if (!staticBuckets.has(mat)) staticBuckets.set(mat, []);
    staticBuckets.get(mat).push(ng);
  };

  if (type === 'suv' || type === 'coupe') {
    const isSuv = type === 'suv';
    const w = isSuv ? 2.15 : 1.98;
    const len = isSuv ? 4.65 : 4.45;
    const h = isSuv ? 0.92 : 0.66;
    addStatic(new THREE.BoxGeometry(w, h, len), paintMat, [0, isSuv ? 0.86 : 0.62, 0]);
    addStatic(new THREE.BoxGeometry(w * 0.88, isSuv ? 0.78 : 0.56, len * (isSuv ? 0.54 : 0.46)), glassMat, [0, isSuv ? 1.66 : 1.18, isSuv ? 0.22 : 0.18]);
    addStatic(new THREE.BoxGeometry(w * 0.86, 0.08, len * (isSuv ? 0.52 : 0.42)), paintMat, [0, isSuv ? 2.06 : 1.46, isSuv ? 0.22 : 0.18]);
    addStatic(new THREE.BoxGeometry(w + 0.08, 0.3, 0.28), darkMat, [0, isSuv ? 0.52 : 0.38, -len * 0.5]);
    for (const sx of [-0.72, 0.72]) {
      addStatic(new THREE.BoxGeometry(0.32, 0.14, 0.08), headMat, [sx, isSuv ? 0.92 : 0.68, -len * 0.5 - 0.02]);
      addStatic(new THREE.BoxGeometry(0.36, 0.12, 0.08), tailMat, [sx, isSuv ? 0.94 : 0.68, len * 0.5 + 0.02]);
    }
    const spot = new THREE.SpotLight(0xfff1d6, 0, 48, Math.PI * 0.28, 0.55, 1.4);
    spot.position.set(0, 1.0, -len * 0.52);
    spot.target.position.set(0, 0.3, -22);
    g.add(spot, spot.target);
    refs.headlight = spot;

    const wheelR = isSuv ? 0.44 : 0.36;
    const wheelW = isSuv ? 0.30 : 0.26;
    const wheelGeo = new THREE.CylinderGeometry(wheelR, wheelR, wheelW, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const [sx, sz, isFront] of [[-1, -1.45, true], [1, -1.45, true], [-1, 1.45, false], [1, 1.45, false]]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * (w * 0.5 + 0.03), wheelR, sz);
      const mesh = new THREE.Mesh(wheelGeo, tireMat);
      mesh.castShadow = true;
      pivot.add(mesh);
      g.add(pivot);
      refs.wheels.push(mesh);
      if (isFront) refs.frontWheels.push(pivot);
    }
  } else if (type === 'boat') {
    addStatic(new THREE.BoxGeometry(2.4, 0.62, 5.4), paintMat, [0, 0.25, 0]);
    addStatic(new THREE.ConeGeometry(1.22, 1.9, 4), paintMat, [0, 0.32, -3.5], [-Math.PI / 2, Math.PI / 4, 0], [1.38, 1.0, 0.46]);
    for (const sx of [-1.22, 1.22]) {
      addStatic(new THREE.CylinderGeometry(0.28, 0.28, 5.2, 10), darkMat, [sx, 0.46, 0.0], [Math.PI / 2, 0, 0]);
    }
    addStatic(new THREE.BoxGeometry(1.1, 0.95, 0.85), darkMat, [0, 0.85, -0.35]);
    addStatic(new THREE.BoxGeometry(1.06, 0.55, 0.08), glassMat, [0, 1.45, -0.68], [-0.35, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.42, 0.82, 0.55), darkMat, [0, 0.48, 2.85]);
  } else if (type === 'heli') {
    addStatic(new THREE.SphereGeometry(1.35, 16, 12), paintMat, [0, 1.48, 0], [0, 0, 0], [0.86, 0.9, 1.55]);
    addStatic(new THREE.SphereGeometry(1.18, 14, 10), glassMat, [0, 1.56, -0.78], [0, 0, 0], [0.84, 0.78, 1.15]);
    addStatic(new THREE.CylinderGeometry(0.14, 0.32, 4.6, 10), paintMat, [0, 1.58, 3.3], [Math.PI / 2, 0, 0]);
    addStatic(new THREE.BoxGeometry(0.12, 1.35, 0.65), paintMat, [0, 1.95, 5.45]);
    for (const sx of [-0.95, 0.95]) {
      addStatic(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 8), darkMat, [sx, 0.14, 0], [Math.PI / 2, 0, 0]);
      addStatic(new THREE.CylinderGeometry(0.18, 0.18, 1.35, 10), darkMat, [sx * 1.28, 1.05, -0.2], [Math.PI / 2, 0, 0]);
    }
    addStatic(new THREE.CylinderGeometry(0.11, 0.14, 0.85, 8), darkMat, [0, 2.75, 0.1]);
    const mainRotor = new THREE.Group();
    mainRotor.position.set(0, 3.15, 0.1);
    const bladeGeos = [];
    for (let i = 0; i < 4; i++) {
      const bg = new THREE.BoxGeometry(7.8, 0.04, 0.24).toNonIndexed();
      bg.rotateY((i * Math.PI) / 4);
      bladeGeos.push(bg);
    }
    const mergedBlades = mergeGeometries(bladeGeos, false);
    for (const bg of bladeGeos) bg.dispose();
    mainRotor.add(new THREE.Mesh(mergedBlades, darkMat));
    const blurDisc = new THREE.Mesh(
      new THREE.CircleGeometry(3.9, 24),
      new THREE.MeshBasicMaterial({ color: 0x1d2226, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
    );
    blurDisc.rotation.x = -Math.PI / 2;
    mainRotor.add(blurDisc);
    g.add(mainRotor);
    refs.rotors.push(mainRotor);

    const tailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.45, 0.14), darkMat);
    tailRotor.position.set(0.24, 2.05, 5.55);
    g.add(tailRotor);
    refs.rotors.push(tailRotor);
  } else if (type === 'vtol' || type === 'shuttle') {
    const isSpace = type === 'shuttle';
    const scale = isSpace ? 1.38 : 1.0;
    addStatic(new THREE.CylinderGeometry(0.82 * scale, 1.22 * scale, 9.2 * scale, 14), paintMat, [0, 1.55 * scale, 0], [Math.PI / 2, 0, 0]);
    addStatic(new THREE.ConeGeometry(0.82 * scale, 3.2 * scale, 14), isSpace ? darkMat : paintMat, [0, 1.55 * scale, -6.2 * scale], [-Math.PI / 2, 0, 0]);
    addStatic(new THREE.SphereGeometry(0.82 * scale, 12, 10), glassMat, [0, 2.15 * scale, -2.8 * scale], [0, 0, 0], [0.9, 0.62, 2.1]);
    addStatic(new THREE.BoxGeometry(8.8 * scale, 0.22 * scale, 4.2 * scale), isSpace ? darkMat : paintMat, [0, 1.25 * scale, 1.2 * scale]);
    for (const sx of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.18 * scale, 2.1 * scale, 1.8 * scale), paintMat, [sx * 2.2 * scale, 2.35 * scale, 3.5 * scale], [0, 0, -sx * 0.22]);
      addStatic(new THREE.CylinderGeometry(0.45 * scale, 0.56 * scale, 1.1 * scale, 12), darkMat, [sx * 0.72 * scale, 1.45 * scale, 4.9 * scale], [Math.PI / 2, 0, 0]);
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.48 * scale, 4.5 * scale, 10), plumeMat);
      plume.rotation.x = Math.PI / 2;
      plume.position.set(sx * 0.72 * scale, 1.45 * scale, 7.3 * scale);
      plume.visible = false;
      g.add(plume);
      refs.plumes.push(plume);
    }
    if (isSpace) {
      addStatic(new THREE.BoxGeometry(2.6, 0.18, 12.2), darkMat, [0, 0.88, 0.2]);
    }
  }

  for (const [mat, geos] of staticBuckets) {
    if (!geos.length) continue;
    const merged = mergeGeometries(geos, false);
    for (const bg of geos) bg.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = !mat.transparent;
    mesh.receiveShadow = true;
    g.add(mesh);
  }

  return { group: g, refs };
}

export class VehicleSystem {
  constructor(scene, collider, pond, vfx) {
    this.scene = scene;
    this.collider = collider;
    this.pond = pond;
    this.vfx = vfx;
    this.vehicles = [];
    this.nextId = 1;
  }

  spawnDefaults() {
    // 1. Ground: 校园主路 + 1.4km 新民西路/北环运河外环车队
    this.spawn('suv', siteToWorld(123.5, 362.0, 0.12), Math.PI);
    this.spawn('suv', siteToWorld(143.5, 188.0, 0.12), 0);
    this.spawn('coupe', siteToWorld(138.0, 294.0, 0.12), Math.PI);
    this.spawn('coupe', new THREE.Vector3(-28, -0.55, 214), Math.PI * 0.5); // 新民西路省丹中站外
    this.spawn('suv', new THREE.Vector3(-6, -0.55, -256), -Math.PI * 0.5);  // 北环运河大道
    // 2. Water: 砚池开阔碧水 + 西侧 680m 练湖湿地码头双快艇！
    this.spawn('boat', siteToWorld(112.5, 274.0, WATER_Y), 0.28);
    this.spawn('boat', siteToWorld(105.0, 296.0, WATER_Y), -0.45);
    this.spawn('boat', new THREE.Vector3(-296, WATER_Y, 130), Math.PI * 0.5); // 练湖亲水码头
    this.spawn('boat', new THREE.Vector3(-310, WATER_Y, -40), Math.PI * 0.35);
    // 3. Air: 田径场 + 成达4F草坪 + 东环高架停机坪直升机 + 苍穹 VTOL
    this.spawn('heli', siteToWorld(192.0, 152.0, 0.15), -Math.PI * 0.5);
    this.spawn('heli', siteToWorld(131.5, 108.0, 11.24), 0);
    this.spawn('heli', new THREE.Vector3(365, 5.82, -20), Math.PI * 0.5); // 东环高架战术停机坪
    this.spawn('vtol', siteToWorld(192.0, 198.0, 0.15), 0);
    // 4. Space: 田径场北端天梭 SSTO 空天穿梭机
    this.spawn('shuttle', siteToWorld(192.0, 102.0, 0.18), 0);
  }

  spawn(type, worldPos, yaw = 0) {
    const spec = VEHICLE_SPECS[type] || VEHICLE_SPECS.suv;
    const { group, refs } = buildVehicleMesh(type);
    const pos = worldPos.clone();
    if (spec.domain === 'water') {
      pos.y = WATER_Y;
    } else if (this.collider) {
      const fy = this.collider.floorAt(pos.x, pos.z, pos.y + 1.5, pos.y - 2.0);
      if (fy !== null) pos.y = fy + 0.04;
    }
    group.position.copy(pos);
    group.rotation.y = yaw;
    this.scene.add(group);

    const v = {
      id: `veh_${this.nextId++}`,
      type,
      domain: spec.domain,
      spec,
      group,
      refs,
      pos,
      vel: new THREE.Vector3(),
      yaw,
      pitch: 0,
      roll: 0,
      speed: 0,
      hp: spec.hp,
      maxHp: spec.hp,
      driverId: null,
      headlightsOn: false,
      wakeTimer: 0,
    };
    this.vehicles.push(v);
    return v;
  }

  findNearest(worldPos, maxDist = 7.5) {
    let best = null, bestD = maxDist;
    for (const v of this.vehicles) {
      const d = v.pos.distanceTo(worldPos);
      if (d < bestD) { bestD = d; best = v; }
    }
    return best;
  }

  findByType(type) {
    return this.vehicles.find((v) => v.type === type) || null;
  }

  toggleHeadlights(v) {
    if (!v?.refs?.headlight) return;
    v.headlightsOn = !v.headlightsOn;
    v.refs.headlight.intensity = v.headlightsOn ? 38 : 0;
  }

  update(dt, activeVehicle, input, viewerPos = null) {
    for (const v of this.vehicles) {
      const isControlled = v === activeVehicle && input;
      if (viewerPos) {
        v.group.visible = v === activeVehicle || v.pos.distanceToSquared(viewerPos) < 340 * 340;
      }
      const throttle = isControlled ? (input.forward - input.backward) : 0;
      const steer = isControlled ? (input.left - input.right) : 0;
      const ascend = isControlled ? (input.up - input.down) : 0;
      const boost = isControlled && input.boost ? 1.45 : 1.0;

      if (v.domain === 'ground') {
        const accel = throttle * v.spec.accel * boost;
        v.speed += accel * dt;
        const drag = isControlled && input.handbrake ? 5.5 : throttle === 0 ? 2.6 : 0.7;
        v.speed *= Math.max(0, 1 - drag * dt);
        v.speed = THREE.MathUtils.clamp(v.speed, -v.spec.maxSpeed * 0.4, v.spec.maxSpeed * boost);

        if (Math.abs(v.speed) > 0.25) {
          const steerSign = v.speed >= 0 ? 1 : -1;
          v.yaw += steer * v.spec.turnRate * steerSign * Math.min(1, Math.abs(v.speed) / 6) * dt;
        }
        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const nx = THREE.MathUtils.clamp(v.pos.x + fx * v.speed * dt, -FULLMAP_LIMIT + 10, FULLMAP_LIMIT - 10);
        const nz = THREE.MathUtils.clamp(v.pos.z + fz * v.speed * dt, -FULLMAP_LIMIT + 10, FULLMAP_LIMIT - 10);

        const blocked = this.collider?.blocked(nx, v.pos.y + 0.15, nz, 1.8, 1.15);
        if (!blocked && !isInWaterXZ(nx, nz)) {
          v.pos.x = nx;
          v.pos.z = nz;
          const fy = this.collider?.floorAt(nx, nz, v.pos.y + 0.85, v.pos.y - 1.4);
          if (fy !== null) v.pos.y = THREE.MathUtils.lerp(v.pos.y, fy + 0.03, Math.min(1, dt * 14));
        } else {
          v.speed *= -0.25;
        }

        v.pitch = THREE.MathUtils.lerp(v.pitch, -throttle * 0.035, Math.min(1, dt * 8));
        v.roll = THREE.MathUtils.lerp(v.roll, steer * Math.min(1, Math.abs(v.speed) / 14) * 0.06, Math.min(1, dt * 8));
        for (const w of v.refs.wheels) w.rotation.x -= (v.speed * dt) / 0.4;
        for (const fw of v.refs.frontWheels) fw.rotation.y = THREE.MathUtils.lerp(fw.rotation.y, steer * 0.45, Math.min(1, dt * 12));
      } else if (v.domain === 'water') {
        v.speed += throttle * v.spec.accel * boost * dt;
        v.speed *= Math.max(0, 1 - 1.45 * dt);
        v.speed = THREE.MathUtils.clamp(v.speed, -8, v.spec.maxSpeed * boost);
        v.yaw += steer * v.spec.turnRate * (0.35 + 0.65 * Math.min(1, Math.abs(v.speed) / 6)) * dt;

        const bounds = isInLianLakeXZ(v.pos.x, v.pos.z) ? LIAN_LAKE_BOUNDS : POND_BOUNDS;
        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const nx = THREE.MathUtils.clamp(v.pos.x + fx * v.speed * dt, bounds.minX + 4, bounds.maxX - 4);
        const nz = THREE.MathUtils.clamp(v.pos.z + fz * v.speed * dt, bounds.minZ + 4, bounds.maxZ - 4);
        const blocked = this.collider?.blocked(nx, WATER_Y + 0.35, nz, 1.2, 1.35);
        if (!blocked) {
          v.pos.x = nx;
          v.pos.z = nz;
        } else {
          v.speed *= -0.3;
        }
        const t = performance.now() * 0.0022;
        v.pos.y = WATER_Y + Math.sin(t + v.pos.x * 0.25) * 0.065;
        v.pitch = THREE.MathUtils.lerp(v.pitch, Math.max(0, v.speed / v.spec.maxSpeed) * 0.14, Math.min(1, dt * 6));
        v.roll = THREE.MathUtils.lerp(v.roll, -steer * Math.min(1, Math.abs(v.speed) / 10) * 0.16, Math.min(1, dt * 6));

        if (Math.abs(v.speed) > 1.5) {
          v.wakeTimer -= dt;
          if (v.wakeTimer <= 0) {
            this.pond?.addRipple(v.pos.x - fx * 2.5, v.pos.z - fz * 2.5, Math.min(1.4, Math.abs(v.speed) / 10));
            v.wakeTimer = 0.26;
          }
        }
      } else if (v.domain === 'air' || v.domain === 'space') {
        const isSpace = v.domain === 'space';
        const inZeroG = isSpace && v.pos.y > SPACE_START_Y;
        const yawRate = isControlled ? ((input.yawLeft - input.yawRight) + steer * 0.65) : 0;
        v.yaw += yawRate * v.spec.turnRate * dt;

        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);

        const fwdAcc = throttle * v.spec.accel * boost;
        const strafeAcc = isControlled ? (input.strafeRight - input.strafeLeft) * v.spec.accel * 0.55 : 0;
        const vertAcc = isControlled
          ? ascend * (isSpace ? (boost > 1 ? 140 : 75) : 24) * (v.type === 'vtol' ? 1.4 : 1.0)
          : 0;

        v.vel.x += (fx * fwdAcc + rx * strafeAcc) * dt;
        v.vel.z += (fz * fwdAcc + rz * strafeAcc) * dt;
        v.vel.y += vertAcc * dt;

        const damp = inZeroG ? 0.45 : isControlled ? 1.5 : 2.8;
        v.vel.multiplyScalar(Math.max(0, 1 - damp * dt));
        if (!isControlled && !inZeroG) v.vel.y -= 9.81 * dt;

        const maxS = v.spec.maxSpeed * boost;
        if (v.vel.length() > maxS) v.vel.setLength(maxS);

        v.pos.addScaledVector(v.vel, dt);
        v.pos.y = Math.min(SPACE_STATION_Y + 450, v.pos.y);

        const groundY = this.collider?.floorAt(v.pos.x, v.pos.z, v.pos.y + 1.2, -1.6) ?? -0.78;
        if (v.pos.y < groundY + 0.08) {
          v.pos.y = groundY + 0.08;
          if (v.vel.y < 0) v.vel.y = 0;
          v.vel.x *= 0.82;
          v.vel.z *= 0.82;
        }
        v.speed = v.vel.length();

        const targetPitch = isControlled ? (-throttle * (isSpace ? 0.42 : 0.24) + (isSpace && ascend > 0 ? 0.35 : 0)) : 0;
        const targetRoll = isControlled ? (steer * 0.28) : 0;
        v.pitch = THREE.MathUtils.lerp(v.pitch, targetPitch, Math.min(1, dt * 6));
        v.roll = THREE.MathUtils.lerp(v.roll, targetRoll, Math.min(1, dt * 6));

        for (let r = 0; r < v.refs.rotors.length; r++) {
          const spin = isControlled || v.pos.y > groundY + 0.5 ? 28 : 2.5;
          if (r === 0) v.refs.rotors[r].rotation.y += spin * dt;
          else v.refs.rotors[r].rotation.x += spin * 1.4 * dt;
        }
        const thrusterOn = isControlled && (Math.abs(throttle) > 0.1 || ascend > 0.1 || boost > 1.0);
        for (const pl of v.refs.plumes) {
          pl.visible = thrusterOn;
          if (thrusterOn) pl.scale.set(1, 0.75 + Math.random() * 0.65, 1);
        }
      }

      v.group.position.copy(v.pos);
      v.group.rotation.set(v.pitch, v.yaw, v.roll, 'YXZ');
    }
  }
}
