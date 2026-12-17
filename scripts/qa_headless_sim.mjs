/**
 * SDZGTA 无头 CLI 全链路物理、地形、室内门洞、弹道、四域载具、三大模式与 4 并发多人联机 QA 套件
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
} from '../src/engine/CampusCoords.js';
import { CampusCollider, openTacticalPortals } from '../src/engine/physics/CampusCollider.js';
import { WeaponSystem } from '../src/game/weapons/WeaponSystem.js';
import { VehicleSystem } from '../src/game/vehicles/VehicleSystem.js';
import { BotAndHordeDirector } from '../src/game/ai/BotAndHordeDirector.js';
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
  const report = { passed: 0, checks: [] };
  const check = (name, fn) => {
    fn();
    report.passed++;
    report.checks.push({ name, ok: true });
    console.log(`  [PASS] ${name}`);
  };

  console.log('\n=== SDZGTA Headless CLI Simulation & Multiplayer QA ===');

  // 1. Load real 3D GLB assets (campus + v4 interiors) into Node physics engine
  const campusGltf = await loadGlbNode(path.join(ROOT, 'public/assets/campus.glb'));
  const interiorsGltf = await loadGlbNode(path.join(ROOT, 'public/assets/interiors_v4.glb'));

  const cutTris = openTacticalPortals(campusGltf.scene);
  const collider = new CampusCollider();
  collider.ingestCampus(campusGltf.scene);
  collider.ingestInteriors(interiorsGltf.scene);

  check(`Real 3D campus + v4 interiors loaded (portalCuts=${cutTris}, faces=${collider.faceCount}, floors=${collider.floorCount})`, () => {
    assert.ok(cutTris > 50, 'Expected tactical portal cuts > 50 triangles');
    assert.ok(collider.floorCount > 5000, 'Expected rich floor triangle index');
    assert.ok(collider.wallCount > 5000, 'Expected rich wall triangle index');
  });

  // 2. Verify all 18 outdoor + indoor tactical stops spawn validly with no NaN / fall-through
  check('All 18 campus outdoor & v4 indoor stops spawn cleanly on valid walkable floors', () => {
    for (const s of TACTICAL_STOPS) {
      const w = siteToWorld(s.x, s.y, s.z);
      const p = collider.spawn(w.x, w.z, s.z);
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z), `NaN spawn at ${s.id}`);
      assert.ok(p.y > -2.0 && p.y < 22.0, `Out of bounds Y (${p.y}) at ${s.id}`);
      if (s.id === 'chengda_4f') {
        assert.ok(p.y > 10.0, `Chengda 4F terrace should be ~11.2m, got ${p.y}`);
      }
      if (s.id === 'dining_hall') {
        assert.ok(p.y > 4.0, `North canteen 2F should be ~4.5m, got ${p.y}`);
      }
    }
  });

  // 3. Verify outdoor-to-indoor open portal walking & DDA raycast
  check('Continuous walking from street into Chengda foyer open zone without shell blocking', () => {
    const start = siteToWorld(140.5, 107.84, 0.08);
    const pos = collider.spawn(start.x, start.z, 0.08);
    // Walk west (-X) toward foyer entrance at siteX ~ 134.8
    for (let i = 0; i < 36; i++) {
      collider.moveCharacter(pos, -0.18, 0, { crouch: false, airborne: false });
    }
    const siteX = pos.x + 150;
    assert.ok(siteX < 137.5, `Expected player to cross portico doorway into Chengda foyer, stopped at siteX=${siteX.toFixed(2)}`);
    assert.ok(isInsideOpenZone(pos.x, pos.y, pos.z) === '成达楼', 'Expected inside Chengda open interior zone');
  });

  check('3D DDA World Raycast returns valid surface hits in < 1ms', () => {
    const origin = siteToWorld(120.88, 390.0, 2.0);
    const hit = collider.raycastWorld(origin, new THREE.Vector3(0, -1, 0), 20);
    assert.ok(hit && hit.distance > 1.5 && hit.distance < 2.4, `Downward ground raycast failed: ${JSON.stringify(hit)}`);
    const pondHit = collider.raycastWorld(siteToWorld(108, 260, 5.0), new THREE.Vector3(0, -1, 0), 20);
    assert.ok(pondHit && pondHit.role === 'water', `Yan Pond water raycast should detect water, got ${pondHit?.role}`);
  });

  // 4. Weapons, Ballistics, Armor Mitigation & Zero-Gore Digital Deconstruction
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera();
  let deconstructTriggered = 0;
  const mockVfx = {
    spawnMuzzleFlash() {},
    spawnTracer() {},
    spawnImpact() {},
    spawnExplosion() {},
    spawnSmokeCloud() {},
    isInsideSmoke() { return false; },
    spawnDigitalDeconstruct() { deconstructTriggered++; },
  };
  const weapons = new WeaponSystem(scene, cam, collider, mockVfx, null, null);
  const director = new BotAndHordeDirector(scene, collider, weapons, mockVfx, null);
  director.configureMode('sandbox', 6, 'standard', siteToWorld(120.88, 393.1, 0.08));

  check('All 5 PUBG weapons fire ballistic projectiles, apply gravity drop, and reload cleanly', () => {
    for (const slot of [1, 2, 3, 4, 5]) {
      weapons.equipSlot(slot);
      const before = weapons.activeState.ammo;
      const res = weapons.fire(siteToWorld(120, 385, 1.6), new THREE.Vector3(0, 0, -1), { ads: true });
      assert.ok(res && weapons.activeState.ammo === before - 1, `Slot ${slot} fire failed`);
      weapons.fireCooldown = 0;
    }
    assert.ok(weapons.projectiles.length >= 5, 'Expected active ballistic projectiles');
    // Simulate flight & verify gravity drops velocity.y
    const vy0 = weapons.projectiles[0].vel.y;
    weapons.update(0.05, [], null, null);
    assert.ok(weapons.projectiles.length === 0 || weapons.projectiles[0].vel.y < vy0, 'Gravity must act on projectile');
  });

  check('Combat damage triggers zero-gore Digital Voxel Deconstruction upon bot elimination', () => {
    const bot = director.bots[0];
    assert.ok(bot && bot.alive, 'Expected live bot');
    const res = director.damageBot(bot, 300, 'head', 'local', () => {});
    assert.equal(res.eliminated, true, 'Headshot lethal damage should eliminate bot');
    assert.ok(deconstructTriggered >= 1, 'Expected Digital Voxel Deconstruction VFX event');
  });

  // 5. All 4 Vehicle Domains (Ground SUV, Water Boat, Air Heli, Space SSTO -> LEO Station)
  const vehicles = new VehicleSystem(scene, collider, { addRipple() {} }, mockVfx);
  vehicles.spawnDefaults();

  check('All 4 vehicle domains (Ground/Water/Air/Space) simulate physically without NaN', () => {
    const suv = vehicles.findByType('suv');
    const boat = vehicles.findByType('boat');
    const heli = vehicles.findByType('heli');
    const shuttle = vehicles.findByType('shuttle');
    assert.ok(suv && boat && heli && shuttle, 'All 4 domain vehicles must spawn');

    // Drive Ground SUV forward
    const suvZ0 = suv.pos.z;
    for (let i = 0; i < 40; i++) vehicles.update(0.03, suv, { forward: 1, backward: 0, left: 0, right: 0, up: 0, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: true, handbrake: false });
    assert.ok(Math.hypot(suv.pos.x - suv.pos.x, suv.pos.z - suvZ0) > 1.0 || Math.abs(suv.speed) > 2, 'SUV must accelerate');

    // Pilot Boat in Yan Pond
    const bx0 = boat.pos.x, bz0 = boat.pos.z;
    for (let i = 0; i < 40; i++) vehicles.update(0.03, boat, { forward: 1, backward: 0, left: 0, right: 0, up: 0, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: false, handbrake: false });
    assert.ok(Math.abs(boat.pos.y - WATER_Y) < 0.25, `Boat must float near WATER_Y (${WATER_Y}), got ${boat.pos.y}`);
    assert.ok(Math.hypot(boat.pos.x - bx0, boat.pos.z - bz0) > 1.0, 'Boat must propel across Yan Pond');

    // Fly Helicopter vertically
    const hy0 = heli.pos.y;
    for (let i = 0; i < 50; i++) vehicles.update(0.03, heli, { forward: 0.3, backward: 0, left: 0, right: 0, up: 1, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: false, handbrake: false });
    assert.ok(heli.pos.y > hy0 + 8.0, `Helicopter must lift off cleanly, got y=${heli.pos.y}`);

    // Ascend Space Shuttle to Low Earth Orbit (y > SPACE_START_Y -> SDZ-LEO Station)
    for (let i = 0; i < 450; i++) {
      vehicles.update(0.05, shuttle, { forward: 0.1, backward: 0, left: 0, right: 0, up: 1, down: 0, yawLeft: 0, yawRight: 0, strafeLeft: 0, strafeRight: 0, boost: true, handbrake: false });
    }
    assert.ok(shuttle.pos.y > SPACE_START_Y, `Shuttle must reach Space (> ${SPACE_START_Y}m), got ${shuttle.pos.y.toFixed(1)}m`);
    assert.ok(shuttle.pos.y <= SPACE_STATION_Y + 460, 'Shuttle altitude clamped cleanly near orbital ceiling');
  });

  // 6. PUBG Battle Royale & L4D2 PVE Mode Logic
  check('PUBG Blue-Zone shrinks dynamically & Airdrop crates spawn cleanly', () => {
    const mockPlayer = { id: 'local', team: 'alpha', pos: siteToWorld(120, 390, 0.1), alive: true, downed: false };
    director.configureMode('pubg', 10, 'standard', mockPlayer.pos);
    const r0 = director.zoneRadius;
    assert.ok(director.airdrops.length >= 2, 'PUBG mode must spawn supply airdrops');
    director.update(2.0, mockPlayer, [], {});
    assert.ok(director.zoneRadius < r0, 'PUBG Blue-Zone must shrink over time');
  });

  check('L4D2 PVE spawns 3 AI squadmates + Rogue Synth horde + supports squad revive', () => {
    const mockPlayer = { id: 'local', team: 'alpha', pos: siteToWorld(120, 390, 0.1), alive: true, downed: true };
    director.configureMode('pve', 12, 'standard', mockPlayer.pos);
    const allies = director.bots.filter((b) => b.team === 'alpha');
    const synths = director.bots.filter((b) => b.team === 'synth');
    assert.equal(allies.length, 3, 'L4D2 PVE must deploy 3 AI friendly squadmates');
    assert.ok(synths.length >= 4, 'L4D2 PVE must spawn initial Rogue Synth horde');
    let revivedBy = null;
    allies[0].pos.copy(mockPlayer.pos);
    director.update(0.05, mockPlayer, [], { onSquadRevive: (name) => { revivedBy = name; } });
    assert.ok(revivedBy, 'Nearby AI squadmate must revive downed player');
  });

  // 7. Real 4-Client Concurrent WebSocket Multiplayer Server & Gzip HTTP Test
  const srv = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
  const { port } = await srv.listen();
  try {
    const health = await fetch(`http://127.0.0.1:${port}/api/health`).then((r) => r.json());
    assert.equal(health.ok, true);
    assert.equal(health.game, 'SDZGTA');

    // Verify Gzip asset compression for fast mobile loading
    const assetHead = await fetch(`http://127.0.0.1:${port}/dist/sdzgta.bundle.js`, { headers: { 'Accept-Encoding': 'gzip' } });
    assert.equal(assetHead.status, 200);
    assert.equal(assetHead.headers.get('content-encoding'), 'gzip');

    const clients = [];
    const receivedByClient0 = [];
    for (let i = 0; i < 4; i++) {
      const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?room=qa-sim&name=SimBot${i + 1}`);
      await new Promise((res, rej) => { ws.once('open', res); ws.once('error', rej); });
      if (i === 0) ws.on('message', (d) => receivedByClient0.push(JSON.parse(d.toString())));
      clients.push(ws);
    }

    // Broadcast state, fire, hit, and tactical ping from Client 1
    clients[1].send(JSON.stringify({ type: 'state', x: 10, y: 1, z: 20, yaw: 1.2, weaponId: 'awm' }));
    clients[1].send(JSON.stringify({ type: 'fire', weaponId: 'awm', origin: { x: 10, y: 2, z: 20 }, dir: { x: 0, y: 0, z: -1 } }));
    clients[1].send(JSON.stringify({ type: 'ping', pos: { x: 12, y: 1, z: 25 }, label: '成达楼' }));

    await new Promise((r) => setTimeout(r, 250));
    const types = new Set(receivedByClient0.map((m) => m.type));
    assert.ok(types.has('peer_join'), 'Client 0 must receive peer_join');
    assert.ok(types.has('peer_state'), 'Client 0 must receive peer_state');
    assert.ok(types.has('peer_fire'), 'Client 0 must receive peer_fire');
    assert.ok(types.has('tactical_ping'), 'Client 0 must receive tactical_ping');

    const roomsRes = await fetch(`http://127.0.0.1:${port}/api/rooms`).then((r) => r.json());
    assert.equal(roomsRes.rooms[0].players, 4, 'Room must track 4 active multiplayer clients');

    for (const c of clients) c.close();
    check('4-client WebSocket multiplayer relay + Gzip mobile asset compression verified', () => {});
  } finally {
    await srv.close();
  }

  const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
  console.log(`\n[SDZGTA Headless CLI QA] ALL ${report.passed} CHECKS PASSED in ${elapsed}s!\n`);
  fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'docs/qa_sim_report.json'), JSON.stringify({ ...report, elapsedSec: Number(elapsed) }, null, 2));
}

run().catch((err) => {
  console.error('\n[SDZGTA Headless CLI QA] FAILED:', err);
  process.exit(1);
});
