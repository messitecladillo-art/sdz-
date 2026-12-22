/**
 * SDZGTA V9.0 Real-GPU RTX 4060 Five-Pillar Flagship Visual & Gameplay QA Suite:
 * Captures 4 crisp 1920x1080 screenshots verifying all V9.0 upgrades:
 *   1. v90_rooftop_zipline_cross_street_action.png — Mid-flight 1P tactical zipline glide across Xinmin Mid Rd
 *      (云阳新村1幢天台 ⇄ 云阳书局2F露台) with live 1P QBZ-191 ready to shoot & "滑索疾行" HUD active!
 *   2. v90_traffic_swerve_around_car_blast_and_geyser.png — Detonated curbside parked Danyang car + foaming
 *      hydrant water geyser on Xinmin Mid Rd triggering reactive traffic brake/swerve/horn AI!
 *   3. v90_rain1640_lens_refraction_and_mist_scatter.png — Rain-wet 16:40 Danyang boulevard & Wanshan Pagoda
 *      skyline showcasing V9.0 physical raindrop lens refraction, runoff streaks & wet-mist atmospheric scatter!
 *   4. v90_quick_rally_and_zero_barrier_hud.png — Clicking #btnQuickRally ("集结 F2") in .tape-tab-row-sub
 *      deploying cleanly to nearest tactical objective flank with 3D nav waypoint & zero-barrier assist HUD!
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

    await page.goto(`${baseUrl}/?room=qa-v90&bots=10&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 24);

    const boot = await page.evaluate(() => ({
      metrics: window.__SDZGTA__.getMetrics(),
      zips: window.__SDZGTA__.getZiplinesSummary(),
      danyang: window.__SDZGTA__.getDanyangSummary(),
    }));
    console.log('[V9.0 BOOT]', JSON.stringify({
      version: boot.metrics.version,
      fps: boot.metrics.fps,
      dc: boot.metrics.drawCalls,
      totalZiplines: boot.zips.totalZiplines,
      cityZiplines: boot.zips.danyangCityCount,
      activeLod0Chunks: boot.danyang.activeLod0Chunks,
    }));
    assert.equal(boot.metrics.version, '9.0.0', 'Version must be 9.0.0');
    assert.equal(boot.zips.totalZiplines, 12, 'Must build 12 tactical ziplines');
    assert.equal(boot.danyang.activeLod0Chunks, 0, 'South Gate inside campus must keep 0 LOD0 chunks active');

    // SHOT 1: Rooftop-to-Shop-Balcony Cross-Street Tactical Zipline Mid-Flight Action (diagonally across 6-lane Xinmin Mid Rd!)
    const zipRes = await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0); // Dreamcore 16:40 golden light
      return window.__SDZGTA__.startNearestZipline('zip_city_xinmin_2');
    });
    assert.equal(zipRes?.ok, true, `Must hook onto zip_city_xinmin_2 (got ${JSON.stringify(zipRes)})`);
    await page.waitForTimeout(1600); // Glide ~23m right out over the 6-lane Xinmin Mid Rd avenue!
    await settleFrames(page, 6);
    const m1 = await page.evaluate(() => ({
      ...window.__SDZGTA__.getMetrics(),
      stance: document.getElementById('hudStance')?.textContent || '',
      prompt: document.getElementById('interactPrompt')?.textContent || '',
    }));
    console.log('[V9.0 SHOT 1 ROOFTOP ZIPLINE ACTION]', JSON.stringify({
      area: m1.area, fps: m1.fps, dc: m1.drawCalls, ziplining: m1.ziplining, ziplineRides: m1.ziplineRides, stance: m1.stance,
    }));
    assert.ok(m1.ziplineRides >= 1, 'Zipline rides counter must increment');
    await page.screenshot({ path: path.join(OUT_DIR, 'v90_rooftop_zipline_cross_street_action.png') });
    await page.evaluate(() => window.__SDZGTA__.detachZipline(true));
    await settleFrames(page, 18);

    // SHOT 2: Detonated Curbside Parked Car + Foaming Hydrant Geyser with Reactive Live Traffic Swerve!
    const targets = await page.evaluate(() => {
      const si = window.__SDZGTA__.getDanyangSummary().streetInteractive;
      return { hyd: si?.sampleHydrant || null, car: si?.sampleParkedCar || null };
    });
    if (targets.hyd) {
      await page.evaluate((h) => {
        const camX = h.x + 3.2;
        const camZ = h.z + 1.0;
        const yaw = Math.atan2(-(h.x - camX), -(h.z - camZ));
        const pitch = Math.atan2(-0.04 - (-0.46 + 1.66), Math.hypot(h.x - camX, h.z - camZ));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, pitch);
      }, targets.hyd);
      await settleFrames(page, 10);
      for (let s = 0; s < 4; s++) {
        await page.evaluate(() => window.__SDZGTA__.fire({}));
        await settleFrames(page, 8);
      }
    }
    if (targets.car) {
      await page.evaluate((c) => {
        const camX = c.x + 5.2;
        const camZ = c.z + 3.4;
        const yaw = Math.atan2(-(c.x - camX), -(c.z - camZ));
        const pitch = Math.atan2(0.18 - (-0.46 + 1.66), Math.hypot(c.x - camX, c.z - camZ));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, pitch);
      }, targets.car);
      await settleFrames(page, 10);
      for (let s = 0; s < 10; s++) {
        await page.evaluate(() => window.__SDZGTA__.fire({}));
        await settleFrames(page, 6);
      }
      await page.evaluate(({ hyd: h, car: c }) => {
        const dx = c.x - h.x;
        const dz = c.z - h.z;
        const dist = Math.hypot(dx, dz) || 1;
        const ux = dx / dist, uz = dz / dist;
        const camX = h.x - ux * 8.2 - uz * 2.6;
        const camZ = h.z - uz * 8.2 + ux * 2.6;
        const yaw = Math.atan2(-(c.x - camX), -(c.z - camZ));
        window.__SDZGTA__.setWorldPose(camX, -0.46, camZ, yaw, 0.08);
      }, targets);
      await page.waitForTimeout(450);
      await settleFrames(page, 10);
    }
    const m2 = await page.evaluate(() => ({
      ...window.__SDZGTA__.getMetrics(),
      si: window.__SDZGTA__.getDanyangSummary().streetInteractive,
      lt: window.__SDZGTA__.getDanyangSummary().liveTraffic,
    }));
    console.log('[V9.0 SHOT 2 TRAFFIC SWERVE & STREET HAZARDS]', JSON.stringify({
      area: m2.area, fps: m2.fps, dc: m2.drawCalls,
      hydrantsSheared: m2.si.hydrantsSheared, danyangCarsDestroyed: m2.si.danyangCarsDestroyed,
      hazardEvades: m2.lt?.hazardEvades, hazardStops: m2.lt?.hazardStops,
    }));
    assert.ok(m2.si.danyangCarsDestroyed >= 1 && m2.si.hydrantsSheared >= 1, 'Street car blast + hydrant geyser must both trigger');
    await page.screenshot({ path: path.join(OUT_DIR, 'v90_traffic_swerve_around_car_blast_and_geyser.png') });

    // SHOT 3: Rain-Wet 16:40 Physical Raindrop Lens Refraction + Gravity Streaks + Wet-Mist Scatter along Grand Canal / Wanshan Pagoda!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(1); // rain1640 -> uRainLens ~ 0.88!
      window.__SDZGTA__.setWorldPose(1690.0, 2.2, 18.0, -2.05, 0.09);
    });
    await page.waitForTimeout(850); // Allow smooth 6/s rainLens ramp to settle to ~0.87 regardless of 240 FPS!
    await settleFrames(page, 8);
    const m3 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('[V9.0 SHOT 3 RAIN 16:40 LENS REFRACTION & MIST]', JSON.stringify({
      area: m3.area, weather: m3.weather, rainLens: m3.rainLens, fps: m3.fps, dc: m3.drawCalls,
    }));
    assert.equal(m3.weather, 'rain1640', 'Weather(1) must activate rain1640');
    assert.ok(m3.rainLens >= 0.78, `Rain lens uniform must ramp up outdoors in rain1640 (got ${m3.rainLens})`);
    await page.screenshot({ path: path.join(OUT_DIR, 'v90_rain1640_lens_refraction_and_mist_scatter.png') });

    // SHOT 4: Zero-Barrier 1-Click Quick Rally ("集结 F2") via real button click!
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setWorldPose(-29.1, 0.1, 180.1, 0, 0);
    });
    await settleFrames(page, 12);
    const rallyBtnVisible = await page.isVisible('#btnQuickRally');
    assert.equal(rallyBtnVisible, true, '#btnQuickRally must be visible in top-right desktop HUD');
    await page.click('#btnQuickRally');
    await settleFrames(page, 26);
    const m4 = await page.evaluate(() => ({
      ...window.__SDZGTA__.getMetrics(),
      notice: document.getElementById('noticeToast')?.textContent || '',
    }));
    console.log('[V9.0 SHOT 4 QUICK RALLY F2 & ZERO-BARRIER HUD]', JSON.stringify({
      area: m4.area, fps: m4.fps, dc: m4.drawCalls, quickRallies: m4.quickRallies, notice: m4.notice,
    }));
    assert.ok(m4.quickRallies >= 1, 'Clicking #btnQuickRally must increment quickRallies');
    await page.screenshot({ path: path.join(OUT_DIR, 'v90_quick_rally_and_zero_barrier_hud.png') });

    assert.equal(errors.length, 0, `Unexpected browser errors during V9.0 visual QA: ${errors.join(' | ')}`);
    console.log('[SDZGTA V9.0 VISUAL QA] All 4 1080p V9.0 screenshots captured cleanly with 0 console/page errors!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V9.0 VISUAL QA] FAILED:', err);
  process.exit(1);
});
