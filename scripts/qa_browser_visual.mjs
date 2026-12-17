/**
 * SDZGTA V2.0 RTX 4060 实机浏览器（桌面 1080p 双人联机 + 手机横屏 844×390）20 镜头视觉审计与压测脚本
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
  await page.waitForFunction(() => Boolean(window.__SDZGTA__?.ready), null, { timeout: 60000 });
  await page.evaluate(() => window.__SDZGTA__.waitInteriors());
  await page.waitForTimeout(900);
}

async function settleFrames(page, frames = 16) {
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
  // Clear old V1 PNGs so docs/qa_screenshots only has clean V2.0 shots
  for (const f of fs.readdirSync(SHOT_DIR)) {
    if (f.endsWith('.png')) fs.unlinkSync(path.join(SHOT_DIR, f));
  }

  const srv = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
  const { port } = await srv.listen();
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`\n=== SDZGTA V2.0 RTX 4060 Real Browser 20-Shot Visual & Multiplayer E2E (${baseUrl}) ===`);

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
      page1.goto(`${baseUrl}/?room=qa-v2&name=Watcher-01&op=watcher&mode=hazard&bots=10`),
      page2.goto(`${baseUrl}/?room=qa-v2&name=CRT-Broadcast&op=crt&mode=hazard&bots=0`),
    ]);
    await Promise.all([waitReady(page1), waitReady(page2)]);
    await Promise.all([
      page1.waitForFunction(() => window.__SDZGTA__?.getMetrics?.().peersConnected >= 1, null, { timeout: 8000 }),
      page2.waitForFunction(() => window.__SDZGTA__?.getMetrics?.().peersConnected >= 1, null, { timeout: 8000 }),
    ]);

    const m1 = await page1.evaluate(() => window.__SDZGTA__.getMetrics());
    const m2 = await page2.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[GPU] ${m1.gpuRenderer}`);
    console.log(`[METRICS P1] v${m1.version} | FPS=${m1.fps} | DC=${m1.drawCalls} | Tris=${m1.triangles} | Sectors=${m1.sectorsLoaded}/3 | OuterBldgs=${m1.outerBuildings} | Peers=${m1.peersConnected}`);
    assert.equal(m1.interiorsLoaded, true, 'All 3 V5 interior sectors must load');
    assert.equal(m1.sectorsLoaded, 3, 'Expected all 3 V5 sectors loaded');
    assert.ok(m1.wsConnected && m2.wsConnected, 'Both browser clients must connect to WebSocket');
    assert.ok(m1.peersConnected >= 1 && m2.peersConnected >= 1, 'Live multiplayer peers must see each other');

    async function snap(page, filename, desc, keepToast = false) {
      if (!keepToast) {
        await page.evaluate(() => { const n = document.getElementById('noticeToast'); if (n) n.hidden = true; });
      }
      await settleFrames(page, 24);
      const met = await page.evaluate(() => window.__SDZGTA__.getMetrics());
      const out = path.join(SHOT_DIR, filename);
      await page.screenshot({ path: out, type: 'png' });
      shots.push({ filename, desc, fps: met.fps, drawCalls: met.drawCalls, triangles: met.triangles, area: met.area, mode: met.mode });
      console.log(`  [SHOT] ${filename} | ${met.area} | ${met.fps} FPS | ${met.drawCalls} DC`);
    }

    // 01. 南门 · 梦核 16:40 晚晴 + 声纹罗盘 + 部位完整度小人
    await page1.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, -0.18, 0.05);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '01_south_gate_dream1640.png', '新民西路南门 · 梦核16:40阈限晚晴与三角洲HUD');

    // 02. [1.4km外环] 新民西路「省丹中站 · 16:40」梦核公交候车亭与外环街道
    await page1.evaluate(() => {
      window.__SDZGTA__.setWorldPose(-11.5, -0.52, 220.5, Math.PI + 0.25, 0.05);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '02_outer_xinmin_bus1640.png', '1.4km外环 · 新民西路「省丹中站 · 16:40」梦核公交亭');

    // 03. [1.4km外环] 练湖开阔水面高速快艇 + 湿地亲水木栈道码头（面向码头与校园天际线）
    await page1.evaluate(() => {
      window.__SDZGTA__.deployVehicle('boat_lake');
    });
    await page1.keyboard.down('KeyD');
    await page1.waitForTimeout(750);
    await page1.keyboard.up('KeyD');
    await page1.keyboard.down('KeyW');
    await page1.waitForTimeout(350);
    await page1.keyboard.up('KeyW');
    await snap(page1, '03_outer_lian_lake_boat.png', '1.4km外环 · 练湖开阔水域高速快艇与亲水码头');

    // 04. [1.4km外环] 东环高架战术停机坪直升机俯瞰 1.4km 全图
    await page1.evaluate(() => {
      window.__SDZGTA__.exitVehicle();
      window.__SDZGTA__.teleportStop('outer_helipad');
      window.__SDZGTA__.deployVehicle('heli');
    });
    await page1.keyboard.down('Space');
    await page1.waitForTimeout(750);
    await page1.keyboard.up('Space');
    await snap(page1, '04_outer_freight_helipad.png', '1.4km外环 · 东环高架战术停机坪直升机俯瞰');

    // 05. 校内砚池实时水面反射 + 环青桥碑刻 + 笔架山读书长廊
    await page1.evaluate(() => {
      window.__SDZGTA__.exitVehicle();
      window.__SDZGTA__.teleportStop('pond');
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '05_yan_pond_bridges.png', '校内砚池双桥 · 实时反射与笔架山读书长廊');

    // 06. 孔子像广场 · 论语景墙与万里澄澈坊
    await page1.evaluate(() => {
      window.__SDZGTA__.teleportStop('confucius');
    });
    await snap(page1, '06_confucius_lunyu_plaza.png', '孔子广场 · 论语景墙围链与万里澄澈坊');

    // 07. [全图新增] 大成楼小方砖端塔、十一柱回廊与红线广场
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(71.8, 197.2, 0.16, 0.92, 0.14);
    });
    await snap(page1, '07_dacheng_courtyard.png', '大成楼 · 小方砖端塔、十一柱内庭回廊与红线广场');

    // 08. [全图新增] 英文弧厅艺术展廊与音美教学翼立面
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(187.5, 322.0, 0.16, 0.35, 0.08);
    });
    await snap(page1, '08_library_arts_curve.png', '英文弧厅与音美教学翼艺术展廊');

    // 09. [全图新增室内] 东区体育馆二层主比赛场（枫木地板/毕业典礼红幕木台/8排分色看台/悬臂篮架/菱形吊顶）
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(267.5, 148.5, 5.75, -2.18, 0.06);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '09_interior_gym_stage.png', '体育馆2F主场 · 枫木地板、毕业典礼木台与分色看台');

    // 10. [全图新增室内] 体育馆一层乒乓球活动室（6张蓝球台/高窗/折帘）
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(270.0, 157.5, 0.22, -2.35, -0.06);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'mp5k' });
    });
    await snap(page1, '10_interior_gym_pingpong.png', '体育馆1F · 乒乓球活动室蓝胶地与折叠球台');

    // 11. [全图新增室内] 来秀楼三层高中教室与南廊
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(116.0, 213.6, 7.98, -1.52, -0.02);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'akm' });
    });
    await snap(page1, '11_interior_laixiu_3f.png', '来秀楼3F · 高中教室连排课桌椅与四联黑板');

    // 12. [室内] 成达楼科创中心三层挑空大厅与卷铁双梯
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(136.6, 107.84, 0.72, Math.PI * 0.5, 0.08);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
    });
    await snap(page1, '12_interior_chengda_foyer.png', '成达楼科创中心挑空大厅与卷铁双梯');

    // 13. [室内] 成达楼四层双草坪与 013 高考倒计时教室
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(117.2, 96.4, 11.22, -Math.PI * 0.45, 0.02);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'awm' });
    });
    await snap(page1, '13_interior_chengda_013.png', '成达楼4F · 高三(013)高考倒计时教室与万里澄澈AWM');

    // 14. [室内] 文昌楼挑空西厅 44 级大台阶与青花大瓷瓶
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(153.75, 253.2, 0.14, 0.02, 0.08);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 's12k' });
    });
    await snap(page1, '14_interior_wenchang_steps.png', '文昌楼挑空西厅 · 44级大台阶与青花落地瓶');

    // 15. [写实梦核枪械检视 I] 第一人称手套 + 校服袖口 + OLED 弹药屏 + 半透明黄铜弹匣 + 013 IC卡挂饰
    await page1.evaluate(() => {
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, -0.18, 0.05);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
      window.__SDZGTA__.triggerInspect();
    });
    await settleFrames(page1, 32);
    await snap(page1, '15_dreamcore_weapon_inspect.png', '1P武器检视(I) · 写实梦核QBZ-191与战术手套/OLED/013吊牌');

    // 16. [写实梦核干员双人联机特写] Alpha-1 (青花医疗机干员) 近距离面对面直视 Alpha-2 (复古米白 CRT 梦核之眼干员!)
    await page2.evaluate(() => {
      window.__SDZGTA__.setOperator('crt');
      window.__SDZGTA__.setPose(125.0, 355.0, 0.10, Math.PI, 0.0);
    });
    await page1.evaluate(() => {
      window.__SDZGTA__.setOperator('porcelain');
      window.__SDZGTA__.setPose(125.2, 357.5, 0.10, 0.05, 0.02);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'awm' });
    });
    await page1.waitForTimeout(650);
    await snap(page1, '16_dreamcore_operators_mp.png', '双机实时联机同框 · 复古CRT显示器头干员 × 青花瓷医疗无人机干员');

    // 17. [三角洲烽火地带] 开启 X 键声呐脉冲扫描波 + 打开梦核物资箱格检抽屉
    await page1.evaluate(() => {
      window.__SDZGTA__.setOperator('watcher');
      window.__SDZGTA__.setMode('hazard', 10);
      window.__SDZGTA__.teleportStop('arch');
      window.__SDZGTA__.triggerSkill();
      window.__SDZGTA__.openNearestLoot();
    });
    await settleFrames(page1, 14);
    await snap(page1, '17_delta_sonar_loot.png', '三角洲烽火地带 · X键声呐扫描波与梦核物资箱格检UI', true);
    await page1.evaluate(() => window.__SDZGTA__.takeAllLoot());

    // 18. [三角洲全面战场] havoc 五区征服 + 3D 占点光圈 + 顶部 A-E 兵力条 + 梦核考卷体素解构特效
    await page1.evaluate(() => {
      window.__SDZGTA__.setMode('havoc', 16);
      window.__SDZGTA__.teleportStop('gate');
      window.__SDZGTA__.triggerDemoDeconstruct();
    });
    await snap(page1, '18_delta_havoc_conquest.png', '三角洲全面战场 · A-E五区占点征服与梦核考卷体素解构');

    // 19. [1.4km 全图战术大地图 M] 含核心校园正射图 + 练湖 + 外环路网 + 28处部署点 + A-E战区
    await page1.evaluate(() => {
      window.__SDZGTA__.toggleMap('full');
    });
    await snap(page1, '19_fullmap_1400m_radar.png', '1.4km全图数字孪生战术总图（28部署点/练湖/A-E战区）');
    await page1.evaluate(() => window.__SDZGTA__.closeModals());

    // Close P2 before measuring steady desktop 1080p FPS
    await ctx2.close();
    await page1.evaluate(() => {
      window.__SDZGTA__.setMode('hazard', 12);
      window.__SDZGTA__.teleportStop('gate');
    });
    await settleFrames(page1, 60);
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

    await mPage.goto(`${baseUrl}/?room=qa-mobile&name=Mobile-Op&touch=1&mode=hazard&bots=8`);
    await waitReady(mPage);

    const beforePos = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().pos);
    const stickBox = await mPage.locator('#touchStickBase').boundingBox();
    assert.ok(stickBox && stickBox.width > 80, 'Mobile virtual thumbstick must be visible');
    await mPage.mouse.move(stickBox.x + stickBox.width / 2, stickBox.y + stickBox.height / 2);
    await mPage.mouse.down();
    await mPage.mouse.move(stickBox.x + stickBox.width / 2, stickBox.y + 8, { steps: 6 });
    await mPage.waitForTimeout(350);
    await mPage.mouse.up();
    const afterPos = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().pos);
    assert.ok(Math.hypot(afterPos.x - beforePos.x, afterPos.z - beforePos.z) > 0.3, 'Mobile stick must move character');

    const ammo0 = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().ammo);
    await mPage.locator('.tbtn-fire').dispatchEvent('pointerdown', { pointerId: 9, button: 0 });
    await mPage.waitForTimeout(160);
    await mPage.locator('.tbtn-fire').dispatchEvent('pointerup', { pointerId: 9, button: 0 });
    const ammo1 = await mPage.evaluate(() => window.__SDZGTA__.getMetrics().ammo);
    assert.ok(ammo1 < ammo0, `Mobile fire button must fire (${ammo0} -> ${ammo1})`);

    await mPage.evaluate(() => {
      window.__SDZGTA__.setPose(121.5, 385.0, 0.08, -0.1, 0.04);
      window.__SDZGTA__.setView({ firstPerson: false, ads: false, weaponId: 'qbz191' });
    });
    await settleFrames(mPage, 45);
    const mobileSteady = await mPage.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[STEADY MOBILE 844x390] FPS=${mobileSteady.fps}, emaMs=${mobileSteady.emaMs}, DC=${mobileSteady.drawCalls}, Tris=${mobileSteady.triangles}`);
    await snap(mPage, '20_mobile_touch_delta.png', '手机横屏 844×390 三角洲梦核多点触控实战画面（技能X/检视I/罗盘/部位小人）');

    await mobileCtx.close();

    assert.equal(errors.length, 0, `Browser errors detected:\n${errors.join('\n')}`);

    const summary = {
      ok: true,
      version: '2.0.0',
      gpuRenderer: m1.gpuRenderer,
      isSoftwareGpu: m1.isSoftwareGpu,
      desktopSteady,
      mobileSteady,
      browserErrors: errors,
      screenshotCount: shots.length,
      shots,
    };
    fs.writeFileSync(path.join(ROOT, 'docs/qa_browser_report.json'), JSON.stringify(summary, null, 2));
    console.log(`\n[SDZGTA V2.0 Real Browser E2E] ALL ${shots.length} DESKTOP + MOBILE SHOTS & MULTIPLAYER CHECKS PASSED (0 errors)!\n`);
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('\n[SDZGTA V2.0 Real Browser E2E] FAILED:', err);
  process.exit(1);
});
