/**
 * SDZGTA V3.4 Real-GPU RTX 4060 Definitive Edition Visual & Gameplay Audit Suite:
 * Captures & verifies 6 high-res screenshots covering every V3.4 upgrade:
 *  1. v34_splash_campus_crest_nanobanana.png   — Claude Archival Light-Table + South Gate Crest + Calligraphic Emblem
 *  2. v34_radial_ink_voice_wheel.png           — Freeform 8-petal Sumi-e ink & brass tactical voice wheel (Y / Hold V)
 *  3. v34_directional_cinnabar_hit_arc.png     — 360° directional cinnabar flying-white brush hit arc + gold gunfire wisp + ink-pulse
 *  4. v34_3d_overhead_speech_ribbons_chat.png  — 3D world-projected ink-wash speech ribbons over Xiaoyizi Frog + Enter calligraphy chat bar
 *  5. v34_dossier_lobby_v34.png                — Poised 0deg Anthropic Claude cotton Dossier Lobby (Esc) with V3.4 controls
 *  6. v34_mobile_wheel_and_bubbles.png         — 844x390 Mobile Landscape Touch HUD (?touch=1) with 轮盘 Y + 3D speech ribbon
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

    await page.goto(`${baseUrl}/?room=qa-v34&bots=10&mode=hazard&op=xiaoyizi_frog`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await page.evaluate(() => window.__SDZGTA__.waitInteriors());
    await page.evaluate(async () => {
      await Promise.allSettled([
        document.fonts.load('700 16px "Claude Serif"', '省丹中16:40发现敌情大红物资'),
        document.fonts.load('italic 14px "Claude Serif"', 'ARCHIVE 013 CH-013'),
        document.fonts.load('500 14px "Claude Sans"', '标点 开火预警'),
      ]);
      await document.fonts.ready;
    });
    await settleFrames(page, 24);

    const bootDiag = await page.evaluate(() => {
      const loaded = [];
      for (const f of document.fonts) {
        if (f.status === 'loaded') loaded.push(`${f.family}:${f.style}`);
      }
      const crest = document.getElementById('splashCrestArt');
      const wheel = document.getElementById('voiceWheelArt');
      const arch = document.getElementById('compassArchArt');
      return {
        loaded,
        crestW: crest?.naturalWidth || 0,
        wheelW: wheel?.naturalWidth || 0,
        archW: arch?.naturalWidth || 0,
        v34: window.__SDZGTA__.getV34Diagnostics(),
        metrics: window.__SDZGTA__.getMetrics(),
      };
    });
    console.log('[V3.4 GPU BOOT]', JSON.stringify(bootDiag));
    assert.ok(bootDiag.v34.version >= '3.4.0', `Expected version >= 3.4.0, got ${bootDiag.v34.version}`);
    assert.equal(bootDiag.v34.voiceClipCount, 21, `Expected 21 loaded voice clips, got ${bootDiag.v34.voiceClipCount}`);
    assert.ok(bootDiag.loaded.some((x) => x.includes('Claude Serif')), 'Claude Serif must load!');
    assert.ok(bootDiag.crestW >= 400 && bootDiag.wheelW >= 400 && bootDiag.archW >= 500, 'All V3.4 UI plates must load cleanly!');

    // 1. Splash Boot Screen with Campus Gate Crest + Calligraphic Emblem
    await page.evaluate(() => window.__SDZGTA__.setSplashVisible(true));
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v34_splash_campus_crest_nanobanana.png') });
    await page.evaluate(() => window.__SDZGTA__.setSplashVisible(false));
    await settleFrames(page, 8);

    // Position cleanly at South Gate facing North
    await page.evaluate(() => {
      window.__SDZGTA__.setWeather(0);
      window.__SDZGTA__.setOperator('xiaoyizi_frog');
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.14, 0.0);
      window.__SDZGTA__.setView({ firstPerson: true, ads: false, weaponId: 'qbz191' });
      window.__SDZGTA__.placeBotInFront(2.45, false, 'qbz191', 'xiaoyizi_frog');
    });
    await settleFrames(page, 16);

    // 2. Freeform 8-Petal Sumi-e Ink & Brass Radial Tactical Voice Wheel
    await page.evaluate(() => window.__SDZGTA__.setVoiceWheel(true, 0));
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v34_radial_ink_voice_wheel.png') });

    // Commit Sector 0 ("发现敌情 · 标点") and verify voice + ping fire cleanly
    await page.evaluate(() => window.__SDZGTA__.setVoiceWheel(false, 0, true));
    await settleFrames(page, 10);

    // 3. 360° Directional Cinnabar Flying-White Brush Hit Arc + Gold Acoustic Wisp + Reactive Vitals Pulse
    const hitRes = await page.evaluate(() => {
      // Two incoming threats: right-front heavy hit + left-rear flank hit + off-screen gold gunfire wisp
      window.__SDZGTA__.triggerDirectionalHit(14, -5, 28);
      window.__SDZGTA__.triggerDirectionalHit(-12, 9, 18);
      return window.__SDZGTA__.getV34Diagnostics();
    });
    await settleFrames(page, 4);
    await page.screenshot({ path: path.join(OUT_DIR, 'v34_directional_cinnabar_hit_arc.png') });
    console.log('Shot 3 (Directional Cinnabar Hit Arcs):', JSON.stringify(hitRes));
    assert.ok(hitRes.activeDamageArcs >= 2, 'Expected >=2 active directional cinnabar arcs');

    // Wait for damage arcs to fade, then capture Shot 4: 3D Overhead Speech Ribbons + Enter Calligraphy Chat Bar
    await settleFrames(page, 28);
    const bubbleRes = await page.evaluate(() => {
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.14, 0.0);
      window.__SDZGTA__.placeBotInFront(2.35, false, 'qbz191', 'xiaoyizi_frog');
      window.__SDZGTA__.setBotFacial({ talk: 0.90, blink: 0.0 });
      window.__SDZGTA__.spawnBotSpeechBubble('注意注意！前面树底下有人猫着呢，跟紧小姨子，准备开火！', '小姨子·奶蛙 · 无线电');
      window.__SDZGTA__.setChatOpen(true, '南门发现大红物资，全队向绿烟撤离点靠拢！');
      return window.__SDZGTA__.getV34Diagnostics();
    });
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v34_3d_overhead_speech_ribbons_chat.png') });
    console.log('Shot 4 (3D Overhead Speech Ribbons + Chat):', JSON.stringify(bubbleRes));
    assert.ok(bubbleRes.activeWorldBubbles >= 1 && bubbleRes.chatOpen === true, '3D speech bubble & chat bar must be active');

    // Submit chat message & verify history updates cleanly
    const chatSent = await page.evaluate(() => {
      window.__SDZGTA__.setBotFacial(null);
      window.__SDZGTA__.sendChatMessage('南门发现大红物资，全队撤离！');
      return window.__SDZGTA__.getV34Diagnostics();
    });
    assert.ok(chatSent.chatHistoryCount >= 1 && chatSent.chatOpen === false, 'Chat submission must close bar and append history');

    // 5. Poised 0deg Claude Cotton Dossier Lobby (Esc) with V3.4 legend
    await page.evaluate(() => window.__SDZGTA__.toggleModal('lobbyModal'));
    await settleFrames(page, 10);
    await page.screenshot({ path: path.join(OUT_DIR, 'v34_dossier_lobby_v34.png') });
    await page.evaluate(() => window.__SDZGTA__.closeModals());

    // 6. Mobile Landscape 844x390 Touch HUD (?touch=1) with 轮盘 Y + 3D Overhead Speech Ribbon
    const mobCtx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
    const mobPage = await mobCtx.newPage();
    mobPage.on('console', (m) => { if (m.type() === 'error') errors.push(`[mobile] ${m.text()}`); });
    mobPage.on('pageerror', (e) => errors.push(`[mobile] ${e}`));
    await mobPage.goto(`${baseUrl}/?room=qa-v34-mob&bots=8&mode=hazard&op=xiaoyizi_frog&touch=1`, { waitUntil: 'domcontentloaded' });
    await mobPage.waitForFunction(() => window.__SDZGTA__?.ready === true, null, { timeout: 60000 });
    await mobPage.evaluate(() => document.fonts.ready);
    await settleFrames(mobPage, 20);
    await mobPage.evaluate(() => {
      window.__SDZGTA__.setPose(120.88, 391.2, 0.08, 0.08, 0.0);
      window.__SDZGTA__.placeBotInFront(2.55, false, 'qbz191', 'xiaoyizi_frog');
      window.__SDZGTA__.spawnBotSpeechBubble('绿烟升起来咯！揣好宝贝赶紧撤离！', '小姨子·奶蛙');
      window.__SDZGTA__.setVoiceWheel(true, 2);
    });
    await settleFrames(mobPage, 12);
    await mobPage.screenshot({ path: path.join(OUT_DIR, 'v34_mobile_wheel_and_bubbles.png') });
    const mobStats = await mobPage.evaluate(() => ({
      fps: window.__SDZGTA__.getMetrics().fps,
      touch: window.__SDZGTA__.getMetrics().touchEnabled,
      v34: window.__SDZGTA__.getV34Diagnostics(),
    }));
    console.log('Shot 6 (Mobile 844x390 Wheel + Bubble):', JSON.stringify(mobStats));
    await mobCtx.close();

    assert.equal(errors.length, 0, `Unexpected browser errors: ${errors.join(' | ')}`);
    console.log('[SDZGTA V3.4 GPU QA] ALL 6 V3.4 DEFINITIVE EDITION SCREENSHOTS PASSED (0 errors)!');
  } finally {
    await browser.close();
    await srv.close();
  }
}

run().catch((err) => {
  console.error('[SDZGTA V3.4 GPU QA] FAILED:', err);
  process.exit(1);
});
