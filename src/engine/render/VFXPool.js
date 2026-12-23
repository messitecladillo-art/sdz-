import * as THREE from 'three';

const _m4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _xAxis = new THREE.Vector3(1, 0, 0);
const _zAxis = new THREE.Vector3(0, 0, 1);
const _dir = new THREE.Vector3();
const _col = new THREE.Color();
const _euler = new THREE.Euler();
const _spinQuat = new THREE.Quaternion();
const _down = new THREE.Vector3(0, -1, 0);
const _rayOrigin = new THREE.Vector3();
const _rayHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };

function createBulletDecalTexture() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);

  // Outer dust / scorch halo
  const halo = ctx.createRadialGradient(32, 32, 6, 32, 32, 30);
  halo.addColorStop(0, 'rgba(18, 16, 14, 0.92)');
  halo.addColorStop(0.32, 'rgba(34, 30, 26, 0.78)');
  halo.addColorStop(0.62, 'rgba(72, 66, 58, 0.34)');
  halo.addColorStop(1, 'rgba(72, 66, 58, 0.0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.fill();

  // Jagged radial stress cracks around impact crater
  ctx.strokeStyle = 'rgba(20, 18, 16, 0.62)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + (i % 2) * 0.18;
    const r1 = 8 + (i % 3) * 2;
    const r2 = 17 + (i % 4) * 3.5;
    ctx.beginPath();
    ctx.moveTo(32 + Math.cos(a) * r1, 32 + Math.sin(a) * r1);
    ctx.lineTo(32 + Math.cos(a + 0.08) * r2, 32 + Math.sin(a + 0.08) * r2);
    ctx.stroke();
  }

  // Deep dark core bullet hole + faint metallic/mineral inner bevel
  ctx.fillStyle = '#070606';
  ctx.beginPath();
  ctx.arc(32, 32, 8.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(215, 200, 178, 0.42)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(32, 32, 9.6, -0.6, 1.4);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createIncandescentTracerGeometry() {
  // Crossed 3-plane tapered ribbon along Z in [-0.5, +0.5] (+0.5 = white-hot bullet head, -0.5 = soft vanishing tail!)
  const positions = [];
  const uvs = [];
  const indices = [];
  const halfW = 0.011; // razor-thin 22mm halo width, core shader narrows to ~4mm incandescent filament!
  const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];
  for (let a = 0; a < angles.length; a++) {
    const ca = Math.cos(angles[a]) * halfW;
    const sa = Math.sin(angles[a]) * halfW;
    const base = a * 4;
    // Tail (z = -0.5, u = 0) to Head (z = +0.5, u = 1), slightly tapered at tail
    positions.push(
      -ca * 0.55, -sa * 0.55, -0.5,
       ca * 0.55,  sa * 0.55, -0.5,
       ca * 1.00,  sa * 1.00,  0.5,
      -ca * 1.00, -sa * 1.00,  0.5
    );
    uvs.push(0, 0, 0, 1, 1, 1, 1, 0);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function createIncandescentTracerMaterial() {
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  mat.customProgramCacheKey = () => 'sdzgta-incandescent-tracer-v76';
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = 'varying vec2 vTracerUv;\n' + shader.vertexShader.replace(
      '#include <uv_vertex>',
      '#include <uv_vertex>\nvTracerUv = uv;'
    );
    shader.fragmentShader = 'varying vec2 vTracerUv;\n' + shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `
      float along = clamp(vTracerUv.x, 0.0, 1.0);
      float across = abs(vTracerUv.y * 2.0 - 1.0);
      // Soft Gaussian filament cross-section + bright pinpoint head tapering to incandescent vapor tail
      float radialCore = exp(-across * across * 16.0);
      float radialHalo = exp(-across * across * 3.8);
      float headPeak = smoothstep(0.0, 0.92, along) * smoothstep(1.0, 0.93, along);
      float tailFade = pow(along, 1.65) * smoothstep(1.0, 0.95, along);
      vec3 baseCol = gl_FragColor.rgb;
      vec3 whiteHot = vec3(2.35, 2.22, 1.96);
      vec3 glowCol = mix(baseCol * 1.35, whiteHot, clamp(radialCore * (0.45 + 0.55 * headPeak), 0.0, 1.0));
      float alpha = clamp((radialCore * 0.95 + radialHalo * 0.42) * tailFade, 0.0, 1.0);
      if (alpha < 0.01) discard;
      gl_FragColor = vec4(glowCol * alpha, alpha);
      #include <dithering_fragment>
      `
    );
  };
  return mat;
}

/**
 * SDZGTA V7.6 全特效单 Draw-Call 环形实例池（零运行时 GC 分配，战斗激战高帧零掉帧）：
 * - 非塑料高动态炽热锥化曳光弹道束 (128，三面交叉柔边白热核心+镁锶余晖，单 DC)
 * - 命中电弧/石屑/水花/爆炸火花粒子 (288)
 * - 物理黄铜/12ga 霰弹壳地面真实碰撞弹跳实例池 (96，触地联动材质金属叮当声！)
 * - 世界空间墙面/立柱/地面弹孔贴花环形池 (192，单 Draw Call 留存实战弹痕！)
 * - 零血腥合规「体素数字解构」发光方块群 (320)
 * - 写实梦核「散落发光考卷纸页 / 金色时钟碎片」粒子群 (160)
 * - 体积战术烟雾云球（白灰烟雾弹 & 三角洲绿烟撤离信号）(64)
 */
