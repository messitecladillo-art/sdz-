/**
 * SDZGTA V8.8 Real-GPU RTX 4060 Granular Danyang City & PiP Optical Scope Parity Visual QA Suite:
 * Captures 4 crisp 1920x1080 screenshots verifying all V8.8 fixes & upgrades:
 *   1. v88_north_freight_pip_scope_fixed_and_crane.png — At 北环运河 · 货运集装箱堆场 aiming QBZ-191 PiP 3.2x scope
 *      directly at the real collidable perimeter streetfront building & twin steel container gantry cranes:
 *      verifying 100% WYSIWYG building visibility inside the PiP lens, live RNG XX.XM rangefinder & populated bottom-left radar!
 *   2. v88_sunan_apartment_rooftop_solar_sniper.png — Standing atop a 3-story+rooftop (+9.16m) walkable Sunan residential
 *      apartment terrace (云阳新村1幢) beside vacuum-tube solar water heaters, rooftop stairwell penthouse & 1.14m parapet!
 *   3. v88_hydrant_water_geyser_and_wet_asphalt.png — Sheared red municipal fire hydrant erupting a towering 5.6m
 *      pressurized white-cyan water geyser over rain-wet reflective Danyang asphalt boulevard!
 *   4. v88_old_east_teahouse_2f_and_wupeng_boat.png — From the newly walkable 2F River-View Gallery (临水美人靠) of
 *      老东街听雨临水茶楼 overlooking Kaitai Stone Arch Bridge & live cruising Jiangnan Wupeng boat on Jiandu River!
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

    await page.goto(`${baseUrl}/?room=qa-v88&bots=10&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 20);

    const summary = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary());
    console.log('[V8.8 DANYANG SUMMARY]', JSON.stringify(summary));
    assert.equal(summary.heroesLoaded, true, 'All-12 V8.8 Danyang heroes GLB must be loaded');
    assert.equal(summary.walkInApartments, 12, 'Must build 12 walkable 3-story+rooftop Sunan residential units');
    assert.ok(summary.streetInteractive.hydrantsTotal >= 20 && summary.streetInteractive.streetlampsTotal >= 300, 'Must register street hydrants & streetlamps');
    assert.equal(summary.activeLod0Chunks, 0, 'South Gate inside campus must keep 0 LOD0 chunks active');

    // 1. North Freight Yard PiP 3.2x Optical Scope WYSIWYG Parity + Container Gantry Crane + Rangefinder + Populated Radar!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      // Stand in North Freight Container Yard (-28, -0.62, -330) aiming North (yaw=0) across container bay & crane toward real 6F perimeter building at (-28, -518)!
      window.__SDZGTA__.setWorldPose(-28.0, -0.62, -330.0, 0.0, 0.04);
      window.__SDZGTA__.setPipScope('qbz191', 1);
    });
    await settleFrames(page, 28);
    const m1 = await page.evaluate(() => ({
      ...window.__SDZGTA__.getMetrics(),
      rfText: document.getElementById('pipRangeBadge')?.textContent || '',
    }));
    const rfMatch = m1.rfText.match(/RNG\s+(\d+(?:\.\d+)?)M/);
    const rfDist = rfMatch ? parseFloat(rfMatch[1]) : 0;
    console.log('[V8.8 SHOT 1 NORTH FREIGHT PIP SCOPE FIXED]', JSON.stringify({
      area: m1.area, fps: m1.fps, dc: m1.drawCalls, pipActive: m1.pipActive, rfText: m1.rfText, rfDist,
    }));
    assert.equal(m1.pipActive, true, 'QBZ-191 PiP 3.2x scope must be active for Shot 1');
    assert.ok(rfDist > 50 && rfDist < 220, `PiP HUD #rangefinderBadge must read valid distance onto North Freight building/crane (got "${m1.rfText}")`);
    await page.screenshot({ path: path.join(OUT_DIR, 'v88_north_freight_pip_scope_fixed_and_crane.png') });
    await page.evaluate(() => window.__SDZGTA__.setPipScope('qbz191', 0));

    // 2. Walkable 3-Story + Rooftop (+9.16m) Sunan Residential Apartment Sniper Terrace (云阳新村1幢 at 590, -42)!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      // Stand atop +9.16m open solar rooftop terrace looking NW across solar heaters & parapet toward Xinmin Mid Rd & Hospital!
      window.__SDZGTA__.setWorldPose(590.8, 9.18, -45.2, 0.42, -0.14);
    });
    await settleFrames(page, 24);
    const m2 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.8 SHOT 2 SUNAN APARTMENT ROOFTOP]', JSON.stringify({ area: m2.area, fps: m2.fps, dc: m2.drawCalls, pos: m2.pos }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v88_sunan_apartment_rooftop_solar_sniper.png') });

    // 3. Sheared Municipal Fire Hydrant 5.6m Pressurized Water Geyser + Rain-Slicked Reflective Wet-Asphalt Boulevard!
    await page.evaluate(() => window.__SDZGTA__.setWeather(2)); // rain/mist wetness!
    const hydTarget = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary().streetInteractive?.sampleHydrant || null);
    if (hydTarget) {
      await page.evaluate((h) => {
        // Stand 3.6m away from hydrant looking directly at its red body (y = -0.04) and fire bursts to shear it into a 5.6m geyser!
        const camX = h.x + 3.4;
        const camZ = h.z + 1.2;
        const dx = h.x - camX;
        const dz = h.z - camZ;
        const yaw = Math.atan2(-dx, -dz);
        const pitch = Math.atan2(-0.04 - (-0.46 + 1.66), Math.hypot(dx, dz));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, pitch);
      }, hydTarget);
      await settleFrames(page, 12);
      for (let sh = 0; sh < 4; sh++) {
        await page.evaluate(() => window.__SDZGTA__.fire({}));
        await settleFrames(page, 10);
      }
      // Step back 7.5m and look slightly up to frame the full 5.6m pressurized water geyser + rain-wet asphalt boulevard!
      await page.evaluate((h) => {
        const camX = h.x + 7.2;
        const camZ = h.z + 5.2;
        const yaw = Math.atan2(-(h.x - camX), -(h.z - camZ));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, 0.14);
      }, hydTarget);
      await settleFrames(page, 22);
    }
    const m3 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), dy: window.__SDZGTA__.getDanyangSummary() }));
    console.log('[V8.8 SHOT 3 HYDRANT GEYSER & WET ROAD]', JSON.stringify({
      area: m3.area, fps: m3.fps, dc: m3.drawCalls, hydrantsSheared: m3.dy.streetInteractive.hydrantsSheared, activeGeysers: m3.dy.streetInteractive.activeGeysers,
    }));
    assert.ok(m3.dy.streetInteractive.hydrantsSheared >= 1 && m3.dy.streetInteractive.activeGeysers >= 1,
      'Firing at municipal fire hydrant must shear it and activate 5.6m pressurized water geyser');
    await page.screenshot({ path: path.join(OUT_DIR, 'v88_hydrant_water_geyser_and_wet_asphalt.png') });

    // 4. Old East Street 2F Walkable River-View Gallery (听雨临水茶楼) overlooking Kaitai Stone Arch Bridge & Live Cruising Wupeng Boat!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      // Stand on 2F riverfront loggia of 老东街听雨临水茶楼 (502, +3.36, 120.0) looking SE across Kaitai Stone Arch Bridge (528.69, 152) & cruising Wupeng boats!
      const yawToBridge = Math.atan2(-(528.69 - 502.0), -(152.0 - 120.0));
      window.__SDZGTA__.setWorldPose(502.0, 3.36, 120.0, yawToBridge, -0.14);
    });
    await settleFrames(page, 28);
    const m4 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V8.8 SHOT 4 OLD EAST 2F & WUPENG BOAT]', JSON.stringify({ area: m4.area, fps: m4.fps, dc: m4.drawCalls }));
    await page.screenshot({ path: path.join(OUT_DIR, 'v88_old_east_teahouse_2f_and_wupeng_boat.png') });

    assert.equal(errors.length, 0, `Unexpected browser errors during V8.8 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V8.8 VISUAL QA] All 4 1080p V8.8 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V8.8 VISUAL QA] FAILED:', err);
  process.exit(1);
});
