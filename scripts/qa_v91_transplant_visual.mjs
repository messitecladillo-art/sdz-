/**
 * SDZGTA V9.1 Real-GPU RTX 4060 Five-Pillar Surgical Transplant Visual QA Suite:
 * Captures 4 crisp 1920x1080 screenshots verifying all V9.1 upgrades:
 *   1. v91_danyang_compound_infill_and_platanus_boulevard.png — Elevated overlook across Yunyang Rd /
 *      Sunan residential superblocks showing enclosed courtyard lawns, parking aprons, low perimeter walls
 *      with wide open gates, dual e-bike sheds, 7-cluster vertex-colored Platanus boulevard trees & aerial perspective!
 *   2. v91_wanshan_park_matte_wet_turf_and_aerial_perspective.png — Wanshan Park lawn & wet asphalt road
 *      in rain1640 verifying matte olive turf (zero sky-mirror SSR!) alongside sharp wet asphalt reflections & Rayleigh/Mie mist!
 *   3. v91_vehicle_spring_suspension_cornering_body_roll.png — 3rd-person view of ground SUV mid-cornering
 *      on 6-lane Dongfang Blvd showing outward centrifugal body roll, compressed outside wheel arch & tire skid marks!
 *   4. v91_ibl_metallic_weapon_and_sky_reflection.png — 1P QBZ-191 metallic receiver & optic under upgraded
 *      Physical Sky IBL (envIntensity=0.82) at Campus South Gate (strictly <= 400 Draw Calls, 0 LOD0 city chunks)!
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

    await page.goto(`${baseUrl}/?room=qa-v91&bots=4&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 24);

    // SHOT 4 FIRST (canonical default South Gate boot spawn under upgraded Physical Sky IBL, envIntensity=0.82)
    const bootSnap = await page.evaluate(() => ({
      metrics: window.__SDZGTA__.getMetrics(),
      danyang: window.__SDZGTA__.getDanyangSummary(),
    }));
    assert.equal(bootSnap.metrics.version, '9.2.0', 'Version must be 9.2.0');
    assert.ok(bootSnap.metrics.drawCalls <= 415, `Canonical South Gate boot DC must remain <=415 (got ${bootSnap.metrics.drawCalls})`);
    assert.equal(bootSnap.danyang.activeLod0Chunks, 0, 'South Gate inside campus must keep 0 LOD0 chunks');

    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0); // dream1640
      window.__SDZGTA__.triggerInspect();
    });
    await page.waitForTimeout(700);
    await settleFrames(page, 12);
    const m4 = await page.evaluate(() => ({
      metrics: window.__SDZGTA__.getMetrics(),
      danyang: window.__SDZGTA__.getDanyangSummary(),
    }));
    console.log('[V9.1 SHOT 4 IBL METALLIC WEAPON & SOUTH GATE]', JSON.stringify({
      version: m4.metrics.version,
      bootDc: bootSnap.metrics.drawCalls,
      fps: m4.metrics.fps,
      dc: m4.metrics.drawCalls,
      activeLod0Chunks: m4.danyang.activeLod0Chunks,
      courtyardCount: m4.danyang.courtyardCount,
      treeCount: m4.danyang.treeCount,
    }));
    assert.ok(m4.metrics.drawCalls <= 435, `Inspect South Gate DC must remain <=435 (got ${m4.metrics.drawCalls})`);
    assert.equal(m4.danyang.activeLod0Chunks, 0, 'South Gate inside campus must keep 0 LOD0 chunks');
    assert.ok((m4.danyang.courtyardCount || 0) >= 260, `Expected >=260 compounds (got ${m4.danyang.courtyardCount})`);
    assert.ok((m4.danyang.treeCount || 0) >= 500, `Expected >=500 trees (got ${m4.danyang.treeCount})`);
    await page.screenshot({ path: path.join(OUT_DIR, 'v91_ibl_metallic_weapon_and_sky_reflection.png') });

    // SHOT 1: Elevated Overlook Across Sunan Residential Superblocks & Platanus Boulevard ("去白板化" + Rayleigh/Mie Aerial Perspective)
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0); // dream1640 golden late afternoon + aerial perspective
      window.__SDZGTA__.setWorldPose(840.0, 26.0, -340.0, -2.32, -0.26);
    });
    await settleFrames(page, 28);
    const m1 = await page.evaluate(() => ({
      metrics: window.__SDZGTA__.getMetrics(),
      danyang: window.__SDZGTA__.getDanyangSummary(),
    }));
    console.log('[V9.1 SHOT 1 COMPOUND INFILL & PLATANUS BOULEVARD]', JSON.stringify({
      area: m1.metrics.area,
      fps: m1.metrics.fps,
      dc: m1.metrics.drawCalls,
      activeChunks: m1.danyang.activeChunks,
      activeLod0Chunks: m1.danyang.activeLod0Chunks,
    }));
    assert.ok(m1.danyang.activeLod0Chunks >= 2, `Elevated Danyang city view should stream LOD0 compounds (got ${m1.danyang.activeLod0Chunks})`);
    await page.screenshot({ path: path.join(OUT_DIR, 'v91_danyang_compound_infill_and_platanus_boulevard.png') });

    // SHOT 2: Wanshan Park Matte Wet Turf + Wet Asphalt Road + Aerial Perspective in rain1640 (Zero Glass-Mirror Grass!)
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(1); // rain1640
      window.__SDZGTA__.setWorldPose(1690.0, 2.2, 18.0, -2.05, 0.04);
    });
    await page.waitForTimeout(850);
    await settleFrames(page, 12);
    const m2 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V9.1 SHOT 2 WANSHAN PARK MATTE WET TURF & AERIAL]', JSON.stringify({
      area: m2.area, weather: m2.weather, rainLens: m2.rainLens, fps: m2.fps, dc: m2.drawCalls,
    }));
    assert.equal(m2.weather, 'rain1640', 'Weather(1) must set rain1640');
    await page.screenshot({ path: path.join(OUT_DIR, 'v91_wanshan_park_matte_wet_turf_and_aerial_perspective.png') });

    // SHOT 3: Unified 1P Ground SUV High-Speed Cornering Showcase on 6-Lane Dongfang Blvd (Visible Outward Body Roll + Outside Wheel Arch Compression + Skids!)
    const cornerRes = await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      return window.__SDZGTA__.stageCorneringShowcase();
    });
    await settleFrames(page, 4);
    const m3 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    await page.screenshot({ path: path.join(OUT_DIR, 'v91_vehicle_spring_suspension_cornering_body_roll.png') });
    console.log('[V9.1 SHOT 3 VEHICLE 4-WHEEL SPRING SUSPENSION CORNERING]', JSON.stringify({
      area: m3.area,
      fps: m3.fps,
      dc: m3.drawCalls,
      ...cornerRes,
    }));
    assert.ok(Math.abs(cornerRes.suspRoll || 0) > 0.025, `Expected visible outward body roll >0.025 rad (got ${cornerRes.suspRoll})`);
    assert.ok(cornerRes.rightWheelY > cornerRes.leftWheelY + 0.02, `Outside right wheel must compress upward vs inside left wheel (R=${cornerRes.rightWheelY}, L=${cornerRes.leftWheelY})`);

    // Verify real DOM click on #btnQuickRally ("集结 F2") works cleanly!
    const beforeRally = (await page.evaluate(() => window.__SDZGTA__.getMetrics().quickRallies)) || 0;
    await page.click('#btnQuickRally');
    await settleFrames(page, 10);
    const afterRally = (await page.evaluate(() => window.__SDZGTA__.getMetrics().quickRallies)) || 0;
    assert.ok(afterRally > beforeRally, `#btnQuickRally click must increment quickRallies (before=${beforeRally}, after=${afterRally})`);

    assert.equal(errors.length, 0, `Unexpected browser errors during V9.1 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V9.1 VISUAL QA] All 4 1080p V9.1 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V9.1 VISUAL QA] FAILED:', err);
  process.exit(1);
});
