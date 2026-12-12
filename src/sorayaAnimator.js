/**
 * 索拉雅 (Soraya) 2.5D 四層景深濃彩油畫舞台渲染器
 *
 * 嚴格依前後物理遮擋順序分四層即時渲染：
 *  - Layer 0 (bg_alcove.webp)         ：暗調神秘星光帳篷背景（帶遠景微視差）
 *  - Layer 1 (soraya_body_open/close) ：索拉雅身體、胸肩、長髮與臉龐（下半身延伸至桌沿後方；含呼吸、微晃與零跳動眼皮捲簾眨眼）
 *  - Layer 2 (table_foreground.webp)  ：獨立前景塔羅牌桌圖層（蓋在索拉雅下半身與腰際之上，桌面中央聚集神秘暖金光影）
 *  - Layer 3 (soraya_arms_front.webp) ：獨立手肘、蕾絲前臂與交握雙手圖層（蓋在前景桌面上並投下接觸陰影，與身體層共享變形骨架零接縫）
 */

const STAGE_ASPECT = 848 / 1264; // 原始 2:3 舞台比例

// Layer 0 (背景) 與 Layer 2 (前景桌面) 共用平面頂點著色器
const STAGE_QUAD_VERT = `
  attribute vec2 aUv;
  varying vec2 vUv;

  uniform vec2 uStageScale;
  uniform vec2 uStageOffset;
  uniform float uParallaxX;

  void main() {
    vUv = aUv;
    vec2 stagePos = vec2(aUv.x + uParallaxX, aUv.y);
    vec2 ndc = (stagePos - vec2(0.5, 0.5) + uStageOffset) * 2.0 * uStageScale;
    ndc.y = -ndc.y;
    gl_Position = vec4(ndc, 0.0, 1.0);
  }
`;

// Layer 0 / Layer 2 片段著色器（支援前景桌面中央聚光呼吸光影與側邊暗角融入）
const STAGE_QUAD_FRAG = `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uTex;
  uniform float uIsTable;
  uniform float uSpotPulse;
  uniform float uCharLit;
  uniform float uBgLit;

  void main() {
    if (vUv.x < 0.0 || vUv.x > 1.0 || vUv.y < 0.0 || vUv.y > 1.0) {
      discard;
    }
    vec4 col = texture2D(uTex, vUv);
    if (col.a <= 0.002) {
      discard;
    }

    if (uIsTable > 0.5) {
      // 桌面中央緊鄰索拉雅雙手處隨人物燭光 (uCharLit) 先行柔和亮起，四周桌緣隨背景亮度 (uBgLit) 保持微暗或回亮
      vec2 dSpot = (vUv - vec2(0.50, 0.615)) / vec2(0.24, 0.125);
      float spot = exp(-dot(dSpot, dSpot));
      col.rgb *= (0.94 + spot * (0.16 + 0.10 * uSpotPulse));
      col.rgb += vec3(0.055, 0.036, 0.008) * spot * uSpotPulse;
      float tableLit = mix(uBgLit, max(uBgLit, uCharLit * 0.80), spot * 0.85);
      col.rgb *= tableLit;
    } else {
      // 背景帳篷獨立由 uBgLit 控制：從全黑浮現時僅停在微暗 (約 0.30)，待解牌結果完成才平滑升至 1.0 全亮
      vec2 dLantern = (vUv - vec2(0.50, 0.075)) / vec2(0.14, 0.09);
      float lGlow = exp(-dot(dLantern, dLantern));
      col.rgb += vec3(0.05, 0.032, 0.01) * lGlow * uSpotPulse * uBgLit;
      col.rgb *= uBgLit;
    }

    // 超寬螢幕左右邊緣平滑融入深黑底色
    float edgeFade = smoothstep(0.0, 0.065, vUv.x) * smoothstep(1.0, 0.935, vUv.x);
    col.rgb *= edgeFade;

    gl_FragColor = col;
  }
`;

