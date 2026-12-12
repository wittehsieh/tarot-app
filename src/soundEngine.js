/**
 * 索拉雅星光塔羅占卜室 — 沉浸式主題配樂與 Web Audio 物理擬真音效引擎 (SorayaSoundEngine)
 * -----------------------------------------------------------------------------------------
 * 1. 全平台音訊解鎖與 iPhone 靜音鍵相容（iOS Silent-Switch Playback Session）：
 *    - 自動啟用 `navigator.audioSession.type = 'playback'`（iOS 17+）並搭配內嵌極短靜音 `<audio playsinline>`
 *      媒體軌道輔助，確保即使 iPhone 側邊實體靜音模式（🔕）開啟時，只要玩家未在網頁右上角按靜音，依然能正常聽見配樂與音效。
 *    - 完整處理 iOS Safari `suspended` 與 `interrupted` 狀態恢復，並在開頭 Loading 階段背景預載 MP3 位元組，首次觸控即刻發聲零等待。
 * 2. 主題配樂（Lyria 3.5 高音質立體聲器樂音軌）：
 *    - 支援雙緩衝等功率餘弦分段線性交叉淡入淡出（無縫循環零斷點，杜絕 WebKit setValueCurveAtTime 時間重疊例外）
 *    - 支援七階段與索拉雅閉眼沉思（THINKING）動態低通濾波與音量呼吸混音
 *    - 同時相容線上版靜態音檔與個人 Antigravity MCP App 按需載入（soraya_app_asset）
 * 3. 0ms 零延遲 Web Audio 物理擬真音效（針對手機喇叭與桌機音響最佳化響度與紙牌實體共鳴層）：
 *    - 3D 牌桌：散牌波浪刷風聲、隨手指搓洗速度即時變化的絨布卡牌摩擦與擦碰聲、收牌聚攏與疊齊厚實聲、
 *      範例 C 由左至右立體聲絲帶抹牌刷卡聲、圓弧轉盤撥牌清脆厚卡紙聲、抽牌靈光泛音、退場滑落聲
 *    - 冥想與翻牌劇場：長按牌組漸強的水晶頌缽共鳴、鬆手綻放星光琶音、暗場聚光燈低鳴、拿牌與正逆位翻牌和弦
 *    - 介面與條漫：索拉雅說話輕柔羊皮紙微響、鑲金按鈕清脆觸感、古書翻頁聲、條漫上滑浮現微光聲
 */

const MUTE_STORAGE_KEY = 'SORAYA_AUDIO_MUTED_V1';
const LOOP_CROSSFADE_SEC = 5.2;

// 依據主題自動對齊和諧音階頻率（與 Lyria 3.5 生成調性一致）
const THEME_SCALES = {
  // D Dorian: D3, A3, D4, E4, F4, A4, C5, D5, E5
  default: {
    droneRoot: 146.83,
    droneFifth: 220.0,
    droneOct: 293.66,
    chimeNotes: [293.66, 329.63, 349.23, 440.0, 523.25, 587.33, 659.25],
    uprightChord: [293.66, 440.0, 587.33, 659.25], // D5 add9 神秘溫暖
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

/**
 * 產生極短 (0.2s, 8kHz, 單聲道 16-bit PCM) 靜音 WAV Data URI，
 * 供 iOS Safari `<audio playsinline>` 切換系統音訊類別至 Media Playback（突破 iPhone 側邊靜音鍵封鎖 Web Audio）
 */
function buildSilentWavDataUri() {
  const sampleRate = 8000;
  const numSamples = 1600;
  const dataBytes = numSamples * 2;
  const buf = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buf);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);
  // 寫入 ±1 LSB (-90 dBFS 人耳完全不可聞) 微幅非零訊號，防止 iOS CoreAudio 偵測全零靜音而自動休眠 Playback Session
  for (let i = 0; i < numSamples; i++) {
    view.setInt16(44 + i * 2, i % 2 === 0 ? 1 : -1, true);
  }

  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return `data:audio/wav;base64,${btoa(bin)}`;
}

/**
 * 使用 8 段線性近似等功率餘弦淡入／淡出，100% 相容所有瀏覽器且絕不觸發 WebKit setValueCurveAtTime 時間重疊例外
 */
