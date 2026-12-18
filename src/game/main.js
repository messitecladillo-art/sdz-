import * as THREE from 'three';
import {
  ORIGIN_X, ORIGIN_Y, WATER_Y, SPACE_STATION_Y, TACTICAL_STOPS,
  siteToWorld, campusAreaName, LIAN_LAKE_BOUNDS, isInsideOpenZone,
} from '../engine/CampusCoords.js';
import { CampusWorld } from '../engine/CampusWorld.js';
import { AtmosphereSystem } from '../engine/render/AtmosphereAndSpace.js';
import { createDeltaPostPipeline, AdaptiveQualityGovernor } from '../engine/render/PerformanceOptimizer.js';
import { VFXPool } from '../engine/render/VFXPool.js';
import { ProceduralAudio } from './audio/ProceduralAudio.js';
import { TacticalAvatar, DREAMCORE_OPERATORS, OPERATOR_ORDER, preloadCharacterModels, getLoadedCharacterKeys } from './entities/TacticalAvatar.js';
import { preloadWeaponModels, isWeaponGlbLoaded } from './weapons/WeaponDefs.js';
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

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}

// =========================================================================
// 1. Renderer, Scene, Camera & Delta UE5-Style Post Pipeline Setup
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
renderer.toneMappingExposure = 0.98;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;

const gl = renderer.getContext();
const dbgExt = gl.getExtension('WEBGL_debug_renderer_info');
const gpuRenderer = dbgExt ? gl.getParameter(dbgExt.UNMASKED_RENDERER_WEBGL) : 'WebGL2';
const isSoftwareGpu = /swiftshader|llvmpipe|software/i.test(gpuRenderer);

const scene = new THREE.Scene();
// Near plane 0.022 works seamlessly with logarithmicDepthBuffer: true so 3D PiP scope optics never clip!
const camera = new THREE.PerspectiveCamera(74, window.innerWidth / Math.max(1, window.innerHeight), 0.022, 7200);
scene.add(camera);

// True Picture-in-Picture (PiP) Dual-Render Optical Scope Camera & RenderTarget (Tarkov / Delta Force style!)
const pipRes = isMobile ? 320 : 512;
const pipTarget = new THREE.WebGLRenderTarget(pipRes, pipRes, {
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
  type: THREE.UnsignedByteType,
  depthBuffer: true,
});
const pipCam = new THREE.PerspectiveCamera(18, 1.0, 0.25, 7200);
let pipActiveThisFrame = false;

const governor = new AdaptiveQualityGovernor(renderer, isMobile || isSoftwareGpu);
const postPipeline =
  !isSoftwareGpu && renderer.extensions.has('EXT_color_buffer_float')
    ? createDeltaPostPipeline(renderer, !isMobile)
    : null;

const atmosphere = new AtmosphereSystem(scene, renderer, isMobile || isSoftwareGpu);
const world = new CampusWorld(scene, renderer, atmosphere, isMobile || isSoftwareGpu);
const vfx = new VFXPool(scene);
const audio = new ProceduralAudio();

// =========================================================================
// 2. Player State, Dreamcore Operator Avatar, Body Parts & Skills
// =========================================================================
const initialOperator = DREAMCORE_OPERATORS[params.get('op')] ? params.get('op') : 'student';

const player = {
  id: 'local',
  name: params.get('name') || `干员-${Math.floor(100 + Math.random() * 899)}`,
  team: 'alpha',
  operatorId: initialOperator,
  scale: 1.0,
  pos: siteToWorld(120.88, 393.1, 0.08),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0.05,
  hp: 100,
  maxHp: 100,
  armor: 100,
  maxArmor: 100,
  parts: { head: 100, chest: 100, armL: 100, armR: 100, legL: 100, legR: 100 },
  alive: true,
  downed: false,
  crouch: false,
  ctrlCrouch: false,
  toggleCrouch: false,
  slideTimer: 0,
  slideDir: new THREE.Vector3(),
  lean: 0,
  firstPerson: true,
  ads: false,
  prevVel: new THREE.Vector3(),
  hitPunchPitch: 0,
  hitPunchRoll: 0,
  awpZoomStage: 0,
  recoilRecoverPitch: 0,
  recoilRecoverYaw: 0,
  lastFireTime: 0,
  freeLookYawOffset: 0,
  grounded: true,
  parachute: false,
  inWater: false,
  swimming: false,
  surface: 'stone',
  breathHold: false,
  ceilingHitCount: 0,
  vehicle: null,
  kills: 0,
  stepPhase: 0,
  lastStepHalf: 0,
  damageFlash: 0,
  skillCd: 0,
  sonarTimer: 0,
  sonarRadius: -1,
  shieldTimer: 0,
};

const playerAvatar = new TacticalAvatar({
  team: 'alpha',
  role: 'operator',
  operatorId: player.operatorId,
  weaponId: 'qbz191',
});
playerAvatar.root.position.copy(player.pos);
scene.add(playerAvatar.root);

let weapons, vehicles, director, net;

// =========================================================================
// 3. Input, Notices, Loot Drawer & Mobile Touch HUD
// =========================================================================
const keys = new Set();
let mouseDownLeft = false;
let mouseDownRight = false;
let dragLook = null;
let uiPaused = false;
let selectedMode = params.get('mode') || 'hazard';
let noticeTimeout = 0;
let activeLootBox = null;
let mapZoomMode = 'full'; // 'full' (1.4km) | 'campus'
let voiceSubTimeout = 0;
let lastVoiceSubtitle = '';
let lastVehicleExitSide = 'none';
let scoreboardHeld = false;
let scoreboardPinned = false;
let grenadeAiming = false;
let grenadePreviewPinned = false;

// V3.2 Real-Physics 32-Step Grenade Bounce Trajectory Arc (Glowing 3D Bead Nodes + Landing Ring!)
const _arcPositions = new Float32Array(33 * 3);
const _arcGeo = new THREE.BufferGeometry();
_arcGeo.setAttribute('position', new THREE.BufferAttribute(_arcPositions, 3));
const grenadeArcLine = new THREE.Line(
  _arcGeo,
  new THREE.LineBasicMaterial({ color: 0x7ce2ec, transparent: true, opacity: 0.95, depthTest: true })
);
grenadeArcLine.frustumCulled = false;
grenadeArcLine.visible = false;
scene.add(grenadeArcLine);

const _arcBeadCount = 32;
const grenadeArcBeads = new THREE.InstancedMesh(
  new THREE.SphereGeometry(0.055, 8, 6),
  new THREE.MeshBasicMaterial({ color: 0x7ce2ec, transparent: true, opacity: 0.92 }),
  _arcBeadCount
);
grenadeArcBeads.frustumCulled = false;
grenadeArcBeads.visible = false;
scene.add(grenadeArcBeads);
const _arcMat4 = new THREE.Matrix4();
const _arcScale = new THREE.Vector3();
const _arcQuat = new THREE.Quaternion();
const _arcRight = new THREE.Vector3();
const _arcUp = new THREE.Vector3();

const grenadeLandingRing = new THREE.Group();
const _ringOuter = new THREE.Mesh(
  new THREE.RingGeometry(0.55, 0.72, 32),
  new THREE.MeshBasicMaterial({ color: 0xf2c47e, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false })
);
const _ringInner = new THREE.Mesh(
  new THREE.RingGeometry(0.26, 0.34, 24),
  new THREE.MeshBasicMaterial({ color: 0x7ce2ec, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false })
);
const _ringCore = new THREE.Mesh(
  new THREE.CircleGeometry(0.14, 16),
  new THREE.MeshBasicMaterial({ color: 0xef6d54, transparent: true, opacity: 0.90, side: THREE.DoubleSide, depthWrite: false })
);
grenadeLandingRing.add(_ringOuter, _ringInner, _ringCore);
grenadeLandingRing.visible = false;
scene.add(grenadeLandingRing);
const _zAxis = new THREE.Vector3(0, 0, 1);

function showVoiceSubtitle(clip, speaker = '小姨子 · CH-013') {
  if (!clip?.text) return;
  const el = $('voiceSubtitle');
  if (!el) return;
  $('voiceSpeaker').textContent = speaker;
  $('voiceText').textContent = clip.text;
  lastVoiceSubtitle = clip.text;
  el.hidden = false;
  clearTimeout(voiceSubTimeout);
  const ms = Math.max(2600, Math.round(((clip.durationSec || 2.8) + 0.9) * 1000));
  voiceSubTimeout = setTimeout(() => { el.hidden = true; }, ms);
}

function getLocalSpeakerLabel() {
  if (player.operatorId === 'xiaoyizi_frog') return '小姨子 · 奶蛙 CH-013';
  if (player.operatorId === 'xiaoyizi_human') return '小姨子 · 人形 CH-013';
  return `${DREAMCORE_OPERATORS[player.operatorId]?.shortName || '特勤干员'} · CH-013`;
}

function triggerLocalVoice(categoryOrId, opts = {}) {
  const speaker = opts.speakerName || getLocalSpeakerLabel();
  const clip = audio.playVoice(categoryOrId, {
    ...opts,
    speakerName: speaker,
    onSubtitle: showVoiceSubtitle,
  });
  if (clip && !opts.localOnly) {
    net?.sendVoice?.(clip.id);
  }
  return clip;
}

function renderScoreboard() {
  const el = $('scoreboardModal');
  if (!el) return;
  const open = scoreboardHeld || scoreboardPinned;
  el.hidden = !open;
  if (!open || !director) return;

  const modeMap = { hazard: '烽火地带', havoc: '全面战场', sandbox: '全图沙盒', pubg: '战术竞技', pve: '梦核狂潮' };
  const peersCount = net ? net.peers.size + 1 : 1;
  const pingStr = net?.connected ? `${net.latencyMs || 12}ms` : '本地';
  $('sbMeta').textContent = `模式：${modeMap[director.mode] || director.mode} · 房间 ${net?.roomId || 'sdz-main'} · 在线 ${peersCount}人 · 延迟 ${pingStr}`;

  const rows = [];
  rows.push({
    self: true,
    name: `${player.name} (你)`,
    op: DREAMCORE_OPERATORS[player.operatorId]?.shortName || player.operatorId,
    team: player.team,
    weapon: weapons?.activeDef?.name?.split(' · ')[0] || 'QBZ-191',
    status: player.alive ? `HP ${Math.round(player.hp)} / 甲 ${Math.round(player.armor)}` : '解构重组中',
    kills: player.kills,
  });
  if (net) {
    for (const p of net.peers.values()) {
      rows.push({
        self: false,
        name: `${p.name} [联机]`,
        op: DREAMCORE_OPERATORS[p.state.operatorId]?.shortName || p.state.operatorId || '干员',
        team: p.team || 'alpha',
        weapon: String(p.state.weaponId || 'qbz191').toUpperCase(),
        status: p.alive ? '联机在线' : '解构中',
        kills: p.kills || 0,
      });
    }
  }
  const topBots = director.bots.slice(0, 12);
  for (const b of topBots) {
    rows.push({
      self: false,
      name: b.name,
      op: DREAMCORE_OPERATORS[b.operatorId]?.shortName || b.role || '演训AI',
      team: b.team,
      weapon: b.team === 'synth' ? '近战/脉冲' : String(b.weaponId || 'qbz191').toUpperCase(),
      status: b.alive ? `HP ${Math.round(b.hp)}` : '已数字解构',
      kills: b.kills || 0,
    });
  }

  const tbody = $('sbBody');
  tbody.innerHTML = rows.map((r) => {
    const teamCls = r.team === 'alpha' ? 'sb-team-alpha' : r.team === 'bravo' ? 'sb-team-bravo' : 'sb-team-synth';
    const teamTxt = r.team === 'alpha' ? 'ALPHA' : r.team === 'bravo' ? 'BRAVO' : r.team.toUpperCase();
    return `<tr class="${r.self ? 'sb-row-self' : ''}"><td>${r.name}</td><td>${r.op}</td><td class="${teamCls}">${teamTxt}</td><td>${r.weapon}</td><td>${r.status}</td><td>${r.kills}</td></tr>`;
  }).join('');
}

