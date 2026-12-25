import * as THREE from 'three';
import {
  ORIGIN_X, ORIGIN_Y, WATER_Y, SPACE_STATION_Y, TACTICAL_STOPS,
  siteToWorld, campusAreaName, LIAN_LAKE_BOUNDS, LIAN_HERON_ISLAND, POND_DRAGON_SHRINE, LIAN_DRAGON_SHRINE, CANAL_DRAGON_SHRINE,
  GRAND_CANAL_POLYLINE, JIUQU_CANAL_POLYLINE, JIANDU_RIVER_POLYLINE, XIANGCAO_RIVER_POLYLINE,
  isInsideOpenZone, isInWaterXZ, isInLianLakeXZ, isInGrandCanalXZ,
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
  navigator.serviceWorker.register('/sw.js?v=9.2.0').then((r) => r.update()).catch(() => {});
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
const camera = new THREE.PerspectiveCamera(74, window.innerWidth / Math.max(1, window.innerHeight), 0.022, 9600);
scene.add(camera);

// True Picture-in-Picture (PiP) Dual-Render Optical Scope Camera & RenderTarget (Tarkov / Delta Force style!)
const pipRes = isMobile ? 256 : 384;
const pipTarget = new THREE.WebGLRenderTarget(pipRes, pipRes, {
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
  type: THREE.UnsignedByteType,
  depthBuffer: true,
});
const pipCam = new THREE.PerspectiveCamera(18, 1.0, 0.25, 580);
const _pipFrustum = new THREE.Frustum();
const _pipProjMat = new THREE.Matrix4();
const _pipSphere = new THREE.Sphere();
const _pipHiddenBots = [];
const _pipHiddenPeers = [];
const _pipHiddenVehs = [];
const _pipHiddenLoots = [];
const _pipHiddenWorld = [];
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
// 2. Player State, Tiered Armor / Helmet System, Operator Avatar & Skills
// =========================================================================
const ARMOR_TIERS = {
  1: { name: 'Lv.1 执勤甲', maxArmor: 75, absorb: 0.55, maxHelmet: 60, headAbsorb: 0.45, color: '#9fb4c7' },
  2: { name: 'Lv.2 复合甲', maxArmor: 100, absorb: 0.70, maxHelmet: 85, headAbsorb: 0.58, color: '#e89c72' },
  3: { name: 'Lv.3 青花甲', maxArmor: 125, absorb: 0.78, maxHelmet: 105, headAbsorb: 0.68, color: '#64d2ff' },
  4: { name: 'Lv.4 金钟甲', maxArmor: 150, absorb: 0.85, maxHelmet: 130, headAbsorb: 0.76, color: '#f5c85c' },
};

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
  armorTier: 2,
  armor: 100,
  maxArmor: 100,
  helmetHp: 85,
  maxHelmet: 85,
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
  coyoteTimer: 0,
  jumpBufferTimer: 0,
  justJumpedTimer: 0,
  jumpCount: 0,
  eyeHeightSmooth: 1.62,
  parachute: false,
  fastRoping: false,
  fastRopeCombatWindow: 0,
  fastRopeDrops: 0,
  fallDamageCount: 0,
  vaultState: null,
  vaultCount: 0,
  mantleCount: 0,
  slideCancelCount: 0,
  glassVaultCount: 0,
  stepSmoothY: 0,
  gaitBobPhase: 0,
  foliageOverlap: 0,
  foliageRustleCd: 0,
  foliageTouches: 0,
  coverBraced: false,
  coverMode: 'none',
  coverPeekLift: 0,
  coverPeekSmooth: 0,
  _coverProbeAcc: 0,
  _vaultPromptAcc: 0,
  canVaultAhead: false,
  canMantleAhead: false,
  canWaterClimbAhead: false,
  waterClimbBlockSec: 0,
  _slideFxCd: 0,
  inWater: false,
  swimming: false,
  diving: false,
  underwaterFactor: 0,
  oxygen: 100,
  maxOxygen: 100,
  waterBreathingTimer: 0,
  dragonKingInvocations: 0,
  surface: 'stone',
  breathHold: false,
  ceilingHitCount: 0,
  vehicle: null,
  vehicleSeat: -1,
  transitRide: null,
  ziplineRide: null,
  ziplineRides: 0,
  ziplineSafeTimer: 0,
  autoPlatesUsed: 0,
  quickRallies: 0,
  kills: 0,
  killStreak: 0,
  killStreakTimer: 0,
  throwbacks: 0,
  shotsFired: 0,
  shotsHit: 0,
  headshotKills: 0,
  damageDealt: 0,
  weaponKills: {},
  wallbangKills: 0,
  fastRopeKills: 0,
  highlightsTriggered: 0,
  stepPhase: 0,
  lastStepHalf: 0,
  damageFlash: 0,
  stunFlashAlpha: 0,
  stunGhostAlpha: 0,
  skillCd: 0,
  sonarTimer: 0,
  sonarRadius: -1,
  shieldTimer: 0,
  assistMode: params.get('assist') !== '0',
  touchAutoFire: true,
  _autoFireAcc: 0,
  _autoHealCd: 0,
  _autoPlateCd: 0,
  _outOfCombatSec: 10,
  _stuckCheckAcc: 0,
  _stuckAnchor: siteToWorld(120.88, 393.1, 0.08),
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
let rmbDownAt = 0;
let adsWasOpenOnRmbDown = false;
let dragLook = null;
let uiPaused = false;
let selectedMode = params.get('mode') || 'hazard';
let noticeTimeout = 0;
let activeLootBox = null;
let mapZoomMode = 'city'; // 'city' (3.6km Danyang Phase 1) | 'full' (1.4km) | 'campus' (480m)
let voiceSubTimeout = 0;
let lastVoiceSubtitle = '';
let lastVehicleExitSide = 'none';
let scoreboardHeld = false;
let scoreboardPinned = false;
let grenadeAiming = false;
let grenadeThrowMode = 'high'; // 'high' (LMB 1.0) | 'mid' (LMB+RMB 0.76) | 'low' (RMB 0.52)
let grenadePreviewPinned = false;

const isLocalDriver = () => Boolean(player.vehicle && player.vehicleSeat === 0);
const isLocalPassenger = () => Boolean(player.vehicle && player.vehicleSeat > 0);
const getLocalTurret = () => (player.vehicle && player.vehicleSeat > 0 ? (vehicles?.getSeatTurret?.(player.vehicle, player.vehicleSeat) || null) : null);
const isLocalTurretGunner = () => Boolean(getLocalTurret());
const _localSeatPose = { hip: new THREE.Vector3(), eye: new THREE.Vector3(), quat: new THREE.Quaternion(), yaw: 0, pitch: 0, roll: 0, spec: null };
const _localTurretPose = { eye: new THREE.Vector3(), muzzle: new THREE.Vector3(), forward: new THREE.Vector3() };
let mapNavPickMode = false;

// V5.2 Single-Snapshot Retinal Afterimage Flashbang Offscreen Buffer (320x180, 0 FBO resize, 0 steady-state cost!)
const stunGhostCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
if (stunGhostCanvas) {
  stunGhostCanvas.width = 320;
  stunGhostCanvas.height = 180;
}
const stunGhostCtx = stunGhostCanvas ? stunGhostCanvas.getContext('2d') : null;

let pendingStunSnapshot = false;
let pendingHighlightSnapshot = false;

function captureStunAfterimage(flashAmt = 0.85) {
  player.stunFlashAlpha = Math.max(player.stunFlashAlpha, flashAmt);
  if (flashAmt >= 0.25) {
    pendingStunSnapshot = true;
    player.stunGhostAlpha = Math.max(player.stunGhostAlpha, Math.min(0.88, flashAmt * 0.94));
  }
}

// V5.3+V5.4 16:40 Darkroom 35mm Contact-Sheet Kill Highlight Snapshot & 4-Frame Match Album (0 extra WebGL DC, 0 FBO resize)
const highlightThumbCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
if (highlightThumbCanvas) {
  highlightThumbCanvas.width = 96;
  highlightThumbCanvas.height = 54;
}
const highlightThumbCtx = highlightThumbCanvas ? highlightThumbCanvas.getContext('2d') : null;
let activeHighlightStamp = null;
const highlightAlbum = [];
let highlightSeq = 0;

// V5.8 Persistent 013 Career Ledger (localStorage guarded against private/sandboxed browsers)
const CAREER_STORAGE_KEY = 'sdzgta_career_v58';
function loadCareerLedger() {
  const fallback = { extractions: 0, matchesWon: 0, totalLoot: 0, careerKills: 0, bestStreak: 0 };
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(CAREER_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      extractions: Math.max(0, Number(parsed?.extractions) || 0),
      matchesWon: Math.max(0, Number(parsed?.matchesWon) || 0),
      totalLoot: Math.max(0, Number(parsed?.totalLoot) || 0),
      careerKills: Math.max(0, Number(parsed?.careerKills) || 0),
      bestStreak: Math.max(0, Number(parsed?.bestStreak) || 0),
    };
  } catch {
    return fallback;
  }
}
const careerLedger = loadCareerLedger();
function saveCareerLedger() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(careerLedger));
    }
  } catch {}
}
function recordCareerVictory(mode, bagVal = 0) {
  careerLedger.matchesWon++;
  if (mode === 'hazard') {
    careerLedger.extractions++;
    careerLedger.totalLoot += Math.max(0, Math.round(bagVal || 0));
  }
  saveCareerLedger();
  return { ...careerLedger };
}

function getAfterActionTelemetry() {
  const shots = player.shotsFired || 0;
  const hits = player.shotsHit || 0;
  const accPct = shots > 0 ? Math.min(100, Math.round((hits / shots) * 100)) : 0;
  const hsPct = player.kills > 0 ? Math.min(100, Math.round(((player.headshotKills || 0) / player.kills) * 100)) : 0;
  const dmg = Math.round(player.damageDealt || 0);
  let bestWid = '';
  let bestCnt = 0;
  for (const [wid, cnt] of Object.entries(player.weaponKills || {})) {
    if (cnt > bestCnt) { bestCnt = cnt; bestWid = wid; }
  }
  const wNameMap = {
    qbz191: 'QBZ-191', akm: 'AKM', awm: 'AWM', s12k: 'S12K', mp5k: 'MP5K',
    qsz92: '92G 手枪', karambit: '爪刀', frag: '破片手雷', thermite: '铝热弹',
    turret_hmg: '车载重机枪', turret_minigun: '航炮加特林',
  };
  const sigWeapon = (bestWid && (wNameMap[bestWid] || weapons?.defs?.[bestWid]?.name || bestWid))
    || weapons?.activeDef?.name?.split('·')[0]?.trim()
    || 'QBZ-191';
  return {
    shots,
    hits,
    accPct,
    hsPct,
    dmg,
    sigWeapon,
    wallbang: player.wallbangKills || 0,
    fastRope: player.fastRopeKills || 0,
    throwbacks: player.throwbacks || 0,
  };
}

function renderDarkroomAlbumDOM() {
  const telEl = $('darkroomTelemetryLine');
  if (telEl) {
    const t = getAfterActionTelemetry();
    telEl.textContent = `命中率 ${t.accPct}%（${t.hits}/${t.shots}） · 爆头率 ${t.hsPct}% · 破甲伤害 ${t.dmg.toLocaleString()} · 王牌 ${t.sigWeapon} · 穿墙×${t.wallbang} 索降×${t.fastRope} 反投×${t.throwbacks} · 生涯撤离 ${careerLedger.extractions}（累计 ₩${careerLedger.totalLoot.toLocaleString()}）`;
  }
  const host = $('darkroomAlbumFrames');
  if (!host) return;
  host.innerHTML = '';
  const codes = ['013-A', '013-B', '013-C', '013-D'];
  for (let i = 0; i < 4; i++) {
    const entry = highlightAlbum[i] || null;
    const slot = document.createElement('div');
    slot.className = 'darkroom-frame';
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 72;
    const cctx = c.getContext('2d');
    if (entry?.thumbCanvas) {
      cctx.drawImage(entry.thumbCanvas, 0, 0, 128, 72);
    } else {
      cctx.fillStyle = '#15110e';
      cctx.fillRect(0, 0, 128, 72);
      cctx.strokeStyle = 'rgba(217, 181, 120, 0.24)';
      cctx.strokeRect(4, 4, 120, 64);
      cctx.fillStyle = 'rgba(216, 201, 180, 0.55)';
      cctx.font = '600 9px "Claude Sans", monospace';
      cctx.textAlign = 'center';
      cctx.textBaseline = 'middle';
      cctx.fillText('16:40 // 待显影底片', 64, 36);
    }
    const meta = document.createElement('div');
    meta.className = 'darkroom-meta';
    const ttl = document.createElement('span');
    ttl.textContent = entry ? entry.title : '空胶片格';
    const cd = document.createElement('span');
    cd.className = 'darkroom-code';
    cd.textContent = codes[i];
    meta.append(ttl, cd);

    const sub = document.createElement('div');
    sub.className = 'darkroom-sub';
    sub.textContent = entry ? `${entry.sub || entry.area}` : '爆头 / 反投 / 穿墙 / 断尾桨自动显影';
    slot.append(c, meta, sub);
    host.appendChild(slot);
  }
}

function buildContactSheetCanvas() {
  if (typeof document === 'undefined') return null;
  const out = document.createElement('canvas');
  out.width = 960;
  out.height = 392;
  const ctx = out.getContext('2d');
  // Zero-shadowBlur 16:40 darkroom contact sheet & ballistic dossier (960x392)
  ctx.fillStyle = '#16120f';
  ctx.fillRect(0, 0, 960, 392);
  ctx.fillStyle = '#b9935a';
  ctx.fillRect(0, 0, 960, 3);
  ctx.fillRect(0, 389, 960, 3);

  // Top & bottom 35mm film sprocket holes
  ctx.fillStyle = 'rgba(239, 230, 214, 0.30)';
  for (let x = 14; x < 946; x += 26) {
    ctx.fillRect(x, 10, 12, 7);
    ctx.fillRect(x, 375, 12, 7);
  }

  // Header editorial bar
  ctx.fillStyle = '#f8efe0';
  ctx.font = '700 22px "Claude Serif", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('省丹中 · SDZGTA V7.5 · 16:40 暗房结案战报底片', 24, 30);

  const opName = DREAMCORE_OPERATORS[player.operatorId]?.name || player.operatorId;
  const statsTxt = `干员 ${opName} · 淘汰 ${player.kills} · 资产 ₩${(director?.bagValue || 0).toLocaleString()} · 区域 ${campusAreaName(player.pos.x, player.pos.y, player.pos.z)} · 生涯撤离 ${careerLedger.extractions} 次`;
  ctx.fillStyle = '#d8c9b4';
  ctx.font = '500 13px "Claude Sans", sans-serif';
  ctx.fillText(statsTxt, 24, 62);

  // Vermilion square chop seal (零一三)
  ctx.fillStyle = '#c8462d';
  ctx.fillRect(884, 28, 50, 50);
  ctx.strokeStyle = '#f3e7d2';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(887, 31, 44, 44);
  ctx.fillStyle = '#f9f2e6';
  ctx.font = '700 15px "Claude Serif", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('零一三', 909, 54);

  // 4 Contact-Sheet Film Frames (216x122 each)
  const codes = ['013-A', '013-B', '013-C', '013-D'];
  for (let i = 0; i < 4; i++) {
    const entry = highlightAlbum[i] || null;
    const fx = 24 + i * 232;
    const fy = 98;
    const fw = 216;
    const fh = 122;
    ctx.fillStyle = '#0c0907';
    ctx.fillRect(fx, fy, fw, fh);
    if (entry?.thumbCanvas) {
      ctx.drawImage(entry.thumbCanvas, fx + 3, fy + 3, fw - 6, fh - 6);
    } else {
      ctx.fillStyle = '#1b1612';
      ctx.fillRect(fx + 3, fy + 3, fw - 6, fh - 6);
      ctx.fillStyle = 'rgba(216, 201, 180, 0.50)';
      ctx.font = '600 12px "Claude Sans", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('16:40 // 待显影底片', fx + fw * 0.5, fy + fh * 0.5);
    }
    ctx.strokeStyle = 'rgba(217, 181, 120, 0.85)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(fx, fy, fw, fh);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#f8efe0';
    ctx.font = '700 15px "Claude Serif", serif';
    ctx.fillText(entry ? entry.title : '空胶片格', fx + 2, fy + fh + 10);
    ctx.fillStyle = '#c8462d';
    ctx.font = '700 11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(codes[i], fx + fw - 2, fy + fh + 13);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#bfb09a';
    ctx.font = '500 11.5px "Claude Sans", sans-serif';
    ctx.fillText(String(entry ? (entry.sub || entry.area) : '演训待显影').slice(0, 22), fx + 2, fy + fh + 32);
    if (entry?.streakLabel) {
      ctx.fillStyle = '#f2c47e';
      ctx.font = '700 11px "Claude Sans", sans-serif';
      ctx.fillText(`✦ ${entry.streakLabel}`, fx + 2, fy + fh + 50);
    }
  }

  // V5.6 5-Column Ballistic After-Action Dossier Strip (y = 296..366, ZERO shadowBlur)
  const tel = getAfterActionTelemetry();
  ctx.fillStyle = 'rgba(217, 181, 120, 0.34)';
  ctx.fillRect(24, 294, 912, 1.5);
  const cols = [
    { label: '命中精度', val: `${tel.accPct}%`, sub: `${tel.hits} / ${tel.shots} 发命中` },
    { label: '爆头率', val: `${tel.hsPct}%`, sub: `${player.headshotKills || 0} / ${player.kills} 破颅` },
    { label: '累计破甲伤害', val: tel.dmg.toLocaleString(), sub: `均伤 ${player.kills > 0 ? Math.round(tel.dmg / player.kills) : 0}` },
    { label: '王牌主武', val: String(tel.sigWeapon).slice(0, 11), sub: `本局淘汰 ${player.kills}` },
    { label: '战术壮举', val: `穿墙${tel.wallbang} · 索降${tel.fastRope} · 反投${tel.throwbacks}`, sub: `显影胶片 ${highlightAlbum.length}/4 帧` },
  ];
  const colW = 912 / cols.length;
  for (let c = 0; c < cols.length; c++) {
    const cx0 = 24 + c * colW;
    if (c > 0) {
      ctx.fillStyle = 'rgba(217, 181, 120, 0.22)';
      ctx.fillRect(cx0 - 8, 304, 1, 56);
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#b9935a';
    ctx.font = '600 10.5px "Claude Sans", sans-serif';
    ctx.fillText(cols[c].label, cx0, 304);
    ctx.fillStyle = c === 4 ? '#f2c47e' : '#f8efe0';
    ctx.font = `700 ${c === 4 ? 14 : 18}px "Claude Serif", Georgia, serif`;
    ctx.fillText(cols[c].val, cx0, 322);
    ctx.fillStyle = '#bfb09a';
    ctx.font = '500 10.5px "Claude Sans", sans-serif';
    ctx.fillText(cols[c].sub, cx0, 347);
  }
  return out;
}

function exportContactSheetPng(triggerDownload = true) {
  const sheet = buildContactSheetCanvas();
  if (!sheet) return null;
  const dataUrl = sheet.toDataURL('image/png');
  if (triggerDownload && typeof document !== 'undefined') {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `sdzgta_013_contact_sheet_${Date.now().toString(36)}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showNotice(`已冲洗 16:40 暗房战报底片 PNG（收录 ${highlightAlbum.length}/4 帧）`, 2400);
  }
  return { width: sheet.width, height: sheet.height, frames: highlightAlbum.length, dataUrlPrefix: dataUrl.slice(0, 32) };
}

function triggerHighlightStamp(title, sub = '', isSpecial = false, streakLabel = '') {
  pendingHighlightSnapshot = true;
  activeHighlightStamp = {
    title,
    sub,
    streakLabel,
    ttl: 2.55,
    maxTtl: 2.55,
    isSpecial: Boolean(isSpecial),
  };
  let thumb = null;
  if (typeof document !== 'undefined') {
    thumb = document.createElement('canvas');
    thumb.width = 128;
    thumb.height = 72;
  }
  highlightAlbum.push({
    id: ++highlightSeq,
    title,
    sub,
    streakLabel,
    area: campusAreaName(player.pos.x, player.pos.y, player.pos.z),
    thumbCanvas: thumb,
  });
  while (highlightAlbum.length > 4) highlightAlbum.shift();
  player.highlightsTriggered++;
  audio?.playHighlightChime?.(Math.max(1, player.killStreak || 1), Boolean(isSpecial));
}

function registerLocalHighlightKill(bot, opts = {}) {
  player.killStreak = player.killStreakTimer > 0 ? player.killStreak + 1 : 1;
  player.killStreakTimer = 7.5;
  careerLedger.careerKills++;
  if (player.killStreak > careerLedger.bestStreak) careerLedger.bestStreak = player.killStreak;
  saveCareerLedger();
  const streakNames = ['', '', '双连破敌', '三连席卷', '四连横扫', '五连绝尘'];
  const sLabel = player.killStreak >= 2 ? (streakNames[Math.min(5, player.killStreak)] || `${player.killStreak}连破敌`) : '';
  const victim = bot?.name || '目标';

  if (opts.isThrowback) {
    triggerHighlightStamp('以彼之道', `反投瞬爆 · ${victim}`, true, sLabel);
  } else if (player.fastRoping || player.fastRopeCombatWindow > 0) {
    triggerHighlightStamp('索降突入', `空降破敌 · ${victim}`, true, sLabel);
  } else if (opts.isWallbang) {
    triggerHighlightStamp('隔墙破敌', `穿体淘汰 · ${victim}`, true, sLabel);
  } else if (opts.isBackstab) {
    triggerHighlightStamp('青锋背刺', `爪刀一击 · ${victim}`, true, sLabel);
  } else if (opts.isCooked) {
    triggerHighlightStamp('凌空瞬爆', `温雷空爆 · ${victim}`, true, sLabel);
  } else if (opts.isTurret && player.killStreak >= 2) {
    triggerHighlightStamp('重机压制', `${sLabel} · ${victim}`, true, sLabel);
  } else if (opts.head) {
    triggerHighlightStamp('一击破颅', sLabel ? `${sLabel} · ${victim}` : `精准爆头 · ${victim}`, player.killStreak >= 2, sLabel);
  } else if (player.killStreak >= 2) {
    triggerHighlightStamp(sLabel, `连杀淘汰 · ${victim}`, player.killStreak >= 3, sLabel);
  }
}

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

// V5.5 Reusable 3D Helicopter Tactical Fast-Rope (0 DC when idle!)
const fastRopeMesh = new THREE.Mesh(
  new THREE.CylinderGeometry(0.042, 0.042, 1.0, 8),
  new THREE.MeshStandardMaterial({ color: 0xcab892, roughness: 0.92, metalness: 0.05 })
);
fastRopeMesh.frustumCulled = false;
fastRopeMesh.visible = false;
scene.add(fastRopeMesh);
let fastRopeFadeTimer = 0;

function deployFastRopeLine(x, z, topY, bottomY) {
  const h = Math.max(2.0, topY - bottomY);
  fastRopeMesh.position.set(x, bottomY + h * 0.5, z);
  fastRopeMesh.scale.set(1, h, 1);
  fastRopeMesh.visible = true;
  fastRopeFadeTimer = 0;
}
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
    net?.sendVoice?.(clip.id, opts.calloutLabel || '');
  }
  return clip;
}

// =========================================================================
// V3.4 Reactive Ink-Pulse, 360° Directional Cinnabar Hit Arcs,
// 8-Petal Sumi-e Radial Voice Wheel, Live Enter Chat & 3D Overhead Ribbons
// =========================================================================
let vitalsPulseTimer = 0;
function pulseVitalsInk(kind = 'hit') {
  const el = document.querySelector('.delta-vitals-wrap');
  if (!el) return;
  el.classList.remove('ink-hit-pulse', 'ink-morph-pulse');
  void el.offsetWidth;
  el.classList.add(kind === 'morph' ? 'ink-morph-pulse' : 'ink-hit-pulse');
  clearTimeout(vitalsPulseTimer);
  vitalsPulseTimer = setTimeout(() => {
    el.classList.remove('ink-hit-pulse', 'ink-morph-pulse');
  }, kind === 'morph' ? 300 : 240);
}

const inkFxCanvas = $('inkFxCanvas');
const inkFxCtx = inkFxCanvas ? inkFxCanvas.getContext('2d') : null;
const damageArcs = [];
const floatingHits = [];
const _inkTmpVec = new THREE.Vector3();
const _assistToBot = new THREE.Vector3();
const _assistTarget = new THREE.Vector3();
const _assistDir = new THREE.Vector3();
const _assistHit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, role: 'stone' };
const _wpProj = new THREE.Vector3();
const _wpForward = new THREE.Vector3();
const _wpToPos = new THREE.Vector3();
const _wpPos = new THREE.Vector3();
let inkCanvasDirty = true;

function spawnFloatingHit(worldPos, dmg, { head = false, hitArmor = false, armorBroken = false, eliminated = false } = {}) {
  if (!worldPos) return;
  const val = Math.max(1, Math.round(dmg || 0));
  const tier = head || eliminated ? 'head' : armorBroken ? 'break' : hitArmor ? 'armor' : 'body';
  const text = head ? `✦ ${val}` : armorBroken ? `破甲 ${val}` : eliminated ? `解构 ${val}` : String(val);
  floatingHits.push({
    worldPos: new THREE.Vector3(worldPos.x, worldPos.y + 0.16, worldPos.z),
    text,
    tier,
    life: head || armorBroken ? 0.72 : 0.56,
    maxLife: head || armorBroken ? 0.72 : 0.56,
    driftX: (Math.random() - 0.5) * 26,
  });
  if (floatingHits.length > 16) floatingHits.shift();
}

function addDirectionalDamageArc(fromPos, dealt = 22, fallbackAngle = null) {
  const worldPos = fromPos ? new THREE.Vector3(fromPos.x, fromPos.y, fromPos.z) : null;
  damageArcs.push({
    worldPos,
    fallbackAngle: fallbackAngle !== null ? fallbackAngle : (Math.random() - 0.5) * 1.6,
    intensity: THREE.MathUtils.clamp(dealt / 32, 0.55, 1.35),
    life: 1.45,
    maxLife: 1.45,
    seed: Math.random() * 100,
  });
  if (damageArcs.length > 8) damageArcs.shift();
}

function getPrimaryTacticalObjective() {
  if (!director) return null;
  const mode = director.mode;
  if (mode === 'hazard') {
    const steps = ['① 搜刮红箱', '② 破甲交锋', '③ 绿烟撤离'];
    // V7.6 Concealed 1:1 Realistic Loot: do NOT reveal long-range loot positions until <= 7.5m or Sonar active!
    const lootRevealDist = player.sonarTimer > 0 ? 140 : 7.5;
    const nearBox = director.findNearestLootBox(player.pos, lootRevealDist);
    const anyBoxLeft = director.lootBoxes.some((b) => !b.opened);
    let nearEz = null;
    let bestEzD = 1e9;
    if (director.extractionZones) {
      for (let i = 0; i < director.extractionZones.length; i++) {
        const ez = director.extractionZones[i];
        const d = player.pos.distanceTo(ez.pos);
        if (d < bestEzD) { bestEzD = d; nearEz = ez; }
      }
    }
    let nearHostile = null;
    let bestHostileD = 120;
    if (director.bots) {
      for (let i = 0; i < director.bots.length; i++) {
        const b = director.bots[i];
        if (!b.alive || b.team === player.team) continue;
        const d = player.pos.distanceTo(b.pos);
        if (d < bestHostileD) { bestHostileD = d; nearHostile = b; }
      }
    }
    if ((director.bagValue >= 80000 && (player.kills > 0 || director.bagValue >= 160000)) || !anyBoxLeft) {
      return {
        stepIdx: 2,
        steps,
        pos: nearEz ? nearEz.pos : null,
        shortLabel: nearEz ? `绿烟${nearEz.label.split(' · ')[0]}` : '绿烟撤离',
        color: '#73D2A2',
      };
    }
    if (director.bagValue >= 45000 && nearHostile) {
      return {
        stepIdx: 1,
        steps,
        pos: nearHostile.pos,
        shortLabel: '破甲交锋',
        color: '#E46A46',
      };
    }
    return {
      stepIdx: 0,
      steps,
      pos: nearBox ? nearBox.pos : null,
      shortLabel: nearBox ? nearBox.label : '搜寻隐秘物资 (X 声呐)',
      color: '#F4CD88',
    };
  }
  if (mode === 'havoc') {
    const steps = ['① 突击据点', '② 争夺五区', '③ 守点取胜'];
    let alphaOwned = 0;
    let targetSec = null;
    let bestD = 1e9;
    for (let i = 0; i < director.sectors.length; i++) {
      const s = director.sectors[i];
      if (s.owner === 'alpha') {
        alphaOwned++;
        continue;
      }
      const d = player.pos.distanceTo(s.pos);
      if (d < bestD) { bestD = d; targetSec = s; }
    }
    if (!targetSec && director.sectors.length) targetSec = director.sectors[0];
    return {
      stepIdx: alphaOwned >= 3 ? 2 : alphaOwned >= 1 ? 1 : 0,
      steps,
      pos: targetSec ? targetSec.pos : null,
      shortLabel: targetSec ? `夺取 ${targetSec.code} 区` : '稳守五区',
      color: '#7CE2EC',
    };
  }
  if (mode === 'pubg') {
    const steps = ['① 进安全区', '② 抢空投装', '③ 决胜缩圈'];
    const distCenter = Math.hypot(player.pos.x - director.zoneCenter.x, player.pos.z - director.zoneCenter.z);
    if (distCenter > director.zoneRadius * 0.86) {
      return { stepIdx: 0, steps, pos: director.zoneCenter, shortLabel: '安全区中心', color: '#7CE2EC' };
    }
    const drop = director.airdrops?.find((a) => !a.looted);
    if (drop) {
      return { stepIdx: 1, steps, pos: drop.pos, shortLabel: '超级空投', color: '#F4CD88' };
    }
    return { stepIdx: 2, steps, pos: director.zoneCenter, shortLabel: '决胜圈心', color: '#E46A46' };
  }
  if (mode === 'pve') {
    const steps = ['① 稳守阵地', '② 清除狂潮', '③ 推进波次'];
    let nearSynth = null;
    let bestD = 1e9;
    for (let i = 0; i < director.bots.length; i++) {
      const b = director.bots[i];
      if (!b.alive || b.team !== 'synth') continue;
      const d = player.pos.distanceTo(b.pos);
      if (d < bestD) { bestD = d; nearSynth = b; }
    }
    return {
      stepIdx: nearSynth ? 1 : 2,
      steps,
      pos: nearSynth ? nearSynth.pos : null,
      shortLabel: nearSynth ? '狂潮目标' : `备战第${director.pveWave}波`,
      color: '#E46A46',
    };
  }
  const steps = ['① 一键召车', '② 穿环特技', '③ 升空入轨'];
  const ring = director.stuntRings?.find((r) => !r.cleared);
  return {
    stepIdx: player.vehicle ? (player.pos.y > 45 ? 2 : 1) : 0,
    steps,
    pos: ring ? ring.pos : null,
    shortLabel: ring ? '穿环特技' : '全图自由探索',
    color: '#73D2A2',
  };
}

let _cachedObj = null;
let _cachedObjAt = 0;
function getCachedTacticalObjective(nowMs = performance.now()) {
  if (_cachedObj && nowMs - _cachedObjAt < 180) return _cachedObj;
  _cachedObjAt = nowMs;
  _cachedObj = getPrimaryTacticalObjective();
  return _cachedObj;
}

const _wpState = {
  primaryVis: false,
  primaryText: '',
  primaryColor: '',
  rideVis: false,
  rideText: '',
};

function updateTacticalWaypointsDOM(nowMs) {
  const elP = $('wpPrimary');
  const elR = $('wpRide');
  if (!elP || !elR) return;
  const hideAll = uiPaused || !player.alive || !director || (weapons && weapons.adsBlend >= 0.35);
  if (hideAll) {
    if (_wpState.primaryVis) { elP.hidden = true; _wpState.primaryVis = false; }
    if (_wpState.rideVis) { elR.hidden = true; _wpState.rideVis = false; }
    return;
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const padX = 72;
  const padTop = 114;
  const padBot = 248;
  camera.getWorldDirection(_wpForward);

  const placePin = (el, keyPrefix, worldPos, label, color, icon, allowOffscreen) => {
    if (!worldPos) {
      if (_wpState[keyPrefix + 'Vis']) { el.hidden = true; _wpState[keyPrefix + 'Vis'] = false; }
      return;
    }
    const dist = Math.round(player.pos.distanceTo(worldPos));
    if (dist < 3) {
      if (_wpState[keyPrefix + 'Vis']) { el.hidden = true; _wpState[keyPrefix + 'Vis'] = false; }
      return;
    }
    _wpPos.set(worldPos.x, (worldPos.y || 0) + 1.9, worldPos.z);
    _wpToPos.subVectors(_wpPos, camera.position);
    const inFront = _wpToPos.dot(_wpForward) > 0.06;
    if (!inFront && !allowOffscreen) {
      if (_wpState[keyPrefix + 'Vis']) { el.hidden = true; _wpState[keyPrefix + 'Vis'] = false; }
      return;
    }
    _wpProj.copy(_wpPos).project(camera);
    let rawX = (_wpProj.x * 0.5 + 0.5) * vw;
    let rawY = (-_wpProj.y * 0.5 + 0.5) * vh;
    if (!inFront) {
      const dx = rawX - vw * 0.5;
      rawX = vw * 0.5 - dx * 6;
      rawY = Math.max(padTop, vh - padBot);
    }
    const sx = THREE.MathUtils.clamp(rawX, padX, vw - padX);
    const sy = THREE.MathUtils.clamp(rawY, padTop, vh - padBot);
    const offScreen = !inFront || Math.abs(sx - rawX) > 2 || Math.abs(sy - rawY) > 2;
    const arrow = !offScreen ? '' : sx <= padX + 2 ? '◀ ' : sx >= vw - padX - 2 ? ' ▶' : sy <= padTop + 2 ? '▲ ' : ' ▼';
    const glyph = arrow.startsWith('◀') || arrow.startsWith('▲') ? `${arrow}${icon}` : `${icon}${arrow}`;
    const txt = `${glyph} ${label} · ${dist}m`;
    if (!_wpState[keyPrefix + 'Vis']) { el.hidden = false; _wpState[keyPrefix + 'Vis'] = true; }
    if (_wpState[keyPrefix + 'Text'] !== txt) {
      _wpState[keyPrefix + 'Text'] = txt;
      el.textContent = txt;
    }
    if (color && _wpState[keyPrefix + 'Color'] !== color) {
      _wpState[keyPrefix + 'Color'] = color;
      el.style.color = color;
    }
    el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
  };

  const obj = getCachedTacticalObjective(nowMs);
  placePin(elP, 'primary', obj?.pos, obj?.shortLabel || '', obj?.color || '#F4CD88', '◈', true);

  let ridePos = null;
  let rideLabel = '';
  let rideColor = '#D8BA88';
  let rideIcon = '◎';
  let rideOffscreen = false;
  if (director?.navWaypoint?.active) {
    ridePos = director.navWaypoint.pos;
    rideLabel = `导航 · ${director.navWaypoint.label}`;
    rideColor = '#FFD468';
    rideIcon = '✦';
    rideOffscreen = true;
  } else if (!player.vehicle && vehicles) {
    const nearVeh = vehicles.findNearest(player.pos, 36);
    if (nearVeh && player.pos.distanceTo(nearVeh.pos) > 5.2) {
      ridePos = nearVeh.pos;
      rideLabel = nearVeh.spec.name.split(' ')[0];
    }
  }
  placePin(elR, 'ride', ridePos, rideLabel, rideColor, rideIcon, rideOffscreen);
}

// Keep alias name for static verification & backwards-compatible modular structure
const drawTacticalWaypoints = updateTacticalWaypointsDOM;

function drawInkFxCanvas(dt) {
  if (!inkFxCanvas || !inkFxCtx) return;
  let hasSound = false;
  if (!uiPaused && director?.soundEvents?.length) {
    for (let si = 0; si < director.soundEvents.length; si++) {
      const se = director.soundEvents[si];
      if (!se || Number(se.life ?? se.ttl ?? 0) <= 0) continue;
      const sdx = se.x - player.pos.x;
      const sdz = se.z - player.pos.z;
      const sd2 = sdx * sdx + sdz * sdz;
      if (sd2 >= 4.0 && sd2 <= 140 * 140) {
        hasSound = true;
        break;
      }
    }
  }
  const hasDamage = damageArcs.length > 0;
  const hasHits = floatingHits.length > 0;
  const activeTurret = !uiPaused ? getLocalTurret() : null;
  const hasStunFlash = player.stunFlashAlpha > 0.005 || player.stunGhostAlpha > 0.005;
  let hasIncomingGrenade = false;
  if (!uiPaused && weapons?.grenades?.length) {
    for (let gi = 0; gi < weapons.grenades.length; gi++) {
      const g = weapons.grenades[gi];
      if (g && g.def?.id !== 'smoke' && g.fuse > 0.04 && g.pos.distanceToSquared(player.pos) <= 14 * 14) {
        hasIncomingGrenade = true;
        break;
      }
    }
  }
  const hasHighlightStamp = Boolean(activeHighlightStamp && activeHighlightStamp.ttl > 0);
  const hasFriendlyPeers = !uiPaused && Boolean(net && net.peers.size > 0);
  if (!hasSound && !hasDamage && !hasHits && !activeTurret && !hasStunFlash && !hasIncomingGrenade && !hasHighlightStamp && !hasFriendlyPeers) {
    if (inkCanvasDirty) {
      inkFxCtx.clearRect(0, 0, inkFxCanvas.width, inkFxCanvas.height);
      inkCanvasDirty = false;
    }
    return;
  }
  inkCanvasDirty = true;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  const w = Math.max(1, Math.floor(window.innerWidth * dpr));
  const h = Math.max(1, Math.floor(window.innerHeight * dpr));
  if (inkFxCanvas.width !== w || inkFxCanvas.height !== h) {
    inkFxCanvas.width = w;
    inkFxCanvas.height = h;
  }
  const ctx = inkFxCtx;
  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.5;
  const minDim = Math.min(w, h);
  const dmgR = minDim * 0.235;
  const sndR = minDim * 0.275;

  // 1. Subtle off-screen antique-gold acoustic gunfire wisps
  if (director?.soundEvents?.length && !uiPaused) {
    for (let i = 0; i < director.soundEvents.length; i++) {
      const se = director.soundEvents[i];
      const rem = Number(se?.life ?? se?.ttl ?? 0);
      if (!se || rem <= 0) continue;
      const dx = se.x - player.pos.x;
      const dz = se.z - player.pos.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < 4.0 || d2 > 140 * 140) continue;
      let rel = Math.atan2(dx, -dz) + player.yaw;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      if (Math.abs(rel) < 0.55) continue;
      const alpha = Math.min(0.62, rem * 0.36) * (se.kind === 'fire' ? 1.0 : 0.65);
      const a0 = rel - Math.PI * 0.5;
      const span = se.kind === 'fire' ? 0.24 : 0.14;
      ctx.save();
      ctx.lineCap = 'round';
      // Zero-shadowBlur soft halo under-stroke (eliminates per-frame CPU Gaussian blur stall!)
      ctx.strokeStyle = `rgba(242, 184, 108, ${(alpha * 0.24).toFixed(3)})`;
      ctx.lineWidth = (se.kind === 'fire' ? 8.5 : 5.5) * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, sndR, a0 - span * 0.85, a0 + span * 0.85);
      ctx.stroke();
      const segs = 10;
      for (let s = 0; s < segs; s++) {
        const u0 = s / segs, u1 = (s + 1) / segs, um = (u0 + u1) * 0.5;
        const taper = Math.sin(um * Math.PI);
        ctx.strokeStyle = se.kind === 'fire'
          ? `rgba(246, 198, 122, ${(alpha * taper).toFixed(3)})`
          : `rgba(232, 212, 176, ${(alpha * taper).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.0, (se.kind === 'fire' ? 4.0 : 2.4) * dpr * taper);
        ctx.beginPath();
        ctx.arc(cx, cy, sndR, a0 - span + u0 * span * 2, a0 - span + u1 * span * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 2. 360° Directional Cinnabar Flying-White Calligraphy Damage Arcs
  for (let i = damageArcs.length - 1; i >= 0; i--) {
    const arc = damageArcs[i];
    arc.life -= dt;
    if (arc.life <= 0) {
      damageArcs.splice(i, 1);
      continue;
    }
    const t = Math.max(0, arc.life / arc.maxLife);
    const alpha = Math.pow(t, 0.72);
    let rel = arc.fallbackAngle;
    if (arc.worldPos) {
      const dx = arc.worldPos.x - player.pos.x;
      const dz = arc.worldPos.z - player.pos.z;
      if (dx * dx + dz * dz > 0.25) {
        rel = Math.atan2(dx, -dz) + player.yaw;
      }
    }
    const centerAng = rel - Math.PI * 0.5;
    const halfSpan = (0.34 + 0.10 * arc.intensity) * (0.85 + 0.15 * t);

    ctx.save();
    // Zero-shadowBlur soft vermilion under-glow (GPU-fast layered ink instead of CPU blur!)
    ctx.lineCap = 'round';
    ctx.strokeStyle = `rgba(182, 34, 18, ${(alpha * 0.24).toFixed(3)})`;
    ctx.lineWidth = 18.0 * dpr * arc.intensity;
    ctx.beginPath();
    ctx.arc(cx, cy, dmgR, centerAng - halfSpan * 0.88, centerAng + halfSpan * 0.88);
    ctx.stroke();

    // 4 multi-bristle flying-white (飞白) strokes simulating dry vermilion calligraphy brush
    const bristles = [
      { rOff: 0, width: 10.5, col: [208, 56, 36], aMul: 0.92, spanMul: 1.0 },
      { rOff: -5.5, width: 4.0, col: [238, 118, 72], aMul: 0.78, spanMul: 0.88 },
      { rOff: 5.5, width: 3.4, col: [152, 28, 20], aMul: 0.72, spanMul: 0.82 },
      { rOff: -1.5, width: 2.2, col: [252, 224, 188], aMul: 0.45, spanMul: 0.52 },
    ];
    for (let b = 0; b < bristles.length; b++) {
      const br = bristles[b];
      const segs = 18;
      const sp = halfSpan * br.spanMul;
      for (let s = 0; s < segs; s++) {
        const u0 = s / segs;
        const u1 = (s + 1) / segs;
        const um = (u0 + u1) * 0.5;
        const taper = Math.pow(Math.sin(um * Math.PI), 0.78);
        // Subtle flying-white ink break at the tails
        if (b >= 1 && (um < 0.16 || um > 0.84) && ((s + Math.floor(arc.seed)) % 3 === 0)) continue;
        const aA = centerAng - sp + u0 * sp * 2;
        const aB = centerAng - sp + u1 * sp * 2;
        const rJitter = Math.sin(um * 19.0 + arc.seed + b * 2.1) * 2.2 * dpr;
        const rr = dmgR + br.rOff * dpr + rJitter;
        ctx.strokeStyle = `rgba(${br.col[0]}, ${br.col[1]}, ${br.col[2]}, ${(alpha * br.aMul * taper).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, br.width * dpr * arc.intensity * taper);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, rr, aA, aB);
        ctx.stroke();
      }
    }

    // Center directional arrowhead brush flick & 4 subtle ink splatter droplets
    const tipR = dmgR + 14 * dpr;
    ctx.fillStyle = `rgba(232, 78, 48, ${(alpha * 0.92).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(centerAng) * tipR, cy + Math.sin(centerAng) * tipR);
    ctx.lineTo(cx + Math.cos(centerAng - 0.05) * (dmgR + 2 * dpr), cy + Math.sin(centerAng - 0.05) * (dmgR + 2 * dpr));
    ctx.lineTo(cx + Math.cos(centerAng + 0.05) * (dmgR + 2 * dpr), cy + Math.sin(centerAng + 0.05) * (dmgR + 2 * dpr));
    ctx.closePath();
    ctx.fill();

    for (let k = 0; k < 4; k++) {
      const angD = centerAng + Math.sin(arc.seed * 1.7 + k * 2.3) * halfSpan * 0.95;
      const radD = dmgR + (10 + (k % 2 ? 12 : -14) + Math.cos(arc.seed + k) * 6) * dpr;
      const sz = (1.8 + (k % 3) * 1.1) * dpr * arc.intensity;
      ctx.fillStyle = `rgba(218, 66, 42, ${(alpha * 0.72).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angD) * radD, cy + Math.sin(angD) * radD, sz, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 3. V3.7 Card-Free World-Projected Claude-Serif Ink Damage Callouts (Armor Cyan / Break Gold / Head Cinnabar)
  if (floatingHits.length > 0) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = floatingHits.length - 1; i >= 0; i--) {
      const fh = floatingHits[i];
      fh.life -= dt;
      if (fh.life <= 0) {
        floatingHits.splice(i, 1);
        continue;
      }
      _inkTmpVec.copy(fh.worldPos).project(camera);
      if (_inkTmpVec.z >= 1.0) continue;
      const age = 1 - fh.life / fh.maxLife;
      const alpha = Math.min(1, (1 - age) * 1.85);
      const sx = (_inkTmpVec.x * 0.5 + 0.5) * w + fh.driftX * dpr * age;
      const sy = (-_inkTmpVec.y * 0.5 + 0.5) * h - (18 + age * 44) * dpr;
      const isCrit = fh.tier === 'head' || fh.tier === 'break';
      ctx.font = `${isCrit ? '800' : '700'} ${Math.round((isCrit ? 19 : 15) * dpr)}px "Claude Serif", Georgia, serif`;
      ctx.lineWidth = 3.0 * dpr;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = `rgba(12, 9, 7, ${(alpha * 0.92).toFixed(3)})`;
      ctx.strokeText(fh.text, sx, sy);
      ctx.fillStyle =
        fh.tier === 'head' ? `rgba(255, 114, 78, ${alpha.toFixed(3)})` :
        fh.tier === 'break' ? `rgba(255, 214, 112, ${alpha.toFixed(3)})` :
        fh.tier === 'armor' ? `rgba(124, 226, 236, ${alpha.toFixed(3)})` :
        `rgba(248, 242, 230, ${alpha.toFixed(3)})`;
      ctx.fillText(fh.text, sx, sy);
    }
    ctx.restore();
  }

  // 4. V5.1 Zero-shadowBlur Etched Brass & Vermilion 1P Turret / Gatling Gunner Reticle + Thermal Gauge Arc
  if (activeTurret) {
    const heat = THREE.MathUtils.clamp(activeTurret.heat || 0, 0, 1);
    const over = Boolean(activeTurret.overheated);
    const spin = THREE.MathUtils.clamp(activeTurret.spin || 0, 0, 1);
    const retR = 34 * dpr;
    const heatR = 52 * dpr;
    const gap = (9 + heat * 7 + (activeTurret.flashVis || 0) * 5) * dpr;
    const tick = 14 * dpr;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Dark ink under-stroke for razor readability over bright 16:40 sky
    ctx.strokeStyle = 'rgba(14, 11, 8, 0.78)';
    ctx.lineWidth = 3.2 * dpr;
    ctx.beginPath();
    ctx.moveTo(cx - gap - tick, cy); ctx.lineTo(cx - gap, cy);
    ctx.moveTo(cx + gap, cy); ctx.lineTo(cx + gap + tick, cy);
    ctx.moveTo(cx, cy - gap - tick); ctx.lineTo(cx, cy - gap);
    ctx.moveTo(cx, cy + gap); ctx.lineTo(cx, cy + gap + tick);
    ctx.stroke();

    // Etched antique-brass stadia crosshair & twin sight brackets
    ctx.strokeStyle = over ? '#e85338' : '#f4cd88';
    ctx.lineWidth = 1.65 * dpr;
    ctx.beginPath();
    ctx.moveTo(cx - gap - tick, cy); ctx.lineTo(cx - gap, cy);
    ctx.moveTo(cx + gap, cy); ctx.lineTo(cx + gap + tick, cy);
    ctx.moveTo(cx, cy - gap - tick); ctx.lineTo(cx, cy - gap);
    ctx.moveTo(cx, cy + gap); ctx.lineTo(cx, cy + gap + tick);
    ctx.stroke();

    ctx.strokeStyle = over ? 'rgba(232, 83, 56, 0.78)' : 'rgba(244, 205, 136, 0.68)';
    ctx.lineWidth = 1.4 * dpr;
    ctx.beginPath();
    ctx.arc(cx, cy, retR, -0.58, 0.58);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, retR, Math.PI - 0.58, Math.PI + 0.58);
    ctx.stroke();

    // Center vermilion aim pip
    ctx.fillStyle = over ? '#ff4f33' : '#f4cd88';
    ctx.beginPath();
    ctx.arc(cx, cy, 2.3 * dpr, 0, Math.PI * 2);
    ctx.fill();

    // Right semicircular thermal gauge track & live heat fill
    const arcStart = -Math.PI * 0.36;
    const arcEnd = Math.PI * 0.36;
    ctx.strokeStyle = 'rgba(18, 14, 10, 0.55)';
    ctx.lineWidth = 5.0 * dpr;
    ctx.beginPath();
    ctx.arc(cx, cy, heatR, arcStart, arcEnd);
    ctx.stroke();

    if (heat > 0.01) {
      const hSpan = (arcEnd - arcStart) * heat;
      ctx.strokeStyle = over ? '#e4422a' : heat > 0.72 ? '#e67d3c' : '#f4cd88';
      ctx.lineWidth = 3.2 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, heatR, arcEnd - hSpan, arcEnd);
      ctx.stroke();
    }

    // Left rotary barrel spin-up arc for M134 Gatling / Orbital Rotary Cannon
    if (activeTurret.spec.rotary) {
      const lStart = Math.PI - 0.36 * Math.PI;
      const lEnd = Math.PI + 0.36 * Math.PI;
      ctx.strokeStyle = 'rgba(18, 14, 10, 0.45)';
      ctx.lineWidth = 4.2 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, heatR, lStart, lEnd);
      ctx.stroke();
      if (spin > 0.02) {
        ctx.strokeStyle = spin >= 0.82 ? '#7ce2ec' : '#d8ba88';
        ctx.lineWidth = 2.6 * dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, heatR, lStart, lStart + (lEnd - lStart) * spin);
        ctx.stroke();
      }
    }

    // Compact Claude Sans thermal & status caption below reticle
    const labelTxt = over
      ? `过热泄压 ${Math.round(heat * 100)}%`
      : activeTurret.spec.rotary && spin > 0.05 && spin < 0.82
      ? `旋管预热 ${Math.round(spin * 100)}%`
      : `${activeTurret.spec.name.split(' · ')[0]} · 热量 ${Math.round(heat * 100)}%`;
    ctx.font = `700 ${Math.round(11.5 * dpr)}px "Claude Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.lineWidth = 2.6 * dpr;
    ctx.strokeStyle = 'rgba(12, 9, 7, 0.88)';
    ctx.strokeText(labelTxt, cx, cy + retR + 10 * dpr);
    ctx.fillStyle = over ? '#ff7d61' : '#f8f2e6';
    ctx.fillText(labelTxt, cx, cy + retR + 10 * dpr);
    ctx.restore();
  }

  // 5. V5.2 CS2 Directional Retinal Afterimage Ghost Frame + White-Gold Flashbang Veil (ZERO shadowBlur!)
  if (hasStunFlash) {
    ctx.save();
    if (player.stunGhostAlpha > 0.005 && stunGhostCanvas) {
      const ga = Math.min(0.56, player.stunGhostAlpha * 0.58);
      const shift = 5.5 * dpr * player.stunGhostAlpha;
      ctx.globalAlpha = ga;
      ctx.drawImage(stunGhostCanvas, -shift, 0, w, h);
      ctx.globalAlpha = ga * 0.62;
      ctx.drawImage(stunGhostCanvas, shift, shift * 0.35, w, h);
      ctx.globalAlpha = 1.0;
    }
    if (player.stunFlashAlpha > 0.005) {
      const a = Math.min(0.94, player.stunFlashAlpha);
      ctx.fillStyle = `rgba(252, 248, 238, ${a.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  // 6. V5.3 360° Incoming Grenade Danger Chevron + Fuse Countdown & [E 反投] Tag (ZERO shadowBlur!)
  if (hasIncomingGrenade) {
    const chevR = minDim * 0.195;
    ctx.save();
    for (let gi = 0; gi < weapons.grenades.length; gi++) {
      const g = weapons.grenades[gi];
      if (!g || g.def?.id === 'smoke' || g.fuse <= 0.04) continue;
      const dist = g.pos.distanceTo(player.pos);
      if (dist > 14.0) continue;
      const dx = g.pos.x - player.pos.x;
      const dz = g.pos.z - player.pos.z;
      let rel = Math.atan2(dx, -dz) + player.yaw;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;

      const px = cx + Math.sin(rel) * chevR;
      const py = cy - Math.cos(rel) * chevR;
      const isHostile = g.ownerId !== 'local' && (g.team !== player.team || player.team === 'ffa');
      const urgent = isHostile || dist < 4.5 || g.fuse < 1.05;
      const pulse = 0.78 + 0.22 * Math.sin(performance.now() * (urgent ? 0.024 : 0.013));
      const fillCol = urgent ? '#d83a24' : '#d9982c';

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rel);
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.moveTo(0, -13 * dpr);
      ctx.lineTo(10 * dpr, 5 * dpr);
      ctx.lineTo(0, 0.5 * dpr);
      ctx.lineTo(-10 * dpr, 5 * dpr);
      ctx.closePath();
      ctx.fillStyle = fillCol;
      ctx.fill();
      ctx.lineWidth = 1.6 * dpr;
      ctx.strokeStyle = 'rgba(14, 10, 8, 0.90)';
      ctx.stroke();

      // Fuse countdown radial tick arc around chevron
      const fuseFrac = THREE.MathUtils.clamp(g.fuse / Math.max(0.5, g.maxFuse || g.def.fuse || 2.5), 0, 1);
      ctx.beginPath();
      ctx.arc(0, 0, 16 * dpr, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * fuseFrac);
      ctx.lineWidth = 2.0 * dpr;
      ctx.strokeStyle = urgent ? '#ff7d61' : '#f2c47e';
      ctx.stroke();
      ctx.restore();

      const canThrowback =
        !player.vehicle &&
        dist <= 2.95 &&
        g.fuse > 0.14 &&
        (g.def.id === 'frag' || g.def.id === 'stun') &&
        (isHostile || g.fuse < (g.maxFuse || g.def.fuse) - 0.38);
      const tagTxt = canThrowback
        ? `⚠ [E 反投] ${g.fuse.toFixed(1)}s`
        : `⚠ ${g.def.short || '破片'} ${g.fuse.toFixed(1)}s · ${Math.round(dist)}m`;
      ctx.font = `700 ${Math.round(11.5 * dpr)}px "Claude Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.lineWidth = 2.8 * dpr;
      ctx.strokeStyle = 'rgba(12, 9, 7, 0.92)';
      ctx.strokeText(tagTxt, px, py + 18 * dpr);
      ctx.fillStyle = canThrowback ? '#ffe28c' : urgent ? '#ff9d8a' : '#f5ebd8';
      ctx.fillText(tagTxt, px, py + 18 * dpr);
    }
    ctx.restore();
  }

  // 7. V5.3 16:40 Darkroom 35mm Contact-Sheet Kill Highlight Stamp (ZERO border-radius, ZERO shadowBlur!)
  if (hasHighlightStamp) {
    const st = activeHighlightStamp;
    const age = st.maxTtl - st.ttl;
    const enter = THREE.MathUtils.clamp(age / 0.20, 0, 1);
    const exit = THREE.MathUtils.clamp(st.ttl / 0.42, 0, 1);
    const alpha = enter * exit;
    const bw = 248 * dpr;
    const bh = 74 * dpr;
    const bx = w - bw - 18 * dpr + (1 - enter) * 28 * dpr;
    const by = 212 * dpr;

    ctx.save();
    ctx.globalAlpha = alpha;
    // Matte warm-sepia darkroom film strip base (sharp editorial corners)
    ctx.fillStyle = 'rgba(23, 19, 16, 0.91)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = st.isSpecial ? '#c8462d' : '#b9935a';
    ctx.fillRect(bx, by, bw, 1.8 * dpr);
    ctx.fillRect(bx, by + bh - 1.8 * dpr, bw, 1.8 * dpr);

    // 35mm film sprocket notches along top & bottom margins
    ctx.fillStyle = 'rgba(239, 230, 214, 0.28)';
    for (let sx = 6; sx < 242; sx += 14) {
      ctx.fillRect(bx + sx * dpr, by + 3.5 * dpr, 6 * dpr, 3.2 * dpr);
      ctx.fillRect(bx + sx * dpr, by + bh - 6.7 * dpr, 6 * dpr, 3.2 * dpr);
    }

    // 96x54 live kill-moment snapshot inside thin gold hairline frame
    const tx = bx + 8 * dpr;
    const ty = by + 11 * dpr;
    const tw = 88 * dpr;
    const th = 50 * dpr;
    if (highlightThumbCanvas) {
      ctx.drawImage(highlightThumbCanvas, tx, ty, tw, th);
    }
    ctx.strokeStyle = 'rgba(217, 181, 120, 0.85)';
    ctx.lineWidth = 1.2 * dpr;
    ctx.strokeRect(tx, ty, tw, th);

    // Micro timestamp inside frame bottom-left
    ctx.font = `600 ${Math.round(8.5 * dpr)}px "Claude Sans", monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = 'rgba(250, 238, 215, 0.88)';
    ctx.fillText('16:40 // 暗房显影', tx + 3 * dpr, ty + th - 2 * dpr);

    // Editorial Claude Serif title + subtitle
    const textX = tx + tw + 10 * dpr;
    ctx.font = `700 ${Math.round(16 * dpr)}px "Claude Serif", Georgia, serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#f8efe0';
    ctx.fillText(st.title, textX, by + 15 * dpr);

    ctx.font = `500 ${Math.round(10.5 * dpr)}px "Claude Sans", sans-serif`;
    ctx.fillStyle = '#d8c9b4';
    const subClip = String(st.sub || '').slice(0, 18);
    ctx.fillText(subClip, textX, by + 38 * dpr);

    if (st.streakLabel) {
      ctx.font = `700 ${Math.round(9.5 * dpr)}px "Claude Sans", sans-serif`;
      ctx.fillStyle = '#f2c47e';
      ctx.fillText(`✦ ${st.streakLabel}`, textX, by + 53 * dpr);
    }

    // Vermilion square editorial chop seal (零一三)
    const sealS = 22 * dpr;
    const sealX = bx + bw - sealS - 8 * dpr;
    const sealY = by + 13 * dpr;
    ctx.fillStyle = '#c8462d';
    ctx.fillRect(sealX, sealY, sealS, sealS);
    ctx.strokeStyle = '#f3e7d2';
    ctx.lineWidth = 1.0 * dpr;
    ctx.strokeRect(sealX + 1.5 * dpr, sealY + 1.5 * dpr, sealS - 3 * dpr, sealS - 3 * dpr);
    ctx.font = `700 ${Math.round(8.5 * dpr)}px "Claude Serif", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f9f2e6';
    ctx.fillText('013', sealX + sealS * 0.5, sealY + sealS * 0.52);
    ctx.restore();
  }

  // 8. V5.6 Card-Free 3D Friendly Peer Callsign & Distance Markers (0 cost when solo, ZERO shadowBlur!)
  if (hasFriendlyPeers) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.lineJoin = 'round';
    for (const p of net.peers.values()) {
      if (!p || !p.alive || p.team !== player.team) continue;
      const dist = player.pos.distanceTo(p.pos);
      if (dist > 280) continue;
      _inkTmpVec.set(p.pos.x, p.pos.y + 2.15, p.pos.z).project(camera);
      if (_inkTmpVec.z >= 1.0 || Math.abs(_inkTmpVec.x) > 1.04 || Math.abs(_inkTmpVec.y) > 1.04) continue;
      const px = (_inkTmpVec.x * 0.5 + 0.5) * w;
      const py = (-_inkTmpVec.y * 0.5 + 0.5) * h;
      const ds = 5.5 * dpr;
      ctx.beginPath();
      ctx.moveTo(px, py - ds * 1.3);
      ctx.lineTo(px + ds, py);
      ctx.lineTo(px, py + ds * 1.3);
      ctx.lineTo(px - ds, py);
      ctx.closePath();
      ctx.fillStyle = '#6ce8b2';
      ctx.fill();
      ctx.lineWidth = 1.4 * dpr;
      ctx.strokeStyle = 'rgba(12, 9, 7, 0.90)';
      ctx.stroke();

      const tag = `${p.name || '队友'} · ${Math.round(dist)}m${(p._talkTimer || 0) > 0 ? ' ♪' : ''}`;
      ctx.font = `700 ${Math.round(11 * dpr)}px "Claude Sans", sans-serif`;
      ctx.lineWidth = 2.6 * dpr;
      ctx.strokeStyle = 'rgba(12, 9, 7, 0.90)';
      ctx.strokeText(tag, px, py - ds * 1.75);
      ctx.fillStyle = '#d7f9ea';
      ctx.fillText(tag, px, py - ds * 1.75);
    }
    ctx.restore();
  }
}

// 8-Petal Sumi-e Ink & Brass Radial Tactical Voice Wheel
const VOICE_WHEEL_ITEMS = [
  { title: '发现敌情', sub: '标点 · 开火预警', clip: 'callout_enemy_1', ping: '发现敌情' },
  { title: '大红物资', sub: '标点 · 速来分赃', clip: 'callout_loot_1', ping: '大红物资' },
  { title: '绿烟撤离', sub: '标点 · 四点四十', clip: 'callout_extract_1', ping: '撤离集合' },
  { title: '请求支援', sub: '护甲告急 · 求药', clip: 'callout_help_1', ping: '请求支援' },
  { title: '四点四十', sub: '操场像做梦', clip: 'taunt_2', ping: null },
  { title: '放学单挑', sub: '升旗台不见不散', clip: 'taunt_1', ping: null },
  { title: '变身大奶蛙', sub: '金色奶蛙宣言', clip: 'morph_frog_1', ping: null },
  { title: '老司机发车', sub: '省丹中秋名山', clip: 'drive_1', ping: null },
];
const voiceWheelEl = $('voiceWheel');
const voiceWheelStage = $('voiceWheelStage');
const voiceWheelCanvas = $('voiceWheelCanvas');
const voiceWheelCtx = voiceWheelCanvas ? voiceWheelCanvas.getContext('2d') : null;
let voiceWheelOpen = false;
let voiceWheelSector = 0;
let wheelCursorX = 0;
let wheelCursorY = -92;
let vHoldTimer = 0;
let vOpenedWheel = false;

function drawVoiceWheel() {
  if (!voiceWheelCanvas || !voiceWheelCtx) return;
  const w = voiceWheelCanvas.width, h = voiceWheelCanvas.height;
  const cx = w * 0.5, cy = h * 0.5;
  const ctx = voiceWheelCtx;
  ctx.clearRect(0, 0, w, h);

  // Highlighted petal arc glow strictly inside the Nano Banana smoked-obsidian glass sector (r=109..232)
  if (voiceWheelSector >= 0 && voiceWheelSector < VOICE_WHEEL_ITEMS.length) {
    const startA = ((voiceWheelSector * 45 - 22.5 - 90) * Math.PI) / 180;
    const endA = ((voiceWheelSector * 45 + 22.5 - 90) * Math.PI) / 180;
    const grad = ctx.createRadialGradient(cx, cy, 108, cx, cy, 234);
    grad.addColorStop(0, 'rgba(201, 100, 66, 0.28)');
    grad.addColorStop(0.62, 'rgba(212, 92, 52, 0.56)');
    grad.addColorStop(1, 'rgba(242, 196, 126, 0.26)');
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 232, startA + 0.02, endA - 0.02);
    ctx.arc(cx, cy, 109, endA - 0.02, startA + 0.02, true);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(246, 212, 146, 0.88)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, 230, startA + 0.03, endA - 0.03);
    ctx.stroke();
    ctx.restore();
  }

  // Center antique-brass emblem tucked cleanly inside the inner brass collar (r=80)
  const sel = VOICE_WHEEL_ITEMS[voiceWheelSector] || VOICE_WHEEL_ITEMS[0];
  ctx.save();
  ctx.fillStyle = 'rgba(20, 17, 14, 0.86)';
  ctx.beginPath();
  ctx.arc(cx, cy, 79, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(224, 184, 122, 0.65)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.strokeStyle = 'rgba(10, 8, 6, 0.92)';
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.font = 'italic 10.5px "Claude Serif", Georgia, serif';
  ctx.fillStyle = '#eb9a72';
  ctx.strokeText('CH-013 · 语音轮盘', cx, cy - 22);
  ctx.fillText('CH-013 · 语音轮盘', cx, cy - 22);
  ctx.font = '800 17.5px "Claude Serif", Georgia, serif';
  ctx.fillStyle = '#f8f2e6';
  ctx.strokeText(sel.title, cx, cy + 2);
  ctx.fillText(sel.title, cx, cy + 2);
  ctx.font = '10.5px "Claude Sans", sans-serif';
  ctx.fillStyle = 'rgba(248, 242, 230, 0.78)';
  ctx.strokeText(sel.sub, cx, cy + 23);
  ctx.fillText(sel.sub, cx, cy + 23);

  // Subtle brass pointer needle extending cleanly to inner collar edge
  const pAng = ((voiceWheelSector * 45 - 90) * Math.PI) / 180;
  ctx.fillStyle = '#f4cd88';
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(pAng) * 104, cy + Math.sin(pAng) * 104);
  ctx.lineTo(cx + Math.cos(pAng - 0.13) * 82, cy + Math.sin(pAng - 0.13) * 82);
  ctx.lineTo(cx + Math.cos(pAng + 0.13) * 82, cy + Math.sin(pAng + 0.13) * 82);
  ctx.closePath();
  ctx.fill();

  // Render all 8 sector titles & micro-subtitles dead-center in each smoked-glass petal
  const labelR = 172;
  for (let i = 0; i < VOICE_WHEEL_ITEMS.length; i++) {
    const it = VOICE_WHEEL_ITEMS[i];
    const rad = ((i * 45 - 90) * Math.PI) / 180;
    const x = cx + Math.cos(rad) * labelR;
    const y = cy + Math.sin(rad) * labelR;
    const active = i === voiceWheelSector;
    ctx.font = active ? '800 16px "Claude Serif", Georgia, serif' : '700 14px "Claude Serif", Georgia, serif';
    ctx.fillStyle = active ? '#fff4de' : 'rgba(248, 242, 230, 0.90)';
    ctx.fillText(it.title, x, y - 7);
    ctx.font = active ? '600 10.5px "Claude Sans", sans-serif' : '10px "Claude Sans", sans-serif';
    ctx.fillStyle = active ? '#f6cf90' : 'rgba(248, 242, 230, 0.66)';
    ctx.fillText(it.sub, x, y + 11);
  }
  ctx.restore();
}

function updateVoiceWheelSectorFromXY(dx, dy) {
  if (Math.hypot(dx, dy) < 22) return;
  const deg = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
  const next = Math.round(deg / 45) % 8;
  if (next !== voiceWheelSector) {
    voiceWheelSector = next;
    drawVoiceWheel();
  }
}

function openVoiceWheel(initialSector = null) {
  if (uiPaused || !voiceWheelEl) return;
  voiceWheelOpen = true;
  if (typeof initialSector === 'number') voiceWheelSector = ((initialSector % 8) + 8) % 8;
  wheelCursorX = Math.sin((voiceWheelSector * 45 * Math.PI) / 180) * 90;
  wheelCursorY = -Math.cos((voiceWheelSector * 45 * Math.PI) / 180) * 90;
  voiceWheelEl.hidden = false;
  drawVoiceWheel();
}

function executeVoiceWheelSector(idx) {
  const item = VOICE_WHEEL_ITEMS[((idx % 8) + 8) % 8];
  if (!item) return null;
  audio.unlock();
  const clip = triggerLocalVoice(item.clip, { force: true, calloutLabel: item.title });
  if (item.ping) {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    let pingPos = null;
    if (item.ping === '大红物资' && director?.mode === 'hazard') {
      const box = director.findNearestLootBox(player.pos, 32);
      if (box) pingPos = box.pos.clone();
    }
    if (!pingPos && item.ping === '发现敌情') {
      const hit = world.collider.raycastWorld(camera.position, dir, 160);
      if (hit) pingPos = hit.point.clone();
    }
    if (!pingPos) pingPos = player.pos.clone().addScaledVector(dir, 6);
    net?.sendPing?.(pingPos, item.ping);
    showNotice(`【${item.title}】已发送 3D 战术标点与队伍播报！`, 2200);
    // Prompt nearest friendly or visible bot to acknowledge with a 3D overhead speech bubble!
    triggerSquadAckBubble(item.ping);
  }
  return clip;
}

function closeVoiceWheel(commit = false) {
  if (!voiceWheelOpen) return;
  const chosen = voiceWheelSector;
  voiceWheelOpen = false;
  if (voiceWheelEl) voiceWheelEl.hidden = true;
  if (commit) executeVoiceWheelSector(chosen);
}

if (voiceWheelStage) {
  voiceWheelStage.addEventListener('pointermove', (e) => {
    if (!voiceWheelOpen) return;
    const r = voiceWheelStage.getBoundingClientRect();
    updateVoiceWheelSectorFromXY(e.clientX - (r.left + r.width * 0.5), e.clientY - (r.top + r.height * 0.5));
  });
  voiceWheelStage.addEventListener('pointerdown', (e) => {
    if (!voiceWheelOpen) return;
    e.preventDefault();
    e.stopPropagation();
    const r = voiceWheelStage.getBoundingClientRect();
    updateVoiceWheelSectorFromXY(e.clientX - (r.left + r.width * 0.5), e.clientY - (r.top + r.height * 0.5));
    closeVoiceWheel(true);
  });
}

// 3D World-Projected Floating Ink-Wash Speech Ribbons + Live Enter Chat
const worldBubblesRoot = $('worldBubbles');
const chatBarEl = $('chatBar');
const chatInputEl = $('chatInput');
let chatOpen = false;
const chatHistory = [];
const worldBubbles = [];
const _bubbleProj = new THREE.Vector3();

function spawnWorldBubble({ actorType = 'pos', actorId = null, worldPos = null, speaker = '干员', text = '', duration = 4.6 }) {
  if (!worldBubblesRoot || !text) return null;
  // Replace existing bubble on the same actor to avoid double-stacking above one head
  const existingIdx = actorId ? worldBubbles.findIndex((b) => b.actorId === actorId && b.actorType === actorType) : -1;
  if (existingIdx >= 0) {
    const old = worldBubbles[existingIdx];
    old.speaker = speaker;
    old.text = text;
    old.life = duration;
    old.maxLife = duration;
    if (worldPos) old.worldPos = new THREE.Vector3(worldPos.x, worldPos.y, worldPos.z);
    old.el.querySelector('.wb-speaker').textContent = speaker;
    old.el.querySelector('.wb-text').textContent = text;
    return old;
  }
  while (worldBubbles.length >= 6) {
    const rm = worldBubbles.shift();
    rm.el.remove();
  }
  const el = document.createElement('div');
  el.className = 'world-bubble';
  const spEl = document.createElement('span');
  spEl.className = 'wb-speaker';
  spEl.textContent = speaker;
  const txEl = document.createElement('span');
  txEl.className = 'wb-text';
  txEl.textContent = text;
  el.append(spEl, txEl);
  worldBubblesRoot.appendChild(el);
  const entry = {
    actorType,
    actorId,
    worldPos: worldPos ? new THREE.Vector3(worldPos.x, worldPos.y, worldPos.z) : null,
    speaker,
    text,
    life: duration,
    maxLife: duration,
    el,
  };
  worldBubbles.push(entry);
  return entry;
}

function triggerSquadAckBubble(pingLabel = '战术标点') {
  if (!director?.bots?.length) return;
  const ackMap = {
    '发现敌情': '收到！已锁定敌情方向，火力掩护中！',
    '大红物资': '大红？等等俺，这就飞奔过来分赃！',
    '撤离集合': '明白！全员向绿烟撤离点收拢！',
    '请求支援': '顶住兄弟！医疗纳米烟雾马上到位！',
  };
  const reply = ackMap[pingLabel] || '收到标点，正在向你靠拢！';
  let cand = null;
  let bestD = 55;
  for (const b of director.bots) {
    if (!b.alive) continue;
    const d = b.pos.distanceTo(player.pos);
    if (b.team === 'alpha' && d < bestD) { bestD = d; cand = b; }
  }
  if (!cand) {
    for (const b of director.bots) {
      if (!b.alive) continue;
      const d = b.pos.distanceTo(player.pos);
      if (d < 22 && d < bestD) { bestD = d; cand = b; }
    }
  }
  if (!cand) return;
  cand.talkTimer = 2.6;
  spawnWorldBubble({
    actorType: 'bot',
    actorId: cand.id,
    worldPos: cand.pos,
    speaker: `${cand.name} · 无线电`,
    text: reply,
    duration: 4.4,
  });
}

function updateWorldBubbles(dt) {
  if (worldBubbles.length === 0) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  for (let i = worldBubbles.length - 1; i >= 0; i--) {
    const b = worldBubbles[i];
    b.life -= dt;
    if (b.life <= 0) {
      b.el.remove();
      worldBubbles.splice(i, 1);
      continue;
    }
    let anchor = b.worldPos;
    let crouch = false;
    if (b.actorType === 'peer' && net?.peers?.has(b.actorId)) {
      const p = net.peers.get(b.actorId);
      anchor = p.pos;
      crouch = !!p.crouch;
    } else if (b.actorType === 'bot' && director?.bots) {
      const bot = director.bots.find((x) => x.id === b.actorId && x.alive);
      if (bot) {
        anchor = bot.pos;
        crouch = !!bot.crouch;
      }
    }
    if (!anchor) {
      b.el.style.opacity = '0';
      continue;
    }
    _bubbleProj.set(anchor.x, anchor.y + (crouch ? 1.56 : 2.02), anchor.z);
    const dist = camera.position.distanceTo(_bubbleProj);
    _bubbleProj.project(camera);
    if (_bubbleProj.z >= 1.0 || dist > 68) {
      b.el.style.opacity = '0';
      continue;
    }
    const sx = (_bubbleProj.x * 0.5 + 0.5) * vw;
    const sy = (-_bubbleProj.y * 0.5 + 0.5) * vh;
    const fade = Math.min(1, b.life / 0.55) * Math.min(1, (b.maxLife - b.life + 0.08) / 0.25);
    const sc = THREE.MathUtils.clamp(1.06 - dist * 0.011, 0.72, 1.04);
    b.el.style.opacity = fade.toFixed(3);
    b.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%) scale(${sc.toFixed(3)})`;
  }
}

function setChatBarOpen(open) {
  if (!chatBarEl || !chatInputEl) return;
  chatOpen = !!open;
  chatBarEl.hidden = !chatOpen;
  if (chatOpen) {
    closeVoiceWheel(false);
    document.exitPointerLock?.();
    chatInputEl.value = '';
    setTimeout(() => chatInputEl.focus(), 10);
  } else {
    chatInputEl.blur();
  }
}

function submitLocalChat(rawText) {
  const text = String(rawText || '').trim().slice(0, 90);
  setChatBarOpen(false);
  if (!text) return false;
  chatHistory.push({ speaker: player.name, text, t: Date.now() });
  if (chatHistory.length > 24) chatHistory.shift();
  net?.sendChat?.(text);
  showVoiceSubtitle({ text, durationSec: 3.4 }, `${player.name} · 频道传讯`);
  addKillfeed(`💬 ${player.name}：${text}`);
  if (!net?.connected || net.peers.size === 0) {
    triggerSquadAckBubble('战术传讯');
  }
  return true;
}

if (chatInputEl) {
  chatInputEl.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.code === 'Enter') {
      e.preventDefault();
      submitLocalChat(chatInputEl.value);
    } else if (e.code === 'Escape') {
      e.preventDefault();
      setChatBarOpen(false);
    }
  });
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
  const show = (grenadeAiming || grenadePreviewPinned) && !isLocalDriver() && !isLocalTurretGunner() && !uiPaused && Boolean(weapons);
  weapons?.setThrowPrepare?.(show, grenadeThrowMode);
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
  const scale = grenadeThrowMode === 'low' ? 0.52 : grenadeThrowMode === 'mid' ? 0.76 : 1.0;
  const pred = weapons.predictGrenadeTrajectory(orig, dir, 32, 0.055, scale);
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
let hitMarkerPopTimeout = null;
function triggerHitMarker(headshot = false, opts = {}) {
  const el = $('hitMarker');
  if (!el) return;
  const isKill = !!opts.eliminated;
  el.classList.toggle('kill', isKill);
  el.classList.toggle('head', !!headshot && !isKill);
  el.classList.toggle('break', !headshot && !isKill && !!opts.armorBroken);
  el.classList.toggle('armor', !headshot && !isKill && !opts.armorBroken && !!opts.hitArmor);
  el.classList.remove('pop');
  void el.offsetWidth;
  el.classList.add('show', 'pop');
  if (hitMarkerPopTimeout) clearTimeout(hitMarkerPopTimeout);
  hitMarkerPopTimeout = setTimeout(() => {
    el.classList.remove('pop');
    hitMarkerPopTimeout = null;
  }, isKill ? 110 : 75);
  hitMarkerTimer = isKill ? 0.28 : (headshot || opts.armorBroken) ? 0.21 : 0.14;
  // V9.2 Tactile +0.55deg micro-FOV confirmation pulse on headshot / elimination
  if (headshot || isKill) {
    player.fireFovKick = Math.min(3.4, (player.fireFovKick || 0) + (player.ads ? 0.38 : 0.55));
  }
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
    pulseVitalsInk('morph');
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
        const gearMsg = applyPendingGearDrops();
        showNotice(`收入安全箱：${taken.name} (+₩${taken.value.toLocaleString()})${gearMsg ? ` · ${gearMsg}` : ''}`, 2000);
        renderLootDrawer();
      }
    };
    grid.appendChild(cell);
  });
}

function markRemoteLootOpened(boxId) {
  if (!director?.lootBoxes) return;
  const idx = Number(boxId);
  const box = Number.isInteger(idx) ? director.lootBoxes[idx] : director.lootBoxes.find((b) => b.id === boxId);
  if (!box || box.opened) return;
  box.opened = true;
  for (const it of box.items) it.taken = true;
  if (box.beacon) box.beacon.visible = false;
  if (activeLootBox === box) closeLootDrawer();
}

function notifyLootOpenedIfEmpty(box) {
  if (!box || !box.opened || !director?.lootBoxes) return;
  const idx = director.lootBoxes.indexOf(box);
  if (idx >= 0) net?.sendLootOpen?.(String(idx));
}

$('lootTakeAllBtn').onclick = () => {
  if (!activeLootBox) return;
  const box = activeLootBox;
  const { gained, count } = director.takeAllFromBox(box);
  const gearMsg = applyPendingGearDrops();
  if (count > 0) showNotice(`一键搜刮 ${count} 件梦核物资 (+₩${gained.toLocaleString()})${gearMsg ? ` · ${gearMsg}` : ''}！`, 2400);
  notifyLootOpenedIfEmpty(box);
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
    else if (action === 'plate') triggerUseArmorPlate();
    else if (action === 'unstuck') triggerPlayerUnstuck(true);
    else if (action === 'quickRally') triggerQuickRally();
    else if (action === 'switchSeat') {
      if (player.vehicle) switchLocalVehicleSeat(player.vehicleSeat + 1);
    }
    else if (action === 'cycleSub') {
      if (weapons) {
        const cur = weapons.activeDef.slot;
        const nextCs = cur <= 5 ? 2 : cur === 6 ? 3 : cur === 7 ? 4 : 1;
        weapons.equipCsSlot(nextCs);
        playerAvatar.setWeapon(weapons.activeId);
        player.awpZoomStage = 0;
        player.ads = false;
        showNotice(`切换武备：${weapons.activeDef.name}`, 1400);
      }
    }
    else if (action === 'cycleGrenade') {
      const th = weapons?.cycleThrowable();
      if (th) showNotice(`切换投掷物：${th.name}`, 1400);
    }
    else if (action === 'leanLeft') player.lean = player.lean === -1 ? 0 : -1;
    else if (action === 'leanRight') player.lean = player.lean === 1 ? 0 : 1;
    else if (action === 'view') player.firstPerson = !player.firstPerson;
    else if (action === 'interact' || action === 'throwback') triggerInteract();
    else if (action === 'repairVehicle') triggerDriverNanoRepair();
    else if (action === 'toggleLights') toggleLocalVehicleLights();
    else if (action === 'cookGrenade') {
      if (weapons && !isLocalDriver()) {
        if (!grenadeAiming) {
          grenadeAiming = true;
          grenadeThrowMode = 'high';
          weapons.setThrowPrepare(true, 'high');
        }
        if (weapons.cookHeldGrenade()) {
          showNotice(`握片已弹开 · 引信倒计时（${weapons.throwCookFuse.toFixed(1)}s）· 点投雷凌空瞬爆！`, 1800);
        }
      }
    }
    else if (action === 'voice') triggerLocalVoice('taunt', { force: true });
    else if (action === 'voiceWheel') {
      if (voiceWheelOpen) closeVoiceWheel(false);
      else openVoiceWheel();
    }
    else if (action === 'skill') triggerOperatorSkill();
    else if (action === 'inspect') triggerWeaponInspect();
    else if (action === 'vehMenu') toggleModal('vehModal');
    else if (action === 'guide') toggleModal('guideModal');
    else if (action === 'quickRide') summonSmartVehicle(false);
    else if (action === 'autopilot') engageAiChauffeur();
    else if (action === 'toggleAutoFire') {
      player.touchAutoFire = !player.touchAutoFire;
      touchHud.setAutoFireLabel(player.touchAutoFire);
      showNotice(player.touchAutoFire ? '触控自动开火：开启（准星锁敌自动点射）' : '触控自动开火：关闭（手动射击）', 1800);
    }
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
  if (player.transitRide) player.transitRide = null;
  if (player.ziplineRide) player.ziplineRide = null;
  closeLootDrawer();
  const wpos = siteToWorld(stop.x, stop.y, stop.z);
  const safe = world.collider.spawn(wpos.x, wpos.z, stop.z);
  player.pos.copy(safe);
  player.vel.set(0, 0, 0);
  player.parachute = false;
  player.fastRoping = false;
  player.vaultState = null;
  player.stepSmoothY = 0;
  player.coverBraced = false;
  player.coverPeekSmooth = 0;
  fastRopeMesh.visible = false;
  player.grounded = true;
  player.yaw = Math.atan2((safe.x + ORIGIN_X) - stop.tx, (safe.z + ORIGIN_Y) - stop.ty);
  player.pitch = 0.03;
  playerAvatar.root.position.copy(player.pos);
  atmosphere.update(player.pos, 0, true);
  showNotice(`已部署至：${stop.name}`);
  return true;
}

function triggerWeaponInspect() {
  if (!weapons || isLocalDriver()) return false;
  if (!player.firstPerson) {
    player.firstPerson = true;
    player.ads = false;
  }
  const ok = weapons.startInspect();
  if (ok) showNotice(`检视写实梦核武器：${weapons.activeDef.name}`, 2400);
  return ok;
}

function tryStartPlayerVault(forceProbe = null) {
  if (!world?.collider || player.vehicle || player.swimming || player.vaultState || player.downed || !player.alive) return null;
  const fx = -Math.sin(player.yaw);
  const fz = -Math.cos(player.yaw);
  const probe = forceProbe || world.collider.probeVaultOrMantle(player.pos, fx, fz);
  if (!probe) return null;
  const fromSlide = player.slideTimer > 0.05;
  const vaultDur = fromSlide ? Math.max(0.22, (probe.duration || 0.36) * 0.88) : (probe.duration || 0.36);
  if (fromSlide) player.slideCancelCount++;
  player.vaultState = {
    ...probe,
    duration: vaultDur,
    t: 0,
    handWorld: new THREE.Vector3(probe.handX, probe.handY, probe.handZ),
  };
  if (probe.kind === 'mantle') player.mantleCount++;
  else player.vaultCount++;
  player.slideTimer = 0;
  player.grounded = false;
  player.vel.y = 0;
  player.coverBraced = false;
  player.coverPeekLift = 0;
  player.canVaultAhead = false;
  player.canMantleAhead = false;
  weapons?.addJumpImpulse?.(1.1);
  audio.playVaultMantle(probe.kind === 'mantle', probe.surface, 0);
  vfx.spawnFootContact(player.vaultState.handWorld, probe.surface, 0.9);
  // V5.8 Glass-Breach Parkour: shatter window glass cleanly when vaulting through a glass sill/pane
  const glassAhead = probe.surface === 'glass' ||
    world.collider.raycastWorld(
      new THREE.Vector3(player.pos.x, probe.crestY - 0.12, player.pos.z),
      new THREE.Vector3(fx, 0, fz),
      1.45
    )?.role === 'glass';
  if (glassAhead) {
    player.glassVaultCount++;
    vfx.spawnImpact(player.vaultState.handWorld, new THREE.Vector3(-fx, 0.18, -fz).normalize(), 'glass', 1.25);
    audio.playGlassShatter(0);
  }
  hudAcc = 1.0;
  return { ok: true, kind: probe.kind, crestY: +probe.crestY.toFixed(2), endY: +probe.endY.toFixed(2), surface: probe.surface, fromSlide, glassBreached: glassAhead };
}

function tryStartWaterClimb(dirX = null, dirZ = null) {
  if (!world?.collider || player.vehicle || player.vaultState || player.downed || !player.alive) return null;
  if (!player.swimming && !player.inWater) return null;
  if (player.pos.y < WATER_Y - 1.95) return null;
  let probe = null;
  if (Number.isFinite(dirX) && Number.isFinite(dirZ) && Math.hypot(dirX, dirZ) > 0.05) {
    probe = world.collider.probeWaterEdgeClimb(player.pos, dirX, dirZ);
  }
  if (!probe) {
    const fx = -Math.sin(player.yaw);
    const fz = -Math.cos(player.yaw);
    probe = world.collider.probeWaterEdgeClimb(player.pos, fx, fz);
  }
  if (!probe) return null;
  player.vaultState = {
    ...probe,
    duration: probe.duration || 0.42,
    t: 0,
    handWorld: new THREE.Vector3(probe.handX, probe.handY, probe.handZ),
  };
  player.mantleCount++;
  player.swimming = false;
  player.inWater = false;
  player.diving = false;
  player.waterClimbBlockSec = 0;
  player.slideTimer = 0;
  player.grounded = false;
  player.vel.set(0, 0, 0);
  player.canVaultAhead = false;
  player.canMantleAhead = false;
  player.canWaterClimbAhead = false;
  weapons?.addJumpImpulse?.(1.15);
  audio.playVaultMantle(true, probe.surface || 'stone', 0);
  audio.playWaterStroke(0);
  world.pond?.addRipple?.(player.pos.x, player.pos.z, 1.15);
  vfx.spawnFootContact(player.vaultState.handWorld, 'water', 1.1);
  hudAcc = 1.0;
  return { ok: true, kind: 'water_climb', endY: +probe.endY.toFixed(2), surface: probe.surface };
}

function triggerJumpOrParachute(fromBuffer = false) {
  if (player.vehicle) return false;
  if (player.ziplineRide) {
    exitZiplineRide(true);
    player.jumpBufferTimer = 0;
    return true;
  }
  if (player.vaultState) return false;
  if (!player.grounded && !player.swimming && player.coyoteTimer <= 0 && player.pos.y > 4.5 && !player.parachute) {
    player.parachute = true;
    player.jumpBufferTimer = 0;
    showNotice('已展开战术降落伞！');
    return true;
  }
  if (player.swimming) {
    // V8.0 P0 Fix: Near any shoreline/dock/bank at surface, Space IMMEDIATELY climbs smoothly out of water onto dry land!
    const fwdInW = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) - (touchHud?.joy?.y || 0);
    const latInW = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + (touchHud?.joy?.x || 0);
    const cW = Math.cos(player.yaw), sW = Math.sin(player.yaw);
    const moveDirX = latInW * cW - fwdInW * sW;
    const moveDirZ = -latInW * sW - fwdInW * cW;
    if (player.pos.y >= WATER_Y - 1.95 && tryStartWaterClimb(moveDirX, moveDirZ)) {
      player.jumpBufferTimer = 0;
      return true;
    }
    // Otherwise surface upward / dolphin surface hop in open water
    player.vel.y = Math.max(player.vel.y, player.pos.y >= WATER_Y - 1.48 ? 4.2 : 3.5);
    player.jumpBufferTimer = 0;
    audio.playWaterStroke(0);
    world.pond?.addRipple?.(player.pos.x, player.pos.z, 0.85);
    return true;
  }
  const canTakeoff = player.grounded || player.coyoteTimer > 0 || player.inWater;
  if (canTakeoff) {
    if (player.inWater && tryStartWaterClimb()) {
      player.jumpBufferTimer = 0;
      return true;
    }
    // V7.6 Anti-Clip Vault Intent Guard: only vault on Space if player is actively pushing forward (KeyW / stick forward)!
    const pushingForward = keys.has('KeyW') || keys.has('ArrowUp') || (touchHud?.joy?.y < -0.25);
    if (!fromBuffer && pushingForward && tryStartPlayerVault()) {
      player.jumpBufferTimer = 0;
      return true;
    }
    const headRoom = world.collider.ceilingAt(player.pos.x, player.pos.z, player.pos.y, 2.2);
    if (headRoom !== null && headRoom < player.pos.y + 1.88) {
      player.jumpBufferTimer = 0;
      showNotice('头顶空间不足，无法起跳', 1000);
      return false;
    }
    if (player.slideTimer > 0.05) {
      player.vel.x *= 1.14;
      player.vel.z *= 1.14;
      player.slideCancelCount++;
    } else {
      // Athletic running-jump horizontal momentum carry (preserves sprinting speed cleanly!)
      const hSpd = Math.hypot(player.vel.x, player.vel.z);
      if (hSpd > 3.2 && hSpd < 6.4) {
        const boost = Math.min(6.6, hSpd * 1.05) / hSpd;
        player.vel.x *= boost;
        player.vel.z *= boost;
      }
    }
    player.vel.y = 5.45;
    player.grounded = false;
    player.coyoteTimer = 0;
    player.jumpBufferTimer = 0;
    player.justJumpedTimer = 0.095;
    player.jumpCount++;
    player.crouch = false;
    player.toggleCrouch = false;
    player.slideTimer = 0;
    weapons?.addJumpImpulse(1.6);
    playerAvatar?.triggerJumpTakeoff?.(Math.hypot(player.vel.x, player.vel.z));
    return true;
  }
  return false;
}

function upgradeArmorTier(tier, refill = true) {
  const clamped = Math.max(1, Math.min(4, Math.round(tier || 2)));
  const spec = ARMOR_TIERS[clamped] || ARMOR_TIERS[2];
  player.armorTier = clamped;
  player.maxArmor = spec.maxArmor;
  player.maxHelmet = spec.maxHelmet;
  if (refill) {
    player.armor = spec.maxArmor;
    player.helmetHp = spec.maxHelmet;
  } else {
    player.armor = Math.min(spec.maxArmor, player.armor);
    player.helmetHp = Math.min(spec.maxHelmet, player.helmetHp);
  }
  pulseVitalsInk('morph');
  return spec;
}

function triggerUseArmorPlate(silent = false) {
  if (!weapons || !player.alive) return false;
  if (weapons.armorPlates <= 0) {
    if (!silent) showNotice('防弹插板已用尽（击杀敌人或搜刮红箱自动补给）', 1800);
    return false;
  }
  if (player.armor >= player.maxArmor && player.helmetHp >= player.maxHelmet) {
    if (!silent) showNotice('当前护甲与防弹头盔均已满状态', 1400);
    return false;
  }
  weapons.armorPlates--;
  weapons.startPlateInsert();
  audio.playArmorPlateInsert();
  player.armor = Math.min(player.maxArmor, player.armor + 65);
  player.helmetHp = Math.min(player.maxHelmet, player.helmetHp + 45);
  pulseVitalsInk('morph');
  if (!silent) {
    const spec = ARMOR_TIERS[player.armorTier] || ARMOR_TIERS[2];
    showNotice(`插入陶瓷防弹插板：${spec.name} ${Math.round(player.armor)}/${player.maxArmor} · 头盔 ${Math.round(player.helmetHp)}（余板 ${weapons.armorPlates}）`, 2200);
  }
  return true;
}

function applyPendingGearDrops() {
  if (!director || !weapons) return '';
  const drops = director.consumePendingGearDrops?.() || [];
  if (!drops.length) return '';
  const notes = [];
  for (const g of drops) {
    if (g === 'armor4') {
      upgradeArmorTier(4, true);
      notes.push('装备 Lv.4 金钟重甲');
    } else if (g === 'armor3') {
      upgradeArmorTier(Math.max(player.armorTier, 3), true);
      notes.push('装备 Lv.3 青花护甲');
    } else if (g === 'plates') {
      weapons.armorPlates = Math.min(6, (weapons.armorPlates || 0) + 2);
      notes.push('插板+2');
    } else if (g === 'medkit') {
      weapons.medkits = Math.min(5, (weapons.medkits || 0) + 2);
      notes.push('纳米包+2');
    } else if (g === 'grenades') {
      weapons.throwableCounts.frag = Math.min(4, (weapons.throwableCounts.frag || 0) + 1);
      weapons.throwableCounts.smoke = Math.min(4, (weapons.throwableCounts.smoke || 0) + 1);
      weapons.throwableCounts.stun = Math.min(4, (weapons.throwableCounts.stun || 0) + 1);
      weapons.throwableCounts.thermite = Math.min(4, (weapons.throwableCounts.thermite || 0) + 1);
      notes.push('全投掷物+1');
    } else if (g === 'ammo') {
      for (const wid of ['qbz191', 'akm', 'awm', 's12k', 'mp5k', 'qsz92']) {
        const st = weapons.inventory[wid];
        const def = weapons.activeDef?.id === wid ? weapons.activeDef : null;
        if (st) st.reserve = Math.min((def?.reserveMax || 180), st.reserve + (wid === 'qsz92' ? 30 : 30));
      }
      notes.push('弹药补给');
    }
  }
  return notes.join(' / ');
}

function awardKillSalvage(bot) {
  if (!weapons) return;
  weapons.armorPlates = Math.min(6, (weapons.armorPlates || 0) + 1);
  const curId = weapons.activeId;
  const refId = (curId === 'karambit' || curId === 'throwable') ? 'qbz191' : curId;
  if (weapons.inventory[refId]) {
    weapons.inventory[refId].reserve = Math.min(240, weapons.inventory[refId].reserve + 24);
  }
  if (weapons.inventory.qsz92) {
    weapons.inventory.qsz92.reserve = Math.min(90, weapons.inventory.qsz92.reserve + 15);
  }
  if (player.kills % 2 === 0) {
    weapons.medkits = Math.min(5, (weapons.medkits || 0) + 1);
    const tid = weapons.activeThrowable.id;
    weapons.throwableCounts[tid] = Math.min(4, (weapons.throwableCounts[tid] || 0) + 1);
  }
  if (bot?.role === 'juggernaut') {
    upgradeArmorTier(4, true);
    weapons.armorPlates = Math.min(6, (weapons.armorPlates || 0) + 2);
    showNotice('击败逆时巨像！缴获 Lv.4 金钟重甲 + 防弹插板！', 2800);
  }
}

function triggerPlayerUnstuck(manual = false) {
  if (!world?.collider || player.vehicle) return false;
  const headH = player.crouch ? 1.15 : 1.68;
  const res = world.collider.unstuckNearest(player.pos, headH);
  player.vel.set(0, 0, 0);
  player.grounded = true;
  player.parachute = false;
  player.fastRoping = false;
  player.vaultState = null;
  player.stepSmoothY = 0;
  player.coverBraced = false;
  player.coverPeekSmooth = 0;
  fastRopeMesh.visible = false;
  player._stuckCheckAcc = 0;
  player._stuckAnchor.copy(player.pos);
  showNotice(
    manual ? '已执行安全脱困定位，移至最近开阔通行点' : '检测到狭角阻滞，已自动微调脱困',
    manual ? 2000 : 1400
  );
  return res;
}

function triggerUseMedkit() {
  if (!weapons) return false;
  if (player.hp >= 86 && (player.armor < player.maxArmor || player.helmetHp < player.maxHelmet) && weapons.armorPlates > 0) {
    return triggerUseArmorPlate(false);
  }
  if (weapons.medkits <= 0) {
    if ((player.armor < player.maxArmor || player.helmetHp < player.maxHelmet) && weapons.armorPlates > 0) {
      return triggerUseArmorPlate(false);
    }
    showNotice('纳米修复包已用尽（每淘汰 2 名敌人或搜刮红箱自动补充）', 1800);
    return false;
  }
  weapons.medkits--;
  player.hp = Math.min(player.maxHp, player.hp + 65);
  player.armor = Math.min(player.maxArmor, player.armor + 25);
  player.helmetHp = Math.min(player.maxHelmet, player.helmetHp + 15);
  for (const k of Object.keys(player.parts)) player.parts[k] = Math.min(100, player.parts[k] + 70);
  showNotice(`已使用战术纳米修复包（HP +65 · 护甲 +25，剩余 ${weapons.medkits}）`);
  return true;
}

function triggerThrowGrenade(speedScale = 1.0) {
  if (!weapons || isLocalDriver()) return null;
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const orig = camera.position.clone().addScaledVector(dir, 0.7);
  let g = weapons.throwGrenade(orig, dir, player.id, player.team, speedScale);
  if (!g) {
    // Auto-select next non-empty throwable type when current count hits 0
    for (let k = 0; k < 4; k++) {
      const next = weapons.cycleThrowable(1);
      if ((weapons.throwableCounts[next.id] || 0) > 0) {
        g = weapons.throwGrenade(orig, dir, player.id, player.team, speedScale);
        break;
      }
    }
  }
  if (g) {
    net?.sendGrenade?.(g);
    const modeTag = speedScale < 0.64 ? '低抛' : speedScale < 0.88 ? '中抛' : '远投';
    showNotice(`${modeTag} ${g.def.name}（余 ${weapons.throwableCounts[g.def.id] || 0}）`, 1600);
    if (weapons.activeId === 'throwable' && (weapons.throwableCounts[g.def.id] || 0) <= 0) {
      for (let k = 0; k < 4; k++) {
        const next = weapons.cycleThrowable(1);
        if ((weapons.throwableCounts[next.id] || 0) > 0) break;
      }
    }
  } else {
    showNotice('所有战术投掷物已耗尽（搜刮物资箱或淘汰敌人补给）', 1600);
  }
  return g;
}

function enterVehicle(v, preferredSeat = -1) {
  if (!v) return false;
  if (player.vehicle && player.vehicle !== v) exitVehicle(false);
  if (player.transitRide) player.transitRide = null;
  if (player.ziplineRide) player.ziplineRide = null;
  const wantSeat = preferredSeat >= 0 ? preferredSeat : (v.seats?.[0] && !String(v.seats[0]).startsWith('bot_') ? -1 : 0);
  const seatIdx = vehicles.enterSeat(v, player.id, wantSeat);
  if (seatIdx < 0) {
    showNotice(`${v.spec.name} 座位已满（${vehicles.countOccupants(v)}/${v.seats.length}）`, 1800);
    return false;
  }
  closeLootDrawer();
  grenadeAiming = false;
  player.vehicle = v;
  player.vehicleSeat = seatIdx;
  player.ads = false;
  player.awpZoomStage = 0;
  player.parachute = false;
  player.fastRoping = false;
  player.vaultState = null;
  player.stepSmoothY = 0;
  player.coverBraced = false;
  player.coverPeekSmooth = 0;
  fastRopeMesh.visible = false;
  if (seatIdx === 0) v.aiDriveInput = null;
  touchHud.setVehicleDomain(v.domain, seatIdx);
  vehicles?.setCockpitMode(seatIdx === 0 ? v : null, player.operatorId);
  const boarded = director?.boardFriendlySquadmates?.(v, vehicles, player.pos, 48) || [];
  const occ = vehicles.countOccupants(v);
  const seatLbl = v.spec.seats?.[seatIdx]?.label || `座位${seatIdx + 1}`;
  const mateNote = boarded.length > 0 ? ` · ${boarded.length} 名队友已自动登车` : '';
  showNotice(`已登车：${v.spec.name} [${seatLbl} · ${occ}/${v.seats.length}]${mateNote}（F1-F${v.seats.length}/C 换座 · H 召队友 · E 离车）`, 2800);
  if (player.operatorId.startsWith('xiaoyizi')) triggerLocalVoice('drive', { cooldownMs: 5000 });
  hudAcc = 1.0;
  return true;
}

function switchLocalVehicleSeat(targetIdx) {
  const v = player.vehicle;
  if (!v) return -1;
  const nextIdx = vehicles.switchSeat(v, player.id, targetIdx);
  if (nextIdx < 0 || nextIdx === player.vehicleSeat) return player.vehicleSeat;
  player.vehicleSeat = nextIdx;
  if (nextIdx === 0) {
    v.aiDriveInput = null;
    player.ads = false;
    player.awpZoomStage = 0;
    grenadeAiming = false;
    vehicles?.setCockpitMode(v, player.operatorId);
  } else {
    vehicles?.setCockpitMode(null);
    const tSt = vehicles.getSeatTurret(v, nextIdx);
    player.ads = false;
    player.awpZoomStage = 0;
    grenadeAiming = false;
    player.yaw = v.yaw + (tSt?.rig?.defaultYaw || 0);
    if (tSt) player.pitch = 0.02;
    // If Seat 0 is vacant and an AI teammate is riding with us, slide AI into Seat 0 to chauffeur!
    if (!v.seats[0]) {
      const aiIdx = v.seats.findIndex((s, i) => i > 0 && s && String(s).startsWith('bot_'));
      if (aiIdx > 0) vehicles.switchSeat(v, v.seats[aiIdx], 0);
    }
  }
  touchHud.setVehicleDomain(v.domain, nextIdx);
  const seatLbl = v.spec.seats?.[nextIdx]?.label || `座位${nextIdx + 1}`;
  const tStNow = vehicles.getSeatTurret(v, nextIdx);
  const aiDriver = v.seats[0] && String(v.seats[0]).startsWith('bot_');
  showNotice(
    nextIdx === 0
      ? `已切换至 [${seatLbl}]（WASD 驾驶 · E 离车 · Alt+P 开启 AI 代驾）`
      : tStNow
      ? `已就位 [${seatLbl}]：${tStNow.spec.name}（LMB 倾泻火力 · RMB 稳镜变焦${aiDriver ? ' · AI 代驾中' : ''} · F1 回主驾）`
      : `已切换至 [${seatLbl}]（车内 1P 自由瞄准开火${aiDriver ? ' · AI 队友代驾中' : ''} · F1 回主驾）`,
    2500
  );
  return nextIdx;
}

function exitVehicle(autoParachute = true) {
  const v = player.vehicle;
  if (!v) return;
  vehicles.leaveSeat(v, player.id);
  player.vehicle = null;
  player.vehicleSeat = -1;
  player.ads = false;
  player.awpZoomStage = 0;
  touchHud.setVehicleDomain(null, -1);
  vehicles?.setCockpitMode(null);
  audio.updateVehicleAudio(0.016, null, false);
  // Disembark AI squadmates alongside the player if no other human peer remains in the vehicle
  const hasHumanPeer = v.seats.some((s) => s && !String(s).startsWith('bot_'));
  if (!hasHumanPeer) {
    director?.disembarkSquadmates?.(v, vehicles, world.collider);
  }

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
  const agl = player.pos.y - groundY;
  const isRotorAir = v.type === 'heli' || v.type === 'vtol';
  if (isRotorAir && agl >= 3.5 && agl <= 28.0) {
    player.fastRoping = true;
    player.fastRopeDrops++;
    player.parachute = false;
    player.grounded = false;
    player.vel.set(0, -9.6, 0);
    deployFastRopeLine(
      player.pos.x - Math.sin(player.yaw) * 0.36,
      player.pos.z - Math.cos(player.yaw) * 0.36,
      v.pos.y + 0.85,
      groundY
    );
    audio.playFastRope(0);
    showNotice('战术索降突入中 · 可全程举枪开火 · 零坠落伤害！', 2200);
  } else if (autoParachute && agl > (isRotorAir ? 28.0 : 12.0)) {
    player.fastRoping = false;
    player.parachute = true;
    player.grounded = false;
    showNotice('高空离机 · 自动展开 HALO 战术降落伞！');
  } else if (chosen.side === 'roof') {
    player.fastRoping = false;
    player.grounded = false;
  } else {
    player.fastRoping = false;
    player.pos.y = Math.max(groundY + 0.05, v.pos.y);
    player.grounded = true;
  }
  hudAcc = 1.0;
}

function syncAssistUI() {
  const btn = $('btnAssist');
  if (btn) {
    btn.textContent = player.assistMode ? '辅助:开' : '硬核:CS';
    btn.classList.toggle('active', player.assistMode);
  }
  const sel = $('optAssist');
  if (sel) sel.value = player.assistMode ? 'on' : 'off';
  if (weapons) weapons.autoReloadOnEmpty = player.assistMode;
}

function toggleAssistMode(forceVal = null, silent = false) {
  player.assistMode = typeof forceVal === 'boolean' ? forceVal : !player.assistMode;
  syncAssistUI();
  if (!silent) {
    showNotice(
      player.assistMode
        ? '零门槛智能辅助：开启（轻磁吸瞄准 · 后坐减半 · 走近自拾 · 空仓自换 · 危急自愈）'
        : '已切换硬核原味模式（纯手动压枪 · 手动换弹 · 完整搜索柜）',
      2600
    );
  }
  return player.assistMode;
}

function findAimAssistDir(origin, rawDir, maxDeg = 3.2, maxDist = 92) {
  if (!director?.bots && !net?.peers?.size) return null;
  const minDot = Math.cos((maxDeg * Math.PI) / 180);
  let bestActor = null;
  let bestDot = minDot;
  let bestDist = maxDist;
  const checkList = (list) => {
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      if (!a || !a.alive || a.id === player.id) continue;
      if (a.team === player.team && player.team !== 'ffa') continue;
      _assistTarget.set(a.pos.x, a.pos.y + (a.crouch ? 0.94 : 1.34), a.pos.z);
      _assistToBot.subVectors(_assistTarget, origin);
      const dist = _assistToBot.length();
      if (dist < 1.2 || dist > maxDist) continue;
      _assistToBot.divideScalar(dist);
      const dot = _assistToBot.dot(rawDir);
      if (dot > bestDot) {
        bestDot = dot;
        bestActor = a;
        bestDist = dist;
      }
    }
  };
  checkList(director?.bots);
  if (net?.getRemoteActors) checkList(net.getRemoteActors());
  if (!bestActor) return null;

  _assistTarget.set(bestActor.pos.x, bestActor.pos.y + (bestActor.crouch ? 0.94 : 1.34), bestActor.pos.z);
  _assistDir.subVectors(_assistTarget, origin).normalize();
  const wallHit = world.collider.raycastWorld(origin, _assistDir, Math.max(0.5, bestDist - 0.35), _assistHit);
  if (wallHit) return null;

  const pull = player.ads ? 0.78 : 0.65;
  _assistDir.lerpVectors(rawDir, _assistDir, pull).normalize();
  return { dir: _assistDir, actor: bestActor, dist: bestDist };
}

function summonSmartVehicle(preferAir = false) {
  if (player.vehicle) {
    exitVehicle(true);
    return;
  }
  if (preferAir) {
    deployVehiclePreset('heli');
    showNotice('一键空运：已就近召唤武装直升机（Space 拉升 · Shift 涡轴加速 · E 跳伞 · F1-F4 换座开火）', 2600);
    return;
  }
  if (player.inWater || player.swimming) {
    const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
    const spawnPos = new THREE.Vector3(player.pos.x + fwd.x * 3.0, WATER_Y, player.pos.z + fwd.z * 3.0);
    const boat = vehicles.spawn('boat', spawnPos, player.yaw);
    enterVehicle(boat);
    showNotice('一键水上召艇：高速快艇已贴身就绪（WASD 驾驶 · Shift 冲浪）', 2400);
    return;
  }
  const nearVeh = vehicles.findNearest(player.pos, 9.5);
  if (nearVeh) {
    enterVehicle(nearVeh);
    return;
  }
  const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const fxS = -Math.sin(player.yaw), fzS = -Math.cos(player.yaw);
  const isClear3Sphere = (p) => (
    !world.collider.blocked(p.x, p.y + 0.35, p.z, 1.8, 0.96) &&
    !world.collider.blocked(p.x + fxS * 1.35, p.y + 0.35, p.z + fzS * 1.35, 1.7, 0.94) &&
    !world.collider.blocked(p.x - fxS * 1.30, p.y + 0.35, p.z - fzS * 1.30, 1.7, 0.94)
  );
  let dropPos = player.pos.clone().addScaledVector(fwd, 5.2);
  if (!isClear3Sphere(dropPos)) {
    const candidates = [3.6, 2.4, -4.2];
    for (const d of candidates) {
      const cand = player.pos.clone().addScaledVector(fwd, d);
      if (isClear3Sphere(cand)) { dropPos = cand; break; }
    }
  }
  const v = vehicles.spawn('suv', dropPos, player.yaw);
  enterVehicle(v);
  showNotice('一键召车：战术 SUV 已贴身部署并上车（F4 车顶重机枪 · Alt+P 开启 AI 代驾 · E 离车）', 2600);
}

function engageAiChauffeur(customDest = null, customLabel = null) {
  if (!director || !vehicles) return null;
  if (customDest) {
    director.setNavWaypoint(customDest, customLabel || '自定义导航点');
  } else if (!director.navWaypoint?.active) {
    const obj = getCachedTacticalObjective();
    const fallbackStop = TACTICAL_STOPS[5] || TACTICAL_STOPS[0];
    const destPos = obj?.pos ? obj.pos.clone() : siteToWorld(fallbackStop.x, fallbackStop.y, fallbackStop.z);
    const destLbl = obj?.shortLabel || fallbackStop.name;
    director.setNavWaypoint(destPos, destLbl);
  }

  if (!player.vehicle) {
    summonSmartVehicle(false);
  }
  const v = player.vehicle;
  if (!v) return null;

  // Ensure an Alpha AI squadmate is onboard to take Seat 0
  director.ensureChauffeurInVehicle(v, vehicles, player.pos);

  // Move local player into the vehicle's mounted Heavy Turret / Gatling seat (or Seat 1 on coupe)
  const turretSeat = vehicles.findFirstTurretSeat(v);
  const targetSeat = turretSeat > 0 ? turretSeat : 1;
  if (player.vehicleSeat !== targetSeat) {
    switchLocalVehicleSeat(targetSeat);
  }
  if (!v.seats[0] || !String(v.seats[0]).startsWith('bot_')) {
    director.ensureChauffeurInVehicle(v, vehicles, player.pos);
  }

  const tSt = getLocalTurret();
  const seatLbl = v.spec.seats?.[player.vehicleSeat]?.label || `座位${player.vehicleSeat + 1}`;
  const navLbl = director.navWaypoint?.label || '战术巡航';
  showNotice(
    `AI 代驾已接管主驾 → 正驶往「${navLbl}」· 你已就位 [${seatLbl}]${tSt ? `（${tSt.spec.name} · LMB开火 / RMB稳镜）` : ''}`,
    3200
  );
  return {
    vehicleId: v.id,
    seatIdx: player.vehicleSeat,
    turretId: tSt?.spec?.id || null,
    destLabel: navLbl,
    aiDriverId: v.seats[0] || null,
  };
}

function toggleLocalVehicleLights(forceState = null) {
  if (!player.vehicle || !vehicles) return false;
  const v = player.vehicle;
  if (typeof forceState === 'boolean') {
    if (Boolean(v.headlightsOn) !== forceState) vehicles.toggleHeadlights(v, audio);
  } else {
    vehicles.toggleHeadlights(v, audio);
  }
  const isAir = v.domain === 'air' || v.domain === 'space';
  touchHud?.setVehicleLightState?.(Boolean(v.headlightsOn), isAir);
  hudAcc = 1.0;
  showNotice(
    v.headlightsOn
      ? (isAir ? '已开启机腹战术探照灯（128m 下视强光）' : '已开启战术远光车灯（56m 强光照明）')
      : (isAir ? '已关闭机腹战术探照灯' : '已关闭战术远光车灯'),
    1600
  );
  return Boolean(v.headlightsOn);
}

function triggerDriverNanoRepair() {
  if (!isLocalDriver() || !player.vehicle) return null;
  const rep = vehicles.repairVehicle(player.vehicle, audio);
  if (rep.ok) {
    const partsFixed = [];
    if (rep.restoredTires > 0) partsFixed.push(`补胎×${rep.restoredTires}`);
    if (rep.restoredRotor) partsFixed.push('尾桨重装');
    const extra = partsFixed.length ? `${partsFixed.join(' · ')} · ` : '';
    showNotice(`纳米修复完成：${extra}装甲 ${rep.hp}/${rep.maxHp}`, 2200);
  } else if (rep.reason === 'cooldown') {
    showNotice(`纳米修复充能中（还剩 ${rep.remaining.toFixed(1)}s）`, 1500);
  } else if (rep.reason === 'full') {
    showNotice('当前载具车体与轮胎完好，无需修复', 1400);
  }
  return rep;
}

// V8.5 High-Rise Express Tactical Elevators (丹阳市人民医院 1F⇄58m停机坪 & 金鹰天地 1F→68m云端连廊→96m停机坪→1F)
const DANYANG_ELEVATORS = [
  {
    id: 'hospital_1f_to_58m',
    label: '乘人民医院急诊直梯登顶 58m 天台停机坪',
    x: 878.0, y: -0.30, z: -172.0, radius: 14.0, yTol: 5.0,
    dst: [865.5, 58.18, -179.42],
    msg: '直梯已直达 丹阳市人民医院 15F · 58m 战术停机坪！',
  },
  {
    id: 'hospital_58m_to_1f',
    label: '乘直梯返回 人民医院 1F 急诊大厅',
    x: 865.5, y: 58.15, z: -179.42, radius: 7.0, yTol: 4.5,
    dst: [878.0, -0.25, -168.0],
    msg: '直梯已返回 丹阳市人民医院 1F 急诊大厅！',
  },
  {
    id: 'golden_eagle_1f_to_68m',
    label: '乘金鹰观光高速直梯前往 68m 云端玻璃连廊',
    x: 3021.08, y: -0.35, z: 766.0, radius: 28.0, yTol: 5.5,
    dst: [3021.08, 68.18, 780.23],
    msg: '观光直梯已抵达 金鹰天地 · 68m 云端玻璃连廊！',
  },
  {
    id: 'golden_eagle_68m_to_96m',
    label: '乘顶层直梯直达 96m 金鹰云端停机坪',
    x: 3021.08, y: 68.15, z: 780.23, radius: 14.0, yTol: 4.5,
    dst: [3011.0, 96.18, 780.23],
    msg: '直梯已直达 金鹰天地 24F · 96m 全城最高云端停机坪！',
  },
  {
    id: 'golden_eagle_96m_to_1f',
    label: '乘直梯返回 金鹰天地 1F 奢尚商业中庭',
    x: 3011.0, y: 96.15, z: 780.23, radius: 6.5, yTol: 4.5,
    dst: [3021.08, -0.30, 768.0],
    msg: '直梯已返回 金鹰天地 1F 商业中庭！',
  },
];

function findNearestDanyangElevator(pos) {
  if (!pos) return null;
  for (let i = 0; i < DANYANG_ELEVATORS.length; i++) {
    const el = DANYANG_ELEVATORS[i];
    if (Math.abs(pos.y - el.y) <= el.yTol && Math.hypot(pos.x - el.x, pos.z - el.z) <= el.radius) {
      return el;
    }
  }
  return null;
}

function useDanyangElevator(el = null) {
  const target = el || findNearestDanyangElevator(player.pos);
  if (!target) return { ok: false, reason: 'no_elevator_nearby' };
  if (player.vehicle) exitVehicle(false);
  player.pos.set(target.dst[0], target.dst[1], target.dst[2]);
  player.vel.set(0, 0, 0);
  player.grounded = true;
  player.vaultState = null;
  audio?.playUiClick?.();
  showNotice(target.msg, 2400);
  return { ok: true, id: target.id, dst: target.dst };
}

function boardPublicTransit(transit = null) {
  const lt = world.danyangCity?.liveTraffic;
  const target = transit || lt?.findNearestBoardableTransit?.(player.pos);
  if (!target) return { ok: false, reason: 'no_transit_nearby' };
  if (player.vehicle) exitVehicle(false);
  closeLootDrawer();
  player.transitRide = {
    kind: target.kind,
    busIdx: target.busIdx ?? -1,
    wupengIdx: target.wupengIdx ?? -1,
    carOffsetX: target.carOffsetX ?? 0,
    label: target.label,
  };
  player.vel.set(0, 0, 0);
  player.grounded = true;
  player.swimming = false;
  player.inWater = false;
  player.vaultState = null;
  audio?.playUiClick?.();
  showNotice(`已${target.label}（360° 自由观景/持枪警戒 · 按 E 随时安全下车）`, 2800);
  hudAcc = 1.0;
  return { ok: true, kind: target.kind, label: target.label };
}

function exitPublicTransit(autoMsg = null) {
  if (!player.transitRide) return false;
  const ride = player.transitRide;
  const lt = world.danyangCity?.liveTraffic;
  const pose = lt?.getTransitRidePose?.(ride);
  player.transitRide = null;
  if (ride.kind === 'crh380a') {
    // Disembark cleanly onto Danyang Station Platform 2 (+1.36m) if near station, else nearest dry trackside apron!
    const nearStation = pose && Math.abs(pose.x - 1076.26) < 125;
    const dropX = nearStation ? THREE.MathUtils.clamp(pose.x, 960, 1190) : 1076.26;
    const dropZ = -1425.0;
    const safe = world.collider.spawn(dropX, dropZ, 1.38);
    player.pos.copy(safe);
  } else if (pose) {
    const rx = Math.cos(pose.yaw), rz = -Math.sin(pose.yaw);
    const cand = world.collider.spawn(pose.x + rx * 3.8, pose.z + rz * 3.8, -0.45);
    player.pos.copy(cand);
  }
  player.vel.set(0, 0, 0);
  player.grounded = true;
  player.vaultState = null;
  audio?.playUiClick?.();
  showNotice(autoMsg || '已安全下车，回到丹阳街头！', 2000);
  hudAcc = 1.0;
  return true;
}

function startZiplineRide(anchor = null) {
  const target = anchor || world.ziplines?.findNearestAnchor?.(player.pos, 3.8);
  if (!target) return { ok: false, reason: 'no_zipline_nearby' };
  if (player.vehicle) exitVehicle(false);
  if (player.transitRide) player.transitRide = null;
  closeLootDrawer();
  const ride = world.ziplines.createRideState(target);
  if (!ride) return { ok: false, reason: 'invalid_zipline' };
  player.ziplineRide = ride;
  player.ziplineRides = (player.ziplineRides || 0) + 1;
  player.ziplineSafeTimer = 3.2;
  player.grounded = false;
  player.parachute = false;
  player.fastRoping = false;
  player.vaultState = null;
  player.swimming = false;
  player.diving = false;
  player.crouch = false;
  player.toggleCrouch = false;
  player.yaw = ride.yaw;
  player.pitch = THREE.MathUtils.clamp(Math.asin(THREE.MathUtils.clamp(ride.dir.y || 0, -0.8, 0.8)) - 0.05, -0.42, 0.25);
  audio?.playZiplineSlide?.(0);
  showNotice(`挂钩滑索疾行：${ride.label}（途中 360° 自由开火 · Space 空中跃下免摔伤）`, 2400);
  hudAcc = 1.0;
  return { ok: true, id: ride.id, label: ride.label, fromEnd: ride.fromEnd, length: +ride.length.toFixed(1) };
}

function exitZiplineRide(jumpDetach = false, arrived = false) {
  if (!player.ziplineRide) return false;
  const ride = player.ziplineRide;
  player.ziplineRide = null;
  player.ziplineSafeTimer = 2.8;
  player.fastRopeCombatWindow = 5.0;
  if (arrived) {
    const safe = world.collider.spawn(ride.endPos.x, ride.endPos.z, ride.endPos.y + 0.08);
    player.pos.copy(safe);
    player.vel.set(0, 0, 0);
    player.grounded = true;
    vfx?.spawnImpact?.(player.pos.clone(), new THREE.Vector3(0, 1, 0), 'stone', 0.72);
    showNotice(`跨街滑索抵达：${ride.label}（5.0s 突入破敌高光窗口已激活）`, 2000);
  } else if (jumpDetach) {
    player.vel.set(ride.dir.x * 8.5, 4.2, ride.dir.z * 8.5);
    player.grounded = false;
    player.justJumpedTimer = 0.14;
    showNotice('空中脱钩跃下！滑索落体免伤保护已激活', 1600);
  } else {
    player.vel.set(ride.dir.x * 4.5, 0.8, ride.dir.z * 4.5);
    player.grounded = false;
  }
  hudAcc = 1.0;
  return true;
}

/**
 * V9.0 零门槛「一键战术集结」(F2 / #btnQuickRally):
 * 自动选定最近的高价值红箱 / 撤离点 / 争夺据点 / 空投 / 活跃战区，空降安全掩体侧翼并点亮 3D 导航路标！
 */
function triggerQuickRally() {
  if (!director || !world?.collider) return { ok: false, reason: 'not_ready' };
  closeAllModals();
  closeLootDrawer();
  if (player.vehicle) exitVehicle(false);
  if (player.transitRide) player.transitRide = null;
  if (player.ziplineRide) player.ziplineRide = null;

  let targetPos = null;
  let targetLabel = '战术前沿';
  let rallyKind = 'combat';
  let standOff = 22;

  if (director.mode === 'hazard' && director.bagValue >= 80000 && director.extractionZones?.length) {
    let bestEz = null, bestD = Infinity;
    for (const ez of director.extractionZones) {
      const d = Math.hypot(ez.pos.x - player.pos.x, ez.pos.z - player.pos.z);
      if (d < bestD) { bestD = d; bestEz = ez; }
    }
    if (bestEz) {
      targetPos = bestEz.pos;
      targetLabel = `绿烟撤离 · ${bestEz.label}`;
      rallyKind = 'extract';
      standOff = 12;
    }
  }
  if (!targetPos && director.mode === 'hazard' && director.lootBoxes?.length) {
    let bestBox = null, bestD = Infinity;
    for (const box of director.lootBoxes) {
      if (box.opened) continue;
      const d = Math.hypot(box.pos.x - player.pos.x, box.pos.z - player.pos.z);
      if (d > 10 && d < bestD) { bestD = d; bestBox = box; }
    }
    if (bestBox) {
      targetPos = bestBox.pos;
      targetLabel = bestBox.label || '梦核高价值物资箱';
      rallyKind = 'loot';
      standOff = 5.5;
    }
  }
  if (!targetPos && director.mode === 'havoc' && director.sectors?.length) {
    const sec = director.sectors.find((s) => s.owner !== player.team) || director.sectors[0];
    if (sec?.pos) {
      targetPos = sec.pos;
      targetLabel = `${sec.code} 区 · ${sec.label || '战略据点'}`;
      rallyKind = 'sector';
      standOff = 24;
    }
  }
  if (!targetPos && director.mode === 'pubg' && director.airdrops?.length) {
    const drop = director.airdrops.find((a) => !a.looted);
    if (drop?.pos) {
      targetPos = drop.pos;
      targetLabel = '超级空投补给点';
      rallyKind = 'airdrop';
      standOff = 14;
    }
  }
  if (!targetPos && director.bots?.length) {
    let bestBot = null, bestD = Infinity;
    for (const b of director.bots) {
      if (!b.alive || b.team === player.team) continue;
      const d = Math.hypot(b.pos.x - player.pos.x, b.pos.z - player.pos.z);
      if (d > 12 && d < bestD) { bestD = d; bestBot = b; }
    }
    if (bestBot) {
      targetPos = bestBot.pos;
      targetLabel = `交火热点（${bestBot.name}）`;
      rallyKind = 'combat';
      standOff = 24;
    }
  }
  if (!targetPos) {
    const fallback = TACTICAL_STOPS.find((s) => s.id === 'chengda_square') || TACTICAL_STOPS[0];
    targetPos = fallback.world ? new THREE.Vector3(...fallback.world) : siteToWorld(...fallback.site);
    targetLabel = fallback.name;
    standOff = 6;
  }

  let safePos = null;
  const baseAngles = [0, 0.75, -0.75, 1.57, -1.57, 2.35, -2.35, Math.PI];
  for (let ai = 0; ai < baseAngles.length; ai++) {
    const ang = baseAngles[ai];
    const cx = targetPos.x + Math.sin(ang) * standOff;
    const cz = targetPos.z + Math.cos(ang) * standOff;
    const fy = world.collider.floorAt(cx, cz, (targetPos.y || 0) + 4.0, -2.0);
    if (fy !== null && fy > WATER_Y + 0.15 && !world.collider.blocked(cx, fy, cz, 1.68)) {
      safePos = new THREE.Vector3(cx, fy, cz);
      break;
    }
  }
  if (!safePos) {
    safePos = world.collider.spawn(targetPos.x + 3.2, targetPos.z + 3.2, (targetPos.y || 0) + 0.3);
  }
  player.pos.copy(safePos);
  player.vel.set(0, 0, 0);
  player.grounded = true;
  player.inWater = false;
  player.swimming = false;
  player.diving = false;
  player.vaultState = null;
  player.yaw = Math.atan2(player.pos.x - targetPos.x, player.pos.z - targetPos.z);
  player.pitch = -0.04;
  player.quickRallies = (player.quickRallies || 0) + 1;
  director.setNavWaypoint?.(targetPos, targetLabel, world.collider);
  audio?.playUiClick?.();
  const distM = Math.round(Math.hypot(targetPos.x - player.pos.x, targetPos.z - player.pos.z));
  showNotice(`一键战术集结：已部署至「${targetLabel}」侧翼（距目标 ${distM}m）！`, 2600);
  hudAcc = 1.0;
  return {
    ok: true,
    kind: rallyKind,
    targetLabel,
    distToTarget: distM,
    pos: { x: +player.pos.x.toFixed(2), y: +player.pos.y.toFixed(2), z: +player.pos.z.toFixed(2) },
  };
}

function triggerInteract(forceManualDrawer = false) {
  if (activeLootBox) {
    const box = activeLootBox;
    const { gained, count } = director.takeAllFromBox(box);
    const gearMsg = applyPendingGearDrops();
    if (count > 0) showNotice(`一键收入 ${count} 件物资 (+₩${gained.toLocaleString()})${gearMsg ? ` · ${gearMsg}` : ''}`, 2200);
    notifyLootOpenedIfEmpty(box);
    closeLootDrawer();
    return;
  }
  if (player.ziplineRide) {
    exitZiplineRide(false);
    return;
  }
  if (player.transitRide) {
    exitPublicTransit();
    return;
  }
  if (player.vehicle) {
    exitVehicle(true);
    return;
  }
  // Priority 0 (V5.3+V5.4): [E] Live Grenade Counter-Throwback (以彼之道) + Multiplayer Claim Sync
  const nearThrowback = weapons?.findNearestThrowbackGrenade?.(player.pos, player.team, 2.95);
  if (nearThrowback) {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    weapons.throwbackGrenade(nearThrowback.grenade, dir, 'local', player.team);
    net?.sendGrenadeClaim?.(nearThrowback.grenade);
    player.throwbacks++;
    showNotice('以彼之道！已将活雷反投掷出！', 1900);
    return;
  }
  // Priority 0.5 (V7.6+V8.0): Underwater Dragon King Altar (砚池/练湖/大运河水底 · 龙王菜单!)
  const nearShrine = world?.dragonShrine?.findNearestShrine?.(player.pos, 5.8);
  if (nearShrine) {
    openDragonKingModal(nearShrine);
    return;
  }
  // Priority 0.7 (V8.5): High-Rise Danyang Express Elevators (医院 1F⇄58m & 金鹰 1F→68m→96m→1F)
  const nearElev = findNearestDanyangElevator(player.pos);
  if (nearElev) {
    useDanyangElevator(nearElev);
    return;
  }
  // Priority 0.85 (V9.0): 12 Bidirectional Cross-Street & Rooftop Tactical Ziplines!
  const nearZip = world.ziplines?.findNearestAnchor?.(player.pos, 3.6);
  if (nearZip) {
    startZiplineRide(nearZip);
    return;
  }
  // Priority 1: Hazard Operations Dreamcore Supply Case
  if (director.mode === 'hazard') {
    const nearBox = director.findNearestLootBox(player.pos, 4.8);
    if (nearBox) {
      if (player.assistMode && !forceManualDrawer) {
        const { gained, count } = director.takeAllFromBox(nearBox);
        const gearMsg = applyPendingGearDrops();
        if (count > 0) showNotice(`一键搜刮：${nearBox.label} ×${count} (+₩${gained.toLocaleString()})${gearMsg ? ` · ${gearMsg}` : ''}`, 2200);
        notifyLootOpenedIfEmpty(nearBox);
        return;
      }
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
  // Priority 2.5 (V8.7): Nearby Danyang Municipal Bus (1/2/6/19路) or Dwelling Track-2 CRH380A Express Train!
  const nearTransit = world.danyangCity?.liveTraffic?.findNearestBoardableTransit?.(player.pos);
  if (nearTransit) {
    boardPublicTransit(nearTransit);
    return;
  }
  // Priority 3: PUBG Airdrop Crate
  for (const d of director.airdrops) {
    if (!d.looted && player.pos.distanceTo(d.pos) < 4.5) {
      d.looted = true;
      d.group.visible = false;
      weapons.resupplyAll();
      upgradeArmorTier(3, true);
      showNotice('已开启超级空投补给箱：全弹药 + 全投掷物 + Lv.3 青花护甲与防弹插板补满！');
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
    showNotice('天梭 SSTO 已抵达 SDZ-LEO 近地轨道空间站 (2,065m)！按 E 可执行 HALO 再入跳伞 · F1-F4 换座');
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
    showNotice('已部署至 练湖生态湿地开阔水域 · 高速快艇就绪！');
    return;
  }
  if (code === 'boat_canal') {
    const boat = vehicles.spawn('boat', new THREE.Vector3(1836, WATER_Y, 48), 0.24);
    enterVehicle(boat);
    showNotice('已部署至 京杭大运河 · 万善塔畔航道，可自由穿行万善大桥桥洞与九曲河闸！');
    return;
  }
  const existing = vehicles.vehicles.find(
    (x) => x.type === code && vehicles.countOccupants(x) === 0 && x.pos.distanceTo(player.pos) < 34
  );
  if (existing) {
    enterVehicle(existing);
    return;
  }
  const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  const dist = code === 'shuttle' ? 11.0 : (code === 'vtol' || code === 'heli') ? 8.0 : 5.5;
  const dropPos = player.pos.clone().addScaledVector(fwd, dist);
  if (vehicles.vehicles.some((x) => x.pos.distanceTo(dropPos) < 14)) {
    dropPos.addScaledVector(right, 8.5);
  }
  const v = vehicles.spawn(code, dropPos, player.yaw);
  enterVehicle(v);
}

function handleCombatActorHit(ev) {
  if (!ev?.target) return;
  if (ev.target.id === 'local') {
    applyPlayerDamage(ev.rawDamage, ev.isThermite ? '铝热燃烧弹' : ev.attackerId, ev.point, ev.zone, ev.bodyPart, ev.dir);
  } else if (ev.target.avatar && ev.target.id.startsWith('bot_')) {
    const res = director.damageBot(
      ev.target,
      ev.rawDamage,
      ev.zone,
      ev.attackerId,
      (bot, killerId, head) => {
        if (killerId === 'local') {
          player.kills++;
          if (head) player.headshotKills++;
          if (ev.penetrated) player.wallbangKills++;
          if (player.fastRoping || (player.fastRopeCombatWindow || 0) > 0) player.fastRopeKills++;
          const widKey = ev.weaponId || weapons?.activeId || 'qbz191';
          player.weaponKills[widKey] = (player.weaponKills[widKey] || 0) + 1;
          director.triggerWanted(1, player.pos);
          audio.playHitConfirm(head, true);
          awardKillSalvage(bot);
          registerLocalHighlightKill(bot, {
            head,
            isBackstab: !!ev.isBackstab,
            isWallbang: !!ev.penetrated,
            isTurret: String(ev.weaponId || '').startsWith('turret_'),
            weaponLabel: ev.weaponId,
          });
          if (player.operatorId.startsWith('xiaoyizi')) {
            triggerLocalVoice(head ? 'headshot' : 'kill', { cooldownMs: 2500 });
          }
        }
        const tag = ev.penetrated
          ? (head ? '[穿墙爆头]' : '[穿墙解构]')
          : ev.isBackstab ? '[爪刀背刺解构]' : ev.isMelee ? '[爪刀近战解构]' : ev.isThermite ? '[铝热熔甲解构]' : head ? '[爆头解构]' : '[梦核解构]';
        addKillfeed(`${killerId === 'local' ? player.name : killerId} ${tag} ${bot.name}`);
      },
      ev.dir,
      ev.bodyPart,
      { isThermite: !!ev.isThermite, isMelee: !!ev.isMelee }
    );
    if (ev.attackerId === 'local') {
      player.shotsHit++;
      player.damageDealt += Math.round(res.damage || ev.rawDamage || 0);
      const isHead = ev.zone === 'head' || !!ev.isBackstab;
      triggerHitMarker(isHead, { hitArmor: res.hitArmor, armorBroken: res.armorBroken, eliminated: res.eliminated });
      spawnFloatingHit(ev.point, res.damage, { head: isHead, hitArmor: res.hitArmor, armorBroken: res.armorBroken, eliminated: res.eliminated });
      if (res.armorBroken) audio.playArmorBreak();
      if (!res.eliminated) audio.playHitConfirm(isHead, false);
    }
  } else if (ev.attackerId === 'local') {
    player.shotsHit++;
    player.damageDealt += Math.round(ev.rawDamage || 0);
    const isHead = ev.zone === 'head' || !!ev.isBackstab;
    triggerHitMarker(isHead, { hitArmor: !isHead });
    spawnFloatingHit(ev.point, ev.rawDamage, { head: isHead, hitArmor: !isHead });
    audio.playHitConfirm(isHead, false);
    net.sendHit(ev.target.id, ev.rawDamage, ev.zone, ev.weaponId);
  }
}

function tryFireLocal(opts = {}) {
  if (!weapons || uiPaused || !player.alive) return;
  const localTurret = getLocalTurret();
  if (localTurret) {
    const v = player.vehicle;
    const tPose = vehicles.getTurretCameraPose(v, player.vehicleSeat, player.ads, _localTurretPose);
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const assisted = player.assistMode && tPose ? findAimAssistDir(tPose.muzzle, dir, player.ads ? 3.4 : 2.6, 130) : null;
    const res = vehicles.fireTurret(v, player.vehicleSeat, weapons, vfx, audio, player.id, player.team, {
      ads: player.ads,
      overrideDir: assisted ? assisted.dir : dir,
      listenerDist: 0,
      dt: opts.dt || 0.016,
    });
    if (res && !res.spooling) {
      player.shotsFired++;
      const kick = res.pitchKick * (player.assistMode ? 0.55 : 1.0);
      player.pitch = THREE.MathUtils.clamp(player.pitch + kick, -0.78, 0.85);
      player.recoilRecoverPitch = Math.min(0.08, player.recoilRecoverPitch + kick * 0.65);
      player.lastFireTime = performance.now();
      net?.sendFire?.(res.weaponId, res.origin, res.dir);
      if (res.overheated) showNotice(`${localTurret.spec.name} 枪管过热！正在高压泄压冷却…`, 1800);
    }
    return res;
  }
  if (isLocalDriver() && (player.vehicle.domain === 'air' || player.vehicle.domain === 'space')) {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const muzzle = player.vehicle.pos.clone().add(new THREE.Vector3(0, 1.4, 0)).addScaledVector(dir, 3.8);
    weapons.spawnExternalShot(player.id, player.team, 'akm', muzzle, dir, camera.position);
    vfx.spawnMuzzleFlash(muzzle);
    return;
  }
  if (isLocalDriver()) return;

  const cat = weapons.activeDef?.category;
  if (cat === 'MELEE') {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const orig = camera.position.clone().addScaledVector(dir, 0.25);
    const actors = director ? director.getCombatActors(player, net?.getRemoteActors?.() || []) : [];
    const mRes = weapons.meleeAttack(orig, dir, actors, vehicles, handleCombatActorHit, {
      heavy: !!opts.heavy,
      ownerId: player.id,
      team: player.team,
      destructibles: world.destructibles,
      onDestructibleExplosion: handleDestructibleExplosion,
    });
    if (mRes) {
      player.shotsFired++;
      player.lastFireTime = performance.now();
      playerAvatar.triggerFireKick(opts.heavy ? 1.25 : 0.95);
      // V5.9 Tactile 1P Karambit Slash & Impact Micro-Impulse + Multiplayer Slash Broadcast
      const punch = mRes.hit ? (mRes.isBackstab ? 0.036 : 0.022) : 0.010;
      player.hitPunchPitch = THREE.MathUtils.clamp(player.hitPunchPitch + (opts.heavy ? -punch : punch * 0.45), -0.09, 0.09);
      player.hitPunchRoll = THREE.MathUtils.clamp(player.hitPunchRoll + (weapons.meleeCombo === 1 ? -1 : 1) * punch, -0.08, 0.08);
      net?.sendFire?.('karambit', orig, dir);
    }
    return mRes;
  }
  if (cat === 'THROWABLE') {
    return triggerThrowGrenade(opts.heavy ? 0.52 : 1.0);
  }

  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const orig = camera.position.clone().addScaledVector(dir, player.firstPerson ? 0.52 : 1.15);
  const assisted = player.assistMode ? findAimAssistDir(orig, dir, player.ads ? 3.8 : 3.2, 92) : null;
  const fireDir = assisted ? assisted.dir : dir;
  const moveSpeed = Math.hypot(player.vel.x, player.vel.z);
  const fired = weapons.fire(orig, fireDir, {
    ads: player.ads,
    moveSpeed,
    grounded: player.grounded,
    crouch: player.crouch,
    ownerId: player.id,
    team: player.team,
  });
  if (fired) {
    player.shotsFired++;
    const recoilScale = (player.assistMode ? 0.66 : 1.0) * (player.coverBraced ? 0.58 : 1.0);
    const pitchKick = fired.pitchKick * recoilScale;
    const yawKick = fired.yawKick * recoilScale;
    player.pitch = THREE.MathUtils.clamp(player.pitch + pitchKick, -1.45, 1.45);
    player.yaw += yawKick;
    player.recoilRecoverPitch = Math.min(0.16, player.recoilRecoverPitch + pitchKick * 0.58);
    player.recoilRecoverYaw = THREE.MathUtils.clamp(player.recoilRecoverYaw + yawKick * 0.45, -0.08, 0.08);
    // V9.1.1 Visceral 1P Camera Concussion View-Punch & Micro-FOV Kick (recovers cleanly without hurting aim!)
    const punch = (fired.camPunch || 0.014) * (player.ads ? 0.62 : 1.0);
    player.hitPunchPitch = THREE.MathUtils.clamp(player.hitPunchPitch + punch, -0.095, 0.095);
    player.hitPunchRoll = THREE.MathUtils.clamp(player.hitPunchRoll + (Math.random() < 0.5 ? -1 : 1) * punch * 0.48, -0.065, 0.065);
    player.fireFovKick = Math.min(3.4, (player.fireFovKick || 0) + (fired.fovKick || 0.65) * (player.ads ? 0.55 : 1.0));
    player.lastFireTime = performance.now();
    playerAvatar.triggerFireKick();
    // Classic CS:GO AWP unscoping after bolt shot
    if (fired.weaponId === 'awm' && player.awpZoomStage > 0) {
      player.awpZoomStage = 0;
      player.ads = false;
    }
    net.sendFire(fired.weaponId, fired.origin, fired.dir);
    world?.danyangCity?.architect?.triggerStairwellSound?.(player.pos.x, player.pos.z, 26);
  }
  return fired;
}

function applyPlayerDamage(rawDmg, attackerName, fromPos, zone = 'torso', bodyPart = null, hitDir = null, attackerId = null, weaponId = null) {
  if (!player.alive) return;
  player._outOfCombatSec = 0;
  let dmg = rawDmg;
  if (player.shieldTimer > 0) dmg *= 0.25; // Energy Riot Shield blocks 75% incoming fire!
  const tier = ARMOR_TIERS[player.armorTier] || ARMOR_TIERS[2];
  let dealt;
  if (zone === 'head') {
    if (player.helmetHp > 0) {
      const absorbed = dmg * tier.headAbsorb;
      const prevHel = player.helmetHp;
      player.helmetHp = Math.max(0, player.helmetHp - Math.round(absorbed * 0.72));
      dealt = Math.max(2, Math.round(dmg - absorbed));
      if (prevHel > 0 && player.helmetHp <= 0) {
        audio.playArmorBreak();
        showNotice('防弹头盔已碎裂！按 K / 9 快速插入插板修复护具', 2100);
      }
    } else {
      dealt = Math.max(2, Math.round(dmg));
    }
  } else if (player.armor > 0) {
    const absorbed = dmg * tier.absorb;
    const prevArmor = player.armor;
    player.armor = Math.max(0, player.armor - Math.round(absorbed * 0.62));
    dealt = Math.max(2, Math.round(dmg - absorbed));
    if (prevArmor > 0 && player.armor <= 0) {
      audio.playArmorBreak();
      showNotice('护甲已碎！按 K / 9 快速插入陶瓷防弹插板', 2200);
    }
  } else {
    dealt = Math.max(2, Math.round(dmg));
  }
  player.hp -= dealt;
  player.damageFlash = 1.0;
  pulseVitalsInk('hit');
  addDirectionalDamageArc(fromPos, dealt);
  if (player.assistMode && player.hp > 0 && player.hp <= 36 && weapons && weapons.medkits > 0 && player._autoHealCd <= 0) {
    player._autoHealCd = 4.5;
    triggerUseMedkit();
    showNotice(`智能急救：生命危急自动使用纳米修复包（剩余 ${weapons.medkits}）`, 2200);
  }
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
    if (attackerId) {
      net?.sendElim?.(attackerId, attackerName || '联机干员', weaponId || 'qbz191', zone === 'head');
    } else {
      addKillfeed(`${attackerName} [梦核解构] ${player.name}`);
    }
    showNotice('已触发虚拟梦核解构退场 · 3 秒后自动重新部署…', 3000);
    setTimeout(() => {
      player.hp = player.maxHp;
      player.armor = player.maxArmor;
      player.helmetHp = player.maxHelmet;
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
let _lastCompassYaw = 1e9;
let _lastCompassX = 1e9;
let _lastCompassZ = 1e9;
let _lastCompassSnd = -1;
let _lastCompassMode = '';
let _lastCompassNav = '';

function drawCompass() {
  const sndCount = director?.soundEvents?.length || 0;
  const curMode = director?.mode || '';
  const curNav = director?.navWaypoint?.active ? `${Math.round(director.navWaypoint.pos.x)},${Math.round(director.navWaypoint.pos.z)}` : '';
  if (
    sndCount === 0 &&
    _lastCompassSnd === 0 &&
    curMode === _lastCompassMode &&
    curNav === _lastCompassNav &&
    Math.abs(player.yaw - _lastCompassYaw) < 0.0015 &&
    Math.abs(player.pos.x - _lastCompassX) < 0.35 &&
    Math.abs(player.pos.z - _lastCompassZ) < 0.35
  ) {
    return;
  }
  _lastCompassYaw = player.yaw;
  _lastCompassX = player.pos.x;
  _lastCompassZ = player.pos.z;
  _lastCompassSnd = sndCount;
  _lastCompassMode = curMode;
  _lastCompassNav = curNav;

  const w = compassCanvas.width, h = compassCanvas.height;
  compassCtx.clearRect(0, 0, w, h);

  // V3.8 Zero-shadowBlur Nano Banana Brass Astrolabe Curved Compass in Claude Serif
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
  compassCtx.strokeStyle = 'rgba(12, 9, 6, 0.92)';
  compassCtx.lineWidth = 2.4;
  compassCtx.lineJoin = 'round';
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
      compassCtx.strokeText(labels[norm], 0, -1);
      compassCtx.fillText(labels[norm], 0, -1);
    } else if (norm % 30 === 0) {
      compassCtx.font = 'italic 9.5px "Claude Serif", Georgia, serif';
      compassCtx.fillStyle = 'rgba(246, 239, 227, 0.84)';
      compassCtx.strokeText(`${norm}°`, 0, -1);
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
    compassCtx.strokeText(symbol, x, arcY(x) + 17);
    compassCtx.fillText(symbol, x, arcY(x) + 17);
  };

  if (director) {
    if (director.navWaypoint?.active) {
      drawMarker(director.navWaypoint.pos.x, director.navWaypoint.pos.z, '#FFD468', '✦');
    }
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

  const span = mapZoomMode === 'city' ? 5800 : mapZoomMode === 'full' ? 1400 : 480; // meters across canvas
  const centerX = mapZoomMode === 'city' ? 420 : 0;
  const centerZ = mapZoomMode === 'city' ? -360 : 0;
  const toCanvas = (wx, wz) => [(((wx - centerX) + span * 0.5) / span) * w, (((wz - centerZ) + span * 0.5) / span) * h];

  // Outer 1.4km & Danyang Full 23.07km² Waterways, Railways & 4-Tier Arterials
  if (mapZoomMode === 'full' || mapZoomMode === 'city') {
    // Lian Lake 0.8km² basin + Heron Ecological Island
    const [lx0, lz0] = toCanvas(LIAN_LAKE_BOUNDS.minX, LIAN_LAKE_BOUNDS.minZ);
    const [lx1, lz1] = toCanvas(LIAN_LAKE_BOUNDS.maxX, LIAN_LAKE_BOUNDS.maxZ);
    ctx.fillStyle = '#184452';
    ctx.fillRect(lx0, lz0, lx1 - lx0, lz1 - lz0);
    const [ix, iz] = toCanvas(LIAN_HERON_ISLAND.cx, LIAN_HERON_ISLAND.cz);
    ctx.fillStyle = '#3d6b47';
    ctx.beginPath();
    ctx.ellipse(ix, iz, Math.max(4, (LIAN_HERON_ISLAND.rx / span) * w), Math.max(3, (LIAN_HERON_ISLAND.rz / span) * h), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7ad4e6';
    ctx.font = 'bold 10.5px "Claude Sans", sans-serif';
    ctx.fillText('练湖湿地 · 观鹭洲', Math.max(8, ix - 36), Math.max(16, iz - 10));

    // V8.5 All 4 Danyang Canals (京杭大运河 58m + 九曲河 34m + 简渎河 22m + 香草河 26m)
    const drawWaterPoly = (pts, widthM, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2.2, (widthM / span) * w);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      pts.forEach(([px, pz], idx) => {
        const [cx, cy] = toCanvas(px, pz);
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
    };
    drawWaterPoly(GRAND_CANAL_POLYLINE, 58, '#1a5a68');
    drawWaterPoly(JIUQU_CANAL_POLYLINE, 34, '#1d5d6b');
    drawWaterPoly(JIANDU_RIVER_POLYLINE, 22, '#226470');
    drawWaterPoly(XIANGCAO_RIVER_POLYLINE, 26, '#1f616e');

    // High-Speed Railway Corridor (京沪铁路 + 沪宁城际高铁)
    if (mapZoomMode === 'city') {
      ctx.save();
      ctx.strokeStyle = '#9aa8b8';
      ctx.lineWidth = 2.8;
      ctx.setLineDash([7, 5]);
      const [rx0, ry0] = toCanvas(-2100, -1412);
      const [rx1, ry1] = toCanvas(3150, -1412);
      ctx.beginPath(); ctx.moveTo(rx0, ry0); ctx.lineTo(rx1, ry1); ctx.stroke();
      ctx.restore();
    }

    // Complete 4-Tier Danyang Municipal Road Network!
    ctx.strokeStyle = '#3b4b5c';
    ctx.lineWidth = mapZoomMode === 'city' ? 3.4 : 7;
    const roadSegs = [
      [-660, 214, 1740, 214], [-660, 440, 660, 440],
      [-660, -256, 660, -256], [-660, -480, 660, -480],
      [248, -630, 248, 630], [485, -610, 485, 610], [-228, -630, -228, 630],
      // V8.5 Full-City Arterials & 32m Dongfang Trunk Blvd
      [248, -66.53, 3120, -66.53],     // 新民中路—新民东路—万善大桥
      [378, -1580, 378, 1020],         // 云阳路南北主轴
      [1140, -1315, 1140, 940],        // 丹桂路—车站路
      [-340, -1315, 1460, -1315],      // 站前大道
      [378, -1020, 1560, -1020],       // 眼镜城大道
      [1662, -70, 1662, 214],          // 万善路
      [1965, -1460, 1965, 1040],       // 运河东岸开发大道
      [2850, -1580, 2850, 1080],       // 丹金路—东方路 (32m 六车道快速轴!)
      [1965, 742, 3140, 742],          // 金鹰大道
      [1965, -322.0, 3120, -322.0],    // 齐梁文化大道（贴博物馆广场南沿）
      [-1245, -1615, -1245, 360],      // 练湖大道西线
      [-2260, -1615, -240, -1615],     // 练湖环湖北路
    ];
    for (const [ax, az, bx, bz] of roadSegs) {
      const [x0, y0] = toCanvas(ax, az);
      const [x1, y1] = toCanvas(bx, bz);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }

    // Highlight All 6 River Bridges in warm antique gold
    ctx.strokeStyle = '#e8c474';
    ctx.lineWidth = mapZoomMode === 'city' ? 4.4 : 8;
    for (const [bx0, bz0, bx1, bz1] of [
      [1730, -66.53, 1896, -66.53],
      [528.69, 132, 528.69, 172],
      [378, 125, 378, 158],
      [1965, -578, 1965, -514],
      [2850, -990, 2850, -930],
      [-1412, -880, -1245, -880],
    ]) {
      const [x0, y0] = toCanvas(bx0, bz0);
      const [x1, y1] = toCanvas(bx1, bz1);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }

    // Editorial All-12 Landmark Labels (clamped strictly inside canvas)
    ctx.fillStyle = 'rgba(232,238,242,0.86)';
    ctx.font = 'bold 10px "Claude Sans", sans-serif';
    const labels = mapZoomMode === 'city'
      ? [
          ['省丹中核心', -20, 48],
          ['小东门 · 开泰桥', 528, 228],
          ['丹凤公园', 462, -390],
          ['人民医院(58m)', 878, -230],
          ['丹阳站 · 高铁枢纽', 1076, -1455],
          ['国际眼镜城', 1227, -1045],
          ['万善塔(46.7m)', 1661, 148],
          ['万善大桥', 1812, -110],
          ['九曲河闸', 2060, -610],
          ['香草河', -280, -1790],
          ['齐梁博物馆', 2888, -455],
          ['金鹰天地(96m)', 3021, 860],
        ]
      : [
          ['新民西路商业街 · 16:40', -20, 268],
          ['北环运河货运堆场', -10, -370],
          ['东环高架停机坪', 365, -20],
          ['小东门 · 老东街骑楼', 528, 148],
        ];
    for (const [label, wx, wz] of labels) {
      const [x, y] = toCanvas(wx, wz);
      if (x > 8 && x < w - 8 && y > 12 && y < h - 8) {
        const tw = ctx.measureText(label).width;
        const tx = Math.max(6, Math.min(w - tw - 6, x - tw * 0.5));
        ctx.fillText(label, tx, y);
      }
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

  // V5.1 Golden Gate-Routed AI Chauffeur Navigation Path & Destination Pin on #fullMapCanvas
  if (director?.navWaypoint?.active) {
    const routePts = director.getNavRoutePoints(player.pos, player.vehicle?.domain || 'ground');
    if (routePts.length >= 2) {
      ctx.save();
      ctx.strokeStyle = '#ffd468';
      ctx.lineWidth = 2.8;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      routePts.forEach((pt, idx) => {
        const [rx, ry] = toCanvas(pt.x, pt.z);
        if (idx === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      });
      ctx.stroke();
      ctx.setLineDash([]);
      // Highlight intermediate gate portal nodes
      for (let i = 1; i < routePts.length - 1; i++) {
        const [gx, gy] = toCanvas(routePts[i].x, routePts[i].z);
        ctx.fillStyle = '#ffd468';
        ctx.beginPath();
        ctx.arc(gx, gy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      const nav = director.navWaypoint;
      const [nx, ny] = toCanvas(nav.pos.x, nav.pos.z);
      ctx.strokeStyle = '#ffd468';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(nx, ny, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#c8462d';
      ctx.beginPath(); ctx.arc(nx, ny, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 11px "Claude Sans", sans-serif';
      const distM = Math.round(Math.hypot(nav.pos.x - player.pos.x, nav.pos.z - player.pos.z));
      const tag = `✦ ${nav.label} · ${distM}m`;
      const tx = THREE.MathUtils.clamp(nx + 14, 10, w - 165);
      const ty = THREE.MathUtils.clamp(ny + 4, 18, h - 12);
      ctx.fillStyle = 'rgba(16, 13, 10, 0.84)';
      ctx.fillRect(tx - 4, ty - 12, Math.min(164, tag.length * 9 + 12), 17);
      ctx.fillStyle = '#ffd468';
      ctx.fillText(tag, tx, ty);
      ctx.restore();
    }
  }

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
const MODALS = ['mapModal', 'vehModal', 'lobbyModal', 'guideModal', 'buyModal', 'dragonKingModal'];
function closeAllModals() {
  for (const id of MODALS) {
    const el = $(id);
    if (el) el.hidden = true;
  }
  uiPaused = false;
}

function openDragonKingModal(shrine = null) {
  const titleEl = $('dkTitle');
  const subEl = $('dkSubtitle');
  const metaEl = $('dkStatusMeta');
  if (titleEl) titleEl.textContent = shrine ? `龙王 · ${shrine.label}` : '龙王 · 砚池水府秘诏';
  if (subEl) {
    subEl.textContent = shrine?.id === 'lianhu_dragon_king'
      ? '千年练湖水府龙王临渊赐福 · 执掌天象、重装、快艇与水脉潜渡'
      : '砚池潭底玄玉坛 · 龙王亲授避水金睛、呼风唤雨、镇海重装与虾兵护法';
  }
  if (metaEl) metaEl.textContent = `肺活 ${Math.round(player.oxygen)}% · 已请诏 ${player.dragonKingInvocations} 次`;
  toggleModal('dragonKingModal');
}

function triggerDragonKingPower(powerId) {
  player.dragonKingInvocations++;
  closeAllModals();
  if (powerId === 'water_breathing') {
    player.waterBreathingTimer = 180.0;
    player.oxygen = player.maxOxygen;
    player.sonarTimer = Math.max(player.sonarTimer, 16.0);
    player.sonarRadius = 1.0;
    director?.setSonarHighlightAll?.(true);
    audio.playVoice?.('taunt', { force: false });
    showNotice('【龙王敕令 · 避水金睛】180s 水下无限肺活量 + 1.5× 潜泳极速 + 全水底声呐透视！', 3400);
  } else if (powerId === 'rain_storm') {
    const nextW = atmosphere.presetIndex === 1 ? 4 : 1;
    atmosphere.applyPreset(nextW);
    $('btnWeather').textContent = atmosphere.currentPreset.label.split(' · ')[0];
    if ($('optWeather')) $('optWeather').value = String(atmosphere.presetIndex);
    for (let i = 0; i < 6; i++) {
      world.pond?.addRipple?.(POND_DRAGON_SHRINE.x + (Math.random() - 0.5) * 16, POND_DRAGON_SHRINE.z + (Math.random() - 0.5) * 16, 1.45);
    }
    vfx.spawnStunFlash?.(new THREE.Vector3(POND_DRAGON_SHRINE.x, WATER_Y + 6, POND_DRAGON_SHRINE.z), 18);
    audio.playExplosion?.(8);
    showNotice(`【龙王敕令 · 呼风唤雨】丹阳天象已切换为「${atmosphere.currentPreset.label}」，砚池掀起十丈碧浪！`, 3400);
  } else if (powerId === 'dragon_armor') {
    upgradeArmorTier(4, true);
    player.hp = player.maxHp;
    for (const k of Object.keys(player.parts)) player.parts[k] = 100;
    weapons?.resupplyAll?.();
    if (director) {
      director.bagValue = (director.bagValue || 0) + 288000;
      director.bagItems?.push?.({ name: '龙宫赐宝 · 东海夜明珠', rarity: 'red', value: 288000, taken: true });
    }
    audio.playArmorPlate?.();
    showNotice('【龙王敕令 · 镇海玄甲】Lv.4 金钟重甲+全弹药满充，赐「东海夜明珠」+₩288,000！', 3400);
  } else if (powerId === 'shrimp_guard') {
    const bankAnchor = isInGrandCanalXZ(player.pos.x, player.pos.z)
      ? new THREE.Vector3(1748, -0.5, 58)
      : isInLianLakeXZ(player.pos.x, player.pos.z)
      ? new THREE.Vector3(-266, 0.2, 128)
      : siteToWorld(102.0, 232.0, 0.15);
    const spawned = director?.spawnDragonGuardSquad?.(bankAnchor) || [];
    showNotice(`【龙王敕令 · 虾兵护法】${spawned.length} 名高甲龙宫护法已登岸护驾！`, 3200);
  } else if (powerId === 'dragon_boat') {
    const inCanal = isInGrandCanalXZ(player.pos.x, player.pos.z);
    const inLian = isInLianLakeXZ(player.pos.x, player.pos.z);
    const spawnPos = inCanal
      ? new THREE.Vector3(CANAL_DRAGON_SHRINE.x + 8, WATER_Y, CANAL_DRAGON_SHRINE.z + 8)
      : inLian
      ? new THREE.Vector3(LIAN_DRAGON_SHRINE.x + 8, WATER_Y, LIAN_DRAGON_SHRINE.z)
      : new THREE.Vector3(POND_DRAGON_SHRINE.x + 14, WATER_Y, POND_DRAGON_SHRINE.z + 10);
    const boat = vehicles.spawn('boat', spawnPos, player.yaw);
    player.oxygen = player.maxOxygen;
    player.diving = false;
    enterVehicle(boat);
    showNotice('【龙王敕令 · 蛟龙快艇】满血双联重机枪武装快艇已破水而出，随时开火！', 3200);
  } else if (powerId === 'water_portal') {
    const inLian = isInLianLakeXZ(player.pos.x, player.pos.z);
    const inCanal = isInGrandCanalXZ(player.pos.x, player.pos.z);
    // V8.0 3-Node Ancient Waterway Portal Cycle: 砚池 -> 练湖 -> 京杭大运河 -> 砚池!
    const dst = inCanal ? POND_DRAGON_SHRINE : inLian ? CANAL_DRAGON_SHRINE : LIAN_DRAGON_SHRINE;
    player.pos.set(dst.x, dst.y + 1.15, dst.z + 2.2);
    player.vel.set(0, 0, 0);
    player.oxygen = player.maxOxygen;
    player.waterBreathingTimer = Math.max(player.waterBreathingTimer, 30);
    playerAvatar.root.position.copy(player.pos);
    showNotice(`【龙王敕令 · 古水脉潜渡】已穿行千年水脉抵达「${dst.name}」！`, 3200);
  }
  hudAcc = 1.0;
  return { ok: true, powerId, invocations: player.dragonKingInvocations };
}

function handleDestructibleExplosion(evt) {
  if (!evt?.center) return;
  const distCam = camera.position.distanceTo(evt.center);
  audio.playExplosion?.(distCam);
  if (distCam < 26) {
    const fall = Math.pow(1 - distCam / 26, 1.45);
    player.hitPunchPitch = THREE.MathUtils.clamp(player.hitPunchPitch + fall * 0.095, -0.11, 0.11);
    player.hitPunchRoll = THREE.MathUtils.clamp(player.hitPunchRoll + (Math.random() < 0.5 ? -1 : 1) * fall * 0.07, -0.09, 0.09);
  }
  const actors = director ? director.getCombatActors(player, net?.getRemoteActors?.() || []) : [];
  for (let i = 0; i < actors.length; i++) {
    const a = actors[i];
    if (!a?.alive) continue;
    const d = a.pos.distanceTo(evt.center);
    if (d < evt.radius) {
      const dmg = Math.round(evt.maxDmg * (1 - d / evt.radius));
      if (a.id === 'local') {
        applyPlayerDamage(dmg * 0.55, `${evt.label || '爆炸'}冲击`, evt.center, 'torso');
      } else if (a.id.startsWith('bot_')) {
        director.damageBot(a, dmg, 'torso', evt.attackerId || 'local', (bot, killerId) => {
          if (killerId === 'local') {
            player.kills++;
            awardKillSalvage(bot);
            audio.playHitConfirm(false, true);
          }
          addKillfeed(`${killerId === 'local' ? player.name : killerId} [${evt.label || '场景引爆'}] ${bot.name}`);
        }, null, 'chest');
      }
    }
  }
  vehicles?.applyExplosionDamage?.(evt.center, evt.radius, evt.maxDmg * 1.45, evt.attackerId || 'local', audio);
  if (evt.attackerId === 'local') {
    showNotice(`💥 已引爆「${evt.label || '场景设施'}」！`, 2000);
  }
}
async function refreshLobbyRooms() {
  const host = $('liveRoomPills');
  if (!host) return [];
  try {
    const resp = await fetch('/api/rooms', { cache: 'no-store' });
    const data = await resp.json();
    const list = Array.isArray(data?.rooms) ? data.rooms : [];
    host.innerHTML = '';
    if (list.length === 0) {
      const empty = document.createElement('button');
      empty.type = 'button';
      empty.className = 'room-pill';
      empty.textContent = 'sdz-main · 新建/加入默认演训房';
      empty.onclick = () => {
        if ($('optRoom')) $('optRoom').value = 'sdz-main';
        const teamPref = $('optTeam')?.value || 'auto';
        net?.connect?.('sdz-main', player.name, selectedMode === 'pve' ? 'alpha' : teamPref);
        showNotice('已连接默认演训房：sdz-main', 1800);
        setTimeout(() => refreshLobbyRooms(), 350);
      };
      host.appendChild(empty);
      return list;
    }
    for (const r of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isCur = net && r.id === net.roomId;
      btn.className = 'room-pill' + (isCur ? ' active' : '');
      const teamInfo = (r.alpha || r.bravo) ? ` (A:${r.alpha}/B:${r.bravo})` : '';
      btn.textContent = `${r.id} · ${r.players}人${teamInfo}`;
      btn.onclick = () => {
        if ($('optRoom')) $('optRoom').value = r.id;
        const teamPref = $('optTeam')?.value || 'auto';
        const desiredTeam = selectedMode === 'pve' ? 'alpha' : teamPref;
        if (net) {
          if (r.id !== net.roomId) net.connect(r.id, player.name, desiredTeam);
          else net.sendTeam(desiredTeam);
        }
        showNotice(`已切入在线房间：${r.id}`, 1800);
        setTimeout(() => refreshLobbyRooms(), 350);
      };
      host.appendChild(btn);
    }
    return list;
  } catch {
    host.innerHTML = '<span class="room-pill-empty">离线单机模式 · 可在本地启动节点联机</span>';
    return [];
  }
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
    if (id === 'lobbyModal') {
      renderDarkroomAlbumDOM();
      refreshLobbyRooms();
    }
  }
}

function setMapNavAtWorld(wx, wz, label = null) {
  const safe = world?.collider ? world.collider.spawn(wx, wz, 1.5) : new THREE.Vector3(wx, 0.2, wz);
  const lbl = label || `坐标 (${Math.round(wx)}, ${Math.round(wz)})`;
  director?.setNavWaypoint?.(safe, lbl);
  const distM = Math.round(Math.hypot(safe.x - player.pos.x, safe.z - player.pos.z));
  const hintEl = $('mapNavHint');
  if (hintEl) {
    hintEl.textContent = `已锁定 ✦ 代驾导航终点：「${lbl}」（直线 ${distM}m）· 点击上方「AI 代驾去终点」或按 Alt+P 立即发车并坐上重机枪！`;
  }
  drawFullMapCanvas();
  showNotice(`已设 ✦ 代驾终点：${lbl}（${distM}m · 点「AI 代驾去终点」或按 Alt+P 发车）`, 2400);
}

// V7.5 Upstream 140 Floor-by-Floor Tours + 167 Survey Cameras + 21 Review/Climb Viewpoints
let v75RoutesIndex = [];
const v75ViewByKey = new Map();
let mapListTab = 'stops'; // 'stops' | 'v75'

function normalizeV75Query(s) {
  return String(s || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s·]/g, '')
    .replace(/([1-9])(?:层|楼|f)/g, (_, n) => '一二三四五六七八九'[+n - 1] + '层')
    .replace(/([一二三四五六七八九])楼/g, '$1层')
    .replace(/首层/g, '一层');
}

async function loadV75RoutesCatalog() {
  try {
    const res = await fetch('/assets/v75_routes.json');
    if (!res.ok) return;
    const data = await res.json();
    const list = [];
    const ingest = (arr, badge) => {
      for (const item of arr || []) {
        if (!item?.key || !Array.isArray(item.eye)) continue;
        const entry = {
          ...item,
          badge,
          terms: normalizeV75Query([item.title, item.key, item.kind, ...(item.refs || [])].join(' ')),
        };
        list.push(entry);
        v75ViewByKey.set(entry.key, entry);
      }
    };
    ingest(data.tours, 'v7.5 路线');
    ingest(data.reviewPoints, 'v7.5 核验');
    ingest(data.climbViews, '来秀上行');
    ingest(data.views, 'v7.5 机位');
    v75RoutesIndex = list;
    if (mapListTab === 'v75') renderMapList();
  } catch (err) {
    console.warn('[SDZGTA V7.5] v75_routes.json load warning:', err);
  }
}

function jumpToV75Key(rawKey, opts = {}) {
  const clean = String(rawKey || '').replace(/^#/, '').replace(/^tour:/, '').trim();
  if (!clean) return false;
  const entry = v75ViewByKey.get(clean) || v75ViewByKey.get('walk73_' + clean);
  if (!entry || !world?.collider) return false;
  if (player.vehicle) exitVehicle(false);
  if (player.transitRide) player.transitRide = null;
  if (player.ziplineRide) player.ziplineRide = null;
  closeLootDrawer();

  const eye = entry.eye;
  const aim = entry.aim || [eye[0], eye[1] - 4, eye[2]];
  const startPt = Array.isArray(entry.ps) && entry.ps.length ? entry.ps[0] : null;
  const sx = startPt ? startPt[0] : eye[0];
  const sy = startPt ? startPt[1] : eye[1];
  const footHint = startPt ? startPt[2] : Math.max(-1.8, (eye[2] ?? 1.75) - 1.66);

  const wpos = siteToWorld(sx, sy, footHint);
  let safe = world.collider.spawn(wpos.x, wpos.z, footHint);
  // If spawned far from surveyed route start, place safely on nearest floor within 1.5m or surveyed elevation
  if (Math.hypot(safe.x - wpos.x, safe.z - wpos.z) > 2.2 || Math.abs(safe.y - footHint) > 1.8) {
    const exactY = world.collider.floorAt(wpos.x, wpos.z, footHint + 1.1, footHint - 1.1, footHint);
    safe = new THREE.Vector3(wpos.x, exactY !== null ? exactY : footHint, wpos.z);
  }

  player.pos.copy(safe);
  player.vel.set(0, 0, 0);
  player.parachute = false;
  player.fastRoping = false;
  player.vaultState = null;
  player.stepSmoothY = 0;
  player.coverBraced = false;
  player.coverPeekSmooth = 0;
  fastRopeMesh.visible = false;
  player.grounded = true;

  const dx = aim[0] - (safe.x + ORIGIN_X);
  const dz = aim[1] - (safe.z + ORIGIN_Y);
  const dy = (aim[2] ?? (safe.y + 1.62)) - (safe.y + 1.62);
  const horiz = Math.max(0.01, Math.hypot(dx, dz));
  player.yaw = Math.atan2(-dx, -dz);
  player.pitch = THREE.MathUtils.clamp(Math.atan2(dy, horiz), -1.2, 1.2);
  playerAvatar.root.position.copy(player.pos);
  atmosphere.update(player.pos, 0, true);

  // Project route endpoint onto 3D HUD waypoint marker when jumping to a multi-point tour!
  if (Array.isArray(entry.ps) && entry.ps.length >= 2) {
    const endPt = entry.ps[entry.ps.length - 1];
    const endW = siteToWorld(endPt[0], endPt[1], endPt[2]);
    director?.setNavWaypoint?.(endW, `${entry.title} 终点`);
  }
  if (!opts.skipHash && typeof history !== 'undefined' && history.replaceState) {
    try { history.replaceState(null, '', '#' + entry.key); } catch {}
  }
  if (!opts.silent) {
    showNotice(`v7.5 漫游直达：${entry.title}`, 2400);
  }
  return true;
}

function renderMapList() {
  const list = $('stopList');
  if (!list) return;
  list.innerHTML = '';
  if (mapListTab === 'stops') {
    TACTICAL_STOPS.forEach((s, idx) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'stop-item' + (s.outer ? ' outer' : s.indoor ? ' indoor' : '');
      item.textContent = `${String(idx + 1).padStart(2, '0')} · ${s.name}`;
      item.title = '左键：空降部署 · 右键：设为 3D 导航终点与 AI 代驾目的地';
      item.onclick = () => {
        if (mapNavPickMode) {
          setMapNavAtWorld(s.x - ORIGIN_X, s.y - ORIGIN_Y, s.name);
          return;
        }
        teleportToStop(idx);
        closeAllModals();
      };
      item.oncontextmenu = (e) => {
        e.preventDefault();
        setMapNavAtWorld(s.x - ORIGIN_X, s.y - ORIGIN_Y, s.name);
      };
      list.appendChild(item);
    });
    return;
  }

  const rawQ = ($('v75RouteSearch')?.value || '').trim();
  const tokens = rawQ ? rawQ.split(/\s+/).map(normalizeV75Query).filter(Boolean) : [];
  const matches = tokens.length
    ? v75RoutesIndex.filter((it) => tokens.every((t) => it.terms.includes(t)))
    : v75RoutesIndex;
  const shown = matches.slice(0, 120);
  for (const it of shown) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'stop-item' + (it.ps ? ' indoor' : '');
    const meta = it.length ? ` · ${it.length}m` : '';
    item.textContent = `[${it.badge}] ${it.title}${meta}`;
    item.title = `左键直达 #${it.key}（${it.kind || it.badge}）· 右键设为 AI 导航终点`;
    item.onclick = () => {
      if (mapNavPickMode) {
        setMapNavAtWorld(it.eye[0] - ORIGIN_X, it.eye[1] - ORIGIN_Y, it.title);
        return;
      }
      jumpToV75Key(it.key);
      closeAllModals();
    };
    item.oncontextmenu = (e) => {
      e.preventDefault();
      setMapNavAtWorld(it.eye[0] - ORIGIN_X, it.eye[1] - ORIGIN_Y, it.title);
    };
    list.appendChild(item);
  }
  if (!shown.length) {
    const empty = document.createElement('div');
    empty.style.cssText = 'padding:10px;font-size:12px;color:var(--ink-soft);font-style:italic;';
    empty.textContent = v75RoutesIndex.length ? '未检索到匹配的 v7.5 路线或机位' : '正在载入 v7.5 328 处路线目录...';
    list.appendChild(empty);
  }
}

function setMapTab(tab, focusSearch = false) {
  mapListTab = tab === 'v75' ? 'v75' : 'stops';
  $('btnMapTabStops')?.classList.toggle('active', mapListTab === 'stops');
  $('btnMapTabV75')?.classList.toggle('active', mapListTab === 'v75');
  const inp = $('v75RouteSearch');
  if (inp) {
    inp.hidden = mapListTab !== 'v75';
    if (focusSearch && mapListTab === 'v75') setTimeout(() => inp.focus(), 20);
  }
  renderMapList();
}

function buildMapUI() {
  renderMapList();
  if ($('btnMapTabStops')) $('btnMapTabStops').onclick = () => setMapTab('stops');
  if ($('btnMapTabV75')) $('btnMapTabV75').onclick = () => setMapTab('v75', true);
  if ($('v75RouteSearch')) {
    $('v75RouteSearch').addEventListener('input', () => renderMapList());
    $('v75RouteSearch').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.target.blur();
        closeAllModals();
      }
    });
  }

  const canvasToWorldXZ = (e) => {
    const rect = fullMapCanvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * fullMapCanvas.width;
    const cy = ((e.clientY - rect.top) / rect.height) * fullMapCanvas.height;
    const span = mapZoomMode === 'city' ? 5800 : mapZoomMode === 'full' ? 1400 : 480;
    const centerX = mapZoomMode === 'city' ? 420 : 0;
    const centerZ = mapZoomMode === 'city' ? -360 : 0;
    const wx = (cx / fullMapCanvas.width) * span - span * 0.5 + centerX;
    const wz = (cy / fullMapCanvas.height) * span - span * 0.5 + centerZ;
    let bestIdx = -1, bestD = mapZoomMode === 'city' ? 82 : 32;
    TACTICAL_STOPS.forEach((s, idx) => {
      const d = Math.hypot((s.x - ORIGIN_X) - wx, (s.y - ORIGIN_Y) - wz);
      if (d < bestD) { bestD = d; bestIdx = idx; }
    });
    return { wx, wz, bestIdx };
  };

  // Left-click: teleport (or set nav waypoint when mapNavPickMode is toggled on)
  fullMapCanvas.addEventListener('click', (e) => {
    const { wx, wz, bestIdx } = canvasToWorldXZ(e);
    if (mapNavPickMode) {
      if (bestIdx >= 0) {
        const s = TACTICAL_STOPS[bestIdx];
        setMapNavAtWorld(s.x - ORIGIN_X, s.y - ORIGIN_Y, s.name);
      } else {
        setMapNavAtWorld(wx, wz, null);
      }
      return;
    }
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

  // Right-click: set 3D golden nav waypoint + multi-segment campus gate route WITHOUT closing modal!
  fullMapCanvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const { wx, wz, bestIdx } = canvasToWorldXZ(e);
    if (bestIdx >= 0) {
      const s = TACTICAL_STOPS[bestIdx];
      setMapNavAtWorld(s.x - ORIGIN_X, s.y - ORIGIN_Y, s.name);
    } else {
      setMapNavAtWorld(wx, wz, null);
    }
  });
}
buildMapUI();

if ($('btnMapNavMode')) {
  $('btnMapNavMode').onclick = () => {
    mapNavPickMode = !mapNavPickMode;
    $('btnMapNavMode').classList.toggle('active', mapNavPickMode);
    $('btnMapNavMode').textContent = mapNavPickMode ? '点图：设导航(开)' : '点图：设导航';
    showNotice(mapNavPickMode ? '舆图左键已切换为「设代驾终点」模式（适合触屏/触控板）' : '舆图左键恢复「空降传送」，右键仍可随时设导航点', 2000);
  };
}
if ($('btnMapAutopilot')) {
  $('btnMapAutopilot').onclick = () => {
    closeAllModals();
    engageAiChauffeur();
  };
}
if ($('btnMapClearNav')) {
  $('btnMapClearNav').onclick = () => {
    director?.clearNavWaypoint?.();
    drawFullMapCanvas();
    const hintEl = $('mapNavHint');
    if (hintEl) hintEl.textContent = '已清除导航终点 · 右键地图或任意站点即可重新设定 ✦ 代驾导航终点！';
    showNotice('已清除 3D 导航终点', 1400);
  };
}

const setMapZoomMode = (mode) => {
  mapZoomMode = mode;
  $('btnMapZoomCity')?.classList.toggle('active', mode === 'city');
  $('btnMapZoomFull')?.classList.toggle('active', mode === 'full');
  $('btnMapZoomCampus')?.classList.toggle('active', mode === 'campus');
  drawFullMapCanvas();
};
if ($('btnMapZoomCity')) $('btnMapZoomCity').onclick = () => setMapZoomMode('city');
$('btnMapZoomFull').onclick = () => setMapZoomMode('full');
$('btnMapZoomCampus').onclick = () => setMapZoomMode('campus');

$('btnMap').onclick = $('radarBox').onclick = () => toggleModal('mapModal');
$('closeMapBtn').onclick = closeAllModals;
$('btnVehMenu').onclick = () => toggleModal('vehModal');
$('closeVehBtn').onclick = closeAllModals;
$('btnLobby').onclick = () => toggleModal('lobbyModal');
$('closeLobbyBtn').onclick = closeAllModals;
if ($('btnGuide')) $('btnGuide').onclick = () => toggleModal('guideModal');
if ($('closeGuideBtn')) $('closeGuideBtn').onclick = closeAllModals;
if ($('btnBuy')) $('btnBuy').onclick = () => toggleModal('buyModal');
if ($('closeBuyBtn')) $('closeBuyBtn').onclick = closeAllModals;
if ($('closeDragonKingBtn')) $('closeDragonKingBtn').onclick = closeAllModals;
document.querySelectorAll('[data-dk-power]').forEach((btn) => {
  btn.onclick = () => triggerDragonKingPower(btn.dataset.dkPower);
});
// V7.6 Auto-blur HUD buttons on click so Space/Enter NEVER re-triggers a focused HUD button instead of jumping!
document.addEventListener('click', (ev) => {
  const btn = ev.target?.closest?.('button');
  if (btn && !btn.closest('#lobbyModal, #mapModal, #vehModal, #buyModal, #guideModal, #dragonKingModal')) {
    btn.blur();
  }
}, true);
if ($('btnBuyResupply')) {
  $('btnBuyResupply').onclick = () => {
    weapons?.resupplyAll();
    showNotice('CS 武备库：全枪械弹药、投掷物与陶瓷插板已补满！', 2000);
    closeAllModals();
  };
}
document.querySelectorAll('[data-buy-wpn]').forEach((btn) => {
  btn.onclick = () => {
    const wid = btn.dataset.buyWpn;
    if (weapons && wid) {
      weapons.equip(wid);
      playerAvatar.setWeapon(weapons.activeId);
      player.awpZoomStage = 0;
      player.ads = false;
      showNotice(`已换装：${weapons.activeDef.name}`, 1600);
      closeAllModals();
    }
  };
});
document.querySelectorAll('[data-buy-throw]').forEach((btn) => {
  btn.onclick = () => {
    const tid = btn.dataset.buyThrow;
    if (weapons && tid) {
      for (let k = 0; k < 4; k++) {
        if (weapons.activeThrowable.id === tid) break;
        weapons.cycleThrowable(1);
      }
      weapons.throwableCounts[tid] = Math.max(2, weapons.throwableCounts[tid] || 0);
      weapons.equip('throwable');
      playerAvatar.setWeapon(weapons.activeId);
      player.awpZoomStage = 0;
      player.ads = false;
      showNotice(`已切出投掷物：${weapons.activeThrowable.name}`, 1600);
      closeAllModals();
    }
  };
});
document.querySelectorAll('[data-buy-act]').forEach((btn) => {
  btn.onclick = () => {
    const act = btn.dataset.buyAct;
    closeAllModals();
    if (act === 'plate') triggerUseArmorPlate(false);
    else if (act === 'medkit') triggerUseMedkit();
    else if (act === 'armor3') { upgradeArmorTier(3, true); showNotice('已配发 Lv.3 青花头甲套组！', 1800); }
    else if (act === 'armor4') { upgradeArmorTier(4, true); showNotice('已配发 Lv.4 金钟重甲套组！', 1800); }
    else if (act === 'laser') $('btnLaser')?.click();
    else if (act === 'firemode') { const auto = weapons?.toggleFireMode(); showNotice(auto ? '开火模式：全自动' : '开火模式：单发点射'); }
    else if (act === 'inspect') triggerWeaponInspect();
  };
});
document.querySelectorAll('[data-cs-slot]').forEach((btn) => {
  btn.onclick = () => {
    const cs = Number(btn.dataset.csSlot);
    if (cs === 5) { triggerUseArmorPlate(false); return; }
    grenadeAiming = false;
    weapons?.equipCsSlot(cs);
    playerAvatar.setWeapon(weapons.activeId);
    player.awpZoomStage = 0;
    player.ads = false;
  };
});
if ($('btnOpenGuideFromLobby')) $('btnOpenGuideFromLobby').onclick = () => toggleModal('guideModal');
if ($('tacticalFlowStrip')) $('tacticalFlowStrip').onclick = () => toggleModal('guideModal');
if ($('btnAssist')) $('btnAssist').onclick = () => toggleAssistMode();
if ($('btnQuickRide')) $('btnQuickRide').onclick = () => summonSmartVehicle(false);
if ($('btnAutopilot')) $('btnAutopilot').onclick = () => engageAiChauffeur();

function runFlowchartAction(action) {
  if (!action) return false;
  if (action.startsWith('tp:')) {
    const ok = teleportToStop(action.slice(3));
    closeAllModals();
    return ok;
  }
  if (action.startsWith('wpn:')) {
    const wid = action.slice(4);
    weapons?.equip(wid);
    playerAvatar.setWeapon(weapons.activeId);
    player.awpZoomStage = 0;
    player.ads = false;
    closeAllModals();
    showNotice(`流程图直装武器：${weapons?.activeDef?.name || wid}`, 2000);
    return true;
  }
  if (action.startsWith('op:')) {
    const ok = setOperator(action.slice(3));
    closeAllModals();
    return ok;
  }
  if (action.startsWith('veh:')) {
    deployVehiclePreset(action.slice(4));
    return true;
  }
  if (action.startsWith('mode:')) {
    selectedMode = action.slice(5);
    const botN = Number($('optBots')?.value) || 14;
    const diff = $('optDiff')?.value || 'standard';
    director?.configureMode(selectedMode, botN, diff, player.pos);
    document.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('selected', x.dataset.mode === selectedMode));
    closeAllModals();
    showNotice(`已切换演训模式：${selectedMode.toUpperCase()}`, 2200);
    return true;
  }
  if (action === 'act:ping_extract') {
    if (director?.mode !== 'hazard') {
      selectedMode = 'hazard';
      director?.configureMode('hazard', Number($('optBots')?.value) || 14, 'standard', player.pos);
    }
    const ez = director?.extractionZones?.[0];
    if (ez) {
      net?.sendPing?.(ez.pos);
      const dist = Math.round(player.pos.distanceTo(ez.pos));
      showNotice(`已标记绿烟撤离点：${ez.label}（距你 ${dist}m · 跟随青绿 ◈ 路标直奔撤离）`, 3200);
    }
    closeAllModals();
    return true;
  }
  if (action === 'act:copy_invite') {
    $('btnCopyInvite')?.click();
    return true;
  }
  if (action === 'act:toggle_assist') {
    toggleAssistMode();
    return true;
  }
  if (action === 'act:quick_ride') {
    closeAllModals();
    summonSmartVehicle(false);
    return true;
  }
  if (action === 'act:autopilot') {
    closeAllModals();
    return Boolean(engageAiChauffeur());
  }
  if (action === 'act:open_map') {
    toggleModal('mapModal');
    return true;
  }
  if (action === 'act:open_lobby') {
    toggleModal('lobbyModal');
    return true;
  }
  if (action === 'act:plate') {
    closeAllModals();
    return triggerUseArmorPlate(false);
  }
  if (action === 'act:unstuck') {
    closeAllModals();
    return Boolean(triggerPlayerUnstuck(true));
  }
  return false;
}

document.querySelectorAll('[data-flow-action]').forEach((node) => {
  node.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.unlock();
    runFlowchartAction(node.getAttribute('data-flow-action'));
  });
});
$('btnOperator').onclick = () => cycleOperator();
$('btnInspect').onclick = () => triggerWeaponInspect();
if ($('btnPlate')) $('btnPlate').onclick = () => triggerUseArmorPlate(false);
if ($('btnQuickRally')) $('btnQuickRally').onclick = () => triggerQuickRally();
if ($('btnUnstuck')) $('btnUnstuck').onclick = () => triggerPlayerUnstuck(true);
$('btnVoice').onclick = () => {
  audio.unlock();
  triggerLocalVoice('taunt', { force: true });
};
if ($('btnWheel')) {
  $('btnWheel').onclick = () => {
    audio.unlock();
    if (voiceWheelOpen) closeVoiceWheel(false);
    else openVoiceWheel();
  };
}
$('btnLaser').onclick = () => {
  const on = weapons?.toggleLaser();
  $('btnLaser').classList.toggle('active', !!on);
  showNotice(on ? 'PEQ-15 战术激光：开启' : 'PEQ-15 战术激光：关闭', 1400);
};
$('btnWeather').onclick = () => {
  const p = atmosphere.cyclePreset();
  $('btnWeather').textContent = p.label.split(' · ')[0];
  $('optWeather').value = String(atmosphere.presetIndex);
  if (atmosphere.presetIndex >= 3 && player.vehicle && !player.vehicle.headlightsOn) {
    vehicles.toggleHeadlights(player.vehicle, audio);
    touchHud?.setVehicleLightState?.(true, player.vehicle.domain === 'air' || player.vehicle.domain === 'space');
  }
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
if ($('btnCopyInvite')) {
  $('btnCopyInvite').onclick = () => {
    const room = $('optRoom').value.trim() || 'sdz-main';
    const teamPref = $('optTeam')?.value || 'auto';
    const u = new URL(location.href);
    u.searchParams.set('room', room);
    if (teamPref !== 'auto') u.searchParams.set('team', teamPref);
    else u.searchParams.delete('team');
    const inviteUrl = u.toString();
    navigator.clipboard?.writeText?.(inviteUrl).then(
      () => showNotice(`已复制网站联机链接（房间 ${room}），发给好友打开即同房！`, 2800),
      () => showNotice(`联机链接：${inviteUrl}`, 3500)
    );
  };
}
if ($('btnExportContactSheet')) {
  $('btnExportContactSheet').onclick = () => exportContactSheetPng(true);
}
if ($('btnRefreshRooms')) {
  $('btnRefreshRooms').onclick = () => {
    refreshLobbyRooms();
    showNotice('已刷新在线房间列表', 1200);
  };
}
$('applyLobbyBtn').onclick = () => {
  const botN = Number($('optBots').value) || 0;
  const diff = $('optDiff').value;
  const wIdx = Number($('optWeather').value) || 0;
  const opId = $('optOperator').value;
  const qual = $('optQuality').value;
  const touchOpt = $('optTouch').value;
  const assistOpt = $('optAssist')?.value;
  const room = $('optRoom').value.trim() || 'sdz-main';
  const teamPref = $('optTeam')?.value || 'auto';

  setOperator(opId);
  if (assistOpt === 'on' || assistOpt === 'off') toggleAssistMode(assistOpt === 'on', true);
  atmosphere.applyPreset(wIdx);
  $('btnWeather').textContent = atmosphere.currentPreset.label.split(' · ')[0];
  if (atmosphere.presetIndex >= 3 && player.vehicle && !player.vehicle.headlightsOn) {
    vehicles.toggleHeadlights(player.vehicle, audio);
    touchHud?.setVehicleLightState?.(true, player.vehicle.domain === 'air' || player.vehicle.domain === 'space');
  }
  governor.setMode(qual);
  touchHud.setEnabled(touchOpt === 'on' ? true : touchOpt === 'off' ? false : isTouchDevice);
  director.configureMode(selectedMode, botN, diff, player.pos);
  const desiredTeam = selectedMode === 'pve' ? 'alpha' : teamPref;
  if (room !== net.roomId) {
    net.connect(room, player.name, desiredTeam);
  } else {
    net.sendTeam(desiredTeam);
    if (desiredTeam !== 'auto') player.team = desiredTeam;
  }
  player.kills = 0;
  player.shotsFired = 0;
  player.shotsHit = 0;
  player.headshotKills = 0;
  player.damageDealt = 0;
  player.weaponKills = {};
  player.wallbangKills = 0;
  player.fastRopeKills = 0;
  player.throwbacks = 0;
  player.hp = player.maxHp;
  player.armor = player.maxArmor;
  player.helmetHp = player.maxHelmet;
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
    if (chatOpen) { setChatBarOpen(false); return; }
    if (voiceWheelOpen) { closeVoiceWheel(false); return; }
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
  if (e.code === 'KeyK' && e.altKey && !e.repeat) {
    e.preventDefault();
    if ($('mapModal')?.hidden) toggleModal('mapModal');
    setMapTab('v75', true);
    return;
  }
  if (e.code === 'KeyM' && !e.repeat) { toggleModal('mapModal'); return; }
  if (e.code === 'KeyJ' && !e.repeat) { toggleModal('vehModal'); return; }
  if (e.code === 'KeyB' && !e.repeat) {
    if (e.altKey) {
      const auto = weapons?.toggleFireMode();
      showNotice(auto ? '开火模式：全自动' : '开火模式：单发点射', 1400);
    } else {
      toggleModal('buyModal');
    }
    return;
  }
  if (e.code === 'KeyN' && !e.repeat) {
    toggleModal('guideModal');
    return;
  }
  if (/^F[1-4]$/.test(e.code) && !e.repeat) {
    e.preventDefault();
    const fn = Number(e.code.slice(1));
    if (player.vehicle) {
      switchLocalVehicleSeat(fn - 1);
      return;
    }
    if (fn === 1) { toggleModal('guideModal'); return; }
    if (fn === 2 && !uiPaused) { triggerQuickRally(); return; }
    if (fn === 3 && !uiPaused) {
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      const hit = world.collider.raycastWorld(camera.position, dir, 180);
      if (hit) net.sendPing(hit.point);
      return;
    }
  }
  if (uiPaused) return;

  keys.add(e.code);
  if (e.code === 'ControlLeft' || e.code === 'ControlRight') {
    player.ctrlCrouch = true;
    return;
  }
  if (e.repeat) {
    if (e.code === 'KeyF' && weapons?.activeId === 'karambit' && weapons.inspectTimer < weapons.inspectDuration * 0.40) {
      triggerWeaponInspect();
    }
    return;
  }
  if (e.code === 'Space') {
    e.preventDefault();
    if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur();
    player.jumpBufferTimer = 0.14;
    triggerJumpOrParachute(false);
  }
  else if (e.code === 'KeyC') {
    if (player.vehicle) {
      switchLocalVehicleSeat(player.vehicleSeat + 1);
    } else if (Math.hypot(player.vel.x, player.vel.z) > 4.4) {
      triggerTacticalSlide(13.2);
    } else {
      player.toggleCrouch = !player.toggleCrouch;
    }
  }
  else if (e.code === 'KeyX') triggerOperatorSkill();
  else if (e.code === 'KeyO') cycleOperator();
  else if (e.code === 'KeyI') triggerWeaponInspect();
  else if (e.code === 'KeyU') $('btnLaser').click();
  else if (e.code === 'KeyQ') {
    if (keys.has('AltLeft') || keys.has('AltRight')) {
      player.lean = player.lean === -1 ? 0 : -1;
    } else if (weapons && !isLocalDriver()) {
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
      triggerInteract(e.shiftKey);
    }
  }
  else if (e.code === 'KeyF') {
    // Dedicated CS:GO / CS2 +lookatweapon pure inspect key (never hijacked by vehicles/loot!)
    triggerWeaponInspect();
  }
  else if (e.code === 'KeyZ') {
    openVoiceWheel();
  }
  else if (e.code === 'KeyR') {
    if (isLocalDriver()) {
      triggerDriverNanoRepair();
    } else {
      if ((grenadeAiming || weapons?.throwCookActive) && weapons?.cookHeldGrenade?.()) {
        showNotice(`握片已弹开 · 引信开始倒计时（${weapons.throwCookFuse.toFixed(1)}s）· 松手凌空瞬爆！`, 1800);
      } else {
        player.awpZoomStage = 0; player.ads = false;
        if (weapons?.startReload() && player.operatorId.startsWith('xiaoyizi')) {
          triggerLocalVoice('reload', { cooldownMs: 6500 });
        }
      }
    }
  }
  else if (e.code === 'KeyV') {
    vOpenedWheel = false;
    clearTimeout(vHoldTimer);
    vHoldTimer = setTimeout(() => {
      vOpenedWheel = true;
      openVoiceWheel();
    }, 210);
  }
  else if (e.code === 'KeyY' || e.code === 'Enter') {
    e.preventDefault();
    setChatBarOpen(true);
  }
  else if (e.code === 'KeyG') {
    if (!isLocalDriver() && weapons && (weapons.throwableCounts[weapons.activeThrowable.id] || 0) > 0) {
      grenadeAiming = true;
      grenadeThrowMode = 'high';
    } else {
      triggerThrowGrenade(1.0);
    }
  }
  else if (e.code === 'KeyT') { const th = weapons?.cycleThrowable(); if (th) showNotice(`切换投掷物：${th.name}（余 ${weapons.throwableCounts[th.id] || 0}）`); }
  else if (e.code === 'KeyH') {
    if (player.vehicle) {
      const boarded = director?.boardFriendlySquadmates?.(player.vehicle, vehicles, player.pos, 65) || [];
      if (boarded.length > 0) {
        showNotice(`鸣笛集结：${boarded.length} 名 Alpha 队友已登车（${vehicles.countOccupants(player.vehicle)}/${player.vehicle.seats.length}）`, 2200);
      } else {
        showNotice(`当前乘员 ${vehicles.countOccupants(player.vehicle)}/${player.vehicle.seats.length}（附近暂无空闲友方队友）`, 1600);
      }
      triggerLocalVoice('drive', { cooldownMs: 3500 });
    } else if (e.shiftKey) {
      triggerUseArmorPlate(false);
    } else {
      triggerUseMedkit();
    }
  }
  else if (e.code === 'KeyP') {
    if (e.altKey) engageAiChauffeur();
    else summonSmartVehicle(e.shiftKey);
  }
  else if (e.code === 'Backquote') toggleAssistMode();
  else if (e.code === 'Backspace') { e.preventDefault(); triggerPlayerUnstuck(true); }
  else if (e.code === 'KeyK') {
    if (player.vehicle) toggleLocalVehicleLights();
    else triggerUseArmorPlate(false);
  }
  else if (e.code === 'KeyL') {
    if (player.vehicle) toggleLocalVehicleLights();
    else $('btnWeather').click();
  }
  else if (/^Digit[1-5]$/.test(e.code)) {
    const csSlot = Number(e.code.slice(5));
    if (csSlot === 5) {
      triggerUseArmorPlate(false);
    } else if (!isLocalDriver() && weapons) {
      grenadeAiming = false;
      weapons.equipCsSlot(csSlot);
      playerAvatar.setWeapon(weapons.activeId);
      player.awpZoomStage = 0;
      player.ads = false;
    }
  } else if (/^Digit[6-9]$|^Digit0$/.test(e.code)) {
    // Power-user direct primary shortcuts (6=QBZ, 7=AKM, 8=AWM, 9=S12K, 0=MP5K)
    const directMap = { Digit6: 1, Digit7: 2, Digit8: 3, Digit9: 4, Digit0: 5 };
    const s = directMap[e.code];
    if (s && !isLocalDriver() && weapons) {
      grenadeAiming = false;
      weapons.equipSlot(s);
      playerAvatar.setWeapon(weapons.activeId);
      player.awpZoomStage = 0;
      player.ads = false;
    }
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
    triggerThrowGrenade(1.0);
  }
  if (e.code === 'KeyV') {
    clearTimeout(vHoldTimer);
    if (vOpenedWheel && voiceWheelOpen) closeVoiceWheel(true);
    else triggerLocalVoice('taunt', { force: true });
    vOpenedWheel = false;
  }
  if (e.code === 'KeyZ' && voiceWheelOpen) {
    closeVoiceWheel(true);
  }
});
window.addEventListener('blur', () => {
  keys.clear();
  player.ctrlCrouch = false;
  mouseDownLeft = false;
  mouseDownRight = false;
  scoreboardHeld = false;
  grenadeAiming = false;
  clearTimeout(vHoldTimer);
  closeVoiceWheel(false);
  renderScoreboard();
});

canvas.addEventListener('wheel', (e) => {
  if (uiPaused || touchHud.enabled || isLocalDriver() || !weapons) return;
  const step = e.deltaY > 0 ? 1 : -1;
  weapons.cycleWeapon(step);
  playerAvatar.setWeapon(weapons.activeId);
  player.awpZoomStage = 0;
  player.ads = false;
}, { passive: true });

canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('auxclick', (e) => {
  if (e.button === 1 || e.button === 2) e.preventDefault();
});

// V3.5 Fix: Use mousedown/mouseup instead of pointerdown/pointerup!
// Under W3C Pointer Events §10.1 (Chorded Button Interactions), pressing LMB while RMB is held
// NEVER fires pointerdown — only mousedown & pointermove(buttons=3).
// Supports BOTH Hold-RMB (>230ms) + LMB fire AND Quick-Tap Toggle-RMB (<=230ms) + LMB fire!
canvas.addEventListener('mousedown', (e) => {
  if (uiPaused || touchHud.enabled || voiceWheelOpen || chatOpen) return;
  audio.unlock();
  if (e.button === 0 || e.button === 2) {
    if (document.pointerLockElement !== canvas) {
      try { canvas.requestPointerLock?.()?.catch?.(() => {}); } catch {}
      if (!dragLook) dragLook = { x: e.clientX, y: e.clientY };
    }
  }
  if (e.button === 0) {
    mouseDownLeft = true;
    const inTurret = isLocalTurretGunner();
    const cat = !isLocalDriver() && !inTurret ? weapons?.activeDef?.category : null;
    if (cat === 'THROWABLE') {
      grenadeAiming = true;
      grenadeThrowMode = mouseDownRight ? 'mid' : 'high';
    } else {
      tryFireLocal({ heavy: false });
    }
  } else if (e.button === 2) {
    e.preventDefault();
    mouseDownRight = true;
    rmbDownAt = performance.now();
    adsWasOpenOnRmbDown = !!player.ads;
    const inTurret = isLocalTurretGunner();
    const cat = !isLocalDriver() && !inTurret ? weapons?.activeDef?.category : null;
    if (inTurret) {
      if (!player.ads) {
        player.ads = true;
        audio.playAdsClick(true);
      }
    } else if (cat === 'MELEE') {
      tryFireLocal({ heavy: true });
    } else if (cat === 'THROWABLE') {
      grenadeAiming = true;
      grenadeThrowMode = mouseDownLeft ? 'mid' : 'low';
    } else if (!isLocalDriver()) {
      if (weapons?.activeId === 'awm') {
        // Authentic CS:GO AWP 2-stage right-click scope cycle (0 -> 4x PiP -> 9.5x PiP -> 0)
        player.awpZoomStage = (player.awpZoomStage + 1) % 3;
        player.ads = player.awpZoomStage > 0;
        audio.playAdsClick(player.ads);
      } else if (!player.ads) {
        player.ads = true;
        audio.playAdsClick(true);
      }
    }
  } else if (e.button === 1) {
    e.preventDefault();
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const hit = world.collider.raycastWorld(camera.position, dir, 180);
    if (hit) net.sendPing(hit.point);
  }
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 0) {
    mouseDownLeft = false;
    if (!mouseDownRight) dragLook = null;
    if (weapons?.activeDef?.category === 'THROWABLE' && grenadeAiming) {
      const sc = grenadeThrowMode === 'mid' ? 0.76 : grenadeThrowMode === 'low' ? 0.52 : 1.0;
      grenadeAiming = false;
      grenadeThrowMode = 'high';
      triggerThrowGrenade(sc);
    }
  } else if (e.button === 2) {
    mouseDownRight = false;
    if (!mouseDownLeft) dragLook = null;
    if (weapons?.activeDef?.category === 'THROWABLE' && grenadeAiming) {
      const sc = grenadeThrowMode === 'mid' ? 0.76 : grenadeThrowMode === 'low' ? 0.52 : 1.0;
      grenadeAiming = false;
      grenadeThrowMode = 'high';
      triggerThrowGrenade(sc);
    } else if (isLocalTurretGunner() || (weapons?.activeDef?.category !== 'MELEE' && weapons?.activeId !== 'awm')) {
      const heldMs = performance.now() - rmbDownAt;
      if (heldMs > 230) {
        // Hold-to-ADS: releasing RMB cleanly exits scope
        if (player.ads) {
          player.ads = false;
          audio.playAdsClick(false);
        }
      } else if (adsWasOpenOnRmbDown) {
        // Click-Toggle-ADS: quick second tap toggles scope off
        player.ads = false;
        audio.playAdsClick(false);
      }
      // Quick first tap (<=230ms & !adsWasOpenOnRmbDown): keep ADS latched open for click-toggle aiming!
    }
  }
});

window.addEventListener('mousemove', (e) => {
  if (uiPaused || touchHud.enabled) return;
  if (voiceWheelOpen) {
    if (document.pointerLockElement === canvas) {
      wheelCursorX = THREE.MathUtils.clamp(wheelCursorX + e.movementX * 0.9, -180, 180);
      wheelCursorY = THREE.MathUtils.clamp(wheelCursorY + e.movementY * 0.9, -180, 180);
      updateVoiceWheelSectorFromXY(wheelCursorX, wheelCursorY);
    } else if (voiceWheelStage) {
      const r = voiceWheelStage.getBoundingClientRect();
      updateVoiceWheelSectorFromXY(e.clientX - (r.left + r.width * 0.5), e.clientY - (r.top + r.height * 0.5));
    }
    return;
  }
  // Chorded-button state sync in Pointer Lock (guards against any OS/WebView dropped mouseup/mousedown)
  if (document.pointerLockElement === canvas && typeof e.buttons === 'number' && !chatOpen) {
    const leftNow = (e.buttons & 1) !== 0;
    if (leftNow && !mouseDownLeft) {
      mouseDownLeft = true;
      tryFireLocal();
    } else if (!leftNow && mouseDownLeft) {
      mouseDownLeft = false;
    }
  }
  let dx = 0, dy = 0;
  if (document.pointerLockElement === canvas) {
    dx = e.movementX; dy = e.movementY;
  } else if (dragLook) {
    dx = e.clientX - dragLook.x; dy = e.clientY - dragLook.y;
    dragLook.x = e.clientX; dragLook.y = e.clientY;
  } else return;

  let sens = player.ads ? (player.awpZoomStage === 2 ? 0.00055 : 0.0011) : 0.0020;
  if (player.assistMode && !player.vehicle && director?.bots?.length) {
    camera.getWorldDirection(_camDir);
    for (let bi = 0; bi < director.bots.length; bi++) {
      const b = director.bots[bi];
      if (!b.alive || b.team === player.team) continue;
      _assistTarget.set(b.pos.x, b.pos.y + (b.crouch ? 0.94 : 1.34), b.pos.z);
      _assistToBot.subVectors(_assistTarget, camera.position);
      const d = _assistToBot.length();
      if (d > 1.2 && d < 75 && _assistToBot.dot(_camDir) / d > 0.9991) {
        sens *= 0.68;
        break;
      }
    }
  }
  if (keys.has('AltLeft') || keys.has('AltRight')) {
    player.freeLookYawOffset = THREE.MathUtils.clamp(player.freeLookYawOffset - dx * sens, -2.1, 2.1);
  } else {
    player.yaw -= dx * sens;
    player.freeLookYawOffset = THREE.MathUtils.lerp(player.freeLookYawOffset, 0, 0.25);
  }
  player.pitch = THREE.MathUtils.clamp(player.pitch - dy * sens, -1.44, 1.44);
  if (player.firstPerson && !isLocalDriver()) weapons?.addLookSway(dx, dy);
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
  if (player._autoHealCd > 0) player._autoHealCd = Math.max(0, player._autoHealCd - dt);
  if (player._autoPlateCd > 0) player._autoPlateCd = Math.max(0, player._autoPlateCd - dt);
  if (player.ziplineSafeTimer > 0) player.ziplineSafeTimer = Math.max(0, player.ziplineSafeTimer - dt);
  player._outOfCombatSec += dt;
  if (player.assistMode && !player.downed && player.alive) {
    if (player._outOfCombatSec >= 3.2 && player.armor < Math.round(player.maxArmor * 0.45) && weapons?.armorPlates > 0 && player._autoPlateCd <= 0) {
      player._autoPlateCd = 4.5;
      if (triggerUseArmorPlate(true)) {
        player.autoPlatesUsed = (player.autoPlatesUsed || 0) + 1;
        showNotice(`智能补甲：脱战自动插入防弹插板（余板 ${weapons.armorPlates}）`, 1800);
      }
    }
    if (player._outOfCombatSec > 5.0 && player.hp > 0 && player.hp < 72) {
      player.hp = Math.min(72, player.hp + dt * 10);
    }
  }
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
    const driving = isLocalDriver();
    const tb = touchHud.vehicleBtns;
    const input = driving ? {
      forward: (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) || tb.forward,
      backward: (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) || tb.backward,
      left: (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) || tb.left,
      right: (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) || tb.right,
      up: (keys.has('Space') ? 1 : 0) || tb.up,
      down: (keys.has('ControlLeft') || keys.has('ControlRight') ? 1 : 0) || tb.down,
      yawLeft: 0,
      yawRight: 0,
      strafeLeft: 0,
      strafeRight: 0,
      boost: keys.has('ShiftLeft') || keys.has('ShiftRight') || !!tb.boost,
      handbrake: keys.has('Space') && v.domain === 'ground',
    } : null;
    const onVehDrift = (veh) => {
      audio.playTireScreech(veh.pos.distanceTo(camera.position));
    };
    vehicles.update(dt, v, input, camera.position, allCombatActors, onVehicleHitActor, camera, onVehDrift, world.destructibles, handleDestructibleExplosion);
    vehicles.updateCockpit(dt, driving ? v : null, driving ? (input.left - input.right) : 0, driving ? (input.forward - input.backward) : 0, player.operatorId);
    audio.updateVehicleAudio(dt, v, true);
    const pose = vehicles.getSeatWorldPose(v, Math.max(0, player.vehicleSeat), _localSeatPose);
    player.pos.set(pose.hip.x, pose.hip.y - 0.56, pose.hip.z);
    if (driving) {
      player.yaw = v.yaw;
    }
    player.hitPunchPitch = THREE.MathUtils.lerp(player.hitPunchPitch, 0, Math.min(1, dt * 11));
    player.hitPunchRoll = THREE.MathUtils.lerp(player.hitPunchRoll, 0, Math.min(1, dt * 11));
    playerAvatar.root.visible = false; // Unified 1P animated cockpit rig (driver) or 1P weapon viewmodel (passenger)!
    playerAvatar.root.position.copy(player.pos);
    playerAvatar.root.rotation.set(pose.pitch, driving ? v.yaw : player.yaw, pose.roll, 'YXZ');
    playerAvatar.updateFirstPersonHidden(dt, { seated: true, voiceLevel: audio.getVoiceAmplitude(dt) });
    return;
  }

  if (player.ziplineRide) {
    vehicles.update(dt, null, null, camera.position, allCombatActors, onVehicleHitActor, camera, (veh) => {
      audio.playTireScreech(veh.pos.distanceTo(camera.position));
    }, world.destructibles, handleDestructibleExplosion);
    vehicles.updateCockpit(dt, null);
    audio.updateVehicleAudio(dt, null, false);
    const zPose = world.ziplines?.sampleRidePose?.(player.ziplineRide, dt, 14.5);
    if (!zPose || zPose.finished) {
      exitZiplineRide(false, true);
      return;
    }
    player.pos.set(zPose.x, zPose.y, zPose.z);
    player.vel.set(zPose.dirX * 14.5, zPose.dirY * 14.5, zPose.dirZ * 14.5);
    player.grounded = false;
    player.inWater = false;
    player.swimming = false;
    player.diving = false;
    player.hitPunchPitch = THREE.MathUtils.lerp(player.hitPunchPitch, 0, Math.min(1, dt * 11));
    player.hitPunchRoll = THREE.MathUtils.lerp(player.hitPunchRoll, zPose.roll, Math.min(1, dt * 10));
    playerAvatar.root.visible = false;
    playerAvatar.root.position.copy(player.pos);
    playerAvatar.root.rotation.y = player.yaw;
    playerAvatar.updateFirstPersonHidden(dt, { seated: false, voiceLevel: audio.getVoiceAmplitude(dt) });
    return;
  }

  if (player.transitRide) {
    vehicles.update(dt, null, null, camera.position, allCombatActors, onVehicleHitActor, camera, (veh) => {
      audio.playTireScreech(veh.pos.distanceTo(camera.position));
    }, world.destructibles, handleDestructibleExplosion);
    vehicles.updateCockpit(dt, null);
    audio.updateVehicleAudio(dt, null, false);
    const pose = world.danyangCity?.liveTraffic?.getTransitRidePose?.(player.transitRide);
    if (!pose || pose.nearTurnaround) {
      exitPublicTransit('动车组抵达丹阳区段折返界，已安全下车返回丹阳站二站台！');
      return;
    }
    player.pos.set(pose.x, pose.y, pose.z);
    player.vel.set(0, 0, 0);
    player.grounded = true;
    player.inWater = false;
    player.swimming = false;
    player.diving = false;
    player.hitPunchPitch = THREE.MathUtils.lerp(player.hitPunchPitch, 0, Math.min(1, dt * 11));
    player.hitPunchRoll = THREE.MathUtils.lerp(player.hitPunchRoll, 0, Math.min(1, dt * 11));
    playerAvatar.root.visible = false;
    playerAvatar.root.position.copy(player.pos);
    playerAvatar.root.rotation.y = player.yaw;
    playerAvatar.updateFirstPersonHidden(dt, { seated: true, voiceLevel: audio.getVoiceAmplitude(dt) });
    return;
  }

  vehicles.update(dt, null, null, camera.position, allCombatActors, onVehicleHitActor, camera, (veh) => {
    audio.playTireScreech(veh.pos.distanceTo(camera.position));
  }, world.destructibles, handleDestructibleExplosion);
  vehicles.updateCockpit(dt, null);
  audio.updateVehicleAudio(dt, null, false);
  if (player.fastRopeCombatWindow > 0) player.fastRopeCombatWindow = Math.max(0, player.fastRopeCombatWindow - dt);
  if (fastRopeFadeTimer > 0) {
    fastRopeFadeTimer = Math.max(0, fastRopeFadeTimer - dt);
    if (fastRopeFadeTimer <= 0 && !player.fastRoping) fastRopeMesh.visible = false;
  }

  // V7.6 2-Phase Anti-Clip / Anti-Flash Vault & Ledge-Mantle Trajectory!
  // Phase 1 (0..0.42): climb vertically at front-face standoff until feet clear crestY (ZERO obstacle clipping!)
  // Phase 2 (0.42..1.0): glide horizontally across crest onto pre-verified clear landing point (ZERO teleport spiral!)
  if (player.vaultState) {
    const vs = player.vaultState;
    vs.t += dt / Math.max(0.22, vs.duration || 0.38);
    const u = Math.min(1, vs.t);
    const smooth01 = (x) => { const c = THREE.MathUtils.clamp(x, 0, 1); return c * c * (3 - 2 * c); };
    const standX = vs.standoffX ?? vs.startX;
    const standZ = vs.standoffZ ?? vs.startZ;
    const apexY = Math.max(vs.crestY + (vs.kind === 'vault' ? 0.16 : 0.08), vs.endY + 0.06);
    if (u < 0.42) {
      const p1 = smooth01(u / 0.42);
      player.pos.x = THREE.MathUtils.lerp(vs.startX, standX, p1);
      player.pos.z = THREE.MathUtils.lerp(vs.startZ, standZ, p1);
      player.pos.y = THREE.MathUtils.lerp(vs.startY, apexY, p1);
    } else {
      const p2 = smooth01((u - 0.42) / 0.58);
      player.pos.x = THREE.MathUtils.lerp(standX, vs.endX, p2);
      player.pos.z = THREE.MathUtils.lerp(standZ, vs.endZ, p2);
      player.pos.y = THREE.MathUtils.lerp(apexY, vs.endY, p2) + Math.sin(p2 * Math.PI) * 0.06;
    }
    player.vel.set((vs.endX - vs.startX) / Math.max(0.22, vs.duration), 0, (vs.endZ - vs.startZ) / Math.max(0.22, vs.duration));
    player.grounded = false;
    player.stepSmoothY *= Math.exp(-19 * dt);
    player.coverPeekSmooth *= Math.exp(-14 * dt);
    if (u >= 1) {
      player.pos.set(vs.endX, vs.endY, vs.endZ);
      player.grounded = true;
      player.swimming = false;
      player.inWater = false;
      player.diving = false;
      player.vel.y = 0;
      if (vs.mustCrouch) player.crouch = true;
      player.vaultState = null;
      weapons?.addJumpImpulse?.(-1.2);
      audio.playFootstep(vs.surface || 'stone', 4.2);
      vfx.spawnFootContact(player.pos, vs.surface || 'stone', 0.9);
      hudAcc = 1.0;
    }
    const avatarVisibleV = !player.firstPerson && !player.ads;
    playerAvatar.root.visible = avatarVisibleV;
    playerAvatar.root.position.copy(player.pos);
    playerAvatar.root.rotation.y = player.yaw;
    if (avatarVisibleV) {
      playerAvatar.updateAnimation(dt, {
        speed: Math.hypot(player.vel.x, player.vel.z),
        crouch: false,
        vaulting: Boolean(player.vaultState),
        vaultProgress: player.vaultState ? player.vaultState.t : 1,
        vaultHandWorld: vs.handWorld,
        pitch: player.pitch,
        collider: world.collider,
        nearCamera: true,
        voiceLevel: audio.getVoiceAmplitude(dt),
      });
    } else {
      playerAvatar.updateFirstPersonHidden(dt, {
        airborne: false,
        voiceLevel: audio.getVoiceAmplitude(dt),
      });
    }
    player.sprinting = false;
    return;
  }

  // Pressing Shift + movement auto-uncrouches from toggle-crouch (still gated by ceiling headroom!)
  if (
    (keys.has('ShiftLeft') || keys.has('ShiftRight')) &&
    !player.ads &&
    !player.ctrlCrouch &&
    player.slideTimer <= 0 &&
    (keys.has('KeyW') || keys.has('KeyA') || keys.has('KeyS') || keys.has('KeyD'))
  ) {
    player.toggleCrouch = false;
  }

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
    const recRate = Math.min(1, dt * (player.assistMode ? 16 : 11));
    const dp = player.recoilRecoverPitch * recRate;
    const dy = player.recoilRecoverYaw * recRate;
    player.pitch = THREE.MathUtils.clamp(player.pitch - dp, -1.44, 1.44);
    player.yaw -= dy;
    player.recoilRecoverPitch -= dp;
    player.recoilRecoverYaw -= dy;
  }

  // V3.9 Zero-Barrier Mobile/Touch Auto-Fire when crosshair locks onto unobstructed enemy
  if (touchHud.enabled && player.touchAutoFire && player.assistMode && !player.vehicle && !uiPaused && player.alive) {
    player._autoFireAcc += dt;
    if (player._autoFireAcc >= 0.09) {
      player._autoFireAcc = 0;
      camera.getWorldDirection(_camDir);
      if (findAimAssistDir(camera.position, _camDir, player.ads ? 2.6 : 2.2, 58)) {
        tryFireLocal();
      }
    }
  }

  let isSprinting = false;
  let moveInputMag = 0;
  if (player.slideTimer > 0) {
    player.slideTimer -= dt;
    player.vel.x *= Math.max(0, 1 - 1.8 * dt);
    player.vel.z *= Math.max(0, 1 - 1.8 * dt);
    if (player.slideTimer <= 0) player.toggleCrouch = false;
  } else {
    const fwdIn = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) - touchHud.joy.y;
    const latIn = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + touchHud.joy.x;
    const shiftHeld = keys.has('ShiftLeft') || keys.has('ShiftRight');
    const mag = Math.hypot(fwdIn, latIn);
    moveInputMag = mag;
    isSprinting = (shiftHeld || touchHud.joy.sprint) && mag > 0.1 && !player.crouch && !player.downed && !player.ads;
    const weaponWeight = weapons?.activeDef?.moveSpeedMult || 1.0;
    const firingPace = (weapons && weapons.combatHoldTimer > 0.10 && weapons.activeDef?.category !== 'MELEE') ? 0.86 : 1.0;
    const baseMove = (isSprinting ? 7.25 : 4.85) * weaponWeight * firingPace;
    const waterMult = player.swimming ? 0.52 : player.inWater ? 0.64 : 1.0;
    const moveSpeed = (player.downed ? 1.3 : player.fastRoping ? 1.4 : player.parachute ? 12.0 : player.crouch ? 2.25 : player.ads ? 2.75 : baseMove) * waterMult;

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
  player.sprinting = isSprinting;

  // V7.6 High-Hz Running Jump Timers: Coyote Time (0.13s), Jump Buffer (0.14s), Liftoff Guard (0.095s)
  if (player.grounded && !player.swimming) player.coyoteTimer = 0.13;
  else if (player.coyoteTimer > 0) player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
  if (player.justJumpedTimer > 0) player.justJumpedTimer = Math.max(0, player.justJumpedTimer - dt);
  if (player.jumpBufferTimer > 0) {
    player.jumpBufferTimer = Math.max(0, player.jumpBufferTimer - dt);
    if (player.grounded && !player.swimming && !player.vaultState) {
      triggerJumpOrParachute(true);
    }
  }
  if (player.waterBreathingTimer > 0) player.waterBreathingTimer = Math.max(0, player.waterBreathingTimer - dt);

  if (!player.grounded && !player.swimming) {
    if (player.fastRoping) {
      player.vel.y = -9.6;
    } else {
      const grav = player.parachute ? 3.2 : 12.8;
      player.vel.y -= grav * dt;
      if (player.parachute && player.vel.y < -5.8) player.vel.y = -5.8;
    }
    // CRITICAL V7.6 Running-Jump Fix: integrate upward lift BEFORE horizontal moveCharacter so 120–240Hz & uphill jumps NEVER snap back to ground!
    if (player.vel.y > 0) {
      const headH = player.crouch ? 1.15 : 1.68;
      const nextY = player.pos.y + player.vel.y * dt;
      const ceilY = world.collider.ceilingAt(player.pos.x, player.pos.z, player.pos.y, headH + 0.55);
      if (ceilY !== null && nextY + headH > ceilY - 0.06) {
        player.pos.y = Math.max(player.pos.y, ceilY - headH - 0.06);
        player.vel.y = 0;
        player.ceilingHitCount++;
        player.hitPunchPitch = THREE.MathUtils.clamp(player.hitPunchPitch - 0.035, -0.08, 0.08);
      } else {
        player.pos.y = nextY;
      }
    }
  }

  // V8.7 Moving-Platform Carry: standing on a live cruising 32m Grand Canal cargo barge carries player seamlessly!
  if (player.grounded && !player.swimming && !player.vehicle && !player.transitRide) {
    const carry = world.danyangCity?.liveTraffic?.getPlatformCarryAt?.(player.pos);
    if (carry) {
      player.pos.x += carry.dx;
      player.pos.z += carry.dz;
      player.pos.y = carry.surfaceY;
      player.yaw += carry.dyaw;
    }
  }

  const preMoveX = player.pos.x;
  const preMoveY = player.pos.y;
  const preMoveZ = player.pos.z;
  const swimSpeedBoost = player.swimming && player.waterBreathingTimer > 0 ? 1.50 : 1.0;
  const res = world.collider.moveCharacter(player.pos, player.vel.x * swimSpeedBoost * dt, player.vel.z * swimSpeedBoost * dt, {
    crouch: player.crouch || player.slideTimer > 0,
    airborne: !player.grounded,
    swimming: player.swimming,
  });
  player.inWater = res.inWater;
  player.swimming = !!res.swimming;
  player.surface = res.surface || 'stone';

  // V5.7 Smooth Stair & Curb Step-Up Camera Spring (eliminates 1-frame 18–35cm vertical stair pops!)
  if (player.grounded && !player.swimming) {
    const dyStep = player.pos.y - preMoveY;
    if (Math.abs(dyStep) > 0.015 && Math.abs(dyStep) <= 0.46) {
      player.stepSmoothY = THREE.MathUtils.clamp(player.stepSmoothY - dyStep, -0.34, 0.34);
    }
  }
  player.stepSmoothY *= Math.exp(-19 * dt);
  if (Math.abs(player.stepSmoothY) < 0.0005) player.stepSmoothY = 0;

  // V5.7 Campus Soft-Foliage / Hedge Physical Brushing (gentle drag, leaf scatter VFX, organic rustle foley & stealth trade-off!)
  player.foliageOverlap = world.collider.queryFoliageOverlap(player.pos.x, player.pos.y, player.pos.z);
  if (player.foliageRustleCd > 0) player.foliageRustleCd = Math.max(0, player.foliageRustleCd - dt);
  if (player.foliageOverlap > 0.05) {
    const brushDrag = 1 - 0.12 * player.foliageOverlap * Math.min(1, dt * 12);
    player.vel.x *= brushDrag;
    player.vel.z *= brushDrag;
  }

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
    // V7.6 Full 3-State Water Interaction: Surface Floating (Archimedes) + 3D Diving (Ctrl / C / Look-down W) + Surfacing (Space) + Oxygen!
    const wantDive = keys.has('ControlLeft') || keys.has('ControlRight') || keys.has('KeyC') || (keys.has('KeyW') && player.pitch < -0.45);
    const wantRise = keys.has('Space') || (keys.has('KeyW') && player.pitch > 0.42);
    const diveSpeed = player.waterBreathingTimer > 0 ? 4.2 : 2.95;
    if (wantDive) {
      player.vel.y = THREE.MathUtils.lerp(player.vel.y, -diveSpeed, Math.min(1, dt * 8));
    } else if (wantRise) {
      player.vel.y = THREE.MathUtils.lerp(player.vel.y, diveSpeed, Math.min(1, dt * 8));
    } else if (player.pos.y > WATER_Y - 1.52) {
      // Natural floating buoyancy right at waterline (head cleanly above surface)
      const targetFloatY = WATER_Y - 1.24 + Math.sin(performance.now() * 0.0024) * 0.04;
      player.vel.y += (targetFloatY - player.pos.y) * 12.0 * dt;
      player.vel.y *= Math.exp(-5.0 * dt);
    } else {
      // Gentle underwater neutral buoyancy hover (slowly drifts up at +0.18 m/s so player can explore 砚池底 comfortably!)
      player.vel.y = THREE.MathUtils.lerp(player.vel.y, 0.18, Math.min(1, dt * 5));
    }
    const minBedY = Math.min(res.groundY + 0.08, WATER_Y - 1.35);
    player.pos.y = THREE.MathUtils.clamp(player.pos.y + player.vel.y * dt, minBedY, WATER_Y - 0.56);
    player.grounded = false;
    player.parachute = false;
    player.diving = (player.pos.y + 1.35) < WATER_Y;

    // V8.0 P0 Auto-Shore-Climb: pushing W/stick continuously against a seawall/bank at surface climbs right out onto shore!
    const movedHorizSwim = Math.hypot(player.pos.x - preMoveX, player.pos.z - preMoveZ);
    const intentHorizSwim = Math.hypot(player.vel.x, player.vel.z) * swimSpeedBoost * dt;
    if (!wantDive && player.pos.y >= WATER_Y - 1.62 && moveInputMag > 0.30 && intentHorizSwim > 0.008 && movedHorizSwim < intentHorizSwim * 0.32) {
      player.waterClimbBlockSec = (player.waterClimbBlockSec || 0) + dt;
      if (player.waterClimbBlockSec >= 0.12) {
        if (tryStartWaterClimb(player.vel.x, player.vel.z)) {
          return;
        }
        player.waterClimbBlockSec = 0.04;
      }
    } else {
      player.waterClimbBlockSec = 0;
    }
    if (player.diving && player.waterBreathingTimer <= 0) {
      player.oxygen = Math.max(0, player.oxygen - dt * 4.5);
      if (player.oxygen <= 0 && !player.assistMode) {
        applyPlayerDamage(dt * 8, '水下缺氧', player.pos, 'torso');
      }
    } else {
      player.oxygen = Math.min(player.maxOxygen, player.oxygen + dt * 36.0);
    }
    if (player.fastRoping) {
      player.fastRoping = false;
      fastRopeFadeTimer = 0.4;
    }
    if (Math.hypot(player.vel.x, player.vel.z) > 0.55 || Math.abs(player.vel.y) > 0.8) {
      audio.playWaterStroke(0);
      if (!player.diving && Math.random() < dt * 4.5) world.pond?.addRipple?.(player.pos.x, player.pos.z, 0.72);
    }
  } else if (!player.grounded) {
    player.diving = false;
    player.oxygen = Math.min(player.maxOxygen, player.oxygen + dt * 36.0);
    // Downward integration (upward already integrated cleanly before horizontal moveCharacter!)
    if (player.vel.y <= 0) {
      player.pos.y += player.vel.y * dt;
    }

    if (
      player.assistMode &&
      !player.parachute &&
      !player.fastRoping &&
      !player.inWater &&
      player.vel.y < -11.5 &&
      player.pos.y - res.groundY > 5.5 &&
      player.pos.y - res.groundY < 20.0
    ) {
      player.parachute = true;
      showNotice('智能开伞：高空坠落已自动展开防摔降落伞！', 1800);
    }

    if (player.vel.y <= 0 && player.justJumpedTimer <= 0 && player.pos.y <= res.groundY + 0.04) {
      landedImpactVy = Math.abs(player.vel.y);
      const wasParachute = player.parachute;
      const wasFastRope = player.fastRoping;
      player.pos.y = res.groundY;
      player.vel.y = 0;
      player.grounded = true;
      player.parachute = false;
      player.fastRoping = false;
      // V4.0 Anti-Stuck Landing Depenetration (prevents jumping over a low wall/fence & dropping into a dead-locked pocket!)
      world.collider.depenetrateCharacter(player.pos, player.crouch ? 1.15 : 1.68);
      weapons?.addJumpImpulse(-Math.min(3.4, 1.4 + landedImpactVy * 0.35));
      playerAvatar.applyLandingImpact(landedImpactVy);
      audio.playFootstep(player.inWater ? 'water' : player.surface, Math.min(8, 3.5 + landedImpactVy * 0.5));
      vfx.spawnFootContact(player.pos, player.inWater ? 'water' : player.surface, Math.min(1.5, 0.7 + landedImpactVy * 0.12));
      if (player.inWater) world.pond?.addRipple?.(player.pos.x, player.pos.z, 1.2);
      if (wasFastRope) {
        player.fastRopeCombatWindow = 5.5;
        fastRopeFadeTimer = 0.85;
        vfx.spawnImpact(player.pos.clone(), new THREE.Vector3(0, 1, 0), 'stone', 0.85);
        showNotice('索降触地 · 5.5s 突入破敌高光窗口已激活！', 1800);
      }
      // Realistic High-Altitude Fall Impact on Legs & HP (unparachuted drop > ~3.2m; parachute, fast-rope & zipline land safely!)
      if (!wasParachute && !wasFastRope && !(player.ziplineSafeTimer > 0) && !player.inWater && landedImpactVy > 9.0) {
        player.fallDamageCount++;
        const fallDmg = Math.min(68, Math.round((landedImpactVy - 8.6) * 7.2));
        player.parts.legL = Math.max(15, player.parts.legL - fallDmg * 0.9);
        player.parts.legR = Math.max(15, player.parts.legR - fallDmg * 0.9);
        applyPlayerDamage(fallDmg, '高空坠落冲击', player.pos, 'limb', 'legL');
        showNotice(`高空坠落冲击 (-${fallDmg}) · 空中按 Space 可展开战术降落伞！`, 2200);
      }
    }
  } else {
    player.diving = false;
    player.oxygen = Math.min(player.maxOxygen, player.oxygen + dt * 36.0);
    if (!res.grounded && player.pos.y > res.groundY + 0.45) {
      player.grounded = false;
    }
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
  if (player.grounded && horizSpeed > 0.5) {
    player.gaitBobPhase += horizSpeed * dt * 2.15;
  }
  // V5.7 Foliage brush rustle & dislodged leaves when pushing through hedges
  if (player.foliageOverlap > 0.15 && horizSpeed > 1.05 && player.foliageRustleCd <= 0) {
    player.foliageRustleCd = 0.28;
    player.foliageTouches++;
    vfx.spawnFoliageRustle({ x: player.pos.x, y: player.pos.y + 0.9, z: player.pos.z }, player.vel, 5);
    audio.playFoliageRustle(horizSpeed, 0);
    if (!player.crouch) director?.emitSound?.(player.pos, 'step');
  }
  // V5.7 Tactical Slide surface friction dust trail
  if (player._slideFxCd > 0) player._slideFxCd = Math.max(0, player._slideFxCd - dt);
  if (player.slideTimer > 0 && horizSpeed > 3.0 && player._slideFxCd <= 0) {
    player._slideFxCd = 0.09;
    vfx.spawnFootContact(player.pos, player.inWater ? 'water' : player.surface, 1.25);
  }
  // Crouch (Ctrl) emits zero audible footsteps; Shift sprints with brisk stride cadence!
  if (player.grounded && horizSpeed > 1.2 && !player.crouch && player.slideTimer <= 0) {
    player.stepPhase += horizSpeed * dt * 2.2;
    const half = Math.floor(player.stepPhase / Math.PI);
    if (half !== player.lastStepHalf) {
      player.lastStepHalf = half;
      audio.playFootstep(player.inWater ? 'water' : player.surface, horizSpeed);
      if (horizSpeed > 3.5 || player.inWater) {
        vfx.spawnFootContact(player.pos, player.inWater ? 'water' : player.surface, 0.8);
      }
      if (player.inWater) world.pond?.addRipple?.(player.pos.x, player.pos.z, 0.55);
    }
  }

  // V5.7 20Hz Contextual Cover Bracing (ADS / Crouch Weapon Rest + Smart Low-Cover Tiptoe Peek) & 12Hz Forward Vault Prompt
  player._coverProbeAcc += dt;
  if (player._coverProbeAcc >= 0.05) {
    player._coverProbeAcc = 0;
    if (!player.swimming && !player.downed && horizSpeed < 1.85 && (player.ads || player.crouch)) {
      const cb = world.collider.probeCoverBrace(player.pos, player.yaw, player.pitch, player.crouch);
      const nextBraced = Boolean(cb.braced);
      if (nextBraced && !player.coverBraced && player.ads) audio.playCoverMount(true);
      player.coverBraced = nextBraced;
      player.coverMode = nextBraced ? cb.mode : 'none';
      player.coverPeekLift = (nextBraced && player.ads) ? cb.peekLift : 0;
    } else {
      player.coverBraced = false;
      player.coverMode = 'none';
      player.coverPeekLift = 0;
    }
  }
  player.coverPeekSmooth = THREE.MathUtils.lerp(player.coverPeekSmooth, player.coverPeekLift, Math.min(1, dt * 14));

  player._vaultPromptAcc += dt;
  if (player._vaultPromptAcc >= 0.085) {
    player._vaultPromptAcc = 0;
    if (player.swimming && !player.downed && player.pos.y >= WATER_Y - 1.80) {
      const wcAhead = world.collider.probeWaterEdgeClimb(player.pos, fx, fz);
      player.canWaterClimbAhead = Boolean(wcAhead);
      player.canVaultAhead = Boolean(wcAhead);
      player.canMantleAhead = Boolean(wcAhead);
    } else if (player.grounded && !player.swimming && !player.downed && !player.ads) {
      const vpAhead = world.collider.probeVaultOrMantle(player.pos, fx, fz);
      player.canWaterClimbAhead = false;
      player.canVaultAhead = Boolean(vpAhead);
      player.canMantleAhead = Boolean(vpAhead && vpAhead.kind === 'mantle');
    } else {
      player.canWaterClimbAhead = false;
      player.canVaultAhead = false;
      player.canMantleAhead = false;
    }
  }

  if (player.grounded && !player.downed && !player.ads && moveInputMag > 0.45) {
    player._stuckCheckAcc += dt;
    if (player._stuckCheckAcc >= 0.55) {
      const moved = Math.hypot(player.pos.x - player._stuckAnchor.x, player.pos.z - player._stuckAnchor.z);
      const headH = player.crouch ? 1.15 : 1.68;
      if (
        moved < 0.06 &&
        (world.collider.blocked(player.pos.x, player.pos.y, player.pos.z, headH) ||
          world.collider.countContacts(player.pos.x, player.pos.y, player.pos.z, headH) >= 2)
      ) {
        triggerPlayerUnstuck(false);
      } else {
        player._stuckCheckAcc = 0;
        player._stuckAnchor.copy(player.pos);
      }
    }
  } else {
    player._stuckCheckAcc = 0;
    player._stuckAnchor.copy(player.pos);
  }

  if (player.assistMode && !player.vehicle && director?.mode === 'hazard' && !activeLootBox) {
    const walkBox = director.findNearestLootBox(player.pos, 2.2);
    if (walkBox) {
      const { gained, count } = director.takeAllFromBox(walkBox);
      const gearMsg = applyPendingGearDrops();
      if (count > 0) showNotice(`自动拾取：${walkBox.label} ×${count} (+₩${gained.toLocaleString()})${gearMsg ? ` · ${gearMsg}` : ''}`, 2000);
      notifyLootOpenedIfEmpty(walkBox);
    }
  }

  if (activeLootBox && player.pos.distanceTo(activeLootBox.pos) > 5.5) {
    closeLootDrawer();
  }

  const avatarVisible = !player.firstPerson && !player.ads;
  playerAvatar.root.visible = avatarVisible;
  playerAvatar.root.position.copy(player.pos);
  playerAvatar.root.rotation.y = player.yaw;
  if (avatarVisible) {
    const vFwdLocal = player.vel.x * fx + player.vel.z * fz;
    const vLatLocal = player.vel.x * rrx + player.vel.z * rrz;
    const backpedalLocal = vFwdLocal < -0.35;
    const strafeAngLocal = horizSpeed > 0.35
      ? THREE.MathUtils.clamp(Math.atan2(vLatLocal, Math.abs(vFwdLocal) + 0.15) * (backpedalLocal ? -0.7 : 0.85), -0.60, 0.60)
      : 0;
    playerAvatar.updateAnimation(dt, {
      speed: horizSpeed,
      crouch: player.crouch,
      sliding: player.slideTimer > 0,
      swimming: player.swimming,
      diving: player.diving,
      airborne: !player.grounded && !player.parachute && !player.swimming,
      velY: player.vel.y,
      lean: player.lean,
      strafeAngle: strafeAngLocal,
      backpedal: backpedalLocal,
      reloadProg: weapons?.reloading ? Math.min(1, 1 - weapons.reloadTimer / Math.max(0.1, weapons.reloadDuration)) : 0,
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
  } else {
    playerAvatar.updateFirstPersonHidden(dt, {
      airborne: !player.grounded && !player.parachute,
      parachute: player.parachute,
      accelFwd,
      accelLat,
      impactVy: landedImpactVy,
      voiceLevel: audio.getVoiceAmplitude(dt),
    });
  }
}

const _crosshairDom = {
  root: $('crosshair'),
  t: $('crosshair')?.querySelector('.ch-t') || null,
  b: $('crosshair')?.querySelector('.ch-b') || null,
  l: $('crosshair')?.querySelector('.ch-l') || null,
  r: $('crosshair')?.querySelector('.ch-r') || null,
  lastGap: -1,
};
const _slotBtns = Array.from(document.querySelectorAll('[data-slot]'));
const _havocPips = {};
document.querySelectorAll('[data-sec]').forEach((el) => { _havocPips[el.dataset.sec] = el; });
const _hudCache = {};
function setCachedText(id, val) {
  if (_hudCache[id] === val) return;
  _hudCache[id] = val;
  const el = $(id);
  if (el) el.textContent = val;
}
function setCachedHtml(id, val) {
  if (_hudCache[id] === val) return;
  _hudCache[id] = val;
  const el = $(id);
  if (el) el.innerHTML = val;
}

function updateCamera(dt) {
  const def = weapons.activeDef;
  const ud = weapons.viewMesh?.userData;
  const drivingNow = isLocalDriver();
  const turretNow = getLocalTurret();
  const hasPipOptic = Boolean(ud?.pipScopeMat && ud?.pipSpec && !isSoftwareGpu);
  const usePipNow = !drivingNow && !turretNow && player.ads && hasPipOptic;
  pipActiveThisFrame = usePipNow;

  // In True PiP Dual-Render Scope mode: outer camera maintains natural 64° peripheral FOV while 3D lens zooms 3.2x / 4x / 9.5x!
  const awpFov = player.awpZoomStage === 1 ? 34 : def.adsFov;
  const adsFov = usePipNow ? 64 : (def.id === 'awm' ? awpFov : (def.optic === '4x' ? def.adsFov : 58));
  player.fireFovKick = THREE.MathUtils.lerp(player.fireFovKick || 0, 0, Math.min(1, dt * 20));
  const baseTargetFov = drivingNow
    ? (player.vehicle.domain === 'space' ? 76 : 70)
    : turretNow
    ? (player.ads ? (turretNow.spec.adsFov || 48) : 72)
    : player.ads
    ? adsFov
    : player.slideTimer > 0
    ? 80
    : (player.sprinting && Math.hypot(player.vel.x, player.vel.z) > 5.6)
    ? 78.5
    : player.firstPerson
    ? 74
    : 64;
  const targetFov = baseTargetFov + (drivingNow ? 0 : (player.fireFovKick || 0));
  if (Math.abs(camera.fov - targetFov) > 0.05) {
    const fovRate = (player.fireFovKick || 0) > 0.2 ? 36 : 16;
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * fovRate));
    camera.updateProjectionMatrix();
  }

  const showLegacyScope = !drivingNow && !turretNow && player.ads && (def.optic === '4x' || def.optic === '8x') && !usePipNow;
  $('scopeOverlay').hidden = !showLegacyScope;
  const chEl = $('crosshair');
  const hipCrossAlpha = showLegacyScope || usePipNow || drivingNow || Boolean(turretNow)
    ? 0
    : (1 - THREE.MathUtils.smoothstep(weapons.adsBlend || 0, 0.20, 0.68));
  chEl.style.opacity = hipCrossAlpha.toFixed(2);
  chEl.classList.toggle('awp-unscoped', def.id === 'awm' && !player.ads);

  // Live PiP Laser Rangefinder & Zoom Readout Badge!
  const rfBadge = $('pipRangeBadge');
  if (rfBadge) {
    rfBadge.hidden = !usePipNow;
    if (usePipNow) {
      const magLabel = def.id === 'awm' ? (player.awpZoomStage === 2 ? '9.5×' : '4.0×') : '3.2×';
      const distStr = weapons.rangefinderDist > 0.5 ? `${weapons.rangefinderDist.toFixed(1)}M` : '---.-M';
      const lockTag = weapons.rangefinderOnTarget ? ' [目标]' : '';
      const braceTag = player.coverBraced ? ' · [架枪稳镜]' : '';
      rfBadge.textContent = `PiP ${magLabel} · RNG ${distStr}${lockTag}${braceTag} · ${player.breathHold ? '屏息稳定中' : 'SHIFT 屏息'}`;
    }
  }

  // Live CS:GO Dynamic Crosshair Gap + V9.1.1 Instant Firing Kick & Gold Flash!
  if (!showLegacyScope && !usePipNow && !drivingNow) {
    const spd = Math.hypot(player.vel.x, player.vel.z);
    const dynSpread = weapons.getDynamicSpread(spd, player.grounded, player.crouch, player.ads);
    const fireKickPx = weapons.crosshairKick || 0;
    const gapPx = THREE.MathUtils.clamp(2.2 + dynSpread * 380 + fireKickPx, 2.0, 30.0);
    chEl.classList.toggle('firing-kick', fireKickPx > 1.8);
    if (Math.abs(gapPx - _crosshairDom.lastGap) > 0.08) {
      _crosshairDom.lastGap = gapPx;
      const g = gapPx.toFixed(1);
      if (_crosshairDom.t) _crosshairDom.t.style.transform = `translateY(-${g}px)`;
      if (_crosshairDom.b) _crosshairDom.b.style.transform = `translateY(${g}px)`;
      if (_crosshairDom.l) _crosshairDom.l.style.transform = `translateX(-${g}px)`;
      if (_crosshairDom.r) _crosshairDom.r.style.transform = `translateX(${g}px)`;
    }
  }

  const orbitOverride = typeof player.qaOrbitYaw === 'number' && Math.abs(player.qaOrbitYaw) > 0.0001;
  const lookYaw = player.yaw + (orbitOverride ? player.qaOrbitYaw : (keys.has('AltLeft') || keys.has('AltRight') ? player.freeLookYawOffset : 0));

  if (player.vehicle) {
    // V5.1 Calibrated Zero-Lag Hollow-Cabin Seat & 1P Mounted Turret Gunner Sight Camera!
    const v = player.vehicle;
    if (turretNow) {
      const clampedPitch = THREE.MathUtils.clamp(player.pitch + player.hitPunchPitch, -0.68, 0.82);
      vehicles.aimTurretWorld(v, player.vehicleSeat, lookYaw, clampedPitch, dt);
      const tPose = vehicles.getTurretCameraPose(v, player.vehicleSeat, player.ads, _localTurretPose);
      if (tPose) camera.position.copy(tPose.eye);
      camera.rotation.set(clampedPitch, lookYaw, -(v.roll || 0) * 0.25 + player.hitPunchRoll, 'YXZ');
      return;
    }
    const pose = vehicles.getSeatWorldPose(v, Math.max(0, player.vehicleSeat), _localSeatPose);
    camera.position.copy(pose.eye);
    if (drivingNow) {
      const freeOffset = THREE.MathUtils.clamp(player.freeLookYawOffset, -1.25, 1.25);
      camera.rotation.set(
        THREE.MathUtils.clamp((v.pitch || 0) * 0.72 + player.pitch * 0.45, -0.75, 0.75),
        v.yaw + freeOffset,
        -(v.roll || 0) * 0.55,
        'YXZ'
      );
    } else {
      camera.rotation.set(
        THREE.MathUtils.clamp(player.pitch + player.hitPunchPitch, -1.44, 1.44),
        lookYaw,
        player.hitPunchRoll,
        'YXZ'
      );
    }
    return;
  }

  const targetEyeH = player.downed ? 0.55 : player.slideTimer > 0 ? 0.85 : player.swimming ? 1.34 : player.crouch ? 1.15 : 1.62;
  player.eyeHeightSmooth = THREE.MathUtils.lerp(player.eyeHeightSmooth || targetEyeH, targetEyeH, Math.min(1, dt * 14));
  const eyeH = player.eyeHeightSmooth;
  const rx = Math.cos(lookYaw), rz = -Math.sin(lookYaw);
  const landEyeDip = (playerAvatar.impulseSim?.landOffset || 0) * 0.55;
  const hSpdCam = Math.hypot(player.vel.x, player.vel.z);
  const gaitBobY = (player.grounded && !player.ads && !player.vaultState && !player.swimming && player.slideTimer <= 0 && hSpdCam > 0.85)
    ? Math.sin(player.gaitBobPhase * 2) * Math.min(0.020, hSpdCam * 0.0036)
    : 0;
  const vaultPitch = player.vaultState ? Math.sin(player.vaultState.t * Math.PI * 2) * 0.042 : 0;
  const vaultRoll = player.vaultState ? -0.045 * Math.sin(player.vaultState.t * Math.PI) : 0;
  const dynamicEyeY = player.pos.y + eyeH - landEyeDip + player.stepSmoothY + player.coverPeekSmooth + gaitBobY;

  // Anti-Wall-Peek Lean Raycast Clamp (ZERO camera clipping through walls when leaning Q/E/Z!)
  let safeLeanOff = player.lean * 0.42;
  if (Math.abs(safeLeanOff) > 0.01) {
    const sign = Math.sign(safeLeanOff);
    _camOrigin.set(player.pos.x, dynamicEyeY, player.pos.z);
    _camDir.set(rx * sign, 0, rz * sign);
    const leanHit = world.collider.raycastWorld(_camOrigin, _camDir, Math.abs(safeLeanOff) + 0.24, _camHit);
    if (leanHit) {
      safeLeanOff = sign * Math.max(0, leanHit.distance - 0.24);
    }
  }
  const leanOff = safeLeanOff;

  if (player.firstPerson || player.ads) {
    // V7.6 1P Near-Wall Camera Clearance Guard (prevents camera near-plane slicing into thin wall corners)
    let cx = player.pos.x + rx * leanOff;
    let cz = player.pos.z + rz * leanOff;
    if (world?.collider) {
      const fxC = -Math.sin(lookYaw), fzC = -Math.cos(lookYaw);
      _camOrigin.set(cx, dynamicEyeY, cz);
      _camDir.set(fxC, 0, fzC);
      const fwdWall = world.collider.raycastWorld(_camOrigin, _camDir, 0.22, _camHit);
      if (fwdWall && fwdWall.distance < 0.20) {
        const pull = 0.20 - fwdWall.distance;
        cx -= fxC * pull;
        cz -= fzC * pull;
      }
    }
    camera.position.set(cx, dynamicEyeY, cz);
    camera.rotation.set(
      THREE.MathUtils.clamp(player.pitch + player.hitPunchPitch + vaultPitch, -1.44, 1.44),
      lookYaw,
      -player.lean * 0.12 + player.hitPunchRoll + vaultRoll,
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
  setCachedText('hudLocation', area);
  setCachedText('radarLoc', area);
  setCachedText('hudPerf', `${governor.fps} FPS · ${stats.calls} DC`);

  const hpPct = `${Math.max(0, Math.round(player.hp))}%`;
  if (_hudCache.hpBarW !== hpPct) { _hudCache.hpBarW = hpPct; $('hpBar').style.width = hpPct; }
  setCachedText('hpVal', String(Math.round(player.hp)));
  const arPct = `${Math.max(0, Math.min(100, Math.round((player.armor / Math.max(1, player.maxArmor)) * 100)))}%`;
  const arBarEl = $('armorBar');
  if (_hudCache.arBarW !== arPct) { _hudCache.arBarW = arPct; arBarEl.style.width = arPct; }
  if (_hudCache.arTier !== player.armorTier) {
    _hudCache.arTier = player.armorTier;
    arBarEl.dataset.tier = String(player.armorTier);
  }
  setCachedText('armorVal', String(Math.round(player.armor)));
  const tierSpec = ARMOR_TIERS[player.armorTier] || ARMOR_TIERS[2];
  setCachedText('hudArmorTier', `${tierSpec.name} · 头 ${Math.round(player.helmetHp)}`);
  updateBodyPartDoll();

  const stanceStr = player.ziplineRide
    ? '滑索疾行'
    : player.transitRide
    ? (player.transitRide.kind === 'crh380a' ? '搭乘动车' : '搭乘公交')
    : player.vehicle
    ? `${isLocalDriver() ? '驾驶' : '乘员'}[${player.vehicle.spec.seats?.[player.vehicleSeat]?.label || '座'}] · ${vehicles.countOccupants(player.vehicle)}/${player.vehicle.seats.length}`
    : `${player.downed ? '重伤' : player.vaultState ? (player.vaultState.kind === 'mantle' ? '攀爬' : '翻越') : player.diving ? '潜水' : player.swimming ? '漂浮游泳' : !player.grounded && !player.parachute ? '腾空' : player.slideTimer > 0 ? '滑铲' : player.parachute ? '伞降' : player.coverBraced ? (player.crouch ? '蹲架' : '架枪') : player.foliageOverlap > 0.18 ? '灌木潜行' : player.crouch ? '下蹲' : (player.sprinting && Math.hypot(player.vel.x, player.vel.z) > 5.2) ? '奔跑' : player.inWater ? '涉水' : '站立'}`;
  setCachedText('hudStance', stanceStr);
  const o2Row = $('oxygenRow');
  if (o2Row) {
    const showO2 = Boolean(player.diving || player.swimming || player.oxygen < 99);
    o2Row.hidden = !showO2;
    if (showO2) {
      const o2Pct = `${Math.round(player.oxygen)}%`;
      if (_hudCache.o2BarW !== o2Pct) { _hudCache.o2BarW = o2Pct; $('oxygenBar').style.width = o2Pct; }
      setCachedText('oxygenVal', player.waterBreathingTimer > 0 ? '∞' : String(Math.round(player.oxygen)));
    }
  }

  const th = weapons.activeThrowable;
  setCachedText('hudThrow', `板×${weapons.armorPlates} · 药×${weapons.medkits} · ${th.short || th.name.slice(0, 2)}×${weapons.throwableCounts[th.id] || 0}`);

  const op = DREAMCORE_OPERATORS[player.operatorId];
  setCachedText('hudOperatorName', op.shortName);
  const skillHtml = player.skillCd > 0
    ? `<span class="skill-cd">${player.skillCd.toFixed(0)}s 充能</span>`
    : `<span class="skill-key">X</span> ${op.skillName.slice(0, 4)}就绪`;
  setCachedHtml('hudSkillStatus', skillHtml);

  const def = weapons.activeDef;
  const st = weapons.activeState;
  const priNames = { qbz191: 'QBZ', akm: 'AKM', awm: 'AWM', s12k: 'S12K', mp5k: 'MP5K' };
  const activeCsSlot = def.slot <= 5 ? 1 : def.slot === 6 ? 2 : def.slot === 7 ? 3 : 4;
  setCachedText('csSlot1', `1 ${priNames[weapons.primaryId] || 'QBZ'}`);
  if (_hudCache.activeCsSlot !== activeCsSlot) {
    _hudCache.activeCsSlot = activeCsSlot;
    for (let cs = 1; cs <= 4; cs++) {
      const el = $(`csSlot${cs}`);
      if (el) el.classList.toggle('active', cs === activeCsSlot);
    }
  }
  if (_hudCache.activeSlot !== def.slot) {
    _hudCache.activeSlot = def.slot;
    for (let i = 0; i < _slotBtns.length; i++) {
      _slotBtns[i].classList.toggle('active', Number(_slotBtns[i].dataset.slot) === def.slot);
    }
  }
  if (_hudCache.laserEnabled !== weapons.laserEnabled) {
    _hudCache.laserEnabled = weapons.laserEnabled;
    $('btnLaser').classList.toggle('active', weapons.laserEnabled);
  }

  let dynamicExitAction = 'E 离车';
  let dynamicTouchExit = '离车 E';
  if (player.vehicle) {
    const pv = player.vehicle;
    const gY = world.collider.floorAt(pv.pos.x, pv.pos.z, pv.pos.y + 1.5, -2.0) ?? 0;
    const aglV = pv.pos.y - gY;
    if ((pv.type === 'heli' || pv.type === 'vtol') && aglV >= 3.5 && aglV <= 28.0) {
      dynamicExitAction = 'E 索降';
      dynamicTouchExit = '索降 E';
    } else if (((pv.type === 'heli' || pv.type === 'vtol') && aglV > 28.0) || (pv.domain === 'space' && aglV > 12.0)) {
      dynamicExitAction = 'E 跳伞';
      dynamicTouchExit = '跳伞 E';
    }
  }

  if (isLocalDriver()) {
    const v = player.vehicle;
    const kmh = Math.round(v.speed * 3.6);
    const occ = vehicles.countOccupants(v);
    const isAir = v.domain === 'air' || v.domain === 'space';
    const lightTag = v.headlightsOn ? (isAir ? '[探照灯:开] ' : '[车灯:开] ') : '';
    const dmgTag = (v.hp < v.maxHp || (v.blownTireCount || 0) > 0 || v.tailRotorBroken)
      ? `[损毁${v.blownTireCount > 0 ? `·爆胎×${v.blownTireCount}` : ''}${v.tailRotorBroken ? '·尾桨失效' : ''} · 按R纳米修复] `
      : '';
    setCachedText('hudWeaponName', `${v.spec.name}`);
    setCachedText('hudWeaponMeta', `${lightTag}${dmgTag}乘员 ${occ}/${v.seats.length} · 海拔 ${Math.round(v.pos.y)}m · L ${isAir ? '探照灯' : '车灯'} · F1-F${v.seats.length}/C 换座 · Alt+P 代驾 · ${dynamicExitAction}`);
    setCachedHtml('hudAmmo', `${kmh} <span>km/h</span>`);
  } else if (isLocalTurretGunner()) {
    const turret = getLocalTurret();
    const v = player.vehicle;
    const aiDrv = v?.seats?.[0] && String(v.seats[0]).startsWith('bot_');
    const navStr = director?.navWaypoint?.active ? `→ ${director.navWaypoint.label}` : (aiDrv ? 'AI 巡航中' : '驻停射击');
    const heatPct = Math.round((turret.heat || 0) * 100);
    setCachedText('hudWeaponName', `${turret.spec.name}`);
    setCachedText('hudWeaponMeta', `${navStr} · ${turret.spec.caliber} · RMB稳镜 · F1主驾 · ${dynamicExitAction}`);
    setCachedHtml('hudAmmo', turret.overheated ? `过热 <span>泄压 ${heatPct}%</span>` : `∞ <span>热量 ${heatPct}%</span>`);
  } else {
    const passTag = isLocalPassenger()
      ? `[乘员开火 · F1主驾 · ${dynamicExitAction}] `
      : player.ziplineRide
      ? '[滑索疾行中 · 360°自由开火 · Space跃下] '
      : (player.fastRoping ? '[战术索降中 · 举枪自由开火] ' : '');
    setCachedText('hudWeaponName', def.category === 'THROWABLE' ? `${th.name} · 战术投掷` : def.name);
    if (def.category === 'MELEE') {
      setCachedText('hudWeaponMeta', `${passTag}近战 · 左轻挥55 / 右背刺210 · 1.24×移速 · F转刀`);
      setCachedHtml('hudAmmo', '∞ <span>近战</span>');
    } else if (def.category === 'THROWABLE') {
      const throwHint = weapons.throwCookingLive
        ? `引信 ${weapons.throwCookFuse.toFixed(1)}s · 握片已弹开 · 松手瞬爆!`
        : `${passTag}左远投 / 双键中抛 / 右低抛 · 按住按R弹片温雷`;
      setCachedText('hudWeaponMeta', throwHint);
      setCachedHtml('hudAmmo', `${weapons.throwableCounts[th.id] || 0} <span>${th.short || '投掷'}</span>`);
    } else {
      setCachedText('hudWeaponMeta', `${passTag}${def.caliber} · ${weapons.reloading ? '换弹中…' : st.auto ? '全自动' : '单发'} · Shift奔跑 · B武备 · Q切枪 · F检视`);
      setCachedHtml('hudAmmo', `${st.ammo} <span>/ ${st.reserve}</span>`);
    }
  }

  // Mode header stats + Havoc Sector Bar + Hazard Extraction Banner
  const isHavoc = director.mode === 'havoc';
  if (_hudCache.isHavoc !== isHavoc) { _hudCache.isHavoc = isHavoc; $('havocBar').hidden = !isHavoc; }
  if (director.mode === 'hazard') {
    let leftBoxes = 0;
    for (let i = 0; i < director.lootBoxes.length; i++) if (!director.lootBoxes[i].opened) leftBoxes++;
    setCachedText('hudModeStats', `烽火地带 · 资产 ₩${director.bagValue.toLocaleString()} · 物资箱 ${leftBoxes} · 淘汰 ${player.kills}`);
    if (director.extractActiveZone && !director.hazardExtracted) {
      const rem = Math.max(0, 10 - director.extractProgress);
      setCachedText('extractBanner', `绿烟撤离中（${director.extractActiveZone.label}）… ${rem.toFixed(1)}s`);
      $('extractBanner').hidden = false;
    } else {
      $('extractBanner').hidden = true;
    }
  } else if (director.mode === 'havoc') {
    $('extractBanner').hidden = true;
    setCachedText('hudModeStats', `全面战场 1.4km · 淘汰 ${player.kills}`);
    setCachedText('havocAlphaTkt', String(director.alphaTickets));
    setCachedText('havocBravoTkt', String(director.bravoTickets));
    for (let i = 0; i < director.sectors.length; i++) {
      const sec = director.sectors[i];
      const pip = _havocPips[sec.code];
      if (pip) {
        pip.classList.toggle('alpha', sec.owner === 'alpha');
        pip.classList.toggle('bravo', sec.owner === 'bravo');
      }
    }
  } else if (director.mode === 'pubg') {
    $('extractBanner').hidden = true;
    let alive = player.alive ? 1 : 0;
    for (let i = 0; i < director.bots.length; i++) if (director.bots[i].alive) alive++;
    setCachedText('hudModeStats', `PUBG 缩圈第${director.zonePhase}阶 · 存活 ${alive} · 淘汰 ${player.kills}`);
  } else if (director.mode === 'pve') {
    $('extractBanner').hidden = true;
    let synths = director.pveRemaining;
    for (let i = 0; i < director.bots.length; i++) if (director.bots[i].alive && director.bots[i].team === 'synth') synths++;
    setCachedText('hudModeStats', `梦核狂潮 第${director.pveWave}波 · 残余 ${synths} · 淘汰 ${player.kills}`);
  } else {
    $('extractBanner').hidden = true;
    setCachedText('hudModeStats', `全图沙盒 · 淘汰 ${player.kills} · 穿环 ${director.ringsCleared}/${director.stuntRings.length}`);
  }
  setCachedText('hudWanted', director.wantedLevel > 0 ? '★'.repeat(director.wantedLevel) : '');

  // V3.9 Frameless 3-Step Live Tactical Flow Strip (clicks open interactive SVG flowchart; fades out in ADS)
  const flowStripEl = $('tacticalFlowStrip');
  if (flowStripEl) {
    const obj = getCachedTacticalObjective();
    const adsFlowFade = weapons && weapons.adsBlend > 0.25 ? (1 - THREE.MathUtils.smoothstep(weapons.adsBlend, 0.25, 0.65)) : 1;
    flowStripEl.style.opacity = adsFlowFade.toFixed(2);
    if (obj) {
      const distTxt = obj.pos ? ` · ${Math.round(player.pos.distanceTo(obj.pos))}m` : '';
      const stripHtml = obj.steps
        .map((st, idx) => {
          const cls = idx === obj.stepIdx ? 'tflow-step active' : idx < obj.stepIdx ? 'tflow-step done' : 'tflow-step';
          return `<span class="${cls}">${st}${idx === obj.stepIdx ? distTxt : ''}</span>`;
        })
        .join('<span class="tflow-arrow">──▶</span>') + '<span class="tflow-key">流程图 N</span>';
      setCachedHtml('tacticalFlowStrip', stripHtml);
    }
  }

  // Contextual Interact Prompt (V9.0: Zipline Exit -> Transit Exit -> Throwback -> Dragon King -> Elevators -> Zipline Hook -> Loot -> Vehicle -> Board Bus/CRH380A -> Vault!)
  const nearThrowback = (!player.vehicle && !player.transitRide && !player.ziplineRide && !uiPaused) ? weapons?.findNearestThrowbackGrenade?.(player.pos, player.team, 2.95) : null;
  const nearShrine = (!player.vehicle && !player.transitRide && !player.ziplineRide && !uiPaused) ? world?.dragonShrine?.findNearestShrine?.(player.pos, 5.8) : null;
  const nearElev = (!player.vehicle && !player.transitRide && !player.ziplineRide && !uiPaused) ? findNearestDanyangElevator(player.pos) : null;
  const nearZip = (!player.vehicle && !player.transitRide && !player.ziplineRide && !uiPaused) ? world.ziplines?.findNearestAnchor?.(player.pos, 3.6) : null;
  const nearLoot = !player.vehicle && !player.transitRide && !player.ziplineRide && director.mode === 'hazard' ? director.findNearestLootBox(player.pos, 4.8) : null;
  const nearVeh = !player.vehicle && !player.transitRide && !player.ziplineRide ? vehicles.findNearest(player.pos, 7.5) : null;
  const nearTransit = (!player.vehicle && !player.transitRide && !player.ziplineRide && !uiPaused) ? world.danyangCity?.liveTraffic?.findNearestBoardableTransit?.(player.pos) : null;
  const promptEl = $('interactPrompt');
  const adsFade = weapons && weapons.adsBlend > 0.25 ? (1 - THREE.MathUtils.smoothstep(weapons.adsBlend, 0.25, 0.65)) : 1;
  if (player.ziplineRide && !uiPaused) {
    setCachedText('interactPrompt', `滑索疾行中：${player.ziplineRide.label}（按 Space 空中跃下 / E 脱钩）`);
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else if (player.transitRide && !uiPaused) {
    const rPose = world.danyangCity?.liveTraffic?.getTransitRidePose?.(player.transitRide);
    const stopTag = rPose?.atStop ? ` · ${rPose.atStop}` : '';
    setCachedText('interactPrompt', `按 E 下车（${rPose?.label || '丹阳城际交通'}${stopTag}）`);
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else if (nearThrowback) {
    setCachedText('interactPrompt', `按 E 反投活雷：${nearThrowback.grenade.def.name}（${nearThrowback.grenade.fuse.toFixed(1)}s）`);
    promptEl.hidden = false;
    promptEl.style.opacity = '1';
  } else if (nearShrine) {
    setCachedText('interactPrompt', `按 E 谒见水底「龙王」（${nearShrine.label}）`);
    promptEl.hidden = false;
    promptEl.style.opacity = '1';
  } else if (nearElev) {
    setCachedText('interactPrompt', `按 E ${nearElev.label}`);
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else if (nearZip) {
    setCachedText('interactPrompt', `按 E 挂钩滑索：${nearZip.label}`);
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else if (nearLoot && !activeLootBox && !uiPaused) {
    setCachedText('interactPrompt', `按 E 搜索：${nearLoot.label}`);
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else if (nearVeh && !uiPaused) {
    const occ = vehicles.countOccupants(nearVeh);
    setCachedText('interactPrompt', `按 E 登车：${nearVeh.spec.name}（${occ}/${nearVeh.seats.length} 座）`);
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else if (nearTransit && !uiPaused) {
    setCachedText('interactPrompt', `按 E ${nearTransit.label}`);
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else if (!player.vehicle && !player.transitRide && !uiPaused && Math.abs(player.pos.x - 1076.26) < 95 && player.pos.z < -1340 && player.pos.z > -1445) {
    const trSt = world.danyangCity?.liveTraffic?.getStats?.();
    if (trSt) {
      const trMsg = trSt.trainAtStation
        ? `${trSt.trainNumber} 沪宁城际已停靠二站台（余 ${trSt.trainDwellRemainingSec.toFixed(1)}s）· 沿过轨天桥下二站台按 E 登车`
        : `${trSt.trainNumber} 沪宁城际（丹阳→上海虹桥）预计 ${trSt.trainEtaSec.toFixed(0)}s 后驶入二站台`;
      setCachedText('interactPrompt', trMsg);
      promptEl.hidden = false;
      promptEl.style.opacity = (adsFade * 0.88).toFixed(2);
    } else {
      promptEl.hidden = true;
    }
  } else if (!player.vehicle && !uiPaused && !player.vaultState && player.canVaultAhead) {
    setCachedText(
      'interactPrompt',
      player.canWaterClimbAhead
        ? '按 Space 撑岸上岸（或向岸推 W 自动攀上）'
        : player.canMantleAhead
        ? '按 Space 攀爬上台'
        : '按 Space 战术翻越障碍'
    );
    promptEl.hidden = false;
    promptEl.style.opacity = adsFade.toFixed(2);
  } else {
    promptEl.hidden = true;
  }

  // V5.4+V5.7 Mobile Touch Parity: dynamic [反投活雷] / [弹片温雷 R] / driver [纳米修复 R] / jump [翻越/攀爬] buttons
  if (touchHud?.enabled) {
    touchHud.setThrowbackPrompt(Boolean(nearThrowback), nearThrowback ? nearThrowback.grenade.fuse : 0);
    const holdingFrag = !isLocalDriver() && !uiPaused && def.category === 'THROWABLE' && th?.id === 'frag' && (weapons.throwableCounts.frag || 0) > 0;
    touchHud.setCookPrompt(holdingFrag || weapons.throwCookingLive, weapons.throwCookingLive ? weapons.throwCookFuse : 0);
    touchHud.setVaultPrompt(Boolean(!player.vehicle && player.canVaultAhead), Boolean(player.canMantleAhead));
    if (player.vehicle) {
      touchHud.setExitLabel(dynamicTouchExit);
    } else {
      touchHud.setExitLabel('交互 E');
    }
    if (isLocalDriver() && player.vehicle) {
      const v = player.vehicle;
      const dmg = v.hp < v.maxHp || (v.blownTireCount || 0) > 0 || Boolean(v.tailRotorBroken);
      touchHud.setVehicleRepairState(dmg, v.repairCd || 0);
      touchHud.setVehicleLightState(Boolean(v.headlightsOn), v.domain === 'air' || v.domain === 'space');
    }
  }

  // Minimap radar shift: campus aerial JPEG inside campus core, live 380m Danyang City vector radar outside campus!
  const outsideCampusRadar = Math.abs(player.pos.x) > 185 || Math.abs(player.pos.z) > 205;
  const radarCityCanvas = $('radarCityCanvas');
  if (radarCityCanvas) {
    const wantCityDisp = outsideCampusRadar ? 'block' : 'none';
    if (_hudCache.radarCityDisp !== wantCityDisp) {
      _hudCache.radarCityDisp = wantCityDisp;
      radarCityCanvas.style.display = wantCityDisp;
    }
    if (outsideCampusRadar) {
      const dxR = player.pos.x - (_hudCache.cityRadarX ?? 1e9);
      const dzR = player.pos.z - (_hudCache.cityRadarZ ?? 1e9);
      if (dxR * dxR + dzR * dzR > 1.44) {
        _hudCache.cityRadarX = player.pos.x;
        _hudCache.cityRadarZ = player.pos.z;
        const rctx = radarCityCanvas.getContext('2d');
        const rw = radarCityCanvas.width, rh = radarCityCanvas.height;
        const spanM = 380;
        const px = player.pos.x, pz = player.pos.z;
        const toR = (wx, wz) => [rw * 0.5 + ((wx - px) / spanM) * rw, rh * 0.5 + ((wz - pz) / spanM) * rh];
        rctx.fillStyle = '#182227';
        rctx.fillRect(0, 0, rw, rh);
        // Subtle 50m tactical grid
        rctx.strokeStyle = 'rgba(218,228,232,0.08)';
        rctx.lineWidth = 1;
        const gx0 = Math.floor((px - spanM * 0.5) / 50) * 50;
        const gz0 = Math.floor((pz - spanM * 0.5) / 50) * 50;
        rctx.beginPath();
        for (let gx = gx0; gx <= px + spanM * 0.5; gx += 50) {
          const [cx] = toR(gx, pz);
          rctx.moveTo(cx, 0); rctx.lineTo(cx, rh);
        }
        for (let gz = gz0; gz <= pz + spanM * 0.5; gz += 50) {
          const [, cy] = toR(px, gz);
          rctx.moveTo(0, cy); rctx.lineTo(rw, cy);
        }
        rctx.stroke();
        // Lian Lake & 4 Waterways
        const [lx0, lz0] = toR(LIAN_LAKE_BOUNDS.minX, LIAN_LAKE_BOUNDS.minZ);
        const [lx1, lz1] = toR(LIAN_LAKE_BOUNDS.maxX, LIAN_LAKE_BOUNDS.maxZ);
        rctx.fillStyle = '#1c4d5b';
        rctx.fillRect(lx0, lz0, lx1 - lx0, lz1 - lz0);
        const drawW = (pts, wm) => {
          rctx.strokeStyle = '#205f6e';
          rctx.lineWidth = Math.max(2.5, (wm / spanM) * rw);
          rctx.lineCap = 'round';
          rctx.lineJoin = 'round';
          rctx.beginPath();
          for (let i = 0; i < pts.length; i++) {
            const [cx, cy] = toR(pts[i][0], pts[i][1]);
            if (i === 0) rctx.moveTo(cx, cy); else rctx.lineTo(cx, cy);
          }
          rctx.stroke();
        };
        drawW(GRAND_CANAL_POLYLINE, 58);
        drawW(JIUQU_CANAL_POLYLINE, 34);
        drawW(JIANDU_RIVER_POLYLINE, 22);
        drawW(XIANGCAO_RIVER_POLYLINE, 26);
        // Campus core outline & 1.4km outer ring + Danyang arterial roads + Hospital Emergency Driveway
        const [cp0x, cp0y] = toR(-180, -200);
        const [cp1x, cp1y] = toR(180, 190);
        rctx.fillStyle = 'rgba(54, 76, 86, 0.42)';
        rctx.fillRect(cp0x, cp0y, cp1x - cp0x, cp1y - cp0y);
        rctx.strokeStyle = 'rgba(138, 174, 192, 0.55)';
        rctx.lineWidth = 1.2;
        rctx.strokeRect(cp0x, cp0y, cp1x - cp0x, cp1y - cp0y);

        rctx.strokeStyle = '#627382';
        rctx.lineCap = 'butt';
        const miniRoads = [
          // 1.4km Outer Ring roads (ensuring North Freight Yard, Xinmin West, East Helipad & Lian Lake Bridge render crisply!)
          [-660, 214, 1740, 214, 20], [-640, 440, 640, 440, 20],
          [-660, -256, 660, -256, 22], [-630, -480, 630, -480, 20],
          [248, -630, 248, 630, 22], [485, -610, 485, 94, 18], [485, 206, 485, 610, 18],
          [-228, -630, -228, 630, 20], [-655, 82, -235, 82, 16], [-6.5, -256, -6.5, -152, 16],
          // 23.07km² Danyang City arterial roads + Hospital Emergency Driveway
          [248, -66.53, 3120, -66.53, 24],
          [378, -1580, 378, 1020, 20], [1140, -1315, 1140, 940, 20],
          [-340, -1315, 1460, -1315, 18], [378, -1020, 1560, -1020, 18],
          [1662, -70, 1662, 214, 16], [1965, -1460, 1965, 1040, 22],
          [2850, -1580, 2850, 1080, 32], [1965, 742, 3140, 742, 22],
          [1965, -322.0, 3120, -322.0, 18], [-1245, -1615, -1245, 360, 16],
          [-2260, -1615, -240, -1615, 16], [878, -142, 878, -66.53, 22],
        ];
        for (let i = 0; i < miniRoads.length; i++) {
          const [ax, az, bx, bz, wm] = miniRoads[i];
          const [x0, y0] = toR(ax, az);
          const [x1, y1] = toR(bx, bz);
          rctx.lineWidth = Math.max(2, (wm / spanM) * rw);
          rctx.beginPath(); rctx.moveTo(x0, y0); rctx.lineTo(x1, y1); rctx.stroke();
        }
        // Nearby 1.4km outer-ring buildings, North Freight containers & East Helipad footprints
        const ringBldgs = world.urbanRing?.bldgList;
        if (ringBldgs) {
          rctx.fillStyle = 'rgba(196, 208, 218, 0.34)';
          for (let i = 0; i < ringBldgs.length; i++) {
            const b = ringBldgs[i];
            if (Math.abs(b.x - px) > spanM * 0.62 || Math.abs(b.z - pz) > spanM * 0.62) continue;
            const [bx0, by0] = toR(b.x - b.w * 0.5, b.z - b.d * 0.5);
            const [bx1, by1] = toR(b.x + b.w * 0.5, b.z + b.d * 0.5);
            rctx.fillRect(bx0, by0, Math.max(2, bx1 - bx0), Math.max(2, by1 - by0));
          }
        }
        const containers = world.urbanRing?.containerSpecs;
        if (containers && Math.abs(px) < 340 && Math.abs(pz + 380) < 280) {
          rctx.fillStyle = 'rgba(214, 140, 62, 0.72)';
          for (let i = 0; i < containers.length; i++) {
            const c = containers[i];
            const [cxR, cyR] = toR(c.x, c.z);
            if (cxR > -6 && cxR < rw + 6 && cyR > -6 && cyR < rh + 6) rctx.fillRect(cxR - 2.5, cyR - 1.5, 5, 3);
          }
        }
        // Nearby 2-story CQB shops, 3F+rooftop Sunan apartments & landmark anchors
        const shops = world.danyangCity?.walkInShops;
        if (shops) {
          rctx.fillStyle = '#e5b968';
          for (let i = 0; i < shops.length; i++) {
            const [sxR, syR] = toR(shops[i].x, shops[i].z);
            if (sxR > -4 && sxR < rw + 4 && syR > -4 && syR < rh + 4) rctx.fillRect(sxR - 2, syR - 2, 4, 4);
          }
        }
        const apts = world.danyangCity?.walkInApartments;
        if (apts) {
          rctx.fillStyle = '#5ad8e6';
          for (let i = 0; i < apts.length; i++) {
            const [axR, ayR] = toR(apts[i].x, apts[i].z);
            if (axR > -4 && axR < rw + 4 && ayR > -4 && ayR < rh + 4) rctx.fillRect(axR - 2.5, ayR - 2.5, 5, 5);
          }
        }
        rctx.fillStyle = '#73d2a2';
        for (let i = 34; i < TACTICAL_STOPS.length; i++) {
          const sW = siteToWorld(TACTICAL_STOPS[i].x, TACTICAL_STOPS[i].y, 0);
          const [txR, tyR] = toR(sW.x, sW.z);
          if (txR > -4 && txR < rw + 4 && tyR > -4 && tyR < rh + 4) {
            rctx.beginPath(); rctx.arc(txR, tyR, 3.2, 0, Math.PI * 2); rctx.fill();
          }
        }
      }
    }
  }
  if (!outsideCampusRadar) {
    const sx = player.pos.x + ORIGIN_X;
    const sy = player.pos.z + ORIGIN_Y;
    const ux = THREE.MathUtils.clamp(0.5 + (sx - 150) / 375, 0.05, 0.95);
    const uy = THREE.MathUtils.clamp(0.5 + (sy - 218) / 468.75, 0.05, 0.95);
    const radarTf = `translate(${(-ux * 100).toFixed(2)}%, ${(-uy * 100).toFixed(2)}%)`;
    if (_hudCache.radarTf !== radarTf) { _hudCache.radarTf = radarTf; $('radarImg').style.transform = radarTf; }
  }
  const playerTf = `translate(-50%, -50%) rotate(${((-player.yaw * 180) / Math.PI).toFixed(1)}deg)`;
  if (_hudCache.playerTf !== playerTf) { _hudCache.playerTf = playerTf; $('radarPlayer').style.transform = playerTf; }

  drawCompass();
  if (!$('mapModal').hidden) drawFullMapCanvas();
  if (scoreboardHeld || scoreboardPinned) renderScoreboard();
}

let ecoWakeUntil = performance.now() + 4500;
let lastUserActMs = performance.now();
let lastEcoRenderMs = 0;
const wakeEcoLoop = () => {
  const t = performance.now();
  ecoWakeUntil = t + 2600;
  lastUserActMs = t;
};
window.addEventListener('focus', wakeEcoLoop);
document.addEventListener('visibilitychange', wakeEcoLoop);
window.addEventListener('mousedown', wakeEcoLoop, { passive: true });
window.addEventListener('pointerdown', wakeEcoLoop, { passive: true });
window.addEventListener('keydown', wakeEcoLoop, { passive: true });
window.addEventListener('touchstart', wakeEcoLoop, { passive: true });
window.addEventListener('wheel', wakeEcoLoop, { passive: true });
canvas.addEventListener('mousemove', wakeEcoLoop, { passive: true });

function animate(now) {
  requestAnimationFrame(animate);
  // V3.9+V8.6 Smart Unfocused & Idle-WebView Eco-Standby: never throttle while movement/fire keys or joystick are actively held!
  const hasActiveControl =
    mouseDownLeft ||
    mouseDownRight ||
    keys.size > 0 ||
    Boolean(touchHud?.firing) ||
    (Math.abs(touchHud?.joy?.x || 0) + Math.abs(touchHud?.joy?.y || 0)) > 0.05;
  const isUnfocusedIdle = !window.__SDZGTA_FORCE_ACTIVE__ && !hasActiveControl && (
    document.hidden ||
    (!document.hasFocus() && !document.pointerLockElement && now > ecoWakeUntil) ||
    (!document.pointerLockElement && (now - lastUserActMs > 12000))
  );
  if (isUnfocusedIdle && (now - lastEcoRenderMs) < 140) {
    return;
  }
  lastEcoRenderMs = now;
  const rawMs = now - lastFrameMs;
  lastFrameMs = now;
  const dt = Math.min(0.05, Math.max(0.001, rawMs * 0.001));

  if (!uiPaused) {
    const localTurret = getLocalTurret();
    if (localTurret) {
      if (player.ads && localTurret.spec.rotary) localTurret.spooling = true;
      if (mouseDownLeft || touchHud.firing) tryFireLocal({ dt });
    } else if (weapons?.activeDef?.category === 'MELEE' && (mouseDownLeft || mouseDownRight || touchHud.firing)) {
      tryFireLocal({ heavy: Boolean(mouseDownRight && !mouseDownLeft) });
    } else if (
      (mouseDownLeft || touchHud.firing) &&
      weapons?.activeState?.auto &&
      weapons.activeDef.category !== 'MELEE' &&
      weapons.activeDef.category !== 'THROWABLE'
    ) {
      tryFireLocal();
    }
    updatePlayerLocomotion(dt);
    updateCamera(dt);
    updateGrenadeArcPreview();

    const actors = director.getCombatActors(player, net.getRemoteActors());
    const spd = Math.hypot(player.vel.x, player.vel.z);
    const camRightX = Math.cos(player.yaw), camRightZ = -Math.sin(player.yaw);
    const strafeVel = player.vel.x * camRightX + player.vel.z * camRightZ;
    weapons.updateViewModel(dt, player.firstPerson || player.ads, player.ads, spd > 0.3, spd, isLocalDriver() || isLocalTurretGunner(), {
      usePip: pipActiveThisFrame,
      pipTexture: pipTarget.texture,
      zoomStage: weapons.activeId === 'awm' ? Math.max(1, player.awpZoomStage) : 1,
      breathHold: player.breathHold,
      strafeVel,
      crouch: player.crouch,
      sprinting: Boolean(player.sprinting && spd > 5.2 && !player.crouch && !player.ads && !player.vehicle && !player.vaultState),
      firingHeld: Boolean((mouseDownLeft || touchHud.firing) && !isLocalDriver() && !isLocalTurretGunner()),
      swimming: player.swimming,
      inWater: player.inWater,
      airborne: !player.grounded && !player.swimming && !player.vehicle && !player.vaultState,
      sliding: player.slideTimer > 0,
      velY: player.vel.y,
      foliageOverlap: player.foliageOverlap,
      coverBraced: player.coverBraced,
      vaultProgress: player.vaultState ? player.vaultState.t : 0,
      actors,
      vehicles,
    });

    // Dynamic 3-Zone Architectural Acoustic Reverb Switching (Outdoor / Classroom Corridor / Gym & Hall!)
    const inZone = isInsideOpenZone(player.pos.x, player.pos.y, player.pos.z);
    const areaNow = inZone ? campusAreaName(player.pos.x, player.pos.y, player.pos.z) : '';
    const nextAcoustic = !inZone ? 'outdoor' : /体育馆|大厅|挑空|食堂/.test(areaNow) ? 'hall' : 'corridor';
    audio.setAcousticZone(nextAcoustic);
    weapons.update(
      dt,
      actors,
      handleCombatActorHit,
      (grenade) => {
        // V5.1 Distance-scaled 1P Explosion Camera Concussion Shake (frag & thermite within 22m!)
        if (grenade.def.id === 'frag' || grenade.def.id === 'thermite') {
          const dCam = camera.position.distanceTo(grenade.pos);
          if (dCam < 22) {
            const fall = Math.pow(1 - dCam / 22, 1.55);
            const amp = fall * (grenade.def.id === 'frag' ? 0.088 : 0.044);
            player.hitPunchPitch = THREE.MathUtils.clamp(player.hitPunchPitch + amp, -0.11, 0.11);
            player.hitPunchRoll = THREE.MathUtils.clamp(player.hitPunchRoll + (Math.random() < 0.5 ? -1 : 1) * amp * 0.72, -0.09, 0.09);
          }
        }
        // V5.1 True CS2 Directional View-Angle & LOS Retinal Flashbang Check for Local Player (18m radius)
        if (grenade.def.id === 'stun') {
          const gEye = new THREE.Vector3(grenade.pos.x, grenade.pos.y + 0.25, grenade.pos.z);
          const toG = gEye.clone().sub(camera.position);
          const dCam = toG.length();
          if (dCam < 18.0 && dCam > 0.05) {
            toG.divideScalar(dCam);
            const blocked = world.collider.raycastWorld(camera.position, toG, Math.max(0.2, dCam - 0.25));
            if (!blocked) {
              const camFwd = new THREE.Vector3();
              camera.getWorldDirection(camFwd);
              const lookDot = camFwd.dot(toG);
              const distFall = Math.max(0.25, 1 - dCam / 18.0);
              const flashAmt = lookDot > 0.20 ? (0.66 + 0.32 * lookDot) * distFall : 0.22 * distFall;
              captureStunAfterimage(flashAmt);
              player.hitPunchRoll = THREE.MathUtils.clamp(player.hitPunchRoll + (lookDot > 0.2 ? 0.065 : 0.025), -0.09, 0.09);
            }
          }
        }

        for (const a of actors) {
          if (!a.alive) continue;
          const dist = a.pos.distanceTo(grenade.pos);
          if (dist < grenade.def.radius) {
            if (grenade.def.id === 'stun') {
              if (a.id === 'local') {
                // Handled above via true CS2 LOS + view-angle retinal flashveil (never flashes red damage tint!)
                continue;
              } else if (a.id.startsWith('bot_') && (a.team !== grenade.team || grenade.team === 'ffa')) {
                const botEye = new THREE.Vector3(a.pos.x, a.pos.y + 1.45, a.pos.z);
                const gEye = new THREE.Vector3(grenade.pos.x, grenade.pos.y + 0.25, grenade.pos.z);
                const bDir = gEye.clone().sub(botEye);
                const bDist = bDir.length();
                const occ = bDist > 0.4 ? world.collider.raycastWorld(botEye, bDir.divideScalar(bDist), bDist - 0.25) : null;
                if (occ) continue;
                a.stunTimer = Math.max(a.stunTimer || 0, 4.2);
                if (grenade.ownerId === 'local') {
                  triggerHitMarker(false, { hitArmor: true });
                  floatingHits.push({
                    worldPos: new THREE.Vector3(a.pos.x, a.pos.y + 1.85, a.pos.z),
                    text: '⚡ 震爆致盲 4s',
                    tier: 'armor',
                    life: 0.9,
                    maxLife: 0.9,
                    driftX: 0,
                  });
                }
              }
              continue;
            }
            const dmg = grenade.def.damage * (1 - dist / grenade.def.radius);
            if (a.id === 'local') {
              applyPlayerDamage(dmg * 0.45, grenade.def.name, grenade.pos, 'torso');
            } else if (a.id.startsWith('bot_')) {
              const res = director.damageBot(
                a,
                dmg,
                'torso',
                grenade.ownerId,
                (bot, killerId) => {
                  if (killerId === 'local') {
                    player.kills++;
                    awardKillSalvage(bot);
                    registerLocalHighlightKill(bot, {
                      isCooked: Boolean(grenade.cooked),
                      isThrowback: Boolean(grenade.thrownBack),
                    });
                  }
                  const gTag = grenade.thrownBack ? '反投瞬爆' : grenade.cooked ? '凌空瞬爆' : `${grenade.def.short || '脉冲'}爆破`;
                  addKillfeed(`${killerId === 'local' ? player.name : killerId} [${gTag}] ${bot.name}`);
                },
                null,
                'chest',
                { isThermite: grenade.def.id === 'thermite' }
              );
              if (grenade.ownerId === 'local') {
                triggerHitMarker(false, { hitArmor: res.hitArmor, armorBroken: res.armorBroken, eliminated: res.eliminated });
                spawnFloatingHit(new THREE.Vector3(a.pos.x, a.pos.y + 1.3, a.pos.z), res.damage, {
                  hitArmor: res.hitArmor,
                  armorBroken: res.armorBroken,
                  eliminated: res.eliminated,
                });
              }
            }
          }
        }
        if (grenade.def.id === 'frag' || grenade.def.id === 'thermite') {
          world.destructibles?.applyExplosionSplash?.(grenade.pos, grenade.def.radius * 1.15, grenade.def.damage * 1.5, grenade.ownerId, handleDestructibleExplosion);
          vehicles?.applyExplosionDamage?.(grenade.pos, grenade.def.radius * 1.15, grenade.def.damage * 2.2, grenade.ownerId, audio);
        }
      },
      vehicles,
      (vEv) => {
        if (vEv.attackerId === 'local') {
          triggerHitMarker(Boolean(vEv.blownNow || vEv.tailBrokenNow || vEv.destroyedNow), { hitArmor: vEv.part === 'engine' });
          audio.playHitConfirm(Boolean(vEv.blownNow || vEv.tailBrokenNow || vEv.destroyedNow), Boolean(vEv.destroyedNow));
          if (vEv.destroyedNow) {
            triggerHighlightStamp('载具摧毁', `${vEv.vehicle?.spec?.name || '载具'} · 连锁殉爆`, true);
          } else if (vEv.blownNow) {
            floatingHits.push({
              worldPos: vEv.point.clone().add(new THREE.Vector3(0, 0.45, 0)),
              text: '💥 爆胎失控',
              tier: 'armor',
              life: 1.05,
              maxLife: 1.05,
              driftX: 0,
            });
            showNotice(`精准击穿 ${vEv.vehicle?.spec?.name || '载具'} 轮胎 · 降速跑偏擦出轮毂火花！`, 2200);
          } else if (vEv.tailBrokenNow) {
            floatingHits.push({
              worldPos: vEv.point.clone().add(new THREE.Vector3(0, 0.55, 0)),
              text: '💥 尾桨击毁',
              tier: 'head',
              life: 1.25,
              maxLife: 1.25,
              driftX: 0,
            });
            triggerHighlightStamp('断翼迫降', `${vEv.vehicle?.spec?.name || '直升机'} · 尾桨失效自旋`, true);
          }
        }
      },
      world.destructibles,
      handleDestructibleExplosion
    );

    if (weapons._overcookTriggered) {
      weapons._overcookTriggered = false;
      grenadeAiming = false;
      triggerThrowGrenade(0.38);
    }

    director.update(dt, player, net.getRemoteActors(), {
      onNotice: showNotice,
      onZoneDamage: (d) => applyPlayerDamage(d, '电磁演训圈', player.pos, 'torso'),
      onAirdropLoot: () => { upgradeArmorTier(3, true); showNotice('空投箱已搜刮：全弹药 + 全投掷物 + Lv.3 青花护甲满充！'); },
      onPlayerDamaged: (d, name, pos, z) => applyPlayerDamage(d, name, pos, z),
      onSquadRevive: (mate) => {
        player.downed = false;
        player.hp = 75;
        for (const k of Object.keys(player.parts)) player.parts[k] = 100;
        showNotice(`${mate} 已完成战术数字复苏救援！`);
      },
      onBotEliminated: (bot, killer) => addKillfeed(`${killer} [梦核解构] ${bot.name}`),
      onBotVoice: (bot, dist) => {
        const clip = audio.playVoice('taunt', {
          distance: dist,
          remote: true,
          cooldownMs: 7500,
          speakerName: `${bot.name} · 无线电`,
          onSubtitle: showVoiceSubtitle,
        });
        if (clip && dist < 42) {
          spawnWorldBubble({
            actorType: 'bot',
            actorId: bot.id,
            worldPos: bot.pos,
            speaker: `${bot.name} · 无线电`,
            text: clip.text,
            duration: Math.min(4.8, Math.max(3.0, (clip.durationSec || 3.4) * 0.65)),
          });
        }
      },
      onNavArrived: (nav) => {
        showNotice(`AI 代驾已抵达终点「${nav.label}」· 驻车待命（按 F1 接管主驾或 M 重设导航点）`, 3200);
      },
      onEnemyGrenade: (bot, nadeId, orig, tgt) => {
        if (tgt?.id === 'local' && player.pos.distanceTo(orig) < 34) {
          showNotice(`⚠ ${bot.name} 投出${nadeId === 'stun' ? '震爆闪光弹' : '破片手雷'} · 靠近按 E 可反投！`, 2000);
        }
      },
      onVictory: (msg) => {
        recordCareerVictory(director.mode, director.bagValue);
        triggerHighlightStamp(
          director.mode === 'hazard' ? '绿烟撤离' : '演训夺冠',
          `带出 ₩${(director?.bagValue || 0).toLocaleString()} · 淘汰 ${player.kills}`,
          true,
          '结案归档'
        );
        renderDarkroomAlbumDOM();
        showNotice(`${msg}（已写入 013 生涯卷宗 · 按 Esc 可一键冲洗暗房战报 PNG）`, 6500);
      },
    }, camera, vehicles);

    const veh = player.vehicle;
    const isAiChauffeurHere = Boolean(veh && String(veh.seats?.[0] || '').startsWith('bot_'));
    net.update(dt, {
      x: player.pos.x, y: player.pos.y, z: player.pos.z,
      yaw: player.yaw, pitch: player.pitch,
      speed: spd,
      crouch: player.crouch, lean: player.lean, parachute: player.parachute,
      vaulting: Boolean(player.vaultState),
      swimming: player.swimming,
      diving: player.diving,
      ziplining: Boolean(player.ziplineRide),
      airborne: !player.grounded && !player.swimming && !player.vehicle,
      sliding: player.slideTimer > 0,
      reloading: Boolean(weapons?.reloading || weapons?.plateInsertTimer > 0),
      weaponId: isLocalTurretGunner() ? getLocalTurret().spec.weaponId : weapons.activeId,
      operatorId: player.operatorId,
      vehicleId: veh?.id || null,
      vehicleSeat: veh ? player.vehicleSeat : -1,
      vp: (veh && (isLocalDriver() || isAiChauffeurHere))
        ? [veh.pos.x, veh.pos.y, veh.pos.z, veh.yaw, veh.pitch, veh.roll, vehicles.encodeDamageMask(veh)]
        : null,
      team: player.team,
      hp: player.hp, alive: player.alive, mode: director.mode,
    }, camera, player.pos, world.collider, vehicles);
  }

  vfx.update(dt, world.collider, audio);
  if (hitMarkerTimer > 0) {
    hitMarkerTimer -= dt;
    if (hitMarkerTimer <= 0) $('hitMarker').classList.remove('show', 'pop', 'kill', 'head', 'break', 'armor');
  }
  if (player.damageFlash > 0) {
    player.damageFlash = Math.max(0, player.damageFlash - dt * 2.8);
  }
  if (player.stunFlashAlpha > 0) {
    player.stunFlashAlpha = Math.max(0, player.stunFlashAlpha - dt * (player.stunFlashAlpha > 0.35 ? 0.38 : 0.55));
  }
  if (player.stunGhostAlpha > 0) {
    player.stunGhostAlpha = Math.max(0, player.stunGhostAlpha - dt * 0.25);
  }
  if (player.killStreakTimer > 0) {
    player.killStreakTimer = Math.max(0, player.killStreakTimer - dt);
    if (player.killStreakTimer <= 0) player.killStreak = 0;
  }
  if (activeHighlightStamp) {
    activeHighlightStamp.ttl -= dt;
    if (activeHighlightStamp.ttl <= 0) activeHighlightStamp = null;
  }

  atmosphere.update(camera.position, dt, false);
  world.update(camera, now, dt, governor, pipActiveThisFrame, atmosphere.currentPreset.id, player.pos);
  audio.updateDanyangAmbience?.(dt, player.pos, Boolean(world?.danyangCity?.liveTraffic?.isTrainAtStation?.()));

  const camUnderwater = camera.position.y < WATER_Y - 0.04 && isInWaterXZ(camera.position.x, camera.position.z);
  player.underwaterFactor = THREE.MathUtils.lerp(player.underwaterFactor || 0, camUnderwater ? 1.0 : 0.0, Math.min(1, dt * 10));
  if (postPipeline) {
    const preset = atmosphere.currentPreset;
    postPipeline.uniforms.uDamageFlash.value = player.damageFlash;
    postPipeline.uniforms.uDreamcore.value = preset.dreamcore ?? 0.72;
    postPipeline.uniforms.uWetness.value = preset.wetness ?? 0.55;
    postPipeline.uniforms.uSonarRadius.value = player.sonarRadius;
    postPipeline.uniforms.uPostQuality.value = governor.postQuality;
    postPipeline.uniforms.uAdsPip.value = pipActiveThisFrame ? 1.0 : 0.0;
    if (postPipeline.uniforms.uUnderwater) postPipeline.uniforms.uUnderwater.value = player.underwaterFactor;
    if (postPipeline.uniforms.uRainLens) {
      const targetRainLens = isInsideOpenZone(camera.position.x, camera.position.y, camera.position.z)
        ? 0.0
        : (preset.id === 'rain1640' ? 0.88 : preset.id === 'night' ? 0.24 : 0.0);
      postPipeline.uniforms.uRainLens.value = THREE.MathUtils.lerp(
        postPipeline.uniforms.uRainLens.value,
        targetRainLens,
        Math.min(1, dt * 6)
      );
    }
    postPipeline.uniforms.uTime.value = now * 0.001;
    atmosphere.updateSunScreenUniform(camera, postPipeline.uniforms.uSunScreenPos.value);
  }
  if (scene.fog && camUnderwater) {
    scene.fog.color.setHex(0x0c4a4e);
    scene.fog.density = 0.036;
  }

  // True Picture-in-Picture Dual-Render Optical Scope Pass (renders crisp zoomed scene into eyepiece lens texture!)
  let didPipRender = false;
  if (pipActiveThisFrame && weapons?.viewMesh?.userData?.pipSpec) {
    const pSpec = weapons.viewMesh.userData.pipSpec;
    const targetPipFov = weapons.activeId === 'awm' && player.awpZoomStage === 2 ? pSpec.fov2 : pSpec.fov1;
    const targetPipFar = weapons.activeId === 'awm' ? 920 : 580;
    if (Math.abs(pipCam.fov - targetPipFov) > 0.05 || Math.abs(pipCam.far - targetPipFar) > 0.5) {
      pipCam.fov = targetPipFov;
      pipCam.far = targetPipFar;
      pipCam.updateProjectionMatrix();
    }
    camera.updateMatrixWorld(true);
    pipCam.position.copy(camera.position);
    pipCam.quaternion.copy(camera.quaternion);
    pipCam.updateMatrixWorld(true);
    _pipProjMat.multiplyMatrices(pipCam.projectionMatrix, pipCam.matrixWorldInverse);
    _pipFrustum.setFromProjectionMatrix(_pipProjMat);
    _pipHiddenBots.length = 0;
    _pipHiddenPeers.length = 0;
    _pipHiddenVehs.length = 0;
    _pipHiddenLoots.length = 0;
    _pipHiddenWorld.length = 0;
    if (world?.hlod?.items) {
      const hItems = world.hlod.items;
      const cx = pipCam.position.x, cy = pipCam.position.y, cz = pipCam.position.z;
      for (let i = 0; i < hItems.length; i++) {
        const it = hItems[i];
        if (!it.obj.visible) continue;
        const dx = it.center.x - cx, dy = it.center.y - cy, dz = it.center.z - cz;
        const d2 = dx * dx + dy * dy + dz * dz;
        let hide = false;
        if (it.tier === 'micro' && d2 > 34 * 34) hide = true;
        else if (it.tier === 'ornament' && d2 > 68 * 68) hide = true;
        else if (it.tier === 'metal_trim' && d2 > 76 * 76) hide = true;
        else if (it.tier === 'stair' && d2 > 88 * 88) hide = true;
        else if (!it.isExterior && d2 > 64 * 64) hide = true;
        else if (d2 > (it.radius + 6) * (it.radius + 6)) {
          _pipSphere.center.copy(it.center);
          _pipSphere.radius = it.radius + 2.5;
          if (!_pipFrustum.intersectsSphere(_pipSphere)) hide = true;
        }
        if (hide) {
          it.obj.visible = false;
          _pipHiddenWorld.push(it.obj);
        }
      }
    }
    if (world?.pipExteriorMeshes) {
      const pMeshes = world.pipExteriorMeshes;
      const cx = pipCam.position.x, cy = pipCam.position.y, cz = pipCam.position.z;
      for (let i = 0; i < pMeshes.length; i++) {
        const pm = pMeshes[i];
        if (!pm.obj.visible) continue;
        const dx = pm.center.x - cx, dy = pm.center.y - cy, dz = pm.center.z - cz;
        const d2 = dx * dx + dy * dy + dz * dz;
        const maxD = targetPipFar + pm.radius;
        let hide = d2 > maxD * maxD;
        if (!hide && d2 > (pm.radius + 4) * (pm.radius + 4)) {
          _pipSphere.center.copy(pm.center);
          _pipSphere.radius = pm.radius + 2.0;
          if (!_pipFrustum.intersectsSphere(_pipSphere)) hide = true;
        }
        if (hide) {
          pm.obj.visible = false;
          _pipHiddenWorld.push(pm.obj);
        }
      }
    }
    // V8.9: Sphere frustum-cull off-cone outer-ring quadrants/sub-groups & Danyang city chunks during 18°/7.2° PiP optical pass (100% WYSIWYG inside lens, -35% off-cone DC!)
    if (world?.urbanRing?.root?.visible && world.urbanRing.pipCullEntries) {
      const uEntries = world.urbanRing.pipCullEntries;
      for (let i = 0; i < uEntries.length; i++) {
        const ue = uEntries[i];
        if (!ue?.obj?.visible) continue;
        _pipSphere.center.copy(ue.center);
        _pipSphere.radius = ue.radius + 4.0;
        if (!_pipFrustum.intersectsSphere(_pipSphere)) {
          ue.obj.visible = false;
          _pipHiddenWorld.push(ue.obj);
        }
      }
    }
    if (world?.danyangCity?.root?.visible && world.danyangCity.chunks) {
      const dChunks = world.danyangCity.chunks;
      for (let i = 0; i < dChunks.length; i++) {
        const ch = dChunks[i];
        if (!ch?.group?.visible) continue;
        if (!_pipFrustum.intersectsSphere(ch.sphere)) {
          ch.group.visible = false;
          _pipHiddenWorld.push(ch.group);
        }
      }
    }
    if (director?.bots) {
      for (let i = 0; i < director.bots.length; i++) {
        const b = director.bots[i];
        if (!b?.avatar?.root?.visible) continue;
        _pipSphere.center.set(b.pos.x, b.pos.y + 1.0, b.pos.z);
        _pipSphere.radius = 2.2;
        if (!_pipFrustum.intersectsSphere(_pipSphere)) {
          b.avatar.root.visible = false;
          _pipHiddenBots.push(b.avatar.root);
        }
      }
    }
    if (net?.peers) {
      for (const peer of net.peers.values()) {
        if (!peer?.avatar?.root?.visible) continue;
        _pipSphere.center.set(peer.pos.x, peer.pos.y + 1.0, peer.pos.z);
        _pipSphere.radius = 2.2;
        if (!_pipFrustum.intersectsSphere(_pipSphere)) {
          peer.avatar.root.visible = false;
          _pipHiddenPeers.push(peer.avatar.root);
        }
      }
    }
    if (vehicles?.vehicles) {
      for (let i = 0; i < vehicles.vehicles.length; i++) {
        const vv = vehicles.vehicles[i];
        if (!vv || vv === player.vehicle || !vv.group?.visible) continue;
        _pipSphere.center.set(vv.pos.x, vv.pos.y + 1.5, vv.pos.z);
        _pipSphere.radius = 6.5;
        if (!_pipFrustum.intersectsSphere(_pipSphere)) {
          vv.group.visible = false;
          _pipHiddenVehs.push(vv.group);
        }
      }
    }
    if (director?.lootBoxes) {
      for (let i = 0; i < director.lootBoxes.length; i++) {
        const lb = director.lootBoxes[i];
        if (!lb?.group?.isObject3D || !lb.group.visible) continue;
        _pipSphere.center.set(lb.pos.x, lb.pos.y + 0.6, lb.pos.z);
        _pipSphere.radius = 1.8;
        if (!_pipFrustum.intersectsSphere(_pipSphere)) {
          lb.group.visible = false;
          _pipHiddenLoots.push(lb.group);
        }
      }
    }
    const prevVis = weapons.viewModelPivot.visible;
    const prevShellsVis = vfx.shells ? vfx.shells.visible : false;
    const savedShadowNeed = renderer.shadowMap.needsUpdate;
    weapons.viewModelPivot.visible = false;
    if (vfx.shells) vfx.shells.visible = false;
    // V8.8: Keep world.scenery & world.plinth visible in PiP so 3.2x/8x optical scopes match main camera 100% WYSIWYG (zero disappearing buildings/ground!)
    renderer.shadowMap.needsUpdate = false;
    renderer.setRenderTarget(pipTarget);
    renderer.render(scene, pipCam);
    renderer.setRenderTarget(null);
    renderer.shadowMap.needsUpdate = savedShadowNeed;
    for (let i = 0; i < _pipHiddenBots.length; i++) _pipHiddenBots[i].visible = true;
    for (let i = 0; i < _pipHiddenPeers.length; i++) _pipHiddenPeers[i].visible = true;
    for (let i = 0; i < _pipHiddenVehs.length; i++) _pipHiddenVehs[i].visible = true;
    for (let i = 0; i < _pipHiddenLoots.length; i++) _pipHiddenLoots[i].visible = true;
    for (let i = 0; i < _pipHiddenWorld.length; i++) _pipHiddenWorld[i].visible = true;
    _pipHiddenBots.length = 0;
    _pipHiddenPeers.length = 0;
    _pipHiddenVehs.length = 0;
    _pipHiddenLoots.length = 0;
    _pipHiddenWorld.length = 0;
    weapons.viewModelPivot.visible = prevVis;
    if (vfx.shells) vfx.shells.visible = prevShellsVis;
    camera.updateMatrixWorld(true);
    didPipRender = true;
  }

  let stats;
  if (didPipRender) scene.matrixWorldAutoUpdate = false;
  try {
    if (postPipeline && governor.usePost && camera.position.y < 1400) {
      stats = postPipeline.render(scene, camera);
    } else {
      renderer.render(scene, camera);
      stats = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
    }
  } finally {
    if (didPipRender) scene.matrixWorldAutoUpdate = true;
  }
  lastWorldStats = stats;
  // Post-render synchronous WebGL canvas snapshot (safe under preserveDrawingBuffer:false, 0 extra WebGL Draw Calls!)
  if (pendingStunSnapshot && stunGhostCtx && canvas) {
    pendingStunSnapshot = false;
    try { stunGhostCtx.drawImage(canvas, 0, 0, stunGhostCanvas.width, stunGhostCanvas.height); } catch {}
  }
  if (pendingHighlightSnapshot && highlightThumbCtx && canvas) {
    pendingHighlightSnapshot = false;
    try {
      highlightThumbCtx.drawImage(canvas, 0, 0, highlightThumbCanvas.width, highlightThumbCanvas.height);
      const latestAlbum = highlightAlbum[highlightAlbum.length - 1];
      if (latestAlbum?.thumbCanvas) {
        const aCtx = latestAlbum.thumbCanvas.getContext('2d');
        aCtx?.drawImage(canvas, 0, 0, latestAlbum.thumbCanvas.width, latestAlbum.thumbCanvas.height);
      }
      if ($('lobbyModal') && !$('lobbyModal').hidden) renderDarkroomAlbumDOM();
    } catch {}
  }
  drawInkFxCanvas(dt);
  updateTacticalWaypointsDOM(now);
  updateWorldBubbles(dt);

  governor.tick(rawMs, now, pipActiveThisFrame);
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
  weapons.autoReloadOnEmpty = player.assistMode;
  syncAssistUI();
  if (world.destructibles) {
    world.destructibles.vfx = vfx;
    world.destructibles.onPropBroken = (propId) => net?.sendPropBreak?.(propId);
  }
  world.onTrafficHorn = (x, z) => {
    const dist = Math.hypot(x - player.pos.x, z - player.pos.z);
    if (dist < 95) audio?.playTrafficHorn?.(dist);
  };
  vehicles = new VehicleSystem(scene, world.collider, world.pond, vfx);
  vehicles.onVehicleDestroyed = (ev) => {
    const v = ev.vehicle;
    if (player.vehicle === v) {
      exitVehicle(false);
      applyPlayerDamage(28, `${v.spec.name} 殉爆`, ev.center, 'torso');
    }
    director?.disembarkSquadmates?.(v, vehicles, world.collider);
    world.destructibles?.applyExplosionSplash?.(ev.center, ev.radius, ev.maxDmg, ev.attackerId, handleDestructibleExplosion);
    handleDestructibleExplosion({ center: ev.center, radius: ev.radius, maxDmg: ev.maxDmg, attackerId: ev.attackerId, label: v.spec.name, kind: 'vehicle' });
  };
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
    onWelcome: (m) => {
      if (selectedMode === 'pve') {
        player.team = 'alpha';
      } else if (m.team) {
        player.team = m.team;
      }
      if (Array.isArray(m.openedLoot)) {
        for (const bid of m.openedLoot) markRemoteLootOpened(bid);
      }
      if (Array.isArray(m.brokenProps)) {
        for (const pid of m.brokenProps) world.destructibles?.destroyPropById?.(pid);
      }
    },
    onTeamAssigned: (tm) => {
      player.team = selectedMode === 'pve' ? 'alpha' : tm;
    },
    onRemoteFire: (m) => {
      const orig = new THREE.Vector3(m.origin.x, m.origin.y, m.origin.z);
      const peer = net.peers.get(m.id);
      if (m.weaponId === 'karambit') {
        peer?.avatar?.triggerFireKick?.(1.15);
        if (orig.distanceTo(camera.position) < 22) {
          audio.playMeleeSwing(false, null, 0, false);
        }
        director.emitSound(orig, 'step');
        return;
      }
      const pVehId = peer?.state?.vehicleId || null;
      const pSeat = Number(peer?.state?.vehicleSeat ?? -1);
      if (pVehId && pSeat >= 0) {
        const pv = vehicles.findById(pVehId);
        if (pv) vehicles.pulseRemoteTurretFire(pv, pSeat);
      }
      weapons.spawnExternalShot(
        m.id, m.team || 'bravo', m.weaponId, orig,
        new THREE.Vector3(m.dir.x, m.dir.y, m.dir.z),
        camera.position,
        pVehId
      );
      director.emitSound(orig, 'fire');
    },
    onRemoteGrenade: (m) => {
      if (!m?.origin || !m?.vel) return;
      const orig = new THREE.Vector3(m.origin.x, m.origin.y, m.origin.z);
      const vel = new THREE.Vector3(m.vel.x, m.vel.y, m.vel.z);
      weapons.spawnExternalGrenade(m.nadeId || 'frag', orig, vel, m.id, m.team || 'bravo', m.fuse ?? 2.4, {
        gid: m.gid,
        thrownBack: !!m.thrownBack,
      });
      director.emitSound(orig, 'fire');
    },
    onRemoteGrenadeClaim: (m) => {
      if (!m?.gid) return;
      weapons.applyRemoteGrenadeClaim(m.gid, m.id, m.team || 'bravo', m.pos, m.vel, m.fuse ?? 1.25);
    },
    onLocalHit: (m) => {
      const from = m.attackerPos ? new THREE.Vector3(m.attackerPos.x, m.attackerPos.y, m.attackerPos.z) : null;
      applyPlayerDamage(m.damage, m.attackerName || '联机干员', from, m.zone, null, null, m.attackerId, m.weaponId);
    },
    onPeerElim: (m) => {
      if (m.killerId === net.localId) {
        player.kills++;
        audio.playHitConfirm(!!m.head, true);
        if (player.operatorId.startsWith('xiaoyizi')) {
          triggerLocalVoice(m.head ? 'headshot' : 'kill', { cooldownMs: 2500 });
        }
      }
      addKillfeed(`${m.killerName} ${m.head ? '[真人爆头解构]' : '[真人对枪解构]'} ${m.victimName}`);
    },
    onRemoteLootOpen: (m) => {
      if (m?.boxId !== undefined) markRemoteLootOpened(m.boxId);
    },
    onRemotePropBreak: (m) => {
      if (m?.propId) world.destructibles?.destroyPropById?.(m.propId);
    },
    onRemoteVoice: (m) => {
      const dist = m.pos ? player.pos.distanceTo(new THREE.Vector3(m.pos.x, m.pos.y, m.pos.z)) : 12;
      const clip = audio.playVoice(m.clipId || 'taunt', {
        distance: dist,
        remote: true,
        force: true,
        speakerName: `${m.name || '联机队友'} · CH-013`,
        onSubtitle: showVoiceSubtitle,
      });
      const bubbleText = clip?.text || m.label || '';
      if (bubbleText) {
        spawnWorldBubble({
          actorType: 'peer',
          actorId: m.id,
          worldPos: m.pos,
          speaker: `${m.name || '联机队友'} · CH-013`,
          text: bubbleText,
          duration: 4.5,
        });
      }
    },
    onRemoteChat: (m) => {
      if (!m?.text) return;
      chatHistory.push({ speaker: m.name || '联机队友', text: m.text, t: Date.now() });
      if (chatHistory.length > 24) chatHistory.shift();
      showVoiceSubtitle({ text: m.text, durationSec: 3.8 }, `${m.name || '联机队友'} · 频道传讯`);
      addKillfeed(`💬 ${m.name || '联机队友'}：${m.text}`);
      spawnWorldBubble({
        actorType: 'peer',
        actorId: m.id,
        worldPos: m.pos,
        speaker: `${m.name || '联机队友'} · 传讯`,
        text: m.text,
        duration: 4.8,
      });
    },
    onNotice: showNotice,
  });
  const room = params.get('room') || 'sdz-main';
  const initTeam = selectedMode === 'pve' ? 'alpha' : (params.get('team') || 'auto');
  $('optRoom').value = room;
  if ($('optTeam')) $('optTeam').value = initTeam;
  net.connect(room, player.name, initTeam);

  await loadV75RoutesCatalog();
  const initHash = typeof location !== 'undefined' ? location.hash : '';
  if (!(initHash && initHash.length > 1 && jumpToV75Key(initHash, { silent: true, skipHash: true }))) {
    teleportToStop(0);
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('hashchange', () => {
      if (location.hash && location.hash.length > 1) {
        jumpToV75Key(location.hash, { skipHash: true });
      }
    });
  }

  // V3.7 360° Cardinal VRAM / Texture / PSO + All 7 Instanced-Color VFX Pools + All 5 Weapon Optics & Muzzle Flames Pre-Warm
  // Forces ANGLE/D3D11 to compile every USE_INSTANCING_COLOR, Reflex, PiP & MuzzleFlame PSO while #splash is still up!
  try {
    const savedYaw = player.yaw;
    const warmMat = new THREE.Matrix4().makeTranslation(player.pos.x, player.pos.y - 40, player.pos.z);
    const warmCol = new THREE.Color(0xffffff);
    const vfxPools = [vfx.tracers, vfx.sparks, vfx.shells, vfx.decals, vfx.voxels, vfx.papers, vfx.smokes, vfx.shockwaves];
    for (const pool of vfxPools) {
      if (!pool) continue;
      pool.setMatrixAt(0, warmMat);
      pool.setColorAt(0, warmCol);
      pool.instanceMatrix.needsUpdate = true;
      if (pool.instanceColor) pool.instanceColor.needsUpdate = true;
      pool.count = 1;
      pool.visible = true;
    }

    updateCamera(0.016);
    camera.updateMatrixWorld(true);
    const endNatureWarm = world.nature?.beginPrewarm?.(player.pos);

    // Pre-compile all 8 weapon viewmodels (Slots 1-8) + ALL detail/mid/far tree & prop PSOs/VBOs while #splash is up!
    for (const wid of ['akm', 's12k', 'mp5k', 'awm', 'qsz92', 'karambit', 'throwable', 'qbz191']) {
      weapons.equip(wid);
      weapons.muzzleFlashVis = 1.0;
      weapons.barrelHeat = 0.85;
      weapons.drawTimer = 0;
      weapons.adsBlend = 1.0;
      weapons.updateViewModel(0.016, true, true, false, 0, false, { usePip: wid === 'qbz191' || wid === 'awm', pipTexture: pipTarget.texture });
      renderer.compile(scene, camera);
    }
    weapons.muzzleFlashVis = 0;
    weapons.barrelHeat = 0;
    weapons.adsBlend = 0;
    weapons.drawTimer = 0;
    weapons.updateViewModel(0.016, true, false, false, 0, false, { usePip: false });

    const headings = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (const h of headings) {
      player.yaw = h;
      updateCamera(0.016);
      camera.fov = 115;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      if (postPipeline && governor.usePost) {
        postPipeline.render(scene, camera);
      } else {
        renderer.render(scene, camera);
      }
    }

    pipCam.position.copy(camera.position);
    pipCam.quaternion.copy(camera.quaternion);
    renderer.setRenderTarget(pipTarget);
    renderer.render(scene, pipCam);
    renderer.setRenderTarget(null);

    endNatureWarm?.();
    for (const pool of vfxPools) {
      if (pool) {
        pool.count = 0;
        pool.visible = false;
      }
    }
    player.yaw = savedYaw;
    camera.fov = 74;
    camera.updateProjectionMatrix();
    updateCamera(0.016);
    camera.updateMatrixWorld(true);
    world.update(camera, performance.now(), 0.016, governor, false, atmosphere.currentPreset.id, player.pos);
    if (postPipeline && governor.usePost) {
      postPipeline.render(scene, camera);
      postPipeline.resetFboResizes();
    }
    governor.emaMs = 16.6;
    governor.fps = 60;
    governor.frames = 0;
    lastFrameMs = performance.now();
  } catch {}

  $('splash').classList.add('hidden');
  setTimeout(() => { $('splash').style.display = 'none'; }, 400);

  // Expose deterministic QA & visual inspection API (SDZGTA V9.2)
  window.__SDZGTA__ = {
    version: '9.2.0',
    triggerHitMarker: (headshot = false, opts = {}) => triggerHitMarker(headshot, opts),
    tryStartWaterClimb: (dx = null, dz = null) => tryStartWaterClimb(dx, dz),
    useDanyangElevator: () => useDanyangElevator(),
    boardNearestTransit: () => boardPublicTransit(),
    exitPublicTransit: () => exitPublicTransit(),
    getDanyangSummary: () => ({
      chunks: world.danyangCity?.chunks?.length || 0,
      activeChunks: world.danyangCity?.getActiveChunkCount?.() || 0,
      activeLod0Chunks: world.danyangCity?.getActiveLod0ChunkCount?.() || 0,
      districtBuildings: world.danyangCity?.buildingCount || 0,
      courtyardCount: world.danyangCity?.courtyardCount || 0,
      treeCount: world.danyangCity?.treeCount || 0,
      walkInShops: world.danyangCity?.walkInShops?.length || 0,
      walkInApartments: world.danyangCity?.walkInApartments?.length || 0,
      shopInteractive: {
        glassTotal: world.destructibles?.shopGlassPanes?.length || 0,
        glassShattered: world.destructibles?.shopGlassShattered || 0,
        breakersTotal: world.destructibles?.shopBreakers?.length || 0,
        breakersTripped: world.destructibles?.shopBreakersTripped || 0,
      },
      streetInteractive: {
        hydrantsTotal: world.destructibles?.fireHydrants?.length || 0,
        hydrantsSheared: world.destructibles?.hydrantsSheared || 0,
        activeGeysers: world.destructibles?.activeGeysers?.length || 0,
        streetlampsTotal: world.destructibles?.streetlamps?.length || 0,
        streetlampsShotOut: world.destructibles?.streetlampsShotOut || 0,
        danyangCarsTotal: world.destructibles?.danyangCars?.length || 0,
        danyangCarsDestroyed: world.destructibles?.danyangCarsDestroyed || 0,
        aptGlassTotal: world.destructibles?.aptGlassPanes?.length || 0,
        aptGlassShattered: world.destructibles?.aptGlassShattered || 0,
        ...(() => {
          const hs = world.danyangCity?.streetscape?.hydrantSpots || [];
          const cs = world.danyangCity?.streetscape?.parkedCarSpots || [];
          let bestH = hs[0] || null;
          let bestC = cs[0] || null;
          let bestD = Infinity;
          for (let hi = 0; hi < hs.length; hi++) {
            const h = hs[hi];
            for (let ci = 0; ci < cs.length; ci++) {
              const c = cs[ci];
              const d = Math.hypot(h.x - c.x, h.z - c.z);
              if (d < bestD && d > 8) { bestD = d; bestH = h; bestC = c; }
            }
          }
          return {
            sampleHydrant: bestH ? { x: +bestH.x.toFixed(2), z: +bestH.z.toFixed(2) } : null,
            sampleParkedCar: bestC ? { x: +bestC.x.toFixed(2), z: +bestC.z.toFixed(2), yaw: +bestC.yaw.toFixed(3) } : null,
          };
        })(),
        sampleApartment: world.danyangCity?.walkInApartments?.[0] || null,
      },
      urbanRingCulling: world.urbanRing ? {
        northFreightVisible: Boolean(world.urbanRing.northFreightGroup?.visible),
        eastPadVisible: Boolean(world.urbanRing.eastPadGroup?.visible),
        lakeVisible: Boolean(world.urbanRing.lakeGroup?.visible),
        pipCullEntries: world.urbanRing.pipCullEntries?.length || 0,
      } : null,
      streetStats: world.danyangCity?.streetscape?.stats || null,
      liveTraffic: world.danyangCity?.liveTraffic?.getStats?.() || null,
      transitRide: player.transitRide ? { kind: player.transitRide.kind, label: player.transitRide.label } : null,
      ziplines: world.ziplines?.getStats?.() || null,
      ziplineRide: player.ziplineRide ? { id: player.ziplineRide.id, label: player.ziplineRide.label, dist: +player.ziplineRide.dist.toFixed(1) } : null,
      nightFactor: world.danyangCity?.getNightFactor?.() ?? 0,
      heroesLoaded: Boolean(world.danyangHeroes),
      stopsTotal: TACTICAL_STOPS.length,
    }),
    getNetPerfSnapshot: () => ({
      fps: governor.fps,
      drawCalls: lastWorldStats.calls,
      triangles: lastWorldStats.triangles,
      ...(net?.getPerfStats?.() || {}),
    }),
    openDragonKingModal: () => {
      const sh = world.dragonShrine?.shrines?.[0] || null;
      openDragonKingModal(sh);
      return { opened: !$('dragonKingModal').hidden, shrine: sh?.label || '砚池水府 · 龙王玄玉坛' };
    },
    triggerDragonKingPower: (powerId) => triggerDragonKingPower(powerId),
    getDestructiblesStats: () => ({
      ...(world.destructibles?.getStats?.() || {}),
      vehiclesDestroyed: vehicles?.vehiclesDestroyed || 0,
    }),
    getUnderwaterState: () => ({
      inWater: player.inWater,
      swimming: player.swimming,
      diving: player.diving,
      underwaterFactor: +(player.underwaterFactor || 0).toFixed(3),
      oxygen: +player.oxygen.toFixed(1),
      waterBreathingTimer: +player.waterBreathingTimer.toFixed(1),
      dragonKingInvocations: player.dragonKingInvocations,
      nearestShrine: world.dragonShrine?.findNearestShrine?.(player.pos, 18)?.label || null,
    }),
    jumpToPondFloor: () => {
      if (player.vehicle) exitVehicle(false);
      player.pos.set(POND_DRAGON_SHRINE.x + 2.4, POND_DRAGON_SHRINE.y + 0.55, POND_DRAGON_SHRINE.z + 2.6);
      player.vel.set(0, 0, 0);
      player.yaw = Math.atan2(player.pos.x - POND_DRAGON_SHRINE.x, player.pos.z - POND_DRAGON_SHRINE.z);
      player.pitch = -0.10;
      player.swimming = true;
      player.diving = true;
      player.inWater = true;
      player.grounded = false;
      updateCamera(0.016);
      return { pos: { x: +player.pos.x.toFixed(2), y: +player.pos.y.toFixed(2), z: +player.pos.z.toFixed(2) } };
    },
    jumpToV75Key: (key) => jumpToV75Key(key, { silent: true }),
    getV75Summary: () => ({
      build: world.stats.v75Build,
      archTris: world.stats.v75ArchTris,
      sectorsLoaded: world.stats.sectorsLoaded,
      routesTotal: v75RoutesIndex.length,
    }),
    setMeleePreview: (prog = -1, heavy = false, combo = 0) => {
      if (weapons.activeId !== 'karambit') {
        weapons.equip('karambit');
        playerAvatar.setWeapon('karambit');
      }
      weapons.drawTimer = 0;
      weapons.setMeleePreviewProgress(prog, heavy, combo);
      weapons.updateViewModel(0.016, true, false, false, 0, false, { usePip: false });
      return {
        prog,
        heavy: weapons.meleeHeavy,
        combo: weapons.meleeCombo,
        pivotX: +weapons.viewModelPivot.position.x.toFixed(3),
        pivotZ: +weapons.viewModelPivot.position.z.toFixed(3),
        pivotRotY: +weapons.viewModelPivot.rotation.y.toFixed(3),
        knifeRotX: +(weapons.viewMesh?.userData?.knifePivot?.rotation?.x || 0).toFixed(3),
        trailVisible: Boolean(weapons.viewMesh?.userData?.slashTrail?.visible),
      };
    },
    getKarambitLivePose: () => ({
      weapon: weapons.activeId,
      swingTimer: +weapons.meleeSwingTimer.toFixed(3),
      combo: weapons.meleeCombo,
      heavy: weapons.meleeHeavy,
      pivotX: +weapons.viewModelPivot.position.x.toFixed(3),
      pivotY: +weapons.viewModelPivot.position.y.toFixed(3),
      pivotZ: +weapons.viewModelPivot.position.z.toFixed(3),
      pivotRotY: +weapons.viewModelPivot.rotation.y.toFixed(3),
      knifeRotX: +(weapons.viewMesh?.userData?.knifePivot?.rotation?.x || 0).toFixed(3),
      trailVisible: Boolean(weapons.viewMesh?.userData?.slashTrail?.visible),
    }),
    getCareerLedger: () => ({ ...careerLedger }),
    triggerVaultOrMantle: (forceProbe = null) => tryStartPlayerVault(forceProbe),
    probeVaultAhead: () => world.collider.probeVaultOrMantle(player.pos, -Math.sin(player.yaw), -Math.cos(player.yaw)),
    probeCoverBrace: () => world.collider.probeCoverBrace(player.pos, player.yaw, player.pitch, player.crouch),
    queryFoliageAtPlayer: () => world.collider.queryFoliageOverlap(player.pos.x, player.pos.y, player.pos.z),
    toggleVehicleLights: (forceState = null) => toggleLocalVehicleLights(forceState),
    refreshRooms: () => refreshLobbyRooms(),
    setWeatherPreset: (idx) => {
      atmosphere.applyPreset(idx);
      $('btnWeather').textContent = atmosphere.currentPreset.label.split(' · ')[0];
      if ($('optWeather')) $('optWeather').value = String(atmosphere.presetIndex);
      if (atmosphere.presetIndex >= 3 && player.vehicle && !player.vehicle.headlightsOn) {
        vehicles.toggleHeadlights(player.vehicle, audio);
        touchHud?.setVehicleLightState?.(true, player.vehicle.domain === 'air' || player.vehicle.domain === 'space');
      }
      return atmosphere.currentPreset.id;
    },
    triggerDemoSkids: (count = 6) => {
      const v = player.vehicle || vehicles.vehicles[0];
      const basePos = v ? v.pos.clone() : player.pos.clone();
      const baseYaw = v ? v.yaw : player.yaw;
      const fx = -Math.sin(baseYaw), fz = -Math.cos(baseYaw);
      const rx = Math.cos(baseYaw), rz = -Math.sin(baseYaw);
      const gy = world.collider.floorAt(basePos.x, basePos.z, basePos.y + 1.5, -2.0) ?? basePos.y;
      const n = Math.max(2, Math.min(20, Number(count) || 6));
      for (let i = 0; i < n; i++) {
        const yawStep = baseYaw + i * 0.085;
        const cx = basePos.x + fx * (2.6 + i * 0.85) + rx * (i * i * 0.06);
        const cz = basePos.z + fz * (2.6 + i * 0.85) + rz * (i * i * 0.06);
        for (const side of [-0.88, 0.88]) {
          vfx.spawnTireSkid({ x: cx + rx * side, y: gy, z: cz + rz * side }, yawStep, 1.9, 7.6);
        }
      }
      vfx.update(0.016, world.collider, audio);
      return { skidDecals: vfx.skidDecalCount, decalsCount: vfx.decals.count };
    },
    getHighlightAlbumCount: () => highlightAlbum.length,
    exportContactSheetDataUrl: () => exportContactSheetPng(false),
    clearHighlightAlbum: () => {
      highlightAlbum.length = 0;
      renderDarkroomAlbumDOM();
    },
    triggerHighlightPreview: (title = '一击破颅', sub = '双连破敌 · Bravo-干员04', isSpecial = true, streakLabel = '双连破敌') => {
      triggerHighlightStamp(title, sub, isSpecial, streakLabel);
      return { title, sub, active: Boolean(activeHighlightStamp) };
    },
    damageVehiclePart: (vehIdOrType = 'suv', part = 'tire', wheelIdx = 0, dmg = 80) => {
      const v = vehicles.vehicles.find((x) => x.id === vehIdOrType || x.type === vehIdOrType) || player.vehicle;
      if (!v) return null;
      const pt = v.pos.clone().add(new THREE.Vector3(0, 0.5, 0));
      return vehicles.applyPartDamage(v, { part, wheelIdx, point: pt, normal: new THREE.Vector3(0, 1, 0), distance: 6 }, dmg, audio);
    },
    repairActiveVehicle: () => {
      const v = player.vehicle || vehicles.findNearest(player.pos, 15);
      if (!v) return null;
      v.repairCd = 0;
      return vehicles.repairVehicle(v, audio);
    },
    spawnHostileGrenadeNearPlayer: (defId = 'frag', dx = 1.25, dz = -1.65, fuse = 2.4) => {
      const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
      const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
      const pos = player.pos.clone().addScaledVector(fwd, -dz).addScaledVector(right, dx);
      pos.y += 0.25;
      const g = weapons.spawnExternalGrenade(defId, pos, new THREE.Vector3(0, 0, 0), 'bot_qa', 'bravo', fuse);
      return { id: g.def.id, fuse: g.fuse, dist: +g.pos.distanceTo(player.pos).toFixed(2) };
    },
    cookHeldGrenade: () => weapons.cookHeldGrenade(),
    triggerStunAfterimage: (amt = 0.85) => {
      captureStunAfterimage(amt);
      return { flash: +player.stunFlashAlpha.toFixed(3), ghost: +player.stunGhostAlpha.toFixed(3) };
    },
    disperseSmokeAt: (x, y, z, r = 7.5) => vfx.disperseSmokeByExplosion(new THREE.Vector3(x, y, z), r),
    setNavWaypoint: (wx, wz, label = 'QA 导航终点') => {
      const safe = world.collider.spawn(wx, wz, 1.5);
      const nav = director.setNavWaypoint(safe, label);
      drawFullMapCanvas();
      return nav ? { x: nav.pos.x, z: nav.pos.z, label: nav.label, routeLen: director.getNavRoutePoints(player.pos, player.vehicle?.domain || 'ground').length } : null;
    },
    engageAiChauffeur: (wx = null, wz = null, label = null) => {
      const dest = (typeof wx === 'number' && typeof wz === 'number') ? world.collider.spawn(wx, wz, 1.5) : null;
      return engageAiChauffeur(dest, label);
    },
    setInspectPreview: (prog = -1) => {
      weapons.setInspectPreviewProgress(prog);
      return prog;
    },
    setThrowPrepare: (active, mode = 'high') => {
      grenadeAiming = Boolean(active);
      grenadeThrowMode = mode || 'high';
      weapons.setThrowPrepare(grenadeAiming, grenadeThrowMode);
      if (grenadeAiming) weapons.throwCookBlend = 1.0;
      updateGrenadeArcPreview();
      return { active: grenadeAiming, mode: grenadeThrowMode };
    },
    triggerThrowGrenade: (speedScale = 1.0) => triggerThrowGrenade(speedScale),
    spawnDemoThrowableVfx: (dist = 14) => {
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      dir.y = 0; dir.normalize();
      const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
      const base = player.pos.clone().addScaledVector(dir, dist);
      const pFrag = base.clone();
      const pSmoke = base.clone().addScaledVector(right, -5.0);
      const pTherm = base.clone().addScaledVector(right, 4.5);
      vfx.spawnExplosion(pFrag, 7.0);
      vfx.spawnSmokeCloud(pSmoke, 14.5, 0xdce3e8);
      vfx.spawnThermiteBurst(pTherm, 4.4, true);
      return { shockwaves: vfx.shockwaveItems.length, smokes: vfx.smokeItems.length, sparks: vfx.sparkItems.length };
    },
    fireMountedTurret: (shots = 5) => {
      const t = getLocalTurret();
      if (!t) return null;
      if (t.spec.spinUpSec > 0) t.spin = 1.0;
      let fired = 0;
      for (let i = 0; i < shots; i++) {
        t.fireCd = 0;
        const r = tryFireLocal({ dt: 0.05 });
        if (r && !r.spooling) fired++;
      }
      return { fired, heat: +t.heat.toFixed(3), overheated: t.overheated, turretId: t.spec.id };
    },
    equipCsSlot: (csSlot) => {
      if (csSlot === 5) return triggerUseArmorPlate(false);
      const r = weapons.equipCsSlot(csSlot);
      playerAvatar.setWeapon(weapons.activeId);
      player.awpZoomStage = 0;
      player.ads = false;
      return r;
    },
    toggleBuyMenu: (open = null) => {
      const el = $('buyModal');
      if (!el) return false;
      if (typeof open === 'boolean') {
        if (open) { if (el.hidden) toggleModal('buyModal'); }
        else closeAllModals();
      } else {
        toggleModal('buyModal');
      }
      return !el.hidden;
    },
    switchVehicleSeat: (idx, lookOffset = 0) => {
      const r = switchLocalVehicleSeat(idx);
      if (lookOffset && player.vehicle && player.vehicleSeat > 0) {
        player.yaw = player.vehicle.yaw + lookOffset;
      }
      return r;
    },
    boardSquadmates: (maxDist = 80) => player.vehicle ? (director?.boardFriendlySquadmates?.(player.vehicle, vehicles, player.pos, maxDist) || []).length : 0,
    getVehicleDiagnostics: () => {
      const v = player.vehicle;
      const t = getLocalTurret();
      return {
        inVehicle: Boolean(v),
        type: v?.type || null,
        id: v?.id || null,
        seatIdx: player.vehicleSeat,
        seatCount: v?.seats?.length || 0,
        occupants: v ? vehicles.countOccupants(v) : 0,
        seats: v ? v.seats.slice() : [],
        groupVisible: v ? Boolean(v.group.visible) : false,
        cockpitVisible: Boolean(vehicles.cockpit?.root?.visible),
        viewModelVisible: Boolean(weapons.viewModelPivot?.visible),
        aiDriving: Boolean(v?.aiDriveInput),
        turretId: t?.spec?.id || null,
        turretHeat: t ? +t.heat.toFixed(3) : 0,
        turretOverheated: Boolean(t?.overheated),
        turretShots: t?.shotsFired || 0,
        navActive: Boolean(director?.navWaypoint?.active),
        navLabel: director?.navWaypoint?.label || null,
        chauffeurArrivals: director?.chauffeurArrivals || 0,
        blownTireCount: v?.blownTireCount || 0,
        tailRotorBroken: Boolean(v?.tailRotorBroken),
        tiresBlown: vehicles.tiresBlown || 0,
        tailRotorsBroken: vehicles.tailRotorsBroken || 0,
        repairsCompleted: vehicles.repairsCompleted || 0,
        suspPitch: +(v?.susp?.pitch || 0).toFixed(4),
        suspRoll: +(v?.susp?.roll || 0).toFixed(4),
        suspHeave: +(v?.susp?.heave || 0).toFixed(4),
        wheelComp: v?.susp?.wheelComp ? v.susp.wheelComp.map((c) => +c.toFixed(4)) : null,
      };
    },
    stageCorneringShowcase: () => {
      if (player.vehicle) exitVehicle(false);
      let v = vehicles.vehicles.find((x) => x.type === 'suv' && !x.destroyed) || vehicles.spawn('suv', new THREE.Vector3(2856.0, -0.45, 220.0), 0);
      v.pos.set(2856.0, -0.55, 220.0);
      v.yaw = 0;
      v.pitch = 0;
      v.roll = 0;
      v.speed = 19.5;
      v._prevSpeed = 19.5;
      v._prevYaw = 0;
      v.vy = 0;
      v.grounded = true;
      v._wasGrounded = true;
      v._settledFrames = 0;
      if (v.susp) {
        v.susp.pitch = 0; v.susp.pitchVel = 0;
        v.susp.roll = 0; v.susp.rollVel = 0;
        v.susp.heave = 0; v.susp.heaveVel = 0;
        v.susp.wheelComp.fill(0);
      }
      v.driverId = 'local';
      v.aiDriveInput = null;
      for (let i = 0; i < 34; i++) {
        vehicles.update(1 / 60, v, { forward: 1, left: 0.95, boost: 1 }, null);
      }
      const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
      const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);
      const camX = v.pos.x + fx * 6.2 + rx * 4.8;
      const camZ = v.pos.z + fz * 6.2 + rz * 4.8;
      player.pos.set(camX, v.pos.y, camZ);
      player.vel.set(0, 0, 0);
      player.grounded = true;
      player.yaw = Math.atan2(-(v.pos.x - camX), -(v.pos.z - camZ));
      player.pitch = -0.08;
      v.driverId = null;
      v.aiDriveInput = null;
      updateCamera(0.016);
      return {
        id: v.id,
        type: v.type,
        speed: +v.speed.toFixed(2),
        suspPitch: +(v.susp?.pitch || 0).toFixed(4),
        suspRoll: +(v.susp?.roll || 0).toFixed(4),
        suspHeave: +(v.susp?.heave || 0).toFixed(4),
        wheelComp: v.susp?.wheelComp ? v.susp.wheelComp.map((c) => +c.toFixed(4)) : null,
        leftWheelY: +(v.refs?.wheelPivots?.[0]?.position?.y || 0).toFixed(4),
        rightWheelY: +(v.refs?.wheelPivots?.[1]?.position?.y || 0).toFixed(4),
        skidMarks: vehicles.skidMarksSpawned || 0,
      };
    },
    useArmorPlate: (silent = false) => triggerUseArmorPlate(silent),
    upgradeArmorTier: (tier = 4, refill = true) => upgradeArmorTier(tier, refill),
    unstuck: (manual = true) => triggerPlayerUnstuck(manual),
    meleeAttack: (heavy = false) => {
      weapons.equip('karambit');
      playerAvatar.setWeapon('karambit');
      return tryFireLocal({ heavy });
    },
    cycleThrowable: () => weapons.cycleThrowable(),
    toggleAssistMode: (flag) => toggleAssistMode(flag),
    summonSmartVehicle: (preferAir = false) => summonSmartVehicle(preferAir),
    runFlowchartAction: (action) => runFlowchartAction(action),
    setGuideOpen: (open) => {
      const el = $('guideModal');
      if (!el) return false;
      if (open) { if (el.hidden) toggleModal('guideModal'); }
      else closeAllModals();
      return !el.hidden;
    },
    resetPerfStats: () => {
      governor.setMode(governor.mode || 'auto');
      governor.emaMs = 12.0;
      governor.fps = 83;
      governor._slowStreak = 0;
      postPipeline?.resetFboResizes?.();
      activeHighlightStamp = null;
      pendingHighlightSnapshot = false;
      pendingStunSnapshot = false;
      if (player.vehicle) exitVehicle(false);
      if (player.transitRide) player.transitRide = null;
  if (player.ziplineRide) player.ziplineRide = null;
      player.fastRoping = false;
      player.fastRopeCombatWindow = 0;
      player.fallDamageCount = 0;
      player.vaultState = null;
      player.stepSmoothY = 0;
      player.coverBraced = false;
      player.coverMode = 'none';
      player.coverPeekLift = 0;
      player.coverPeekSmooth = 0;
      player.foliageOverlap = 0;
      player.canVaultAhead = false;
      player.canMantleAhead = false;
      fastRopeFadeTimer = 0;
      fastRopeMesh.visible = false;
      if (director) {
        director.clearNavWaypoint?.();
        if (director.bots) {
          for (const b of director.bots) {
            b.qaHold = false;
            if (b._qaTeleported && b.homePos) {
              b._qaTeleported = false;
              b.pos.copy(b.homePos);
              b.avatar.root.position.copy(b.homePos);
              b.underFireTimer = 0;
            }
          }
        }
        if (vehicles?.vehicles && director.disembarkSquadmates) {
          for (const vv of vehicles.vehicles) director.disembarkSquadmates(vv, vehicles, world.collider);
        }
      }
      if (vehicles?.vehicles) {
        const keepCount = vehicles.defaultFleetCount || 14;
        while (vehicles.vehicles.length > keepCount) {
          const extra = vehicles.vehicles.pop();
          if (extra?.group) scene.remove(extra.group);
        }
        for (const vv of vehicles.vehicles) {
          if (vv.hp < vv.maxHp || vv.blownTireCount > 0 || vv.tailRotorBroken) {
            vv.repairCd = 0;
            vehicles.repairVehicle(vv, null);
          }
          vv.headlightsOn = false;
          vv.braking = false;
          vehicles.syncLightMaterials?.(vv);
          if (vv.homePos) {
            vv.pos.copy(vv.homePos);
            vv.yaw = vv.homeYaw ?? 0;
            vv.pitch = 0;
            vv.roll = 0;
            vv.speed = 0;
            vv.vy = 0;
            vv.vel.set(0, 0, 0);
            vv.aiDriveInput = null;
            vv._settledFrames = 0;
            vv.group.position.copy(vv.homePos);
            vv.group.rotation.set(0, vv.yaw, 0, 'YXZ');
          }
        }
      }
      if (vfx) {
        vfx.smokeItems.length = 0;
        vfx.sparkItems.length = 0;
        vfx.shockwaveItems.length = 0;
        vfx.tracerItems.length = 0;
        vfx.shellItems.length = 0;
        vfx.decalItems.length = 0;
        vfx.decalDirty = true;
        vfx.update(0.016, world.collider, audio);
      }
      if (weapons) {
        weapons.smokeVents.length = 0;
        weapons.thermiteZones.length = 0;
        for (const g of weapons.grenades) {
          if (g?.mesh) {
            scene.remove(g.mesh);
            g.mesh.traverse?.((ch) => {
              if (ch.isMesh) {
                ch.geometry?.dispose?.();
                ch.material?.dispose?.();
              }
            });
          }
        }
        weapons.grenades.length = 0;
      }
    },
    setVoiceWheel: (open, sectorIdx = 0, commit = false) => {
      if (open) openVoiceWheel(sectorIdx);
      else closeVoiceWheel(commit);
      return { open: voiceWheelOpen, sector: voiceWheelSector };
    },
    triggerDirectionalHit: (dx = 14, dz = -4, dmg = 26) => {
      const from = new THREE.Vector3(player.pos.x + dx, player.pos.y + 1.2, player.pos.z + dz);
      applyPlayerDamage(dmg, 'QA演训火力', from, 'torso');
      director.emitSound(new THREE.Vector3(player.pos.x - 16, player.pos.y, player.pos.z + 6), 'fire');
      return { hp: player.hp, arcs: damageArcs.length };
    },
    setChatOpen: (open, draft = '') => {
      setChatBarOpen(open);
      if (open && chatInputEl && draft) chatInputEl.value = draft;
      return chatOpen;
    },
    sendChatMessage: (text) => submitLocalChat(text),
    spawnBotSpeechBubble: (text, speaker = null) => {
      const bot = director.bots.find((b) => b.alive && b.qaHold) || director.bots.find((b) => b.alive && b.pos.distanceTo(player.pos) < 12) || director.bots[0];
      if (!bot) return false;
      bot.talkTimer = 4.0;
      spawnWorldBubble({
        actorType: 'bot',
        actorId: bot.id,
        worldPos: bot.pos,
        speaker: speaker || `${bot.name} · 无线电`,
        text,
        duration: 5.0,
      });
      return true;
    },
    getZiplinesSummary: () => ({
      ...(world.ziplines?.getStats?.() || {}),
      ziplineRides: player.ziplineRides || 0,
      riding: Boolean(player.ziplineRide),
      sampleCityZipline: world.ziplines?.ziplines?.find((z) => z.scope === 'danyang') || null,
    }),
    startNearestZipline: (id = null) => {
      if (id && world.ziplines?.ziplines?.length) {
        const z = world.ziplines.ziplines.find((it) => it.id === id);
        if (z) {
          player.pos.copy(z.a);
          player.grounded = true;
        }
      }
      return startZiplineRide();
    },
    detachZipline: (jumpDetach = true) => exitZiplineRide(jumpDetach, false),
    triggerQuickRally: () => triggerQuickRally(),
    getV34Diagnostics: () => ({
      version: '9.2.0',
      voiceClipCount: audio.voiceClipsById.size,
      activeDamageArcs: damageArcs.length,
      activeWorldBubbles: worldBubbles.length,
      wheelOpen: voiceWheelOpen,
      wheelSector: voiceWheelSector,
      chatOpen,
      chatHistoryCount: chatHistory.length,
    }),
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
      weapons.drawTimer = 0;
      player.awpZoomStage = weaponId === 'awm' ? stage : 0;
      player.ads = stage > 0;
      weapons.adsBlend = stage > 0 ? 1.0 : 0.0;
    },
    testChordedAdsFire: (weaponId = 'qbz191', mode = 'hold') => {
      if (player.vehicle) exitVehicle(false);
      closeAllModals();
      closeVoiceWheel(false);
      setChatBarOpen(false);
      weapons.equip(weaponId);
      playerAvatar.setWeapon(weaponId);
      weapons.fireCooldown = 0;
      weapons.reloading = false;
      weapons.boltActionTimer = 0;
      if (weapons.activeState.ammo <= 0) weapons.activeState.ammo = weapons.activeDef.magSize;
      player.ads = false;
      player.awpZoomStage = 0;
      mouseDownLeft = false;
      mouseDownRight = false;

      const ammoBefore = weapons.activeState.ammo;
      // Step 1: Press RMB to enter ADS
      canvas.dispatchEvent(new MouseEvent('mousedown', { button: 2, buttons: 2, bubbles: true, cancelable: true }));
      const adsAfterRmb = player.ads;
      if (mode === 'toggle' && weaponId !== 'awm') {
        // Quick tap (<230ms) releases RMB while keeping ADS latched open
        window.dispatchEvent(new MouseEvent('mouseup', { button: 2, buttons: 0, bubbles: true }));
      }
      weapons.adsBlend = player.ads ? 1.0 : 0.0;
      updateCamera(0.016);
      const pipActive = pipActiveThisFrame;

      // Step 2: Press LMB while ADS is active (chorded buttons=3 in hold mode, or buttons=1 in toggle mode)
      const chordButtons = mode === 'hold' ? 3 : 1;
      canvas.dispatchEvent(new MouseEvent('mousedown', { button: 0, buttons: chordButtons, bubbles: true, cancelable: true }));
      const adsDuringShot = weaponId === 'awm' ? adsAfterRmb : player.ads;
      const ammoAfter = weapons.activeState.ammo;
      const shotsFired = ammoBefore - ammoAfter;

      // Step 3: Cleanly release LMB & exit ADS
      window.dispatchEvent(new MouseEvent('mouseup', { button: 0, buttons: mode === 'hold' ? 2 : 0, bubbles: true }));
      if (mode === 'hold') {
        rmbDownAt = performance.now() - 360;
        window.dispatchEvent(new MouseEvent('mouseup', { button: 2, buttons: 0, bubbles: true }));
      } else if (weaponId !== 'awm' && player.ads) {
        canvas.dispatchEvent(new MouseEvent('mousedown', { button: 2, buttons: 2, bubbles: true, cancelable: true }));
        window.dispatchEvent(new MouseEvent('mouseup', { button: 2, buttons: 0, bubbles: true }));
      }
      return {
        weaponId,
        mode,
        adsAfterRmb,
        adsDuringShot,
        pipActive,
        ammoBefore,
        ammoAfter,
        shotsFired,
        adsClosedAfterCleanup: !player.ads,
      };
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
      rangefinderOnTarget: Boolean(weapons.rangefinderOnTarget),
      muzzleFlashVis: +(weapons.muzzleFlashVis || 0).toFixed(2),
      floatingHitsCount: floatingHits.length,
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
      if (player.transitRide) player.transitRide = null;
  if (player.ziplineRide) player.ziplineRide = null;
      player.pos.copy(siteToWorld(sx, sy, sz));
      player.yaw = yaw;
      player.pitch = pitch;
      player.vel.set(0, 0, 0);
      player.grounded = true;
      player.parachute = false;
      player.fastRoping = false;
      player.vaultState = null;
      player.stepSmoothY = 0;
      player.coverBraced = false;
      player.coverPeekSmooth = 0;
      fastRopeMesh.visible = false;
      $('noticeToast').hidden = true;
      atmosphere.update(player.pos, 0, false);
    },
    setWorldPose: (wx, wy, wz, yaw = 0, pitch = 0) => {
      if (player.vehicle) exitVehicle(false);
      if (player.transitRide) player.transitRide = null;
  if (player.ziplineRide) player.ziplineRide = null;
      player.pos.set(wx, wy, wz);
      player.yaw = yaw;
      player.pitch = pitch;
      player.vel.set(0, 0, 0);
      player.grounded = true;
      player.parachute = false;
      player.fastRoping = false;
      player.vaultState = null;
      player.stepSmoothY = 0;
      player.coverBraced = false;
      player.coverPeekSmooth = 0;
      fastRopeMesh.visible = false;
      $('noticeToast').hidden = true;
      atmosphere.update(player.pos, 0, false);
    },
    setLook: (yaw, pitch) => {
      if (typeof yaw === 'number') player.yaw = yaw;
      if (typeof pitch === 'number') player.pitch = THREE.MathUtils.clamp(pitch, -1.44, 1.44);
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
      bot._qaTeleported = true;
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
      applyPendingGearDrops();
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
    fire: (opts = {}) => tryFireLocal(opts),
    throwGrenade: (speedScale = 1.0) => triggerThrowGrenade(speedScale),
    toggleMap: (zoom = 'full') => { mapZoomMode = zoom; toggleModal('mapModal'); },
    closeModals: () => { closeAllModals(); closeLootDrawer(); },
    triggerDemoDeconstruct: () => {
      const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
      const p = player.pos.clone().addScaledVector(fwd, 5.5);
      vfx.spawnDigitalDeconstruct(p, 0x38e8ff);
      vfx.spawnExplosion(p, 4);
    },
    getMetrics: () => ({
      version: '9.2.0',
      rainLens: +(postPipeline?.uniforms?.uRainLens?.value || 0).toFixed(3),
      ziplineRides: player.ziplineRides || 0,
      ziplining: Boolean(player.ziplineRide),
      autoPlatesUsed: player.autoPlatesUsed || 0,
      quickRallies: player.quickRallies || 0,
      viewModelRotY: +(weapons?.viewModelPivot?.rotation?.y || 0).toFixed(4),
      sprinting: Boolean(player.sprinting),
      horizSpeed: +Math.hypot(player.vel.x, player.vel.z).toFixed(2),
      sprintBlend: +(weapons?.sprintBlend || 0).toFixed(3),
      runGunBlend: +(weapons?.runGunBlend || 0).toFixed(3),
      combatHoldTimer: +(weapons?.combatHoldTimer || 0).toFixed(3),
      v75Build: world.stats.v75Build,
      v75Routes: v75RoutesIndex.length,
      vaulting: Boolean(player.vaultState),
      vaultCount: player.vaultCount || 0,
      mantleCount: player.mantleCount || 0,
      slideCancelCount: player.slideCancelCount || 0,
      glassVaultCount: player.glassVaultCount || 0,
      ricochetShots: weapons.ricochetShots || 0,
      companionStealthSyncs: director.companionStealthSyncs || 0,
      legStaggerHits: director.legStaggerHits || 0,
      careerExtractions: careerLedger.extractions,
      coverBraced: Boolean(player.coverBraced),
      coverMode: player.coverMode || 'none',
      foliageOverlap: +Number(player.foliageOverlap || 0).toFixed(3),
      foliageTouches: player.foliageTouches || 0,
      stepSmoothY: +Number(player.stepSmoothY || 0).toFixed(4),
      aiVaultCount: director.aiVaultCount || 0,
      aiCoverPeeks: director.aiCoverPeeks || 0,
      headlightsOn: Boolean(player.vehicle?.headlightsOn),
      sharedLightIntensity: Number((vehicles.sharedHeadlight?.intensity || 0).toFixed(1)),
      shotsFired: player.shotsFired || 0,
      shotsHit: player.shotsHit || 0,
      damageDealt: Math.round(player.damageDealt || 0),
      reconnectCount: net.reconnectCount || 0,
      fastRoping: player.fastRoping,
      fastRopeDrops: player.fastRopeDrops || 0,
      fallDamageCount: player.fallDamageCount || 0,
      skidMarks: vfx.skidDecalCount || 0,
      vehSkidMarks: vehicles.skidMarksSpawned || 0,
      boostBursts: vehicles.boostBursts || 0,
      glassShatters: vfx.glassShatterCount || 0,
      doorSplinters: vfx.doorSplinterCount || 0,
      wallbangShots: weapons.wallbangShots || 0,
      albumFrames: highlightAlbum.length,
      tiresBlown: vehicles.tiresBlown || 0,
      tailRotorsBroken: vehicles.tailRotorsBroken || 0,
      repairsCompleted: vehicles.repairsCompleted || 0,
      throwbacks: player.throwbacks || 0,
      aiGrenadesThrown: director.aiGrenadesThrown || 0,
      aiGrenadeEvades: director.aiGrenadeEvades || 0,
      highlightsTriggered: player.highlightsTriggered || 0,
      vehicleSeat: player.vehicleSeat,
      vehicleOccupants: player.vehicle ? vehicles.countOccupants(player.vehicle) : 0,
      buyModalOpen: Boolean($('buyModal') && !$('buyModal').hidden),
      armorTier: player.armorTier,
      maxArmor: player.maxArmor,
      helmetHp: player.helmetHp,
      maxHelmet: player.maxHelmet,
      armorPlates: weapons.armorPlates,
      throwables: { ...weapons.throwableCounts },
      assistMode: player.assistMode,
      guideOpen: Boolean($('guideModal') && !$('guideModal').hidden),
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
      postQuality: governor.postQuality,
      fboResizes: postPipeline ? postPipeline.getFboResizes() : 0,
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