function scheduleEqualPowerRamp(gainParam, startTime, duration, isFadeIn) {
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const t = startTime + duration * u;
    const val = isFadeIn
      ? Math.sin(u * Math.PI * 0.5)
      : Math.cos(u * Math.PI * 0.5);
    const safeVal = Math.max(0.00001, val);
    if (i === 0) {
      gainParam.setValueAtTime(safeVal, t);
    } else {
      gainParam.linearRampToValueAtTime(safeVal, t);
    }
  }
}

export class SorayaSoundEngine {
  constructor({ theme = null } = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.bgmBusGain = null;
    this.bgmFilter = null;
    this.sfxBusGain = null;
    this.noiseBuffer = null;

    this.iosMediaAnchor = null;
    this.iosAnchorPlaying = false;

    this.themeId = theme?.id || 'default';
    this.bgmUrl = theme?.audio?.bgmUrl || '';

    this.muted = this._readInitialMuted();
    this.unlocked = false;
    this.hiddenMuted = false;
    this.onMuteChange = null;

    // BGM 原始位元組預載快取與解碼後 AudioBuffer 快取
    this.bgmRawBytesCache = new Map();
    this.bgmRawPromiseCache = new Map();
    this.bgmBufferCache = new Map();
    this.bgmLoadingUrl = null;
    this.activeBgmUrl = '';
    this.activeBgmNodes = new Set();
    this.bgmLoopTimer = null;
    this.isBgmPlaying = false;

    // 階段混音目標值（靜謐溫潤背景襯底比例）
    this.currentStage = '1_LOADING';
    this.isSorayaThinking = false;
    this.targetBgmGain = 0.22;
    this.targetBgmCutoff = 10500;

    // 連續洗牌絨布摩擦音效節點
    this.shuffleNoiseNode = null;
    this.shuffleFilter = null;
    this.shuffleGain = null;
    this.lastRustleGrainAt = 0;

    // 冥想長按水晶頌缽共鳴節點
    this.meditationNodes = null;
    this.isMeditationHolding = false;

    // 節流時間戳
    this.lastCarouselTickAt = 0;
    this.lastTypewriterAt = 0;
    this.lastPanelRevealAt = 0;

    this._configurePlaybackSession();
    this._bindUnlockAndVisibility();

    // 在開頭 Loading 畫面即刻於背景預取配樂位元組（不需等待點擊，點擊瞬間即可 0 網路延遲解碼播放）
    if (this.bgmUrl) {
      this._prefetchBgmArrayBuffer(this.bgmUrl).catch(() => {});
    }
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

  _configurePlaybackSession() {
    try {
      if (typeof navigator !== 'undefined' && navigator.audioSession) {
        navigator.audioSession.type = 'playback';
      }
    } catch (_) {}
  }

  _ensureIosMediaAnchor(shouldPlay) {
    if (typeof document === 'undefined') return;
    try {
      this._configurePlaybackSession();
      if (!shouldPlay) {
        if (this.iosMediaAnchor && !this.iosMediaAnchor.paused) {
          this.iosMediaAnchor.pause();
        }
        this.iosAnchorPlaying = false;
        return;
      }

      if (!this.iosMediaAnchor) {
        const audio = document.createElement('audio');
        audio.setAttribute('playsinline', '');
        audio.setAttribute('webkit-playsinline', '');
        audio.loop = true;
        audio.preload = 'auto';
        audio.src = buildSilentWavDataUri();
        audio.style.display = 'none';
        document.body?.appendChild(audio);
        this.iosMediaAnchor = audio;
      }

      if (this.iosMediaAnchor.paused) {
        const p = this.iosMediaAnchor.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            this.iosAnchorPlaying = true;
          }).catch(() => {
            this.iosAnchorPlaying = false;
          });
        } else {
          this.iosAnchorPlaying = true;
        }
      }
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
      this.ensureUnlocked(true);
    } else {
      this._ensureIosMediaAnchor(false);
    }
    this._syncMasterVolume();

    if (!this.muted && this.bgmUrl && !this.isBgmPlaying) {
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
    this.masterGain.gain.setTargetAtTime(target, now, 0.05);
  }

  _initContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this._configurePlaybackSession();
    const ctx = new AudioCtx();
    this.ctx = ctx;

    const handleRunning = () => {
      if (ctx.state === 'running') {
        this.unlocked = true;
        if (!this.muted && !this.hiddenMuted && this.bgmUrl && !this.isBgmPlaying) {
          this._loadAndStartBgm(this.bgmUrl);
        }
      }
    };
    ctx.onstatechange = handleRunning;
    if (typeof ctx.addEventListener === 'function') {
      ctx.addEventListener('statechange', handleRunning);
    }

    // 主輸出匯流排（帶柔和防爆音壓限器，讓細節清晰飽滿且絕不破音）
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -10;
    compressor.knee.value = 14;
    compressor.ratio.value = 4.0;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.18;
    compressor.connect(ctx.destination);

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0.00001 : 1.0;
    this.masterGain.connect(compressor);

    // BGM 匯流排（含階段動態溫暖低通濾波器 ＋ 平緩動態柔化壓限器，消除突兀起伏）
    this.bgmFilter = ctx.createBiquadFilter();
    this.bgmFilter.type = 'lowpass';
    this.bgmFilter.frequency.value = this.targetBgmCutoff;
    this.bgmFilter.Q.value = 0.5;

    const bgmSmoother = ctx.createDynamicsCompressor();
    bgmSmoother.threshold.value = -21;
    bgmSmoother.knee.value = 18;
    bgmSmoother.ratio.value = 3.2;
    bgmSmoother.attack.value = 0.025;
    bgmSmoother.release.value = 0.45;

    this.bgmBusGain = ctx.createGain();
    this.bgmBusGain.gain.value = this.targetBgmGain;
    this.bgmFilter.connect(bgmSmoother);
    bgmSmoother.connect(this.bgmBusGain);
    this.bgmBusGain.connect(this.masterGain);

    // SFX 匯流排（清晰飽滿的近場實體音效比例）
    this.sfxBusGain = ctx.createGain();
    this.sfxBusGain.gain.value = 1.0;
    this.sfxBusGain.connect(this.masterGain);

    this.noiseBuffer = this._createVelvetNoiseBuffer(ctx, 2.4);
    this._initContinuousShuffleBus(ctx);

    return ctx;
  }

  /**
   * 建立高能量正規化雙聲道絲絨粉紅噪聲基底（供紙牌摩擦、抹牌刷卡、翻書與破風共用）
   */
  _createVelvetNoiseBuffer(ctx, durationSec = 2.4) {
    const len = Math.floor(ctx.sampleRate * durationSec);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      let peak = 0.001;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.996 * b0 + white * 0.036;
        b1 = 0.982 * b1 + white * 0.045;
        b2 = 0.945 * b2 + white * 0.068;
        const sample = b0 + b1 + b2 + white * 0.22;
        data[i] = sample;
        const a = Math.abs(sample);
        if (a > peak) peak = a;
      }
      const norm = 0.92 / peak;
      for (let i = 0; i < len; i++) {
        data[i] *= norm;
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
    bp.frequency.value = 640;
    bp.Q.value = 0.9;

    const g = ctx.createGain();
    g.gain.value = 0.0;

    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfxBusGain);
    src.start(0);

    this.shuffleNoiseNode = src;
    this.shuffleFilter = bp;
    this.shuffleGain = g;
  }

  _bindUnlockAndVisibility() {
    if (typeof window === 'undefined') return;

    const unlockHandler = () => {
      this.ensureUnlocked(true);
    };

    // 保留常駐輕量監聽：若 iOS 因來電、切換 App 或螢幕鎖定將 AudioContext 設為 interrupted / suspended，下次觸碰立即無縫恢復！
    const events = ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown'];
    for (const ev of events) {
      window.addEventListener(ev, unlockHandler, { capture: true, passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      this.hiddenMuted = document.hidden;
      if (document.hidden) {
        this._ensureIosMediaAnchor(false);
      } else if (!this.muted) {
        this._configurePlaybackSession();
        if (this.ctx && this.ctx.state !== 'running') {
          this.ctx.resume().catch(() => {});
        }
      }
      this._syncMasterVolume();
    });
  }

  ensureUnlocked(fromUserGesture = false) {
    const ctx = this._initContext();
    if (!ctx) return false;

    if (fromUserGesture && !this.muted && !this.hiddenMuted) {
      this._ensureIosMediaAnchor(true);
    }

    if (ctx.state !== 'running') {
      const resumePromise = ctx.resume();
      if (resumePromise && typeof resumePromise.then === 'function') {
        resumePromise
          .then(() => {
            this.unlocked = true;
            if (!this.muted && !this.hiddenMuted && this.bgmUrl && !this.isBgmPlaying) {
              this._loadAndStartBgm(this.bgmUrl);
            }
          })
          .catch(() => {});
      }
      if (fromUserGesture) {
        // iOS Safari 同步單取樣脈衝喚醒技巧
        try {
          const silentBuf = ctx.createBuffer(1, 1, 22050);
          const s = ctx.createBufferSource();
          s.buffer = silentBuf;
          s.connect(ctx.destination);
          s.start(0);
        } catch (_) {}
      }
    } else {
      this.unlocked = true;
    }

    if (!this.muted && !this.hiddenMuted && this.bgmUrl && !this.isBgmPlaying) {
      this._loadAndStartBgm(this.bgmUrl);
    }
    return true;
  }

  // ==================== 主題與七階段動態混音 ====================

  setBgmUrl(nextUrl) {
    if (!nextUrl) return;
    const prevUrl = this.bgmUrl;
    this.bgmUrl = nextUrl;
    this._prefetchBgmArrayBuffer(this.bgmUrl).catch(() => {});
    if (!this.muted) {
      this.ensureUnlocked(true);
      if (this.bgmUrl !== prevUrl || !this.isBgmPlaying) {
        this._loadAndStartBgm(this.bgmUrl);
      }
    }
  }

  setTheme(theme) {
    if (!theme) return;
    const prevUrl = this.bgmUrl;
    this.themeId = theme.id || 'default';
    this.bgmUrl = theme?.audio?.bgmUrl || '';
    if (this.bgmUrl) {
      this._prefetchBgmArrayBuffer(this.bgmUrl).catch(() => {});
    }
    if (!this.muted && this.bgmUrl && this.bgmUrl !== prevUrl && this.ctx) {
      this._loadAndStartBgm(this.bgmUrl);
    }
  }

  /**
   * 依據占卜 7 階段與索拉雅閉眼沉思狀態動態過渡配樂音量與溫暖低通濾波
   */
  setStageMix(stage, { thinking = this.isSorayaThinking } = {}) {
    if (stage) this.currentStage = stage;
    this.isSorayaThinking = Boolean(thinking);

    let gain = 0.22;
    let cutoff = 10500;

    switch (this.currentStage) {
      case '1_LOADING':
        gain = 0.20;
        cutoff = 5800;
        break;
      case '2_CLARIFY':
        gain = this.isSorayaThinking ? 0.19 : 0.23;
        cutoff = this.isSorayaThinking ? 3100 : 11200;
        break;
      case '3_MEDITATE':
        gain = 0.17;
        cutoff = 2900;
        break;
      case '4_SHUFFLE':
        gain = 0.21;
        cutoff = 9600;
        break;
      case '5_DRAW':
        gain = 0.22;
        cutoff = 10800;
        break;
      case '6_SINGLE_REVEAL':
        gain = 0.18;
        cutoff = 4200;
        break;
      case '7_FULL_READING':
        gain = this.isSorayaThinking ? 0.19 : 0.24;
        cutoff = this.isSorayaThinking ? 3200 : 11800;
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

  _prefetchBgmArrayBuffer(url) {
    if (!url) return Promise.resolve(null);
    if (this.bgmRawBytesCache.has(url)) {
      return Promise.resolve(this.bgmRawBytesCache.get(url));
    }
    if (this.bgmRawPromiseCache.has(url)) {
      return this.bgmRawPromiseCache.get(url);
    }
    const p = this._fetchAudioArrayBuffer(url)
      .then((arrBuf) => {
        this.bgmRawBytesCache.set(url, arrBuf);
        this.bgmRawPromiseCache.delete(url);
        return arrBuf;
      })
      .catch((err) => {
        this.bgmRawPromiseCache.delete(url);
        throw err;
      });
    this.bgmRawPromiseCache.set(url, p);
    return p;
  }

  _decodeAudioBufferCompat(ctx, arrayBuffer) {
    return new Promise((resolve, reject) => {
      try {
        const copy = arrayBuffer.slice(0);
        const maybePromise = ctx.decodeAudioData(
          copy,
          (decoded) => resolve(decoded),
          (err) => reject(err || new Error('decodeAudioData error'))
        );
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(resolve).catch(reject);
        }
      } catch (e) {
        reject(e);
      }
    });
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
        const arrBuf = await this._prefetchBgmArrayBuffer(url);
        if (!arrBuf) return;
        audioBuf = await this._decodeAudioBufferCompat(ctx, arrBuf);
        this.bgmBufferCache.set(url, audioBuf);
      }

      if (this.bgmUrl !== url || this.muted) return;
      if (ctx.state !== 'running') {
        // 待 ctx.onstatechange 進入 running 時立即啟動，避免在 suspended 時排程空轉
        return;
      }

      this._stopAllBgmNodes(1.2);
      this.activeBgmUrl = url;
      this.isBgmPlaying = true;
      this._scheduleSeamlessBgmSegment(audioBuf, ctx.currentTime + 0.04, true);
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
    const t0 = Math.max(ctx.currentTime + 0.02, startTime);

    if (isFirst) {
      segGain.gain.setValueAtTime(0.0001, t0);
      segGain.gain.linearRampToValueAtTime(1.0, t0 + 2.6);
    } else {
      scheduleEqualPowerRamp(segGain.gain, t0, xfade, true);
    }

    const fadeOutStart = t0 + Math.max(0.5, dur - xfade);
    scheduleEqualPowerRamp(segGain.gain, fadeOutStart, xfade, false);

    src.connect(segGain);
    segGain.connect(this.bgmFilter);

    const entry = { srcNode: src, gainNode: segGain };
    this.activeBgmNodes.add(entry);
    src.onended = () => {
      this.activeBgmNodes.delete(entry);
    };

    src.start(t0);
    src.stop(t0 + dur + 0.06);

    // 提前在 fadeOutStart 前 0.9 秒排程下一輪音軌，確保精準無縫循環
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
    if (this.ctx.state !== 'running') {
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
    q = 1.1,
    filterType = 'bandpass',
    gain = 0.35,
    pan = 0
  }) {
    if (!this._canPlaySfx() || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const lead = ctx.state === 'running' ? 0.002 : 0.016;
    const t0 = ctx.currentTime + lead + delay;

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
   * 厚卡紙／木桌實體低中頻微共鳴（讓手機小喇叭也能清楚呈現紙牌彈撥、疊牌與點擊的紮實手感）
   */
  _triggerCardBodyThump({
    delay = 0,
    freqStart = 320,
    freqEnd = 135,
    duration = 0.048,
    gain = 0.16,
    pan = 0,
    type = 'triangle'
  }) {
    if (!this._canPlaySfx()) return;
    const ctx = this.ctx;
    const lead = ctx.state === 'running' ? 0.002 : 0.016;
    const t0 = ctx.currentTime + lead + delay;

    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(35, freqStart), t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(gain, t0 + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    osc.connect(env);
    if (typeof ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.01) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), t0);
      env.connect(panner);
      panner.connect(this.sfxBusGain);
    } else {
      env.connect(this.sfxBusGain);
    }

    osc.start(t0);
    osc.stop(t0 + duration + 0.015);
  }

  /**
   * 溫暖泛音鐘琴／豎琴／鋼片琴音粒（自動適配星夜頌缽或聖誕鋼片琴泛音比）
   */
  _triggerHarmonicTone({
    freq = 440,
    delay = 0,
    duration = 1.4,
    attack = 0.012,
    gain = 0.18,
    pan = 0,
    celesta = this.getScale().celestaTint
  }) {
    if (!this._canPlaySfx()) return;
    const ctx = this.ctx;
    const lead = ctx.state === 'running' ? 0.002 : 0.016;
    const t0 = ctx.currentTime + lead + delay;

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

    const partials = celesta
      ? [
          { mult: 1.0, amp: 0.76, decay: 1.0, type: 'sine' },
          { mult: 2.0, amp: 0.30, decay: 0.65, type: 'sine' },
          { mult: 3.004, amp: 0.12, decay: 0.38, type: 'sine' }
        ]
      : [
          { mult: 1.0, amp: 0.80, decay: 1.0, type: 'triangle' },
          { mult: 2.002, amp: 0.25, decay: 0.60, type: 'sine' }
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

  /** 打散整疊 78 張塔羅牌：立體聲波浪散開刷牌風聲 + 厚卡紙落桌層次聲 */
  playScatterDeck() {
    if (!this._canPlaySfx()) return;
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      const pan = (u * 2 - 1) * 0.65;
      const d = i * 0.034;
      this._triggerNoiseBurst({
        delay: d,
        duration: 0.16 + Math.random() * 0.05,
        attack: 0.014,
        freqStart: 1380 - i * 75,
        freqEnd: 520,
        q: 0.85,
        gain: 0.46 * (1 - u * 0.22),
        pan
      });
      this._triggerCardBodyThump({
        delay: d + 0.01,
        freqStart: 270 - i * 14,
        freqEnd: 115,
        duration: 0.045,
        gain: 0.14 * (1 - u * 0.25),
        pan
      });
    }
  }

  /**
   * 洗牌階段每幀更新：隨桌面上卡牌實際滑動速度即時控制絲絨摩擦聲與紙牌擦碰顆粒聲
   */
  updateShuffleFriction(avgSpeed = 0, movingCardsCount = 0) {
    if (!this.ctx || !this.shuffleGain || !this.shuffleFilter) return;
    const now = this.ctx.currentTime;

    if (this.muted || this.hiddenMuted || this.currentStage !== '4_SHUFFLE' || movingCardsCount <= 0) {
      this.shuffleGain.gain.setTargetAtTime(0.0, now, 0.045);
      return;
    }

    const intensity = Math.min(1, (avgSpeed / 3.8) * Math.min(1, movingCardsCount / 6));
    const targetGain = intensity > 0.012 ? Math.min(0.54, 0.08 + intensity * 0.46) : 0.0;
    const targetFreq = 420 + intensity * 920;

    this.shuffleGain.gain.setTargetAtTime(targetGain, now, 0.032);
    this.shuffleFilter.frequency.setTargetAtTime(targetFreq, now, 0.038);

    // 手指撥動帶起多張牌碰撞時，觸發清晰的厚卡紙邊緣擦碰聲
    const perfNow = performance.now();
    if (intensity > 0.18 && perfNow - this.lastRustleGrainAt > 62 + Math.random() * 52) {
      this.lastRustleGrainAt = perfNow;
      const pan = (Math.random() - 0.5) * 0.72;
      this._triggerNoiseBurst({
        delay: 0,
        duration: 0.044,
        attack: 0.004,
        freqStart: 1450 + Math.random() * 680,
        freqEnd: 780,
        q: 1.25,
        gain: 0.20 + intensity * 0.22,
        pan
      });
      this._triggerCardBodyThump({
        delay: 0.002,
        freqStart: 310 + Math.random() * 80,
        freqEnd: 150,
        duration: 0.032,
        gain: 0.08 + intensity * 0.08,
        pan
      });
    }
  }

  /** 收攏牌組：柔和向中央聚攏刷風聲 + 0.43s 成疊對齊紮實落桌聲 */
  playGatherDeck() {
    if (!this._canPlaySfx()) return;
    this.updateShuffleFriction(0, 0);
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.38,
      attack: 0.09,
      freqStart: 460,
      freqEnd: 1180,
      q: 0.85,
      gain: 0.44,
      pan: 0
    });
    // 0.43s 收齊落地時的厚卡紙成疊沉穩對齊聲
    this._triggerNoiseBurst({
      delay: 0.42,
      duration: 0.075,
      attack: 0.004,
      freqStart: 520,
      freqEnd: 180,
      q: 0.8,
      filterType: 'lowpass',
      gain: 0.52,
      pan: 0
    });
    this._triggerCardBodyThump({
      delay: 0.42,
      freqStart: 195,
      freqEnd: 68,
      duration: 0.085,
      gain: 0.32,
      pan: 0
    });
  }

  /** 範例 C 單向魔術絲帶抹牌展開：由左 (-0.65) 至右 (+0.65) 的 7 連發刷牌展開聲 + 中央牌聚光泛音 */
  playRibbonFanSweep() {
    if (!this._canPlaySfx()) return;
    // 0 ~ 0.18s 移至左側起點的輕滑聲
    this._triggerNoiseBurst({
      delay: 0.02,
      duration: 0.18,
      attack: 0.025,
      freqStart: 760,
      freqEnd: 540,
      q: 0.95,
      gain: 0.30,
      pan: -0.48
    });

    // 0.21s 起由左至右 7 張主牌依序絲滑刷開
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      const d = 0.21 + u * 0.34;
      const pan = -0.62 + u * 1.24;
      this._triggerNoiseBurst({
        delay: d,
        duration: 0.082,
        attack: 0.006,
        freqStart: 1120 + i * 95,
        freqEnd: 700 + i * 45,
        q: 1.15,
        gain: 0.34 + (i === 3 ? 0.10 : 0),
        pan
      });
      this._triggerCardBodyThump({
        delay: d,
        freqStart: 290 + i * 18,
        freqEnd: 145,
        duration: 0.036,
        gain: 0.11,
        pan
      });
    }

    // 中央主牌亮起金框時的清亮主題泛音
    const notes = this.getScale().chimeNotes;
    this._triggerHarmonicTone({
      freq: notes[3],
      delay: 0.55,
      duration: 1.3,
      attack: 0.025,
      gain: 0.16,
      pan: 0
    });
  }

  /** 3D 圓弧命運轉盤捲動跨過每張牌時的厚卡紙清脆撥牌聲 */
  playCarouselTick(speedFactor = 1.0) {
    if (!this._canPlaySfx()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastCarouselTickAt < 36) return;
    this.lastCarouselTickAt = nowMs;

    const sp = Math.max(0.6, Math.min(2.2, speedFactor));
    const pan = (Math.random() - 0.5) * 0.18;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.042,
      attack: 0.003,
      freqStart: (1420 + Math.random() * 180) * (0.9 + sp * 0.12),
      freqEnd: 760,
      q: 1.35,
      gain: Math.min(0.48, 0.28 + sp * 0.08),
      pan
    });
    this._triggerCardBodyThump({
      delay: 0,
      freqStart: 360 * (0.92 + sp * 0.08),
      freqEnd: 165,
      duration: 0.032,
      gain: Math.min(0.16, 0.10 + sp * 0.03),
      pan
    });
  }

  /** 確認抽出中央高亮卡牌：紙牌抽離滑音 + 雙音靈光泛音 */
  playCardDraw() {
    if (!this._canPlaySfx()) return;
    const notes = this.getScale().chimeNotes;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.16,
      attack: 0.01,
      freqStart: 900,
      freqEnd: 1680,
      q: 1.0,
      gain: 0.44,
      pan: 0
    });
    this._triggerCardBodyThump({
      delay: 0,
      freqStart: 280,
      freqEnd: 140,
      duration: 0.045,
      gain: 0.15
    });
    this._triggerHarmonicTone({
      freq: notes[0],
      delay: 0.02,
      duration: 1.2,
      attack: 0.01,
      gain: 0.20,
      pan: -0.14
    });
    this._triggerHarmonicTone({
      freq: notes[3],
      delay: 0.085,
      duration: 1.5,
      attack: 0.012,
      gain: 0.23,
      pan: 0.14
    });
  }

  /** 抽齊牌陣後剩餘牌組如羽毛般往下滑落退場 */
  playDeckDismiss() {
    if (!this._canPlaySfx()) return;
    for (let i = 0; i < 4; i++) {
      this._triggerNoiseBurst({
        delay: i * 0.055,
        duration: 0.25,
        attack: 0.035,
        freqStart: 980 - i * 115,
        freqEnd: 340,
        q: 0.9,
        gain: 0.30,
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

      this._cleanupMeditationNodes(0.15);

      // 按下瞬間給予一聲輕柔清透的頌缽觸擊泛音，隨即湧現持續共鳴
      this._triggerHarmonicTone({
        freq: sc.droneFifth * 2,
        delay: 0,
        duration: 1.5,
        attack: 0.012,
        gain: 0.17
      });

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.setTargetAtTime(0.24, now, 0.45);
      master.connect(this.sfxBusGain);

      const freqs = [sc.droneRoot * 2, sc.droneRoot * 2 + 1.5, sc.droneFifth * 2, sc.droneOct * 2];
      const amps = [0.46, 0.32, 0.26, 0.12];
      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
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
        attack: 0.015,
        gain: 0.20,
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
      duration: 2.2,
      attack: 0.14,
      gain: 0.26,
      celesta: false
    });
    this._triggerHarmonicTone({
      freq: sc.droneFifth * 2,
      delay: 0.15,
      duration: 1.85,
      attack: 0.10,
      gain: 0.15
    });
  }

  /** 階段 6 將桌上牌拿近至鏡頭前預備翻開 */
  playCardPickup() {
    if (!this._canPlaySfx()) return;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.16,
      attack: 0.02,
      freqStart: 580,
      freqEnd: 1240,
      q: 0.95,
      gain: 0.34
    });
    this._triggerCardBodyThump({
      delay: 0,
      freqStart: 250,
      freqEnd: 120,
      duration: 0.042,
      gain: 0.12
    });
  }

  /** 階段 6 牌面翻開揭曉瞬間（正位清朗開闊、逆位深邃靜思） */
  playCardFlip(isReversed = false) {
    if (!this._canPlaySfx()) return;
    const sc = this.getScale();
    const chord = isReversed ? sc.reversedChord : sc.uprightChord;

    // 翻牌破風清脆紙聲 + 實體翻轉彈響
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.11,
      attack: 0.005,
      freqStart: 1560,
      freqEnd: 620,
      q: 1.05,
      gain: 0.48
    });
    this._triggerCardBodyThump({
      delay: 0.004,
      freqStart: 320,
      freqEnd: 130,
      duration: 0.048,
      gain: 0.18
    });

    // 牌義揭曉和弦琶音
    chord.forEach((freq, idx) => {
      this._triggerHarmonicTone({
        freq,
        delay: 0.025 + idx * 0.055,
        duration: 1.8 - idx * 0.12,
        attack: 0.012,
        gain: 0.19 - idx * 0.018,
        pan: (idx - 1.5) * 0.16
      });
    });
  }

  // ==================== 3. 介面、對話與條漫細節音效 ====================

  /** 索拉雅打字機說話時的輕柔羊皮紙微響（柔和清晰、久聽不刮耳） */
  playTypewriterTick() {
    if (!this._canPlaySfx()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTypewriterAt < 82) return;
    this.lastTypewriterAt = nowMs;

    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.026,
      attack: 0.003,
      freqStart: 960 + Math.random() * 160,
      freqEnd: 560,
      q: 1.4,
      gain: 0.11
    });
    this._triggerCardBodyThump({
      delay: 0,
      freqStart: 480 + Math.random() * 60,
      freqEnd: 260,
      duration: 0.020,
      gain: 0.038
    });
  }

  /** 鑲金按鈕點擊回饋 */
  playUiClick(variant = 'gold') {
    if (!this._canPlaySfx()) return;
    const notes = this.getScale().chimeNotes;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.034,
      attack: 0.003,
      freqStart: 1320,
      freqEnd: 720,
      q: 1.3,
      gain: 0.24
    });
    this._triggerCardBodyThump({
      delay: 0,
      freqStart: 420,
      freqEnd: 190,
      duration: 0.028,
      gain: 0.11
    });
    if (variant === 'gold') {
      this._triggerHarmonicTone({
        freq: notes[3],
        delay: 0.004,
        duration: 0.62,
        attack: 0.006,
        gain: 0.17
      });
    }
  }

  /** 打開／關閉詳細解牌書頁與過往紀錄簿：羊皮紙翻頁聲 */
  playBookToggle(opening = true) {
    if (!this._canPlaySfx()) return;
    this._triggerNoiseBurst({
      delay: 0,
      duration: 0.22,
      attack: 0.025,
      freqStart: opening ? 620 : 1080,
      freqEnd: opening ? 1320 : 520,
      q: 0.9,
      gain: 0.42,
      pan: opening ? 0.16 : -0.16
    });
    this._triggerCardBodyThump({
      delay: 0.015,
      freqStart: opening ? 220 : 180,
      freqEnd: 95,
      duration: 0.05,
      gain: 0.12
    });
  }

  /** 條漫往上滑動浮現新分鏡格時的輕柔燭光微鳴 */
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
      duration: 1.05,
      attack: 0.03,
      gain: 0.11,
      pan: (Math.random() - 0.5) * 0.25
    });
  }
}