function updateGrenadeArcPreview() {
  const show = (grenadeAiming || grenadePreviewPinned) && !player.vehicle && !uiPaused && Boolean(weapons);
  grenadeArcLine.visible = show;
  grenadeArcBeads.visible = show;
  grenadeLandingRing.visible = show;
  if (!show) return;
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  _arcRight.crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
  _arcUp.crossVectors(_arcRight, dir).normalize();
  // Launch trajectory from right throwing hand so the full parabolic bounce arc curves clearly into center sightline!
  const orig = camera.position.clone()
    .addScaledVector(dir, 0.65)
    .addScaledVector(_arcRight, 0.24)
    .addScaledVector(_arcUp, -0.14);
  const pred = weapons.predictGrenadeTrajectory(orig, dir, 32, 0.055);
  const posAttr = _arcGeo.attributes.position;
  for (let i = 0; i < 33; i++) {
    const pt = pred.points[Math.min(i, pred.points.length - 1)];
    posAttr.setXYZ(i, pt.x, pt.y, pt.z);
    if (i > 0 && i <= _arcBeadCount) {
      const s = 0.65 + (i / _arcBeadCount) * 1.15;
      _arcScale.set(s, s, s);
      _arcMat4.compose(pt, _arcQuat, _arcScale);
      grenadeArcBeads.setMatrixAt(i - 1, _arcMat4);
    }
  }
  posAttr.needsUpdate = true;
  grenadeArcBeads.instanceMatrix.needsUpdate = true;
  grenadeLandingRing.position.copy(pred.landingPoint).addScaledVector(pred.landingNormal, 0.05);
  grenadeLandingRing.quaternion.setFromUnitVectors(_zAxis, pred.landingNormal);
}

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

function setOperator(opId) {
  if (!DREAMCORE_OPERATORS[opId]) return false;
  player.operatorId = opId;
  player.skillCd = 0;
  player.shieldTimer = 0;
  playerAvatar.setShieldVisible(false);
  playerAvatar.setOperator(opId);
  weapons?.setOperator(opId);
  if (player.vehicle) vehicles?.setCockpitMode(player.vehicle, opId);
  $('optOperator').value = opId;
  const op = DREAMCORE_OPERATORS[opId];
  $('hudOperatorName').textContent = op.shortName;
  showNotice(`切换梦核干员：${op.name}（X 技能：${op.skillName}）`);
  if (opId === 'xiaoyizi_human') triggerLocalVoice('select_human', { force: true });
  else if (opId === 'xiaoyizi_frog') triggerLocalVoice('select_frog', { force: true });
  return true;
}

function cycleOperator() {
  const idx = OPERATOR_ORDER.indexOf(player.operatorId);
  const next = OPERATOR_ORDER[(idx + 1) % OPERATOR_ORDER.length];
  setOperator(next);
}

function triggerTacticalSlide(boostSpeed = 13.5) {
  if (player.vehicle || !player.grounded || player.downed) return false;
  player.slideTimer = 0.72;
  player.crouch = true;
  player.slideDir.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)).normalize();
  player.vel.x = player.slideDir.x * boostSpeed;
  player.vel.z = player.slideDir.z * boostSpeed;
  return true;
}

function triggerOperatorSkill() {
  if (!player.alive || player.vehicle) return false;
  if (player.skillCd > 0) {
    showNotice(`干员技能充能中（剩余 ${player.skillCd.toFixed(1)}s）`, 1400);
    return false;
  }
  const op = DREAMCORE_OPERATORS[player.operatorId];
  player.skillCd = op.cooldown;

  if (op.skillId === 'sonar') {
    player.sonarTimer = 6.5;
    player.sonarRadius = 1.0;
    director?.setSonarHighlightAll(true);
    showNotice('【声呐脉冲】已扫描周边 140m，红框透视敌方干员与高价值梦核物资！', 3200);
  } else if (op.skillId === 'slide') {
    triggerTacticalSlide(16.5);
    showNotice('【外骨骼滑铲】爆发高速突击！', 1800);
  } else if (op.skillId === 'nanoheal') {
    vfx.spawnSmokeCloud(player.pos, 10.0, 0x62f5d8);
    player.hp = Math.min(player.maxHp, player.hp + 60);
    player.armor = Math.min(player.maxArmor, player.armor + 55);
    for (const k of Object.keys(player.parts)) player.parts[k] = 100;
    showNotice('【青花纳米医疗烟】释放！生命、护甲与全部位完整度已大幅恢复！', 2800);
  } else if (op.skillId === 'shield') {
    player.shieldTimer = 7.5;
    playerAvatar.setShieldVisible(true);
    showNotice('【全息防爆护盾】展开！7.5 秒内抵御 75% 正面弹道伤害！', 2800);
  } else if (op.skillId === 'morph_frog' || op.skillId === 'morph_human') {
    const toFrog = op.skillId === 'morph_frog';
    const nextOp = toFrog ? 'xiaoyizi_frog' : 'xiaoyizi_human';
    player.operatorId = nextOp;
    playerAvatar.setOperator(nextOp);
    weapons?.setOperator(nextOp);
    $('optOperator').value = nextOp;
    $('hudOperatorName').textContent = DREAMCORE_OPERATORS[nextOp].shortName;
    vfx.spawnDigitalDeconstruct(player.pos, toFrog ? 0xffd12a : 0x38e8ff);
    player.armor = Math.min(player.maxArmor, player.armor + 30);
    if (toFrog && player.grounded) {
      // Iconic energetic Frog-Leap boost (bounded safely by ceilingAt!)
      player.vel.y = 7.2;
      player.grounded = false;
      weapons?.addJumpImpulse(2.1);
    } else if (!toFrog && player.grounded) {
      triggerTacticalSlide(13.5);
    }
    showNotice(toFrog ? '【奶蛙变身】小姨子已切换为「奶蛙形态」· 爆发高弹腾跃 + 护甲回复！' : '【人形态归位】小姨子已恢复「人形态」· 突进滑步 + 护甲回复！', 2600);
    triggerLocalVoice(toFrog ? 'morph_frog' : 'morph_human', { force: true });
  }
  return true;
}

function closeLootDrawer() {
  activeLootBox = null;
  $('lootDrawer').hidden = true;
}

function renderLootDrawer() {
  if (!activeLootBox) {
    $('lootDrawer').hidden = true;
    return;
  }
  $('lootDrawer').hidden = false;
  $('lootBoxTitle').textContent = activeLootBox.label;
  $('lootBagTotal').textContent = `当前安全箱估值：₩${director.bagValue.toLocaleString()}`;
  const grid = $('lootGrid');
  grid.innerHTML = '';
  activeLootBox.items.forEach((it, idx) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = `loot-cell r-${it.rarity}`;
    cell.style.opacity = it.taken ? '0.32' : '1';
    cell.disabled = it.taken;
    cell.innerHTML = `<strong>${it.name}</strong><span class="loot-val">₩${it.value.toLocaleString()}</span><span class="loot-hint">${it.taken ? '已入安全箱' : '点击收取'}</span>`;
    cell.onclick = () => {
      const taken = director.takeLootItem(activeLootBox, idx);
      if (taken) {
        showNotice(`收入安全箱：${taken.name} (+₩${taken.value.toLocaleString()})`, 1800);
        renderLootDrawer();
      }
    };
    grid.appendChild(cell);
  });
}

$('lootTakeAllBtn').onclick = () => {
  if (!activeLootBox) return;
  const { gained, count } = director.takeAllFromBox(activeLootBox);
  if (count > 0) showNotice(`一键搜刮 ${count} 件梦核物资 (+₩${gained.toLocaleString()})！`, 2200);
  closeLootDrawer();
};
$('lootCloseBtn').onclick = closeLootDrawer;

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
    else if (action === 'crouch') {
      if (touchHud.joy.sprint) triggerTacticalSlide(12.5);
      else player.crouch = !player.crouch;
    }
    else if (action === 'reload') {
      if (weapons?.startReload() && player.operatorId.startsWith('xiaoyizi')) triggerLocalVoice('reload', { cooldownMs: 6500 });
    }
    else if (action === 'grenade') triggerThrowGrenade();
    else if (action === 'heal') triggerUseMedkit();
    else if (action === 'leanLeft') player.lean = player.lean === -1 ? 0 : -1;
    else if (action === 'leanRight') player.lean = player.lean === 1 ? 0 : 1;
    else if (action === 'view') player.firstPerson = !player.firstPerson;
    else if (action === 'interact') triggerInteract();
    else if (action === 'voice') triggerLocalVoice('taunt', { force: true });
    else if (action === 'skill') triggerOperatorSkill();
    else if (action === 'inspect') triggerWeaponInspect();
    else if (action === 'vehMenu') toggleModal('vehModal');
  },
});
touchHud.setEnabled(isTouchDevice);

// =========================================================================
// 4. Gameplay Actions (Teleport, Fire, Inspect, Interact, Vehicles, Damage)
// =========================================================================
function teleportToStop(stopIdOrIndex) {
  const stop = typeof stopIdOrIndex === 'number'
    ? TACTICAL_STOPS[stopIdOrIndex]
    : TACTICAL_STOPS.find((s) => s.id === stopIdOrIndex);
  if (!stop) return false;
  if (player.vehicle) exitVehicle(false);
  closeLootDrawer();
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

function triggerWeaponInspect() {
  if (!weapons || player.vehicle) return false;
  if (!player.firstPerson) {
    player.firstPerson = true;
    player.ads = false;
  }
  const ok = weapons.startInspect();
  if (ok) showNotice(`检视写实梦核武器：${weapons.activeDef.name}`, 2400);
  return ok;
}

function triggerJumpOrParachute() {
  if (player.vehicle) return;
  if (!player.grounded && player.pos.y > 4.5 && !player.parachute) {
    player.parachute = true;
    showNotice('已展开战术降落伞！');
    return;
  }
  if (player.swimming) {
    // Realistic water treading upward stroke in deep water
    player.vel.y = Math.min(3.2, player.vel.y + 3.0);
    world.pond?.addRipple?.(player.pos.x, player.pos.z, 0.8);
    return;
  }
  if (player.grounded || player.inWater) {
    const headRoom = world.collider.ceilingAt(player.pos.x, player.pos.z, player.pos.y, 2.2);
    if (headRoom !== null && headRoom < player.pos.y + 1.88) {
      showNotice('头顶空间不足，无法起跳', 1000);
      return;
    }
    player.vel.y = 5.4;
    player.grounded = false;
    player.crouch = false;
    player.toggleCrouch = false;
    player.slideTimer = 0;
    weapons?.addJumpImpulse(1.6);
  }
}

function triggerUseMedkit() {
  if (!weapons || weapons.medkits <= 0) return;
  weapons.medkits--;
  player.hp = Math.min(player.maxHp, player.hp + 55);
  player.armor = Math.min(player.maxArmor, player.armor + 50);
  for (const k of Object.keys(player.parts)) player.parts[k] = Math.min(100, player.parts[k] + 65);
  showNotice(`已使用战术纳米修复包（全部位恢复，剩余 ${weapons.medkits}）`);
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
  closeLootDrawer();
  grenadeAiming = false;
  player.vehicle = v;
  player.ads = false;
  player.parachute = false;
  v.driverId = player.id;
  touchHud.setVehicleDomain(v.domain);
  vehicles?.setCockpitMode(v, player.operatorId);
  showNotice(`已驾驶：${v.spec.name}`);
  if (player.operatorId.startsWith('xiaoyizi')) triggerLocalVoice('drive', { cooldownMs: 5000 });
}

function exitVehicle(autoParachute = true) {
  const v = player.vehicle;
  if (!v) return;
  v.driverId = null;
  player.vehicle = null;
  touchHud.setVehicleDomain(null);
  vehicles?.setCockpitMode(null);
  audio.updateVehicleAudio(0.016, null, false);

  // Realistic Multi-Side Wall-Checked Vehicle Exit (Left -> Right -> Rear -> Front -> Roof Fallback, ZERO wall-clipping!)
  const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);
  const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
  const candidates = [
    { side: 'left',  x: v.pos.x - rx * 2.55, y: v.pos.y + 0.35, z: v.pos.z - rz * 2.55 },
    { side: 'right', x: v.pos.x + rx * 2.55, y: v.pos.y + 0.35, z: v.pos.z + rz * 2.55 },
    { side: 'rear',  x: v.pos.x - fx * 3.45, y: v.pos.y + 0.35, z: v.pos.z - fz * 3.45 },
    { side: 'front', x: v.pos.x + fx * 3.45, y: v.pos.y + 0.35, z: v.pos.z + fz * 3.45 },
  ];
  const centerOrig = new THREE.Vector3(v.pos.x, v.pos.y + 1.05, v.pos.z);
  const rayDir = new THREE.Vector3();
  const rayHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
  let chosen = null;

  for (const c of candidates) {
    if (world.collider.blocked(c.x, c.y, c.z, 1.68, 0.42)) continue;
    rayDir.set(c.x - centerOrig.x, 0, c.z - centerOrig.z);
    const dist = rayDir.length();
    if (dist > 0.1) {
      rayDir.divideScalar(dist);
      const wallBetween = world.collider.raycastWorld(centerOrig, rayDir, dist, rayHit);
      if (wallBetween) continue;
    }
    chosen = c;
    break;
  }
  if (!chosen) {
    chosen = { side: 'roof', x: v.pos.x, y: v.pos.y + 2.35, z: v.pos.z };
  }
  lastVehicleExitSide = chosen.side;
  player.pos.set(chosen.x, chosen.y, chosen.z);
  player.vel.set(0, 0, 0);
  const groundY = world.collider.floorAt(player.pos.x, player.pos.z, player.pos.y + 1.5, -2.0) ?? 0;
  if (autoParachute && player.pos.y - groundY > 12) {
    player.parachute = true;
    player.grounded = false;
    showNotice('高空离机 · 自动展开 HALO 战术降落伞！');
  } else if (chosen.side === 'roof') {
    player.grounded = false;
  } else {
    player.pos.y = Math.max(groundY + 0.05, v.pos.y);
    player.grounded = true;
  }
}

