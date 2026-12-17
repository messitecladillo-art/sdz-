import * as THREE from 'three';
import {
  ORIGIN_X, ORIGIN_Y, WATER_Y, SPACE_STATION_Y, TACTICAL_STOPS,
  siteToWorld, campusAreaName, isInPondXZ,
} from '../engine/CampusCoords.js';
import { CampusWorld } from '../engine/CampusWorld.js';
import { AtmosphereSystem } from '../engine/render/AtmosphereAndSpace.js';
import { createPostPipeline, AdaptiveQualityGovernor } from '../engine/render/PerformanceOptimizer.js';
import { VFXPool } from '../engine/render/VFXPool.js';
import { ProceduralAudio } from './audio/ProceduralAudio.js';
import { TacticalAvatar } from './entities/TacticalAvatar.js';
import { WeaponSystem } from './weapons/WeaponSystem.js';
import { VehicleSystem } from './vehicles/VehicleSystem.js';
import { BotAndHordeDirector } from './ai/BotAndHordeDirector.js';
import { MultiplayerClient } from './net/MultiplayerClient.js';
import { MobileTouchHUD } from './ui/MobileTouchHUD.js';

const $ = (id) => document.getElementById(id);

const params = new URLSearchParams(location.search);
const isTouchDevice =
  params.get('touch') === '1' ||
  matchMedia('(pointer: coarse)').matches ||
  navigator.maxTouchPoints > 0;
const isMobile = isTouchDevice && Math.min(window.innerWidth, window.innerHeight) < 920;

// Register PWA Service Worker for instant mobile repeat loading
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}

// =========================================================================
// 1. Renderer, Scene, Camera & Next-Gen Post-Processing Setup
// =========================================================================
const canvas = $('view');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !isMobile,
  logarithmicDepthBuffer: true,
  powerPreference: 'high-performance',
  alpha: false,
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.96;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;

const gl = renderer.getContext();
const dbgExt = gl.getExtension('WEBGL_debug_renderer_info');
const gpuRenderer = dbgExt ? gl.getParameter(dbgExt.UNMASKED_RENDERER_WEBGL) : 'WebGL2';
const isSoftwareGpu = /swiftshader|llvmpipe|software/i.test(gpuRenderer);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(68, window.innerWidth / Math.max(1, window.innerHeight), 0.08, 6500);
scene.add(camera);

const governor = new AdaptiveQualityGovernor(renderer, isMobile || isSoftwareGpu);
const postPipeline = !isSoftwareGpu && renderer.extensions.has('EXT_color_buffer_float')
  ? createPostPipeline(renderer, !isMobile)
  : null;

const atmosphere = new AtmosphereSystem(scene, renderer, isMobile || isSoftwareGpu);
const world = new CampusWorld(scene, renderer, atmosphere, isMobile || isSoftwareGpu);
const vfx = new VFXPool(scene);
const audio = new ProceduralAudio();

// =========================================================================
// 2. Player State, Articulated Avatar, CCC & Camera Spring-Arm
// =========================================================================
const player = {
  id: 'local',
  name: params.get('name') || `特勤-${Math.floor(100 + Math.random() * 899)}`,
  team: 'alpha',
  scale: 1.0,
  pos: siteToWorld(120.88, 393.1, 0.08),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0.05,
  hp: 100,
  maxHp: 100,
  armor: 100,
  maxArmor: 100,
  alive: true,
  downed: false,
  crouch: false,
  lean: 0, // -1 left, 0 center, +1 right
  firstPerson: false,
  ads: false,
  freeLook: false,
  freeLookYawOffset: 0,
  grounded: true,
  parachute: false,
  inWater: false,
  vehicle: null,
  kills: 0,
  stepPhase: 0,
  lastStepHalf: 0,
  damageFlash: 0,
};

const playerAvatar = new TacticalAvatar({ team: 'alpha', role: 'operator', weaponId: 'qbz191' });
playerAvatar.root.position.copy(player.pos);
scene.add(playerAvatar.root);

let weapons, vehicles, director, net;

// =========================================================================
// 3. Input & PUBG-Mobile Touch HUD
// =========================================================================
const keys = new Set();
let mouseDownLeft = false;
let mouseDownRight = false;
let dragLook = null;
let uiPaused = false;
let selectedMode = params.get('mode') || 'sandbox';
let noticeTimeout = 0;

