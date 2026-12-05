import * as THREE from 'three';
import {
  createTarotBackTextures,
  createTableTexture,
  createCardShadowTexture,
  createCardHighlightTexture,
  createSpotlightPoolTexture,
  createRoundedCardGeometry,
  createDebugCardAtlas
} from './textures.js';
import {
  TarotShufflePhysics,
  CARD_WIDTH,
  CARD_LENGTH,
  CARD_THICKNESS,
  CARD_CORNER_R
} from './physics.js';
import { TAROT_SPREADS, pickRandomSpread } from './spreads.js';
import { RevealTheater } from './revealTheater.js';
import { SorayaStage2D } from './sorayaAnimator.js';
import {
  sorayaConsult,
  getCardInSpreadMeaningZh,
  buildMockAiReadingSections
} from './sorayaEngine.js';
import uiDialogueFrameUrl from './assets/ui/dialogue_oil_frame.webp';
import uiPlaqueGoldUrl from './assets/ui/plaque_gold.webp';
import uiPlaqueDarkUrl from './assets/ui/plaque_dark.webp';
import uiOilPatchUrl from './assets/ui/oil_canvas_patch.webp';

const MAX_CARDS = 78;

// ==================== 1. 初始化場景、相機與渲染器 ====================
const container = document.getElementById('canvas-container');
const spreadTitleEl = document.getElementById('spread-title');
const questionSubEl = document.getElementById('question-sub');
const statusHint = document.getElementById('status-hint');
const slotPillsEl = document.getElementById('slot-pills');
const vignetteEl = document.getElementById('spotlight-vignette');
const closeupBannerEl = document.getElementById('closeup-card-banner');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#070913');

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 2.5, 26);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
container.appendChild(renderer.domElement);

// ==================== 2. 燈光配置（溫暖燭光 + 星月冷光邊緣反光） ====================
const ambientLight = new THREE.AmbientLight('#cbd0f0', 1.15);
scene.add(ambientLight);

const mainSpot = new THREE.DirectionalLight('#ffe5b8', 2.35);
mainSpot.position.set(2.2, 11.5, 3.8);
scene.add(mainSpot);

const rimLight = new THREE.DirectionalLight('#8ca6ff', 0.9);
rimLight.position.set(-4.5, 8.0, -5.0);
scene.add(rimLight);

// ==================== 3. 牌桌底層與真實桌布貼圖 (desktop.png) ====================
const baseFloorGeo = new THREE.PlaneGeometry(36, 36);
baseFloorGeo.rotateX(-Math.PI / 2);
const baseFloorMat = new THREE.MeshStandardMaterial({
  color: '#080c18',
  roughness: 0.95,
  metalness: 0.05
});
const baseFloorMesh = new THREE.Mesh(baseFloorGeo, baseFloorMat);
baseFloorMesh.position.y = -0.002;
scene.add(baseFloorMesh);

const fallbackTableTex = createTableTexture();
const tableClothGeo = new THREE.PlaneGeometry(1, 1);
tableClothGeo.rotateX(-Math.PI / 2);
const tableMat = new THREE.MeshStandardMaterial({
  map: fallbackTableTex,
  roughness: 0.88,
  metalness: 0.08
});
const tableMesh = new THREE.Mesh(tableClothGeo, tableMat);
tableMesh.position.y = 0;
scene.add(tableMesh);

// 載入真實大理石金紋桌布與古典巴洛克牌背貼圖（支援初始 Loading 進度追蹤）
const texLoader = new THREE.TextureLoader();
let core3DTexturesLoaded = 0;
let core3DReadyResolvers = [];

function markCore3DTextureStep() {
  core3DTexturesLoaded++;
  if (core3DTexturesLoaded >= 2) {
    for (const r of core3DReadyResolvers) r();
    core3DReadyResolvers = [];
  }
}

function whenCore3DTexturesReady() {
  if (core3DTexturesLoaded >= 2) return Promise.resolve();
  return new Promise((resolve) => core3DReadyResolvers.push(resolve));
}

texLoader.load(
  './assets/cards/desktop_web.jpg',
  (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tableMat.map = tex;
    tableMat.needsUpdate = true;
    markCore3DTextureStep();
  },
  undefined,
  () => markCore3DTextureStep()
);

// 桌面有效範圍淡金內框
const borderLineMat = new THREE.LineBasicMaterial({
  color: '#d8ab58',
  transparent: true,
  opacity: 0.22
});
const borderPoints = [
  new THREE.Vector3(-1, 0.003, -1),
  new THREE.Vector3(1, 0.003, -1),
  new THREE.Vector3(1, 0.003, 1),
  new THREE.Vector3(-1, 0.003, 1),
  new THREE.Vector3(-1, 0.003, -1)
];
const borderGeo = new THREE.BufferGeometry().setFromPoints(borderPoints);
const borderLine = new THREE.Line(borderGeo, borderLineMat);
scene.add(borderLine);

// ==================== 4. 塔羅牌 InstancedMesh 與真實牌背貼圖 ====================
const { colorTex: fallbackBackTex } = createTarotBackTextures();
const cardGeo = createRoundedCardGeometry(CARD_WIDTH, CARD_LENGTH, CARD_THICKNESS, CARD_CORNER_R);
const cardMat = new THREE.MeshStandardMaterial({
  map: fallbackBackTex,
  metalness: 0.24,
  roughness: 0.38
});

texLoader.load(
  './assets/cards/card_back_web.jpg',
  (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    cardMat.map = tex;
    cardMat.needsUpdate = true;
    markCore3DTextureStep();
  },
  undefined,
  () => markCore3DTextureStep()
);

const cardInstanced = new THREE.InstancedMesh(cardGeo, cardMat, MAX_CARDS);
cardInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
cardInstanced.frustumCulled = false;
cardInstanced.renderOrder = 2;
scene.add(cardInstanced);

// 接觸陰影 InstancedMesh
const shadowTex = createCardShadowTexture();
const shadowGeo = new THREE.PlaneGeometry(CARD_WIDTH * 1.24, CARD_LENGTH * 1.18);
shadowGeo.rotateX(-Math.PI / 2);
const shadowMat = new THREE.MeshBasicMaterial({
  map: shadowTex,
  transparent: true,
  opacity: 0.42,
  depthWrite: false
});
const shadowInstanced = new THREE.InstancedMesh(shadowGeo, shadowMat, MAX_CARDS);
shadowInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
shadowInstanced.frustumCulled = false;
shadowInstanced.renderOrder = 1;
scene.add(shadowInstanced);

// ==================== 5. 物理系統、驗證圖集與開牌聚光燈劇場 ====================
const physics = new TarotShufflePhysics(MAX_CARDS);
let showColliderVisual = true;

// 測試驗證用：78 張牌號 (01=愚者 .. 78=錢幣國王) 與正逆位 (↑/↓) 圖集疊層
const debugAtlas = createDebugCardAtlas(MAX_CARDS);
const debugGeo = new THREE.PlaneGeometry(CARD_WIDTH * 0.92, CARD_LENGTH * 0.94);
debugGeo.rotateX(-Math.PI / 2);
debugGeo.translate(0, CARD_THICKNESS * 0.5 + 0.00025, 0);

const cellOffsets = new Float32Array(MAX_CARDS * 2);
function syncDebugCellOffsets() {
  for (let i = 0; i < MAX_CARDS; i++) {
    const id = physics.cards[i].deckId;
    cellOffsets[i * 2] = id % debugAtlas.cols;
    cellOffsets[i * 2 + 1] = Math.floor(id / debugAtlas.cols);
  }
}
syncDebugCellOffsets();
const cellAttr = new THREE.InstancedBufferAttribute(cellOffsets, 2);
debugGeo.setAttribute('aCell', cellAttr);

const debugMat = new THREE.ShaderMaterial({
  uniforms: {
    uAtlas: { value: debugAtlas.tex },
    uGrid: { value: new THREE.Vector2(debugAtlas.cols, debugAtlas.rows) }
  },
  vertexShader: `
    attribute vec2 aCell;
    uniform vec2 uGrid;
    varying vec2 vUv;
    void main() {
      vUv = vec2(
        (uv.x + aCell.x) / uGrid.x,
        1.0 - ((1.0 - uv.y) + aCell.y) / uGrid.y
      );
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D uAtlas;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(uAtlas, vUv);
      if (c.a < 0.06) discard;
      gl_FragColor = c;
    }
  `,
  transparent: true,
  depthTest: true,
  depthWrite: false
});

const debugInstanced = new THREE.InstancedMesh(debugGeo, debugMat, MAX_CARDS);
debugInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
debugInstanced.frustumCulled = false;
debugInstanced.renderOrder = 3;
debugInstanced.visible = false;
scene.add(debugInstanced);

// 扇形預選抽牌時的金色微光高亮外框
const highlightTex = createCardHighlightTexture();
const highlightGeo = new THREE.PlaneGeometry(CARD_WIDTH * 1.18, CARD_LENGTH * 1.12);
highlightGeo.rotateX(-Math.PI / 2);
const highlightMat = new THREE.MeshBasicMaterial({
  map: highlightTex,
  transparent: true,
  opacity: 0.92,
  depthTest: true,
  depthWrite: false
});
const highlightMesh = new THREE.Mesh(highlightGeo, highlightMat);
highlightMesh.renderOrder = 4;
highlightMesh.visible = false;
scene.add(highlightMesh);

// 建立開牌劇場控制器（管理已抽出的雙面卡牌、暗場聚光燈與逐張拿近翻開流程）
const spotlightPoolTex = createSpotlightPoolTexture();

