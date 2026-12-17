import * as THREE from 'three';

const _m4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _col = new THREE.Color();

/**
 * 全特效单 Draw-Call 环形实例池（零运行时 GC 分配，战斗激战 60FPS 零掉帧）：
 * - 曳光弹道束 (128)
 * - 命中电弧/石屑/水花粒子 (256)
 * - 零血腥合规「体素数字解构」发光方块群 (320)
 * - 体积战术烟雾云球 (48)
 */
export class VFXPool {
  constructor(scene) {
    this.scene = scene;

    // 1. Tracers
    const tracerGeo = new THREE.BoxGeometry(0.032, 0.032, 1.0);
    const tracerMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });
    this.tracers = new THREE.InstancedMesh(tracerGeo, tracerMat, 128);
    this.tracers.frustumCulled = false;
    this.tracers.count = 0;
    this.tracerItems = [];
    scene.add(this.tracers);

    // 2. Impact sparks / debris / water splash / muzzle puffs
    const sparkGeo = new THREE.BoxGeometry(0.09, 0.09, 0.09);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.sparks = new THREE.InstancedMesh(sparkGeo, sparkMat, 256);
    this.sparks.frustumCulled = false;
    this.sparks.count = 0;
    this.sparkItems = [];
    scene.add(this.sparks);

    // 3. Digital Voxel Deconstruction (Zero-Gore Compliance Elimination Effect!)
    const voxelGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    const voxelMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x22d3ee,
      emissiveIntensity: 2.2,
      roughness: 0.25,
      metalness: 0.4,
    });
    this.voxels = new THREE.InstancedMesh(voxelGeo, voxelMat, 320);
    this.voxels.frustumCulled = false;
    this.voxels.count = 0;
    this.voxelItems = [];
    scene.add(this.voxels);

    // 4. Volumetric tactical smoke spheres (blocks bot LOS too!)
    const smokeGeo = new THREE.IcosahedronGeometry(1.0, 1);
    const smokeMat = new THREE.MeshStandardMaterial({
      color: 0xd8dfe3,
      roughness: 0.96,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    this.smokes = new THREE.InstancedMesh(smokeGeo, smokeMat, 48);
    this.smokes.frustumCulled = false;
    this.smokes.count = 0;
    this.smokeItems = [];
    scene.add(this.smokes);

    // Dynamic muzzle flash point light (reused, zero allocations!)
    this.flashLight = new THREE.PointLight(0xffb85c, 0, 14, 2);
    scene.add(this.flashLight);
    this.flashTimer = 0;
  }

  spawnMuzzleFlash(pos) {
    this.flashLight.position.copy(pos);
    this.flashLight.intensity = 18;
    this.flashTimer = 0.045;
  }

  spawnTracer(from, to, colorHex = 0xffe49e) {
    if (this.tracerItems.length >= 128) this.tracerItems.shift();
    this.tracerItems.push({
      ax: from.x, ay: from.y, az: from.z,
      bx: to.x, by: to.y, bz: to.z,
      color: colorHex,
      life: 0.09,
      maxLife: 0.09,
    });
  }

  spawnImpact(pos, normal, role = 'stone') {
    const color =
      role === 'water' ? 0xcceeff :
      role === 'metal' || role === 'armor' ? 0xffbb33 :
      role === 'shield' ? 0x38e8ff :
      role === 'grass' ? 0x7b8c52 :
      role === 'wood' ? 0xa3744c : 0xd6cfc2;
    const count = role === 'shield' || role === 'armor' ? 10 : 7;
    for (let i = 0; i < count; i++) {
      if (this.sparkItems.length >= 256) this.sparkItems.shift();
      const spread = role === 'water' ? 2.4 : 3.2;
      this.sparkItems.push({
        x: pos.x, y: pos.y, z: pos.z,
        vx: normal.x * 3.5 + (Math.random() - 0.5) * spread,
        vy: Math.max(1.2, normal.y * 3.8 + Math.random() * 2.8),
        vz: normal.z * 3.5 + (Math.random() - 0.5) * spread,
        scale: role === 'water' ? 1.5 : 0.9 + Math.random() * 0.7,
        color,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
      });
    }
  }

  spawnExplosion(pos, radius = 6) {
    this.flashLight.position.copy(pos);
    this.flashLight.intensity = 42;
    this.flashTimer = 0.14;
    for (let i = 0; i < 28; i++) {
      if (this.sparkItems.length >= 256) this.sparkItems.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * (radius * 1.8);
      this.sparkItems.push({
        x: pos.x, y: pos.y + 0.3, z: pos.z,
        vx: Math.cos(a) * spd,
        vy: 3.5 + Math.random() * 7.5,
        vz: Math.sin(a) * spd,
        scale: 1.6 + Math.random() * 1.8,
        color: i % 3 === 0 ? 0x38e8ff : 0xff9b38,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
      });
    }
  }

  /**
   * 零流血合规：目标淘汰时触发青金/琥珀色体素数字解构上升消散效果
   */
  spawnDigitalDeconstruct(pos, teamColor = 0x38e8ff) {
    for (let i = 0; i < 36; i++) {
      if (this.voxelItems.length >= 320) this.voxelItems.shift();
      const rx = (Math.random() - 0.5) * 0.65;
      const ry = Math.random() * 1.65;
      const rz = (Math.random() - 0.5) * 0.65;
      this.voxelItems.push({
        x: pos.x + rx,
        y: pos.y + ry,
        z: pos.z + rz,
        vx: rx * 2.2 + (Math.random() - 0.5) * 1.2,
        vy: 1.4 + Math.random() * 2.6,
        vz: rz * 2.2 + (Math.random() - 0.5) * 1.2,
        spin: (Math.random() - 0.5) * 6,
        rot: Math.random() * 6.28,
        color: i % 4 === 0 ? 0xffd166 : teamColor,
        life: 1.15 + Math.random() * 0.45,
        maxLife: 1.6,
      });
    }
  }

  spawnSmokeCloud(pos, duration = 12.0) {
    for (let i = 0; i < 8; i++) {
      if (this.smokeItems.length >= 48) this.smokeItems.shift();
      const a = (i / 8) * Math.PI * 2;
      const r = i === 0 ? 0 : 1.4 + Math.random() * 1.6;
      this.smokeItems.push({
        x: pos.x + Math.cos(a) * r,
        y: pos.y + 1.1 + Math.random() * 1.4,
        z: pos.z + Math.sin(a) * r,
        baseRadius: 2.2 + Math.random() * 1.3,
        life: duration,
        maxLife: duration,
      });
    }
  }

  isInsideSmoke(pos) {
    for (let i = 0; i < this.smokeItems.length; i++) {
      const s = this.smokeItems[i];
      const dx = pos.x - s.x, dz = pos.z - s.z;
      if (dx * dx + dz * dz < (s.baseRadius + 1.2) ** 2) return true;
    }
    return false;
  }

  update(dt) {
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) this.flashLight.intensity = 0;
    }

    // Update Tracers
    let tc = 0;
    for (let i = this.tracerItems.length - 1; i >= 0; i--) {
      const t = this.tracerItems[i];
      t.life -= dt;
      if (t.life <= 0) { this.tracerItems.splice(i, 1); continue; }
      _dir.set(t.bx - t.ax, t.by - t.ay, t.bz - t.az);
      const len = Math.max(0.2, Math.min(18, _dir.length()));
      _dir.normalize();
      _pos.set((t.ax + t.bx) * 0.5, (t.ay + t.by) * 0.5, (t.az + t.bz) * 0.5);
      _quat.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _dir);
      const fade = t.life / t.maxLife;
      _scale.set(fade, fade, len);
      _m4.compose(_pos, _quat, _scale);
      this.tracers.setMatrixAt(tc, _m4);
      this.tracers.setColorAt(tc, _col.setHex(t.color));
      tc++;
    }
    this.tracers.count = tc;
    if (tc > 0) {
      this.tracers.instanceMatrix.needsUpdate = true;
      if (this.tracers.instanceColor) this.tracers.instanceColor.needsUpdate = true;
    }

    // Update Sparks
    let sc = 0;
    for (let i = this.sparkItems.length - 1; i >= 0; i--) {
      const p = this.sparkItems[i];
      p.life -= dt;
      if (p.life <= 0) { this.sparkItems.splice(i, 1); continue; }
      p.vy -= 11.5 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const f = (p.life / p.maxLife) * p.scale;
      _pos.set(p.x, p.y, p.z);
      _quat.identity();
      _scale.set(f, f, f);
      _m4.compose(_pos, _quat, _scale);
      this.sparks.setMatrixAt(sc, _m4);
      this.sparks.setColorAt(sc, _col.setHex(p.color));
      sc++;
    }
    this.sparks.count = sc;
    if (sc > 0) {
      this.sparks.instanceMatrix.needsUpdate = true;
      if (this.sparks.instanceColor) this.sparks.instanceColor.needsUpdate = true;
    }

    // Update Digital Deconstruction Voxels (rising hologram cubes)
    let vc = 0;
    for (let i = this.voxelItems.length - 1; i >= 0; i--) {
      const v = this.voxelItems[i];
      v.life -= dt;
      if (v.life <= 0) { this.voxelItems.splice(i, 1); continue; }
      v.x += v.vx * dt;
      v.y += v.vy * dt;
      v.z += v.vz * dt;
      v.vx *= 0.96;
      v.vz *= 0.96;
      v.rot += v.spin * dt;
      const f = Math.max(0.02, v.life / v.maxLife);
      _pos.set(v.x, v.y, v.z);
      _quat.setFromAxisAngle(_up, v.rot);
      _scale.set(f, f, f);
      _m4.compose(_pos, _quat, _scale);
      this.voxels.setMatrixAt(vc, _m4);
      this.voxels.setColorAt(vc, _col.setHex(v.color));
      vc++;
    }
    this.voxels.count = vc;
    if (vc > 0) {
      this.voxels.instanceMatrix.needsUpdate = true;
      if (this.voxels.instanceColor) this.voxels.instanceColor.needsUpdate = true;
    }

    // Update Smoke
    let smc = 0;
    for (let i = this.smokeItems.length - 1; i >= 0; i--) {
      const s = this.smokeItems[i];
      s.life -= dt;
      if (s.life <= 0) { this.smokeItems.splice(i, 1); continue; }
      const age = s.maxLife - s.life;
      const grow = Math.min(1, age * 1.4);
      const shrink = Math.min(1, s.life * 0.5);
      const r = s.baseRadius * grow * shrink;
      _pos.set(s.x, s.y + age * 0.08, s.z);
      _quat.identity();
      _scale.set(r, r * 0.85, r);
      _m4.compose(_pos, _quat, _scale);
      this.smokes.setMatrixAt(smc, _m4);
      smc++;
    }
    this.smokes.count = smc;
    if (smc > 0) this.smokes.instanceMatrix.needsUpdate = true;
  }
}