function showNotice(text, ms = 2600) {
  const el = $('noticeToast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => { el.hidden = true; }, ms);
}

function addKillfeed(text) {
  const kf = $('killfeed');
  const div = document.createElement('div');
  div.className = 'kf-item';
  div.textContent = text;
  kf.prepend(div);
  while (kf.children.length > 5) kf.lastChild.remove();
  setTimeout(() => div.remove(), 5500);
}

let hitMarkerTimer = 0;
function triggerHitMarker(headshot = false) {
  const el = $('hitMarker');
  el.classList.toggle('head', headshot);
  el.classList.add('show');
  hitMarkerTimer = 0.14;
}

const touchHud = new MobileTouchHUD($('touchHud'), {
  onAimDelta(dx, dy) {
    const sens = player.ads ? 0.0022 : 0.0044;
    player.yaw -= dx * sens;
    player.pitch = THREE.MathUtils.clamp(player.pitch - dy * sens, -1.42, 1.42);
  },
  onFireStart() {
    audio.unlock();
    tryFireLocal();
  },
  onAction(action) {
    audio.unlock();
    if (action === 'ads') player.ads = !player.ads;
    else if (action === 'jump') triggerJumpOrParachute();
    else if (action === 'crouch') player.crouch = !player.crouch;
    else if (action === 'reload') weapons?.startReload();
    else if (action === 'grenade') triggerThrowGrenade();
    else if (action === 'heal') triggerUseMedkit();
    else if (action === 'leanLeft') player.lean = player.lean === -1 ? 0 : -1;
    else if (action === 'leanRight') player.lean = player.lean === 1 ? 0 : 1;
    else if (action === 'view') player.firstPerson = !player.firstPerson;
    else if (action === 'interact') triggerInteract();
    else if (action === 'vehMenu') toggleModal('vehModal');
  },
});
touchHud.setEnabled(isTouchDevice);

// =========================================================================
// 4. Gameplay Actions (Teleport, Fire, Interact Vehicle, Space Drop, Medkit)
// =========================================================================
function teleportToStop(stopIdOrIndex) {
  const stop = typeof stopIdOrIndex === 'number'
    ? TACTICAL_STOPS[stopIdOrIndex]
    : TACTICAL_STOPS.find((s) => s.id === stopIdOrIndex);
  if (!stop) return false;
  if (player.vehicle) exitVehicle(false);
  const wpos = siteToWorld(stop.x, stop.y, stop.z);
  const safe = world.collider.spawn(wpos.x, wpos.z, stop.z);
  player.pos.copy(safe);
  player.vel.set(0, 0, 0);
  player.parachute = false;
  player.grounded = true;
  player.yaw = Math.atan2((safe.x + ORIGIN_X) - stop.tx, (safe.z + ORIGIN_Y) - stop.ty);
  player.pitch = 0.03;
  playerAvatar.root.position.copy(player.pos);
  atmosphere.update(player.pos, 0, true);
  showNotice(`已部署至：${stop.name}`);
  return true;
}

function triggerJumpOrParachute() {
  if (player.vehicle) return;
  if (!player.grounded && player.pos.y > 4.5 && !player.parachute) {
    player.parachute = true;
    showNotice('已展开战术降落伞！');
    return;
  }
  if (player.grounded || player.inWater) {
    player.vel.y = 5.4;
    player.grounded = false;
    player.crouch = false;
  }
}

function triggerUseMedkit() {
  if (!weapons || weapons.medkits <= 0 || (player.hp >= player.maxHp && player.armor >= player.maxArmor)) return;
  weapons.medkits--;
  player.hp = Math.min(player.maxHp, player.hp + 55);
  player.armor = Math.min(player.maxArmor, player.armor + 50);
  showNotice(`已使用战术修复包（剩余 ${weapons.medkits}）`);
}

function triggerThrowGrenade() {
  if (!weapons || player.vehicle) return;
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const orig = camera.position.clone().addScaledVector(dir, 0.7);
  const g = weapons.throwGrenade(orig, dir, player.id, player.team);
  if (g) showNotice(`投掷 ${g.def.name}`);
}

function enterVehicle(v) {
  if (!v) return;
  player.vehicle = v;
  player.ads = false;
  player.parachute = false;
  v.driverId = player.id;
  touchHud.setVehicleDomain(v.domain);
  showNotice(`已驾驶：${v.spec.name}`);
}

function exitVehicle(autoParachute = true) {
  const v = player.vehicle;
  if (!v) return;
  v.driverId = null;
  player.vehicle = null;
  touchHud.setVehicleDomain(null);
  const sideX = Math.cos(v.yaw) * 2.8;
  const sideZ = -Math.sin(v.yaw) * 2.8;
  player.pos.set(v.pos.x + sideX, v.pos.y + 0.5, v.pos.z + sideZ);
  player.vel.set(0, 0, 0);
  const groundY = world.collider.floorAt(player.pos.x, player.pos.z, player.pos.y + 1.5, -2.0) ?? 0;
  if (autoParachute && player.pos.y - groundY > 12) {
    player.parachute = true;
    player.grounded = false;
    showNotice('高空离机 · 自动展开 HALO 战术降落伞！');
  } else {
    player.pos.y = Math.max(groundY + 0.05, v.pos.y);
    player.grounded = true;
  }
}

function triggerInteract() {
  if (player.vehicle) {
    exitVehicle(true);
    return;
  }
  const nearVeh = vehicles.findNearest(player.pos, 8.5);
  if (nearVeh) {
    enterVehicle(nearVeh);
    return;
  }
  // Check airdrop crates
  for (const d of director.airdrops) {
    if (!d.looted && player.pos.distanceTo(d.pos) < 4.5) {
      d.looted = true;
      d.group.visible = false;
      weapons.resupplyAll();
      player.armor = 100;
      showNotice('已开启超级空投补给箱：全弹药 + 三级护甲补满！');
      return;
    }
  }
  showNotice('附近无载具或补给箱（按 J 随时召唤四域载具）');
}

function deployVehiclePreset(code) {
  closeAllModals();
  if (code === 'orbit_insert') {
    let shuttle = vehicles.findByType('shuttle');
    if (!shuttle) shuttle = vehicles.spawn('shuttle', new THREE.Vector3(0, SPACE_STATION_Y - 110, 85), 0);
    shuttle.pos.set(0, SPACE_STATION_Y - 35, 95);
    shuttle.vel.set(0, 0, 0);
    shuttle.yaw = 0;
    enterVehicle(shuttle);
    atmosphere.update(shuttle.pos, 0, true);
    showNotice('天梭 SSTO 已抵达 SDZ-LEO 近地轨道演训空间站 (2,065m)！按 F 可执行 HALO 再入跳伞');
    return;
  }
  if (code === 'halo_drop') {
    if (player.vehicle) exitVehicle(false);
    player.pos.copy(siteToWorld(132, 165, 360));
    player.vel.set(0, -4, 0);
    player.parachute = true;
    player.grounded = false;
    showNotice('已启动 360m 高空 HALO 战术伞降！WASD 控伞落向省丹中任意屋顶');
    return;
  }
  if (player.vehicle) exitVehicle(false);
  if (code === 'boat') {
    const boat = vehicles.spawn('boat', siteToWorld(112.5, 274.0, WATER_Y), 0.22);
    enterVehicle(boat);
    return;
  }
  const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const dropPos = player.pos.clone().addScaledVector(fwd, 5.5);
  const v = vehicles.spawn(code, dropPos, player.yaw);
  enterVehicle(v);
}

function tryFireLocal() {
  if (!weapons || uiPaused || !player.alive) return;
  if (player.vehicle && (player.vehicle.domain === 'air' || player.vehicle.domain === 'space')) {
    // Aircraft / Shuttle mounted nose cannon fire!
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const muzzle = player.vehicle.pos.clone().add(new THREE.Vector3(0, 1.4, 0)).addScaledVector(dir, 3.8);
    weapons.spawnExternalShot(player.id, player.team, 'akm', muzzle, dir, camera.position);
    vfx.spawnMuzzleFlash(muzzle);
    return;
  }
  if (player.vehicle) return;

  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const orig = camera.position.clone().addScaledVector(dir, player.firstPerson ? 0.55 : 1.15);
  const fired = weapons.fire(orig, dir, { ads: player.ads, ownerId: player.id, team: player.team });
  if (fired) {
    player.pitch = THREE.MathUtils.clamp(player.pitch + fired.pitchKick, -1.45, 1.45);
    player.yaw += fired.yawKick;
    net.sendFire(fired.weaponId, fired.origin, fired.dir);
  }
}

function applyPlayerDamage(rawDmg, attackerName, fromPos) {
  if (!player.alive) return;
  const mit = player.armor > 0 ? 0.62 : 1.0;
  const dealt = Math.max(2, Math.round(rawDmg * mit));
  if (player.armor > 0) player.armor = Math.max(0, player.armor - Math.round(dealt * 0.5));
  player.hp -= dealt;
  player.damageFlash = 1.0;

  if (player.hp <= 0) {
    if (director.mode === 'pve' && !player.downed) {
      player.hp = 35;
      player.downed = true;
      showNotice('战术护甲过载倒地！AI 小队队友正在赶来数字修复救援…', 4000);
      return;
    }
    player.hp = 0;
    player.alive = false;
    vfx.spawnDigitalDeconstruct(player.pos, 0x38e8ff);
    addKillfeed(`${attackerName} [数字解构] ${player.name}`);
    showNotice('已触发虚拟数字解构退场 · 3 秒后自动重新部署…', 3000);
    setTimeout(() => {
      player.hp = 100;
      player.armor = 100;
      player.alive = true;
      player.downed = false;
      teleportToStop(0);
    }, 3000);
  }
}

// =========================================================================
// 5. Modals, Map Pins, Keyboard & Pointer Lock Listeners
// =========================================================================
const MODALS = ['mapModal', 'vehModal', 'lobbyModal'];
function closeAllModals() {
  for (const id of MODALS) $(id).hidden = true;
  uiPaused = false;
}
function toggleModal(id) {
  const el = $(id);
  const opening = el.hidden;
  closeAllModals();
  if (opening) {
    el.hidden = false;
    uiPaused = true;
    keys.clear();
    mouseDownLeft = false;
    if (document.pointerLockElement === canvas) document.exitPointerLock?.();
  }
}

function buildMapUI() {
  const wrap = $('mapCanvasWrap');
  const list = $('stopList');
  TACTICAL_STOPS.forEach((s, idx) => {
    const leftPct = 50 + (s.x - 150) / 3.75;
    const topPct = 50 + (s.y - 218) / 4.6875;
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'map-pin' + (s.indoor ? ' indoor' : '');
    pin.style.left = `${leftPct}%`;
    pin.style.top = `${topPct}%`;
    pin.textContent = String(idx + 1);
    pin.title = s.name;
    pin.onclick = () => { teleportToStop(idx); closeAllModals(); };
    wrap.appendChild(pin);

    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'stop-item';
    item.textContent = `${String(idx + 1).padStart(2, '0')} · ${s.name}`;
    item.onclick = () => { teleportToStop(idx); closeAllModals(); };
    list.appendChild(item);
  });
}
buildMapUI();

$('btnMap').onclick = $('radarBox').onclick = () => toggleModal('mapModal');
$('closeMapBtn').onclick = closeAllModals;
$('btnVehMenu').onclick = () => toggleModal('vehModal');
$('closeVehBtn').onclick = closeAllModals;
$('btnLobby').onclick = () => toggleModal('lobbyModal');
$('closeLobbyBtn').onclick = closeAllModals;
$('btnWeather').onclick = () => {
  const p = atmosphere.cyclePreset();
  $('btnWeather').textContent = p.label.split(' · ')[0];
  $('optWeather').value = String(atmosphere.presetIndex);
  showNotice(`光影切换：${p.label}`);
};
$('btnFullscreen').onclick = () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
};
$('btnMute').onclick = () => {
  audio.setMuted(!audio.muted);
  $('btnMute').textContent = audio.muted ? '声音：关' : '声音：开';
};

