import * as THREE from 'three';
import { siteToWorld, WATER_Y, POND_BOUNDS, SPACE_START_Y, SPACE_STATION_Y, isInPondXZ } from '../../engine/CampusCoords.js';

/**
 * SDZGTA 陆、水、空、天 四域写实可驾控载具系统：
 * 1. 地面：猛士 CTV 4x4 战术越野车 (suv) / 猎影 GT 高速战术轿跑 (coupe)
 * 2. 水面：蛟龙 RIB 砚池战术快艇 (boat)
 * 3. 空中：蜂鸟 MH-6 轻型战术直升机 (heli) / 苍穹 VTOL 垂直起降战机 (vtol)
 * 4. 太空：天梭 SSTO 单级入轨空天穿梭机 (shuttle) — 无缝冲出大气层飞抵 y=2,100m SDZ-LEO 空间站 + HALO 再入跳伞！
 */
export const VEHICLE_SPECS = {
  suv: {
    domain: 'ground',
    name: '猛士 CTV 4×4 战术突击车',
    maxSpeed: 31,
    accel: 16,
    turnRate: 2.15,
    hp: 650,
    camDist: 7.4,
    camHeight: 2.8,
  },
  coupe: {
    domain: 'ground',
    name: '猎影 GT 高速巡逻轿跑',
    maxSpeed: 42,
    accel: 22,
    turnRate: 2.45,
    hp: 450,
    camDist: 6.8,
    camHeight: 2.3,
  },
  boat: {
    domain: 'water',
    name: '蛟龙 RIB 砚池战术快艇',
    maxSpeed: 24,
    accel: 13,
    turnRate: 1.95,
    hp: 420,
    camDist: 8.2,
    camHeight: 3.0,
  },
  heli: {
    domain: 'air',
    name: '蜂鸟 MH-6 轻型战术直升机',
    maxSpeed: 48,
    accel: 22,
    turnRate: 1.9,
    hp: 580,
    camDist: 11.5,
    camHeight: 4.0,
  },
  vtol: {
    domain: 'air',
    name: '苍穹 VTOL 垂直起降战机',
    maxSpeed: 88,
    accel: 42,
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

  if (type === 'suv' || type === 'coupe') {
    const isSuv = type === 'suv';
    const w = isSuv ? 2.15 : 1.98;
    const len = isSuv ? 4.65 : 4.45;
    const h = isSuv ? 0.92 : 0.66;
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(w, h, len), paintMat);
    chassis.position.y = isSuv ? 0.86 : 0.62;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    g.add(chassis);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, isSuv ? 0.78 : 0.56, len * (isSuv ? 0.54 : 0.46)), glassMat);
    cabin.position.set(0, isSuv ? 1.66 : 1.18, isSuv ? 0.22 : 0.18);
    cabin.castShadow = true;
    g.add(cabin);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 0.08, len * (isSuv ? 0.52 : 0.42)), paintMat);
    roof.position.set(0, isSuv ? 2.06 : 1.46, isSuv ? 0.22 : 0.18);
    g.add(roof);

    // Bumpers, grille & lights
    const bumperF = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.3, 0.28), darkMat);
    bumperF.position.set(0, isSuv ? 0.52 : 0.38, -len * 0.5);
    g.add(bumperF);
    for (const sx of [-0.72, 0.72]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.08), headMat);
      hl.position.set(sx, isSuv ? 0.92 : 0.68, -len * 0.5 - 0.02);
      g.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.08), tailMat);
      tl.position.set(sx, isSuv ? 0.94 : 0.68, len * 0.5 + 0.02);
      g.add(tl);
    }
    const spot = new THREE.SpotLight(0xfff1d6, 0, 48, Math.PI * 0.28, 0.55, 1.4);
    spot.position.set(0, 1.0, -len * 0.52);
    spot.target.position.set(0, 0.3, -22);
    g.add(spot, spot.target);
    refs.headlight = spot;

    // 4 Articulated Wheels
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
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.62, 5.4), paintMat);
    hull.position.y = 0.25;
    hull.castShadow = true;
    g.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.22, 1.9, 4), paintMat);
    bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0);
    bow.scale.set(1.38, 1.0, 0.46);
    bow.position.set(0, 0.32, -3.5);
    g.add(bow);
    for (const sx of [-1.22, 1.22]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 5.2, 10), darkMat);
      tube.rotation.x = Math.PI / 2;
      tube.position.set(sx, 0.46, 0.0);
      g.add(tube);
    }
    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 0.85), darkMat);
    consoleBox.position.set(0, 0.85, -0.35);
    g.add(consoleBox);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.55, 0.08), glassMat);
    windshield.position.set(0, 1.45, -0.68);
    windshield.rotation.x = -0.35;
    g.add(windshield);
    const outboard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.82, 0.55), darkMat);
    outboard.position.set(0, 0.48, 2.85);
    g.add(outboard);
  } else if (type === 'heli') {
    const fuse = new THREE.Mesh(new THREE.SphereGeometry(1.35, 16, 12), paintMat);
    fuse.scale.set(0.86, 0.9, 1.55);
    fuse.position.set(0, 1.48, 0);
    fuse.castShadow = true;
    g.add(fuse);
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.18, 14, 10), glassMat);
    canopy.scale.set(0.84, 0.78, 1.15);
    canopy.position.set(0, 1.56, -0.78);
    g.add(canopy);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.32, 4.6, 10), paintMat);
    boom.rotation.x = Math.PI / 2;
    boom.position.set(0, 1.58, 3.3);
    g.add(boom);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.65), paintMat);
    fin.position.set(0, 1.95, 5.45);
    g.add(fin);
    for (const sx of [-0.95, 0.95]) {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 8), darkMat);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(sx, 0.14, 0);
      g.add(skid);
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.35, 10), darkMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(sx * 1.28, 1.05, -0.2);
      g.add(pod);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.85, 8), darkMat);
    mast.position.set(0, 2.75, 0.1);
    g.add(mast);
    const mainRotor = new THREE.Group();
    mainRotor.position.set(0, 3.15, 0.1);
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.04, 0.24), darkMat);
      blade.rotation.y = (i * Math.PI) / 4;
      mainRotor.add(blade);
    }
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
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.82 * scale, 1.22 * scale, 9.2 * scale, 14), paintMat);
    fuse.rotation.x = Math.PI / 2;
    fuse.position.set(0, 1.55 * scale, 0);
    fuse.castShadow = true;
    g.add(fuse);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.82 * scale, 3.2 * scale, 14), isSpace ? darkMat : paintMat);
    nose.rotation.x = -Math.PI / 2;
    nose.position.set(0, 1.55 * scale, -6.2 * scale);
    g.add(nose);
    const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.82 * scale, 12, 10), glassMat);
    cockpit.scale.set(0.9, 0.62, 2.1);
    cockpit.position.set(0, 2.15 * scale, -2.8 * scale);
    g.add(cockpit);
    // Delta wings
    const wing = new THREE.Mesh(new THREE.BoxGeometry(8.8 * scale, 0.22 * scale, 4.2 * scale), isSpace ? darkMat : paintMat);
    wing.position.set(0, 1.25 * scale, 1.2 * scale);
    wing.castShadow = true;
    g.add(wing);
    for (const sx of [-1, 1]) {
      const vtail = new THREE.Mesh(new THREE.BoxGeometry(0.18 * scale, 2.1 * scale, 1.8 * scale), paintMat);
      vtail.position.set(sx * 2.2 * scale, 2.35 * scale, 3.5 * scale);
      vtail.rotation.z = -sx * 0.22;
      g.add(vtail);
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * scale, 0.56 * scale, 1.1 * scale, 12), darkMat);
      nozzle.rotation.x = Math.PI / 2;
      nozzle.position.set(sx * 0.72 * scale, 1.45 * scale, 4.9 * scale);
      g.add(nozzle);
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.48 * scale, 4.5 * scale, 10), plumeMat);
      plume.rotation.x = Math.PI / 2;
      plume.position.set(sx * 0.72 * scale, 1.45 * scale, 7.3 * scale);
      plume.visible = false;
      g.add(plume);
      refs.plumes.push(plume);
    }
    // Heat shield underbelly for SSTO shuttle
    if (isSpace) {
      const shield = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 12.2), darkMat);
      shield.position.set(0, 0.88, 0.2);
      g.add(shield);
    }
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
    // 1. Ground: 南门内广场猛士越野车 + 田径场西主路猛士越野车 + 国际部前猎影轿跑
    this.spawn('suv', siteToWorld(123.5, 362.0, 0.12), Math.PI);
    this.spawn('suv', siteToWorld(143.5, 188.0, 0.12), 0);
    this.spawn('coupe', siteToWorld(138.0, 294.0, 0.12), Math.PI);
    // 2. Water: 砚池东/东南宽阔水域蛟龙快艇（精准停泊碧水中央，绝不搁浅笔架山岛）
    this.spawn('boat', siteToWorld(112.5, 274.0, WATER_Y), 0.28);
    this.spawn('boat', siteToWorld(105.0, 296.0, WATER_Y), -0.45);
    // 3. Air: 田径场中心停机坪蜂鸟直升机 + 成达楼四层东草坪直升机 + 篮球场旁苍穹VTOL
    this.spawn('heli', siteToWorld(192.0, 152.0, 0.15), -Math.PI * 0.5);
    this.spawn('heli', siteToWorld(131.5, 108.0, 11.24), 0);
    this.spawn('vtol', siteToWorld(192.0, 198.0, 0.15), 0);
    // 4. Space: 田径场北端移动发射台天梭 SSTO 空天穿梭机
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

  /**
   * 单帧更新所有载具物理（地面悬挂转向、水面阿基米德浮力、直升机/VTOL飞行、空天穿梭机大气-近地轨道六自由度推进）
   */
  update(dt, activeVehicle, input) {
    for (const v of this.vehicles) {
      const isControlled = v === activeVehicle && input;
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
        const nx = v.pos.x + fx * v.speed * dt;
        const nz = v.pos.z + fz * v.speed * dt;

        // Campus collision check for ground vehicle
        const blocked = this.collider?.blocked(nx, v.pos.y + 0.15, nz, 1.8, 1.15);
        if (!blocked && !isInPondXZ(nx, nz)) {
          v.pos.x = nx;
          v.pos.z = nz;
          const fy = this.collider?.floorAt(nx, nz, v.pos.y + 0.8, v.pos.y - 1.2);
          if (fy !== null) v.pos.y = THREE.MathUtils.lerp(v.pos.y, fy + 0.03, Math.min(1, dt * 14));
        } else {
          v.speed *= -0.25;
        }

        // Visual suspension body pitch/roll & wheel spinning
        v.pitch = THREE.MathUtils.lerp(v.pitch, -throttle * 0.035, Math.min(1, dt * 8));
        v.roll = THREE.MathUtils.lerp(v.roll, steer * Math.min(1, Math.abs(v.speed) / 14) * 0.06, Math.min(1, dt * 8));
        for (const w of v.refs.wheels) w.rotation.x -= (v.speed * dt) / 0.4;
        for (const fw of v.refs.frontWheels) fw.rotation.y = THREE.MathUtils.lerp(fw.rotation.y, steer * 0.45, Math.min(1, dt * 12));
      } else if (v.domain === 'water') {
        v.speed += throttle * v.spec.accel * boost * dt;
        v.speed *= Math.max(0, 1 - 1.45 * dt);
        v.speed = THREE.MathUtils.clamp(v.speed, -8, v.spec.maxSpeed * boost);
        v.yaw += steer * v.spec.turnRate * (0.35 + 0.65 * Math.min(1, Math.abs(v.speed) / 6)) * dt;

        const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
        const nx = THREE.MathUtils.clamp(v.pos.x + fx * v.speed * dt, POND_BOUNDS.minX + 3, POND_BOUNDS.maxX - 3);
        const nz = THREE.MathUtils.clamp(v.pos.z + fz * v.speed * dt, POND_BOUNDS.minZ + 3, POND_BOUNDS.maxZ - 3);
        const blocked = this.collider?.blocked(nx, WATER_Y + 0.35, nz, 1.2, 1.35);
        if (!blocked) {
          v.pos.x = nx;
          v.pos.z = nz;
        } else {
          v.speed *= -0.3;
        }
        // Archimedes wave buoyancy bob + planing bow pitch-up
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
          ? ascend * (isSpace ? (boost > 1 ? 140 : 75) : 22) * (v.type === 'vtol' ? 1.4 : 1.0)
          : 0;

        v.vel.x += (fx * fwdAcc + rx * strafeAcc) * dt;
        v.vel.z += (fz * fwdAcc + rz * strafeAcc) * dt;
        v.vel.y += vertAcc * dt;

        // Atmospheric hover damping vs smooth orbital RCS damping
        const damp = inZeroG ? 0.45 : isControlled ? 1.5 : 2.8;
        v.vel.multiplyScalar(Math.max(0, 1 - damp * dt));
        if (!isControlled && !inZeroG) v.vel.y -= 9.81 * dt;

        const maxS = v.spec.maxSpeed * boost;
        if (v.vel.length() > maxS) v.vel.setLength(maxS);

        v.pos.addScaledVector(v.vel, dt);
        v.pos.y = Math.min(SPACE_STATION_Y + 450, v.pos.y);

        // Ground / Rooftop landing collision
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

        // Spin helicopter rotors & toggle VTOL/Shuttle plasma thrusters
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