export class VFXPool {
  constructor(scene) {
    this.scene = scene;

    // 1. V7.6 Photorealistic HDR Incandescent Tapered Tracers (ZERO opaque plastic rods!)
    const tracerGeo = createIncandescentTracerGeometry();
    const tracerMat = createIncandescentTracerMaterial();
    this.tracers = new THREE.InstancedMesh(tracerGeo, tracerMat, 128);
    this.tracers.frustumCulled = false;
    this.tracers.renderOrder = 4;
    this.tracers.count = 0;
    this.tracerItems = [];
    scene.add(this.tracers);

    // 2. Impact sparks / debris / water splash
    const sparkGeo = new THREE.BoxGeometry(0.085, 0.085, 0.085);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.sparks = new THREE.InstancedMesh(sparkGeo, sparkMat, 288);
    this.sparks.frustumCulled = false;
    this.sparks.count = 0;
    this.sparkItems = [];
    scene.add(this.sparks);

    // 3. Real 3D Cylindrical Brass / 12ga Shotgun Shell Casings with Ground Bounce & Audio!
    const shellGeo = new THREE.CylinderGeometry(0.0055, 0.0062, 0.044, 8);
    shellGeo.rotateZ(Math.PI / 2);
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.24,
      metalness: 0.88,
      emissive: 0x3b2808,
      emissiveIntensity: 0.25,
    });
    this.shells = new THREE.InstancedMesh(shellGeo, shellMat, 96);
    this.shells.frustumCulled = false;
    this.shells.count = 0;
    this.shellItems = [];
    scene.add(this.shells);

    // 4. Persistent Bullet Impact Decals (single Draw Call ring buffer on walls/pillars/floors!)
    const decalGeo = new THREE.PlaneGeometry(0.115, 0.115);
    const decalTex = createBulletDecalTexture();
    const decalMat = new THREE.MeshBasicMaterial({
      map: decalTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      side: THREE.DoubleSide,
    });
    this.decals = new THREE.InstancedMesh(decalGeo, decalMat, 192);
    this.decals.frustumCulled = false;
    this.decals.count = 0;
    this.decalItems = [];
    this.decalDirty = false;
    scene.add(this.decals);

    // 5. Digital Voxel Deconstruction (Zero-Gore Compliance Elimination Effect!)
    const voxelGeo = new THREE.BoxGeometry(0.15, 0.15, 0.15);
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

    // 6. Dreamcore Fluttering Exam-Paper Pages
    const paperGeo = new THREE.BoxGeometry(0.24, 0.008, 0.34);
    const paperMat = new THREE.MeshStandardMaterial({
      color: 0xfefcf5,
      emissive: 0xffe4b5,
      emissiveIntensity: 0.85,
      roughness: 0.55,
    });
    this.papers = new THREE.InstancedMesh(paperGeo, paperMat, 160);
    this.papers.frustumCulled = false;
    this.papers.count = 0;
    this.paperItems = [];
    scene.add(this.papers);

    // 7. Volumetric tactical smoke spheres
    const smokeGeo = new THREE.IcosahedronGeometry(1.0, 1);
    const smokeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.96,
      transparent: true,
      opacity: 0.66,
      depthWrite: false,
    });
    this.smokes = new THREE.InstancedMesh(smokeGeo, smokeMat, 64);
    this.smokes.frustumCulled = false;
    this.smokes.count = 0;
    this.smokeItems = [];
    scene.add(this.smokes);

    // 8. V5.1 Expanding Shockwave Domes, Flash Bursts & Molten Lava Rings (single pre-warmed InstancedMesh -> 0 DC when idle!)
    const shockGeo = new THREE.SphereGeometry(1.0, 18, 12);
    const shockMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.shockwaves = new THREE.InstancedMesh(shockGeo, shockMat, 20);
    this.shockwaves.frustumCulled = false;
    this.shockwaves.count = 0;
    this.shockwaveItems = [];
    scene.add(this.shockwaves);

    this.flashLight = new THREE.PointLight(0xffb85c, 0, 15, 2);
    this.flashLight.visible = true;
    scene.add(this.flashLight);
    this.flashTimer = 0;
    this.smokeDispersals = 0;
    this.smokeCarveHits = 0;
    this.glassShatterCount = 0;
    this.doorSplinterCount = 0;
    this.skidDecalCount = 0;
    this.foliageRustleCount = 0;
    this.footContactCount = 0;

    // V3.7+V5.2 Zero-Stutter Pre-Allocation + Idle Pool Visibility Culling (0 DC & 0 scene traversal when count=0!)
    const initM = new THREE.Matrix4();
    const initC = new THREE.Color(0xffffff);
    for (const pool of [this.tracers, this.sparks, this.shells, this.decals, this.voxels, this.papers, this.smokes, this.shockwaves]) {
      pool.setMatrixAt(0, initM);
      pool.setColorAt(0, initC);
      pool.instanceMatrix.needsUpdate = true;
      if (pool.instanceColor) pool.instanceColor.needsUpdate = true;
      pool.count = 0;
      pool.visible = false;
    }
  }

  spawnMuzzleFlash(pos, forwardDir = null, weaponId = 'qbz191') {
    const isHeavy = weaponId === 'awm' || weaponId === 's12k';
    const isMid = weaponId === 'akm' || weaponId === 'qbz191';
    if (forwardDir) {
      // Push dynamic muzzle flash light 1.45m forward so it warms nearby walls/ground without blowing out the 1P handguard & sleeves!
      this.flashLight.position.set(
        pos.x + forwardDir.x * 1.45,
        pos.y + forwardDir.y * 1.45,
        pos.z + forwardDir.z * 1.45
      );
      this.flashLight.intensity = isHeavy ? 16.5 : isMid ? 11.5 : 8.5;
      this.flashLight.distance = isHeavy ? 17 : 14;

      // V9.1.1 Zero-DC Muzzle-Brake Propellant Gas Puff & Incandescent Powder Sparks (reuses pre-allocated sparks & smokes pools!)
      const hLen = Math.hypot(forwardDir.x, forwardDir.z) || 1;
      const rx = -forwardDir.z / hLen;
      const rz = forwardDir.x / hLen;
      const sparkCount = weaponId === 'awm' ? 8 : weaponId === 's12k' ? 9 : weaponId === 'akm' ? 6 : 4;
      const hasBrake = weaponId === 'awm' || weaponId === 'akm' || weaponId === 's12k';
      for (let i = 0; i < sparkCount; i++) {
        if (this.sparkItems.length >= 288) this.sparkItems.shift();
        const sideJet = hasBrake && (i % 2 === 0);
        const sideSign = (i % 4 < 2) ? 1 : -1;
        const fwdSpd = sideJet ? (2.5 + Math.random() * 4.5) : (7.5 + Math.random() * 7.5);
        const latSpd = sideJet ? sideSign * (4.2 + Math.random() * 3.8) : (Math.random() - 0.5) * (weaponId === 's12k' ? 4.8 : 2.2);
        this.sparkItems.push({
          x: pos.x + forwardDir.x * 0.14,
          y: pos.y + forwardDir.y * 0.14,
          z: pos.z + forwardDir.z * 0.14,
          vx: forwardDir.x * fwdSpd + rx * latSpd,
          vy: forwardDir.y * fwdSpd + (Math.random() - 0.35) * 2.2,
          vz: forwardDir.z * fwdSpd + rz * latSpd,
          scale: (isHeavy ? 0.34 : 0.24) + Math.random() * 0.18,
          color: i % 2 === 0 ? 0xfff0b8 : 0xff9d3a,
          life: 0.06 + Math.random() * 0.05,
          maxLife: 0.11,
        });
      }
      // Additive muzzle-blast shockwave flash dome (0 extra DC via shockwaves pool; zero opaque smoke-ball blocking sightline!)
      if (isHeavy || isMid) {
        if (this.shockwaveItems.length >= 20) this.shockwaveItems.shift();
        this.shockwaveItems.push({
          x: pos.x + forwardDir.x * 0.18,
          y: pos.y + forwardDir.y * 0.18,
          z: pos.z + forwardDir.z * 0.18,
          r0: 0.04,
          r1: isHeavy ? 0.34 : 0.19,
          color: isHeavy ? 0xffb84d : 0xffd27a,
          life: isHeavy ? 0.068 : 0.048,
          maxLife: isHeavy ? 0.068 : 0.048,
          flatY: false,
        });
      }
    } else {
      this.flashLight.position.copy(pos);
      this.flashLight.intensity = 12;
      this.flashLight.distance = 15;
    }
    this.flashTimer = isHeavy ? 0.064 : 0.052;
  }

  /**
   * 抛出真实 3D 圆柱黄铜/霰弹壳，自动下落并在真实地形表面弹跳 2-3 次并发声！
   */
  spawnShellCasing(pos, rightVec, weaponId = 'qbz191', groundHintY = null, surface = 'stone') {
    if (this.shellItems.length >= 96) this.shellItems.shift();
    const isShotgun = weaponId === 's12k';
    const isSniper = weaponId === 'awm';
    const isSmg = weaponId === 'mp5k';
    const sx = isSniper ? 1.55 : isShotgun ? 1.38 : isSmg ? 0.68 : 1.05;
    const sr = isShotgun ? 1.65 : isSniper ? 1.18 : isSmg ? 0.85 : 1.0;
    this.shellItems.push({
      x: pos.x,
      y: pos.y,
      z: pos.z,
      vx: rightVec.x * (1.85 + Math.random() * 0.95) + (Math.random() - 0.5) * 0.45,
      vy: 1.55 + Math.random() * 0.85,
      vz: rightVec.z * (1.85 + Math.random() * 0.95) + (Math.random() - 0.5) * 0.45,
      rx: Math.random() * 6.28,
      ry: Math.random() * 6.28,
      rz: Math.random() * 6.28,
      wx: 12 + Math.random() * 14,
      wy: 9 + Math.random() * 11,
      wz: 14 + Math.random() * 16,
      sx,
      sr,
      color: isShotgun ? 0xc9352b : isSniper ? 0xf2c95c : 0xe5b848,
      isShotgun,
      groundY: typeof groundHintY === 'number' ? groundHintY : null,
      surface,
      bounces: 0,
      life: 4.2,
      maxLife: 4.2,
    });
  }

  /**
   * 墙面/石柱/地板持久化弹孔贴花（单 Draw Call 192 槽环形缓冲，自动跳过水面，支持玻璃星芒与木门破痕）
   */
  spawnBulletDecal(pos, normal, role = 'stone', caliberScale = 1.0) {
    if (!normal || role === 'water') return;
    if (this.decalItems.length >= 192) this.decalItems.shift();
    _dir.copy(normal).normalize();
    _quat.setFromUnitVectors(_zAxis, _dir);
    _spinQuat.setFromAxisAngle(_zAxis, Math.random() * Math.PI * 2);
    _quat.multiply(_spinQuat);
    const roleMul = role === 'glass' ? 1.42 : role === 'door' ? 1.15 : 1.0;
    const s = (0.78 + Math.random() * 0.42) * caliberScale * roleMul;
    const color =
      role === 'glass' ? 0xd9f6ff :
      role === 'door' ? 0xb5865a :
      role === 'metal' || role === 'armor' ? 0xd9dee4 :
      role === 'wood' ? 0xcbb092 :
      role === 'grass' ? 0x6c6048 : 0xffffff;
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(pos.x + _dir.x * 0.009, pos.y + _dir.y * 0.009, pos.z + _dir.z * 0.009),
      _quat.clone(),
      new THREE.Vector3(s, s, 1)
    );
    this.decalItems.push({ matrix: m, color });
    this.decalDirty = true;
  }

  /**
   * V5.5 零额外 Draw Call 地面漂移轮胎印（复用 decals 单 DC 环形缓冲！）
   */
  spawnTireSkid(pos, yaw = 0, widthScale = 1.85, lenScale = 7.4) {
    if (!pos) return;
    if (this.decalItems.length >= 192) this.decalItems.shift();
    _quat.setFromAxisAngle(_up, yaw);
    _spinQuat.setFromAxisAngle(_xAxis, -Math.PI / 2);
    _quat.multiply(_spinQuat);
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(pos.x, pos.y + 0.015, pos.z),
      _quat.clone(),
      new THREE.Vector3(widthScale, lenScale, 1)
    );
    this.decalItems.push({ matrix: m, color: 0x1e1d1b });
    this.decalDirty = true;
    this.skidDecalCount++;
  }

  /**
   * V5.7 零额外 Draw Call 灌木绿篱穿梭飞叶粒子（复用既有 sparks 288 槽 InstancedMesh）
   */
  spawnFoliageRustle(pos, moveVel = null, count = 6) {
    if (!pos) return;
    this.foliageRustleCount++;
    const vxBase = moveVel ? THREE.MathUtils.clamp(moveVel.x * 0.28, -2.0, 2.0) : 0;
    const vzBase = moveVel ? THREE.MathUtils.clamp(moveVel.z * 0.28, -2.0, 2.0) : 0;
    const cols = [0x6f8f46, 0x8ca856, 0xc8a452];
    const n = Math.max(1, Math.min(12, count));
    for (let i = 0; i < n; i++) {
      if (this.sparkItems.length >= 288) this.sparkItems.shift();
      this.sparkItems.push({
        x: pos.x + (Math.random() - 0.5) * 0.55,
        y: pos.y + (Math.random() - 0.5) * 0.45,
        z: pos.z + (Math.random() - 0.5) * 0.55,
        vx: vxBase + (Math.random() - 0.5) * 2.2,
        vy: 0.9 + Math.random() * 1.8,
        vz: vzBase + (Math.random() - 0.5) * 2.2,
        scale: 0.65 + Math.random() * 0.50,
        color: cols[i % cols.length],
        life: 0.45 + Math.random() * 0.30,
        maxLife: 0.75,
      });
    }
  }

  /**
   * V5.7 零额外 Draw Call 材质感知脚步/滑铲/翻越微尘与水花粒子（复用既有 sparks 池）
   */
  spawnFootContact(pos, surface = 'stone', intensity = 1.0) {
    if (!pos) return;
    this.footContactCount++;
    const color =
      surface === 'water' ? 0xbfefff :
      surface === 'grass' ? 0x768e4b :
      surface === 'wood' || surface === 'door' ? 0xb88b5e :
      surface === 'metal' ? 0xd8e0e8 : 0xd4cab8;
    const n = Math.max(2, Math.min(6, Math.round(3.5 * intensity)));
    for (let i = 0; i < n; i++) {
      if (this.sparkItems.length >= 288) this.sparkItems.shift();
      this.sparkItems.push({
        x: pos.x + (Math.random() - 0.5) * 0.24,
        y: pos.y + 0.04,
        z: pos.z + (Math.random() - 0.5) * 0.24,
        vx: (Math.random() - 0.5) * 1.8 * intensity,
        vy: (surface === 'water' ? 1.55 : 0.85) + Math.random() * 1.15 * intensity,
        vz: (Math.random() - 0.5) * 1.8 * intensity,
        scale: (surface === 'water' ? 0.55 : 0.48) + Math.random() * 0.38,
        color,
        life: 0.26 + Math.random() * 0.22,
        maxLife: 0.48,
      });
    }
  }

  spawnTracer(from, to, colorHex = 0xffcf78, opts = null) {
    if (this.tracerItems.length >= 128) this.tracerItems.shift();
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dz = to.z - from.z;
    const segLen = Math.hypot(dx, dy, dz);
    if (segLen < 0.08) return;
    const widthScale = opts?.widthScale ?? 1.0;
    const life = opts?.life ?? 0.042;
    const maxLen = opts?.maxLen ?? 4.2;
    // Keep live bullet streak physically short & moving at the leading head (never a frozen 15m laser beam!)
    const useLen = Math.min(segLen, maxLen);
    const invL = 1 / segLen;
    const ax = to.x - dx * invL * useLen;
    const ay = to.y - dy * invL * useLen;
    const az = to.z - dz * invL * useLen;
    this.tracerItems.push({
      ax, ay, az,
      bx: to.x, by: to.y, bz: to.z,
      color: colorHex,
      widthScale,
      brightness: opts?.brightness ?? 1.0,
      life,
      maxLife: life,
    });
  }

  spawnImpact(pos, normal, role = 'stone', decalScale = 1.0) {
    if (role !== 'shield' && role !== 'armor' && role !== 'water') {
      this.spawnBulletDecal(pos, normal, role, decalScale);
    }
    if (role === 'glass') {
      this.glassShatterCount++;
      for (let i = 0; i < 16; i++) {
        if (this.sparkItems.length >= 288) this.sparkItems.shift();
        this.sparkItems.push({
          x: pos.x, y: pos.y, z: pos.z,
          vx: normal.x * (2.6 + Math.random() * 2.2) + (Math.random() - 0.5) * 4.8,
          vy: Math.max(1.1, normal.y * 3.4 + 1.2 + Math.random() * 3.1),
          vz: normal.z * (2.6 + Math.random() * 2.2) + (Math.random() - 0.5) * 4.8,
          scale: 0.72 + Math.random() * 0.85,
          color: i % 3 === 0 ? 0xffffff : i % 2 === 0 ? 0xe2faff : 0x99f0ff,
          life: 0.42 + Math.random() * 0.34,
          maxLife: 0.76,
        });
      }
      return;
    }
    if (role === 'door') {
      this.doorSplinterCount++;
      for (let i = 0; i < 11; i++) {
        if (this.sparkItems.length >= 288) this.sparkItems.shift();
        this.sparkItems.push({
          x: pos.x, y: pos.y, z: pos.z,
          vx: normal.x * (2.8 + Math.random() * 1.8) + (Math.random() - 0.5) * 3.8,
          vy: Math.max(1.0, normal.y * 3.2 + 0.8 + Math.random() * 2.6),
          vz: normal.z * (2.8 + Math.random() * 1.8) + (Math.random() - 0.5) * 3.8,
          scale: 0.85 + Math.random() * 0.9,
          color: i % 3 === 0 ? 0xc79a66 : i % 2 === 0 ? 0x9c6b3f : 0x6e4726,
          life: 0.40 + Math.random() * 0.30,
          maxLife: 0.70,
        });
      }
      return;
    }
    const color =
      role === 'water' ? 0xcceeff :
      role === 'metal' || role === 'armor' ? 0xffbb33 :
      role === 'shield' ? 0x38e8ff :
      role === 'grass' ? 0x7b8c52 :
      role === 'wood' ? 0xa3744c : 0xd6cfc2;
    const count = role === 'shield' || role === 'armor' ? 14 : 11;
    for (let i = 0; i < count; i++) {
      if (this.sparkItems.length >= 288) this.sparkItems.shift();
      const spread = role === 'water' ? 2.8 : 4.2;
      this.sparkItems.push({
        x: pos.x, y: pos.y, z: pos.z,
        vx: normal.x * 4.8 + (Math.random() - 0.5) * spread,
        vy: Math.max(1.5, normal.y * 4.6 + Math.random() * 3.2),
        vz: normal.z * 4.8 + (Math.random() - 0.5) * spread,
        scale: role === 'water' ? 1.65 : 1.05 + Math.random() * 0.85,
        color,
        life: 0.38 + Math.random() * 0.28,
        maxLife: 0.66,
      });
    }
    // V9.1.1 Downrange Concrete/Dirt/Metal Impact Dust Plume (zero extra DC via decorative isBlastSmoke!)
    if (role !== 'water' && role !== 'shield' && role !== 'armor') {
      if (this.smokeItems.length >= 64) this.smokeItems.shift();
      this.smokeItems.push({
        x: pos.x + normal.x * 0.16,
        y: pos.y + normal.y * 0.16 + 0.05,
        z: pos.z + normal.z * 0.16,
        baseRadius: Math.max(0.22, Math.min(0.46, 0.30 * decalScale)),
        color: role === 'grass' ? 0x8a8268 : role === 'wood' ? 0xb59b7c : 0xd3ccc0,
        life: 0.44,
        maxLife: 0.44,
        spin: (Math.random() - 0.5) * 2.0,
        phase: Math.random() * 6.28,
        isBlastSmoke: true,
      });
    }
  }

  spawnShockwave(pos, r0, r1, colorHex = 0xffc878, life = 0.28, flatY = false) {
    if (this.shockwaveItems.length >= 20) this.shockwaveItems.shift();
    this.shockwaveItems.push({
      x: pos.x,
      y: pos.y,
      z: pos.z,
      r0,
      r1,
      flatY,
      color: colorHex,
      life,
      maxLife: life,
    });
  }

  spawnFuseSpark(pos, colorHex = 0xffb84d, count = 2, scale = 0.72) {
    for (let i = 0; i < count; i++) {
      if (this.sparkItems.length >= 288) this.sparkItems.shift();
      this.sparkItems.push({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        vx: (Math.random() - 0.5) * 1.9,
        vy: 0.7 + Math.random() * 1.4,
        vz: (Math.random() - 0.5) * 1.9,
        scale: scale * (0.75 + Math.random() * 0.5),
        color: colorHex,
        life: 0.16 + Math.random() * 0.14,
        maxLife: 0.30,
      });
    }
  }

  spawnExplosion(pos, radius = 6) {
    this.flashLight.color.setHex(0xffb454);
    this.flashLight.position.copy(pos);
    this.flashLight.intensity = 52;
    this.flashLight.distance = 22;
    this.flashTimer = 0.16;

    // 1. 3D spherical blast pressure dome + ground Mach-stem shockwave ring
    this.spawnShockwave(pos, 0.4, radius * 0.90, 0xffb86c, 0.24, false);
    this.spawnShockwave({ x: pos.x, y: pos.y + 0.08, z: pos.z }, 0.5, radius * 1.18, 0xffe4b8, 0.34, true);

    // 2. Persistent ground scorch crater decal
    this.spawnBulletDecal(pos, _up, 'stone', 4.4);

    // 3. 16 radial high-velocity glowing shrapnel streaks
    const originUp = new THREE.Vector3(pos.x, pos.y + 0.26, pos.z);
    for (let s = 0; s < 16; s++) {
      const az = (s / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const el = 0.08 + Math.random() * 0.72;
      const len = radius * (0.75 + Math.random() * 0.65);
      const end = new THREE.Vector3(
        originUp.x + Math.cos(az) * Math.cos(el) * len,
        originUp.y + Math.sin(el) * len,
        originUp.z + Math.sin(az) * Math.cos(el) * len
      );
      this.spawnTracer(originUp, end, s % 3 === 0 ? 0xfff0b8 : 0xff9438);
    }

    // 4. 38 hot shrapnel debris & spark chunks
    for (let i = 0; i < 38; i++) {
      if (this.sparkItems.length >= 288) this.sparkItems.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = 4.2 + Math.random() * (radius * 1.9);
      this.sparkItems.push({
        x: pos.x, y: pos.y + 0.3, z: pos.z,
        vx: Math.cos(a) * spd,
        vy: 3.6 + Math.random() * 8.2,
        vz: Math.sin(a) * spd,
        scale: 1.55 + Math.random() * 1.9,
        color: i % 4 === 0 ? 0xfff0a8 : i % 3 === 0 ? 0x38e8ff : 0xff8a30,
        life: 0.55 + Math.random() * 0.42,
        maxLife: 0.97,
      });
    }

    // 5. 6 brief dark cordite blast smoke clouds (marked isBlastSmoke so they don't act like M18 vision smoke)
    for (let b = 0; b < 6; b++) {
      if (this.smokeItems.length >= 64) this.smokeItems.shift();
      const a = (b / 6) * Math.PI * 2 + Math.random() * 0.5;
      const r = 0.6 + Math.random() * (radius * 0.35);
      this.smokeItems.push({
        x: pos.x + Math.cos(a) * r,
        y: pos.y + 0.65 + Math.random() * 0.9,
        z: pos.z + Math.sin(a) * r,
        baseRadius: 1.45 + Math.random() * 0.85,
        color: b % 2 === 0 ? 0x45403b : 0x5c534a,
        life: 2.1,
        maxLife: 2.1,
        spin: (Math.random() - 0.5) * 1.4,
        phase: Math.random() * 6.28,
        isBlastSmoke: true,
      });
    }
  }

  /**
   * V5.1 M84 震爆闪光弹：镁光高频冷白闪球 + 扩散声学冲击环 + 镁火花溅射
   */
  spawnStunFlash(pos, radius = 11.5) {
    this.flashLight.color.setHex(0xe2fbff);
    this.flashLight.position.copy(pos);
    this.flashLight.intensity = 68;
    this.flashLight.distance = 24;
    this.flashTimer = 0.18;

    this.spawnShockwave({ x: pos.x, y: pos.y + 0.3, z: pos.z }, 0.3, 4.8, 0xf2ffff, 0.19, false);
    this.spawnShockwave({ x: pos.x, y: pos.y + 0.12, z: pos.z }, 0.6, radius, 0x62eeff, 0.28, true);

    for (let i = 0; i < 26; i++) {
      if (this.sparkItems.length >= 288) this.sparkItems.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = 3.8 + Math.random() * 7.8;
      this.sparkItems.push({
        x: pos.x, y: pos.y + 0.28, z: pos.z,
        vx: Math.cos(a) * spd,
        vy: 2.0 + Math.random() * 5.2,
        vz: Math.sin(a) * spd,
        scale: 1.15 + Math.random() * 1.1,
        color: i % 2 === 0 ? 0xf6ffff : 0x5ae8ff,
        life: 0.28 + Math.random() * 0.22,
        maxLife: 0.50,
      });
    }
  }

  /**
   * 零流血合规 + 写实梦核美学：目标淘汰时触发「青金体素解构 + 飘散发光高三考卷纸页」上升消散！
   */
  spawnDigitalDeconstruct(pos, teamColor = 0x38e8ff) {
    for (let i = 0; i < 28; i++) {
      if (this.voxelItems.length >= 320) this.voxelItems.shift();
      const rx = (Math.random() - 0.5) * 0.65;
      const ry = Math.random() * 1.65;
      const rz = (Math.random() - 0.5) * 0.65;
      this.voxelItems.push({
        x: pos.x + rx, y: pos.y + ry, z: pos.z + rz,
        vx: rx * 2.2 + (Math.random() - 0.5) * 1.2,
        vy: 1.4 + Math.random() * 2.5,
        vz: rz * 2.2 + (Math.random() - 0.5) * 1.2,
        spin: (Math.random() - 0.5) * 6,
        rot: Math.random() * 6.28,
        color: i % 4 === 0 ? 0xffd166 : teamColor,
        life: 1.15 + Math.random() * 0.45,
        maxLife: 1.6,
      });
    }
    for (let i = 0; i < 16; i++) {
      if (this.paperItems.length >= 160) this.paperItems.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = 0.8 + Math.random() * 1.8;
      this.paperItems.push({
        x: pos.x + (Math.random() - 0.5) * 0.5,
        y: pos.y + 0.5 + Math.random() * 1.2,
        z: pos.z + (Math.random() - 0.5) * 0.5,
        vx: Math.cos(a) * spd,
        vy: 1.0 + Math.random() * 1.9,
        vz: Math.sin(a) * spd,
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        rz: Math.random() * 6,
        color: i % 5 === 0 ? 0xffdfa0 : 0xf7fbff,
        life: 2.0 + Math.random() * 0.9,
        maxLife: 2.9,
      });
    }
  }

  spawnSmokePuff(pos, spreadR = 2.4, duration = 13.5, colorHex = 0xdce3e8) {
    if (this.smokeItems.length >= 64) this.smokeItems.shift();
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * spreadR;
    this.smokeItems.push({
      x: pos.x + Math.cos(a) * r,
      y: pos.y + 0.75 + Math.random() * 1.85,
      z: pos.z + Math.sin(a) * r,
      baseRadius: 2.15 + Math.random() * 1.35,
      color: colorHex,
      life: duration,
      maxLife: duration,
      spin: (Math.random() - 0.5) * 0.75,
      phase: Math.random() * 6.28,
      carve: 0,
      disperseTimer: 0,
      disperseMax: 0,
      ox: 0,
      oz: 0,
    });
  }

  spawnSmokeCloud(pos, duration = 14.5, colorHex = 0xdce3e8) {
    for (let i = 0; i < 12; i++) {
      if (this.smokeItems.length >= 64) this.smokeItems.shift();
      const a = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const r = i < 2 ? 0.35 * i : 1.15 + Math.random() * 2.15;
      this.smokeItems.push({
        x: pos.x + Math.cos(a) * r,
        y: pos.y + 0.8 + (i % 3) * 0.72 + Math.random() * 0.45,
        z: pos.z + Math.sin(a) * r,
        baseRadius: 2.15 + Math.random() * 1.35,
        color: colorHex,
        life: duration,
        maxLife: duration,
        spin: (Math.random() - 0.5) * 0.65,
        phase: Math.random() * 6.28,
        carve: 0,
        disperseTimer: 0,
        disperseMax: 0,
        ox: 0,
        oz: 0,
      });
    }
  }

  _smokeDensityFactor(s) {
    const disp = (s.disperseTimer > 0 && s.disperseMax > 0)
      ? Math.sin(Math.min(1, s.disperseTimer / s.disperseMax) * Math.PI * 0.5) * 0.88
      : 0;
    return Math.max(0.08, 1 - Math.max(disp, s.carve || 0));
  }

  /**
   * V5.2 CS2-Grade HE Explosion Smoke Blast Clearing: blows active tactical smoke puffs radially open for ~2.25s!
   */
  disperseSmokeByExplosion(blastPos, blastRadius = 7.5) {
    if (!this.smokeItems.length || !blastPos) return 0;
    let dispersed = 0;
    for (let i = 0; i < this.smokeItems.length; i++) {
      const s = this.smokeItems[i];
      if (s.isThermiteEmber || s.isBlastSmoke || s.life <= 0.35) continue;
      const dx = (s.x + (s.ox || 0)) - blastPos.x;
      const dy = s.y - blastPos.y;
      const dz = (s.z + (s.oz || 0)) - blastPos.z;
      const dist = Math.hypot(dx, dy, dz);
      const reach = blastRadius + s.baseRadius + 1.6;
      if (dist < reach) {
        const horiz = Math.hypot(dx, dz);
        const rx = horiz > 0.05 ? dx / horiz : Math.cos(i * 1.7);
        const rz = horiz > 0.05 ? dz / horiz : Math.sin(i * 1.7);
        const pushScale = (1 - 0.45 * (dist / reach)) * 1.45;
        s.ox = (s.ox || 0) + rx * pushScale;
        s.oz = (s.oz || 0) + rz * pushScale;
        s.disperseMax = 2.25;
        s.disperseTimer = Math.max(s.disperseTimer || 0, 2.25 * (1 - 0.32 * (dist / reach)));
        s.life = Math.max(0.38, s.life - 1.4);
        dispersed++;
      }
    }
    if (dispersed > 0) {
      this.smokeDispersals++;
      this.spawnShockwave(blastPos, 0.8, blastRadius * 0.95, 0xdce6ee, 0.24, true);
    }
    return dispersed;
  }

  /**
   * V5.2 CS2-Grade Gunfire & Heavy Turret Smoke Carving: bullets punch temporary sightline channels through smoke!
   */
  carveSmokeByRay(origin, dir, maxDist, strength = 0.20) {
    if (!this.smokeItems.length || !origin || !dir || maxDist <= 0.05) return 0;
    let carved = 0;
    for (let i = 0; i < this.smokeItems.length; i++) {
      const s = this.smokeItems[i];
      if (s.isThermiteEmber || s.isBlastSmoke || s.life <= 0.35) continue;
      const sx = s.x + (s.ox || 0);
      const sz = s.z + (s.oz || 0);
      const t = Math.max(0, Math.min(maxDist, (sx - origin.x) * dir.x + (s.y - origin.y) * dir.y + (sz - origin.z) * dir.z));
      const cx = origin.x + dir.x * t - sx;
      const cy = origin.y + dir.y * t - s.y;
      const cz = origin.z + dir.z * t - sz;
      const r = s.baseRadius + 0.85;
      if (cx * cx + cy * cy + cz * cz < r * r) {
        s.carve = Math.min(0.76, (s.carve || 0) + strength);
        carved++;
      }
    }
    if (carved > 0) this.smokeCarveHits += carved;
    return carved;
  }

  isInsideSmoke(pos) {
    for (let i = 0; i < this.smokeItems.length; i++) {
      const s = this.smokeItems[i];
      if (s.life <= 0.35 || s.isThermiteEmber || s.isBlastSmoke) continue;
      const factor = this._smokeDensityFactor(s);
      if (factor < 0.38) continue;
      const sx = s.x + (s.ox || 0);
      const sz = s.z + (s.oz || 0);
      const dx = pos.x - sx, dz = pos.z - sz;
      const r = (s.baseRadius + 1.2) * factor;
      if (dx * dx + dz * dz < r * r) return true;
    }
    return false;
  }

  /**
   * V4.0+V5.2 真实烟雾弹视线阻断检测（自动尊重手雷清烟/重机枪穿烟洞口，AI 与玩家共享同一视线窗口！）
   */
  isLineBlockedBySmoke(pA, pB) {
    if (!this.smokeItems.length || !pA || !pB) return false;
    const abx = pB.x - pA.x;
    const aby = pB.y - pA.y;
    const abz = pB.z - pA.z;
    const lenSq = abx * abx + aby * aby + abz * abz;
    if (lenSq < 1e-4) return this.isInsideSmoke(pA);
    for (let i = 0; i < this.smokeItems.length; i++) {
      const s = this.smokeItems[i];
      if (s.life <= 0.35 || s.isThermiteEmber || s.isBlastSmoke) continue;
      const factor = this._smokeDensityFactor(s);
      if (factor < 0.38) continue;
      const sx = s.x + (s.ox || 0);
      const sz = s.z + (s.oz || 0);
      const t = Math.max(0, Math.min(1, ((sx - pA.x) * abx + (s.y - pA.y) * aby + (sz - pA.z) * abz) / lenSq));
      const cx = pA.x + abx * t - sx;
      const cy = pA.y + aby * t - s.y;
      const cz = pA.z + abz * t - sz;
      const r = (s.baseRadius + 1.2) * factor;
      if (cx * cx + cy * cy + cz * cz < r * r) return true;
    }
    return false;
  }

  /**
   * V5.1 铝热破甲燃烧弹：地面熔岩光环 + 2500°C 白热火花喷泉 + 灼烧碳痕与热烟（复用 InstancedMesh 池）
   */
  spawnThermiteBurst(pos, radius = 4.6, initial = false) {
    if (initial) {
      this.flashLight.color.setHex(0xff7838);
      this.flashLight.position.copy(pos);
      this.flashLight.intensity = 40;
      this.flashLight.distance = 18;
      this.flashTimer = 0.18;
      this.spawnBulletDecal(pos, _up, 'stone', 3.6);
      this.spawnShockwave({ x: pos.x, y: pos.y + 0.06, z: pos.z }, radius * 0.35, radius * 0.96, 0xff5a24, 0.56, true);
    } else {
      this.spawnShockwave({ x: pos.x, y: pos.y + 0.06, z: pos.z }, radius * 0.70, radius * 0.98, 0xff6e2c, 0.38, true);
    }
    const count = initial ? 34 : 14;
    for (let i = 0; i < count; i++) {
      if (this.sparkItems.length >= 288) this.sparkItems.shift();
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * radius * 0.88;
      this.sparkItems.push({
        x: pos.x + Math.cos(a) * r,
        y: pos.y + 0.12 + Math.random() * 0.25,
        z: pos.z + Math.sin(a) * r,
        vx: (Math.random() - 0.5) * (initial ? 6.8 : 1.8),
        vy: (initial ? 3.5 : 1.7) + Math.random() * (initial ? 5.6 : 3.2),
        vz: (Math.random() - 0.5) * (initial ? 6.8 : 1.8),
        scale: (initial ? 1.55 : 1.2) + Math.random() * 1.15,
        color: i % 3 === 0 ? 0xfff2a6 : i % 2 === 0 ? 0xff5a24 : 0xff9438,
        life: 0.42 + Math.random() * 0.36,
        maxLife: 0.78,
      });
    }
    if (initial || Math.random() < 0.55) {
      if (this.smokeItems.length >= 64) this.smokeItems.shift();
      this.smokeItems.push({
        x: pos.x + (Math.random() - 0.5) * radius * 0.55,
        y: pos.y + 0.48,
        z: pos.z + (Math.random() - 0.5) * radius * 0.55,
        baseRadius: 1.45 + Math.random() * 0.75,
        color: Math.random() < 0.5 ? 0xff6e30 : 0x3b3530,
        life: 1.15,
        maxLife: 1.15,
        spin: (Math.random() - 0.5) * 1.2,
        phase: Math.random() * 6.28,
        isThermiteEmber: true,
      });
    }
  }

  update(dt, collider = null, audio = null) {
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) {
        this.flashLight.intensity = 0;
        this.flashLight.color.setHex(0xffb85c);
      }
    }

    // 1. V7.6 Photorealistic Moving Incandescent Tracers (tapered HDR filament, zero frozen plastic rods!)
    let tc = 0;
    for (let i = this.tracerItems.length - 1; i >= 0; i--) {
      const t = this.tracerItems[i];
      t.life -= dt;
      if (t.life <= 0) { this.tracerItems.splice(i, 1); continue; }
      _dir.set(t.bx - t.ax, t.by - t.ay, t.bz - t.az);
      const fullLen = _dir.length();
      if (fullLen < 0.04) { this.tracerItems.splice(i, 1); continue; }
      _dir.multiplyScalar(1 / fullLen);
      const fade = Math.max(0, t.life / t.maxLife);
      // As the brief pyrotechnic afterglow decays, tail shrinks forward toward the bullet head!
      const visLen = Math.max(0.18, fullLen * (0.45 + 0.55 * fade));
      const cx = t.bx - _dir.x * (visLen * 0.5);
      const cy = t.by - _dir.y * (visLen * 0.5);
      const cz = t.bz - _dir.z * (visLen * 0.5);
      _pos.set(cx, cy, cz);
      _quat.setFromUnitVectors(_zAxis, _dir);
      const ws = (t.widthScale || 1.0) * (0.55 + 0.45 * fade);
      _scale.set(ws, ws, visLen);
      _m4.compose(_pos, _quat, _scale);
      this.tracers.setMatrixAt(tc, _m4);
      _col.setHex(t.color).multiplyScalar(fade * (t.brightness || 1.0));
      this.tracers.setColorAt(tc, _col);
      tc++;
    }
    this.tracers.count = tc;
    this.tracers.visible = tc > 0;
    if (tc > 0) {
      this.tracers.instanceMatrix.needsUpdate = true;
      if (this.tracers.instanceColor) this.tracers.instanceColor.needsUpdate = true;
    }

    // 2. Sparks & Debris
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
    this.sparks.visible = sc > 0;
    if (sc > 0) {
      this.sparks.instanceMatrix.needsUpdate = true;
      if (this.sparks.instanceColor) this.sparks.instanceColor.needsUpdate = true;
    }

    // 3. Physical Brass & 12ga Shell Casings with Real Ground Collision Bounce + Audio!
    let shc = 0;
    for (let i = this.shellItems.length - 1; i >= 0; i--) {
      const s = this.shellItems[i];
      s.life -= dt;
      if (s.life <= 0) { this.shellItems.splice(i, 1); continue; }

      if (s.bounces < 3) {
        s.vy -= 11.2 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;
        s.rx += s.wx * dt;
        s.ry += s.wy * dt;
        s.rz += s.wz * dt;

        // Lazily resolve real floor elevation under falling shell once via fast vertical raycast
        if (s.groundY === null && collider) {
          _rayOrigin.set(s.x, s.y + 0.2, s.z);
          const hit = collider.raycastWorld(_rayOrigin, _down, 4.5, _rayHit);
          if (hit) {
            s.groundY = hit.point.y + 0.008;
            s.surface = hit.role || 'stone';
          } else {
            s.groundY = s.y - 1.55;
          }
        }
        const floorY = s.groundY !== null ? s.groundY : -100;
        if (s.y <= floorY && s.vy < 0) {
          s.y = floorY;
          const impactSpeed = Math.abs(s.vy);
          s.bounces++;
          if (s.bounces <= 2 && impactSpeed > 0.65) {
            audio?.playShellBounce(s.surface, Math.min(1.0, impactSpeed / 4.2), s.isShotgun);
          }
          if (s.bounces >= 3 || impactSpeed < 0.6) {
            s.vx = 0; s.vy = 0; s.vz = 0;
            s.wx = 0; s.wy = 0; s.wz = 0;
            s.rx = 0; s.rz = 0; // lie flat on the floor
            s.bounces = 3;
          } else {
            s.vy = impactSpeed * (s.surface === 'grass' ? 0.24 : 0.44);
            s.vx = s.vx * 0.56 + (Math.random() - 0.5) * 0.45;
            s.vz = s.vz * 0.56 + (Math.random() - 0.5) * 0.45;
            s.wx *= 0.55; s.wy *= 0.55; s.wz *= 0.55;
          }
        }
      }

      const fade = s.life < 0.6 ? s.life / 0.6 : 1.0;
      _pos.set(s.x, s.y, s.z);
      _euler.set(s.rx, s.ry, s.rz);
      _quat.setFromEuler(_euler);
      _scale.set(s.sx * fade, s.sr * fade, s.sr * fade);
      _m4.compose(_pos, _quat, _scale);
      this.shells.setMatrixAt(shc, _m4);
      this.shells.setColorAt(shc, _col.setHex(s.color));
      shc++;
    }
    this.shells.count = shc;
    this.shells.visible = shc > 0;
    if (shc > 0) {
      this.shells.instanceMatrix.needsUpdate = true;
      if (this.shells.instanceColor) this.shells.instanceColor.needsUpdate = true;
    }

    // 4. Persistent World Bullet Decals (only upload when new decal hits!)
    if (this.decalDirty) {
      const dc = this.decalItems.length;
      for (let i = 0; i < dc; i++) {
        this.decals.setMatrixAt(i, this.decalItems[i].matrix);
        this.decals.setColorAt(i, _col.setHex(this.decalItems[i].color));
      }
      this.decals.count = dc;
      this.decals.visible = dc > 0;
      this.decals.instanceMatrix.needsUpdate = true;
      if (this.decals.instanceColor) this.decals.instanceColor.needsUpdate = true;
      this.decalDirty = false;
    }

    // 5. Voxels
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
    this.voxels.visible = vc > 0;
    if (vc > 0) {
      this.voxels.instanceMatrix.needsUpdate = true;
      if (this.voxels.instanceColor) this.voxels.instanceColor.needsUpdate = true;
    }

    // 6. Dreamcore fluttering exam paper pages
    let pc = 0;
    for (let i = this.paperItems.length - 1; i >= 0; i--) {
      const p = this.paperItems[i];
      p.life -= dt;
      if (p.life <= 0) { this.paperItems.splice(i, 1); continue; }
      p.vy -= 0.75 * dt;
      p.x += (p.vx + Math.sin(p.life * 5 + i) * 0.45) * dt;
      p.y += p.vy * dt;
      p.z += (p.vz + Math.cos(p.life * 4.2 + i) * 0.45) * dt;
      p.rx += dt * 3.1;
      p.ry += dt * 2.2;
      p.rz += dt * 1.9;
      const f = Math.min(1, p.life * 1.4);
      _pos.set(p.x, p.y, p.z);
      _euler.set(p.rx, p.ry, p.rz);
      _quat.setFromEuler(_euler);
      _scale.set(f, 1, f);
      _m4.compose(_pos, _quat, _scale);
      this.papers.setMatrixAt(pc, _m4);
      this.papers.setColorAt(pc, _col.setHex(p.color));
      pc++;
    }
    this.papers.count = pc;
    this.papers.visible = pc > 0;
    if (pc > 0) {
      this.papers.instanceMatrix.needsUpdate = true;
      if (this.papers.instanceColor) this.papers.instanceColor.needsUpdate = true;
    }

    // 7. Volumetric Smoke (with gentle organic billowing rotation, thermal rise, HE blast-clearing & bullet carving!)
    let smc = 0;
    for (let i = this.smokeItems.length - 1; i >= 0; i--) {
      const s = this.smokeItems[i];
      s.life -= dt;
      if (s.life <= 0) { this.smokeItems.splice(i, 1); continue; }
      if (s.carve > 0) s.carve = Math.max(0, s.carve - dt * 0.58);
      if (s.disperseTimer > 0) s.disperseTimer = Math.max(0, s.disperseTimer - dt);
      if (s.ox) s.ox *= Math.max(0, 1 - dt * 1.35);
      if (s.oz) s.oz *= Math.max(0, 1 - dt * 1.35);
      const age = 1 - s.life / s.maxLife;
      const grow = Math.min(1, age * 5.2) * Math.min(1, s.life * 0.45);
      const factor = (s.isThermiteEmber || s.isBlastSmoke) ? 1.0 : this._smokeDensityFactor(s);
      const r = s.baseRadius * (0.42 + grow * 0.96) * factor;
      const swirl = (s.phase || 0) + age * (s.spin || 0.4) * 4.0;
      _pos.set(s.x + (s.ox || 0) + Math.sin(swirl) * 0.14, s.y + age * (s.isBlastSmoke ? 1.85 : 0.92), s.z + (s.oz || 0) + Math.cos(swirl) * 0.14);
      _quat.setFromAxisAngle(_up, swirl);
      _scale.set(r, r * 0.80, r);
      _m4.compose(_pos, _quat, _scale);
      this.smokes.setMatrixAt(smc, _m4);
      this.smokes.setColorAt(smc, _col.setHex(s.color));
      smc++;
    }
    this.smokes.count = smc;
    this.smokes.visible = smc > 0;
    if (smc > 0) {
      this.smokes.instanceMatrix.needsUpdate = true;
      if (this.smokes.instanceColor) this.smokes.instanceColor.needsUpdate = true;
    }

    // 8. Expanding Shockwave Domes, Flash Bursts & Molten Lava Rings
    let swc = 0;
    for (let i = this.shockwaveItems.length - 1; i >= 0; i--) {
      const w = this.shockwaveItems[i];
      w.life -= dt;
      if (w.life <= 0) { this.shockwaveItems.splice(i, 1); continue; }
      const age = 1 - w.life / w.maxLife;
      const easeOut = 1 - (1 - age) * (1 - age);
      const fade = Math.max(0.02, 1 - age);
      const r = THREE.MathUtils.lerp(w.r0, w.r1, easeOut);
      _pos.set(w.x, w.y, w.z);
      _quat.identity();
      _scale.set(r, w.flatY ? Math.max(0.06, r * 0.08 * fade) : r * 0.85, r);
      _m4.compose(_pos, _quat, _scale);
      this.shockwaves.setMatrixAt(swc, _m4);
      _col.setHex(w.color).multiplyScalar(fade);
      this.shockwaves.setColorAt(swc, _col);
      swc++;
    }
    this.shockwaves.count = swc;
    this.shockwaves.visible = swc > 0;
    if (swc > 0) {
      this.shockwaves.instanceMatrix.needsUpdate = true;
      if (this.shockwaves.instanceColor) this.shockwaves.instanceColor.needsUpdate = true;
    }
  }
}
