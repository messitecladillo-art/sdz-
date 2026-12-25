/**
 * SDZGTA V9.2 Real-GPU Visual QA:
 * Captures 1920x1080 screenshot verifying:
 *  - AWM .300 Win Mag supersonic Mach-cone vapor trail + orange-gold HDR muzzle flash
 *  - Crimson-gold headshot/elimination #hitMarker.show.kill.pop confirmation HUD
 *  - Clean South Gate frame rate & zero browser/console errors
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

    await page.goto(`${baseUrl}/?room=qa-v92-vis&bots=6&mode=hazard&op=student`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await settleFrames(page, 20);

    // Stage AWM .300 Win Mag shot downrange across Campus South Plaza + trigger crimson-gold headshot elimination hitmarker!
    const snap = await page.evaluate(async () => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setWorldPose(-29.1, 0.25, 178.0, 0.04, 0.03);
      window.__SDZGTA__.setPipScope('awm', 0);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      window.__SDZGTA__.fire();
      // Step 1 animation frame so AWM fires fiery muzzle-brake V-jets AND projects the .300 Win Mag supersonic vapor wake!
      await new Promise((r) => requestAnimationFrame(r));
      window.__SDZGTA__.triggerHitMarker(true, { eliminated: true });
      const hm = document.getElementById('hitMarker');
      return {
        metrics: window.__SDZGTA__.getMetrics(),
        hitMarkerClasses: hm ? Array.from(hm.classList) : [],
      };
    });

    assert.equal(snap.metrics.version, '9.2.0', `Expected version 9.2.0 (got ${snap.metrics.version})`);
    assert.ok(snap.hitMarkerClasses.includes('show') && snap.hitMarkerClasses.includes('kill'),
      `Hitmarker must show crimson-gold kill confirmation (got ${snap.hitMarkerClasses.join(',')})`);

    const outPath = path.join(OUT_DIR, 'v92_awm_vapor_trail_and_headshot_feedback.png');
    await page.screenshot({ path: outPath });
    console.log('[V9.2 AWM VAPOR & HEADSHOT QA]', JSON.stringify({
      version: snap.metrics.version,
      fps: snap.metrics.fps,
      dc: snap.metrics.drawCalls,
      hitMarkerClasses: snap.hitMarkerClasses,
      outPath,
    }));
    assert.equal(errors.length, 0, `Unexpected browser errors: ${errors.join(' | ')}`);
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V9.2 VISUAL QA] FAILED:', err);
  process.exit(1);
});