// Layer 1 (索拉雅身體層) 與 Layer 3 (手肘雙手前景層) 100% 共用同一套柔性骨架頂點著色器，確保手臂交界零接縫！
const CHAR_RIG_VERT = `
  attribute vec2 aUv;
  varying vec2 vUv;

  uniform vec4 uCharRect; // (x0, y0, w, h) 於 Stage [0..1] 座標
  uniform vec2 uStageScale;
  uniform vec2 uStageOffset;
  uniform float uTableParallaxX;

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
    vec2 p = aUv; // 角色局部 UV (0..1, 1024x1024)

    // v=0.876 對應手肘落於前景桌面的基準線：手肘處完全鎖定跟隨前景桌面，往上平滑釋放呼吸與微晃！
    float tableFree = 1.0 - sstep(0.76, 0.885, p.y);

    // 1. 上身以雙肘桌面支點 (0.5, 0.88) 柔和左右微晃
    float heightFromTable = max(0.0, 0.88 - p.y);
    p.x += uSway * heightFromTable * 1.15 * tableFree;

    // 2. 頭部與頸肩溫暖歪頭傾聽（以交握雙手托腮處 (0.5, 0.43) 為柔和旋轉支點）
    float headMask = (1.0 - sstep(0.35, 0.58, p.y)) * tableFree;
    if (headMask > 0.001) {
      vec2 pivot = vec2(0.5, 0.43);
      vec2 rel = p - pivot;
      float ang = uHeadTilt * headMask;
      float c = cos(ang);
      float s = sin(ang);
      p = pivot + vec2(rel.x * c - rel.y * s, rel.x * s + rel.y * c);
    }

    // 3. 胸肩自然呼吸起伏
    float torsoMask = sstep(0.08, 0.28, p.y) * (1.0 - sstep(0.72, 0.88, p.y));
    p.y -= uBreath * 0.0076 * tableFree;
    p.x += (p.x - 0.5) * uBreath * 0.0095 * torsoMask;

    // 4. 說話與傾聽細微頷首（與眨眼完全解耦，零眨眼跳動）
    float upperMask = (1.0 - sstep(0.30, 0.65, p.y)) * tableFree;
    p.y += (uNod + uSpeakBob) * upperMask;

    // 5. 兩側長捲髮、金幣頭紗與披肩的相位延遲柔波擺動
    float sideDist = abs(aUv.x - 0.5);
    float hairMask = sstep(0.16, 0.36, sideDist) * sstep(0.16, 0.46, aUv.y) * tableFree;
    float hairWave = sin(uTime * 1.10 - aUv.y * 5.0) * 0.0034 + sin(uTime * 0.62 - 0.95) * 0.0040;
    p.x += hairWave * hairMask;
    p.y += cos(uTime * 1.00 - sideDist * 4.0) * 0.0015 * hairMask;

    // 6. 說話時以桌沿雙肘支點微幅前傾靠近玩家
    vec2 basePivot = vec2(0.5, 0.88);
    p = basePivot + (p - basePivot) * mix(1.0, uLeanScale, tableFree);

    // 轉換至 Stage [0..1] 座標並同步桌面微視差，保證手肘永遠釘在桌面同一個點！
    vec2 stagePos = vec2(
      uCharRect.x + p.x * uCharRect.z + uTableParallaxX,
      uCharRect.y + p.y * uCharRect.w
    );

    vec2 ndc = (stagePos - vec2(0.5, 0.5) + uStageOffset) * 2.0 * uStageScale;
    ndc.y = -ndc.y;
    gl_Position = vec4(ndc, 0.0, 1.0);
  }
`;

