/**
 * SDZGTA V8.9 Real-GPU RTX 4060 Optimization & Granular Interactivity Visual QA Suite:
 * Captures 4 crisp 1920x1080 screenshots verifying all V8.9 upgrades:
 *   1. v89_night_lit_windows_and_corrugated_containers.png — 21:30 Night at 北环运河货运堆场 showcasing
 *      corrugated ISO 45G1 shipping containers (map + bumpMap), gantry cranes & "万家灯火" lit-window skyline!
 *   2. v89_foaming_hydrant_jet_and_parked_car_blast.png — Rain-wet reflective Danyang boulevard with UV-scrolling
 *      3-layer foaming hydrant water-jet + detonated smoking curbside parked Danyang car wreck!
 *   3. v89_sunan_apt_2f_shattered_window_and_induction_light.png — Inside a walkable Sunan apartment 2F stairwell
 *      landing at 21:30 night: warm motion/gunshot-activated induction dome lamp glowing overhead + shattered 2F
 *      sniper window (1.10m sill) framing the lit city avenue outside!
 *   4. v89_south_gate_culled_dc_and_pip_scope.png — South Gate looking south across Xinmin West Rd verifying
 *      5-part 3D articulated outer-ring streetfront relief, occluded north/east/lake sub-groups & PiP 3.2x scope parity!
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

    await page.goto(`${baseUrl}/?room=qa-v89&bots=10&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 24);

    const summary = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary());
    console.log('[V8.9 DANYANG SUMMARY]', JSON.stringify({
      walkInApartments: summary.walkInApartments,
      danyangCarsTotal: summary.streetInteractive?.danyangCarsTotal,
      aptGlassTotal: summary.streetInteractive?.aptGlassTotal,
      urbanRingCulling: summary.urbanRingCulling,
      activeLod0Chunks: summary.activeLod0Chunks,
    }));
    assert.equal(summary.heroesLoaded, true, 'All-12 Danyang heroes GLB must be loaded');
    assert.equal(summary.streetInteractive?.danyangCarsTotal, 78, 'Must register 78 destructible curbside parked Danyang cars');
    assert.equal(summary.streetInteractive?.aptGlassTotal, 36, 'Must register 36 shatterable Sunan apartment sniper windows');
    assert.equal(summary.activeLod0Chunks, 0, 'South Gate inside campus must keep 0 LOD0 chunks active');

    // 4 FIRST while at South Gate looking SOUTH across Xinmin West Rd (urbanRing.root active!), verify culled sub-groups & 5-part PiP 3.2x scope!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setWorldPose(-29.0, 0.08, 178.0, Math.PI, 0.03);
      window.__SDZGTA__.setPipScope('qbz191', 1);
    });
    await settleFrames(page, 28);
    const m4 = await page.evaluate(() => ({
      ...window.__SDZGTA__.getMetrics(),
      rfText: document.getElementById('pipRangeBadge')?.textContent || '',
      cull: window.__SDZGTA__.getDanyangSummary().urbanRingCulling,
    }));
    console.log('[V8.9 SHOT 4 SOUTH GATE CULLED DC & PIP SCOPE]', JSON.stringify({
      area: m4.area, fps: m4.fps, dc: m4.drawCalls, pipActive: m4.pipActive, rfText: m4.rfText, cull: m4.cull,
    }));
    assert.equal(m4.pipActive, true, 'QBZ-191 PiP 3.2x scope must be active at South Gate');
    assert.equal(m4.cull?.northFreightVisible, false, 'North Freight group must be occlusion-culled at South Gate when urbanRing is active');
    assert.equal(m4.cull?.eastPadVisible, false, 'East Helipad group must be occlusion-culled at South Gate when urbanRing is active');
    assert.equal(m4.cull?.lakeVisible, false, 'Lian Lake group must be occlusion-culled at South Gate when urbanRing is active');
    await page.screenshot({ path: path.join(OUT_DIR, 'v89_south_gate_culled_dc_and_pip_scope.png') });
    await page.evaluate(() => window.__SDZGTA__.setPipScope('qbz191', 0));

    // 1. 21:30 Night at North Freight Container Yard: Grounded on Freight Pad framing moonlit Corrugated ISO 45G1 Containers + Gantry Crane Floodlight + "万家灯火" Lit Windows!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(4); // 21:30 night!
      window.__SDZGTA__.setWorldPose(-56.0, -0.62, -372.0, -0.58, 0.05);
    });
    await settleFrames(page, 28);
    const m1 = await page.evaluate(() => ({
      ...window.__SDZGTA__.getMetrics(),
      nightFactor: window.__SDZGTA__.getDanyangSummary().nightFactor,
      cull: window.__SDZGTA__.getDanyangSummary().urbanRingCulling,
    }));
    console.log('[V8.9 SHOT 1 NIGHT LIT WINDOWS & CORRUGATED CONTAINERS]', JSON.stringify({
      area: m1.area, fps: m1.fps, dc: m1.drawCalls, nightFactor: m1.nightFactor, northVis: m1.cull?.northFreightVisible,
    }));
    assert.equal(m1.nightFactor, 1, 'Weather(4) must set nightFactor === 1.0');
    assert.equal(m1.cull?.northFreightVisible, true, 'North Freight sub-group must be visible when standing inside North Freight Yard');
    await page.screenshot({ path: path.join(OUT_DIR, 'v89_night_lit_windows_and_corrugated_containers.png') });

    // 2. Rain-Wet Reflective Boulevard: UV-Scrolling Foaming Hydrant Water-Jet + Detonated Curbside Parked Danyang Car!
    await page.evaluate(() => window.__SDZGTA__.setWeather(1)); // rain1640 (wetness 0.78!)
    const streetTargets = await page.evaluate(() => {
      const si = window.__SDZGTA__.getDanyangSummary().streetInteractive;
      return { hyd: si?.sampleHydrant || null, car: si?.sampleParkedCar || null };
    });
    if (streetTargets.hyd) {
      await page.evaluate((h) => {
        const camX = h.x + 3.2;
        const camZ = h.z + 1.0;
        const yaw = Math.atan2(-(h.x - camX), -(h.z - camZ));
        const pitch = Math.atan2(-0.04 - (-0.46 + 1.66), Math.hypot(h.x - camX, h.z - camZ));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, pitch);
      }, streetTargets.hyd);
      await settleFrames(page, 10);
      for (let s = 0; s < 4; s++) {
        await page.evaluate(() => window.__SDZGTA__.fire({}));
        await settleFrames(page, 8);
      }
    }
    if (streetTargets.car) {
      await page.evaluate((c) => {
        const camX = c.x + 5.2;
        const camZ = c.z + 3.4;
        const yaw = Math.atan2(-(c.x - camX), -(c.z - camZ));
        const pitch = Math.atan2(0.18 - (-0.46 + 1.66), Math.hypot(c.x - camX, c.z - camZ));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, pitch);
      }, streetTargets.car);
      await settleFrames(page, 10);
      for (let s = 0; s < 10; s++) {
        await page.evaluate(() => window.__SDZGTA__.fire({}));
        await settleFrames(page, 6);
      }
      // Stand 6.8m behind the sheared hydrant looking past the roaring 3-layer foaming water-jet straight toward the smoking charred parked car wreck!
      await page.evaluate(({ hyd: h, car: c }) => {
        const dx = c.x - h.x;
        const dz = c.z - h.z;
        const dist = Math.hypot(dx, dz) || 1;
        const ux = dx / dist, uz = dz / dist;
        const camX = h.x - ux * 6.8 - uz * 2.4;
        const camZ = h.z - uz * 6.8 + ux * 2.4;
        const targetX = h.x + ux * 5.0;
        const targetZ = h.z + uz * 5.0;
        const yaw = Math.atan2(-(targetX - camX), -(targetZ - camZ));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, 0.14);
      }, streetTargets);
      await settleFrames(page, 14);
    }
    const m2 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), si: window.__SDZGTA__.getDanyangSummary().streetInteractive }));
    console.log('[V8.9 SHOT 2 FOAMING HYDRANT & PARKED CAR BLAST]', JSON.stringify({
      area: m2.area, fps: m2.fps, dc: m2.drawCalls,
      hydrantsSheared: m2.si.hydrantsSheared, activeGeysers: m2.si.activeGeysers,
      danyangCarsDestroyed: m2.si.danyangCarsDestroyed,
    }));
    assert.ok(m2.si.hydrantsSheared >= 1 && m2.si.activeGeysers >= 1, 'Sheared hydrant must activate foaming water geyser');
    assert.ok(m2.si.danyangCarsDestroyed >= 1, 'Firing at curbside parked Danyang car must detonate it');
    await page.screenshot({ path: path.join(OUT_DIR, 'v89_foaming_hydrant_jet_and_parked_car_blast.png') });

    // 3. Walkable Sunan Apartment 2F Stairwell Landing at 21:30 Night: Glowing Induction Dome Light + Shattered 2F Sniper Window!
    const apt0 = await page.evaluate(() => window.__SDZGTA__.getDanyangSummary().streetInteractive?.sampleApartment || null);
    assert.ok(apt0 && apt0.windows?.length === 3, 'Sample Sunan apartment must expose 3 framed windows');
    const w2 = apt0.windows.find((w) => w.floor === 2);
    await page.evaluate(({ apt, win }) => {
      window.__SDZGTA__.setWeather(4); // 21:30 night so induction lamp & street "万家灯火" pop!
      window.__SDZGTA__.setWorldPose(win.bracePos[0], win.bracePos[1], win.bracePos[2], apt.parapetFaceYaw, -0.02);
    }, { apt: apt0, win: w2 });
    await settleFrames(page, 14);
    for (let s = 0; s < 3; s++) {
      await page.evaluate(() => window.__SDZGTA__.fire({}));
      await settleFrames(page, 8);
    }
    // Step 2.25m back on the 2F stairwell landing with pitch=0.16 to frame the glowing induction dome lamp overhead, clean plastered stairwell walls & shattered 2F street sniper window!
    await page.evaluate(({ apt, win }) => {
      const fx = -Math.sin(apt.parapetFaceYaw);
      const fz = -Math.cos(apt.parapetFaceYaw);
      const camX = win.bracePos[0] - fx * 2.25;
      const camZ = win.bracePos[2] - fz * 2.25;
      window.__SDZGTA__.setWorldPose(camX, win.bracePos[1], camZ, apt.parapetFaceYaw, 0.16);
    }, { apt: apt0, win: w2 });
    await settleFrames(page, 24);
    const m3 = await page.evaluate(() => ({ ...window.__SDZGTA__.getMetrics(), si: window.__SDZGTA__.getDanyangSummary().streetInteractive }));
    console.log('[V8.9 SHOT 3 SUNAN APT 2F SHATTERED WINDOW & INDUCTION LAMP]', JSON.stringify({
      area: m3.area, fps: m3.fps, dc: m3.drawCalls, aptGlassShattered: m3.si.aptGlassShattered,
    }));
    assert.ok(m3.si.aptGlassShattered >= 1, 'Firing at 2F stairwell window must shatter apt_glass');
    await page.screenshot({ path: path.join(OUT_DIR, 'v89_sunan_apt_2f_shattered_window_and_induction_light.png') });

    assert.equal(errors.length, 0, `Unexpected browser errors during V8.9 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V8.9 VISUAL QA] All 4 1080p V8.9 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V8.9 VISUAL QA] FAILED:', err);
  process.exit(1);
});
