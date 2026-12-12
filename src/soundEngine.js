/**
 * 索拉雅星光塔羅占卜室 — 沉浸式主題配樂與 Web Audio 物理擬真音效引擎 (SorayaSoundEngine)
 * -----------------------------------------------------------------------------------------
 * 1. 主題配樂（Lyria 3.5 高音質立體聲器樂音軌）：
 *    - 支援雙緩衝等功率餘弦交叉淡入淡出（Equal-Power Cosine Crossfade Loop，無縫循環零斷點）
 *    - 支援七階段與索拉雅閉眼沉思（THINKING）動態低通濾波與音量呼吸混音（Stage-Adaptive Dynamic Mix）
 *    - 同時相容線上版靜態音檔與個人 Antigravity MCP App 按需載入（soraya_app_asset）
 * 2. 0ms 零延遲 Web Audio 物理擬真音效（Procedural Physical Foley & Arcane Harmonics）：
 *    - 3D 牌桌：散牌扇風聲、隨手指搓洗速度即時變化的絨布卡牌摩擦聲、收牌聚攏與疊齊聲、
 *      範例 C 由左至右立體聲絲帶抹牌刷卡聲、圓弧轉盤撥牌清脆紙張聲、抽牌靈光泛音、退場滑落聲
 *    - 冥想與翻牌劇場：長按牌組漸強的水晶頌缽共鳴、鬆手綻放星光琶音、暗場聚光燈低鳴、拿牌與正逆位翻牌和弦
 *    - 介面與條漫：索拉雅說話極輕柔羊皮紙微響、鑲金按鈕觸感、古書翻頁聲、條漫上滑浮現微光聲
 *    - 所有泛音與和弦皆自動對齊當前主題調性（原版 D Dorian ／ 聖誕主題 E Dorian 鋼片琴音色）
 */

const MUTE_STORAGE_KEY = 'SORAYA_AUDIO_MUTED_V1';
const LOOP_CROSSFADE_SEC = 3.4;

// 依據主題自動對齊和諧音階頻率（與 Lyria 3.5 生成調性一致）
const THEME_SCALES = {
  // D Dorian: D3, A3, D4, E4, F4, A4, C5, D5, E5
  default: {
    droneRoot: 146.83,
    droneFifth: 220.0,
    droneOct: 293.66,
    chimeNotes: [293.66, 329.63, 349.23, 440.0, 523.25, 587.33, 659.25],
    uprightChord: [293.66, 440.0, 587.33, 659.25], // D5 add9 open神秘溫暖
    reversedChord: [293.66, 349.23, 440.0, 523.25], // Dm7 沉靜內省
    celestaTint: false
  },
  // E Dorian / E minor: E3, B3, E4, F#4, G4, B4, D5, E5, F#5
  christmas: {
    droneRoot: 164.81,
    droneFifth: 246.94,
    droneOct: 329.63,
    chimeNotes: [329.63, 369.99, 392.0, 493.88, 587.33, 659.25, 739.99],
    uprightChord: [329.63, 493.88, 659.25, 739.99], // E5 add9 冬至星光鋼片琴和弦
    reversedChord: [329.63, 392.0, 493.88, 587.33], // Em7 冬夜靜思
    celestaTint: true
  }
};

function makeEqualPowerCurves(samples = 128) {
  const fadeIn = new Float32Array(samples);
  const fadeOut = new Float32Array(samples);
  for (let i = 0; i < samples; i++) {
    const u = i / (samples - 1);
    fadeIn[i] = Math.sin(u * Math.PI * 0.5);
    fadeOut[i] = Math.cos(u * Math.PI * 0.5);
  }
  return { fadeIn, fadeOut };
}

const { fadeIn: FADE_IN_CURVE, fadeOut: FADE_OUT_CURVE } = makeEqualPowerCurves(128);