// Layer 1 & Layer 3 角色片段著色器（uIsArmsPass=0 時啟用 Live2D 式解剖曲線眼皮與睫毛變形眨眼；uIsArmsPass=1 時渲染前景手肘與雙手）
const CHAR_RIG_FRAG = `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uTexPrimary;
  uniform sampler2D uTexClose;
  uniform float uIsArmsPass;
  uniform float uBlink;
  uniform float uTableGlow;
  uniform float uCharLit;
  uniform float uBgLit;

  float evalCubic(vec4 c, float t) {
    return c.x + t * (c.y + t * (c.z + t * c.w));
  }

  vec4 sampleAnatomicalEye(
    vec2 px,
    float xc,
    float hw,
    vec4 cTop,
    vec4 cOpen,
    vec4 cClose,
    vec4 cBot,
    float b,
    out float outMask
  ) {
    outMask = 0.0;
    float t = (px.x - xc) / hw;
    if (abs(t) >= 1.20) {
      return vec4(0.0);
    }

    float horizMask = 1.0 - smoothstep(0.88, 1.18, abs(t));
    float tc = clamp(t, -1.06, 1.06);

    float yTop = evalCubic(cTop, tc);
    float yOpen = evalCubic(cOpen, tc);
    float yClose = max(yOpen, evalCubic(cClose, tc));
    float yBot = evalCubic(cBot, tc);

    if (px.y <= yTop - 2.0 || px.y >= yBot + 2.0) {
      return vec4(0.0);
    }

    float vertMask =
      smoothstep(yTop - 1.5, yTop + 2.5, px.y) *
      (1.0 - smoothstep(yBot - 2.5, yBot + 1.5, px.y));
    float mask = horizMask * vertMask;
    if (mask <= 0.001) {
      return vec4(0.0);
    }
    outMask = mask;

    // 內外眼角錨定不動，上眼瞼弧線隨眨眼進度由上拱平滑過渡為半闔直線再轉為下彎新月線
    float be = b * horizMask;
    float yLid = mix(yOpen, yClose, be);
    float dy = px.y - yLid;

    // 1. 眼瞼線上方：眉下固定不動，上眼皮與上睫毛根部同步向下延展（睜閉眼睫毛根部 100% 重合無斷裂）
    float denomTop = max(1.5, yLid - yTop);
    float sTop = clamp((px.y - yTop) / denomTop, 0.0, 1.15);
    float sClamped = min(1.0, sTop);
    float sExtra = max(0.0, sTop - 1.0) * denomTop;
    float yoUp = yTop + sClamped * (yOpen - yTop) + sExtra;
    float ycUp = yTop + sClamped * (yClose - yTop) + sExtra;

    vec4 colOpenUp = texture2D(uTexPrimary, vec2(px.x, yoUp) / 1024.0);
    vec4 colCloseUp = texture2D(uTexClose, vec2(px.x, ycUp) / 1024.0);
    vec4 colUp = mix(colOpenUp, colCloseUp, smoothstep(0.05, 0.85, b));

    if (dy <= -1.2) {
      return colUp;
    }

    // 2. 眼瞼線下方：金色瞳孔留駐眼窩，下眼瞼微幅自然上提，閉眼長睫毛隨眼皮下翻透視展開
    float denomBot = max(1.5, yBot - yLid);
    float uBot = clamp(max(0.0, dy) / denomBot, 0.0, 1.0);
    float lowerLift = 1.5 * be * (1.0 - uBot);
    float yoLo = px.y + lowerLift;

    float lashProj = 0.36 + 0.64 * b;
    float ycLo = yClose + max(0.0, dy) / lashProj;

    vec4 colOpenLo = texture2D(uTexPrimary, vec2(px.x, yoLo) / 1024.0);
    vec4 colCloseLo = texture2D(uTexClose, vec2(px.x, ycLo) / 1024.0);

    float lumaC = dot(colCloseLo.rgb, vec3(0.299, 0.587, 0.114));
    float lashDarkness = 1.0 - smoothstep(0.18, 0.48, lumaC);
    float lashReach = 2.0 + 6.5 * b;
    float lashBand = 1.0 - smoothstep(0.0, lashReach, max(0.0, dy));

    float wLashes = lashBand * (0.30 + 0.70 * lashDarkness) * smoothstep(0.08, 0.72, b);
    float wSettle = smoothstep(0.62, 0.98, b);
    vec4 colLo = mix(colOpenLo, colCloseLo, max(wLashes, wSettle));

    if (dy >= 1.2) {
      return colLo;
    }

    float seam = smoothstep(-1.2, 1.2, dy);
    return mix(colUp, colLo, seam);
  }

  void main() {
    if (vUv.x < 0.0 || vUv.x > 1.0 || vUv.y < 0.0 || vUv.y > 1.0) {
      discard;
    }

    vec4 col;
    if (uIsArmsPass > 0.5) {
      col = texture2D(uTexPrimary, vUv);
      if (col.a <= 0.003) discard;
    } else {
      float b = clamp(uBlink, 0.0, 1.0);
      vec4 colBase = texture2D(uTexPrimary, vUv);

      if (b <= 0.001 || vUv.y < 0.26 || vUv.y > 0.36 || vUv.x < 0.38 || vUv.x > 0.58) {
        col = colBase;
      } else {
        vec2 px = vUv * 1024.0;
        float eyeMask = 0.0;
        vec4 eyeCol = vec4(0.0);

        if (px.x < 492.0) {
          // 畫面左眼 (1024x1024 像素座標三次解剖曲線擬合)
          eyeCol = sampleAnatomicalEye(
            px,
            442.5,
            26.5,
            vec4(293.0503, 12.1498, 5.9595, 1.3497),
            vec4(303.5427, 10.0153, 7.8199, 2.3390),
            vec4(321.8789, 2.4083, -9.9046, 8.4706),
            vec4(333.4345, 2.0950, -8.8596, 7.4101),
            b,
            eyeMask
          );
        } else {
          // 畫面右眼 (1024x1024 像素座標三次解剖曲線擬合)
          eyeCol = sampleAnatomicalEye(
            px,
            542.5,
            28.5,
            vec4(315.0080, 0.0873, 5.7434, -0.3373),
            vec4(324.7838, 1.0556, 7.0856, -2.1505),
            vec4(341.3328, 1.4592, -10.0228, -3.1888),
            vec4(352.9995, 0.8215, -8.9974, -1.8214),
            b,
            eyeMask
          );
        }

        col = eyeMask > 0.001 ? mix(colBase, eyeCol, eyeMask) : colBase;
      }
      if (col.a <= 0.003) discard;
    }

    // 來自桌面中央聚光的神秘暖金底光映照（手肘、前臂與下顎受桌面燭光柔和提亮）
    float uplightMask = smoothstep(0.18, 0.85, vUv.y) * (1.0 - abs(vUv.x - 0.5) * 1.1);
    col.rgb += col.rgb * vec3(0.09, 0.06, 0.018) * max(0.0, uplightMask) * uTableGlow;

    // 由臉龐與交握雙手燭光核心 (0.50, 0.44) 向外柔和暈開點亮索拉雅，呈現「人從全黑中慢慢被燭光點亮」的層次感
    vec2 focusDelta = (vUv - vec2(0.50, 0.44)) / vec2(0.36, 0.42);
    float centerWeight = exp(-dot(focusDelta, focusDelta));
    float radialReveal = clamp(uCharLit * (0.76 + 0.36 * centerWeight), 0.0, 1.0);
    float smoothCharLit = radialReveal * radialReveal * (3.0 - 2.0 * radialReveal);

    // 當背景處於微暗沉思狀態 (uBgLit < 1) 時，外圍披肩微幅收斂，聚焦於寧靜閉眼的臉龐與雙手
    float outerAmbient = mix(0.76 + 0.24 * centerWeight, 1.0, uBgLit);
    vec3 candleWarmth = mix(vec3(1.12, 0.91, 0.68), vec3(1.0, 1.0, 1.0), smoothCharLit);
    col.rgb *= smoothCharLit * outerAmbient * candleWarmth;

    gl_FragColor = col;
  }
`;

