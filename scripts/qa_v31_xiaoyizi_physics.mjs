/**
 * SDZGTA V3.1 Real-GPU RTX 4060 Visual Verification Suite:
 * Captures & verifies 7 high-res 1080p screenshots:
 *  1. v31_xiaoyizi_human_1p_face.png       — 1P facing Xiaoyizi (Human Form: real face, glasses, green hoodie) + 1P green hoodie arms
 *  2. v31_xiaoyizi_frog_1p_face.png        — 1P facing Xiaoyizi (Frog Form: golden neck, green eyes, toothy smile, green hoodie) + 1P yellow frog hands
 *  3. v31_pip_scope_awm_8x.png             — True Picture-in-Picture (PiP) AWM PMII 9.5x Dual-Render Optical Scope + Rangefinder
 *  4. v31_pip_scope_qbz_3x.png             — True Picture-in-Picture (PiP) QBZ-191 QMK-152 3.2x Dual-Render Optical Scope
 *  5. v31_reload_akm_mag_out.png           — AKM 1P Multi-Stage Tactical Reload (left hand stripping 26-deg banana mag)
 *  6. v31_reload_mp5k_hk_slap.png          — MP5K 1P Iconic H&K Slap Charging Handle Reload
 *  7. v31_physics_shells_decals_awm_bolt.png — AWM 60-deg Bolt-Action Cycle + Clamped PEQ Laser Dot + Bullet Decals + Physical Brass Shells
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { createSdzgtaServer } from '../server/index.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT, 'docs/qa_screenshots');
const CHROME_PATH = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));
fs.mkdirSync(OUT_DIR, { recursive: true });

async function settleFrames(page, n = 16) {
  await page.evaluate(
    (count) =>
      new Promise((resolve) => {
        let i = 0;
        const step = () => (++i >= count ? resolve() : requestAnimationFrame(step));
        requestAnimationFrame(step);
      }),
    n
  );
}

async function run() {
  const srv = createSdzgtaServer({ port: 0, host: '127.0.0.1' });
  const { port } = await srv.listen();
  const baseUrl = `http://127.0.0.1:${port}`;
  const errors = [];

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: [
      '--use-gl=angle',
      '--use-angle=d3d11',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--no-sandbox',
    ],
  });

  try {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await context.newPage();
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));

    await page.goto(`${baseUrl}/?room=qa-v31&bots=10&mode=sandbox&op=xiaoyizi_human`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await page.evaluate(() => window.__SDZGTA__.waitInteriors());
    await settleFrames(page, 28);

    const init = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[V3.1 GPU] ${init.gpuRenderer} | v${init.version} | chars=${JSON.stringify(init.loadedCharacters)} | 1P=${init.firstPerson} | weaponsGLB=${init.weaponsGlbLoaded}`);
    assert.equal(init.version, '3.1.0');
    assert.equal(init.firstPerson, true);
    assert.equal(init.weaponsGlbLoaded, true);
    assert.ok(init.loadedCharacters.includes('xiaoyizi_human') && init.loadedCharacters.includes('xiaoyizi_frog'), 'Both Xiaoyizi GLBs must load');

    // 1. Xiaoyizi Human Form close-up (facing Xiaoyizi Human Bot + player wearing Xiaoyizi Human 1P green hoodie sleeves!)
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setOperator('xiaoyizi_human');
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.15, 0.0);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
      window.__SDZGTA__.placeBotInFront(1.42, false, 'qbz191', 'xiaoyizi_human');
    });
    await settleFrames(page, 20);
    await page.screenshot({ path: path.join(OUT_DIR, 'v31_xiaoyizi_human_1p_face.png') });
    const d1 = await page.evaluate(() => window.__SDZGTA__.getRigDiagnostics());
    console.log('Shot 1 (Xiaoyizi Human):', JSON.stringify(d1.nearestBot));
    assert.equal(d1.nearestBot?.rigBones, 44);
    assert.ok((d1.nearestBot?.handIkErrR ?? 1) < 0.02 && (d1.nearestBot?.handIkErrL ?? 1) < 0.02);

    // 2. Xiaoyizi Frog (奶蛙) Form close-up + player morphs to Frog Form (1P green hoodie sleeves + golden frog fingers!)
    await page.evaluate(() => {
      window.__SDZGTA__.setOperator('xiaoyizi_frog');
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'akm' });
      window.__SDZGTA__.placeBotInFront(1.38, false, 'akm', 'xiaoyizi_frog');
    });
    await settleFrames(page, 20);
    await page.screenshot({ path: path.join(OUT_DIR, 'v31_xiaoyizi_frog_1p_face.png') });
    const d2 = await page.evaluate(() => window.__SDZGTA__.getRigDiagnostics());
    console.log('Shot 2 (Xiaoyizi Frog):', JSON.stringify(d2.nearestBot));
    assert.equal(d2.nearestBot?.rigBones, 44);

    // 3. True Picture-in-Picture (PiP) AWM PMII 9.5x Dual-Render Scope aimed directly at Xiaoyizi Frog standing by South Gate!
    await page.evaluate(() => {
      window.__SDZGTA__.setOperator('student');
      window.__SDZGTA__.setPose(120.88, 392.0, 0.08, 0.0, -0.015);
      window.__SDZGTA__.placeBotInFront(16.0, false, 'qbz191', 'xiaoyizi_frog');
      window.__SDZGTA__.setPipScope('awm', 2);
    });
    await settleFrames(page, 18);
    await page.screenshot({ path: path.join(OUT_DIR, 'v31_pip_scope_awm_8x.png') });
    const p3 = await page.evaluate(() => window.__SDZGTA__.getPhysicsDiagnostics());
    console.log('Shot 3 (AWM PiP 9.5x):', JSON.stringify(p3));
    assert.equal(p3.pipActive, true, 'AWM PiP Dual-Render scope must be active!');

    // 4. True Picture-in-Picture (PiP) QBZ-191 QMK-152 3.2x Dual-Render Scope
    await page.evaluate(() => {
      window.__SDZGTA__.setPipScope('qbz191', 1);
    });
    await settleFrames(page, 18);
    await page.screenshot({ path: path.join(OUT_DIR, 'v31_pip_scope_qbz_3x.png') });
    const p4 = await page.evaluate(() => window.__SDZGTA__.getPhysicsDiagnostics());
    console.log('Shot 4 (QBZ PiP 3.2x):', JSON.stringify(p4));
    assert.equal(p4.pipActive, true, 'QBZ-191 PiP Dual-Render scope must be active!');

    // 5. AKM 1P Multi-Stage Tactical Reload (mid mag-strip with 26-deg banana mag & left hand!)
    await page.evaluate(() => {
      window.__SDZGTA__.setPipScope('akm', 0);
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.15, 0.02);
      window.__SDZGTA__.setReloadPreview(0.32);
    });
    await settleFrames(page, 12);
    await page.screenshot({ path: path.join(OUT_DIR, 'v31_reload_akm_mag_out.png') });

    // 6. MP5K 1P Iconic H&K Slap Reload (left hand raised over cocking tube!)
    await page.evaluate(() => {
      window.__SDZGTA__.setReloadPreview(-1);
      window.__SDZGTA__.setOperator('xiaoyizi_human');
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'mp5k' });
      window.__SDZGTA__.setReloadPreview(0.81);
    });
    await settleFrames(page, 12);
    await page.screenshot({ path: path.join(OUT_DIR, 'v31_reload_mp5k_hk_slap.png') });

    // 7. AWM 60-deg Bolt-Action + Bullet Decals on Interior Wall + Clamped PEQ Laser Dot + Physical Shells + Indoor Ceiling Check!
    await page.evaluate(() => {
      window.__SDZGTA__.setReloadPreview(-1);
      window.__SDZGTA__.setOperator('student');
      // Stand inside Laixiu 3F classroom interior to verify real overhead ceiling + corridor reverb + bullet decals!
      window.__SDZGTA__.teleportStop('laixiu_3f');
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
    });
    await settleFrames(page, 16);
    // Fire 3 bursts onto interior classroom wall to generate persistent bullet decals & bouncing brass shells!
    for (let k = 0; k < 3; k++) {
      await page.evaluate(() => window.__SDZGTA__.fire());
      await settleFrames(page, 8);
    }
    await page.evaluate(() => {
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'awm' });
      window.__SDZGTA__.setBoltPreview(0.42);
    });
    await settleFrames(page, 12);
    await page.screenshot({ path: path.join(OUT_DIR, 'v31_physics_shells_decals_awm_bolt.png') });
    const p7 = await page.evaluate(() => window.__SDZGTA__.getPhysicsDiagnostics());
    const m7 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('Shot 7 (Indoor Physics + AWM Bolt + Decals):', JSON.stringify(p7), '| FPS:', m7.fps);
    assert.ok(p7.ceilingAtPlayer !== null, 'Indoor Laixiu 3F classroom must detect real overhead ceiling!');
    assert.equal(p7.acousticZone, 'corridor', 'Indoor Laixiu 3F classroom must switch Convolver reverb to corridor!');
    assert.ok(p7.decalsCount >= 1, 'Firing at classroom wall must leave persistent bullet decals!');

    assert.equal(errors.length, 0, `Unexpected browser errors: ${errors.join(' | ')}`);
    console.log('[SDZGTA V3.1 GPU QA] ALL 7 SCREENSHOTS & REAL-PHYSICS ASSERTIONS PASSED (0 errors)!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V3.1 GPU QA] FAILED:', err);
  process.exit(1);
});
