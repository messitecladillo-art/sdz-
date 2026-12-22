import * as THREE from 'three';
import { siteToWorld } from '../../engine/CampusCoords.js';

const _m4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _eul = new THREE.Euler(0, 0, 0, 'YXZ');
const _invQ = new THREE.Quaternion();
const _lOrig = new THREE.Vector3();
const _lDir = new THREE.Vector3();
const _hitN = new THREE.Vector3();
const _cIntactDrum = new THREE.Color(0xc92c22);
const _cCharred = new THREE.Color(0x1f1d1b);
const _cWood = new THREE.Color(0x9b7245);
const _cBandDrum = new THREE.Color(0xf2c94c);
const _cBandWood = new THREE.Color(0xd99b26);
const _cGlassIntact = new THREE.Color(0x9ad4e6);
const _cGlassShard = new THREE.Color(0xd4eef5);
const _cBreakerIntact = new THREE.Color(0x5d6a75);
const _cLedLive = new THREE.Color(0x32e875);
const _cLedTripped = new THREE.Color(0xff3828);

/** V8.9 Seamlessly tileable foaming pressurized water-streak & droplet spray texture (0 extra DC!) */
function makeHydrantGeyserTexture() {
  if (typeof document === 'undefined') {
    const dt = new THREE.DataTexture(new Uint8Array([220, 246, 255, 210, 220, 246, 255, 210, 220, 246, 255, 210, 220, 246, 255, 210]), 2, 2);
    dt.wrapS = dt.wrapT = THREE.RepeatWrapping;
    dt.needsUpdate = true;
    return dt;
  }
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 256);

  // Soft translucent aerated water sheen base
  const bg = ctx.createLinearGradient(0, 0, 128, 0);
  bg.addColorStop(0.0, 'rgba(185,232,250,0.16)');
  bg.addColorStop(0.5, 'rgba(232,249,255,0.44)');
  bg.addColorStop(1.0, 'rgba(185,232,250,0.16)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 256);

  // Seamless vertical foaming high-velocity water filaments & aerated droplet streaks
  for (let i = 0; i < 64; i++) {
    const x = (i * 37 + 11) % 122;
    const y = (i * 73) % 256;
    const w = 2 + (i % 5);
    const h = 24 + (i % 46);
    const alpha = 0.28 + ((i * 19) % 55) * 0.01;
    ctx.fillStyle = i % 3 === 0 ? `rgba(255,255,255,${alpha.toFixed(2)})` : `rgba(205,242,255,${(alpha * 0.85).toFixed(2)})`;
    ctx.fillRect(x, y, w, h);
    if (y + h > 256) ctx.fillRect(x, 0, w, (y + h) - 256); // Wrap cleanly for seamless RepeatWrapping!
  }
  // Fine spray mist droplets
  for (let i = 0; i < 110; i++) {
    const x = (i * 53 + 7) % 126;
    const y = (i * 97 + 13) % 254;
    const r = 1 + (i % 3);
    ctx.fillStyle = `rgba(245,252,255,${(0.32 + (i % 5) * 0.12).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

// 18 Explosive Red Fuel Drums placed across campus parking, gates, freight yard, gym & roads
const FUEL_DRUM_SPECS = [
  { site: [120.5, 368.0, 0.12], label: '南门岗亭油桶' },
  { site: [132.5, 355.0, 0.12], label: '南苑路侧油桶' },
  { site: [148.0, 294.0, 0.12], label: '文昌东道油桶' },
  { site: [259.5, 292.0, 0.12], label: '东侧车位油桶' },
  { site: [260.0, 272.0, 0.12], label: '东围墙油桶' },
  { site: [184.0, 296.0, 0.12], label: '车库坡道油桶' },
  { site: [195.0, 212.0, 0.14], label: '田径场南角油桶' },
  { site: [232.0, 165.0, 0.14], label: '体育馆外油桶' },
  { site: [148.0, 178.0, 0.12], label: '中心环道油桶' },
  { site: [88.0, 224.0, 0.12], label: '砚池北岸油桶' },
  { site: [68.0, 268.0, 0.12], label: '来秀东阶油桶' },
  { site: [126.0, 128.0, 0.12], label: '成达南廊油桶' },
  { site: [145.0, 74.0, 0.12], label: '北门通道油桶' },
  { site: [44.0, 326.0, 0.12], label: '西区停车位油桶' },
  { world: [-22, -0.55, 210], label: '新民西路外油桶' },
  { world: [-8, -0.52, -322], label: '北环货运场油桶A' },
  { world: [-16, -0.52, -330], label: '北环货运场油桶B' },
  { world: [358, 5.82, -24], label: '东环停机坪油桶' },
];

// 18 Breakable / Rammable Wooden Tactical Barricades & Crates
const BARRICADE_SPECS = [
  { site: [126.5, 344.0, 0.12], yaw: 0.08, label: '南苑木质路障' },
  { site: [115.0, 336.0, 0.12], yaw: 0.42, label: '孔子广场掩体木箱' },
  { site: [138.0, 272.0, 0.12], yaw: 1.57, label: '文昌连廊木障' },
  { site: [106.0, 232.0, 0.12], yaw: 0.12, label: '砚池桥头木障' },
  { site: [72.0, 244.0, 0.12], yaw: -0.35, label: '来秀北道木障' },
  { site: [152.0, 210.0, 0.12], yaw: 1.48, label: '东环弯道木障' },
  { site: [176.0, 180.0, 0.14], yaw: 0.05, label: '田径场西口木障' },
  { site: [215.0, 182.0, 0.14], yaw: 1.55, label: '体育馆南梯木障' },
  { site: [248.0, 286.0, 0.12], yaw: 0.02, label: '东车场木箱阵' },
  { site: [192.0, 294.0, 0.12], yaw: 0.16, label: '车库入口木障' },
  { site: [134.0, 148.0, 0.12], yaw: 0.0, label: '成达广场木障' },
  { site: [110.0, 152.0, 0.12], yaw: 1.52, label: '大成楼前木障' },
  { site: [143.0, 96.0, 0.12], yaw: 0.06, label: '北苑大道木障' },
  { site: [78.0, 182.0, 0.12], yaw: 0.72, label: '图书馆前木箱' },
  { site: [50.0, 312.0, 0.12], yaw: 1.45, label: '西区路障木箱' },
  { world: [-14, -0.55, 208], yaw: 0.10, label: '新民西路木质施工栏' },
  { world: [-12, -0.52, -314], yaw: 0.30, label: '北环货运木箱垛' },
  { world: [-262, -0.45, 126], yaw: 1.25, label: '练湖码头木护栏' },
];

/**
 * SDZGTA V7.6 可摧毁场景物理系统 (Destructible Scene System):
 * 1. 全校 92 辆静态停放汽车 (~car0..3): 可被枪械/爆炸摧毁 -> 6.5m 连锁爆炸 + 焦黑塌陷残骸 + 动态移除碰撞体
 * 2. 18 处红色易爆燃料油桶 (2 DC InstancedMesh): 75 HP -> 剧烈连锁引爆 + 移除碰撞体
 * 3. 18 处可击碎/可撞毁木质战术路障与板箱 (2 DC InstancedMesh): 65 HP -> 枪击/爪刀/载具撞碎飞屑 + 立刻打通通道
 */
export class DestructibleSceneSystem {
  constructor(scene, collider, nature, vfx = null) {
    this.scene = scene;
    this.collider = collider;
    this.nature = nature;
    this.vfx = vfx;

    this.props = [];
    this.propsById = new Map();
    this.onPropBroken = null;
    this.drums = [];
    this.barricades = [];
    this.staticCars = [];
    this.danyangCars = [];
    this.shopGlassPanes = [];
    this.aptGlassPanes = [];
    this.shopBreakers = [];
    this.fireHydrants = [];
    this.streetlamps = [];
    this.activeGeysers = [];
    this.burningWrecks = [];
    this.destroyedCount = 0;
    this.staticCarsDestroyed = 0;
    this.danyangCarsDestroyed = 0;
    this.drumsDestroyed = 0;
    this.barricadesDestroyed = 0;
    this.shopGlassShattered = 0;
    this.aptGlassShattered = 0;
    this.shopBreakersTripped = 0;
    this.hydrantsSheared = 0;
    this.streetlampsShotOut = 0;
    this._drumDirty = true;
    this._barricadeDirty = true;
    this._shopGlassDirty = false;
    this._aptGlassDirty = false;
    this._shopBreakerDirty = false;
    this._danyangArchitect = null;
    this._danyangStreetscape = null;
    this.hydrantGeyserInst = null;
    this._geyserTex = null;
    this._geyserTime = 0;

    this.root = new THREE.Group();
    this.root.name = 'SDZ_Destructible_Props';

    this._initDrums();
    this._initBarricades();
    this._hookStaticCars();

    this.scene.add(this.root);
  }

  _registerProp(prop) {
    this.props.push(prop);
    if (prop?.id) this.propsById.set(prop.id, prop);
    return prop;
  }

  destroyPropById(propId) {
    if (!propId) return false;
    const prop = this.propsById.get(propId) || this.props.find((p) => p.id === propId);
    if (!prop || prop.destroyed) return false;
    const res = this.applyDamage(prop, 9999, null, null, 'remote_sync', null, true);
    return Boolean(res?.destroyed);
  }

  _snapGround(rawPos) {
    const p = rawPos.clone();
    if (this.collider) {
      const fy = this.collider.floorAt(p.x, p.z, p.y + 1.8, p.y - 2.4);
      if (fy !== null) p.y = fy;
    }
    return p;
  }

  _initDrums() {
    const n = FUEL_DRUM_SPECS.length;
    const bodyGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.94, 14);
    const bandGeo = new THREE.CylinderGeometry(0.332, 0.332, 0.16, 14);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.56 });
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48, metalness: 0.25 });

    this.drumBodyInst = new THREE.InstancedMesh(bodyGeo, bodyMat, n);
    this.drumBandInst = new THREE.InstancedMesh(bandGeo, bandMat, n);
    this.drumBodyInst.castShadow = false;
    this.drumBodyInst.receiveShadow = true;
    this.drumBodyInst.frustumCulled = false;
    this.drumBandInst.frustumCulled = false;
    this.root.add(this.drumBodyInst, this.drumBandInst);

    for (let i = 0; i < n; i++) {
      const spec = FUEL_DRUM_SPECS[i];
      const raw = spec.site ? siteToWorld(spec.site[0], spec.site[1], spec.site[2]) : new THREE.Vector3(...spec.world);
      const pos = this._snapGround(raw);
      const proxy = this.collider?.addDynamicProxy?.({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        yaw: (i * 0.9) % (Math.PI * 2),
        rx: 0.36,
        rz: 0.36,
        lo: pos.y - 0.05,
        hi: pos.y + 0.98,
        round: true,
        kind: 'destructible',
      }) || null;

      const prop = {
        id: `drum_${i + 1}`,
        kind: 'fuel_drum',
        label: spec.label,
        instIdx: i,
        pos,
        yaw: (i * 0.9) % (Math.PI * 2),
        hx: 0.36,
        hy: 0.48,
        hz: 0.36,
        cy: 0.47,
        hp: 75,
        maxHp: 75,
        explosive: true,
        blastRadius: 6.8,
        blastDmg: 118,
        destroyed: false,
        proxy,
      };
      this.drums.push(prop);
      this._registerProp(prop);
    }
    this._syncDrums();
  }

  _initBarricades() {
    const n = BARRICADE_SPECS.length;
    const bodyGeo = new THREE.BoxGeometry(1.72, 1.04, 0.56);
    const bandGeo = new THREE.BoxGeometry(1.76, 0.18, 0.59);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.84, metalness: 0.06 });
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65, metalness: 0.14 });

    this.barBodyInst = new THREE.InstancedMesh(bodyGeo, bodyMat, n);
    this.barBandInst = new THREE.InstancedMesh(bandGeo, bandMat, n);
    this.barBodyInst.castShadow = false;
    this.barBodyInst.receiveShadow = true;
    this.barBodyInst.frustumCulled = false;
    this.barBandInst.frustumCulled = false;
    this.root.add(this.barBodyInst, this.barBandInst);

    for (let i = 0; i < n; i++) {
      const spec = BARRICADE_SPECS[i];
      const raw = spec.site ? siteToWorld(spec.site[0], spec.site[1], spec.site[2]) : new THREE.Vector3(...spec.world);
      const pos = this._snapGround(raw);
      const yaw = spec.yaw || 0;
      const absC = Math.abs(Math.cos(yaw));
      const absS = Math.abs(Math.sin(yaw));
      const rx = 0.88 * absC + 0.30 * absS;
      const rz = 0.88 * absS + 0.30 * absC;
      const proxy = this.collider?.addDynamicProxy?.({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        yaw,
        rx: 0.88,
        rz: 0.32,
        lo: pos.y - 0.05,
        hi: pos.y + 1.06,
        round: false,
        kind: 'destructible',
      }) || null;

      const prop = {
        id: `barricade_${i + 1}`,
        kind: 'barricade',
        label: spec.label,
        instIdx: i,
        pos,
        yaw,
        hx: 0.88,
        hy: 0.54,
        hz: 0.32,
        cy: 0.52,
        hp: 65,
        maxHp: 65,
        explosive: false,
        blastRadius: 0,
        blastDmg: 0,
        destroyed: false,
        proxy,
      };
      this.barricades.push(prop);
      this._registerProp(prop);
    }
    this._syncBarricades();
  }

  _hookStaticCars() {
    const entries = this.nature?.getStaticCarEntries?.() || [];
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      const prop = {
        id: `static_car_${i + 1}`,
        kind: 'static_car',
        label: '校园停放车辆',
        carIdx: e.carIdx,
        pos: e.origin.clone(),
        yaw: e.yaw || 0,
        hx: 1.06,
        hy: 0.84,
        hz: 2.25,
        cy: 0.78,
        hp: 155,
        maxHp: 155,
        explosive: true,
        blastRadius: 6.5,
        blastDmg: 105,
        destroyed: false,
        proxy: null,
      };
      this.staticCars.push(prop);
      this._registerProp(prop);
    }
  }

  /**
   * V8.7 丹阳 24 栋沿街双层商铺战术交互件注册：
   * - 48 块可击碎临街橱窗玻璃（shop_glass, 28 HP -> 碎裂移除碰撞代理，支持破窗射击与 Space+W 翻越 0.78m 窗台！）
   * - 24 处 1F 墙面电闸箱（shop_breaker, 35 HP -> 击毁爆出电火花并切断该栋商铺 1F/2F 室内顶灯，切入暗战 CQB！）
   * 全数挂于 danyangCity.architect.shopGroup 下，校内地面层自动剔除（南门 0 额外 DC！）
   */
  registerDanyangShops(danyangCity) {
    const shops = danyangCity?.walkInShops;
    const shopGroup = danyangCity?.architect?.shopGroup;
    if (!shops?.length || !shopGroup || this.shopGlassPanes.length > 0) return 0;
    this._danyangArchitect = danyangCity.architect;

    const glassSpecs = [];
    const breakerSpecs = [];
    for (let si = 0; si < shops.length; si++) {
      const sh = shops[si];
      const idx = sh.shopIdx ?? si;
      for (const w of sh.windows || []) {
        glassSpecs.push({ shopIdx: idx, shopId: sh.id, shopName: sh.name, ...w });
      }
      if (sh.breaker) {
        breakerSpecs.push({ shopIdx: idx, shopId: sh.id, shopName: sh.name, ...sh.breaker });
      }
    }

    if (glassSpecs.length) {
      const paneGeo = new THREE.BoxGeometry(2.50, 2.22, 0.08);
      const paneMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.12,
        metalness: 0.25,
        transparent: true,
        opacity: 0.42,
      });
      this.shopGlassInst = new THREE.InstancedMesh(paneGeo, paneMat, glassSpecs.length);
      this.shopGlassInst.name = 'danyang_shop_shatterable_glass';
      this.shopGlassInst.castShadow = false;
      this.shopGlassInst.receiveShadow = false;
      this.shopGlassInst.frustumCulled = false;
      shopGroup.add(this.shopGlassInst);

      for (let i = 0; i < glassSpecs.length; i++) {
        const gs = glassSpecs[i];
        const pos = new THREE.Vector3(gs.x, gs.sillY, gs.z);
        const proxy = this.collider?.addDynamicProxy?.({
          x: pos.x,
          y: pos.y,
          z: pos.z,
          yaw: gs.yaw,
          rx: (gs.paneW || 2.50) * 0.5 - 0.02,
          rz: 0.16,
          lo: gs.sillY,
          hi: gs.sillY + (gs.paneH || 2.22),
          round: false,
          kind: 'shop_glass',
        }) || null;

        const prop = {
          id: `shop_glass_${gs.shopId}_${gs.side}`,
          kind: 'shop_glass',
          label: `${gs.shopName} 临街橱窗`,
          shopIdx: gs.shopIdx,
          shopId: gs.shopId,
          side: gs.side,
          instIdx: i,
          pos,
          yaw: gs.yaw,
          hx: (gs.paneW || 2.50) * 0.5,
          hy: (gs.paneH || 2.22) * 0.5,
          hz: 0.14,
          cy: (gs.paneH || 2.22) * 0.5,
          hp: 28,
          maxHp: 28,
          explosive: false,
          blastRadius: 0,
          blastDmg: 0,
          destroyed: false,
          proxy,
        };
        this.shopGlassPanes.push(prop);
        this._registerProp(prop);
      }
      this._syncShopGlass();
    }

    if (breakerSpecs.length) {
      const boxGeo = new THREE.BoxGeometry(0.44, 0.58, 0.18);
      const ledGeo = new THREE.BoxGeometry(0.10, 0.10, 0.04);
      const boxMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.46, metalness: 0.52 });
      const ledMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
      this.shopBreakerInst = new THREE.InstancedMesh(boxGeo, boxMat, breakerSpecs.length);
      this.shopBreakerLedInst = new THREE.InstancedMesh(ledGeo, ledMat, breakerSpecs.length);
      this.shopBreakerInst.name = 'danyang_shop_power_breakers';
      this.shopBreakerLedInst.name = 'danyang_shop_breaker_leds';
      this.shopBreakerInst.frustumCulled = false;
      this.shopBreakerLedInst.frustumCulled = false;
      shopGroup.add(this.shopBreakerInst, this.shopBreakerLedInst);

      for (let i = 0; i < breakerSpecs.length; i++) {
        const bs = breakerSpecs[i];
        const pos = new THREE.Vector3(bs.x, bs.y - 0.29, bs.z);
        const prop = {
          id: `shop_breaker_${bs.shopId}`,
          kind: 'shop_breaker',
          label: `${bs.shopName} 室内电闸箱`,
          shopIdx: bs.shopIdx,
          shopId: bs.shopId,
          instIdx: i,
          pos,
          yaw: bs.yaw,
          hx: 0.24,
          hy: 0.31,
          hz: 0.12,
          cy: 0.29,
          hp: 35,
          maxHp: 35,
          explosive: false,
          blastRadius: 0,
          blastDmg: 0,
          destroyed: false,
          proxy: null,
        };
        this.shopBreakers.push(prop);
        this._registerProp(prop);
      }
      this._syncShopBreakers();
    }

    return this.shopGlassPanes.length + this.shopBreakers.length;
  }

  /**
   * V8.8 丹阳市政街道可交互破坏件注册：
   * - 44 座红色地上消火栓（fire_hydrant, 48 HP -> 枪击或撞断喷涌 14s 高压 5.6m 水柱，1 个预分配 InstancedMesh 零 GC！）
   * - ~401 盏市政路灯灯头（street_lamp, 18 HP -> 单发击碎火花并熄灭该盏路灯，支持 21:30 夜景潜行！）
   * 全部挂于 streetscape.furnitureGroup 下，省丹中校内地面层自动剔除（南门 0 额外 DC！）
   */
  registerDanyangStreetProps(danyangCity) {
    const street = danyangCity?.streetscape;
    const fg = street?.furnitureGroup;
    if (!street || !fg || this.fireHydrants.length > 0) return 0;
    this._danyangStreetscape = street;

    const hydrants = street.hydrantSpots || [];
    for (let i = 0; i < hydrants.length; i++) {
      const hs = hydrants[i];
      const prop = {
        id: `fire_hydrant_${i + 1}`,
        kind: 'fire_hydrant',
        label: '丹阳市政地上消火栓',
        instIdx: i,
        pos: new THREE.Vector3(hs.x, -0.46, hs.z),
        yaw: hs.yaw || 0,
        hx: 0.24,
        hy: 0.44,
        hz: 0.24,
        cy: 0.42,
        hp: 48,
        maxHp: 48,
        explosive: false,
        blastRadius: 0,
        blastDmg: 0,
        destroyed: false,
        proxy: null,
      };
      this.fireHydrants.push(prop);
      this._registerProp(prop);
    }

    const lamps = street.lampSpots || [];
    for (let i = 0; i < lamps.length; i++) {
      const ls = lamps[i];
      if (ls.headX == null || ls.headZ == null) continue;
      const prop = {
        id: `street_lamp_${i + 1}`,
        kind: 'street_lamp',
        label: '丹阳市政路灯灯具',
        instIdx: i,
        pos: new THREE.Vector3(ls.headX, (ls.headY ?? 7.42) - 0.14, ls.headZ),
        yaw: ls.yaw || 0,
        hx: 0.30,
        hy: 0.18,
        hz: 0.48,
        cy: 0.14,
        hp: 18,
        maxHp: 18,
        explosive: false,
        blastRadius: 0,
        blastDmg: 0,
        destroyed: false,
        proxy: null,
      };
      this.streetlamps.push(prop);
      this._registerProp(prop);
    }

    // V8.9: 78 Destructible Curbside Parked Danyang Cars (145 HP -> 6.5m chain explosion + charred wreck + dynamic OBB collider cleared!)
    const parkedCars = street.parkedCarSpots || [];
    for (let i = 0; i < parkedCars.length; i++) {
      const pc = parkedCars[i];
      const pos = new THREE.Vector3(pc.x, -0.52, pc.z);
      const proxy = this.collider?.addDynamicProxy?.({
        x: pc.x,
        y: -0.52,
        z: pc.z,
        yaw: pc.yaw || 0,
        rx: 0.95,
        rz: 2.18,
        lo: -0.60,
        hi: 0.98,
        round: false,
        kind: 'car',
      }) || null;
      const prop = {
        id: `danyang_car_${i + 1}`,
        kind: 'danyang_car',
        label: '丹阳路侧停放轿车',
        instIdx: i,
        pos,
        yaw: pc.yaw || 0,
        hx: 0.96,
        hy: 0.78,
        hz: 2.22,
        cy: 0.72,
        hp: 145,
        maxHp: 145,
        explosive: true,
        blastRadius: 6.5,
        blastDmg: 105,
        destroyed: false,
        proxy,
      };
      this.danyangCars.push(prop);
      this._registerProp(prop);
    }

    // Pre-allocated 16-slot UV-scrolling foaming pressurized hydrant water geyser pool (1 InstancedMesh = 0 DC when inactive / inside campus!)
    // 48 slots = 16 × 3 (high-velocity foaming core jet + billowing outer spray plume + ground-level expanding splash ring!)
    const colGeo = new THREE.CylinderGeometry(0.11, 0.24, 1.0, 10, 1, true);
    colGeo.translate(0, 0.5, 0);
    this._geyserTex = makeHydrantGeyserTexture();
    const geyserMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: this._geyserTex,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.hydrantGeyserInst = new THREE.InstancedMesh(colGeo, geyserMat, 48);
    this.hydrantGeyserInst.name = 'danyang_hydrant_water_geysers';
    this.hydrantGeyserInst.frustumCulled = false;
    this.hydrantGeyserInst.visible = false;
    fg.add(this.hydrantGeyserInst);

    return this.fireHydrants.length + this.streetlamps.length + this.danyangCars.length;
  }

  /**
   * V8.9 苏南 12 栋可步入居民单元楼 36 扇临街可击碎狙击窗注册 (1F客厅 + 2F/3F楼道平台, 22 HP):
   * 全部挂于 danyangCity.architect.aptGroup 下，省丹中校内地面层自动剔除（南门 0 额外 DC！）
   */
  registerDanyangApartments(danyangCity) {
    const apts = danyangCity?.walkInApartments;
    const aptGroup = danyangCity?.architect?.aptGroup;
    if (!apts?.length || !aptGroup || this.aptGlassPanes.length > 0) return 0;

    const specs = [];
    for (let ai = 0; ai < apts.length; ai++) {
      const ap = apts[ai];
      for (const w of ap.windows || []) {
        specs.push({ aptIdx: ap.aptIdx ?? ai, aptId: ap.id, aptName: ap.name, ...w });
      }
    }
    if (!specs.length) return 0;

    const paneGeo = new THREE.BoxGeometry(2.40, 1.56, 0.08);
    const paneMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.14,
      metalness: 0.26,
      transparent: true,
      opacity: 0.44,
    });
    this.aptGlassInst = new THREE.InstancedMesh(paneGeo, paneMat, specs.length);
    this.aptGlassInst.name = 'danyang_apt_shatterable_glass';
    this.aptGlassInst.castShadow = false;
    this.aptGlassInst.receiveShadow = false;
    this.aptGlassInst.frustumCulled = false;
    aptGroup.add(this.aptGlassInst);

    for (let i = 0; i < specs.length; i++) {
      const gs = specs[i];
      const pos = new THREE.Vector3(gs.x, gs.sillY, gs.z);
      const pw = gs.paneW || 2.40;
      const ph = gs.paneH || 1.56;
      const proxy = this.collider?.addDynamicProxy?.({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        yaw: gs.yaw,
        rx: pw * 0.5 - 0.02,
        rz: 0.16,
        lo: gs.sillY,
        hi: gs.sillY + ph,
        round: false,
        kind: 'apt_glass',
      }) || null;
      const prop = {
        id: `apt_glass_${gs.aptId}_f${gs.floor}`,
        kind: 'apt_glass',
        label: `${gs.aptName} ${gs.floor}F临街窗`,
        aptIdx: gs.aptIdx,
        aptId: gs.aptId,
        floor: gs.floor,
        instIdx: i,
        pos,
        yaw: gs.yaw,
        hx: pw * 0.5,
        hy: ph * 0.5,
        hz: 0.14,
        cy: ph * 0.5,
        hp: 22,
        maxHp: 22,
        explosive: false,
        blastRadius: 0,
        blastDmg: 0,
        destroyed: false,
        proxy,
      };
      this.aptGlassPanes.push(prop);
      this._registerProp(prop);
    }
    this._syncAptGlass();
    return this.aptGlassPanes.length;
  }

  _syncAptGlass() {
    if (!this.aptGlassInst) return;
    for (let i = 0; i < this.aptGlassPanes.length; i++) {
      const g = this.aptGlassPanes[i];
      _quat.setFromAxisAngle(_up, g.yaw || 0);
      if (!g.destroyed) {
        _pos.set(g.pos.x, g.pos.y + g.cy, g.pos.z);
        _scale.set(1, 1, 1);
        _m4.compose(_pos, _quat, _scale);
        this.aptGlassInst.setMatrixAt(i, _m4);
        this.aptGlassInst.setColorAt(i, _cGlassIntact);
      } else {
        _pos.set(g.pos.x, g.pos.y + 0.05, g.pos.z);
        _scale.set(0.95, 0.05, 0.72);
        _m4.compose(_pos, _quat, _scale);
        this.aptGlassInst.setMatrixAt(i, _m4);
        this.aptGlassInst.setColorAt(i, _cGlassShard);
      }
    }
    this.aptGlassInst.instanceMatrix.needsUpdate = true;
    if (this.aptGlassInst.instanceColor) this.aptGlassInst.instanceColor.needsUpdate = true;
    this._aptGlassDirty = false;
  }

  _syncShopGlass() {
    if (!this.shopGlassInst) return;
    for (let i = 0; i < this.shopGlassPanes.length; i++) {
      const g = this.shopGlassPanes[i];
      _quat.setFromAxisAngle(_up, g.yaw || 0);
      if (!g.destroyed) {
        _pos.set(g.pos.x, g.pos.y + g.cy, g.pos.z);
        _scale.set(1, 1, 1);
        _m4.compose(_pos, _quat, _scale);
        this.shopGlassInst.setMatrixAt(i, _m4);
        this.shopGlassInst.setColorAt(i, _cGlassIntact);
      } else {
        // Low jagged sill shard strip so players clearly see the breached opening and vault cleanly through!
        _pos.set(g.pos.x, g.pos.y + 0.06, g.pos.z);
        _scale.set(0.96, 0.05, 0.75);
        _m4.compose(_pos, _quat, _scale);
        this.shopGlassInst.setMatrixAt(i, _m4);
        this.shopGlassInst.setColorAt(i, _cGlassShard);
      }
    }
    this.shopGlassInst.instanceMatrix.needsUpdate = true;
    if (this.shopGlassInst.instanceColor) this.shopGlassInst.instanceColor.needsUpdate = true;
    this._shopGlassDirty = false;
  }

  _syncShopBreakers() {
    if (!this.shopBreakerInst || !this.shopBreakerLedInst) return;
    for (let i = 0; i < this.shopBreakers.length; i++) {
      const b = this.shopBreakers[i];
      const fx = Math.sin(b.yaw || 0);
      const fz = Math.cos(b.yaw || 0);
      _quat.setFromAxisAngle(_up, b.yaw || 0);
      _pos.set(b.pos.x, b.pos.y + b.cy, b.pos.z);
      _scale.set(1, 1, 1);
      _m4.compose(_pos, _quat, _scale);
      this.shopBreakerInst.setMatrixAt(i, _m4);
      this.shopBreakerInst.setColorAt(i, b.destroyed ? _cCharred : _cBreakerIntact);

      _pos.set(b.pos.x + fx * 0.10, b.pos.y + b.cy + 0.16, b.pos.z + fz * 0.10);
      _m4.compose(_pos, _quat, _scale);
      this.shopBreakerLedInst.setMatrixAt(i, _m4);
      this.shopBreakerLedInst.setColorAt(i, b.destroyed ? _cLedTripped : _cLedLive);
    }
    this.shopBreakerInst.instanceMatrix.needsUpdate = true;
    if (this.shopBreakerInst.instanceColor) this.shopBreakerInst.instanceColor.needsUpdate = true;
    this.shopBreakerLedInst.instanceMatrix.needsUpdate = true;
    if (this.shopBreakerLedInst.instanceColor) this.shopBreakerLedInst.instanceColor.needsUpdate = true;
    this._shopBreakerDirty = false;
  }

  _syncDrums() {
    for (let i = 0; i < this.drums.length; i++) {
      const d = this.drums[i];
      if (!d.destroyed) {
        _pos.set(d.pos.x, d.pos.y + 0.47, d.pos.z);
        _quat.setFromAxisAngle(_up, d.yaw);
        _scale.set(1, 1, 1);
        _m4.compose(_pos, _quat, _scale);
        this.drumBodyInst.setMatrixAt(i, _m4);
        this.drumBodyInst.setColorAt(i, _cIntactDrum);

        _pos.set(d.pos.x, d.pos.y + 0.62, d.pos.z);
        _m4.compose(_pos, _quat, _scale);
        this.drumBandInst.setMatrixAt(i, _m4);
        this.drumBandInst.setColorAt(i, _cBandDrum);
      } else {
        // Charred crushed drum remnant flat on ground (zero obstruction)
        _pos.set(d.pos.x, d.pos.y + 0.06, d.pos.z);
        _eul.set(Math.PI * 0.48, d.yaw, 0.25);
        _quat.setFromEuler(_eul);
        _scale.set(0.88, 0.14, 0.88);
        _m4.compose(_pos, _quat, _scale);
        this.drumBodyInst.setMatrixAt(i, _m4);
        this.drumBodyInst.setColorAt(i, _cCharred);

        _scale.set(0, 0, 0);
        _m4.compose(_pos.set(0, -99, 0), _quat, _scale);
        this.drumBandInst.setMatrixAt(i, _m4);
      }
    }
    this.drumBodyInst.instanceMatrix.needsUpdate = true;
    if (this.drumBodyInst.instanceColor) this.drumBodyInst.instanceColor.needsUpdate = true;
    this.drumBandInst.instanceMatrix.needsUpdate = true;
    if (this.drumBandInst.instanceColor) this.drumBandInst.instanceColor.needsUpdate = true;
    this._drumDirty = false;
  }

  _syncBarricades() {
    for (let i = 0; i < this.barricades.length; i++) {
      const b = this.barricades[i];
      if (!b.destroyed) {
        _pos.set(b.pos.x, b.pos.y + 0.52, b.pos.z);
        _quat.setFromAxisAngle(_up, b.yaw);
        _scale.set(1, 1, 1);
        _m4.compose(_pos, _quat, _scale);
        this.barBodyInst.setMatrixAt(i, _m4);
        this.barBodyInst.setColorAt(i, _cWood);

        _pos.set(b.pos.x, b.pos.y + 0.80, b.pos.z);
        _m4.compose(_pos, _quat, _scale);
        this.barBandInst.setMatrixAt(i, _m4);
        this.barBandInst.setColorAt(i, _cBandWood);
      } else {
        // Splintered flat planks on ground so vehicles & players pass through seamlessly
        _pos.set(b.pos.x, b.pos.y + 0.03, b.pos.z);
        _eul.set(0, b.yaw + 0.35, 0);
        _quat.setFromEuler(_eul);
        _scale.set(0.95, 0.05, 1.35);
        _m4.compose(_pos, _quat, _scale);
        this.barBodyInst.setMatrixAt(i, _m4);
        this.barBodyInst.setColorAt(i, _cCharred);

        _scale.set(0, 0, 0);
        _m4.compose(_pos.set(0, -99, 0), _quat, _scale);
        this.barBandInst.setMatrixAt(i, _m4);
      }
    }
    this.barBodyInst.instanceMatrix.needsUpdate = true;
    if (this.barBodyInst.instanceColor) this.barBodyInst.instanceColor.needsUpdate = true;
    this.barBandInst.instanceMatrix.needsUpdate = true;
    if (this.barBandInst.instanceColor) this.barBandInst.instanceColor.needsUpdate = true;
    this._barricadeDirty = false;
  }

  raycastDestructibles(origin, dir, maxDist) {
    let best = null;
    let bestT = maxDist;
    for (let i = 0; i < this.props.length; i++) {
      const p = this.props[i];
      if (p.destroyed) continue;
      const dx = p.pos.x - origin.x;
      const dy = (p.pos.y + p.cy) - origin.y;
      const dz = p.pos.z - origin.z;
      const maxR = Math.max(p.hx, p.hy, p.hz) + 0.35;
      const proj = dx * dir.x + dy * dir.y + dz * dir.z;
      if (proj < -maxR || proj > bestT + maxR) continue;
      const perpSq = dx * dx + dy * dy + dz * dz - proj * proj;
      if (perpSq > maxR * maxR) continue;

      _quat.setFromAxisAngle(_up, p.yaw || 0);
      _invQ.copy(_quat).invert();
      _lOrig.set(origin.x - p.pos.x, origin.y - (p.pos.y + p.cy), origin.z - p.pos.z).applyQuaternion(_invQ);
      _lDir.copy(dir).applyQuaternion(_invQ);

      let tMin = 0;
      let tMax = bestT;
      let hitAxis = -1;
      let hitSign = 1;
      const oA = [_lOrig.x, _lOrig.y, _lOrig.z];
      const dA = [_lDir.x, _lDir.y, _lDir.z];
      const eA = [p.hx, p.hy, p.hz];
      let miss = false;
      for (let a = 0; a < 3; a++) {
        if (Math.abs(dA[a]) < 1e-6) {
          if (oA[a] < -eA[a] || oA[a] > eA[a]) { miss = true; break; }
        } else {
          let t1 = (-eA[a] - oA[a]) / dA[a];
          let t2 = (eA[a] - oA[a]) / dA[a];
          let s = -1;
          if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
          if (t1 > tMin) { tMin = t1; hitAxis = a; hitSign = s; }
          if (t2 < tMax) tMax = t2;
          if (tMin > tMax) { miss = true; break; }
        }
      }
      if (!miss && tMin >= 0 && tMin < bestT) {
        bestT = tMin;
        _hitN.set(
          hitAxis === 0 ? hitSign : 0,
          hitAxis === 1 ? hitSign : 0,
          hitAxis === 2 ? hitSign : 0
        );
        if (hitAxis < 0) _hitN.set(0, 1, 0);
        const normal = _hitN.clone().applyQuaternion(_quat).normalize();
        const point = origin.clone().addScaledVector(dir, tMin);
        best = { prop: p, distance: tMin, point, normal };
      }
    }
    return best;
  }

  applyDamage(prop, dmg, hitPoint = null, hitNormal = null, attackerId = 'local', onExplosion = null, isRemoteSync = false) {
    if (!prop || prop.destroyed) return { destroyed: false, kind: prop?.kind || null };
    prop.hp = Math.max(0, prop.hp - Math.max(1, dmg));
    const pt = hitPoint || new THREE.Vector3(prop.pos.x, prop.pos.y + prop.cy, prop.pos.z);
    const nrm = hitNormal || _up;

    if (this.vfx && !isRemoteSync) {
      const matRole = (prop.kind === 'shop_glass' || prop.kind === 'apt_glass' || prop.kind === 'street_lamp') ? 'glass' : prop.kind === 'barricade' ? 'wood' : 'metal';
      this.vfx.spawnImpact?.(pt, nrm, matRole, prop.kind === 'fuel_drum' ? 1.15 : (prop.kind === 'shop_glass' || prop.kind === 'apt_glass') ? 1.35 : 0.92);
      if ((prop.kind === 'fuel_drum' || prop.kind === 'shop_breaker') && prop.hp > 0) {
        this.vfx.spawnFuseSpark?.(pt, prop.kind === 'shop_breaker' ? 0x56d8ff : 0xff9a2e, 5, 0.85);
      }
    }

    if (prop.hp > 0) {
      return { destroyed: false, kind: prop.kind, hp: prop.hp };
    }

    prop.destroyed = true;
    this.destroyedCount++;
    if (!isRemoteSync && prop.id) {
      this.onPropBroken?.(prop.id, prop.kind);
    }
    if (prop.proxy && this.collider?.removeDynamicProxy) {
      this.collider.removeDynamicProxy(prop.proxy);
      prop.proxy = null;
    }

    if (prop.kind === 'fuel_drum') {
      this.drumsDestroyed++;
      this._drumDirty = true;
      const blastCenter = new THREE.Vector3(prop.pos.x, prop.pos.y + 0.55, prop.pos.z);
      this.vfx?.spawnExplosion?.(blastCenter, 1.35);
      this.burningWrecks.push({ x: prop.pos.x, y: prop.pos.y + 0.35, z: prop.pos.z, ttl: 14.0, acc: 0 });
      onExplosion?.({ center: blastCenter, radius: prop.blastRadius, maxDmg: prop.blastDmg, attackerId, label: prop.label, kind: prop.kind });
    } else if (prop.kind === 'barricade') {
      this.barricadesDestroyed++;
      this._barricadeDirty = true;
      for (let k = 0; k < 3; k++) {
        this.vfx?.spawnImpact?.(
          new THREE.Vector3(prop.pos.x + (Math.random() - 0.5) * 1.1, prop.pos.y + 0.45 + Math.random() * 0.45, prop.pos.z + (Math.random() - 0.5) * 0.5),
          new THREE.Vector3((Math.random() - 0.5), 0.7, (Math.random() - 0.5)).normalize(),
          'wood',
          1.35
        );
      }
    } else if (prop.kind === 'shop_glass') {
      this.shopGlassShattered++;
      this._shopGlassDirty = true;
      for (let k = 0; k < 3; k++) {
        this.vfx?.spawnImpact?.(
          new THREE.Vector3(prop.pos.x + (Math.random() - 0.5) * 1.4, prop.pos.y + 0.4 + Math.random() * 1.5, prop.pos.z + (Math.random() - 0.5) * 1.4),
          nrm,
          'glass',
          1.35
        );
      }
    } else if (prop.kind === 'apt_glass') {
      this.aptGlassShattered++;
      this._aptGlassDirty = true;
      for (let k = 0; k < 3; k++) {
        this.vfx?.spawnImpact?.(
          new THREE.Vector3(prop.pos.x + (Math.random() - 0.5) * 1.2, prop.pos.y + 0.35 + Math.random() * 1.1, prop.pos.z + (Math.random() - 0.5) * 1.2),
          nrm,
          'glass',
          1.35
        );
      }
    } else if (prop.kind === 'shop_breaker') {
      this.shopBreakersTripped++;
      this._shopBreakerDirty = true;
      this._danyangArchitect?.setShopPower?.(prop.shopIdx, false);
      this.vfx?.spawnFuseSpark?.(pt, 0x62e8ff, 12, 1.25);
    } else if (prop.kind === 'fire_hydrant') {
      this.hydrantsSheared++;
      this._danyangStreetscape?.setHydrantSheared?.(prop.instIdx);
      if (this.activeGeysers.length >= 16) this.activeGeysers.shift();
      this.activeGeysers.push({ x: prop.pos.x, y: prop.pos.y + 0.14, z: prop.pos.z, ttl: 14.0, maxTtl: 14.0, phase: Math.random() * 6.28 });
      this.vfx?.spawnImpact?.(pt, _up, 'water', 1.45);
    } else if (prop.kind === 'street_lamp') {
      this.streetlampsShotOut++;
      this._danyangStreetscape?.setStreetlampPower?.(prop.instIdx, false);
      this.vfx?.spawnFuseSpark?.(pt, 0xffe082, 10, 1.15);
    } else if (prop.kind === 'static_car' || prop.kind === 'danyang_car') {
      this.staticCarsDestroyed++;
      if (prop.kind === 'danyang_car') {
        this.danyangCarsDestroyed++;
        this._danyangStreetscape?.setParkedCarDestroyed?.(prop.instIdx);
      } else {
        this.nature?.setStaticCarDestroyed?.(prop.carIdx);
        this.collider?.markStaticCarProxyDestroyed?.(prop.pos.x, prop.pos.z, 2.55);
      }
      const blastCenter = new THREE.Vector3(prop.pos.x, prop.pos.y + 0.85, prop.pos.z);
      this.vfx?.spawnExplosion?.(blastCenter, 1.65);
      this.burningWrecks.push({ x: prop.pos.x, y: prop.pos.y + 0.95, z: prop.pos.z, ttl: 20.0, acc: 0 });
      onExplosion?.({ center: blastCenter, radius: prop.blastRadius, maxDmg: prop.blastDmg, attackerId, label: prop.label, kind: prop.kind });
    }

    return {
      destroyed: true,
      kind: prop.kind,
      label: prop.label,
      explosive: prop.explosive,
      blastRadius: prop.blastRadius,
      blastDmg: prop.blastDmg,
      pos: prop.pos.clone(),
    };
  }

  applyExplosionSplash(center, radius, maxDmg, attackerId = 'local', onExplosion = null, depth = 0) {
    if (!center || radius <= 0 || depth > 2) return 0;
    let count = 0;
    for (let i = 0; i < this.props.length; i++) {
      const p = this.props[i];
      if (p.destroyed) continue;
      const d = Math.hypot(p.pos.x - center.x, (p.pos.y + p.cy) - center.y, p.pos.z - center.z);
      if (d > radius + Math.max(p.hx, p.hz)) continue;
      const falloff = Math.max(0.25, 1 - d / Math.max(0.5, radius + 1.2));
      const dmg = Math.round(maxDmg * falloff);
      const res = this.applyDamage(p, dmg, null, null, attackerId, (evt) => {
        onExplosion?.(evt);
        this.applyExplosionSplash(evt.center, evt.radius, evt.maxDmg, attackerId, onExplosion, depth + 1);
      });
      if (res.destroyed) count++;
    }
    return count;
  }

  checkVehicleRamming(vehicle, onExplosion = null) {
    if (!vehicle || vehicle.destroyed || vehicle.domain !== 'ground') return 0;
    const absSpd = Math.abs(vehicle.speed || 0);
    if (absSpd < 3.6) return 0;
    let smashed = 0;
    for (let i = 0; i < this.props.length; i++) {
      const p = this.props[i];
      if (p.destroyed || p.kind === 'static_car' || p.kind === 'danyang_car') continue;
      if (Math.abs(p.pos.y - vehicle.pos.y) > 2.2) continue;
      const d = Math.hypot(p.pos.x - vehicle.pos.x, p.pos.z - vehicle.pos.z);
      const ramDist = p.kind === 'barricade' ? 2.55 : 2.15;
      if (d > ramDist) continue;
      if (p.kind === 'barricade' || p.kind === 'fire_hydrant' || (p.kind === 'fuel_drum' && absSpd > 8.5)) {
        const res = this.applyDamage(p, 999, null, null, vehicle.driverId || 'local', onExplosion);
        if (res.destroyed) {
          smashed++;
          vehicle.speed *= p.kind === 'barricade' ? 0.88 : p.kind === 'fire_hydrant' ? 0.92 : 0.62;
        }
      }
    }
    return smashed;
  }

  update(dt) {
    if (this._drumDirty) this._syncDrums();
    if (this._barricadeDirty) this._syncBarricades();
    if (this._shopGlassDirty) this._syncShopGlass();
    if (this._aptGlassDirty) this._syncAptGlass();
    if (this._shopBreakerDirty) this._syncShopBreakers();

    // Animate UV-scrolling foaming sheared fire-hydrant 5.6m water geysers (zero-GC pre-allocated 3-layer InstancedMesh!)
    if (this.hydrantGeyserInst) {
      this._geyserTime += dt;
      for (let i = this.activeGeysers.length - 1; i >= 0; i--) {
        this.activeGeysers[i].ttl -= dt;
        if (this.activeGeysers[i].ttl <= 0) this.activeGeysers.splice(i, 1);
      }
      const nG = this.activeGeysers.length;
      this.hydrantGeyserInst.visible = nG > 0;
      if (nG > 0) {
        if (this._geyserTex) {
          this._geyserTex.offset.y = (this._geyserTex.offset.y - dt * 3.4) % 1.0;
        }
        this.hydrantGeyserInst.count = nG * 3;
        for (let i = 0; i < nG; i++) {
          const g = this.activeGeysers[i];
          const fade = Math.min(1, g.ttl / 2.2);
          const pulse = 0.88 + 0.16 * Math.sin(this._geyserTime * 19.0 + g.phase);
          const hJet = 5.6 * fade * pulse;
          // [0] High-velocity narrow foaming central jet column
          _pos.set(g.x, g.y, g.z);
          _quat.setFromAxisAngle(_up, this._geyserTime * 5.6 + g.phase);
          _scale.set(0.66 + 0.12 * Math.sin(this._geyserTime * 13 + i), hJet, 0.66 + 0.12 * Math.cos(this._geyserTime * 11 + i));
          _m4.compose(_pos, _quat, _scale);
          this.hydrantGeyserInst.setMatrixAt(i * 3, _m4);
          // [1] Outer billowing counter-rotating spray plume skirt
          _pos.set(g.x, g.y + hJet * 0.28, g.z);
          _quat.setFromAxisAngle(_up, -this._geyserTime * 3.9 + g.phase);
          _scale.set(1.65 * fade, hJet * 0.74, 1.65 * fade);
          _m4.compose(_pos, _quat, _scale);
          this.hydrantGeyserInst.setMatrixAt(i * 3 + 1, _m4);
          // [2] Ground-level expanding foaming splash collar
          _pos.set(g.x, g.y + 0.04, g.z);
          _quat.setFromAxisAngle(_up, this._geyserTime * 2.4 + g.phase);
          const splashR = (2.65 + 0.45 * Math.sin(this._geyserTime * 15 + g.phase)) * fade;
          _scale.set(splashR, 0.08, splashR);
          _m4.compose(_pos, _quat, _scale);
          this.hydrantGeyserInst.setMatrixAt(i * 3 + 2, _m4);
        }
        this.hydrantGeyserInst.instanceMatrix.needsUpdate = true;
      }
    }

    for (let i = this.burningWrecks.length - 1; i >= 0; i--) {
      const w = this.burningWrecks[i];
      w.ttl -= dt;
      if (w.ttl <= 0) {
        this.burningWrecks.splice(i, 1);
        continue;
      }
      w.acc += dt;
      if (w.acc >= 0.42 && this.vfx?.smokeItems) {
        w.acc = 0;
        if (this.vfx.smokeItems.length >= 64) this.vfx.smokeItems.shift();
        this.vfx.smokeItems.push({
          x: w.x + (Math.random() - 0.5) * 0.45,
          y: w.y + 0.35,
          z: w.z + (Math.random() - 0.5) * 0.45,
          baseRadius: 0.88 + Math.random() * 0.42,
          color: 0x2a2725,
          life: 1.75,
          maxLife: 1.75,
          spin: (Math.random() - 0.5) * 1.1,
          phase: Math.random() * 6.28,
          isBlastSmoke: true,
        });
        if (w.ttl > 6.0 && Math.random() < 0.48) {
          this.vfx.spawnFuseSpark?.({ x: w.x, y: w.y + 0.15, z: w.z }, 0xff7b29, 3, 0.9);
        }
      }
    }
  }

  getStats() {
    return {
      totalProps: this.props.length,
      staticCarsTotal: this.staticCars.length,
      staticCarsDestroyed: this.staticCarsDestroyed,
      danyangCarsTotal: this.danyangCars.length,
      danyangCarsDestroyed: this.danyangCarsDestroyed,
      drumsTotal: this.drums.length,
      drumsDestroyed: this.drumsDestroyed,
      barricadesTotal: this.barricades.length,
      barricadesDestroyed: this.barricadesDestroyed,
      shopGlassTotal: this.shopGlassPanes.length,
      shopGlassShattered: this.shopGlassShattered,
      aptGlassTotal: this.aptGlassPanes.length,
      aptGlassShattered: this.aptGlassShattered,
      shopBreakersTotal: this.shopBreakers.length,
      shopBreakersTripped: this.shopBreakersTripped,
      hydrantsTotal: this.fireHydrants.length,
      hydrantsSheared: this.hydrantsSheared,
      activeGeysers: this.activeGeysers.length,
      streetlampsTotal: this.streetlamps.length,
      streetlampsShotOut: this.streetlampsShotOut,
      destroyedCount: this.destroyedCount,
    };
  }
}
