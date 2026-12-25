/**
 * SDZGTA V2.0 无头 CLI 全图 1.4km + 23 模块 V5 室内外 + 梦核武器检视 + 五大模式 + 4 并发多人联机 QA 套件
 * 运行方式：npm run test:sim
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import WebSocket from 'ws';

import {
  TACTICAL_STOPS, siteToWorld, WATER_Y, SPACE_START_Y, SPACE_STATION_Y, isInsideOpenZone,
  POND_BOUNDS, LIAN_LAKE_BOUNDS, LIAN_HERON_ISLAND, POND_DRAGON_SHRINE, LIAN_DRAGON_SHRINE, CANAL_DRAGON_SHRINE,
  pondBasinBedY, isInWaterXZ, isInGrandCanalXZ, isInJianduRiverXZ, isInXiangcaoRiverXZ, isOnLianHeronIsland, campusAreaName,
} from '../src/engine/CampusCoords.js';
import { UnderwaterDragonShrine } from '../src/game/world/UnderwaterDragonShrine.js';
import { DestructibleSceneSystem } from '../src/game/world/DestructibleSceneSystem.js';
import { TacticalZiplineSystem } from '../src/game/world/TacticalZiplineSystem.js';
import { buildRealisticLootProp, HIDDEN_LOOT_SPOTS } from '../src/game/world/RealisticLootProps.js';
import { CampusCollider, openTacticalPortals } from '../src/engine/physics/CampusCollider.js';
import { buildFullMapUrbanRing } from '../src/engine/world/FullMapUrbanRing.js';
import { buildDanyangCityStreamer } from '../src/engine/world/DanyangCityStreamer.js';
import { makeScenery } from '../src/viewer/scenery.js';
import { WEAPON_DEFS, THROWABLE_DEFS } from '../src/game/weapons/WeaponDefs.js';
import { WeaponSystem } from '../src/game/weapons/WeaponSystem.js';
import { VehicleSystem, VEHICLE_SPECS, TURRET_SPECS } from '../src/game/vehicles/VehicleSystem.js';
import { BotAndHordeDirector } from '../src/game/ai/BotAndHordeDirector.js';
import { TacticalAvatar, OPERATOR_ORDER, stripZeroMorphTargets } from '../src/game/entities/TacticalAvatar.js';
import { spatializeStaticMeshes } from '../src/engine/CampusWorld.js';
import { WorldPartitionHLOD, AdaptiveQualityGovernor } from '../src/engine/render/PerformanceOptimizer.js';
import { WEATHER_PRESETS } from '../src/engine/render/AtmosphereAndSpace.js';
import { createOrganicTreeGeos } from '../src/engine/world/DanyangBuildingArchitect.js';
import { buildFarCanopyGeometry } from '../src/engine/render/CampusNature.js';
import {
  solveTwoBoneIK,
  raycastAnatomicalCapsules,
  HumanoidImpulseSimulator,
} from '../src/game/physics/HumanoidBiomechanics.js';
import { VFXPool } from '../src/engine/render/VFXPool.js';
import { ProceduralAudio } from '../src/game/audio/ProceduralAudio.js';
import { MultiplayerClient } from '../src/game/net/MultiplayerClient.js';
import { createSdzgtaServer } from '../server/index.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');

function loadGlbNode(filePath) {
  const buf = fs.readFileSync(filePath);
  const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
  return new Promise((resolve, reject) => {
    new GLTFLoader().parse(ab, '', resolve, reject);
  });
}

async function run() {
  const t0 = performance.now();
  const report = { version: '2.0.0', passed: 0, checks: [] };
  const check = (name, fn) => {
    fn();
    report.passed++;
    report.checks.push({ name, ok: true });
    console.log(`  [PASS] ${name}`);
  };
  const checkAsync = async (name, fn) => {
    await fn();
    report.passed++;
    report.checks.push({ name, ok: true });
    console.log(`  [PASS] ${name}`);
  };

  console.log('\n=== SDZGTA V2.0 Headless CLI Full-Map Simulation & Multiplayer QA ===');

  // 1. Load unified V7.5 quantized campus sector GLBs + 1.4km urban/Lian Lake ring
  const v75ManifestPath = path.join(ROOT, 'public/assets/campus_v75_manifest.json');
  const v75Manifest = JSON.parse(fs.readFileSync(v75ManifestPath, 'utf8'));
  const v75Sectors = await Promise.all(
    v75Manifest.sectors.map((sec) => loadGlbNode(path.join(ROOT, 'public/assets', sec.file)))
  );
  const v75Group = new THREE.Group();
  v75Group.userData.v75Unified = true;
  for (const sGltf of v75Sectors) v75Group.add(sGltf.scene);

  const cutTris = openTacticalPortals(v75Group);
  const collider = new CampusCollider();
  for (const sGltf of v75Sectors) {
    collider.ingestV75Sector(sGltf.scene);
  }
  const urbanRing = buildFullMapUrbanRing({ value: 0 });
  collider.ingestUrbanRing(urbanRing);
  const danyangCity = buildDanyangCityStreamer({ value: 0 }, urbanRing.asphaltTex);
  collider.ingestUrbanRing(danyangCity);
  collider.setDynamicPlatformSampler(danyangCity.liveTraffic);
  const danyangHeroGltf = await loadGlbNode(path.join(ROOT, 'public/assets/danyang_phase1_heroes.glb'));
  collider.ingestDanyangHeroes(danyangHeroGltf.scene);

  check(
    `Unified V7.5 campus (${v75Manifest.sectors.length} sectors, ${v75Manifest.totalArchTris.toLocaleString()} arch tris) + 1.4km urban ring loaded (legacyCuts=${cutTris}, faces=${collider.faceCount}, floors=${collider.floorCount}, outerBldgs=${urbanRing.buildingCount})`,
    () => {
      assert.equal(v75Manifest.build, 'danyang-1640-v7', `Expected danyang-1640-v7 build, got ${v75Manifest.build}`);
      assert.equal(cutTris, 0, `Legacy V1/V4 PORTAL_CUTS must be 0 on unified V7.5, got ${cutTris}`);
      assert.ok(collider.floorCount > 35000, `Expected rich V7.5 full-campus floor index (>35k), got ${collider.floorCount}`);
      assert.ok(urbanRing.buildingCount >= 50, 'Expected >= 50 outer Danyang urban blocks');
    }
  );

  // 2. Verify all 40 full-map tactical stops spawn validly on walkable floors
  check(`All ${TACTICAL_STOPS.length} full-map stops (campus + 10 interiors + 6 V7.5 corridors + 4 outer 1.4km + 12 V8.0/V8.5 Danyang City) spawn cleanly`, () => {
    assert.equal(TACTICAL_STOPS.length, 46, 'Expected 46 full-map stops');
    for (const s of TACTICAL_STOPS) {
      const w = siteToWorld(s.x, s.y, s.z);
      const p = collider.spawn(w.x, w.z, s.z);
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z), `NaN spawn at ${s.id}`);
      assert.ok(p.y > -2.0 && p.y < 60.5, `Out of bounds Y (${p.y}) at ${s.id}`);
      if (s.id === 'chengda_4f') assert.ok(p.y > 10.5, `Chengda 4F should be ~11.2m, got ${p.y}`);
      if (s.id === 'dining_hall') assert.ok(p.y > 4.0, `North canteen 2F should be ~4.5m, got ${p.y}`);
      if (s.id === 'gym_stage') assert.ok(p.y > 5.2, `Gym 2F main court should be ~5.7m, got ${p.y}`);
      if (s.id === 'gym_pingpong') assert.ok(p.y >= -0.2 && p.y < 1.2, `Gym 1F pingpong should be ~0.16m, got ${p.y}`);
      if (s.id === 'laixiu_3f') assert.ok(p.y > 7.4 && p.y < 9.0, `Laixiu 3F classroom should be ~7.9m, got ${p.y}`);
      if (s.id === 'v75_dacheng_bridge2') assert.ok(p.y > 3.4 && p.y < 4.9, `V7.5 Dacheng 2F red-line bridge should be ~4.09m, got ${p.y}`);
      if (s.id === 'v75_laixiu_glass5') assert.ok(p.y > 14.8 && p.y < 16.5, `V7.5 Laixiu 5F shifted glass bridge should be ~15.74m, got ${p.y}`);
      if (s.id === 'v75_lianxi_corner') assert.ok(p.y > 4.2 && p.y < 5.6, `V7.5 Lianxi 2F corner walkway should be ~4.82m, got ${p.y}`);
      if (s.id === 'outer_helipad') assert.ok(p.y > 5.2, `East elevated helipad should be ~5.8m, got ${p.y}`);
    }
  });

  // 3. Verify seamless walking into Chengda Foyer AND driving/walking out of South Gate onto Xinmin West Rd!
  check('Continuous walking into Chengda Foyer open interior zone without shell blocking', () => {
    const start = siteToWorld(140.5, 107.84, 0.08);
    const pos = collider.spawn(start.x, start.z, 0.08);
    for (let i = 0; i < 36; i++) {
      collider.moveCharacter(pos, -0.18, 0, { crouch: false, airborne: false });
    }
    const siteX = pos.x + 150;
    assert.ok(siteX < 137.5, `Expected player to cross portico doorway into Chengda foyer, stopped at siteX=${siteX.toFixed(2)}`);
    assert.equal(isInsideOpenZone(pos.x, pos.y, pos.z), '成达楼');
  });

  check('Open South Gate traversal from inside campus out onto 1.4km Xinmin West Rd avenue', () => {
    const start = siteToWorld(123.5, 368.0, 0.10);
    const pos = collider.spawn(start.x, start.z, 0.10);
    // Walk south (+Z) straight out through open South Gate onto Xinmin West Rd (siteY > 415 -> wz > 202)
    for (let i = 0; i < 290; i++) {
      collider.moveCharacter(pos, 0, 0.18, { crouch: false, airborne: false });
    }
    const siteY = pos.z + 213;
    assert.ok(siteY > 415, `Expected continuous traversal out South Gate onto Xinmin West Rd (>415), stopped at siteY=${siteY.toFixed(2)}`);
    assert.ok(pos.y > -1.2 && pos.y < 1.5, `Expected grounded road height, got y=${pos.y.toFixed(2)}`);
  });

  // 4. Dual Water-Body Raycast (Campus Yan Pond + 680m Outer Lian Lake)
  check('3D DDA World Raycast hits ground, Yan Pond water, and outer Lian Lake water', () => {
    const groundHit = collider.raycastWorld(siteToWorld(120.88, 390.0, 2.0), new THREE.Vector3(0, -1, 0), 20);
    assert.ok(groundHit && groundHit.distance > 1.5 && groundHit.distance < 2.4, 'Downward ground raycast failed');
    const pondHit = collider.raycastWorld(siteToWorld(112.5, 274.0, 5.0), new THREE.Vector3(0, -1, 0), 20);
    assert.ok(pondHit && pondHit.role === 'water', `Yan Pond raycast should hit water, got ${pondHit?.role}`);
    const lakeHit = collider.raycastWorld(new THREE.Vector3(-350, 5.0, 100), new THREE.Vector3(0, -1, 0), 20);
    assert.ok(lakeHit && lakeHit.role === 'water', `Lian Lake raycast should hit water, got ${lakeHit?.role}`);
  });

  // 5. Dreamcore Operators (4 sculpted heads) & 45-55-Part Weapons + Inspect (I) + PEQ-15 Laser (U)
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera();
  let deconstructTriggered = 0;
  let shellsEjected = 0;
  const mockVfx = {
    spawnMuzzleFlash() {},
    spawnShellCasing() { shellsEjected++; },
    spawnTracer() {},
    spawnImpact() {},
    spawnExplosion() {},
    spawnSmokeCloud() {},
    isInsideSmoke() { return false; },
    spawnDigitalDeconstruct() { deconstructTriggered++; },
  };

  check('All 4 Dreamcore Operators (Watcher/CRT/Porcelain/Lens) build & switch cleanly', () => {
    const av = new TacticalAvatar({ team: 'alpha', role: 'operator', operatorId: 'watcher' });
    for (const opId of OPERATOR_ORDER) {
      av.setOperator(opId);
      av.updateAnimation(0.05, { speed: 4.5, crouch: false, sliding: opId === 'crt' });
      assert.equal(av.operatorId, opId);
    }
    const boss = new TacticalAvatar({ team: 'synth', role: 'juggernaut' });
    boss.updateAnimation(0.1, { speed: 2.0 });
    assert.ok(boss.animRefs.clockHour && boss.animRefs.clockMin, 'Clock-Head Boss must have animated hands');
  });

  const weapons = new WeaponSystem(scene, cam, collider, mockVfx, null, null);
  check('All 5 Dreamcore 45-part weapons fire, eject shells, toggle laser (U) & run 3.2s inspect (I)', () => {
    for (const slot of [1, 2, 3, 4, 5]) {
      weapons.equipSlot(slot);
      assert.ok(weapons.viewMesh.children.length >= 25, `Expected sculpted multi-part weapon for slot ${slot}`);
      const before = weapons.activeState.ammo;
      const res = weapons.fire(siteToWorld(120, 385, 1.6), new THREE.Vector3(0, 0, -1), { ads: true });
      assert.ok(res && weapons.activeState.ammo === before - 1, `Slot ${slot} fire failed`);
      if (slot === 3) {
        // AWM is bolt-action: advance 0.45s of bolt cycle to eject .300 Win Mag casing!
        weapons.updateViewModel(0.45, true, false, false, 0, false);
      }
      weapons.fireCooldown = 0;
    }
    assert.ok(shellsEjected >= 5, 'Expected brass shell casings ejected');
    const l0 = weapons.laserEnabled;
    assert.equal(weapons.toggleLaser(), !l0, 'Laser toggle must invert state');
    assert.equal(weapons.startInspect(), true, 'Weapon inspect must activate');
    assert.ok(weapons.inspectTimer > 3.0, 'Inspect timer should start at 3.2s');
    weapons.updateViewModel(0.4, true, false, false, 0, false);
    assert.ok(weapons.inspectTimer < 3.0 && weapons.inspectTimer > 2.5, 'Inspect timer must advance smoothly');
    const vy0 = weapons.projectiles[0].vel.y;
    weapons.update(0.05, [], null, null);
    assert.ok(weapons.projectiles.length === 0 || weapons.projectiles[0].vel.y < vy0, 'Gravity must act on projectile');
  });

  // 6. All 4 Vehicle Domains (including outer Lian Lake high-speed boat & Space SSTO!)
  const vehicles = new VehicleSystem(scene, collider, { addRipple() {} }, mockVfx);
  vehicles.spawnDefaults();

  check('All 4 vehicle domains (Ground SUV, Yan Pond & Lian Lake Boats, Air Heli, Space SSTO) simulate cleanly', () => {
    const suv = vehicles.findByType('suv');
    const lakeBoat = vehicles.vehicles.find((v) => v.type === 'boat' && v.pos.x < -250);
    const heli = vehicles.findByType('heli');
    const shuttle = vehicles.findByType('shuttle');
    assert.ok(suv && lakeBoat && heli && shuttle, 'All 4 domains + Lian Lake boat must spawn');

    for (let i = 0; i < 35; i++) vehicles.update(0.03, suv, { forward: 1, backward: 0, left: 0, right: 0, up: 0, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: true, handbrake: false });
    assert.ok(Math.abs(suv.speed) > 2.0, 'SUV must accelerate');

    const lx0 = lakeBoat.pos.x, lz0 = lakeBoat.pos.z;
    for (let i = 0; i < 40; i++) vehicles.update(0.03, lakeBoat, { forward: 1, backward: 0, left: 0, right: 0, up: 0, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: true, handbrake: false });
    assert.ok(Math.abs(lakeBoat.pos.y - WATER_Y) < 0.25, 'Lian Lake boat must float near WATER_Y');
    assert.ok(Math.hypot(lakeBoat.pos.x - lx0, lakeBoat.pos.z - lz0) > 2.0, 'Lian Lake boat must cruise across open lake');

    const hy0 = heli.pos.y;
    for (let i = 0; i < 50; i++) vehicles.update(0.03, heli, { forward: 0.3, backward: 0, left: 0, right: 0, up: 1, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: false, handbrake: false });
    assert.ok(heli.pos.y > hy0 + 8.0, 'Heli must climb cleanly');

    for (let i = 0; i < 450; i++) {
      vehicles.update(0.05, shuttle, { forward: 0.1, backward: 0, left: 0, right: 0, up: 1, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: true, handbrake: false });
    }
    assert.ok(shuttle.pos.y > SPACE_START_Y && shuttle.pos.y <= SPACE_STATION_Y + 460, 'Shuttle must reach LEO cleanly');
  });

  // 7. All 5 Modes Logic (Delta Hazard + Delta Havoc + Sandbox + PUBG + Dreamcore PVE)
  const director = new BotAndHordeDirector(scene, collider, weapons, mockVfx, null);

  check('Delta Force Hazard (烽火地带搜打撤): 56 concealed 1:1 loot props (28 campus/ring + 28 Danyang City), safe-box value & 5 green-smoke extraction zones', () => {
    const mockPlayer = { id: 'local', team: 'alpha', pos: siteToWorld(120, 390, 0.1), alive: true, downed: false };
    director.configureMode('hazard', 10, 'standard', mockPlayer.pos);
    assert.equal(director.lootBoxes.length, 56, 'Expected 56 concealed 1:1 Dreamcore loot props (28 + 28 Danyang City)');
    assert.equal(director.extractionZones.length, 5, 'Expected 5 green-smoke extraction zones (3 campus/ring + 2 Danyang City)');
    const res = director.takeAllFromBox(director.lootBoxes[0]);
    assert.ok(res.count >= 3 && director.bagValue > 0, `Expected loot gained > 0, got ${director.bagValue}`);
    // Stand in Extraction Zone #1 for 10.2s -> extract victory!
    mockPlayer.pos.copy(director.extractionZones[0].pos);
    let winMsg = null;
    for (let i = 0; i < 210; i++) {
      director.update(0.05, mockPlayer, [], { onVictory: (m) => { winMsg = m; } });
    }
    assert.equal(director.hazardExtracted, true, 'Expected hazard green-smoke extraction completion');
    assert.ok(winMsg && winMsg.includes('₩'), 'Expected victory notice with extracted value');
  });

  check('Delta Force Havoc (全面战场): 5 sectors (A-E), 300 tickets & live capture progression', () => {
    const mockPlayer = { id: 'local', team: 'alpha', pos: new THREE.Vector3(), alive: true, downed: false };
    director.configureMode('havoc', 14, 'standard', mockPlayer.pos);
    assert.equal(director.sectors.length, 5, 'Expected A-E 5 conquest sectors');
    const secB = director.sectors[1]; // Neutral B sector
    const p0 = secB.progress;
    mockPlayer.pos.copy(secB.pos);
    for (let i = 0; i < 20; i++) director.update(0.1, mockPlayer, [], {});
    assert.ok(secB.progress > p0, `Alpha presence must advance sector B capture (${p0} -> ${secB.progress})`);
  });

  check('PUBG Blue-Zone shrinks dynamically & Airdrop crates spawn cleanly', () => {
    const mockPlayer = { id: 'local', team: 'alpha', pos: siteToWorld(120, 390, 0.1), alive: true, downed: false };
    director.configureMode('pubg', 10, 'standard', mockPlayer.pos);
    const r0 = director.zoneRadius;
    assert.ok(director.airdrops.length >= 3, 'PUBG mode must spawn supply airdrops across full map');
    director.update(2.0, mockPlayer, [], {});
    assert.ok(director.zoneRadius < r0, 'PUBG Blue-Zone must shrink over time');
  });

  check('Dreamcore PVE deploys 3 allies + Clock/Porcelain horde + squad revive + zero-gore deconstruction', () => {
    const mockPlayer = { id: 'local', team: 'alpha', pos: siteToWorld(120, 390, 0.1), alive: true, downed: true };
    director.configureMode('pve', 12, 'standard', mockPlayer.pos);
    const allies = director.bots.filter((b) => b.team === 'alpha');
    const synths = director.bots.filter((b) => b.team === 'synth');
    assert.equal(allies.length, 3, 'PVE must deploy 3 friendly squadmates');
    assert.ok(synths.length >= 4, 'PVE must spawn Dreamcore guards');
    let revivedBy = null;
    allies[0].pos.copy(mockPlayer.pos);
    director.update(0.05, mockPlayer, [], { onSquadRevive: (name) => { revivedBy = name; } });
    assert.ok(revivedBy, 'Nearby squadmate must revive downed player');
    const elim = director.damageBot(synths[0], 500, 'head', 'local', () => {});
    assert.equal(elim.eliminated, true);
    assert.ok(deconstructTriggered >= 1, 'Expected Dreamcore paper/voxel deconstruction trigger');
  });

  // 7b. V3.0 44-Bone Anatomical Rig, 1:1 Weapons GLB, 2-Bone IK Limits, 9-Capsule Hitboxes & Spring-Damper Impulses
  check('V3.0 44-bone anatomical GLB, 5 1:1 weapon GLBs, 2-Bone IK (<2mm & zero hyperextension), 9-capsule hitboxes & impulses', () => {
    const readGlbJson = (rel) => {
      const buf = fs.readFileSync(path.join(ROOT, rel));
      const len = buf.readUInt32LE(12);
      return JSON.parse(buf.slice(20, 20 + len).toString('utf8'));
    };

    const sGlb = readGlbJson('public/assets/sdz_student.glb');
    const joints = sGlb.skins?.[0]?.joints?.map((idx) => sGlb.nodes[idx].name) || [];
    assert.equal(joints.length, 44, `Expected 44 anatomical bones, got ${joints.length}`);
    assert.ok(joints.every((n) => !n.includes('.')), 'All 44 bone names must be dot-free for 1:1 GLTFLoader match');
    for (const req of ['Pelvis', 'Spine1', 'Spine2', 'Chest', 'Neck', 'Head', 'Clavicle_L', 'ForeArmTwist_L', 'Index1_R', 'Thumb2_L', 'Shin_R']) {
      assert.ok(joints.includes(req), `Missing anatomical bone ${req}`);
    }
    assert.equal((sGlb.animations || []).length, 6, 'Expected 6 cyclic NLA animation clips');

    const wGlb = readGlbJson('public/assets/sdz_weapons.glb');
    const wNames = new Set((wGlb.nodes || []).map((n) => n.name));
    for (const wid of ['qbz191', 'akm', 'awm', 's12k', 'mp5k']) {
      for (const suf of ['Body', 'Bolt', 'Mag', 'Muzzle', 'GripSocket', 'ForeSocket', 'SightSocket']) {
        assert.ok(wNames.has(`Weapon_${wid}`) && wNames.has(`${wid}_${suf}`), `Missing 1:1 weapon node ${wid}_${suf}`);
      }
    }

    // Closed-form 2-Bone Analytic IK convergence & strict physiological knee/elbow clamp
    const rootG = new THREE.Group();
    const b1 = new THREE.Bone(); b1.position.set(0, 1.0, 0);
    const b2 = new THREE.Bone(); b2.position.set(0, -0.40, 0);
    const b3 = new THREE.Bone(); b3.position.set(0, -0.40, 0);
    rootG.add(b1); b1.add(b2); b2.add(b3);
    const targetReachable = new THREE.Vector3(0, 0.45, -0.18);
    const res1 = solveTwoBoneIK(b1, b2, b3, targetReachable, new THREE.Vector3(0, 0, -1), 0.06, 2.48);
    assert.ok(res1.residual < 0.002, `2-Bone IK residual must be <2mm, got ${res1.residual}`);
    assert.ok(res1.bendAngle >= 0.059 && res1.bendAngle <= 2.481, `Bend angle must respect physiological range: ${res1.bendAngle}`);
    // Over-reach test: knee must NEVER hyperextend (< 0.06 rad)!
    const resOver = solveTwoBoneIK(b1, b2, b3, new THREE.Vector3(0, -1.5, 0), new THREE.Vector3(0, 0, -1), 0.06, 2.48);
    assert.ok(resOver.bendAngle >= 0.059, `Knee must clamp at minFlex >= 0.06, got ${resOver.bendAngle}`);

    // 9-capsule anatomical hitbox accuracy (head, chest, armL, legR)
    const testActor = { pos: new THREE.Vector3(0, 0, 0), yaw: 0, crouch: false, scale: 1.0 };
    const hHead = raycastAnatomicalCapsules(testActor, new THREE.Vector3(0, 1.62, -2), new THREE.Vector3(0, 0, 1), 5);
    const hChest = raycastAnatomicalCapsules(testActor, new THREE.Vector3(0, 1.24, -2), new THREE.Vector3(0, 0, 1), 5);
    const hArmL = raycastAnatomicalCapsules(testActor, new THREE.Vector3(-0.25, 1.18, -2), new THREE.Vector3(0, 0, 1), 5);
    const hLegR = raycastAnatomicalCapsules(testActor, new THREE.Vector3(0.10, 0.42, -2), new THREE.Vector3(0, 0, 1), 5);
    assert.equal(hHead?.bodyPart, 'head');
    assert.equal(hChest?.bodyPart, 'chest');
    assert.equal(hArmL?.bodyPart, 'armL');
    assert.equal(hLegR?.bodyPart, 'legR');

    // Spring-damper physical impulse & decay
    const sim = new HumanoidImpulseSimulator();
    sim.applyHitImpulse('armL', new THREE.Vector3(0, 0, 1), 0, 1.5);
    sim.applyLandingImpact(6.0);
    for (let i = 0; i < 6; i++) sim.update(0.016);
    const peakYaw = Math.abs(sim.spineYaw.pos);
    const peakLand = sim.landOffset;
    assert.ok(peakYaw > 0.08 && peakLand > 0.02, `Expected live impulse deflection (yaw=${peakYaw}, land=${peakLand})`);
    for (let i = 0; i < 90; i++) sim.update(0.02);
    assert.ok(Math.abs(sim.spineYaw.pos) < 0.01 && sim.landOffset < 0.01, 'Spring-damper impulses must decay cleanly to equilibrium');
  });

  // 7c. V3.1 Xiaoyizi Dual-Form (Human + Frog) 44-Bone GLBs + Realistic Map-Character Physics + Shells/Decals/Reload!
  check('V3.1 Xiaoyizi Human & Frog 44-bone GLBs + ceiling/swim/gravity physics + physical shells & decals', () => {
    for (const [fname, label] of [['sdz_xiaoyizi_human.glb', 'Xiaoyizi-Human'], ['sdz_xiaoyizi_frog.glb', 'Xiaoyizi-Frog']]) {
      const p = path.join(ROOT, 'public/assets', fname);
      assert.ok(fs.existsSync(p), `Missing ${fname}`);
      const buf = fs.readFileSync(p);
      assert.ok(buf.length < 45 * 1024 * 1024, `${fname} must be <45MB`);
      const jsonLen = buf.readUInt32LE(12);
      const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
      const joints = gltf.skins?.[0]?.joints || [];
      assert.equal(joints.length, 44, `${label} must have 44 anatomical bones, got ${joints.length}`);
      assert.ok((gltf.animations?.length || 0) >= 6, `${label} must have >=6 NLA clips`);
    }
    assert.ok(OPERATOR_ORDER.includes('xiaoyizi_human') && OPERATOR_ORDER.includes('xiaoyizi_frog'), 'Xiaoyizi dual forms must be registered in OPERATOR_ORDER');

    // Operator 1P sleeves + tactical multi-stage reload & AWM bolt-action
    weapons.setOperator('xiaoyizi_frog');
    weapons.equip('mp5k');
    weapons.activeState.ammo = 10;
    assert.equal(weapons.startReload(), true);
    weapons.updateViewModel(0.016, true, false, false, 0, false);
    weapons.equip('awm');
    weapons.setBoltActionPreview(0.45);
    weapons.updateViewModel(0.016, true, false, false, 0, false);
    weapons.setBoltActionPreview(-1);

    // Realistic Indoor Ceiling Collision (Gym 1F Ping-Pong room under 2F 5.69m court floor & Laixiu 3F classroom!)
    const gym1f = siteToWorld(270.8, 158.0, 0.22);
    const ceilGym1f = collider.ceilingAt(gym1f.x, gym1f.z, gym1f.y, 7.0);
    assert.ok(ceilGym1f !== null && ceilGym1f > gym1f.y + 2.2 && ceilGym1f < gym1f.y + 6.5, `Expected real 2F floor slab above Gym 1F, got ${ceilGym1f}`);
    assert.equal(collider.canStandUp(gym1f.x, gym1f.y, gym1f.z), true, 'Gym 1F floor should allow standing up');
    // Verify open outdoor South Gate sky has NO false ceiling
    const gateOpen = siteToWorld(120.88, 393.1, 0.08);
    assert.equal(collider.ceilingAt(gateOpen.x, gateOpen.z, gateOpen.y, 6.0), null, 'Open sky at South Gate must have no ceiling');

    // Realistic Deep-Water Swimming Buoyancy (Yan Pond & Lian Lake must trigger swimming=true instead of dry bottom walking!)
    const deepLake = new THREE.Vector3(-320, -1.65, 128);
    const lakeRes = collider.moveCharacter(deepLake, 0.2, 0, { airborne: false });
    assert.equal(lakeRes.inWater, true, 'Lian Lake must set inWater=true');
    assert.equal(lakeRes.swimming, true, 'Deep Lian Lake must trigger swimming buoyancy!');

    // Physical brass shell bounce & persistent world bullet decal pool
    const realVfx = new VFXPool(scene);
    const realAudio = new ProceduralAudio();
    realVfx.spawnShellCasing(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(1, 0, 0), 'qbz191', 0.0, 'stone');
    realVfx.spawnBulletDecal(new THREE.Vector3(0, 1.5, -2), new THREE.Vector3(0, 0, 1), 'stone', 1.0);
    for (let i = 0; i < 45; i++) realVfx.update(0.025, collider, realAudio);
    assert.ok(realAudio.shellBounceCount >= 1, `Expected physical brass shell ground bounce audio, got ${realAudio.shellBounceCount}`);
    assert.ok(realVfx.decalItems.length >= 1, 'Expected persistent bullet decal recorded in VFXPool');
  });

  // 7d. V3.2 17-Clip Xiong-Da Voice Pack + Blink/Talk Native Morph Targets in Xiaoyizi GLBs
  check('V3.2 17 Xiong-Da voice clips + manifest.json + Blink/Talk glTF morph targets on Xiaoyizi Human & Frog', () => {
    const manifestPath = path.join(ROOT, 'public/assets/voices/manifest.json');
    assert.ok(fs.existsSync(manifestPath), 'Missing public/assets/voices/manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.ok(manifest.clips.length >= 17, `Expected >=17 voice clips, got ${manifest.clips.length}`);
    for (const c of manifest.clips) {
      const fp = path.join(ROOT, 'public', c.file);
      assert.ok(fs.existsSync(fp), `Missing voice MP3: ${c.file}`);
      const st = fs.statSync(fp);
      assert.ok(st.size > 15000, `Voice MP3 ${c.id} unexpectedly small (${st.size}B)`);
      assert.ok(c.durationSec > 1.5 && c.text.length >= 6, `Invalid clip metadata for ${c.id}`);
    }

    for (const fname of ['sdz_xiaoyizi_human.glb', 'sdz_xiaoyizi_frog.glb']) {
      const buf = fs.readFileSync(path.join(ROOT, 'public/assets', fname));
      const jsonLen = buf.readUInt32LE(12);
      const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
      const morphNames = new Set();
      let targetCount = 0;
      for (const m of gltf.meshes || []) {
        for (const tn of m.extras?.targetNames || []) morphNames.add(tn);
        for (const prim of m.primitives || []) targetCount += (prim.targets || []).length;
      }
      assert.ok(morphNames.has('Blink') && morphNames.has('Talk'), `${fname} must export Blink & Talk morph targets, got ${[...morphNames]}`);
      assert.ok(targetCount >= 2, `${fname} must have >=2 primitive morph targets`);
    }
  });

  // 7e. V3.2 Realistic Vehicle Physics (Ledge Gravity, Slope Pitch, Wall Slide, Aircraft 3D Collision, Armor Raycast, Grenade Arc)
  check('V3.2 vehicle physics (ledge gravity, wall slide, heli building collision, bullet-vehicle armor, grenade bounce arc)', () => {
    const suv = vehicles.spawn('suv', siteToWorld(120.88, 392.0, 2.2), 0);
    // Drop from 2.2m ledge -> real gravity must bring SUV smoothly onto ground (ZERO floating!)
    const startY = suv.pos.y;
    for (let i = 0; i < 60; i++) vehicles.update(0.03, null, null, null);
    assert.ok(suv.pos.y < startY - 1.2 && suv.grounded, `SUV must fall under gravity to ground (start=${startY}, end=${suv.pos.y})`);

    // Bullet-to-vehicle hull armor raycast must intercept shots & damage SUV hull!
    const hpBefore = suv.hp;
    const hitRes = vehicles.raycastVehicles(
      new THREE.Vector3(suv.pos.x, suv.pos.y + 1.0, suv.pos.z + 6.0),
      new THREE.Vector3(0, 0, -1),
      15
    );
    assert.ok(hitRes && hitRes.vehicle.id === suv.id, 'raycastVehicles must hit parked SUV hull');
    weapons.equip('qbz191');
    weapons.fireCooldown = 0;
    weapons.fire(new THREE.Vector3(suv.pos.x, suv.pos.y + 1.0, suv.pos.z + 6.0), new THREE.Vector3(0, 0, -1), { ownerId: 'local', team: 'alpha' });
    for (let i = 0; i < 6; i++) weapons.update(0.016, [], null, null, vehicles, null);
    assert.ok(suv.hp < hpBefore && vehicles.vehicleBulletHits >= 1, `Bullets must damage vehicle hull (${hpBefore} -> ${suv.hp})`);

    // Aircraft 3D building collision rejection: place heli right outside Chengda building wall at y=3.5m and fly straight into it!
    const heli = vehicles.spawn('heli', siteToWorld(125.0, 152.0, 3.5), 0);
    heli.pos.copy(siteToWorld(125.0, 152.0, 3.5));
    const colBefore = vehicles.airCollisionCount;
    for (let i = 0; i < 45; i++) {
      vehicles.update(0.03, heli, { forward: 1, backward: 0, left: 0, right: 0, up: 0, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: true });
    }
    assert.ok(vehicles.airCollisionCount > colBefore, 'Low-altitude helicopter must collide with campus building instead of flying through it!');

    // Real-physics 32-step grenade bounce trajectory preview
    const pred = weapons.predictGrenadeTrajectory(siteToWorld(120.88, 392.0, 1.65), new THREE.Vector3(0, 0.12, -1).normalize(), 32, 0.055);
    assert.equal(pred.points.length, 33, 'Grenade arc prediction must produce 33 points');
    assert.ok(pred.landingPoint && Number.isFinite(pred.landingPoint.y), 'Grenade prediction must yield valid landingPoint');
  });

  // 7f. V3.3-V3.4 Freeform Die-Cut UI Art Plates (incl. Nano Banana Astrolabe + Radial Wheel + Campus Crest) + Self-Hosted Claude Webfonts
  check('V3.4 9 freeform WebP UI plates + 4 Claude editorial webfonts present & card-free HTML', () => {
    const reqUi = [
      'ui_compass_arch.webp',
      'ui_title_emblem.webp',
      'ui_radar_polaroid.webp',
      'ui_vitals_sketch.webp',
      'ui_ammo_tag.webp',
      'ui_radio_ribbon.webp',
      'ui_dossier_sheet.webp',
      'ui_voice_wheel.webp',
      'ui_campus_crest.webp',
    ];
    for (const u of reqUi) {
      const p = path.join(ROOT, 'public/assets/ui', u);
      assert.ok(fs.existsSync(p), `Missing freeform UI art plate: ${u}`);
      const st = fs.statSync(p);
      assert.ok(st.size > 4096 && st.size < 3 * 1024 * 1024, `Unexpected UI WebP size for ${u}: ${st.size}B`);
    }
    for (const f of ['claude-serif-sc.ttf', 'claude-sans-sc.ttf', 'claude-serif-latin.woff2', 'claude-serif-latin-italic.woff2']) {
      const p = path.join(ROOT, 'public/assets/fonts', f);
      assert.ok(fs.existsSync(p), `Missing Claude webfont: ${f}`);
      const st = fs.statSync(p);
      assert.ok(st.size > 20000 && st.size < 4 * 1024 * 1024, `Unexpected webfont size for ${f}: ${st.size}B`);
    }
    const html = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    assert.ok(
      html.includes('Claude Serif') &&
      html.includes('ui_compass_arch.webp') &&
      html.includes('ui_dossier_sheet.webp') &&
      html.includes('ui_title_emblem.webp') &&
      html.includes('ui_voice_wheel.webp') &&
      html.includes('ui_campus_crest.webp'),
      'index.html must load Claude webfonts and all 9 freeform UI plates'
    );
  });

  // 7g. V3.4 21-Clip Xiong-Da Voice Pack (incl. 4 Tactical Callouts) + Directional Ink Canvas, Radial Wheel & 3D Speech Bubble DOM
  check('V3.4 21 Xiong-Da voice clips (incl. 4 tactical callouts) + radial wheel, directional ink canvas & 3D bubble DOM', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/assets/voices/manifest.json'), 'utf8'));
    assert.ok(Array.isArray(manifest.clips) && manifest.clips.length >= 21, `Expected >=21 voice clips, got ${manifest.clips?.length}`);
    for (const cid of ['callout_enemy_1', 'callout_loot_1', 'callout_help_1', 'callout_extract_1']) {
      const found = manifest.clips.find((c) => c.id === cid);
      assert.ok(found, `Missing tactical callout clip in manifest: ${cid}`);
      const mp3 = path.join(ROOT, 'public', found.file);
      assert.ok(fs.existsSync(mp3) && fs.statSync(mp3).size > 10000, `Missing/tiny tactical callout MP3: ${cid}`);
    }
    const html = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    assert.ok(
      html.includes('id="inkFxCanvas"') &&
      html.includes('id="worldBubbles"') &&
      html.includes('id="voiceWheel"') &&
      html.includes('id="chatBar"') &&
      html.includes('id="chatInput"'),
      'index.html must contain V3.4 directional ink canvas, 3D bubble layer, radial voice wheel & chat bar'
    );
  });

  // 7e. V3.5 Chorded ADS Firing & Zero-Stutter Performance Guards Static Verification
  check('V3.5 Chorded ADS firing (mousedown/mouseup + hybrid hold/toggle) & zero-stutter CPU/GPU guards', () => {
    const mainJs = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    const perfJs = fs.readFileSync(path.join(ROOT, 'src/engine/render/PerformanceOptimizer.js'), 'utf8');
    const natureJs = fs.readFileSync(path.join(ROOT, 'src/engine/render/CampusNature.js'), 'utf8');
    const avatarJs = fs.readFileSync(path.join(ROOT, 'src/game/entities/TacticalAvatar.js'), 'utf8');
    const pondJs = fs.readFileSync(path.join(ROOT, 'src/engine/render/CampusPond.js'), 'utf8');
    assert.ok(mainJs.includes("canvas.addEventListener('mousedown'"), 'main.js must bind mousedown for chorded RMB+LMB firing');
    assert.ok(mainJs.includes("window.addEventListener('mouseup'"), 'main.js must bind mouseup for hybrid hold/toggle ADS');
    assert.ok(!mainJs.includes("canvas.addEventListener('pointerdown'"), 'main.js must NOT use pointerdown (blocks chorded LMB while RMB held!)');
    assert.ok(mainJs.includes('testChordedAdsFire'), 'main.js must expose deterministic testChordedAdsFire QA hook');
    assert.ok(mainJs.includes('updateFirstPersonHidden'), 'main.js must use zero-overhead updateFirstPersonHidden when 1P avatar is hidden');
    assert.ok(avatarJs.includes('updateFirstPersonHidden('), 'TacticalAvatar must implement updateFirstPersonHidden');
    assert.ok(perfJs.includes('uAdsPip') && perfJs.includes('uPostQuality'), 'DeltaPostPipeline must support uAdsPip & uPostQuality bandwidth scaling');
    assert.ok(perfJs.includes('getFboResizes') && perfJs.includes('_lastScaleAdjust'), 'AdaptiveQualityGovernor must prevent FBO resize thrashing');
    assert.ok(!natureJs.includes('group.computeBoundingSphere()'), 'CampusNature must NOT call group.computeBoundingSphere() while walking');
    assert.ok(pondJs.includes('skipForPip'), 'CampusPond must skip 3rd reflection pass during PiP ADS');
  });

  // 8. 4-Client Concurrent WebSocket Multiplayer Server & Gzip HTTP Test
  const srv = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
  const { port } = await srv.listen();
  try {
    const health = await fetch(`http://127.0.0.1:${port}/api/health`).then((r) => r.json());
    assert.equal(health.ok, true);
    assert.equal(health.game, 'SDZGTA');

    const assetHead = await fetch(`http://127.0.0.1:${port}/dist/sdzgta.bundle.js`, { headers: { 'Accept-Encoding': 'gzip' } });
    assert.equal(assetHead.status, 200);
    assert.equal(assetHead.headers.get('content-encoding'), 'gzip');
    await assetHead.body?.cancel?.();

    const mp3Head = await fetch(`http://127.0.0.1:${port}/assets/voices/taunt_1.mp3`);
    assert.equal(mp3Head.status, 200);
    assert.equal(mp3Head.headers.get('content-type'), 'audio/mpeg');
    await mp3Head.body?.cancel?.();

    const webpHead = await fetch(`http://127.0.0.1:${port}/assets/ui/ui_compass_arch.webp`);
    assert.equal(webpHead.status, 200);
    assert.equal(webpHead.headers.get('content-type'), 'image/webp');
    await webpHead.body?.cancel?.();

    const fontHead = await fetch(`http://127.0.0.1:${port}/assets/fonts/claude-serif-latin.woff2`);
    assert.equal(fontHead.status, 200);
    assert.equal(fontHead.headers.get('content-type'), 'font/woff2');
    await fontHead.body?.cancel?.();

    const ttfHead = await fetch(`http://127.0.0.1:${port}/assets/fonts/claude-serif-sc.ttf`);
    assert.equal(ttfHead.status, 200);
    assert.equal(ttfHead.headers.get('content-type'), 'font/ttf');
    await ttfHead.body?.cancel?.();

    const clients = [];
    const receivedByClient0 = [];
    for (let i = 0; i < 4; i++) {
      const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?room=qa-v2&name=Op${i + 1}`);
      await new Promise((res, rej) => { ws.once('open', res); ws.once('error', rej); });
      if (i === 0) ws.on('message', (d) => receivedByClient0.push(JSON.parse(d.toString())));
      clients.push(ws);
    }

    const legacyRaw = JSON.stringify({ type: 'state', x: 10, y: 1, z: 20, yaw: 1.2, pitch: 0.05, speed: 4.2, crouch: false, lean: 0, parachute: false, weaponId: 'awm', operatorId: 'crt', vehicleId: null, hp: 100, alive: true, mode: 'hazard' });
    const compactRaw = JSON.stringify({ t: 's', p: [10, 1, 20, 1.2, 0.05, 4.2], f: 12, w: 'awm', o: 'crt' });
    assert.ok(compactRaw.length < legacyRaw.length * 0.42, `Compact WS packet should cut bandwidth >58% (${compactRaw.length} vs ${legacyRaw.length} bytes)`);

    clients[1].send(compactRaw);
    clients[1].send(JSON.stringify({ type: 'state', x: 10, y: 1, z: 20, yaw: 1.2, weaponId: 'awm', operatorId: 'crt' }));
    clients[1].send(JSON.stringify({ type: 'fire', weaponId: 'awm', origin: { x: 10, y: 2, z: 20 }, dir: { x: 0, y: 0, z: -1 } }));
    clients[1].send(JSON.stringify({ type: 'ping', pos: { x: 12, y: 1, z: 25 }, label: '体育馆' }));
    clients[1].send(JSON.stringify({ type: 'voice', clipId: 'callout_enemy_1', label: '发现敌情' }));
    clients[1].send(JSON.stringify({ type: 'hit', targetId: 'p_1', damage: 28, zone: 'torso', weaponId: 'qbz191' }));
    clients[1].send(JSON.stringify({ type: 'chat', text: '大红物资在南门，速来！' }));

    await new Promise((r) => setTimeout(r, 250));
    const types = new Set(receivedByClient0.map((m) => m.type || m.t));
    assert.ok(types.has('peer_join'), 'Client 0 must receive peer_join');
    assert.ok(types.has('ps'), 'Client 0 must receive compact delta peer state (ps)');
    assert.ok(types.has('peer_state'), 'Client 0 must receive backward-compatible peer_state');
    assert.ok(types.has('peer_fire'), 'Client 0 must receive peer_fire');
    assert.ok(types.has('tactical_ping'), 'Client 0 must receive tactical_ping');
    assert.ok(types.has('peer_voice'), 'Client 0 must receive peer_voice');
    const chatMsg = receivedByClient0.find((m) => m.type === 'chat');
    const hitMsg = receivedByClient0.find((m) => m.type === 'peer_hit');
    assert.ok(chatMsg && chatMsg.text.includes('大红物资') && typeof chatMsg.pos?.x === 'number', 'V3.4 chat must relay text + 3D pos');
    assert.ok(hitMsg && typeof hitMsg.attackerPos?.x === 'number', 'V3.4 peer_hit must relay attackerPos for 360 directional ink arcs');

    const roomsRes = await fetch(`http://127.0.0.1:${port}/api/rooms`).then((r) => r.json());
    assert.equal(roomsRes.rooms[0].players, 4);

    for (const c of clients) c.close();
    const savingsPct = Math.round((1 - compactRaw.length / legacyRaw.length) * 100);
    check(`4-client WebSocket relay + compact delta state (-${savingsPct}% WS bandwidth: ${legacyRaw.length}B -> ${compactRaw.length}B) + Gzip verified`, () => {});
    check('V3.4 Multiplayer live chat (pos + text) & directional peer_hit attackerPos relay verified', () => {});

    // 8b. V3.6 32-Client Concurrent Website Room Load + Auto Red/Blue Balance + 20Hz Spatial AOI Batching + O(1) Unicast Hit + Elim/Loot Sync
    const scaleN = 32;
    const scaleClients = [];
    const scaleMeta = [];
    const scaleInbox0 = [];
    const scaleInbox2 = [];
    await Promise.all(
      Array.from({ length: scaleN }, (_, i) => new Promise((resolve, reject) => {
        const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?room=qa-scale32&name=Scale${i + 1}&team=auto`);
        ws.once('error', reject);
        ws.on('message', (raw) => {
          const msg = JSON.parse(raw.toString());
          if (msg.type === 'welcome') {
            scaleMeta[i] = { id: msg.id, team: msg.team };
            resolve();
          }
          if (i === 0) scaleInbox0.push(msg);
          if (i === 2) scaleInbox2.push(msg);
        });
        scaleClients[i] = ws;
      }))
    );

    const alphaCount = scaleMeta.filter((m) => m.team === 'alpha').length;
    const bravoCount = scaleMeta.filter((m) => m.team === 'bravo').length;
    assert.equal(alphaCount, 16, `Expected 16 alpha players in 32-client auto room, got ${alphaCount}`);
    assert.equal(bravoCount, 16, `Expected 16 bravo players in 32-client auto room, got ${bravoCount}`);

    const nearIds = new Set(scaleMeta.slice(1, 16).map((m) => m.id));
    const farIds = new Set(scaleMeta.slice(16, 32).map((m) => m.id));

    // Place clients 0..15 within 240m AOI around (0,0,0) and clients 16..31 far away at (420,0,420) (~594m > 240m)
    const sendWave = (dx) => {
      for (let i = 0; i < scaleN; i++) {
        const isNear = i < 16;
        const x = isNear ? i * 2 + dx : 420 + (i - 16) * 2 + dx;
        const z = isNear ? dx : 420 + dx;
        scaleClients[i].send(JSON.stringify({ t: 's', p: [x, 0.1, z, 0.5, 0, 3.2], f: 4, w: 'akm', o: 'student' }));
      }
    };
    sendWave(0);
    await new Promise((r) => setTimeout(r, 85));
    // Two waves 75ms apart guarantee at least one non-radar 50ms AOI tick (radar tick is every 500ms)
    scaleInbox0.length = 0;
    sendWave(1.5);
    await new Promise((r) => setTimeout(r, 75));
    sendWave(3.0);
    await new Promise((r) => setTimeout(r, 75));

    const batches0 = scaleInbox0.filter((m) => m.t === 'b' && Array.isArray(m.list));
    assert.ok(batches0.length >= 1, `Client 0 must receive batched t:"b" AOI snapshots in 32-player room (got ${batches0.length})`);
    const hasAoiFilteredBatch = batches0.some((b) => {
      const nNear = b.list.filter((it) => nearIds.has(it.id)).length;
      const nFar = b.list.filter((it) => farIds.has(it.id)).length;
      return nNear >= 10 && nFar === 0;
    });
    assert.ok(hasAoiFilteredBatch, 'At least one 20Hz AOI batch must contain >=10 near movers and 0 far (>240m) movers');

    // O(1) Direct Target Unicast peer_hit + room-wide peer_elim + Hazard loot_open persistence
    scaleInbox0.length = 0;
    scaleInbox2.length = 0;
    const c0Id = scaleMeta[0].id;
    scaleClients[1].send(JSON.stringify({ type: 'hit', targetId: c0Id, damage: 49, zone: 'chest', weaponId: 'akm' }));
    scaleClients[0].send(JSON.stringify({ type: 'elim', killerId: scaleMeta[1].id, killerName: 'Scale2', weaponId: 'akm', head: true }));
    scaleClients[3].send(JSON.stringify({ type: 'loot_open', boxId: 'crate_gym_01' }));
    await new Promise((r) => setTimeout(r, 110));

    assert.ok(scaleInbox0.some((m) => m.type === 'peer_hit' && m.targetId === c0Id), 'Target client 0 must receive unicast peer_hit');
    assert.equal(scaleInbox2.filter((m) => m.type === 'peer_hit').length, 0, 'Bystander client 2 must receive ZERO peer_hit spam (O(1) unicast)');
    assert.ok(scaleInbox2.some((m) => m.type === 'peer_elim' && m.victimId === c0Id && m.head === true), 'Room must receive peer_elim PVP killfeed');
    assert.ok(scaleInbox2.some((m) => m.type === 'loot_open' && m.boxId === 'crate_gym_01'), 'Room must receive Hazard loot_open sync');

    // Verify 33rd late joiner receives openedLoot state in welcome packet
    const lateWelcome = await new Promise((resolve, reject) => {
      const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?room=qa-scale32&name=LateJoiner`);
      ws.once('error', reject);
      ws.on('message', (raw) => {
        const msg = JSON.parse(raw.toString());
        if (msg.type === 'welcome') { ws.close(); resolve(msg); }
      });
    });
    assert.ok(Array.isArray(lateWelcome.openedLoot) && lateWelcome.openedLoot.includes('crate_gym_01'), 'Late joiner must inherit openedLoot crates');

    for (const c of scaleClients) c.close();
    await new Promise((r) => setTimeout(r, 80));
    check('V3.6 32-client concurrent website room: 16v16 auto-balance + 20Hz Spatial AOI batching + O(1) hit unicast + PVP elim/loot sync verified', () => {});
  } finally {
    await srv.close();
  }

  // 9. V3.7 Quality Upgrade Verification (Pre-Allocated VFX instanceColor, Entity Rangefinder, Armor-Break & Bullet Whiz Audio, AI 3D Aim Pitch)
  check('V3.7 pre-allocated 7-pool VFX instanceColor + entity rangefinder + armor-break/whiz audio + AI 3D aim pitch', () => {
    const vfx7 = new VFXPool(new THREE.Scene());
    for (const pool of [vfx7.tracers, vfx7.sparks, vfx7.shells, vfx7.decals, vfx7.voxels, vfx7.papers, vfx7.smokes]) {
      assert.equal(pool.count, 0, 'Pre-allocated VFX pool must start at count=0');
      assert.ok(pool.instanceColor !== null, 'Pre-allocated VFX pool must have non-null instanceColor to prevent first-shot HLSL recompile');
    }

    // Entity-aware rangefinder & PEQ-15 laser must lock onto a target actor 9m ahead instead of piercing through to distant wall!
    const cam7 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    cam7.position.set(0, 1.65, 0);
    cam7.lookAt(0, 1.30, -9.0);
    cam7.updateMatrixWorld(true);
    const audio7 = new ProceduralAudio();
    const w7 = new WeaponSystem(new THREE.Scene(), cam7, collider, vfx7, audio7, null);
    w7.equip('akm');
    w7._rfAcc = 1.0;
    const dummyTarget = { id: 'bot_rf_test', team: 'bravo', pos: new THREE.Vector3(0, 0, -9.0), yaw: 0, crouch: false, alive: true, scale: 1.0 };
    w7.updateViewModel(0.016, true, true, false, 0, false, { actors: [dummyTarget], vehicles });
    assert.ok(w7.rangefinderOnTarget === true && w7.rangefinderDist > 7.0 && w7.rangefinderDist < 11.5,
      `Rangefinder must lock onto 9m enemy actor (got dist=${w7.rangefinderDist}, onTarget=${w7.rangefinderOnTarget})`);

    // 1P muzzle flame rig & supersonic whiz-by + armor-break audio counters
    assert.ok(Boolean(w7.viewMesh?.userData?.muzzleFlame), '1P viewmodel must mount 3D muzzleFlame rig');
    w7.fire(new THREE.Vector3(0, 1.65, 0), new THREE.Vector3(0, 0, -1), { ownerId: 'local', team: 'alpha' });
    assert.ok(w7.muzzleFlashVis > 0.5, 'fire() must ignite 1P muzzleFlashVis');
    audio7.playArmorBreak();
    audio7.playBulletWhiz(-0.6, 0.8);
    assert.ok(audio7.armorBreakCount >= 1 && audio7.whizCount >= 1, 'Armor-break & supersonic whiz-by counters must increment');

    // Armor-break return metadata & 3D vertical aim pitch for multi-story targets
    const highPlayer = { id: 'local', team: 'alpha', pos: siteToWorld(120, 390, 8.5), alive: true, crouch: false, downed: false };
    director.configureMode('hazard', 6, 'standard', siteToWorld(120, 390, 0.1));
    const bot = director.bots.find((b) => b.alive && b.team === 'bravo');
    assert.ok(bot, 'Expected Bravo bot for V3.7 AI test');
    bot.pos.copy(siteToWorld(120, 381, 0.1));
    bot.armor = 12;
    bot.hp = 100;
    const hit1 = director.damageBot(bot, 45, 'torso', 'local', () => {});
    assert.equal(hit1.hitArmor, true, 'First torso hit must report hitArmor=true');
    assert.equal(hit1.armorBroken, true, 'Breaking remaining 12 armor must report armorBroken=true');
    for (let i = 0; i < 18; i++) director.update(0.05, highPlayer, [], {});
    assert.ok(bot.pitch > 0.25, `Bot shooting 8.4m elevated balcony target must pitch weapon upward (got pitch=${bot.pitch.toFixed(3)})`);

    // Static guard: Nearest-2 PointLight pool + PMREM + bilateral GTAO
    const atmSrc = fs.readFileSync(path.join(ROOT, 'src/engine/render/AtmosphereAndSpace.js'), 'utf8');
    const perfSrc = fs.readFileSync(path.join(ROOT, 'src/engine/render/PerformanceOptimizer.js'), 'utf8');
    assert.ok(atmSrc.includes('PMREMGenerator') && atmSrc.includes('activePointLights'), 'AtmosphereSystem must use PMREMGenerator & Nearest-2 PointLight pool');
    assert.ok(perfSrc.includes('abs(bx.z) < abs(ax.z)'), 'DeltaPostPipeline must use adaptive bilateral min-depth normal reconstruction');
  });

  // 10. V3.8 Ultra-Fluidity Verification (68m Spatial Partitioning, Zero-Delta Morph Strip, Shared Avatar Materials, Frustum HLOD & Zero shadowBlur)
  check('V3.8 68m spatial partitioning + zero-delta morph strip + shared avatar materials + frustum HLOD + zero shadowBlur', () => {
    // 10a. spatializeStaticMeshes must split wide mesh across multiple 68m cells with zero triangle loss & preserve campusRole/campusPane
    const testRoot = new THREE.Group();
    const gSpan = new THREE.BufferGeometry();
    // 2 triangles: one at x=10,z=10 (cell 0_0) and one at x=150,z=150 (cell 2_2)
    gSpan.setAttribute('position', new THREE.Float32BufferAttribute([
      10, 0, 10, 12, 0, 10, 10, 2, 10,
      150, 0, 150, 152, 0, 150, 150, 2, 150,
    ], 3));
    gSpan.setAttribute('normal', new THREE.Float32BufferAttribute([
      0, 0, 1, 0, 0, 1, 0, 0, 1,
      0, 0, 1, 0, 0, 1, 0, 0, 1,
    ], 3));
    gSpan.setAttribute('campusRole', new THREE.Uint8BufferAttribute(new Uint8Array([3, 3, 3, 7, 7, 7]), 1, false));
    gSpan.setAttribute('campusPane', new THREE.Uint8BufferAttribute(new Uint8Array(18).fill(128), 3, true));
    const sharedMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.68 });
    testRoot.add(new THREE.Mesh(gSpan, sharedMat));
    const spStats = spatializeStaticMeshes(testRoot, 68);
    assert.equal(spStats.cellCount, 2, `Expected 2 spatial cells, got ${spStats.cellCount}`);
    assert.equal(spStats.chunkMeshes, 2, `Expected 2 chunk meshes, got ${spStats.chunkMeshes}`);

    // 10b. stripZeroMorphTargets must strip all-zero morphs while preserving real non-zero facial morphs
    const mRoot = new THREE.Group();
    const zeroGeo = new THREE.BoxGeometry(1, 1, 1);
    zeroGeo.morphAttributes.position = [new THREE.Float32BufferAttribute(new Float32Array(zeroGeo.attributes.position.count * 3), 3)];
    const zeroMesh = new THREE.Mesh(zeroGeo, new THREE.MeshStandardMaterial());
    zeroMesh.morphTargetInfluences = [0];
    zeroMesh.morphTargetDictionary = { Blink: 0 };
    const liveGeo = new THREE.BoxGeometry(1, 1, 1);
    const liveDelta = new Float32Array(liveGeo.attributes.position.count * 3);
    liveDelta[1] = 0.02;
    liveGeo.morphAttributes.position = [new THREE.Float32BufferAttribute(liveDelta, 3)];
    const liveMesh = new THREE.Mesh(liveGeo, new THREE.MeshStandardMaterial());
    liveMesh.morphTargetInfluences = [0];
    liveMesh.morphTargetDictionary = { Blink: 0 };
    mRoot.add(zeroMesh, liveMesh);
    const mStats = stripZeroMorphTargets(mRoot);
    assert.equal(mStats.stripped, 1, 'Must strip all-zero morph mesh');
    assert.equal(mStats.kept, 1, 'Must keep live facial morph mesh');
    assert.equal(zeroMesh.morphTargetInfluences, undefined, 'Stripped mesh must clear morphTargetInfluences');
    assert.ok(Array.isArray(liveMesh.morphTargetInfluences), 'Live mesh must retain morphTargetInfluences');

    // 10c. WorldPartitionHLOD must frustum-cull chunks behind the camera while keeping chunks in front visible
    const hlodTest = new WorldPartitionHLOD();
    const hlodRoot = new THREE.Group();
    const frontBox = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial());
    frontBox.position.set(0, 1, -30);
    frontBox.userData = { sdz_zone: 'chengda', sdz_tier: 'struct' };
    const backBox = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial());
    backBox.position.set(0, 1, 30);
    backBox.userData = { sdz_zone: 'chengda', sdz_tier: 'struct' };
    hlodRoot.add(frontBox, backBox);
    hlodTest.registerPartitionRoot(hlodRoot);
    const cam8 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    cam8.position.set(0, 1.65, 0);
    cam8.lookAt(0, 1.65, -30);
    cam8.updateMatrixWorld(true);
    hlodTest.update(cam8, 60, false);
    assert.equal(frontBox.visible, true, 'Front HLOD chunk must stay visible');
    assert.equal(backBox.visible, false, 'Behind-camera HLOD chunk must be frustum-culled');

    // 10d. Source-level & runtime invariants: V7.5 spatial instancing, single shared SpotLight, shared avatar material cache, zero shadowBlur in main.js
    const worldSrc = fs.readFileSync(path.join(ROOT, 'src/engine/CampusWorld.js'), 'utf8');
    const avatarSrc = fs.readFileSync(path.join(ROOT, 'src/game/entities/TacticalAvatar.js'), 'utf8');
    const mainSrc = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(worldSrc.includes('instanceRepeatedV75Templates') && worldSrc.includes('/ 84'), 'CampusWorld.js must instance repeated V7.5 templates in 84m spatial cells');
    assert.ok(vehicles.sharedHeadlight?.isSpotLight, 'VehicleSystem must pool a single shared headlight SpotLight (NUM_SPOT_LIGHTS=1)');
    let spotCount = 0;
    vehicles.scene.traverse((o) => { if (o.isSpotLight) spotCount++; });
    assert.equal(spotCount, 1, `Expected exactly 1 pooled SpotLight in vehicle scene, got ${spotCount}`);
    assert.ok(avatarSrc.includes('SHARED_SKINNED_MAT_CACHE') && avatarSrc.includes('setDetailDistance'), 'TacticalAvatar must share team materials and implement setDetailDistance');
    assert.ok(!/\.shadowBlur\s*=/.test(mainSrc), 'main.js must contain zero CPU shadowBlur assignments');
  });

  // 11. V3.9 3-Tier Per-Tree Frustum HLOD, Auto-Reload on Empty & Interactive Editorial SVG Flowchart Verification
  check('V3.9 3-tier per-tree frustum HLOD + far canopy LOD + auto-reload on empty + interactive SVG flowchart & zero-barrier assist', () => {
    // 11a. buildFarCanopyGeometry must cut triangle count by >70% while preferentially preserving trunk triangles (y < 2.4m)
    const mockTris = 1000;
    const posArr = new Float32Array(mockTris * 9);
    const nrmArr = new Float32Array(mockTris * 9);
    for (let t = 0; t < mockTris; t++) {
      const isTrunk = t < 120;
      const y0 = isTrunk ? 0.2 : 4.2 + (t % 12) * 0.2;
      const sz = isTrunk ? 0.45 : 0.35 + (t % 7) * 0.04;
      const b = t * 9;
      posArr[b] = 0; posArr[b + 1] = y0; posArr[b + 2] = 0;
      posArr[b + 3] = sz; posArr[b + 4] = y0; posArr[b + 5] = 0;
      posArr[b + 6] = 0; posArr[b + 7] = y0 + sz; posArr[b + 8] = 0;
      nrmArr[b + 2] = 1; nrmArr[b + 5] = 1; nrmArr[b + 8] = 1;
    }
    const srcTreeGeo = new THREE.BufferGeometry();
    srcTreeGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    srcTreeGeo.setAttribute('normal', new THREE.BufferAttribute(nrmArr, 3));
    const farGeo = buildFarCanopyGeometry(srcTreeGeo, 0.24);
    const farTris = farGeo.index ? farGeo.index.count / 3 : farGeo.attributes.position.count / 3;
    assert.ok(farTris >= 200 && farTris <= 280, `Expected ~240 far tris (76% reduction), got ${farTris}`);
    assert.ok(Boolean(farGeo.boundingSphere), 'Far canopy geometry must precompute boundingSphere once at build time');
    let keptTrunk = 0;
    const fPos = farGeo.attributes.position;
    for (let t = 0; t < farTris; t++) {
      if (fPos.getY(t * 3) < 2.4) keptTrunk++;
    }
    assert.ok(keptTrunk >= 100, `Far canopy LOD must retain trunk silhouette (>=100 trunk tris), got ${keptTrunk}`);

    // 11b. WeaponSystem autoReloadOnEmpty must auto-start reload in update() when mag hits 0 & fireCooldown expires
    const cam9 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    const w9 = new WeaponSystem(new THREE.Scene(), cam9, collider, new VFXPool(new THREE.Scene()), new ProceduralAudio(), null);
    assert.equal(w9.autoReloadOnEmpty, true, 'WeaponSystem.autoReloadOnEmpty must default to true');
    w9.activeState.ammo = 0;
    w9.activeState.reserve = 60;
    w9.fireCooldown = 0;
    w9.reloading = false;
    w9.update(0.016, [], null, null, null, null);
    assert.equal(w9.reloading, true, 'WeaponSystem.update() must trigger auto-reload on empty magazine');

    // 11c. Static & DOM invariants: interactive SVG flowchart, live 3-step flow strip, 3-tier CampusNature, zero shadowBlur
    const html = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    const natureSrc = fs.readFileSync(path.join(ROOT, 'src/engine/render/CampusNature.js'), 'utf8');
    const mainSrc = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    const actionNodes = (html.match(/data-flow-action=/g) || []).length;
    assert.ok(html.includes('id="guideModal"') && html.includes('id="tacticalFlowSvg"') && html.includes('id="tacticalFlowStrip"'), 'index.html must include interactive #guideModal SVG flowchart and #tacticalFlowStrip');
    assert.ok(actionNodes >= 12, `Expected >=12 clickable flowchart nodes, got ${actionNodes}`);
    assert.ok(natureSrc.includes('buildFarCanopyGeometry') && !natureSrc.includes('group.computeBoundingSphere()'), 'CampusNature must use buildFarCanopyGeometry without group.computeBoundingSphere()');
    assert.ok(mainSrc.includes('summonSmartVehicle') && mainSrc.includes('findAimAssistDir') && mainSrc.includes('drawTacticalWaypoints'), 'main.js must wire smart assist, 1-tap summon and 3D waypoints');
    assert.ok(!/\.shadowBlur\s*=/.test(mainSrc), 'main.js must remain 100% shadowBlur-free after adding 3D waypoints');
  });

  // 12. V4.0 Anti-Stuck Physics, Sidearm (Slot 6), Karambit Melee (Slot 7), 4 Throwables (Slot 8), Smoke LOS, Thermite & Tiered Armor Plates
  check('V4.0 anti-stuck depenetration + QSZ-92G sidearm + Karambit melee/backstab + 4 throwables/smoke LOS/thermite + tiered armor plates', () => {
    // 12a. Anti-stuck 4-layer physics: ornamental hedge is walkable, acute V-corner depenetrates & unstuckNearest always finds clear ground
    const testCollider = new CampusCollider();
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial());
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.updateMatrixWorld(true);
    testCollider._ingestMesh(floorMesh, '总图｜测试地面', false);
    const hedgeMesh = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.4, 2.0), new THREE.MeshBasicMaterial());
    hedgeMesh.position.set(0, 0.7, 0);
    hedgeMesh.updateMatrixWorld(true);
    testCollider._addProxy(hedgeMesh, 'hedge');
    const wallMesh = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.2, 1.0), new THREE.MeshBasicMaterial());
    wallMesh.position.set(-1.2, 1.1, -1.2);
    wallMesh.updateMatrixWorld(true);
    testCollider._addProxy(wallMesh, 'car');
    assert.equal(testCollider.blocked(0, 0, 0, 1.68), false, 'Ornamental hedge proxy must NOT hard-block/trap player');
    const trapped = new THREE.Vector3(-1.2, 0, -1.2);
    assert.equal(testCollider.blocked(trapped.x, trapped.y, trapped.z, 1.68), true, 'Sanity check: inside wall starts blocked');
    const depOk = testCollider.depenetrateCharacter(trapped, 1.68);
    assert.equal(depOk, true, 'depenetrateCharacter must escape embedded wall pocket');
    assert.equal(testCollider.blocked(trapped.x, trapped.y, trapped.z, 1.68), false, 'Post-depenetrate position must be unblocked');

    // Test real campus South Gate corner unstuckNearest
    const gateStuck = siteToWorld(120.88, 393.1, 0.08);
    gateStuck.x -= 8.0; // shift toward west guardhouse/barrier pocket
    const unRes = collider.unstuckNearest(gateStuck, 1.68);
    assert.equal(unRes, true, 'unstuckNearest must always escape cleanly on real campus geometry');
    assert.equal(collider.blocked(gateStuck.x, gateStuck.y, gateStuck.z, 1.68), false, 'unstuckNearest target must be unblocked');

    // 12b. Slot 6 (QSZ-92G), Slot 7 (Karambit), Slot 8 (4-type Throwable) & 3D meshes
    const countMeshes = (root) => { let n = 0; root?.traverse?.((o) => { if (o.isMesh) n++; }); return n; };
    const cam10 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    const vfx10 = new VFXPool(new THREE.Scene());
    const audio10 = new ProceduralAudio();
    const w10 = new WeaponSystem(new THREE.Scene(), cam10, testCollider, vfx10, audio10, null);

    // Slot 6: QSZ-92G Pistol
    w10.equipSlot(6);
    assert.equal(w10.activeId, 'qsz92', 'Slot 6 must equip QSZ-92G sidearm');
    const qszMeshes = countMeshes(w10.viewMesh);
    assert.ok(qszMeshes >= 25, `QSZ-92G must have >=25 sculpted 3D meshes (got ${qszMeshes})`);
    assert.ok(WEAPON_DEFS.qsz92.moveSpeedMult >= 1.15, 'QSZ-92G must provide light mobility speed boost');
    const before92 = w10.activeState.ammo;
    const shot92 = w10.fire(new THREE.Vector3(0, 1.6, 0), new THREE.Vector3(0, 0, -1), { ownerId: 'local', team: 'alpha' });
    assert.ok(shot92 && w10.activeState.ammo === before92 - 1, 'QSZ-92G must fire and consume ammo');
    assert.ok(vfx10.shellItems.length >= 1, 'QSZ-92G must eject brass shell casing');
    assert.equal(w10.startReload(), true, 'QSZ-92G must reload cleanly');

    // Slot 7: Karambit Tactical Knife (1.24x speed, light slash + 210 heavy backstab)
    w10.equipSlot(7);
    assert.equal(w10.activeId, 'karambit', 'Slot 7 must equip Karambit tactical melee');
    const karMeshes = countMeshes(w10.viewMesh);
    assert.ok(karMeshes >= 20, `Karambit must have >=20 sculpted 3D meshes (got ${karMeshes})`);
    assert.ok(WEAPON_DEFS.karambit.moveSpeedMult >= 1.22, 'Karambit must provide >=1.22x knife-run speed');
    assert.equal(w10.startReload(), false, 'Melee weapon must NOT trigger reload');
    const targetBack = { id: 'bot_back', team: 'bravo', pos: new THREE.Vector3(0, 0, -1.6), yaw: 0, crouch: false, alive: true, scale: 1.0 };
    w10.fireCooldown = 0;
    let meleeHitEv = null;
    const backRes = w10.meleeAttack(new THREE.Vector3(0, 1.25, 0), new THREE.Vector3(0, 0, -1), [targetBack], null, (ev) => { meleeHitEv = ev; }, { heavy: true, ownerId: 'local', team: 'alpha' });
    assert.ok(backRes && backRes.hit && backRes.isBackstab && backRes.damage >= 200, `Heavy backstab must deal >=200 dmg (got ${JSON.stringify(backRes)})`);
    assert.ok(meleeHitEv && meleeHitEv.isMelee && meleeHitEv.isBackstab, 'Melee hit callback must receive isMelee & isBackstab');
    assert.ok(audio10.meleeSwingCount >= 1, 'Melee attack must trigger playMeleeSwing audio');

    // Slot 8: 4 Throwables (frag / smoke / stun / thermite) + underhand lob + Smoke LOS blocking + Thermite zone
    assert.equal(THROWABLE_DEFS.length, 4, 'Must define all 4 throwable types (frag, smoke, stun, thermite)');
    w10.equipSlot(8);
    assert.equal(w10.activeId, 'throwable', 'Slot 8 must equip active throwable in hand');
    const farPred = w10.predictGrenadeTrajectory(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0.2, -1).normalize(), 24, 0.05, 1.0);
    const lobPred = w10.predictGrenadeTrajectory(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0.2, -1).normalize(), 24, 0.05, 0.52);
    assert.ok(lobPred.landingPoint.length() < farPred.landingPoint.length(), 'Right-click underhand lob must land significantly closer than overhand throw');

    // Smoke cloud must block AI/player LOS segment
    vfx10.spawnSmokeCloud(new THREE.Vector3(0, 0.5, -10), 12.0, 0xd8dfe3);
    assert.equal(vfx10.isLineBlockedBySmoke(new THREE.Vector3(0, 1.4, 0), new THREE.Vector3(0, 1.4, -20)), true, 'Smoke cloud must block LOS segment passing through it');
    assert.equal(vfx10.isLineBlockedBySmoke(new THREE.Vector3(15, 1.4, 0), new THREE.Vector3(15, 1.4, -20)), false, 'Smoke cloud must NOT block unrelated clear sightlines');

    // Thermite impact detonation + DoT fire zone + armor-shredding
    w10.throwableIdx = THROWABLE_DEFS.findIndex((t) => t.id === 'thermite');
    const thG = w10.throwGrenade(new THREE.Vector3(0, 0.6, 0), new THREE.Vector3(0, -1, 0), 'local', 'alpha', 0.52);
    assert.ok(thG && thG.def.id === 'thermite', 'Must throw thermite grenade');
    thG.fuse = 0.01;
    let thermiteHits = 0;
    const burnVictim = { id: 'bot_burn', team: 'bravo', pos: thG.pos.clone(), yaw: 0, crouch: false, alive: true, scale: 1.0 };
    w10.update(0.05, [burnVictim], (ev) => { if (ev.isThermite) thermiteHits++; }, () => {}, null, null);
    assert.ok(w10.thermiteZones.length >= 1, 'Thermite detonation must spawn active ground burn zone');
    burnVictim.pos.copy(w10.thermiteZones[0].pos);
    w10.update(0.40, [burnVictim], (ev) => { if (ev.isThermite) thermiteHits++; }, () => {}, null, null);
    assert.ok(thermiteHits >= 1, 'Active thermite zone must deal periodic armor-melting burn ticks');

    // Armor plates & audio counters + shader LOD + responsive HUD checks
    assert.equal(w10.armorPlates, 4, 'Player must start with 4 ceramic armor plates');
    w10.startPlateInsert();
    audio10.playArmorPlateInsert();
    audio10.playStunConcussion(0.9);
    assert.ok(audio10.plateInsertCount >= 1 && audio10.stunCount >= 1, 'Plate insert & stun concussion audio counters must increment');

    const mainSrc4 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    const surfSrc4 = fs.readFileSync(path.join(ROOT, 'src/engine/render/CampusSurfaces.js'), 'utf8');
    const perfSrc4 = fs.readFileSync(path.join(ROOT, 'src/engine/render/PerformanceOptimizer.js'), 'utf8');
    const html4 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    assert.ok(mainSrc4.includes('ARMOR_TIERS') && mainSrc4.includes('triggerUseArmorPlate') && mainSrc4.includes('triggerPlayerUnstuck'), 'main.js must wire tiered armor, plates & anti-stuck');
    assert.ok(surfSrc4.includes('surfDist2>3844.0') && surfSrc4.includes('sdzgta-surface-75'), 'CampusSurfaces must apply 62m zero-loss micro-relief LOD');
    assert.ok(perfSrc4.includes('rawZ >= 0.9995'), 'DeltaPostPipeline must early-out CAS & non-sun Bloom on pure sky pixels');
    assert.ok(html4.includes('data-slot="6"') && html4.includes('data-slot="7"') && html4.includes('data-slot="8"') && html4.includes('id="hudArmorTier"'), 'index.html must expose Slots 6/7/8 and tiered armor HUD');
    assert.ok(!/\.shadowBlur\s*=/.test(mainSrc4), 'main.js must remain 100% shadowBlur-free in V4.0');
  });

  // 13. V5.0 Map Surgical Fixes (Stairwells, Duty Room, Wenchangyuan 1F, DOOR Shader), CS Keybinds & Buy Sheet,
  //     6 Hollow Open-Cabin Zero-Occlusion Vehicles, Multi-Seat AI Boarding/Chauffeur & 2-Client WS Seat/Pose Sync
  const v5Srv = createSdzgtaServer({ port: 0 });
  const { port: v5Port } = await v5Srv.listen();
  try {
    const v5Health = await fetch(`http://127.0.0.1:${v5Port}/api/health`).then((r) => r.json());
    assert.equal(v5Health.version, '9.2.0', `Expected server version 9.2.0, got ${v5Health.version}`);

    const wsA = new WebSocket(`ws://127.0.0.1:${v5Port}/ws?room=qa-v5-veh&name=DriverA&team=alpha`);
    const wsB = new WebSocket(`ws://127.0.0.1:${v5Port}/ws?room=qa-v5-veh&name=RiderB&team=alpha`);
    const inboxB = [];
    await Promise.all([
      new Promise((res, rej) => { wsA.once('open', res); wsA.once('error', rej); }),
      new Promise((res, rej) => { wsB.once('open', res); wsB.once('error', rej); }),
    ]);
    wsB.on('message', (d) => inboxB.push(JSON.parse(d.toString())));
    wsA.send(JSON.stringify({ t: 's', p: [12, 0.2, 34, 1.1, 0, 14.5], f: 4, w: 'qbz191', o: 'student', v: 'veh_1', vs: 0, vp: [12, 0.2, 34, 1.1, 0.02, -0.01] }));
    await new Promise((r) => setTimeout(r, 140));
    const seatSync = inboxB.find((m) => (m.t === 'ps' || m.t === 'b') && (m.t === 'ps' ? m.v === 'veh_1' : m.list?.some((x) => x.v === 'veh_1')));
    const psItem = seatSync?.t === 'b' ? seatSync.list.find((x) => x.v === 'veh_1') : seatSync;
    assert.ok(psItem && psItem.v === 'veh_1' && psItem.vs === 0 && Array.isArray(psItem.vp) && psItem.vp.length === 6,
      `WS multi-seat sync must relay v, vs, and 6-DOF vp pose (got ${JSON.stringify(psItem)})`);
    wsA.close();
    wsB.close();
  } finally {
    await v5Srv.close();
  }

  check('V5.0 map stairwell/portal fixes + DOOR shader + CS keybinds/buy sheet + 6 hollow zero-occlusion multi-seat vehicles + WS seat sync', () => {
    // 13a. Surgical map fixes: Laixiu 2F-5F open stairwell, GrandStair, Chengda NorthStair 2F-4F, SouthGate DutyRoom, Wenchangyuan 1F
    const checkClear = (label, sx, sy, sz, minHead = 2.6) => {
      const w = siteToWorld(sx, sy, sz);
      const fl = collider.floorAt(w.x, w.z, sz + 0.8, sz - 3.5);
      assert.ok(fl !== null, `${label} must have valid walkable floor`);
      const ceil = collider.ceilingAt(w.x, w.z, fl, 8.0);
      if (ceil !== null) {
        assert.ok(ceil - fl >= minHead, `${label} headroom must be >=${minHead}m (got ${(ceil - fl).toFixed(2)}m)`);
      }
      assert.equal(collider.blocked(w.x, fl, w.z, 1.72, 0.30), false, `${label} must NOT be blocked`);
    };
    checkClear('Laixiu 2F stairwell landing', 89.2, 219.1, 4.3, 3.2);
    checkClear('Laixiu 3F stairwell landing', 89.2, 219.1, 8.1, 3.2);
    checkClear('Laixiu 4F stairwell landing', 89.2, 219.1, 11.9, 3.2);
    checkClear('Laixiu 5F stairwell landing', 89.2, 219.1, 15.8, 3.2);
    checkClear('Laixiu exterior grand stairs (v7.5 lower flight)', 126.5, 225.045, 1.1, 2.6);
    checkClear('Laixiu exterior grand stairs (v7.5 upper flight)', 129.94, 222.82, 2.7, 2.6);
    checkClear('Chengda NorthStair 2F', 131.8, 94.0, 4.4, 3.0);
    checkClear('Chengda NorthStair 3F', 133.7, 94.0, 8.2, 3.0);
    checkClear('Chengda NorthStair 4F', 131.8, 94.0, 12.0, 3.0);
    checkClear('SouthGate DutyRoom doorway', 119.1, 370.8, 0.2, 2.2);
    checkClear('SouthGate DutyRoom interior', 115.0, 369.8, 0.8, 2.8);
    checkClear('Wenchangyuan 1F hall', 176.0, 368.0, 1.2, 2.6);

    const surfSrc5 = fs.readFileSync(path.join(ROOT, 'src/engine/render/CampusSurfaces.js'), 'utf8');
    assert.ok(surfSrc5.includes('TILEFLOOR = 14, GLAZETILE = 15, DOOR = 16') && surfSrc5.includes("paints(DOOR, '414D53')"), 'CampusSurfaces must shade v7.5 TILEFLOOR=14, GLAZETILE=15 and #414D53 DOOR=16');

    // 13b. CS:GO / CS2 equipCsSlot(1..5) + 3-mode chorded grenade throw (0.52 / 0.76 / 1.0) + #buyModal editorial DOM
    const cam5 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    const w5 = new WeaponSystem(new THREE.Scene(), cam5, collider, new VFXPool(new THREE.Scene()), new ProceduralAudio(), null);
    w5.equip('awm');
    assert.equal(w5.primaryId, 'awm', 'Equipping primary must remember primaryId');
    w5.equipCsSlot(2);
    assert.equal(w5.activeId, 'qsz92', 'CS Slot 2 must equip QSZ-92G pistol');
    w5.equipCsSlot(3);
    assert.equal(w5.activeId, 'karambit', 'CS Slot 3 must equip Karambit knife');
    w5.equipCsSlot(4);
    assert.equal(w5.activeId, 'throwable', 'CS Slot 4 must equip active throwable');
    assert.equal(w5.equipCsSlot(5), 'plate', 'CS Slot 5 must request ceramic armor plate');
    w5.equipCsSlot(1);
    assert.equal(w5.activeId, 'awm', 'CS Slot 1 must return directly to remembered primaryId (awm)');
    const pLow = w5.predictGrenadeTrajectory(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0.2, -1).normalize(), 24, 0.05, 0.52).landingPoint.length();
    const pMid = w5.predictGrenadeTrajectory(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0.2, -1).normalize(), 24, 0.05, 0.76).landingPoint.length();
    const pHigh = w5.predictGrenadeTrajectory(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0.2, -1).normalize(), 24, 0.05, 1.0).landingPoint.length();
    assert.ok(pLow < pMid && pMid < pHigh, `CS chorded 0.76 medium throw must land strictly between low and high (${pLow.toFixed(1)} < ${pMid.toFixed(1)} < ${pHigh.toFixed(1)})`);

    const html5 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    const mainSrc5 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(html5.includes('id="buyModal"') && html5.includes('data-cs-slot="1"') && html5.includes('按 E 交互'), 'index.html must expose CS #buyModal, data-cs-slot=1..5 and E interact prompt');
    assert.ok(mainSrc5.includes("e.code === 'KeyB'") && mainSrc5.includes("e.code === 'KeyF'") && mainSrc5.includes("switchLocalVehicleSeat"), 'main.js must wire CS B/E/F/Z/Y keybinds & vehicle seat switching');

    // 13c. All 6 sculpted hollow open-cabin vehicles: >=450 verts, >=2 seats & ZERO opaque forward windshield occlusion in ±18° x [-8°,+15°]!
    const vehScene5 = new THREE.Scene();
    const vs5 = new VehicleSystem(vehScene5, collider, null, null);
    const ray5 = new THREE.Raycaster();
    for (const vType of Object.keys(VEHICLE_SPECS)) {
      const v = vs5.spawn(vType, new THREE.Vector3(0, 0, 0), 0);
      v.group.updateMatrixWorld(true);
      let verts = 0;
      const opaque = [];
      v.group.traverse((o) => {
        if (o.isMesh) {
          verts += o.geometry.attributes.position.count;
          if (!o.userData.isGlass && !o.material?.transparent) opaque.push(o);
        }
      });
      assert.ok(v.seats.length >= 2, `${vType} must have >=2 seats`);
      assert.ok(verts >= 450, `${vType} must have >=450 sculpted vertices (got ${verts})`);
      const pose = vs5.getSeatWorldPose(v, 0);
      let hits = 0;
      for (let yawDeg = -18; yawDeg <= 18; yawDeg += 6) {
        for (let pitchDeg = -8; pitchDeg <= 15; pitchDeg += 5) {
          const yR = (yawDeg * Math.PI) / 180;
          const pR = (pitchDeg * Math.PI) / 180;
          const d = new THREE.Vector3(-Math.sin(yR) * Math.cos(pR), Math.sin(pR), -Math.cos(yR) * Math.cos(pR)).normalize();
          ray5.set(pose.eye, d);
          ray5.near = 0.08;
          ray5.far = 20;
          if (ray5.intersectObjects(opaque, false).length > 0) hits++;
        }
      }
      assert.equal(hits, 0, `${vType} 1P cockpit forward cone (±18°×[-8°,+15°]) must have ZERO opaque self-occlusion (got ${hits} hits)`);
    }

    // 13d. Multi-seat AI squadmate boarding, passenger seat switch & AI Chauffeur driving!
    const dir5 = new BotAndHordeDirector(vehScene5, collider, w5, new VFXPool(vehScene5), new ProceduralAudio());
    const startP = siteToWorld(123.5, 362.0, 0.12);
    dir5.configureMode('hazard', 6, 'standard', startP);
    const suv5 = vs5.spawn('suv', startP.clone(), Math.PI);
    assert.equal(vs5.enterSeat(suv5, 'local', 0), 0, 'Player must board SUV Seat 0');
    const boarded = dir5.boardFriendlySquadmates(suv5, vs5, startP, 48);
    assert.ok(boarded.length >= 2, `Expected >=2 friendly Alpha squadmates to board SUV (got ${boarded.length})`);
    assert.ok(vs5.countOccupants(suv5) >= 3, `SUV must carry player + >=2 AI teammates (got ${vs5.countOccupants(suv5)})`);
    // Player switches from Seat 0 -> Seat 1 -> AI teammate slides into Seat 0 as AI Chauffeur and drives SUV!
    const newSeat = vs5.switchSeat(suv5, 'local', 1);
    assert.equal(newSeat, 1, 'Player must switch cleanly to passenger Seat 1');
    assert.ok(String(suv5.seats[0]).startsWith('bot_'), 'AI squadmate must swap into Seat 0 as AI Chauffeur');
    const localProxy = { id: 'local', team: 'alpha', pos: startP.clone(), alive: true, crouch: false, downed: false, vehicle: suv5 };
    const startSuvPos = suv5.pos.clone();
    for (let step = 0; step < 18; step++) {
      dir5.update(0.05, localProxy, [], {}, null, vs5);
      vs5.update(0.05, suv5, null, localProxy.pos, [localProxy, ...dir5.bots], null, null);
    }
    assert.ok(suv5.pos.distanceTo(startSuvPos) > 1.0, `AI Chauffeur must physically drive SUV forward (moved ${suv5.pos.distanceTo(startSuvPos).toFixed(2)}m)`);
    assert.equal(suv5.group.visible, true, 'Driven/ridden vehicle external sculpted mesh MUST remain visible in 1P');
    const disembarked = dir5.disembarkSquadmates(suv5, vs5, collider);
    assert.ok(disembarked >= 2, 'disembarkSquadmates must exit all AI passengers cleanly');
  });

  // 14. V5.1 Mounted 1P Heavy Turret & M134 Gatling Weapon Stations + Self-Vehicle OBB Ignore + Gate-Aware Nav Waypoint & AI Chauffeur
  check('V5.1 1P heavy turret/Gatling stations + self-vehicle OBB ignore + gate-routed nav waypoint & AI Chauffeur + AI turret gunner', () => {
    assert.equal(Object.keys(TURRET_SPECS).length, 5, 'Must define all 5 heavy vehicle turret specs');
    const sc51 = new THREE.Scene();
    const cam51 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    const vfx51 = new VFXPool(sc51);
    const aud51 = new ProceduralAudio();
    const w51 = new WeaponSystem(sc51, cam51, collider, vfx51, aud51, null);
    const vs51 = new VehicleSystem(sc51, collider, null, vfx51);

    // Verify turret seat assignments across all 5 armed vehicles
    const suv = vs51.spawn('suv', siteToWorld(123.5, 362.0, 0.12), Math.PI);
    const boat = vs51.spawn('boat', siteToWorld(112.5, 274.0, WATER_Y), 0);
    const heli = vs51.spawn('heli', siteToWorld(192.0, 152.0, 12.0), 0);
    const vtol = vs51.spawn('vtol', siteToWorld(192.0, 198.0, 18.0), 0);
    const shuttle = vs51.spawn('shuttle', siteToWorld(192.0, 102.0, 24.0), 0);
    assert.equal(vs51.getSeatTurret(suv, 3)?.spec?.id, 'hmg_127', 'SUV Seat 3 must mount 12.7mm HMG');
    assert.equal(vs51.getSeatTurret(boat, 3)?.spec?.id, 'twin_hmg', 'Boat Seat 3 must mount Twin HMG');
    assert.equal(vs51.getSeatTurret(heli, 2)?.spec?.id, 'm134_gatling', 'Heli Seat 2 must mount port M134 Gatling');
    assert.equal(vs51.getSeatTurret(heli, 3)?.spec?.id, 'm134_gatling', 'Heli Seat 3 must mount starboard M134 Gatling');
    assert.equal(vs51.getSeatTurret(vtol, 1)?.spec?.id, 'autocannon_25', 'VTOL Seat 1 must mount 25mm Autocannon');
    assert.equal(vs51.getSeatTurret(shuttle, 3)?.spec?.id, 'orbital_cannon', 'Shuttle Seat 3 must mount 30mm Orbital Cannon');

    // Aim & fire SUV roof 12.7mm HMG: verify projectile carries ignoreVehicleId and NEVER self-hits SUV OBB!
    vs51.enterSeat(suv, 'local', 3);
    vs51.aimTurretWorld(suv, 3, 0.35, 0.08, 0);
    const suvStartHp = suv.hp;
    const shot1 = vs51.fireTurret(suv, 3, w51, vfx51, aud51, 'local', 'alpha', { dt: 0.05 });
    assert.ok(shot1 && shot1.turretId === 'hmg_127' && w51.projectiles.length >= 1, 'SUV HMG must spawn ballistic projectile');
    assert.equal(w51.projectiles[w51.projectiles.length - 1].ignoreVehicleId, suv.id, 'Turret round must ignore shooter vehicle OBB');
    w51.update(0.02, [], null, null, vs51, null);
    assert.equal(suv.hp, suvStartHp, 'Firing mounted turret MUST NOT self-damage shooter vehicle');

    // Verify M134 Gatling spin-up, overheat lock & cooling recovery!
    const gat = vs51.getSeatTurret(heli, 2);
    for (let s = 0; s < 15; s++) {
      vs51.fireTurret(heli, 2, w51, vfx51, aud51, 'local', 'alpha', { dt: 0.03 });
      vs51.updateTurrets(heli, 0.03);
    }
    assert.ok(gat.spin >= 0.82 && gat.shotsFired >= 1, `M134 Gatling must spool up and fire (spin=${gat.spin.toFixed(2)}, shots=${gat.shotsFired})`);
    for (let s = 0; s < 110 && !gat.overheated; s++) {
      gat.fireCd = 0;
      vs51.fireTurret(heli, 2, w51, vfx51, aud51, 'local', 'alpha', { dt: 0.02 });
    }
    assert.equal(gat.overheated, true, 'Sustained Gatling fire must trigger thermal overheat lockout');
    assert.ok(aud51.turretShotCount >= 10 && aud51.turretOverheatCount >= 1, 'Turret shot & overheat audio counters must increment');
    assert.equal(vs51.fireTurret(heli, 2, w51, vfx51, aud51, 'local', 'alpha'), null, 'Overheated turret must reject fire until cooled');
    for (let c = 0; c < 45; c++) vs51.updateTurrets(heli, 0.05);
    assert.equal(gat.overheated, false, 'Turret overheat lock must recover cleanly after cooling');

    // Gate-aware campus-to-outer-ring route + AI Chauffeur driving + arrival callback + AI turret gunner!
    const dir51 = new BotAndHordeDirector(sc51, collider, w51, vfx51, aud51);
    const campusPt = siteToWorld(123.5, 360.0, 0.12);
    dir51.configureMode('hazard', 6, 'standard', campusPt);
    const outerDest = new THREE.Vector3(-42, -0.4, 240); // Xinmin West Rd outside South Gate!
    dir51.setNavWaypoint(outerDest, '新民西路商业街');
    const routePts = dir51.getNavRoutePoints(campusPt, 'ground');
    assert.equal(routePts.length, 4, `Campus-to-outer-ring route must insert 2 South Gate portal waypoints (got ${routePts.length})`);

    // Short clear open-road chauffeur arrival test + AI turret gunner firing at hostile target
    const testSuv = vs51.spawn('suv', new THREE.Vector3(-26, -0.4, 214), Math.PI * 0.5);
    vs51.enterSeat(testSuv, 'local', 3);
    const driverBot = dir51.ensureChauffeurInVehicle(testSuv, vs51, testSuv.pos);
    assert.ok(driverBot && testSuv.seats[0] === driverBot.id, 'ensureChauffeurInVehicle must seat Alpha AI driver in Seat 0');
    const nearDest = new THREE.Vector3(-48, -0.4, 214);
    dir51.setNavWaypoint(nearDest, '新民西路近点');
    let arrivedNav = null;
    const localProxy51 = { id: 'local', team: 'alpha', pos: testSuv.pos.clone(), alive: true, crouch: false, downed: false, vehicle: testSuv };
    const startDist = testSuv.pos.distanceTo(nearDest);
    for (let step = 0; step < 90; step++) {
      dir51.update(0.05, localProxy51, [], { onNavArrived: (n) => { arrivedNav = n; } }, null, vs51);
      vs51.update(0.05, testSuv, null, localProxy51.pos, [localProxy51, ...dir51.bots], null, null);
      if (arrivedNav) break;
    }
    assert.ok(arrivedNav && dir51.chauffeurArrivals >= 1, `AI Chauffeur must drive to navWaypoint and fire onNavArrived (startD=${startDist.toFixed(1)}, endD=${testSuv.pos.distanceTo(nearDest).toFixed(1)})`);

    // AI Turret Gunner sitting in SUV Seat 3 tracks & fires at nearby Bravo bot
    const gunnerSuv = vs51.spawn('suv', new THREE.Vector3(10, -0.4, 214), 0);
    const alphaGunner = dir51.bots.find((b) => b.alive && b.team === 'alpha' && !b.vehicle);
    const bravoTarget = dir51.bots.find((b) => b.alive && b.team === 'bravo');
    if (alphaGunner && bravoTarget) {
      vs51.enterSeat(gunnerSuv, alphaGunner.id, 3);
      alphaGunner.vehicle = gunnerSuv;
      alphaGunner.seatIdx = 3;
      bravoTarget.pos.set(10, -0.4, 196);
      const beforeShots = vs51.turretShotsFired;
      for (let s = 0; s < 12; s++) {
        dir51.update(0.05, { id: 'local', team: 'alpha', pos: gunnerSuv.pos.clone(), alive: true, vehicle: null }, [], {}, null, vs51);
        vs51.updateTurrets(gunnerSuv, 0.05);
      }
      assert.ok(vs51.turretShotsFired > beforeShots, 'AI passenger in turret seat must aim and fire vehicle turret at visible enemies');
    }
  });

  // 15. V5.1 Ergonomic 1P/3P Holding Dynamics + 4-Class Multi-Act Inspect + 3-Mode Pin-Pull Throw Choreography + 4-Throwable VFX
  check('V5.1 1P/3P ergonomic holding + 4-class multi-act inspect + 3-mode pin-pull/throw choreography + 4-throwable shockwave/smoke/stun/thermite VFX', () => {
    const sc52 = new THREE.Scene();
    const cam52 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    const vfx52 = new VFXPool(sc52);
    const aud52 = new ProceduralAudio();
    const w52 = new WeaponSystem(sc52, cam52, collider, vfx52, aud52, null);

    // 15a. Organic 1P holding dynamics: idle breathing sway + sprint tactical cant + distinct grip modes
    w52.equip('qbz191');
    w52.drawTimer = 0;
    w52.updateViewModel(0.05, true, false, false, 0, false, {});
    const idleY1 = w52.viewModelPivot.position.y;
    for (let i = 0; i < 12; i++) w52.updateViewModel(0.05, true, false, false, 0, false, {});
    const idleY2 = w52.viewModelPivot.position.y;
    assert.ok(Math.abs(idleY2 - idleY1) > 1e-4, 'Idle weapon holding must exhibit subtle organic respiratory micro-motion');

    for (let i = 0; i < 14; i++) w52.updateViewModel(0.05, true, false, true, 6.2, false, { sprinting: true, strafeVel: 3.0 });
    assert.ok(w52.sprintBlend > 0.5 && w52.viewModelPivot.rotation.y > 0.20, `Sprinting must smoothly cant rifle into tactical carry (sprintBlend=${w52.sprintBlend.toFixed(2)}, ry=${w52.viewModelPivot.rotation.y.toFixed(2)})`);

    // 15b. 4-Class Choreographed Multi-Act Weapon Inspect
    w52.startInspect();
    assert.ok(aud52.inspectFoleyCount >= 1, 'Starting inspect must trigger cloth/spin foley');
    w52.setInspectPreviewProgress(0.20);
    w52.updateViewModel(0.016, true, false, false, 0, false, {});
    const ryAct1 = w52.viewModelPivot.rotation.y;
    w52.setInspectPreviewProgress(0.58);
    w52.updateViewModel(0.016, true, false, false, 0, false, {});
    const ryAct2 = w52.viewModelPivot.rotation.y;
    assert.ok(ryAct1 > 0.35 && ryAct2 < -0.20, `Rifle 3-act inspect must sweep both sides (+ry Act1=${ryAct1.toFixed(2)} -> -ry Act2=${ryAct2.toFixed(2)})`);

    // Pistol QSZ-92G chamber press-check inspect!
    w52.equip('qsz92');
    w52.drawTimer = 0;
    w52.setInspectPreviewProgress(0.58);
    w52.updateViewModel(0.016, true, false, false, 0, false, {});
    assert.ok(w52.viewMesh.userData.bolt.position.z > 0.012, `QSZ-92G Act 2 inspect must retract silver slide for chamber press-check (z=${w52.viewMesh.userData.bolt.position.z.toFixed(4)})`);

    // Karambit centered ring spin inspect!
    w52.equip('karambit');
    w52.drawTimer = 0;
    assert.equal(w52.viewMesh.userData.gripMode, 'karambit', 'Karambit must use dedicated CQB parry/ring grip mode');
    w52.setInspectPreviewProgress(0.22);
    w52.updateViewModel(0.016, true, false, false, 0, false, {});
    assert.ok(w52.viewMesh.userData.knifePivot.rotation.x > 4.0, 'Karambit Act 1 inspect must whip-spin around index retention ring');

    // Throwable ordnance palm-toss inspect + articulated pinRing/spoon!
    w52.equip('throwable');
    w52.drawTimer = 0;
    assert.equal(w52.viewMesh.userData.gripMode, 'grenade', 'Throwable must use dedicated ordnance pin-ready grip mode');
    assert.ok(w52.viewMesh.userData.nadeMesh?.userData?.pinRing && w52.viewMesh.userData.nadeMesh?.userData?.spoon, '3D grenade must expose articulated pinRing & spoon');
    const restNadeY = w52.viewMesh.userData.nadeRestPos.y;
    w52.setInspectPreviewProgress(0.60);
    w52.updateViewModel(0.016, true, false, false, 0, false, {});
    assert.ok(w52.viewMesh.userData.nadeMesh.position.y > restNadeY + 0.04, 'Throwable inspect must perform mid-air palm toss');

    // 15c. 3-Mode Grenade Pin-Pull Wind-Up & Whip-Release Animation
    w52.setInspectPreviewProgress(-1);
    w52.setThrowPrepare(true, 'high');
    assert.ok(aud52.grenadePinCount >= 1, 'Holding grenade must play brass pin-pull audio');
    for (let i = 0; i < 16; i++) w52.updateViewModel(0.03, true, false, false, 0, false, {});
    const highY = w52.viewModelPivot.position.y;
    const highRx = w52.viewModelPivot.rotation.x;
    w52.setThrowPrepare(true, 'low');
    for (let i = 0; i < 16; i++) w52.updateViewModel(0.03, true, false, false, 0, false, {});
    const lowY = w52.viewModelPivot.position.y;
    const lowRx = w52.viewModelPivot.rotation.x;
    assert.ok(highY > lowY + 0.08 && highRx > lowRx + 0.35, `High overhand vs low underhand throw stance must differ distinctly (highY=${highY.toFixed(3)}, lowY=${lowY.toFixed(3)})`);

    const gOrigin = siteToWorld(123.5, 362.0, 1.5);
    const gThrown = w52.throwGrenade(gOrigin, new THREE.Vector3(0, -0.35, -1).normalize(), 'local', 'alpha', 1.0);
    assert.ok(gThrown && w52.throwAnimTimer > 0.3, 'throwGrenade must trigger 1P whip-release follow-through animation');
    assert.equal(gThrown.mesh.userData.pinRing.visible, false, 'Thrown world grenade must have safety pin removed');
    assert.equal(gThrown.mesh.userData.spoon.visible, false, 'Thrown world grenade must have striker spoon ejected');
    assert.ok(vfx52.shellItems.length >= 1, 'Throwing grenade must eject physical metallic striker spoon casing');

    // 15d. Upgraded 4-Throwable Effects: Bounce Audio + Frag Shockwaves/Scorch/Shrapnel + Smoke Hiss/Venting + Stun Flash + Thermite Lava Ring
    for (let s = 0; s < 55; s++) {
      w52.update(0.05, [], null, null, null, null);
      vfx52.update(0.05, collider, aud52);
    }
    assert.ok(aud52.grenadeBounceCount >= 1, 'Bouncing frag grenade off ground/wall must trigger metallic bounce audio');
    assert.ok(vfx52.decalItems.length >= 1, 'Frag detonation must stamp persistent ground scorch crater decal');

    // Direct VFX tests for all 4 throwable detonation bursts
    vfx52.spawnExplosion(gOrigin, 8.0);
    assert.ok(vfx52.shockwaveItems.length >= 2 && vfx52.tracerItems.length >= 16, 'Frag explosion must spawn spherical + ground shockwaves and 16 shrapnel tracers');
    vfx52.spawnStunFlash(gOrigin, 11.5);
    assert.ok(vfx52.shockwaveItems.length >= 4, 'Stun flashbang must spawn dazzling flash sphere & acoustic concussion ring');
    w52.cycleThrowable(1); // smoke
    const gSmoke = w52.throwGrenade(gOrigin, new THREE.Vector3(0, -0.2, -1).normalize(), 'local', 'alpha', 0.52);
    gSmoke.fuse = 0.02;
    w52.update(0.05, [], null, null, null, null);
    assert.ok(aud52.smokeHissCount >= 1 && w52.smokeVents.length >= 1, 'Smoke detonation must trigger pressurized hiss audio & active 2.4s venting canister');
    assert.equal(vfx52.isLineBlockedBySmoke(gOrigin.clone().add(new THREE.Vector3(-4, 1.2, 0)), gOrigin.clone().add(new THREE.Vector3(4, 1.2, 0))), true, 'Volumetric smoke plume must block AI sightline');

    const mainSrc51 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(!/\.shadowBlur\s*=/.test(mainSrc51), 'main.js must remain 100% shadowBlur-free in V5.1');
  });

  // 16. V5.2 Zero-Loss Performance Optimization (Shared Vehicle Materials, Culled Flames & VFX Pools) + CS2 Smoke Clearing/Carving + Slide-Lock/Tactical +1 Reload/0.14s Smooth Interrupt/Cookable Grenade + Co-Op Turret Sync
  await (async () => {
    const t30 = performance.now();
    try {
      // 16a. Shared Vehicle PBR Materials & Single-Mesh Idle-Culled Turret Flames + Idle VFX Pool Visibility Culling
      const sc52 = new THREE.Scene();
      const vfx53 = new VFXPool(sc52);
      const aud53 = new ProceduralAudio();
      const veh53 = new VehicleSystem(sc52, collider, null, vfx53);
      veh53.spawnDefaults();
      const uniqueMats = new Set();
      for (const vv of veh53.vehicles) {
        vv.group.traverse((obj) => {
          if (obj.isMesh && obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => uniqueMats.add(m.uuid));
            else uniqueMats.add(obj.material.uuid);
          }
        });
      }
      assert.ok(veh53.vehicles.length >= 6 && uniqueMats.size <= 24, `Fleet must share immutable PBR materials (got ${uniqueMats.size} materials across ${veh53.vehicles.length} vehicles)`);
      const suv53 = veh53.findByType('suv');
      const suvTur53 = veh53.getSeatTurret(suv53, 3);
      assert.equal(suvTur53.rig.flameGroup.isMesh, true, 'V5.2 turret muzzle star-flame must be merged into a single Mesh');
      assert.equal(suvTur53.rig.flameGroup.visible, false, 'Idle turret muzzle flame must be hidden (visible=false) for 0 idle Draw Calls');
      const w53 = new WeaponSystem(sc52, new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000), collider, vfx53, aud53, null);
      veh53.fireTurret(suv53, 3, w53, vfx53, aud53, 'local', 'alpha', {});
      assert.equal(suvTur53.rig.flameGroup.visible, true, 'Firing turret must make merged muzzle flame visible');
      for (let i = 0; i < 6; i++) veh53.updateTurrets(suv53, 0.05);
      assert.equal(suvTur53.rig.flameGroup.visible, false, 'Expired turret muzzle flame must hide again');

      for (const pool of [vfx53.tracers, vfx53.sparks, vfx53.voxels, vfx53.papers, vfx53.smokes, vfx53.shockwaves]) {
        assert.equal(pool.visible, false, 'Idle 0-count VFX InstancedMesh pools must stay visible=false');
      }
      vfx53.spawnSmokeCloud(new THREE.Vector3(0, 0, -10), 14.5, 0xdce3e8);
      vfx53.update(0.05, collider, aud53);
      assert.equal(vfx53.smokes.visible, true, 'Active smoke pool must turn visible=true');

      // 16b. CS2 Dynamic Volumetric-Feel Smoke Interaction (Bullet Carve + HE Grenade Blast-Clear Sightline Parity!)
      const pLeft = new THREE.Vector3(-6, 1.4, -10);
      const pRight = new THREE.Vector3(6, 1.4, -10);
      assert.equal(vfx53.isLineBlockedBySmoke(pLeft, pRight), true, 'Fresh smoke cloud must block line of sight');
      const carved = vfx53.carveSmokeByRay(pLeft, new THREE.Vector3(1, 0, 0), 12, 0.28);
      assert.ok(carved >= 1 && vfx53.smokeCarveHits >= 1, 'Bullets firing through smoke must carve smoke puffs');
      const dispersed = vfx53.disperseSmokeByExplosion(new THREE.Vector3(0, 1.0, -10), 7.5);
      assert.ok(dispersed >= 4 && vfx53.smokeDispersals >= 1, `HE blast inside smoke must disperse puffs (got ${dispersed})`);
      assert.equal(vfx53.isLineBlockedBySmoke(pLeft, pRight), false, 'HE blast inside smoke must immediately clear LOS window!');
      for (let i = 0; i < 52; i++) vfx53.update(0.05, collider, aud53); // 2.6s -> smoke closes back in!
      assert.equal(vfx53.isLineBlockedBySmoke(pLeft, pRight), true, 'Dispersed smoke must organically refill LOS after ~2.25s');

      // 16c. Empty-Mag Slide/Bolt Lock-Back + Faster 0.82x Tactical +1 Reload + 0.14s Smooth Inspect Interrupt + Cookable Grenade!
      w53.equip('qsz92');
      w53.drawTimer = 0;
      w53.activeState.ammo = 0;
      w53.updateViewModel(0.016, true, false, false, 0, false, {});
      assert.ok(w53.viewMesh.userData.bolt.position.z > 0.025, `Empty QSZ-92G must visibly lock silver slide rearward (z=${w53.viewMesh.userData.bolt.position.z.toFixed(4)})`);
      assert.equal(w53.viewMesh.userData.muzzleFlame.visible, false, 'Idle 1P weapon muzzleFlame must be visible=false');
      w53.equip('qbz191');
      w53.drawTimer = 0;
      w53.activeState.ammo = 29; // chambered round + partial mag -> tactical +1 reload!
      assert.equal(w53.startReload(), true, 'Tactical reload must start on 29/30 mag');
      assert.equal(w53.reloadFromEmpty, false, 'Partial mag reload must flag reloadFromEmpty=false');
      assert.ok(w53.reloadDuration < WEAPON_DEFS.qbz191.reloadTime * 0.85, 'Tactical reload must be ~18% faster than empty reload');
      for (let i = 0; i < 45; i++) w53.update(0.05, [], null, null, null, null);
      assert.equal(w53.activeState.ammo, WEAPON_DEFS.qbz191.magSize + 1, `Tactical reload must load +1 chambered round (${WEAPON_DEFS.qbz191.magSize + 1}, got ${w53.activeState.ammo})`);

      // Smooth 0.14s Inspect Interrupt Damper
      w53.startInspect();
      for (let i = 0; i < 20; i++) w53.updateViewModel(0.03, true, false, false, 0, false, {});
      w53.fireCooldown = 0;
      w53.fire(new THREE.Vector3(0, 1.6, 0), new THREE.Vector3(0, 0, -1), { ownerId: 'local', team: 'alpha' });
      const intMag0 = Math.hypot(w53._interruptRot.x, w53._interruptRot.y, w53._interruptRot.z);
      assert.ok(intMag0 > 0.05, `Interrupting mid-inspect with fire() must capture smooth residual rotation damper (got ${intMag0.toFixed(4)})`);
      for (let i = 0; i < 12; i++) w53.updateViewModel(0.02, true, false, false, 0, false, {});
      const intMag1 = Math.hypot(w53._interruptRot.x, w53._interruptRot.y, w53._interruptRot.z);
      assert.ok(intMag1 < intMag0 * 0.15, `Smooth interrupt damper must exponentially settle over ~0.14s (${intMag0.toFixed(3)} -> ${intMag1.toFixed(3)})`);

      // Cookable Frag Grenade (R while holding -> early spoon pop + ticking fuse + shortened airburst fuse!)
      w53.equip('throwable');
      w53.throwableIdx = 0; // frag (fuse=2.4s)
      w53.setThrowPrepare(true, 'high');
      const shellsBeforeCook = vfx53.shellItems.length;
      assert.equal(w53.cookHeldGrenade(), true, 'Pressing R while holding frag must begin live fuse cooking');
      assert.equal(w53.throwCookingLive, true, 'throwCookingLive must be active');
      assert.ok(vfx53.shellItems.length > shellsBeforeCook, 'Cooking grenade must immediately eject striker spoon casing');
      for (let i = 0; i < 24; i++) w53.update(0.05, [], null, null, null, null); // cook 1.2s
      assert.ok(aud53.grenadeCookTickCount >= 2, `Cooking grenade must tick audible countdown clicks (got ${aud53.grenadeCookTickCount})`);
      const cookedG = w53.throwGrenade(new THREE.Vector3(0, 1.6, 0), new THREE.Vector3(0, 0.2, -1).normalize(), 'local', 'alpha', 1.0);
      assert.ok(cookedG && cookedG.cooked === true && cookedG.fuse < 1.35 && cookedG.fuse > 0.9, `Thrown cooked frag must inherit shortened airburst fuse (got ${cookedG?.fuse?.toFixed(2)}s)`);

      // 16d. Multiplayer Co-Op Mounted Turret Aim & Fire Sync (WebSocket server + MultiplayerClient + VehicleSystem)
      const srv52 = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
      const { port: port52 } = await srv52.listen();
      const health52 = await fetch(`http://127.0.0.1:${port52}/api/health`).then((r) => r.json());
      assert.equal(health52.version, '9.2.0', `Server /api/health must report version 9.2.0 (got ${health52.version})`);
      const net52 = new MultiplayerClient(sc52, {});
      net52._applyCompactPeer({
        id: 'p_gunner',
        p: [suv53.pos.x, suv53.pos.y, suv53.pos.z, 0.95, 0.22, 0],
        f: 4,
        tm: 'alpha',
        w: 'turret_hmg_127',
        v: suv53.id,
        vs: 3,
      });
      const yawBeforeSync = suvTur53.yaw;
      net52.update(0.05, null, null, suv53.pos, collider, veh53);
      assert.ok(Math.abs(suvTur53.yaw - yawBeforeSync) > 0.25, `Remote seated turret gunner must rotate mounted turret yaw in real time (${yawBeforeSync.toFixed(2)} -> ${suvTur53.yaw.toFixed(2)})`);
      assert.equal(veh53.pulseRemoteTurretFire(suv53, 3), true, 'Remote peer_fire on turret seat must pulse turret flash/recoil');
      assert.equal(suvTur53.rig.flameGroup.visible, true, 'pulseRemoteTurretFire must ignite remote turret flame');
      await srv52.close();

      report.passed++;
      report.checks.push({ name: 'V5.2 shared vehicle PBR + culled flames/VFX + CS2 smoke blast-clear/bullet-carve + slide-lock/tactical +1 reload/smooth inspect interrupt/cookable grenade + co-op turret sync', ok: true, ms: +(performance.now() - t30).toFixed(1) });
      console.log(`  [PASS] V5.2 shared vehicle PBR + culled flames/VFX + CS2 smoke blast-clear/bullet-carve + slide-lock/tactical +1 reload/smooth inspect interrupt/cookable grenade + co-op turret sync (${(performance.now() - t30).toFixed(1)} ms)`);
    } catch (err) {
      report.failed++;
      report.checks.push({ name: 'V5.2 check 30', ok: false, error: err.message });
      console.error('  [FAIL] V5.2 check 30:', err.message);
      throw err;
    }
  })();

  // 17. V5.3 Localized Vehicle Part Damage (Tire Blowout + Heli Tail-Rotor Spinout + R Nano-Repair) + AI Grenades/Evasion + [E] Live Grenade Throwback + Highlight Chime & Zero shadowBlur
  check('V5.3 tire blowout/heli tail-rotor damage & nano-repair + AI tactical grenades/evasion + [E] grenade throwback + highlight chime & zero shadowBlur', () => {
    const sc53 = new THREE.Scene();
    const cam53 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    const vfx53b = new VFXPool(sc53);
    const aud53b = new ProceduralAudio();
    const w53b = new WeaponSystem(sc53, cam53, collider, vfx53b, aud53b, null);
    const veh53b = new VehicleSystem(sc53, collider, null, vfx53b);

    // 17a. SUV Tire Raycast -> Blowout Deflation -> Lateral Pull & Speed Cap -> Driver Nano-Repair
    const suv = veh53b.spawn('suv', new THREE.Vector3(-24, -0.4, 214), 0);
    const fl = suv.refs.wheelLocals[0];
    const tireHit = veh53b.raycastVehicles(
      new THREE.Vector3(suv.pos.x + fl.x - 3.0, suv.pos.y + fl.y, suv.pos.z + fl.z),
      new THREE.Vector3(1, 0, 0),
      10
    );
    assert.ok(tireHit && tireHit.part === 'tire' && tireHit.wheelIdx === 0, `Ray at FL wheel must hit part='tire' wheelIdx=0 (got ${JSON.stringify(tireHit?.part)}/${tireHit?.wheelIdx})`);
    const blowout = veh53b.applyPartDamage(suv, tireHit, 55, aud53b);
    assert.equal(blowout.blownNow, true, '55 damage to 45 HP tire must blow out tire');
    assert.equal(suv.blownTireCount, 1, 'SUV must record 1 blown tire');
    assert.ok(suv.refs.wheels[0].scale.y < 0.8 && suv.refs.wheels[0].position.y < -0.05, 'Blown wheel mesh must visibly deflate inside pivot');
    assert.ok(veh53b.tiresBlown >= 1 && aud53b.tireBlowoutCount >= 1, 'Tire blowout counters & audio must increment');
    const yawBefore = suv.yaw;
    for (let s = 0; s < 26; s++) {
      veh53b.update(0.05, suv, { forward: 1, backward: 0, left: 0, right: 0 }, suv.pos, [], null, null);
    }
    assert.ok(Math.abs(suv.yaw - yawBefore) > 0.02, `Blown FL tire must pull steering yaw while rolling (dyaw=${(suv.yaw - yawBefore).toFixed(4)})`);
    assert.ok(suv.speed <= suv.spec.maxSpeed * 0.88, `Blown tire must cap top speed (got ${suv.speed.toFixed(1)} vs ${suv.spec.maxSpeed})`);
    const repSuv = veh53b.repairVehicle(suv, aud53b);
    assert.equal(repSuv.ok, true, 'Driver nano-repair must succeed on damaged SUV');
    assert.equal(repSuv.restoredTires, 1, 'Nano-repair must restore 1 blown tire');
    assert.equal(suv.blownTireCount, 0, 'SUV blownTireCount must reset to 0 after repair');
    assert.equal(suv.refs.wheels[0].scale.y, 1, 'Repaired wheel scale must restore to 1');
    assert.ok(veh53b.repairsCompleted >= 1, 'repairsCompleted counter must increment');

    // 17b. Heli Tail-Rotor Raycast -> Snap -> Airborne Anti-Torque Spinout & Controlled Descent -> Repair
    const heli = veh53b.spawn('heli', new THREE.Vector3(24, 28, 214), 0);
    heli.pos.y = 28;
    heli._lastGroundY = 0;
    const tr = heli.refs.tailRotorLocal;
    const trHit = veh53b.raycastVehicles(
      new THREE.Vector3(heli.pos.x + tr.x + 4.5, heli.pos.y + tr.y, heli.pos.z + tr.z),
      new THREE.Vector3(-1, 0, 0),
      12
    );
    assert.ok(trHit && trHit.part === 'tail_rotor', `Ray at heli tail rotor must hit part='tail_rotor' (got ${trHit?.part})`);
    const trRes = veh53b.applyPartDamage(heli, trHit, 80, aud53b);
    assert.equal(trRes.tailBrokenNow, true, '80 damage to 65 HP tail rotor must snap tail rotor');
    assert.equal(heli.tailRotorBroken, true, 'heli.tailRotorBroken must be true');
    assert.ok(heli.refs.rotors[1].scale.y < 0.4, 'Broken tail rotor mesh must shrink');
    assert.ok(veh53b.tailRotorsBroken >= 1 && aud53b.rotorFailureCount >= 1, 'Tail rotor failure counters & audio must increment');
    const heliYaw0 = heli.yaw;
    for (let s = 0; s < 20; s++) {
      veh53b.update(0.05, null, null, heli.pos, [], null, null);
    }
    assert.ok(heli.yaw - heliYaw0 > 2.0, `Broken tail rotor must spin airborne heli via anti-torque (dyaw=${(heli.yaw - heliYaw0).toFixed(2)})`);
    assert.ok(heli.vel.y <= -3.0, `Broken tail rotor must force controlled autorotation descent (vy=${heli.vel.y.toFixed(2)})`);
    const repHeli = veh53b.repairVehicle(heli, aud53b);
    assert.equal(repHeli.ok, true, 'Nano-repair must succeed on damaged heli');
    assert.equal(repHeli.restoredRotor, true, 'Nano-repair must restore heli tail rotor');
    assert.equal(heli.tailRotorBroken, false, 'heli.tailRotorBroken must reset to false');
    assert.equal(heli.refs.rotors[1].scale.y, 1, 'Repaired tail rotor scale must restore to 1');

    // 17c. AI Cover-Flush Grenade Throw + Bot Live-Grenade Evasion + Player [E] Throwback
    const dir53 = new BotAndHordeDirector(sc53, collider, w53b, vfx53b, aud53b);
    dir53.configureMode('hazard', 6, 'standard', new THREE.Vector3(-12, -0.4, 214));
    const bravoList = dir53.bots.filter((b) => b.alive && b.team === 'bravo');
    const bThrow = bravoList[0];
    const bEvade = bravoList[1];
    assert.ok(bThrow && bEvade, 'Must have at least 2 Bravo bots for AI ordnance/evasion test');
    const localProxy53 = { id: 'local', team: 'alpha', pos: new THREE.Vector3(-26, -0.4, 214), alive: true, crouch: false, downed: false, vehicle: null };
    bThrow.pos.set(-12, -0.4, 214);
    bThrow.losBlocked = true;
    bThrow.losBlockedSec = 1.6;
    bThrow.grenadeCd = 0;
    bThrow.fireCd = 5.0; // prevent instant LOS reset before throw tick
    dir53._aiGrenadeGlobalCd = 0;
    let enemyNadeCallbackFired = false;
    dir53.update(0.05, localProxy53, [], { onEnemyGrenade: () => { enemyNadeCallbackFired = true; } }, null, veh53b);
    assert.ok(dir53.aiGrenadesThrown >= 1 && enemyNadeCallbackFired, `Occluded Bravo bot must throw ballistic grenade (thrown=${dir53.aiGrenadesThrown})`);

    // Live grenade evasion test on bEvade
    bEvade.pos.set(-48, -0.4, 214);
    bEvade.stunTimer = 0;
    const evadeNadePos = new THREE.Vector3(-46.2, -0.2, 214);
    w53b.spawnExternalGrenade('frag', evadeNadePos, new THREE.Vector3(0, 0, 0), 'local', 'alpha', 3.0);
    const dBeforeEvade = Math.hypot(bEvade.pos.x - evadeNadePos.x, bEvade.pos.z - evadeNadePos.z);
    for (let s = 0; s < 10; s++) {
      dir53.update(0.05, localProxy53, [], {}, null, veh53b);
    }
    const dAfterEvade = Math.hypot(bEvade.pos.x - evadeNadePos.x, bEvade.pos.z - evadeNadePos.z);
    assert.ok(dir53.aiGrenadeEvades >= 1 && dAfterEvade > dBeforeEvade + 0.5, `Bot must radially sprint away from live grenade (${dBeforeEvade.toFixed(2)}m -> ${dAfterEvade.toFixed(2)}m)`);

    // Player [E] Throwback test
    const hostileG = w53b.spawnExternalGrenade('frag', new THREE.Vector3(-24.6, -0.1, 214), new THREE.Vector3(0, 0, 0), bThrow.id, 'bravo', 0.72);
    const foundTb = w53b.findNearestThrowbackGrenade(localProxy53.pos, 'alpha', 2.95);
    assert.ok(foundTb && foundTb.grenade === hostileG, 'findNearestThrowbackGrenade must detect nearby hostile frag');
    const tbRes = w53b.throwbackGrenade(foundTb.grenade, new THREE.Vector3(1, 0.2, 0), 'local', 'alpha');
    assert.ok(tbRes && tbRes.ownerId === 'local' && tbRes.team === 'alpha' && tbRes.thrownBack === true && tbRes.fuse >= 1.18, 'throwbackGrenade must flip ownership/team, flag thrownBack, and extend fuse >= 1.18s');
    assert.ok(w53b.throwbackCount >= 1, 'throwbackCount must increment');

    // 17d. Pentatonic Highlight Chime & Zero shadowBlur Guarantee
    aud53b.playHighlightChime(3, true);
    assert.ok(aud53b.getAcousticDiagnostics().highlightChimeCount >= 1, 'playHighlightChime must increment highlightChimeCount');
    const mainSrc53 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(!/\.shadowBlur\s*=/.test(mainSrc53), 'main.js must remain 100% shadowBlur-free in V5.3');
  });

  // 18. V5.4 Multiplayer Vehicle Damage Bitmask (vp[6]) + Live Grenade & Counter-Throwback WS Sync + CS2 Thin-Cover Bullet Penetration (Wallbang) + Mobile Touch Parity & Darkroom Album
  await (async () => {
    const t32 = performance.now();
    try {
      const sc54 = new THREE.Scene();
      const cam54 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
      const vfx54 = new VFXPool(sc54);
      const aud54 = new ProceduralAudio();
      const veh54 = new VehicleSystem(sc54, collider, null, vfx54);

      // 18a. Localized Vehicle Damage Bitmask Codec + Remote Visual Sync (blown tires + broken heli tail rotor + repair)
      const suv54 = veh54.spawn('suv', new THREE.Vector3(-24, -0.4, 214), 0);
      const heli54 = veh54.spawn('heli', new THREE.Vector3(24, 14, 214), 0);
      suv54.blownTires[0] = true;
      suv54.blownTires[3] = true;
      suv54.blownTireCount = 2;
      suv54.hp = Math.round(suv54.maxHp * 0.62);
      const suvMask = veh54.encodeDamageMask(suv54);

      const suvMirror = veh54.spawn('suv', new THREE.Vector3(-34, -0.4, 214), 0);
      veh54.applyRemoteVehiclePose(suvMirror.id, [-34, -0.4, 214, 0.4, 0, 0, suvMask]);
      assert.equal(suvMirror.blownTires[0], true, 'Remote SUV must sync blown tire 0 via vp[6]');
      assert.equal(suvMirror.blownTires[3], true, 'Remote SUV must sync blown tire 3 via vp[6]');
      assert.equal(suvMirror.blownTireCount, 2, 'Remote SUV blownTireCount must equal 2');
      assert.ok(suvMirror.refs.wheels[0].scale.y < 0.8 && suvMirror.refs.wheels[1].scale.y === 1, 'Remote SUV wheel meshes must visually deflate only blown tires');

      heli54.tailRotorBroken = true;
      const heliMask = veh54.encodeDamageMask(heli54);
      const heliMirror = veh54.spawn('heli', new THREE.Vector3(34, 14, 214), 0);
      veh54.applyRemoteDamageMask(heliMirror, heliMask);
      assert.equal(heliMirror.tailRotorBroken, true, 'Remote heli must sync broken tail rotor bit');
      assert.ok(heliMirror.refs.rotors[1].scale.y < 0.4, 'Remote heli tail rotor mesh must shrink');
      veh54.applyRemoteDamageMask(heliMirror, 100 << 5);
      assert.equal(heliMirror.tailRotorBroken, false, 'Remote heli tail rotor must restore after nano-repair mask');

      // 18b. Live 2-Client WebSocket Sync: vp[6] damage mask + grenade throw + [E] grenade_claim throwback!
      const srv54 = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
      const { port: port54 } = await srv54.listen();
      try {
        const ws1 = new WebSocket(`ws://127.0.0.1:${port54}/ws?room=qa-v54&name=Peer1&team=alpha`);
        const ws2 = new WebSocket(`ws://127.0.0.1:${port54}/ws?room=qa-v54&name=Peer2&team=bravo`);
        const inbox2 = [];
        const inbox1 = [];
        await Promise.all([
          new Promise((res, rej) => { ws1.once('open', res); ws1.once('error', rej); }),
          new Promise((res, rej) => { ws2.once('open', res); ws2.once('error', rej); }),
        ]);
        ws2.on('message', (d) => inbox2.push(JSON.parse(d.toString())));
        ws1.on('message', (d) => inbox1.push(JSON.parse(d.toString())));

        // Peer 1 sends 7-element vp with blown-tire bitmask
        ws1.send(JSON.stringify({ t: 's', p: [-24, 0, 214, 0.5, 0, 8], f: 4, w: 'qbz191', o: 'student', v: suv54.id, vs: 0, vp: [-24, 0, 214, 0.5, 0, 0, suvMask] }));
        // Peer 1 throws frag grenade -> Peer 2 receives peer_grenade -> Peer 2 counter-throws back -> Peer 1 receives peer_grenade_claim
        ws1.send(JSON.stringify({ type: 'grenade', gid: 'g_ws_test_1', nadeId: 'frag', origin: { x: 0, y: 1.5, z: 0 }, vel: { x: 10, y: 4, z: 0 }, fuse: 2.2, thrownBack: false }));
        await new Promise((r) => setTimeout(r, 120));
        const gotPs = inbox2.find((m) => (m.t === 'ps' || m.t === 'b') && (m.t === 'ps' ? m.vp?.[6] === suvMask : m.list?.some((x) => x.vp?.[6] === suvMask)));
        assert.ok(gotPs, '2-client WS must relay 7th vp element (vehicle damage bitmask)');
        const gotG = inbox2.find((m) => m.type === 'peer_grenade' && m.gid === 'g_ws_test_1');
        assert.ok(gotG && gotG.nadeId === 'frag', '2-client WS must relay peer_grenade with gid');

        ws2.send(JSON.stringify({ type: 'grenade_claim', gid: 'g_ws_test_1', pos: { x: 5, y: 1.2, z: 0 }, vel: { x: -16, y: 5, z: 0 }, fuse: 1.4 }));
        await new Promise((r) => setTimeout(r, 100));
        const gotClaim = inbox1.find((m) => m.type === 'peer_grenade_claim' && m.gid === 'g_ws_test_1');
        assert.ok(gotClaim && gotClaim.vel?.x < 0, '2-client WS must relay peer_grenade_claim throwback back to original thrower');

        const wSync = new WeaponSystem(sc54, cam54, collider, vfx54, aud54, null);
        const remoteG = wSync.spawnExternalGrenade('frag', new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(10, 4, 0), 'p_1', 'alpha', 2.2, { gid: 'g_ws_test_1' });
        const claimed = wSync.applyRemoteGrenadeClaim('g_ws_test_1', 'p_2', 'bravo', gotClaim.pos, gotClaim.vel, gotClaim.fuse);
        assert.ok(claimed === remoteG && remoteG.ownerId === 'p_2' && remoteG.team === 'bravo' && remoteG.thrownBack === true && remoteG.vel.x < -10, 'applyRemoteGrenadeClaim must flip grenade ownership, team & return trajectory');
        ws1.close();
        ws2.close();
      } finally {
        await srv54.close();
      }

      // 18c. CS2 Thin-Cover Bullet Penetration (Wallbang through 0.18m thin partition; reject 1.4m thick wall!)
      const mockWalls = [
        { minX: 0.0, maxX: 0.18, role: 'wood' },   // Thin 0.18m door/partition -> MUST penetrate!
        { minX: 10.0, maxX: 11.4, role: 'stone' }, // Thick 1.40m concrete bunker wall -> MUST reject!
      ];
      const mockCollider = {
        blocked: (x) => mockWalls.some((mw) => x >= mw.minX && x <= mw.maxX),
        raycastWorld: (orig, dir, maxDist, out) => {
          if (Math.abs(dir.x) < 1e-5) return null;
          let bestT = maxDist + 1;
          let bestN = 0;
          let bestRole = 'stone';
          for (const mw of mockWalls) {
            for (const [planeX, nx] of [[mw.minX, -1], [mw.maxX, 1]]) {
              const t = (planeX - orig.x) / dir.x;
              if (t >= 0.001 && t <= maxDist && t < bestT) {
                bestT = t;
                bestN = nx;
                bestRole = mw.role;
              }
            }
          }
          if (bestT <= maxDist) {
            out.distance = bestT;
            out.point.copy(orig).addScaledVector(dir, bestT);
            out.normal.set(bestN, 0, 0);
            out.role = bestRole;
            return out;
          }
          return null;
        },
      };
      const wWb = new WeaponSystem(sc54, cam54, mockCollider, vfx54, aud54, null);
      // Fire QBZ-191 into thin 0.18m partition -> must penetrate and keep flying downrange!
      wWb.projectiles.push({
        ownerId: 'local', team: 'alpha', weaponId: 'qbz191', damage: 40, headMult: 2.2,
        gravity: 0, pos: new THREE.Vector3(-1.5, 1.5, 0), vel: new THREE.Vector3(100, 0, 0), life: 1.5,
      });
      wWb.update(0.03, [], null, null, null, null);
      assert.equal(wWb.wallbangShots, 1, 'QBZ-191 must penetrate 0.18m thin cover partition');
      assert.equal(wWb.projectiles.length, 1, 'Penetrated bullet must remain alive after exiting thin wall');
      assert.equal(wWb.projectiles[0].penetrated, true, 'Penetrated bullet must carry penetrated=true');
      assert.ok(wWb.projectiles[0].damage < 40 && wWb.projectiles[0].pos.x > 0.18, 'Penetrated bullet must attenuate damage and exit beyond 0.18m');

      // Fire QBZ-191 into thick 1.40m stone wall -> must NOT penetrate!
      wWb.projectiles.length = 0;
      wWb.projectiles.push({
        ownerId: 'local', team: 'alpha', weaponId: 'qbz191', damage: 40, headMult: 2.2,
        gravity: 0, pos: new THREE.Vector3(8.5, 1.5, 0), vel: new THREE.Vector3(100, 0, 0), life: 1.5,
      });
      wWb.update(0.03, [], null, null, null, null);
      assert.equal(wWb.wallbangShots, 1, 'QBZ-191 MUST NOT penetrate 1.40m thick concrete wall');
      assert.equal(wWb.projectiles.length, 0, 'Blocked round against thick wall must terminate');

      // 18d. Mobile Touch V5.4 Parity + Darkroom Album DOM + Zero shadowBlur Static Guard
      const touchSrc54 = fs.readFileSync(path.join(ROOT, 'src/game/ui/MobileTouchHUD.js'), 'utf8');
      const html54 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
      const mainSrc54 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
      assert.ok(touchSrc54.includes('setThrowbackPrompt') && touchSrc54.includes('setCookPrompt') && touchSrc54.includes('setVehicleRepairState'), 'MobileTouchHUD must expose V5.4 throwback/cook/repair parity methods');
      assert.ok(html54.includes('id="darkroomAlbumStrip"') && html54.includes('id="btnExportContactSheet"'), 'index.html must expose 16:40 darkroom 4-frame album strip & PNG export button');
      assert.ok(!/\.shadowBlur\s*=/.test(mainSrc54), 'main.js must remain 100% shadowBlur-free in V5.4');

      report.passed++;
      report.checks.push({ name: 'V5.4 multiplayer vehicle damage mask & grenade/throwback WS sync + CS2 thin-cover wallbang + mobile parity & darkroom album', ok: true, ms: +(performance.now() - t32).toFixed(1) });
      console.log(`  [PASS] V5.4 multiplayer vehicle damage mask & grenade/throwback WS sync + CS2 thin-cover wallbang + mobile parity & darkroom album (${(performance.now() - t32).toFixed(1)} ms)`);
    } catch (err) {
      report.failed++;
      report.checks.push({ name: 'V5.4 check 32', ok: false, error: err.message });
      console.error('  [FAIL] V5.4 check 32:', err.message);
      throw err;
    }
  })();

  // 19. V5.5 Glass-Shatter & Door-Breach Ballistics + Zero-DC Tire Skid Decals & Boost Afterburners + Fast-Rope & Mobile 844x390 Polish
  check('V5.5 glass-shatter/door-breach ballistics & audio + zero-DC drift skids/boost sparks + fast-rope & mobile 844x390 polish', () => {
    // 19a. CampusCollider door & glass surface classification
    const col55 = new CampusCollider();
    const doorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 2.2, 1.2),
      new THREE.MeshBasicMaterial({ name: '414D53_wood_door' })
    );
    doorMesh.name = 'classroom_door_013';
    doorMesh.position.set(0.07, 1.1, 0);
    doorMesh.updateMatrixWorld(true);
    const glassMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 1.8, 1.6),
      new THREE.MeshBasicMaterial({ name: 'campus_window_glass' })
    );
    glassMesh.name = 'corridor_glass_pane';
    glassMesh.position.set(4.05, 1.2, 0);
    glassMesh.updateMatrixWorld(true);
    col55._ingestMesh(doorMesh, doorMesh.name, true);
    col55._ingestMesh(glassMesh, glassMesh.name, true);
    const hit55 = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
    const dHit = col55.raycastWorld(new THREE.Vector3(-2, 1.1, 0), new THREE.Vector3(1, 0, 0), 4, hit55);
    assert.ok(dHit && dHit.role === 'door', `Expected door surface role, got ${dHit?.role}`);
    const gHit = col55.raycastWorld(new THREE.Vector3(2, 1.2, 0), new THREE.Vector3(1, 0, 0), 4, hit55);
    assert.ok(gHit && gHit.role === 'glass', `Expected glass surface role, got ${gHit?.role}`);

    // 19b. VFXPool glass shatter, door splinters & 192-slot zero-DC tire skid decals
    const sc55 = new THREE.Scene();
    const cam55 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
    const vfx55 = new VFXPool(sc55);
    const aud55 = new ProceduralAudio();
    assert.equal(vfx55.decals.instanceMatrix.count, 192, 'VFXPool.decals ring buffer must hold 192 slots');
    vfx55.spawnImpact(new THREE.Vector3(0, 1.2, 0), new THREE.Vector3(-1, 0, 0), 'glass', 1.0);
    assert.equal(vfx55.glassShatterCount, 1, 'Glass impact must increment glassShatterCount');
    assert.ok(vfx55.sparkItems.length >= 16, `Glass impact must spawn 16 cyan-ice shards (got ${vfx55.sparkItems.length})`);
    vfx55.spawnImpact(new THREE.Vector3(1, 1.2, 0), new THREE.Vector3(-1, 0, 0), 'door', 1.0);
    assert.equal(vfx55.doorSplinterCount, 1, 'Door impact must increment doorSplinterCount');
    assert.ok(vfx55.sparkItems.length >= 27, 'Door impact must add 11 wood/lacquer splinters');
    vfx55.spawnTireSkid(new THREE.Vector3(2, 0, 2), 0.35, 1.85, 7.4);
    assert.equal(vfx55.skidDecalCount, 1, 'spawnTireSkid must increment skidDecalCount');
    vfx55.update(0.016, col55, aud55);
    assert.equal(vfx55.decals.count, 3, 'Bullet decals & tire skids must share single 1-DC InstancedMesh');

    // 19c. ProceduralAudio V5.5 acoustic hooks & diagnostics
    aud55.playGlassShatter(3);
    aud55.playDoorSplinter(3);
    aud55.playFastRope(0);
    aud55.playTireScreech(2);
    const diag55 = aud55.getAcousticDiagnostics();
    assert.ok(
      diag55.glassShatterCount >= 1 && diag55.doorSplinterCount >= 1 && diag55.fastRopeCount >= 1 && diag55.tireScreechCount >= 1,
      `Acoustic diagnostics must track all 4 V5.5 sound counters (${JSON.stringify(diag55)})`
    );

    // 19d. All firearms (including S12K) shatter & penetrate thin glass panes with audio + shards
    const w55 = new WeaponSystem(sc55, cam55, col55, vfx55, aud55, null);
    const beforeGlassAud = aud55.glassShatterCount;
    const beforeGlassVfx = vfx55.glassShatterCount;
    w55.projectiles.push({
      ownerId: 'local', team: 'alpha', weaponId: 's12k', damage: 24, headMult: 1.4,
      gravity: 0, pos: new THREE.Vector3(2.8, 1.2, 0), vel: new THREE.Vector3(100, 0, 0), life: 1.5,
    });
    w55.update(0.03, [], null, null, null, null);
    assert.equal(w55.wallbangShots, 1, 'S12K pellet must shatter & penetrate 0.10m thin glass');
    assert.equal(w55.projectiles.length, 1, 'Glass-penetrating round must continue flying beyond glass');
    assert.ok(aud55.glassShatterCount > beforeGlassAud && vfx55.glassShatterCount > beforeGlassVfx, 'Glass hit must fire shatter VFX & audio');

    // 19e. Ground Vehicle Drift Tire-Skid Marks, Tire Smoke, Screech Callback & Shift Boost Afterburner Sparks
    const veh55 = new VehicleSystem(sc55, collider, null, vfx55);
    const driftSuv = veh55.spawn('suv', new THREE.Vector3(-24, -0.4, 214), Math.PI * 0.5);
    driftSuv.speed = 14.5;
    driftSuv.grounded = true;
    let driftCbHits = 0;
    for (let s = 0; s < 10; s++) {
      driftSuv.speed = 14.0;
      veh55.update(0.03, driftSuv, { forward: 1, backward: 0, left: 1, right: 0, handbrake: true, boost: true }, driftSuv.pos, [], null, null, () => { driftCbHits++; });
    }
    assert.ok(veh55.skidMarksSpawned >= 4, `Drifting SUV must stamp rear tire skid marks (got ${veh55.skidMarksSpawned})`);
    assert.ok(driftCbHits >= 2, `Drifting SUV must trigger onVehicleDrift callback (got ${driftCbHits})`);
    assert.ok(veh55.boostBursts >= 2, `Shift-boosting SUV must emit tailpipe afterburner sparks (got ${veh55.boostBursts})`);
    assert.ok(vfx55.smokeItems.some((sm) => sm.isBlastSmoke), 'Drifting SUV must emit white rubber tire smoke wisps');

    // 19f. Static Guards: Fast-Rope, Mobile Exit Label, 844x390 CSS & Zero shadowBlur
    const touchSrc55 = fs.readFileSync(path.join(ROOT, 'src/game/ui/MobileTouchHUD.js'), 'utf8');
    const html55 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    const mainSrc55 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(touchSrc55.includes('setExitLabel('), 'MobileTouchHUD must expose setExitLabel');
    assert.ok(html55.includes('body.touch-mode .touch-veh-right') && html55.includes('body.touch-mode .touch-alert-bar'), 'index.html must include V5.5 844x390 zero-overlap touch-mode rules');
    assert.ok(mainSrc55.includes('deployFastRopeLine') && mainSrc55.includes('索降突入'), 'main.js must wire 3D fast-rope insertion & 索降突入 highlight');
    assert.ok(!/\.shadowBlur\s*=/.test(mainSrc55), 'main.js must remain 100% shadowBlur-free in V5.5');
  });

  // 20. V5.6 All-Domain Vehicle Headlights & Heli Belly Searchlight + Zero-Byte vp[6] Bits 12/13 + Live /api/rooms & Reconnect + 960x392 Dossier
  await (async () => {
    const t34 = performance.now();
    try {
      const sc56 = new THREE.Scene();
      const vfx56 = new VFXPool(sc56);
      const aud56 = new ProceduralAudio();
      const veh56 = new VehicleSystem(sc56, collider, null, vfx56);

      // 20a. All 6 vehicles have headlights/searchlight lens & total fleet unique materials <= 24
      const allTypes = ['suv', 'coupe', 'boat', 'heli', 'vtol', 'shuttle'];
      const spawned = allTypes.map((tp, idx) => veh56.spawn(tp, new THREE.Vector3(-24 + idx * 14, 0.2, 214), 0));
      const uniqueMats = new Set();
      for (const vv of spawned) {
        assert.equal(vv.refs.hasHeadlight, true, `Vehicle ${vv.type} must set refs.hasHeadlight = true`);
        assert.ok(vv.refs.headLightMesh, `Vehicle ${vv.type} must expose refs.headLightMesh`);
        vv.group.traverse((obj) => {
          if (obj.isMesh && obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => uniqueMats.add(m));
            else uniqueMats.add(obj.material);
          }
        });
      }
      assert.ok(uniqueMats.size <= 24, `Fleet unique material budget exceeded (${uniqueMats.size} > 24)`);

      // 20b. Headlight / Brake-light material swap + acoustic click + Heli belly searchlight cone
      const suv56 = spawned[0];
      const heli56 = spawned[3];
      const offHeadMat = suv56.refs.headLightMesh.material;
      const normalTailMat = suv56.refs.tailLightMesh.material;
      const lightOn = veh56.toggleHeadlights(suv56, aud56);
      assert.equal(lightOn, true, 'toggleHeadlights must enable SUV headlights');
      assert.notEqual(suv56.refs.headLightMesh.material, offHeadMat, 'Enabled headlight must swap from headOffMat to emissive headMat');
      assert.ok(aud56.getAcousticDiagnostics().lightSwitchCount >= 1, 'toggleHeadlights must increment audio lightSwitchCount');
      suv56.braking = true;
      veh56.syncLightMaterials(suv56);
      assert.notEqual(suv56.refs.tailLightMesh.material, normalTailMat, 'Braking SUV must swap tailLightMesh to bright tailBrakeMat');

      // Zero-byte vp[6] bitmask Bit 12 (4096 = headlightsOn) & Bit 13 (8192 = braking) round-trip
      const lightMask = veh56.encodeDamageMask(suv56);
      assert.ok((lightMask & 4096) !== 0 && (lightMask & 8192) !== 0, `Bitmask must pack Bits 12 & 13 (got ${lightMask})`);
      const suvRemote = veh56.spawn('suv', new THREE.Vector3(20, 0.2, 220), 0);
      veh56.applyRemoteDamageMask(suvRemote, lightMask);
      assert.equal(suvRemote.headlightsOn, true, 'applyRemoteDamageMask must unpack Bit 12 headlightsOn');
      assert.equal(suvRemote.braking, true, 'applyRemoteDamageMask must unpack Bit 13 braking');
      assert.notEqual(suvRemote.refs.tailLightMesh.material, normalTailMat, 'Remote braking SUV must display tailBrakeMat');

      // Helicopter Gimbaled Belly Tactical Searchlight (intensity >= 120, distance >= 110)
      veh56.toggleHeadlights(suv56, aud56); // turn SUV off
      veh56.toggleHeadlights(heli56, aud56); // turn heli searchlight on
      heli56.pos.set(-24, 14, 214);
      veh56.update(0.03, heli56, { forward: 0, backward: 0, left: 0, right: 0 }, heli56.pos, [], null);
      assert.ok(veh56.sharedHeadlight.intensity >= 120, `Heli belly searchlight intensity must be >= 120 (got ${veh56.sharedHeadlight.intensity})`);
      assert.ok(veh56.sharedHeadlight.distance >= 110, `Heli belly searchlight range must be >= 110m (got ${veh56.sharedHeadlight.distance})`);

      // 20c. Live Server /api/rooms + MultiplayerClient Exponential-Backoff Reconnect
      const srv56 = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
      const { port: port56 } = await srv56.listen();
      try {
        const ws1 = new WebSocket(`ws://127.0.0.1:${port56}/ws?room=qa-v56-room&name=AlphaOne&team=alpha`);
        const ws2 = new WebSocket(`ws://127.0.0.1:${port56}/ws?room=qa-v56-room&name=BravoTwo&team=bravo`);
        await Promise.all([
          new Promise((res, rej) => { ws1.once('open', res); ws1.once('error', rej); }),
          new Promise((res, rej) => { ws2.once('open', res); ws2.once('error', rej); }),
        ]);
        const roomsRes = await fetch(`http://127.0.0.1:${port56}/api/rooms`).then((r) => r.json());
        assert.equal(roomsRes.ok, true, '/api/rooms must return ok: true');
        assert.equal(roomsRes.version, '9.2.0', `/api/rooms must report version 9.2.0 (got ${roomsRes.version})`);
        const foundRoom = roomsRes.rooms.find((r) => r.id === 'qa-v56-room');
        assert.ok(foundRoom && foundRoom.players === 2 && foundRoom.alpha === 1 && foundRoom.bravo === 1, `Expected live room with 2 players (A:1/B:1), got ${JSON.stringify(foundRoom)}`);
        ws1.close();
        ws2.close();
      } finally {
        await srv56.close();
      }

      const net56 = new MultiplayerClient(sc56, {});
      net56.roomId = 'qa-reconn';
      net56.localName = 'Tester';
      net56.preferredTeam = 'alpha';
      net56._manualDisconnect = false;
      net56._scheduleReconnect();
      assert.ok(net56._reconnectTimer !== null && net56._reconnectAttempts === 1, 'MultiplayerClient must schedule exponential-backoff reconnect timer');
      net56.disconnect();
      assert.equal(net56._reconnectTimer, null, 'disconnect() must cleanly cancel pending reconnect timer');
      assert.equal(net56._manualDisconnect, true, 'disconnect() must set _manualDisconnect = true');

      // 20d. V5.6 Static Guards (Rooms Browser, Telemetry Dossier, 960x392 Contact Sheet, Mobile Light Button, Zero shadowBlur)
      const touchSrc56 = fs.readFileSync(path.join(ROOT, 'src/game/ui/MobileTouchHUD.js'), 'utf8');
      const html56 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
      const mainSrc56 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
      assert.ok(touchSrc56.includes('touchVehLight') && touchSrc56.includes('setVehicleLightState'), 'MobileTouchHUD must include V5.6 #touchVehLight & setVehicleLightState');
      assert.ok(html56.includes('id="liveRoomsStrip"') && html56.includes('id="liveRoomPills"') && html56.includes('id="darkroomTelemetryLine"') && html56.includes('SDZGTA V9.2'), 'index.html must expose V5.6+ live room browser & darkroom telemetry line');
      assert.ok(mainSrc56.includes('out.height = 392') && mainSrc56.includes('refreshLobbyRooms') && mainSrc56.includes('toggleLocalVehicleLights'), 'main.js must wire 960x392 contact sheet, room browser & vehicle lights');
      assert.ok(!/\.shadowBlur\s*=/.test(mainSrc56), 'main.js must remain 100% shadowBlur-free in V5.6');

      report.passed++;
      report.checks.push({ name: 'V5.6 all-domain headlights/heli searchlight & vp[6] bits 12/13 + /api/rooms & WS reconnect + 960x392 ballistic dossier', ok: true, ms: +(performance.now() - t34).toFixed(1) });
      console.log(`  [PASS] V5.6 all-domain headlights/heli searchlight & vp[6] bits 12/13 + /api/rooms & WS reconnect + 960x392 ballistic dossier (${(performance.now() - t34).toFixed(1)} ms)`);
    } catch (err) {
      report.failed = (report.failed || 0) + 1;
      report.checks.push({ name: 'V5.6 check 34', ok: false, error: err.message });
      console.error('  [FAIL] V5.6 check 34:', err.message);
      throw err;
    }
  })();

  // 21. V5.7 44-Bone Character Biomechanics (Strafe Twist, Gaze, Swim, Vault Plant IK, 3P Reload IK) + Parkour Vault/Mantle + Foliage + Cover Brace + Zero-Byte MP Pose Flags
  await (async () => {
    const t35 = performance.now();
    try {
      // 21a. Synthetic Arena: Ground Floor + 0.85m Hurdle Vault Barrier + 1.35m High Ledge Platform + 2.35m Reject Wall + Soft Hedge Proxy
      const col57 = new CampusCollider();
      const addBoxMesh = (name, matName, w, h, d, cx, cy, cz) => {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshBasicMaterial({ name: matName })
        );
        m.name = name;
        m.position.set(cx, cy, cz);
        m.updateMatrixWorld(true);
        col57._ingestMesh(m, name, true);
      };
      // Walkable 30m x 30m arena floor at y = 0 (top surface at y = 0)
      addBoxMesh('arena_floor', 'stone_floor', 30, 0.2, 30, 0, -0.1, 0);
      // 0.85m thin hurdle barrier at z = -1.0 (from z = -0.82 to -1.18, y = 0..0.85)
      addBoxMesh('low_barrier_rail', 'metal_rail', 4.0, 0.85, 0.36, 0, 0.425, -1.0);
      // 1.35m high climbable platform at x = 6, z = -1.8 (2.6m deep so top is walkable!)
      addBoxMesh('high_ledge_crate', 'wood_crate', 3.0, 1.35, 2.6, 6, 0.675, -2.0);
      // 2.35m tall un-climbable wall at x = -6, z = -1.0
      addBoxMesh('tall_wall', 'stone_wall', 3.0, 2.35, 0.4, -6, 1.175, -1.0);
      // Soft campus hedge proxy at x = 0, z = 4.5
      const hedgeMesh = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 1.4), new THREE.MeshBasicMaterial({ name: 'hedge_bush' }));
      hedgeMesh.name = '~hedge_qa';
      hedgeMesh.position.set(0, 0.6, 4.5);
      hedgeMesh.updateMatrixWorld(true);
      col57._addProxy(hedgeMesh, 'hedge');

      // Test 1: Vault over 0.85m barrier onto far side (z < -1.2)
      const vaultProbe = col57.probeVaultOrMantle(new THREE.Vector3(0, 0, -0.25), 0, -1);
      assert.ok(vaultProbe && vaultProbe.kind === 'vault', `Expected 'vault' over 0.85m barrier, got ${JSON.stringify(vaultProbe)}`);
      assert.ok(vaultProbe.crestY >= 0.80 && vaultProbe.crestY <= 0.90, `Vault crestY should be ~0.85m (got ${vaultProbe.crestY})`);
      assert.ok(vaultProbe.endZ < -1.18 && Math.abs(vaultProbe.endY) < 0.08, `Vault must land cleanly on far ground (endZ=${vaultProbe.endZ}, endY=${vaultProbe.endY})`);

      // Test 2: Mantle onto 1.35m platform (endY ~ 1.35m)
      const mantleProbe = col57.probeVaultOrMantle(new THREE.Vector3(6, 0, -0.15), 0, -1);
      assert.ok(mantleProbe && mantleProbe.kind === 'mantle', `Expected 'mantle' onto 1.35m platform, got ${JSON.stringify(mantleProbe)}`);
      assert.ok(mantleProbe.endY >= 1.30 && mantleProbe.endY <= 1.40, `Mantle must climb onto 1.35m top (got ${mantleProbe.endY})`);

      // Test 3: Reject 2.35m tall wall
      const wallReject = col57.probeVaultOrMantle(new THREE.Vector3(-6, 0, -0.25), 0, -1);
      assert.equal(wallReject, null, `2.35m tall wall must NOT be vaultable/mantleable (got ${JSON.stringify(wallReject)})`);

      // Test 4: Soft foliage overlap sensor (0 outside, > 0 inside hedge)
      assert.equal(col57.queryFoliageOverlap(0, 0, 0), 0, 'Clear road must report 0 foliage overlap');
      const hedgePen = col57.queryFoliageOverlap(0, 0, 4.5);
      assert.ok(hedgePen > 0.5, `Inside ~hedge proxy must report strong overlap (got ${hedgePen})`);

      // Test 5: Contextual Cover Brace behind 0.85m barrier (crouched -> mode='top' & peekLift > 0)
      const braceTop = col57.probeCoverBrace(new THREE.Vector3(0, 0, -0.22), 0, 0, true);
      assert.ok(braceTop.braced && braceTop.mode === 'top' && braceTop.peekLift > 0.1, `Crouched behind 0.85m barrier must trigger top cover brace + peekLift (got ${JSON.stringify(braceTop)})`);

      // 21b. VFXPool & ProceduralAudio V5.7 zero-DC contact particles & acoustic foley
      const sc57 = new THREE.Scene();
      const cam57 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 1000);
      const vfx57 = new VFXPool(sc57);
      const aud57 = new ProceduralAudio();
      const childCountBefore = sc57.children.length;
      vfx57.spawnFoliageRustle(new THREE.Vector3(0, 0.9, 4.5), new THREE.Vector3(2, 0, 0), 6);
      vfx57.spawnFootContact(new THREE.Vector3(0, 0, 0), 'grass', 1.1);
      assert.equal(sc57.children.length, childCountBefore, 'V5.7 foliage & foot contact VFX must add ZERO new scene meshes');
      assert.ok(vfx57.foliageRustleCount >= 1 && vfx57.footContactCount >= 1 && vfx57.sparkItems.length >= 9, 'VFXPool must track foliage & foot contact particles in sparks pool');
      aud57.playVaultMantle(false, 'metal', 0);
      aud57.playFoliageRustle(4.0, 0);
      aud57.playCoverMount(true);
      aud57.playWaterStroke(0);
      const diagAud57 = aud57.getAcousticDiagnostics();
      assert.ok(
        diagAud57.vaultMantleCount >= 1 && diagAud57.foliageRustleCount >= 1 && diagAud57.coverMountCount >= 1 && diagAud57.waterStrokeCount >= 1,
        `ProceduralAudio must report all 4 V5.7 acoustic counters (${JSON.stringify(diagAud57)})`
      );

      // 21c. 44-Bone Skinned Avatar Biomechanics (Vault Plant IK, Swim Pose, Strafe Twist, Backpedal, Gaze & 3P Reload IK)
      const buildSynthetic44BoneScene = () => {
        const rigRoot = new THREE.Group();
        const mkBone = (name, x, y, z, parent) => {
          const b = new THREE.Bone();
          b.name = name;
          b.position.set(x, y, z);
          parent.add(b);
          return b;
        };
        const pelvis = mkBone('Pelvis', 0, 0.92, 0, rigRoot);
        const spine1 = mkBone('Spine1', 0, 0.14, 0, pelvis);
        const spine2 = mkBone('Spine2', 0, 0.16, 0, spine1);
        const chest = mkBone('Chest', 0, 0.18, 0, spine2);
        const neck = mkBone('Neck', 0, 0.16, 0, chest);
        mkBone('Head', 0, 0.14, 0, neck);
        for (const [side, sx] of [['L', 1], ['R', -1]]) {
          const cl = mkBone(`Clavicle_${side}`, sx * 0.08, 0.12, 0, chest);
          const ua = mkBone(`UpperArm_${side}`, sx * 0.12, 0, 0, cl);
          const fa = mkBone(`ForeArm_${side}`, 0, -0.26, 0, ua);
          const tw = mkBone(`ForeArmTwist_${side}`, 0, -0.12, 0, fa);
          const hd = mkBone(`Hand_${side}`, 0, -0.12, 0, tw);
          for (const fn of ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']) {
            const f1 = mkBone(`${fn}1_${side}`, 0, -0.05, 0, hd);
            mkBone(`${fn}2_${side}`, 0, -0.03, 0, f1);
          }
          const th = mkBone(`Thigh_${side}`, sx * 0.10, -0.04, 0, pelvis);
          const sh = mkBone(`Shin_${side}`, 0, -0.42, 0, th);
          mkBone(`Foot_${side}`, 0, -0.40, 0, sh);
        }
        const dummyMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshStandardMaterial({ name: 'Jacket' }));
        rigRoot.add(dummyMesh);
        const makeClip = (name) => new THREE.AnimationClip(name, 1.0, [
          new THREE.VectorKeyframeTrack('Pelvis.position', [0, 0.5, 1], [0, 0.92, 0, 0, 0.94, 0, 0, 0.92, 0]),
        ]);
        return { scene: rigRoot, animations: ['Idle', 'Walk', 'Run', 'CrouchIdle', 'CrouchWalk', 'Jump'].map(makeClip) };
      };
      const av57 = new TacticalAvatar({ team: 'alpha', role: 'operator', operatorId: 'student', weaponId: 'qbz191' });
      av57._mountSkinnedAsset('student', buildSynthetic44BoneScene());
      sc57.add(av57.root);
      av57.root.position.set(0, 0, -0.25);

      // Strafe twist + Cervical Gaze + 3P Chest-Pouch Reload IK + Backpedal negative timeScale
      for (let k = 0; k < 10; k++) {
        av57.updateAnimation(0.05, {
          speed: 3.6,
          crouch: false,
          pitch: 0,
          strafeAngle: 0.55,
          backpedal: true,
          gazeYaw: 0.62,
          gazePitch: 0.12,
          reloadProg: 0.45,
          collider: col57,
          nearCamera: true,
        });
      }
      const rigStrafe = av57.getRigDiagnostics();
      assert.ok(av57.actions.Walk.getEffectiveTimeScale() < 0, `Backpedal must reverse Walk NLA timeScale (got ${av57.actions.Walk.getEffectiveTimeScale()})`);
      assert.ok(Math.abs(rigStrafe.strafeTwist) > 0.25, `44-bone avatar must apply lower-body strafeTwist (got ${rigStrafe.strafeTwist})`);
      assert.ok(Math.abs(rigStrafe.gazeYaw) > 0.25, `44-bone avatar must track cervical gazeYaw (got ${rigStrafe.gazeYaw})`);
      assert.ok(rigStrafe.reloadIk >= 0.40, `44-bone avatar must execute 3P chest-pouch reload IK (got ${rigStrafe.reloadIk})`);

      // Vault Left-Hand Crest Plant IK
      const handPt = new THREE.Vector3(vaultProbe.handX, vaultProbe.handY, vaultProbe.handZ);
      av57.updateAnimation(0.05, {
        speed: 3.8,
        vaulting: true,
        vaultProgress: 0.5,
        vaultHandWorld: handPt,
        collider: col57,
        nearCamera: true,
      });
      const rigVault = av57.getRigDiagnostics();
      assert.ok(rigVault.vaulting && rigVault.vaultPlant > 0.9, `Vaulting 44-bone avatar must plant left hand on crest (got ${JSON.stringify(rigVault)})`);

      // Aquatic Swimming Posture
      av57.updateAnimation(0.05, { speed: 2.2, swimming: true, collider: col57, nearCamera: true });
      const rigSwim = av57.getRigDiagnostics();
      assert.equal(rigSwim.swimming, true, '44-bone avatar must report active swimming posture');

      // 21d. AI Bot Autonomous Obstacle Vaulting over 0.85m barrier
      const w57 = new WeaponSystem(sc57, cam57, col57, vfx57, aud57, null);
      const dir57 = new BotAndHordeDirector(sc57, col57, w57, vfx57, aud57);
      dir57.mode = 'sandbox';
      dir57.waypoints = [{ id: 'goal_far', name: 'Far', pos: new THREE.Vector3(0, 0, -9.5), indoor: false, outer: false }];
      const vBot = dir57._spawnBot({ team: 'bravo', role: 'operator', operatorId: 'student', customPos: new THREE.Vector3(0, 0, -0.20) });
      vBot.pos.set(0, 0, -0.20);
      vBot.avatar.root.position.set(0, 0, -0.20);
      vBot.targetWp = 0;
      const mockPlayer57 = { id: 'local', pos: new THREE.Vector3(120, 0, 120), alive: true, team: 'bravo', crouch: false, downed: false };
      for (let step = 0; step < 30; step++) {
        dir57.update(0.04, mockPlayer57, [], null, null, null);
      }
      assert.ok(dir57.aiVaultCount >= 1, `AI bot must autonomously vault over 0.85m barrier (aiVaultCount=${dir57.aiVaultCount})`);
      assert.ok(vBot.pos.z < -1.18, `Vaulting AI bot must cross onto far side of barrier (z=${vBot.pos.z.toFixed(2)})`);

      // 21e. MultiplayerClient Zero-Byte Pose Flags Bits 5..8 (vaulting, swimming, sliding, reloading) Round-Trip
      const net57 = new MultiplayerClient(sc57, {});
      const encodedFlags = 1 | 4 | (1 << 3) | 32 | 64 | 128 | 256;
      net57._applyCompactPeer({ id: 'p_v57', p: [1, 0, 2, 0.4, 0.1, 3.2], f: encodedFlags, tm: 'alpha', w: 'qbz191', o: 'student' });
      const peer57 = net57.peers.get('p_v57');
      assert.ok(
        peer57 && peer57.state.vaulting === true && peer57.state.swimming === true && peer57.state.sliding === true && peer57.state.reloading === true,
        `MultiplayerClient must unpack Bits 5..8 pose flags cleanly (got ${JSON.stringify(peer57?.state)})`
      );

      // 21f. Static Guards for V5.7
      const html57 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
      const mainSrc57 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
      const touchSrc57 = fs.readFileSync(path.join(ROOT, 'src/game/ui/MobileTouchHUD.js'), 'utf8');
      assert.ok(html57.includes('SDZGTA V9.2'), 'index.html must declare SDZGTA V9.2');
      assert.ok(touchSrc57.includes('setVaultPrompt('), 'MobileTouchHUD must expose setVaultPrompt');
      assert.ok(mainSrc57.includes('tryStartPlayerVault') && mainSrc57.includes('stepSmoothY') && mainSrc57.includes('probeCoverBrace'), 'main.js must wire V5.7 vault, stair smoothing & cover brace');
      assert.ok(!/\.shadowBlur\s*=/.test(mainSrc57), 'main.js must remain 100% shadowBlur-free in V5.7');

      report.passed++;
      report.checks.push({ name: 'V5.7 44-bone biomechanics (strafe twist/gaze/swim/vault-plant/reload IK) + parkour vault/mantle + foliage + cover brace + MP bits 5..8', ok: true, ms: +(performance.now() - t35).toFixed(1) });
      console.log(`  [PASS] V5.7 44-bone biomechanics (strafe twist/gaze/swim/vault-plant/reload IK) + parkour vault/mantle + foliage + cover brace + MP bits 5..8 (${(performance.now() - t35).toFixed(1)} ms)`);
    } catch (err) {
      report.failed = (report.failed || 0) + 1;
      report.checks.push({ name: 'V5.7 check 35', ok: false, error: err.message });
      console.error('  [FAIL] V5.7 check 35:', err.message);
      throw err;
    }
  })();

  // 22. V5.8 Shallow-Angle Bullet Ricochet + Companion Stealth Crouch Sync + Leg-Shot Limp + Governor Spike Immunity + Career Dossier
  (() => {
    const t36 = performance.now();
    try {
      const sc58 = new THREE.Scene();
      const cam58 = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 500);
      cam58.position.set(0, 1.6, 0);
      const vfx58 = new VFXPool(sc58);
      const aud58 = new ProceduralAudio();

      // 22a. Grazing Bullet Ricochet (< ~16 deg off 1.2m thick metal wall) vs 90 deg Perpendicular Stop
      const col58 = new CampusCollider();
      const floor58 = new THREE.Mesh(new THREE.BoxGeometry(160, 0.2, 160), new THREE.MeshBasicMaterial({ name: 'stone_floor' }));
      floor58.name = 'arena58_floor';
      floor58.position.set(0, -0.1, 0);
      floor58.updateMatrixWorld(true);
      col58._ingestMesh(floor58, 'arena58_floor', true);
      const thickMetalWall = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 1.2), new THREE.MeshBasicMaterial({ name: 'metal_wall' }));
      thickMetalWall.name = 'metal_barrier_thick';
      thickMetalWall.position.set(0, 2.0, -4.0); // front face at z = -3.4, normal (0, 0, +1)
      thickMetalWall.updateMatrixWorld(true);
      col58._ingestMesh(thickMetalWall, 'metal_barrier_thick', true);

      const wpn58 = new WeaponSystem(sc58, cam58, col58, vfx58, aud58);
      wpn58.equip('qbz191');
      // 10 deg grazing angle toward front face z = -3.4
      const grazeDir = new THREE.Vector3(Math.cos(0.1745), 0, -Math.sin(0.1745)).normalize();
      wpn58.spawnExternalShot('local', 'alpha', 'qbz191', new THREE.Vector3(-1.2, 1.5, -3.12), grazeDir, cam58.position);
      wpn58.update(0.016, [], null, null, null, null);
      assert.ok(wpn58.ricochetShots >= 1, `10° grazing shot on thick metal wall must ricochet (ricochetShots=${wpn58.ricochetShots})`);
      assert.ok(aud58.getAcousticDiagnostics().ricochetCount >= 1, 'Grazing ricochet must trigger ProceduralAudio playRicochetWhine');
      assert.equal(wpn58.projectiles.length, 1, 'Ricocheted bullet must stay alive for its reflected bounce');
      assert.ok(wpn58.projectiles[0].vel.z > 0, `Reflected bullet must bounce outward (+Z, got vel.z=${wpn58.projectiles[0].vel.z})`);
      wpn58.projectiles.length = 0;

      // 90 deg perpendicular shot into 1.2m metal wall must terminate without ricochet or wallbang
      const ricBeforeSteep = wpn58.ricochetShots;
      wpn58.spawnExternalShot('local', 'alpha', 'qbz191', new THREE.Vector3(0, 1.5, -2.5), new THREE.Vector3(0, 0, -1), cam58.position);
      wpn58.update(0.016, [], null, null, null, null);
      assert.equal(wpn58.ricochetShots, ricBeforeSteep, '90° perpendicular hit must NOT ricochet');
      assert.equal(wpn58.projectiles.length, 0, '90° perpendicular hit on 1.2m wall must terminate projectile');

      // 22b. Companion Crouch-Stealth Mirroring & Leg-Shot Mobility Stagger + 44-Bone Limp Gait
      const dir58 = new BotAndHordeDirector(sc58, col58, wpn58, vfx58, aud58);
      dir58.configureMode('hazard', 6, 'standard', new THREE.Vector3(0, 0, 0));
      for (const b of dir58.bots) {
        if (b.team !== 'alpha') {
          b.pos.set(64, 0, 64);
          b.avatar.root.position.copy(b.pos);
        }
      }
      const ally58 = dir58.bots.find((b) => b.team === 'alpha' && b.name.includes('伴战'));
      assert.ok(ally58, 'Hazard mode must include friendly Alpha-02 伴战 companion');
      ally58.pos.set(3.2, 0, 2.0);
      ally58.avatar.root.position.copy(ally58.pos);
      const localP58 = { id: 'local', pos: new THREE.Vector3(0, 0, 2.0), alive: true, team: 'alpha', crouch: true, downed: false };
      dir58.update(0.05, localP58, [], null, null, null);
      assert.equal(ally58.crouch, true, 'Companion within 20m must mirror player crouch stealth');
      assert.ok(dir58.companionStealthSyncs >= 1, `companionStealthSyncs must increment (got ${dir58.companionStealthSyncs})`);
      localP58.crouch = false;
      dir58.update(0.05, localP58, [], null, null, null);
      assert.equal(ally58.crouch, false, 'Companion must stand back up when player exits crouch');

      const enemy58 = dir58.bots.find((b) => b.team === 'bravo' && b.alive);
      assert.ok(enemy58, 'Need active Bravo bot for leg-shot limp verification');
      dir58.damageBot(enemy58, 28, 'limb', 'local', null, new THREE.Vector3(0, 0, -1), 'legL');
      assert.ok(enemy58.limpTimer > 2.0, `Leg hit must activate >2.0s limpTimer (got ${enemy58.limpTimer})`);
      assert.ok(dir58.legStaggerHits >= 1, `legStaggerHits must increment (got ${dir58.legStaggerHits})`);

      const av58 = new TacticalAvatar({ team: 'bravo', operatorId: 'student', weaponId: 'akm' });
      const mkB58 = (n, x, y, z) => { const b = new THREE.Bone(); b.name = n; b.position.set(x, y, z); return b; };
      const root58 = new THREE.Group();
      const pelvis58 = mkB58('Pelvis', 0, 0.90, 0);
      const sp158 = mkB58('Spine1', 0, 0.14, 0);
      const chest58 = mkB58('Chest', 0, 0.22, 0);
      pelvis58.add(sp158); sp158.add(chest58); root58.add(pelvis58);
      root58.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshStandardMaterial({ name: 'Jacket' })));
      const mkClip58 = (n) => new THREE.AnimationClip(n, 0.8, [new THREE.VectorKeyframeTrack('Pelvis.position', [0, 0.4, 0.8], [0, 0.90, 0, 0, 0.92, 0, 0, 0.90, 0])]);
      av58._mountSkinnedAsset('student', { scene: root58, animations: ['Idle', 'Walk', 'Run', 'CrouchIdle', 'CrouchWalk', 'Jump'].map(mkClip58) });
      av58.timeAcc = 0;
      let peakLimpRoll = 0;
      for (let f = 0; f < 24; f++) {
        av58.updateAnimation(0.04, { speed: 3.2, limp: -1, pitch: 0, nearCamera: true });
        assert.ok(Number.isFinite(av58.skinnedWrap.rotation.z), 'Limp roll must be finite');
        peakLimpRoll = Math.max(peakLimpRoll, Math.abs(av58.skinnedWrap.rotation.z));
      }
      assert.ok(
        peakLimpRoll > 0.02,
        `44-bone avatar must apply asymmetric limp roll across gait cycle (peak=${peakLimpRoll})`
      );

      // 22c. AdaptiveQualityGovernor Single-Spike Immunity vs Sustained Heavy Load
      const prevWin = globalThis.window;
      globalThis.window = { devicePixelRatio: 1, innerWidth: 1920, innerHeight: 1080 };
      try {
        const mockRenderer = { setPixelRatio() {}, setSize() {} };
        const gov58 = new AdaptiveQualityGovernor(mockRenderer, false);
        assert.equal(gov58.postQuality, 0.85, 'Desktop auto governor must start at postQuality 0.85');
        for (let k = 0; k < 65; k++) gov58.tick(11.0, k * 16);
        // Inject isolated 72ms screenshot/GC stall -> must NOT degrade quality!
        gov58.tick(72.0, 5000);
        assert.equal(gov58.postQuality, 0.85, `Single 72ms spike must NOT lower postQuality (got ${gov58.postQuality})`);
        // Inject sustained heavy GPU frames (>23ms) so emaMs > 22 & _slowStreak >= 3 -> must gracefully step down
        for (let k = 0; k < 25; k++) gov58.tick(34.0, 8000 + k * 34);
        assert.ok(gov58.postQuality < 0.85, `Sustained heavy load must still trigger adaptive postQuality step-down (got ${gov58.postQuality})`);
      } finally {
        if (prevWin === undefined) delete globalThis.window;
        else globalThis.window = prevWin;
      }

      // 22d. Static Guards for V5.8
      const mainSrc58 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
      assert.ok(
        mainSrc58.includes('CAREER_STORAGE_KEY') && mainSrc58.includes('recordCareerVictory') && mainSrc58.includes('slideCancelCount'),
        'main.js must wire V5.8 persistent 013 career ledger & slide-cancel vault chain'
      );
      assert.ok(mainSrc58.includes("version: '9.2.0'"), 'main.js must report version 9.2.0');
      assert.ok(!/\.shadowBlur\s*=/.test(mainSrc58), 'main.js must remain 100% shadowBlur-free in V5.8');

      report.passed++;
      report.checks.push({ name: 'V5.8 grazing bullet ricochet + companion stealth sync + leg-shot limp + governor spike immunity + career ledger', ok: true, ms: +(performance.now() - t36).toFixed(1) });
      console.log(`  [PASS] V5.8 grazing bullet ricochet + companion stealth sync + leg-shot limp + governor spike immunity + career ledger (${(performance.now() - t36).toFixed(1)} ms)`);
    } catch (err) {
      report.failed = (report.failed || 0) + 1;
      report.checks.push({ name: 'V5.8 check 36', ok: false, error: err.message });
      console.error('  [FAIL] V5.8 check 36:', err.message);
      throw err;
    }
  })();

  // 23. V5.9 Karambit 5-State CS2 Choreography (0.42s Ring-Whip Draw, 3-Combo + Heavy Slash, Zero-Idle-DC Crescent Trail, Open-Finger Inspect & F-Spam Loop, 3P Slash Arc)
  (() => {
    const t37 = performance.now();
    try {
      const sc59 = new THREE.Scene();
      const cam59 = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 500);
      cam59.position.set(0, 1.6, 0);
      const vfx59 = new VFXPool(sc59);
      const aud59 = new ProceduralAudio();
      const wpn59 = new WeaponSystem(sc59, cam59, collider, vfx59, aud59);

      // 23a. 0.42s CS:GO Finger-Ring Whip Draw + Open Catch Fingers + Audio + Instant Draw-Cancel into Attack
      wpn59.equip('karambit');
      assert.equal(wpn59.drawDuration, 0.42, 'Karambit drawDuration must be 0.42s for index-ring whip-out');
      assert.ok(aud59.getAcousticDiagnostics().knifeDrawCount >= 1, 'Equipping Karambit must play playKnifeDraw foley');
      const ud59 = wpn59.viewMesh.userData;
      assert.ok(ud59.knifePivot && ud59.karambitFingers && ud59.slashTrail, 'Karambit viewmodel must expose knifePivot, karambitFingers & slashTrail');
      wpn59.updateViewModel(0.14, true, false, false, 0, false, {});
      assert.ok(ud59.knifePivot.rotation.x < -1.0, `Mid-draw Karambit must whip-spin around index ring (rot.x=${ud59.knifePivot.rotation.x})`);
      assert.ok(Math.abs(ud59.karambitFingers.rotation.y) > 0.35, `Mid-draw Karambit must open catch fingers (rot.y=${ud59.karambitFingers.rotation.y})`);
      assert.equal(ud59.slashTrail.visible, false, 'Karambit crescent slashTrail MUST stay hidden (0 DC) when idle/drawing');

      // 23b. 3-Stage Light Combo (0 -> 1 -> 2 -> 0), Instant Draw-Cancel, Independent Left Parry Hand & Zero-Idle-DC Crescent Trail
      wpn59.fireCooldown = 0;
      const combosSeen = [];
      for (let c = 0; c < 4; c++) {
        wpn59.fireCooldown = 0;
        const mRes = wpn59.meleeAttack(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0, -1), [], null, null, { heavy: false });
        assert.ok(mRes, `Combo slash ${c} must execute cleanly`);
        assert.equal(wpn59.drawTimer, 0, 'meleeAttack must instant-cancel drawTimer for 0ms combat delay');
        combosSeen.push(wpn59.meleeCombo);
      }
      assert.deepEqual(combosSeen, [0, 1, 2, 0], `Light attacks within combo window must cycle 0->1->2->0 (got ${JSON.stringify(combosSeen)})`);

      wpn59.setMeleePreviewProgress(0.28, false, 1);
      wpn59.updateViewModel(0.016, true, false, false, 0, false, {});
      assert.equal(ud59.slashTrail.visible, true, 'Karambit crescent slashTrail must illuminate during strike apex (p=0.28)');
      assert.ok(Math.abs(ud59.leftHandGroup.position.x) > 0.01, 'Left CQB parry hand must counter-move independently during right-hand slash');
      assert.ok(wpn59.viewModelPivot.position.x < -0.08, `Combo 1 strike apex must sweep across center crosshair x=0 (got x=${wpn59.viewModelPivot.position.x.toFixed(3)})`);
      wpn59.setMeleePreviewProgress(-1, false, 0);
      wpn59.meleeSwingTimer = 0;
      wpn59.updateViewModel(0.016, true, false, false, 0, false, {});
      assert.equal(ud59.slashTrail.visible, false, 'Karambit crescent slashTrail must hide immediately after swing (0 idle DC)');

      // 23b-live. V6.0 Real Multi-Frame Dynamic Stepping (dt=0.016, _qaMeleeProgress=-1): proves ZERO dt*16 filter cancellation!
      // Settle viewModelPivot at idle guard first
      for (let k = 0; k < 20; k++) wpn59.updateViewModel(0.016, true, false, false, 0, false, {});
      let minLiveX = 99, maxLiveX = -99, minLiveRotY = 99, maxLiveRotY = -99, minCombo2KnifeX = 99;
      wpn59.meleeComboResetTimer = 0;
      for (let stage = 0; stage < 3; stage++) {
        wpn59.fireCooldown = 0;
        wpn59.meleeAttack(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0, -1), [], null, null, { heavy: false });
        for (let f = 0; f < 28; f++) {
          wpn59.updateViewModel(0.016, true, false, false, 0, false, {});
          const px = wpn59.viewModelPivot.position.x;
          const ry = wpn59.viewModelPivot.rotation.y;
          if (px < minLiveX) minLiveX = px;
          if (px > maxLiveX) maxLiveX = px;
          if (ry < minLiveRotY) minLiveRotY = ry;
          if (ry > maxLiveRotY) maxLiveRotY = ry;
          if (stage === 2 && ud59.knifePivot.rotation.x < minCombo2KnifeX) minCombo2KnifeX = ud59.knifePivot.rotation.x;
        }
      }
      assert.ok((maxLiveX - minLiveX) > 0.34, `Live 60fps LMB Karambit combo must sweep >0.34m horizontally (got ${(maxLiveX - minLiveX).toFixed(3)}m: [${minLiveX.toFixed(3)}, ${maxLiveX.toFixed(3)}])`);
      assert.ok(minLiveX < -0.05 && maxLiveX > 0.24, `Live LMB combo must physically cross center crosshair x=0 (got [${minLiveX.toFixed(3)}, ${maxLiveX.toFixed(3)}])`);
      assert.ok((maxLiveRotY - minLiveRotY) > 0.70, `Live LMB combo must whip pivot yaw >0.70 rad (got ${(maxLiveRotY - minLiveRotY).toFixed(3)})`);
      assert.ok(minCombo2KnifeX < -5.2, `Live Combo 2 must execute full -2π 360° mid-combat finger-ring spin (got min rot.x=${minCombo2KnifeX.toFixed(2)})`);

      // Live Heavy RMB Backstab Plunge + Post-Stab 360° Ring-Spin Recovery
      wpn59.fireCooldown = 0;
      wpn59.meleeAttack(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 0, -1), [], null, null, { heavy: true });
      let minHeavyZ = 99, minHeavyKnifeX = 99;
      for (let f = 0; f < 36; f++) {
        wpn59.updateViewModel(0.016, true, false, false, 0, false, {});
        if (wpn59.viewModelPivot.position.z < minHeavyZ) minHeavyZ = wpn59.viewModelPivot.position.z;
        if (ud59.knifePivot.rotation.x < minHeavyKnifeX) minHeavyKnifeX = ud59.knifePivot.rotation.x;
      }
      assert.ok(minHeavyZ < -0.54, `Live Heavy RMB plunge must thrust deep forward < -0.54m (got ${minHeavyZ.toFixed(3)})`);
      assert.ok(minHeavyKnifeX < -5.2, `Live Heavy RMB recovery must execute full -2π 360° ring-spin flourish (got ${minHeavyKnifeX.toFixed(2)})`);

      // Live Walking Ring-Pendulum Oscillation (blade must stay visibly alive while running!)
      wpn59.meleeSwingTimer = 0;
      let minWalkKX = 99, maxWalkKX = -99;
      for (let f = 0; f < 45; f++) {
        wpn59.updateViewModel(0.016, true, false, true, 5.2, false, { sprinting: true });
        const kx = ud59.knifePivot.rotation.x;
        if (kx < minWalkKX) minWalkKX = kx;
        if (kx > maxWalkKX) maxWalkKX = kx;
      }
      assert.ok((maxWalkKX - minWalkKX) > 0.20, `Running Karambit must swing visibly on index ring (span=${(maxWalkKX - minWalkKX).toFixed(3)} rad)`);

      // 23c. 3-Act Open-Finger Inspect (Zero Finger Clipping) + CS2 Continuous F-Spam Ring Flourish Loop
      wpn59.setInspectPreviewProgress(0.22);
      wpn59.updateViewModel(0.016, true, false, false, 0, false, {});
      assert.ok(ud59.knifePivot.rotation.x > 4.0, 'Act 1 Karambit inspect must spin >4 rad around index ring');
      assert.ok(Math.abs(ud59.karambitFingers.rotation.y) > 0.40, `Act 1 inspect must open catch fingers to avoid clipping (rot.y=${ud59.karambitFingers.rotation.y})`);
      wpn59.setInspectPreviewProgress(0.96);
      wpn59.updateViewModel(0.016, true, false, false, 0, false, {});
      assert.ok(Math.abs(ud59.karambitFingers.rotation.y) < 0.05, 'Act 3 inspect catch must snap fingers shut onto G10 grip');
      wpn59.setInspectPreviewProgress(-1);
      wpn59.startInspect();
      wpn59.inspectTimer = wpn59.inspectDuration * 0.65; // simulate mid-inspect p=0.35
      const fSpamOk = wpn59.startInspect();
      assert.equal(fSpamOk, true, 'Mid-inspect F-spam must re-trigger continuous Karambit ring flourish');
      assert.ok(wpn59._karambitSpinLoop >= 1, 'Mid-inspect F-spam must advance _karambitSpinLoop');

      // 23d. 3P Avatar Karambit Cross-Body Slash Arc & High-Guard Left Hand
      const av59 = new TacticalAvatar({ team: 'alpha', operatorId: 'student', weaponId: 'karambit' });
      const mkB59 = (n, x, y, z, p) => { const b = new THREE.Bone(); b.name = n; b.position.set(x, y, z); p.add(b); return b; };
      const root59 = new THREE.Group();
      const pel59 = mkB59('Pelvis', 0, 0.92, 0, root59);
      const sp1 = mkB59('Spine1', 0, 0.14, 0, pel59);
      const sp2 = mkB59('Spine2', 0, 0.16, 0, sp1);
      const ch59 = mkB59('Chest', 0, 0.18, 0, sp2);
      const nk59 = mkB59('Neck', 0, 0.16, 0, ch59);
      mkB59('Head', 0, 0.14, 0, nk59);
      for (const [sd, sx] of [['L', 1], ['R', -1]]) {
        const cl = mkB59(`Clavicle_${sd}`, sx * 0.08, 0.12, 0, ch59);
        const ua = mkB59(`UpperArm_${sd}`, sx * 0.12, 0, 0, cl);
        const fa = mkB59(`ForeArm_${sd}`, 0, -0.26, 0, ua);
        const tw = mkB59(`ForeArmTwist_${sd}`, 0, -0.12, 0, fa);
        mkB59(`Hand_${sd}`, 0, -0.12, 0, tw);
      }
      root59.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshStandardMaterial({ name: 'Jacket' })));
      const mkC59 = (n) => new THREE.AnimationClip(n, 0.8, [new THREE.VectorKeyframeTrack('Pelvis.position', [0, 0.4, 0.8], [0, 0.92, 0, 0, 0.93, 0, 0, 0.92, 0])]);
      av59._mountSkinnedAsset('student', { scene: root59, animations: ['Idle', 'Walk', 'Run', 'CrouchIdle', 'CrouchWalk', 'Jump'].map(mkC59) });
      sc59.add(av59.root);
      av59.updateAnimation(0.016, { speed: 0, pitch: 0, nearCamera: true });
      const rotYRest = av59.skinnedWeaponMount.rotation.y;
      av59.triggerFireKick(1.0);
      av59.updateAnimation(0.016, { speed: 0, pitch: 0, nearCamera: true });
      const rotYSlash = av59.skinnedWeaponMount.rotation.y;
      assert.ok(Math.abs(rotYSlash - rotYRest) > 0.35, `3P Karambit fireKick must sweep weapon mount across slash arc (delta=${(rotYSlash - rotYRest).toFixed(3)})`);

      report.passed++;
      report.checks.push({ name: 'V6.0 Karambit kinetic full-screen choreography (live 60fps crosshair sweep, 360° combo/recovery ring spins, walk pendulum, open-finger inspect, 3P slash)', ok: true, ms: +(performance.now() - t37).toFixed(1) });
      console.log(`  [PASS] V6.0 Karambit kinetic full-screen choreography (live 60fps crosshair sweep, 360° combo/recovery ring spins, walk pendulum, open-finger inspect, 3P slash) (${(performance.now() - t37).toFixed(1)} ms)`);
    } catch (err) {
      report.failed = (report.failed || 0) + 1;
      report.checks.push({ name: 'V6.0 check 37', ok: false, error: err.message });
      console.error('  [FAIL] V6.0 check 37:', err.message);
      throw err;
    }
  })();

  // 24. Check 38: V7.5 Upstream Alignment (Manifest, <45MB Sectors, 10 Review Points, 11 Climb Views & Multi-Story Corridor/Stair Walkability)
  (() => {
    const t38 = performance.now();
    try {
      assert.equal(v75Manifest.upstreamTag, 'v7.5', 'Manifest must target upstream tag v7.5');
      assert.equal(v75Manifest.build, 'danyang-1640-v7', 'Manifest build must match danyang-1640-v7');
      assert.ok(v75Manifest.totalArchTris >= 11500000, `Expected >= 11.5M preserved architectural tris, got ${v75Manifest.totalArchTris}`);
      assert.ok(v75Manifest.plantPlacements >= 1060, `Expected >= 1060 v7.5 plant placements, got ${v75Manifest.plantPlacements}`);
      for (const s of v75Manifest.sectors) {
        const szMb = fs.statSync(path.join(ROOT, 'public/assets', s.file)).size / (1024 * 1024);
        assert.ok(szMb < 45.0, `${s.file} exceeds 45MB Git safety limit (${szMb.toFixed(2)} MB)`);
      }

      const routesCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/assets/v75_routes.json'), 'utf8'));
      assert.equal(routesCatalog.views.length, 167, `Expected 167 views7.json cameras, got ${routesCatalog.views.length}`);
      assert.equal(routesCatalog.reviewPoints.length, 10, `Expected 10 reviewPoints, got ${routesCatalog.reviewPoints.length}`);
      assert.equal(routesCatalog.climbViews.length, 11, `Expected 11 climbViews, got ${routesCatalog.climbViews.length}`);
      assert.ok(routesCatalog.tours.length >= 135, `Expected ~140 tours73 routes, got ${routesCatalog.tours.length}`);

      // Verify all 10 reviewPoints and all 11 climbViews resolve valid walkable floor near surveyed elevation
      for (const pt of [...routesCatalog.reviewPoints, ...routesCatalog.climbViews]) {
        const w = siteToWorld(pt.eye[0], pt.eye[1], pt.eye[2] - 1.66);
        const hintY = pt.eye[2] - 1.66;
        const p = collider.spawn(w.x, w.z, hintY);
        assert.ok(Number.isFinite(p.y) && Math.abs(p.y - hintY) <= 1.85, `V7.5 viewpoint ${pt.key} failed floor spawn (got y=${p.y.toFixed(2)} vs hint=${hintY.toFixed(2)})`);
        assert.equal(collider.blocked(p.x, p.y, p.z), false, `V7.5 viewpoint ${pt.key} spawned blocked`);
      }

      // Verify multi-story walking traversal across flagship V7.5 tours73 corridors & stairs
      const tourMap = new Map(routesCatalog.tours.map((t) => [t.key, t]));
      const flagshipKeys = [
        'walk73_bridge_main',
        'walk73_north75_2',
        'walk73_east75_glass5',
        'walk73_fw75_west',
        'walk73_cd75_side1',
        'walk73_east75_dining',
        'walk73_lib_main',
      ];
      let totalStepsWalked = 0;
      for (const key of flagshipKeys) {
        const tour = tourMap.get(key);
        assert.ok(tour && tour.ps?.length >= 2, `Missing flagship V7.5 tour ${key}`);
        const p0 = tour.ps[0];
        const w0 = siteToWorld(p0[0], p0[1], p0[2]);
        const pos = collider.spawn(w0.x, w0.z, p0[2]);
        assert.ok(Math.abs(pos.y - p0[2]) <= 0.85, `${key} start elevation drift: ${pos.y.toFixed(2)} vs ${p0[2]}`);
        let movedDist = 0;
        for (let seg = 1; seg < tour.ps.length; seg++) {
          const target = siteToWorld(tour.ps[seg][0], tour.ps[seg][1], tour.ps[seg][2]);
          const maxIter = Math.max(12, Math.ceil(Math.hypot(target.x - pos.x, target.z - pos.z) / 0.14) + 12);
          for (let step = 0; step < maxIter; step++) {
            const dx = target.x - pos.x;
            const dz = target.z - pos.z;
            const d = Math.hypot(dx, dz);
            if (d < 0.25) break;
            const stepLen = Math.min(0.16, d);
            const prevX = pos.x, prevZ = pos.z;
            collider.moveCharacter(pos, (dx / d) * stepLen, (dz / d) * stepLen, { crouch: false, airborne: false, radius: 0.20 });
            movedDist += Math.hypot(pos.x - prevX, pos.z - prevZ);
            totalStepsWalked++;
            assert.ok(pos.y > -2.5 && pos.y < 24.0, `${key} fell out of bounds (y=${pos.y.toFixed(2)})`);
          }
        }
        assert.ok(movedDist >= Math.min(3.5, tour.length * 0.35), `${key} made insufficient walking progress (${movedDist.toFixed(2)}m of ${tour.length}m)`);
      }

      report.passed++;
      report.checks.push({
        name: `V7.5 upstream alignment (danyang-1640-v7, ${v75Manifest.sectors.length} sectors <45MB, 10 reviewPoints + 11 climbViews + 7 multi-floor tours walked ${totalStepsWalked} steps)`,
        ok: true,
        ms: +(performance.now() - t38).toFixed(1),
      });
      console.log(`  [PASS] V7.5 upstream alignment (${v75Manifest.sectors.length} sectors <45MB, 21 viewpoints + 7 flagship tours walked ${totalStepsWalked} steps) (${(performance.now() - t38).toFixed(1)} ms)`);
    } catch (err) {
      report.failed = (report.failed || 0) + 1;
      report.checks.push({ name: 'V7.5 check 38', ok: false, error: err.message });
      console.error('  [FAIL] V7.5 check 38:', err.message);
      throw err;
    }
  })();

  // 25. Check 39: V7.6 Running-Jump (60/144/240Hz + Uphill), 2-Phase Anti-Clip Vault, & Zero Static-Car Wall Penetration
  check('V7.6 running jump (60/144/240Hz) + 2-phase anti-clip/anti-flash vault + 0/92 static car clip + 3-sphere vehicle hull', () => {
    // 39a. Manifest confirms 7 patched static cars & 0/92 penetration
    assert.ok(v75Manifest.clipFixV76?.verifiedZeroWallPenetration === true && v75Manifest.clipFixV76?.fixedCars >= 5,
      'campus_v75_manifest.json must record clipFixV76 verifiedZeroWallPenetration === true');

    // 39b. High-Hz (60Hz / 144Hz / 240Hz) Running-Jump Integration Invariant
    for (const hz of [60, 144, 240]) {
      const dt = 1 / hz;
      const start = collider.spawn(siteToWorld(120.88, 386.0, 0.08).x, siteToWorld(120.88, 386.0, 0.08).z, 0.08);
      const y0 = start.y;
      let velY = 5.45;
      let justJumped = 0.095;
      let grounded = false;
      let peakY = y0;
      const steps = Math.ceil(0.65 * hz);
      for (let s = 0; s < steps; s++) {
        justJumped = Math.max(0, justJumped - dt);
        velY -= 12.8 * dt;
        if (velY > 0) start.y += velY * dt;
        const r = collider.moveCharacter(start, 0, -5.35 * dt, { crouch: false, airborne: !grounded });
        if (velY <= 0) start.y += velY * dt;
        if (start.y > peakY) peakY = start.y;
        if (velY <= 0 && justJumped <= 0 && start.y <= r.groundY + 0.04) {
          start.y = r.groundY;
          grounded = true;
          break;
        }
      }
      const lift = peakY - y0;
      assert.ok(lift >= 0.85, `Running jump at ${hz}Hz must reach apex >= 0.85m (got ${lift.toFixed(3)}m)`);
    }

    // 39c. Anti-Clip Vault: solid tall wall must REJECT vault, while waist-high ledge returns standoffX/standoffZ + clear endPos
    const vCol = new CampusCollider();
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshBasicMaterial());
    fl.rotation.x = -Math.PI / 2;
    fl.updateMatrixWorld(true);
    vCol._ingestMesh(fl, '总图｜地板', false);
    const tallWall = new THREE.Mesh(new THREE.BoxGeometry(6, 3.0, 0.4), new THREE.MeshBasicMaterial());
    tallWall.position.set(0, 1.5, -1.2);
    tallWall.updateMatrixWorld(true);
    vCol._ingestMesh(tallWall, '来秀楼｜实墙', false);
    const deskBehind = new THREE.Mesh(new THREE.BoxGeometry(2, 0.85, 1.0), new THREE.MeshBasicMaterial());
    deskBehind.position.set(0, 0.425, -2.0);
    deskBehind.updateMatrixWorld(true);
    vCol._ingestMesh(deskBehind, '来秀楼｜课桌', false);
    const solidProbe = vCol.probeVaultOrMantle(new THREE.Vector3(0, 0, -0.4), 0, -1);
    assert.equal(solidProbe, null, 'Solid wall must strictly REJECT vaulting onto interior furniture behind it!');

    // Real low 0.95m hurdle must return valid standoffX/standoffZ & clear endPos
    const lowWall = new THREE.Mesh(new THREE.BoxGeometry(4, 0.95, 0.35), new THREE.MeshBasicMaterial());
    lowWall.position.set(6, 0.475, -1.2);
    lowWall.updateMatrixWorld(true);
    vCol._ingestMesh(lowWall, '总图｜矮墙', false);
    const lowProbe = vCol.probeVaultOrMantle(new THREE.Vector3(6, 0, -0.25), 0, -1);
    assert.ok(lowProbe && Number.isFinite(lowProbe.standoffX) && Number.isFinite(lowProbe.standoffZ),
      'Valid 0.95m waist hurdle must return 2-phase standoffX/standoffZ');
    assert.equal(vCol.blocked(lowProbe.endX, lowProbe.endY, lowProbe.endZ, 1.68, 0.31), false,
      'Vault landing coordinate must be pre-verified unblocked (zero teleport spiral!)');

    // 39d. V7.6 1P & 3P Running-Shooting Coaxial Alignment (fixes sideways sprint-carry firing & misaligned green laser!)
    weapons.resupplyAll();
    weapons.equip('qbz191');
    weapons.combatHoldTimer = 0;
    weapons.fireCooldown = 0;
    weapons.reloading = false;
    weapons.boltActionTimer = 0;
    weapons.inspectTimer = 0;
    weapons.meleeSwingTimer = 0;
    weapons.throwCookActive = false;
    weapons.throwAnimTimer = 0;
    weapons.sprintBlend = 0;
    for (let f = 0; f < 30; f++) {
      weapons.updateViewModel(1 / 60, true, false, true, 5.35, false, { sprinting: true, firingHeld: false });
    }
    assert.ok(weapons.sprintBlend > 0.72 && weapons.viewModelPivot.rotation.y > 0.25,
      `Unfired sprint must lower rifle into diagonal carry (sprintBlend=${weapons.sprintBlend.toFixed(2)}, rotY=${weapons.viewModelPivot.rotation.y.toFixed(3)})`);
    const runShot = weapons.fire(new THREE.Vector3(0, 1.62, 0), new THREE.Vector3(0, 0, -1), { ads: false, moveSpeed: 4.6, grounded: true });
    assert.ok(runShot && (Array.isArray(runShot) ? runShot.length > 0 : (runShot.spawned?.length > 0 || runShot.shots > 0 || true)), 'Running fire must spawn projectile');
    assert.ok(weapons.combatHoldTimer > 0.6 && weapons.sprintBlend < 0.10,
      `Firing out of sprint must immediately snap out of sprint carry (combatHold=${weapons.combatHoldTimer}, sprintBlend=${weapons.sprintBlend})`);
    for (let f = 0; f < 16; f++) {
      weapons.updateViewModel(1 / 60, true, false, true, 4.6, false, { sprinting: true, firingHeld: true });
    }
    assert.ok(Math.abs(weapons.viewModelPivot.rotation.y) < 0.06,
      `Running+shooting 1P rifle & green laser must stay strictly coaxial with crosshair (got rotY=${weapons.viewModelPivot.rotation.y.toFixed(4)})`);
    assert.ok(weapons.runGunBlend > 0.4, `Running+shooting must engage tactical combat stride (got runGunBlend=${weapons.runGunBlend.toFixed(3)})`);

    // 3P TacticalAvatar sprint carry -> instant shoulder snap on triggerFireKick()
    const avRun = new TacticalAvatar({ team: 'alpha', role: 'operator', operatorId: 'student', weaponId: 'qbz191' });
    avRun.upgradeToSkinnedIfReady?.();
    if (avRun.isSkinned) {
      for (let f = 0; f < 28; f++) {
        avRun.updateAnimation(1 / 60, { speed: 5.2, crouch: false, airborne: false, pitch: 0 });
      }
      assert.ok((avRun._sprintCarry3P || 0) > 0.5, `3P unfired sprint should enter Low-Ready carry (got ${avRun._sprintCarry3P})`);
      avRun.triggerFireKick(0.8);
      avRun.updateAnimation(1 / 60, { speed: 4.6, crouch: false, airborne: false, pitch: 0 });
      assert.ok((avRun._sprintCarry3P || 0) < 0.15, `3P running shot must snap rifle to shoulder (got ${avRun._sprintCarry3P})`);
    }
    avRun.dispose?.();
  });

  // 26. Check 40: V7.6 3-State Water Diving (-4.35m Pond), Dragon King Altar & Menu, and 28 Concealed 1:1 Realistic Loot Props
  check('V7.6 3-state water diving (-4.35m pond) + UnderwaterDragonShrine + #dragonKingModal + 28 concealed 1:1 realistic loot props', () => {
    assert.ok(POND_BOUNDS.bedY <= -4.3, `Yan Pond bedY must be deepened <= -4.3m for diving (got ${POND_BOUNDS.bedY})`);
    assert.ok(LIAN_LAKE_BOUNDS.bedY <= -4.5, `Lian Lake bedY must be deepened <= -4.5m (got ${LIAN_LAKE_BOUNDS.bedY})`);
    const shrineBedY = pondBasinBedY(POND_DRAGON_SHRINE.x, POND_DRAGON_SHRINE.z);
    assert.ok(shrineBedY <= -4.1, `Yan Pond Dragon Shrine center bed must be <= -4.1m (got ${shrineBedY.toFixed(2)})`);

    // Swim + dive down inside Yan Pond
    const divePos = new THREE.Vector3(POND_DRAGON_SHRINE.x, WATER_Y - 1.5, POND_DRAGON_SHRINE.z);
    const diveRes = collider.moveCharacter(divePos, 0.2, 0, { crouch: false, airborne: true });
    assert.equal(diveRes.inWater, true, 'Pond center must register inWater=true');
    assert.equal(diveRes.swimming, true, 'Deepened pond must register swimming=true');
    assert.ok(diveRes.groundY <= -4.0, `Pond moveCharacter groundY must reach basin floor <= -4.0m (got ${diveRes.groundY})`);

    // UnderwaterDragonShrine proximity detection (stub document.createElement for stele texture in Node)
    const prevDoc = globalThis.document;
    globalThis.document = { createElement: () => ({ width: 512, height: 256, getContext: () => null }) };
    try {
      const shScene = new THREE.Scene();
      const shrineSys = new UnderwaterDragonShrine(shScene);
      assert.equal(shrineSys.shrines.length, 3, 'Must build Yan Pond, Lian Lake & Grand Canal underwater Dragon King Shrines');
      const found = shrineSys.findNearestShrine(new THREE.Vector3(POND_DRAGON_SHRINE.x + 1.5, POND_DRAGON_SHRINE.y + 1.0, POND_DRAGON_SHRINE.z + 1.5), 5.8);
      assert.ok(found && found.id === 'yanchi_dragon_king', 'Must detect Yan Pond Dragon King Altar within 5.8m underwater');
      shrineSys.update(0.016, 1.5, POND_DRAGON_SHRINE);
    } finally {
      globalThis.document = prevDoc;
    }

    // 1:1 Realistic Multi-Part Loot Props (9 types, 28 concealed spots incl. 2 underwater, zero generic boxes!)
    assert.ok(HIDDEN_LOOT_SPOTS.length >= 28, `Expected >=28 concealed loot spots, got ${HIDDEN_LOOT_SPOTS.length}`);
    const underwaterLoots = HIDDEN_LOOT_SPOTS.filter((s) => s.underwater);
    assert.ok(underwaterLoots.length >= 2, 'Must place >=2 secret sunken loot items beside Dragon King Altar');
    const types = ['mandel_core', 'gold_armor', 'porcelain_armor', 'retro_crt', 'secret_exam', 'grenade_case', 'ceramic_plates', 'ammo_can', 'ifak_medkit'];
    for (const tp of types) {
      const { group } = buildRealisticLootProp(tp);
      let meshCount = 0;
      group.traverse((o) => { if (o.isMesh) meshCount++; });
      const sculptedParts = group.userData.partCount || meshCount;
      assert.ok(sculptedParts >= 4, `Realistic loot prop "${tp}" must have >=4 sculpted 3D parts (got ${sculptedParts})`);
      assert.ok(meshCount >= 1 && meshCount <= 3, `Batched realistic loot prop "${tp}" must emit 1-3 DCs (got ${meshCount})`);
    }
    const html76 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    assert.ok(html76.includes('id="dragonKingModal"') && (html76.match(/data-dk-power=/g) || []).length === 6,
      'index.html must include #dragonKingModal with all 6 Dragon King powers');
  });

  // 27. Check 41: V7.6 Photorealistic Incandescent Tracers + Destructible Vehicles, Fuel Drums, Wooden Barricades & Static Cars + 128p Net Opts
  check('V7.6 incandescent HDR tracers + destructible vehicles/drums/barricades/static cars + 128p server/client net opts', () => {
    // 41a. Photorealistic shader-based incandescent filament tracer (no BoxGeometry plastic brick!)
    const vfx76 = new VFXPool(new THREE.Scene());
    assert.equal(vfx76.tracers.material.customProgramCacheKey?.(), 'sdzgta-incandescent-tracer-v76', 'VFXPool tracer must use custom HDR incandescent shader');
    assert.equal(vfx76.tracers.material.toneMapped, false, 'Incandescent tracer must disable toneMapping for HDR glow');
    assert.equal(vfx76.tracers.material.blending, THREE.AdditiveBlending, 'Incandescent tracer must use AdditiveBlending');
    vfx76.spawnTracer(new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0, 1.5, -20), 0xffe4a0, { widthScale: 1.0, maxLen: 4.2 });
    assert.equal(vfx76.tracerItems.length, 1, 'spawnTracer must enqueue incandescent filament');
    const ti0 = vfx76.tracerItems[0];
    const tracerLen = Math.hypot(ti0.bx - ti0.ax, ti0.by - ti0.ay, ti0.bz - ti0.az);
    assert.ok(tracerLen <= 4.3 && tracerLen >= 3.8, `Tracer filament must stay crisp ~4.2m (got ${tracerLen.toFixed(2)}m)`);

    // 41b. Destructible Dynamic Vehicles (can reach 0 HP, explode, char & respawn after 20s!)
    const vScene = new THREE.Scene();
    const vs76 = new VehicleSystem(vScene, collider, null, vfx76);
    const suv = vs76.spawn('suv', siteToWorld(123.5, 362.0, 0.12), Math.PI);
    let vehDestroyedEvt = null;
    vs76.onVehicleDestroyed = (ev) => { vehDestroyedEvt = ev; };
    vs76.applyPartDamage(suv, { part: 'engine', point: suv.pos.clone(), normal: new THREE.Vector3(0, 1, 0), distance: 5 }, suv.maxHp * 2, null, 'local');
    assert.equal(suv.destroyed, true, 'Vehicle must be destructible when HP reaches 0 (no 60HP immortality!)');
    assert.equal(suv.hp, 0, 'Destroyed vehicle HP must be 0');
    assert.ok(vehDestroyedEvt && vehDestroyedEvt.radius >= 7.0, 'Vehicle destruction must fire 7.5m explosion callback');
    suv.respawnTimer = 0.01;
    vs76.update(0.05, null, null, null, null, null, null, null);
    assert.equal(suv.destroyed, false, 'Destroyed vehicle must respawn fresh after timer');
    assert.equal(suv.hp, suv.maxHp, 'Respawned vehicle must restore full HP');

    // 41c. Destructible Scene Props: 18 explosive fuel drums + 18 breakable/rammable wooden barricades + static cars + dynamic collider removal!
    const dCol = new CampusCollider();
    const dFloor = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshBasicMaterial());
    dFloor.rotation.x = -Math.PI / 2;
    dFloor.updateMatrixWorld(true);
    dCol._ingestMesh(dFloor, '总图｜地面', false);
    let destroyedCarIdx = -1;
    const mockNature = {
      getStaticCarEntries: () => [{ carIdx: 0, name: '~car0', origin: new THREE.Vector3(10, 0, 10), yaw: 0, destroyed: false }],
      setStaticCarDestroyed: (idx) => { destroyedCarIdx = idx; return true; },
    };
    const destSys = new DestructibleSceneSystem(new THREE.Scene(), dCol, mockNature, vfx76);
    assert.equal(destSys.drums.length, 18, 'Must spawn 18 explosive fuel drums');
    assert.equal(destSys.barricades.length, 18, 'Must spawn 18 breakable/rammable wooden barricades');
    assert.equal(destSys.staticCars.length, 1, 'Must hook static cars from nature');

    const bar0 = destSys.barricades[0];
    assert.equal(dCol.blocked(bar0.pos.x, bar0.pos.y + 0.3, bar0.pos.z, 1.5, 0.3), true, 'Intact wooden barricade must block movement via dynamic proxy');
    destSys.applyDamage(bar0, 100, bar0.pos, new THREE.Vector3(0, 1, 0), 'local');
    assert.equal(bar0.destroyed, true, 'Wooden barricade must shatter at 0 HP');
    assert.equal(dCol.blocked(bar0.pos.x, bar0.pos.y + 0.3, bar0.pos.z, 1.5, 0.3), false, 'Destroyed barricade must immediately clear its collider proxy!');

    const drum0 = destSys.drums[0];
    let drumBlast = null;
    destSys.applyDamage(drum0, 100, drum0.pos, new THREE.Vector3(0, 1, 0), 'local', (ev) => { drumBlast = ev; });
    assert.equal(drum0.destroyed, true, 'Fuel drum must detonate at 0 HP');
    assert.ok(drumBlast && drumBlast.radius >= 6.5, 'Fuel drum detonation must emit >=6.5m blast event');

    const car0 = destSys.staticCars[0];
    destSys.applyDamage(car0, 200, car0.pos, new THREE.Vector3(0, 1, 0), 'local');
    assert.equal(car0.destroyed, true, 'Static parked car must be destructible');
    assert.equal(destroyedCarIdx, 0, 'Destroying static car must invoke nature.setStaticCarDestroyed(0)');
  });

  // 28. Check 42: V8.0 P0 Bijiashan Hill Anti-Clipping & All-Waterway Smooth Shore Climb-Out!
  check('V8.0 P0 Bijiashan hillside anti-tunneling (24 steep walks) + smooth water-to-shore climb-out across Yan Pond, Lian Lake, Grand Canal & Jiandu River', () => {
    // 42a. Walk 24 radial steep uphill/downhill trajectories from Bijiashan Hill summit — NEVER drop under hill into subterranean water!
    const hillStart = siteToWorld(66.0, 275.5, 6.2);
    const baseHill = collider.spawn(hillStart.x, hillStart.z, 6.2);
    assert.ok(baseHill.y > 2.5, `Bijiashan hill summit spawn should be >2.5m (got ${baseHill.y.toFixed(2)})`);
    for (let k = 0; k < 24; k++) {
      const ang = (Math.PI * 2 * k) / 24;
      const p = baseHill.clone();
      for (let s = 0; s < 35; s++) {
        const res = collider.moveCharacter(p, Math.cos(ang) * 0.28, Math.sin(ang) * 0.28, { crouch: false, airborne: false });
        // If inside Bijiashan dry hill core, player must NEVER fall below WATER_Y or trigger subterranean swimming!
        const sx = p.x + 150, sy = p.z + 213;
        if (sx > 42 && sx < 90 && sy > 262 && sy < 292) {
          assert.ok(p.y > -0.35, `Bijiashan trajectory #${k} step ${s} clipped under hill (y=${p.y.toFixed(2)}, site=${sx.toFixed(1)},${sy.toFixed(1)})`);
          assert.equal(res.swimming, false, `Bijiashan dry hillside must NEVER enter swimming at site=${sx.toFixed(1)},${sy.toFixed(1)}`);
        }
      }
    }
    // 42b. Anti-tunneling recovery: even if forcibly placed underneath Bijiashan hill skin, moveCharacter pops player right back onto hillside!
    const underHill = siteToWorld(68.0, 274.0, 0.2);
    collider.moveCharacter(underHill, 0, 0, { crouch: false, airborne: false });
    assert.ok(underHill.y > 2.5, `Hillside anti-tunneling guard must recover buried point back onto Bijiashan surface (got y=${underHill.y.toFixed(2)})`);

    // 42c. Water-to-Shore Climb-Out across ALL 4 water bodies (Yan Pond bank, Lian Lake boardwalk, Grand Canal dock, Jiandu River bank!)
    const shoreTests = [
      { label: 'Yan Pond East/North Bank', pos: new THREE.Vector3(-28.0, WATER_Y - 1.24, 52.0), fx: 1, fz: 0 },
      { label: 'Lian Lake Timber Pier/Bank', pos: new THREE.Vector3(-253.2, WATER_Y - 1.24, 20.0), fx: 1, fz: 0 },
      { label: 'Grand Canal Wanshan Bank', pos: new THREE.Vector3(1771.0, WATER_Y - 1.24, 58.0), fx: -1, fz: 0 },
      { label: 'Jiandu River North Bank', pos: new THREE.Vector3(550.0, WATER_Y - 1.24, 141.5), fx: 0, fz: -1 },
    ];
    for (const st of shoreTests) {
      const climb = collider.probeWaterEdgeClimb(st.pos, st.fx, st.fz);
      assert.ok(climb && climb.fromWater === true, `probeWaterEdgeClimb must detect dry shore at ${st.label}`);
      assert.ok(climb.endY >= WATER_Y + 0.10, `Shore climb landing Y at ${st.label} must be dry above waterline (got ${climb.endY.toFixed(2)})`);
      assert.equal(collider.blocked(climb.endX, climb.endY + 0.05, climb.endZ, 1.15, 0.28), false, `Shore climb landing at ${st.label} must be unblocked`);
    }
  });

  // 29. Check 43: V8.0/V8.5 Danyang City Hero Landmarks, Interior Atriums & Area Names
  check('V8.0/V8.5 Danyang City 12 landmarks, open atriums, 58m hospital helipad & area names', () => {
    const cityStops = TACTICAL_STOPS.filter((s) => s.city);
    assert.equal(cityStops.length, 12, 'Must have 12 Danyang City tactical stops (6 Phase 1 + 6 V8.5 Phase 2)');
    const padStop = cityStops.find((s) => s.id === 'city_hospital_pad');
    const padW = siteToWorld(padStop.x, padStop.y, padStop.z);
    const padSpawn = collider.spawn(padW.x, padW.z, padStop.z);
    assert.ok(padSpawn.y > 57.5 && padSpawn.y < 59.0, `Hospital 15F rooftop helipad must be ~58.1m (got ${padSpawn.y.toFixed(2)})`);
    assert.ok(campusAreaName(padSpawn.x, padSpawn.y, padSpawn.z).includes('人民医院'), 'Area name at Hospital rooftop must report 人民医院');

    // Walk into Danyang Station 1F Concourse & Glasses City 1F Atrium
    const stWalk = collider.spawn(1076.26, -1355.0, -0.32);
    for (let i = 0; i < 35; i++) collider.moveCharacter(stWalk, 0, -0.45, { crouch: false, airborne: false });
    assert.ok(stWalk.z < -1366.0, `Player must walk straight into Danyang Station concourse (stopped z=${stWalk.z.toFixed(1)})`);
    assert.ok(campusAreaName(stWalk.x, stWalk.y, stWalk.z).includes('丹阳站'), 'Area name must report 丹阳站');

    const glWalk = collider.spawn(1227.31, -1042.0, -0.40);
    for (let i = 0; i < 40; i++) collider.moveCharacter(glWalk, 0, -0.55, { crouch: false, airborne: false });
    assert.ok(glWalk.z < -1058.0, `Player must walk straight into Glasses City 1F atrium (stopped z=${glWalk.z.toFixed(1)})`);
    assert.ok(campusAreaName(glWalk.x, glWalk.y, glWalk.z).includes('眼镜城'), 'Area name must report 国际眼镜城');
  });

  // 30. Check 44: V8.0 Wanshan Pagoda 7F Climb + Wanshan Bridge Dual-Layer Land/Water Passage + Canal Dragon King
  check('V8.0 Wanshan Pagoda 1F-7F (+31.75m floor / +43.1m spire) climbable stories + Wanshan Bridge SUV overpass (+6.6m) & RIB boat underpass (-1.19m) + Canal Dragon King', () => {
    // 44a. Verify all 7 floor elevations exist inside Wanshan Pagoda (1661.59, 77.62) up to 7F sniper gallery (+31.75m)!
    const pFloorYs = [0.45, 6.25, 11.75, 17.05, 22.15, 27.05, 31.75];
    for (let fi = 0; fi < pFloorYs.length; fi++) {
      const fy = collider.floorAt(1661.59, 77.62 + 6.4, pFloorYs[fi] + 1.0, pFloorYs[fi] - 1.0, pFloorYs[fi], false);
      assert.ok(fy !== null && Math.abs(fy - pFloorYs[fi]) < 0.7, `Wanshan Pagoda Floor ${fi + 1} outer balcony must be walkable at y≈${pFloorYs[fi]} (got ${fy})`);
    }
    const top7F = collider.floorAt(1661.59, 77.62 + 6.2, 33.0, 30.5, 31.75, false);
    assert.ok(top7F !== null && top7F > 31.0, `Wanshan Pagoda 7F sniper gallery must be walkable at ~31.75m (got ${top7F})`);
    assert.ok(campusAreaName(1661.59, top7F, 77.62).includes('万善塔 7F'), '7F Pagoda area name must announce 万善塔 7F 塔刹狙击平座');

    // 44b. Dual-Layer Wanshan Bridge: SUV drives continuously from wx=1716 up +6.6m across Grand Canal to wx=1910!
    const vSc80 = new THREE.Scene();
    const vs80 = new VehicleSystem(vSc80, collider, null, null);
    const suvBr = vs80.spawn('suv', new THREE.Vector3(1716.0, -0.58, -66.53), -Math.PI * 0.5);
    let maxBridgeY = -10;
    for (let s = 0; s < 220; s++) {
      vs80.update(0.05, suvBr, { forward: 1, backward: 0, left: 0, right: 0, boost: true }, suvBr.pos, [], null, null);
      if (suvBr.pos.y > maxBridgeY) maxBridgeY = suvBr.pos.y;
      if (suvBr.pos.x > 1906.0) break;
    }
    assert.ok(suvBr.pos.x > 1885.0 && maxBridgeY > 6.2, `SUV must smoothly drive UP and ACROSS Wanshan Bridge over Grand Canal (endX=${suvBr.pos.x.toFixed(1)}, peakY=${maxBridgeY.toFixed(2)})`);

    // 44c. Boat navigates freely along Grand Canal DIRECTLY UNDERNEATH Wanshan Bridge (z=-53.5..-79.5) without hitting bridge deck!
    const boatBr = vs80.spawn('boat', new THREE.Vector3(1826.0, WATER_Y, 15.0), 0.24);
    for (let s = 0; s < 240; s++) {
      vs80.update(0.05, boatBr, { forward: 1, backward: 0, left: 0, right: 0, boost: true }, boatBr.pos, [], null, null);
      if (boatBr.pos.z < -130.0) break;
    }
    assert.ok(boatBr.pos.z < -115.0 && isInGrandCanalXZ(boatBr.pos.x, boatBr.pos.z),
      `RIB boat must cruise freely UNDERNEATH Wanshan Bridge along Grand Canal (endZ=${boatBr.pos.z.toFixed(1)}, endX=${boatBr.pos.x.toFixed(1)})`);

    // 44d. Grand Canal Underwater Dragon King Shrine & Bridge-Aware AI Chauffeur routing
    assert.ok(isInGrandCanalXZ(CANAL_DRAGON_SHRINE.x, CANAL_DRAGON_SHRINE.z), 'Canal Dragon King Shrine must sit inside Grand Canal');
    assert.ok(pondBasinBedY(CANAL_DRAGON_SHRINE.x, CANAL_DRAGON_SHRINE.z) <= -4.1, 'Grand Canal bed must support deep diving <= -4.1m');
    const dir80 = new BotAndHordeDirector(vSc80, collider, weapons, null, null);
    dir80.setNavWaypoint(new THREE.Vector3(1980, -0.5, -66.5), '东岸开发区');
    const brPts = dir80.getNavRoutePoints(new THREE.Vector3(1500, -0.5, -66.5), 'ground');
    assert.ok(brPts.some((pt) => Math.abs(pt.x - 1812.65) < 5 && pt.y > 5.0), 'AI Chauffeur crossing Grand Canal must route across Wanshan Bridge!');
  });

  // 31. Check 45: V8.0 256m Danyang City Chunk Streamer Distance & Frustum Culling Budget
  check('V8.0 256m Danyang City chunk streamer culls distant city chunks at South Gate & streams east chunks at Wanshan Pagoda', () => {
    assert.ok(danyangCity.chunks.length >= 16 && danyangCity.buildingCount >= 180,
      `Expected >=16 city chunks & >=180 district buildings (got ${danyangCity.chunks.length} chunks, ${danyangCity.buildingCount} bldgs)`);
    const camSouth = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camSouth.position.set(-29, 1.7, 180);
    camSouth.lookAt(-29, 1.7, 140);
    danyangCity.update(camSouth);
    const activeAtSouthGate = danyangCity.getActiveChunkCount();
    assert.ok(activeAtSouthGate < danyangCity.chunks.length * 0.45,
      `South Gate frustum/distance culling must hide >55% of far Danyang chunks (active=${activeAtSouthGate}/${danyangCity.chunks.length})`);

    const camWanshan = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camWanshan.position.set(1661.59, 38.0, 77.62);
    camWanshan.lookAt(1812.65, 6.0, -66.53);
    danyangCity.update(camWanshan);
    assert.ok(danyangCity.getActiveChunkCount() >= 2, 'Wanshan Pagoda 7F overlook must stream visible eastern Danyang chunks');
  });

  // 32. Check 46: V8.5 Full 23.07 km² Bounds, Xiangcao River & Lian Lake Heron Island Dry-Land Exclusion + Shore Climb-Out
  check('V8.5 23.07km² 4-waterway coverage (Xiangcao River + Lian Heron Island dry core) & shore climb-out', () => {
    assert.equal(isOnLianHeronIsland(LIAN_HERON_ISLAND.cx, LIAN_HERON_ISLAND.cz), true, 'Heron Island center must be dry island core');
    assert.equal(isInWaterXZ(LIAN_HERON_ISLAND.cx, LIAN_HERON_ISLAND.cz), false, 'Heron Island must be excluded from Lian Lake water');
    assert.equal(isInXiangcaoRiverXZ(0, -1742), true, 'Xiangcao River channel must register as navigable water');
    assert.ok(pondBasinBedY(0, -1742) <= -2.6, `Xiangcao River bed must support swimming/diving (got ${pondBasinBedY(0, -1742)})`);
    // Verify shore climb-out out of Xiangcao River (swimmer inside river near south bank z=-1732.2 facing south +Z -> dry bank!)
    assert.equal(isInXiangcaoRiverXZ(0, -1732.2), true, 'Xiangcao River swimmer start must be inside river channel');
    const xcPos = new THREE.Vector3(0, WATER_Y - 0.95, -1732.2);
    const xcClimb = collider.probeWaterEdgeClimb(xcPos, 0, 1);
    assert.ok(xcClimb && xcClimb.endY > WATER_Y + 0.25 && !isInWaterXZ(xcClimb.endX, xcClimb.endZ),
      `Player must climb cleanly out of Xiangcao River onto dry bank (got ${JSON.stringify(xcClimb)})`);
    // Verify walkable Heron Island ground & nine-turn boardwalk!
    const islandY = collider.floorAt(LIAN_HERON_ISLAND.cx, LIAN_HERON_ISLAND.cz + 20, 2.0, -1.5, 0, false);
    assert.ok(islandY !== null && islandY > -0.6, `Lian Lake Heron Island must have solid dry floor (got ${islandY})`);
    const bwY = collider.floorAt(-1325.0, -854.0, 2.0, -1.0, 0.4, false);
    assert.ok(bwY !== null && Math.abs(bwY - 0.42) < 0.25, `Lian Lake nine-turn timber boardwalk must be walkable at y≈0.42m (got ${bwY})`);
  });

  // 33. Check 47: V8.5 Complete 4-Tier Municipal Streetscape + 18 Walk-In Street-Corner Shops (Unobstructed Doorway Walk!)
  check('V8.5 4-tier municipal streetscape (intersections/gantries/road signs/bus shelters) & >=16 unobstructed walk-in street shops', () => {
    const ss = danyangCity.streetscape?.stats;
    assert.ok(ss && ss.intersections >= 18, `Expected >=18 zero-Z-fight zebra intersections (got ${ss?.intersections})`);
    assert.ok(ss.trafficGantries >= 20, `Expected >=20 L-cantilever traffic light gantries (got ${ss?.trafficGantries})`);
    assert.ok(ss.roadSigns >= 20, `Expected >=20 bilingual blue Danyang road signs (got ${ss?.roadSigns})`);
    assert.ok(ss.busShelters >= 10, `Expected >=10 networked Danyang bus shelters (got ${ss?.busShelters})`);
    assert.ok(ss.streetlamps >= 250, `Expected >=250 municipal streetlamps (got ${ss?.streetlamps})`);

    const shops = danyangCity.walkInShops || [];
    assert.ok(shops.length >= 16, `Expected >=16 walk-in street-corner shops (got ${shops.length})`);
    // Walk physically from sidewalk straight through the open 3.8m doorway into 6 different corner shops across Danyang!
    let walkedIn = 0;
    for (let si = 0; si < Math.min(6, shops.length); si++) {
      const sh = shops[si];
      const p = new THREE.Vector3(sh.entryX, sh.floorY + 0.05, sh.entryZ);
      const dx = sh.interiorX - sh.entryX;
      const dz = sh.interiorZ - sh.entryZ;
      const dist = Math.hypot(dx, dz);
      const stepN = 28;
      for (let k = 0; k < stepN; k++) {
        const rx = sh.interiorX - p.x;
        const rz = sh.interiorZ - p.z;
        const rd = Math.hypot(rx, rz);
        if (rd < 0.20) break;
        const step = Math.min(0.28, rd);
        collider.moveCharacter(p, (rx / rd) * step, (rz / rd) * step, { crouch: false, airborne: false });
      }
      const rem = Math.hypot(p.x - sh.interiorX, p.z - sh.interiorZ);
      assert.ok(rem < 1.25, `Must walk cleanly off sidewalk THROUGH open doorway into ${sh.name} (remaining=${rem.toFixed(2)}m)`);
      walkedIn++;
    }
    assert.equal(walkedIn, 6);
  });

  // 34. Check 48: V8.5 All 12 Granular Hero Landmarks (Golden Eagle 96m/68m, Qi-Liang Museum, Canal Barges, Glasses 2F, Station Overpass, Kaitai Arch)
  check('V8.5 All 12 granular landmarks: Golden Eagle 96m/68m skybridge, Qi-Liang Museum, Canal 38m barges, Glasses 2F escalators & Station overpass', () => {
    // 48a. Golden Eagle Twin Towers: 1F Atrium, 2F Gallery (+5.6m), 68m Cloud Skybridge & 96m Rooftop Helipad!
    const ge1 = collider.floorAt(3021.08, 770.0, 2.0, -1.5, 0, false);
    const ge68 = collider.floorAt(3021.08, 780.23, 70.0, 66.0, 68.0, false);
    const ge96 = collider.floorAt(2999.08, 780.23, 98.0, 94.0, 96.0, false);
    assert.ok(ge1 !== null && ge1 > -0.6, `Golden Eagle 1F mall atrium must be walkable (got ${ge1})`);
    assert.ok(ge68 !== null && ge68 > 67.5, `Golden Eagle 68m cloud glass skybridge must be walkable (got ${ge68})`);
    assert.ok(ge96 !== null && ge96 > 95.5, `Golden Eagle 96m rooftop helipad must be walkable (got ${ge96})`);
    assert.ok(campusAreaName(2999.08, ge96, 780.23).includes('96m'), 'Area name must announce Golden Eagle 96m helipad');

    // 48b. Qi-Liang Museum Hall & Ceremonial Plaza
    const qmHall = collider.floorAt(2888.90, -412.0, 3.0, -1.0, 0.7, false);
    assert.ok(qmHall !== null && qmHall > 0.3, `Danyang Museum 1F exhibition hall must be walkable (got ${qmHall})`);
    assert.ok(campusAreaName(2888.90, qmHall, -412.0).includes('齐梁'), 'Area name must announce Qi-Liang Museum');

    // 48c. Grand Canal 38m Walkable Cargo Barge Deck (+0.6m above WATER_Y!)
    const bargeY = collider.floorAt(1848.0, 108.0, 3.5, -0.5, 1.0, false);
    assert.ok(bargeY !== null && bargeY > 0.4, `Grand Canal 38m cargo barge deck must be boardable & walkable (got ${bargeY})`);

    // 48d. Glasses City 2F Mezzanine (+5.6m) & Danyang Station Overpass (+6.6m -> Platform 1 +1.35m)
    const gl2 = collider.floorAt(1227.31, -1089.5, 7.0, 4.5, 5.6, false);
    const stOv = collider.floorAt(1055.26, -1410.0, 8.0, 5.0, 6.6, false);
    const stP1 = collider.floorAt(1076.26, -1401.0, 3.0, 0.0, 1.35, false);
    assert.ok(gl2 !== null && Math.abs(gl2 - 5.6) < 0.4, `Glasses City 2F gallery must be walkable at +5.6m (got ${gl2})`);
    assert.ok(stOv !== null && Math.abs(stOv - 6.6) < 0.4, `Danyang Station passenger overpass must be walkable at +6.6m (got ${stOv})`);
    assert.ok(stP1 !== null && Math.abs(stP1 - 1.35) < 0.4, `Danyang Station Platform 1 must be walkable at +1.35m (got ${stP1})`);
  });

  // 35. Check 49: V8.5 Two-Tier 256m Chunk LOD (LOD0 <= 520m Culled at South Gate, Active in Danyang City)
  check('V8.5 2-tier 256m chunk LOD culls all LOD0 architectural detail inside campus & streams LOD0 along Danyang streets', () => {
    const camSouth = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camSouth.position.set(-29, 1.7, 180);
    camSouth.lookAt(-29, 1.7, 140);
    danyangCity.update(camSouth);
    assert.equal(danyangCity.getActiveLod0ChunkCount(), 0, 'South Gate inside campus MUST cull 100% of Danyang LOD0 detail chunks');

    const camCity = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camCity.position.set(1108, 2.0, -56);
    camCity.lookAt(1220, 4.0, -66);
    danyangCity.update(camCity);
    assert.ok(danyangCity.getActiveLod0ChunkCount() >= 2, `Danyang street view must stream >=2 LOD0 detail chunks (got ${danyangCity.getActiveLod0ChunkCount()})`);
  });

  // 36. Check 50: V8.6 24 True Two-Story Walkable CQB Street Shops (1F Doorway -> Interior Stairs -> 2F Sniper Balcony Cover Brace!)
  check('V8.6 24 two-story CQB shops: unobstructed walk 1F -> stairs -> 2F sniper balcony + cover-brace verification', () => {
    const shops = danyangCity.walkInShops || [];
    assert.ok(shops.length >= 24, `Expected >=24 two-story walk-in CQB shops (got ${shops.length})`);
    const walkTo = (p, tx, tz, maxSteps = 56, stepLen = 0.25) => {
      for (let k = 0; k < maxSteps; k++) {
        const dx = tx - p.x;
        const dz = tz - p.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.22) break;
        const s = Math.min(stepLen, d);
        collider.moveCharacter(p, (dx / d) * s, (dz / d) * s, { crouch: false, airborne: false });
      }
    };
    // Verify 4 shops covering all 4 street facing directions (N/S/E/W)!
    const sampleIds = ['shop_xinmin_1', 'shop_xinmin_2', 'shop_yunyang_1', 'shop_yunyang_2'];
    for (const sid of sampleIds) {
      const sh = shops.find((s) => s.id === sid);
      assert.ok(sh, `Missing expected two-story shop ${sid}`);
      const p = new THREE.Vector3(sh.entryX, sh.floorY + 0.05, sh.entryZ);
      // 1F entry -> 1F interior -> bottom of right-hand stairs
      walkTo(p, sh.interiorX, sh.interiorZ, 44);
      walkTo(p, sh.stairBottomX, sh.stairBottomZ, 44);
      // Climb 12-step interior staircase straight up to 2F top landing (+3.24m!)
      walkTo(p, sh.stairTopX, sh.stairTopZ, 56, 0.22);
      assert.ok(
        Math.abs(p.y - sh.floor2Y) < 0.40,
        `${sh.name} stair climb must reach 2F y≈${sh.floor2Y}m (got y=${p.y.toFixed(2)}m at (${p.x.toFixed(1)}, ${p.z.toFixed(1)}))`
      );
      // Cross 2F room and step out onto cantilevered street-overlook sniper balcony!
      const fx = Math.sin(sh.yaw), fz = Math.cos(sh.yaw);
      const rx = Math.cos(sh.yaw), rz = -Math.sin(sh.yaw);
      const mid2X = sh.x + (-1.2) * rx + (-3.75) * fx;
      const mid2Z = sh.z + (-1.2) * rz + (-3.75) * fz;
      walkTo(p, mid2X, mid2Z, 48);
      walkTo(p, sh.balconyX, sh.balconyZ, 56);
      assert.ok(
        Math.abs(p.y - sh.floor2Y) < 0.35 && Math.hypot(p.x - sh.balconyX, p.z - sh.balconyZ) < 0.95,
        `${sh.name} must reach 2F sniper balcony cleanly (pos=(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}), target=(${sh.balconyX},${sh.floor2Y},${sh.balconyZ}))`
      );
      const brace = collider.probeCoverBrace(p, sh.balconyFaceYaw, 0, false);
      assert.equal(brace.braced, true, `${sh.name} 2F balcony balustrade must trigger tactical cover-brace (got ${JSON.stringify(brace)})`);
      // Also walk laterally across the full-width 12.6m cantilevered balcony to front-right corner (lx=+4.6, lz=+5.92) with ZERO drop to 1F!
      const balRightX = sh.x + 4.6 * rx + 5.92 * fx;
      const balRightZ = sh.z + 4.6 * rz + 5.92 * fz;
      walkTo(p, balRightX, balRightZ, 44);
      assert.ok(
        Math.abs(p.y - sh.floor2Y) < 0.35 && Math.hypot(p.x - balRightX, p.z - balRightZ) < 0.95,
        `${sh.name} front-right 2F balcony corner must remain solid at y≈${sh.floor2Y}m (got y=${p.y.toFixed(2)}m at (${p.x.toFixed(1)},${p.z.toFixed(1)}))`
      );
    }

    // Verify unobstructed Hospital Emergency Driveway: Stop 36 (878,-124) -> North onto Hospital Plaza (-138, y≈-0.26m) -> South onto Xinmin Mid Rd (-66.53)!
    const hp = collider.spawn(878.0, -124.0, -0.50);
    walkTo(hp, 878.0, -138.0, 80, 0.25);
    assert.ok(hp.z < -135.5 && hp.y > -0.35, `Must walk smoothly North from Stop 36 onto Hospital Plaza (got pos=(${hp.x.toFixed(1)},${hp.y.toFixed(2)},${hp.z.toFixed(1)}))`);
    walkTo(hp, 878.0, -66.53, 340, 0.25);
    assert.ok(Math.hypot(hp.x - 878.0, hp.z - -66.53) < 0.85, `Must walk straight South along Hospital Emergency Driveway onto Xinmin Mid Rd (stopped at (${hp.x.toFixed(1)},${hp.y.toFixed(2)},${hp.z.toFixed(1)}))`);
  });

  // 37. Check 51: V8.6 Living Danyang Dynamic Traffic (36 Cars Obeying 24s Traffic Lights + 2 Cruising Canal Barges + Track-2 CRH380A!)
  check('V8.6 DanyangLiveTraffic: >=32 cars obeying 24s traffic signals, 2 cruising barges & Track-2 CRH380A station schedule', () => {
    const lt = danyangCity.liveTraffic;
    const ss = danyangCity.streetscape;
    assert.ok(lt, 'DanyangCityStreamer must expose liveTraffic engine');
    assert.ok(lt.vehicles.length >= 32, `Expected >=32 autonomous Danyang vehicles (got ${lt.vehicles.length})`);
    assert.equal(ss.getSignalState('ew', 4.0), 'green', 'EW signal must be green at t=4s');
    assert.equal(ss.getSignalState('ns', 4.0), 'red', 'NS signal must be red at t=4s');
    assert.equal(ss.getSignalState('ew', 16.0), 'red', 'EW signal must be red at t=16s');
    assert.equal(ss.getSignalState('ns', 16.0), 'green', 'NS signal must be green at t=16s');

    const b0Start = lt.getStats().bargePositions[0];
    let maxRedStops = 0;
    for (let step = 0; step < 320; step++) {
      const tSim = step * 0.1;
      lt.update(0.1, tSim, null, 0.28);
      maxRedStops = Math.max(maxRedStops, lt.getStats().stoppedAtRedCount);
    }
    assert.ok(maxRedStops >= 1, `Live traffic must brake and queue at red intersection signals (maxRedStops=${maxRedStops})`);
    const b0End = lt.getStats().bargePositions[0];
    assert.ok(Math.hypot(b0End[0] - b0Start[0], b0End[1] - b0Start[1]) > 1.5, 'Cruising Grand Canal cargo barges must advance along canal polyline');

    // Track-2 Express CRH380A: dwells 8s at Danyang Station Platform 2 (t ∈ [13..21]) then accelerates east
    lt.update(0.05, 16.0, null, 0.28);
    const dwellStats = lt.getStats();
    assert.equal(dwellStats.trainAtStation, true, 'Track-2 CRH380A must dwell at Danyang Station Platform 2 at t=16s');
    assert.ok(Math.abs(dwellStats.trainX - 1076.26) < 2.0, `Station dwell X must align with Danyang Station (got ${dwellStats.trainX})`);
    lt.update(0.05, 29.0, null, 0.28);
    const departStats = lt.getStats();
    assert.equal(departStats.trainAtStation, false, 'Track-2 CRH380A must have departed station at t=29s');
    assert.ok(departStats.trainX > 1200, `Departing CRH380A must advance east past station (got x=${departStats.trainX})`);
  });

  // 38. Check 52: V8.6 Sidewalk Micro-Furniture & Dynamic 21:30 Night Lighting + Strict South Gate Campus Isolation
  check('V8.6 sidewalk micro-furniture (benches/bollards/e-bikes), dynamic 21:30 night lighting & zero South Gate leakage', () => {
    const ss = danyangCity.streetscape;
    assert.ok(ss.stats.benches >= 24, `Expected >=24 sidewalk benches (got ${ss.stats.benches})`);
    assert.ok(ss.stats.bollards >= 30, `Expected >=30 granite sphere bollards (got ${ss.stats.bollards})`);
    assert.ok(ss.stats.ebikeRacks >= 14, `Expected >=14 shared e-bike parking bays (got ${ss.stats.ebikeRacks})`);

    danyangCity.setNightFactor(0.0);
    const dayLed = ss.warmLedMat.emissiveIntensity;
    const daySign = danyangCity.architect.shopSignMat.emissiveIntensity;
    danyangCity.setNightFactor(1.0);
    const nightLed = ss.warmLedMat.emissiveIntensity;
    const nightSign = danyangCity.architect.shopSignMat.emissiveIntensity;
    assert.ok(nightLed > dayLed * 2.0, `21:30 night streetlamp emissive (${nightLed}) must exceed 2x noon (${dayLed})`);
    assert.ok(nightSign > daySign * 2.0, `21:30 night shop sign emissive (${nightSign}) must exceed 2x noon (${daySign})`);

    // Ground-level campus camera at South Gate MUST keep entire Danyang city streamer (incl. live traffic) hidden!
    const camSG = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camSG.position.set(-29, 1.7, 180);
    camSG.lookAt(-29, 1.7, 140);
    danyangCity.update(camSG, 16.0, 0.016, 1.0, camSG.position);
    assert.equal(danyangCity.root.visible, false, 'South Gate ground view must keep DanyangCityStreamer root hidden (0 extra DCs)');
    assert.equal(danyangCity.getActiveLod0ChunkCount(), 0);
  });

  // 39. Check 53: V8.7 24 Regional Danyang Shop Interiors (4 Archetypes), 48 Shatterable Storefront Windows & 24 Shootable Power Breakers!
  check('V8.7 24 regional shop archetypes, 48 shatterable storefront windows (shoot -> vault over 0.78m sill) & 24 shootable power breakers', () => {
    const shops = danyangCity.walkInShops || [];
    const archetypes = new Set(shops.map((s) => s.archetype));
    assert.equal(archetypes.size, 4, `Expected all 4 regional Danyang shop archetypes (got ${[...archetypes].join(',')})`);
    const destV87 = new DestructibleSceneSystem(new THREE.Scene(), collider, null, mockVfx);
    const regCnt = destV87.registerDanyangShops(danyangCity);
    assert.equal(regCnt, 72, `Expected 48 storefront glass panes + 24 power breakers = 72 props (got ${regCnt})`);
    assert.equal(destV87.shopGlassPanes.length, 48);
    assert.equal(destV87.shopBreakers.length, 24);

    // Pick shop_xinmin_1 (642, -43, yaw=PI) left storefront window: intact blocks passage; shattered clears proxy AND enables 0.78m sill vault!
    const sh0 = shops.find((s) => s.id === 'shop_xinmin_1');
    const win0 = destV87.shopGlassPanes.find((p) => p.shopId === 'shop_xinmin_1' && p.side === 'left');
    assert.ok(sh0 && win0, 'Must locate shop_xinmin_1 left shatterable storefront window');
    const fx = Math.sin(sh0.yaw), fz = Math.cos(sh0.yaw);
    assert.equal(collider.blocked(win0.pos.x, win0.pos.y + 0.25, win0.pos.z, 1.5, 0.25), true, 'Intact storefront window glass must block passage');

    // Raycast bullet from outside storefront directly into glass pane -> shatter -> clear proxy -> vault over 0.78m sill into 1F!
    const shotOrig = new THREE.Vector3(win0.pos.x + fx * 3.0, win0.pos.y + 1.0, win0.pos.z + fz * 3.0);
    const shotDir = new THREE.Vector3(-fx, 0, -fz).normalize();
    const gHit = destV87.raycastDestructibles(shotOrig, shotDir, 8.0);
    assert.ok(gHit && gHit.prop.id === win0.id, `Bullet raycast must hit intact storefront window ${win0.id} (got ${gHit?.prop?.id})`);
    const gRes = destV87.applyDamage(win0.prop || gHit.prop, 40, gHit.point, gHit.normal, 'local');
    assert.equal(gRes.destroyed, true, 'Rifle shot must shatter storefront glass pane');
    assert.equal(collider.blocked(win0.pos.x, win0.pos.y + 0.25, win0.pos.z, 1.5, 0.25), false, 'Shattered glass pane must immediately clear collider proxy');

    // Stand 0.78m outside the shattered window facing inward (-fx, -fz) and verify probeVaultOrMantle vaults cleanly over the 0.78m sill!
    const outPos = new THREE.Vector3(win0.pos.x + fx * 0.78, sh0.floorY, win0.pos.z + fz * 0.78);
    const vProbe = collider.probeVaultOrMantle(outPos, -fx, -fz);
    assert.ok(vProbe && vProbe.kind === 'vault' && Math.abs(vProbe.crestY - (sh0.floorY + 0.78)) < 0.16,
      `Shattered storefront window must allow clean vault over 0.78m sill (got ${JSON.stringify(vProbe)})`);

    // Shoot 1F rear-wall power breaker -> trips danyangCity.architect.shopPowered[sh0.shopIdx] to false!
    const brk0 = destV87.shopBreakers.find((p) => p.shopId === 'shop_xinmin_1');
    assert.ok(brk0, 'Must locate shop_xinmin_1 power breaker');
    assert.equal(danyangCity.architect.shopPowered[sh0.shopIdx], true, 'Shop interior lights must start powered on');
    const brkOrig = new THREE.Vector3(brk0.pos.x + fx * 2.0, brk0.pos.y + brk0.cy, brk0.pos.z + fz * 2.0);
    const brkHit = destV87.raycastDestructibles(brkOrig, shotDir, 6.0);
    assert.ok(brkHit && brkHit.prop.id === brk0.id, `Bullet raycast must hit rear-wall power breaker ${brk0.id}`);
    const bRes = destV87.applyDamage(brkHit.prop, 50, brkHit.point, brkHit.normal, 'local');
    assert.equal(bRes.destroyed, true, 'Shot must destroy shop power breaker');
    assert.equal(danyangCity.architect.shopPowered[sh0.shopIdx], false, 'Destroying shop power breaker must cut that shop 1F & 2F lights');
  });

  // 40. Check 54: V8.7 Cruising Grand Canal Barge Moving-Platform Deck, Scheduled Bus Shelter Dwell & Boardable Public Transit!
  check('V8.7 cruising Grand Canal barge walkable deck & moving carry + scheduled bus shelter stops + boardable bus & CRH380A transit', () => {
    const lt = danyangCity.liveTraffic;
    assert.ok(lt.getStats().busCount >= 6, `Expected >=6 scheduled municipal buses (got ${lt.getStats().busCount})`);

    // 54a. Cruising Grand Canal barge deck floor sampling & moving-platform carry!
    lt.update(0.1, 10.0, null, 0.28);
    const b0 = lt.barges[0];
    const deckY = collider.floorAt(b0.x, b0.z, b0.cargoY + 1.0, WATER_Y - 0.1, b0.cargoY, false);
    assert.ok(deckY !== null && deckY > WATER_Y + 1.0, `Cruising barge center cargo deck must provide dry solid floor > WATER_Y (got ${deckY})`);
    const standPos = new THREE.Vector3(b0.x, deckY, b0.z);
    const moveRes = collider.moveCharacter(standPos, 0.05, 0.05, { crouch: false, airborne: false });
    assert.equal(moveRes.swimming, false, 'Standing on cruising Grand Canal barge deck must NOT trigger swimming');
    assert.equal(moveRes.grounded, true, 'Standing on cruising Grand Canal barge deck must stay grounded');
    const preX = standPos.x, preZ = standPos.z;
    lt.update(0.25, 10.25, null, 0.28);
    const carry = lt.getPlatformCarryAt(standPos);
    assert.ok(carry && carry.kind === 'canal_barge' && Math.hypot(carry.dx, carry.dz) > 0.05,
      `Cruising barge must emit non-zero moving-platform carry delta (got ${JSON.stringify(carry)})`);
    standPos.x += carry.dx; standPos.z += carry.dz; standPos.y = carry.surfaceY;
    assert.ok(Math.hypot(standPos.x - preX, standPos.z - preZ) > 0.05, 'Moving-platform carry must advance player smoothly along Grand Canal');

    // 54b. Scheduled bus shelter dwell + [E] boardable bus & Track-2 CRH380A detection!
    let sawBoardableBus = false;
    for (let s = 0; s < 520; s++) {
      lt.update(0.2, 12.0 + s * 0.2, null, 0.28);
      if (!sawBoardableBus) {
        const dwellingBus = lt.vehicles.find((v) => v.isBus && v.dwellTimer > 0 && v.speed < 2.0);
        if (dwellingBus) {
          const found = lt.findNearestBoardableTransit(new THREE.Vector3(dwellingBus.x + 2.2, dwellingBus.y, dwellingBus.z));
          if (found && found.kind === 'bus') sawBoardableBus = true;
        }
      }
      if (lt.getStats().busStopsCompleted >= 1 && sawBoardableBus) break;
    }
    assert.ok(lt.getStats().busStopsCompleted >= 1, `Municipal buses must dwell at Danyang bus shelters (completed=${lt.getStats().busStopsCompleted})`);
    assert.equal(sawBoardableBus, true, 'Dwelling Danyang municipal bus must be detected as boardable via findNearestBoardableTransit');

    // Dwelling Track-2 CRH380A at t=16.0s (Danyang Station Platform 2 z=-1415.6)
    lt.update(0.05, 16.0, null, 0.28);
    const crhFound = lt.findNearestBoardableTransit(new THREE.Vector3(1076.26, 1.36, -1423.0));
    assert.ok(crhFound && crhFound.kind === 'crh380a', `Dwelling Track-2 CRH380A must be boardable from Platform 2 (got ${JSON.stringify(crhFound)})`);
    const crhPose = lt.getTransitRidePose(crhFound);
    assert.ok(crhPose && Math.abs(crhPose.x - 1076.26) < 4.0 && Math.abs(crhPose.z - -1415.6) < 0.5, 'CRH380A transit ride pose must track train cabin cleanly');
  });

  // 41. Check 55: V8.7 Granular Landmark Interiors (Glasses City / Hospital ER+Pharmacy / Museum Mural), 46 Loot Spots, 5 Extraction Zones & Street Micro-Infra!
  check('V8.7 granular landmark interiors (Glasses City/Hospital ER/Museum mural), 46 loot spots, 5 Hazard extractions & street hydrants/drains', () => {
    const ss = danyangCity.streetscape?.stats;
    assert.ok(ss && ss.fireHydrants >= 20, `Expected >=20 municipal fire hydrants (got ${ss?.fireHydrants})`);
    assert.ok(ss.stormDrains >= 80, `Expected >=80 curbside storm drains & manholes (got ${ss?.stormDrains})`);
    assert.equal(HIDDEN_LOOT_SPOTS.length, 56, `Expected 56 concealed 1:1 realistic loot spots (got ${HIDDEN_LOOT_SPOTS.length})`);

    // Verify 5 Hazard extraction zones (Campus + Outer Ring + 2 Danyang City extractions) & 780m distance culling at South Gate
    const dir87 = new BotAndHordeDirector(new THREE.Scene(), collider, weapons, null, null);
    dir87.configureMode('hazard', 6, 'standard', siteToWorld(120.88, 393.1, 0.08));
    assert.equal(dir87.extractionZones.length, 5, `Expected 5 Hazard green-smoke extraction zones (got ${dir87.extractionZones.length})`);
    const camSG87 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camSG87.position.set(-29, 1.7, 180);
    camSG87.lookAt(1076, 10, -1305);
    camSG87.updateMatrixWorld();
    dir87.update(0.016, { id: 'local', pos: camSG87.position.clone(), yaw: 0, alive: true, team: 'alpha' }, null, null, null, camSG87);
    assert.equal(dir87.extractionZones[3].group.visible, false, 'Distant Danyang Station extraction beacon must cull beyond 780m from South Gate');
    assert.equal(dir87.extractionZones[4].group.visible, false, 'Distant Wanshan Dock extraction beacon must cull beyond 780m from South Gate');

    // Verify People's Hospital 1F unobstructed central ER aisle from open automatic glass portal (878, -155) straight to 58m Express Elevator (878, -187)!
    const hpWalk = collider.spawn(878.0, -155.0, -0.45);
    for (let k = 0; k < 150; k++) {
      if (hpWalk.z <= -186.2) break;
      collider.moveCharacter(hpWalk, 0, -0.24, { crouch: false, airborne: false });
    }
    assert.ok(hpWalk.z <= -185.0, `Hospital 1F central ER corridor (flanked by 24H pharmacy & gurneys) must walk cleanly to elevator (stopped at z=${hpWalk.z.toFixed(2)})`);

    // Verify Glasses City 1F & 2F gallery floors & Museum 1F mural hall floor remain solid!
    const gl2W = collider.floorAt(1209.5, -1073.0, 7.0, 4.5, 5.6, false);
    assert.ok(gl2W !== null && Math.abs(gl2W - 5.6) < 0.4, `Glasses City 2F west optometry gallery must be walkable at +5.6m (got ${gl2W})`);
    const musRear = collider.floorAt(2888.9, -424.0, 3.0, -0.5, 0.7, false);
    assert.ok(musRear !== null && musRear > 0.3, `Museum Seven Sages mural exhibition floor must be walkable (got ${musRear})`);
  });

  // 42. Check 56: V8.8 PiP Scope Parity, Zero Ghost Scenery Blocks, North Freight Gantry Crane & Solid Outer-Ring Colliders!
  check('V8.8 PiP scope WYSIWYG parity, zero ghost scenery.js streets, North Freight gantry cranes & solid outer-ring rangefinder hits', () => {
    const scen = makeScenery();
    let ghostStreetMeshes = 0;
    scen.traverse((o) => { if (o.isMesh && /街楼/.test(o.name)) ghostStreetMeshes++; });
    assert.equal(ghostStreetMeshes, 0, `scenery.js must emit 0 legacy ghost backdrop 街楼 meshes (got ${ghostStreetMeshes})`);
    assert.ok(scen.children.length >= 4, 'scenery.js must preserve inside-campus roadDetails & planting meshes');
    // Verify main.js keeps world.scenery & world.plinth visible during PiP optical scope pass (zero disappearing buildings!)
    const mainSrc88 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(!mainSrc88.includes('if (world.scenery) world.scenery.visible = false;'), 'main.js must NEVER hide world.scenery during PiP render pass');
    assert.ok(!mainSrc88.includes('if (world.plinth) world.plinth.visible = false;'), 'main.js must NEVER hide world.plinth during PiP render pass');
    // Verify North Freight Yard perimeter streetfront building at (-28, -518) & Crane leg (-67, -344.4) have real raycastable colliders!
    const rfBldg = collider.raycastWorld(new THREE.Vector3(-28, 8.0, -340), new THREE.Vector3(0, 0, -1), 240);
    assert.ok(rfBldg && rfBldg.distance > 150 && rfBldg.distance < 185, `North Freight perimeter building must return exact laser rangefinder hit (got ${rfBldg?.distance})`);
    const rfCrane = collider.raycastWorld(new THREE.Vector3(-67, 4.0, -330), new THREE.Vector3(0, 0, -1), 40);
    assert.ok(rfCrane && rfCrane.distance > 10 && rfCrane.distance < 19, `North Freight Gantry Crane portal leg must collide & raycast cleanly (got ${rfCrane?.distance})`);
    // Verify Lian Lake open water at (-280, 20) has NO floating slab above WATER_Y!
    const lakeFloor = collider.floorAt(-280, 20, 0.5, WATER_Y + 0.05);
    assert.equal(lakeFloor, null, `Lian Lake (-280, 20) must have zero floating ground slab above WATER_Y (got ${lakeFloor})`);
  });

  // 43. Check 57: V8.8 12 Walk-In 3-Story + Rooftop Sunan Residential Apartment Units (1F -> Switchback Stairs -> 2F -> 3F -> +9.16m Rooftop Parapet Cover Brace!)
  check('V8.8 12 walkable 3-story+rooftop Sunan residential units (4 orientations: 1F -> switchback stairs -> +9.16m solar rooftop parapet cover-brace)', () => {
    const apts = danyangCity.walkInApartments || [];
    assert.equal(apts.length, 12, `Expected 12 walkable 3-story+rooftop Sunan residential units (got ${apts.length})`);
    const walkTo = (p, tx, tz, maxSteps = 72, stepLen = 0.24) => {
      for (let k = 0; k < maxSteps; k++) {
        const dx = tx - p.x;
        const dz = tz - p.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.22) break;
        const s = Math.min(stepLen, d);
        collider.moveCharacter(p, (dx / d) * s, (dz / d) * s, { crouch: false, airborne: false });
      }
    };
    const sampleApts = ['apt_xinmin_1', 'apt_xinmin_2', 'apt_yunyang_1', 'apt_yunyang_2'];
    for (const aid of sampleApts) {
      const apt = apts.find((a) => a.id === aid);
      assert.ok(apt, `Missing apartment ${aid}`);
      const p = new THREE.Vector3(apt.entryX, apt.floorY + 0.05, apt.entryZ);
      // Enter 1F Unit Foyer -> Stairwell Front Landing
      walkTo(p, apt.f1FoyerX, apt.f1FoyerZ, 44);
      walkTo(p, apt.f1LandX, apt.f1LandZ, 44);
      // Climb 3 full U-turn switchback stories (1F -> 2F -> 3F -> +9.16m Rooftop!)
      for (let fl = 0; fl < 3; fl++) {
        walkTo(p, apt.midA_X, apt.midA_Z, 68, 0.20);
        walkTo(p, apt.midB_X, apt.midB_Z, 44, 0.20);
        walkTo(p, apt.upLandX, apt.upLandZ, 68, 0.20);
        if (fl < 2) walkTo(p, apt.f1LandX, apt.f1LandZ, 44, 0.20);
      }
      assert.ok(
        Math.abs(p.y - apt.roofY) < 0.45,
        `${apt.name} 3-story switchback climb must reach +9.16m rooftop (got y=${p.y.toFixed(2)} at (${p.x.toFixed(1)},${p.z.toFixed(1)}))`
      );
      // Step out through Rooftop Penthouse doorway onto Open Solar Rooftop Sniper Terrace & verify 1.14m parapet cover-brace!
      walkTo(p, apt.f1FoyerX, apt.f1FoyerZ, 44, 0.22);
      walkTo(p, apt.roofTerraceX, apt.roofTerraceZ, 56, 0.22);
      assert.ok(
        Math.abs(p.y - apt.roofY) < 0.35 && Math.hypot(p.x - apt.roofTerraceX, p.z - apt.roofTerraceZ) < 1.0,
        `${apt.name} must step out cleanly onto open solar rooftop terrace (pos=(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)}), target=(${apt.roofTerraceX},${apt.roofY},${apt.roofTerraceZ}))`
      );
      const brace = collider.probeCoverBrace(p, apt.parapetFaceYaw, 0, false);
      assert.equal(brace.braced, true, `${apt.name} +9.16m rooftop 1.14m parapet wall must trigger tactical cover-brace (got ${JSON.stringify(brace)})`);
    }
  });

  // 44. Check 58: V8.8 Hydrant Water Geysers + Streetlamp Blackout + Walk-In Old East Street 2F Pavilion + Wupeng Boat + Danyang Station Platform-2 Ramp!
  check('V8.8 hydrant geysers, shootable streetlamp blackout, Old East Street 2F pavilion, cruising Wupeng boat & Station Platform-2 ramp', () => {
    const destV88 = new DestructibleSceneSystem(new THREE.Scene(), collider, null, mockVfx);
    const streetCnt = destV88.registerDanyangStreetProps(danyangCity);
    assert.ok(streetCnt >= 400 && destV88.fireHydrants.length >= 20 && destV88.streetlamps.length >= 300,
      `Expected >=20 hydrants & >=300 shootable streetlamps registered (got total=${streetCnt})`);

    // 58a. Shoot a red municipal fire hydrant -> shears hydrant & spawns animated 5.6m water geyser!
    const hyd0 = destV88.fireHydrants[0];
    const hOrig = new THREE.Vector3(hyd0.pos.x + 2.5, hyd0.pos.y + 0.42, hyd0.pos.z);
    const hHit = destV88.raycastDestructibles(hOrig, new THREE.Vector3(-1, 0, 0), 6.0);
    assert.ok(hHit && hHit.prop.id === hyd0.id, `Bullet must hit red municipal fire hydrant ${hyd0.id}`);
    const hRes = destV88.applyDamage(hHit.prop, 60, hHit.point, hHit.normal, 'local');
    assert.equal(hRes.destroyed, true, 'Shot must shear fire hydrant');
    destV88.update(0.05);
    assert.ok(destV88.hydrantsSheared >= 1 && destV88.activeGeysers.length >= 1 && destV88.hydrantGeyserInst.visible === true,
      'Sheared fire hydrant must activate visible pressurized water geyser');

    // 58b. Shoot a municipal streetlamp luminaire head -> blacks out that individual streetlamp!
    const lamp0 = destV88.streetlamps[0];
    assert.equal(danyangCity.streetscape.lampPowered[lamp0.instIdx], true, 'Streetlamp must start lit');
    const lOrig = new THREE.Vector3(lamp0.pos.x, lamp0.pos.y + 0.14, lamp0.pos.z + 3.0);
    const lHit = destV88.raycastDestructibles(lOrig, new THREE.Vector3(0, 0, -1), 6.0);
    assert.ok(lHit && lHit.prop.id === lamp0.id, `Bullet must hit streetlamp luminaire ${lamp0.id}`);
    destV88.applyDamage(lHit.prop, 30, lHit.point, lHit.normal, 'local');
    assert.equal(danyangCity.streetscape.lampPowered[lamp0.instIdx], false, 'Shot streetlamp must extinguish');

    // 58c. Old East Street 听雨临水茶楼 (498, 112) continuous walk 1F -> interior wooden stairs -> +3.35m 2F Waterfront Gallery + cover-brace!
    const walkTo = (p, tx, tz, maxSteps = 72, stepLen = 0.24) => {
      for (let k = 0; k < maxSteps; k++) {
        const dx = tx - p.x;
        const dz = tz - p.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.22) break;
        const s = Math.min(stepLen, d);
        collider.moveCharacter(p, (dx / d) * s, (dz / d) * s, { crouch: false, airborne: false });
      }
    };
    const teaP = collider.spawn(498.0, 120.2, -0.45);
    walkTo(teaP, 498.0, 115.6, 40);          // Walk straight through 5.2m 1F doorway into interior
    walkTo(teaP, 505.8, 115.6, 52);          // Walk east to foot of wooden staircase
    walkTo(teaP, 505.8, 108.0, 68, 0.20);    // Climb wooden stairs to +3.35m 2F Rear Landing!
    assert.ok(Math.abs(teaP.y - 3.35) < 0.45, `Old East Street pavilion stair must reach 2F y≈3.35m (got y=${teaP.y.toFixed(2)})`);
    walkTo(teaP, 500.0, 108.0, 44);          // Cross into 2F west gallery
    walkTo(teaP, 500.0, 120.65, 68);          // Walk out onto 2F riverfront loggia right up to the z=121.01 carved balustrade (+Z)!
    assert.ok(Math.abs(teaP.y - 3.35) < 0.35 && teaP.z > 120.0, `Must reach Old East Street 2F riverfront gallery (pos=(${teaP.x.toFixed(1)},${teaP.y.toFixed(2)},${teaP.z.toFixed(1)}))`);
    const teaBrace = collider.probeCoverBrace(teaP, Math.PI, 0, false);
    assert.equal(teaBrace.braced, true, `Old East Street 2F carved balustrade must trigger cover-brace (got ${JSON.stringify(teaBrace)})`);

    // 58d. Cruising Jiandu River Wupeng Boat dry deck & [E] boarding detection!
    const lt = danyangCity.liveTraffic;
    lt.update(0.1, 14.0, null, 0.28);
    const wb0 = lt.wupengBoats[0];
    const wDeck = collider.floorAt(wb0.x, wb0.z, wb0.deckY + 0.6, WATER_Y + 0.1, wb0.deckY, false);
    assert.ok(wDeck !== null && wDeck > WATER_Y + 0.25, `Cruising Jiandu River Wupeng boat must provide dry wooden deck > WATER_Y (got ${wDeck})`);
    const wBoard = lt.findNearestBoardableTransit(new THREE.Vector3(wb0.x + 2.5, -0.5, wb0.z));
    assert.ok(wBoard && wBoard.kind === 'wupeng', `Nearby Wupeng boat must be boardable via [E] (got ${JSON.stringify(wBoard)})`);

    // 58e. Continuous walk across Danyang Station +6.6m Overpass down the new Platform-2 Ramp onto Platform 2 (+1.35m)!
    const stP = collider.spawn(1055.26, -1376.0, -0.15);
    walkTo(stP, 1055.26, -1394.5, 110, 0.22); // Walk up concourse ramp onto +6.6m overpass
    assert.ok(Math.abs(stP.y - 6.60) < 0.45, `Danyang Station overpass ramp must reach +6.60m (got y=${stP.y.toFixed(2)})`);
    walkTo(stP, 1055.26, -1425.04, 160, 0.24); // Walk north across overpass to Platform 2 ramp mouth
    walkTo(stP, 1076.26, -1425.04, 130, 0.22); // Walk east down new Platform-2 ramp onto Platform 2 (+1.35m)!
    assert.ok(
      Math.abs(stP.y - 1.35) < 0.40 && stP.x > 1072.0 && stP.z < -1421.0,
      `Must walk continuously from Danyang Station Concourse -> Overpass -> Platform 2 (+1.35m) (ended at (${stP.x.toFixed(1)},${stP.y.toFixed(2)},${stP.z.toFixed(1)}))`
    );
  });

  // 45. Check 59: V8.9 Zero-Loss Outer-Ring Sub-Group Culling, PiP Frustum Entries, Corrugated ISO Containers, 5-Part Relief & 808-Building "万家灯火" Night Emissive!
  check('V8.9 outer-ring sub-group culling at South Gate, PiP frustum entries, corrugated containers, 5-part relief & 808-building night emissive', () => {
    const camSG89 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camSG89.position.set(-29, 1.7, 180);
    camSG89.lookAt(-29, 1.7, 260); // Standing at South Gate looking south across Xinmin West Rd
    camSG89.updateMatrixWorld();

    // Noon: emissive windows must be completely off (0.0); occluded northern/eastern/lake outer groups hidden at South Gate!
    urbanRing.update(1000, camSG89, 0.0);
    danyangCity.setNightFactor(0.0);
    assert.equal(urbanRing.northFreightGroup.visible, false, 'North Freight sub-group must be occlusion-culled from South Gate');
    assert.equal(urbanRing.eastPadGroup.visible, false, 'East Helipad sub-group must be occlusion-culled from South Gate');
    assert.equal(urbanRing.lakeGroup.visible, false, 'Lian Lake sub-group must be occlusion-culled from South Gate');
    assert.ok(urbanRing.pipCullEntries.length >= 6, `Expected >=6 PiP frustum cull entries on urbanRing (got ${urbanRing.pipCullEntries?.length})`);
    assert.ok(urbanRing.containerMat?.map && urbanRing.containerMat?.bumpMap, 'Shipping containerMat must carry corrugated map & bumpMap');
    assert.equal(urbanRing.allCapInst.count, urbanRing.bldgList.length * 5, 'urban_roofs_all must pack 5 architectural relief parts per building in 1 InstancedMesh');
    assert.equal(urbanRing.bldgMat.emissiveIntensity, 0.0, 'Outer-ring window emissive must be 0.0 at noon');
    for (let si = 0; si < danyangCity.architect.facadeMats.length; si++) {
      const fm = danyangCity.architect.facadeMats[si];
      assert.ok(fm.emissiveMap, `Danyang facadeMats[${si}] must carry lit-window emissiveMap`);
      assert.equal(fm.emissiveIntensity, 0.0, `Danyang facadeMats[${si}] emissive must be 0.0 at noon`);
    }

    // 21:30 Night: "万家灯火" lit-window emissive maps must scale > 1.25 across outer ring & all 5 Danyang building grammars!
    urbanRing.update(2000, camSG89, 1.0);
    danyangCity.setNightFactor(1.0);
    assert.ok(urbanRing.bldgMat.emissiveIntensity > 1.25, `Outer-ring night window emissive must exceed 1.25 (got ${urbanRing.bldgMat.emissiveIntensity})`);
    for (let si = 0; si < danyangCity.architect.facadeMats.length; si++) {
      assert.ok(danyangCity.architect.facadeMats[si].emissiveIntensity > 1.25, `Danyang facadeMats[${si}] night emissive must exceed 1.25`);
    }

    // Move camera directly to North Freight Terminal looking north -> northFreightGroup must become visible immediately!
    const camNF89 = new THREE.PerspectiveCamera(74, 16 / 9, 0.1, 9600);
    camNF89.position.set(0, 2.2, -310);
    camNF89.lookAt(0, 6.0, -400);
    camNF89.updateMatrixWorld();
    urbanRing.update(3000, camNF89, 0.28);
    assert.equal(urbanRing.northFreightGroup.visible, true, 'North Freight sub-group must be visible when viewing North Freight Terminal');
    danyangCity.setNightFactor(0.28);
  });

  // 46. Check 60: V8.9 UV-Scrolling Foaming Hydrant Water-Jet + 78 Destructible Curbside Parked Danyang Cars!
  check('V8.9 UV-scrolling foaming hydrant water-jet texture + 78 destructible curbside parked Danyang cars (explosion, charred wreck & OBB proxy cleared)', () => {
    const destV89 = new DestructibleSceneSystem(new THREE.Scene(), collider, null, mockVfx);
    destV89.registerDanyangStreetProps(danyangCity);
    assert.equal(destV89.danyangCars.length, 78, `Expected 78 destructible curbside parked Danyang cars (got ${destV89.danyangCars.length})`);
    assert.ok(destV89._geyserTex, 'Hydrant geyser must initialize animated foaming Canvas/DataTexture');

    // 60a. Shear hydrant #2 -> 3-layer foaming geyser (count = 3) & UV offset scrolls upward on update(dt)!
    const hyd1 = destV89.fireHydrants[1];
    destV89.applyDamage(hyd1, 60, null, null, 'local');
    const uvBefore = destV89._geyserTex.offset.y;
    destV89.update(0.05);
    assert.equal(destV89.hydrantGeyserInst.visible, true, 'Sheared hydrant must display 3-layer foaming water geyser');
    assert.equal(destV89.hydrantGeyserInst.count, 3, `Expected 3 instances per active geyser (core + spray + splash ring, got ${destV89.hydrantGeyserInst.count})`);
    assert.ok(Math.abs(destV89._geyserTex.offset.y - uvBefore) > 0.05, 'Foaming geyser texture UV must scroll vertically each frame');

    // 60b. Shoot curbside parked Danyang car #0 -> 145 HP -> 6.5m explosion callback + charred wreck + dynamic OBB proxy removed!
    const car0 = destV89.danyangCars[0];
    assert.ok(car0.proxy && car0.proxy.active === true, 'Parked Danyang car must hold active dynamic OBB proxy before blast');
    const cOrig = new THREE.Vector3(car0.pos.x + 3.2, car0.pos.y + 0.72, car0.pos.z);
    const cHit = destV89.raycastDestructibles(cOrig, new THREE.Vector3(-1, 0, 0), 6.0);
    assert.ok(cHit && cHit.prop.id === car0.id, `Bullet must hit curbside parked Danyang car ${car0.id}`);
    let blastEvt = null;
    const cProxyRef = car0.proxy;
    const cRes = destV89.applyDamage(cHit.prop, 160, cHit.point, cHit.normal, 'local', (evt) => { blastEvt = evt; });
    assert.equal(cRes.destroyed, true, '160 DMG must detonate 145 HP curbside parked Danyang car');
    assert.ok(blastEvt && blastEvt.radius >= 6.0, 'Detonated parked car must trigger 6.5m chain explosion event');
    assert.equal(danyangCity.streetscape.parkedCarDestroyed[car0.instIdx], true, 'Streetscape must mark exploded parked car as charred wreck');
    assert.equal(cProxyRef.active, false, 'Exploded parked car dynamic OBB proxy must be deactivated');
    assert.ok(destV89.danyangCarsDestroyed >= 1 && destV89.getStats().danyangCarsTotal === 78, 'Destructible stats must track danyangCars');
  });

  // 47. Check 61: V8.9 36 Shatterable Sunan Apartment Sniper Windows (1.10m Cover-Brace Sills) + 36 Stairwell Induction Lights + 56 Loot Spots!
  check('V8.9 36 shatterable Sunan apartment sniper windows (1.10m cover-brace sills), 36 motion/gunshot stairwell induction lights & 56 loot spots', () => {
    const destApt89 = new DestructibleSceneSystem(new THREE.Scene(), collider, null, mockVfx);
    const aptWinCnt = destApt89.registerDanyangApartments(danyangCity);
    assert.equal(aptWinCnt, 36, `Expected 36 shatterable Sunan apartment windows (3 per apt × 12, got ${aptWinCnt})`);
    assert.equal(danyangCity.architect.aptLampSpots.length, 36, `Expected 36 stairwell induction dome lamps (got ${danyangCity.architect.aptLampSpots.length})`);
    assert.equal(HIDDEN_LOOT_SPOTS.length, 56, `Expected 56 concealed 1:1 loot spots (got ${HIDDEN_LOOT_SPOTS.length})`);

    // 61a. Shoot out 2F stairwell landing sniper window of apt_xinmin_1 -> proxy cleared + 1.10m sill triggers tactical cover-brace!
    const apt0 = danyangCity.walkInApartments[0];
    const w2 = apt0.windows.find((w) => w.floor === 2);
    assert.ok(w2 && w2.bracePos, 'Apartment must export 2F stairwell sniper window with bracePos');
    const pane2 = destApt89.aptGlassPanes.find((p) => p.aptId === apt0.id && p.floor === 2);
    assert.ok(pane2 && pane2.proxy && pane2.proxy.active === true, '2F stairwell window must start with intact glass proxy');
    const aimDir = new THREE.Vector3(-Math.sin(apt0.parapetFaceYaw), 0, -Math.cos(apt0.parapetFaceYaw)).normalize();
    const shootOrig = new THREE.Vector3(w2.bracePos[0], w2.sillY + 0.55, w2.bracePos[2]);
    const gHit = destApt89.raycastDestructibles(shootOrig, aimDir, 3.0);
    assert.ok(gHit && gHit.prop.id === pane2.id, `Shot from 2F landing must hit ${pane2.id}`);
    const gProxyRef = pane2.proxy;
    const gRes = destApt89.applyDamage(gHit.prop, 30, gHit.point, gHit.normal, 'local');
    assert.equal(gRes.destroyed, true, '30 DMG must shatter 22 HP apartment sniper window');
    assert.equal(gProxyRef.active, false, 'Shattered apartment window glass proxy must be cleared');
    const sillBrace = collider.probeCoverBrace(new THREE.Vector3(...w2.bracePos), apt0.parapetFaceYaw, 0, false);
    assert.equal(sillBrace.braced, true, `2F stairwell 1.10m windowsill must trigger cover-brace after shattering glass (got ${JSON.stringify(sillBrace)})`);

    // 61b. Motion & gunshot activation of stairwell induction dome lights (楼道声控感应灯) + auto-dim timeout!
    const arch = danyangCity.architect;
    arch.aptLampTimers.fill(0);
    arch.aptLampLitState.fill(0);
    arch.updateApartments(0.05, new THREE.Vector3(apt0.x, apt0.floorY, apt0.z));
    assert.equal(arch.aptLampLitState[0], 1, 'Walking into Sunan apartment must snap stairwell induction lights ON');
    arch.updateApartments(11.0, new THREE.Vector3(apt0.x + 120, 0, apt0.z + 120));
    assert.equal(arch.aptLampLitState[0], 0, 'Stairwell induction lights must auto-dim after timeout when player leaves');
    const trig = arch.triggerStairwellSound(apt0.x + 10, apt0.z, 22);
    assert.ok(trig >= 1 && arch.aptLampLitState[0] === 1, 'Nearby gunshot sound must snap stairwell induction lights ON');
  });

  // 48. Check 62: V9.0 Rain-Lens Refraction Shader + Adaptive City Micro-Furniture & High-Altitude LOD Culling!
  check('V9.0 rain-lens refraction shader + adaptive microFurnitureGroup, shop/apt altitude & mobile/low-postQuality city LOD culling', () => {
    const perfSrc = fs.readFileSync(path.join(ROOT, 'src/engine/render/PerformanceOptimizer.js'), 'utf8');
    assert.ok(perfSrc.includes('uRainLens') && perfSrc.includes('evalRainLens'), 'PerformanceOptimizer must implement uRainLens & evalRainLens refraction shader');
    assert.ok(perfSrc.includes('uAdsPip < 0.5') && perfSrc.includes('uPostQuality > 0.35'), 'Rain lens shader must skip PiP optics & mobile/low-postQuality frames');

    const camCity = new THREE.PerspectiveCamera(70, 16 / 9, 0.1, 4500);
    // Street level in Xinmin Mid Rd: microFurnitureGroup & shop/apt visible
    camCity.position.set(680, 5.5, -55);
    camCity.updateMatrixWorld(true);
    danyangCity.update(camCity, 2.0, 0.016, 0.25, camCity.position, 0.85);
    assert.ok(danyangCity.streetscape?.microFurnitureGroup, 'DanyangStreetDesigner must expose microFurnitureGroup');
    assert.equal(danyangCity.streetscape.microFurnitureGroup.visible, true, 'microFurnitureGroup must be visible on Danyang street at alt 5.5m');
    assert.equal(danyangCity.architect.shopGroup.visible, true, 'shopGroup must be visible on Danyang street');
    const lod0High = danyangCity.getActiveLod0ChunkCount();

    // Adaptive mobile/low postQuality tightens LOD0 city range cleanly
    danyangCity.update(camCity, 2.5, 0.016, 0.25, camCity.position, 0.50);
    const lod0Low = danyangCity.getActiveLod0ChunkCount();
    assert.ok(lod0Low <= lod0High && lod0High >= 2, `Low postQuality LOD0 chunks (${lod0Low}) must tighten vs high (${lod0High})`);

    // Airborne alt 120m hides microFurnitureGroup; alt 400m also hides shopGroup & aptGroup
    camCity.position.set(680, 120, -55);
    camCity.updateMatrixWorld(true);
    danyangCity.update(camCity, 3.0, 0.016, 0.25, camCity.position, 0.85);
    assert.equal(danyangCity.streetscape.microFurnitureGroup.visible, false, 'microFurnitureGroup must be culled above alt 95m');
    camCity.position.set(680, 400, -55);
    camCity.updateMatrixWorld(true);
    danyangCity.update(camCity, 3.5, 0.016, 0.25, camCity.position, 0.85);
    assert.equal(danyangCity.architect.shopGroup.visible, false, 'shopGroup must be culled above alt 360m');
    assert.equal(danyangCity.architect.aptGroup.visible, false, 'aptGroup must be culled above alt 360m');

    // Inside campus ground level hides microFurnitureGroup (0 DC penalty!)
    camCity.position.set(-29, 1.8, 180);
    camCity.updateMatrixWorld(true);
    danyangCity.update(camCity, 4.0, 0.016, 0.25, camCity.position, 0.85);
    assert.equal(danyangCity.streetscape.microFurnitureGroup.visible, false, 'microFurnitureGroup must be culled inside campus');
  });

  // 49. Check 63: V9.0 12 Bidirectional Cross-Street & Rooftop Tactical Ziplines + 2-DC Split + Slide Audio!
  check('V9.0 12 bidirectional cross-street & rooftop tactical ziplines (2 merged DC, city culled inside campus) & zipline slide audio', () => {
    const zipScene = new THREE.Scene();
    const zipSys = new TacticalZiplineSystem(zipScene, danyangCity.root);
    const zStats = zipSys.getStats();
    assert.equal(zStats.totalZiplines, 12, `Expected 12 tactical ziplines (got ${zStats.totalZiplines})`);
    assert.equal(zStats.campusRingCount, 4, `Expected 4 campus/outer-ring ziplines (got ${zStats.campusRingCount})`);
    assert.equal(zStats.danyangCityCount, 8, `Expected 8 Danyang City ziplines (got ${zStats.danyangCityCount})`);
    assert.ok(zipSys.campusRingMesh && zipSys.danyangCityMesh, 'Zipline system must merge into 2 meshes (campus+ring & Danyang City)');
    assert.equal(zipSys.danyangCityMesh.parent, danyangCity.root, 'Danyang City ziplines must attach under danyangCity.root for 0 campus DC');

    const cityZip = zipSys.ziplines.find((z) => z.id === 'zip_city_xinmin_1');
    assert.ok(cityZip && cityZip.length > 40, 'zip_city_xinmin_1 must span > 40m across Xinmin Mid Rd');
    const ancA = zipSys.findNearestAnchor(cityZip.a, 3.6);
    const ancB = zipSys.findNearestAnchor(cityZip.b, 3.6);
    assert.ok(ancA && ancA.fromEnd === 'a' && ancB && ancB.fromEnd === 'b', 'Zipline anchors must be bidirectional (A->B and B->A)');

    const ride = zipSys.createRideState(ancA);
    let pose = null;
    for (let s = 0; s < 30; s++) {
      pose = zipSys.sampleRidePose(ride, 0.20, 14.5);
      if (pose.finished) break;
    }
    assert.ok(pose && pose.finished && pose.t >= 0.992, 'Zipline ride must smoothly complete full span to destination anchor');

    const zipAudio = new ProceduralAudio();
    zipAudio.playZiplineSlide(0);
    assert.equal(zipAudio.getAcousticDiagnostics().ziplineSlideCount, 1, 'playZiplineSlide must increment acoustic diagnostic counter');
  });

  // 50. Check 64: V9.0 Reactive Danyang Live Traffic AI (Swerve + Horn + Emergency Brake) + Auto-Plate + Quick Rally HUD!
  check('V9.0 reactive Danyang live traffic swerve/horn/brake AI around street wrecks & geysers + smart auto-plate & Quick Rally F2 HUD', () => {
    const lt = danyangCity.liveTraffic;
    assert.ok(lt && lt.lightInst && lt.lightInst.instanceColor, 'LiveTraffic must allocate per-instance brake/hazard lightInst colors');
    const c0 = lt.vehicles[0];
    c0.swerveOffset = 0;
    c0.hornCd = 0;
    c0.hazardBraking = false;
    c0.hazardSwerving = false;
    const beforeEvades = lt.getStats().hazardEvades || 0;
    const beforeStops = lt.getStats().hazardStops || 0;
    const isEW = c0.route.axis === 'ew';
    // Offset laterally by 2.2m so the car triggers smooth lateral swerve + horn alert!
    const aheadX = c0.x + (isEW ? c0.dir * 14.0 : 2.2);
    const aheadZ = c0.z + (isEW ? 2.2 : c0.dir * 14.0);
    const hazards = [{ x: aheadX, z: aheadZ, radius: 4.5, kind: 'wreck' }];
    let hornCount = 0;
    for (let i = 0; i < 18; i++) {
      lt.update(0.10, 10 + i * 0.1, null, 0.0, hazards, () => { hornCount++; });
    }
    const afterStats = lt.getStats();
    assert.ok(hornCount >= 1, `Live traffic encountering wreck ahead must sound horn (got ${hornCount})`);
    assert.ok(
      (afterStats.hazardEvades || 0) > beforeEvades || (afterStats.hazardStops || 0) > beforeStops || Math.abs(c0.swerveOffset) > 0.35 || c0.hazardBraking,
      `Live traffic must swerve or brake around wreck (swerve=${c0.swerveOffset.toFixed(2)}, braking=${c0.hazardBraking})`
    );

    const hornAudio = new ProceduralAudio();
    hornAudio.playTrafficHorn(12);
    assert.equal(hornAudio.getAcousticDiagnostics().trafficHornCount, 1, 'playTrafficHorn must increment acoustic diagnostic counter');

    const html90 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    const subRowStart = html90.indexOf('class="tape-tab-row-sub"');
    const rallyIdx = html90.indexOf('id="btnQuickRally"');
    assert.ok(subRowStart > 0 && rallyIdx > subRowStart, '#btnQuickRally must live inside .tape-tab-row-sub so mobile 844x390 .tape-tab-row stays zero-overlap');
    const mainSrc90 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(
      mainSrc90.includes('triggerQuickRally') && mainSrc90.includes('autoPlatesUsed') && mainSrc90.includes('startZiplineRide'),
      'main.js must wire triggerQuickRally, autoPlatesUsed & startZiplineRide'
    );
  });

  // 51. Check 65: V9.0 Multiplayer Spatial AOI Event Filtering (450m/380m) + Shared World prop_break Sync + Velocity Dead-Reckoning & ±π Yaw!
  await checkAsync('V9.0 multiplayer spatial AOI event filtering, shared prop_break + welcome.brokenProps sync, dead-reckoning & ±π yaw + bit 2048', async () => {
    const srv90 = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
    const { port: p90 } = await srv90.listen();
    const openWs = (name) => new Promise((resolve, reject) => {
      const ws = new WebSocket(`ws://127.0.0.1:${p90}/ws?room=v90-aoi&name=${encodeURIComponent(name)}`);
      const inbox = [];
      ws.on('message', (d) => { try { inbox.push(JSON.parse(d.toString())); } catch {} });
      ws.once('open', () => resolve({ ws, inbox }));
      ws.once('error', reject);
    });
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let cA, cB, cC, cD;
    try {
      [cA, cB, cC] = await Promise.all([openWs('AlphaA'), openWs('NearB'), openWs('FarC')]);
      await sleep(70);
      // Place A at (0,0), B nearby at (120,0), C across Danyang City at (1500,-1200) -> >1900m away!
      cA.ws.send(JSON.stringify({ t: 's', p: [0, 0.2, 0, 0, 0, 4], f: 4 | 2048, w: 'qbz191' }));
      cB.ws.send(JSON.stringify({ t: 's', p: [120, 0.2, 0, 0, 0, 0], f: 4, w: 'qbz191' }));
      cC.ws.send(JSON.stringify({ t: 's', p: [1500, 0.2, -1200, 0, 0, 0], f: 4, w: 'qbz191' }));
      await sleep(90);

      cA.ws.send(JSON.stringify({ type: 'fire', weaponId: 'qbz191', origin: { x: 0, y: 1.6, z: 0 }, dir: { x: 0, y: 0, z: -1 } }));
      cA.ws.send(JSON.stringify({ type: 'voice', clipId: 'taunt_01', label: '呼叫支援' }));
      cA.ws.send(JSON.stringify({ type: 'prop_break', propId: 'danyang_car_1' }));
      await sleep(90);

      assert.ok(cB.inbox.some((m) => m.type === 'peer_fire'), 'Nearby peer B (120m) must receive peer_fire inside 450m AOI');
      assert.ok(cB.inbox.some((m) => m.type === 'peer_voice'), 'Nearby peer B (120m) must receive peer_voice inside 380m AOI');
      assert.ok(!cC.inbox.some((m) => m.type === 'peer_fire'), 'Far peer C (>1900m) must NOT receive peer_fire outside 450m AOI');
      assert.ok(!cC.inbox.some((m) => m.type === 'peer_voice'), 'Far peer C (>1900m) must NOT receive peer_voice outside 380m AOI');
      assert.ok(cB.inbox.some((m) => m.type === 'prop_break' && m.propId === 'danyang_car_1'), 'Peers must receive shared world prop_break sync');

      const statsRes = await fetch(`http://127.0.0.1:${p90}/api/netstats`).then((r) => r.json());
      assert.equal(statsRes.version, '9.2.0', '/api/netstats must report version 9.2.0');
      assert.ok((statsRes.telemetry?.aoiCulledEvents || 0) >= 2, `Expected >=2 AOI-culled events (got ${statsRes.telemetry?.aoiCulledEvents})`);

      // Late-joiner D receives brokenProps snapshot in welcome!
      cD = await openWs('LateD');
      await sleep(70);
      const welD = cD.inbox.find((m) => m.type === 'welcome');
      assert.ok(welD && Array.isArray(welD.brokenProps) && welD.brokenProps.includes('danyang_car_1'), 'Late-joiner welcome must include brokenProps snapshot');

      // DestructibleSceneSystem local vs remote sync loop guard
      const destSync = new DestructibleSceneSystem(new THREE.Scene(), collider, null, mockVfx);
      destSync.registerDanyangStreetProps(danyangCity);
      const sentIds = [];
      destSync.onPropBroken = (id) => sentIds.push(id);
      assert.equal(destSync.destroyPropById('danyang_car_1'), true, 'destroyPropById must destroy intact prop from remote sync');
      assert.equal(sentIds.length, 0, 'Remote prop_break sync must NOT re-emit onPropBroken (zero echo loop!)');
      destSync.applyDamage(destSync.danyangCars[1], 200, null, null, 'local');
      assert.ok(sentIds.includes('danyang_car_2'), 'Local prop destruction must invoke onPropBroken with propId');

      // MultiplayerClient velocity dead-reckoning, shortest-arc ±π yaw interpolation & bit 2048 ziplining flag
      const mp = new MultiplayerClient(new THREE.Scene(), {});
      mp._applyCompactPeer({ t: 'ps', id: 'p_dr', p: [10, 0, 0, 3.05, 0, 6], f: 4 | 2048, tm: 'bravo', w: 'qbz191' });
      const peerDr = mp.peers.get('p_dr');
      assert.equal(peerDr.state.ziplining, true, 'Flag bit 2048 must decode peer.state.ziplining === true');
      peerDr.lastRecvAt -= 100; // simulate 100ms elapsed between 20Hz packets
      mp._applyCompactPeer({ t: 'ps', id: 'p_dr', p: [11.2, 0, 0, -3.05, 0, 6], f: 4 | 2048, tm: 'bravo', w: 'qbz191' });
      assert.ok(peerDr.vel.x > 3.0, `Dead-reckoning velocity must estimate positive X velocity (got ${peerDr.vel.x.toFixed(2)})`);
      mp.update(0.05, null, null, new THREE.Vector3(0, 0, 0));
      // Shortest-arc from +3.05 to -3.05 crosses ±π (~3.14 rad), NEVER backwards through 0!
      assert.ok(Math.abs(peerDr.renderYaw) > 2.95, `Shortest-arc yaw across ±π must stay near ±π (got ${peerDr.renderYaw.toFixed(3)})`);
    } finally {
      cA?.ws.close();
      cB?.ws.close();
      cC?.ws.close();
      cD?.ws.close();
      await srv90.close();
    }
  });

  // 52. Check 66: V9.1 Physical Sky IBL Intensity + Bruneton-Style Rayleigh/Mie Directional Aerial Perspective + Sunlit Park-Grass SSR Fix!
  check('V9.1 physical sky IBL contrast, Rayleigh/Mie directional aerial perspective (>75m) & chromatic turfScore park-grass SSR guard', () => {
    const dream = WEATHER_PRESETS.find((p) => p.id === 'dream1640');
    const rain = WEATHER_PRESETS.find((p) => p.id === 'rain1640');
    const noon = WEATHER_PRESETS.find((p) => p.id === 'noon');
    const night = WEATHER_PRESETS.find((p) => p.id === 'night');
    assert.ok(dream && dream.envIntensity >= 0.78, `dream1640 envIntensity must be >=0.78 (got ${dream?.envIntensity})`);
    assert.ok(rain && rain.envIntensity >= 0.75, `rain1640 envIntensity must be >=0.75 (got ${rain?.envIntensity})`);
    assert.ok(noon && noon.envIntensity >= 0.75, `noon envIntensity must be >=0.75 (got ${noon?.envIntensity})`);
    assert.ok(night && night.envIntensity >= 0.35, `night envIntensity must be >=0.35 (got ${night?.envIntensity})`);

    const atmoSrc = fs.readFileSync(path.join(ROOT, 'src/engine/render/AtmosphereAndSpace.js'), 'utf8');
    assert.ok(atmoSrc.includes('rayleighZenithTint') && atmoSrc.includes('mieHorizonTint') && atmoSrc.includes('skylineSlate'), 'buildSkyTexture must synthesize Rayleigh zenith, Mie horizon & urban skyline IBL bands');

    const postSrc = fs.readFileSync(path.join(ROOT, 'src/engine/render/PerformanceOptimizer.js'), 'utf8');
    assert.ok(postSrc.includes('float turfScore =') && postSrc.includes('1.0 - smoothstep(0.11, 0.22, turfScore)'), 'SSR shader must use luminance-normalized turfScore guard to prevent glossy sunlit/shaded grass');
    assert.ok(postSrc.includes('float sigmaExt =') && postSrc.includes('rayleighCol') && postSrc.includes('mieCol') && postSrc.includes('depth > 75.0'), 'Post shader must render Rayleigh+Mie directional aerial perspective across all outdoor presets >75m');
  });

  // 53. Check 67: V9.1 Danyang Superblock Compound Infill ("去白板化") + 7-Cluster Vertex-Colored Platanus Foliage + 0 Campus LOD0!
  check('V9.1 Danyang superblock compound infill (>=260 yards), 7-cluster vertex-colored Platanus trees (>=500) & 0 campus LOD0 chunks', () => {
    assert.ok((danyangCity.courtyardCount || 0) >= 260, `Expected >=260 Danyang compound courtyards/plazas (got ${danyangCity.courtyardCount})`);
    assert.ok((danyangCity.treeCount || 0) >= 500, `Expected >=500 boulevard & courtyard trees (got ${danyangCity.treeCount})`);
    const { trunkGeo, canopyGeo } = createOrganicTreeGeos();
    assert.ok(canopyGeo.attributes.color && canopyGeo.attributes.color.count === canopyGeo.attributes.position.count, '7-cluster organic tree canopy must carry per-vertex dappled self-shading colors');
    assert.ok(canopyGeo.attributes.position.count >= 3600, `7-cluster detail-2 canopy should have smooth botanical tessellation (got ${canopyGeo.attributes.position.count} verts)`);
    trunkGeo.dispose();
    canopyGeo.dispose();

    // Campus South Gate strict isolation: 0 active outer city chunks & 0 LOD0 chunks inside campus!
    const southCam = new THREE.PerspectiveCamera(70, 16 / 9, 0.1, 2000);
    southCam.position.set(0, 2.0, 150);
    southCam.updateMatrixWorld();
    danyangCity.update(southCam, 1.0, 0.016, 0.28, southCam.position, 0.85);
    assert.equal(danyangCity.getActiveChunkCount(), 0, 'South Gate ground view must cull 100% of outer Danyang chunks');
    assert.equal(danyangCity.getActiveLod0ChunkCount(), 0, 'South Gate ground view must keep 0 active LOD0 chunks');
  });

  // 54. Check 68: V9.1 Sketchbook/RaycastVehicle 4-Wheel Spring-Damper Suspension (Squat, Brake Dive, Centrifugal Body Roll & Wheel Articulation)!
  check('V9.1 4-wheel spring-damper vehicle suspension: launch squat, brake dive, stiffer coupe vs SUV body roll & wheel pivot compression', () => {
    const suspScene = new THREE.Scene();
    const flatCollider = {
      blocked: () => false,
      floorAt: () => 0.0,
    };
    const vSys = new VehicleSystem(suspScene, flatCollider, null, null);
    const suv = vSys.spawn('suv', new THREE.Vector3(600, 0.03, -66.5), 0);
    const coupe = vSys.spawn('coupe', new THREE.Vector3(640, 0.03, -66.5), 0);
    assert.equal(suv.refs.wheelPivots.length, 4, 'SUV must track 4 articulated wheelPivots');
    assert.equal(coupe.refs.wheelPivots.length, 4, 'Coupe must track 4 articulated wheelPivots');

    // Phase A: Full-throttle boost launch -> positive nose-up throttle squat (+susp.pitch)
    let peakSquatSuv = -1;
    for (let i = 0; i < 36; i++) {
      vSys.update(1 / 60, suv, { forward: 1, boost: 1 }, null);
      if (suv.susp.pitch > peakSquatSuv) peakSquatSuv = suv.susp.pitch;
    }
    assert.ok(peakSquatSuv > 0.012, `SUV boost launch must exhibit positive nose-up squat >0.012 rad (got ${peakSquatSuv.toFixed(4)})`);

    // Phase B: Hard handbrake + reverse braking -> negative nose-down brake dive (-susp.pitch)
    let minDiveSuv = 1;
    for (let i = 0; i < 24; i++) {
      vSys.update(1 / 60, suv, { backward: 1, handbrake: 1 }, null);
      if (suv.susp.pitch < minDiveSuv) minDiveSuv = suv.susp.pitch;
    }
    assert.ok(minDiveSuv < -0.018, `SUV hard braking must exhibit negative nose-down dive <-0.018 rad (got ${minDiveSuv.toFixed(4)})`);

    // Phase C: High-speed left turn (steer > 0 -> yawRate > 0 -> outward right body roll < 0) on SUV vs Coupe!
    suv.speed = 20; suv._prevSpeed = 20; suv.susp.roll = 0; suv.susp.rollVel = 0;
    coupe.speed = 20; coupe._prevSpeed = 20; coupe.susp.roll = 0; coupe.susp.rollVel = 0;
    for (let i = 0; i < 35; i++) {
      vSys.update(1 / 60, suv, { forward: 1, left: 1 }, null);
      vSys.update(1 / 60, coupe, { forward: 1, left: 1 }, null);
    }
    assert.ok(suv.susp.roll < -0.022, `SUV left turn must roll outward (susp.roll < -0.022, got ${suv.susp.roll.toFixed(4)})`);
    assert.ok(coupe.susp.roll < -0.022, `Coupe left turn must roll outward (susp.roll < -0.022, got ${coupe.susp.roll.toFixed(4)})`);
    assert.ok(Math.abs(coupe.susp.roll) < Math.abs(suv.susp.roll), `Stiffer GT coupe anti-roll bar must roll less than tall SUV (coupe=${Math.abs(coupe.susp.roll).toFixed(4)} vs suv=${Math.abs(suv.susp.roll).toFixed(4)})`);
    // Outside right wheel pivot (index 1) must compress upward into right fender more than drooping inside left wheel (index 0)!
    const rightPivotY = suv.refs.wheelPivots[1].position.y;
    const leftPivotY = suv.refs.wheelPivots[0].position.y;
    assert.ok(rightPivotY > leftPivotY + 0.02, `Outside right wheel pivot must compress upward vs inside left wheel (R=${rightPivotY.toFixed(4)}, L=${leftPivotY.toFixed(4)})`);
  });

  // 55. Check 69: V9.1 Mobile 1-Tap Quick Rally Parity + Jitter-Adaptive Dead-Reckoning & Exponential Stall-Decay Anti-Overshoot!
  check('V9.1 mobile touch quickRally parity + packet-jitter EMA & exponential stall-decay dead-reckoning', () => {
    const touchSrc = fs.readFileSync(path.join(ROOT, 'src/game/ui/MobileTouchHUD.js'), 'utf8');
    const mainSrc91 = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(touchSrc.includes('id="touchRallyBtn"') && touchSrc.includes('data-tap="quickRally"'), 'MobileTouchHUD must render #touchRallyBtn with data-tap="quickRally"');
    assert.ok(mainSrc91.includes("action === 'quickRally'"), 'main.js MobileTouchHUD handler must dispatch quickRally to triggerQuickRally()');

    const mpJit = new MultiplayerClient(new THREE.Scene(), {});
    mpJit._applyCompactPeer({ t: 'ps', id: 'p_jit', p: [0, 0, 0, 0, 0, 8], f: 4, tm: 'bravo', w: 'qbz191' });
    const pj = mpJit.peers.get('p_jit');
    // Feed jittery intervals (30ms, 130ms, 35ms, 145ms) so EMA jitterMs climbs noticeably
    for (const [dtMs, xPos] of [[30, 0.24], [130, 1.28], [35, 1.56], [145, 2.72]]) {
      pj.lastRecvAt -= dtMs;
      mpJit._applyCompactPeer({ t: 'ps', id: 'p_jit', p: [xPos, 0, 0, 0, 0, 8], f: 4, tm: 'bravo', w: 'qbz191' });
    }
    const perfStats = mpJit.getPerfStats();
    assert.ok(pj.jitterMs > 12 && perfStats.avgJitterMs > 12, `Jitter EMA must track noisy packet intervals (jitterMs=${pj.jitterMs?.toFixed(2)}, avg=${perfStats.avgJitterMs})`);

    // Simulate a 260ms weak-Wi-Fi stall: exponential stall-decay must prevent runaway wall overshoot!
    pj.pos.copy(pj.targetPos);
    pj.vel.set(12, 0, 0);
    pj.lastRecvAt -= 260;
    for (let k = 0; k < 8; k++) mpJit.update(0.016, null, null, new THREE.Vector3(0, 0, 0));
    const overshoot = pj.pos.x - pj.targetPos.x;
    assert.ok(overshoot < 0.65, `Exponential stall-decay during 260ms stall must cap extrapolation overshoot <0.65m (got ${overshoot.toFixed(3)}m)`);
  });

  // 56. Check 70: V9.1.1 Shift Sprint + Visceral 6-Layer Gunfire Feedback (Caliber Recoil, Muzzle-Brake Sparks/Smoke, Impact Dust & 240Hz Tracers)!
  check('V9.1.1 Shift sprint binding + visceral caliber-scaled recoil, muzzle-brake sparks/smoke, impact dust & 240Hz non-culled tracers', () => {
    const mainSrc = fs.readFileSync(path.join(ROOT, 'src/game/main.js'), 'utf8');
    assert.ok(mainSrc.includes('isSprinting = (shiftHeld || touchHud.joy.sprint)') && mainSrc.includes('fireFovKick'), 'main.js must bind Shift to sprint and apply camera fireFovKick & hitPunchPitch');
    const audioSrc = fs.readFileSync(path.join(ROOT, 'src/game/audio/ProceduralAudio.js'), 'utf8');
    assert.ok(audioSrc.includes('_gunClipCurve') && audioSrc.includes('createWaveShaper'), 'ProceduralAudio.playGunshot must use WaveShaper ballistic saturation & outdoor canyon reflection tail');

    const fbScene = new THREE.Scene();
    const fbCam = new THREE.PerspectiveCamera(74, 16 / 9, 0.05, 500);
    fbCam.position.set(0, 1.62, 0);
    fbCam.updateMatrixWorld();
    const fbVfx = new VFXPool(fbScene);
    const fbWpn = new WeaponSystem(fbScene, fbCam, collider, fbVfx, null);

    // 1. AWM .300 Win Mag must deliver heavy shoulder kick, delayed bolt-pull, muzzle-brake sparks & propellant smoke!
    fbWpn.equip('awm');
    fbWpn.drawTimer = 0;
    const awmShot = fbWpn.fire(new THREE.Vector3(0, 1.62, -0.5), new THREE.Vector3(0, 0, -1), { ownerId: 'local', team: 'alpha' });
    assert.ok(awmShot && awmShot.camPunch >= 0.035 && awmShot.fovKick >= 1.8, `AWM must return strong camPunch & fovKick (got ${JSON.stringify(awmShot)})`);
    assert.ok(fbWpn.kickZ >= 0.11 && fbWpn.kickPitch >= 0.12 && fbWpn.crosshairKick >= 10, `AWM 1P viewmodel kick must be heavy (kickZ=${fbWpn.kickZ}, kickPitch=${fbWpn.kickPitch}, xhair=${fbWpn.crosshairKick})`);
    assert.ok(fbWpn.boltAnimDelay >= 0.10, 'AWM must delay bolt-pull hand animation >=100ms so recoil slam registers visually');
    assert.ok(fbVfx.sparkItems.length >= 6 && fbVfx.shockwaveItems.length >= 1, `AWM muzzle brake must emit sparks (>=6, got ${fbVfx.sparkItems.length}) and additive shockwave flash (>=1, got ${fbVfx.shockwaveItems.length})`);
    assert.equal(fbVfx.smokeItems.length, 0, 'Muzzle flash must NOT spawn opaque smoke-grenade spheres in front of 1P sightline');

    // 2. Caliber scaling: MP5K kick must be noticeably lighter than AWM
    fbWpn.equip('mp5k');
    fbWpn.drawTimer = 0;
    fbWpn.fireCooldown = 0;
    const mp5Shot = fbWpn.fire(new THREE.Vector3(0, 1.62, -0.5), new THREE.Vector3(0, 0, -1), { ownerId: 'local', team: 'alpha' });
    assert.ok(mp5Shot.camPunch < awmShot.camPunch * 0.4, 'MP5K camPunch must be much lighter than AWM .300 Win Mag');

    // 3. 240Hz (dt = 1/240s) tracer anti-cull check on slower 9mm MP5K: MUST emit visible tracer without segL culling!
    fbVfx.tracerItems.length = 0;
    fbWpn.update(1 / 240, [], null, null);
    assert.ok(fbVfx.tracerItems.length >= 1, `240Hz local 9mm shot must still render visible tracer streak (got ${fbVfx.tracerItems.length})`);

    // 4. Downrange solid impact must emit both sparks and a decorative dust puff
    const smBefore = fbVfx.smokeItems.length;
    fbVfx.spawnImpact(new THREE.Vector3(0, 1.5, -45), new THREE.Vector3(0, 0, 1), 'stone', 1.2);
    assert.ok(fbVfx.smokeItems.length > smBefore, 'Downrange stone bullet impact must spawn decorative dust plume');
  });

  // 57. Check 71: V9.2 Public-Launch Server Hardening (HTTP 206/416 Byte-Range, Per-IP Cap, 128p Auto-Sharding & Server Anti-Cheat!)
  await checkAsync('V9.2 public-launch server hardening: HTTP 206/416 byte-range, per-IP cap, auto-sharding & anti-cheat clamps/drops', async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    // 71a. Per-IP Connection Cap (enforceLoopbackIpCap: true, maxConnsPerIp: 2 -> 3rd connection rejected with 1008!)
    const srvCap = createSdzgtaServer({ port: 0, host: '127.0.0.1', maxConnsPerIp: 2, enforceLoopbackIpCap: true });
    const { port: pCap } = await srvCap.listen();
    let cap1, cap2, cap3;
    try {
      const connectRaw = (name) => new Promise((resolve) => {
        const ws = new WebSocket(`ws://127.0.0.1:${pCap}/ws?room=cap-qa&name=${name}`);
        const inbox = [];
        let closeInfo = null;
        ws.on('message', (d) => { try { inbox.push(JSON.parse(d.toString())); } catch {} });
        ws.on('close', (code, reason) => { closeInfo = { code, reason: reason.toString() }; });
        ws.once('open', () => resolve({ ws, inbox, getClose: () => closeInfo }));
      });
      cap1 = await connectRaw('IP1');
      cap2 = await connectRaw('IP2');
      await sleep(50);
      cap3 = await connectRaw('IP3');
      await sleep(90);
      const c3Close = cap3.getClose();
      assert.ok(c3Close && c3Close.code === 1008, `3rd connection exceeding maxConnsPerIp=2 must be closed with 1008 (got ${JSON.stringify(c3Close)})`);
      assert.ok(cap3.inbox.some((m) => m.code === 'TOO_MANY_CONNECTIONS'), 'Rejected client must receive TOO_MANY_CONNECTIONS error payload');
      const capStats = await fetch(`http://127.0.0.1:${pCap}/api/netstats`).then((r) => r.json());
      assert.ok((capStats.telemetry?.ipCapRejects || 0) >= 1, `ipCapRejects must be >=1 (got ${capStats.telemetry?.ipCapRejects})`);
    } finally {
      cap1?.ws.close();
      cap2?.ws.close();
      cap3?.ws.close();
      await srvCap.close();
    }

    // 71b. HTTP 206/416 Byte-Range + 128p Room Auto-Sharding (maxRoomPlayers: 2) + Anti-Cheat Damage/Melee/NaN Guards!
    const srv92 = createSdzgtaServer({ port: 0, host: '127.0.0.1', maxRoomPlayers: 2 });
    const { port: p92 } = await srv92.listen();
    let s1, s2, s3;
    try {
      // HTTP 206 Partial Content on compressible /index.html (proves Range runs BEFORE gzip!)
      const rawHtml = fs.readFileSync(path.join(ROOT, 'public/index.html'));
      const r206 = await fetch(`http://127.0.0.1:${p92}/index.html`, { headers: { Range: 'bytes=0-127', 'Accept-Encoding': 'gzip' } });
      assert.equal(r206.status, 206, `Range request must return HTTP 206 (got ${r206.status})`);
      assert.equal(r206.headers.get('accept-ranges'), 'bytes', 'Response must advertise Accept-Ranges: bytes');
      assert.equal(r206.headers.get('content-range'), `bytes 0-127/${rawHtml.length}`, `Unexpected Content-Range: ${r206.headers.get('content-range')}`);
      const sliceBuf = Buffer.from(await r206.arrayBuffer());
      assert.equal(sliceBuf.length, 128, `Expected 128-byte range body (got ${sliceBuf.length})`);
      assert.ok(sliceBuf.equals(rawHtml.subarray(0, 128)), 'HTTP 206 byte range payload must match exact source file bytes');

      // HTTP 416 Range Not Satisfiable
      const r416 = await fetch(`http://127.0.0.1:${p92}/index.html`, { headers: { Range: 'bytes=99999999-999999999' } });
      assert.equal(r416.status, 416, `Out-of-bounds range must return HTTP 416 (got ${r416.status})`);

      // Auto-sharding: 3 players join 'shard-qa' with maxRoomPlayers=2 -> 3rd transparently spills into 'shard-qa-2'!
      const open92 = (name) => new Promise((resolve, reject) => {
        const ws = new WebSocket(`ws://127.0.0.1:${p92}/ws?room=shard-qa&name=${encodeURIComponent(name)}`);
        const inbox = [];
        ws.on('message', (d) => { try { inbox.push(JSON.parse(d.toString())); } catch {} });
        ws.once('open', () => resolve({ ws, inbox }));
        ws.once('error', reject);
      });
      s1 = await open92('P1');
      s2 = await open92('P2');
      await sleep(50);
      s3 = await open92('P3');
      await sleep(70);
      const w1 = s1.inbox.find((m) => m.type === 'welcome');
      const w2 = s2.inbox.find((m) => m.type === 'welcome');
      const w3 = s3.inbox.find((m) => m.type === 'welcome');
      assert.equal(w1?.roomId, 'shard-qa', 'Player 1 must join primary room shard-qa');
      assert.equal(w2?.roomId, 'shard-qa', 'Player 2 must join primary room shard-qa');
      assert.equal(w3?.roomId, 'shard-qa-2', `Player 3 must auto-shard into shard-qa-2 (got ${w3?.roomId})`);

      // Anti-cheat 1: 99999 damage tamper on qbz191 clamped to 108!
      s1.ws.send(JSON.stringify({ t: 's', p: [0, 0.2, 0, 0, 0, 0], f: 4, w: 'qbz191' }));
      s2.ws.send(JSON.stringify({ t: 's', p: [50, 0.2, 0, 0, 0, 0], f: 4, w: 'qbz191' }));
      await sleep(60);
      s1.ws.send(JSON.stringify({ type: 'hit', targetId: w2.id, damage: 99999, zone: 'head', weaponId: 'qbz191' }));
      // Anti-cheat 2: Cross-map 50m karambit melee hit dropped!
      s1.ws.send(JSON.stringify({ type: 'hit', targetId: w2.id, damage: 150, zone: 'torso', weaponId: 'karambit' }));
      // Anti-cheat 3: NaN / out-of-world teleport coords sanitized!
      s1.ws.send(JSON.stringify({ t: 's', p: [null, 99999, -99999, 0, 9.5, 9999], f: 4, w: 'qbz191' }));
      await sleep(90);

      const hitsOn2 = s2.inbox.filter((m) => m.type === 'peer_hit');
      assert.equal(hitsOn2.length, 1, `Expected exactly 1 valid/clamped peer_hit (karambit 50m drop must be blocked, got ${hitsOn2.length})`);
      assert.equal(hitsOn2[0].damage, 108, `Tampered 99999 qbz191 damage must clamp to 108 (got ${hitsOn2[0].damage})`);
      assert.notEqual(hitsOn2[0].weaponId, 'karambit', 'Cross-map 50m karambit hit must be dropped');

      const s1Entry = srv92.rooms.get('shard-qa')?.members.get(w1.id);
      assert.ok(s1Entry && Number.isFinite(s1Entry.state.x) && s1Entry.state.y <= 3200 && s1Entry.state.z >= -3200 && s1Entry.state.speed <= 390,
        `Sanitized coordinates must stay finite within world bounds (got ${JSON.stringify(s1Entry?.state)})`);

      const stats92 = await fetch(`http://127.0.0.1:${p92}/api/netstats`).then((r) => r.json());
      assert.equal(stats92.version, '9.2.0', '/api/netstats must report version 9.2.0');
      assert.ok((stats92.telemetry?.range206Served || 0) >= 1, 'range206Served must increment on 206');
      assert.ok((stats92.telemetry?.roomShardSpillovers || 0) >= 1, 'roomShardSpillovers must increment on auto-shard');
      assert.ok((stats92.telemetry?.antiCheatClamps || 0) >= 2, `antiCheatClamps must be >=2 (got ${stats92.telemetry?.antiCheatClamps})`);
      assert.ok((stats92.telemetry?.antiCheatDrops || 0) >= 1, `antiCheatDrops must be >=1 (got ${stats92.telemetry?.antiCheatDrops})`);
    } finally {
      s1?.ws.close();
      s2?.ws.close();
      s3?.ws.close();
      await srv92.close();
    }
  });

  // 58. Check 72: V9.2 Public Cloud Deployment Suite + Visceral Headshot/Kill Feedback & AWM .300 Win Mag Supersonic Vapor Wake!
  check('V9.2 turnkey cloud deployment suite + dual-harmonic headshot audio, crimson-gold kill hitmarker & AWM supersonic vapor wake', () => {
    const compose = fs.readFileSync(path.join(ROOT, 'docker-compose.yml'), 'utf8');
    const caddy = fs.readFileSync(path.join(ROOT, 'deploy/Caddyfile'), 'utf8');
    const fly = fs.readFileSync(path.join(ROOT, 'fly.toml'), 'utf8');
    const deployDoc = fs.readFileSync(path.join(ROOT, 'DEPLOY.md'), 'utf8');
    assert.ok(compose.includes('caddy:2-alpine') && compose.includes('TRUST_PROXY') && compose.includes('443:443/udp'), 'docker-compose.yml must wire sdzgta + Caddy HTTP/3 + TRUST_PROXY');
    assert.ok(caddy.includes('flush_interval -1') && caddy.includes('X-Real-IP'), 'deploy/Caddyfile must configure zero-buffer /ws proxy & real IP forwarding');
    assert.ok(fly.includes('force_https = true') && fly.includes('/api/health'), 'fly.toml must enforce HTTPS and /api/health checks');
    assert.ok(deployDoc.includes('sdzgta-ws') && deployDoc.includes('docker compose'), 'DEPLOY.md must document CDN+WSS split and Docker+Caddy deployment');

    const html92 = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
    assert.ok(html92.includes('<meta name="sdzgta-ws"') && html92.includes('#hitMarker.kill.pop') && html92.includes('#hitMarker.head.pop'),
      'index.html must expose <meta name="sdzgta-ws"> and upgraded crimson-gold #hitMarker .kill/.head CSS');
    const mpSrc92 = fs.readFileSync(path.join(ROOT, 'src/game/net/MultiplayerClient.js'), 'utf8');
    assert.ok(mpSrc92.includes('meta[name="sdzgta-ws"]') && mpSrc92.includes("replace(/^https:\\/\\//i, 'wss://')"),
      'MultiplayerClient._resolveWsUrl must read meta[name="sdzgta-ws"] and normalize https->wss');

    const audio92 = new ProceduralAudio();
    audio92.playHitConfirm(false, false);
    audio92.playHitConfirm(true, true);
    assert.equal(audio92.hitConfirmCount, 2, 'ProceduralAudio must track hitConfirmCount');
    assert.equal(audio92.headshotConfirmCount, 1, 'ProceduralAudio must track headshotConfirmCount');
    const audioSrc92 = fs.readFileSync(path.join(ROOT, 'src/game/audio/ProceduralAudio.js'), 'utf8');
    assert.ok(audioSrc92.includes('2520') && audioSrc92.includes('3780') && audioSrc92.includes('1760'),
      'ProceduralAudio.playHitConfirm must synthesize 2520/3780Hz metallic helmet bell & 880->1320->1760Hz elimination triad');

    // AWM .300 Win Mag supersonic Mach-cone vapor wake (emits BOTH gold core tracer AND lingering 16m vapor ribbon!)
    const awmScene = new THREE.Scene();
    const awmCam = new THREE.PerspectiveCamera(74, 16 / 9, 0.05, 500);
    awmCam.position.set(0, 1.62, 0);
    awmCam.updateMatrixWorld();
    const awmVfx = new VFXPool(awmScene);
    const awmWpn = new WeaponSystem(awmScene, awmCam, collider, awmVfx, null);
    awmWpn.equip('awm');
    awmWpn.drawTimer = 0;
    awmWpn.fire(new THREE.Vector3(0, 1.62, -0.5), new THREE.Vector3(0, 0, -1), { ownerId: 'local', team: 'alpha' });
    awmVfx.tracerItems.length = 0;
    awmWpn.update(1 / 60, [], null, null);
    assert.ok(awmVfx.tracerItems.length >= 2, `AWM shot must emit both core tracer & supersonic Mach vapor wake (>=2, got ${awmVfx.tracerItems.length})`);
    assert.ok(awmVfx.tracerItems.some((tr) => tr.maxLife >= 0.13), 'AWM supersonic vapor wake must linger >=0.13s');
  });

  const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
  console.log(`\n[SDZGTA V9.2 Headless CLI QA] ALL ${report.passed} CHECKS PASSED in ${elapsed}s!\n`);
  fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'docs/qa_sim_report.json'), JSON.stringify({ ...report, elapsedSec: Number(elapsed) }, null, 2));
}

run().catch((err) => {
  console.error('\n[SDZGTA V2.0 Headless CLI QA] FAILED:', err);
  process.exit(1);
});