document.querySelectorAll('[data-spawn-veh]').forEach((b) => {
  b.onclick = () => deployVehiclePreset(b.dataset.spawnVeh);
});
document.querySelectorAll('[data-mode]').forEach((b) => {
  b.onclick = () => {
    selectedMode = b.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('selected', x === b));
  };
});
$('applyLobbyBtn').onclick = () => {
  const botN = Number($('optBots').value) || 0;
  const diff = $('optDiff').value;
  const wIdx = Number($('optWeather').value) || 0;
  const qual = $('optQuality').value;
  const touchOpt = $('optTouch').value;
  const room = $('optRoom').value.trim() || 'sdz-main';

  atmosphere.applyPreset(wIdx);
  $('btnWeather').textContent = atmosphere.currentPreset.label.split(' · ')[0];
  governor.setMode(qual);
  touchHud.setEnabled(touchOpt === 'on' ? true : touchOpt === 'off' ? false : isTouchDevice);
  director.configureMode(selectedMode, botN, diff, player.pos);
  if (room !== net.roomId) net.connect(room, player.name);
  player.kills = 0;
  player.hp = 100;
  player.armor = 100;
  closeAllModals();
  showNotice(`已启动：${selectedMode === 'pubg' ? 'PUBG 战术竞技' : selectedMode === 'pve' ? 'L4D2 智械狂潮 PVE' : 'GTA5 开放世界沙盒'}（${botN} Bots）`);
};