function triggerInteract() {
  if (activeLootBox) {
    const { gained, count } = director.takeAllFromBox(activeLootBox);
    if (count > 0) showNotice(`一键收入 ${count} 件物资 (+₩${gained.toLocaleString()})`, 2000);
    closeLootDrawer();
    return;
  }
  if (player.vehicle) {
    exitVehicle(true);
    return;
  }
  // Priority 1: Hazard Operations Dreamcore Supply Case
  if (director.mode === 'hazard') {
    const nearBox = director.findNearestLootBox(player.pos, 4.8);
    if (nearBox) {
      activeLootBox = nearBox;
      renderLootDrawer();
      return;
    }
  }
  // Priority 2: Nearby Vehicle
  const nearVeh = vehicles.findNearest(player.pos, 8.5);
  if (nearVeh) {
    enterVehicle(nearVeh);
    return;
  }
  // Priority 3: PUBG Airdrop Crate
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
  showNotice('附近无物资箱或载具（按 J 随时召唤四域载具）');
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
    showNotice('天梭 SSTO 已抵达 SDZ-LEO 近地轨道空间站 (2,065m)！按 F 可执行 HALO 再入跳伞');
    return;
  }
  if (code === 'halo_drop') {
    if (player.vehicle) exitVehicle(false);
    player.pos.copy(siteToWorld(132, 165, 360));
    player.vel.set(0, -4, 0);
    player.parachute = true;
    player.grounded = false;
    showNotice('已启动 360m 高空 HALO 战术伞降！WASD 控伞落向全图任意屋顶');
    return;
  }
  if (player.vehicle) exitVehicle(false);
  if (code === 'boat') {
    const boat = vehicles.spawn('boat', siteToWorld(112.5, 274.0, WATER_Y), 0.22);
    enterVehicle(boat);
    return;
  }
  if (code === 'boat_lake') {
    const boat = vehicles.spawn('boat', new THREE.Vector3(-315, WATER_Y, 128), Math.PI * 0.5);
    enterVehicle(boat);
    showNotice('已部署至 680m 练湖开阔水域 · 高速快艇就绪！');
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
  const orig = camera.position.clone().addScaledVector(dir, player.firstPerson ? 0.52 : 1.15);
  const moveSpeed = Math.hypot(player.vel.x, player.vel.z);
  const fired = weapons.fire(orig, dir, {
    ads: player.ads,
    moveSpeed,
    grounded: player.grounded,
    crouch: player.crouch,
    ownerId: player.id,
    team: player.team,
  });
  if (fired) {
    player.pitch = THREE.MathUtils.clamp(player.pitch + fired.pitchKick, -1.45, 1.45);
    player.yaw += fired.yawKick;
    player.recoilRecoverPitch = Math.min(0.14, player.recoilRecoverPitch + fired.pitchKick * 0.55);
    player.recoilRecoverYaw = THREE.MathUtils.clamp(player.recoilRecoverYaw + fired.yawKick * 0.45, -0.08, 0.08);
    player.lastFireTime = performance.now();
    playerAvatar.triggerFireKick();
    // Classic CS:GO AWP unscoping after bolt shot
    if (fired.weaponId === 'awm' && player.awpZoomStage > 0) {
      player.awpZoomStage = 0;
      player.ads = false;
    }
    net.sendFire(fired.weaponId, fired.origin, fired.dir);
  }
}

function applyPlayerDamage(rawDmg, attackerName, fromPos, zone = 'torso', bodyPart = null, hitDir = null) {
  if (!player.alive) return;
  let dmg = rawDmg;
  if (player.shieldTimer > 0) dmg *= 0.25; // Energy Riot Shield blocks 75% incoming fire!
  const mit = player.armor > 0 ? 0.62 : 1.0;
  const dealt = Math.max(2, Math.round(dmg * mit));
  if (player.armor > 0) player.armor = Math.max(0, player.armor - Math.round(dealt * 0.5));
  player.hp -= dealt;
  player.damageFlash = 1.0;
  if (player.hp > 0 && player.operatorId.startsWith('xiaoyizi')) {
    triggerLocalVoice('hurt', { cooldownMs: 5500 });
  }
  const part = bodyPart || (zone === 'head' ? 'head' : zone === 'limb' ? 'legL' : 'chest');
  playerAvatar.applyHitImpulse(part, hitDir, player.yaw, zone === 'head' ? 1.45 : 0.95);
  // Subtle physical 1P camera kinetic hit-punch!
  player.hitPunchPitch = THREE.MathUtils.clamp(player.hitPunchPitch + (part === 'head' ? 0.065 : 0.032), -0.10, 0.10);
  player.hitPunchRoll = THREE.MathUtils.clamp(player.hitPunchRoll + (part === 'armL' || part === 'legL' ? -0.045 : 0.045), -0.08, 0.08);
  if (fromPos) director.emitSound(fromPos, 'fire');

  // Deterministic Delta/Dreamcore Anatomical Body-Part Integrity Doll Update!
  if (part === 'head') player.parts.head = Math.max(10, player.parts.head - dealt * 1.15);
  else if (part === 'armL' || part === 'armR') player.parts[part] = Math.max(10, player.parts[part] - dealt * 1.10);
  else if (part === 'legL' || part === 'legR') player.parts[part] = Math.max(10, player.parts[part] - dealt * 1.15);
  else player.parts.chest = Math.max(10, player.parts.chest - dealt * 0.95);

  if (player.hp <= 0) {
    if (director.mode === 'pve' && !player.downed) {
      player.hp = 35;
      player.downed = true;
      showNotice('战术护甲过载倒地！AI 梦核队友正在赶来数字修复救援…', 4000);
      return;
    }
    player.hp = 0;
    player.alive = false;
    vfx.spawnDigitalDeconstruct(player.pos, 0x38e8ff);
    addKillfeed(`${attackerName} [梦核解构] ${player.name}`);
    showNotice('已触发虚拟梦核解构退场 · 3 秒后自动重新部署…', 3000);
    setTimeout(() => {
      player.hp = 100;
      player.armor = 100;
      for (const k of Object.keys(player.parts)) player.parts[k] = 100;
      player.alive = true;
      player.downed = false;
      teleportToStop(0);
    }, 3000);
  }
}

// =========================================================================
// 5. Dual-Zoom 1.4km Full-Map Canvas + Delta Force 360° Sound-Wave Compass
// =========================================================================
const campusMapImg = new Image();
campusMapImg.src = '/assets/map.jpg';

const compassCanvas = $('compassCanvas');
const compassCtx = compassCanvas.getContext('2d');

function drawCompass() {
  const w = compassCanvas.width, h = compassCanvas.height;
  compassCtx.clearRect(0, 0, w, h);

  // V3.3 Nano Banana Brass Astrolabe Curved Compass in Claude Serif (tracks ui_compass_arch.webp curve!)
  const headingDeg = (((-player.yaw * 180) / Math.PI) % 360 + 360) % 360;
  const pxPerDeg = 2.85;
  const labels = {
    0: '北 N', 45: '东北', 90: '东 E', 135: '东南',
    180: '南 S', 225: '西南', 270: '西 W', 315: '西北',
  };
  const arcY = (x) => {
    const nx = (x - w * 0.5) / (w * 0.5);
    return h * (0.202 + 0.635 * nx * nx);
  };
  const arcSlopeAngle = (x) => {
    const nx = (x - w * 0.5) / (w * 0.5);
    const dydx = h * 1.27 * nx / (w * 0.5);
    return Math.atan(dydx);
  };
  const edgeAlpha = (x) => {
    const d = Math.abs(x - w * 0.5) / (w * 0.5);
    if (d > 0.78) return 0;
    return Math.max(0, Math.min(1, 1 - Math.pow(d / 0.78, 2.6)));
  };

  compassCtx.save();
  compassCtx.shadowColor = 'rgba(12, 9, 6, 0.96)';
  compassCtx.shadowBlur = 4;
  compassCtx.textAlign = 'center';
  compassCtx.textBaseline = 'middle';

  const startDeg = Math.floor(headingDeg - w / (2 * pxPerDeg));
  const endDeg = Math.ceil(headingDeg + w / (2 * pxPerDeg));
  for (let d = startDeg; d <= endDeg; d++) {
    if (d % 15 !== 0) continue;
    const norm = ((d % 360) + 360) % 360;
    const x = w * 0.5 + (d - headingDeg) * pxPerDeg;
    const ea = edgeAlpha(x);
    if (ea < 0.08) continue;
    // Keep clean breathing room around the central ornate brass diamond needle
    const distCenter = Math.abs(x - w * 0.5);
    if (distCenter < 14) continue;

    const y = arcY(x);
    const ang = arcSlopeAngle(x);
    const isCard = Boolean(labels[norm]);
    compassCtx.save();
    compassCtx.translate(x, y);
    compassCtx.rotate(ang);
    compassCtx.globalAlpha = ea;
    if (isCard) {
      compassCtx.font = '700 11.5px "Claude Serif", Georgia, serif';
      compassCtx.fillStyle = norm % 90 === 0 ? '#F4CD88' : '#F8F2E6';
      compassCtx.fillText(labels[norm], 0, -1);
    } else if (norm % 30 === 0) {
      compassCtx.font = 'italic 9.5px "Claude Serif", Georgia, serif';
      compassCtx.fillStyle = 'rgba(246, 239, 227, 0.84)';
      compassCtx.fillText(`${norm}°`, 0, -1);
    }
    compassCtx.restore();
  }

  const drawMarker = (wx, wz, color, symbol) => {
    const ang = Math.atan2(wx - player.pos.x, -(wz - player.pos.z)) * (180 / Math.PI);
    let diff = ((ang - headingDeg + 540) % 360) - 180;
    if (Math.abs(diff) > 58) return;
    const x = w * 0.5 + diff * pxPerDeg;
    const ea = edgeAlpha(x);
    if (ea < 0.08) return;
    compassCtx.globalAlpha = ea;
    compassCtx.fillStyle = color;
    compassCtx.font = '700 11px "Claude Serif", serif';
    compassCtx.fillText(symbol, x, arcY(x) + 17);
  };

  if (director) {
    for (const se of director.soundEvents) {
      drawMarker(se.x, se.z, se.kind === 'fire' ? '#D95D39' : '#E5B26B', '▲');
    }
    if (director.mode === 'hazard') {
      for (const ez of director.extractionZones) drawMarker(ez.pos.x, ez.pos.z, '#73D2A2', '✦');
    } else if (director.mode === 'havoc') {
      for (const sec of director.sectors) {
        const col = sec.owner === 'alpha' ? '#8BD4C6' : sec.owner === 'bravo' ? '#D95D39' : '#F4EFE6';
        drawMarker(sec.pos.x, sec.pos.z, col, sec.code);
      }
    }
  }
  compassCtx.restore();
}

const fullMapCanvas = $('fullMapCanvas');
const fullMapCtx = fullMapCanvas.getContext('2d');

