import * as THREE from 'three';

/**
 * SDZGTA V2.0 写实梦核程序化高精 PBR 贴图工厂（单次生成并全局复用，零额外下载体积，零运行时 GC）
 * 包含：战术尼龙编织、中式高中蓝白校服外套织纹、拉丝CNC枪铁、胡桃木枪托纹、
 * 青花瓷云纹釉面、复古CRT扫描线梦核之眼屏幕、013晴空云影护目镜、逆时教室挂钟表盘、省丹中校园IC卡挂饰。
 */
const CACHE = {};

function makeCanvas(w, h) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, repeatX = 1, repeatY = 1, srgb = true) {
  if (!canvas) return null;
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

export function getDreamcoreTextures() {
  if (CACHE.ready) return CACHE;
  CACHE.ready = true;

  // 1. Tactical Cordura Nylon Ripstop (512x512)
  const cNylon = makeCanvas(256, 256);
  if (cNylon) {
    const ctx = cNylon.getContext('2d');
    ctx.fillStyle = '#38444e';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      for (let x = 0; x < 256; x += 4) {
        const hi = ((x + y) & 4) === 0;
        ctx.fillStyle = hi ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.09)';
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    for (let i = 0; i < 256; i += 16) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
    CACHE.nylon = toTex(cNylon, 3, 3, true);
    CACHE.nylonBump = toTex(cNylon, 3, 3, false);
  }

  // 2. Crisp Chinese High-School Track-Jacket Cloth (pale sky-blue + ivory athletic stripe)
  const cSchool = makeCanvas(256, 256);
  if (cSchool) {
    const ctx = cSchool.getContext('2d');
    ctx.fillStyle = '#dce6f0';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#2d5582';
    ctx.fillRect(0, 0, 256, 68);
    ctx.fillStyle = '#477bb5';
    ctx.fillRect(0, 68, 256, 16);
    ctx.fillStyle = '#f2f5f7';
    ctx.fillRect(0, 84, 256, 8);
    for (let y = 0; y < 256; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)';
      ctx.fillRect(0, y, 256, 1);
    }
    CACHE.schoolCloth = toTex(cSchool, 1, 1, true);
  }

  // 3. CNC Brushed Gunmetal
  const cMetal = makeCanvas(256, 256);
  if (cMetal) {
    const ctx = cMetal.getContext('2d');
    ctx.fillStyle = '#2b3138';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const y = (i * 53) % 256;
      const v = 36 + (i * 19) % 30;
      ctx.fillStyle = `rgba(${v},${v + 4},${v + 9},0.45)`;
      ctx.fillRect(0, y, 256, 1);
    }
    CACHE.gunmetal = toTex(cMetal, 2, 2, true);
    CACHE.gunmetalBump = toTex(cMetal, 2, 2, false);
  }

  // 4. Oiled Walnut Wood Grain (AKM Dreamcore Bell Edition)
  const cWood = makeCanvas(256, 256);
  if (cWood) {
    const ctx = cWood.getContext('2d');
    ctx.fillStyle = '#6f4022';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const wave = Math.sin(y * 0.14) * 14 + Math.cos(y * 0.05) * 9;
      ctx.fillStyle = y % 3 === 0 ? 'rgba(42,19,8,0.34)' : 'rgba(154,96,52,0.22)';
      ctx.fillRect(0, y, 256, 1.5);
      if (y % 14 === 0) {
        ctx.strokeStyle = 'rgba(32,14,6,0.32)';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(85, y + wave, 170, y - wave, 256, y);
        ctx.stroke();
      }
    }
    CACHE.walnut = toTex(cWood, 2, 1, true);
  }

  // 5. Qinghua Blue-and-White Porcelain Cloud Glaze (青花云纹)
  const cPorc = makeCanvas(256, 256);
  if (cPorc) {
    const ctx = cPorc.getContext('2d');
    ctx.fillStyle = '#f2f5f7';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#1f4f9c';
    ctx.lineWidth = 4;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const cx = 32 + c * 64 + (r % 2) * 18;
        const cy = 32 + r * 64;
        ctx.beginPath();
        ctx.arc(cx, cy, 16, 0.2, Math.PI * 1.45);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + 12, cy + 5, 10, Math.PI * 0.8, Math.PI * 2.1);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = '#2b6cb0';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 248);
    CACHE.porcelain = toTex(cPorc, 2, 2, true);
  }

  // 6. Vintage CRT Monitor Dreamcore Screen (Glowing Cyan Eye + Scanlines + 16:40)
  const cCRT = makeCanvas(256, 256);
  if (cCRT) {
    const ctx = cCRT.getContext('2d');
    const g = ctx.createRadialGradient(128, 118, 12, 128, 128, 130);
    g.addColorStop(0, '#134e63');
    g.addColorStop(0.65, '#072230');
    g.addColorStop(1, '#020b12');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    // Stylized Dreamcore phosphor eye
    ctx.strokeStyle = '#62f0ff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(36, 118);
    ctx.quadraticCurveTo(128, 42, 220, 118);
    ctx.quadraticCurveTo(128, 192, 36, 118);
    ctx.stroke();
    const iris = ctx.createRadialGradient(128, 118, 6, 128, 118, 40);
    iris.addColorStop(0, '#ffffff');
    iris.addColorStop(0.28, '#4ef2ff');
    iris.addColorStop(0.75, '#0e7fa3');
    iris.addColorStop(1, 'rgba(14,127,163,0)');
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.arc(128, 118, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#04121b';
    ctx.beginPath();
    ctx.arc(128, 118, 12, 0, Math.PI * 2);
    ctx.fill();
    // CRT telemetry text
    ctx.fillStyle = '#9ef7ff';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('SDZ-16:40  CH-013', 28, 224);
    // Phosphor scanlines
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    for (let y = 0; y < 256; y += 4) ctx.fillRect(0, y, 256, 2);
    CACHE.crtScreen = toTex(cCRT, 1, 1, true);
  }

  // 7. Dreamcore Sky-Cloud + 013 Holo Visor
  const cVisor = makeCanvas(256, 128);
  if (cVisor) {
    const ctx = cVisor.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, '#3e7cc2');
    g.addColorStop(0.55, '#8ac6eb');
    g.addColorStop(0.85, '#ffe0b3');
    g.addColorStop(1, '#5889b8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = 'rgba(255,252,245,0.72)';
    for (const [cx, cy, rx, ry] of [[65, 58, 44, 18], [132, 46, 56, 20], [198, 62, 42, 16]]) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(56, 232, 255, 0.85)';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('013 · 16:40', 54, 108);
    CACHE.cloudVisor = toTex(cVisor, 1, 1, true);
  }

  // 8. Retro Classroom Wall-Clock Face (Dreamcore Boss Head)
  const cClock = makeCanvas(256, 256);
  if (cClock) {
    const ctx = cClock.getContext('2d');
    ctx.fillStyle = '#f6f1e4';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#252930';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#1a1e24';
    ctx.font = 'bold 24px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let h = 1; h <= 12; h++) {
      const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(String(h), 128 + Math.cos(a) * 86, 128 + Math.sin(a) * 86);
    }
    ctx.fillStyle = '#b4232c';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('16:40 · SDZ', 128, 174);
    CACHE.clockFace = toTex(cClock, 1, 1, true);
  }

  // 9. Campus IC Card Weapon/Vest Charm (江苏省丹阳高级中学 · 013)
  const cCard = makeCanvas(128, 192);
  if (cCard) {
    const ctx = cCard.getContext('2d');
    ctx.fillStyle = '#f6f8fb';
    ctx.fillRect(0, 0, 128, 192);
    ctx.fillStyle = '#1b4f8c';
    ctx.fillRect(0, 0, 128, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('省丹中 · SDZ', 12, 34);
    ctx.fillStyle = '#38c7f5';
    ctx.fillRect(16, 68, 96, 56);
    ctx.fillStyle = '#0d2642';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('013', 38, 106);
    ctx.fillStyle = '#4a5568';
    ctx.font = '13px monospace';
    ctx.fillText('16:40 PASS', 20, 152);
    ctx.fillStyle = '#d4a63a';
    ctx.fillRect(16, 166, 36, 14);
    CACHE.icCard = toTex(cCard, 1, 1, true);
  }

  // 10. Natural Warm East-Asian Photorealistic Skin Tone (subtle pore & brow shading under helmet/balaclava)
  const cSkin = makeCanvas(128, 128);
  if (cSkin) {
    const ctx = cSkin.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, '#c89b79');
    g.addColorStop(0.45, '#deb493');
    g.addColorStop(1, '#cfa17e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 650; i++) {
      const x = (i * 47) % 128;
      const y = (i * 83) % 128;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(130,72,48,0.06)' : 'rgba(255,232,210,0.06)';
      ctx.fillRect(x, y, 2, 2);
    }
    CACHE.skinTone = toTex(cSkin, 1, 1, true);
  }

  // 11. Soft Fabric Crease / Micro-Wrinkle Bump Map (catches realistic 16:40 grazing rim-light on sleeves & pants)
  const cWrinkle = makeCanvas(256, 256);
  if (cWrinkle) {
    const ctx = cWrinkle.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      for (let x = 0; x < 256; x += 2) {
        const fold = Math.sin(y * 0.16 + Math.sin(x * 0.06) * 1.9) * 28
          + Math.cos(x * 0.11 - y * 0.09) * 16
          + (((x * 17 + y * 31) & 15) - 8);
        const v = Math.max(0, Math.min(255, Math.round(128 + fold)));
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    CACHE.clothWrinkleBump = toTex(cWrinkle, 2, 2, false);
  }

  // 12. Matte Full-Grain Tactical Boot Leather & Carbon-Fiber Knuckle Weave
  const cLeather = makeCanvas(128, 128);
  if (cLeather) {
    const ctx = cLeather.getContext('2d');
    ctx.fillStyle = '#1b1f24';
    ctx.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 4) {
      for (let x = 0; x < 128; x += 4) {
        const hi = (((x >> 2) + (y >> 2)) & 1) === 0;
        ctx.fillStyle = hi ? 'rgba(255,255,255,0.065)' : 'rgba(0,0,0,0.12)';
        ctx.fillRect(x, y, 3, 3);
      }
    }
    CACHE.bootLeather = toTex(cLeather, 3, 3, true);
  }

  // 13. Tactical Digital Wristwatch Dial (16:40 · SDZ for 1P CS:GO left wrist)
  const cWatch = makeCanvas(128, 128);
  if (cWatch) {
    const ctx = cWatch.getContext('2d');
    ctx.fillStyle = '#07141d';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#38e8ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(64, 64, 54, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#38f2a8';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SDZ · OPS', 64, 38);
    ctx.fillStyle = '#6cf4ff';
    ctx.font = 'bold 34px monospace';
    ctx.fillText('16:40', 64, 76);
    ctx.fillStyle = '#ffbe4f';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('HR 74 · 013', 64, 102);
    CACHE.watchDial = toTex(cWatch, 1, 1, true);
  }

  return CACHE;
}