document.querySelectorAll('[data-slot]').forEach((btn) => {
  btn.onclick = () => {
    weapons?.equipSlot(Number(btn.dataset.slot));
    playerAvatar.setWeapon(weapons.activeId);
  };
});

// Desktop Keyboard & Mouse
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  audio.unlock();
  if (e.code === 'Escape') { toggleModal('lobbyModal'); return; }
  if (e.code === 'KeyM' && !e.repeat) { toggleModal('mapModal'); return; }
  if (e.code === 'KeyJ' && !e.repeat) { toggleModal('vehModal'); return; }
  if (uiPaused) return;

  keys.add(e.code);
  if (e.repeat) return;
  if (e.code === 'Space') { e.preventDefault(); triggerJumpOrParachute(); }
  else if (e.code === 'KeyC') player.crouch = !player.crouch;
  else if (e.code === 'KeyV') { player.firstPerson = !player.firstPerson; showNotice(player.firstPerson ? '切换：第一人称视角 (1P)' : '切换：第三人称越肩视角 (3P)'); }
  else if (e.code === 'KeyQ') player.lean = player.lean === -1 ? 0 : -1;
  else if (e.code === 'KeyE') player.lean = player.lean === 1 ? 0 : 1;
  else if (e.code === 'KeyR') weapons?.startReload();
  else if (e.code === 'KeyB') { const auto = weapons?.toggleFireMode(); showNotice(auto ? '开火模式：全自动' : '开火模式：单发点射'); }
  else if (e.code === 'KeyG') triggerThrowGrenade();
  else if (e.code === 'KeyT') { const th = weapons?.cycleThrowable(); if (th) showNotice(`切换投掷物：${th.name}`); }
  else if (e.code === 'KeyH') triggerUseMedkit();
  else if (e.code === 'KeyF') triggerInteract();
  else if (e.code === 'KeyK' && player.vehicle) vehicles.toggleHeadlights(player.vehicle);
  else if (e.code === 'KeyL') $('btnWeather').click();
  else if (e.code === 'F3') {
    e.preventDefault();
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const hit = world.collider.raycastWorld(camera.position, dir, 180);
    if (hit) net.sendPing(hit.point);
  } else if (/^Digit[1-5]$/.test(e.code)) {
    weapons?.equipSlot(Number(e.code.slice(5)));
    playerAvatar.setWeapon(weapons.activeId);
  }
});

window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); mouseDownLeft = false; mouseDownRight = false; });

canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('pointerdown', (e) => {
  if (uiPaused || touchHud.enabled) return;
  audio.unlock();
  if (e.button === 0) {
    mouseDownLeft = true;
    if (document.pointerLockElement !== canvas) {
      canvas.requestPointerLock?.()?.catch?.(() => {});
      dragLook = { x: e.clientX, y: e.clientY };
    }
    tryFireLocal();
  } else if (e.button === 2) {
    mouseDownRight = true;
    player.ads = true;
  } else if (e.button === 1) {
    e.preventDefault();
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const hit = world.collider.raycastWorld(camera.position, dir, 180);
    if (hit) net.sendPing(hit.point);
  }
});

window.addEventListener('pointerup', (e) => {
  if (e.button === 0) { mouseDownLeft = false; dragLook = null; }
  if (e.button === 2) { mouseDownRight = false; player.ads = false; }
});

window.addEventListener('mousemove', (e) => {
  if (uiPaused || touchHud.enabled) return;
  let dx = 0, dy = 0;
  if (document.pointerLockElement === canvas) {
    dx = e.movementX; dy = e.movementY;
  } else if (dragLook) {
    dx = e.clientX - dragLook.x; dy = e.clientY - dragLook.y;
    dragLook.x = e.clientX; dragLook.y = e.clientY;
  } else return;

  const sens = player.ads ? 0.0012 : 0.0022;
  if (keys.has('AltLeft') || keys.has('AltRight')) {
    player.freeLookYawOffset = THREE.MathUtils.clamp(player.freeLookYawOffset - dx * sens, -2.1, 2.1);
  } else {
    player.yaw -= dx * sens;
    player.freeLookYawOffset = THREE.MathUtils.lerp(player.freeLookYawOffset, 0, 0.25);
  }
  player.pitch = THREE.MathUtils.clamp(player.pitch - dy * sens, -1.44, 1.44);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
  camera.updateProjectionMatrix();
  governor.applyScale();
});

// =========================================================================
// 6. Main Simulation & Rendering Loop
// =========================================================================
const _camDir = new THREE.Vector3();
const _camOrigin = new THREE.Vector3();
const _camHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
let lastFrameMs = performance.now();
let hudAcc = 0;
let lastWorldStats = { calls: 0, triangles: 0 };

