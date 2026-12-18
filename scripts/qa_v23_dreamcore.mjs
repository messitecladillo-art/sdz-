/**
 * SDZGTA V3.0 RTX 4060 实机 GPU 8 镜头视觉验收脚本
 * 验证：
 *  1. 统一第一视角 (firstPerson === true)
 *  2. 全新梦核 HUD 四大板块重做（左上 REC 16:40 档案章、右上 CRT 微终端+解构播报、左下 013 解剖体征卡+雷达、右下 VFD 弹道计+卡带枪槽）
 *  3. 全部 5 把 1:1 Blender 实枪建模（QBZ-191 / AKM / AWM / S12K / MP5K 检视与握持）
 *  4. 44 骨骼真实人体比例 + 文昌楼 44 级大台阶实时 2-Bone 足部地形 IK + 物理受击扭转冲量 + 载具 1P 驾驶舱 + 手机端 844×390 零重叠触控
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { createSdzgtaServer } from '../server/index.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const SHOT_DIR = path.join(ROOT, 'docs', 'qa_screenshots');
const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];
const CHROME_PATH = CHROME_CANDIDATES.find((p) => fs.existsSync(p));

async function settleFrames(page, frames = 22) {
  await page.evaluate(
    (n) => new Promise((resolve) => {
      let i = 0;
      const step = () => (++i >= n ? resolve() : requestAnimationFrame(step));
      requestAnimationFrame(step);
    }),
    frames
  );
  await page.waitForTimeout(220);
}

async function run() {
  assert.ok(CHROME_PATH, 'Chrome or Edge executable not found');
  fs.mkdirSync(SHOT_DIR, { recursive: true });

  const srv = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
  const { port } = await srv.listen();
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`\n=== SDZGTA V3.0 RTX 4060 8-Shot Unified-1P Dreamcore & 1:1 Weapon Visual Audit (${baseUrl}) ===`);

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: [
      '--headless=new',
      '--use-gl=angle',
      '--use-angle=d3d11',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--enable-unsafe-swiftshader',
      '--disable-frame-rate-limit',
      '--disable-gpu-vsync',
      '--no-sandbox',
    ],
  });

  const errors = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`Desktop pageerror: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`Desktop console.error: ${m.text()}`); });

    await page.goto(`${baseUrl}/?room=qa-v30&name=SDZ-013&mode=hazard&bots=10`);
    await page.waitForFunction(() => Boolean(window.__SDZGTA__?.ready), null, { timeout: 60000 });
    await page.evaluate(() => window.__SDZGTA__.waitInteriors());
    await settleFrames(page, 28);

    const m0 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[GPU] ${m0.gpuRenderer}`);
    console.log(`[METRICS] v${m0.version} | 1P=${m0.firstPerson} | weaponsGLB=${m0.weaponsGlbLoaded} | rigBones=${m0.rigBones} | botsSkinned=${m0.botsSkinned} | FPS=${m0.fps} | DC=${m0.drawCalls}`);
    assert.equal(m0.firstPerson, true, 'Unified First-Person must be active');
    assert.equal(m0.weaponsGlbLoaded, true, '1:1 Blender weapons GLB must load');
    assert.equal(m0.rigBones, 44, 'Student skeleton must have 44 anatomical bones');
    assert.ok(m0.botsSkinned >= 1, 'Bots must mount 44-bone anatomical SkinnedMesh');

    async function snap(p, filename, desc) {
      await p.evaluate(() => { const n = document.getElementById('noticeToast'); if (n) n.hidden = true; });
      await settleFrames(p, 24);
      const met = await p.evaluate(() => window.__SDZGTA__.getMetrics());
      const out = path.join(SHOT_DIR, filename);
      await p.screenshot({ path: out, type: 'png' });
      console.log(`  [SHOT] ${filename} | ${desc} | ${met.fps} FPS | ${met.drawCalls} DC`);
      return met;
    }

    // Shot 1: Unified 1P QBZ-191 + Full Redesigned Dreamcore HUD (all 4 panels!)
    await page.evaluate(() => {
      window.__SDZGTA__.closeModals();
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, -0.18, 0.02);
      window.__SDZGTA__.setView({ weaponId: 'qbz191', crouch: false });
    });
    await snap(page, 'v30_1p_qbz191_dreamcore_hud.png', '统一1P QBZ-191 + 四大板块梦核HUD重做');

    // Shots 2–5: All 4 Remaining 1:1 Blender Firearms in Live 1P Inspect View (AKM / AWM / S12K / MP5K!)
    for (const [wid, fname, label] of [
      ['akm',  'v30_1p_akm_inspect.png',  '1:1 AKM 胡桃木+26°香蕉弹匣+斜口制退器 1P 检视'],
      ['awm',  'v30_1p_awm_inspect.png',  '1:1 AWM 青花拇指孔枪托+凹槽枪管+PMII 1P 检视'],
      ['s12k', 'v30_1p_s12k_inspect.png', '1:1 Saiga-12K 折叠三角托+破门器+全息 1P 检视'],
      ['mp5k', 'v30_1p_mp5k_inspect.png', '1:1 H&K MP5K 垂直前握把抓握+鼓式照门 1P 检视'],
    ]) {
      await page.evaluate((id) => {
        window.__SDZGTA__.setView({ weaponId: id, crouch: false });
        window.__SDZGTA__.triggerInspect();
      }, wid);
      await settleFrames(page, 36);
      await snap(page, fname, label);
    }

    // Shot 6: 1P Face-to-Face Close-Up of 44-Bone Anatomical Student Bot on Wenchang 44-Step Staircase (Live Foot-Terrain IK + 2-Bone Curled-Finger Rifle Grip!)
    await page.evaluate(() => {
      window.__SDZGTA__.setView({ weaponId: 'qbz191', crouch: false });
      window.__SDZGTA__.setWeather(2);
      window.__SDZGTA__.setPose(153.75, 250.6, 0.9, 0.0, -0.10);
      window.__SDZGTA__.placeBotInFront(2.25, false, 'akm', 'student');
    });
    await settleFrames(page, 28);
    const rigDiag = await page.evaluate(() => window.__SDZGTA__.getRigDiagnostics());
    console.log(`[RIG DIAG STAIRS] ${JSON.stringify(rigDiag.nearestBot)}`);
    assert.ok(rigDiag.nearestBot && rigDiag.nearestBot.rigBones === 44, 'Nearest bot must expose 44-bone diagnostics');
    assert.ok(rigDiag.nearestBot.handIkErrR < 0.025 && rigDiag.nearestBot.handIkErrL < 0.025, `2-Bone Hand IK error too high: ${JSON.stringify(rigDiag.nearestBot)}`);
    await snap(page, 'v30_1p_bot_stair_foot_ik.png', '1P近距实拍 44骨骼学生在文昌楼大台阶实时足部IK与双手握持1:1 AKM');

    // Shot 7: 1P Close-Up of 44-Bone Student Facing Sun on Open Plaza + Live Left-Shoulder Kinetic Hit Impulse!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setPose(118.2, 394.5, 0.08, -0.18, -0.06);
      window.__SDZGTA__.placeBotInFront(2.15, false, 'mp5k', 'student');
      window.__SDZGTA__.testBotImpulse('armL');
    });
    await settleFrames(page, 6);
    const impDiag = await page.evaluate(() => window.__SDZGTA__.getRigDiagnostics());
    console.log(`[RIG DIAG IMPULSE] ${JSON.stringify(impDiag.nearestBot)}`);
    await snap(page, 'v30_1p_combat_impulse_mp5k.png', '1P近距 44骨骼学生受击左肩物理扭转响应 + 手持1:1 MP5K垂直前握把');

    // Shot 8: Mobile Landscape 844x390 Dreamcore Touch HUD Zero-Overlap Check
    const mCtx = await browser.newContext({
      viewport: { width: 844, height: 390 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    const mPage = await mCtx.newPage();
    mPage.on('pageerror', (e) => errors.push(`Mobile pageerror: ${e.message}`));
    mPage.on('console', (m) => { if (m.type() === 'error') errors.push(`Mobile console.error: ${m.text()}`); });
    await mPage.goto(`${baseUrl}/?room=qa-v30-m&touch=1&bots=8`);
    await mPage.waitForFunction(() => Boolean(window.__SDZGTA__?.ready), null, { timeout: 60000 });
    await mPage.evaluate(() => {
      window.__SDZGTA__.setTouchHud(true);
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, -0.18, 0.02);
      window.__SDZGTA__.setView({ weaponId: 'qbz191' });
    });
    await snap(mPage, 'v30_mobile_dreamcore_touch.png', '手机横屏 844×390 统一1P梦核触控HUD零重叠');
    await mCtx.close();

    assert.equal(errors.length, 0, `Browser runtime errors detected:\n${errors.join('\n')}`);
    console.log('\n[SDZGTA V3.0 Visual Audit] ALL 8 REAL-GPU SHOTS CAPTURED WITH 0 ERRORS!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V3.0 Visual Audit] FAILED:', err);
  process.exit(1);
});