/**
 * V3.7 零上传 UV 偏移图集枪身侧置 OLED / 辉光管弹药计数贴图：
 * 一次性预烘焙 00..41 共 42 格 (6×7) 贴图，开枪时仅更新 tex.offset (0.0001ms)，
 * 彻底消除每次开枪触发 Chromium 2D Canvas -> WebGL2 同步纹理上传卡顿！
 */
const AMMO_ATLAS_CACHE = new Map();

export function createWeaponAmmoLCD(initialAmmo = 30, accent = '#38e8ff') {
  const lowThresh = Math.max(2, Math.ceil((initialAmmo || 30) * 0.25));
  const cacheKey = `${accent}:${lowThresh}`;
  let baseTex = AMMO_ATLAS_CACHE.get(cacheKey);
  if (baseTex === undefined) {
    const cols = 6;
    const rows = 7;
    const cw = 128;
    const ch = 64;
    const c = makeCanvas(cols * cw, rows * ch);
    if (!c) {
      AMMO_ATLAS_CACHE.set(cacheKey, null);
      return { texture: null, update: () => {} };
    }
    const ctx = c.getContext('2d');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 38px monospace';
    for (let n = 0; n < cols * rows; n++) {
      const col = n % cols;
      const row = Math.floor(n / cols);
      const x = col * cw;
      const y = row * ch;
      const isLow = n <= lowThresh;
      ctx.fillStyle = '#06131c';
      ctx.fillRect(x, y, cw, ch);
      ctx.strokeStyle = isLow ? '#ff4e38' : accent;
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 3, y + 3, cw - 6, ch - 6);
      ctx.fillStyle = isLow ? '#ff644e' : accent;
      ctx.fillText(String(n).padStart(2, '0'), x + 64, y + 34);
    }
    baseTex = new THREE.CanvasTexture(c);
    baseTex.colorSpace = THREE.SRGBColorSpace;
    baseTex.wrapS = THREE.ClampToEdgeWrapping;
    baseTex.wrapT = THREE.ClampToEdgeWrapping;
    baseTex.generateMipmaps = false;
    baseTex.minFilter = THREE.LinearFilter;
    baseTex.magFilter = THREE.LinearFilter;
    baseTex.needsUpdate = true;
    AMMO_ATLAS_CACHE.set(cacheKey, baseTex);
  }
  if (!baseTex) return { texture: null, update: () => {} };

  const tex = baseTex.clone();
  tex.image = baseTex.image;
  tex.repeat.set(1 / 6, 1 / 7);
  tex.needsUpdate = true;
  let lastVal = -999;

  function update(ammo) {
    const n = Math.max(0, Math.min(41, Math.round(ammo || 0)));
    if (n === lastVal) return;
    lastVal = n;
    const col = n % 6;
    const row = Math.floor(n / 6);
    tex.offset.set(col / 6, 1 - (row + 1) / 7);
  }
  update(initialAmmo);
  return { texture: tex, update };
}