// 冥想儀式時牌組底部的溫柔月光蛋白石呼吸光暈
const meditationHaloGeo = new THREE.PlaneGeometry(3.5, 3.8);
meditationHaloGeo.rotateX(-Math.PI / 2);
const meditationHaloMat = new THREE.MeshBasicMaterial({
  map: spotlightPoolTex,
  color: new THREE.Color('#d8ccf2'),
  transparent: true,
  opacity: 0,
  blending: THREE.AdditiveBlending,
  depthTest: true,
  depthWrite: false
});
const meditationHaloMesh = new THREE.Mesh(meditationHaloGeo, meditationHaloMat);
meditationHaloMesh.position.set(0, 0.0026, 0);
meditationHaloMesh.renderOrder = 1;
meditationHaloMesh.visible = false;
scene.add(meditationHaloMesh);
const theater = new RevealTheater({
  scene,
  camera,
  cardGeo,
  backMat: cardMat,
  shadowGeo,
  shadowMat,
  spotlightPoolTex,
  lights: { ambientLight, mainSpot, rimLight },
  closeupBannerEl,
  onStateChange: (info) => {
    if (info.stage === 'INTRO_DIM') {
      physics.setMode('REVEAL');
      vignetteEl.classList.add('active');
      tuningPanel.classList.add('hidden');
    } else if (info.stage === 'COMPLETE' && !hasAutoOpenedReading) {
      hasAutoOpenedReading = true;
      if (autoReadingTimer) clearTimeout(autoReadingTimer);
      autoReadingTimer = setTimeout(() => {
        if (appView === 'TABLE' && physics.mode === 'REVEAL') {
          transitionRevealToReadingWithBlackFade();
        }
      }, 280);
    }
    syncHudByMode();
  }
});

// 建立可複用的碰撞體光圈池
const colliderVisualPool = [];
const ringBaseGeo = new THREE.RingGeometry(0.93, 1.0, 48);
ringBaseGeo.rotateX(-Math.PI / 2);
const discBaseGeo = new THREE.CircleGeometry(1.0, 48);
discBaseGeo.rotateX(-Math.PI / 2);
const anchorDotGeo = new THREE.CircleGeometry(0.075, 24);
anchorDotGeo.rotateX(-Math.PI / 2);

function getOrCreateColliderVisual(index) {
  while (colliderVisualPool.length <= index) {
    const group = new THREE.Group();

    const disc = new THREE.Mesh(
      discBaseGeo,
      new THREE.MeshBasicMaterial({
        color: '#f2c872',
        transparent: true,
        opacity: 0.12,
        depthTest: false,
        depthWrite: false
      })
    );
    disc.renderOrder = 20;

    const ring = new THREE.Mesh(
      ringBaseGeo,
      new THREE.MeshBasicMaterial({
        color: '#ffe099',
        transparent: true,
        opacity: 0.72,
        depthTest: false,
        depthWrite: false
      })
    );
    ring.renderOrder = 21;

    const dot = new THREE.Mesh(
      anchorDotGeo,
      new THREE.MeshBasicMaterial({
        color: '#fff4d2',
        transparent: true,
        opacity: 0.9,
        depthTest: false,
        depthWrite: false
      })
    );
    dot.renderOrder = 22;
    dot.position.y = 0.002;

    group.add(disc, ring, dot);
    group.visible = false;
    scene.add(group);
    colliderVisualPool.push({ group, disc, ring, dot });
  }
  return colliderVisualPool[index];
}

// ==================== 6. 自適應螢幕比例與桌面邊界計算 ====================
const raycaster = new THREE.Raycaster();
const tablePlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const tempNdc = new THREE.Vector2();
const tempHit = new THREE.Vector3();

function screenNdcToTable(ndcX, ndcY) {
  tempNdc.set(ndcX, ndcY);
  raycaster.setFromCamera(tempNdc, camera);
  return raycaster.ray.intersectPlane(tablePlane, new THREE.Vector3());
}

function clientEventToTable(clientX, clientY) {
  const rect = renderer.domElement.getBoundingClientRect();
  tempNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  tempNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(tempNdc, camera);
  if (raycaster.ray.intersectPlane(tablePlane, tempHit)) {
    return { x: tempHit.x, z: tempHit.z };
  }
  return null;
}

let currentFullTopZ = 6.0;

function updateCameraAndBounds() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const aspect = w / Math.max(1, h);

  camera.aspect = aspect;

  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const minWorldWidth = 5.6;
  const minWorldHeight = 7.4;

  const distForHeight = minWorldHeight / (2 * Math.tan(vFovRad / 2));
  const distForWidth = minWorldWidth / (2 * Math.tan(vFovRad / 2) * aspect);
  const camDist = Math.max(9.2, distForHeight, distForWidth);

  const tiltRad = THREE.MathUtils.degToRad(7);
  camera.position.set(0, Math.cos(tiltRad) * camDist, Math.sin(tiltRad) * camDist);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  // 量測全螢幕鋪滿範圍讓 desktop.png 四角金邊完美貼合畫面
  const fullRight = screenNdcToTable(1.0, 0);
  const fullTop = screenNdcToTable(0, 1.0);
  const fullBot = screenNdcToTable(0, -1.0);
  const fullW = fullRight ? Math.abs(fullRight.x) * 2.06 : 12;
  const fullH = fullTop && fullBot ? (Math.abs(fullTop.z) + Math.abs(fullBot.z)) * 1.04 : 14;
  tableMesh.scale.set(fullW, 1, fullH);

  // 量測避開上下 HUD 的安全可視桌面範圍
  const rightHit = screenNdcToTable(0.94, 0);
  const topHit = screenNdcToTable(0, 0.76);
  const bottomHit = screenNdcToTable(0, -0.78);

  const visibleHalfX = rightHit ? Math.abs(rightHit.x) : 2.8;
  const visibleHalfZ =
    topHit && bottomHit
      ? Math.min(Math.abs(topHit.z), Math.abs(bottomHit.z))
      : 3.6;

  currentFullTopZ = fullTop ? Math.abs(fullTop.z) : 6.0;
  physics.setBounds(visibleHalfX, visibleHalfZ);
  theater.setViewportBounds(visibleHalfX, visibleHalfZ, currentFullTopZ);

  const frameX = physics.bounds.halfX + CARD_WIDTH * 0.52;
  const frameZ = physics.bounds.halfZ + CARD_LENGTH * 0.52;
  borderLine.scale.set(frameX, 1, frameZ);

  renderer.setSize(w, h);
}

window.addEventListener('resize', updateCameraAndBounds);
updateCameraAndBounds();

// ==================== 7. 索拉雅 2D 動畫問診、3D 牌桌與視覺解牌四階段控制 ====================
const canvasEl = renderer.domElement;
const btnSecondary = document.getElementById('btn-secondary');
const btnPrimary = document.getElementById('btn-primary');
const tuningPanel = document.getElementById('tuning-panel');
const toggleTuningBtn = document.getElementById('toggle-tuning-btn');
const closeTuningBtn = document.getElementById('close-tuning-btn');
const btnResetParams = document.getElementById('btn-reset-params');

// 索拉雅星光帳篷 DOM 元素
const sanctuaryScreen = document.getElementById('sanctuary-screen');
const sorayaStageCanvas = document.getElementById('soraya-stage-canvas');
const sorayaFxCanvas = document.getElementById('soraya-fx-canvas');
const sorayaStatusDot = document.getElementById('soraya-status-dot');
const sorayaStatusText = document.getElementById('soraya-status-text');
const consultPanel = document.getElementById('consult-panel');
const consultMessagesEl = document.getElementById('consult-messages');
const consultForm = document.getElementById('consult-form');
const consultInput = document.getElementById('consult-input');
const consultSendBtn = document.getElementById('consult-send-btn');
const consultReadyBar = document.getElementById('consult-ready-bar');
const btnSkipConsult = document.getElementById('btn-skip-consult');
const btnEnterTable = document.getElementById('btn-enter-table');

// 冥想默念儀式 DOM 與柔焦炫彩呼吸畫布
const meditationLayerEl = document.getElementById('meditation-layer');
const meditationAuraCanvas = document.getElementById('meditation-aura-canvas');
const meditationAuraCtx = meditationAuraCanvas ? meditationAuraCanvas.getContext('2d') : null;
const meditationMainTextEl = document.getElementById('meditation-main-text');
const meditationSubTextEl = document.getElementById('meditation-sub-text');
const meditationBottomHintEl = document.getElementById('meditation-bottom-hint');

function syncMeditationCanvasSize() {
  if (!meditationAuraCanvas) return;
  const vw = Math.max(1, window.innerWidth);
  const vh = Math.max(1, window.innerHeight);
  const scale = 340 / Math.min(vw, vh);
  const cw = Math.max(240, Math.round(vw * scale));
  const ch = Math.max(240, Math.round(vh * scale));
  if (meditationAuraCanvas.width !== cw || meditationAuraCanvas.height !== ch) {
    meditationAuraCanvas.width = cw;
    meditationAuraCanvas.height = ch;
  }
}
syncMeditationCanvasSize();
window.addEventListener('resize', syncMeditationCanvasSize);

const readingPanel = document.getElementById('reading-panel');
const readingStatusDot = document.getElementById('reading-status-dot');
const readingSpreadNameEl = document.getElementById('reading-spread-name');
const readingSpreadBoardEl = document.getElementById('reading-spread-board');
const readingScrollEl = document.getElementById('reading-scroll');
const readingContentEl = document.getElementById('reading-content');
const btnNewConsultation = document.getElementById('btn-new-consultation');

// 對話框頂端牌陣點擊「拿近放大＋牌位意義」浮層 DOM
const spreadZoomOverlayEl = document.getElementById('spread-card-zoom-overlay');
const spreadZoomCardWrapEl = document.getElementById('spread-zoom-card-wrap');
const spreadZoomCardImgEl = document.getElementById('spread-zoom-card-img');
const szmSlotPillEl = document.getElementById('szm-slot-pill');
const szmCardTitleEl = document.getElementById('szm-card-title');
const szmSlotRoleEl = document.getElementById('szm-slot-role');
const szmMeaningTextEl = document.getElementById('szm-meaning-text');
const stageBlackCurtainEl = document.getElementById('stage-black-curtain');

// 建立索拉雅 2.5D 四層景深油畫舞台動畫器
const sorayaStage = new SorayaStage2D({
  stageEl: sanctuaryScreen,
  stageCanvas: sorayaStageCanvas,
  fxCanvas: sorayaFxCanvas
});
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', () => sorayaStage.resize());
}

