/**
 * SDZGTA V8.7 Real-GPU RTX 4060 Granular Danyang City Visual QA Suite:
 * Captures 4 crisp 1920x1080 screenshots verifying all V8.7 granular city upgrades:
 *   1. v87_shop_shattered_window_and_optical_interior.png — Inside/front of Danyang Precision Optical 2-story CQB shop
 *      after shattering its storefront glass window: visible E-chart, optical showcase counter, refraction chair, warm ceiling lamps & power breaker!
 *   2. v87_glasses_city_2f_atrium_and_kiosks.png — Inside China Danyang International Glasses City 1F–2F multi-floor optical atrium:
 *      central octagonal exhibition pavilion, twin escalators, optometry booths, overhead skylight ribs & U-shaped 2F glass balustrades!
 *   3. v87_hospital_er_pharmacy_and_bus_stop.png — Inside Danyang People's Hospital 1F Emergency Lobby looking across the open glass portal,
 *      curved nurse triage station, east 24H emergency pharmacy counter & west emergency gurney bays!
 *   4. v87_cruising_barge_deck_ride_grand_canal.png — First-person player standing solidly aboard a live cruising 32m Grand Canal cargo barge
 *      riding smoothly down the Grand Canal toward Wanshan Bridge & Wanshan Pagoda!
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

    await page.goto(`${baseUrl}/?room=qa-v87&bots=10&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 20);

    const summary = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary());
    console.log('[V8.7 DANYANG SUMMARY]', JSON.stringify(summary));
    assert.equal(summary.heroesLoaded, true, 'All-12 V8.7 Danyang heroes GLB must be loaded');
    assert.equal(summary.shopInteractive.glassTotal, 48, 'Must register 48 shatterable storefront glass panes');
    assert.equal(summary.shopInteractive.breakersTotal, 24, 'Must register 24 shootable power breakers');
    assert.ok(summary.streetStats.fireHydrants >= 20 && summary.streetStats.stormDrains >= 80, 'Street hydrants & storm drains must be built');
    assert.equal(summary.activeLod0Chunks, 0, 'South Gate inside campus must keep 0 LOD0 chunks active');

    // 1. Danyang Precision Optical Flagship Shop (1161.5, -920, faces -X west, yaw=-PI/2):
    // Stand just outside left storefront window, fire 1 shot to shatter the glass, then inspect optical showcase/E-chart/refraction chair interior!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      // Shop faces -X (fx=-1, fz=0, rx=0, rz=+1): left window is at (1156.42, 0.22, -923.95); stand outside at x=1153.2 looking east (-PI/2) through window!
      window.__SDZGTA__.setWorldPose(1153.2, -0.56, -923.95, -Math.PI * 0.5, -0.02);
    });
    await settleFrames(page, 14);
    await page.evaluate(() => {
      window.__SDZGTA__.fire({});
    });
    await settleFrames(page, 18);
    // Step slightly back/angled so we see BOTH the shattered storefront glass frame + optical showroom interior + E-chart + refraction chair!
    await page.evaluate(() => {
      window.__SDZGTA__.setWorldPose(1154.0, -0.56, -922.2, -1.24, -0.04);
    });
    await settleFrames(page, 18);
    const m1 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), dy: window.__SDZGTA__.getDanyangSummary() }));
    console.log('[V8.7 SHOT 1 OPTICAL SHOP & SHATTERED GLASS]', JSON.stringify({ fps: m1.fps, dc: m1.drawCalls, shopInteractive: m1.dy.shopInteractive }));
    assert.ok(m1.dy.shopInteractive.glassShattered >= 1, 'Firing through storefront window must shatter shop glass in live WebGL engine');
    await page.screenshot({ path: path.join(OUT_DIR, 'v87_shop_shattered_window_and_optical_interior.png') });

    // 2. China Danyang International Glasses City 2F Optical Atrium & Central Octagonal Pavilion (1227.31, -1075.63)!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      // Stand on 2F West Optical Gallery (x=1211.0, y=5.62, z=-1070.0) looking SE across central octagonal pavilion, twin escalators & east optometry booths!
      window.__SDZGTA__.setWorldPose(1211.0, 5.62, -1070.0, -2.25, -0.22);
    });
    await settleFrames(page, 26);
    const m2 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.7 SHOT 2 GLASSES CITY 2F ATRIUM]', JSON.stringify({ area: m2.area, fps: m2.fps, dc: m2.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v87_glasses_city_2f_atrium_and_kiosks.png') });

    // 3. Danyang People's Hospital 1F Emergency Hall, Curved Nurse Triage, East 24H Pharmacy & West Emergency Gurneys!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      // Inside open automatic glass portal looking North into the bright 1F Emergency & Pharmacy hall!
      window.__SDZGTA__.setWorldPose(877.8, -0.42, -156.5, 0.04, -0.02);
    });
    await settleFrames(page, 26);
    const m3 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.7 SHOT 3 HOSPITAL ER & PHARMACY]', JSON.stringify({ area: m3.area, fps: m3.fps, dc: m3.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v87_hospital_er_pharmacy_and_bus_stop.png') });

    // 4. First-Person Standing Physically Aboard a Live Cruising 32m Grand Canal Cargo Barge approaching Wanshan Bridge & Pagoda!
    const bargeRideInfo = await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      const st = window.__SDZGTA__.getDanyangSummary().liveTraffic;
      const [bx, bz] = st.bargePositions[0];
      // Stand solidly on top of cruising barge 0 cargo deck looking toward Wanshan Bridge & Pagoda!
      const yawToBridge = Math.atan2(-(1812.65 - bx), -(-66.53 - bz));
      window.__SDZGTA__.setWorldPose(bx, 1.05, bz, yawToBridge, -0.05);
      return { bx, bz };
    });
    await settleFrames(page, 38);
    const m4 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), uw: window.__SDZGTA__.getUnderwaterState() }));
    console.log('[V8.7 SHOT 4 CRUISING BARGE RIDE]', JSON.stringify({ start: bargeRideInfo, pos: m4.pos, area: m4.area, fps: m4.fps, dc: m4.drawCalls, swimming: m4.uw.swimming }));
    assert.equal(m4.uw.swimming, false, 'Player riding cruising Grand Canal barge deck must stay dry & grounded, never swimming');
    await page.screenshot({ path: path.join(OUT_DIR, 'v87_cruising_barge_deck_ride_grand_canal.png') });

    assert.equal(errors.length, 0, `Unexpected browser errors during V8.7 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V8.7 VISUAL QA] All 4 1080p V8.7 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V8.7 VISUAL QA] FAILED:', err);
  process.exit(1);
});