function updatePlayerLocomotion(dt) {
  if (!player.alive) return;

  if (player.vehicle) {
    const v = player.vehicle;
    const tb = touchHud.vehicleBtns;
    const input = {
      forward: (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) || tb.forward,
      backward: (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) || tb.backward,
      left: (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) || tb.left,
      right: (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) || tb.right,
      up: (keys.has('Space') ? 1 : 0) || tb.up,
      down: (keys.has('ControlLeft') || keys.has('KeyC') ? 1 : 0) || tb.down,
      yawLeft: keys.has('KeyQ') ? 1 : 0,
      yawRight: keys.has('KeyE') ? 1 : 0,
      strafeLeft: 0,
      strafeRight: 0,
      boost: keys.has('ShiftLeft') || keys.has('ShiftRight') || !!tb.boost,
      handbrake: keys.has('Space') && v.domain === 'ground',
    };
    vehicles.update(dt, v, input);
    player.pos.copy(v.pos);
    player.yaw = v.yaw;
    playerAvatar.root.visible = v.domain === 'water' || v.type === 'heli';
    playerAvatar.root.position.set(v.pos.x, v.pos.y + 0.5, v.pos.z);
    playerAvatar.root.rotation.y = v.yaw;
    playerAvatar.updateAnimation(dt, { seated: true });
    return;
  }

  vehicles.update(dt, null, null);

  // On-foot movement (Keyboard + Mobile Touch Joystick)
  const fwdIn = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) - touchHud.joy.y;
  const latIn = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + touchHud.joy.x;
  const sprinting = (keys.has('ShiftLeft') || keys.has('ShiftRight') || touchHud.joy.sprint) && fwdIn > 0.1 && !player.ads && !player.crouch && !player.downed;
  const moveSpeed = player.downed ? 1.3 : player.parachute ? 11.5 : player.crouch ? 2.45 : player.ads ? 2.8 : sprinting ? 7.35 : 4.25;

  const mag = Math.hypot(fwdIn, latIn);
  const norm = mag > 1 ? 1 / mag : 1;
  const c = Math.cos(player.yaw), s = Math.sin(player.yaw);
  const targetVx = (latIn * norm * c - fwdIn * norm * s) * moveSpeed;
  const targetVz = (-latIn * norm * s - fwdIn * norm * c) * moveSpeed;

  const accel = player.grounded ? (mag > 0.05 ? 14 : 18) : 3.5;
  const blend = 1 - Math.exp(-accel * dt);
  player.vel.x += (targetVx - player.vel.x) * blend;
  player.vel.z += (targetVz - player.vel.z) * blend;

  // Vertical Gravity & Parachute Terminal Velocity
  if (!player.grounded) {
    const grav = player.parachute ? 3.2 : 12.8;
    player.vel.y -= grav * dt;
    if (player.parachute && player.vel.y < -5.8) player.vel.y = -5.8;
  }

  const res = world.collider.moveCharacter(player.pos, player.vel.x * dt, player.vel.z * dt, {
    crouch: player.crouch,
    airborne: !player.grounded,
  });
  player.inWater = res.inWater;

  if (!player.grounded) {
    player.pos.y += player.vel.y * dt;
    if (player.pos.y <= res.groundY + 0.04) {
      player.pos.y = res.groundY;
      player.vel.y = 0;
      player.grounded = true;
      player.parachute = false;
      audio.playFootstep(player.inWater ? 'water' : 'stone', 5.5);
    }
  } else if (!res.grounded && player.pos.y > res.groundY + 0.45) {
    player.grounded = false;
  }

  const horizSpeed = Math.hypot(player.vel.x, player.vel.z);
  if (player.grounded && horizSpeed > 0.5) {
    player.stepPhase += horizSpeed * dt * 2.2;
    const half = Math.floor(player.stepPhase / Math.PI);
    if (half !== player.lastStepHalf) {
      player.lastStepHalf = half;
      audio.playFootstep(player.inWater ? 'water' : 'stone', horizSpeed);
    }
  }

  playerAvatar.root.visible = !player.firstPerson && !player.ads;
  playerAvatar.root.position.copy(player.pos);
  playerAvatar.root.rotation.y = player.yaw;
  playerAvatar.updateAnimation(dt, {
    speed: horizSpeed,
    crouch: player.crouch,
    lean: player.lean,
    pitch: player.pitch,
    parachute: player.parachute,
    downed: player.downed,
  });
}

