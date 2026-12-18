/**
 * SDZGTA V3.1 零外部依赖 WebAudio 空间声学与机械枪械合成引擎
 * - 3 套程序化脉冲响应（IR）ConvolverNode 空间混响：outdoor（操场/练湖远楼回弹）、corridor（教学楼/013 教室砖混拍击反射）、hall（体育馆/成达大厅穹顶长残响）
 * - 5 把真枪分阶段机械换弹组音（magOut / magIn / boltPull / boltRelease / hkSlap / boltCycle）
 * - 物理黄铜弹壳 & 12ga 霰弹壳按材质（石材/金属/木地板/草地/水面）区分的多谐波金属弹跳声
 * - 枪声远近干湿比 + 击针清响 + 光学瞄具切换与屏息稳镜呼吸音
 */
export class ProceduralAudio {
  constructor() {
    this.ctx = null;
    this.noiseBuf = null;
    this.muted = false;
    this.masterGain = null;
    this.dryGain = null;
    this.reverbSend = null;
    this.wetGain = null;
    this.convolver = null;
    this.irBuffers = {};
    this.acousticZone = 'outdoor';
    this.shellBounceCount = 0;
    this.reloadStageCount = 0;
  }

  _buildImpulseResponse(durationSec, decayPow, earlyTaps, lpCutoff = 4800) {
    const sr = this.ctx.sampleRate;
    const len = Math.max(1, Math.round(sr * durationSec));
    const buf = this.ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let prev = 0;
      const alpha = Math.min(0.95, (2 * Math.PI * lpCutoff) / (sr + 2 * Math.PI * lpCutoff));
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, decayPow);
        const white = (Math.random() * 2 - 1) * env;
        // Single-pole lowpass so late tails warm up like real concrete/brick architecture
        prev += alpha * (white - prev);
        data[i] = prev * 0.45;
      }
      // Inject realistic early architectural slap reflections
      for (const [ms, amp] of earlyTaps) {
        const idx = Math.min(len - 2, Math.round((ms + ch * 2.4) * 0.001 * sr));
        if (idx > 0) {
          data[idx] += amp * (ch === 0 ? 1 : -0.92);
          data[idx + 1] += amp * 0.45;
        }
      }
    }
    return buf;
  }

  unlock() {
    if (this.muted) return;
    if (!this.ctx && typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.44;
      this.masterGain.connect(this.ctx.destination);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 1.0;
      this.dryGain.connect(this.masterGain);

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 1.0;
      this.convolver = this.ctx.createConvolver();
      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.22;
      this.reverbSend.connect(this.convolver);
      this.convolver.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);

      // Synthesize 3 architectural impulse responses once (~1.5ms total CPU)
      this.irBuffers = {
        outdoor: this._buildImpulseResponse(0.46, 3.2, [[18, 0.28], [46, 0.22], [112, 0.30], [175, 0.16]], 3400),
        corridor: this._buildImpulseResponse(0.78, 2.3, [[8, 0.55], [19, 0.48], [34, 0.38], [58, 0.30], [92, 0.22]], 5200),
        hall: this._buildImpulseResponse(1.48, 1.85, [[14, 0.50], [32, 0.46], [64, 0.42], [118, 0.36], [195, 0.28]], 4200),
      };
      this.convolver.buffer = this.irBuffers[this.acousticZone] || this.irBuffers.outdoor;

      const len = Math.round(this.ctx.sampleRate * 0.6);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setAcousticZone(zone = 'outdoor') {
    const next = zone === 'hall' || zone === 'corridor' ? zone : 'outdoor';
    if (this.acousticZone === next) return;
    this.acousticZone = next;
    if (this.convolver && this.irBuffers[next]) {
      this.convolver.buffer = this.irBuffers[next];
    }
    if (this.wetGain && this.ctx) {
      const targetWet = next === 'hall' ? 0.56 : next === 'corridor' ? 0.38 : 0.20;
      this.wetGain.gain.setTargetAtTime(targetWet, this.ctx.currentTime, 0.08);
    }
  }

  setMuted(flag) {
    this.muted = !!flag;
    if (this.masterGain) this.masterGain.gain.value = this.muted ? 0 : 0.44;
  }

  _route(node, wetScale = 0.0) {
    node.connect(this.dryGain || this.masterGain);
    if (wetScale > 0.005 && this.reverbSend) {
      const send = this.ctx.createGain();
      send.gain.value = wetScale;
      node.connect(send);
      send.connect(this.reverbSend);
    }
  }

  playGunshot(weaponId, indoor = false, distance = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const atten = Math.max(0.04, 1 / (1 + distance * 0.032));
    const t = this.ctx.currentTime;
    const profiles = {
      qbz191: { freq: 1120, punch: 145, dur: 0.14, gain: 0.56, click: 3200 },
      akm: { freq: 740, punch: 96, dur: 0.19, gain: 0.70, click: 2400 },
      awm: { freq: 520, punch: 66, dur: 0.36, gain: 0.88, click: 1900 },
      s12k: { freq: 600, punch: 78, dur: 0.25, gain: 0.80, click: 2100 },
      mp5k: { freq: 1520, punch: 192, dur: 0.095, gain: 0.44, click: 3800 },
    };
    const p = profiles[weaponId] || profiles.qbz191;
    const wetAmt = indoor ? 0.82 : Math.min(0.75, 0.36 + distance * 0.008);

    // 1. Supersonic crack noise burst
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(p.freq * (indoor ? 1.15 : 1.0) * Math.max(0.45, 1 - distance * 0.004), t);
    bp.Q.value = indoor ? 1.25 : 0.82;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(p.gain * atten, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur * (indoor ? 1.35 : 1.0));
    src.connect(bp).connect(g);
    this._route(g, wetAmt);
    src.start(t);
    src.stop(t + p.dur * 1.5);

    // 2. Sub-bass chamber thump
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(p.punch, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + 0.095);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(p.gain * 0.74 * atten, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.115);
    osc.connect(og);
    this._route(og, wetAmt * 0.45);
    osc.start(t);
    osc.stop(t + 0.125);

    // 3. Close-up mechanical bolt/striker metallic ping (1P presence)
    if (distance < 3.5) {
      const mOsc = this.ctx.createOscillator();
      mOsc.type = 'sine';
      mOsc.frequency.setValueAtTime(p.click, t + 0.012);
      mOsc.frequency.exponentialRampToValueAtTime(p.click * 0.62, t + 0.048);
      const mg = this.ctx.createGain();
      mg.gain.setValueAtTime(0.0001, t + 0.012);
      mg.gain.exponentialRampToValueAtTime(0.11 * atten, t + 0.015);
      mg.gain.exponentialRampToValueAtTime(0.0001, t + 0.052);
      mOsc.connect(mg);
      this._route(mg, 0.18);
      mOsc.start(t + 0.012);
      mOsc.stop(t + 0.056);
    }
  }

  /**
   * 物理黄铜弹壳 / 12ga 霰弹壳触地弹跳声（按地面材质切换共振频率与阻尼）
   */
  playShellBounce(surface = 'stone', intensity = 1.0, isShotgun = false) {
    this.shellBounceCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const gainScale = Math.min(1.0, Math.max(0.15, intensity));

    if (surface === 'water') {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520 + Math.random() * 140, t);
      osc.frequency.exponentialRampToValueAtTime(1180, t + 0.055);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.07 * gainScale, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);
      osc.connect(g);
      this._route(g, 0.25);
      osc.start(t);
      osc.stop(t + 0.07);
      return;
    }

    const jitter = 0.94 + Math.random() * 0.12;
    const isSoft = surface === 'grass' || surface === 'dirt';
    const isWood = surface === 'wood';
    const dur = isSoft ? 0.028 : isWood ? 0.058 : isShotgun ? 0.048 : 0.095;
    const modes = isShotgun
      ? [[1320, 0.10], [2780, 0.06]]
      : isSoft
      ? [[2200, 0.04], [4100, 0.02]]
      : isWood
      ? [[2860, 0.08], [4920, 0.055], [7400, 0.025]]
      : [[3480, 0.11], [5940, 0.085], [8620, 0.048]];

    for (const [f, a] of modes) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(f * jitter * 0.97, t + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(a * gainScale, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      this._route(g, isSoft ? 0.05 : 0.28);
      osc.start(t);
      osc.stop(t + dur + 0.008);
    }
  }

  /**
   * 真实机械分步换弹 / 拉栓 / H&K Slap 声效组（零廉价方波，全部金属滤波器与冲击瞬态合成）
   */
  playReloadStage(stage = 'magOut', weaponId = 'qbz191') {
    this.reloadStageCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const isSteel = weaponId === 'akm' || weaponId === 'awm';

    const noiseClick = (delay, freq, q, dur, amp, wet = 0.2) => {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(freq, t + delay);
      bp.Q.value = q;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.exponentialRampToValueAtTime(amp, t + delay + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      src.connect(bp).connect(g);
      this._route(g, wet);
      src.start(t + delay);
      src.stop(t + delay + dur + 0.01);
    };

    const metalClack = (delay, f0, f1, dur, amp) => {
      const o = this.ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f0, t + delay);
      o.frequency.exponentialRampToValueAtTime(f1, t + delay + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.exponentialRampToValueAtTime(amp, t + delay + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      o.connect(g);
      this._route(g, 0.22);
      o.start(t + delay);
      o.stop(t + delay + dur + 0.01);
    };

    if (stage === 'magOut') {
      // Magazine catch release click + sliding friction out of magwell
      noiseClick(0.0, isSteel ? 2900 : 2100, 3.2, 0.025, 0.24);
      noiseClick(0.035, isSteel ? 1450 : 980, 1.8, 0.095, 0.16);
      metalClack(0.01, isSteel ? 1850 : 1240, 720, 0.038, 0.14);
    } else if (stage === 'magIn') {
      // Magwell guide slide + crisp seating latch snap + palm tap thump
      noiseClick(0.0, 1150, 1.6, 0.055, 0.15);
      noiseClick(0.055, isSteel ? 3200 : 2400, 3.6, 0.032, 0.30);
      metalClack(0.055, isSteel ? 2450 : 1680, 560, 0.048, 0.22);
      metalClack(0.06, 210, 82, 0.055, 0.28);
    } else if (stage === 'boltPull') {
      noiseClick(0.0, 2600, 2.2, 0.11, 0.22);
      metalClack(0.02, 1650, 2250, 0.06, 0.14);
      metalClack(0.095, 2900, 1200, 0.035, 0.18);
    } else if (stage === 'boltRelease') {
      noiseClick(0.0, 3300, 3.4, 0.045, 0.32);
      metalClack(0.0, 2800, 920, 0.05, 0.24);
      metalClack(0.018, 420, 130, 0.045, 0.22);
    } else if (stage === 'hkSlap') {
      // Iconic H&K MP5K palm slap + spring-loaded bolt slamming home!
      metalClack(0.0, 240, 76, 0.055, 0.34);
      noiseClick(0.005, 1650, 1.2, 0.035, 0.26);
      noiseClick(0.028, 3600, 3.8, 0.055, 0.38, 0.35);
      metalClack(0.030, 3250, 1120, 0.062, 0.28);
    } else if (stage === 'boltCycle') {
      // AWM precision bolt-action 4-beat cycle: lift -> pull -> push -> lock down
      metalClack(0.00, 2100, 1480, 0.032, 0.16);
      noiseClick(0.11, 2450, 2.5, 0.12, 0.22);
      metalClack(0.22, 2950, 1350, 0.035, 0.16);
      noiseClick(0.36, 2200, 2.3, 0.11, 0.21);
      metalClack(0.49, 2550, 920, 0.048, 0.24);
    }
  }

  playAdsClick(entering = true) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(entering ? 1380 : 920, t);
    bp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    src.connect(bp).connect(g);
    this._route(g, 0.08);
    src.start(t);
    src.stop(t + 0.085);
  }

  playBreathHold(holding = true) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(holding ? 680 : 520, t);
    bp.Q.value = 2.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(holding ? 0.075 : 0.055, t + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    src.connect(bp).connect(g);
    this._route(g, 0.0);
    src.start(t);
    src.stop(t + 0.36);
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
    osc.connect(g);
    this._route(g, 0.0);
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
      o2.connect(g2);
      this._route(g2, 0.15);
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
    lp.frequency.exponentialRampToValueAtTime(65, t + 0.44);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.92 * atten, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
    src.connect(lp).connect(g);
    this._route(g, 0.72);
    src.start(t);
    src.stop(t + 0.50);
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
    src.connect(lp).connect(g);
    this._route(g, this.acousticZone === 'outdoor' ? 0.08 : 0.34);
    src.start(t);
    src.stop(t + 0.12);
  }

  playReload(weaponId = 'qbz191') {
    this.playReloadStage('magOut', weaponId);
  }

  getAcousticDiagnostics() {
    return {
      zone: this.acousticZone,
      irReady: Object.keys(this.irBuffers),
      shellBounceCount: this.shellBounceCount,
      reloadStageCount: this.reloadStageCount,
    };
  }
}
