/**
 * SDZGTA V8.6 Real-GPU RTX 4060 Living Granular Danyang City Visual QA Suite:
 * Captures 4 crisp 1920x1080 screenshots verifying all V8.6 living-city upgrades:
 *   1. v86_2story_shop_balcony_and_live_traffic.png — View from 2F cantilevered street-overlook sniper balcony
 *      of a walk-in corner shop overlooking Xinmin Rd × Dangui Rd live moving Danyang cars/taxis/buses,
 *      synchronized red/green traffic gantry, striped shop awnings & sidewalk micro-furniture!
 *   2. v86_danyang_night_2130_golden_eagle_lit.png — Dynamic 21:30 night lighting illuminating Golden Eagle
 *      96m/80m Twin Towers corner light strips, cyan 68m Cloud Skybridge, double-arm streetlamps, shop signs & traffic headlights!
 *   3. v86_qiliang_qilin_close_and_station_dual_crh.png — Close-up Sacred Way view of upgraded 3-tier winged
 *      Southern Dynasties Unicorn Qilin & Tianlu stone beasts + travertine-pilaster bronze-plaque Danyang Museum!
 *   4. v86_canal_cruising_barges_and_night_pagoda.png — 21:30 glowing 7-tier warm-lantern Wanshan Pagoda,
 *      lit Wanshan Bridge arch + cruising 32m Grand Canal cargo barges gliding on the canal!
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

async function settleFrames(page, n = 24) {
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

    await page.goto(`${baseUrl}/?room=qa-v86&bots=10&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 20);

    const summary = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary());
    console.log('[V8.6 DANYANG SUMMARY]', JSON.stringify(summary));
    assert.equal(summary.heroesLoaded, true, 'All-12 V8.6 Danyang heroes GLB must be loaded');
    assert.ok(summary.walkInShops >= 24, `Expected >=24 two-story walk-in CQB shops, got ${summary.walkInShops}`);
    assert.ok(summary.liveTraffic && summary.liveTraffic.vehicleCount >= 32, `Expected >=32 live traffic vehicles, got ${JSON.stringify(summary.liveTraffic)}`);
    assert.equal(summary.activeLod0Chunks, 0, 'South Gate inside campus must keep 0 LOD0 chunks active');

    // 1. 2F Sniper Balcony of corner shop at (985, -43) overlooking Xinmin East Rd × Dangui Rd live traffic & streetscape!
    // Shop (985, -43) faces north (-Z, yaw=PI): balcony sits at (986.2, 3.24, -48.66) looking NE along Xinmin East Rd!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setWorldPose(986.2, 3.28, -48.66, -0.82, -0.11);
    });
    await settleFrames(page, 30);
    const m1 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), dy: window.__SDZGTA__.getDanyangSummary() }));
    console.log('[V8.6 SHOT 1 2F BALCONY & TRAFFIC]', JSON.stringify({ area: m1.area, fps: m1.fps, dc: m1.drawCalls, lod0: m1.dy.activeLod0Chunks, traffic: m1.dy.liveTraffic }));
    assert.ok(m1.dy.activeLod0Chunks >= 1, 'Danyang street balcony view must stream LOD0 architectural detail chunks');
    await page.screenshot({ path: path.join(OUT_DIR, 'v86_2story_shop_balcony_and_live_traffic.png') });

    // 2. Dynamic 21:30 Night Lighting: Golden Eagle 96m/80m Twin Towers + 68m Cyan Cloud Skybridge + Dongfang Blvd Lit Streetlamps & Traffic!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(4);
      window.__SDZGTA__.setWorldPose(2866.0, 4.5, 595.0, -2.38, 0.14);
    });
    await settleFrames(page, 30);
    const m2 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), dy: window.__SDZGTA__.getDanyangSummary() }));
    console.log('[V8.6 SHOT 2 NIGHT 21:30 CBD]', JSON.stringify({ area: m2.area, fps: m2.fps, dc: m2.drawCalls, nightFactor: m2.dy.nightFactor }));
    assert.equal(m2.dy.nightFactor, 1.0, '21:30 night weather must drive nightFactor === 1.0');
    await page.screenshot({ path: path.join(OUT_DIR, 'v86_danyang_night_2130_golden_eagle_lit.png') });

    // 3. Close-Up Sacred Way: Upgraded 3-Tier Winged Southern Dynasties Qilin & Tianlu Stone Beasts + Bronze-Plaque Museum!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setWorldPose(2879.5, 2.0, -349.5, 0.28, 0.05);
    });
    await settleFrames(page, 26);
    const m3 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.6 SHOT 3 QILIN & MUSEUM]', JSON.stringify({ area: m3.area, fps: m3.fps, dc: m3.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v86_qiliang_qilin_close_and_station_dual_crh.png') });

    // 4. 21:30 Glowing 7-Tier Wanshan Pagoda, Lit Wanshan Bridge Arch & Cruising Grand Canal Cargo Barges!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(4);
      window.__SDZGTA__.setWorldPose(1838.0, 4.6, 42.0, 1.78, 0.08);
    });
    await settleFrames(page, 30);
    const m4 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.6 SHOT 4 CANAL NIGHT PAGODA & BARGES]', JSON.stringify({ area: m4.area, fps: m4.fps, dc: m4.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v86_canal_cruising_barges_and_night_pagoda.png') });

    assert.equal(errors.length, 0, `Unexpected browser errors during V8.6 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V8.6 VISUAL QA] All 4 1080p V8.6 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V8.6 VISUAL QA] FAILED:', err);
  process.exit(1);
});