function drawFullMapCanvas() {
  const w = fullMapCanvas.width, h = fullMapCanvas.height;
  const ctx = fullMapCtx;
  ctx.fillStyle = '#0d1620';
  ctx.fillRect(0, 0, w, h);

  const span = mapZoomMode === 'full' ? 1400 : 480; // meters across canvas
  const toCanvas = (wx, wz) => [((wx + span * 0.5) / span) * w, ((wz + span * 0.5) / span) * h];

  // Outer 1.4km Urban Roads & Lian Lake when in full-map zoom
  if (mapZoomMode === 'full') {
    // Lian Lake basin
    const [lx0, lz0] = toCanvas(LIAN_LAKE_BOUNDS.minX, LIAN_LAKE_BOUNDS.minZ);
    const [lx1, lz1] = toCanvas(LIAN_LAKE_BOUNDS.maxX, LIAN_LAKE_BOUNDS.maxZ);
    ctx.fillStyle = '#184452';
    ctx.fillRect(lx0, lz0, lx1 - lx0, lz1 - lz0);
    ctx.fillStyle = '#7ad4e6';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('练湖水域', (lx0 + lx1) * 0.5 - 24, (lz0 + lz1) * 0.5);

    // Outer 4-ring arterial avenues
    ctx.strokeStyle = '#334150';
    ctx.lineWidth = 7;
    for (const [ax, az, bx, bz] of [
      [-660, 214, 660, 214], [-660, 440, 660, 440],
      [-660, -256, 660, -256], [-660, -480, 660, -480],
      [248, -630, 248, 630], [485, -610, 485, 610], [-228, -630, -228, 630],
    ]) {
      const [x0, y0] = toCanvas(ax, az);
      const [x1, y1] = toCanvas(bx, bz);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }

    // District labels
    ctx.fillStyle = 'rgba(210,226,240,0.65)';
    ctx.font = '11px sans-serif';
    for (const [label, wx, wz] of [
      ['新民西路商业街 · 16:40', -20, 268],
      ['北环运河货运堆场', -10, -370],
      ['东环高架停机坪', 365, -20],
    ]) {
      const [x, y] = toCanvas(wx, wz);
      ctx.fillText(label, x - 45, y);
    }
  }

  // Authentic Campus Orthographic Map centered accurately inside the 1.4km world!
  if (campusMapImg.complete && campusMapImg.naturalWidth > 0) {
    const [cx0, cy0] = toCanvas(-187.5, -230);
    const [cx1, cy1] = toCanvas(187.5, 238.75);
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.drawImage(campusMapImg, cx0, cy0, cx1 - cx0, cy1 - cy0);
    ctx.restore();
  }

  // Mode overlays: PUBG Blue-Zone, Hazard Extractions & Loot, Havoc A-E Sectors
  if (director) {
    if (director.mode === 'pubg') {
      const [zx, zy] = toCanvas(director.zoneCenter.x, director.zoneCenter.z);
      const r = (director.zoneRadius / span) * w;
      ctx.strokeStyle = '#38a6ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(zx, zy, r, 0, Math.PI * 2); ctx.stroke();
    } else if (director.mode === 'hazard') {
      for (const lb of director.lootBoxes) {
        if (lb.opened) continue;
        const [bx, by] = toCanvas(lb.pos.x, lb.pos.z);
        ctx.fillStyle = lb.isVault ? '#ffd452' : '#38e8ff';
        ctx.fillRect(bx - 2.5, by - 2.5, 5, 5);
      }
      for (const ez of director.extractionZones) {
        const [ex, ey] = toCanvas(ez.pos.x, ez.pos.z);
        ctx.strokeStyle = '#38f2a8';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ex, ey, 8, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#38f2a8';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('撤', ex - 5, ey + 3.5);
      }
    } else if (director.mode === 'havoc') {
      for (const sec of director.sectors) {
        const [sx, sy] = toCanvas(sec.pos.x, sec.pos.z);
        ctx.fillStyle = sec.owner === 'alpha' ? 'rgba(56,232,255,0.88)' : sec.owner === 'bravo' ? 'rgba(255,78,56,0.88)' : 'rgba(200,210,220,0.85)';
        ctx.beginPath(); ctx.arc(sx, sy, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#071018';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(sec.code, sx - 4, sy + 4);
      }
    }
  }

  // 28 Tactical Stop Pins
  TACTICAL_STOPS.forEach((s, idx) => {
    const wx = s.x - ORIGIN_X, wz = s.y - ORIGIN_Y;
    const [px, py] = toCanvas(wx, wz);
    if (px < 4 || px > w - 4 || py < 4 || py > h - 4) return;
    ctx.fillStyle = s.outer ? '#38f2a8' : s.indoor ? '#ffb838' : '#18283b';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(px, py, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = s.outer || s.indoor ? '#091118' : '#ffffff';
    ctx.font = 'bold 8.5px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(idx + 1), px, py + 3);
  });
  ctx.textAlign = 'left';

  // Live Player Marker
  const [plx, ply] = toCanvas(player.pos.x, player.pos.z);
  ctx.fillStyle = '#38e8ff';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(plx, ply, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}

// =========================================================================
// 6. Modals, Map List, Keyboard & Pointer Lock Listeners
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
    if (id === 'mapModal') drawFullMapCanvas();
  }
}

function buildMapUI() {
  const list = $('stopList');
  TACTICAL_STOPS.forEach((s, idx) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'stop-item' + (s.outer ? ' outer' : s.indoor ? ' indoor' : '');
    item.textContent = `${String(idx + 1).padStart(2, '0')} · ${s.name}`;
    item.onclick = () => { teleportToStop(idx); closeAllModals(); };
    list.appendChild(item);
  });

  // Clicking near any pin on the 1.4km tactical canvas teleports straight there!
  fullMapCanvas.addEventListener('click', (e) => {
    const rect = fullMapCanvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * fullMapCanvas.width;
    const cy = ((e.clientY - rect.top) / rect.height) * fullMapCanvas.height;
    const span = mapZoomMode === 'full' ? 1400 : 480;
    const wx = (cx / fullMapCanvas.width) * span - span * 0.5;
    const wz = (cy / fullMapCanvas.height) * span - span * 0.5;
    // Find nearest tactical stop within 32m, else teleport directly to clicked 1.4km spot!
    let bestIdx = -1, bestD = 32;
    TACTICAL_STOPS.forEach((s, idx) => {
      const d = Math.hypot((s.x - ORIGIN_X) - wx, (s.y - ORIGIN_Y) - wz);
      if (d < bestD) { bestD = d; bestIdx = idx; }
    });
    if (bestIdx >= 0) {
      teleportToStop(bestIdx);
    } else {
      const safe = world.collider.spawn(wx, wz, 2.0);
      player.pos.copy(safe);
      player.vel.set(0, 0, 0);
      showNotice(`空降部署至坐标 (${Math.round(wx)}, ${Math.round(wz)})`);
    }
    closeAllModals();
  });
}
buildMapUI();

$('btnMapZoomFull').onclick = () => {
  mapZoomMode = 'full';
  $('btnMapZoomFull').classList.add('active');
  $('btnMapZoomCampus').classList.remove('active');
  drawFullMapCanvas();
};
$('btnMapZoomCampus').onclick = () => {
  mapZoomMode = 'campus';
  $('btnMapZoomCampus').classList.add('active');
  $('btnMapZoomFull').classList.remove('active');
  drawFullMapCanvas();
};

$('btnMap').onclick = $('radarBox').onclick = () => toggleModal('mapModal');
$('closeMapBtn').onclick = closeAllModals;
$('btnVehMenu').onclick = () => toggleModal('vehModal');
$('closeVehBtn').onclick = closeAllModals;
$('btnLobby').onclick = () => toggleModal('lobbyModal');
$('closeLobbyBtn').onclick = closeAllModals;
$('btnOperator').onclick = () => cycleOperator();
$('btnInspect').onclick = () => triggerWeaponInspect();
$('btnVoice').onclick = () => {
  audio.unlock();
  triggerLocalVoice('taunt', { force: true });
};
$('btnLaser').onclick = () => {
  const on = weapons?.toggleLaser();
  $('btnLaser').classList.toggle('active', !!on);
  showNotice(on ? 'PEQ-15 战术激光：开启' : 'PEQ-15 战术激光：关闭', 1400);
};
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
  const opId = $('optOperator').value;
  const qual = $('optQuality').value;
  const touchOpt = $('optTouch').value;
  const room = $('optRoom').value.trim() || 'sdz-main';

  setOperator(opId);
  atmosphere.applyPreset(wIdx);
  $('btnWeather').textContent = atmosphere.currentPreset.label.split(' · ')[0];
  governor.setMode(qual);
  touchHud.setEnabled(touchOpt === 'on' ? true : touchOpt === 'off' ? false : isTouchDevice);
  director.configureMode(selectedMode, botN, diff, player.pos);
  if (room !== net.roomId) net.connect(room, player.name);
  player.kills = 0;
  player.hp = 100;
  player.armor = 100;
  for (const k of Object.keys(player.parts)) player.parts[k] = 100;
  closeLootDrawer();
  closeAllModals();
  const modeNames = {
    hazard: '三角洲 · 烽火地带搜打撤',
    havoc: '三角洲 · 全面战场五区征服',
    sandbox: 'GTA5 全图开放世界沙盒',
    pubg: 'PUBG 战术竞技缩圈',
    pve: 'L4D2 梦核守卫狂潮 PVE',
  };
  showNotice(`已启动：${modeNames[selectedMode] || selectedMode}（${botN} Bots）`);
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
  if (e.code === 'Escape') {
    grenadeAiming = false;
    if (activeLootBox) { closeLootDrawer(); return; }
    toggleModal('lobbyModal');
    return;
  }
  if (e.code === 'Tab') {
    e.preventDefault();
    if (!uiPaused && !scoreboardHeld) {
      scoreboardHeld = true;
      renderScoreboard();
    }
    return;
  }
  if (e.code === 'KeyM' && !e.repeat) { toggleModal('mapModal'); return; }
  if (e.code === 'KeyJ' && !e.repeat) { toggleModal('vehModal'); return; }
  if (uiPaused) return;

  keys.add(e.code);
  if (e.code === 'ControlLeft' || e.code === 'ControlRight') {
    player.ctrlCrouch = true;
    return;
  }
  if (e.repeat) return;
  if (e.code === 'Space') { e.preventDefault(); triggerJumpOrParachute(); }
  else if (e.code === 'KeyC') {
    if (Math.hypot(player.vel.x, player.vel.z) > 4.6 && !keys.has('ShiftLeft') && !keys.has('ShiftRight')) triggerTacticalSlide(12.8);
    else player.toggleCrouch = !player.toggleCrouch;
  }
  else if (e.code === 'KeyX') triggerOperatorSkill();
  else if (e.code === 'KeyO') cycleOperator();
  else if (e.code === 'KeyI') triggerWeaponInspect();
  else if (e.code === 'KeyU') $('btnLaser').click();
  else if (e.code === 'KeyQ') {
    if (keys.has('AltLeft') || keys.has('AltRight')) {
      player.lean = player.lean === -1 ? 0 : -1;
    } else if (weapons) {
      const w = weapons.quickSwitch();
      playerAvatar.setWeapon(weapons.activeId);
      player.awpZoomStage = 0;
      player.ads = false;
      showNotice(`快速切枪：${w.name}`, 1200);
    }
  }
  else if (e.code === 'KeyE') {
    if (keys.has('AltLeft') || keys.has('AltRight')) {
      player.lean = player.lean === 1 ? 0 : 1;
    } else {
      triggerInteract();
    }
  }
  else if (e.code === 'KeyZ') player.lean = player.lean === -1 ? 1 : player.lean === 1 ? 0 : -1;
  else if (e.code === 'KeyR') {
    player.awpZoomStage = 0; player.ads = false;
    if (weapons?.startReload() && player.operatorId.startsWith('xiaoyizi')) {
      triggerLocalVoice('reload', { cooldownMs: 6500 });
    }
  }
  else if (e.code === 'KeyV') triggerLocalVoice('taunt', { force: true });
  else if (e.code === 'KeyB') { const auto = weapons?.toggleFireMode(); showNotice(auto ? '开火模式：全自动' : '开火模式：单发点射'); }
  else if (e.code === 'KeyG') {
    if (!player.vehicle && weapons && (weapons.throwableCounts[weapons.activeThrowable.id] || 0) > 0) {
      grenadeAiming = true;
    } else {
      triggerThrowGrenade();
    }
  }
  else if (e.code === 'KeyT') { const th = weapons?.cycleThrowable(); if (th) showNotice(`切换投掷物：${th.name}`); }
  else if (e.code === 'KeyH') triggerUseMedkit();
  else if (e.code === 'KeyF') {
    const nearLoot = !player.vehicle && director?.mode === 'hazard' ? director.findNearestLootBox(player.pos, 4.8) : null;
    const nearVeh = !player.vehicle ? vehicles?.findNearest(player.pos, 8.5) : null;
    if (activeLootBox || player.vehicle || nearLoot || nearVeh) triggerInteract();
    else triggerWeaponInspect();
  }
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
    player.awpZoomStage = 0;
    player.ads = false;
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.code === 'ControlLeft' || e.code === 'ControlRight') player.ctrlCrouch = false;
  if (e.code === 'Tab') {
    scoreboardHeld = false;
    renderScoreboard();
  }
  if (e.code === 'KeyG' && grenadeAiming) {
    grenadeAiming = false;
    triggerThrowGrenade();
  }
});
window.addEventListener('blur', () => {
  keys.clear();
  player.ctrlCrouch = false;
  mouseDownLeft = false;
  mouseDownRight = false;
  scoreboardHeld = false;
  grenadeAiming = false;
  renderScoreboard();
});