// 'CONSULT' | 'TABLE' | 'READING'
let appView = 'CONSULT';
let currentSpread = null;
let activeQuestionText = '';
let cachedReadingResult = null;
let chatHistory = [];
let isConsultBusy = false;
let typewriterTimer = null;
let speakEndTimeout = null;
let readingStreamTimer = null;
let isReadingStreamComplete = false;
let hasAutoOpenedReading = false;
let autoReadingTimer = null;
let blackSwitchTimer = null;
let blackFadeInTimer = null;
let blackStreamStartTimer = null;

function clearBlackTransitionTimers() {
  if (blackSwitchTimer) {
    clearTimeout(blackSwitchTimer);
    blackSwitchTimer = null;
  }
  if (blackFadeInTimer) {
    clearTimeout(blackFadeInTimer);
    blackFadeInTimer = null;
  }
  if (blackStreamStartTimer) {
    clearTimeout(blackStreamStartTimer);
    blackStreamStartTimer = null;
  }
  if (stageBlackCurtainEl) {
    stageBlackCurtainEl.classList.remove('active');
  }
}

// 牌陣點擊拿近 FLIP 動畫狀態
let activeZoomSlotIdx = -1;
let isZoomAnimating = false;
let zoomCloseTimer = null;

// 各牌陣於對話框頂端面板中的 2D 真實幾何配置（百分比座標 + 引導連線 + 專屬高度零壓縮）
const SPREAD_2D_LAYOUTS = {
  time_flow_3: {
    boardH: 114,
    cardW: 40,
    cardH: 68,
    coords: [
      { x: 18, y: 50 },
      { x: 50, y: 50 },
      { x: 82, y: 50 }
    ],
    edges: [
      [0, 1],
      [1, 2]
    ]
  },
  mind_body_spirit_3: {
    boardH: 178,
    cardW: 35,
    cardH: 56,
    coords: [
      { x: 24, y: 74 },
      { x: 76, y: 74 },
      { x: 50, y: 26 }
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0]
    ]
  },
  four_elements_4: {
    boardH: 194,
    cardW: 33,
    cardH: 55,
    coords: [
      { x: 50, y: 23 },
      { x: 18, y: 50 },
      { x: 82, y: 50 },
      { x: 50, y: 77 }
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [0, 3],
      [1, 2]
    ]
  },
  relationship_mirror_4: {
    boardH: 182,
    cardW: 34,
    cardH: 56,
    coords: [
      { x: 27, y: 25 },
      { x: 73, y: 25 },
      { x: 27, y: 75 },
      { x: 73, y: 75 }
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3]
    ]
  },
  two_paths_5: {
    boardH: 194,
    cardW: 33,
    cardH: 54,
    coords: [
      { x: 50, y: 76.5 },
      { x: 32, y: 50 },
      { x: 68, y: 50 },
      { x: 15, y: 23.5 },
      { x: 85, y: 23.5 }
    ],
    edges: [
      [0, 1],
      [1, 3],
      [0, 2],
      [2, 4]
    ]
  }
};

let autoScatterTimer = null;
let pendingScatterTimeout = null;
let deckDismissProgress = 0; // 0 = 正常顯示牌海, 0..1 = 抽齊後牌海柔和退場
// 'NONE' | 'WAIT_CARD_EXIT' | 'DISMISS_DECK' | 'PRE_REVEAL_PAUSE'
let postDrawStage = 'NONE';
let postDrawTimer = 0;

// 冥想默念儀式狀態機：'INACTIVE' | 'WAITING_HOLD' | 'HOLDING' | 'RELEASE_COUNTDOWN' | 'DISSIPATING'
let meditationState = 'INACTIVE';
let meditationHoldPointerId = null;
let meditationAuraAlpha = 0;      // 0..1 溫柔幻惑炫彩呼吸光強度
let meditationReleaseTimer = 0;   // 放開手指後的計時（超過 1.0 秒才散去光暈並散牌）
let meditationDissipateTimer = 0; // 光暈散去過渡計時
let meditationScatterTriggered = false;
let meditationElapsed = 0;
let meditationFingerUv = { x: 0.5, y: 0.52 };
const meditationMotes = Array.from({ length: 14 }, (_, i) => ({
  angle: (i / 14) * Math.PI * 2,
  dist: 0.08 + (i % 5) * 0.055,
  speed: 0.16 + (i % 4) * 0.045,
  size: 7 + (i % 3) * 5,
  hueIdx: i % 4,
  phase: i * 1.17
}));

const PASTEL_STOPS = [
  [255, 182, 214], // 櫻花粉 Sakura Pink
  [255, 204, 178], // 蜜桃珊瑚粉 Peach Coral
  [252, 232, 176], // 柔奶油星金 Buttercream Gold
  [164, 236, 222], // 粉彩薄荷青 Mint Aqua
  [174, 214, 255], // 粉霧天藍 Baby Sky
  [216, 182, 255]  // 粉嫩丁香紫 Pastel Lilac
];

function samplePastelRgbStr(phase) {
  const n = PASTEL_STOPS.length;
  const u = (((phase % 1) + 1) % 1) * n;
  const i0 = Math.floor(u) % n;
  const i1 = (i0 + 1) % n;
  const f = u - Math.floor(u);
  const s = f * f * (3 - 2 * f);
  const c0 = PASTEL_STOPS[i0];
  const c1 = PASTEL_STOPS[i1];
  const r = Math.round(c0[0] + (c1[0] - c0[0]) * s);
  const g = Math.round(c0[1] + (c1[1] - c0[1]) * s);
  const b = Math.round(c0[2] + (c1[2] - c0[2]) * s);
  return `${r}, ${g}, ${b}`;
}

function startMeditationRitual(questionText) {
  syncMeditationCanvasSize();
  meditationState = 'WAITING_HOLD';
  meditationHoldPointerId = null;
  meditationAuraAlpha = 0;
  meditationReleaseTimer = 0;
  meditationDissipateTimer = 0;
  meditationScatterTriggered = false;
  meditationElapsed = 0;
  meditationFingerUv = { x: 0.5, y: 0.5 };

  document.body.classList.add('meditation-mode');
  if (meditationLayerEl) {
    meditationLayerEl.classList.remove('hidden', 'dissipating', 'is-holding', 'prompt-faded');
  }
  if (meditationMainTextEl) {
    meditationMainTextEl.textContent = '請按著牌組，在心中誠心默念三次你的問題';
  }
  if (meditationSubTextEl) {
    meditationSubTextEl.textContent = questionText
      ? `「${questionText}」`
      : '靜下心緒，在心中默想此刻最想尋求指引的事';
  }
  if (meditationBottomHintEl) {
    meditationBottomHintEl.textContent = '手指輕按中央牌背開始冥想';
  }
  if (meditationAuraCtx && meditationAuraCanvas) {
    meditationAuraCtx.clearRect(0, 0, meditationAuraCanvas.width, meditationAuraCanvas.height);
  }
  meditationHaloMesh.visible = true;
  meditationHaloMat.opacity = 0.05;
}

function stopMeditationRitual() {
  meditationState = 'INACTIVE';
  meditationHoldPointerId = null;
  meditationAuraAlpha = 0;
  meditationReleaseTimer = 0;
  meditationDissipateTimer = 0;
  document.body.classList.remove('meditation-mode');
  if (meditationLayerEl) {
    meditationLayerEl.classList.add('hidden');
    meditationLayerEl.classList.remove('dissipating', 'is-holding', 'prompt-faded');
  }
  if (meditationAuraCtx && meditationAuraCanvas) {
    meditationAuraCtx.clearRect(0, 0, meditationAuraCanvas.width, meditationAuraCanvas.height);
  }
  meditationHaloMesh.visible = false;
  meditationHaloMat.opacity = 0;
}

/**
 * 繪製由中心不斷往外擴散的溫柔粉彩光暈波紋（櫻花粉、丁香紫、薄荷青、蜜桃粉、粉霧藍與柔星金）
 */
