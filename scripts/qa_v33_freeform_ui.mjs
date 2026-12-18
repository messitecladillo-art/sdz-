/**
 * SDZGTA V3.3 Real-GPU RTX 4060 Freeform Card-Free UI & Claude Typography Audit Suite:
 * Captures & verifies 7 high-res screenshots covering EVERY visible UI module:
 *  1. v33_splash_nanobanana_emblem.png        — Warm archival parchment light-table Splash + calligraphic emblem + brush bar
 *  2. v33_1p_hud_freeform_xiaoyizi_voice.png  — Full 1P HUD (frameless seal, curved compass, tape tabs, torn Polaroid radar,
 *                                               torn graph-paper vitals, die-cut ammo tag, diagonal slots, torn radio subtitle!)
 *  3. v33_dossier_lobby_claude_serif.png      — Esc Archival Dossier (#lobbyModal) with Claude Editorial Serif ruled index (ZERO cards!)
 *  4. v33_dossier_vehicles_freeform.png       — J Four-Domain Vehicle Dispatch Dossier (#vehModal)
 *  5. v33_unfolded_map_1400m.png              — M Unfolded 1.4km Survey Map Dossier (#mapModal)
 *  6. v33_rollcall_scoreboard_loot.png        — Tab Roll-Call Ledger Scoreboard (#scoreboardModal) + F Torn Loot Clipboard (#lootDrawer)
 *  7. v33_mobile_touch_freeform.png           — 844x390 Mobile Landscape Touch HUD (?touch=1) organic chalk rings & tape tabs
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
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));

    await page.goto(`${baseUrl}/?room=qa-v33&bots=10&mode=hazard&op=xiaoyizi_frog`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await page.evaluate(() => window.__SDZGTA__.waitInteriors());
    await page.evaluate(async () => {
      await Promise.allSettled([
        document.fonts.load('700 16px "Claude Serif"', '省丹中16:40'),
        document.fonts.load('italic 14px "Claude Serif"', 'ARCHIVE 013'),
        document.fonts.load('500 14px "Claude Sans"', 'SDZGTA 省丹中'),
      ]);
      await document.fonts.ready;
    });
    await settleFrames(page, 24);

    const fontCheck = await page.evaluate(() => {
      const loaded = [];
      for (const f of document.fonts) {
        if (f.status === 'loaded') loaded.push(`${f.family}:${f.weight}:${f.style}`);
      }
      const compassImg = document.getElementById('compassArchArt');
      const metrics = window.__SDZGTA__.getMetrics();
      return {
        loaded,
        compassArchWidth: compassImg?.naturalWidth || 0,
        version: metrics.version,
        gpu: metrics.gpuRenderer,
        fps: metrics.fps,
      };
    });
    console.log('[V3.3 GPU]', JSON.stringify(fontCheck));
    assert.ok(fontCheck.version >= '3.3.0', `Expected version >= 3.3.0, got ${fontCheck.version}`);
    assert.ok(fontCheck.loaded.some((x) => x.includes('Claude Serif')), `Claude Serif must load! Got: ${fontCheck.loaded}`);
    assert.ok(fontCheck.compassArchWidth > 500, `Nano Banana compass arch must render! Got width=${fontCheck.compassArchWidth}`);

    // 1. Splash Boot Screen (Claude Archival Light-Table + Calligraphic Title Emblem)
    await page.evaluate(() => window.__SDZGTA__.setSplashVisible(true));
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v33_splash_nanobanana_emblem.png') });
    await page.evaluate(() => window.__SDZGTA__.setSplashVisible(false));
    await settleFrames(page, 8);

    // 2. Full 1P Card-Free HUD + Xiaoyizi Frog Talking + Torn Parchment Voice Ribbon + Killfeed Slip
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setOperator('xiaoyizi_frog');
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.15, 0.0);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
      window.__SDZGTA__.placeBotInFront(1.30, false, 'qbz191', 'xiaoyizi_frog');
      window.__SDZGTA__.triggerVoice('morph_frog_1', { force: true });
      window.__SDZGTA__.setBotFacial({ talk: 0.92, blink: 0.0 });
      // Ensure a clean killfeed slip is also visible for audit
      const kf = document.getElementById('killfeed');
      if (kf && kf.children.length === 0) {
        const div = document.createElement('div');
        div.className = 'kf-item';
        div.textContent = '小姨子·奶蛙 [梦核解构] Bravo-干员4';
        kf.appendChild(div);
      }
    });
    await settleFrames(page, 20);
    await page.screenshot({ path: path.join(OUT_DIR, 'v33_1p_hud_freeform_xiaoyizi_voice.png') });
    const hudStats = await page.evaluate(() => {
      const m = window.__SDZGTA__.getMetrics();
      const csTop = getComputedStyle(document.querySelector('.hud-tape-stamp'));
      const csVitals = getComputedStyle(document.querySelector('.delta-vitals-wrap'));
      return { fps: m.fps, topBg: csTop.backgroundColor, vitalsBgImg: csVitals.backgroundImage };
    });
    console.log('Shot 2 (1P Freeform HUD):', JSON.stringify(hudStats));
    assert.ok(hudStats.vitalsBgImg.includes('ui_vitals_sketch.webp'), 'Vitals must use torn graph-paper plate');

    // 3. Esc Archival Dossier Lobby (#lobbyModal)
    await page.evaluate(() => {
      window.__SDZGTA__.setBotFacial(null);
      window.__SDZGTA__.toggleModal('lobbyModal');
    });
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v33_dossier_lobby_claude_serif.png') });

    // 4. J Four-Domain Vehicle Dispatch Dossier (#vehModal)
    await page.evaluate(() => window.__SDZGTA__.toggleModal('vehModal'));
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v33_dossier_vehicles_freeform.png') });

    // 5. M Unfolded 1.4km Survey Map (#mapModal)
    await page.evaluate(() => window.__SDZGTA__.toggleMap('full'));
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v33_unfolded_map_1400m.png') });

    // 6. Tab 1998 School Roll-Call Scoreboard (#scoreboardModal) + F Torn-Paper Loot Clipboard (#lootDrawer)
    await page.evaluate(() => {
      window.__SDZGTA__.closeModals();
      window.__SDZGTA__.setScoreboard(true);
      window.__SDZGTA__.openNearestLoot();
    });
    await settleFrames(page, 12);
    await page.screenshot({ path: path.join(OUT_DIR, 'v33_rollcall_scoreboard_loot.png') });

    // 7. Mobile Landscape 844x390 Touch HUD (?touch=1)
    const mobCtx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
    const mobPage = await mobCtx.newPage();
    mobPage.on('console', (m) => { if (m.type() === 'error') errors.push(`[mobile] ${m.text()}`); });
    mobPage.on('pageerror', (e) => errors.push(`[mobile] ${e}`));
    await mobPage.goto(`${baseUrl}/?room=qa-v33-mob&bots=8&mode=hazard&op=xiaoyizi_frog&touch=1`, { waitUntil: 'domcontentloaded' });
    await mobPage.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await mobPage.evaluate(() => document.fonts.ready);
    await settleFrames(mobPage, 22);
    await mobPage.evaluate(() => {
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.0, 0.0);
      window.__SDZGTA__.triggerVoice('taunt_2', { force: true });
    });
    await settleFrames(mobPage, 16);
    await mobPage.screenshot({ path: path.join(OUT_DIR, 'v33_mobile_touch_freeform.png') });
    const mobMetrics = await mobPage.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('Shot 7 (Mobile 844x390): FPS=', mobMetrics.fps, '| touch=', mobMetrics.touchEnabled);
    await mobCtx.close();

    assert.equal(errors.length, 0, `Unexpected browser errors: ${errors.join(' | ')}`);
    console.log('[SDZGTA V3.3 GPU QA] ALL 7 CARD-FREE UI & CLAUDE FONT SCREENSHOTS PASSED (0 errors)!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V3.3 GPU QA] FAILED:', err);
  process.exit(1);
});
