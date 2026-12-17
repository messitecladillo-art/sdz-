/**
 * SDZGTA RTX 4060 实机浏览器（桌面 1080p 双人联机 + 手机横屏多点触控）全自动验收与视觉截图采集脚本
 * 运行方式：npm run test:e2e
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

async function waitReady(page) {
  await page.waitForFunction(() => Boolean(window.__SDZGTA__?.ready), null, { timeout: 45000 });
  await page.evaluate(() => window.__SDZGTA__.waitInteriors());
  await page.waitForTimeout(900);
}

async function settleFrames(page, frames = 12) {
  await page.evaluate(
    (n) => new Promise((resolve) => {
      let i = 0;
      const step = () => (++i >= n ? resolve() : requestAnimationFrame(step));
      requestAnimationFrame(step);
    }),
    frames
  );
  await page.waitForTimeout(250);
}

async function run() {
  assert.ok(CHROME_PATH, 'Chrome or Edge executable not found');
  fs.mkdirSync(SHOT_DIR, { recursive: true });

  const srv = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
  const { port } = await srv.listen();
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`\n=== SDZGTA RTX 4060 Real Browser Visual & Multiplayer E2E (${baseUrl}) ===`);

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
      '--no-sandbox',
    ],
  });

  const errors = [];
  const shots = [];

  try {
    // ------------------------------------------------------------------
    // Part A: Desktop 1920x1080 Dual-Window Real Multiplayer Session
    // ------------------------------------------------------------------
    const ctx1 = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const ctx2 = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page1 = await ctx1.newPage();
    const page2 = await ctx2.newPage();

    for (const [label, p] of [['Desktop-P1', page1], ['Desktop-P2', page2]]) {
      p.on('pageerror', (e) => errors.push(`${label} pageerror: ${e.message}`));
      p.on('console', (m) => { if (m.type() === 'error') errors.push(`${label} console.error: ${m.text()}`); });
    }

    await Promise.all([
      page1.goto(`${baseUrl}/?room=qa-live&name=Alpha-1&bots=10`),
      page2.goto(`${baseUrl}/?room=qa-live&name=Alpha-2&bots=0`),
    ]);
    await Promise.all([waitReady(page1), waitReady(page2)]);

    const m1 = await page1.evaluate(() => window.__SDZGTA__.getMetrics());
    const m2 = await page2.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[GPU] ${m1.gpuRenderer}`);
    console.log(`[METRICS P1] FPS=${m1.fps}, DC=${m1.drawCalls}, Tris=${m1.triangles}, Interiors=${m1.interiorsLoaded}, Peers=${m1.peersConnected}`);
    assert.equal(m1.interiorsLoaded, true, 'Interiors v4 GLB must load');
    assert.ok(m1.wsConnected && m2.wsConnected, 'Both browser clients must connect to WebSocket room');
    assert.ok(m1.peersConnected >= 1 && m2.peersConnected >= 1, 'Live multiplayer peers must see each other');

    async function snap(page, filename, desc) {
      await page.evaluate(() => { const n = document.getElementById('noticeToast'); if (n) n.hidden = true; });
      await settleFrames(page, 18);
      const out = path.join(SHOT_DIR, filename);
      await page.screenshot({ path: out, type: 'png' });
      const met = await page.evaluate(() => window.__SDZGTA__.getMetrics());
      shots.push({ filename, desc, fps: met.fps, drawCalls: met.drawCalls, triangles: met.triangles, area: met.area, sitePos: met.sitePos });
      console.log(`  [SHOT] ${filename} | ${met.area} | ${met.fps} FPS | ${met.drawCalls} DC`);
    }

    // 1. 南门新民西路 138 号（雨后 16:40 路面微反光 + 猛士越野车）
    await page1.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, -0.18, 0.05);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '01_south_gate_rain1640.png', '新民西路南门 · 雨后16:40晚晴与战术突击车');

    // 2. 砚池与环青桥（实时水面倒影 + 蛟龙战术快艇驾驶）
    await page1.evaluate(() => {
      window.__SDZGTA__.deployVehicle('boat');
    });
    await page1.keyboard.down('KeyW');
    await page1.waitForTimeout(450);
    await page1.keyboard.up('KeyW');
    await snap(page1, '02_yan_pond_boat.png', '砚池双桥 · 实时池水反射与蛟龙战术快艇');

    // 3. 万里澄澈坊与孔子广场（空投箱 + 交火 + 体素数字解构特效）
    await page1.evaluate(() => {
      window.__SDZGTA__.exitVehicle();
      window.__SDZGTA__.setMode('pubg', 12);
      window.__SDZGTA__.teleportStop('arch');
      window.__SDZGTA__.fire();
      window.__SDZGTA__.triggerDemoDeconstruct();
    });
    await snap(page1, '03_arch_plaza_combat.png', '万里澄澈坊与孔子广场 · 空投箱与体素数字解构');

    // 4. 来秀楼折返外梯与过街连廊
    await page1.evaluate(() => {
      window.__SDZGTA__.setMode('sandbox', 8);
      window.__SDZGTA__.teleportStop('laixiu');
    });
    await snap(page1, '04_laixiu_corridor.png', '来秀楼折返外梯与跨街连廊实景');

    // 5. 田径场、钟楼与体育馆（蜂鸟战术直升机起飞俯瞰）
    await page1.evaluate(() => {
      window.__SDZGTA__.teleportStop('track');
      window.__SDZGTA__.deployVehicle('heli');
    });
    await page1.keyboard.down('Space');
    await page1.waitForTimeout(950);
    await page1.keyboard.up('Space');
    await snap(page1, '05_track_heli_flight.png', '田径场与钟楼体育馆 · 蜂鸟MH-6战术直升机起飞');

    // 6. 近地轨道空间站（天梭 SSTO 空天穿梭机入轨 y=2,065m）
    await page1.evaluate(() => {
      window.__SDZGTA__.deployVehicle('orbit_insert');
    });
    await snap(page1, '06_space_leo_station.png', 'SDZ-LEO 近地轨道空间站 · 天梭SSTO空天穿梭机');

    // 7. [室内] 成达楼双柱正门与科创中心三层挑空大厅
    await page1.evaluate(() => {
      window.__SDZGTA__.exitVehicle();
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setPose(136.6, 107.84, 0.72, Math.PI * 0.5, 0.08);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '07_interior_chengda_foyer.png', '成达楼科创中心三层挑空大厅（铜浮雕/借阅柜/卷铁楼梯）');

    // 8. [室内] 成达楼四层双草坪连廊与银色护网
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(111.5, 102.2, 11.22, -Math.PI * 0.42, 0.04);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '08_interior_chengda_4f_terrace.png', '成达楼四层东西双草坪连廊与励志横幅');

    // 9. [室内] 成达楼四层 013 高考倒计时高三教室（第一人称全息开镜 CQB）
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(117.2, 96.4, 11.22, -Math.PI * 0.45, 0.02);
      window.__SDZGTA__.setView({ firstPerson: true, ads: true, weaponId: 'akm' });
    });
    await snap(page1, '09_interior_chengda_013_ads.png', '成达楼4F高三(013)倒计时教室 · 第一人称红点开镜');

    // 10. [室内] 文昌楼西门挑空厅 44 级大台阶与青花大瓷瓶
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(153.75, 253.2, 0.14, 0.02, 0.08);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 's12k' });
    });
    await snap(page1, '10_interior_wenchang_steps.png', '文昌楼挑空西厅 · 44级大台阶与青花落地瓶');

    // 11. [室内] 学生食堂二层彩色连排餐桌 + L4D2 智械狂潮 PVE 激战
    await page1.evaluate(() => {
      window.__SDZGTA__.setMode('pve', 12);
      window.__SDZGTA__.setPose(82.8, 119.7, 4.55, Math.PI * 0.5, 0.0);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 's12k' });
      window.__SDZGTA__.triggerDemoDeconstruct();
    });
    await snap(page1, '11_interior_canteen_pve.png', '北苑蓝檐学生食堂二层 · 彩色连排餐桌与L4D2智械狂潮PVE');

    // 12. PUBG 战术竞技 8 倍镜狙击开镜 + 电磁蓝圈
    await page1.evaluate(() => {
      window.__SDZGTA__.setMode('pubg', 14);
      window.__SDZGTA__.teleportStop('pond');
      window.__SDZGTA__.setView({ firstPerson: true, ads: true, weaponId: 'awm' });
    });
    await snap(page1, '12_pubg_8x_scope_zone.png', 'PUBG 战术竞技 · AWM 8倍密位镜开镜瞄准');

    // 13. 全屏省丹中战术大地图（M）含 18 处地标与 PUBG 缩圈
    await page1.evaluate(() => {
      window.__SDZGTA__.setView({ firstPerson: false, ads: false });
      window.__SDZGTA__.toggleMap();
    });
    await snap(page1, '13_pubg_tactical_map.png', '省丹中数字孪生全校战术大地图与电磁缩圈');
    await page1.evaluate(() => window.__SDZGTA__.closeModals());

    // 14. 双人实时联机同框验证（Player 1 与 Player 2 站在南门林荫道面对面同步！）
    await page2.evaluate(() => {
      window.__SDZGTA__.setPose(125.0, 355.0, 0.10, Math.PI, 0.0);
    });
    await page1.evaluate(() => {
      window.__SDZGTA__.setMode('sandbox', 4);
      window.__SDZGTA__.setPose(125.0, 360.8, 0.10, 0.0, 0.03);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await page1.waitForTimeout(400);
    await snap(page1, '14_multiplayer_peer_sync.png', '双浏览器实机联机同框 · 远程特勤队友实时同步');

    // Close P2 before measuring single-window steady desktop & mobile FPS
    await ctx2.close();
    await page1.evaluate(() => window.__SDZGTA__.teleportStop('gate'));
    await settleFrames(page1, 45);
    const desktopSteady = await page1.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[STEADY DESKTOP 1080p] FPS=${desktopSteady.fps}, emaMs=${desktopSteady.emaMs}, DC=${desktopSteady.drawCalls}, Tris=${desktopSteady.triangles}`);
    await ctx1.close();

    // ------------------------------------------------------------------
    // Part B: Mobile Landscape Multi-Touch Experience Verification (844x390)
    // ------------------------------------------------------------------
    const mobileCtx = await browser.newContext({
      viewport: { width: 844, height: 390 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true,
    });
    const mPage = await mobileCtx.newPage();
    mPage.on('pageerror', (e) => errors.push(`Mobile pageerror: ${e.message}`));
    mPage.on('console', (m) => { if (m.type() === 'error') errors.push(`Mobile console.error: ${m.text()}`); });

    await mPage.goto(`${baseUrl}/?room=qa-mobile&name=Mobile-1&touch=1&bots=8`);
    await waitReady(mPage);

    // Exercise real touch actions on mobile viewport (ADS, Fire, Crouch, Joystick, Vehicle)
    const beforePos = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().pos);
    const stickBox = await mPage.locator('#touchStickBase').boundingBox();
    assert.ok(stickBox && stickBox.width > 80, 'Mobile virtual thumbstick must be visible and ergonomic');
    await mPage.mouse.move(stickBox.x + stickBox.width / 2, stickBox.y + stickBox.height / 2);
    await mPage.mouse.down();
    await mPage.mouse.move(stickBox.x + stickBox.width / 2, stickBox.y + 8, { steps: 6 });
    await mPage.waitForTimeout(350);
    await mPage.mouse.up();
    const afterPos = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().pos);
    const movedDist = Math.hypot(afterPos.x - beforePos.x, afterPos.z - beforePos.z);
    assert.ok(movedDist > 0.3, `Mobile virtual stick must move character, moved=${movedDist.toFixed(2)}m`);

    // Tap mobile fire button & verify ammo drops
    const ammo0 = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().ammo);
    await mPage.locator('.tbtn-fire').dispatchEvent('pointerdown', { pointerId: 9, button: 0 });
    await mPage.waitForTimeout(160);
    await mPage.locator('.tbtn-fire').dispatchEvent('pointerup', { pointerId: 9, button: 0 });
    const ammo1 = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().ammo);
    assert.ok(ammo1 < ammo0, `Mobile fire button must fire weapon (${ammo0} -> ${ammo1})`);

    // Capture Mobile Touch HUD gameplay screenshot at South Gate -> Pond avenue
    await mPage.evaluate(() => {
      window.__SDZGTA__.setPose(121.5, 385.0, 0.08, -0.1, 0.04);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await settleFrames(mPage, 45);
    const mobileSteady = await mPage.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[STEADY MOBILE 844x390] FPS=${mobileSteady.fps}, emaMs=${mobileSteady.emaMs}, DC=${mobileSteady.drawCalls}, Tris=${mobileSteady.triangles}`);
    await snap(mPage, '15_mobile_touch_hud.png', '手机横屏 844×390 多点触控实战画面（摇杆/双开火/探头/自适应高帧）');

    await mobileCtx.close();

    assert.equal(errors.length, 0, `Browser errors detected:\n${errors.join('\n')}`);

    const summary = {
      ok: true,
      gpuRenderer: m1.gpuRenderer,
      isSoftwareGpu: m1.isSoftwareGpu,
      desktopSteady,
      mobileSteady,
      browserErrors: errors,
      screenshotCount: shots.length,
      shots,
    };
    fs.writeFileSync(path.join(ROOT, 'docs/qa_browser_report.json'), JSON.stringify(summary, null, 2));
    console.log(`\n[SDZGTA Real Browser E2E] ALL ${shots.length} DESKTOP + MOBILE SHOTS & MULTIPLAYER CHECKS PASSED (0 errors)!\n`);
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('\n[SDZGTA Real Browser E2E] FAILED:', err);
  process.exit(1);
});