function updateCamera(dt) {
  const def = weapons.activeDef;
  const targetFov = player.vehicle
    ? (player.vehicle.domain === 'space' ? 76 : 70)
    : player.ads
    ? def.adsFov
    : player.firstPerson
    ? 72
    : 64;
  if (Math.abs(camera.fov - targetFov) > 0.08) {
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 15));
    camera.updateProjectionMatrix();
  }

  const showScope = !player.vehicle && player.ads && (def.optic === '4x' || def.optic === '8x');
  $('scopeOverlay').hidden = !showScope;
  $('crosshair').style.opacity = showScope ? '0' : '1';

  const lookYaw = player.yaw + (keys.has('AltLeft') || keys.has('AltRight') ? player.freeLookYawOffset : 0);

  if (player.vehicle) {
    const v = player.vehicle;
    const dist = v.spec.camDist;
    const h = v.spec.camHeight;
    const bx = Math.sin(v.yaw) * dist;
    const bz = Math.cos(v.yaw) * dist;
    const desired = new THREE.Vector3(v.pos.x + bx, v.pos.y + h, v.pos.z + bz);
    camera.position.lerp(desired, Math.min(1, dt * 10));
    camera.lookAt(v.pos.x - Math.sin(v.yaw) * 6, v.pos.y + 1.4, v.pos.z - Math.cos(v.yaw) * 6);
    return;
  }

  const eyeH = player.downed ? 0.55 : player.crouch ? 1.15 : 1.62;
  const leanOff = player.lean * 0.42;
  const rx = Math.cos(lookYaw), rz = -Math.sin(lookYaw);

  if (player.firstPerson || player.ads) {
    camera.position.set(
      player.pos.x + rx * leanOff,
      player.pos.y + eyeH,
      player.pos.z + rz * leanOff
    );
    camera.rotation.set(player.pitch, lookYaw, -player.lean * 0.12, 'YXZ');
  } else {
    // 3P Over-the-Shoulder spring-arm with zero-clip wall raycast!
    const shoulder = (player.lean === -1 ? -0.58 : 0.58) + leanOff * 0.5;
    const armDist = player.parachute ? 6.5 : 3.1;
    _camOrigin.set(player.pos.x + rx * shoulder, player.pos.y + eyeH + 0.12, player.pos.z + rz * shoulder);
    const cp = Math.cos(player.pitch), sp = Math.sin(player.pitch);
    _camDir.set(Math.sin(lookYaw) * cp, -sp, Math.cos(lookYaw) * cp).normalize();
    const hit = world.collider.raycastWorld(_camOrigin, _camDir, armDist, _camHit);
    const safeDist = hit ? Math.max(0.45, hit.distance - 0.25) : armDist;
    camera.position.copy(_camOrigin).addScaledVector(_camDir, safeDist);
    camera.rotation.set(player.pitch, lookYaw, 0, 'YXZ');
  }
}

function updateHUD(stats) {
  const area = campusAreaName(player.pos.x, player.pos.y, player.pos.z);
  $('hudLocation').textContent = area;
  $('radarLoc').textContent = area;
  $('hudPerf').textContent = `${governor.fps} FPS · ${stats.calls} DC`;

  $('hpBar').style.width = `${Math.max(0, player.hp)}%`;
  $('hpVal').textContent = String(Math.round(player.hp));
  $('armorBar').style.width = `${Math.max(0, player.armor)}%`;
  $('armorVal').textContent = String(Math.round(player.armor));
  $('hudStance').textContent = player.vehicle
    ? `${player.vehicle.spec.name}`
    : `${player.parachute ? '伞降' : player.crouch ? '蹲姿' : player.inWater ? '涉水' : '站立'} · ${player.firstPerson ? '1P' : '3P'}`;

  const th = weapons.activeThrowable;
  $('hudThrow').textContent = `${th.name.slice(0, 3)} ×${weapons.throwableCounts[th.id]} | 修复 ×${weapons.medkits}`;

  if (player.vehicle) {
    const v = player.vehicle;
    const kmh = Math.round(v.speed * 3.6);
    $('hudWeaponName').textContent = v.spec.name;
    $('hudWeaponMeta').textContent = `海拔 ${Math.round(v.pos.y)}m · 装甲 ${Math.round(v.hp)}/${v.maxHp}`;
    $('hudAmmo').innerHTML = `${kmh} <span>km/h</span>`;
  } else {
    const def = weapons.activeDef;
    const st = weapons.activeState;
    $('hudWeaponName').textContent = def.name;
    $('hudWeaponMeta').textContent = `${def.caliber} · ${weapons.reloading ? '换弹中…' : st.auto ? '全自动' : '单发'} · ${def.optic.toUpperCase()}`;
    $('hudAmmo').innerHTML = `${st.ammo} <span>/ ${st.reserve}</span>`;
    document.querySelectorAll('[data-slot]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.slot) === def.slot);
    });
  }

  // Mode header stats
  if (director.mode === 'pubg') {
    const alive = director.bots.filter((b) => b.alive).length + (player.alive ? 1 : 0);
    $('hudModeStats').textContent = `PUBG 缩圈第${director.zonePhase}阶 · 存活 ${alive} · 淘汰 ${player.kills}`;
  } else if (director.mode === 'pve') {
    const synths = director.bots.filter((b) => b.alive && b.team === 'synth').length + director.pveRemaining;
    $('hudModeStats').textContent = `L4D2 智械狂潮 第${director.pveWave}波 · 残余 ${synths} · 淘汰 ${player.kills}`;
  } else {
    $('hudModeStats').textContent = `沙盒演训 · 淘汰 ${player.kills} · 穿环 ${director.ringsCleared}/${director.stuntRings.length}`;
  }
  $('hudWanted').textContent = director.wantedLevel > 0 ? '★'.repeat(director.wantedLevel) : '';

  // Interact prompt
  const nearVeh = !player.vehicle ? vehicles.findNearest(player.pos, 7.5) : null;
  if (nearVeh && !uiPaused) {
    $('interactPrompt').textContent = `按 F 驾驶：${nearVeh.spec.name}`;
    $('interactPrompt').hidden = false;
  } else {
    $('interactPrompt').hidden = true;
  }

  // Radar & Fullscreen Map Player Dot
  const sx = player.pos.x + ORIGIN_X;
  const sy = player.pos.z + ORIGIN_Y;
  const ux = 0.5 + (sx - 150) / 375;
  const uy = 0.5 + (sy - 218) / 468.75;
  $('radarImg').style.transform = `translate(${(-ux * 100).toFixed(2)}%, ${(-uy * 100).toFixed(2)}%)`;
  $('radarPlayer').style.transform = `translate(-50%, -50%) rotate(${((-player.yaw * 180) / Math.PI).toFixed(1)}deg)`;
  $('mapPlayerDot').style.left = `${(ux * 100).toFixed(2)}%`;
  $('mapPlayerDot').style.top = `${(uy * 100).toFixed(2)}%`;

  const zRing = $('mapZoneRing');
  if (director.mode === 'pubg') {
    const zux = 0.5 + (director.zoneCenter.x + ORIGIN_X - 150) / 375;
    const zuy = 0.5 + (director.zoneCenter.z + ORIGIN_Y - 218) / 468.75;
    const radPctW = (director.zoneRadius * 2 / 375) * 100;
    const radPctH = (director.zoneRadius * 2 / 468.75) * 100;
    zRing.hidden = false;
    zRing.style.left = `${(zux * 100).toFixed(2)}%`;
    zRing.style.top = `${(zuy * 100).toFixed(2)}%`;
    zRing.style.width = `${radPctW.toFixed(1)}%`;
    zRing.style.height = `${radPctH.toFixed(1)}%`;
  } else {
    zRing.hidden = true;
  }
}

