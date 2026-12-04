/**
 * 索拉雅 (Soraya) 2D 網格骨架即時動畫器 (Live2D 風格 WebGL Mesh-Deformation Rig)
 *
 * 將透明去背立繪 (soraya_open.webp / soraya_close.webp) 切分為高密度 2D 柔性網格：
 * - 手肘與前臂穩貼牌桌邊緣（底部錨定不動）
 * - 胸口與雙肩隨呼吸柔和起伏
 * - 頭部與上身帶雙頻自然微晃與溫暖歪頭傾聽動作
 * - 兩側捲髮、披肩與耳環具相位延遲的柔和擺動慣性
 * - 自然單眨眼、偶發雙眨眼、思考時閉眼深呼吸、說話時微幅前傾點頭節奏
 * - 搭配燭光搖曳光暈與漂浮星塵粒子
 */

const VERT_SRC = `
  attribute vec2 aUv;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uBreath;
  uniform float uSway;
  uniform float uHeadTilt;
  uniform float uNod;
  uniform float uSpeakBob;
  uniform float uLeanScale;

  float sstep(float edge0, float edge1, float x) {
    float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    vUv = aUv;
    vec2 p = aUv; // (0,0) = 左上, (1,1) = 右下

    // 底部手肘貼合牌桌權重：v=0.97..1.0 錨定於桌面，往上平滑釋放活動度
    float tableFree = 1.0 - sstep(0.84, 0.99, p.y);

    // 1. 身體以桌面雙肘中點 (0.5, 0.94) 為支點柔和左右微晃
    float heightFromTable = max(0.0, 0.94 - p.y);
    p.x += uSway * heightFromTable * 1.15 * tableFree;

    // 2. 頭部與頸肩溫暖歪頭傾聽（以雙手托腮處 (0.5, 0.44) 為柔和旋轉支點）
    float headMask = (1.0 - sstep(0.34, 0.62, p.y)) * tableFree;
    if (headMask > 0.001) {
      vec2 pivot = vec2(0.5, 0.44);
      vec2 rel = p - pivot;
      float ang = uHeadTilt * headMask;
      float c = cos(ang);
      float s = sin(ang);
      vec2 rotRel = vec2(rel.x * c - rel.y * s, rel.x * s + rel.y * c);
      p = pivot + rotRel;
    }

    // 3. 呼吸起伏：雙肩與胸口柔和抬升與微幅外擴
    float torsoMask = sstep(0.05, 0.25, p.y) * (1.0 - sstep(0.76, 0.96, p.y));
    p.y -= uBreath * 0.0085 * tableFree;
    p.x += (p.x - 0.5) * uBreath * 0.011 * torsoMask;

    // 4. 說話／眨眼／傾聽時的細微點頭律動
    float upperMask = (1.0 - sstep(0.28, 0.68, p.y)) * tableFree;
    p.y += (uNod + uSpeakBob) * upperMask;

    // 5. 兩側長捲髮、頭紗與披肩的相位延遲柔波擺動（跟隨慣性）
    float sideDist = abs(aUv.x - 0.5);
    float hairMask = sstep(0.15, 0.36, sideDist) * sstep(0.14, 0.48, aUv.y) * tableFree;
    float hairWave = sin(uTime * 1.15 - aUv.y * 5.2) * 0.0038 + sin(uTime * 0.68 - 0.95) * 0.0046;
    p.x += hairWave * hairMask;
    p.y += cos(uTime * 1.05 - sideDist * 4.0) * 0.0018 * hairMask;

    // 6. 說話或專注傾聽時以桌面支點微幅前傾放大
    vec2 basePivot = vec2(0.5, 0.96);
    p = basePivot + (p - basePivot) * uLeanScale;

    // 轉為 NDC 座標 [-1, 1]
    vec2 ndc = vec2(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0);
    gl_Position = vec4(ndc, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 vUv;

  uniform sampler2D uTexOpen;
  uniform sampler2D uTexClose;
  uniform float uBlink;
  uniform float uCandleGlow;

  void main() {
    if (vUv.x < 0.0 || vUv.x > 1.0 || vUv.y < 0.0 || vUv.y > 1.0) {
      discard;
    }
    vec4 colOpen = texture2D(uTexOpen, vUv);
    vec4 colClose = texture2D(uTexClose, vUv);
    vec4 col = mix(colOpen, colClose, clamp(uBlink, 0.0, 1.0));

    // 溫暖燭光微幅呼吸提亮（髮絲與肩頭泛起柔和暖金光澤）
    float topWarmth = (1.0 - vUv.y * 0.55) * uCandleGlow;
    col.rgb += col.rgb * vec3(0.08, 0.055, 0.02) * topWarmth;

    // 底部前臂邊緣極輕柔羽化融入牌桌陰影
    float bottomFeather = smoothstep(1.0, 0.965, vUv.y);
    col.a *= bottomFeather;

    gl_FragColor = col;
  }
`;