export class SorayaSoundEngine {
  constructor({ theme = null } = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.bgmBusGain = null;
    this.bgmFilter = null;
    this.sfxBusGain = null;
    this.noiseBuffer = null;

    this.themeId = theme?.id || 'default';
    this.bgmUrl = theme?.audio?.bgmUrl || '';

    this.muted = this._readInitialMuted();
    this.unlocked = false;
    this.hiddenMuted = false;
    this.onMuteChange = null;

    // BGM 雙緩衝交叉循環狀態
    this.bgmBufferCache = new Map();
    this.bgmLoadingUrl = null;
    this.activeBgmUrl = '';
    this.activeBgmNodes = new Set();
    this.bgmLoopTimer = null;
    this.isBgmPlaying = false;

    // 階段混音目標值
    this.currentStage = '1_LOADING';
    this.isSorayaThinking = false;
    this.targetBgmGain = 0.30;
    this.targetBgmCutoff = 12000;

    // 連續洗牌絨布摩擦音效節點
    this.shuffleNoiseNode = null;
    this.shuffleFilter = null;
    this.shuffleGain = null;
    this.lastRustleGrainAt = 0;

    // 冥想長按水晶頌缽共鳴節點
    this.meditationNodes = null;
    this.isMeditationHolding = false;

    // 節流時間戳（避免高速觸發刺耳重疊）
    this.lastCarouselTickAt = 0;
    this.lastTypewriterAt = 0;
    this.lastPanelRevealAt = 0;

    this._bindUnlockAndVisibility();
  }