canvas.addEventListener('wheel', (e) => {
  if (uiPaused || touchHud.enabled || player.vehicle || !weapons) return;
  const step = e.deltaY > 0 ? 1 : -1;
  weapons.cycleWeapon(step);
  playerAvatar.setWeapon(weapons.activeId);
  player.awpZoomStage = 0;
  player.ads = false;
}, { passive: true });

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
    if (weapons?.activeId === 'awm') {
      // Authentic CS:GO AWP 2-stage right-click scope cycle (0 -> 4x PiP -> 9.5x PiP -> 0)
      player.awpZoomStage = (player.awpZoomStage + 1) % 3;
      player.ads = player.awpZoomStage > 0;
      audio.playAdsClick(player.ads);
    } else {
      player.ads = true;
      audio.playAdsClick(true);
    }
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
  if (e.button === 2) {
    mouseDownRight = false;
    if (weapons?.activeId !== 'awm') player.ads = false;
  }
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

  const sens = player.ads ? (player.awpZoomStage === 2 ? 0.00055 : 0.0011) : 0.0020;
  if (keys.has('AltLeft') || keys.has('AltRight')) {
    player.freeLookYawOffset = THREE.MathUtils.clamp(player.freeLookYawOffset - dx * sens, -2.1, 2.1);
  } else {
    player.yaw -= dx * sens;
    player.freeLookYawOffset = THREE.MathUtils.lerp(player.freeLookYawOffset, 0, 0.25);
  }
  player.pitch = THREE.MathUtils.clamp(player.pitch - dy * sens, -1.44, 1.44);
  if (player.firstPerson && !player.vehicle) weapons?.addLookSway(dx, dy);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
  camera.updateProjectionMatrix();
  governor.applyScale();
});

// =========================================================================
// 7. Main Simulation & Delta Engine Rendering Loop
// =========================================================================
const _camDir = new THREE.Vector3();
const _camOrigin = new THREE.Vector3();
const _camHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
let lastFrameMs = performance.now();
let hudAcc = 0;
let lastWorldStats = { calls: 0, triangles: 0 };

function updatePlayerLocomotion(dt) {
  if (!player.alive) return;

  if (player.skillCd > 0) player.skillCd = Math.max(0, player.skillCd - dt);
  if (player.shieldTimer > 0) {
    player.shieldTimer -= dt;
    if (player.shieldTimer <= 0) playerAvatar.setShieldVisible(false);
  }
  if (player.sonarTimer > 0) {
    player.sonarTimer -= dt;
    player.sonarRadius = player.sonarRadius < 155 ? player.sonarRadius + dt * 58 : -1;
    if (player.sonarTimer <= 0) {
      player.sonarRadius = -1;
      director?.setSonarHighlightAll(false);
    }
  }

  const allCombatActors = director ? director.getCombatActors(player, net.getRemoteActors()) : null;
  const onVehicleHitActor = (veh, actor, dmg, pushDir) => {
    if (actor.id === 'local') {
      applyPlayerDamage(dmg, veh.spec.name, veh.pos, 'torso', 'chest', pushDir);
    } else if (actor.avatar && actor.id.startsWith('bot_')) {
      director.damageBot(actor, dmg, 'torso', veh.driverId || 'vehicle', (bot, killerId) => {
        if (killerId === 'local') {
          player.kills++;
          director.triggerWanted(1, player.pos);
          audio.playHitConfirm(false, true);
          if (player.operatorId.startsWith('xiaoyizi')) triggerLocalVoice('kill', { cooldownMs: 2500 });
        }
        addKillfeed(`${killerId === 'local' ? player.name : veh.spec.name} [载具撞击解构] ${bot.name}`);
      }, pushDir, 'chest');
    }
  };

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
    vehicles.update(dt, v, input, camera.position, allCombatActors, onVehicleHitActor);
    vehicles.updateCockpit(dt, v, input.left - input.right, input.forward - input.backward, player.operatorId);
    audio.updateVehicleAudio(dt, v, true);
    player.pos.copy(v.pos);
    player.yaw = v.yaw;
    playerAvatar.root.visible = false; // Unified 1P animated cockpit rig renders hands & wheel/stick!
    playerAvatar.root.position.set(v.pos.x, v.pos.y + 0.5, v.pos.z);
    playerAvatar.root.rotation.y = v.yaw;
    playerAvatar.updateAnimation(dt, { seated: true, voiceLevel: audio.getVoiceAmplitude(dt) });
    return;
  }

  vehicles.update(dt, null, null, camera.position, allCombatActors, onVehicleHitActor);
  vehicles.updateCockpit(dt, null);
  audio.updateVehicleAudio(dt, null, false);

  // Realistic crouch stand-up headroom guard (NEVER clip head upward into desks, stairs or low ceilings!)
  const wantsCrouch = player.ctrlCrouch || player.toggleCrouch || player.slideTimer > 0;
  if (wantsCrouch) {
    player.crouch = true;
  } else if (player.crouch) {
    if (world.collider.canStandUp(player.pos.x, player.pos.y, player.pos.z)) {
      player.crouch = false;
    }
  }

  // Scoped Breath-Hold (Shift while ADS on rifles/snipers)
  const nextBreath = player.ads && (keys.has('ShiftLeft') || keys.has('ShiftRight')) && !player.vehicle;
  if (nextBreath !== player.breathHold) {
    player.breathHold = nextBreath;
    audio.playBreathHold(nextBreath);
  }

  // Smooth CS:GO view-punch recoil recovery when tapping/bursting
  if (performance.now() - player.lastFireTime > 130 && (Math.abs(player.recoilRecoverPitch) > 0.0005 || Math.abs(player.recoilRecoverYaw) > 0.0005)) {
    const recRate = Math.min(1, dt * 11);
    const dp = player.recoilRecoverPitch * recRate;
    const dy = player.recoilRecoverYaw * recRate;
    player.pitch = THREE.MathUtils.clamp(player.pitch - dp, -1.44, 1.44);
    player.yaw -= dy;
    player.recoilRecoverPitch -= dp;
    player.recoilRecoverYaw -= dy;
  }

  let isSilentWalk = false;
  if (player.slideTimer > 0) {
    player.slideTimer -= dt;
    player.vel.x *= Math.max(0, 1 - 1.8 * dt);
    player.vel.z *= Math.max(0, 1 - 1.8 * dt);
    if (player.slideTimer <= 0) player.toggleCrouch = false;
  } else {
    const fwdIn = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) - touchHud.joy.y;
    const latIn = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + touchHud.joy.x;
    isSilentWalk = (keys.has('ShiftLeft') || keys.has('ShiftRight')) && !player.crouch && !player.downed;
    const weaponWeight = weapons?.activeDef?.moveSpeedMult || 1.0;
    const baseRun = (touchHud.joy.sprint ? 7.2 : 5.35) * weaponWeight;
    const waterMult = player.swimming ? 0.52 : player.inWater ? 0.64 : 1.0;
    const moveSpeed = (player.downed ? 1.3 : player.parachute ? 12.0 : player.crouch ? 2.25 : isSilentWalk ? 2.45 : player.ads ? 2.75 : baseRun) * waterMult;

    const mag = Math.hypot(fwdIn, latIn);
    const norm = mag > 1 ? 1 / mag : 1;
    const c = Math.cos(player.yaw), s = Math.sin(player.yaw);
    const targetVx = (latIn * norm * c - fwdIn * norm * s) * moveSpeed;
    const targetVz = (-latIn * norm * s - fwdIn * norm * c) * moveSpeed;

    // 128-tick CS:GO snappy counter-strafe acceleration (20) & instant braking (28)!
    const accel = player.grounded ? (mag > 0.05 ? 20 : 28) : 4.2;
    const blend = 1 - Math.exp(-accel * dt);
    player.vel.x += (targetVx - player.vel.x) * blend;
    player.vel.z += (targetVz - player.vel.z) * blend;
  }

  if (!player.grounded) {
    const grav = player.parachute ? 3.2 : 12.8;
    player.vel.y -= grav * dt;
    if (player.parachute && player.vel.y < -5.8) player.vel.y = -5.8;
  }

  const res = world.collider.moveCharacter(player.pos, player.vel.x * dt, player.vel.z * dt, {
    crouch: player.crouch || player.slideTimer > 0,
    airborne: !player.grounded,
  });
  player.inWater = res.inWater;
  player.swimming = !!res.swimming;
  player.surface = res.surface || 'stone';

  // Physical Solid Separation against Bots & Parked Vehicles (ZERO walking straight through bodies or cars!)
  const pushFromCircle = (ox, oz, oy, minR, maxDy) => {
    if (Math.abs(player.pos.y - oy) > maxDy) return;
    const sdx = player.pos.x - ox;
    const sdz = player.pos.z - oz;
    const d2 = sdx * sdx + sdz * sdz;
    if (d2 > 1e-5 && d2 < minR * minR) {
      const d = Math.sqrt(d2);
      const push = minR - d;
      const nx = player.pos.x + (sdx / d) * push;
      const nz = player.pos.z + (sdz / d) * push;
      if (!world.collider.blocked(nx, player.pos.y, nz, player.crouch ? 1.15 : 1.68)) {
        player.pos.x = nx;
        player.pos.z = nz;
      }
    }
  };
  if (director?.bots) {
    for (let bi = 0; bi < director.bots.length; bi++) {
      const b = director.bots[bi];
      if (!b.alive) continue;
      pushFromCircle(b.pos.x, b.pos.z, b.pos.y, 0.64, 1.55);
    }
  }
  if (vehicles?.list) {
    for (let vi = 0; vi < vehicles.list.length; vi++) {
      const v = vehicles.list[vi];
      if (v.driverId === player.id) continue;
      const rad = v.domain === 'ground' ? 1.75 : v.domain === 'water' ? 2.1 : 2.3;
      pushFromCircle(v.pos.x, v.pos.z, v.pos.y, rad, 2.2);
    }
  }

  const prevVx = player.prevVel.x, prevVz = player.prevVel.z;
  let landedImpactVy = 0;
  if (player.swimming) {
    // Realistic Archimedes Buoyancy in deep Yan Pond / Lian Lake water (head stays above water, ZERO walking underwater!)
    const targetFloatY = WATER_Y - 1.24;
    player.vel.y += (targetFloatY - player.pos.y) * 14.0 * dt;
    player.vel.y *= Math.exp(-5.5 * dt);
    player.pos.y = THREE.MathUtils.clamp(player.pos.y + player.vel.y * dt, res.groundY + 0.05, WATER_Y - 0.72);
    player.grounded = false;
    player.parachute = false;
    if (Math.hypot(player.vel.x, player.vel.z) > 0.6 && Math.random() < dt * 4.5) {
      world.pond?.addRipple?.(player.pos.x, player.pos.z, 0.65);
    }
  } else if (!player.grounded) {
    const nextY = player.pos.y + player.vel.y * dt;
    const headH = player.crouch ? 1.15 : 1.68;
    // Realistic Upward Ceiling Collision (prevents jumping through classroom slabs, beams or low doorways!)
    if (player.vel.y > 0) {
      const ceilY = world.collider.ceilingAt(player.pos.x, player.pos.z, player.pos.y, headH + 0.55);
      if (ceilY !== null && nextY + headH > ceilY - 0.06) {
        player.pos.y = Math.max(player.pos.y, ceilY - headH - 0.06);
        player.vel.y = 0;
        player.ceilingHitCount++;
        player.hitPunchPitch = THREE.MathUtils.clamp(player.hitPunchPitch - 0.035, -0.08, 0.08);
      } else {
        player.pos.y = nextY;
      }
    } else {
      player.pos.y = nextY;
    }

    if (player.pos.y <= res.groundY + 0.04) {
      landedImpactVy = Math.abs(player.vel.y);
      const wasParachute = player.parachute;
      player.pos.y = res.groundY;
      player.vel.y = 0;
      player.grounded = true;
      player.parachute = false;
      weapons?.addJumpImpulse(-Math.min(3.4, 1.4 + landedImpactVy * 0.35));
      playerAvatar.applyLandingImpact(landedImpactVy);
      audio.playFootstep(player.inWater ? 'water' : player.surface, Math.min(8, 3.5 + landedImpactVy * 0.5));
      if (player.inWater) world.pond?.addRipple?.(player.pos.x, player.pos.z, 1.2);
      // Realistic High-Altitude Fall Impact on Legs & HP (unparachuted drop > ~3.2m; parachute lands safely!)
      if (!wasParachute && !player.inWater && landedImpactVy > 9.0) {
        const fallDmg = Math.min(68, Math.round((landedImpactVy - 8.6) * 7.2));
        player.parts.legL = Math.max(15, player.parts.legL - fallDmg * 0.9);
        player.parts.legR = Math.max(15, player.parts.legR - fallDmg * 0.9);
        applyPlayerDamage(fallDmg, '高空坠落冲击', player.pos, 'limb', 'legL');
        showNotice(`高空坠落冲击 (-${fallDmg}) · 空中按 Space 可展开战术降落伞！`, 2200);
      }
    }
  } else if (!res.grounded && player.pos.y > res.groundY + 0.45) {
    player.grounded = false;
  }

  const invDt = 1 / Math.max(0.008, dt);
  const ax = (player.vel.x - prevVx) * invDt;
  const az = (player.vel.z - prevVz) * invDt;
  const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  const rrx = Math.cos(player.yaw), rrz = -Math.sin(player.yaw);
  const accelFwd = ax * fx + az * fz;
  const accelLat = ax * rrx + az * rrz;
  player.prevVel.copy(player.vel);
  player.hitPunchPitch = THREE.MathUtils.lerp(player.hitPunchPitch, 0, Math.min(1, dt * 11));
  player.hitPunchRoll = THREE.MathUtils.lerp(player.hitPunchRoll, 0, Math.min(1, dt * 11));

  const horizSpeed = Math.hypot(player.vel.x, player.vel.z);
  // CS:GO Silent Walk (Shift) & Crouch emit zero audible footsteps!
  if (player.grounded && horizSpeed > 1.2 && !isSilentWalk && !player.crouch && player.slideTimer <= 0) {
    player.stepPhase += horizSpeed * dt * 2.2;
    const half = Math.floor(player.stepPhase / Math.PI);
    if (half !== player.lastStepHalf) {
      player.lastStepHalf = half;
      audio.playFootstep(player.inWater ? 'water' : player.surface, horizSpeed);
      if (player.inWater) world.pond?.addRipple?.(player.pos.x, player.pos.z, 0.55);
    }
  }

  if (activeLootBox && player.pos.distanceTo(activeLootBox.pos) > 5.5) {
    closeLootDrawer();
  }

  playerAvatar.root.visible = !player.firstPerson && !player.ads;
  playerAvatar.root.position.copy(player.pos);
  playerAvatar.root.rotation.y = player.yaw;
  playerAvatar.updateAnimation(dt, {
    speed: horizSpeed,
    crouch: player.crouch,
    sliding: player.slideTimer > 0,
    airborne: !player.grounded && !player.parachute,
    lean: player.lean,
    pitch: player.pitch,
    parachute: player.parachute,
    downed: player.downed,
    collider: world.collider,
    nearCamera: true,
    accelFwd,
    accelLat,
    impactVy: landedImpactVy,
    voiceLevel: audio.getVoiceAmplitude(dt),
  });
}