export class SorayaStage2D {
  constructor({ stageEl, charCanvas, fxCanvas }) {
    this.stageEl = stageEl;
    this.charCanvas = charCanvas;
    this.fxCanvas = fxCanvas;
    this.fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;

    // 'IDLE' | 'THINKING' | 'SPEAKING'
    this.state = 'IDLE';
    this.active = true;
    this.loadedCount = 0;

    // 視線與微動作狀態
    this.pointerTargetX = 0; // [-1, 1]
    this.pointerSmoothX = 0;
    this.blinkValue = 0;
    this.blinkTimer = 2.4;
    this.blinkQueue = []; // 支援單眨與偶發雙眨
    this.gestureTimer = 6.5;
    this.gesturePhase = 0; // 偶發溫暖歪頭微笑小動作
    this.gestureDir = 1;
    this.leanCurrent = 1.0;
    this.thinkCloseBlend = 0;

    // 漂浮星光微塵粒子
    this.particles = Array.from({ length: 28 }, () => this.makeParticle(true));

    this.gl = null;
    this.program = null;
    this.texOpen = null;
    this.texClose = null;
    this.vertexCount = 0;
    this.uniforms = {};

    this.initWebGL();
    this.loadTextures();
    this.bindEvents();
    this.resize();
  }

  makeParticle(randomY = false) {
    return {
      x: Math.random(),
      y: randomY ? Math.random() * 0.72 : 0.68 + Math.random() * 0.1,
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.014,
      vy: -(0.012 + Math.random() * 0.022),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55
    };
  }

