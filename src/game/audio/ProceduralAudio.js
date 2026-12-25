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
    this.whizCount = 0;
    this.armorBreakCount = 0;
    this.hitConfirmCount = 0;
    this.headshotConfirmCount = 0;
    this.meleeSwingCount = 0;
    this.plateInsertCount = 0;
    this.stunCount = 0;
    this.turretShotCount = 0;
    this.turretOverheatCount = 0;
    this.inspectFoleyCount = 0;
    this.grenadePinCount = 0;
    this.grenadeBounceCount = 0;
    this.grenadeCookTickCount = 0;
    this.smokeHissCount = 0;
    this.stunConcussionCount = 0;
    this.tireBlowoutCount = 0;
    this.rotorFailureCount = 0;
    this.highlightChimeCount = 0;
    this.glassShatterCount = 0;
    this.doorSplinterCount = 0;
    this.fastRopeCount = 0;
    this.tireScreechCount = 0;
    this.lightSwitchCount = 0;
    this.vaultMantleCount = 0;
    this.foliageRustleCount = 0;
    this.coverMountCount = 0;
    this.waterStrokeCount = 0;
    this.ricochetCount = 0;
    this.knifeDrawCount = 0;
    this.ziplineSlideCount = 0;
    this.trafficHornCount = 0;
    this._lastTrafficHornAt = 0;
    this._lastScreechAt = 0;
    this._lastFoliageAt = 0;
    this._lastWaterStrokeAt = 0;
    this._lastRicochetAt = 0;
    this._lastWhizAt = 0;
    this._lastCanalHornAt = 0;
    this._lastCanalLapAt = 0;
    this._prevTrainAtStation = false;
    this.danyangAmbienceChimes = 0;

    // V3.2 Xiaoyizi VoiceBank + Real-Time WebAudio Analyser Lip-Sync + 4-Domain Vehicle Engine Audio
    this.voiceManifest = null;
    this.voiceClipsById = new Map();
    this.voiceClipsByCat = new Map();
    this.voiceRawBytes = new Map();
    this.voiceBuffers = new Map();
    this.voiceGain = null;
    this.voiceAnalyser = null;
    this.voiceTimeDomain = null;
    this._activeVoiceSource = null;
    this._voiceCooldowns = new Map();
    this._voiceGlobalCooldownUntil = 0;
    this._simVoiceTimer = 0;
    this._simVoiceDur = 0;
    this._simVoicePhase = 0;
    this._voiceAmpSmooth = 0;
    this.voicePlayCount = 0;
    this.lastVoiceClip = null;
    this._vehAudio = null;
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

      // Real-time voice bus with AnalyserNode for 3D Talk morph lip-sync
      this.voiceGain = this.ctx.createGain();
      this.voiceGain.gain.value = 1.15;
      this.voiceAnalyser = this.ctx.createAnalyser();
      this.voiceAnalyser.fftSize = 256;
      this.voiceAnalyser.smoothingTimeConstant = 0.42;
      this.voiceTimeDomain = new Uint8Array(this.voiceAnalyser.fftSize);
      this.voiceGain.connect(this.voiceAnalyser);
      this.voiceAnalyser.connect(this.dryGain);
      const voiceWet = this.ctx.createGain();
      voiceWet.gain.value = 0.16;
      this.voiceGain.connect(voiceWet);
      voiceWet.connect(this.reverbSend);

      // Decode any already-prefetched MP3 buffers asynchronously
      this._decodePendingVoices();
    }
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  async preloadVoices(basePath = '/assets/voices') {
    if (typeof fetch === 'undefined') return null;
    if (this.voiceManifest) return this.voiceManifest;
    try {
      const resp = await fetch(`${basePath}/manifest.json`, { cache: 'no-cache' });
      if (!resp.ok) return null;
      const manifest = await resp.json();
      this.voiceManifest = manifest;
      this.voiceClipsById.clear();
      this.voiceClipsByCat.clear();
      for (const clip of manifest.clips || []) {
        this.voiceClipsById.set(clip.id, clip);
        if (!this.voiceClipsByCat.has(clip.category)) this.voiceClipsByCat.set(clip.category, []);
        this.voiceClipsByCat.get(clip.category).push(clip);
      }
      // Prefetch lightweight MP3 clips (~220KB total) so voice callouts trigger with zero delay
      await Promise.all(
        (manifest.clips || []).map(async (clip) => {
          try {
            const url = clip.file.startsWith('/') ? clip.file : `/${clip.file}`;
            const r = await fetch(url);
            if (!r.ok) return;
            const ab = await r.arrayBuffer();
            this.voiceRawBytes.set(clip.id, ab);
          } catch {}
        })
      );
      if (this.ctx) this._decodePendingVoices();
      return manifest;
    } catch {
      return null;
    }
  }

  _decodePendingVoices() {
    if (!this.ctx) return;
    for (const [id, raw] of this.voiceRawBytes) {
      if (this.voiceBuffers.has(id) || !raw) continue;
      const copy = raw.slice(0);
      this.ctx.decodeAudioData(copy).then((buf) => {
        this.voiceBuffers.set(id, buf);
      }).catch(() => {});
    }
  }

  _pickVoiceClip(categoryOrId) {
    if (!categoryOrId) return null;
    if (this.voiceClipsById.has(categoryOrId)) return this.voiceClipsById.get(categoryOrId);
    const list = this.voiceClipsByCat.get(categoryOrId);
    if (!list || list.length === 0) return null;
    if (list.length === 1) return list[0];
    const filtered = list.filter((c) => c.id !== this.lastVoiceClip?.id);
    const pool = filtered.length > 0 ? filtered : list;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  playVoice(categoryOrId, opts = {}) {
    const clip = this._pickVoiceClip(categoryOrId);
    if (!clip) return null;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const force = !!opts.force;
    const distance = Math.max(0, Number(opts.distance) || 0);
    const cooldownMs = opts.cooldownMs ?? 1200;

    if (!force) {
      if (now < this._voiceGlobalCooldownUntil) return null;
      const catUntil = this._voiceCooldowns.get(clip.category) || 0;
      if (now < catUntil) return null;
    }

    this._voiceCooldowns.set(clip.category, now + cooldownMs);
    this._voiceGlobalCooldownUntil = now + 380;
    this.voicePlayCount++;
    this.lastVoiceClip = clip;

    // Start deterministic syllable-cadence lip-sync timer as fallback / envelope partner
    const dur = Math.max(1.2, Number(clip.durationSec) || 2.4);
    if (distance < 6 || !opts.remote) {
      this._simVoiceDur = dur;
      this._simVoiceTimer = dur;
      this._simVoicePhase = 0;
    }

    opts.onSubtitle?.(clip, opts.speakerName || '小姨子');

    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.voiceGain) {
      return clip;
    }

    const playDecoded = (audioBuf) => {
      if (!audioBuf || this.muted || !this.ctx || this.ctx.state !== 'running') return;
      if (distance < 2.0 && !opts.remote && this._activeVoiceSource) {
        try { this._activeVoiceSource.stop(); } catch {}
        this._activeVoiceSource = null;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = audioBuf;
      const g = this.ctx.createGain();
      const atten = Math.max(0.12, 1 / (1 + distance * 0.045));
      g.gain.value = atten;
      src.connect(g);
      if (distance < 6.0 && !opts.remote) {
        g.connect(this.voiceGain);
        this._activeVoiceSource = src;
        src.onended = () => {
          if (this._activeVoiceSource === src) this._activeVoiceSource = null;
        };
      } else {
        this._route(g, Math.min(0.65, 0.24 + distance * 0.01));
      }
      src.start();
    };

    const cached = this.voiceBuffers.get(clip.id);
    if (cached) {
      playDecoded(cached);
    } else {
      const raw = this.voiceRawBytes.get(clip.id);
      if (raw) {
        this.ctx.decodeAudioData(raw.slice(0)).then((buf) => {
          this.voiceBuffers.set(clip.id, buf);
          playDecoded(buf);
        }).catch(() => {});
      } else if (typeof fetch !== 'undefined') {
        const url = clip.file.startsWith('/') ? clip.file : `/${clip.file}`;
        fetch(url).then((r) => (r.ok ? r.arrayBuffer() : null)).then((ab) => {
          if (!ab || !this.ctx) return;
          this.voiceRawBytes.set(clip.id, ab);
          return this.ctx.decodeAudioData(ab.slice(0)).then((buf) => {
            this.voiceBuffers.set(clip.id, buf);
            playDecoded(buf);
          });
        }).catch(() => {});
      }
    }
    return clip;
  }

  getVoiceAmplitude(dt = 0.016) {
    let liveAmp = 0;
    if (this.ctx && this.ctx.state === 'running' && this.voiceAnalyser && this.voiceTimeDomain && !this.muted) {
      this.voiceAnalyser.getByteTimeDomainData(this.voiceTimeDomain);
      let sumSq = 0;
      for (let i = 0; i < this.voiceTimeDomain.length; i++) {
        const v = (this.voiceTimeDomain[i] - 128) / 128;
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / this.voiceTimeDomain.length);
      liveAmp = Math.min(1.0, Math.max(0.0, (rms - 0.012) * 5.2));
    }

    let simAmp = 0;
    if (this._simVoiceTimer > 0) {
      this._simVoiceTimer = Math.max(0, this._simVoiceTimer - dt);
      this._simVoicePhase += dt;
      const envFade = Math.min(1, this._simVoiceTimer / 0.22);
      const syll = 0.42 + 0.44 * Math.abs(Math.sin(this._simVoicePhase * 13.8)) * (0.62 + 0.38 * Math.cos(this._simVoicePhase * 5.4));
      simAmp = syll * envFade;
    }

    const target = liveAmp > 0.03 ? Math.max(liveAmp, simAmp * 0.25) : simAmp;
    this._voiceAmpSmooth += (target - this._voiceAmpSmooth) * Math.min(1, dt * 22);
    if (this._voiceAmpSmooth < 0.004) this._voiceAmpSmooth = 0;
    return this._voiceAmpSmooth;
  }

  _ensureVehicleAudio() {
    if (this._vehAudio || !this.ctx || !this.noiseBuf) return;
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 50;
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 100;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 280;
    lp.Q.value = 1.4;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.0001;

    osc1.connect(lp);
    osc2.connect(lp);
    lp.connect(gain);
    gain.connect(this.dryGain || this.masterGain);

    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = this.noiseBuf;
    noiseSrc.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 800;
    bp.Q.value = 1.1;
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.value = 0.0001;
    noiseSrc.connect(bp).connect(noiseGain).connect(this.dryGain || this.masterGain);

    osc1.start();
    osc2.start();
    noiseSrc.start();
    this._vehAudio = { osc1, osc2, lp, gain, noiseSrc, bp, noiseGain, active: false };
  }

  updateVehicleAudio(dt, vehicle, isDriving) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (!isDriving || !vehicle || this.muted) {
      if (this._vehAudio && this._vehAudio.active) {
        const t = this.ctx.currentTime;
        this._vehAudio.gain.gain.setTargetAtTime(0.0001, t, 0.08);
        this._vehAudio.noiseGain.gain.setTargetAtTime(0.0001, t, 0.08);
        this._vehAudio.active = false;
      }
      return;
    }

    this._ensureVehicleAudio();
    const va = this._vehAudio;
    if (!va) return;
    va.active = true;
    const t = this.ctx.currentTime;
    const spd = Math.abs(vehicle.speed || 0);
    const domain = vehicle.domain || 'ground';

    if (domain === 'air') {
      const f1 = 21 + Math.min(28, spd * 0.6);
      const f2 = 138 + spd * 3.4;
      va.osc1.frequency.setTargetAtTime(f1, t, 0.06);
      va.osc2.frequency.setTargetAtTime(f2, t, 0.06);
      va.lp.frequency.setTargetAtTime(360 + spd * 18, t, 0.08);
      va.gain.gain.setTargetAtTime(0.11 + Math.min(0.06, spd * 0.002), t, 0.08);
      va.bp.frequency.setTargetAtTime(420 + spd * 22, t, 0.08);
      va.noiseGain.gain.setTargetAtTime(0.06 + Math.min(0.06, spd * 0.002), t, 0.08);
    } else if (domain === 'water') {
      va.osc1.frequency.setTargetAtTime(56 + spd * 5.0, t, 0.06);
      va.osc2.frequency.setTargetAtTime(112 + spd * 9.5, t, 0.06);
      va.lp.frequency.setTargetAtTime(320 + spd * 26, t, 0.08);
      va.gain.gain.setTargetAtTime(0.08 + Math.min(0.06, spd * 0.003), t, 0.08);
      va.bp.frequency.setTargetAtTime(920 + spd * 42, t, 0.08);
      va.noiseGain.gain.setTargetAtTime(0.02 + Math.min(0.10, spd * 0.006), t, 0.08);
    } else if (domain === 'space') {
      va.osc1.frequency.setTargetAtTime(108 + spd * 4.8, t, 0.06);
      va.osc2.frequency.setTargetAtTime(216 + spd * 9.6, t, 0.06);
      va.lp.frequency.setTargetAtTime(680 + spd * 38, t, 0.08);
      va.gain.gain.setTargetAtTime(0.09 + Math.min(0.07, spd * 0.0018), t, 0.08);
      va.bp.frequency.setTargetAtTime(1580 + spd * 46, t, 0.08);
      va.noiseGain.gain.setTargetAtTime(0.03 + Math.min(0.07, spd * 0.0018), t, 0.08);
    } else {
      // Ground SUV / Car engine rumble + tire wind
      const rpmPitch = 44 + spd * 4.6;
      va.osc1.frequency.setTargetAtTime(rpmPitch, t, 0.05);
      va.osc2.frequency.setTargetAtTime(rpmPitch * 2.02, t, 0.05);
      va.lp.frequency.setTargetAtTime(210 + spd * 28, t, 0.06);
      va.gain.gain.setTargetAtTime(0.075 + Math.min(0.075, spd * 0.004), t, 0.07);
      va.bp.frequency.setTargetAtTime(620 + spd * 32, t, 0.08);
      va.noiseGain.gain.setTargetAtTime(Math.min(0.06, spd * 0.0028), t, 0.08);
    }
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
      qbz191: { freq: 1220, body: 340, punch: 142, dur: 0.16, gain: 0.72, subGain: 0.80, click: 3200, tail: 0.32 },
      akm:    { freq: 820,  body: 270, punch: 124, dur: 0.21, gain: 0.86, subGain: 0.92, click: 2400, tail: 0.38 },
      awm:    { freq: 580,  body: 215, punch: 148, dur: 0.42, gain: 1.05, subGain: 1.12, click: 1900, tail: 0.56 },
      s12k:   { freq: 640,  body: 235, punch: 136, dur: 0.28, gain: 0.96, subGain: 1.02, click: 2100, tail: 0.44 },
      mp5k:   { freq: 1620, body: 410, punch: 185, dur: 0.11, gain: 0.58, subGain: 0.62, click: 3800, tail: 0.24 },
      qsz92:  { freq: 1750, body: 430, punch: 172, dur: 0.11, gain: 0.62, subGain: 0.66, click: 4200, tail: 0.26 },
    };
    const p = profiles[weaponId] || profiles.qbz191;
    const wetAmt = indoor ? 0.85 : Math.min(0.75, 0.38 + distance * 0.008);

    // Lazy cached soft-clip saturation curve for visceral transient ballistic snap (0 per-shot GC)
    if (!this._gunClipCurve) {
      const curve = new Float32Array(256);
      for (let i = 0; i < 256; i++) {
        const x = (i / 127.5) - 1;
        curve[i] = Math.tanh(x * 2.65);
      }
      this._gunClipCurve = curve;
    }

    // 1. Saturated supersonic muzzle-blast crack + low-mid propellant body
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(p.freq * (indoor ? 1.15 : 1.0) * Math.max(0.45, 1 - distance * 0.004), t);
    bp.Q.value = indoor ? 1.15 : 0.72;
    const bodyF = this.ctx.createBiquadFilter();
    bodyF.type = 'peaking';
    bodyF.frequency.setValueAtTime(p.body, t);
    bodyF.gain.setValueAtTime(distance < 4 ? 7.5 : 3.5, t);
    const shaper = this.ctx.createWaveShaper();
    shaper.curve = this._gunClipCurve;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(p.gain * atten, t + 0.0018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur * (indoor ? 1.38 : 1.05));
    src.connect(bp).connect(bodyF).connect(shaper).connect(g);
    this._route(g, wetAmt);
    src.start(t);
    src.stop(t + p.dur * 1.55);

    // 2. Chest-thumping sub-bass chamber pressure wave
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(p.punch, t);
    osc.frequency.exponentialRampToValueAtTime(26, t + (weaponId === 'awm' ? 0.165 : 0.105));
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(p.subGain * 0.82 * atten, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + (weaponId === 'awm' ? 0.185 : 0.125));
    osc.connect(og);
    this._route(og, wetAmt * 0.42);
    osc.start(t);
    osc.stop(t + (weaponId === 'awm' ? 0.20 : 0.135));

    // 3. Outdoor urban canyon slapback echo tail (audible boulevard reflection on high-caliber shots!)
    if (!indoor && distance < 14) {
      const tailSrc = this.ctx.createBufferSource();
      tailSrc.buffer = this.noiseBuf;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(weaponId === 'awm' ? 880 : 1050, t + 0.035);
      lp.frequency.exponentialRampToValueAtTime(240, t + p.tail);
      const tg = this.ctx.createGain();
      tg.gain.setValueAtTime(0.0001, t + 0.03);
      tg.gain.exponentialRampToValueAtTime((weaponId === 'awm' ? 0.28 : 0.18) * atten, t + 0.055);
      tg.gain.exponentialRampToValueAtTime(0.0001, t + p.tail);
      tailSrc.connect(lp).connect(tg);
      this._route(tg, 0.55);
      tailSrc.start(t + 0.03);
      tailSrc.stop(t + p.tail + 0.03);
    }

    // 4. Close-up mechanical bolt/striker metallic ping (1P presence)
    if (distance < 3.5) {
      const mOsc = this.ctx.createOscillator();
      mOsc.type = 'sine';
      mOsc.frequency.setValueAtTime(p.click, t + 0.010);
      mOsc.frequency.exponentialRampToValueAtTime(p.click * 0.62, t + 0.048);
      const mg = this.ctx.createGain();
      mg.gain.setValueAtTime(0.0001, t + 0.010);
      mg.gain.exponentialRampToValueAtTime(0.15 * atten, t + 0.014);
      mg.gain.exponentialRampToValueAtTime(0.0001, t + 0.054);
      mOsc.connect(mg);
      this._route(mg, 0.18);
      mOsc.start(t + 0.010);
      mOsc.stop(t + 0.058);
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
    this.hitConfirmCount++;
    if (headshot) this.headshotConfirmCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;

    if (headshot) {
      // V9.2 Dual-harmonic metallic helmet-bell dink (2520Hz + 3780Hz) + crisp impact crack
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2800, t);
      bp.Q.value = 1.8;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.28, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);
      nSrc.connect(bp).connect(ng);
      this._route(ng, 0.06);
      nSrc.start(t);
      nSrc.stop(t + 0.052);

      for (const [f0, f1, amp, dur] of [[2520, 2460, 0.27, 0.145], [3780, 3690, 0.19, 0.135]]) {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f0, t);
        osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(amp, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g);
        this._route(g, 0.09);
        osc.start(t);
        osc.stop(t + dur + 0.01);
      }
    } else {
      // V9.2 Tactile kevlar body thud (low punch + crisp mid tick)
      const thud = this.ctx.createOscillator();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(210, t);
      thud.frequency.exponentialRampToValueAtTime(92, t + 0.062);
      const gt = this.ctx.createGain();
      gt.gain.setValueAtTime(0.24, t);
      gt.gain.exponentialRampToValueAtTime(0.0001, t + 0.068);
      thud.connect(gt);
      this._route(gt, 0.02);
      thud.start(t);
      thud.stop(t + 0.072);

      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(980, t);
      osc.frequency.exponentialRampToValueAtTime(620, t + 0.065);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.26, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.078);
      osc.connect(g);
      this._route(g, 0.0);
      osc.start(t);
      osc.stop(t + 0.082);
    }

    if (eliminated) {
      // V9.2 Crystalline 3-note digital-voxel deconstruction elimination chord (880 -> 1320 -> 1760Hz)
      for (const [freq, delay, amp, dur] of [
        [880, 0.03, 0.21, 0.16],
        [1320, 0.085, 0.19, 0.18],
        [1760, 0.14, 0.17, 0.21],
      ]) {
        const o2 = this.ctx.createOscillator();
        o2.type = 'sine';
        o2.frequency.setValueAtTime(freq, t + delay);
        const g2 = this.ctx.createGain();
        g2.gain.setValueAtTime(0.0001, t + delay);
        g2.gain.linearRampToValueAtTime(amp, t + delay + 0.008);
        g2.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
        o2.connect(g2);
        this._route(g2, 0.16);
        o2.start(t + delay);
        o2.stop(t + delay + dur + 0.01);
      }
    }
  }

  /**
   * V3.7 Delta-Force Ceramic Ballistic Armor-Break Shatter Confirmation Sound
   */
  playArmorBreak() {
    this.armorBreakCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;

    // 1. Crisp ceramic plate crack transient (high-passed noise burst)
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(3400, t);
    hp.Q.value = 1.6;
    const gn = this.ctx.createGain();
    gn.gain.setValueAtTime(0.36, t);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    src.connect(hp).connect(gn);
    this._route(gn, 0.12);
    src.start(t);
    src.stop(t + 0.12);

    // 2. Dual crystalline shatter harmonic chimes (1850 Hz -> 2620 Hz)
    for (const [f0, f1, delay, amp] of [[1850, 1280, 0, 0.18], [2620, 1940, 0.024, 0.15]]) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f0, t + delay);
      osc.frequency.exponentialRampToValueAtTime(f1, t + delay + 0.09);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(amp, t + delay);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.105);
      osc.connect(g);
      this._route(g, 0.08);
      osc.start(t + delay);
      osc.stop(t + delay + 0.11);
    }
  }

  /**
   * V3.7 Stereo-Panned Supersonic Bullet N-Wave Crack + Doppler Whiz-By (PUBG / Tarkov near-miss immersion!)
   */
  playBulletWhiz(pan = 0, closeness = 0.6) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastWhizAt < 90) return;
    this._lastWhizAt = now;
    this.whizCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const gainScale = 0.18 + Math.max(0, Math.min(1, closeness)) * 0.30;

    let outNode = this.dryGain;
    let panner = null;
    if (typeof this.ctx.createStereoPanner === 'function') {
      panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.95, Math.min(0.95, pan));
      panner.connect(this.dryGain);
      outNode = panner;
    }

    // 1. Razor-sharp 22ms supersonic crack
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, t);
    bp.frequency.exponentialRampToValueAtTime(780, t + 0.024);
    bp.Q.value = 1.4;
    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(gainScale * 1.15, t);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
    src.connect(bp).connect(g1).connect(outNode);
    src.start(t);
    src.stop(t + 0.032);

    // 2. 85ms Doppler pitch-drop air whiz
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1650 + closeness * 450, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.088);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(1250, t);
    lp.Q.value = 2.6;
    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(gainScale * 0.42, t + 0.014);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.092);
    osc.connect(lp).connect(g2).connect(outNode);
    osc.start(t);
    osc.stop(t + 0.098);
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

  /**
   * V5.9 爪刀出鞘指环甩旋 + G10 掌心扣握拟音
   */
  playKnifeDraw() {
    this.knifeDrawCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    // 1. Metallic titanium sheath/ring slide shimmer
    const sh = this.ctx.createOscillator();
    sh.type = 'sine';
    sh.frequency.setValueAtTime(3100, t);
    sh.frequency.exponentialRampToValueAtTime(5300, t + 0.075);
    const shg = this.ctx.createGain();
    shg.gain.setValueAtTime(0.0001, t);
    shg.gain.exponentialRampToValueAtTime(0.11, t + 0.015);
    shg.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
    sh.connect(shg);
    this._route(shg, 0.14);
    sh.start(t);
    sh.stop(t + 0.09);

    // 2. Brass index-ring whip-spin whirr
    const sp = this.ctx.createOscillator();
    sp.type = 'triangle';
    sp.frequency.setValueAtTime(2450, t + 0.06);
    sp.frequency.exponentialRampToValueAtTime(1580, t + 0.22);
    const spg = this.ctx.createGain();
    spg.gain.setValueAtTime(0.0001, t + 0.06);
    spg.gain.exponentialRampToValueAtTime(0.10, t + 0.11);
    spg.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    sp.connect(spg);
    this._route(spg, 0.12);
    sp.start(t + 0.06);
    sp.stop(t + 0.25);

    // 3. Tactile G10 handle catch slap in palm
    const ct = this.ctx.createOscillator();
    ct.type = 'triangle';
    ct.frequency.setValueAtTime(210, t + 0.30);
    ct.frequency.exponentialRampToValueAtTime(92, t + 0.37);
    const ctg = this.ctx.createGain();
    ctg.gain.setValueAtTime(0.0001, t + 0.30);
    ctg.gain.exponentialRampToValueAtTime(0.16, t + 0.312);
    ctg.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
    ct.connect(ctg);
    this._route(ctg, 0.08);
    ct.start(t + 0.30);
    ct.stop(t + 0.39);
  }

  /**
   * V4.0+V5.9 近战爪刀三段连斩 / 重击背刺破风与材质铿锵声
   */
  playMeleeSwing(heavy = false, hitRole = null, comboIdx = 0, isBackstab = false) {
    this.meleeSwingCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const comboF0 = comboIdx === 1 ? 1240 : comboIdx === 2 ? 880 : 1020;
    const comboF1 = comboIdx === 1 ? 2920 : comboIdx === 2 ? 3250 : 2550;
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(heavy ? 580 : comboF0, t);
      bp.frequency.exponentialRampToValueAtTime(heavy ? 1980 : comboF1, t + (heavy ? 0.15 : 0.095));
      bp.Q.value = heavy ? 1.8 : 2.3;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(heavy ? 0.28 : 0.19, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (heavy ? 0.21 : 0.125));
      src.connect(bp).connect(g);
      this._route(g, 0.15);
      src.start(t);
      src.stop(t + 0.23);
    }

    // Subtle titanium razor tip harmonic whistle on heavy lunge & 3rd combo flourish
    if (heavy || comboIdx === 2) {
      const wh = this.ctx.createOscillator();
      wh.type = 'sine';
      wh.frequency.setValueAtTime(heavy ? 3600 : 3200, t + 0.01);
      wh.frequency.exponentialRampToValueAtTime(heavy ? 1850 : 2100, t + 0.13);
      const wg = this.ctx.createGain();
      wg.gain.setValueAtTime(0.0001, t + 0.01);
      wg.gain.exponentialRampToValueAtTime(heavy ? 0.085 : 0.055, t + 0.03);
      wg.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      wh.connect(wg);
      this._route(wg, 0.16);
      wh.start(t + 0.01);
      wh.stop(t + 0.15);
    }

    if (hitRole) {
      const o = this.ctx.createOscillator();
      const isMet = hitRole === 'armor' || hitRole === 'metal';
      o.type = isMet ? 'triangle' : 'sine';
      o.frequency.setValueAtTime(isMet ? 2450 : 540, t + 0.02);
      o.frequency.exponentialRampToValueAtTime(isMet ? 1120 : 180, t + 0.11);
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(isBackstab ? 0.34 : 0.28, t + 0.02);
      hg.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      o.connect(hg);
      this._route(hg, 0.25);
      o.start(t + 0.02);
      o.stop(t + 0.14);

      if (isBackstab) {
        // Resonant sub-impact + crystalline titanium chord on 210-dmg backstab!
        const sub = this.ctx.createOscillator();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(145, t + 0.015);
        sub.frequency.exponentialRampToValueAtTime(58, t + 0.16);
        const sg = this.ctx.createGain();
        sg.gain.setValueAtTime(0.32, t + 0.015);
        sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        sub.connect(sg);
        this._route(sg, 0.18);
        sub.start(t + 0.015);
        sub.stop(t + 0.19);

        const chime = this.ctx.createOscillator();
        chime.type = 'triangle';
        chime.frequency.setValueAtTime(3850, t + 0.02);
        chime.frequency.exponentialRampToValueAtTime(2200, t + 0.18);
        const cg = this.ctx.createGain();
        cg.gain.setValueAtTime(0.14, t + 0.02);
        cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
        chime.connect(cg);
        this._route(cg, 0.26);
        chime.start(t + 0.02);
        chime.stop(t + 0.20);
      }
    }
  }

  /**
   * V4.0 震爆闪光弹爆震与短暂耳鸣高音
   */
  playStunConcussion(closeness = 0.7) {
    this.stunCount++;
    this.stunConcussionCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const c = Math.max(0.15, Math.min(1, closeness));
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(2200, t);
    hp.Q.value = 0.9;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.82 * c, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    src.connect(hp).connect(g);
    this._route(g, 0.45);
    src.start(t);
    src.stop(t + 0.26);

    if (c > 0.25) {
      // V5.2 Dual-layer high-Q 2950 Hz + 4200 Hz retinal flashbang tinnitus decay
      for (const [freq, amp, dur] of [[2950, 0.048, 1.75], [4200, 0.032, 1.25]]) {
        const ring = this.ctx.createOscillator();
        ring.type = 'sine';
        ring.frequency.setValueAtTime(freq, t + 0.04);
        const rg = this.ctx.createGain();
        rg.gain.setValueAtTime(amp * c, t + 0.04);
        rg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        ring.connect(rg);
        this._route(rg, 0.0);
        ring.start(t + 0.04);
        ring.stop(t + dur + 0.04);
      }
    }
  }

  /**
   * V4.0 陶瓷防弹插板撕开魔术贴 + 插入胸挂锁止清脆声
   */
  playArmorPlateInsert() {
    this.plateInsertCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    // 1. Velcro rip
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2600, t);
    bp.Q.value = 1.8;
    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.0001, t);
    g1.gain.exponentialRampToValueAtTime(0.18, t + 0.025);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    src.connect(bp).connect(g1);
    this._route(g1, 0.08);
    src.start(t);
    src.stop(t + 0.26);

    // 2. Ceramic plate seating clack + strap snap at 0.36s & 0.62s
    for (const [delay, f0, f1, amp] of [[0.34, 1520, 620, 0.24], [0.62, 2100, 980, 0.20]]) {
      const o = this.ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f0, t + delay);
      o.frequency.exponentialRampToValueAtTime(f1, t + delay + 0.07);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(amp, t + delay);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.08);
      o.connect(g);
      this._route(g, 0.12);
      o.start(t + delay);
      o.stop(t + delay + 0.09);
    }
  }

  /**
   * V5.1 车载重机枪 / 六管加特林 / 25-30mm 遥控链炮声学合成（按距离衰减 + 枪管热谐波）
   */
  playTurretShot(turretId = 'hmg_127', heat = 0, distance = 0) {
    this.turretShotCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const distAtten = Math.max(0.08, 1 - Math.max(0, distance) / 195);
    const t = this.ctx.currentTime;
    const isGatling = turretId === 'm134_gatling';
    const isCannon = turretId === 'autocannon_25' || turretId === 'orbital_cannon';
    const dur = isGatling ? 0.052 : isCannon ? 0.145 : 0.112;

    // Punchy low-end breech thump / rotary buzz
    const osc = this.ctx.createOscillator();
    osc.type = isGatling ? 'sawtooth' : isCannon ? 'triangle' : 'sawtooth';
    const fStart = isGatling ? 168 + heat * 36 : isCannon ? 104 : 132 + heat * 18;
    const fEnd = isGatling ? 92 : isCannon ? 34 : 44;
    osc.frequency.setValueAtTime(fStart, t);
    osc.frequency.exponentialRampToValueAtTime(fEnd, t + dur);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime((isGatling ? 0.24 : isCannon ? 0.44 : 0.36) * distAtten, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(og);
    this._route(og, isCannon ? 0.38 : 0.24);
    osc.start(t);
    osc.stop(t + dur + 0.015);

    // Metallic breech crack / high-pressure gas burst
    if (this.noiseBuf) {
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(isGatling ? 1280 : isCannon ? 720 : 960, t);
      bp.Q.value = isGatling ? 1.8 : 1.15;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime((isGatling ? 0.22 : isCannon ? 0.42 : 0.34) * distAtten, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.92);
      nSrc.connect(bp).connect(ng);
      this._route(ng, isCannon ? 0.42 : 0.28);
      nSrc.start(t);
      nSrc.stop(t + dur + 0.01);
    }
  }

  /**
   * V5.1 车载武器站过热锁止高压泄气冷却音
   */
  playTurretOverheat() {
    this.turretOverheatCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1950, t);
    bp.frequency.exponentialRampToValueAtTime(620, t + 0.48);
    bp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.32, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.50);
    src.connect(bp).connect(g);
    this._route(g, 0.22);
    src.start(t);
    src.stop(t + 0.52);
  }

  /**
   * V5.1 武器检视机械拟音（衣袖擦声 cloth / 拉栓压膛检查 check / 爪刀指环甩转与拉环轻响 spin）
   */
  playInspectFoley(kind = 'cloth') {
    this.inspectFoleyCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    if (kind === 'check') {
      for (const [delay, f0, f1, amp] of [[0.0, 2250, 1120, 0.18], [0.048, 1680, 820, 0.15]]) {
        const o = this.ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f0, t + delay);
        o.frequency.exponentialRampToValueAtTime(f1, t + delay + 0.045);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(amp, t + delay);
        g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.055);
        o.connect(g);
        this._route(g, 0.10);
        o.start(t + delay);
        o.stop(t + delay + 0.06);
      }
      return;
    }
    if (kind === 'ringSpin') {
      for (const [delay, f0, f1, amp] of [[0.0, 3200, 2150, 0.11], [0.075, 2900, 1920, 0.09]]) {
        const o = this.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(f0, t + delay);
        o.frequency.exponentialRampToValueAtTime(f1, t + delay + 0.075);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + delay);
        g.gain.exponentialRampToValueAtTime(amp, t + delay + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.085);
        o.connect(g);
        this._route(g, 0.14);
        o.start(t + delay);
        o.stop(t + delay + 0.09);
      }
      return;
    }
    if (kind === 'knifeCatch') {
      for (const [delay, f0, f1, amp] of [[0.0, 1850, 920, 0.13], [0.014, 220, 105, 0.18]]) {
        const o = this.ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f0, t + delay);
        o.frequency.exponentialRampToValueAtTime(f1, t + delay + 0.055);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(amp, t + delay);
        g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.065);
        o.connect(g);
        this._route(g, 0.10);
        o.start(t + delay);
        o.stop(t + delay + 0.07);
      }
      return;
    }
    if (kind === 'spin') {
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(2880, t);
      o.frequency.exponentialRampToValueAtTime(1720, t + 0.11);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g);
      this._route(g, 0.14);
      o.start(t);
      o.stop(t + 0.13);
    }
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(kind === 'spin' ? 1850 : 920, t);
      bp.Q.value = 1.4;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      src.connect(bp).connect(ng);
      this._route(ng, 0.08);
      src.start(t);
      src.stop(t + 0.12);
    }
  }

  /**
   * V5.1 投掷物拔出黄铜保险拉环 + 握片张力清脆声
   */
  playGrenadePinPull() {
    this.grenadePinCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(2680, t);
    o.frequency.exponentialRampToValueAtTime(1480, t + 0.06);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.20, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.068);
    o.connect(g);
    this._route(g, 0.10);
    o.start(t);
    o.stop(t + 0.075);

    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(3200, t);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.16, t + 0.012);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      src.connect(hp).connect(ng);
      this._route(ng, 0.08);
      src.start(t + 0.012);
      src.stop(t + 0.095);
    }
  }

  /**
   * V5.1 挥臂甩投呼啸风声
   */
  playGrenadeThrowWhoosh(speedScale = 1.0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    const s = Math.max(0.45, Math.min(1.2, speedScale));
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(540 * s, t);
    bp.frequency.exponentialRampToValueAtTime(220, t + 0.13);
    bp.Q.value = 1.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22 * s, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    src.connect(bp).connect(g);
    this._route(g, 0.10);
    src.start(t);
    src.stop(t + 0.15);
  }

  /**
   * V5.1 投掷物触碰墙面/地面/载具装甲金属弹跳清脆撞击声
   */
  playGrenadeBounce(role = 'stone', impactVel = 3.0) {
    this.grenadeBounceCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const amp = Math.max(0.07, Math.min(0.32, Math.abs(impactVel) / 10));
    const isMetal = role === 'metal' || role === 'armor';
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(isMetal ? 1480 : role === 'wood' ? 620 : 920, t);
    o.frequency.exponentialRampToValueAtTime(isMetal ? 520 : 320, t + 0.075);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
    o.connect(g);
    this._route(g, 0.22);
    o.start(t);
    o.stop(t + 0.09);
  }

  /**
   * V5.1 烟雾弹高压喷气持续嘶鸣声
   */
  playSmokeHiss(distance = 5) {
    this.smokeHissCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuf) return;
    const atten = Math.max(0.06, 1 - Math.max(0, distance) / 46);
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2200, t);
    bp.frequency.exponentialRampToValueAtTime(1280, t + 1.55);
    bp.Q.value = 1.35;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.24 * atten, t + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.60);
    src.connect(bp).connect(g);
    this._route(g, 0.30);
    src.start(t);
    src.stop(t + 1.64);
  }

  /**
   * V5.2 手雷按 R 弹开保险握片后的金属引信倒计时滴答音
   */
  playGrenadeCookTick(urgent = false) {
    this.grenadeCookTickCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(urgent ? 3200 : 2400, t);
    o.frequency.exponentialRampToValueAtTime(urgent ? 1800 : 1250, t + 0.026);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(urgent ? 0.19 : 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
    o.connect(g);
    this._route(g, 0.06);
    o.start(t);
    o.stop(t + 0.038);
  }

  /**
   * V5.3 载具爆胎泄气破响 + 金属轮毂触地刮擦声
   */
  playTireBlowout(distance = 4) {
    this.tireBlowoutCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.12, 1 - Math.max(0, distance) / 55);
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(980, t);
      bp.frequency.exponentialRampToValueAtTime(240, t + 0.18);
      bp.Q.value = 1.1;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.55 * atten, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.20);
      src.connect(bp).connect(g);
      this._route(g, 0.25);
      src.start(t);
      src.stop(t + 0.22);
    }
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(720, t + 0.02);
    o.frequency.exponentialRampToValueAtTime(260, t + 0.16);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.24 * atten, t + 0.02);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(og);
    this._route(og, 0.18);
    o.start(t + 0.02);
    o.stop(t + 0.19);
  }

  /**
   * V5.3 直升机尾旋翼击毁断裂 + 座舱三连警示蜂鸣
   */
  playRotorFailure(distance = 4) {
    this.rotorFailureCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.14, 1 - Math.max(0, distance) / 80);
    for (let i = 0; i < 3; i++) {
      const st = t + i * 0.12;
      const o = this.ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(i % 2 === 0 ? 1380 : 980, st);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18 * atten, st);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.085);
      o.connect(g);
      this._route(g, 0.15);
      o.start(st);
      o.stop(st + 0.092);
    }
  }

  /**
   * V5.3 16:40 高光击杀五声音阶（宫商角徵羽）连杀泛音钟声
   */
  playHighlightChime(streak = 1, isSpecial = false) {
    this.highlightChimeCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const root = pentatonic[Math.min(pentatonic.length - 1, Math.max(0, Math.round(streak) - 1))];
    const notes = isSpecial ? [[0.0, root, 0.16], [0.055, root * 1.5, 0.13], [0.0, 261.63, 0.11]] : [[0.0, root, 0.15], [0.05, root * 1.25, 0.10]];
    for (const [delay, freq, amp] of notes) {
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t + delay);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.exponentialRampToValueAtTime(amp, t + delay + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.42);
      o.connect(g);
      this._route(g, 0.24);
      o.start(t + delay);
      o.stop(t + delay + 0.45);
    }
  }

  /**
   * V5.5 玻璃击碎高音晶簇裂响（带通高噪 + 3 段错落晶振泛音）
   */
  playGlassShatter(distance = 4) {
    this.glassShatterCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.10, 1 - Math.max(0, distance) / 52);
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(3200, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.38 * atten, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      src.connect(hp).connect(g);
      this._route(g, 0.26);
      src.start(t);
      src.stop(t + 0.24);
    }
    const chimes = [[2850, 0.0, 0.14], [3620, 0.028, 0.12], [4480, 0.062, 0.09]];
    for (const [freq, delay, amp] of chimes) {
      const o = this.ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t + delay);
      o.frequency.exponentialRampToValueAtTime(freq * 0.72, t + delay + 0.11);
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(amp * atten, t + delay);
      og.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.12);
      o.connect(og);
      this._route(og, 0.22);
      o.start(t + delay);
      o.stop(t + delay + 0.13);
    }
  }

  /**
   * V5.5 木门/隔断击穿裂木闷响
   */
  playDoorSplinter(distance = 4) {
    this.doorSplinterCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.10, 1 - Math.max(0, distance) / 48);
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(860, t);
      bp.frequency.exponentialRampToValueAtTime(340, t + 0.14);
      bp.Q.value = 1.6;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.42 * atten, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      src.connect(bp).connect(g);
      this._route(g, 0.22);
      src.start(t);
      src.stop(t + 0.18);
    }
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(220, t);
    o.frequency.exponentialRampToValueAtTime(86, t + 0.11);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.28 * atten, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(og);
    this._route(og, 0.18);
    o.start(t);
    o.stop(t + 0.13);
  }

  /**
   * V5.5 低空直升机战术索降尼龙绳索摩擦呼啸音
   */
  playFastRope(distance = 0) {
    this.fastRopeCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.15, 1 - Math.max(0, distance) / 40);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1120, t);
    bp.frequency.exponentialRampToValueAtTime(640, t + 0.52);
    bp.Q.value = 2.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.26 * atten, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.56);
    src.connect(bp).connect(g);
    this._route(g, 0.18);
    src.start(t);
    src.stop(t + 0.60);
  }

  /**
   * V5.5 地面载具高速漂移轮胎尖啸（节流 240ms 防叠加破音）
   */
  playTireScreech(distance = 2) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastScreechAt < 240) return;
    this._lastScreechAt = now;
    this.tireScreechCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.10, 1 - Math.max(0, distance) / 45);
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(1240, t);
    o.frequency.exponentialRampToValueAtTime(980, t + 0.19);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1180, t);
    bp.Q.value = 5.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14 * atten, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);
    o.connect(bp).connect(g);
    this._route(g, 0.20);
    o.start(t);
    o.stop(t + 0.23);
  }

  /**
   * V5.6 载具大灯 / 直升机机腹战术探照灯双段继电器开关声
   */
  playLightSwitch(on = true) {
    this.lightSwitchCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const tones = on ? [[0, 1480, 960, 0.026], [0.028, 2420, 1980, 0.022]] : [[0, 1860, 1120, 0.024], [0.024, 980, 620, 0.024]];
    for (const [delay, f0, f1, dur] of tones) {
      const o = this.ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f0, t + delay);
      o.frequency.exponentialRampToValueAtTime(f1, t + delay + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.14, t + delay);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur + 0.01);
      o.connect(g);
      this._route(g, 0.08);
      o.start(t + delay);
      o.stop(t + delay + dur + 0.014);
    }
  }

  /**
   * V5.7 战术翻越 / 攀爬上墙手掌按压 + 战靴蹬壁 + 校服布料摩擦拟音
   */
  playVaultMantle(isMantle = false, surface = 'stone', distance = 0) {
    this.vaultMantleCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.12, 1 - Math.max(0, distance) / 26);

    // 1. Tactile palm-plant / boot-kick impact tuned to material (metal rail vs stone/wood ledge)
    const o = this.ctx.createOscillator();
    o.type = surface === 'metal' ? 'triangle' : 'sine';
    o.frequency.setValueAtTime(surface === 'metal' ? 340 : 190, t);
    o.frequency.exponentialRampToValueAtTime(surface === 'metal' ? 140 : 82, t + (isMantle ? 0.14 : 0.09));
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.24 * atten, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + (isMantle ? 0.17 : 0.11));
    o.connect(og);
    this._route(og, 0.16);
    o.start(t);
    o.stop(t + 0.18);

    // 2. Cloth whoosh & vault gear rustle
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(isMantle ? 920 : 1280, t);
      bp.frequency.exponentialRampToValueAtTime(520, t + 0.24);
      bp.Q.value = 1.4;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.001, t);
      ng.gain.exponentialRampToValueAtTime(0.16 * atten, t + 0.05);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + (isMantle ? 0.30 : 0.22));
      src.connect(bp).connect(ng);
      this._route(ng, 0.12);
      src.start(t);
      src.stop(t + 0.32);
    }
  }

  /**
   * V5.7 校园灌木绿篱穿梭枝叶沙沙摩擦声（180ms 节流）
   */
  playFoliageRustle(speed = 3.5, distance = 0) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastFoliageAt < 180) return;
    this._lastFoliageAt = now;
    this.foliageRustleCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.08, 1 - Math.max(0, distance) / 22) * Math.min(1.25, 0.35 + speed * 0.15);
    for (const [freq, q, gainScale] of [[1750, 2.2, 0.12], [3900, 3.0, 0.08]]) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(freq, t);
      bp.frequency.exponentialRampToValueAtTime(freq * 0.72, t + 0.22);
      bp.Q.value = q;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gainScale * atten, t + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      src.connect(bp).connect(g);
      this._route(g, 0.10);
      src.start(t);
      src.stop(t + 0.26);
    }
  }

  /**
   * V5.7 战术掩体架枪稳镜护木贴壁轻响
   */
  playCoverMount(on = true) {
    this.coverMountCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(on ? 230 : 175, t);
    o.frequency.exponentialRampToValueAtTime(on ? 105 : 85, t + 0.045);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.11, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    o.connect(g);
    this._route(g, 0.08);
    o.start(t);
    o.stop(t + 0.06);
  }

  /**
   * V5.7 砚池 / 练湖深水划水推进拟音（420ms 节流）
   */
  playWaterStroke(distance = 0) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastWaterStrokeAt < 420) return;
    this._lastWaterStrokeAt = now;
    this.waterStrokeCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running' || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.08, 1 - Math.max(0, distance) / 28);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(520, t);
    lp.frequency.exponentialRampToValueAtTime(210, t + 0.34);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.15 * atten, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
    src.connect(lp).connect(g);
    this._route(g, 0.14);
    src.start(t);
    src.stop(t + 0.40);
  }

  /**
   * V5.8 浅角跳弹金属擦刮啸叫拟音（80ms 节流）
   */
  playRicochetWhine(distance = 0) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastRicochetAt < 80) return;
    this._lastRicochetAt = now;
    this.ricochetCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const atten = Math.max(0.06, 1 - Math.max(0, distance) / 48);
    const o1 = this.ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.setValueAtTime(3100, t);
    o1.frequency.exponentialRampToValueAtTime(1180, t + 0.24);
    const o2 = this.ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(4400, t);
    o2.frequency.exponentialRampToValueAtTime(1750, t + 0.20);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14 * atten, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o1.connect(g);
    o2.connect(g);
    this._route(g, 0.22);
    o1.start(t);
    o2.start(t);
    o1.stop(t + 0.26);
    o2.stop(t + 0.22);
  }

  /**
   * V8.6 丹阳全城零外链程序化声景（运河水波/远距货船低沉汽笛 + 丹阳站二股道动车进站三音提示）
   */
  updateDanyangAmbience(dt, playerPos, trainAtStation = false) {
    if (!playerPos) return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const nearStation = Math.hypot(playerPos.x - 1076.26, playerPos.z - -1375.04) < 165;
    if (trainAtStation && !this._prevTrainAtStation && nearStation) {
      this.danyangAmbienceChimes++;
      if (!this.muted && this.ctx && this.ctx.state === 'running') {
        const t = this.ctx.currentTime;
        const notes = [783.99, 987.77, 1174.66]; // Classic 3-note Chinese HSR arrival chime (G5 -> B5 -> D6)
        notes.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + idx * 0.22);
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.0001, t + idx * 0.22);
          g.gain.exponentialRampToValueAtTime(0.055, t + idx * 0.22 + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.22 + 0.42);
          osc.connect(g);
          this._route(g, 0.35);
          osc.start(t + idx * 0.22);
          osc.stop(t + idx * 0.22 + 0.45);
        });
      }
    }
    this._prevTrainAtStation = Boolean(trainAtStation);

    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    if (Math.abs(playerPos.x) < 220 && Math.abs(playerPos.z) < 250) return;

    const nearCanal = playerPos.x > 1520 && playerPos.x < 2140 && playerPos.z > -880 && playerPos.z < 760;
    const nearLianLake = playerPos.x < -380 && playerPos.z > -1580 && playerPos.z < 360;
    if ((nearCanal || nearLianLake) && this.noiseBuf && now - this._lastCanalLapAt > 4800) {
      this._lastCanalLapAt = now;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(340, t);
      bp.Q.value = 1.6;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.026, t + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.56);
      src.connect(bp).connect(g);
      this._route(g, 0.28);
      src.start(t);
      src.stop(t + 0.58);
    }

    if (nearCanal && now - this._lastCanalHornAt > 22000) {
      this._lastCanalHornAt = now;
      const t = this.ctx.currentTime;
      for (const freq of [142, 178]) {
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(420, t);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.032, t + 0.22);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);
        osc.connect(lp).connect(g);
        this._route(g, 0.45);
        osc.start(t);
        osc.stop(t + 1.40);
      }
    }
  }

  /**
   * V9.0 跨街战术滑索高频钢缆滑轮风啸音效 (Zero external audio assets!)
   */
  playZiplineSlide(distance = 0) {
    this.ziplineSlideCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    const atten = Math.max(0.18, 1 - distance / 55);
    const t = this.ctx.currentTime;
    // Steel pulley harmonic whine ramping up
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(640, t);
    osc.frequency.exponentialRampToValueAtTime(1480, t + 0.34);
    osc.frequency.exponentialRampToValueAtTime(1120, t + 0.72);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1350, t);
    bp.Q.value = 3.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.075 * atten, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.76);
    osc.connect(bp).connect(g);
    this._route(g, 0.25);
    osc.start(t);
    osc.stop(t + 0.78);

    // Metallic clip snap + cable wind rush
    if (this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(2200, t);
      hp.Q.value = 1.4;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(0.065 * atten, t + 0.05);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.68);
      src.connect(hp).connect(ng);
      this._route(ng, 0.22);
      src.start(t);
      src.stop(t + 0.72);
    }
  }

  /**
   * V9.0 丹阳市政活态车流双音防撞警示喇叭 (410Hz + 515Hz dual-tone sedan horn)
   */
  playTrafficHorn(distance = 8) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastTrafficHornAt < 900) return;
    this._lastTrafficHornAt = now;
    this.trafficHornCount++;
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    if (distance > 95) return;
    const atten = Math.max(0.10, 1 - distance / 95);
    const t = this.ctx.currentTime;
    const pulses = [
      { off: 0.0, dur: 0.16 },
      { off: 0.22, dur: 0.24 },
    ];
    for (const p of pulses) {
      for (const freq of [410, 515]) {
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t + p.off);
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1680, t + p.off);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + p.off);
        g.gain.exponentialRampToValueAtTime(0.048 * atten, t + p.off + 0.015);
        g.gain.setValueAtTime(0.045 * atten, t + p.off + p.dur - 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + p.off + p.dur);
        osc.connect(lp).connect(g);
        this._route(g, 0.28);
        osc.start(t + p.off);
        osc.stop(t + p.off + p.dur + 0.02);
      }
    }
  }

  getAcousticDiagnostics() {
    return {
      zone: this.acousticZone,
      irReady: Object.keys(this.irBuffers),
      shellBounceCount: this.shellBounceCount,
      reloadStageCount: this.reloadStageCount,
      whizCount: this.whizCount,
      armorBreakCount: this.armorBreakCount,
      turretShotCount: this.turretShotCount,
      turretOverheatCount: this.turretOverheatCount,
      inspectFoleyCount: this.inspectFoleyCount,
      grenadePinCount: this.grenadePinCount,
      grenadeBounceCount: this.grenadeBounceCount,
      grenadeCookTickCount: this.grenadeCookTickCount,
      smokeHissCount: this.smokeHissCount,
      stunConcussionCount: this.stunConcussionCount,
      tireBlowoutCount: this.tireBlowoutCount,
      rotorFailureCount: this.rotorFailureCount,
      highlightChimeCount: this.highlightChimeCount,
      glassShatterCount: this.glassShatterCount,
      doorSplinterCount: this.doorSplinterCount,
      fastRopeCount: this.fastRopeCount,
      tireScreechCount: this.tireScreechCount,
      lightSwitchCount: this.lightSwitchCount,
      vaultMantleCount: this.vaultMantleCount,
      foliageRustleCount: this.foliageRustleCount,
      coverMountCount: this.coverMountCount,
      waterStrokeCount: this.waterStrokeCount,
      ricochetCount: this.ricochetCount,
      knifeDrawCount: this.knifeDrawCount,
      ziplineSlideCount: this.ziplineSlideCount,
      trafficHornCount: this.trafficHornCount,
      voiceCount: this.voiceClipsById.size,
      voiceBuffersDecoded: this.voiceBuffers.size,
      voicePlayCount: this.voicePlayCount,
      lastVoiceId: this.lastVoiceClip?.id || null,
      voiceAmp: +this._voiceAmpSmooth.toFixed(3),
      vehicleAudioActive: Boolean(this._vehAudio?.active),
    };
  }
}
