/**
 * SDZGTA V2.2 Blender 4.3.2 骨骼学生人物 (sdz_student.glb) & CS:GO 第一人称持枪实机 GPU 视觉校验脚本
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
  await page.waitForTimeout(240);
}

async function run() {
  assert.ok(CHROME_PATH, 'Chrome or Edge executable not found');
  fs.mkdirSync(SHOT_DIR, { recursive: true });

  const srv = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
  const { port } = await srv.listen();
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`\n=== SDZGTA V2.2 Blender Student & CS:GO 1P Real-GPU Visual QA (${baseUrl}) ===`);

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
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`console.error: ${m.text()}`); });

    await page.goto(`${baseUrl}/?room=qa-v22&name=SDZ-013&mode=hazard&bots=10`);
    await page.waitForFunction(() => Boolean(window.__SDZGTA__?.ready), null, { timeout: 60000 });
    await page.evaluate(() => window.__SDZGTA__.waitInteriors());
    await settleFrames(page, 28);

    const m0 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[GPU] ${m0.gpuRenderer}`);
    console.log(`[METRICS] v${m0.version} | op=${m0.operatorId} | playerSkinned=${m0.playerSkinned} | botsSkinned=${m0.botsSkinned} | FPS=${m0.fps} | DC=${m0.drawCalls} | Tris=${m0.triangles}`);
    assert.equal(m0.operatorId, 'student', 'Default operator must be student');
    assert.equal(m0.playerSkinned, true, 'Player avatar must be upgraded to Blender SkinnedMesh');
    assert.ok(m0.botsSkinned >= 1, 'Bots must also mount Blender SkinnedMesh');

    async function snap(filename, desc) {
      await page.evaluate(() => { const n = document.getElementById('noticeToast'); if (n) n.hidden = true; });
      await settleFrames(page, 24);
      const met = await page.evaluate(() => window.__SDZGTA__.getMetrics());
      const out = path.join(SHOT_DIR, filename);
      await page.screenshot({ path: out, type: 'png' });
      console.log(`  [SHOT] ${filename} | ${desc} | ${met.fps} FPS | ${met.drawCalls} DC`);
    }

    // 1. Default 1P CS:GO View (striped school jacket sleeves + 16:40 watch + QBZ-191 + dynamic crosshair)
    await page.evaluate(() => {
      window.__SDZGTA__.closeModals();
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, -0.18, 0.02);
      window.__SDZGTA__.setView({ firstPerson: true, orbitYaw: 0, camDist: 0, crouch: false, weaponId: 'qbz191' });
    });
    await snap('v22_1p_csgo_uniform_hands.png', '1P CS:GO 校服双杠袖口+16:40手表+QBZ-191');

    // 2. 3P Sunlit Front-3/4 Close-Up of Blender Student holding QBZ-191
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, 1.35, 0.0);
      window.__SDZGTA__.setView({ firstPerson: false, orbitYaw: 2.75, camDist: 1.78, crouch: false, weaponId: 'qbz191' });
    });
    await snap('v22_3p_student_front34.png', '3P Blender写实校服眼镜男学生正面3/4持枪特写');

    // 3. 3P Side-3/4 Crouch Pose (verify 2-handed rifle grip & grounded sneakers)
    await page.evaluate(() => {
      window.__SDZGTA__.setView({ firstPerson: false, orbitYaw: 1.85, camDist: 2.05, crouch: true, weaponId: 'qbz191' });
    });
    await page.waitForTimeout(350);
    await snap('v22_3p_student_side_crouch.png', '3P Blender学生侧面3/4下蹲持枪与鞋底贴地');

    // 4. 3P Over-Shoulder Combat View (normal V-toggle playability check)
    await page.evaluate(() => {
      window.__SDZGTA__.setPose(118.2, 396.5, 0.08, -0.18, 0.04);
      window.__SDZGTA__.setView({ firstPerson: false, orbitYaw: 0, camDist: 0, crouch: false, weaponId: 'qbz191' });
    });
    await snap('v22_3p_student_back_combat.png', '3P 常规越肩视角战斗形态');

    assert.equal(errors.length, 0, `Browser runtime errors detected:\n${errors.join('\n')}`);
    console.log('\n[SDZGTA V2.2 Visual QA] ALL 4 REAL-GPU SHOTS CAPTURED WITH 0 ERRORS!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V2.2 Visual QA] FAILED:', err);
  process.exit(1);
});