function updateCamera(dt) {
  const def = weapons.activeDef;
  const ud = weapons.viewMesh?.userData;
  const hasPipOptic = Boolean(ud?.pipScopeMat && ud?.pipSpec && !isSoftwareGpu);
  const usePipNow = !player.vehicle && player.ads && hasPipOptic;
  pipActiveThisFrame = usePipNow;

  // In True PiP Dual-Render Scope mode: outer camera maintains natural 64° peripheral FOV while 3D lens zooms 3.2x / 4x / 9.5x!
  const awpFov = player.awpZoomStage === 1 ? 34 : def.adsFov;
  const adsFov = usePipNow ? 64 : (def.id === 'awm' ? awpFov : (def.optic === '4x' ? def.adsFov : 58));
  const targetFov = player.vehicle
    ? (player.vehicle.domain === 'space' ? 76 : 70)
    : player.ads
    ? adsFov
    : player.slideTimer > 0
    ? 80
    : player.firstPerson
    ? 74
    : 64;
  if (Math.abs(camera.fov - targetFov) > 0.08) {
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 16));
    camera.updateProjectionMatrix();
  }

  const showLegacyScope = !player.vehicle && player.ads && (def.optic === '4x' || def.optic === '8x') && !usePipNow;
  $('scopeOverlay').hidden = !showLegacyScope;
  const chEl = $('crosshair');
  chEl.style.opacity = showLegacyScope || usePipNow || player.vehicle ? '0' : '1';
  chEl.classList.toggle('awp-unscoped', def.id === 'awm' && !player.ads);

  // Live PiP Laser Rangefinder & Zoom Readout Badge!
  const rfBadge = $('pipRangeBadge');
  if (rfBadge) {
    rfBadge.hidden = !usePipNow;
    if (usePipNow) {
      const magLabel = def.id === 'awm' ? (player.awpZoomStage === 2 ? '9.5×' : '4.0×') : '3.2×';
      const distStr = weapons.rangefinderDist > 0.5 ? `${weapons.rangefinderDist.toFixed(1)}M` : '---.-M';
      rfBadge.textContent = `PiP ${magLabel} · RNG ${distStr} · ${player.breathHold ? '屏息稳定中' : 'SHIFT 屏息'}`;
    }
  }

  // Live CS:GO Dynamic Crosshair Gap (contracts sharply on counter-strafe/crouch, blooms on run/jump/spray!)
  if (!showLegacyScope && !usePipNow && !player.vehicle) {
    const spd = Math.hypot(player.vel.x, player.vel.z);
    const dynSpread = weapons.getDynamicSpread(spd, player.grounded, player.crouch, player.ads);
    const gapPx = THREE.MathUtils.clamp(2.2 + dynSpread * 380, 2.0, 22.0);
    const chT = chEl.querySelector('.ch-t');
    const chB = chEl.querySelector('.ch-b');
    const chL = chEl.querySelector('.ch-l');
    const chR = chEl.querySelector('.ch-r');
    if (chT) chT.style.transform = `translateY(${(-gapPx).toFixed(1)}px)`;
    if (chB) chB.style.transform = `translateY(${gapPx.toFixed(1)}px)`;
    if (chL) chL.style.transform = `translateX(${(-gapPx).toFixed(1)}px)`;
    if (chR) chR.style.transform = `translateX(${gapPx.toFixed(1)}px)`;
  }

  const orbitOverride = typeof player.qaOrbitYaw === 'number' && Math.abs(player.qaOrbitYaw) > 0.0001;
  const lookYaw = player.yaw + (orbitOverride ? player.qaOrbitYaw : (keys.has('AltLeft') || keys.has('AltRight') ? player.freeLookYawOffset : 0));

  if (player.vehicle) {
    // Unified 1P Driver / Cockpit Windshield Perspective (with G-force inertia & mouse-look!)
    const v = player.vehicle;
    const isAir = v.domain === 'air' || v.domain === 'space';
    const isBoat = v.domain === 'water';
    const eyeH = isAir ? 1.82 : isBoat ? 1.52 : 1.56;
    const fwdOff = isAir ? 1.45 : isBoat ? 0.55 : 0.42;
    const sideOff = isAir ? 0.0 : -0.34;
    const vfx = -Math.sin(v.yaw), vfz = -Math.cos(v.yaw);
    const vrx = Math.cos(v.yaw), vrz = -Math.sin(v.yaw);
    const desired = new THREE.Vector3(
      v.pos.x + vfx * fwdOff + vrx * sideOff,
      v.pos.y + eyeH,
      v.pos.z + vfz * fwdOff + vrz * sideOff
    );
    camera.position.lerp(desired, Math.min(1, dt * 18));
    const freeOffset = THREE.MathUtils.clamp(player.freeLookYawOffset, -1.25, 1.25);
    camera.rotation.set(
      THREE.MathUtils.clamp((v.pitch || 0) * 0.65 + player.pitch * 0.45, -0.75, 0.75),
      v.yaw + freeOffset,
      -(v.roll || 0) * 0.55,
      'YXZ'
    );
    return;
  }

  const eyeH = player.downed ? 0.55 : player.slideTimer > 0 ? 0.85 : player.crouch ? 1.15 : 1.62;
  const rx = Math.cos(lookYaw), rz = -Math.sin(lookYaw);
  const landEyeDip = (playerAvatar.impulseSim?.landOffset || 0) * 0.55;

  // Anti-Wall-Peek Lean Raycast Clamp (ZERO camera clipping through walls when leaning Q/E/Z!)
  let safeLeanOff = player.lean * 0.42;
  if (Math.abs(safeLeanOff) > 0.01) {
    const sign = Math.sign(safeLeanOff);
    _camOrigin.set(player.pos.x, player.pos.y + eyeH - landEyeDip, player.pos.z);
    _camDir.set(rx * sign, 0, rz * sign);
    const leanHit = world.collider.raycastWorld(_camOrigin, _camDir, Math.abs(safeLeanOff) + 0.22, _camHit);
    if (leanHit) {
      safeLeanOff = sign * Math.max(0, leanHit.distance - 0.22);
    }
  }
  const leanOff = safeLeanOff;

  if (player.firstPerson || player.ads) {
    camera.position.set(
      player.pos.x + rx * leanOff,
      player.pos.y + eyeH - landEyeDip,
      player.pos.z + rz * leanOff
    );
    camera.rotation.set(
      THREE.MathUtils.clamp(player.pitch + player.hitPunchPitch, -1.44, 1.44),
      lookYaw,
      -player.lean * 0.12 + player.hitPunchRoll,
      'YXZ'
    );
  } else {
    const shoulder = orbitOverride ? 0.0 : ((player.lean === -1 ? -0.58 : 0.58) + leanOff * 0.5);
    const armDist = player.qaCamDist > 0 ? player.qaCamDist : (player.parachute ? 6.5 : 3.05);
    _camOrigin.set(player.pos.x + rx * shoulder, player.pos.y + (orbitOverride ? 1.25 : eyeH + 0.12), player.pos.z + rz * shoulder);
    const cp = Math.cos(player.pitch), sp = Math.sin(player.pitch);
    _camDir.set(Math.sin(lookYaw) * cp, -sp, Math.cos(lookYaw) * cp).normalize();
    const hit = world.collider.raycastWorld(_camOrigin, _camDir, armDist, _camHit);
    const safeDist = hit ? Math.max(0.45, hit.distance - 0.25) : armDist;
    camera.position.copy(_camOrigin).addScaledVector(_camDir, safeDist);
    camera.rotation.set(player.pitch, lookYaw, 0, 'YXZ');
  }
}