export class SorayaStage2D {
  constructor({ stageEl, stageCanvas, fxCanvas, characterAssets = null }) {
    this.stageEl = stageEl;
    this.stageCanvas = stageCanvas;
    this.fxCanvas = fxCanvas;
    this.fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
    this.characterAssets = characterAssets || {
      bgAlcove: './assets/character/bg_alcove.webp',
      bodyOpen: './assets/character/soraya_body_open.webp',
      bodyClose: './assets/character/soraya_body_close.webp',
      tableForeground: './assets/character/table_foreground.webp',
      armsFront: './assets/character/soraya_arms_front.webp'
    };

    // 'IDLE' | 'THINKING' | 'SPEAKING'
    this.state = 'IDLE';
    this.active = true;
    this.loadedCount = 0;
    this.totalTextures = 5;
    this.readyResolvers = [];
    this.progressListeners = [];

    // 視線與微動作狀態
    this.pointerTargetX = 0;
    this.pointerSmoothX = 0;
    this.blinkValue = 0;
    this.blinkTimer = 2.6;
    this.blinkQueue = [];
    this.gestureTimer = 7.0;
    this.gesturePhase = 0;
    this.gestureDir = 1;
    this.leanCurrent = 1.0;
    this.breathPhase = 0;
    this.speakBlend = 0;
    this.thinkCloseBlend = 0;
    this.charLit = 1.0;
    this.targetCharLit = 1.0;
    this.bgLit = 1.0;
    this.targetBgLit = 1.0;
    this.bgRevealDelay = 0;
    this.readingViewOffset = 0;

    // 桌面聚光光錐內漂浮的金色微塵粒子
    this.particles = Array.from({ length: 26 }, () => this.makeParticle(true));

    this.gl = null;
    this.quadProg = null;
    this.charProg = null;
    this.quadBuf = null;
    this.gridBuf = null;
    this.gridVertexCount = 0;

    this.texBgAlcove = null;
    this.texBodyOpen = null;
    this.texBodyClose = null;
    this.texTableFg = null;
    this.texArmsFront = null;

    this.initWebGL();
    this.loadTextures();
    this.bindEvents();
    this.resize();
  }

  makeParticle(randomY = false) {
    // 集中分佈於桌面聚光池上方至索拉雅雙手之間，營造聚光神秘感
    return {
      x: 0.24 + Math.random() * 0.52,
      y: randomY ? 0.28 + Math.random() * 0.44 : 0.66 + Math.random() * 0.08,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.012,
      vy: -(0.010 + Math.random() * 0.018),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.22 + Math.random() * 0.52
    };
  }

