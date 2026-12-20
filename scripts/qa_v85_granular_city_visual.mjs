/**
 * SDZGTA V8.5 Real-GPU RTX 4060 Granular Danyang City Visual & Physics QA Capture Suite:
 * Captures 6 1920x1080 screenshots verifying every granular architecture & streetscape pillar:
 *   1. v85_streetscape_intersection_and_shops.png  — 4-way zebra crosswalk intersection, L-gantry traffic lights,
 *      blue bilingual Danyang road sign, bus shelter, double-arm streetlamps, organic multi-lobe camphors,
 *      multi-part compound buildings (signboards/balconies/AC/solar) & walk-in street-corner shop!
 *   2. v85_xiaodongmen_water_street_and_arch_bridge.png — Old East Street Jiangnan colonnade, stepped horse-head
 *      gables, pitched dark-tile roofs, red lanterns, Wupeng boat & open semicircular Kaitai Stone Arch Bridge!
 *   3. v85_grand_canal_barges_and_wanshan_pagoda.png — 58m Grand Canal bluestone balustrades, 38m walkable cargo
 *      barges, hexagonal waterside Ming pavilion, Wanshan Bridge steel arch & 46.7m Wanshan Pagoda!
 *   4. v85_golden_eagle_96m_cbd_and_dongfang_blvd.png — 32m 6-lane Dongfang Blvd planted median + 96m 24F Golden
 *      Eagle Twin Towers, 68m cloud glass skybridge & luxury mall podium!
 *   5. v85_qiliang_museum_qilin_and_station.png — Danyang Museum & Southern Dynasties winged Qilin/Tianlu stone beasts!
 *   6. v85_glasses_city_2f_atrium_and_23km_map.png — 2-story Glasses City atrium + full 23.07 km² 12-landmark map!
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

async function settleFrames(page, n = 20) {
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

    await page.goto(`${baseUrl}/?room=qa-v85&bots=10&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 20);

    const summary = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary());
    console.log('[V8.5 DANYANG SUMMARY]', JSON.stringify(summary));
    assert.equal(summary.heroesLoaded, true, 'All-12 Danyang heroes GLB must be loaded');
    assert.ok(summary.walkInShops >= 16, `Expected >=16 walk-in street-corner shops, got ${summary.walkInShops}`);
    assert.equal(summary.stopsTotal, 46, 'Must expose all 46 tactical stops');
    assert.equal(summary.activeLod0Chunks, 0, 'Inside campus South Gate must keep 0 LOD0 detail chunks active');

    // 1. Granular Streetscape: 新民中路 × 丹桂路 Intersection + Crosswalk + Traffic Gantries + Blue Road Signs + Walk-In Shop + Compound Buildings!
    await page.evaluate(() => {
      window.__SDZGTA__.setWorldPose(1108.0, 1.8, -56.0, -1.32, 0.04);
    });
    await settleFrames(page, 22);
    const m1 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), dy: window.__SDZGTA__.getDanyangSummary() }));
    console.log('[V8.5 SHOT 1 STREETSCAPE]', JSON.stringify({ area: m1.area, fps: m1.fps, dc: m1.drawCalls, lod0: m1.dy.activeLod0Chunks }));
    assert.ok(m1.dy.activeLod0Chunks >= 1, 'Danyang City street view must stream LOD0 architectural detail chunks');
    await page.screenshot({ path: path.join(OUT_DIR, 'v85_streetscape_intersection_and_shops.png') });

    // 2. Old East Street Jiangnan Colonnade, Horse-Head Gables, Red Lanterns, Wupeng Boat & Vaulted Kaitai Stone Arch Bridge!
    await page.evaluate(() => {
      window.__SDZGTA__.setWorldPose(574.0, 1.4, 140.5, 1.28, 0.04);
    });
    await settleFrames(page, 22);
    const m2 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.5 SHOT 2 XIAODONGMEN]', JSON.stringify({ area: m2.area, fps: m2.fps, dc: m2.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v85_xiaodongmen_water_street_and_arch_bridge.png') });

    // 3. 58m Grand Canal Bluestone Balustrades, 38m Walkable Cargo Barge, Hexagonal Ming Pavilion & 46.7m Wanshan Pagoda!
    await page.evaluate(() => {
      window.__SDZGTA__.setWorldPose(1838.0, 3.2, 62.0, 1.72, 0.08);
    });
    await settleFrames(page, 22);
    const m3 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.5 SHOT 3 GRAND CANAL & BARGES]', JSON.stringify({ area: m3.area, fps: m3.fps, dc: m3.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v85_grand_canal_barges_and_wanshan_pagoda.png') });

    // 4. 32m 6-Lane Dongfang Blvd Planted Median + 96m 24F Golden Eagle Twin Towers & 68m Cloud Glass Skybridge + Express Elevator Check!
    const geElevRes = await page.evaluate(async () => {
      const raf = () => new Promise((r) => requestAnimationFrame(r));
      // First verify Golden Eagle Express Elevator: 1F -> 68m Skybridge -> 96m Helipad!
      window.__SDZGTA__.setWorldPose(3021.08, -0.30, 770.0, Math.PI, 0.0);
      await raf();
      const e1 = window.__SDZGTA__.useDanyangElevator();
      await raf();
      const midY = window.__SDZGTA__.getMetrics().pos.y;
      const e2 = window.__SDZGTA__.useDanyangElevator();
      await raf();
      const topY = window.__SDZGTA__.getMetrics().pos.y;
      // Now frame Golden Eagle 96m Twin Towers + 68m Skybridge + 32m 6-lane Dongfang Blvd cleanly from NW boulevard!
      window.__SDZGTA__.setWorldPose(2866.0, 4.5, 595.0, -2.38, 0.16);
      return { e1, midY, e2, topY };
    });
    console.log('[V8.5 GOLDEN EAGLE ELEVATOR]', JSON.stringify(geElevRes));
    assert.equal(geElevRes.e1?.ok, true, 'Golden Eagle 1F -> 68m skybridge elevator must work');
    assert.ok(geElevRes.midY > 67.0, `Expected 68m skybridge elevation, got ${geElevRes.midY}`);
    assert.equal(geElevRes.e2?.ok, true, 'Golden Eagle 68m -> 96m rooftop helipad elevator must work');
    assert.ok(geElevRes.topY > 95.0, `Expected 96m rooftop helipad elevation, got ${geElevRes.topY}`);
    await settleFrames(page, 22);
    const m4 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.5 SHOT 4 GOLDEN EAGLE CBD]', JSON.stringify({ area: m4.area, fps: m4.fps, dc: m4.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v85_golden_eagle_96m_cbd_and_dongfang_blvd.png') });

    // 5. Danyang Museum & Southern Dynasties Winged Qilin/Tianlu Stone Beasts Ceremonial Plaza!
    await page.evaluate(() => {
      window.__SDZGTA__.setWorldPose(2888.90, 2.2, -334.0, 0.0, 0.04);
    });
    await settleFrames(page, 22);
    const m5 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.5 SHOT 5 QILIANG MUSEUM & BEASTS]', JSON.stringify({ area: m5.area, fps: m5.fps, dc: m5.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v85_qiliang_museum_qilin_and_station.png') });

    // 6. 2F Walkable Glasses City Atrium + Open 23.07 km² 12-Landmark Tactical Map!
    await page.evaluate(() => {
      window.__SDZGTA__.setWorldPose(1227.31, 5.68, -1089.0, Math.PI, -0.08);
    });
    await settleFrames(page, 18);
    await page.evaluate(() => window.__SDZGTA__.toggleModal('mapModal'));
    await settleFrames(page, 12);
    await page.screenshot({ path: path.join(OUT_DIR, 'v85_glasses_city_2f_atrium_and_23km_map.png') });

    assert.equal(errors.length, 0, `Unexpected browser errors during V8.5 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V8.5 VISUAL QA] All 6 1080p V8.5 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V8.5 VISUAL QA] FAILED:', err);
  process.exit(1);
});