function updateBodyPartDoll() {
  const map = {
    partHead: player.parts.head,
    partChest: player.parts.chest,
    partArmL: player.parts.armL,
    partArmR: player.parts.armR,
    partLegL: player.parts.legL,
    partLegR: player.parts.legR,
  };
  for (const [id, val] of Object.entries(map)) {
    const el = $(id);
    if (!el) continue;
    el.classList.toggle('warn', val < 70 && val >= 35);
    el.classList.toggle('crit', val < 35);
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
  updateBodyPartDoll();

  $('hudStance').textContent = player.vehicle
    ? `驾驶 · ${player.vehicle.spec.name}`
    : `${player.downed ? '重伤' : player.swimming ? '游泳' : player.slideTimer > 0 ? '滑铲' : player.parachute ? '伞降' : player.crouch ? '下蹲' : (keys.has('ShiftLeft') || keys.has('ShiftRight')) ? '静步' : player.inWater ? '涉水' : '站立'}`;

  const th = weapons.activeThrowable;
  $('hudThrow').textContent = `${th.name.slice(0, 2)}×${weapons.throwableCounts[th.id]} · 药×${weapons.medkits}`;

  const op = DREAMCORE_OPERATORS[player.operatorId];
  $('hudOperatorName').textContent = op.shortName;
  $('hudSkillStatus').innerHTML = player.skillCd > 0
    ? `<span class="skill-cd">${player.skillCd.toFixed(0)}s 充能</span>`
    : `<span class="skill-key">X</span> ${op.skillName.slice(0, 4)}就绪`;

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
    $('hudWeaponMeta').textContent = `${def.caliber} · ${weapons.reloading ? '换弹中…' : st.auto ? '全自动' : '单发'} · Q切枪 · Shift静步 · F检视`;
    $('hudAmmo').innerHTML = `${st.ammo} <span>/ ${st.reserve}</span>`;
    document.querySelectorAll('[data-slot]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.slot) === def.slot);
    });
    $('btnLaser').classList.toggle('active', weapons.laserEnabled);
  }

  // Mode header stats + Havoc Sector Bar + Hazard Extraction Banner
  $('havocBar').hidden = director.mode !== 'havoc';
  if (director.mode === 'hazard') {
    const leftBoxes = director.lootBoxes.filter((b) => !b.opened).length;
    $('hudModeStats').textContent = `烽火地带 · 资产 ₩${director.bagValue.toLocaleString()} · 物资箱 ${leftBoxes} · 淘汰 ${player.kills}`;
    if (director.extractActiveZone && !director.hazardExtracted) {
      const rem = Math.max(0, 10 - director.extractProgress);
      $('extractBanner').textContent = `绿烟撤离中（${director.extractActiveZone.label}）… ${rem.toFixed(1)}s`;
      $('extractBanner').hidden = false;
    } else {
      $('extractBanner').hidden = true;
    }
  } else if (director.mode === 'havoc') {
    $('extractBanner').hidden = true;
    $('hudModeStats').textContent = `全面战场 1.4km · 淘汰 ${player.kills}`;
    $('havocAlphaTkt').textContent = String(director.alphaTickets);
    $('havocBravoTkt').textContent = String(director.bravoTickets);
    for (const sec of director.sectors) {
      const pip = document.querySelector(`[data-sec="${sec.code}"]`);
      if (pip) {
        pip.classList.toggle('alpha', sec.owner === 'alpha');
        pip.classList.toggle('bravo', sec.owner === 'bravo');
      }
    }
  } else if (director.mode === 'pubg') {
    $('extractBanner').hidden = true;
    const alive = director.bots.filter((b) => b.alive).length + (player.alive ? 1 : 0);
    $('hudModeStats').textContent = `PUBG 缩圈第${director.zonePhase}阶 · 存活 ${alive} · 淘汰 ${player.kills}`;
  } else if (director.mode === 'pve') {
    $('extractBanner').hidden = true;
    const synths = director.bots.filter((b) => b.alive && b.team === 'synth').length + director.pveRemaining;
    $('hudModeStats').textContent = `梦核狂潮 第${director.pveWave}波 · 残余 ${synths} · 淘汰 ${player.kills}`;
  } else {
    $('extractBanner').hidden = true;
    $('hudModeStats').textContent = `全图沙盒 · 淘汰 ${player.kills} · 穿环 ${director.ringsCleared}/${director.stuntRings.length}`;
  }
  $('hudWanted').textContent = director.wantedLevel > 0 ? '★'.repeat(director.wantedLevel) : '';

  // Contextual Interact Prompt
  const nearLoot = !player.vehicle && director.mode === 'hazard' ? director.findNearestLootBox(player.pos, 4.8) : null;
  const nearVeh = !player.vehicle ? vehicles.findNearest(player.pos, 7.5) : null;
  if (nearLoot && !activeLootBox && !uiPaused) {
    $('interactPrompt').textContent = `按 F 搜索：${nearLoot.label}`;
    $('interactPrompt').hidden = false;
  } else if (nearVeh && !uiPaused) {
    $('interactPrompt').textContent = `按 F 驾驶：${nearVeh.spec.name}`;
    $('interactPrompt').hidden = false;
  } else {
    $('interactPrompt').hidden = true;
  }

  // Minimap radar shift
  const sx = player.pos.x + ORIGIN_X;
  const sy = player.pos.z + ORIGIN_Y;
  const ux = THREE.MathUtils.clamp(0.5 + (sx - 150) / 375, 0.05, 0.95);
  const uy = THREE.MathUtils.clamp(0.5 + (sy - 218) / 468.75, 0.05, 0.95);
  $('radarImg').style.transform = `translate(${(-ux * 100).toFixed(2)}%, ${(-uy * 100).toFixed(2)}%)`;
  $('radarPlayer').style.transform = `translate(-50%, -50%) rotate(${((-player.yaw * 180) / Math.PI).toFixed(1)}deg)`;

  drawCompass();
  if (!$('mapModal').hidden) drawFullMapCanvas();
  if (scoreboardHeld || scoreboardPinned) renderScoreboard();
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
    updateGrenadeArcPreview();

    const actors = director.getCombatActors(player, net.getRemoteActors());
    const spd = Math.hypot(player.vel.x, player.vel.z);
    weapons.updateViewModel(dt, player.firstPerson || player.ads, player.ads, spd > 0.3, spd, !!player.vehicle, {
      usePip: pipActiveThisFrame,
      pipTexture: pipTarget.texture,
      zoomStage: weapons.activeId === 'awm' ? Math.max(1, player.awpZoomStage) : 1,
      breathHold: player.breathHold,
    });

    // Dynamic 3-Zone Architectural Acoustic Reverb Switching (Outdoor / Classroom Corridor / Gym & Hall!)
    const inZone = isInsideOpenZone(player.pos.x, player.pos.y, player.pos.z);
    const areaNow = inZone ? campusAreaName(player.pos.x, player.pos.y, player.pos.z) : '';
    const nextAcoustic = !inZone ? 'outdoor' : /体育馆|大厅|挑空|食堂/.test(areaNow) ? 'hall' : 'corridor';
    audio.setAcousticZone(nextAcoustic);
    weapons.update(
      dt,
      actors,
      (ev) => {
        if (ev.target.id === 'local') {
          applyPlayerDamage(ev.rawDamage, ev.attackerId, ev.point, ev.zone, ev.bodyPart, ev.dir);
        } else if (ev.target.avatar && ev.target.id.startsWith('bot_')) {
          const res = director.damageBot(ev.target, ev.rawDamage, ev.zone, ev.attackerId, (bot, killerId, head) => {
            if (killerId === 'local') {
              player.kills++;
              director.triggerWanted(1, player.pos);
              audio.playHitConfirm(head, true);
              if (player.operatorId.startsWith('xiaoyizi')) {
                triggerLocalVoice(head ? 'headshot' : 'kill', { cooldownMs: 2500 });
              }
            }
            addKillfeed(`${killerId === 'local' ? player.name : killerId} ${head ? '[爆头解构]' : '[梦核解构]'} ${bot.name}`);
          }, ev.dir, ev.bodyPart);
          if (ev.attackerId === 'local') {
            triggerHitMarker(ev.zone === 'head');
            if (!res.eliminated) audio.playHitConfirm(ev.zone === 'head', false);
          }
        } else if (ev.attackerId === 'local') {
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
            if (a.id === 'local') applyPlayerDamage(dmg * 0.5, '脉冲手雷', grenade.pos, 'torso');
            else if (a.id.startsWith('bot_')) {
              director.damageBot(a, dmg, 'torso', grenade.ownerId, (bot, killerId) => {
                if (killerId === 'local') player.kills++;
                addKillfeed(`${player.name} [脉冲爆破] ${bot.name}`);
              });
            }
          }
        }
      },
      vehicles,
      (vEv) => {
        if (vEv.attackerId === 'local') {
          triggerHitMarker(false);
          audio.playHitConfirm(false, false);
        }
      }
    );

    director.update(dt, player, net.getRemoteActors(), {
      onNotice: showNotice,
      onZoneDamage: (d) => applyPlayerDamage(d, '电磁演训圈', player.pos, 'torso'),
      onAirdropLoot: () => { player.armor = 100; showNotice('空投箱已搜刮：全弹药 + 三级护甲满充！'); },
      onPlayerDamaged: (d, name, pos, z) => applyPlayerDamage(d, name, pos, z),
      onSquadRevive: (mate) => {
        player.downed = false;
        player.hp = 75;
        for (const k of Object.keys(player.parts)) player.parts[k] = 100;
        showNotice(`${mate} 已完成战术数字复苏救援！`);
      },
      onBotEliminated: (bot, killer) => addKillfeed(`${killer} [梦核解构] ${bot.name}`),
      onBotVoice: (bot, dist) => {
        audio.playVoice('taunt', {
          distance: dist,
          remote: true,
          cooldownMs: 7500,
          speakerName: `${bot.name} · 无线电`,
          onSubtitle: showVoiceSubtitle,
        });
      },
      onVictory: (msg) => showNotice(msg, 6500),
    });

    net.update(dt, {
      x: player.pos.x, y: player.pos.y, z: player.pos.z,
      yaw: player.yaw, pitch: player.pitch,
      speed: spd,
      crouch: player.crouch, lean: player.lean, parachute: player.parachute,
      weaponId: weapons.activeId, operatorId: player.operatorId,
      vehicleId: player.vehicle?.id || null,
      hp: player.hp, alive: player.alive, mode: director.mode,
    });
  }

  vfx.update(dt, world.collider, audio);
  if (hitMarkerTimer > 0) {
    hitMarkerTimer -= dt;
    if (hitMarkerTimer <= 0) $('hitMarker').classList.remove('show');
  }
  if (player.damageFlash > 0) {
    player.damageFlash = Math.max(0, player.damageFlash - dt * 2.8);
  }

  atmosphere.update(camera.position, dt, false);
  world.update(camera, now, dt, governor);

  if (postPipeline) {
    const preset = atmosphere.currentPreset;
    postPipeline.uniforms.uDamageFlash.value = player.damageFlash;
    postPipeline.uniforms.uDreamcore.value = preset.dreamcore ?? 0.72;
    postPipeline.uniforms.uWetness.value = preset.wetness ?? 0.55;
    postPipeline.uniforms.uSonarRadius.value = player.sonarRadius;
    postPipeline.uniforms.uTime.value = now * 0.001;
    atmosphere.updateSunScreenUniform(camera, postPipeline.uniforms.uSunScreenPos.value);
  }

  // True Picture-in-Picture Dual-Render Optical Scope Pass (renders crisp zoomed scene into eyepiece lens texture!)
  if (pipActiveThisFrame && weapons?.viewMesh?.userData?.pipSpec) {
    const pSpec = weapons.viewMesh.userData.pipSpec;
    const targetPipFov = weapons.activeId === 'awm' && player.awpZoomStage === 2 ? pSpec.fov2 : pSpec.fov1;
    if (Math.abs(pipCam.fov - targetPipFov) > 0.05) {
      pipCam.fov = targetPipFov;
      pipCam.updateProjectionMatrix();
    }
    camera.updateMatrixWorld(true);
    pipCam.position.copy(camera.position);
    pipCam.quaternion.copy(camera.quaternion);
    const prevVis = weapons.viewModelPivot.visible;
    weapons.viewModelPivot.visible = false;
    renderer.setRenderTarget(pipTarget);
    renderer.render(scene, pipCam);
    renderer.setRenderTarget(null);
    weapons.viewModelPivot.visible = prevVis;
  }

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
  if (hudAcc >= 0.08) {
    hudAcc = 0;
    updateHUD(stats);
  }
}