  initWebGL() {
    if (!this.stageCanvas) return;
    const gl =
      this.stageCanvas.getContext('webgl', { alpha: false, antialias: true }) ||
      this.stageCanvas.getContext('experimental-webgl', { alpha: false });
    if (!gl) return;
    this.gl = gl;

    this.quadProg = createProgram(gl, STAGE_QUAD_VERT, STAGE_QUAD_FRAG);
    this.charProg = createProgram(gl, CHAR_RIG_VERT, CHAR_RIG_FRAG);
    if (!this.quadProg || !this.charProg) return;

    // 單一矩形 Quad UV (Layer 0 & Layer 2)
    this.quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1]),
      gl.STATIC_DRAW
    );

    // 36x36 細分柔性網格 UV (Layer 1 & Layer 3)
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
    this.gridVertexCount = uvs.length / 2;
    this.gridBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.gridBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW);

    this.quadLocs = {
      aUv: gl.getAttribLocation(this.quadProg, 'aUv'),
      uStageScale: gl.getUniformLocation(this.quadProg, 'uStageScale'),
      uStageOffset: gl.getUniformLocation(this.quadProg, 'uStageOffset'),
      uParallaxX: gl.getUniformLocation(this.quadProg, 'uParallaxX'),
      uTex: gl.getUniformLocation(this.quadProg, 'uTex'),
      uIsTable: gl.getUniformLocation(this.quadProg, 'uIsTable'),
      uSpotPulse: gl.getUniformLocation(this.quadProg, 'uSpotPulse'),
      uCharLit: gl.getUniformLocation(this.quadProg, 'uCharLit'),
      uBgLit: gl.getUniformLocation(this.quadProg, 'uBgLit')
    };

    this.charLocs = {
      aUv: gl.getAttribLocation(this.charProg, 'aUv'),
      uCharRect: gl.getUniformLocation(this.charProg, 'uCharRect'),
      uStageScale: gl.getUniformLocation(this.charProg, 'uStageScale'),
      uStageOffset: gl.getUniformLocation(this.charProg, 'uStageOffset'),
      uTableParallaxX: gl.getUniformLocation(this.charProg, 'uTableParallaxX'),
      uTime: gl.getUniformLocation(this.charProg, 'uTime'),
      uBreath: gl.getUniformLocation(this.charProg, 'uBreath'),
      uSway: gl.getUniformLocation(this.charProg, 'uSway'),
      uHeadTilt: gl.getUniformLocation(this.charProg, 'uHeadTilt'),
      uNod: gl.getUniformLocation(this.charProg, 'uNod'),
      uSpeakBob: gl.getUniformLocation(this.charProg, 'uSpeakBob'),
      uLeanScale: gl.getUniformLocation(this.charProg, 'uLeanScale'),
      uTexPrimary: gl.getUniformLocation(this.charProg, 'uTexPrimary'),
      uTexClose: gl.getUniformLocation(this.charProg, 'uTexClose'),
      uIsArmsPass: gl.getUniformLocation(this.charProg, 'uIsArmsPass'),
      uBlink: gl.getUniformLocation(this.charProg, 'uBlink'),
      uTableGlow: gl.getUniformLocation(this.charProg, 'uTableGlow'),
      uCharLit: gl.getUniformLocation(this.charProg, 'uCharLit'),
      uBgLit: gl.getUniformLocation(this.charProg, 'uBgLit')
    };

    this.totalTextures = 5;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }

  loadTextures(assets = this.characterAssets) {
    if (!this.gl) return;
    this.characterAssets = assets || this.characterAssets;
    this.texBgAlcove = this.createTextureFromUrl(this.characterAssets.bgAlcove);
    this.texBodyOpen = this.createTextureFromUrl(this.characterAssets.bodyOpen);
    this.texBodyClose = this.createTextureFromUrl(this.characterAssets.bodyClose);
    this.texTableFg = this.createTextureFromUrl(this.characterAssets.tableForeground);
    this.texArmsFront = this.createTextureFromUrl(this.characterAssets.armsFront);
  }

  setThemeAssets(nextCharacterAssets) {
    if (!nextCharacterAssets || !this.gl) return;
    const gl = this.gl;
    for (const oldTex of [
      this.texBgAlcove,
      this.texBodyOpen,
      this.texBodyClose,
      this.texTableFg,
      this.texArmsFront
    ]) {
      if (oldTex) gl.deleteTexture(oldTex);
    }
    this.loadedCount = 0;
    this.loadTextures(nextCharacterAssets);
  }

  markTextureLoaded() {
    this.loadedCount++;
    for (const fn of this.progressListeners) {
      fn(this.loadedCount, this.totalTextures);
    }
    if (this.loadedCount >= this.totalTextures) {
      for (const resolve of this.readyResolvers) resolve();
      this.readyResolvers = [];
    }
  }

  onProgress(fn) {
    if (typeof fn === 'function') {
      this.progressListeners.push(fn);
      if (this.loadedCount > 0) fn(this.loadedCount, this.totalTextures);
    }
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
      new Uint8Array([5, 3, 10, 0])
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
      this.markTextureLoaded();
    };
    img.onerror = () => this.markTextureLoaded();
    img.src = url;
    return tex;
  }

  whenReady() {
    if (!this.gl || this.loadedCount >= this.totalTextures) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      this.readyResolvers.push(resolve);
    });
  }

  bindEvents() {
    window.addEventListener('pointermove', (e) => {
      if (!this.active) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      this.pointerTargetX = Math.max(-1, Math.min(1, nx));
    });
    window.addEventListener('resize', () => this.resize());
    if (typeof ResizeObserver !== 'undefined' && this.stageEl) {
      this._stageRo = new ResizeObserver(() => this.resize());
      this._stageRo.observe(this.stageEl);
    }
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rectW = this.stageEl ? this.stageEl.clientWidth : 0;
    const rectH = this.stageEl ? this.stageEl.clientHeight : 0;
    const rawW = rectW || window.innerWidth;
    const rawH = rectH || (window.visualViewport ? window.visualViewport.height : window.innerHeight);
    const vw = Math.max(300, Math.round(rawW * dpr));
    const vh = Math.max(320, Math.round(rawH * dpr));

    if (this.stageCanvas && (this.stageCanvas.width !== vw || this.stageCanvas.height !== vh)) {
      this.stageCanvas.width = vw;
      this.stageCanvas.height = vh;
    }
    if (this.fxCanvas && (this.fxCanvas.width !== vw || this.fxCanvas.height !== vh)) {
      this.fxCanvas.width = vw;
      this.fxCanvas.height = vh;
    }
  }

  setState(nextState) {
    if (this.state === nextState) return;
    const prev = this.state;
    this.state = nextState;
    if (prev === 'THINKING' && nextState === 'SPEAKING') {
      this.triggerWarmGesture();
    }
  }

  /**
   * 階段 2 一般問診時設定背景是否微暗，或恢復全亮 (1.0)
   */
  setStageLighting({ charLit = 1.0, bgLit = 1.0, immediate = false } = {}) {
    this.targetCharLit = charLit;
    this.targetBgLit = bgLit;
    this.bgRevealDelay = 0;
    this.openingCharRate = null;
    this.openingBgRate = null;
    if (immediate) {
      this.charLit = charLit;
      this.bgLit = bgLit;
    }
  }

  /**
   * 階段 1 Loading 淡出至全黑後，讓索拉雅舞台維持 100% 純黑且雙眼輕闔就緒（零閃屏）
   */
  prepareDarkClosedEyes() {
    this.state = 'THINKING';
    this.thinkCloseBlend = 1.0;
    this.blinkValue = 1.0;
    this.blinkQueue = [];
    this.charLit = 0.0;
    this.bgLit = 0.0;
    this.targetCharLit = 0.0;
    this.targetBgLit = 0.0;
    this.bgRevealDelay = 0;
    this.openingCharRate = null;
    this.openingBgRate = null;
  }

  /**
   * 開場由純黑緩慢亮起：維持索拉雅閉眼，讓人物與帳篷在柔和燭光中徐徐浮現
   */
  beginSlowOpeningBrighten({ charRate = 0.56, bgRate = 0.46, bgDelay = 0.14 } = {}) {
    this.state = 'THINKING';
    this.thinkCloseBlend = 1.0;
    this.blinkValue = 1.0;
    this.blinkQueue = [];
    this.targetCharLit = 1.0;
    this.targetBgLit = 1.0;
    this.bgRevealDelay = bgDelay;
    this.openingCharRate = charRate;
    this.openingBgRate = bgRate;
  }

  /**
   * 階段 7 從純黑幕揭開：
   * 初始畫面為純黑 (charLit=0, bgLit=0) 且索拉雅已輕闔雙眼 (blink=1)，
   * 接著燭光先將「人慢慢點亮」(charLit -> 0.94)，隨後「背景僅浮現至微暗」(bgLit -> 0.30)，絕不先全亮再變暗！
   */
  beginSpotlightFromBlackContemplation() {
    this.state = 'THINKING';
    this.thinkCloseBlend = 1.0;
    this.blinkValue = 1.0;
    this.blinkQueue = [];
    this.charLit = 0.0;
    this.bgLit = 0.0;
    this.targetCharLit = 0.94;
    this.targetBgLit = 0.30;
    this.bgRevealDelay = 0.36;
    this.openingCharRate = null;
    this.openingBgRate = null;
  }

  /**
   * 階段 7 解牌結果就緒：索拉雅睜開雙眼，背景由微暗平滑恢復至溫暖全亮 (1.0)
   */
  awakenToFullBrightness(nextState = 'SPEAKING') {
    this.setState(nextState);
    this.bgRevealDelay = 0;
    this.targetCharLit = 1.0;
    this.targetBgLit = 1.0;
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

  computeStageTransform() {
    const w = this.stageCanvas ? this.stageCanvas.width : window.innerWidth;
    const h = this.stageCanvas ? this.stageCanvas.height : window.innerHeight;
    const viewAspect = w / Math.max(1, h);

    let scaleX, scaleY;
    // 確保索拉雅頭頂至手肘桌面完整穩居畫面上半部，與下半部固定 10 行高度對話框零重疊
    let offsetY = -0.016;

    if (viewAspect <= STAGE_ASPECT) {
      // 直向手機螢幕：垂直完整對齊並水平滿版鋪開，四層景深 100% 鎖定對齊
      scaleY = 1.04;
      scaleX = (STAGE_ASPECT / viewAspect) * scaleY;
    } else {
      // 橫向與桌機螢幕：控制垂直縮放讓索拉雅手肘落於畫面中線上方，絕不被下半部對話框遮住
      scaleY = 1.06;
      scaleX = (STAGE_ASPECT / viewAspect) * scaleY;
      offsetY = -0.024;
    }

    return { scaleX, scaleY, offsetX: 0, offsetY };
  }

  update(dt, nowMs) {
    if (!this.active) return;
    const clampedDt = Math.min(dt, 0.05);
    const t = nowMs * 0.001;

    // 對話框已嚴格限制於畫面下半部 (<=44dvh)，僅需極輕微視覺平衡位移，保持頭頂至雙肘完整露出
    const isReadingView = document.body.classList.contains('reading-view');
    const targetReadOffset = isReadingView ? 0.012 : 0.0;
    this.readingViewOffset += (targetReadOffset - this.readingViewOffset) * Math.min(1, clampedDt * 4.5);

    // 1. 平滑視線與微視差追蹤
    this.pointerSmoothX += (this.pointerTargetX - this.pointerSmoothX) * Math.min(1, clampedDt * 2.4);

    // 2. 自然眨眼與思考閉眼（全程 C1 連續平滑過渡）
    const targetThinkClose = this.state === 'THINKING' ? 1.0 : 0.0;
    const thinkStep = (this.state === 'THINKING' ? 2.4 : 1.95) * clampedDt;
    if (this.thinkCloseBlend < targetThinkClose) {
      this.thinkCloseBlend = Math.min(1.0, this.thinkCloseBlend + thinkStep);
    } else if (this.thinkCloseBlend > targetThinkClose) {
      this.thinkCloseBlend = Math.max(0.0, this.thinkCloseBlend - thinkStep);
    }
    const tc = this.thinkCloseBlend;
    const smoothThinkClose = tc * tc * (3 - 2 * tc);

    // 人物燭光與背景微暗／全亮獨立平滑推進（支援開場由全黑緩慢亮起，以及階段 7 先亮人再亮背景）
    const charUpRate = this.openingCharRate || 0.86;
    const charStep = (this.targetCharLit > this.charLit ? charUpRate : 1.5) * clampedDt;
    if (this.charLit < this.targetCharLit) {
      this.charLit = Math.min(this.targetCharLit, this.charLit + charStep);
      if (this.charLit >= this.targetCharLit - 0.001) {
        this.openingCharRate = null;
      }
    } else if (this.charLit > this.targetCharLit) {
      this.charLit = Math.max(this.targetCharLit, this.charLit - charStep);
    }

    if (this.bgRevealDelay > 0) {
      this.bgRevealDelay = Math.max(0, this.bgRevealDelay - clampedDt);
    } else {
      const bgRate =
        this.openingBgRate ||
        (this.bgLit < 0.32 && this.targetBgLit <= 0.35 ? 0.34 : 1.25);
      const bgStep = bgRate * clampedDt;
      if (this.bgLit < this.targetBgLit) {
        this.bgLit = Math.min(this.targetBgLit, this.bgLit + bgStep);
        if (this.bgLit >= this.targetBgLit - 0.001) {
          this.openingBgRate = null;
        }
      } else if (this.bgLit > this.targetBgLit) {
        this.bgLit = Math.max(this.targetBgLit, this.bgLit - bgStep);
      }
    }

    const cl = this.charLit;
    const smoothCharLit = cl * cl * (3 - 2 * cl);
    const bl = this.bgLit;
    const smoothBgLit = bl * bl * (3 - 2 * bl);

    this.blinkTimer -= clampedDt;
    if (this.blinkTimer <= 0 && this.blinkQueue.length === 0 && this.state !== 'THINKING') {
      this.blinkQueue.push({ elapsed: 0, dur: 0.36 + Math.random() * 0.05 });
      if (Math.random() < 0.15) {
        this.blinkQueue.push({ elapsed: -0.12, dur: 0.31 });
      }
      this.blinkTimer = 3.6 + Math.random() * 3.5;
    }

    let autoBlink = 0;
    if (this.blinkQueue.length > 0) {
      const cur = this.blinkQueue[0];
      cur.elapsed += clampedDt;
      if (cur.elapsed >= 0) {
        const u = cur.elapsed / cur.dur;
        if (u >= 1) {
          this.blinkQueue.shift();
        } else if (u < 0.38) {
          // 柔和加速再輕觸下眼瞼（零瞬移感）
          const k = u / 0.38;
          autoBlink = 0.5 - 0.5 * Math.cos(Math.PI * k);
        } else if (u < 0.45) {
          autoBlink = 1.0;
        } else {
          // 零斜率突跳柔和張開，尾段放慢讓上眼皮自然歸位
          const k = (u - 0.45) / 0.55;
          const kw = k * (1.45 - 0.45 * k);
          autoBlink = 1.0 - kw * kw * (3 - 2 * kw);
        }
      }
    }
    this.blinkValue = Math.max(smoothThinkClose, autoBlink);

    // 3. 偶發溫暖歪頭凝視慢速小動作
    if (this.gesturePhase > 0) {
      this.gesturePhase += clampedDt * 0.28;
      if (this.gesturePhase >= 1) {
        this.gesturePhase = 0;
        this.gestureTimer = 8.5 + Math.random() * 5.5;
      }
    } else {
      this.gestureTimer -= clampedDt;
      if (this.gestureTimer <= 0) {
        this.triggerWarmGesture();
      }
    }
    const sHalf = this.gesturePhase > 0 ? Math.sin(this.gesturePhase * Math.PI) : 0;
    const gestureCurve = sHalf * sHalf;

    // 4. 計算骨架運動參數與桌面聚光呼吸（使用連續相位積分，狀態切換時絕不跳幀）
    const breathSpeed = this.state === 'THINKING' ? 1.1 : 1.42;
    this.breathPhase += clampedDt * breathSpeed;
    const breath = Math.sin(this.breathPhase) * 0.5 + 0.5;

    const sway =
      Math.sin(t * 0.58) * 0.0088 +
      Math.sin(t * 1.07 + 1.4) * 0.0034 +
      this.pointerSmoothX * 0.0068;

    const headTilt =
      Math.sin(t * 0.48 + 0.6) * 0.015 +
      gestureCurve * 0.024 * this.gestureDir +
      this.thinkCloseBlend * 0.016 +
      this.pointerSmoothX * 0.011;

    const nod = gestureCurve * 0.0026 + Math.sin(t * 0.82) * 0.0013;

    const targetSpeakBlend = this.state === 'SPEAKING' ? 1.0 : 0.0;
    this.speakBlend += (targetSpeakBlend - this.speakBlend) * Math.min(1, clampedDt * 5.0);
    const speakBob =
      this.speakBlend > 0.001
        ? ((Math.sin(t * 5.6) * 0.5 + 0.5) * 0.0021 + Math.sin(t * 2.4) * 0.0011) * this.speakBlend
        : 0;

    const targetLean = this.state === 'SPEAKING' ? 1.012 : this.state === 'THINKING' ? 0.997 : 1.0;
    this.leanCurrent += (targetLean - this.leanCurrent) * Math.min(1, clampedDt * 3.0);

    const spotPulse =
      0.55 + Math.sin(t * 2.6) * 0.22 + Math.sin(t * 6.1) * 0.10 + 0.15 * this.speakBlend;

    this.renderFourLayerStage({
      t,
      breath,
      sway,
      headTilt,
      nod,
      speakBob,
      leanScale: this.leanCurrent,
      blink: this.blinkValue,
      spotPulse,
      charLit: smoothCharLit,
      bgLit: smoothBgLit
    });

    this.renderAmbientFx(clampedDt, t, spotPulse, smoothCharLit, smoothBgLit);
  }

  renderFourLayerStage(params) {
    const gl = this.gl;
    if (!gl || !this.quadProg || !this.charProg || this.loadedCount < this.totalTextures) return;

    gl.viewport(0, 0, this.stageCanvas.width, this.stageCanvas.height);
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const { scaleX, scaleY, offsetX, offsetY } = this.computeStageTransform();
    const bgParallaxX = -this.pointerSmoothX * 0.0042;
    const tableParallaxX = this.pointerSmoothX * 0.0022;

    // 索拉雅於 848x1264 舞台上的精準定位：(126/848, 148/1264, 596/848, 596/1264)
    const charX = 126 / 848;
    const charY = 148 / 1264;
    const charW = 596 / 848;
    const charH = 596 / 1264;

    // ==================== Pass 0: Layer 0 暗調神秘帳篷背景 ====================
    gl.useProgram(this.quadProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuf);
    gl.enableVertexAttribArray(this.quadLocs.aUv);
    gl.vertexAttribPointer(this.quadLocs.aUv, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(this.quadLocs.uStageScale, scaleX, scaleY);
    gl.uniform2f(this.quadLocs.uStageOffset, offsetX, offsetY);
    gl.uniform1f(this.quadLocs.uParallaxX, bgParallaxX);
    gl.uniform1f(this.quadLocs.uIsTable, 0.0);
    gl.uniform1f(this.quadLocs.uSpotPulse, params.spotPulse);
    gl.uniform1f(this.quadLocs.uCharLit, params.charLit);
    gl.uniform1f(this.quadLocs.uBgLit, params.bgLit);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texBgAlcove);
    gl.uniform1i(this.quadLocs.uTex, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // ==================== Pass 1: Layer 1 索拉雅身體與臉龐（位於桌面後方） ====================
    gl.useProgram(this.charProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.gridBuf);
    gl.enableVertexAttribArray(this.charLocs.aUv);
    gl.vertexAttribPointer(this.charLocs.aUv, 2, gl.FLOAT, false, 0, 0);

    gl.uniform4f(this.charLocs.uCharRect, charX, charY, charW, charH);
    gl.uniform2f(this.charLocs.uStageScale, scaleX, scaleY);
    gl.uniform2f(this.charLocs.uStageOffset, offsetX, offsetY);
    gl.uniform1f(this.charLocs.uTableParallaxX, tableParallaxX);
    gl.uniform1f(this.charLocs.uTime, params.t);
    gl.uniform1f(this.charLocs.uBreath, params.breath);
    gl.uniform1f(this.charLocs.uSway, params.sway);
    gl.uniform1f(this.charLocs.uHeadTilt, params.headTilt);
    gl.uniform1f(this.charLocs.uNod, params.nod);
    gl.uniform1f(this.charLocs.uSpeakBob, params.speakBob);
    gl.uniform1f(this.charLocs.uLeanScale, params.leanScale);
    gl.uniform1f(this.charLocs.uIsArmsPass, 0.0);
    gl.uniform1f(this.charLocs.uBlink, params.blink);
    gl.uniform1f(this.charLocs.uTableGlow, params.spotPulse * params.charLit);
    gl.uniform1f(this.charLocs.uCharLit, params.charLit);
    gl.uniform1f(this.charLocs.uBgLit, params.bgLit);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texBodyOpen);
    gl.uniform1i(this.charLocs.uTexPrimary, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.texBodyClose);
    gl.uniform1i(this.charLocs.uTexClose, 1);

    gl.drawArrays(gl.TRIANGLES, 0, this.gridVertexCount);

    // ==================== Pass 2: Layer 2 獨立前景聚光桌面圖層（蓋住索拉雅下半身） ====================
    gl.useProgram(this.quadProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuf);
    gl.enableVertexAttribArray(this.quadLocs.aUv);
    gl.vertexAttribPointer(this.quadLocs.aUv, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(this.quadLocs.uStageScale, scaleX, scaleY);
    gl.uniform2f(this.quadLocs.uStageOffset, offsetX, offsetY);
    gl.uniform1f(this.quadLocs.uParallaxX, tableParallaxX);
    gl.uniform1f(this.quadLocs.uIsTable, 1.0);
    gl.uniform1f(this.quadLocs.uSpotPulse, params.spotPulse);
    gl.uniform1f(this.quadLocs.uCharLit, params.charLit);
    gl.uniform1f(this.quadLocs.uBgLit, params.bgLit);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texTableFg);
    gl.uniform1i(this.quadLocs.uTex, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // ==================== Pass 3: Layer 3 獨立手肘、袖口與交握雙手圖層（蓋在桌面之上） ====================
    gl.useProgram(this.charProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.gridBuf);
    gl.enableVertexAttribArray(this.charLocs.aUv);
    gl.vertexAttribPointer(this.charLocs.aUv, 2, gl.FLOAT, false, 0, 0);

    gl.uniform1f(this.charLocs.uIsArmsPass, 1.0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texArmsFront);
    gl.uniform1i(this.charLocs.uTexPrimary, 0);

    gl.drawArrays(gl.TRIANGLES, 0, this.gridVertexCount);
  }

  renderAmbientFx(dt, t, spotPulse, charLit = 1, bgLit = 1) {
    if (!this.fxCtx || !this.fxCanvas) return;
    const ctx = this.fxCtx;
    const w = this.fxCanvas.width;
    const h = this.fxCanvas.height;
    ctx.clearRect(0, 0, w, h);

    if (charLit <= 0.01) return;

    // 桌面中央聚光往上升騰的柔和金色靈光霧氣（隨人物燭光同步浮現）
    const fxScale = charLit * (0.62 + 0.38 * bgLit);
    const spotCenterY = h * (0.58 - this.readingViewOffset * 0.7);
    const gradSpot = ctx.createRadialGradient(
      w * 0.5,
      spotCenterY,
      8,
      w * 0.5,
      spotCenterY - h * 0.06,
      Math.min(w, h) * 0.42
    );
    gradSpot.addColorStop(0, `rgba(255, 206, 118, ${(0.14 * spotPulse * fxScale).toFixed(3)})`);
    gradSpot.addColorStop(0.55, `rgba(232, 168, 76, ${(0.05 * spotPulse * fxScale).toFixed(3)})`);
    gradSpot.addColorStop(1, 'rgba(255, 180, 80, 0)');
    ctx.fillStyle = gradSpot;
    ctx.fillRect(0, h * 0.15, w, h * 0.75);

    // 聚光光束中緩緩上浮的微細金塵（閉眼微暗沉思時漂浮速度更靜謐）
    const motionScale = 0.55 + 0.45 * bgLit;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += (p.vx * dt + Math.sin(t * 0.8 + p.phase) * 0.00022) * motionScale;
      p.y += p.vy * dt * motionScale;
      if (p.y < 0.22 || p.x < 0.16 || p.x > 0.84) {
        this.particles[i] = this.makeParticle(false);
        continue;
      }
      const distFromBeam = Math.abs(p.x - 0.5) / 0.28;
      const beamMask = Math.max(0, 1 - distFromBeam * distFromBeam);
      const twinkle = (0.4 + 0.6 * Math.sin(t * 2.2 + p.phase)) * beamMask * fxScale;
      const px = p.x * w;
      const py = p.y * h;
      const rad = p.r * (window.devicePixelRatio || 1);

      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 224, 152, ${(p.alpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }
  }
}

function createProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('Program link error:', gl.getProgramInfoLog(prog));
    return null;
  }
  return prog;
}

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('Shader compile error:', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}
