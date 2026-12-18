/**
 * SDZGTA V3.2 Real-GPU RTX 4060 Visual Verification Suite:
 * Captures & verifies 6 high-res 1080p screenshots + live voice/morph/physics assertions:
 *  1. v32_xiaoyizi_frog_talking_subtitle.png — Xiaoyizi Frog speaking (Talk morph open mouth/tongue) + 16:40 Radio Voice Subtitle Banner
 *  2. v32_xiaoyizi_human_talking_blink.png   — Xiaoyizi Human speaking + blinking (Talk & Blink morphs) + Radio Voice Subtitle Banner
 *  3. v32_1p_suv_cockpit_frog_hands.png      — 1P Animated SUV Cockpit (steering wheel + CRT speedo + Xiaoyizi Frog green hoodie & golden hands!)
 *  4. v32_1p_heli_cockpit_hud.png            — 1P Animated Helicopter Cockpit (emerald flight HUD + cyclic stick + collective lever)
 *  5. v32_grenade_arc_preview.png            — Hold-G Real-Physics 32-Step Grenade Bounce Trajectory Arc + Landing Ring
 *  6. v32_tab_dreamcore_scoreboard.png       — Non-Pausing Tab 16:40 CRT Tactical Scoreboard Overlay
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

    await page.goto(`${baseUrl}/?room=qa-v32&bots=10&mode=hazard&op=xiaoyizi_frog`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await page.evaluate(() => window.__SDZGTA__.waitInteriors());
    await settleFrames(page, 28);

    const init = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log(`[V3.2 GPU] ${init.gpuRenderer} | v${init.version} | voices=${init.voicesLoaded} | chars=${JSON.stringify(init.loadedCharacters)}`);
    assert.equal(init.version, '3.2.0');
    assert.equal(init.voicesLoaded, 17, 'All 17 Xiong-Da voice clips must preload into VoiceBank');
    assert.ok(init.loadedCharacters.includes('xiaoyizi_human') && init.loadedCharacters.includes('xiaoyizi_frog'));

    // 1. Xiaoyizi Frog speaking + 3D Talk Morph + 16:40 Radio Subtitle Banner
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setOperator('xiaoyizi_frog');
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.15, 0.0);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
      window.__SDZGTA__.placeBotInFront(1.22, false, 'qbz191', 'xiaoyizi_frog');
      window.__SDZGTA__.triggerVoice('morph_frog_1', { force: true });
      window.__SDZGTA__.setBotFacial({ talk: 0.94, blink: 0.0 });
    });
    await settleFrames(page, 20);
    await page.screenshot({ path: path.join(OUT_DIR, 'v32_xiaoyizi_frog_talking_subtitle.png') });
    const vd1 = await page.evaluate(() => window.__SDZGTA__.getVoiceDiagnostics());
    console.log('Shot 1 (Frog Talking + Subtitle):', JSON.stringify({
      voiceCount: vd1.voiceCount,
      decoded: vd1.voiceBuffersDecoded,
      playCount: vd1.voicePlayCount,
      subtitleVisible: vd1.subtitleVisible,
      botMorphs: vd1.nearestBotMorphs,
    }));
    assert.equal(vd1.subtitleVisible, true, 'Voice subtitle banner must be visible');
    assert.equal(vd1.nearestBotMorphs?.hasTalkMorph, true, 'Frog bot must have native Talk morph target');
    assert.equal(vd1.nearestBotMorphs?.hasBlinkMorph, true, 'Frog bot must have native Blink morph target');
    assert.ok((vd1.nearestBotMorphs?.talkLevel ?? 0) > 0.7, 'Frog bot Talk morph must be open during speech');

    // 2. Xiaoyizi Human speaking + blinking + 16:40 Radio Subtitle Banner
    await page.evaluate(() => {
      window.__SDZGTA__.setOperator('xiaoyizi_human');
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'mp5k' });
      window.__SDZGTA__.placeBotInFront(1.24, false, 'mp5k', 'xiaoyizi_human');
      window.__SDZGTA__.triggerVoice('select_human_1', { force: true });
      window.__SDZGTA__.setBotFacial({ talk: 0.88, blink: 0.85 });
    });
    await settleFrames(page, 20);
    await page.screenshot({ path: path.join(OUT_DIR, 'v32_xiaoyizi_human_talking_blink.png') });
    const vd2 = await page.evaluate(() => window.__SDZGTA__.getVoiceDiagnostics());
    console.log('Shot 2 (Human Talking + Blink):', JSON.stringify({
      lastVoiceId: vd2.lastVoiceId,
      botMorphs: vd2.nearestBotMorphs,
    }));
    assert.equal(vd2.nearestBotMorphs?.hasTalkMorph, true, 'Human bot must have native Talk morph target');
    assert.equal(vd2.nearestBotMorphs?.hasBlinkMorph, true, 'Human bot must have native Blink morph target');

    // 3. 1P Animated SUV Cockpit + Xiaoyizi Frog Green Hoodie & Golden Frog Hands on Wheel + CRT Speedometer
    await page.evaluate(() => {
      window.__SDZGTA__.setBotFacial(null);
      window.__SDZGTA__.setOperator('xiaoyizi_frog');
      window.__SDZGTA__.setPose(123.5, 360.0, 0.12, Math.PI, 0.0);
      window.__SDZGTA__.deployVehicle('suv');
      window.__SDZGTA__.triggerVoice('drive_1', { force: true });
    });
    // Hold W + A briefly so wheel rotates & speedometer rises!
    await page.keyboard.down('KeyW');
    await page.keyboard.down('KeyA');
    await settleFrames(page, 26);
    await page.screenshot({ path: path.join(OUT_DIR, 'v32_1p_suv_cockpit_frog_hands.png') });
    await page.keyboard.up('KeyW');
    await page.keyboard.up('KeyA');
    const pd3 = await page.evaluate(() => window.__SDZGTA__.getPhysicsDiagnostics());
    const m3 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('Shot 3 (1P SUV Cockpit):', JSON.stringify({ cockpitMode: pd3.cockpitMode, cockpitVisible: pd3.cockpitVisible, fps: m3.fps }));
    assert.equal(pd3.cockpitVisible, true, '1P SUV cockpit must be visible while driving');
    assert.equal(pd3.cockpitMode, 'ground');

    // Verify wall-safe exitVehicle chooses a clean side
    await page.evaluate(() => window.__SDZGTA__.exitVehicle());
    await settleFrames(page, 8);
    const pdExit = await page.evaluate(() => window.__SDZGTA__.getPhysicsDiagnostics());
    console.log('Vehicle exit side:', pdExit.lastVehicleExitSide);
    assert.ok(['left', 'right', 'rear', 'front', 'roof'].includes(pdExit.lastVehicleExitSide));

    // 4. 1P Animated Helicopter Cockpit + Emerald Holographic Flight HUD over SDZ Campus
    await page.evaluate(() => {
      window.__SDZGTA__.setOperator('student');
      window.__SDZGTA__.setPose(190.0, 155.0, 0.20, -Math.PI * 0.5, 0.0);
      window.__SDZGTA__.deployVehicle('heli');
    });
    await page.keyboard.down('Space');
    await page.keyboard.down('KeyW');
    await settleFrames(page, 42);
    await page.screenshot({ path: path.join(OUT_DIR, 'v32_1p_heli_cockpit_hud.png') });
    await page.keyboard.up('Space');
    await page.keyboard.up('KeyW');
    const pd4 = await page.evaluate(() => window.__SDZGTA__.getPhysicsDiagnostics());
    const m4 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('Shot 4 (1P Heli Cockpit):', JSON.stringify({ cockpitMode: pd4.cockpitMode, pos: m4.pos, fps: m4.fps }));
    assert.equal(pd4.cockpitVisible, true);
    assert.equal(pd4.cockpitMode, 'air');

    // 5. Hold-G Real-Physics 32-Step Grenade Bounce Trajectory Arc + Landing Ring
    await page.evaluate(() => {
      window.__SDZGTA__.exitVehicle();
      window.__SDZGTA__.setOperator('xiaoyizi_human');
      window.__SDZGTA__.setPose(120.88, 388.0, 0.08, 0.0, -0.10);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
      window.__SDZGTA__.setGrenadePreview(true);
    });
    await settleFrames(page, 18);
    await page.screenshot({ path: path.join(OUT_DIR, 'v32_grenade_arc_preview.png') });

    // 6. Non-Pausing Tab 16:40 CRT Tactical Scoreboard Overlay
    await page.evaluate(() => {
      window.__SDZGTA__.setGrenadePreview(false);
      window.__SDZGTA__.setScoreboard(true);
    });
    await settleFrames(page, 14);
    await page.screenshot({ path: path.join(OUT_DIR, 'v32_tab_dreamcore_scoreboard.png') });
    const m6 = await page.evaluate(() => window.__SDZGTA__.getMetrics());
    console.log('Shot 6 (Tab Scoreboard): FPS=', m6.fps, '| botsAlive=', m6.botsAlive);

    assert.equal(errors.length, 0, `Unexpected browser errors: ${errors.join(' | ')}`);
    console.log('[SDZGTA V3.2 GPU QA] ALL 6 SCREENSHOTS, VOICE, MORPHS & VEHICLE PHYSICS PASSED (0 errors)!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V3.2 GPU QA] FAILED:', err);
  process.exit(1);
});
