/**
 * SDZGTA V8.0 Real-GPU RTX 4060 Visual & Physics QA Capture Script:
 * Verifies & screenshots all 5 V8.0 deliverables at 1920x1080:
 *   1. v80_bijiashan_water_climb_fixed.png  — Yan Pond water-to-shore climb-out & Bijiashan zero-clip hillside
 *   2. v80_wanshan_pagoda_and_grand_canal.png — 46.7m Ming Wanshan Pagoda + 58m Grand Canal + Wanshan Bridge
 *   3. v80_wanshan_7f_sniper_view.png       — 7F Pagoda octagonal sniper gallery overlooking Grand Canal & Wanshan Bridge
 *   4. v80_danyang_station_and_glasses_city.png — Danyang Station steel wave canopy + CRH EMU train & Glasses City
 *   5. v80_xiaodongmen_and_danyang_map.png  — 3-tier Danyang City 8km² editorial tactical map overlay + Xiaodongmen Kaitai Bridge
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
      '--autoplay-policy=no-user-gesture-required',
      '--no-sandbox',
    ],
  });

  try {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await context.newPage();
    await page.addInitScript(() => { window.__SDZGTA_FORCE_ACTIVE__ = true; });
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));

    await page.goto(`${baseUrl}/?room=qa-v80&bots=10&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 20);

    const summary = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary());
    console.log('[V8.0 DANYANG SUMMARY]', JSON.stringify(summary));
    assert.equal(summary.heroesLoaded, true, 'danyang_phase1_heroes.glb must be loaded');
    assert.ok(summary.chunks >= 16 && summary.districtBuildings >= 180, '256m Danyang city chunks must be active');
    assert.equal(summary.stopsTotal, 40, 'Must expose all 40 tactical stops');

    // 1. Live Water-to-Shore Climb-Out & Bijiashan Zero-Clip Verification
    const climbRes = await page.evaluate(async () => {
      const raf = () => new Promise((r) => requestAnimationFrame(r));
      // Drop player into Yan Pond near east shore stone bank, verify swimming, then trigger Space shore climb!
      window.__SDZGTA__.setWorldPose(-28.0, -2.35, 52.0, -Math.PI * 0.5, 0.04);
      for (let i = 0; i < 6; i++) await raf();
      const beforeClimb = window.__SDZGTA__.getUnderwaterState();
      const climbed = window.__SDZGTA__.tryStartWaterClimb(1, 0);
      for (let i = 0; i < 36; i++) await raf();
      const afterClimb = window.__SDZGTA__.getMetrics();
      const afterWater = window.__SDZGTA__.getUnderwaterState();
      // Also frame Bijiashan & Yan Pond clearly from bank!
      window.__SDZGTA__.setLook(Math.PI * 0.52, -0.06);
      for (let i = 0; i < 12; i++) await raf();
      return { beforeClimb, climbed, afterY: afterClimb.pos.y, afterWater, area: afterClimb.area };
    });
    console.log('[V8.0 WATER CLIMB]', JSON.stringify(climbRes));
    assert.equal(climbRes.climbed?.ok, true, 'Live Yan Pond water-to-shore climb-out must succeed');
    assert.ok(climbRes.afterY > -0.8, `Player must stand cleanly on dry shore after climb-out (got y=${climbRes.afterY})`);
    assert.equal(climbRes.afterWater.swimming, false, 'Player must exit swimming state onto dry shore');
    await page.screenshot({ path: path.join(OUT_DIR, 'v80_bijiashan_water_climb_fixed.png') });

    // 2. Wanshan Pagoda (46.7m) + 58m Grand Canal + Wanshan Park Vista (framed from Wanshan Bridge deck looking SW!)
    await page.evaluate(async () => {
      window.__SDZGTA__.setWorldPose(1792.0, 6.8, -54.5, 2.28, 0.09);
    });
    await settleFrames(page, 22);
    const wanshanVista = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.0 WANSHAN VISTA]', JSON.stringify({ area: wanshanVista.area, fps: wanshanVista.fps, dc: wanshanVista.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v80_wanshan_pagoda_and_grand_canal.png') });

    // 3. Wanshan Pagoda 7F (+31.75m) Sniper Overlook over Grand Canal & Wanshan Bridge
    await page.evaluate(async () => {
      window.__SDZGTA__.setView({ weaponId: 'awm', ads: false });
      window.__SDZGTA__.setWorldPose(1661.59, 31.80, 71.4, -0.78, -0.15);
    });
    await settleFrames(page, 22);
    const top7f = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.0 WANSHAN 7F]', JSON.stringify({ area: top7f.area, y: top7f.pos.y, fps: top7f.fps, dc: top7f.drawCalls }));
    assert.ok(top7f.area.includes('万善塔 7F'), `Expected 万善塔 7F area name, got ${top7f.area}`);
    await page.screenshot({ path: path.join(OUT_DIR, 'v80_wanshan_7f_sniper_view.png') });

    // 4. Danyang Station Steel Wave Canopy + CRH Train + China Danyang International Glasses City
    await page.evaluate(async () => {
      window.__SDZGTA__.setView({ weaponId: 'qbz191', ads: false });
      window.__SDZGTA__.setWorldPose(1122.0, 4.5, -1298.0, 0.56, 0.08);
    });
    await settleFrames(page, 22);
    const stationMetrics = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.0 DANYANG STATION]', JSON.stringify({ area: stationMetrics.area, fps: stationMetrics.fps, dc: stationMetrics.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v80_danyang_station_and_glasses_city.png') });

    // 5. Xiaodongmen Kaitai Ancient Bridge + Open 3-Tier Danyang City 8km² Map Dossier
    await page.evaluate(async () => {
      window.__SDZGTA__.setWorldPose(528.69, 0.2, 118.0, Math.PI, 0.02);
    });
    await settleFrames(page, 18);
    await page.evaluate(() => window.__SDZGTA__.toggleModal('mapModal'));
    await settleFrames(page, 12);
    await page.screenshot({ path: path.join(OUT_DIR, 'v80_xiaodongmen_and_danyang_map.png') });

    assert.equal(errors.length, 0, `Unexpected browser errors during V8.0 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V8.0 VISUAL QA] All 5 1080p V8.0 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V8.0 VISUAL QA] FAILED:', err);
  process.exit(1);
});
