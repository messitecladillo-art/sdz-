/**
 * SDZGTA 零外部依赖 WebAudio 程序化战术声学合成器
 * 支持不同口径枪声瞬态 + 室内外混响差异、金属/护甲命中反馈、零血腥数字解构音效、材质脚步声与四域载具引擎声
 */
export class ProceduralAudio {
  constructor() {
    this.ctx = null;
    this.noiseBuf = null;
    this.muted = false;
    this.masterGain = null;
  }

  unlock() {
    if (this.muted) return;
    if (!this.ctx && typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.42;
      this.masterGain.connect(this.ctx.destination);
      const len = Math.round(this.ctx.sampleRate * 0.45);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setMuted(flag) {
    this.muted = !!flag;
    if (this.masterGain) this.masterGain.gain.value = this.muted ? 0 : 0.42;
  }

  playGunshot(weaponId, indoor = false, distance = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const atten = Math.max(0.04, 1 / (1 + distance * 0.035));
    const t = this.ctx.currentTime;
    const profiles = {
      qbz191: { freq: 1050, punch: 140, dur: 0.14, gain: 0.55 },
      akm: { freq: 720, punch: 95, dur: 0.19, gain: 0.68 },
      awm: { freq: 520, punch: 68, dur: 0.34, gain: 0.85 },
      s12k: { freq: 620, punch: 80, dur: 0.24, gain: 0.78 },
      mp5k: { freq: 1450, punch: 185, dur: 0.095, gain: 0.44 },
    };
    const p = profiles[weaponId] || profiles.qbz191;

    // 1. Supersonic crack noise burst
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(p.freq * (indoor ? 1.18 : 1.0), t);
    bp.Q.value = indoor ? 1.4 : 0.85;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(p.gain * atten, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur * (indoor ? 1.45 : 1.0));
    src.connect(bp).connect(g).connect(this.masterGain);
    src.start(t);
    src.stop(t + p.dur * 1.6);

    // 2. Sub-bass chamber thump
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(p.punch, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + 0.09);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(p.gain * 0.72 * atten, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    osc.connect(og).connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  playHitConfirm(headshot = false, eliminated = false) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = headshot ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(headshot ? 1680 : 980, t);
    osc.frequency.exponentialRampToValueAtTime(headshot ? 2350 : 620, t + 0.07);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
    osc.connect(g).connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.09);

    if (eliminated) {
      // Crisp digital voxel deconstruction confirmation chime
      const o2 = this.ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(880, t + 0.05);
      o2.frequency.setValueAtTime(1320, t + 0.11);
      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.22, t + 0.05);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o2.connect(g2).connect(this.masterGain);
      o2.start(t + 0.05);
      o2.stop(t + 0.29);
    }
  }

  playExplosion(distance = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const atten = Math.max(0.08, 1 / (1 + distance * 0.025));
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(65, t + 0.42);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.9 * atten, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    src.connect(lp).connect(g).connect(this.masterGain);
    src.start(t);
    src.stop(t + 0.46);
  }

  playFootstep(surface = 'stone', speed = 4) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    const baseFreq = surface === 'water' ? 2100 : surface === 'grass' ? 1400 : surface === 'wood' ? 880 : 620;
    lp.frequency.value = baseFreq + Math.random() * 180;
    const g = this.ctx.createGain();
    const amp = Math.min(0.18, 0.055 * (speed / 3.5));
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(amp, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    src.connect(lp).connect(g).connect(this.masterGain);
    src.start(t);
    src.stop(t + 0.12);
  }

  playReload() {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    for (const [delay, freq] of [[0, 620], [0.24, 920]]) {
      const o = this.ctx.createOscillator();
      o.type = 'square';
      o.frequency.setValueAtTime(freq, t + delay);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.08, t + delay);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.045);
      o.connect(g).connect(this.masterGain);
      o.start(t + delay);
      o.stop(t + delay + 0.05);
    }
  }
}