  _readInitialMuted() {
    try {
      return window.localStorage?.getItem(MUTE_STORAGE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  _saveMuted(val) {
    try {
      window.localStorage?.setItem(MUTE_STORAGE_KEY, val ? '1' : '0');
    } catch (_) {}
  }

  getScale() {
    return THEME_SCALES[this.themeId] || THEME_SCALES.default;
  }

  isMuted() {
    return this.muted;
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted);
    this._saveMuted(this.muted);

    if (!this.muted) {
      this.ensureUnlocked();
    }
    this._syncMasterVolume();

    if (!this.muted && this.unlocked && this.bgmUrl && !this.isBgmPlaying) {
      this._loadAndStartBgm(this.bgmUrl);
    }

    if (typeof this.onMuteChange === 'function') {
      this.onMuteChange(this.muted);
    }
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  _syncMasterVolume() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const shouldSilence = this.muted || this.hiddenMuted;
    const target = shouldSilence ? 0.00001 : 1.0;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(target, now, 0.065);
  }

  _initContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // 主輸出匯流排（帶柔和防爆音壓限器）
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 3.5;
    compressor.attack.value = 0.006;
    compressor.release.value = 0.22;
    compressor.connect(ctx.destination);

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0.00001 : 1.0;
    this.masterGain.connect(compressor);

    // BGM 匯流排（含階段動態溫暖低通濾波器）
    this.bgmFilter = ctx.createBiquadFilter();
    this.bgmFilter.type = 'lowpass';
    this.bgmFilter.frequency.value = this.targetBgmCutoff;
    this.bgmFilter.Q.value = 0.55;

    this.bgmBusGain = ctx.createGain();
    this.bgmBusGain.gain.value = this.targetBgmGain;
    this.bgmFilter.connect(this.bgmBusGain);
    this.bgmBusGain.connect(this.masterGain);

    // SFX 匯流排
    this.sfxBusGain = ctx.createGain();
    this.sfxBusGain.gain.value = 0.88;
    this.sfxBusGain.connect(this.masterGain);

    this.noiseBuffer = this._createVelvetNoiseBuffer(ctx, 2.4);
    this._initContinuousShuffleBus(ctx);

    return ctx;
  }

  /**
   * 建立雙聲道絲絨粉紅／棕噪聲基底（供紙牌摩擦、抹牌刷卡、翻書與燭火氣息共用，零即時配置開銷）
   */
  _createVelvetNoiseBuffer(ctx, durationSec = 2.4) {
    const len = Math.floor(ctx.sampleRate * durationSec);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        const pink = (b0 + b1 + b2 + white * 0.14) * 1.85;
        // 首尾極短交疊確保循環無接縫
        data[i] = Math.max(-0.98, Math.min(0.98, pink));
      }
    }
    return buf;
  }

  _initContinuousShuffleBus(ctx) {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 540;
    bp.Q.value = 1.25;

    const shelf = ctx.createBiquadFilter();
    shelf.type = 'highshelf';
    shelf.frequency.value = 2600;
    shelf.gain.value = -6.0;

    const g = ctx.createGain();
    g.gain.value = 0.0;

    src.connect(bp);
    bp.connect(shelf);
    shelf.connect(g);
    g.connect(this.sfxBusGain);
    src.start(0);

    this.shuffleNoiseNode = src;
    this.shuffleFilter = bp;
    this.shuffleGain = g;
  }

  _bindUnlockAndVisibility() {
    if (typeof window === 'undefined') return;

    const unlockHandler = () => {
      this.ensureUnlocked();
    };

    const events = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'];
    const removeAll = () => {
      for (const ev of events) {
        window.removeEventListener(ev, unlockHandler, true);
      }
    };
    this._removeUnlockListeners = removeAll;

    for (const ev of events) {
      window.addEventListener(ev, unlockHandler, { capture: true, passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      this.hiddenMuted = document.hidden;
      if (!document.hidden && this.ctx && this.ctx.state === 'suspended' && !this.muted) {
        this.ctx.resume().catch(() => {});
      }
      this._syncMasterVolume();
    });
  }

  ensureUnlocked() {
    const ctx = this._initContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
      // iOS Safari 靜音單取樣脈衝解鎖技巧
      try {
        const silentBuf = ctx.createBuffer(1, 1, 22050);
        const s = ctx.createBufferSource();
        s.buffer = silentBuf;
        s.connect(ctx.destination);
        s.start(0);
      } catch (_) {}
    }

    if (!this.unlocked && (ctx.state === 'running' || !this.muted)) {
      this.unlocked = true;
      if (ctx.state === 'running' && this._removeUnlockListeners) {
        this._removeUnlockListeners();
      }
    }

    if (!this.muted && this.bgmUrl && !this.isBgmPlaying) {
      this._loadAndStartBgm(this.bgmUrl);
    }
    return true;
  }

  // ==================== 主題與七階段動態混音 ====================

  setTheme(theme) {
    if (!theme) return;
    const prevUrl = this.bgmUrl;
    this.themeId = theme.id || 'default';
    this.bgmUrl = theme?.audio?.bgmUrl || '';
    if (this.unlocked && !this.muted && this.bgmUrl && this.bgmUrl !== prevUrl) {
      this._loadAndStartBgm(this.bgmUrl);
    }
  }

  /**
   * 依據占卜 7 階段與索拉雅閉眼沉思狀態動態過渡配樂音量與溫暖低通濾波
   */
  setStageMix(stage, { thinking = this.isSorayaThinking } = {}) {
    if (stage) this.currentStage = stage;
    this.isSorayaThinking = Boolean(thinking);

    let gain = 0.31;
    let cutoff = 13500;

    switch (this.currentStage) {
      case '1_LOADING':
        gain = 0.26;
        cutoff = 6200;
        break;
      case '2_CLARIFY':
        gain = this.isSorayaThinking ? 0.27 : 0.34;
        cutoff = this.isSorayaThinking ? 3300 : 15000;
        break;
      case '3_MEDITATE':
        gain = 0.22;
        cutoff = 3100;
        break;
      case '4_SHUFFLE':
        gain = 0.28;
        cutoff = 11500;
        break;
      case '5_DRAW':
        gain = 0.30;
        cutoff = 13500;
        break;
      case '6_SINGLE_REVEAL':
        gain = 0.24;
        cutoff = 4800;
        break;
      case '7_FULL_READING':
        gain = this.isSorayaThinking ? 0.26 : 0.35;
        cutoff = this.isSorayaThinking ? 3500 : 16500;
        break;
      default:
        break;
    }

    this.targetBgmGain = gain;
    this.targetBgmCutoff = cutoff;

    if (this.ctx && this.bgmBusGain && this.bgmFilter) {
      const now = this.ctx.currentTime;
      this.bgmBusGain.gain.cancelScheduledValues(now);
      this.bgmBusGain.gain.setTargetAtTime(gain, now, 0.42);
      this.bgmFilter.frequency.cancelScheduledValues(now);
      this.bgmFilter.frequency.setTargetAtTime(cutoff, now, 0.48);
    }

    if (this.currentStage !== '4_SHUFFLE') {
      this.updateShuffleFriction(0, 0);
    }
    if (this.currentStage !== '3_MEDITATE' && this.isMeditationHolding) {
      this.setMeditationHold(false);
    }
  }

  async _fetchAudioArrayBuffer(url) {
    // 1. 若處於 Antigravity MCP App 內嵌環境且橋接器提供按需資產載入器，優先透過 MCP 讀取音檔
    if (typeof window !== 'undefined' && typeof window.__SORAYA_LOAD_MCP_ASSET__ === 'function') {
      try {
        const cleanRel = String(url).replace(/^\.\//, '').replace(/^\/+/, '');
        const dataUri = await window.__SORAYA_LOAD_MCP_ASSET__(cleanRel);
        if (dataUri && dataUri.startsWith('data:')) {
          const commaIdx = dataUri.indexOf(',');
          const b64 = dataUri.slice(commaIdx + 1);
          const bin = atob(b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          return bytes.buffer;
        }
      } catch (_) {}
    }

    // 2. 標準線上版 HTTP Fetch
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} loading BGM ${url}`);
    return await res.arrayBuffer();
  }

  async _loadAndStartBgm(url) {
    const ctx = this._initContext();
    if (!ctx || !url) return;

    if (this.isBgmPlaying && this.activeBgmUrl === url) return;
    if (this.bgmLoadingUrl === url) return;

    this.bgmLoadingUrl = url;
    try {
      let audioBuf = this.bgmBufferCache.get(url);
      if (!audioBuf) {
        const arrBuf = await this._fetchAudioArrayBuffer(url);
        audioBuf = await ctx.decodeAudioData(arrBuf.slice(0));
        this.bgmBufferCache.set(url, audioBuf);
      }

      if (this.bgmUrl !== url) return;
      this._stopAllBgmNodes(1.4);
      this.activeBgmUrl = url;
      this.isBgmPlaying = true;
      this._scheduleSeamlessBgmSegment(audioBuf, ctx.currentTime + 0.05, true);
    } catch (err) {
      console.warn('[SorayaSound] BGM load skipped:', err?.message || err);
    } finally {
      if (this.bgmLoadingUrl === url) {
        this.bgmLoadingUrl = null;
      }
    }
  }

  _stopAllBgmNodes(fadeSec = 1.2) {
    if (this.bgmLoopTimer) {
      clearTimeout(this.bgmLoopTimer);
      this.bgmLoopTimer = null;
    }
    this.isBgmPlaying = false;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (const entry of this.activeBgmNodes) {
      try {
        entry.gainNode.gain.cancelScheduledValues(now);
        entry.gainNode.gain.setTargetAtTime(0.0001, now, Math.max(0.08, fadeSec * 0.28));
        entry.srcNode.stop(now + fadeSec + 0.1);
      } catch (_) {}
    }
    this.activeBgmNodes.clear();
  }

  _scheduleSeamlessBgmSegment(audioBuf, startTime, isFirst = false) {
    if (!this.ctx || !this.isBgmPlaying || this.activeBgmUrl !== this.bgmUrl) return;
    const ctx = this.ctx;
    const dur = audioBuf.duration;
    const xfade = Math.min(LOOP_CROSSFADE_SEC, dur * 0.25);

    const src = ctx.createBufferSource();
    src.buffer = audioBuf;

    const segGain = ctx.createGain();
    const t0 = Math.max(ctx.currentTime, startTime);

    if (isFirst) {
      segGain.gain.setValueAtTime(0.0001, t0);
      segGain.gain.linearRampToValueAtTime(1.0, t0 + 2.2);
    } else {
      segGain.gain.setValueAtTime(0.0, t0);
      segGain.gain.setValueCurveAtTime(FADE_IN_CURVE, t0, xfade);
    }

    const fadeOutStart = t0 + Math.max(0.5, dur - xfade);
    segGain.gain.setValueAtTime(1.0, fadeOutStart - 0.01);
    segGain.gain.setValueCurveAtTime(FADE_OUT_CURVE, fadeOutStart, xfade);

    src.connect(segGain);
    segGain.connect(this.bgmFilter);

    const entry = { srcNode: src, gainNode: segGain };
    this.activeBgmNodes.add(entry);
    src.onended = () => {
      this.activeBgmNodes.delete(entry);
    };

    src.start(t0);
    src.stop(t0 + dur + 0.05);

    // 提前在 fadeOutStart 前 0.9 秒排程下一輪音軌，確保精準樣本級無縫接軌
    const wakeDelayMs = Math.max(250, (fadeOutStart - ctx.currentTime - 0.9) * 1000);
    if (this.bgmLoopTimer) clearTimeout(this.bgmLoopTimer);
    this.bgmLoopTimer = setTimeout(() => {
      this._scheduleSeamlessBgmSegment(audioBuf, fadeOutStart, false);
    }, wakeDelayMs);
  }

  // ==================== 底層物理合成基元 ====================

  _canPlaySfx() {
    if (this.muted || this.hiddenMuted) return false;
    if (!this.ctx) this._initContext();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  /**
   * 濾波絲絨／厚卡紙噪聲脈衝（用於散牌、刷牌、撥牌、翻書、拿牌）
   */
  _triggerNoiseBurst({
    delay = 0,
    duration = 0.09,
    attack = 0.008,
    freqStart = 900,
    freqEnd = 650,
    q = 1.4,
    filterType = 'bandpass',
    gain = 0.12,
    pan = 0
  }) {
    if (!this._canPlaySfx() || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const maxOffset = Math.max(0.05, this.noiseBuffer.duration - duration - 0.05);
    const startOffset = Math.random() * maxOffset;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(Math.max(40, freqStart), t0);
    if (Math.abs(freqEnd - freqStart) > 5) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + duration);
    }

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + Math.min(attack, duration * 0.45));
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    src.connect(filter);
    if (typeof ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.01) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), t0);
      filter.connect(panner);
      panner.connect(env);
    } else {
      filter.connect(env);
    }
    env.connect(this.sfxBusGain);

    src.start(t0, startOffset, duration + 0.02);
  }

  /**
   * 溫暖泛音鐘琴／豎琴／鋼片琴音粒（自動適配星夜頌缽或聖誕鋼片琴泛音比）
   */
  _triggerHarmonicTone({
    freq = 440,
    delay = 0,
    duration = 1.4,
    attack = 0.014,
    gain = 0.08,
    pan = 0,
    celesta = this.getScale().celestaTint
  }) {
    if (!this._canPlaySfx()) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;

    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.linearRampToValueAtTime(gain, t0 + attack);
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    if (typeof ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.01) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), t0);
      out.connect(panner);
      panner.connect(this.sfxBusGain);
    } else {
      out.connect(this.sfxBusGain);
    }

    // 基頻 + 溫潤泛音（聖誕主題帶柔和鋼片琴高八度與三倍泛音晶瑩感；原版帶豎琴／水晶缽溫潤二倍泛音）
    const partials = celesta
      ? [
          { mult: 1.0, amp: 0.72, decay: 1.0, type: 'sine' },
          { mult: 2.0, amp: 0.24, decay: 0.62, type: 'sine' },
          { mult: 3.004, amp: 0.09, decay: 0.34, type: 'sine' }
        ]
      : [
          { mult: 1.0, amp: 0.76, decay: 1.0, type: 'triangle' },
          { mult: 2.002, amp: 0.20, decay: 0.58, type: 'sine' }
        ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const pg = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, t0);

      pg.gain.setValueAtTime(p.amp, t0);
      pg.gain.exponentialRampToValueAtTime(0.001, t0 + duration * p.decay);

      osc.connect(pg);
      pg.connect(out);
      osc.start(t0);
      osc.stop(t0 + duration + 0.03);
    }
  }

  // ==================== 1. 3D 牌桌擬真物理音效 ====================

  /** 打散整疊 78 張塔羅牌：立體聲波浪散開刷牌風聲 */
  playScatterDeck() {
    if (!this._canPlaySfx()) return;
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      const pan = (u * 2 - 1) * 0.62;
      this._triggerNoiseBurst({
        delay: i * 0.032,
        duration: 0.14 + Math.random() * 0.05,
        attack: 0.018,
        freqStart: 1250 - i * 65,
        freqEnd: 520,
        q: 1.15,
        gain: 0.115 * (1 - u * 0.28),
        pan
      });
    }
  }

  /**
   * 洗牌階段每幀更新：隨桌面上卡牌實際滑動速度即時控制絲絨摩擦聲與紙牌輕碰聲
   */
  updateShuffleFriction(avgSpeed = 0, movingCardsCount = 0) {
    if (!this.ctx || !this.shuffleGain || !this.shuffleFilter) return;
    const now = this.ctx.currentTime;

    if (this.muted || this.hiddenMuted || this.currentStage !== '4_SHUFFLE' || movingCardsCount <= 0) {
      this.shuffleGain.gain.setTargetAtTime(0.0, now, 0.045);
      return;
    }

    const intensity = Math.min(1, (avgSpeed / 4.2) * Math.min(1, movingCardsCount / 8));
    const targetGain = intensity > 0.015 ? Math.min(0.16, intensity * 0.165) : 0.0;
    const targetFreq = 380 + intensity * 820;

    this.shuffleGain.gain.setTargetAtTime(targetGain, now, 0.035);
    this.shuffleFilter.frequency.setTargetAtTime(targetFreq, now, 0.04);

    // 當手指快速撥動帶起多張牌碰撞時，偶發極輕柔的厚卡紙邊緣擦碰顆粒聲
    const perfNow = performance.now();
    if (intensity > 0.26 && perfNow - this.lastRustleGrainAt > 68 + Math.random() * 55) {
      this.lastRustleGrainAt = perfNow;
      this._triggerNoiseBurst({
        delay: 0,
        duration: 0.036,
        attack: 0.004,
        freqStart: 1400 + Math.random() * 650,
        freqEnd: 820,
        q: 2.2,
        gain: 0.035 + intensity * 0.045,
        pan: (Math.random() - 0.5) * 0.7
      });
    }
  }

  /** 收攏牌組：柔和向中央聚攏氣流聲 + 成疊對齊厚實微響 */
  playGatherDeck() {
    if (!this._canPlaySfx()) return;
    this.updateShuffleFriction(0, 0);
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.36,
      attack: 0.10,
      freqStart: 420,
      freqEnd: 1080,
      q: 1.1,
      gain: 0.11,
      pan: 0
    });
    // 0.44s 收齊落地時的厚卡紙疊合沉穩輕響
    this._triggerNoiseBurst({
      delay: 0.43,
      duration: 0.055,
      attack: 0.004,
      freqStart: 320,
      freqEnd: 140,
      q: 0.9,
      filterType: 'lowpass',
      gain: 0.16,
      pan: 0
    });
  }

  /** 範例 C 單向魔術絲帶抹牌展開：由左 (-0.6) 至右 (+0.6) 的 7 連發細膩刷牌展開聲 + 中央牌聚光微鳴 */
  playRibbonFanSweep() {
    if (!this._canPlaySfx()) return;
    // 0 ~ 0.18s 移至左側起點的輕滑聲
    this._triggerNoiseBurst({
      delay: 0.02,
      duration: 0.18,
      attack: 0.03,
      freqStart: 680,
      freqEnd: 520,
      q: 1.3,
      gain: 0.075,
      pan: -0.42
    });

    // 0.22s 起由左至右 7 張主牌依序絲滑刷開
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      this._triggerNoiseBurst({
        delay: 0.21 + u * 0.34,
        duration: 0.075,
        attack: 0.008,
        freqStart: 1050 + i * 85,
        freqEnd: 680 + i * 40,
        q: 1.85,
        gain: 0.078 + (i === 3 ? 0.028 : 0),
        pan: -0.58 + u * 1.16
      });
    }

    // 中央主牌亮起金框時的輕柔主題泛音
    const notes = this.getScale().chimeNotes;
    this._triggerHarmonicTone({
      freq: notes[3],
      delay: 0.56,
      duration: 1.25,
      attack: 0.04,
      gain: 0.042,
      pan: 0
    });
  }

  /** 3D 圓弧命運轉盤捲動跨過每張牌時的厚卡紙清脆撥牌聲（隨捲動速度微調音高與音量） */
  playCarouselTick(speedFactor = 1.0) {
    if (!this._canPlaySfx()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastCarouselTickAt < 38) return;
    this.lastCarouselTickAt = nowMs;

    const sp = Math.max(0.5, Math.min(2.2, speedFactor));
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.032,
      attack: 0.003,
      freqStart: (1320 + Math.random() * 160) * (0.88 + sp * 0.14),
      freqEnd: 740,
      q: 2.6,
      gain: Math.min(0.115, 0.058 + sp * 0.024),
      pan: (Math.random() - 0.5) * 0.16
    });
  }

  /** 確認抽出中央高亮卡牌：紙牌抽離滑音 + 雙音靈光泛音 */
  playCardDraw() {
    if (!this._canPlaySfx()) return;
    const notes = this.getScale().chimeNotes;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.14,
      attack: 0.012,
      freqStart: 880,
      freqEnd: 1560,
      q: 1.5,
      gain: 0.11,
      pan: 0
    });
    this._triggerHarmonicTone({
      freq: notes[0],
      delay: 0.02,
      duration: 1.15,
      attack: 0.012,
      gain: 0.058,
      pan: -0.12
    });
    this._triggerHarmonicTone({
      freq: notes[3],
      delay: 0.09,
      duration: 1.45,
      attack: 0.015,
      gain: 0.064,
      pan: 0.12
    });
  }

  /** 抽齊牌陣後剩餘牌組如羽毛般往下滑落退場 */
  playDeckDismiss() {
    if (!this._canPlaySfx()) return;
    for (let i = 0; i < 4; i++) {
      this._triggerNoiseBurst({
        delay: i * 0.055,
        duration: 0.24,
        attack: 0.04,
        freqStart: 920 - i * 110,
        freqEnd: 340,
        q: 1.15,
        gain: 0.068,
        pan: (i % 2 === 0 ? -1 : 1) * (0.18 + i * 0.1)
      });
    }
  }

  // ==================== 2. 冥想儀式與翻牌劇場音效 ====================

  /** 長按牌組注入意念：漸強的水晶頌缽五度共鳴（放開後溫柔餘韻消散） */
  setMeditationHold(holding) {
    const nextHold = Boolean(holding);
    if (this.isMeditationHolding === nextHold) return;
    this.isMeditationHolding = nextHold;

    if (nextHold) {
      if (!this._canPlaySfx()) return;
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const sc = this.getScale();

      // 若前一次殘響仍在，先溫和收掉
      this._cleanupMeditationNodes(0.15);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.setTargetAtTime(0.095, now, 0.55);
      master.connect(this.sfxBusGain);

      const freqs = [sc.droneRoot * 2, sc.droneRoot * 2 + 1.4, sc.droneFifth * 2];
      const amps = [0.48, 0.34, 0.24];
      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        g.gain.value = amps[idx];
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        return osc;
      });

      this.meditationNodes = { master, oscs };
    } else {
      this._cleanupMeditationNodes(0.85);
    }
  }

  _cleanupMeditationNodes(releaseSec = 0.7) {
    if (!this.meditationNodes || !this.ctx) return;
    const { master, oscs } = this.meditationNodes;
    this.meditationNodes = null;
    const now = this.ctx.currentTime;
    try {
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.0001, now, Math.max(0.05, releaseSec * 0.28));
      for (const o of oscs) {
        o.stop(now + releaseSec + 0.15);
      }
    } catch (_) {}
  }

  /** 冥想默念完成鬆手滿 1 秒綻放進入洗牌：空靈四音上行星光琶音 */
  playMeditationBloom() {
    this.setMeditationHold(false);
    if (!this._canPlaySfx()) return;
    const notes = this.getScale().chimeNotes;
    const seq = [notes[0], notes[2], notes[3], notes[5]];
    seq.forEach((freq, idx) => {
      this._triggerHarmonicTone({
        freq,
        delay: idx * 0.085,
        duration: 1.9,
        attack: 0.02,
        gain: 0.055,
        pan: -0.3 + idx * 0.2
      });
    });
  }

  /** 階段 6 暗場聚光燈落下開場：溫暖低頻共鳴 */
  playSpotlightIntro() {
    if (!this._canPlaySfx()) return;
    const sc = this.getScale();
    this._triggerHarmonicTone({
      freq: sc.droneRoot,
      delay: 0.02,
      duration: 2.1,
      attack: 0.18,
      gain: 0.085,
      celesta: false
    });
    this._triggerHarmonicTone({
      freq: sc.droneFifth * 2,
      delay: 0.16,
      duration: 1.8,
      attack: 0.12,
      gain: 0.042
    });
  }

  /** 階段 6 將桌上牌拿近至鏡頭前預備翻開 */
  playCardPickup() {
    if (!this._canPlaySfx()) return;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.15,
      attack: 0.025,
      freqStart: 560,
      freqEnd: 1120,
      q: 1.35,
      gain: 0.082
    });
  }

  /** 階段 6 牌面翻開揭曉瞬間（正位清朗開闊、逆位深邃靜思） */
  playCardFlip(isReversed = false) {
    if (!this._canPlaySfx()) return;
    const sc = this.getScale();
    const chord = isReversed ? sc.reversedChord : sc.uprightChord;

    // 翻牌破風清脆紙聲
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.095,
      attack: 0.006,
      freqStart: 1480,
      freqEnd: 620,
      q: 1.7,
      gain: 0.115
    });

    // 牌義揭曉和弦琶音
    chord.forEach((freq, idx) => {
      this._triggerHarmonicTone({
        freq,
        delay: 0.03 + idx * 0.055,
        duration: 1.75 - idx * 0.12,
        attack: 0.016,
        gain: 0.048 - idx * 0.005,
        pan: (idx - 1.5) * 0.16
      });
    });
  }

  // ==================== 3. 介面、對話與條漫細節音效 ====================

  /** 索拉雅打字機說話時的極輕柔溫暖微響（高節流、極低音量，久聽舒適不刮耳） */
  playTypewriterTick() {
    if (!this._canPlaySfx()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTypewriterAt < 84) return;
    this.lastTypewriterAt = nowMs;

    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.020,
      attack: 0.003,
      freqStart: 820 + Math.random() * 130,
      freqEnd: 510,
      q: 2.4,
      gain: 0.018
    });
  }

  /** 鑲金按鈕點擊回饋 */
  playUiClick(variant = 'gold') {
    if (!this._canPlaySfx()) return;
    const notes = this.getScale().chimeNotes;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.026,
      attack: 0.003,
      freqStart: 1200,
      freqEnd: 680,
      q: 2.0,
      gain: 0.045
    });
    if (variant === 'gold') {
      this._triggerHarmonicTone({
        freq: notes[3],
        delay: 0.005,
        duration: 0.52,
        attack: 0.006,
        gain: 0.034
      });
    }
  }

  /** 打開／關閉詳細解牌書頁與過往紀錄簿：羊皮紙翻頁聲 */
  playBookToggle(opening = true) {
    if (!this._canPlaySfx()) return;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.19,
      attack: 0.028,
      freqStart: opening ? 640 : 980,
      freqEnd: opening ? 1180 : 540,
      q: 1.25,
      gain: 0.088,
      pan: opening ? 0.15 : -0.15
    });
  }

  /** 條漫往上滑動浮現新分鏡格時的極輕柔燭光微鳴 */
  playWebtoonPanelReveal() {
    if (!this._canPlaySfx()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastPanelRevealAt < 340) return;
    this.lastPanelRevealAt = nowMs;

    const notes = this.getScale().chimeNotes;
    const pick = notes[Math.floor(Math.random() * 4) + 1];
    this._triggerHarmonicTone({
      freq: pick,
      delay: 0,
      duration: 0.95,
      attack: 0.045,
      gain: 0.022,
      pan: (Math.random() - 0.5) * 0.25
    });
  }
}