function renderMeditationAura(dt) {
  if (!meditationAuraCtx || !meditationAuraCanvas) return;
  const ctx = meditationAuraCtx;
  const w = meditationAuraCanvas.width;
  const h = meditationAuraCanvas.height;
  ctx.clearRect(0, 0, w, h);

  meditationElapsed += dt;
  const t = meditationElapsed;

  // 平緩深呼吸波 (~4.2 秒一呼一吸，柔和舒服不刺眼)
  const breath = 0.75 + 0.25 * (0.5 - 0.5 * Math.cos(t * 1.48));
  const breathSecondary = 0.78 + 0.22 * (0.5 - 0.5 * Math.cos(t * 1.48 - 0.9));

  // 未按下前僅在桌面牌底維持極淡燭光呼吸暗示
  if (meditationAuraAlpha <= 0.003) {
    if (meditationState === 'WAITING_HOLD') {
      meditationHaloMesh.visible = true;
      meditationHaloMat.color.setRGB(0.95, 0.84, 0.76);
      meditationHaloMat.opacity = 0.045 + 0.035 * breath;
      meditationHaloMesh.scale.setScalar(0.86 + 0.04 * breath);
    } else {
      meditationHaloMesh.visible = false;
    }
    return;
  }

  const a = meditationAuraAlpha;
  // 以牌組正中央為圓心（微幅柔和跟隨指尖偏移），確保波紋由牌組中心不斷向外圓潤擴散
  const cx = w * (0.5 + (meditationFingerUv.x - 0.5) * 0.08);
  const cy = h * (0.5 + (meditationFingerUv.y - 0.5) * 0.08);
  const diag = Math.hypot(w * 0.5, h * 0.5) * 1.16;

  ctx.globalCompositeOperation = 'lighter';

  // 1. 底層溫柔粉彩呼吸柔霧（櫻花粉、丁香紫、薄荷青、蜜桃奶油）
  const baseClouds = [
    {
      x: cx + Math.cos(t * 0.34) * w * 0.12,
      y: cy + Math.sin(t * 0.29) * h * 0.09,
      r: diag * (0.46 + 0.04 * breath),
      rgb: '255, 184, 214', // 櫻花粉
      peak: 0.115 * a * breath
    },
    {
      x: cx + Math.cos(t * 0.30 + 2.09) * w * 0.13,
      y: cy + Math.sin(t * 0.27 + 2.09) * h * 0.10,
      r: diag * (0.45 + 0.04 * breathSecondary),
      rgb: '212, 182, 255', // 粉嫩丁香紫
      peak: 0.11 * a * breathSecondary
    },
    {
      x: cx + Math.cos(-t * 0.26 + 4.18) * w * 0.12,
      y: cy + Math.sin(-t * 0.31 + 4.18) * h * 0.09,
      r: diag * (0.44 + 0.04 * breath),
      rgb: '166, 234, 224', // 粉彩薄荷青
      peak: 0.10 * a * breath
    },
    {
      x: cx,
      y: cy,
      r: diag * (0.26 + 0.035 * breathSecondary),
      rgb: '255, 214, 186', // 中心蜜桃暖粉光核
      peak: 0.125 * a * breathSecondary
    }
  ];

  for (const c of baseClouds) {
    const grad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
    grad.addColorStop(0.0, `rgba(${c.rgb}, ${c.peak.toFixed(4)})`);
    grad.addColorStop(0.48, `rgba(${c.rgb}, ${(c.peak * 0.48).toFixed(4)})`);
    grad.addColorStop(0.82, `rgba(${c.rgb}, ${(c.peak * 0.14).toFixed(4)})`);
    grad.addColorStop(1.0, `rgba(${c.rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  // 2. 核心重點：由牌組中心源源不絕往外擴散的 5 道粉彩光暈波 (Continuous Outward Pastel Waves)
  const WAVE_COUNT = 5;
  const WAVE_PERIOD = 3.8; // 每 0.76 秒自牌心誕生一道柔波，3.8 秒平滑擴散至全畫面外
  for (let k = 0; k < WAVE_COUNT; k++) {
    const phase = ((t / WAVE_PERIOD) + k / WAVE_COUNT) % 1.0;
    const easeR = Math.pow(phase, 0.86);
    const waveR = diag * (0.03 + 0.94 * easeR);
    const bandHalf = diag * (0.068 + 0.062 * phase);
    const rInner = Math.max(0, waveR - bandHalf);
    const rOuter = waveR + bandHalf;

    // 中心誕生與邊緣消散皆為 0，無任何閃跳斷點
    const env = Math.sin(phase * Math.PI) * Math.pow(1.0 - phase, 0.36);
    const wavePeak = 0.155 * a * env * (0.86 + 0.14 * breath);
    if (wavePeak <= 0.002) continue;

    const rgbInner = samplePastelRgbStr(t * 0.09 + k * 0.21);
    const rgbCrest = samplePastelRgbStr(t * 0.09 + k * 0.21 + 0.15);

    const wGrad = ctx.createRadialGradient(cx, cy, rInner, cx, cy, rOuter);
    wGrad.addColorStop(0.0, `rgba(${rgbInner}, 0)`);
    wGrad.addColorStop(0.34, `rgba(${rgbInner}, ${(wavePeak * 0.54).toFixed(4)})`);
    wGrad.addColorStop(0.55, `rgba(${rgbCrest}, ${wavePeak.toFixed(4)})`);
    wGrad.addColorStop(0.78, `rgba(${rgbCrest}, ${(wavePeak * 0.38).toFixed(4)})`);
    wGrad.addColorStop(1.0, `rgba(${rgbCrest}, 0)`);
    ctx.fillStyle = wGrad;
    ctx.fillRect(0, 0, w, h);
  }

  // 3. 隨擴散波緩緩向外飄散的粉彩柔焦珠光微粒
  const moteColors = [
    '255, 192, 220',
    '218, 190, 255',
    '174, 236, 226',
    '255, 216, 186'
  ];
  for (const m of meditationMotes) {
    const outProg = ((t * 0.18 + m.phase * 0.23) % 1.0);
    const ang = m.angle + t * m.speed * 0.45;
    const rad = diag * (0.06 + 0.56 * outProg);
    const mx = cx + Math.cos(ang) * rad;
    const my = cy + Math.sin(ang) * rad;
    const envM = Math.sin(outProg * Math.PI);
    const ma = 0.10 * a * breath * envM;
    const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.size);
    mg.addColorStop(0, `rgba(${moteColors[m.hueIdx]}, ${ma.toFixed(4)})`);
    mg.addColorStop(1, `rgba(${moteColors[m.hueIdx]}, 0)`);
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(mx, my, m.size, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. 同步更新 3D 牌組底部的粉彩呼吸光池
  meditationHaloMesh.visible = true;
  const p0 = 0.5 + 0.5 * Math.sin(t * 0.82);
  const p1 = 0.5 + 0.5 * Math.sin(t * 0.82 + 2.1);
  meditationHaloMat.color.setRGB(
    0.88 + 0.10 * p0,
    0.76 + 0.14 * p1,
    0.92 - 0.06 * p0
  );
  const wavePulse = 0.5 + 0.5 * Math.sin((t / WAVE_PERIOD) * Math.PI * 2 * WAVE_COUNT);
  meditationHaloMat.opacity = (0.07 + 0.19 * a) * breath * (0.9 + 0.1 * wavePulse);
  meditationHaloMesh.scale.setScalar(0.96 + 0.18 * a * breath);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function scrollChatToBottom() {
  consultMessagesEl.scrollTop = consultMessagesEl.scrollHeight;
}

function setSorayaUiState(mode) {
  sorayaStage.setState(mode);
  if (mode === 'THINKING') {
    sorayaStatusDot.classList.add('thinking');
    sorayaStatusText.textContent = '輕闔雙眼沉思中…';
  } else if (mode === 'SPEAKING') {
    sorayaStatusDot.classList.remove('thinking');
    sorayaStatusText.textContent = '溫柔回應中';
  } else {
    sorayaStatusDot.classList.remove('thinking');
    sorayaStatusText.textContent = '溫暖傾聽中';
  }
}

function appendUserBubble(text) {
  const el = document.createElement('div');
  el.className = 'chat-bubble user';
  el.textContent = text;
  consultMessagesEl.appendChild(el);
  scrollChatToBottom();
}

function typewriteAssistantBubble(fullText, onDone) {
  if (typewriterTimer) clearInterval(typewriterTimer);
  const el = document.createElement('div');
  el.className = 'chat-bubble assistant';
  consultMessagesEl.appendChild(el);

  setSorayaUiState('SPEAKING');
  let idx = 0;
  const chars = Array.from(fullText);
  typewriterTimer = setInterval(() => {
    idx += 2;
    el.textContent = chars.slice(0, idx).join('');
    scrollChatToBottom();
    if (idx >= chars.length) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
      setSorayaUiState('IDLE');
      if (typeof onDone === 'function') onDone();
    }
  }, 28);
}

function resetConsultationSession(playGreetingImmediately = true) {
  if (typewriterTimer) clearInterval(typewriterTimer);
  if (readingStreamTimer) {
    clearInterval(readingStreamTimer);
    readingStreamTimer = null;
  }
  if (speakEndTimeout) clearTimeout(speakEndTimeout);
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);
  if (autoReadingTimer) clearTimeout(autoReadingTimer);
  clearBlackTransitionTimers();
  stopMeditationRitual();
  forceResetSpreadCardZoom();

  appView = 'CONSULT';
  activeQuestionText = '';
  cachedReadingResult = null;
  isReadingStreamComplete = false;
  hasAutoOpenedReading = false;
  chatHistory = [];
  isConsultBusy = false;

  document.body.classList.add('sanctuary-mode');
  document.body.classList.remove('reading-view', 'closeup-active');
  vignetteEl.classList.remove('active');
  tuningPanel.classList.add('hidden');

  consultPanel.classList.remove('hidden');
  readingPanel.classList.add('hidden');
  consultForm.classList.remove('hidden');
  consultReadyBar.classList.add('hidden');
  consultInput.value = '';
  consultInput.disabled = false;
  consultSendBtn.disabled = false;
  consultMessagesEl.innerHTML = '';

  sorayaStage.setActive(true);
  setTimeout(() => sorayaStage.resize(), 30);

  if (playGreetingImmediately) {
    startSorayaOpeningGreeting();
  }
}

function startSorayaOpeningGreeting() {
  if (chatHistory.length > 0) return;
  const greeting =
    '歡迎來到星光帳篷，我是索拉雅。先深呼吸一下，跟我說說——今天你心裡帶著什麼想釐清的事來到這裡呢？';
  chatHistory.push({ role: 'assistant', text: greeting });
  typewriteAssistantBubble(greeting);
}

consultForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (isConsultBusy) return;
  const text = consultInput.value.trim();
  if (!text) return;

  isConsultBusy = true;
  consultInput.value = '';
  consultInput.disabled = true;
  consultSendBtn.disabled = true;

  chatHistory.push({ role: 'user', text });
  appendUserBubble(text);

  // 索拉雅閉眼沉思，同時在對話框顯示柔和提示氣泡
  setSorayaUiState('THINKING');
  const thinkingBubble = document.createElement('div');
  thinkingBubble.className = 'chat-bubble assistant typing-indicator';
  thinkingBubble.textContent = '索拉雅正傾聽並梳理你的心緒…';
  consultMessagesEl.appendChild(thinkingBubble);
  scrollChatToBottom();

  const res = await sorayaConsult(chatHistory);
  if (thinkingBubble.parentNode) {
    thinkingBubble.parentNode.removeChild(thinkingBubble);
  }

  chatHistory.push({ role: 'assistant', text: res.reply });

  if (res.status === 'ready') {
    const matchedSpread =
      TAROT_SPREADS.find((s) => s.id === res.recommendedSpreadId) || TAROT_SPREADS[0];
    currentSpread = matchedSpread;
    activeQuestionText = res.crystallizedQuestion || text;

    typewriteAssistantBubble(res.reply, () => {
      isConsultBusy = false;
      consultForm.classList.add('hidden');
      consultReadyBar.classList.remove('hidden');
      scrollChatToBottom();
    });
  } else {
    typewriteAssistantBubble(res.reply, () => {
      isConsultBusy = false;
      consultInput.disabled = false;
      consultSendBtn.disabled = false;
      consultInput.focus();
    });
  }
});

btnEnterTable.addEventListener('click', () => {
  if (appView !== 'CONSULT') return;
  consultInput.blur();
  enterTableWithSpread(currentSpread || pickRandomSpread(), activeQuestionText, true);
});

btnSkipConsult.addEventListener('click', () => {
  if (appView !== 'CONSULT') return;
  consultInput.blur();
  const rndSpread = pickRandomSpread(currentSpread ? currentSpread.id : null);
  enterTableWithSpread(rndSpread, '', true);
});

function forceResetSpreadCardZoom() {
  if (zoomCloseTimer) {
    clearTimeout(zoomCloseTimer);
    zoomCloseTimer = null;
  }
  activeZoomSlotIdx = -1;
  isZoomAnimating = false;
  if (spreadZoomOverlayEl) {
    spreadZoomOverlayEl.classList.remove('active');
    spreadZoomOverlayEl.classList.add('hidden');
  }
  if (spreadZoomCardWrapEl) {
    spreadZoomCardWrapEl.style.transition = 'none';
    spreadZoomCardWrapEl.style.transform = '';
  }
  if (readingSpreadBoardEl) {
    readingSpreadBoardEl
      .querySelectorAll('.spread-slot-node.is-lifted')
      .forEach((el) => el.classList.remove('is-lifted'));
  }
}

/**
 * 點擊對話框頂端牌陣中的某張牌：自原本牌位平滑飛至畫面中央拿近放大，並顯示該牌於此牌位的意義
 */
function openSpreadCardZoom(slotIdx) {
  if (activeZoomSlotIdx >= 0 || isZoomAnimating) return;
  const item = theater.drawnItems[slotIdx];
  if (!item || !spreadZoomOverlayEl || !spreadZoomCardWrapEl || !readingSpreadBoardEl) return;

  const nodeEl = readingSpreadBoardEl.querySelector(`.spread-slot-node[data-slot-idx="${slotIdx}"]`);
  const frameEl = nodeEl ? nodeEl.querySelector('.ssn-card-frame') : null;
  if (!nodeEl || !frameEl) return;

  const originRect = frameEl.getBoundingClientRect();
  activeZoomSlotIdx = slotIdx;
  isZoomAnimating = true;

  const info = getCardInSpreadMeaningZh(item, slotIdx, currentSpread);
  if (spreadZoomCardImgEl) {
    spreadZoomCardImgEl.src = item.deckCard.imageUrl;
    spreadZoomCardImgEl.alt = item.deckCard.zhName;
    spreadZoomCardImgEl.classList.toggle('rev', Boolean(item.isReversed));
  }
  if (szmSlotPillEl) szmSlotPillEl.textContent = info.slotBadge;
  if (szmCardTitleEl) szmCardTitleEl.textContent = info.cardTitle;
  if (szmSlotRoleEl) szmSlotRoleEl.textContent = info.slotRole;
  if (szmMeaningTextEl) szmMeaningTextEl.textContent = info.meaningText;

  nodeEl.classList.add('is-lifted');
  spreadZoomOverlayEl.classList.remove('hidden', 'active');

  // 先量測目標放大牌框在畫面中央的自然幾何位置 (FLIP)
  spreadZoomCardWrapEl.style.transition = 'none';
  spreadZoomCardWrapEl.style.transform = 'translate(0px, 0px) scale(1, 1)';
  const targetRect = spreadZoomCardWrapEl.getBoundingClientRect();

  const dx = originRect.left + originRect.width * 0.5 - (targetRect.left + targetRect.width * 0.5);
  const dy = originRect.top + originRect.height * 0.5 - (targetRect.top + targetRect.height * 0.5);
  const sx = originRect.width / Math.max(1, targetRect.width);
  const sy = originRect.height / Math.max(1, targetRect.height);

  spreadZoomCardWrapEl.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
  void spreadZoomCardWrapEl.offsetWidth;

  spreadZoomCardWrapEl.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)';
  spreadZoomCardWrapEl.style.transform = 'translate(0px, 0px) scale(1, 1)';
  spreadZoomOverlayEl.classList.add('active');

  zoomCloseTimer = setTimeout(() => {
    isZoomAnimating = false;
  }, 430);
}

/**
 * 再點擊一次：將拿近的牌平滑退回對話框頂端原本的牌陣位置
 */
function closeSpreadCardZoom() {
  if (activeZoomSlotIdx < 0 || isZoomAnimating) return;
  if (!spreadZoomOverlayEl || !spreadZoomCardWrapEl || !readingSpreadBoardEl) {
    forceResetSpreadCardZoom();
    return;
  }

  const slotIdx = activeZoomSlotIdx;
  const nodeEl = readingSpreadBoardEl.querySelector(`.spread-slot-node[data-slot-idx="${slotIdx}"]`);
  const frameEl = nodeEl ? nodeEl.querySelector('.ssn-card-frame') : null;
  if (!nodeEl || !frameEl) {
    forceResetSpreadCardZoom();
    return;
  }

  isZoomAnimating = true;
  const currentRect = spreadZoomCardWrapEl.getBoundingClientRect();
  const originRect = frameEl.getBoundingClientRect();

  const dx = originRect.left + originRect.width * 0.5 - (currentRect.left + currentRect.width * 0.5);
  const dy = originRect.top + originRect.height * 0.5 - (currentRect.top + currentRect.height * 0.5);
  const sx = originRect.width / Math.max(1, currentRect.width);
  const sy = originRect.height / Math.max(1, currentRect.height);

  spreadZoomOverlayEl.classList.remove('active');
  spreadZoomCardWrapEl.style.transition = 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)';
  spreadZoomCardWrapEl.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;

  zoomCloseTimer = setTimeout(() => {
    forceResetSpreadCardZoom();
  }, 390);
}

if (spreadZoomOverlayEl) {
  spreadZoomOverlayEl.addEventListener('click', () => {
    closeSpreadCardZoom();
  });
}

/**
 * 依據當前牌陣的真實幾何放法，在對話框最上方繪製可點擊互動牌陣
 */
function renderInteractiveSpreadBoard() {
  if (!readingSpreadBoardEl || !currentSpread) return;
  const layout = SPREAD_2D_LAYOUTS[currentSpread.id] || SPREAD_2D_LAYOUTS.time_flow_3;

  readingSpreadBoardEl.style.setProperty('--board-h', `${layout.boardH}px`);
  readingSpreadBoardEl.style.setProperty('--card-w', `${layout.cardW}px`);
  readingSpreadBoardEl.style.setProperty('--card-h', `${layout.cardH}px`);

  const linesSvg = (layout.edges || [])
    .map(([a, b]) => {
      const pa = layout.coords[a];
      const pb = layout.coords[b];
      if (!pa || !pb) return '';
      return `<line x1="${pa.x}%" y1="${pa.y}%" x2="${pb.x}%" y2="${pb.y}%" stroke="rgba(226, 182, 96, 0.26)" stroke-width="1.2" stroke-dasharray="3 3" />`;
    })
    .join('');

  const nodesHtml = theater.drawnItems
    .map((it, idx) => {
      const pos = layout.coords[idx] || { x: 50, y: 50 };
      const revCls = it.isReversed ? 'rev' : '';
      const shortTitle = it.isReversed ? `${it.deckCard.zhName}·逆` : it.deckCard.zhName;
      return `
        <button
          type="button"
          class="spread-slot-node"
          data-slot-idx="${idx}"
          style="left: ${pos.x}%; top: ${pos.y}%;"
          aria-label="查看第 ${idx + 1} 張 ${escapeHtml(it.slot.label)}：${escapeHtml(it.deckCard.zhName)}"
        >
          <span class="ssn-badge">${idx + 1}.${escapeHtml(it.slot.label)}</span>
          <div class="ssn-card-frame">
            <img class="${revCls}" src="${it.deckCard.imageUrl}" alt="${escapeHtml(it.deckCard.zhName)}" />
          </div>
          <span class="ssn-name ${revCls}">${escapeHtml(shortTitle)}</span>
        </button>
      `;
    })
    .join('');

  readingSpreadBoardEl.innerHTML = `
    <svg class="spread-guide-svg" preserveAspectRatio="none">${linesSvg}</svg>
    ${nodesHtml}
  `;

  readingSpreadBoardEl.querySelectorAll('.spread-slot-node').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const idx = Number(btn.getAttribute('data-slot-idx'));
      if (!Number.isNaN(idx)) {
        openSpreadCardZoom(idx);
      }
    });
  });
}

function renderStaticReadingSections(sections) {
  readingContentEl.innerHTML = sections
    .map(
      (sec) => `
      <div class="reading-section">
        <h3>${escapeHtml(sec.title)}</h3>
        <p>${escapeHtml(sec.body)}</p>
      </div>
    `
    )
    .join('');
}

/**
 * 進入對話框後立即流式逐字解析 AI 生成答案（不需轉圈等待，支援邊讀邊點牌拿近查看）
 */
function startReadingStream(sections) {
  if (readingStreamTimer) {
    clearInterval(readingStreamTimer);
    readingStreamTimer = null;
  }
  readingContentEl.innerHTML = '';
  if (readingScrollEl) readingScrollEl.scrollTop = 0;

  if (!sections || sections.length === 0) {
    isReadingStreamComplete = true;
    return;
  }

  setSorayaUiState('SPEAKING');
  if (readingStatusDot) readingStatusDot.classList.add('thinking');

  let secIdx = 0;
  let charIdx = 0;
  let currentChars = [];
  let activeTextSpan = null;
  let cursorSpan = document.createElement('span');
  cursorSpan.className = 'ai-stream-cursor';
  cursorSpan.textContent = '✦';

  function beginSection(index) {
    const sec = sections[index];
    const secEl = document.createElement('div');
    secEl.className = 'reading-section';

    const h3 = document.createElement('h3');
    h3.textContent = sec.title;

    const p = document.createElement('p');
    activeTextSpan = document.createElement('span');
    p.appendChild(activeTextSpan);
    p.appendChild(cursorSpan);

    secEl.appendChild(h3);
    secEl.appendChild(p);
    readingContentEl.appendChild(secEl);

    currentChars = Array.from(sec.body);
    charIdx = 0;
  }

  beginSection(0);

  readingStreamTimer = setInterval(() => {
    // 只有當使用者已經主動往下滑動閱讀且接近底部時才跟隨捲動，避免剛開啟時把最上方的牌陣捲出畫面
    const shouldFollowBottom =
      readingScrollEl &&
      readingScrollEl.scrollTop > 36 &&
      readingScrollEl.scrollHeight - readingScrollEl.scrollTop - readingScrollEl.clientHeight < 76;

    charIdx += 3;
    if (activeTextSpan) {
      activeTextSpan.textContent = currentChars.slice(0, charIdx).join('');
    }

    if (shouldFollowBottom && readingScrollEl) {
      readingScrollEl.scrollTop = readingScrollEl.scrollHeight;
    }

    if (charIdx >= currentChars.length) {
      secIdx++;
      if (secIdx < sections.length) {
        beginSection(secIdx);
      } else {
        clearInterval(readingStreamTimer);
        readingStreamTimer = null;
        if (cursorSpan.parentNode) {
          cursorSpan.parentNode.removeChild(cursorSpan);
        }
        isReadingStreamComplete = true;
        if (readingStatusDot) readingStatusDot.classList.remove('thinking');
        setSorayaUiState('IDLE');
      }
    }
  }, 24);
}

function openSorayaReadingView(startStreamImmediately = true) {
  if (speakEndTimeout) clearTimeout(speakEndTimeout);
  if (autoReadingTimer) clearTimeout(autoReadingTimer);
  forceResetSpreadCardZoom();

  appView = 'READING';
  document.body.classList.add('sanctuary-mode', 'reading-view');
  document.body.classList.remove('closeup-active');
  consultPanel.classList.add('hidden');
  readingPanel.classList.remove('hidden');

  sorayaStage.setActive(true);
  sorayaStage.resize();
  sorayaStage.update(0.016, performance.now());

  readingSpreadNameEl.textContent = currentSpread ? currentSpread.name : '';
  renderInteractiveSpreadBoard();
  if (readingScrollEl) readingScrollEl.scrollTop = 0;

  if (!cachedReadingResult) {
    cachedReadingResult = buildMockAiReadingSections({
      crystallizedQuestion: activeQuestionText,
      spread: currentSpread,
      drawnItems: theater.drawnItems
    });
    isReadingStreamComplete = false;
    readingContentEl.innerHTML = '';
    if (startStreamImmediately) {
      startReadingStream(cachedReadingResult);
    }
  } else if (isReadingStreamComplete && !readingStreamTimer) {
    renderStaticReadingSections(cachedReadingResult);
  }
}

/**
 * 牌陣介紹完畢後：Fade Out 成純黑 -> 幕後切換至索拉雅解牌畫面 -> Fade In 並立即開始逐字解說
 */
function transitionRevealToReadingWithBlackFade() {
  clearBlackTransitionTimers();
  if (!stageBlackCurtainEl) {
    openSorayaReadingView(true);
    return;
  }

  // 1) 先淡出成純黑 (0.68s)
  stageBlackCurtainEl.classList.add('active');

  // 2) 全黑狀態下無縫切換至索拉雅解牌對話框與頂端牌陣
  blackSwitchTimer = setTimeout(() => {
    openSorayaReadingView(false);

    // 3) 短暫全黑呼吸後淡入畫面，並同步開始逐字流式解說
    blackFadeInTimer = setTimeout(() => {
      stageBlackCurtainEl.classList.remove('active');
      blackStreamStartTimer = setTimeout(() => {
        if (appView === 'READING' && cachedReadingResult && !isReadingStreamComplete) {
          startReadingStream(cachedReadingResult);
        }
      }, 160);
    }, 150);
  }, 700);
}

btnNewConsultation.addEventListener('click', () => {
  resetConsultationSession();
});

function renderSlotPills() {
  if (!currentSpread) return;
  const drawnCount = theater.drawnItems.length;
  const mode = physics.mode;
  const showPills = mode === 'FANNED' || mode === 'FANNING';
  slotPillsEl.classList.toggle('hidden', !showPills);
  if (!showPills) return;

  slotPillsEl.innerHTML = currentSpread.slots
    .map((s, idx) => {
      let cls = 'slot-pill';
      let prefix = `${idx + 1}.`;
      if (idx < drawnCount) {
        cls += ' done';
        prefix = '✓ ';
      } else if (idx === drawnCount && mode === 'FANNED') {
        cls += ' current';
      }
      return `<span class="${cls}">${prefix}${s.label}</span>`;
    })
    .join('');
}

function syncHudByMode() {
  const mode = physics.mode;
  const totalSlots = currentSpread ? currentSpread.slots.length : 3;
  const drawnCount = theater.drawnItems.length;

  if (currentSpread) {
    spreadTitleEl.textContent = `${currentSpread.name}（共 ${totalSlots} 張）`;
  }
  if (activeQuestionText) {
    questionSubEl.textContent = `問題：${activeQuestionText}`;
    questionSubEl.classList.remove('hidden');
  } else {
    questionSubEl.classList.add('hidden');
  }
  renderSlotPills();

  btnSecondary.style.display = '';
  btnPrimary.style.display = '';

  if (mode === 'STACKED') {
    statusHint.textContent = `${currentSpread ? currentSpread.desc : ''} · 點擊牌堆或「打散洗牌」開始`;
    btnSecondary.textContent = '重新提問';
    btnPrimary.textContent = '✦ 打散洗牌';
    borderLineMat.opacity = 0.20;
  } else if (mode === 'SHUFFLING') {
    statusHint.textContent = `默想問題並搓洗塔羅牌，完成後點擊下方「✦ 收牌並展開」`;
    btnSecondary.textContent = '重新提問';
    btnPrimary.textContent = '✦ 收牌並展開';
    borderLineMat.opacity = 0.24;
  } else if (mode === 'GATHERING' || mode === 'STACK_PAUSE') {
    statusHint.textContent = '正在依桌面位置收攏塔羅牌並整理正逆位…';
    btnSecondary.style.display = 'none';
    btnPrimary.style.display = 'none';
    borderLineMat.opacity = 0.14;
  } else if (mode === 'FANNING') {
    statusHint.textContent = '正在展開牌列，準備依序抽取牌陣…';
    btnSecondary.style.display = 'none';
    btnPrimary.style.display = 'none';
    borderLineMat.opacity = 0.08;
  } else if (mode === 'FANNED') {
    borderLineMat.opacity = 0.08;
    btnPrimary.style.display = 'none';

    if (drawnCount >= totalSlots) {
      btnSecondary.style.display = 'none';
      if (postDrawStage === 'DISMISS_DECK' || postDrawStage === 'PRE_REVEAL_PAUSE') {
        statusHint.textContent = '已抽齊牌陣，塔羅師正在收起剩餘牌組…';
      } else {
        statusHint.textContent = `已抽出第 ${totalSlots}/${totalSlots} 張，正在收妥卡牌…`;
      }
    } else {
      btnSecondary.textContent = '重新洗牌';
      const nextSlot = currentSpread.slots[drawnCount];
      if (physics.isPullReadyToRelease) {
        statusHint.textContent = `✦ 放開手指即可抽出第 ${drawnCount + 1}/${totalSlots} 張【${nextSlot.label}】（推回原排可換牌）`;
      } else if (physics.isPullingCard) {
        statusHint.textContent = `繼續往上拉出第 ${drawnCount + 1}/${totalSlots} 張【${nextSlot.label}】…`;
      } else if (physics.selectedFanRank >= 0) {
        statusHint.textContent = `往上拉出並放開手指，即可抽出第 ${drawnCount + 1}/${totalSlots} 張【${nextSlot.label}】`;
      } else {
        statusHint.textContent = `請抽第 ${drawnCount + 1}/${totalSlots} 張【${nextSlot.label}】：滑動選牌，往上拉出後放開`;
      }
    }
  } else if (mode === 'REVEAL') {
    borderLineMat.opacity = 0.0;
    btnSecondary.style.display = 'none';
    btnPrimary.style.display = 'none';
    if (theater.stage === 'INTRO_DIM') {
      statusHint.textContent = '牌陣已就位，聚光燈準備揭曉牌面…';
    } else if (theater.stage === 'SEQUENTIAL_FLIP') {
      const idx = theater.currentRevealIdx;
      const slot = currentSpread.slots[Math.min(idx, totalSlots - 1)];
      statusHint.textContent = `正在揭曉第 ${idx + 1}/${totalSlots} 張【${slot.label}】（輕點畫面可加速）`;
    } else if (theater.stage === 'COMPLETE') {
      statusHint.textContent = '牌面已全數揭曉，準備進入索拉雅解讀…';
    }
  }
}

/**
 * 帶選定牌陣與問題進入 3D 牌桌（預設先進入「按牌誠心默念三次」冥想儀式，鬆手滿 1 秒後散開洗牌）
 */
function enterTableWithSpread(spread, questionText = '', withMeditation = true) {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);
  if (autoReadingTimer) clearTimeout(autoReadingTimer);
  clearBlackTransitionTimers();
  if (readingStreamTimer) {
    clearInterval(readingStreamTimer);
    readingStreamTimer = null;
  }
  forceResetSpreadCardZoom();

  appView = 'TABLE';
  document.body.classList.remove('sanctuary-mode', 'reading-view', 'closeup-active');
  consultPanel.classList.add('hidden');
  readingPanel.classList.add('hidden');
  sorayaStage.setActive(false);

  currentSpread = spread || pickRandomSpread();
  activeQuestionText = questionText;
  cachedReadingResult = null;
  isReadingStreamComplete = false;
  hasAutoOpenedReading = false;

  vignetteEl.classList.remove('active');
  deckDismissProgress = 0;
  postDrawStage = 'NONE';
  postDrawTimer = 0;
  cardInstanced.visible = true;
  shadowInstanced.visible = true;
  debugInstanced.visible = chkShowDebug ? chkShowDebug.checked : false;

  physics.restoreAllDrawnCards();
  physics.canDrawCards = true;
  theater.resetWithSpread(currentSpread);
  updateCameraAndBounds();

  physics.initNeatStack();
  syncHudByMode();

  if (withMeditation) {
    borderLineMat.opacity = 0.0;
    startMeditationRitual(activeQuestionText);
  } else {
    stopMeditationRitual();
    autoScatterTimer = setTimeout(() => {
      if (appView === 'TABLE' && physics.mode === 'STACKED') {
        physics.scatterDeck();
      }
    }, 450);
  }
}

physics.onModeChange = () => {
  syncHudByMode();
};

physics.onPreselectChange = () => {
  if (physics.mode === 'FANNED') {
    syncHudByMode();
  }
};

physics.onCardDraw = (card) => {
  theater.addDrawnCard(card);
  if (theater.drawnItems.length >= currentSpread.slots.length) {
    physics.canDrawCards = false;
    postDrawStage = 'WAIT_CARD_EXIT';
    postDrawTimer = 0;
    syncHudByMode();
  } else {
    syncHudByMode();
  }
};

// 初始化：先準備好底層 3D 牌桌，等待小說風直書 Loading 遮罩預載全部核心圖檔後優雅揭幕
const chkShowCollider = document.getElementById('inp-showCollider');
const chkShowDebug = document.getElementById('inp-showDebug');
const loadingCurtainEl = document.getElementById('loading-curtain');
const loadingBarFillEl = document.getElementById('loading-bar-fill');
const loadingStatusLabelEl = document.getElementById('loading-status-label');

currentSpread = TAROT_SPREADS[0];
theater.resetWithSpread(currentSpread);
physics.initNeatStack();
renderer.render(scene, camera);
resetConsultationSession(false);

(async function runInitialLoadingSequence() {
  const startMs = performance.now();
  let stageLoaded = 0;
  let stageTotal = 5;
  let tableReady = false;

  function syncLoadingUi() {
    const doneUnits = stageLoaded + (tableReady ? 1 : 0);
    const totalUnits = stageTotal + 1;
    const pct = Math.min(100, Math.round((doneUnits / totalUnits) * 100));
    if (loadingBarFillEl) loadingBarFillEl.style.width = `${pct}%`;
    if (loadingStatusLabelEl) {
      loadingStatusLabelEl.textContent = `✦ 點亮星光帳篷中 · ${pct}%`;
    }
  }

  sorayaStage.onProgress((loaded, total) => {
    stageLoaded = loaded;
    stageTotal = total;
    syncLoadingUi();
  });

  const sorayaPromise = sorayaStage.whenReady();
  const tablePromise = whenCore3DTexturesReady().then(() => {
    tableReady = true;
    syncLoadingUi();
  });
  const uiAssetsPromise = Promise.all(
    [uiDialogueFrameUrl, uiPlaqueGoldUrl, uiPlaqueDarkUrl, uiOilPatchUrl].map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = resolve;
          img.src = src;
        })
    )
  );

  // 給予兩行直書文字最少 2.3 秒的從容閱讀時間，同時確保四層油畫貼圖、手繪鑲金介面與牌桌貼圖皆已就緒（最長 7 秒保護）
  const minReadDelay = new Promise((r) => setTimeout(r, 2300));
  const safetyTimeout = new Promise((r) => setTimeout(r, 7000));

  await Promise.race([
    Promise.all([sorayaPromise, tablePromise, uiAssetsPromise, minReadDelay]),
    safetyTimeout
  ]);

  // 揭幕前先立即繪製一幀四層油畫景深舞台，確保布幕拉開瞬間畫面已完整就緒
  sorayaStage.resize();
  sorayaStage.update(0.016, performance.now());

  if (loadingBarFillEl) loadingBarFillEl.style.width = '100%';
  if (loadingStatusLabelEl) loadingStatusLabelEl.textContent = '✦ 燭火已亮，請入座';

  const elapsed = performance.now() - startMs;
  if (elapsed < 2300) {
    await new Promise((r) => setTimeout(r, 2300 - elapsed));
  }

  document.body.classList.remove('is-loading');
  if (loadingCurtainEl) {
    loadingCurtainEl.classList.add('fade-out');
    setTimeout(() => {
      if (loadingCurtainEl.parentNode) {
        loadingCurtainEl.parentNode.removeChild(loadingCurtainEl);
      }
    }, 1050);
  }

  // 帷幕緩緩拉開的同時，索拉雅開口迎接玩家
  setTimeout(() => {
    startSorayaOpeningGreeting();
  }, 380);
})();

// ==================== 8. 觸控／滑鼠與按鈕事件綁定 ====================
canvasEl.addEventListener('pointerdown', (e) => {
  if (appView !== 'TABLE') return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();

  if (autoScatterTimer) {
    clearTimeout(autoScatterTimer);
    autoScatterTimer = null;
  }

  const pt = clientEventToTable(e.clientX, e.clientY);
  if (!pt) return;

  // 冥想默念階段：玩家按住中央牌組時綻放粉彩擴散波，同時上方說明框立即淡出；1 秒內重新按回可無縫延續冥想
  if (meditationState !== 'INACTIVE') {
    if (meditationState === 'DISSIPATING') return;
    const isNearCenterDeck =
      Math.abs(pt.x) <= CARD_WIDTH * 1.85 && Math.abs(pt.z) <= CARD_LENGTH * 1.45;
    if (isNearCenterDeck) {
      meditationHoldPointerId = e.pointerId;
      canvasEl.setPointerCapture(e.pointerId);
      meditationState = 'HOLDING';
      meditationReleaseTimer = 0;
      meditationFingerUv.x = e.clientX / Math.max(1, window.innerWidth);
      meditationFingerUv.y = e.clientY / Math.max(1, window.innerHeight);
      if (meditationLayerEl) {
        meditationLayerEl.classList.add('is-holding', 'prompt-faded');
      }
    }
    return;
  }

  // 若在開牌劇場逐張揭曉階段，輕點畫面可加速當前停頓
  if (physics.mode === 'REVEAL') {
    if (theater.stage === 'SEQUENTIAL_FLIP') {
      theater.handleTap(pt.x, pt.z);
    }
    return;
  }

  canvasEl.setPointerCapture(e.pointerId);
  physics.onPointerDown(e.pointerId, pt.x, pt.z, e.pointerType);
  syncHudByMode();
});

canvasEl.addEventListener('pointermove', (e) => {
  if (appView !== 'TABLE') return;
  if (meditationState !== 'INACTIVE') {
    if (e.pointerId === meditationHoldPointerId) {
      e.preventDefault();
      meditationFingerUv.x = e.clientX / Math.max(1, window.innerWidth);
      meditationFingerUv.y = e.clientY / Math.max(1, window.innerHeight);
    }
    return;
  }
  const pt = clientEventToTable(e.clientX, e.clientY);
  if (e.pointerType === 'mouse' && physics.mode === 'FANNED' && pt) {
    physics.setHoverPoint(pt.x, pt.z);
    syncHudByMode();
  }
  if (!physics.pointers.has(e.pointerId)) return;
  e.preventDefault();
  if (!pt) return;
  physics.onPointerMove(e.pointerId, pt.x, pt.z);
});

canvasEl.addEventListener('pointerleave', () => {
  physics.clearHoverPoint();
});

function handlePointerEnd(e) {
  if (meditationState !== 'INACTIVE') {
    if (e.pointerId === meditationHoldPointerId) {
      meditationHoldPointerId = null;
      if (canvasEl.hasPointerCapture(e.pointerId)) {
        canvasEl.releasePointerCapture(e.pointerId);
      }
      if (meditationState === 'HOLDING') {
        meditationState = 'RELEASE_COUNTDOWN';
        meditationReleaseTimer = 0;
      }
    }
    return;
  }
  if (!physics.pointers.has(e.pointerId)) return;
  physics.onPointerUp(e.pointerId);
  if (canvasEl.hasPointerCapture(e.pointerId)) {
    canvasEl.releasePointerCapture(e.pointerId);
  }
  syncHudByMode();
}

window.addEventListener('blur', () => {
  if (meditationState === 'HOLDING') {
    meditationHoldPointerId = null;
    meditationState = 'RELEASE_COUNTDOWN';
    meditationReleaseTimer = 0;
  }
});

canvasEl.addEventListener('pointerup', handlePointerEnd);
canvasEl.addEventListener('pointercancel', handlePointerEnd);

window.addEventListener('contextmenu', (e) => {
  if (appView === 'TABLE') e.preventDefault();
});
document.addEventListener('gesturestart', (e) => e.preventDefault());

btnSecondary.addEventListener('click', () => {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);

  if (physics.mode === 'STACKED' || physics.mode === 'SHUFFLING' || physics.mode === 'REVEAL') {
    // 回到索拉雅星光帳篷重新提問
    resetConsultationSession();
  } else if (physics.mode === 'FANNED') {
    // 抽牌中途想重洗本局
    vignetteEl.classList.remove('active');
    deckDismissProgress = 0;
    postDrawStage = 'NONE';
    postDrawTimer = 0;
    physics.restoreAllDrawnCards();
    physics.canDrawCards = true;
    theater.resetWithSpread(currentSpread);
    physics.gatherToStack(false);
    statusHint.textContent = '重新收牌並打散…';
    pendingScatterTimeout = setTimeout(() => {
      physics.scatterDeck();
    }, 520);
  }
});

btnPrimary.addEventListener('click', () => {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);
  if (meditationState !== 'INACTIVE') stopMeditationRitual();

  if (physics.mode === 'STACKED') {
    physics.scatterDeck();
  } else if (physics.mode === 'SHUFFLING') {
    physics.gatherAndFan();
  }
});

toggleTuningBtn.addEventListener('click', () => {
  tuningPanel.classList.toggle('hidden');
});

closeTuningBtn.addEventListener('click', () => {
  tuningPanel.classList.add('hidden');
});

const defaultParams = {
  colliderRadius: 0.40,
  friction: 15.0,
  pushForce: 0.30,
  dragStiffness: 11,
  cardToCard: 0.10,
  fanPullDist: 0.62,
  fanWaveSpeed: 9.6,
  cardCount: 78,
  showCollider: true
};

function bindRange(id, paramKey, formatter = (v) => v.toFixed(2), onChange = null) {
  const input = document.getElementById(`inp-${id}`);
  const label = document.getElementById(`val-${id}`);
  input.addEventListener('input', () => {
    const val = parseFloat(input.value);
    label.textContent = formatter(val);
    if (onChange) {
      onChange(val);
    } else {
      physics.params[paramKey] = val;
    }
  });
  return { input, label, formatter };
}

const controls = {
  colliderRadius: bindRange('colliderRadius', 'colliderRadius', (v) => v.toFixed(2)),
  friction: bindRange('friction', 'friction', (v) => v.toFixed(1)),
  pushForce: bindRange('pushForce', 'pushForce', (v) => v.toFixed(2)),
  dragStiffness: bindRange('dragStiffness', 'dragStiffness', (v) => String(Math.round(v))),
  cardToCard: bindRange('cardToCard', 'cardToCard', (v) => v.toFixed(2)),
  fanPullDist: bindRange('fanPullDist', 'fanPullDist', (v) => v.toFixed(2)),
  fanWaveSpeed: bindRange('fanWaveSpeed', 'fanWaveSpeed', (v) => v.toFixed(1)),
  cardCount: bindRange('cardCount', null, (v) => String(Math.round(v)), (v) => {
    physics.setActiveCardCount(v);
  })
};

const chkShowColliderInit = chkShowCollider;
chkShowColliderInit.addEventListener('change', () => {
  showColliderVisual = chkShowCollider.checked;
});

chkShowDebug.addEventListener('change', () => {
  debugInstanced.visible = chkShowDebug.checked && physics.mode !== 'REVEAL';
});

btnResetParams.addEventListener('click', () => {
  physics.params.colliderRadius = defaultParams.colliderRadius;
  physics.params.friction = defaultParams.friction;
  physics.params.pushForce = defaultParams.pushForce;
  physics.params.dragStiffness = defaultParams.dragStiffness;
  physics.params.cardToCard = defaultParams.cardToCard;
  physics.params.fanPullDist = defaultParams.fanPullDist;
  physics.params.fanWaveSpeed = defaultParams.fanWaveSpeed;
  physics.setActiveCardCount(defaultParams.cardCount);
  showColliderVisual = defaultParams.showCollider;
  chkShowCollider.checked = showColliderVisual;

  for (const [key, ctrl] of Object.entries(controls)) {
    const val = defaultParams[key];
    ctrl.input.value = String(val);
    ctrl.label.textContent = ctrl.formatter(val);
  }
});

// ==================== 9. 渲染迴圈 ====================
const dummyObj = new THREE.Object3D();
const shadowDummy = new THREE.Object3D();
const hiddenMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
let prevTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);

  const dt = (now - prevTime) / 1000;
  prevTime = now;

  // 若目前處於索拉雅對坐帳篷模式（問診或解牌），更新 2D 網格骨架角色動畫與燭光粒子，暫停底層 3D 渲染節省效能
  if (appView !== 'TABLE') {
    sorayaStage.update(dt, now);
    return;
  }

  physics.step(dt);
  theater.update(dt, now);

  const activeCount = physics.activeCount;
  const clampedFrameDt = Math.min(dt, 0.05);

  // 冥想默念儀式更新：按住綻放溫柔呼吸幻光 -> 放開滿 1 秒後光暈散去並散開牌組開始洗牌
  if (meditationState !== 'INACTIVE') {
    if (meditationState === 'WAITING_HOLD') {
      meditationAuraAlpha = Math.max(0, meditationAuraAlpha - clampedFrameDt * 2.0);
      renderMeditationAura(clampedFrameDt);
    } else if (meditationState === 'HOLDING') {
      meditationAuraAlpha += (1.0 - meditationAuraAlpha) * Math.min(1, clampedFrameDt * 2.2);
      renderMeditationAura(clampedFrameDt);
    } else if (meditationState === 'RELEASE_COUNTDOWN') {
      meditationReleaseTimer += clampedFrameDt;
      meditationAuraAlpha += (0.84 - meditationAuraAlpha) * Math.min(1, clampedFrameDt * 1.4);
      renderMeditationAura(clampedFrameDt);

      if (meditationReleaseTimer >= 1.0) {
        meditationState = 'DISSIPATING';
        meditationDissipateTimer = 0;
        if (meditationLayerEl) meditationLayerEl.classList.add('dissipating');
      }
    } else if (meditationState === 'DISSIPATING') {
      meditationDissipateTimer += clampedFrameDt;
      meditationAuraAlpha = Math.max(0, meditationAuraAlpha - clampedFrameDt * 1.9);
      renderMeditationAura(clampedFrameDt);

      if (!meditationScatterTriggered && meditationDissipateTimer >= 0.36) {
        meditationScatterTriggered = true;
        document.body.classList.remove('meditation-mode');
        if (physics.mode === 'STACKED') {
          physics.scatterDeck();
        }
        syncHudByMode();
      }
      if (meditationScatterTriggered && meditationAuraAlpha <= 0.005) {
        stopMeditationRitual();
      }
    }
  }

  // 嚴格依序執行：
  // 1) 等待最後一張抽出卡牌的往上收走動畫 100% 播畢
  // 2) 再將桌面剩餘未抽牌組往上收出畫面
  // 3) 桌面完全清空後，才進入暗場聚光燈開牌環節
  if (postDrawStage === 'WAIT_CARD_EXIT') {
    if (theater.areAllDrawnCardsCollected()) {
      postDrawTimer += clampedFrameDt;
      if (postDrawTimer >= 0.14) {
        postDrawStage = 'DISMISS_DECK';
        postDrawTimer = 0;
        deckDismissProgress = 0.001;
        syncHudByMode();
      }
    }
  } else if (postDrawStage === 'DISMISS_DECK') {
    deckDismissProgress = Math.min(1, deckDismissProgress + clampedFrameDt * 1.38);
    if (deckDismissProgress >= 1) {
      cardInstanced.visible = false;
      shadowInstanced.visible = false;
      debugInstanced.visible = false;
      postDrawStage = 'PRE_REVEAL_PAUSE';
      postDrawTimer = 0;
    }
  } else if (postDrawStage === 'PRE_REVEAL_PAUSE') {
    postDrawTimer += clampedFrameDt;
    if (postDrawTimer >= 0.22) {
      postDrawStage = 'NONE';
      theater.beginSpotlightIntro();
    }
  }

  if (cardInstanced.visible) {
    const dismissEase =
      deckDismissProgress > 0
        ? deckDismissProgress * deckDismissProgress * (3 - 2 * deckDismissProgress)
        : 0;
    const sweepUpDist = currentFullTopZ * 2.1 + CARD_LENGTH + 1.5;

    for (let i = 0; i < MAX_CARDS; i++) {
      const c = physics.cards[i];
      if (i >= activeCount || c.isDrawn) {
        cardInstanced.setMatrixAt(i, hiddenMatrix);
        shadowInstanced.setMatrixAt(i, hiddenMatrix);
        if (debugInstanced.visible) debugInstanced.setMatrixAt(i, hiddenMatrix);
        continue;
      }

      // 未抽的牌向中央微攏並直接往正上方 (-Z) 移出畫面外，維持真實牌面原尺寸；冥想按壓時帶極輕微呼吸共鳴浮動
      const rx = c.x * (1 - dismissEase * 0.42);
      const rz = c.z - dismissEase * sweepUpDist;
      const medBreathLift =
        meditationAuraAlpha > 0.002 && physics.mode === 'STACKED'
          ? meditationAuraAlpha *
            (0.006 + 0.008 * (0.5 - 0.5 * Math.cos(meditationElapsed * 1.48))) *
            (i / Math.max(1, activeCount))
          : 0;

      dummyObj.position.set(rx, c.y + medBreathLift, rz);
      dummyObj.rotation.set(c.tiltX, c.angle, c.tiltZ, 'YXZ');
      dummyObj.scale.setScalar(1.0);
      dummyObj.updateMatrix();
      cardInstanced.setMatrixAt(i, dummyObj.matrix);
      if (debugInstanced.visible) {
        debugInstanced.setMatrixAt(i, dummyObj.matrix);
      }

      const shadowOffset = Math.min(0.08, c.y * 0.35);
      shadowDummy.position.set(rx + shadowOffset * 0.6, 0.0015, rz + shadowOffset);
      shadowDummy.rotation.set(0, c.angle, 0);
      const sScale = 1.0 + Math.min(0.06, c.y * 0.25);
      shadowDummy.scale.set(sScale, 1, sScale);
      shadowDummy.updateMatrix();
      shadowInstanced.setMatrixAt(i, shadowDummy.matrix);
    }

    cardInstanced.instanceMatrix.needsUpdate = true;
    shadowInstanced.instanceMatrix.needsUpdate = true;
    if (debugInstanced.visible) {
      debugInstanced.instanceMatrix.needsUpdate = true;
    }
  }

  // 更新預選／慢拉抽牌金色微光外框
  const hl = physics.highlightedCard;
  if (physics.mode === 'FANNED' && hl && !hl.isDrawn && hl.fanPull > 0.05) {
    highlightMesh.visible = true;
    highlightMesh.position.set(hl.x, hl.y + CARD_THICKNESS * 0.5 + 0.0004, hl.z);
    highlightMesh.rotation.set(0, hl.angle, 0);
    const pullRatio = Math.min(1, hl.fanPull / Math.max(0.2, physics.params.fanPullDist));
    const extraGlow = hl.pullProgress || 0;
    highlightMesh.scale.setScalar(1.0 + extraGlow * 0.045);
    highlightMat.opacity = Math.min(1.0, 0.86 * pullRatio + extraGlow * 0.14);
  } else {
    highlightMesh.visible = false;
  }

  // 更新指尖碰撞體光圈視覺
  let ptrIdx = 0;
  if (showColliderVisual && physics.mode === 'SHUFFLING') {
    for (const p of physics.pointers.values()) {
      const vis = getOrCreateColliderVisual(ptrIdx++);
      vis.group.visible = true;
      vis.group.position.set(p.x, 0.045, p.z);

      const r = physics.params.colliderRadius;
      const pulse = 1.0 + Math.sin(now * 0.008) * 0.025;
      vis.ring.scale.set(r * pulse, 1, r * pulse);
      vis.disc.scale.set(r, 1, r);

      const hasPinned = p.pinnedCard !== null;
      vis.dot.scale.setScalar(hasPinned ? 1.35 : 0.85);
      vis.ring.material.opacity = hasPinned ? 0.88 : 0.62;
    }
  }
  for (let i = ptrIdx; i < colliderVisualPool.length; i++) {
    colliderVisualPool[i].group.visible = false;
  }

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
