import * as THREE from 'three';
import { TACTICAL_STOPS, siteToWorld, WATER_Y, POND_BOUNDS, LIAN_LAKE_BOUNDS, DANYANG_BOUNDS, isInWaterXZ, isInLianLakeXZ, isInDanyangCanalXZ } from '../../engine/CampusCoords.js';
import { TacticalAvatar, OPERATOR_ORDER } from '../entities/TacticalAvatar.js';
import { buildRealisticLootProp, HIDDEN_LOOT_SPOTS, resolveSpotWorldPos } from '../world/RealisticLootProps.js';

const _toTarget = new THREE.Vector3();
const _muzzle = new THREE.Vector3();
const _aimTmp = new THREE.Vector3();
const _seatPose = { hip: new THREE.Vector3(), eye: new THREE.Vector3(), quat: new THREE.Quaternion(), yaw: 0, pitch: 0, roll: 0, spec: null };
const _frustum = new THREE.Frustum();
const _projScreenMat = new THREE.Matrix4();
const _botSphere = new THREE.Sphere(new THREE.Vector3(), 1.35);
const _losHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
const _occDir = new THREE.Vector3();
const _occOrig = new THREE.Vector3();
const _lootM4 = new THREE.Matrix4();
const _lootPos = new THREE.Vector3();
const _lootQuat = new THREE.Quaternion();
const _lootIdQuat = new THREE.Quaternion();
const _lootScale = new THREE.Vector3(1, 1, 1);
const _lootUp = new THREE.Vector3(0, 1, 0);
const _cVaultBody = new THREE.Color(0x1e2c3d);
const _cStdBody = new THREE.Color(0x2c3b36);
const _cVaultGlow = new THREE.Color(0xffc83d).multiplyScalar(1.55);
const _cStdGlow = new THREE.Color(0x38e8ff).multiplyScalar(1.55);
const _cVaultBeacon = new THREE.Color(0xffc83d);
const _cStdBeacon = new THREE.Color(0x38e8ff);
const _farBotColBody = new THREE.Color();
const _farBotColHead = new THREE.Color();
const MAX_FAR_BOT_INST = 48;

const BOT_WEAPONS = ['qbz191', 'akm', 'mp5k', 's12k', 'awm'];
const DIFFICULTY_CFG = {
  recruit: { acc: 0.14, react: 1.15, speed: 3.7, hpMult: 0.8 },
  standard: { acc: 0.08, react: 0.72, speed: 4.5, hpMult: 1.0 },
  ace: { acc: 0.04, react: 0.42, speed: 5.3, hpMult: 1.25 },
};

/** 烽火地带梦核高价值物资池（白 / 绿 / 蓝 / 紫 / 金 / 大红） */
const DREAMCORE_LOOT_TABLE = [
  { name: '曼德尔 · 16:40阈限磁芯', rarity: 'red', value: 188000, weight: 4, gear: 'armor4' },
  { name: '四级金钟满配防弹套组', rarity: 'gold', value: 78000, weight: 9, gear: 'armor4' },
  { name: '三级青花陶瓷重甲', rarity: 'gold', value: 58000, weight: 14, gear: 'armor3' },
  { name: '1998复古CRT显像主板', rarity: 'purple', value: 26500, weight: 18 },
  { name: '高三(013)绝版金墨密卷', rarity: 'purple', value: 19800, weight: 18 },
  { name: '战术四联投掷补给箱', rarity: 'blue', value: 11800, weight: 28, gear: 'grenades' },
  { name: '复合陶瓷防弹插板×2', rarity: 'blue', value: 9400, weight: 36, gear: 'plates' },
  { name: '军规 5.56/9mm 穿甲弹盒', rarity: 'green', value: 4200, weight: 38, gear: 'ammo' },
  { name: '战术纳米修复急救包×2', rarity: 'green', value: 5600, weight: 42, gear: 'medkit' },
];

function rollLootItems(isVault = false) {
  const count = isVault ? 4 : 3;
  const items = [];
  const totalW = DREAMCORE_LOOT_TABLE.reduce((s, it) => s + it.weight, 0);
  for (let i = 0; i < count; i++) {
    if (isVault && i === 0) {
      // High-tier vault guarantees at least Gold or Red!
      const pick = Math.random() < 0.45 ? DREAMCORE_LOOT_TABLE[0] : DREAMCORE_LOOT_TABLE[1 + (Math.random() < 0.5 ? 0 : 1)];
      items.push({ ...pick, taken: false });
      continue;
    }
    let r = Math.random() * totalW;
    let chosen = DREAMCORE_LOOT_TABLE[DREAMCORE_LOOT_TABLE.length - 1];
    for (const it of DREAMCORE_LOOT_TABLE) {
      r -= it.weight;
      if (r <= 0) { chosen = it; break; }
    }
    items.push({ ...chosen, taken: false });
  }
  return items;
}

/**
 * SDZGTA V2.0 五大核心模式统一导演引擎：
 * 1. hazard (三角洲 · 烽火地带搜打撤): 全图24处梦核高价值物资箱 + 格检背包价值(₩) + 逆时挂钟Boss守卫 + 3处绿烟撤离点(10s倒计时)
 * 2. havoc  (三角洲 · 全面战场五区征服): 1.4km A/B/C/D/E 五个3D占点据点 + Alpha vs Bravo 300兵力拉锯战
 * 3. sandbox (GTA5 全图开放世界沙盒): 穿环挑战 + 1-5★警戒升级
 * 4. pubg    (PUBG 战术竞技缩圈): 电磁蓝圈 + 超级空投箱
 * 5. pve     (L4D2 梦核守卫狂潮): 3名AI队友协同 + 白瓷监考官/逆时挂钟巨像 + 成达4F撤离
 */
export class BotAndHordeDirector {
  constructor(scene, collider, weaponSys, vfx, audio) {
    this.scene = scene;
    this.collider = collider;
    this.weaponSys = weaponSys;
    this.vfx = vfx;
    this.audio = audio;

    this.mode = 'hazard'; // 'hazard' | 'havoc' | 'sandbox' | 'pubg' | 'pve'
    this.botCount = 14;
    this.difficulty = 'standard';
    this.bots = [];
    this.nextBotId = 1;
    this._combatActors = [];
    this._animFrame = 0;

    // Acoustic Sound-Wave Compass events [{ x, z, kind: 'fire'|'step'|'extract', life }]
    this.soundEvents = [];

    // V5.1 Right-Click Tactical Map Waypoint & Gate-Aware GTA5 AI Chauffeur Autopilot
    this.navWaypoint = null;
    this.chauffeurArrivals = 0;

    // V5.3 AI Tactical Ordnance & Live Grenade Evasion telemetry
    this._aiGrenadeGlobalCd = 0;
    this.aiGrenadesThrown = 0;
    this.aiGrenadeEvades = 0;
    // V5.7 AI Obstacle Vaulting, Cover Corner-Lean & Foliage Interaction telemetry
    this.aiVaultCount = 0;
    this.aiCoverPeeks = 0;
    this.aiFoliageTouches = 0;
    // V5.8 Companion Crouch-Stealth Mirroring & Locational Leg-Shot Limp Stagger telemetry
    this.companionStealthSyncs = 0;
    this.legStaggerHits = 0;

    // Sandbox
    this.wantedLevel = 0;
    this.wantedScore = 0;
    this.stuntRings = [];
    this.ringsCleared = 0;

    // PUBG
    this.zoneCenter = siteToWorld(126, 200, 0);
    this.zoneRadius = 260;
    this.zoneTargetRadius = 260;
    this.zonePhase = 1;
    this.zoneTimer = 35;
    this.zoneMesh = this._buildBlueZoneMesh();
    this.scene.add(this.zoneMesh);
    this.airdrops = [];
    this.matchVictory = false;

    // PVE
    this.pveWave = 1;
    this.pveRemaining = 0;
    this.pveSpawnTimer = 0;
    this.pveExtracted = false;

    // Hazard Operations (烽火地带 · 搜打撤)
    this.lootBoxes = [];
    this.extractionZones = [];
    this.bagValue = 0;
    this.bagItems = [];
    this.pendingGearDrops = [];
    this.extractProgress = 0;
    this.extractActiveZone = null;
    this.hazardExtracted = false;

    // Havoc Warfare (全面战场 · 1.4km A-E 五区据点征服)
    this.sectors = [];
    this.alphaTickets = 300;
    this.bravoTickets = 300;
    this.companionStealthSyncs = 0;
    this.legStaggerHits = 0;
    this._ticketBleedAcc = 0;

    // Single reusable PVE extraction beacon (also used for Hazard beacons)
    this.extractionBeacon = this._buildExtractionBeacon(siteToWorld(128.0, 108.0, 11.22), '成达楼4F东草坪停机坪');
    this.extractionBeacon.group.visible = false;
    this.scene.add(this.extractionBeacon.group);

    this.waypoints = TACTICAL_STOPS.map((s) => ({
      id: s.id,
      name: s.name,
      pos: siteToWorld(s.x, s.y, s.z),
      indoor: !!s.indoor,
      outer: !!s.outer,
    }));
  }

  emitSound(pos, kind = 'fire') {
    if (!pos) return;
    if (this.soundEvents.length > 36) this.soundEvents.shift();
    this.soundEvents.push({ x: pos.x, z: pos.z, kind, life: kind === 'fire' ? 1.8 : 1.1 });
  }