function animate(now) {
  requestAnimationFrame(animate);
  const rawMs = now - lastFrameMs;
  lastFrameMs = now;
  const dt = Math.min(0.05, Math.max(0.001, rawMs * 0.001));

  if (!uiPaused) {
    if ((mouseDownLeft || touchHud.firing) && weapons?.activeState?.auto) {
      tryFireLocal();
    }
    updatePlayerLocomotion(dt);
    updateCamera(dt);

    const actors = director.getCombatActors(player, net.getRemoteActors());
    weapons.updateViewModel(dt, player.firstPerson || player.ads, player.ads, Math.hypot(player.vel.x, player.vel.z) > 0.3, Math.hypot(player.vel.x, player.vel.z), !!player.vehicle);
    weapons.update(
      dt,
      actors,
      (ev) => {
        if (ev.target.id === 'local') {
          applyPlayerDamage(ev.rawDamage, ev.attackerId, ev.point);
        } else if (ev.target.avatar && ev.target.id.startsWith('bot_')) {
          const res = director.damageBot(ev.target, ev.rawDamage, ev.zone, ev.attackerId, (bot, killerId, head) => {
            if (killerId === 'local') {
              player.kills++;
              director.triggerWanted(1, player.pos);
              audio.playHitConfirm(head, true);
            }
            addKillfeed(`${killerId === 'local' ? player.name : killerId} ${head ? '[爆头解构]' : '[数字解构]'} ${bot.name}`);
          });
          if (ev.attackerId === 'local') {
            triggerHitMarker(ev.zone === 'head');
            if (!res.eliminated) audio.playHitConfirm(ev.zone === 'head', false);
          }
        } else if (ev.attackerId === 'local') {
          // Remote multiplayer peer hit!
          triggerHitMarker(ev.zone === 'head');
          audio.playHitConfirm(ev.zone === 'head', false);
          net.sendHit(ev.target.id, ev.rawDamage, ev.zone, ev.weaponId);
        }
      },
      (grenade) => {
        for (const a of actors) {
          if (!a.alive) continue;
          const dist = a.pos.distanceTo(grenade.pos);
          if (dist < grenade.def.radius) {
            const dmg = grenade.def.damage * (1 - dist / grenade.def.radius);
            if (a.id === 'local') applyPlayerDamage(dmg * 0.5, '脉冲手雷', grenade.pos);
            else if (a.id.startsWith('bot_')) {
              director.damageBot(a, dmg, 'torso', grenade.ownerId, (bot, killerId) => {
                if (killerId === 'local') player.kills++;
                addKillfeed(`${player.name} [脉冲爆破] ${bot.name}`);
              });
            }
          }
        }
      }
    );

    director.update(dt, player, net.getRemoteActors(), {
      onNotice: showNotice,
      onZoneDamage: (d) => applyPlayerDamage(d, '电磁演训圈', player.pos),
      onAirdropLoot: () => { player.armor = 100; showNotice('空投箱已搜刮：全弹药 + 三级护甲满充！'); },
      onPlayerDamaged: (d, name, pos) => applyPlayerDamage(d, name, pos),
      onSquadRevive: (mate) => {
        player.downed = false;
        player.hp = 75;
        showNotice(`${mate} 已完成战术数字复苏救援！`);
      },
      onBotEliminated: (bot, killer) => addKillfeed(`${killer} [数字解构] ${bot.name}`),
      onVictory: (msg) => showNotice(msg, 6000),
    });

    net.update(dt, {
      x: player.pos.x, y: player.pos.y, z: player.pos.z,
      yaw: player.yaw, pitch: player.pitch,
      speed: Math.hypot(player.vel.x, player.vel.z),
      crouch: player.crouch, lean: player.lean, parachute: player.parachute,
      weaponId: weapons.activeId, vehicleId: player.vehicle?.id || null,
      hp: player.hp, alive: player.alive, mode: director.mode,
    });
  }

  vfx.update(dt);
  if (hitMarkerTimer > 0) {
    hitMarkerTimer -= dt;
    if (hitMarkerTimer <= 0) $('hitMarker').classList.remove('show');
  }
  if (player.damageFlash > 0) {
    player.damageFlash = Math.max(0, player.damageFlash - dt * 2.8);
    if (postPipeline) postPipeline.uniforms.uDamageFlash.value = player.damageFlash;
  }

  atmosphere.update(camera.position, dt, false);
  world.update(camera, now, dt, governor);

  let stats;
  if (postPipeline && governor.usePost && camera.position.y < 1400) {
    stats = postPipeline.render(scene, camera);
  } else {
    renderer.render(scene, camera);
    stats = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
  }
  lastWorldStats = stats;

  governor.tick(rawMs, now);
  hudAcc += dt;
  if (hudAcc >= 0.12) {
    hudAcc = 0;
    updateHUD(stats);
  }
}