// =========================================================================
// 8. Boot Sequence + Shader Pre-Warm + Deterministic V2.0 QA Hook
// =========================================================================
async function boot() {
  const bar = $('splashBar');
  const msg = $('splashMsg');

  await Promise.all([
    world.load((pct, text) => {
      bar.style.width = `${pct}%`;
      msg.textContent = text;
    }),
    preloadCharacterModels('/assets'),
    preloadWeaponModels('/assets'),
    audio.preloadVoices('/assets/voices'),
  ]);
  playerAvatar.upgradeToSkinnedIfReady();
  playerAvatar.setWeapon('qbz191');

  weapons = new WeaponSystem(scene, camera, world.collider, vfx, audio, world.pond);
  vehicles = new VehicleSystem(scene, world.collider, world.pond, vfx);
  vehicles.attachCockpitToCamera(camera);
  vehicles.spawnDefaults();

  director = new BotAndHordeDirector(scene, world.collider, weapons, vfx, audio);
  const initBots = params.has('bots') ? Number(params.get('bots')) : 14;
  $('optBots').value = String(initBots);
  $('optOperator').value = player.operatorId;
  document.querySelectorAll('[data-mode]').forEach((b) => {
    b.classList.toggle('selected', b.dataset.mode === selectedMode);
  });
  director.configureMode(selectedMode, initBots, 'standard', player.pos);

  net = new MultiplayerClient(scene, {
    onStatus: (s) => { $('hudNet').textContent = s; },
    onRosterChange: (count) => { $('hudNet').textContent = `房间 ${net.roomId} · ${count}人在线`; },
    onRemoteFire: (m) => {
      const orig = new THREE.Vector3(m.origin.x, m.origin.y, m.origin.z);
      weapons.spawnExternalShot(
        m.id, 'alpha', m.weaponId, orig,
        new THREE.Vector3(m.dir.x, m.dir.y, m.dir.z),
        camera.position
      );
      director.emitSound(orig, 'fire');
    },
    onLocalHit: (m) => applyPlayerDamage(m.damage, m.attackerName || '联机干员', player.pos, m.zone),
    onRemoteVoice: (m) => {
      const dist = m.pos ? player.pos.distanceTo(new THREE.Vector3(m.pos.x, m.pos.y, m.pos.z)) : 12;
      audio.playVoice(m.clipId || 'taunt', {
        distance: dist,
        remote: true,
        force: true,
        speakerName: `${m.name || '联机队友'} · CH-013`,
        onSubtitle: showVoiceSubtitle,
      });
    },
    onNotice: showNotice,
  });
  const room = params.get('room') || 'sdz-main';
  $('optRoom').value = room;
  net.connect(room, player.name);

  teleportToStop(0);

  // Delta UE5-Style Shader Pre-Warm (eliminates first-frame compile hitch!)
  try { renderer.compile(scene, camera); } catch {}

  $('splash').classList.add('hidden');
  setTimeout(() => { $('splash').style.display = 'none'; }, 400);

  // Expose deterministic QA & visual inspection API (SDZGTA V3.3)
  window.__SDZGTA__ = {
    version: '3.3.0',
    setSplashVisible: (flag) => {
      const sp = $('splash');
      if (!sp) return;
      if (flag) {
        sp.style.display = 'flex';
        sp.classList.remove('hidden');
        $('splashBar').style.width = '78%';
      } else {
        sp.classList.add('hidden');
        sp.style.display = 'none';
      }
    },
    toggleModal: (id) => toggleModal(id),
    gpuRenderer,
    isSoftwareGpu,
    isMobile,
    ready: true,
    waitInteriors: () => world.interiorsReady,
    getLoadedCharacterKeys: () => getLoadedCharacterKeys(),
    triggerVoice: (categoryOrId = 'taunt', opts = { force: true }) => {
      audio.unlock();
      const clip = triggerLocalVoice(categoryOrId, { force: true, ...opts });
      // Also animate nearest held Xiaoyizi bot mouth in sync during close-up QA inspection!
      const nearBot = director.bots.find((b) => b.alive && b.qaHold) || director.bots.find((b) => b.alive && b.pos.distanceTo(player.pos) < 8);
      if (nearBot && clip) nearBot.talkTimer = Math.max(2.4, clip.durationSec || 2.8);
      return clip;
    },
    setBotFacial: (opts = null) => {
      const bot = director.bots.find((b) => b.alive && b.qaHold) || director.bots.find((b) => b.alive && b.pos.distanceTo(player.pos) < 8) || director.bots[0];
      if (!bot) return null;
      bot.avatar.setFacialPreview(opts);
      bot.avatar.updateAnimation(0.016, { speed: 0, crouch: bot.crouch, pitch: 0, collider: world.collider, nearCamera: true, voiceLevel: opts?.talk ?? 0 });
      return bot.avatar.getRigDiagnostics();
    },
    setScoreboard: (flag) => {
      scoreboardPinned = !!flag;
      renderScoreboard();
      return scoreboardPinned;
    },
    setGrenadePreview: (flag) => {
      grenadePreviewPinned = !!flag;
      updateGrenadeArcPreview();
      return grenadePreviewPinned;
    },
    getVoiceDiagnostics: () => {
      const nearBot = director.bots.find((b) => b.alive && b.qaHold) || director.bots.find((b) => b.alive && b.pos.distanceTo(player.pos) < 12) || director.bots[0];
      return {
        ...audio.getAcousticDiagnostics(),
        subtitleVisible: !$('voiceSubtitle').hidden,
        subtitleText: lastVoiceSubtitle,
        playerMorphs: playerAvatar.getRigDiagnostics(),
        nearestBotMorphs: nearBot ? nearBot.avatar.getRigDiagnostics() : null,
      };
    },
    setReloadPreview: (prog) => {
      weapons.setReloadPreviewProgress(prog);
      weapons.updateViewModel(0.016, true, false, false, 0, false, { usePip: false });
    },
    setBoltPreview: (prog) => {
      weapons.setBoltActionPreview(prog);
      weapons.updateViewModel(0.016, true, false, false, 0, false, { usePip: false });
    },
    setPipScope: (weaponId = 'awm', stage = 1) => {
      if (weaponId) { weapons.equip(weaponId); playerAvatar.setWeapon(weaponId); }
      player.awpZoomStage = weaponId === 'awm' ? stage : 0;
      player.ads = stage > 0;
      weapons.adsBlend = stage > 0 ? 1.0 : 0.0;
    },
    getPhysicsDiagnostics: () => ({
      ceilingAtPlayer: world.collider.ceilingAt(player.pos.x, player.pos.z, player.pos.y),
      canStandUp: world.collider.canStandUp(player.pos.x, player.pos.y, player.pos.z),
      surface: player.surface,
      inWater: player.inWater,
      swimming: player.swimming,
      acousticZone: audio.acousticZone,
      shellsCount: vfx.shellItems.length,
      decalsCount: vfx.decalItems.length,
      rangefinderDist: +(weapons.rangefinderDist || 0).toFixed(2),
      pipActive: pipActiveThisFrame,
      wallSlideCount: vehicles.wallSlideCount,
      airCollisionCount: vehicles.airCollisionCount,
      knockbackCount: vehicles.knockbackCount,
      vehicleBulletHits: vehicles.vehicleBulletHits,
      lastVehicleExitSide,
      cockpitMode: vehicles.cockpit?.activeMode || null,
      cockpitVisible: Boolean(vehicles.cockpit?.root?.visible),
    }),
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
    setWorldPose: (wx, wy, wz, yaw = 0, pitch = 0) => {
      if (player.vehicle) exitVehicle(false);
      player.pos.set(wx, wy, wz);
      player.yaw = yaw;
      player.pitch = pitch;
      player.vel.set(0, 0, 0);
      player.grounded = true;
      player.parachute = false;
      $('noticeToast').hidden = true;
      atmosphere.update(player.pos, 0, true);
    },
    setView: ({ firstPerson, _internalDebug3P, ads, weaponId, orbitYaw, camDist, crouch } = {}) => {
      if (weaponId) { weapons.equip(weaponId); playerAvatar.setWeapon(weaponId); }
      // Unified First-Person enforced! Only explicit internal debug flag can override for QA.
      if (_internalDebug3P && typeof firstPerson === 'boolean') player.firstPerson = firstPerson;
      else player.firstPerson = true;
      if (typeof ads === 'boolean') player.ads = ads;
      if (typeof orbitYaw === 'number') player.qaOrbitYaw = orbitYaw;
      if (typeof camDist === 'number') player.qaCamDist = camDist;
      if (typeof crouch === 'boolean') {
        player.toggleCrouch = crouch;
        player.crouch = crouch;
      }
    },
    placeBotInFront: (dist = 1.85, crouch = false, weaponId = 'qbz191', operatorId = 'student') => {
      const bot = director.bots.find((b) => b.alive && b.team !== 'synth') || director.bots[0];
      if (!bot) return null;
      const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
      const tx = player.pos.x + fx * dist;
      const tz = player.pos.z + fz * dist;
      const grounded = world.collider.spawn(tx, tz, player.pos.y + 0.5);
      bot.pos.copy(grounded);
      bot.yaw = player.yaw + Math.PI; // face directly toward our 1P camera!
      bot.crouch = !!crouch;
      bot.alive = true;
      bot.qaHold = true;
      bot.avatar.resetCollapse?.();
      bot.avatar.setOperator(operatorId);
      if (weaponId) { bot.weaponId = weaponId; bot.avatar.setWeapon(weaponId); }
      bot.avatar.root.visible = true;
      bot.avatar.root.position.copy(bot.pos);
      bot.avatar.root.rotation.y = bot.yaw;
      bot.avatar.updateAnimation(0.016, { speed: 0, crouch: bot.crouch, pitch: 0, collider: world.collider, nearCamera: true });
      return bot.id;
    },
    testBotImpulse: (bodyPart = 'armL') => {
      const bot = director.bots.find((b) => b.alive && b.pos.distanceTo(player.pos) < 8) || director.bots[0];
      if (!bot) return false;
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      bot.avatar.applyHitImpulse(bodyPart, dir, bot.yaw, 1.8);
      bot.avatar.updateAnimation(0.04, { speed: 0, crouch: bot.crouch, pitch: 0, collider: world.collider, nearCamera: true });
      return true;
    },
    getRigDiagnostics: () => {
      let nearestBot = null, bestD = 1e9;
      for (const b of director.bots) {
        if (!b.alive) continue;
        const d = b.pos.distanceTo(player.pos);
        if (d < bestD) { bestD = d; nearestBot = b; }
      }
      return {
        player: playerAvatar.getRigDiagnostics(),
        nearestBot: nearestBot ? { id: nearestBot.id, dist: +bestD.toFixed(2), ...nearestBot.avatar.getRigDiagnostics() } : null,
      };
    },
    setOperator: (opId) => setOperator(opId),
    triggerSkill: () => { player.skillCd = 0; return triggerOperatorSkill(); },
    triggerInspect: () => triggerWeaponInspect(),
    toggleLaser: () => weapons.toggleLaser(),
    openNearestLoot: () => {
      const box = director.findNearestLootBox(player.pos, 40) || director.lootBoxes[0];
      if (!box) return false;
      activeLootBox = box;
      renderLootDrawer();
      return true;
    },
    takeAllLoot: () => {
      if (!activeLootBox) return { gained: 0, count: 0 };
      const r = director.takeAllFromBox(activeLootBox);
      closeLootDrawer();
      return r;
    },
    setMode: (mode, botN = 14) => {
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
    toggleMap: (zoom = 'full') => { mapZoomMode = zoom; toggleModal('mapModal'); },
    closeModals: () => { closeAllModals(); closeLootDrawer(); },
    triggerDemoDeconstruct: () => {
      const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
      const p = player.pos.clone().addScaledVector(fwd, 5.5);
      vfx.spawnDigitalDeconstruct(p, 0x38e8ff);
      vfx.spawnExplosion(p, 4);
    },
    getMetrics: () => ({
      version: '3.3.0',
      firstPerson: player.firstPerson,
      weaponsGlbLoaded: isWeaponGlbLoaded(),
      loadedCharacters: getLoadedCharacterKeys(),
      voicesLoaded: audio.voiceClipsById.size,
      pipActive: pipActiveThisFrame,
      acousticZone: audio.acousticZone,
      cockpitMode: vehicles.cockpit?.activeMode || null,
      playerSkinned: !!playerAvatar?.isSkinned,
      rigBones: playerAvatar?._boneCount || 0,
      botsSkinned: director.bots.filter((b) => b.avatar?.isSkinned).length,
      gpuRenderer,
      fps: governor.fps,
      emaMs: Number(governor.emaMs.toFixed(2)),
      dpr: governor.scale,
      drawCalls: lastWorldStats.calls,
      triangles: lastWorldStats.triangles,
      interiorsLoaded: world.interiorsLoaded,
      sectorsLoaded: world.stats.sectorsLoaded,
      interiorDrawCalls: world.stats.interiorDrawCalls,
      outerBuildings: world.stats.outerBuildings,
      portalCuts: world.stats.portalCuts,
      colliderFaces: world.collider.faceCount,
      mode: director.mode,
      weather: atmosphere.currentPreset.id,
      operatorId: player.operatorId,
      bagValue: director.bagValue,
      lootBoxesTotal: director.lootBoxes.length,
      extractionZones: director.extractionZones.length,
      havocSectors: director.sectors.map((s) => ({ code: s.code, owner: s.owner })),
      havocTickets: { alpha: director.alphaTickets, bravo: director.bravoTickets },
      pos: { x: +player.pos.x.toFixed(2), y: +player.pos.y.toFixed(2), z: +player.pos.z.toFixed(2) },
      sitePos: { x: +(player.pos.x + ORIGIN_X).toFixed(2), y: +(player.pos.z + ORIGIN_Y).toFixed(2), z: +player.pos.y.toFixed(2) },
      area: campusAreaName(player.pos.x, player.pos.y, player.pos.z),
      hp: player.hp,
      armor: player.armor,
      kills: player.kills,
      weapon: weapons.activeId,
      ammo: weapons.activeState.ammo,
      laserEnabled: weapons.laserEnabled,
      inspecting: weapons.inspectTimer > 0,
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
  console.error('[SDZGTA V2.0] Boot failed:', err);
  $('splashMsg').textContent = `启动失败：${err.message}`;
});