  _buildBlueZoneMesh() {
    const geo = new THREE.CylinderGeometry(1, 1, 160, 48, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x2699ff,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.y = 75;
    m.visible = false;
    return m;
  }

  _buildExtractionBeacon(worldPos, label) {
    const g = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.8, 2.4, 72, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x38f2a8, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
    );
    beam.position.y = 36;
    g.add(beam);
    const pad = new THREE.Mesh(
      new THREE.RingGeometry(3.2, 4.0, 28),
      new THREE.MeshBasicMaterial({ color: 0x38f2a8, side: THREE.DoubleSide })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = 0.08;
    g.add(pad);
    const pos = this.collider ? this.collider.spawn(worldPos.x, worldPos.z, worldPos.y) : worldPos.clone();
    g.position.copy(pos);
    return { group: g, pos, label, smokeCd: 0 };
  }

  _ensureLootInstancedMeshes() {
    if (this._lootBodyInst) return;
    const cap = 28;
    const initM = new THREE.Matrix4();
    const initC = new THREE.Color(0xffffff);
    const makeInst = (geo, mat, castShadow = false) => {
      const m = new THREE.InstancedMesh(geo, mat, cap);
      m.castShadow = castShadow;
      m.frustumCulled = false;
      m.setMatrixAt(0, initM);
      m.setColorAt(0, initC);
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      m.count = 0;
      m.visible = false;
      this.scene.add(m);
      return m;
    };
    this._lootBodyInst = makeInst(
      new THREE.BoxGeometry(1.12, 0.56, 0.68),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.46 }),
      true
    );
    this._lootGlowInst = makeInst(
      new THREE.BoxGeometry(1.18, 0.08, 0.74),
      new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
      false
    );
    this._lootBeaconInst = makeInst(
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }),
      false
    );
  }

  _ensureFarBotInstancedMeshes() {
    if (this._farBotBodyInst) return;
    const initM = new THREE.Matrix4();
    const initC = new THREE.Color(0xffffff);
    const bodyGeo = new THREE.CylinderGeometry(0.24, 0.21, 1.32, 7);
    const bodyMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this._farBotBodyInst = new THREE.InstancedMesh(bodyGeo, bodyMat, MAX_FAR_BOT_INST);
    this._farBotBodyInst.castShadow = false;
    this._farBotBodyInst.receiveShadow = false;
    this._farBotBodyInst.frustumCulled = false;
    this._farBotBodyInst.setMatrixAt(0, initM);
    this._farBotBodyInst.setColorAt(0, initC);
    this._farBotBodyInst.count = 0;
    this.scene.add(this._farBotBodyInst);

    const headGeo = new THREE.SphereGeometry(0.16, 7, 6);
    const headMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this._farBotHeadInst = new THREE.InstancedMesh(headGeo, headMat, MAX_FAR_BOT_INST);
    this._farBotHeadInst.castShadow = false;
    this._farBotHeadInst.receiveShadow = false;
    this._farBotHeadInst.frustumCulled = false;
    this._farBotHeadInst.setMatrixAt(0, initM);
    this._farBotHeadInst.setColorAt(0, initC);
    this._farBotHeadInst.count = 0;
    this.scene.add(this._farBotHeadInst);
  }

  _buildLootCrate(worldPos, label, isVault, propType = 'ammo_can', underwater = false) {
    const pos = underwater
      ? worldPos.clone()
      : this.collider
      ? this.collider.spawn(worldPos.x, worldPos.z, worldPos.y)
      : worldPos.clone();
    const { group, accentMesh } = buildRealisticLootProp(propType);
    group.position.copy(pos);
    group.rotation.y = ((this.lootBoxes.length * 1.618) % 1) * Math.PI * 2;
    this.scene.add(group);
    return {
      id: `loot_${this.lootBoxes.length + 1}`,
      label,
      isVault,
      propType,
      underwater: Boolean(underwater),
      concealed: true,
      pos,
      group,
      accentMesh,
      beacon: { visible: false, rotation: { y: 0 } },
      items: rollLootItems(isVault),
      opened: false,
    };
  }

  _buildHavocSector(code, name, worldPos, initialOwner = 'neutral') {
    const g = new THREE.Group();
    const pos = this.collider ? this.collider.spawn(worldPos.x, worldPos.z, worldPos.y) : worldPos.clone();
    g.position.copy(pos);

    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, 16, 8),
      new THREE.MeshStandardMaterial({ color: 0x262d36, metalness: 0.7, roughness: 0.35 })
    );
    pole.position.y = 8;
    g.add(pole);

    const flagMat = new THREE.MeshStandardMaterial({
      color: initialOwner === 'alpha' ? 0x38e8ff : initialOwner === 'bravo' ? 0xff4e38 : 0xd0d8e0,
      emissive: initialOwner === 'alpha' ? 0x158fb5 : initialOwner === 'bravo' ? 0xa82818 : 0x334155,
      emissiveIntensity: 0.9,
      side: THREE.DoubleSide,
    });
    const flag = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.2, 0.08), flagMat);
    flag.position.set(1.9, 14.2, 0);
    g.add(flag);

    const ringMat = new THREE.MeshBasicMaterial({
      color: flagMat.color.getHex(),
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(13.5, 14.5, 36), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.12;
    g.add(ring);

    this.scene.add(g);
    return {
      code,
      name,
      pos,
      group: g,
      flag,
      flagMat,
      ringMat,
      owner: initialOwner,
      progress: initialOwner === 'alpha' ? 100 : initialOwner === 'bravo' ? -100 : 0,
    };
  }

  clearAll() {
    for (const b of this.bots) this.scene.remove(b.avatar.root);
    this.bots = [];
    for (const a of this.airdrops) this.scene.remove(a.group);
    this.airdrops = [];
    for (const r of this.stuntRings) this.scene.remove(r.mesh);
    this.stuntRings = [];
    for (const lb of this.lootBoxes) {
      if (lb.group?.isObject3D) this.scene.remove(lb.group);
    }
    this.lootBoxes = [];
    for (const inst of [this._lootBodyInst, this._lootGlowInst, this._lootBeaconInst]) {
      if (inst) {
        inst.count = 0;
        inst.visible = false;
      }
    }
    for (const ez of this.extractionZones) this.scene.remove(ez.group);
    this.extractionZones = [];
    for (const sec of this.sectors) this.scene.remove(sec.group);
    this.sectors = [];

    this.zoneMesh.visible = false;
    this.extractionBeacon.group.visible = false;
    this.matchVictory = false;
    this.pveExtracted = false;
    this.hazardExtracted = false;
    this.extractProgress = 0;
    this.extractActiveZone = null;
  }

  configureMode(mode, botCount = this.botCount, difficulty = this.difficulty, playerPos = null) {
    this.clearAll();
    this.mode = mode;
    this.botCount = Math.max(0, Math.min(28, Number(botCount) || 0));
    this.difficulty = DIFFICULTY_CFG[difficulty] ? difficulty : 'standard';
    this.wantedLevel = 0;
    this.wantedScore = 0;
    this.ringsCleared = 0;
    this.bagValue = 0;
    this.bagItems = [];
    this.pendingGearDrops = [];
    this.alphaTickets = 300;
    this.bravoTickets = 300;
    this.companionStealthSyncs = 0;
    this.legStaggerHits = 0;

    if (mode === 'hazard') {
      // V7.6 烽火地带 · 28 处 1:1 真实物理物资藏匿点（楼梯底/讲台后/书架缝/车库柱/砚池水底龙王暗格，彻底无方块箱与浮标！）
      for (let i = 0; i < HIDDEN_LOOT_SPOTS.length; i++) {
        const spot = HIDDEN_LOOT_SPOTS[i];
        const wPos = resolveSpotWorldPos(spot);
        this.lootBoxes.push(this._buildLootCrate(wPos, spot.label, spot.isVault, spot.propType, spot.underwater));
      }
      // 5 Green-Smoke Extraction Zones (Campus + Outer Ring + V8.7 Danyang City Landmarks!)
      const exSpecs = [
        { pos: siteToWorld(128.0, 108.0, 11.22), label: '撤离点1 · 成达楼4F东草坪停机坪' },
        { pos: new THREE.Vector3(-10, -0.52, -328), label: '撤离点2 · 北环运河货运站' },
        { pos: new THREE.Vector3(-266, -0.45, 130), label: '撤离点3 · 练湖湿地快艇码头' },
        { pos: new THREE.Vector3(1076.26, -0.50, -1305.0), label: '撤离点4 · 丹阳站南广场城际接驳区' },
        { pos: new THREE.Vector3(1796.0, -0.52, 58.0), label: '撤离点5 · 万善公园大运河古码头' },
      ];
      for (const ex of exSpecs) {
        const built = this._buildExtractionBeacon(ex.pos, ex.label);
        this.scene.add(built.group);
        this.extractionZones.push(built);
      }
      // Spawn 2 friendly Alpha squadmates staged beside South Gate tactical SUV so vehicles carry companions immediately!
      this._spawnBot({
        team: 'alpha',
        role: 'operator',
        operatorId: 'xiaoyizi_human',
        name: 'Alpha-02 小姨子·伴战',
        customPos: siteToWorld(125.8, 362.5, 0.12),
      });
      this._spawnBot({
        team: 'alpha',
        role: 'operator',
        operatorId: 'student',
        name: 'Alpha-03 省丹中护卫',
        customPos: siteToWorld(121.2, 362.5, 0.12),
      });
      // Spawn patrolling Bravo operators + 2 Clock-Head Boss Guardians at Gym & Chengda 4F!
      const count = Math.max(6, this.botCount);
      for (let i = 0; i < count; i++) {
        this._spawnBot({
          team: 'bravo',
          role: 'operator',
          operatorId: OPERATOR_ORDER[i % OPERATOR_ORDER.length],
          stopIdx: (i * 2 + 3) % this.waypoints.length,
        });
      }
      this._spawnBot({
        team: 'synth',
        role: 'juggernaut',
        name: '逆时挂钟巨像 · 体育馆首领',
        customPos: siteToWorld(277.3, 160.7, 5.75),
      });
      this._spawnBot({
        team: 'synth',
        role: 'juggernaut',
        name: '逆时挂钟巨像 · 013守卫',
        customPos: siteToWorld(122.0, 102.0, 11.25),
      });
    } else if (mode === 'havoc') {
      // Delta Force 全面战场 · 1.4km A-E 五区大征服
      const secDefs = [
        ['A', '新民西路 · 省丹中南门', siteToWorld(122.0, 385.0, 0.12), 'alpha'],
        ['B', '砚池双桥 · 来秀楼广场', siteToWorld(116.0, 236.0, 0.12), 'neutral'],
        ['C', '体育馆 · 田径场核心区', siteToWorld(212.0, 168.0, 0.14), 'neutral'],
        ['D', '北环运河 · 货运集装箱区', new THREE.Vector3(-10, -0.52, -335), 'bravo'],
        ['E', '东环高架 · 丹阳停机坪', new THREE.Vector3(365, 5.82, -20), 'bravo'],
      ];
      for (const [code, name, pos, owner] of secDefs) {
        this.sectors.push(this._buildHavocSector(code, name, pos, owner));
      }
      const total = Math.max(12, Math.min(28, this.botCount + 4));
      for (let i = 0; i < total; i++) {
        const team = i % 2 === 0 ? 'alpha' : 'bravo';
        const secIdx = team === 'alpha' ? i % 2 : 3 + (i % 2);
        this._spawnBot({
          team,
          role: 'operator',
          operatorId: OPERATOR_ORDER[i % OPERATOR_ORDER.length],
          customPos: this.sectors[secIdx].pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 14, 0, (Math.random() - 0.5) * 14)),
        });
      }
    } else if (mode === 'sandbox') {
      this._setupSandboxStuntRings();
      this._spawnBot({
        team: 'alpha',
        role: 'operator',
        operatorId: 'xiaoyizi_human',
        name: 'Alpha-02 小姨子·伴战',
        customPos: siteToWorld(125.8, 362.5, 0.12),
      });
      this._spawnBot({
        team: 'alpha',
        role: 'operator',
        operatorId: 'student',
        name: 'Alpha-03 省丹中护卫',
        customPos: siteToWorld(121.2, 362.5, 0.12),
      });
      const count = this.botCount;
      for (let i = 0; i < count; i++) {
        const team = i < Math.ceil(count * 0.20) ? 'alpha' : 'bravo';
        this._spawnBot({
          team,
          role: 'operator',
          operatorId: OPERATOR_ORDER[i % OPERATOR_ORDER.length],
          stopIdx: (i * 3 + 2) % this.waypoints.length,
        });
      }
    } else if (mode === 'pubg') {
      this.zoneCenter.copy(siteToWorld(128, 195, 0));
      this.zoneRadius = 310;
      this.zoneTargetRadius = 155;
      this.zonePhase = 1;
      this.zoneTimer = 30;
      this.zoneMesh.visible = true;
      this.zoneMesh.position.set(this.zoneCenter.x, 75, this.zoneCenter.z);
      this.zoneMesh.scale.set(this.zoneRadius, 1, this.zoneRadius);

      const count = Math.max(6, this.botCount);
      for (let i = 0; i < count; i++) {
        this._spawnBot({
          team: 'ffa',
          role: 'operator',
          operatorId: OPERATOR_ORDER[i % OPERATOR_ORDER.length],
          stopIdx: (i + 1) % this.waypoints.length,
        });
      }
      this.spawnAirdrop(siteToWorld(96.0, 336.0, 0.12));
      this.spawnAirdrop(siteToWorld(190.0, 168.0, 0.14));
      this.spawnAirdrop(new THREE.Vector3(-12, -0.52, 214));
    } else if (mode === 'pve') {
      const basePos = playerPos || siteToWorld(120.88, 390.0, 0.12);
      for (let i = 0; i < 3; i++) {
        const offset = new THREE.Vector3((i - 1) * 2.4, 0, -2.2);
        this._spawnBot({
          team: 'alpha',
          role: 'operator',
          operatorId: OPERATOR_ORDER[(i + 1) % OPERATOR_ORDER.length],
          name: `Alpha-${i + 2} 梦核队友`,
          customPos: basePos.clone().add(offset),
        });
      }
      this.pveWave = 1;
      this.pveRemaining = 8;
      this.pveSpawnTimer = 1.5;
      this.extractionBeacon.group.visible = true;
      this._spawnPveWaveBatch(basePos, 5);
    }
  }

  _setupSandboxStuntRings() {
    const ringSpots = [
      siteToWorld(132, 315, 2.6),
      siteToWorld(82, 268, 1.5),
      siteToWorld(170, 160, 28),
      new THREE.Vector3(-340, 2.5, 82), // 练湖跨湖大桥上空环
      new THREE.Vector3(365, 14, -20),  // 东环停机坪直升机环
    ];
    const mat = new THREE.MeshBasicMaterial({ color: 0xffc83d, side: THREE.DoubleSide });
    for (const p of ringSpots) {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.22, 8, 24), mat.clone());
      mesh.position.copy(p);
      this.scene.add(mesh);
      this.stuntRings.push({ pos: p, mesh, cleared: false });
    }
  }

  spawnAirdrop(worldPos) {
    const g = new THREE.Group();
    const pos = this.collider ? this.collider.spawn(worldPos.x, worldPos.z, worldPos.y) : worldPos.clone();
    g.position.copy(pos);

    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.35, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x1e4d8a, roughness: 0.52, metalness: 0.25 })
    );
    crate.position.y = 0.68;
    crate.castShadow = true;
    g.add(crate);

    const tarp = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 0.34, 1.56),
      new THREE.MeshStandardMaterial({ color: 0xc22b2b, roughness: 0.65 })
    );
    tarp.position.y = 1.24;
    g.add(tarp);

    const flare = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.75, 42, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xff4d4d, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false })
    );
    flare.position.y = 22;
    g.add(flare);

    this.scene.add(g);
    const drop = { id: `drop_${this.airdrops.length + 1}`, pos, group: g, looted: false };
    this.airdrops.push(drop);
    return drop;
  }

  findNearestLootBox(pos, maxDist = 4.5) {
    let best = null, bestD = maxDist;
    for (const lb of this.lootBoxes) {
      const hasUntaken = lb.items.some((it) => !it.taken);
      if (!hasUntaken) continue;
      const d = lb.pos.distanceTo(pos);
      if (d < bestD) { bestD = d; best = lb; }
    }
    return best;
  }

  takeLootItem(box, itemIdx) {
    const it = box?.items?.[itemIdx];
    if (!it || it.taken) return null;
    it.taken = true;
    this.bagValue += it.value;
    this.bagItems.push(it);
    if (it.gear) this.pendingGearDrops.push(it.gear);
    if (box.items.every((x) => x.taken)) {
      box.opened = true;
      box.beacon.visible = false;
      if (box.group?.isObject3D) box.group.visible = false;
    }
    return it;
  }

  spawnDragonGuardSquad(anchorPos) {
    const base = anchorPos ? anchorPos.clone() : siteToWorld(102.0, 232.0, 0.15);
    const spawned = [];
    for (let i = 0; i < 2; i++) {
      const off = new THREE.Vector3((i === 0 ? -2.2 : 2.2), 0.2, 2.4);
      const b = this._spawnBot({
        team: 'alpha',
        role: 'operator',
        operatorId: i === 0 ? 'xiaoyizi_frog' : 'student',
        name: i === 0 ? '龙宫护法 · 虾兵小姨子' : '龙宫护法 · 砚池巡水将',
        customPos: base.clone().add(off),
      });
      b.hp = 160;
      b.maxHp = 160;
      b.armor = 100;
      spawned.push(b);
    }
    return spawned;
  }

  consumePendingGearDrops() {
    if (!this.pendingGearDrops.length) return [];
    const out = this.pendingGearDrops.slice();
    this.pendingGearDrops.length = 0;
    return out;
  }

  takeAllFromBox(box) {
    let gained = 0;
    let count = 0;
    if (!box) return { gained, count };
    for (let i = 0; i < box.items.length; i++) {
      const taken = this.takeLootItem(box, i);
      if (taken) { gained += taken.value; count++; }
    }
    return { gained, count };
  }

  setSonarHighlightAll(active) {
    for (const b of this.bots) {
      if (b.alive && b.team !== 'alpha') {
        b.avatar.setSonarHighlight(active);
      }
    }
  }

  _spawnBot({ team, role = 'operator', operatorId = 'watcher', name = null, stopIdx = 0, customPos = null }) {
    const wp = this.waypoints[stopIdx % this.waypoints.length];
    const base = customPos || wp.pos;
    const pos = this.collider ? this.collider.spawn(base.x + (Math.random() - 0.5) * 3, base.z + (Math.random() - 0.5) * 3, base.y) : base.clone();

    const cfg = DIFFICULTY_CFG[this.difficulty];
    const weaponId = BOT_WEAPONS[this.nextBotId % BOT_WEAPONS.length];
    const avatar = new TacticalAvatar({ team, role, operatorId, weaponId });
    avatar.root.position.copy(pos);
    this.scene.add(avatar.root);

    const baseHp =
      role === 'juggernaut' ? 420 :
      role === 'pouncer' ? 145 :
      role === 'disruptor' ? 130 :
      role === 'rusher' ? 75 : 100;

    const bot = {
      id: `bot_${this.nextBotId++}`,
      name: name || (
        team === 'synth'
          ? (role === 'juggernaut' ? '逆时挂钟巨像 [Boss]' : role === 'pouncer' ? '白瓷迅影监考 [Hunter]' : role === 'disruptor' ? '广播干扰体 [Spitter]' : `白瓷梦核守卫-${this.nextBotId}`)
          : `${team === 'alpha' ? 'Alpha' : 'Bravo'}-干员${this.nextBotId}`
      ),
      team,
      role,
      operatorId,
      scale: avatar.scale,
      avatar,
      pos,
      homePos: pos.clone(),
      yaw: Math.random() * Math.PI * 2,
      pitch: 0,
      hp: Math.round(baseHp * cfg.hpMult),
      maxHp: Math.round(baseHp * cfg.hpMult),
      armor: team === 'synth' ? (role === 'juggernaut' ? 140 : 0) : 60,
      alive: true,
      crouch: false,
      vy: 0,
      grounded: true,
      weaponId,
      fireCd: 0.4 + Math.random() * 0.8,
      targetWp: (stopIdx + 1) % this.waypoints.length,
      strafeDir: Math.random() < 0.5 ? 1 : -1,
      strafeTimer: 2 + Math.random() * 2,
      underFireTimer: 0,
      stunTimer: 0,
      limpTimer: 0,
      limpSide: -1,
      losBlocked: false,
      losBlockedSec: 0,
      grenadeCd: 4.5 + Math.random() * 5.0,
      _lastEvadeG: null,
      stuckAcc: 0,
      bypassTimer: 0,
      bypassAngle: 0,
      respawnTimer: 0,
      vehicle: null,
      seatIdx: -1,
    };
    this.bots.push(bot);
    return bot;
  }

  setNavWaypoint(worldPos, label = '战术导航点') {
    if (!worldPos) {
      this.navWaypoint = null;
      return null;
    }
    const p = worldPos.isVector3 ? worldPos.clone() : new THREE.Vector3(worldPos.x || 0, worldPos.y || 0, worldPos.z || 0);
    this.navWaypoint = { pos: p, label: String(label || '战术导航点'), active: true };
    return this.navWaypoint;
  }

  clearNavWaypoint() {
    this.navWaypoint = null;
  }

  isInsideCampusWalls(wx, wz) {
    return wx > -118 && wx < 152 && wz > -154 && wz < 158;
  }

  getNavRoutePoints(fromPos, domain = 'ground') {
    if (!this.navWaypoint?.active || !fromPos) return [];
    const start = fromPos.isVector3 ? fromPos.clone() : new THREE.Vector3(fromPos.x || 0, fromPos.y || 0, fromPos.z || 0);
    const dest = this.navWaypoint.pos.clone();
    if (domain !== 'ground') return [start, dest];

    const startIn = this.isInsideCampusWalls(start.x, start.z);
    const destIn = this.isInsideCampusWalls(dest.x, dest.z);
    const pts = [start];
    if (startIn !== destIn) {
      // Pick South Gate (Xinmin West Rd) or North Gate (North Ring Ave) portal for clean campus exit/entry!
      const useSouth = destIn ? (start.z >= 0) : (dest.z >= 0);
      const gateInner = useSouth ? siteToWorld(123.5, 360.0, 0.1) : siteToWorld(143.5, 68.0, 0.1);
      const gateOuter = useSouth ? new THREE.Vector3(-26.5, -0.4, 212.0) : new THREE.Vector3(-6.5, -0.4, -248.0);
      if (startIn) pts.push(gateInner, gateOuter);
      else pts.push(gateOuter, gateInner);
    }
    // V8.0 Smart Grand Canal Bridge Routing: if crossing Grand Canal (~wx=1812), route ground vehicles cleanly over 万善大桥!
    const lastPt = pts[pts.length - 1];
    const startWest = lastPt.x < 1785;
    const destEast = dest.x > 1842;
    const startEast = lastPt.x > 1842;
    const destWest = dest.x < 1785;
    if ((startWest && destEast) || (startEast && destWest)) {
      const bridgeW = new THREE.Vector3(1716.0, -0.58, -66.53);
      const bridgeMid = new THREE.Vector3(1812.65, 6.62, -66.53);
      const bridgeE = new THREE.Vector3(1910.0, -0.58, -66.53);
      if (startWest && destEast) pts.push(bridgeW, bridgeMid, bridgeE);
      else pts.push(bridgeE, bridgeMid, bridgeW);
    }
    // V8.5 Jiuqu Canal East-Bank Bridge Routing: crossing Jiuqu Canal (~wz=-546..-960) on east bank routes over 开发大道 or 东方路大桥!
    const afterCanal = pts[pts.length - 1];
    if (afterCanal.x > 1880 && dest.x > 1880) {
      const northSide = afterCanal.z < -720 && dest.z > -420;
      const southSide = afterCanal.z > -420 && dest.z < -720;
      if (northSide || southSide) {
        const useDongfang = (afterCanal.x + dest.x) * 0.5 > 2400;
        pts.push(useDongfang ? new THREE.Vector3(2850.0, 5.65, -960.0) : new THREE.Vector3(1965.0, 5.45, -546.0));
      }
    }
    pts.push(dest);
    return pts;
  }

  resolveChauffeurTarget(v) {
    if (!this.navWaypoint?.active || !v) return null;
    const dest = this.navWaypoint.pos;
    if (v.domain === 'water') {
      if (isInDanyangCanalXZ(v.pos.x, v.pos.z)) {
        return new THREE.Vector3(
          THREE.MathUtils.clamp(dest.x, DANYANG_BOUNDS.minX + 20, DANYANG_BOUNDS.maxX - 20),
          WATER_Y,
          THREE.MathUtils.clamp(dest.z, DANYANG_BOUNDS.minZ + 20, DANYANG_BOUNDS.maxZ - 20)
        );
      }
      const b = isInLianLakeXZ(v.pos.x, v.pos.z) ? LIAN_LAKE_BOUNDS : POND_BOUNDS;
      return new THREE.Vector3(
        THREE.MathUtils.clamp(dest.x, b.minX + 8, b.maxX - 8),
        WATER_Y,
        THREE.MathUtils.clamp(dest.z, b.minZ + 8, b.maxZ - 8)
      );
    }
    if (v.domain === 'air' || v.domain === 'space') {
      const hd = Math.hypot(dest.x - v.pos.x, dest.z - v.pos.z);
      const cruiseY = hd > 22 ? Math.max(66, (dest.y || 0) + 34) : Math.max(2.0, (dest.y || 0) + 2.2);
      return new THREE.Vector3(dest.x, cruiseY, dest.z);
    }
    const pts = this.getNavRoutePoints(v.pos, 'ground');
    if (pts.length <= 2) return dest.clone();
    for (let i = 1; i < pts.length - 1; i++) {
      const wp = pts[i];
      const nextWp = pts[i + 1];
      if (Math.hypot(wp.x - v.pos.x, wp.z - v.pos.z) > 15.0) {
        if (Math.hypot(nextWp.x - v.pos.x, nextWp.z - v.pos.z) > Math.hypot(nextWp.x - wp.x, nextWp.z - wp.z) - 4) {
          return wp;
        }
      }
    }
    return dest.clone();
  }

  ensureChauffeurInVehicle(vehicle, vehiclesSys, anchorPos = null) {
    if (!vehicle || !vehiclesSys) return null;
    if (vehicle.seats[0] && String(vehicle.seats[0]).startsWith('bot_')) {
      return this.bots.find((b) => b.id === vehicle.seats[0] && b.alive) || null;
    }
    // Check if an AI squadmate is already riding in another seat and promote to Seat 0
    for (let s = 1; s < vehicle.seats.length; s++) {
      const occ = vehicle.seats[s];
      if (occ && String(occ).startsWith('bot_')) {
        const bot = this.bots.find((b) => b.id === occ && b.alive);
        if (bot) {
          if (!vehicle.seats[0]) {
            vehiclesSys.switchSeat(vehicle, bot.id, 0);
            bot.seatIdx = 0;
          }
          return bot;
        }
      }
    }
    // Board nearby Alpha teammates within 260m
    const boarded = this.boardFriendlySquadmates(vehicle, vehiclesSys, anchorPos || vehicle.pos, 260);
    if (boarded.length > 0) {
      const bot = boarded[0];
      if (!vehicle.seats[0]) {
        vehiclesSys.switchSeat(vehicle, bot.id, 0);
        bot.seatIdx = 0;
      }
      return bot;
    }
    // Solo fallback (e.g. optBots=0): deploy 1 dedicated Alpha tactical chauffeur so AI autopilot ALWAYS works!
    const driverBot = this._spawnBot({
      team: 'alpha',
      role: 'operator',
      operatorId: 'student',
      name: 'Alpha-代驾员',
      customPos: vehicle.pos.clone(),
    });
    const assigned = vehiclesSys.enterSeat(vehicle, driverBot.id, vehicle.seats[0] ? -1 : 0);
    if (assigned >= 0) {
      driverBot.vehicle = vehicle;
      driverBot.seatIdx = assigned;
      driverBot.crouch = false;
      driverBot.grounded = false;
    }
    return driverBot;
  }

  boardFriendlySquadmates(vehicle, vehiclesSys, anchorPos = null, maxDist = 48) {
    if (!vehicle || !vehiclesSys || this.mode === 'pubg') return [];
    const refPos = anchorPos || vehicle.pos;
    const candidates = this.bots
      .filter((b) => b.alive && b.team === 'alpha' && !b.vehicle && b.pos.distanceTo(refPos) <= maxDist)
      .sort((a, b) => a.pos.distanceTo(refPos) - b.pos.distanceTo(refPos));
    const boarded = [];
    for (const bot of candidates) {
      // Pick first free passenger seat (1..N-1), or seat 0 only if driverless
      let freeSeat = -1;
      for (let s = 1; s < vehicle.seats.length; s++) {
        if (!vehicle.seats[s]) { freeSeat = s; break; }
      }
      if (freeSeat < 0 && !vehicle.seats[0]) freeSeat = 0;
      if (freeSeat < 0) break;
      const assigned = vehiclesSys.enterSeat(vehicle, bot.id, freeSeat);
      if (assigned >= 0) {
        bot.vehicle = vehicle;
        bot.seatIdx = assigned;
        bot.crouch = false;
        bot.grounded = false;
        const pose = vehiclesSys.getSeatWorldPose(vehicle, assigned, _seatPose);
        bot.pos.set(pose.hip.x, pose.hip.y - 0.56, pose.hip.z);
        bot.yaw = pose.yaw;
        bot.avatar.root.position.copy(bot.pos);
        bot.avatar.root.rotation.set(pose.pitch, pose.yaw, pose.roll, 'YXZ');
        bot.avatar.root.visible = true;
        boarded.push(bot);
      }
    }
    return boarded;
  }

  disembarkSquadmates(vehicle, vehiclesSys, collider = null) {
    if (!vehicle || !vehiclesSys) return 0;
    const rx = Math.cos(vehicle.yaw), rz = -Math.sin(vehicle.yaw);
    const fx = -Math.sin(vehicle.yaw), fz = -Math.cos(vehicle.yaw);
    let count = 0;
    for (const bot of this.bots) {
      if (bot.vehicle !== vehicle) continue;
      const side = (count % 2 === 0 ? 1 : -1) * (2.3 + Math.floor(count / 2) * 0.7);
      const back = -0.6 - Math.floor(count / 2) * 1.1;
      vehiclesSys.leaveSeat(vehicle, bot.id);
      bot.vehicle = null;
      bot.seatIdx = -1;
      let tx = vehicle.pos.x + rx * side + fx * back;
      let tz = vehicle.pos.z + rz * side + fz * back;
      const col = collider || this.collider;
      if (col) {
        const safe = col.spawn(tx, tz, vehicle.pos.y + 0.5);
        bot.pos.copy(safe);
      } else {
        bot.pos.set(tx, vehicle.pos.y, tz);
      }
      bot.grounded = true;
      bot.vy = 0;
      bot.avatar.root.position.copy(bot.pos);
      bot.avatar.root.rotation.set(0, bot.yaw, 0, 'YXZ');
      count++;
    }
    vehicle.aiDriveInput = null;
    return count;
  }

  _spawnPveWaveBatch(playerPos, count) {
    const roles = ['rusher', 'rusher', 'rusher', 'pouncer', 'disruptor', 'juggernaut'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = 24 + Math.random() * 22;
      const candidate = new THREE.Vector3(playerPos.x + Math.cos(a) * dist, playerPos.y, playerPos.z + Math.sin(a) * dist);
      const role = this.pveWave >= 2 && i === count - 1 ? 'juggernaut' : roles[i % (this.pveWave === 1 ? 5 : 6)];
      this._spawnBot({ team: 'synth', role, customPos: candidate });
    }
  }

  triggerWanted(delta = 1, playerPos = null) {
    if (this.mode !== 'sandbox') return;
    this.wantedScore += delta;
    const nextStar = Math.min(5, Math.floor(this.wantedScore / 2) + 1);
    if (nextStar > this.wantedLevel) {
      this.wantedLevel = nextStar;
      if (playerPos) {
        this._spawnBot({
          team: 'bravo',
          role: 'operator',
          operatorId: 'crt',
          name: `警戒响应干员-${this.wantedLevel}★`,
          customPos: playerPos.clone().add(new THREE.Vector3(24, 0, -18)),
        });
      }
    }
  }

  damageBot(bot, rawDamage, zone, attackerId, onEliminated, hitDir = null, bodyPart = null, opts = null) {
    if (!bot.alive) return { eliminated: false, damage: 0, hitArmor: false, armorBroken: false };
    const prevArmor = bot.armor || 0;
    const isThermite = Boolean(opts?.isThermite);
    const isMelee = Boolean(opts?.isMelee);
    const armorMit = prevArmor > 0 ? (isMelee ? 0.85 : isThermite ? 0.90 : 0.65) : 1.0;
    const dealt = Math.max(4, Math.round(rawDamage * armorMit));
    if (prevArmor > 0) bot.armor = Math.max(0, prevArmor - Math.round(dealt * (isThermite ? 1.45 : 0.45)));
    const hitArmor = prevArmor > 0 && zone !== 'head';
    const armorBroken = prevArmor > 0 && bot.armor <= 0;
    bot.hp -= dealt;
    bot.underFireTimer = 2.4;
    const part = bodyPart || (zone === 'torso' ? 'chest' : zone);
    bot.avatar?.applyHitImpulse?.(part, hitDir, bot.yaw, zone === 'head' ? 1.55 : 1.05);
    if (bot.hp > 0 && (part === 'legL' || part === 'legR' || (zone === 'limb' && part !== 'armL' && part !== 'armR'))) {
      bot.limpTimer = 2.4;
      bot.limpSide = part === 'legR' ? 1 : -1;
      this.legStaggerHits++;
    }

    if (bot.hp <= 0) {
      if (bot.vehicle) {
        const oldV = bot.vehicle;
        const idx = oldV.seats?.indexOf(bot.id) ?? -1;
        if (idx >= 0) {
          oldV.seats[idx] = null;
          oldV.driverId = oldV.seats[0] || null;
          if (!oldV.driverId) oldV.aiDriveInput = null;
        }
        bot.vehicle = null;
        bot.seatIdx = -1;
      }
      bot.alive = false;
      bot.collapseTimer = 0.52;
      bot.avatar?.triggerEliminationCollapse?.(hitDir, bot.yaw);
      bot.avatar.setSonarHighlight(false);
      bot.respawnTimer = this.mode === 'sandbox' || this.mode === 'havoc' ? 8.0 : -1;
      if (this.mode === 'havoc') {
        if (bot.team === 'bravo') this.bravoTickets = Math.max(0, this.bravoTickets - 2);
        else if (bot.team === 'alpha') this.alphaTickets = Math.max(0, this.alphaTickets - 2);
      }
      const color = bot.team === 'synth' ? 0xffc847 : bot.team === 'bravo' ? 0xff9a38 : 0x7ce2ec;
      this.vfx?.spawnDigitalDeconstruct(bot.pos, color);
      if (onEliminated) onEliminated(bot, attackerId, zone === 'head');
      return { eliminated: true, damage: dealt, hitArmor, armorBroken };
    }
    return { eliminated: false, damage: dealt, hitArmor, armorBroken };
  }

  getCombatActors(localActor, remoteActors = []) {
    const out = this._combatActors;
    out.length = 0;
    if (localActor) out.push(localActor);
    if (remoteActors) {
      for (let i = 0; i < remoteActors.length; i++) out.push(remoteActors[i]);
    }
    for (let i = 0; i < this.bots.length; i++) {
      const b = this.bots[i];
      if (b.alive) out.push(b);
    }
    return out;
  }

  update(dt, localPlayer, remotePlayers, callbacks, camera = null, vehiclesSys = null) {
    const cfg = DIFFICULTY_CFG[this.difficulty];
    const allTargets = this.getCombatActors(localPlayer, remotePlayers);
    this._animFrame = (this._animFrame + 1) & 0x7fffffff;
    let hasFrustum = false;
    if (camera) {
      _projScreenMat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      _frustum.setFromProjectionMatrix(_projScreenMat);
      hasFrustum = true;
    }

    // Decay acoustic compass events
    for (let i = this.soundEvents.length - 1; i >= 0; i--) {
      this.soundEvents[i].life -= dt;
      if (this.soundEvents[i].life <= 0) this.soundEvents.splice(i, 1);
    }

    // 1. Hazard Operations (烽火地带 · 搜打撤: V7.6 1:1 真实物理隐秘物资，近距精细呈现 + 视锥剔除)
    if (this.mode === 'hazard') {
      for (const lb of this.lootBoxes) {
        if (lb.opened) {
          if (lb.group) lb.group.visible = false;
          continue;
        }
        const d2 = localPlayer ? lb.pos.distanceToSquared(localPlayer.pos) : 0;
        let vis = !localPlayer || d2 < 44 * 44;
        if (vis && hasFrustum && d2 > 10 * 10) {
          _botSphere.center.set(lb.pos.x, lb.pos.y + 0.35, lb.pos.z);
          _botSphere.radius = 0.95;
          vis = _frustum.intersectsSphere(_botSphere);
        }
        if (lb.group) lb.group.visible = vis;
      }
      let activeEx = null;
      for (const ez of this.extractionZones) {
        ez.smokeCd -= dt;
        const d = localPlayer.pos.distanceTo(ez.pos);
        if (d > 780) {
          ez.group.visible = false;
        } else if (hasFrustum && d > 24) {
          _botSphere.center.set(ez.pos.x, ez.pos.y + 36, ez.pos.z);
          _botSphere.radius = 40;
          ez.group.visible = _frustum.intersectsSphere(_botSphere);
        } else {
          ez.group.visible = true;
        }
        if (d < 6.5 && localPlayer.alive && !this.hazardExtracted) {
          activeEx = ez;
          if (ez.smokeCd <= 0) {
            this.vfx?.spawnSmokeCloud(ez.pos, 7.0, 0x38f2a8); // Iconic Delta Force Green Extraction Smoke!
            ez.smokeCd = 3.2;
          }
        }
      }
      if (activeEx) {
        this.extractActiveZone = activeEx;
        this.extractProgress += dt;
        if (this.extractProgress >= 10.0 && !this.hazardExtracted) {
          this.hazardExtracted = true;
          callbacks?.onVictory?.(`烽火地带绿烟撤离成功！带出梦核物资总估值：₩${this.bagValue.toLocaleString()}！`);
        }
      } else {
        this.extractActiveZone = null;
        this.extractProgress = Math.max(0, this.extractProgress - dt * 2.0);
      }
    }

    // 2. Havoc Warfare (全面战场 · 1.4km A-E 五区据点征服)
    if (this.mode === 'havoc') {
      let alphaHeld = 0;
      let bravoHeld = 0;
      for (const sec of this.sectors) {
        let aIn = 0, bIn = 0;
        for (const t of allTargets) {
          if (!t.alive) continue;
          const d = Math.hypot(t.pos.x - sec.pos.x, t.pos.z - sec.pos.z);
          if (d < 16.0) {
            if (t.team === 'alpha') aIn++;
            else if (t.team === 'bravo') bIn++;
          }
        }
        if (aIn !== bIn) {
          const delta = Math.max(-3, Math.min(3, aIn - bIn)) * dt * 11;
          sec.progress = THREE.MathUtils.clamp(sec.progress + delta, -100, 100);
          const prevOwner = sec.owner;
          if (sec.progress >= 80) sec.owner = 'alpha';
          else if (sec.progress <= -80) sec.owner = 'bravo';
          else if (Math.abs(sec.progress) < 20) sec.owner = 'neutral';
          if (sec.owner !== prevOwner && sec.owner !== 'neutral') {
            callbacks?.onNotice?.(`${sec.owner === 'alpha' ? '我方 Alpha' : '敌方 Bravo'} 占领了 ${sec.code} 区（${sec.name}）！`);
          }
        }
        const col = sec.owner === 'alpha' ? 0x38e8ff : sec.owner === 'bravo' ? 0xff4e38 : 0xd0d8e0;
        sec.flagMat.color.setHex(col);
        sec.ringMat.color.setHex(col);
        sec.flag.position.y = 6.5 + (Math.abs(sec.progress) / 100) * 7.8;
        if (sec.owner === 'alpha') alphaHeld++;
        else if (sec.owner === 'bravo') bravoHeld++;
      }

      this._ticketBleedAcc += dt;
      if (this._ticketBleedAcc >= 1.5 && !this.matchVictory) {
        this._ticketBleedAcc = 0;
        if (alphaHeld > bravoHeld) this.bravoTickets = Math.max(0, this.bravoTickets - (alphaHeld - bravoHeld));
        else if (bravoHeld > alphaHeld) this.alphaTickets = Math.max(0, this.alphaTickets - (bravoHeld - alphaHeld));
        if (this.bravoTickets <= 0) {
          this.matchVictory = true;
          callbacks?.onVictory?.('全面战场大捷 · Alpha 联军夺取 1.4km 省丹中全战区制控权！');
        } else if (this.alphaTickets <= 0) {
          this.matchVictory = true;
          callbacks?.onVictory?.('演训阶段结束 · Bravo 阵营兵力占优，按 Esc 重新部署！');
        }
      }
    }

    // 3. Sandbox Stunt Rings
    if (this.mode === 'sandbox') {
      for (const r of this.stuntRings) {
        r.mesh.rotation.y += dt * 1.4;
        if (!r.cleared && localPlayer.pos.distanceTo(r.pos) < 5.5) {
          r.cleared = true;
          r.mesh.material.color.setHex(0x38f2a8);
          this.ringsCleared++;
          callbacks?.onNotice?.(`穿环演训完成 (${this.ringsCleared}/${this.stuntRings.length})`);
        }
      }
    }

    // 4. PUBG Blue-Zone Shrink & Airdrops
    if (this.mode === 'pubg') {
      this.zoneTimer -= dt;
      if (this.zoneTimer <= 0) {
        this.zonePhase = Math.min(5, this.zonePhase + 1);
        this.zoneTargetRadius = Math.max(18, this.zoneRadius * 0.56);
        this.zoneTimer = 28;
        callbacks?.onNotice?.(`电磁演训圈进入第 ${this.zonePhase} 阶段收缩！`);
      }
      if (this.zoneRadius > this.zoneTargetRadius) {
        this.zoneRadius = Math.max(this.zoneTargetRadius, this.zoneRadius - dt * 3.8);
        this.zoneMesh.scale.set(this.zoneRadius, 1, this.zoneRadius);
      }
      const pDist = Math.hypot(localPlayer.pos.x - this.zoneCenter.x, localPlayer.pos.z - this.zoneCenter.z);
      if (localPlayer.alive && pDist > this.zoneRadius) {
        callbacks?.onZoneDamage?.(dt * (2.5 + this.zonePhase * 1.8));
      }
      for (const d of this.airdrops) {
        if (!d.looted && localPlayer.pos.distanceTo(d.pos) < 3.2) {
          d.looted = true;
          d.group.visible = false;
          this.weaponSys.resupplyAll();
          callbacks?.onAirdropLoot?.(d);
        }
      }
      const aliveHostiles = this.bots.filter((b) => b.alive).length;
      if (!this.matchVictory && aliveHostiles === 0 && this.bots.length > 0 && localPlayer.alive) {
        this.matchVictory = true;
        callbacks?.onVictory?.('大吉大利 · 省丹中全图战术竞技演训优胜！');
      }
    }

    // 5. L4D2 Dreamcore PVE Horde Director
    if (this.mode === 'pve') {
      const aliveSynths = this.bots.filter((b) => b.alive && b.team === 'synth').length;
      if (this.pveRemaining > 0 && aliveSynths < 10) {
        this.pveSpawnTimer -= dt;
        if (this.pveSpawnTimer <= 0) {
          const n = Math.min(3, this.pveRemaining);
          this.pveRemaining -= n;
          this._spawnPveWaveBatch(localPlayer.pos, n);
          this.pveSpawnTimer = 5.5;
        }
      } else if (this.pveRemaining <= 0 && aliveSynths === 0 && !this.pveExtracted) {
        this.pveWave++;
        if (this.pveWave <= 3) {
          this.pveRemaining = 6 + this.pveWave * 3;
          this.pveSpawnTimer = 4.0;
          callbacks?.onNotice?.(`第 ${this.pveWave} 波梦核守卫狂潮来袭！小心逆时挂钟巨像！`);
        }
      }
      if (!this.pveExtracted && localPlayer.pos.distanceTo(this.extractionBeacon.pos) < 4.5 && this.pveWave >= 2) {
        this.pveExtracted = true;
        callbacks?.onVictory?.('成达楼四层停机坪撤离成功 · 梦核协同 PVE 通关！');
      }
    }

    // 6. Update all Bots
    if (this._aiGrenadeGlobalCd > 0) this._aiGrenadeGlobalCd = Math.max(0, this._aiGrenadeGlobalCd - dt);
    const tryAiGrenadeThrow = (bot, target, nadeId, dist2D) => {
      if (!this.weaponSys?.spawnExternalGrenade || !target) return false;
      const throwOrig = new THREE.Vector3(bot.pos.x, bot.pos.y + 1.55, bot.pos.z);
      const dx = target.pos.x - throwOrig.x;
      const dy = (target.pos.y + 0.5) - throwOrig.y;
      const dz = target.pos.z - throwOrig.z;
      const tFlight = THREE.MathUtils.clamp(dist2D / 16.5, 0.55, 1.55);
      const vx = dx / tFlight;
      const vz = dz / tFlight;
      const vy = THREE.MathUtils.clamp((dy + 0.5 * 9.81 * tFlight * tFlight) / tFlight, 2.2, 14.5);
      const vel = new THREE.Vector3(vx, vy, vz);
      const throwDir = vel.clone().normalize();
      if (this.collider?.raycastWorld(throwOrig, throwDir, 2.4, _losHit)) return false;
      this.weaponSys.spawnExternalGrenade(nadeId, throwOrig, vel, bot.id, bot.team, nadeId === 'frag' ? 2.45 : 1.75);
      bot.grenadeCd = 16.0;
      this._aiGrenadeGlobalCd = 6.5;
      bot.losBlockedSec = 0;
      this.aiGrenadesThrown++;
      this.emitSound(throwOrig, 'fire');
      callbacks?.onEnemyGrenade?.(bot, nadeId, throwOrig, target);
      return true;
    };
    this._ensureFarBotInstancedMeshes();
    let shadowBotCount = 0;
    let farBotInstCount = 0;
    let fullRigBotCount = 0;
    const isScopedAds = Boolean(localPlayer?.ads);
    const lpYaw = localPlayer?.yaw || 0;
    const aimFx = -Math.sin(lpYaw);
    const aimFz = -Math.cos(lpYaw);
    const farBotBobNow = this._animFrame * 0.14;
    for (let i = 0; i < this.bots.length; i++) {
      const b = this.bots[i];
      if (!b.alive) {
        // Play 0.52s zero-gore physical joint-constrained collapse into digital voxel dissolve before hiding!
        if (b.collapseTimer > 0) {
          b.collapseTimer -= dt;
          b.avatar.updateAnimation(dt, { speed: 0, crouch: false, pitch: 0 });
          if (b.collapseTimer <= 0) b.avatar.root.visible = false;
        }
        if (b.respawnTimer > 0) {
          b.respawnTimer -= dt;
          if (b.respawnTimer <= 0) {
            const wp = this.mode === 'havoc' && this.sectors.length
              ? this.sectors[b.team === 'alpha' ? 0 : this.sectors.length - 1]
              : this.waypoints[Math.floor(Math.random() * this.waypoints.length)];
            b.pos.copy(this.collider.spawn(wp.pos.x + (Math.random() - 0.5) * 8, wp.pos.z + (Math.random() - 0.5) * 8, wp.pos.y));
            b.hp = b.maxHp;
            b.armor = 60;
            b.alive = true;
            b.collapseTimer = 0;
            b.avatar.resetCollapse?.();
            b.avatar.root.visible = true;
          }
        }
        continue;
      }

      if (b.talkTimer > 0) b.talkTimer = Math.max(0, b.talkTimer - dt);
      if (b.underFireTimer > 0) b.underFireTimer = Math.max(0, b.underFireTimer - dt);
      if (b.bypassTimer > 0) b.bypassTimer = Math.max(0, b.bypassTimer - dt);
      if (b.stunTimer > 0) b.stunTimer = Math.max(0, b.stunTimer - dt);
      if (b.grenadeCd > 0) b.grenadeCd = Math.max(0, b.grenadeCd - dt);
      if (b.vaultCd > 0) b.vaultCd = Math.max(0, b.vaultCd - dt);
      if (b.reloadTimer > 0) b.reloadTimer = Math.max(0, b.reloadTimer - dt);
      if (b.foliageCd > 0) b.foliageCd = Math.max(0, b.foliageCd - dt);
      if (b.limpTimer > 0) b.limpTimer = Math.max(0, b.limpTimer - dt);
      const botVoiceLevel = b.talkTimer > 0
        ? Math.min(1, 0.40 + 0.54 * Math.abs(Math.sin(b.talkTimer * 14.5)))
        : 0;

      if (b.qaHold) {
        b.avatar.root.position.copy(b.pos);
        b.avatar.root.rotation.y = b.yaw;
        let qVis = true;
        if (hasFrustum && localPlayer && b.pos.distanceToSquared(localPlayer.pos) >= 20.25) {
          _botSphere.center.set(b.pos.x, b.pos.y + 0.95, b.pos.z);
          _botSphere.radius = 2.05;
          qVis = _frustum.intersectsSphere(_botSphere);
        }
        b.avatar.root.visible = qVis;
        if (qVis) {
          b.avatar.updateAnimation(dt, {
            speed: 0,
            crouch: b.crouch,
            pitch: b.pitch,
            collider: this.collider,
            nearCamera: true,
            voiceLevel: botVoiceLevel,
          });
        }
        continue;
      }

      // V5.0 Multi-Seat Vehicle Riding, Passenger Drive-By Shooting & AI Chauffeur Driving!
      if (b.vehicle && vehiclesSys) {
        const v = b.vehicle;
        const liveSeat = vehiclesSys.getOccupantSeat(v, b.id);
        if (liveSeat < 0) {
          b.vehicle = null;
          b.seatIdx = -1;
        } else {
          b.seatIdx = liveSeat;
          const pose = vehiclesSys.getSeatWorldPose(v, liveSeat, _seatPose);
          b.pos.set(pose.hip.x, pose.hip.y - 0.56, pose.hip.z);
          b.yaw = pose.yaw;
          b.pitch = pose.pitch;
          b.grounded = false;
          b.crouch = false;
          b.avatar.root.position.copy(b.pos);
          b.avatar.root.rotation.set(pose.pitch, pose.yaw, pose.roll, 'YXZ');
          const d2v = localPlayer ? b.pos.distanceToSquared(localPlayer.pos) : 0;
          let seatVis = d2v < 180 * 180;
          if (seatVis && hasFrustum && d2v >= 36) {
            _botSphere.center.set(b.pos.x, b.pos.y + 0.95, b.pos.z);
            _botSphere.radius = 2.2;
            seatVis = _frustum.intersectsSphere(_botSphere);
          }
          b.avatar.root.visible = seatVis;
          if (b.avatar.root.visible) {
            b.avatar.setShadowCasting(d2v < 45 * 45);
            b.avatar.setDetailDistance?.(d2v);
            b.avatar.updateAnimation(dt, {
              speed: 0,
              seated: true,
              pitch: 0,
              nearCamera: d2v < 24 * 24,
              voiceLevel: botVoiceLevel,
            });
          }

          // V5.1 Gate-Aware GTA5 AI Chauffeur Autopilot + 7-Ray Fan Obstacle Avoidance & Arrival Braking!
          if (liveSeat === 0) {
            const hasNav = Boolean(this.navWaypoint?.active && (!localPlayer?.vehicle || v === localPlayer.vehicle));
            const navTarget = hasNav ? this.resolveChauffeurTarget(v) : null;
            const wp = navTarget || this.waypoints[b.targetWp % this.waypoints.length]?.pos;

            let fwd = 0.62;
            let back = 0;
            let steerL = 0;
            let steerR = 0;
            let handbrake = false;
            let up = 0;
            let down = 0;

            if (hasNav && this.navWaypoint?.pos) {
              const distDest = Math.hypot(this.navWaypoint.pos.x - v.pos.x, this.navWaypoint.pos.z - v.pos.z);
              if (distDest < 8.5) {
                const arrivedNav = this.navWaypoint;
                this.navWaypoint = null;
                this.chauffeurArrivals = (this.chauffeurArrivals || 0) + 1;
                fwd = 0;
                handbrake = true;
                v.aiDriveInput = {
                  forward: 0, backward: 0, left: 0, right: 0,
                  up: 0, down: (v.domain === 'air' || v.domain === 'space') && v.pos.y > 2.4 ? 0.45 : 0,
                  yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: false, handbrake: true,
                };
                callbacks?.onNavArrived?.(arrivedNav);
                continue;
              }
            }

            // Reverse-unstuck recovery pulse when ground vehicle stalls against a fence or curb
            if (v._aiReverseTimer > 0) {
              v._aiReverseTimer = Math.max(0, v._aiReverseTimer - dt);
              fwd = 0;
              back = 0.78;
              steerL = v._aiReverseDir > 0 ? 0.85 : 0;
              steerR = v._aiReverseDir <= 0 ? 0.85 : 0;
            } else if (wp) {
              const dx = wp.x - v.pos.x;
              const dz = wp.z - v.pos.z;
              const distWp = Math.hypot(dx, dz);
              if (!hasNav && distWp < 12) {
                b.targetWp = (b.targetWp + 1) % this.waypoints.length;
              }
              let desiredYaw = Math.atan2(-dx, -dz);

              // 7-Ray Fan Obstacle & Water Avoidance for ground/water vehicles
              if (this.collider && (v.domain === 'ground' || v.domain === 'water')) {
                const fanAngles = [0, 0.36, -0.36, 0.78, -0.78, 1.24, -1.24];
                const probeDist = 11.5;
                let bestScore = -1e9;
                let bestYaw = desiredYaw;
                let centerClear = probeDist;
                _muzzle.set(v.pos.x, v.pos.y + 0.95, v.pos.z);
                for (let fi = 0; fi < fanAngles.length; fi++) {
                  const testYaw = v.yaw + fanAngles[fi];
                  const rfx = -Math.sin(testYaw), rfz = -Math.cos(testYaw);
                  _aimTmp.set(rfx, 0, rfz);
                  const hit = this.collider.raycastWorld(_muzzle, _aimTmp, probeDist, _losHit);
                  let clear = hit ? hit.distance : probeDist;
                  if (v.domain === 'ground') {
                    if (isInWaterXZ(v.pos.x + rfx * 4.5, v.pos.z + rfz * 4.5)) clear = Math.min(clear, 3.2);
                    else if (isInWaterXZ(v.pos.x + rfx * 9.0, v.pos.z + rfz * 9.0)) clear = Math.min(clear, 7.2);
                  }
                  if (fi === 0) centerClear = clear;
                  let alignDiff = desiredYaw - testYaw;
                  while (alignDiff > Math.PI) alignDiff -= Math.PI * 2;
                  while (alignDiff < -Math.PI) alignDiff += Math.PI * 2;
                  const score = (clear / probeDist) * 2.1 - Math.abs(alignDiff) * 0.85 - Math.abs(fanAngles[fi]) * 0.14;
                  if (score > bestScore) {
                    bestScore = score;
                    bestYaw = testYaw;
                  }
                }
                if (centerClear < 9.2) {
                  desiredYaw = bestYaw;
                }
                if (centerClear < 3.6) {
                  fwd = 0.18;
                } else if (hasNav) {
                  fwd = distWp < 18 ? THREE.MathUtils.clamp(distWp / 20, 0.34, 0.72) : 0.88;
                }
              } else if (hasNav) {
                fwd = distWp < 20 ? THREE.MathUtils.clamp(distWp / 22, 0.32, 0.75) : 0.85;
              }

              let diff = desiredYaw - v.yaw;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              if (diff > 0.10) steerL = Math.min(1, diff * 1.55);
              else if (diff < -0.10) steerR = Math.min(1, -diff * 1.55);
              if (Math.abs(diff) > 1.15) fwd = Math.min(fwd, 0.32);

              // Track stall & trigger 0.58s reverse-unstuck if ground vehicle blocked
              if (v.domain === 'ground' && fwd > 0.22) {
                if (!v._aiAnchorPos) v._aiAnchorPos = v.pos.clone();
                v._aiStuckAcc = (v._aiStuckAcc || 0) + dt;
                if (v._aiStuckAcc >= 0.65) {
                  if (v.pos.distanceTo(v._aiAnchorPos) < 0.35) {
                    v._aiReverseTimer = 0.58;
                    v._aiReverseDir = diff >= 0 ? -1 : 1;
                  }
                  v._aiStuckAcc = 0;
                  v._aiAnchorPos.copy(v.pos);
                }
              }

              if (v.domain === 'air' || v.domain === 'space') {
                const targetY = hasNav ? (wp.y || 38) : 30;
                if (v.pos.y < targetY - 2.5) up = 0.62;
                else if (v.pos.y > targetY + 3.5) down = 0.42;
              }
            }

            v.aiDriveInput = {
              forward: fwd,
              backward: back,
              left: steerL,
              right: steerR,
              up,
              down,
              yawLeft: 0,
              yawRight: 0,
              strafeLeft: 0,
              strafeRight: 0,
              boost: Boolean(hasNav && fwd > 0.75 && Math.abs(steerL - steerR) < 0.25),
              handbrake,
            };
          } else {
            // Passenger Drive-By & V5.1 Mounted Heavy Turret / Gatling Fire Support!
            const seatTurret = vehiclesSys.getSeatTurret?.(v, liveSeat) || null;
            let tgt = null;
            let bestD = seatTurret ? 95 : 66;
            if (b.stunTimer <= 0) {
              for (let j = 0; j < allTargets.length; j++) {
                const t = allTargets[j];
                if (!t.alive || t.id === b.id || (b.team === t.team && b.team !== 'ffa')) continue;
                const d = b.pos.distanceTo(t.pos);
                if (d < bestD) { bestD = d; tgt = t; }
              }
            }

            if (seatTurret) {
              if (tgt) {
                const tPose = vehiclesSys.getTurretCameraPose(v, liveSeat, false);
                const tOrig = tPose ? tPose.muzzle : pose.eye;
                _aimTmp.set(tgt.pos.x, tgt.pos.y + 1.12, tgt.pos.z).sub(tOrig);
                const d3 = Math.max(0.01, _aimTmp.length());
                _aimTmp.divideScalar(d3);
                const aimYaw = Math.atan2(-_aimTmp.x, -_aimTmp.z);
                const aimPitch = Math.asin(THREE.MathUtils.clamp(_aimTmp.y, -0.95, 0.95));
                vehiclesSys.aimTurretWorld(v, liveSeat, aimYaw, aimPitch, dt);
                const occl = this.collider.raycastWorld(tOrig, _aimTmp, Math.max(0.5, d3 - 0.8), _losHit);
                if (!occl) {
                  const res = vehiclesSys.fireTurret(v, liveSeat, this.weaponSys, this.vfx, this.audio, b.id, b.team, {
                    overrideDir: _aimTmp,
                    listenerDist: Math.sqrt(d2v),
                    dt,
                  });
                  if (res && !res.spooling) {
                    b.avatar?.triggerFireKick?.();
                    this.emitSound(res.origin, 'fire');
                  }
                }
              } else {
                vehiclesSys.aimTurretWorld(v, liveSeat, v.yaw + (seatTurret.rig.defaultYaw || 0), 0.02, dt);
              }
            } else {
              b.fireCd -= dt;
              if (b.fireCd <= 0 && b.stunTimer <= 0) {
                if (tgt) {
                  _muzzle.set(pose.eye.x, pose.eye.y - 0.12, pose.eye.z);
                  _aimTmp.set(tgt.pos.x, tgt.pos.y + 1.1, tgt.pos.z).sub(_muzzle);
                  const d3 = _aimTmp.length();
                  _aimTmp.divideScalar(Math.max(0.01, d3));
                  const occl = this.collider.raycastWorld(_muzzle, _aimTmp, d3 - 0.6, _losHit);
                  if (!occl) {
                    _aimTmp.x += (Math.random() - 0.5) * cfg.acc * 1.15;
                    _aimTmp.y += (Math.random() - 0.5) * cfg.acc * 1.15;
                    _aimTmp.z += (Math.random() - 0.5) * cfg.acc * 1.15;
                    this.weaponSys.spawnExternalShot(b.id, b.team, b.weaponId, _muzzle, _aimTmp, localPlayer.pos, v.id);
                    b.avatar?.triggerFireKick?.();
                    this.emitSound(_muzzle, 'fire');
                  }
                }
                b.fireCd = cfg.react * (0.85 + Math.random() * 0.65);
              }
            }
          }
          continue;
        }
      }

      if (this.mode === 'pve' && b.team === 'alpha' && localPlayer.downed) {
        if (b.pos.distanceTo(localPlayer.pos) < 2.8) callbacks?.onSquadRevive?.(b.name);
      }

      let enemy = null;
      let bestDist = b.team === 'synth' ? 75 : 78;
      let smokeBlockedEnemy = null;
      let smokeBestDist = 27;
      if (b.stunTimer <= 0) {
        for (let j = 0; j < allTargets.length; j++) {
          const t = allTargets[j];
          if (!t.alive || t.id === b.id) continue;
          if (b.team === t.team && b.team !== 'ffa') continue;
          const d = b.pos.distanceTo(t.pos);
          const smoked = Boolean(this.vfx?.isInsideSmoke(t.pos) || this.vfx?.isLineBlockedBySmoke?.(b.pos, t.pos));
          if (smoked) {
            if (d >= 8 && d < smokeBestDist) {
              smokeBestDist = d;
              smokeBlockedEnemy = t;
            }
            continue;
          }
          if (d < bestDist) {
            bestDist = d;
            enemy = t;
          }
        }
      }

      let moveX = 0, moveZ = 0, moveSpeed = cfg.speed;
      if (b.stunTimer > 0) {
        // V4.0 Flashbang / Stunned state: disoriented stagger & cannot fire!
        b.yaw += Math.sin(b.stunTimer * 12) * dt * 2.4;
        b.crouch = true;
        moveX = Math.cos(b.yaw) * cfg.speed * 0.28;
        moveZ = Math.sin(b.yaw) * cfg.speed * 0.28;
      } else if (b.team === 'synth') {
        const chase = enemy || (this.mode === 'pve' ? localPlayer : null);
        if (chase) {
          _toTarget.subVectors(chase.pos, b.pos);
          const dist = Math.hypot(_toTarget.x, _toTarget.z);
          b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);
          const speedMult = b.role === 'rusher' ? 1.38 : b.role === 'pouncer' ? 1.5 : b.role === 'juggernaut' ? 0.92 : 1.05;
          moveSpeed = cfg.speed * speedMult;

          if (dist > 1.8) {
            moveX = (_toTarget.x / dist) * moveSpeed;
            moveZ = (_toTarget.z / dist) * moveSpeed;
          } else {
            b.fireCd -= dt;
            if (b.fireCd <= 0) {
              b.fireCd = b.role === 'juggernaut' ? 1.45 : 0.95;
              const dmg = b.role === 'juggernaut' ? 30 : b.role === 'pouncer' ? 18 : 11;
              if (chase.id === 'local') callbacks?.onPlayerDamaged?.(dmg, b.name, b.pos, 'torso');
              else if (chase.avatar) this.damageBot(chase, dmg, 'torso', b.id, callbacks?.onBotEliminated);
            }
          }
          if (b.role === 'disruptor' && dist > 6 && dist < 26) {
            b.fireCd -= dt;
            if (b.fireCd <= 0) {
              b.fireCd = 3.2;
              _muzzle.set(b.pos.x, b.pos.y + 1.4, b.pos.z);
              _aimTmp.set(chase.pos.x, chase.pos.y + 1.0, chase.pos.z).sub(_muzzle).normalize();
              this.weaponSys.spawnExternalShot(b.id, b.team, 'mp5k', _muzzle, _aimTmp, localPlayer.pos);
              this.emitSound(_muzzle, 'fire');
            }
          }
        }
      } else if (b.team === 'alpha' && (this.mode === 'pve' || b.name.includes('伴战') || b.name.includes('护卫')) && (!enemy || bestDist > 34)) {
        const dP = b.pos.distanceTo(localPlayer.pos);
        const wantStealth = Boolean(localPlayer?.crouch && dP < 20);
        if (wantStealth && !b.crouch) this.companionStealthSyncs++;
        b.crouch = wantStealth;
        b.lean = 0;
        if (dP > 5.5) {
          _toTarget.subVectors(localPlayer.pos, b.pos);
          const len = Math.hypot(_toTarget.x, _toTarget.z) || 1;
          b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);
          const followSpd = wantStealth ? cfg.speed * 0.72 : cfg.speed * 1.18;
          moveX = (_toTarget.x / len) * followSpd;
          moveZ = (_toTarget.z / len) * followSpd;
        }
      } else if (enemy) {
        _toTarget.subVectors(enemy.pos, b.pos);
        const dist = Math.hypot(_toTarget.x, _toTarget.z) || 1;
        b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);

        // V3.7 Realistic 3D Vertical Aim Pitch for multi-story balconies, staircases & helipads!
        const aimDy = (enemy.pos.y + (enemy.crouch ? 0.85 : 1.24)) - (b.pos.y + (b.crouch ? 1.0 : 1.42));
        const d3Aim = Math.hypot(dist, aimDy) || 1;
        const targetPitch = THREE.MathUtils.clamp(Math.asin(THREE.MathUtils.clamp(aimDy / d3Aim, -0.95, 0.95)), -0.82, 0.82);
        b.pitch = THREE.MathUtils.lerp(b.pitch || 0, targetPitch, Math.min(1, dt * 10));

        b.strafeTimer -= dt;
        if (b.strafeTimer <= 0) { b.strafeDir *= -1; b.strafeTimer = 1.6 + Math.random() * 2.0; }

        // Tactical Crouch-Peek Discipline (marksmen long-range stability + reload cover duck + reactive low-HP cover ducking)
        b.crouch = (b.reloadTimer > 0) ||
          (b.weaponId === 'awm' && dist > 18 && !b.losBlocked) ||
          (b.underFireTimer > 0 && b.hp < 58 && dist > 10 && Math.sin(b.strafeTimer * 2.2) > -0.25);

        // V5.7 5Hz Contextual Corner-Lean Cover Peeking around doorways & pillars
        b._coverAcc = (b._coverAcc || 0) + dt;
        if (b._coverAcc >= 0.20) {
          b._coverAcc = 0;
          const cov = this.collider?.probeCoverBrace?.(b.pos, b.yaw, b.pitch || 0, b.crouch);
          const nextLean = (cov && cov.braced && cov.mode === 'corner') ? cov.leanSide : 0;
          if (nextLean !== 0 && nextLean !== (b.lean || 0)) this.aiCoverPeeks++;
          b.lean = nextLean;
        }

        const rx = -_toTarget.z / dist, rz = _toTarget.x / dist;
        if (b.losBlocked) {
          b.losBlockedSec = (b.losBlockedSec || 0) + dt;
          // Flank at 38° angle around occluded walls instead of standing blind behind cover!
          const flankAng = Math.atan2(_toTarget.z, _toTarget.x) + b.strafeDir * 0.66;
          moveX = Math.cos(flankAng) * (cfg.speed * 0.92);
          moveZ = Math.sin(flankAng) * (cfg.speed * 0.92);
          // V5.3 Ballistic Cover-Flush Ordnance (frag / stun) when target stays occluded >= 1.25s within 8-29m
          if (b.grenadeCd <= 0 && this._aiGrenadeGlobalCd <= 0 && b.losBlockedSec >= 1.25 && dist >= 8 && dist <= 29) {
            const nadeId = (dist < 17 && Math.random() < 0.35) ? 'stun' : 'frag';
            tryAiGrenadeThrow(b, enemy, nadeId, dist);
          }
        } else {
          b.losBlockedSec = 0;
          const strafeSpd = b.crouch ? 1.45 : 2.65;
          moveX = rx * b.strafeDir * strafeSpd + (dist > 28 ? (_toTarget.x / dist) * 2.5 : 0);
          moveZ = rz * b.strafeDir * strafeSpd + (dist > 28 ? (_toTarget.z / dist) * 2.5 : 0);
        }

        b.fireCd -= dt;
        if (b.fireCd <= 0 && (b.reloadTimer || 0) <= 0 && dist < 68) {
          _muzzle.set(b.pos.x, b.pos.y + (b.crouch ? 1.05 : 1.42), b.pos.z);
          _aimTmp.set(enemy.pos.x, enemy.pos.y + (enemy.crouch ? 0.85 : 1.2), enemy.pos.z).sub(_muzzle);
          const d3 = _aimTmp.length();
          _aimTmp.divideScalar(Math.max(0.01, d3));
          const occl = this.collider.raycastWorld(_muzzle, _aimTmp, d3 - 0.6, _losHit);
          b.losBlocked = Boolean(occl);
          if (!occl) {
            const accScale = b.crouch ? 0.78 : 1.0;
            _aimTmp.x += (Math.random() - 0.5) * cfg.acc * accScale;
            _aimTmp.y += (Math.random() - 0.5) * cfg.acc * accScale;
            _aimTmp.z += (Math.random() - 0.5) * cfg.acc * accScale;
            this.weaponSys.spawnExternalShot(b.id, b.team, b.weaponId, _muzzle, _aimTmp, localPlayer.pos);
            b.avatar?.triggerFireKick?.();
            this.emitSound(_muzzle, 'fire');
            b.shotsSinceReload = (b.shotsSinceReload || 0) + 1;
            if (b.shotsSinceReload >= 14) {
              b.shotsSinceReload = 0;
              b.reloadTimer = 1.55;
            }
          }
          b.fireCd = cfg.react * (0.65 + Math.random() * 0.7);
        }
      } else {
        b.pitch = THREE.MathUtils.lerp(b.pitch || 0, 0, Math.min(1, dt * 6));
        b.crouch = false;
        b.lean = 0;
        b.losBlocked = false;
        b.losBlockedSec = 0;
        // V5.3 CS2-Style Tactical Smoke Clearing: chuck HE frag into smoke cloud hiding an opponent (8-27m)
        if (smokeBlockedEnemy && b.team !== 'synth' && b.grenadeCd <= 0 && this._aiGrenadeGlobalCd <= 0) {
          tryAiGrenadeThrow(b, smokeBlockedEnemy, 'frag', smokeBestDist);
        }
        // Patrol or push Havoc Conquest objectives / PUBG safe zone
        let goal = this.waypoints[b.targetWp % this.waypoints.length].pos;
        if (this.mode === 'havoc' && this.sectors.length) {
          const contested = this.sectors.find((s) => s.owner !== b.team);
          if (contested) goal = contested.pos;
        } else if (this.mode === 'pubg' && Math.hypot(b.pos.x - this.zoneCenter.x, b.pos.z - this.zoneCenter.z) > this.zoneRadius * 0.85) {
          goal = this.zoneCenter;
        }
        _toTarget.subVectors(goal, b.pos);
        const dist = Math.hypot(_toTarget.x, _toTarget.z);
        if (dist < 4.5) {
          b.targetWp = (b.targetWp + 1 + Math.floor(Math.random() * 3)) % this.waypoints.length;
        } else {
          b.yaw = Math.atan2(-_toTarget.x, -_toTarget.z);
          moveX = (_toTarget.x / dist) * (cfg.speed * 0.88);
          moveZ = (_toTarget.z / dist) * (cfg.speed * 0.88);
        }
        // Evade active thermite fire zones so AI moves out of molten flames!
        if (this.weaponSys?.thermiteZones?.length) {
          for (let zi = 0; zi < this.weaponSys.thermiteZones.length; zi++) {
            const z = this.weaponSys.thermiteZones[zi];
            const fx = b.pos.x - z.pos.x, fz = b.pos.z - z.pos.z;
            const fd = Math.hypot(fx, fz);
            if (fd < z.radius + 1.2 && fd > 0.01) {
              moveX = (fx / fd) * (cfg.speed * 1.25);
              moveZ = (fz / fd) * (cfg.speed * 1.25);
              break;
            }
          }
        }
      }

      // V5.3 Live Grenade Evasion: non-stunned bots sprint radially away from live frag/stun/thermite within 6.2m!
      if (b.stunTimer <= 0 && this.weaponSys?.grenades?.length) {
        for (let gi = 0; gi < this.weaponSys.grenades.length; gi++) {
          const g = this.weaponSys.grenades[gi];
          if (!g || !g.def || g.def.id === 'smoke') continue;
          if (Math.abs(g.pos.y - b.pos.y) > 3.0) continue;
          const ex = b.pos.x - g.pos.x;
          const ez = b.pos.z - g.pos.z;
          const ed = Math.hypot(ex, ez);
          if (ed < 6.2) {
            const awayX = ed > 0.05 ? ex / ed : Math.cos(b.yaw);
            const awayZ = ed > 0.05 ? ez / ed : Math.sin(b.yaw);
            moveX = awayX * (cfg.speed * 1.24);
            moveZ = awayZ * (cfg.speed * 1.24);
            b.crouch = false;
            b.yaw = Math.atan2(-awayX, -awayZ);
            if (b._lastEvadeG !== g) {
              b._lastEvadeG = g;
              this.aiGrenadeEvades++;
            }
            break;
          }
        }
      }

      // V5.8 Leg-Wound Mobility Stagger (0.68x speed suppression during 2.4s limp window)
      if (b.limpTimer > 0) {
        moveX *= 0.68;
        moveZ *= 0.68;
      }

      // V5.7 Active AI Parkour Obstacle Vault / Ledge Mantle Trajectory + Wall-Tangent Bypass Fallback!
      const cmdSpd = Math.hypot(moveX, moveZ);
      let res = { grounded: b.grounded, groundY: b.pos.y, inWater: false, swimming: false, surface: 'stone' };
      let botImpactVy = 0;

      if (b.vaultState) {
        const vs = b.vaultState;
        vs.t += dt / Math.max(0.18, vs.duration || 0.38);
        const u = Math.min(1, vs.t);
        const arc = Math.sin(u * Math.PI);
        b.pos.x = THREE.MathUtils.lerp(vs.startX, vs.endX, u);
        b.pos.z = THREE.MathUtils.lerp(vs.startZ, vs.endZ, u);
        const linY = THREE.MathUtils.lerp(vs.startY, vs.endY, u);
        const peakBoost = Math.max(0.18, (vs.crestY + 0.14) - linY);
        b.pos.y = linY + arc * peakBoost;
        b.grounded = false;
        b.vy = 0;
        if (u >= 1) {
          b.pos.set(vs.endX, vs.endY, vs.endZ);
          this.collider.depenetrateCharacter?.(b.pos, vs.mustCrouch ? 1.15 : 1.68);
          b.grounded = true;
          b.vy = 0;
          b.vaultState = null;
          b.vaultCd = 1.4;
        }
      } else {
        if (b.bypassTimer > 0 && cmdSpd > 0.4) {
          moveX = Math.cos(b.bypassAngle) * cmdSpd;
          moveZ = Math.sin(b.bypassAngle) * cmdSpd;
          if (!enemy) b.yaw = Math.atan2(-moveX, -moveZ);
        }
        const prevBx = b.pos.x;
        const prevBz = b.pos.z;
        const cmdDist = Math.hypot(moveX * dt, moveZ * dt);
        res = this.collider.moveCharacter(b.pos, moveX * dt, moveZ * dt, {
          crouch: b.crouch,
          airborne: !b.grounded,
        });
        if (cmdDist > 0.015) {
          const dmx = b.pos.x - prevBx;
          const dmz = b.pos.z - prevBz;
          const moved = Math.hypot(dmx, dmz);
          const fwdProgress = (dmx * moveX + dmz * moveZ) / Math.max(1e-4, cmdSpd);
          if (moved < cmdDist * 0.35 || fwdProgress < cmdDist * 0.45) {
            // Try tactical vault/mantle over waist/chest-high obstacles BEFORE sliding/spinning away!
            let startedVault = false;
            if (b.role !== 'juggernaut' && (b.vaultCd || 0) <= 0 && !res.swimming && this.collider.probeVaultOrMantle) {
              const vp = this.collider.probeVaultOrMantle(b.pos, moveX, moveZ);
              if (vp) {
                b.vaultState = { ...vp, t: 0, handWorld: new THREE.Vector3(vp.handX, vp.handY, vp.handZ) };
                b.stuckAcc = 0;
                b.bypassTimer = 0;
                this.aiVaultCount++;
                startedVault = true;
              }
            }
            if (!startedVault && moved < cmdDist * 0.35) {
              b.stuckAcc = (b.stuckAcc || 0) + dt;
              if (b.stuckAcc > 0.32) {
                const baseAng = Math.atan2(moveZ, moveX);
                const probes = [0.95, -0.95, 1.65, -1.65];
                let foundClear = false;
                for (let pi = 0; pi < probes.length; pi++) {
                  const cand = baseAng + probes[pi];
                  if (!this.collider.blocked(b.pos.x + Math.cos(cand) * 1.3, b.pos.y, b.pos.z + Math.sin(cand) * 1.3)) {
                    b.bypassAngle = cand;
                    b.bypassTimer = 1.05;
                    foundClear = true;
                    break;
                  }
                }
                if (!foundClear) b.targetWp = (b.targetWp + 1) % this.waypoints.length;
                b.stuckAcc = 0;
              }
            }
          } else {
            b.stuckAcc = Math.max(0, (b.stuckAcc || 0) - dt * 2);
          }
        }
        // Realistic vertical gravity, floor grounding & buoyancy for Bots (ZERO mid-air hovering or underwater walking!)
        if (res.swimming) {
          const floatY = WATER_Y - 1.24;
          b.pos.y = THREE.MathUtils.lerp(b.pos.y, floatY, Math.min(1, dt * 6));
          b.vy = 0;
          b.grounded = false;
        } else if (!b.grounded || b.pos.y > res.groundY + 0.14) {
          b.grounded = false;
          b.vy -= 12.8 * dt;
          b.pos.y += b.vy * dt;
          if (b.pos.y <= res.groundY + 0.04) {
            botImpactVy = Math.abs(b.vy);
            b.pos.y = res.groundY;
            b.vy = 0;
            b.grounded = true;
            if (botImpactVy > 2.2) b.avatar?.applyLandingImpact?.(botImpactVy);
          }
        } else {
          b.pos.y = res.groundY;
          b.vy = 0;
          b.grounded = true;
        }
      }

      // Physical humanoid-to-humanoid cylinder separation (prevents bots stacking or clipping inside player/bots!)
      const minSep = 0.66;
      for (let k = 0; k < allTargets.length; k++) {
        const other = allTargets[k];
        if (!other.alive || other.id === b.id || other.vehicle) continue;
        if (Math.abs(other.pos.y - b.pos.y) > 1.55) continue;
        const sdx = b.pos.x - other.pos.x;
        const sdz = b.pos.z - other.pos.z;
        const d2 = sdx * sdx + sdz * sdz;
        if (d2 > 1e-5 && d2 < minSep * minSep) {
          const d = Math.sqrt(d2);
          const push = (minSep - d) * 0.45;
          const nx = b.pos.x + (sdx / d) * push;
          const nz = b.pos.z + (sdz / d) * push;
          if (!this.collider.blocked(nx, b.pos.y, nz)) {
            b.pos.x = nx;
            b.pos.z = nz;
          }
        }
      }

      b.avatar.root.position.copy(b.pos);
      b.avatar.root.rotation.y = b.yaw;
      const distSq = localPlayer ? b.pos.distanceToSquared(localPlayer.pos) : 0;
      const inRange = !localPlayer || b.role === 'juggernaut' || distSq < 165 * 165;
      let inView = true;
      if (inRange && hasFrustum && distSq >= 20.25) {
        _botSphere.center.set(b.pos.x, b.pos.y + 0.95, b.pos.z);
        _botSphere.radius = b.role === 'juggernaut' ? 2.6 : 2.05;
        inView = _frustum.intersectsSphere(_botSphere);
      }
      let inScopeCone = false;
      if (isScopedAds && localPlayer && distSq > 38 * 38 && distSq < 115 * 115) {
        const dBot = Math.sqrt(distSq);
        const dotAim = ((b.pos.x - localPlayer.pos.x) * aimFx + (b.pos.z - localPlayer.pos.z) * aimFz) / Math.max(0.01, dBot);
        inScopeCone = dotAim > 0.955;
      }
      if (camera && this.collider && inRange && inView && distSq > 16 * 16 && distSq <= 42 * 42 && !inScopeCone && b.role !== 'juggernaut') {
        if (b._wallOcc === undefined || ((this._animFrame + i) % 6) === 0) {
          _occOrig.copy(camera.position);
          _occDir.set(b.pos.x - _occOrig.x, (b.pos.y + 1.58) - _occOrig.y, b.pos.z - _occOrig.z);
          const headDist = _occDir.length();
          let headBlocked = false;
          if (headDist > 2.0) {
            _occDir.multiplyScalar(1 / headDist);
            headBlocked = Boolean(this.collider.raycastWorld(_occOrig, _occDir, headDist - 0.85, _losHit));
          }
          let chestBlocked = false;
          if (headBlocked) {
            _occDir.set(b.pos.x - _occOrig.x, (b.pos.y + 1.02) - _occOrig.y, b.pos.z - _occOrig.z);
            const chestDist = _occDir.length();
            if (chestDist > 2.0) {
              _occDir.multiplyScalar(1 / chestDist);
              chestBlocked = Boolean(this.collider.raycastWorld(_occOrig, _occDir, chestDist - 0.85, _losHit));
            }
          }
          b._wallOcc = headBlocked && chestBlocked;
        }
      } else if (distSq <= 16 * 16 || inScopeCone) {
        b._wallOcc = false;
      }
      const botVisible = inRange && (distSq < 20.25 || inView) && !b._wallOcc;
      const wantFullBotRig = b.role === 'juggernaut' || (fullRigBotCount < 6 && (distSq <= 38 * 38 || inScopeCone));
      const useFarBotProxy = botVisible && !wantFullBotRig && farBotInstCount < MAX_FAR_BOT_INST;
      if (useFarBotProxy) {
        b.avatar.root.visible = false;
        b.avatar.setShadowCasting(false);
        const hScale = b.crouch ? 0.68 : 1.0;
        const gaitBob = cmdSpd > 0.4 ? Math.abs(Math.sin(farBotBobNow + i * 1.3)) * 0.06 : 0;
        _lootQuat.setFromAxisAngle(_lootUp, b.yaw || 0);
        _lootPos.set(b.pos.x, b.pos.y + 0.68 * hScale + gaitBob, b.pos.z);
        _lootScale.set(1.0, hScale, 0.78);
        _lootM4.compose(_lootPos, _lootQuat, _lootScale);
        this._farBotBodyInst.setMatrixAt(farBotInstCount, _lootM4);
        const isFrog = b.operatorId === 'xiaoyizi_frog';
        if (isFrog) _farBotColBody.setHex(0x2d6a4f);
        else if (b.team === 'alpha') _farBotColBody.setHex(0x28476e);
        else _farBotColBody.setHex(0x5c3638);
        this._farBotBodyInst.setColorAt(farBotInstCount, _farBotColBody);

        _lootPos.set(b.pos.x, b.pos.y + 1.50 * hScale + gaitBob, b.pos.z);
        _lootScale.set(1, isFrog ? 1.15 : 1.08, 1);
        _lootM4.compose(_lootPos, _lootQuat, _lootScale);
        this._farBotHeadInst.setMatrixAt(farBotInstCount, _lootM4);
        _farBotColHead.setHex(isFrog ? 0xf6c324 : 0xdcc2a8);
        this._farBotHeadInst.setColorAt(farBotInstCount, _farBotColHead);
        farBotInstCount++;
        continue;
      }
      if (botVisible) fullRigBotCount++;
      b.avatar.root.visible = botVisible;
      if (botVisible) {
        const castBotShadow = distSq < 30 * 30 && shadowBotCount < 4;
        if (castBotShadow) shadowBotCount++;
        b.avatar.setShadowCasting(castBotShadow);
        b.avatar.setDetailDistance?.(distSq);
        // Periodic nearby Xiaoyizi Bot funny Xiong-Da banter with live 3D Talk morph lip-sync!
        if (localPlayer && distSq < 26 * 26 && (b.operatorId === 'xiaoyizi_human' || b.operatorId === 'xiaoyizi_frog')) {
          b.banterCd = (b.banterCd ?? (4 + Math.random() * 7)) - dt;
          if (b.banterCd <= 0) {
            b.banterCd = 11 + Math.random() * 9;
            b.talkTimer = 2.8;
            callbacks?.onBotVoice?.(b, Math.sqrt(distSq));
          }
        }
        // V3.5 Frustum + Distance Tiered 44-Bone Animation LOD (zero off-screen bone/IK waste!)
        let animStepDt = 0;
        if (distSq < 34 * 34) {
          animStepDt = dt; // 60Hz full animation for close combatants
        } else if (distSq < 95 * 95) {
          if (((i + this._animFrame) & 1) === 0) animStepDt = dt * 2; // 30Hz staggered mid-range
        } else if (((i + this._animFrame) & 3) === 0) {
          animStepDt = dt * 4; // 15Hz far-range (still animates cleanly in 9.5x sniper PiP!)
        }
        if (animStepDt > 0) {
          // V5.7 Nearby Bot Soft-Foliage Brush VFX & Audio
          if (distSq < 28 * 28 && cmdSpd > 1.0 && (b.foliageCd || 0) <= 0 && this.collider.queryFoliageOverlap) {
            const fol = this.collider.queryFoliageOverlap(b.pos.x, b.pos.y, b.pos.z);
            if (fol > 0.18) {
              b.foliageCd = 0.42;
              this.aiFoliageTouches++;
              this.vfx?.spawnFoliageRustle?.(b.pos, null, 4);
              this.audio?.playFoliageRustle?.(cmdSpd, Math.sqrt(distSq));
            }
          }
          // V5.7 Lower-Body Strafe Twist, Backpedal & Companion/Idle Cervical Head Gaze!
          const fwdX = -Math.sin(b.yaw), fwdZ = -Math.cos(b.yaw);
          const rightX = Math.cos(b.yaw), rightZ = -Math.sin(b.yaw);
          const vFwd = moveX * fwdX + moveZ * fwdZ;
          const vLat = moveX * rightX + moveZ * rightZ;
          const backpedal = vFwd < -0.35;
          const strafeAngle = cmdSpd > 0.35
            ? THREE.MathUtils.clamp(Math.atan2(vLat, Math.abs(vFwd) + 0.15) * (backpedal ? -0.7 : 0.85), -0.60, 0.60)
            : 0;
          let gazeYaw = 0;
          let gazePitch = 0;
          if (!enemy && localPlayer && distSq < 15 * 15 && distSq > 0.36) {
            const gx = localPlayer.pos.x - b.pos.x;
            const gz = localPlayer.pos.z - b.pos.z;
            const targetGaze = Math.atan2(-gx, -gz) - b.yaw;
            let diffG = targetGaze;
            while (diffG > Math.PI) diffG -= Math.PI * 2;
            while (diffG < -Math.PI) diffG += Math.PI * 2;
            if (Math.abs(diffG) < 1.35) {
              gazeYaw = THREE.MathUtils.clamp(diffG, -0.72, 0.72);
              const gd = Math.hypot(gx, gz) || 1;
              gazePitch = THREE.MathUtils.clamp(Math.atan2((localPlayer.pos.y - b.pos.y), gd), -0.35, 0.35);
            }
          }
          b.avatar.updateAnimation(animStepDt, {
            speed: res.inWater ? cmdSpd * 0.62 : cmdSpd,
            crouch: b.crouch,
            airborne: !b.grounded && !res.swimming && !b.vaultState,
            swimming: Boolean(res.swimming),
            vaulting: Boolean(b.vaultState),
            vaultProgress: b.vaultState ? b.vaultState.t : 0,
            vaultHandWorld: b.vaultState?.handWorld || null,
            lean: b.lean || 0,
            strafeAngle,
            backpedal,
            reloadProg: b.reloadTimer > 0 ? Math.min(1, 1 - b.reloadTimer / 1.55) : 0,
            gazeYaw,
            gazePitch,
            limp: b.limpTimer > 0 ? (b.limpSide || -1) : 0,
            pitch: b.pitch,
            collider: this.collider,
            nearCamera: distSq < 22 * 22,
            impactVy: botImpactVy,
            voiceLevel: botVoiceLevel,
          });
        }
      }
    }
    if (this._farBotBodyInst && this._farBotHeadInst) {
      this._farBotBodyInst.count = farBotInstCount;
      this._farBotHeadInst.count = farBotInstCount;
      if (farBotInstCount > 0) {
        this._farBotBodyInst.instanceMatrix.needsUpdate = true;
        this._farBotHeadInst.instanceMatrix.needsUpdate = true;
        if (this._farBotBodyInst.instanceColor) this._farBotBodyInst.instanceColor.needsUpdate = true;
        if (this._farBotHeadInst.instanceColor) this._farBotHeadInst.instanceColor.needsUpdate = true;
      }
    }
  }
}