// =========================================================================
// 7. Boot Sequence + Deterministic QA Hook (window.__SDZGTA__)
// =========================================================================
async function boot() {
  const bar = $('splashBar');
  const msg = $('splashMsg');

  await world.load((pct, text) => {
    bar.style.width = `${pct}%`;
    msg.textContent = text;
  });

  weapons = new WeaponSystem(scene, camera, world.collider, vfx, audio, world.pond);
  vehicles = new VehicleSystem(scene, world.collider, world.pond, vfx);
  vehicles.spawnDefaults();

  director = new BotAndHordeDirector(scene, world.collider, weapons, vfx, audio);
  const initBots = params.has('bots') ? Number(params.get('bots')) : 12;
  $('optBots').value = String(initBots);
  director.configureMode(selectedMode, initBots, 'standard', player.pos);

  net = new MultiplayerClient(scene, {
    onStatus: (s) => { $('hudNet').textContent = s; },
    onRosterChange: (count) => { $('hudNet').textContent = `房间 ${net.roomId} · ${count}人在线`; },
    onRemoteFire: (m) => {
      weapons.spawnExternalShot(
        m.id, 'alpha', m.weaponId,
        new THREE.Vector3(m.origin.x, m.origin.y, m.origin.z),
        new THREE.Vector3(m.dir.x, m.dir.y, m.dir.z),
        camera.position
      );
    },
    onLocalHit: (m) => applyPlayerDamage(m.damage, m.attackerName || '联机特勤', player.pos),
    onNotice: showNotice,
  });
  const room = params.get('room') || 'sdz-main';
  $('optRoom').value = room;
  net.connect(room, player.name);

  teleportToStop(0);
  $('splash').classList.add('hidden');
  setTimeout(() => { $('splash').style.display = 'none'; }, 400);

  // Expose deterministic QA & visual inspection API (SDZGTA)
  window.__SDZGTA__ = {
    version: '1.0.0',
    gpuRenderer,
    isSoftwareGpu,
    isMobile,
    ready: true,
    waitInteriors: () => world.interiorsReady,
    teleportStop: (idOrIdx) => teleportToStop(idOrIdx),
    setPose: (sx, sy, sz, yaw = 0, pitch = 0) => {
      if (player.vehicle) exitVehicle(false);
      player.pos.copy(siteToWorld(sx, sy, sz));
      player.yaw = yaw;
      player.pitch = pitch;
      player.vel.set(0, 0, 0);
      player.grounded = true;
      player.parachute = false;
      $('noticeToast').hidden = true;
      atmosphere.update(player.pos, 0, true);
    },
    setView: ({ firstPerson, ads, weaponId }) => {
      if (weaponId) { weapons.equip(weaponId); playerAvatar.setWeapon(weaponId); }
      if (typeof firstPerson === 'boolean') player.firstPerson = firstPerson;
      if (typeof ads === 'boolean') player.ads = ads;
    },
    setMode: (mode, botN = 12) => {
      selectedMode = mode;
      director.configureMode(mode, botN, 'standard', player.pos);
    },
    setWeather: (idx) => {
      atmosphere.applyPreset(idx);
      $('btnWeather').textContent = atmosphere.currentPreset.label.split(' · ')[0];
    },
    setTouchHud: (flag) => touchHud.setEnabled(!!flag),
    deployVehicle: (code) => deployVehiclePreset(code),
    exitVehicle: () => exitVehicle(true),
    fire: () => tryFireLocal(),
    throwGrenade: () => triggerThrowGrenade(),
    toggleMap: () => toggleModal('mapModal'),
    closeModals: () => closeAllModals(),
    triggerDemoDeconstruct: () => {
      const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
      const p = player.pos.clone().addScaledVector(fwd, 5.5);
      vfx.spawnDigitalDeconstruct(p, 0x38e8ff);
      vfx.spawnExplosion(p, 4);
    },
    getMetrics: () => ({
      gpuRenderer,
      fps: governor.fps,
      emaMs: Number(governor.emaMs.toFixed(2)),
      dpr: governor.scale,
      drawCalls: lastWorldStats.calls,
      triangles: lastWorldStats.triangles,
      interiorsLoaded: world.interiorsLoaded,
      interiorDrawCalls: world.stats.interiorDrawCalls,
      portalCuts: world.stats.portalCuts,
      colliderFaces: world.collider.faceCount,
      mode: director.mode,
      weather: atmosphere.currentPreset.id,
      pos: { x: +player.pos.x.toFixed(2), y: +player.pos.y.toFixed(2), z: +player.pos.z.toFixed(2) },
      sitePos: { x: +(player.pos.x + ORIGIN_X).toFixed(2), y: +(player.pos.z + ORIGIN_Y).toFixed(2), z: +player.pos.y.toFixed(2) },
      area: campusAreaName(player.pos.x, player.pos.y, player.pos.z),
      hp: player.hp,
      armor: player.armor,
      kills: player.kills,
      weapon: weapons.activeId,
      ammo: weapons.activeState.ammo,
      vehicle: player.vehicle?.type || null,
      botsAlive: director.bots.filter((b) => b.alive).length,
      peersConnected: net.peers.size,
      wsConnected: net.connected,
      touchEnabled: touchHud.enabled,
    }),
  };

  requestAnimationFrame(animate);
}

boot().catch((err) => {
  console.error('[SDZGTA] Boot failed:', err);
  $('splashMsg').textContent = `启动失败：${err.message}`;
});