  initWebGL() {
    if (!this.charCanvas) return;
    const gl =
      this.charCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: true }) ||
      this.charCanvas.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false });
    if (!gl) return;
    this.gl = gl;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    this.program = prog;

    // 建立 36x36 細分網格 (Triangles)
    const cols = 36;
    const rows = 36;
    const uvs = [];
    for (let r = 0; r < rows; r++) {
      const v0 = r / rows;
      const v1 = (r + 1) / rows;
      for (let c = 0; c < cols; c++) {
        const u0 = c / cols;
        const u1 = (c + 1) / cols;
        uvs.push(u0, v0, u1, v0, u0, v1);
        uvs.push(u1, v0, u1, v1, u0, v1);
      }
    }
    this.vertexCount = uvs.length / 2;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW);

    const aUv = gl.getAttribLocation(prog, 'aUv');
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

    this.uniforms = {
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uBreath: gl.getUniformLocation(prog, 'uBreath'),
      uSway: gl.getUniformLocation(prog, 'uSway'),
      uHeadTilt: gl.getUniformLocation(prog, 'uHeadTilt'),
      uNod: gl.getUniformLocation(prog, 'uNod'),
      uSpeakBob: gl.getUniformLocation(prog, 'uSpeakBob'),
      uLeanScale: gl.getUniformLocation(prog, 'uLeanScale'),
      uBlink: gl.getUniformLocation(prog, 'uBlink'),
      uCandleGlow: gl.getUniformLocation(prog, 'uCandleGlow'),
      uTexOpen: gl.getUniformLocation(prog, 'uTexOpen'),
      uTexClose: gl.getUniformLocation(prog, 'uTexClose')
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }

  loadTextures() {
    if (!this.gl) return;
    this.texOpen = this.createTextureFromUrl('./assets/character/soraya_open.webp');
    this.texClose = this.createTextureFromUrl('./assets/character/soraya_close.webp');
  }

  createTextureFromUrl(url) {
    const gl = this.gl;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0, 0])
    );

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      this.loadedCount++;
    };
    img.src = url;
    return tex;
  }

  bindEvents() {
    window.addEventListener('pointermove', (e) => {
      if (!this.active) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      this.pointerTargetX = Math.max(-1, Math.min(1, nx));
    });
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.charCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 角色畫布維持 951:827 比例並給予微幅擺動安全邊距
    const rect = this.charCanvas.getBoundingClientRect();
    const cw = Math.max(320, Math.round((rect.width || 420) * dpr));
    const ch = Math.max(280, Math.round((rect.height || 365) * dpr));
    if (this.charCanvas.width !== cw || this.charCanvas.height !== ch) {
      this.charCanvas.width = cw;
      this.charCanvas.height = ch;
    }

    if (this.fxCanvas) {
      const fw = Math.max(300, Math.round(window.innerWidth * dpr));
      const fh = Math.max(400, Math.round(window.innerHeight * dpr));
      if (this.fxCanvas.width !== fw || this.fxCanvas.height !== fh) {
        this.fxCanvas.width = fw;
        this.fxCanvas.height = fh;
      }
    }
  }

  setState(nextState) {
    if (this.state === nextState) return;
    const prev = this.state;
    this.state = nextState;
    // 從思考閉眼轉為開口說話時，觸發一次溫柔抬眼與微傾小動作
    if (prev === 'THINKING' && nextState === 'SPEAKING') {
      this.triggerWarmGesture();
    }
  }

  triggerWarmGesture() {
    if (this.gesturePhase <= 0.01) {
      this.gesturePhase = 0.001;
      this.gestureDir = Math.random() > 0.5 ? 1 : -1;
    }
  }

  setActive(active) {
    this.active = active;
    if (active) {
      this.resize();
    }
  }

  update(dt, nowMs) {
    if (!this.active) return;
    const clampedDt = Math.min(dt, 0.05);
    const t = nowMs * 0.001;

    // 1. 平滑追蹤玩家視線／指尖水平位置
    this.pointerSmoothX += (this.pointerTargetX - this.pointerSmoothX) * Math.min(1, clampedDt * 2.8);

    // 2. 處理自然眨眼佇列與思考閉眼冥想狀態
    const targetThinkClose = this.state === 'THINKING' ? 1.0 : 0.0;
    this.thinkCloseBlend += (targetThinkClose - this.thinkCloseBlend) * Math.min(1, clampedDt * 5.2);

    this.blinkTimer -= clampedDt;
    if (this.blinkTimer <= 0 && this.blinkQueue.length === 0 && this.state !== 'THINKING') {
      // 排程一次柔和單眨，18% 機率排程靈動雙眨眼
      this.blinkQueue.push({ elapsed: 0, dur: 0.28 });
      if (Math.random() < 0.18) {
        this.blinkQueue.push({ elapsed: -0.09, dur: 0.24 });
      }
      this.blinkTimer = 2.8 + Math.random() * 3.2;
    }

    let autoBlink = 0;
    if (this.blinkQueue.length > 0) {
      const cur = this.blinkQueue[0];
      cur.elapsed += clampedDt;
      if (cur.elapsed >= 0) {
        const u = cur.elapsed / cur.dur;
        if (u >= 1) {
          this.blinkQueue.shift();
        } else {
          // 快速輕闔、柔和睜開曲線
          autoBlink = u < 0.42 ? Math.sin((u / 0.42) * (Math.PI * 0.5)) : Math.cos(((u - 0.42) / 0.58) * (Math.PI * 0.5));
        }
      }
    }

    this.blinkValue = Math.max(this.thinkCloseBlend, autoBlink);

    // 3. 偶發「溫暖歪頭凝視／輕輕頷首」小動作（每 8~13 秒自然出現一次）
    if (this.gesturePhase > 0) {
      this.gesturePhase += clampedDt * 0.42;
      if (this.gesturePhase >= 1) {
        this.gesturePhase = 0;
        this.gestureTimer = 7.5 + Math.random() * 5.5;
      }
    } else {
      this.gestureTimer -= clampedDt;
      if (this.gestureTimer <= 0) {
        this.triggerWarmGesture();
      }
    }
    const gestureCurve = this.gesturePhase > 0 ? Math.sin(this.gesturePhase * Math.PI) : 0;

    // 4. 計算骨架運動參數
    const breathSpeed = this.state === 'THINKING' ? 1.1 : 1.48;
    const breath = Math.sin(t * breathSpeed) * 0.5 + 0.5;

    const sway =
      Math.sin(t * 0.64) * 0.0105 +
      Math.sin(t * 1.13 + 1.4) * 0.0042 +
      this.pointerSmoothX * 0.0085;

    const headTilt =
      Math.sin(t * 0.52 + 0.6) * 0.018 +
      gestureCurve * 0.032 * this.gestureDir +
      this.thinkCloseBlend * 0.022 +
      this.pointerSmoothX * 0.014;

    const nod =
      this.blinkValue * 0.0022 +
      gestureCurve * 0.0036 +
      Math.sin(t * 0.88) * 0.0014;

    const speakBob =
      this.state === 'SPEAKING'
        ? (Math.sin(t * 6.4) * 0.5 + 0.5) * 0.0028 + Math.sin(t * 2.7) * 0.0015
        : 0;

    const targetLean = this.state === 'SPEAKING' ? 1.016 : this.state === 'THINKING' ? 0.996 : 1.0;
    this.leanCurrent += (targetLean - this.leanCurrent) * Math.min(1, clampedDt * 3.5);

    const candleGlow =
      0.65 + Math.sin(t * 3.1) * 0.18 + Math.sin(t * 7.3) * 0.08 + (this.state === 'SPEAKING' ? 0.15 : 0);

    this.renderCharacter({
      t,
      breath,
      sway,
      headTilt,
      nod,
      speakBob,
      leanScale: this.leanCurrent,
      blink: this.blinkValue,
      candleGlow
    });

    this.renderAmbientFx(clampedDt, t, candleGlow);
  }

  renderCharacter(params) {
    const gl = this.gl;
    if (!gl || !this.program || this.loadedCount < 2) return;

    gl.viewport(0, 0, this.charCanvas.width, this.charCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(this.program);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texOpen);
    gl.uniform1i(this.uniforms.uTexOpen, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.texClose);
    gl.uniform1i(this.uniforms.uTexClose, 1);

    gl.uniform1f(this.uniforms.uTime, params.t);
    gl.uniform1f(this.uniforms.uBreath, params.breath);
    gl.uniform1f(this.uniforms.uSway, params.sway);
    gl.uniform1f(this.uniforms.uHeadTilt, params.headTilt);
    gl.uniform1f(this.uniforms.uNod, params.nod);
    gl.uniform1f(this.uniforms.uSpeakBob, params.speakBob);
    gl.uniform1f(this.uniforms.uLeanScale, params.leanScale);
    gl.uniform1f(this.uniforms.uBlink, params.blink);
    gl.uniform1f(this.uniforms.uCandleGlow, params.candleGlow);

    gl.drawArrays(gl.TRIANGLES, 0, this.vertexCount);
  }

  renderAmbientFx(dt, t, candleGlow) {
    if (!this.fxCtx || !this.fxCanvas) return;
    const ctx = this.fxCtx;
    const w = this.fxCanvas.width;
    const h = this.fxCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // 頂部吊燈與兩側燭燈的柔和呼吸暖光暈
    const gradTop = ctx.createRadialGradient(w * 0.5, h * 0.24, 10, w * 0.5, h * 0.28, w * 0.52);
    gradTop.addColorStop(0, `rgba(255, 214, 138, ${(0.12 * candleGlow).toFixed(3)})`);
    gradTop.addColorStop(1, 'rgba(255, 190, 100, 0)');
    ctx.fillStyle = gradTop;
    ctx.fillRect(0, 0, w, h * 0.7);

    // 漂浮金色星塵微粒
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx * dt + Math.sin(t * 0.8 + p.phase) * 0.00025;
      p.y += p.vy * dt;
      if (p.y < 0.04 || p.x < 0.02 || p.x > 0.98) {
        this.particles[i] = this.makeParticle(false);
        continue;
      }
      const twinkle = 0.45 + 0.55 * Math.sin(t * 2.4 + p.phase);
      const px = p.x * w;
      const py = p.y * h;
      const rad = p.r * (window.devicePixelRatio || 1);

      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 228, 168, ${(p.alpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }
  }
}

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('Soraya shader compile error:', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}
