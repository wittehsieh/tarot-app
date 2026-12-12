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
  sorayaReadSpread,
  sorayaFollowUpReading,
  getCardInSpreadMeaningZh,
  buildDailyGuidanceDrawBrief,
  buildQuickSpreadDrawBrief,
  isTarotDebugMode
} from './sorayaEngine.js';
import {
  getActiveWebtoonImageUrls,
  composeWebtoonStripData,
  composeFollowUpWebtoonPanels
} from './webtoonDirector.js';
import { FLOW_STAGES, TarotFlowController } from './flowStages.js';
import { getActiveTheme, applyThemeToDom } from './themeSystem.js';
import { SorayaSoundEngine } from './soundEngine.js';
import uiDialogueFrameUrl from './assets/ui/dialogue_oil_frame.webp';
import uiPlaqueGoldUrl from './assets/ui/plaque_gold.webp';
import uiPlaqueDarkUrl from './assets/ui/plaque_dark.webp';
import uiOilPatchUrl from './assets/ui/oil_canvas_patch.webp';

const MAX_CARDS = 78;
const IS_DEBUG_MODE = isTarotDebugMode();
const activeTheme = applyThemeToDom(getActiveTheme());
const sound = new SorayaSoundEngine({ theme: activeTheme });

const btnAudioToggle = document.getElementById('btn-audio-toggle');
function syncAudioToggleUi(isMuted) {
  if (!btnAudioToggle) return;
  btnAudioToggle.classList.toggle('is-muted', Boolean(isMuted));
  btnAudioToggle.setAttribute('aria-pressed', isMuted ? 'false' : 'true');
  const label = isMuted ? '開啟配樂與音效' : '關閉配樂與音效';
  btnAudioToggle.setAttribute('aria-label', label);
  btnAudioToggle.setAttribute('title', label);
}
syncAudioToggleUi(sound.isMuted());
sound.onMuteChange = (muted) => syncAudioToggleUi(muted);
if (btnAudioToggle) {
  btnAudioToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const nowMuted = sound.toggleMute();
    if (!nowMuted) {
      sound.playUiClick('gold');
    }
  });
}

// 配樂試聽模式 (?audition=1 或 ?bgm=1..5)：於畫面左上角浮現 5 首候選配樂即時切換列，不影響一般訪客畫面
(function setupBgmAuditionBar() {
  const params = new URLSearchParams(window.location.search || '');
  const initBgmNum = Number(params.get('bgm') || 0);
  const isAudition = params.get('audition') === '1' || (initBgmNum >= 1 && initBgmNum <= 5);
  if (!isAudition) return;

  const AUDITION_TRACKS = [
    { num: 1, short: '1 魔法星塔', url: './assets/audio/audition/style_1_magic.mp3' },
    { num: 2, short: '2 吉普賽', url: './assets/audio/audition/style_2_gypsy.mp3' },
    { num: 3, short: '3 中東秘境', url: './assets/audio/audition/style_3_middle_east.mp3' },
    { num: 4, short: '4 歐陸哥德', url: './assets/audio/audition/style_4_european_gothic.mp3' },
    { num: 5, short: '5 魔法×吉普賽', url: './assets/audio/audition/style_5_arcane_bohemian.mp3' }
  ];

  let activeNum = initBgmNum >= 1 && initBgmNum <= 5 ? initBgmNum : 1;
  const chosenInit = AUDITION_TRACKS.find((t) => t.num === activeNum) || AUDITION_TRACKS[0];
  sound.bgmUrl = chosenInit.url;
  sound._prefetchBgmArrayBuffer(chosenInit.url).catch(() => {});

  const bar = document.createElement('div');
  bar.className = 'bgm-audition-bar';
  AUDITION_TRACKS.forEach((tr) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bgm-audition-pill' + (tr.num === activeNum ? ' active' : '');
    btn.textContent = tr.short;
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      activeNum = tr.num;
      if (sound.isMuted()) sound.setMuted(false);
      sound.setBgmUrl(tr.url);
      bar.querySelectorAll('.bgm-audition-pill').forEach((el, i) => {
        el.classList.toggle('active', AUDITION_TRACKS[i].num === activeNum);
      });
    });
    bar.appendChild(btn);
  });
  document.body.appendChild(bar);
})();

if (IS_DEBUG_MODE) {
  document.body.classList.add('debug-mode');
  const debugBadgeEl = document.getElementById('debug-mode-badge');
  if (debugBadgeEl) debugBadgeEl.classList.remove('hidden');
}

// ==================== 1. 初始化場景、相機與渲染器 ====================
const container = document.getElementById('canvas-container');
const spreadTitleEl = document.getElementById('spread-title');
const questionSubEl = document.getElementById('question-sub');
const statusHint = document.getElementById('status-hint');
const slotPillsEl = document.getElementById('slot-pills');
const vignetteEl = document.getElementById('spotlight-vignette');
const closeupBannerEl = document.getElementById('closeup-card-banner');

const scene = new THREE.Scene();
scene.background = new THREE.Color(activeTheme.table3d.sceneBgColor);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1.2, 38);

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

const rimLight = new THREE.DirectionalLight(activeTheme.table3d.rimLightColor, 0.9);
rimLight.position.set(-4.5, 8.0, -5.0);
scene.add(rimLight);

// ==================== 3. 牌桌底層與真實桌布貼圖 (desktop.png) ====================
const baseFloorGeo = new THREE.PlaneGeometry(56, 56);
baseFloorGeo.rotateX(-Math.PI / 2);
const baseFloorMat = new THREE.MeshStandardMaterial({
  color: activeTheme.table3d.floorColor,
  roughness: 0.95,
  metalness: 0.05
});
const baseFloorMesh = new THREE.Mesh(baseFloorGeo, baseFloorMat);
baseFloorMesh.position.y = -0.002;
scene.add(baseFloorMesh);

const fallbackTableTex = createTableTexture();
const tableClothGeo = new THREE.PlaneGeometry(1, 1);
tableClothGeo.rotateX(-Math.PI / 2);
const tableEdgeFeatherUniform = { value: 0.0 };
const tableMat = new THREE.MeshStandardMaterial({
  map: fallbackTableTex,
  roughness: 0.88,
  metalness: 0.08,
  transparent: true
});
tableMat.onBeforeCompile = (shader) => {
  shader.uniforms.uEdgeFeather = tableEdgeFeatherUniform;
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform float uEdgeFeather;')
    .replace(
      '#include <map_fragment>',
      `#include <map_fragment>
      if (uEdgeFeather > 0.001) {
        float fx = smoothstep(0.0, uEdgeFeather, vMapUv.x) * smoothstep(1.0, 1.0 - uEdgeFeather, vMapUv.x);
        diffuseColor.a *= fx;
      }`
    );
};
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
  activeTheme.table3d.desktopCloth,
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

// ==================== 4. 塔羅牌 InstancedMesh 與真實牌背貼圖（支援逐張獨立 Alpha 漸隱與嚴格 Z-Order） ====================
const { colorTex: fallbackBackTex } = createTarotBackTextures();
const cardGeo = createRoundedCardGeometry(CARD_WIDTH, CARD_LENGTH, CARD_THICKNESS, CARD_CORNER_R);
const cardMat = new THREE.MeshStandardMaterial({
  map: fallbackBackTex,
  metalness: 0.24,
  roughness: 0.38
});

const instancedCardGeo = cardGeo.clone();
const cardAlphaArray = new Float32Array(MAX_CARDS).fill(1.0);
const cardAlphaAttr = new THREE.InstancedBufferAttribute(cardAlphaArray, 1);
cardAlphaAttr.setUsage(THREE.DynamicDrawUsage);
instancedCardGeo.setAttribute('aCardAlpha', cardAlphaAttr);

const instancedCardMat = new THREE.MeshStandardMaterial({
  map: fallbackBackTex,
  metalness: 0.24,
  roughness: 0.38,
  transparent: true,
  depthWrite: true
});
instancedCardMat.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float aCardAlpha;\nvarying float vCardAlpha;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCardAlpha = aCardAlpha;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vCardAlpha;')
    .replace(
      '#include <color_fragment>',
      '#include <color_fragment>\ndiffuseColor.a *= vCardAlpha;\nif (diffuseColor.a < 0.006) discard;'
    );
};

texLoader.load(
  activeTheme.table3d.cardBack,
  (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    cardMat.map = tex;
    cardMat.needsUpdate = true;
    instancedCardMat.map = tex;
    instancedCardMat.needsUpdate = true;
    markCore3DTextureStep();
  },
  undefined,
  () => markCore3DTextureStep()
);

const cardInstanced = new THREE.InstancedMesh(instancedCardGeo, instancedCardMat, MAX_CARDS);
cardInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
cardInstanced.frustumCulled = false;
cardInstanced.renderOrder = 2;
scene.add(cardInstanced);

// 接觸陰影 InstancedMesh（同步跟隨卡牌 Fade-out 淡出）
const shadowTex = createCardShadowTexture();
const shadowGeo = new THREE.PlaneGeometry(CARD_WIDTH * 1.24, CARD_LENGTH * 1.18);
shadowGeo.rotateX(-Math.PI / 2);
const shadowMat = new THREE.MeshBasicMaterial({
  map: shadowTex,
  transparent: true,
  opacity: 0.42,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2,
  polygonOffsetUnits: -2
});

const instancedShadowGeo = shadowGeo.clone();
const shadowAlphaArray = new Float32Array(MAX_CARDS).fill(1.0);
const shadowAlphaAttr = new THREE.InstancedBufferAttribute(shadowAlphaArray, 1);
shadowAlphaAttr.setUsage(THREE.DynamicDrawUsage);
instancedShadowGeo.setAttribute('aShadowAlpha', shadowAlphaAttr);

const instancedShadowMat = shadowMat.clone();
instancedShadowMat.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float aShadowAlpha;\nvarying float vShadowAlpha;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvShadowAlpha = aShadowAlpha;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vShadowAlpha;')
    .replace(
      '#include <color_fragment>',
      '#include <color_fragment>\ndiffuseColor.a *= vShadowAlpha;\nif (diffuseColor.a < 0.004) discard;'
    );
};

const shadowInstanced = new THREE.InstancedMesh(instancedShadowGeo, instancedShadowMat, MAX_CARDS);
shadowInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
shadowInstanced.frustumCulled = false;
shadowInstanced.renderOrder = 1;
scene.add(shadowInstanced);

// ==================== 5. 物理系統、驗證圖集與開牌聚光燈劇場 ====================
const physics = new TarotShufflePhysics(MAX_CARDS);
const showColliderVisual = false;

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

// 抽牌拉出距離原位達 0.75 牌高時亮起的金色微光邊框
const highlightTex = createCardHighlightTexture();
const highlightGeo = new THREE.PlaneGeometry(CARD_WIDTH * 1.24, CARD_LENGTH * 1.16);
highlightGeo.rotateX(-Math.PI / 2);
const highlightMat = new THREE.MeshBasicMaterial({
  map: highlightTex,
  transparent: true,
  opacity: 0,
  depthTest: false,
  depthWrite: false
});
const highlightMesh = new THREE.Mesh(highlightGeo, highlightMat);
highlightMesh.renderOrder = 12;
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
    }
    syncHudByMode();
  },
  onSoundEvent: (type, payload) => {
    if (type === 'spotlight_intro') {
      sound.playSpotlightIntro();
    } else if (type === 'card_pickup') {
      sound.playCardPickup();
    } else if (type === 'card_flip') {
      sound.playCardFlip(Boolean(payload?.isReversed));
    } else if (type === 'card_putdown') {
      sound.playUiClick('soft');
    }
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
let currentFullBotZ = 5.5;
let baseCamDist = 13.5;
let baseCamAspect = 1.0;
let drawCameraBlend = 0; // 0 = 全桌面洗牌／開牌鳥瞰視角, 1 = 抽牌扇形推進特寫視角

/**
 * 依據 0..1 推進權重更新真實 3D 鏡頭位置與俯仰視角：
 * - blend = 0：標準全桌面視角（用於冥想、洗牌、收牌與第一段完整 78 張半圓扇展開、以及後續開牌劇場）
 * - blend = 1：鏡頭柔和推進靠近牌扇中央並微調俯角，讓大牌扇充滿立體透視且左右兩翼自然延伸出畫面外
 */
function applyDrawCameraZoom(blend) {
  const b = Math.max(0, Math.min(1, blend));
  drawCameraBlend = b;
  const zoomDistRatio = baseCamAspect < 0.85 ? 0.65 : baseCamAspect < 1.25 ? 0.59 : 0.54;
  const dist = baseCamDist * (1 + (zoomDistRatio - 1) * b);
  const tiltDeg = 7 + (13.5 - 7) * b;
  const tiltRad = THREE.MathUtils.degToRad(tiltDeg);
  const lookY = 0.20 * b;
  const lookZ = -0.14 * b;
  const camY = lookY + Math.cos(tiltRad) * dist;
  const camZ = lookZ + Math.sin(tiltRad) * dist;

  camera.position.set(0, camY, camZ);
  camera.lookAt(0, lookY, lookZ);
  camera.updateMatrixWorld();
  physics.setCameraPose(camY, camZ);
}

/**
 * 量測頂部置中說明牌匾下緣與底部控制鈕上緣的實際螢幕位置，
 * 同時在全桌面視角 (blend=0) 與推進特寫視角 (blend=1) 下精準換算桌面世界座標，確保推進前後與視窗縮放皆零跳動
 */
function updateFannedHudClearance() {
  const w = Math.max(1, container.clientWidth || window.innerWidth);
  const h = Math.max(1, container.clientHeight || window.innerHeight);
  const badgeEl = document.querySelector('#hud-top .title-badge');
  const savedBlend = drawCameraBlend;

  let clearanceBottomPx = null;
  if (badgeEl) {
    const badgeRect = badgeEl.getBoundingClientRect();
    const baseTopPx = Math.max(10, badgeRect.top);
    const pillsHidden = slotPillsEl ? slotPillsEl.classList.contains('hidden') : false;
    const reservePillsPx = pillsHidden ? 28 : 0;
    const reserveHintWrapPx = physics.mode !== 'FANNED' && w < 520 ? 18 : 0;
    clearanceBottomPx = Math.min(
      h * 0.38,
      baseTopPx + Math.max(74, badgeRect.height + reservePillsPx + reserveHintWrapPx) + 18
    );
  }
  const clearanceBotPx = Math.max(h * 0.60, h - 138);

  // 1. 量測全桌面視角 (blend = 0) 上下界
  applyDrawCameraZoom(0);
  let topEdgeZ = null;
  if (clearanceBottomPx !== null) {
    const topHit = clientEventToTable(w * 0.5, clearanceBottomPx);
    if (topHit) topEdgeZ = topHit.z;
  }
  const botHit = clientEventToTable(w * 0.5, clearanceBotPx);
  const botEdgeZ = botHit ? botHit.z : null;
  physics.setFannedVerticalLimits(topEdgeZ, botEdgeZ);

  // 2. 量測推進特寫視角 (blend = 1) 的精確螢幕左右邊界與上下安全界
  applyDrawCameraZoom(1);
  const zoomRight = screenNdcToTable(1.0, 0);
  const zoomScreenHalfX = zoomRight ? Math.abs(zoomRight.x) : null;
  let zoomTopEdgeZ = null;
  if (clearanceBottomPx !== null) {
    const zTopHit = clientEventToTable(w * 0.5, clearanceBottomPx);
    if (zTopHit) zoomTopEdgeZ = zTopHit.z;
  }
  const zBotHit = clientEventToTable(w * 0.5, clearanceBotPx);
  const zoomBotEdgeZ = zBotHit ? zBotHit.z : null;
  physics.setZoomedDrawViewport({
    screenHalfX: zoomScreenHalfX,
    topEdgeZ: zoomTopEdgeZ,
    botEdgeZ: zoomBotEdgeZ
  });

  // 3. 還原當前鏡頭推進狀態
  applyDrawCameraZoom(savedBlend);
}

function updateCameraAndBounds() {
  const w = Math.max(1, container.clientWidth || window.innerWidth);
  const h = Math.max(1, container.clientHeight || window.innerHeight);
  const aspect = w / h;
  const savedBlend = drawCameraBlend;

  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const minWorldWidth = aspect < 0.82 ? 5.6 : aspect < 1.18 ? 6.8 : 8.4;
  const minWorldHeight = aspect < 0.82 ? 10.3 : aspect < 1.18 ? 9.6 : 9.0;

  const distForHeight = minWorldHeight / (2 * Math.tan(vFovRad / 2));
  const distForWidth = minWorldWidth / (2 * Math.tan(vFovRad / 2) * aspect);
  const camDist = Math.max(9.2, distForHeight, distForWidth);

  baseCamDist = camDist;
  baseCamAspect = aspect;
  applyDrawCameraZoom(0);

  // 量測全螢幕桌面範圍；寬螢幕電腦版限制桌布最大長寬比，避免 2:3 巴洛克四角金紋被橫向拉扁變形
  const fullRight = screenNdcToTable(1.0, 0);
  const fullTop = screenNdcToTable(0, 1.0);
  const fullBot = screenNdcToTable(0, -1.0);
  const rawFullW = fullRight ? Math.abs(fullRight.x) * 2.06 : 12;
  const fullH = fullTop && fullBot ? (Math.abs(fullTop.z) + Math.abs(fullBot.z)) * 1.04 : 14;
  const maxNaturalTableW = fullH * 1.06;
  const tableW = aspect > 0.88 ? Math.min(rawFullW, Math.max(10.6, maxNaturalTableW)) : rawFullW;
  tableEdgeFeatherUniform.value = rawFullW > tableW + 0.25 ? 0.055 : 0.0;
  tableMesh.scale.set(tableW, 1, fullH);

  // 量測避開上下 HUD 的安全可視桌面範圍，並在超寬螢幕收斂有效牌區於中央桌布內
  const rightHit = screenNdcToTable(0.94, 0);
  const topHit = screenNdcToTable(0, 0.76);
  const bottomHit = screenNdcToTable(0, -0.78);

  const rawVisibleHalfX = rightHit ? Math.abs(rightHit.x) : 2.8;
  const tableInnerHalfX = Math.max(2.6, tableW * 0.455);
  const visibleHalfX = Math.min(rawVisibleHalfX, tableInnerHalfX, 4.95);
  const visibleHalfZ =
    topHit && bottomHit
      ? Math.min(Math.abs(topHit.z), Math.abs(bottomHit.z))
      : 3.6;

  currentFullTopZ = fullTop ? Math.abs(fullTop.z) : 6.0;
  currentFullBotZ = fullBot ? Math.abs(fullBot.z) : 5.5;
  physics.setBounds(visibleHalfX, visibleHalfZ);
  updateFannedHudClearance();
  theater.setViewportBounds(visibleHalfX, visibleHalfZ, currentFullTopZ);

  const frameX = physics.bounds.halfX + CARD_WIDTH * 0.52;
  const frameZ = physics.bounds.halfZ + CARD_LENGTH * 0.52;
  borderLine.scale.set(frameX, 1, frameZ);

  applyDrawCameraZoom(savedBlend);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
}

window.addEventListener('resize', updateCameraAndBounds);
if (typeof ResizeObserver !== 'undefined') {
  const containerRo = new ResizeObserver(() => updateCameraAndBounds());
  containerRo.observe(container);
}
updateCameraAndBounds();

// ==================== 7. 索拉雅 2D 動畫問診、3D 牌桌與視覺解牌四階段控制 ====================
const canvasEl = renderer.domElement;
const btnSecondary = document.getElementById('btn-secondary');
const btnPrimary = document.getElementById('btn-primary');

// 索拉雅星光帳篷 DOM 元素
const sanctuaryScreen = document.getElementById('sanctuary-screen');
const sorayaStageCanvas = document.getElementById('soraya-stage-canvas');
const sorayaFxCanvas = document.getElementById('soraya-fx-canvas');
const sorayaStatusDot = document.getElementById('soraya-status-dot');
const consultPanel = document.getElementById('consult-panel');
const consultMessagesEl = document.getElementById('consult-messages');
const consultForm = document.getElementById('consult-form');
const consultInput = document.getElementById('consult-input');
const consultSendBtn = document.getElementById('consult-send-btn');
const consultReadyBar = document.getElementById('consult-ready-bar');
const btnOpenHistory = document.getElementById('btn-open-history');
const btnSkipConsult = document.getElementById('btn-skip-consult');
const btnSupplementConsult = document.getElementById('btn-supplement-consult');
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

const webtoonTheaterEl = document.getElementById('webtoon-reading-theater');
const webtoonAwakeningStageEl = document.getElementById('webtoon-awakening-stage');
const readingSpreadNameEl = document.getElementById('reading-spread-name');
const webtoonQuestionTextEl = document.getElementById('webtoon-question-text');
const webtoonOpeningBubbleEl = document.getElementById('webtoon-opening-bubble');
const webtoonThinkingWhisperEl = document.getElementById('webtoon-thinking-whisper');
const webtoonSwipeCueEl = document.getElementById('webtoon-swipe-cue');
const webtoonStripEl = document.getElementById('webtoon-strip');
const webtoonFollowupStreamEl = document.getElementById('webtoon-followup-stream');
const webtoonBottomDockEl = document.getElementById('webtoon-bottom-dock');
const readingFollowupWrapEl = document.getElementById('reading-followup-wrap');
const readingFollowupFormEl = document.getElementById('reading-followup-form');
const readingFollowupInputEl = document.getElementById('reading-followup-input');
const readingFollowupSendBtn = document.getElementById('reading-followup-send');
const readingFollowupDoneEl = document.getElementById('reading-followup-done');
const readingFooterEl = document.getElementById('reading-footer');
const btnDetailResult = document.getElementById('btn-detail-result');
const btnNewConsultation = document.getElementById('btn-new-consultation');

// 全畫面書頁形式「詳細結果」與「過往紀錄簿」共用單一展示層 DOM（內頁無縫切換不閃回桌面）
const detailBookModalEl = document.getElementById('detail-book-modal');
const detailBookScrollEl = document.getElementById('detail-book-scroll');
const detailBookBodyEl = document.getElementById('detail-book-body');
const detailBookFooterEl = document.getElementById('detail-book-footer');
const btnCopyDetailBook = document.getElementById('btn-copy-detail-book');
const btnCloseDetailBook = document.getElementById('btn-close-detail-book');
const stageBlackCurtainEl = document.getElementById('stage-black-curtain');

// 建立索拉雅 2.5D 四層景深油畫舞台動畫器（自動讀取當前啟用主題圖組）
const sorayaStage = new SorayaStage2D({
  stageEl: sanctuaryScreen,
  stageCanvas: sorayaStageCanvas,
  fxCanvas: sorayaFxCanvas,
  characterAssets: activeTheme.character
});
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', () => sorayaStage.resize());
}

// ==================== 七階段統一狀態機控制器 (1_LOADING .. 7_FULL_READING) ====================
const flow = new TarotFlowController((nextStage) => {
  sound.setStageMix(nextStage, {
    thinking: document.body.classList.contains('soraya-contemplating')
  });
});

const MAX_FOLLOWUP_TURNS = 2;
const READING_HISTORY_STORAGE_KEY = 'SORAYA_READING_HISTORY_V1';
const MAX_HISTORY_ENTRIES = 20;

let currentSpread = null;
let activeQuestionText = '';
let activeDrawBrief = null;
let chatHistory = [];
let isConsultBusy = false;
let isSupplementingConsult = false;
let typewriterTimer = null;
let readingStreamTimer = null;
let isReadingStreamComplete = false;
let hasAutoOpenedReading = false;
let userTouchedReadingBox = false;
let latestReadingSections = [];
let latestReadingResult = null;
let currentFollowUps = [];
let isFollowUpBusy = false;
let activeHistoryEntryId = null;
let viewingHistoryRecord = null;
let detailBookViewMode = 'live-detail'; // 'live-detail' | 'history-list' | 'history-detail'
let detailBookCloseTimer = null;
let prefetchedReadingPromise = null;
let prefetchedReadingRunId = -1;

function loadReadingHistory() {
  try {
    const raw = window.localStorage?.getItem(READING_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReadingHistory(entries) {
  try {
    const trimmed = Array.isArray(entries) ? entries.slice(0, MAX_HISTORY_ENTRIES) : [];
    window.localStorage?.setItem(READING_HISTORY_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore private browsing quota errors
  }
}

function syncHistoryButtonBadge() {
  if (!btnOpenHistory) return;
  const count = loadReadingHistory().length;
  btnOpenHistory.textContent = count > 0 ? `過往紀錄 (${count})` : '過往紀錄';
}

function formatHistoryTimestamp(isoStr) {
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${mm}/${dd} ${hh}:${mi}`;
  } catch {
    return '';
  }
}

function recordCompletedReadingToHistory() {
  if (!theater.drawnItems || theater.drawnItems.length === 0) return null;
  if (!latestReadingResult && (!latestReadingSections || latestReadingSections.length === 0)) {
    return null;
  }

  const entryId = `hist_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const entry = {
    id: entryId,
    createdAt: new Date().toISOString(),
    spreadId: currentSpread?.id || '',
    spreadName: currentSpread?.name || '牌陣解讀',
    question: activeQuestionText || '',
    drawnCards: theater.drawnItems.map((item, idx) => ({
      slotIndex: idx,
      slotLabel: item.slot.label,
      slotHint: item.slot.hint,
      cardId: item.deckCard.id,
      cardEnName: item.deckCard.enName,
      cardZhName: item.deckCard.zhName,
      imageUrl: item.deckCard.imageUrl,
      isReversed: Boolean(item.isReversed),
      isCrossed: Boolean(item.isCrossed)
    })),
    readingResult: latestReadingResult || null,
    sections: latestReadingSections || [],
    followUps: []
  };

  const history = loadReadingHistory();
  history.unshift(entry);
  saveReadingHistory(history);
  syncHistoryButtonBadge();
  return entryId;
}

function updateHistoryEntryFollowUps(entryId, followUps) {
  if (!entryId) return;
  const history = loadReadingHistory();
  const idx = history.findIndex((item) => item.id === entryId);
  if (idx === -1) return;
  history[idx].followUps = followUps.map((f) => ({
    question: f.question,
    answer: f.answer
  }));
  saveReadingHistory(history);
}

function deleteHistoryEntry(entryId) {
  const history = loadReadingHistory().filter((item) => item.id !== entryId);
  saveReadingHistory(history);
  syncHistoryButtonBadge();
}

function clearPrefetchedReading() {
  prefetchedReadingPromise = null;
  prefetchedReadingRunId = -1;
}

let webtoonImagesPreloaded = false;
function preloadWebtoonImagesOnce() {
  if (webtoonImagesPreloaded) return;
  webtoonImagesPreloaded = true;
  for (const url of getActiveWebtoonImageUrls()) {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  }
}

/**
 * 抽齊最後一張並進入翻牌展示時即在背景預先呼叫解牌 API 與預載條漫分鏡圖，大幅縮短階段 7 等待時間
 */
function startPrefetchReadingForCurrentRun() {
  preloadWebtoonImagesOnce();
  if (!currentSpread || !theater.drawnItems || theater.drawnItems.length === 0) {
    return null;
  }
  if (prefetchedReadingPromise && prefetchedReadingRunId === flow.runId) {
    return prefetchedReadingPromise;
  }
  const runId = flow.runId;
  prefetchedReadingRunId = runId;
  const promise = sorayaReadSpread({
    drawBrief: activeDrawBrief,
    crystallizedQuestion: activeQuestionText,
    spread: currentSpread,
    drawnItems: theater.drawnItems.slice(),
    chatHistory: chatHistory.slice()
  });
  // 防止背景預取尚未進入階段 7 前因網路閃斷出現未捕捉 rejection；若預取失敗則自動清空快取，讓進入階段 7 時自動重試
  promise.catch(() => {
    if (prefetchedReadingPromise === promise) {
      prefetchedReadingPromise = null;
    }
  });
  prefetchedReadingPromise = promise;
  return promise;
}

if (webtoonTheaterEl) {
  webtoonTheaterEl.addEventListener(
    'scroll',
    () => {
      if (webtoonSwipeCueEl) {
        webtoonSwipeCueEl.classList.toggle('scrolled-away', webtoonTheaterEl.scrollTop > 36);
      }
    },
    { passive: true }
  );
}

function waitActiveRun(runId, ms) {
  return new Promise((resolve) => {
    flow.setTimeout(() => {
      resolve(flow.isActiveRun(runId));
    }, ms);
  });
}

function resetBlackCurtain() {
  document.body.classList.remove('stage7-black-seed');
  if (stageBlackCurtainEl) {
    stageBlackCurtainEl.classList.remove('active', 'instant-release');
  }
}

let deckDismissProgress = 0; // 0 = 正常顯示牌海, 0..1 = 抽齊後剩餘牌組由下往上依序柔順落下
let deckDismissElapsed = 0;
let deckDismissMaxDuration = 1.6;
// 'NONE' | 'WAIT_CARD_EXIT' | 'DISMISS_DECK' | 'PRE_REVEAL_PAUSE'
let postDrawStage = 'NONE';
let postDrawTimer = 0;
let deckScatterOutSpecs = new Array(MAX_CARDS).fill(null);

/**
 * 初始化剩餘可見未抽卡牌「由中央往兩翼依序柔順落下」的各牌軌跡參數：
 * - 針對 3D 弧形命運轉盤上可見的牌（c.renderScale > 0.015）啟動柔順滑落，隱藏於弧外之牌不額外拖延時間
 * - 零初速平滑起步，帶羽毛般的輕微水平飄移與微轉，從容滑出畫面下緣 (+Z)
 */
function prepareDeckScatterDown() {
  sound.playDeckDismiss();
  const n = physics.activeCount;
  const maxAbsX = Math.max(1.5, physics.visibleHalfX || physics.bounds.halfX || 3.0);
  const baseExitZ = currentFullBotZ + CARD_LENGTH * 2.15 + 1.35;
  let maxEndTime = 0.72;

  for (let i = 0; i < MAX_CARDS; i++) {
    const c = physics.cards[i];
    const cScale = c.renderScale ?? 1.0;
    const cAlpha = c.cardAlpha ?? 1.0;
    if (i >= n || c.isDrawn || cScale <= 0.015 || cAlpha <= 0.01) {
      deckScatterOutSpecs[i] = null;
      continue;
    }

    // 由弧心往左右兩翼展開輕柔波紋延遲 (0 ~ 0.26s)，保留金字塔高低層次不穿插
    const radialRatio = Math.min(1, Math.abs(c.x) / maxAbsX);
    const delay = radialRatio * 0.22 + Math.random() * 0.035;

    const dz = Math.max(3.8, baseExitZ - c.z) + Math.random() * 0.55;
    const duration = 0.72 + Math.max(0, dz - 3.8) * 0.045 + Math.random() * 0.04;

    const dx = c.x * 0.14 + (Math.random() - 0.5) * 0.34;
    const swayAmp = (Math.random() - 0.5) * 0.12;
    const spinYaw = c.x * 0.035 + (Math.random() - 0.5) * 0.20;

    deckScatterOutSpecs[i] = {
      delay,
      duration,
      dx,
      dz,
      swayAmp,
      spinYaw
    };

    if (delay + duration > maxEndTime) {
      maxEndTime = delay + duration;
    }
  }

  deckDismissElapsed = 0;
  deckDismissMaxDuration = maxEndTime;
}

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
    meditationMainTextEl.textContent = '輕按牌組，在心中默念三次你想問的事';
  }
  if (meditationSubTextEl) {
    meditationSubTextEl.textContent = questionText
      ? `「${questionText}」`
      : '靜下心來，想著此刻最想尋求指引的事';
  }
  if (meditationBottomHintEl) {
    meditationBottomHintEl.textContent = '長按牌背注入心念，默念完鬆開手指即可';
  }
  if (meditationAuraCtx && meditationAuraCanvas) {
    meditationAuraCtx.clearRect(0, 0, meditationAuraCanvas.width, meditationAuraCanvas.height);
  }
  meditationHaloMesh.visible = true;
  meditationHaloMat.opacity = 0.05;
}

function stopMeditationRitual() {
  sound.setMeditationHold(false);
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

function setSorayaUiState(mode, dimBackground = false) {
  sorayaStage.setState(mode);
  const shouldDim = Boolean(mode === 'THINKING' && dimBackground);
  document.body.classList.toggle('soraya-contemplating', shouldDim);
  sound.setStageMix(flow.stage, { thinking: shouldDim });

  if (flow.stage !== FLOW_STAGES.FULL_READING) {
    if (shouldDim) {
      sorayaStage.setStageLighting({ charLit: 0.95, bgLit: 0.44 });
    } else {
      sorayaStage.setStageLighting({ charLit: 1.0, bgLit: 1.0 });
    }
  }

  if (mode === 'THINKING') {
    sorayaStatusDot.classList.add('thinking');
  } else {
    sorayaStatusDot.classList.remove('thinking');
  }
}

function appendUserBubble(text) {
  const el = document.createElement('div');
  el.className = 'chat-bubble user';
  el.textContent = text;
  consultMessagesEl.appendChild(el);
  scrollChatToBottom();
}

function showThinkingHint(containerEl, scrollFn) {
  if (!containerEl) return null;
  const el = document.createElement('div');
  el.className = 'soraya-thinking-hint';
  el.textContent = '思考中…';
  containerEl.appendChild(el);
  if (typeof scrollFn === 'function') scrollFn();
  return el;
}

async function fadeOutAndRemoveThinkingHint(el, runId) {
  if (!el || !el.parentNode) return true;
  el.classList.add('fade-out');
  const ok = await waitActiveRun(runId, 340);
  if (el.parentNode) {
    el.parentNode.removeChild(el);
  }
  return ok;
}

/**
 * 量測文字在實際容器寬度下的視覺斷行結果（依雙換行區分段落，確保逐行顯影時字詞不跳行）
 */
function measureParagraphVisualLines(containerEl, fullText, { lockBubbleWidth = false } = {}) {
  const rawParagraphs = String(fullText || '')
    .replace(/\\r\\n|\\n|\\r/g, '\n')
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (rawParagraphs.length === 0) return [];

  const probe = document.createElement('div');
  probe.style.cssText =
    'visibility:hidden;pointer-events:none;white-space:pre-wrap;word-break:break-word;padding-right:6px;';
  containerEl.appendChild(probe);

  // 若為自適應寬度對話氣泡，先以全文撐出自然氣泡寬度並鎖定，避免逐行加入時氣泡忽窄忽寬
  if (lockBubbleWidth) {
    probe.textContent = rawParagraphs.join('\n');
    const measuredW = Math.ceil(containerEl.getBoundingClientRect().width);
    if (measuredW > 24) {
      containerEl.style.width = `${measuredW}px`;
    }
  }

  const resultParagraphs = [];

  for (const para of rawParagraphs) {
    const hardLines = para.split('\n');
    const visualLines = [];

    for (const hardLine of hardLines) {
      if (!hardLine) continue;
      probe.textContent = hardLine;
      const textNode = probe.firstChild;
      if (!textNode) continue;

      const chars = Array.from(hardLine);
      const probeRect = probe.getBoundingClientRect();
      if (probeRect.width <= 4) {
        // 視窗極端隱藏時的保底切行
        for (let k = 0; k < chars.length; k += 20) {
          visualLines.push(chars.slice(k, k + 20).join(''));
        }
        continue;
      }

      const range = document.createRange();
      let cu = 0;
      let curLine = '';
      let lineTop = null;

      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const nextCu = cu + ch.length;
        range.setStart(textNode, cu);
        range.setEnd(textNode, nextCu);
        const rects = range.getClientRects();
        const rect = rects.length > 0 ? rects[rects.length - 1] : null;
        cu = nextCu;

        if (rect && rect.height > 0) {
          if (lineTop === null) {
            lineTop = rect.top;
            curLine = ch;
          } else if (rect.top - lineTop > 5) {
            if (curLine) visualLines.push(curLine);
            lineTop = rect.top;
            curLine = ch;
          } else {
            curLine += ch;
          }
        } else {
          curLine += ch;
        }
      }
      if (curLine) visualLines.push(curLine);
    }

    if (visualLines.length > 0) {
      resultParagraphs.push(visualLines);
    }
  }

  if (probe.parentNode) {
    probe.parentNode.removeChild(probe);
  }
  return resultParagraphs;
}

/**
 * 將文字在容器內「一行一行由左而右柔和 Fade In」，且每段結束後停頓 0.5 秒再繼續下一段
 */
function revealParagraphsLineByLine(
  containerEl,
  fullText,
  {
    lockBubbleWidth = false,
    baseLineMs = 220,
    msPerChar = 20,
    minLineMs = 420,
    maxLineMs = 780,
    overlapRatio = 0.84,
    paraPauseMs = 500,
    shouldContinue = () => true,
    onLineReveal = null
  } = {}
) {
  return new Promise((resolve) => {
    const paragraphs = measureParagraphVisualLines(containerEl, fullText, { lockBubbleWidth });
    if (paragraphs.length === 0) {
      resolve(true);
      return;
    }

    const schedule = [];
    let cursorMs = 0;

    for (let p = 0; p < paragraphs.length; p++) {
      if (p > 0) {
        schedule.push({ isGap: true, startMs: cursorMs, durMs: 0, spawned: false, done: false });
      }
      const lines = paragraphs[p];
      for (let j = 0; j < lines.length; j++) {
        const lineText = lines[j];
        const charLen = Array.from(lineText).length;
        const durMs = Math.max(minLineMs, Math.min(maxLineMs, baseLineMs + charLen * msPerChar));
        schedule.push({
          isGap: false,
          text: lineText,
          startMs: cursorMs,
          durMs,
          el: null,
          spawned: false,
          done: false
        });

        if (j < lines.length - 1) {
          cursorMs += durMs * overlapRatio;
        } else {
          // 該段最後一行完整浮現後，若有下一段則停頓 0.5 秒 (500ms) 再繼續
          cursorMs += durMs + (p < paragraphs.length - 1 ? paraPauseMs : 0);
        }
      }
    }

    const t0 = performance.now();

    function tick(now) {
      if (!shouldContinue()) {
        resolve(false);
        return;
      }

      const elapsed = now - t0;
      let allDone = true;
      let spawnedNewLine = false;
      let hasRevealingText = false;

      for (let k = 0; k < schedule.length; k++) {
        const item = schedule[k];
        if (item.done) continue;

        if (elapsed < item.startMs) {
          allDone = false;
          continue;
        }

        if (!item.spawned) {
          item.spawned = true;
          if (item.isGap) {
            const gapEl = document.createElement('div');
            gapEl.className = 'soraya-para-gap';
            containerEl.appendChild(gapEl);
            item.done = true;
            spawnedNewLine = true;
            continue;
          }
          const span = document.createElement('span');
          span.className = 'soraya-reveal-line';
          span.textContent = item.text;
          containerEl.appendChild(span);
          item.el = span;
          spawnedNewLine = true;
        }

        const u = Math.min(1, (elapsed - item.startMs) / Math.max(1, item.durMs));
        if (!item.isGap && u > 0.02 && u < 0.96) {
          hasRevealingText = true;
        }
        // 溫柔流暢的由左而右推進曲線
        const ease = 0.35 * Math.sin(u * Math.PI * 0.5) + 0.65 * (0.5 - 0.5 * Math.cos(u * Math.PI));
        const posStr = `${((1 - ease) * 100).toFixed(2)}% 0%`;
        const fadeInLead = u < 0.14 ? (u / 0.14).toFixed(3) : '1';

        if (item.el) {
          item.el.style.opacity = fadeInLead;
          item.el.style.webkitMaskPosition = posStr;
          item.el.style.maskPosition = posStr;
        }

        if (u >= 1) {
          item.done = true;
          if (item.el) {
            item.el.classList.add('done');
            item.el.style.webkitMaskPosition = '';
            item.el.style.maskPosition = '';
          }
        } else {
          allDone = false;
        }
      }

      if (hasRevealingText) {
        sound.playTypewriterTick();
      }

      if (spawnedNewLine && typeof onLineReveal === 'function') {
        onLineReveal();
      }

      if (allDone) {
        if (typeof onLineReveal === 'function') onLineReveal();
        resolve(true);
      } else {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  });
}

let consultBubbleSeq = 0;

function typewriteAssistantBubble(fullText, onDone) {
  const mySeq = ++consultBubbleSeq;
  const runId = flow.runId;

  const el = document.createElement('div');
  el.className = 'chat-bubble assistant';
  consultMessagesEl.appendChild(el);
  scrollChatToBottom();

  setSorayaUiState('SPEAKING', false);

  revealParagraphsLineByLine(el, fullText, {
    lockBubbleWidth: true,
    baseLineMs: 230,
    msPerChar: 20,
    minLineMs: 430,
    maxLineMs: 800,
    overlapRatio: 0.84,
    paraPauseMs: 500,
    shouldContinue: () => mySeq === consultBubbleSeq && flow.isActiveRun(runId),
    onLineReveal: scrollChatToBottom
  }).then((finished) => {
    if (!finished) return;
    setSorayaUiState('IDLE', false);
    if (typeof onDone === 'function') onDone();
  });
}

/**
 * 準備「階段 2：釐清問題」介面狀態（初始 Loading 預載時 keepLoadingStage=true 先於幕後就緒）
 */
function enterStage2Clarify({ playGreeting = true, keepLoadingStage = false } = {}) {
  flow.nextRun();
  typewriterTimer = null;
  readingStreamTimer = null;
  resetBlackCurtain();
  stopMeditationRitual();
  forceCloseDetailBookModal();

  activeQuestionText = '';
  activeDrawBrief = null;
  isReadingStreamComplete = false;
  hasAutoOpenedReading = false;
  clearPrefetchedReading();
  latestReadingSections = [];
  latestReadingResult = null;
  currentFollowUps = [];
  isFollowUpBusy = false;
  activeHistoryEntryId = null;
  viewingHistoryRecord = null;
  chatHistory = [];
  isConsultBusy = false;
  isSupplementingConsult = false;

  vignetteEl.classList.remove('active');
  consultPanel.classList.remove('hidden');
  resetWebtoonTheater();
  if (readingFollowupWrapEl) readingFollowupWrapEl.classList.add('hidden');
  consultForm.classList.remove('hidden');
  consultReadyBar.classList.add('hidden');
  consultInput.value = '';
  consultInput.placeholder = '說說你心裡想問的事…';
  consultInput.disabled = false;
  consultSendBtn.disabled = false;
  consultMessagesEl.innerHTML = '';
  syncHistoryButtonBadge();

  if (keepLoadingStage) {
    consultPanel.classList.add('intro-hidden');
    setSorayaUiState('THINKING', false);
    sorayaStage.prepareDarkClosedEyes();
  } else {
    consultPanel.classList.remove('intro-hidden');
    setSorayaUiState('IDLE', false);
    sorayaStage.setStageLighting({ charLit: 1.0, bgLit: 1.0, immediate: true });
  }
  sorayaStage.setActive(true);

  if (keepLoadingStage) {
    flow.transitionTo(FLOW_STAGES.LOADING);
  } else {
    flow.transitionTo(FLOW_STAGES.CLARIFY);
  }

  flow.setTimeout(() => sorayaStage.resize(), 30);

  if (playGreeting && !keepLoadingStage) {
    startSorayaOpeningGreeting();
  }
}

/**
 * 問診定題完成後，於對話串尾端浮現「索拉雅為你選定的牌陣與核心提問」鑲金摘要箋，
 * 讓使用者清楚看見 AI 歸納的核心問題與選用牌陣，再點擊下方「✦ 開始洗牌」進入牌桌
 */
function appendChosenSpreadSummaryCard(spread, drawBrief) {
  if (!consultMessagesEl || !spread) return;
  const existing = consultMessagesEl.querySelector('.consult-chosen-spread');
  if (existing) existing.remove();

  const card = document.createElement('div');
  card.className = 'consult-chosen-spread';

  const coreQ = (drawBrief?.coreQuestion || activeQuestionText || '').trim();
  const reason = (drawBrief?.spreadReason || spread.desc || '').trim();

  card.innerHTML = `
    <div class="ccs-eyebrow">✦ 索拉雅歸納的占卜問題（請確認）</div>
    ${coreQ ? `<div class="ccs-question">「${escapeHtml(coreQ)}」</div>` : ''}
    <div class="ccs-top">
      <span class="ccs-name">選用牌陣：${escapeHtml(spread.name)}</span>
      <span class="ccs-count">共 ${spread.slots.length} 張</span>
    </div>
    ${reason ? `<div class="ccs-reason">${escapeHtml(reason)}</div>` : ''}
  `;

  consultMessagesEl.appendChild(card);
  scrollChatToBottom();
}

/**
 * 僅在 Debug 離線測試模式 (?debug=1) 啟用：在索拉雅說完開場提問後附帶 10 大牌陣快速測試選單
 */
function appendDebugSpreadSelectorList() {
  if (!IS_DEBUG_MODE || !consultMessagesEl || flow.stage !== FLOW_STAGES.CLARIFY) return;
  const existing = consultMessagesEl.querySelector('.spread-quick-picker');
  if (existing) existing.remove();

  const wrap = document.createElement('div');
  wrap.className = 'spread-quick-picker';

  const header = document.createElement('div');
  header.className = 'spread-quick-header';
  header.textContent = '✦ DEBUG 離線測試：可直接點選任一牌陣測流程（亦可輸入文字測離線問診）';
  wrap.appendChild(header);

  const list = document.createElement('div');
  list.className = 'spread-quick-list';

  for (const spread of TAROT_SPREADS) {
    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = 'spread-quick-item';
    const descText =
      spread.id === 'single_guidance_1'
        ? '抽取今日整體運勢與當下最需要注意的事'
        : spread.desc;

    itemBtn.innerHTML = `
      <span class="sq-top">
        <span class="sq-name">${escapeHtml(spread.name)}</span>
        <span class="sq-count">${spread.slots.length} 張</span>
      </span>
      <span class="sq-desc">${escapeHtml(descText)}</span>
    `;

    itemBtn.addEventListener('click', () => {
      if (flow.stage !== FLOW_STAGES.CLARIFY || isConsultBusy) return;
      sound.playUiClick('gold');
      consultInput.blur();
      const userDraft =
        consultInput.value.trim() ||
        chatHistory
          .filter((m) => m.role === 'user')
          .map((m) => m.text)
          .join('，');
      const brief = buildQuickSpreadDrawBrief(spread.id, userDraft);
      enterStage3Meditate(spread, brief);
    });

    list.appendChild(itemBtn);
  }

  wrap.appendChild(list);
  consultMessagesEl.appendChild(wrap);
  consultMessagesEl.scrollTop = 0;
}

function startSorayaOpeningGreeting() {
  if (chatHistory.length > 0 || flow.stage !== FLOW_STAGES.CLARIFY) return;
  const greeting =
    '歡迎來到星光帳篷，我是索拉雅。先坐下來深呼吸一下吧——今天是什麼事牽動著你，想來聽聽牌怎麼說呢？';
  chatHistory.push({ role: 'assistant', text: greeting });
  typewriteAssistantBubble(greeting, () => {
    if (IS_DEBUG_MODE) {
      appendDebugSpreadSelectorList();
    } else if (
      flow.stage === FLOW_STAGES.CLARIFY &&
      !isConsultBusy &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches
    ) {
      consultInput.focus();
    }
  });
}

consultForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (flow.stage !== FLOW_STAGES.CLARIFY || isConsultBusy) return;
  const text = consultInput.value.trim();
  if (!text) return;
  sound.playUiClick('gold');

  const runId = flow.runId;
  const wasSupplementing = isSupplementingConsult;
  isSupplementingConsult = false;
  isConsultBusy = true;
  consultInput.value = '';
  consultInput.placeholder = '說說你心裡想問的事…';
  consultInput.disabled = true;
  consultSendBtn.disabled = true;

  if (wasSupplementing && consultMessagesEl) {
    const oldCard = consultMessagesEl.querySelector('.consult-chosen-spread');
    if (oldCard) oldCard.remove();
  }

  chatHistory.push({ role: 'user', text });
  appendUserBubble(text);

  // 索拉雅閉眼沉思並微暗周圍燭影，同時於對話框內浮現淡淡緩慢閃爍的「思考中…」
  setSorayaUiState('THINKING', true);
  const thinkingHintEl = showThinkingHint(consultMessagesEl, scrollChatToBottom);

  const res = await sorayaConsult(chatHistory, { isRevising: wasSupplementing });
  if (!flow.isActiveRun(runId) || flow.stage !== FLOW_STAGES.CLARIFY) {
    if (thinkingHintEl?.parentNode) thinkingHintEl.parentNode.removeChild(thinkingHintEl);
    return;
  }

  // 結果回來後先柔和淡出「思考中…」，再開始逐行印出索拉雅的回覆
  const fadeOk = await fadeOutAndRemoveThinkingHint(thinkingHintEl, runId);
  if (!fadeOk || !flow.isActiveRun(runId) || flow.stage !== FLOW_STAGES.CLARIFY) return;

  chatHistory.push({ role: 'assistant', text: res.reply });

  if (res.status === 'ready') {
    const matchedSpread =
      TAROT_SPREADS.find((s) => s.id === res.recommendedSpreadId) || TAROT_SPREADS[0];
    currentSpread = matchedSpread;
    activeDrawBrief =
      res.drawBrief || buildQuickSpreadDrawBrief(matchedSpread.id, res.crystallizedQuestion || text);
    activeQuestionText = activeDrawBrief.coreQuestion || res.crystallizedQuestion || text;

    typewriteAssistantBubble(res.reply, () => {
      if (!flow.isActiveRun(runId)) return;
      isConsultBusy = false;
      appendChosenSpreadSummaryCard(matchedSpread, activeDrawBrief);
      consultForm.classList.add('hidden');
      consultReadyBar.classList.remove('hidden');
      scrollChatToBottom();
    });
  } else {
    typewriteAssistantBubble(res.reply, () => {
      if (!flow.isActiveRun(runId)) return;
      isConsultBusy = false;
      consultInput.disabled = false;
      consultSendBtn.disabled = false;
      consultInput.focus();
    });
  }
});

if (btnSupplementConsult) {
  btnSupplementConsult.addEventListener('click', () => {
    if (flow.stage !== FLOW_STAGES.CLARIFY || isConsultBusy) return;
    sound.playUiClick('soft');
    isSupplementingConsult = true;
    consultReadyBar.classList.add('hidden');
    consultForm.classList.remove('hidden');
    consultInput.disabled = false;
    consultSendBtn.disabled = false;
    consultInput.placeholder = '哪裡不太對，或想怎麼調整問題方向？跟我說說…';
    consultInput.focus();
    scrollChatToBottom();
  });
}

btnEnterTable.addEventListener('click', () => {
  if (flow.stage !== FLOW_STAGES.CLARIFY) return;
  sound.playUiClick('gold');
  consultInput.blur();
  const spread = currentSpread || TAROT_SPREADS[0];
  const brief = activeDrawBrief || buildQuickSpreadDrawBrief(spread.id, activeQuestionText);
  enterStage3Meditate(spread, brief);
});

btnSkipConsult.addEventListener('click', () => {
  if (flow.stage !== FLOW_STAGES.CLARIFY) return;
  sound.playUiClick('gold');
  consultInput.blur();
  // 每日運勢：固定採用「單張指引牌陣 (single_guidance_1)」，跳過冥想儀式直接預洗牌並展開進入抽牌
  const dailyBrief = buildDailyGuidanceDrawBrief();
  const singleSpread =
    TAROT_SPREADS.find((s) => s.id === 'single_guidance_1') || TAROT_SPREADS[0];
  enterStage3Meditate(singleSpread, dailyBrief, { skipToDraw: true });
});

function forceCloseDetailBookModal() {
  viewingHistoryRecord = null;
  detailBookViewMode = 'live-detail';
  if (detailBookCloseTimer) {
    clearTimeout(detailBookCloseTimer);
    detailBookCloseTimer = null;
  }
  if (detailBookModalEl) {
    detailBookModalEl.classList.remove('active');
    detailBookModalEl.classList.add('hidden');
  }
}

function resetDetailBookScrollToTop() {
  if (!detailBookScrollEl) return;
  detailBookScrollEl.scrollTop = 0;
  if (typeof detailBookScrollEl.scrollTo === 'function') {
    try {
      detailBookScrollEl.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      detailBookScrollEl.scrollTop = 0;
    }
  }
  requestAnimationFrame(() => {
    if (detailBookScrollEl) detailBookScrollEl.scrollTop = 0;
  });
}

function ensureDetailBookVisible() {
  if (!detailBookModalEl) return;
  if (detailBookCloseTimer) {
    clearTimeout(detailBookCloseTimer);
    detailBookCloseTimer = null;
  }
  const wasHidden = detailBookModalEl.classList.contains('hidden');
  sound.playBookToggle(true);
  detailBookModalEl.classList.remove('hidden');
  // 先觸發同步排版，確保脫離 display:none 後立即歸零 scrollTop 100% 生效
  void detailBookModalEl.offsetHeight;
  resetDetailBookScrollToTop();
  if (wasHidden) {
    requestAnimationFrame(() => {
      detailBookModalEl.classList.add('active');
      resetDetailBookScrollToTop();
    });
  } else {
    detailBookModalEl.classList.add('active');
  }
}

function renderHistoryBookList() {
  if (!detailBookBodyEl) return;
  const entries = loadReadingHistory();

  let listHtml = '';
  if (entries.length === 0) {
    listHtml = `
      <div class="history-empty-state">
        目前還沒有保存的占卜紀錄。<br />
        每次完成牌陣解讀後，系統會自動幫你留存在這本紀錄簿裡（最多保留最近 ${MAX_HISTORY_ENTRIES} 筆）。
      </div>
    `;
  } else {
    listHtml = `
      <div class="history-list">
        ${entries
          .map((entry) => {
            const dateStr = formatHistoryTimestamp(entry.createdAt);
            const cardCount = Array.isArray(entry.drawnCards) ? entry.drawnCards.length : 0;
            const cardNamesStr = (entry.drawnCards || [])
              .map((c) => {
                const o = c.isCrossed ? '橫置' : c.isReversed ? '逆' : '正';
                return `${c.cardZhName}(${o})`;
              })
              .join(' · ');
            const previewAnswer =
              entry.readingResult?.directAnswer ||
              entry.sections?.[0]?.body ||
              '點擊查看完整牌陣解說';
            const followUpTag =
              Array.isArray(entry.followUps) && entry.followUps.length > 0
                ? ` · 含 ${entry.followUps.length} 則追問`
                : '';

            return `
              <article class="history-item-card" data-history-id="${escapeHtml(entry.id)}">
                <div class="history-item-top">
                  <div class="history-item-badges">
                    <span class="history-date-label">${escapeHtml(dateStr)}</span>
                    <span class="history-spread-pill">${escapeHtml(entry.spreadName || '牌陣解讀')} · ${cardCount} 張${escapeHtml(followUpTag)}</span>
                  </div>
                  <button type="button" class="history-delete-btn" data-delete-history-id="${escapeHtml(entry.id)}">刪除</button>
                </div>
                ${
                  entry.question
                    ? `<div class="history-item-question">「${escapeHtml(entry.question)}」</div>`
                    : ''
                }
                ${
                  cardNamesStr
                    ? `<div class="history-item-cards">${escapeHtml(cardNamesStr)}</div>`
                    : ''
                }
                <div class="history-item-answer">${escapeHtml(previewAnswer)}</div>
                <div class="history-item-cta">查看完整解牌與複製文字 ➔</div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }

  detailBookBodyEl.innerHTML = `
    <header class="book-header">
      <div class="book-eyebrow">✦ 星光占卜日記</div>
      <h2 class="book-title">過往占卜紀錄</h2>
    </header>
    ${listHtml}
    <div class="book-end-ornament">— ✦ —</div>
  `;

  detailBookBodyEl.querySelectorAll('[data-delete-history-id]').forEach((delBtn) => {
    delBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const targetId = delBtn.getAttribute('data-delete-history-id');
      if (!targetId) return;
      deleteHistoryEntry(targetId);
      renderHistoryBookList();
    });
  });

  detailBookBodyEl.querySelectorAll('[data-history-id]').forEach((cardEl) => {
    cardEl.addEventListener('click', () => {
      const targetId = cardEl.getAttribute('data-history-id');
      const found = loadReadingHistory().find((item) => item.id === targetId);
      if (!found) return;
      openDetailBookModal(found);
    });
  });
}

function openHistoryBookModal() {
  if (!detailBookModalEl || !detailBookBodyEl) return;
  viewingHistoryRecord = null;
  detailBookViewMode = 'history-list';
  renderHistoryBookList();

  if (btnCopyDetailBook) {
    btnCopyDetailBook.classList.add('hidden');
    btnCopyDetailBook.classList.remove('copied');
  }
  if (detailBookFooterEl) {
    detailBookFooterEl.classList.add('single-footer');
  }
  if (btnCloseDetailBook) {
    btnCloseDetailBook.textContent = '關閉';
  }

  ensureDetailBookVisible();
}

if (btnOpenHistory) {
  btnOpenHistory.addEventListener('click', () => {
    openHistoryBookModal();
  });
}

/**
 * 開啟全畫面書頁形式「詳細結果」（支援當前占卜結果與 `localStorage` 過往歷史紀錄）：
 * 包含核心解答、發展走向、具體建議、延伸追問紀錄與逐張牌圖解說
 */
function openDetailBookModal(historyRecord = null) {
  if (!detailBookModalEl || !detailBookBodyEl) return;

  viewingHistoryRecord = historyRecord || null;
  detailBookViewMode = historyRecord ? 'history-detail' : 'live-detail';

  const spreadTitle = historyRecord
    ? historyRecord.spreadName || '牌陣解讀'
    : currentSpread
      ? currentSpread.name
      : '牌陣解讀';
  const qText = historyRecord ? historyRecord.question || '' : activeQuestionText || '';
  const rr = historyRecord ? historyRecord.readingResult : latestReadingResult;
  const fallbackSecs = historyRecord ? historyRecord.sections || [] : latestReadingSections || [];
  const followUpsList = historyRecord
    ? historyRecord.followUps || []
    : currentFollowUps || [];
  const cardItems = historyRecord
    ? (historyRecord.drawnCards || []).map((hc) => ({
        isReversed: Boolean(hc.isReversed),
        isCrossed: Boolean(hc.isCrossed),
        slot: { label: hc.slotLabel || '', hint: hc.slotHint || '' },
        deckCard: {
          id: hc.cardId || '',
          enName: hc.cardEnName || '',
          zhName: hc.cardZhName || '',
          imageUrl: hc.imageUrl || `./assets/cards/${hc.cardId}.jpg`
        }
      }))
    : theater.drawnItems || [];

  const dateEyebrowHtml =
    historyRecord && historyRecord.createdAt
      ? `<div class="book-eyebrow">✦ 占卜時間 · ${escapeHtml(formatHistoryTimestamp(historyRecord.createdAt))}</div>`
      : '';
  const questionHtml = qText
    ? `<div class="book-question">「${escapeHtml(qText)}」</div>`
    : '';

  const followUpsHtml =
    followUpsList.length > 0
      ? `
        <section class="book-reading-block">
          <h3>✦ 牌陣延伸追問</h3>
          ${followUpsList
            .map(
              (fu, fIdx) => `
                <div class="book-concern-qa">
                  <div class="book-concern-q">追問 ${fIdx + 1}：${escapeHtml(fu.question)}</div>
                  <p>${escapeHtml(fu.answer)}</p>
                </div>
              `
            )
            .join('')}
        </section>
      `
      : '';

  let mainSectionsHtml = '';
  if (rr && typeof rr.directAnswer === 'string') {
    const actionStepsHtml = (rr.actionSteps || [])
      .map(
        (step, idx) => `
          <div class="book-action-item">
            <div class="book-action-title">${idx + 1}. ${escapeHtml(step.title)}</div>
            <p class="book-action-detail">${escapeHtml(step.detail)}</p>
          </div>
        `
      )
      .join('');

    const concernBlocks =
      rr.concernAnswers && rr.concernAnswers.length > 0
        ? `
          <section class="book-reading-block">
            <h3>✦ 重點疑問解答</h3>
            ${rr.concernAnswers
              .map(
                (crItem) => `
                  <div class="book-concern-qa">
                    <div class="book-concern-q">・${escapeHtml(crItem.concern)}</div>
                    <p>${escapeHtml(crItem.answer)}</p>
                  </div>
                `
              )
              .join('')}
          </section>
        `
        : '';

    mainSectionsHtml = `
      <section class="book-reading-block">
        <h3>✦ 核心解答與牌陣脈絡</h3>
        <div class="book-core-issue">${escapeHtml(rr.directAnswer)}</div>
        <p>${escapeHtml(rr.spreadMessage)}</p>
      </section>

      <div class="book-chapter-heading">發展走向與具體建議</div>
      <div class="book-reading-list">
        <section class="book-reading-block">
          <h3>✦ 接下來的發展走向</h3>
          <p>${escapeHtml(rr.futureDirection)}</p>
        </section>
        <section class="book-reading-block">
          <h3>✦ 給你的具體建議</h3>
          <div class="book-action-steps">${actionStepsHtml}</div>
        </section>
        ${concernBlocks}
        ${followUpsHtml}
      </div>
    `;
  } else {
    mainSectionsHtml = `
      <div class="book-reading-list">
        ${fallbackSecs
          .map(
            (sec) => `
              <section class="book-reading-block">
                <h3>${escapeHtml(sec.title)}</h3>
                <p>${escapeHtml(sec.body)}</p>
              </section>
            `
          )
          .join('')}
        ${followUpsHtml}
      </div>
    `;
  }

  const cardsHtml = cardItems
    .map((item, idx) => {
      const cr = rr?.cardReadings?.[idx];
      const info = getCardInSpreadMeaningZh(item, idx);
      const revCls = item.isReversed ? 'rev' : '';

      if (cr && cr.plainExplanation) {
        const orientLabel =
          cr.orientation === 'crossed'
            ? '橫置交錯'
            : cr.orientation === 'reversed'
              ? '逆位'
              : '正位';

        return `
          <article class="book-card-entry">
            <div class="book-card-head">
              <div class="book-card-thumb">
                <img class="${revCls}" src="${item.deckCard.imageUrl}" alt="${escapeHtml(cr.cardZhName)}" />
              </div>
              <div class="book-card-meta">
                <span class="book-slot-pill">第 ${idx + 1} 張 · ${escapeHtml(cr.slotLabel)}</span>
                <h4 class="book-card-name">${escapeHtml(cr.cardZhName)}（${orientLabel}）</h4>
                <div class="book-card-role">${escapeHtml(item.slot.hint)}</div>
              </div>
            </div>
            ${
              cr.keyPoint
                ? `<div class="book-card-headline">「${escapeHtml(cr.keyPoint)}」</div>`
                : ''
            }
            <p class="book-card-meaning">${escapeHtml(cr.plainExplanation)}</p>
          </article>
        `;
      }

      return `
        <article class="book-card-entry">
          <div class="book-card-head">
            <div class="book-card-thumb">
              <img class="${revCls}" src="${item.deckCard.imageUrl}" alt="${escapeHtml(item.deckCard.zhName)}" />
            </div>
            <div class="book-card-meta">
              <span class="book-slot-pill">${escapeHtml(info.slotBadge)}</span>
              <h4 class="book-card-name">${escapeHtml(info.cardTitle)}</h4>
              <div class="book-card-role">${escapeHtml(info.slotRole)}</div>
            </div>
          </div>
          <p class="book-card-meaning">${escapeHtml(info.meaningText)}</p>
        </article>
      `;
    })
    .join('');

  const liveRetryBannerHtml =
    !historyRecord &&
    !rr &&
    flow.stage === FLOW_STAGES.FULL_READING &&
    cardItems.length > 0
      ? `<div class="webtoon-followup-pending webtoon-followup-retry-notice" style="margin: 0 0 18px;">
          <div class="webtoon-retry-note-msg">✦ 剛才網路連線稍微中斷，點此直接跳回條漫頁重新為這組牌解說：</div>
          <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn" data-action="detail-retry-main">
            ↻ 再試一次（進入條漫解牌）
          </button>
        </div>`
      : '';

  detailBookBodyEl.innerHTML = `
    <header class="book-header">
      ${dateEyebrowHtml}
      <h2 class="book-title">${escapeHtml(spreadTitle)}</h2>
      ${questionHtml}
    </header>

    ${liveRetryBannerHtml}
    ${mainSectionsHtml}

    <div class="book-chapter-heading">逐張牌要素與牌位解說</div>
    <div class="book-cards-list">${cardsHtml}</div>

    <div class="book-end-ornament">— ✦ —</div>
  `;

  const detailRetryBtn = detailBookBodyEl.querySelector('[data-action="detail-retry-main"]');
  if (detailRetryBtn) {
    detailRetryBtn.addEventListener('click', () => {
      retryStage7MainReading();
    });
  }

  if (btnCopyDetailBook) {
    btnCopyDetailBook.classList.remove('hidden', 'copied');
    btnCopyDetailBook.textContent = '複製文字';
  }
  if (detailBookFooterEl) {
    detailBookFooterEl.classList.remove('single-footer');
  }
  if (btnCloseDetailBook) {
    btnCloseDetailBook.textContent = historyRecord ? '← 返回紀錄' : '關閉';
  }

  ensureDetailBookVisible();
}

/**
 * 將問題、抽到的牌、完整解說與追問整理為乾淨好讀的純文字，供使用者一鍵複製留存或分享
 */
function buildDetailBookPlainText() {
  const rec = viewingHistoryRecord;
  const spreadTitle = rec
    ? rec.spreadName || '牌陣解讀'
    : currentSpread
      ? currentSpread.name
      : '牌陣解讀';
  const qText = rec ? rec.question || '' : activeQuestionText || '';
  const rr = rec ? rec.readingResult : latestReadingResult;
  const fallbackSecs = rec ? rec.sections || [] : latestReadingSections || [];
  const followUpsList = rec ? rec.followUps || [] : currentFollowUps || [];
  const cardItems = rec
    ? (rec.drawnCards || []).map((hc) => ({
        isReversed: Boolean(hc.isReversed),
        isCrossed: Boolean(hc.isCrossed),
        slot: { label: hc.slotLabel || '' },
        deckCard: { zhName: hc.cardZhName || '' }
      }))
    : theater.drawnItems || [];

  const lines = [];

  lines.push(`【占卜牌陣】${spreadTitle}`);
  if (qText) {
    lines.push(`【占卜問題】${qText}`);
  }

  if (cardItems.length > 0) {
    lines.push('');
    lines.push('【抽到的牌】');
    cardItems.forEach((item, idx) => {
      const orientLabel = item.isCrossed
        ? '橫置交錯'
        : item.isReversed
          ? '逆位'
          : '正位';
      lines.push(`${idx + 1}. ${item.slot.label}：${item.deckCard.zhName}（${orientLabel}）`);
    });
  }

  if (rr && typeof rr.directAnswer === 'string') {
    lines.push('');
    lines.push('【核心解答】');
    lines.push(rr.directAnswer);

    if (rr.spreadMessage) {
      lines.push('');
      lines.push('【牌陣揭露的現況脈絡】');
      lines.push(rr.spreadMessage);
    }

    if (rr.futureDirection) {
      lines.push('');
      lines.push('【接下來的發展走向】');
      lines.push(rr.futureDirection);
    }

    if (Array.isArray(rr.actionSteps) && rr.actionSteps.length > 0) {
      lines.push('');
      lines.push('【給你的具體建議】');
      rr.actionSteps.forEach((step, idx) => {
        lines.push(`${idx + 1}. ${step.title}：${step.detail}`);
      });
    }

    if (Array.isArray(rr.concernAnswers) && rr.concernAnswers.length > 0) {
      lines.push('');
      lines.push('【重點疑問解答】');
      rr.concernAnswers.forEach((ca) => {
        lines.push(`・${ca.concern}`);
        lines.push(`  ${ca.answer}`);
      });
    }

    if (followUpsList.length > 0) {
      lines.push('');
      lines.push('【牌陣延伸追問】');
      followUpsList.forEach((fu, idx) => {
        lines.push(`Q${idx + 1}：${fu.question}`);
        lines.push(`A${idx + 1}：${fu.answer}`);
      });
    }

    if (Array.isArray(rr.cardReadings) && rr.cardReadings.length > 0) {
      lines.push('');
      lines.push('【逐張牌要素與牌位解說】');
      rr.cardReadings.forEach((cr, idx) => {
        const orientLabel =
          cr.orientation === 'crossed'
            ? '橫置交錯'
            : cr.orientation === 'reversed'
              ? '逆位'
              : '正位';
        lines.push(`${idx + 1}. ${cr.slotLabel}｜${cr.cardZhName}（${orientLabel}）`);
        if (cr.keyPoint) {
          lines.push(`「${cr.keyPoint}」`);
        }
        if (cr.plainExplanation) {
          lines.push(cr.plainExplanation);
        }
        if (idx < rr.cardReadings.length - 1) {
          lines.push('');
        }
      });
    }
  } else {
    fallbackSecs.forEach((sec) => {
      lines.push('');
      lines.push(`【${sec.title.replace(/^✦\s*/, '')}】`);
      lines.push(sec.body);
    });

    if (followUpsList.length > 0) {
      lines.push('');
      lines.push('【牌陣延伸追問】');
      followUpsList.forEach((fu, idx) => {
        lines.push(`Q${idx + 1}：${fu.question}`);
        lines.push(`A${idx + 1}：${fu.answer}`);
      });
    }
  }

  return lines.join('\n').trim();
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback to textarea copy for standalone / older iOS WebViews
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-9999px';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

let copyFeedbackTimer = null;

function closeDetailBookModal() {
  if (!detailBookModalEl) return;
  sound.playBookToggle(false);
  viewingHistoryRecord = null;
  detailBookViewMode = 'live-detail';
  detailBookModalEl.classList.remove('active');
  if (detailBookCloseTimer) clearTimeout(detailBookCloseTimer);
  detailBookCloseTimer = setTimeout(() => {
    detailBookModalEl.classList.add('hidden');
    detailBookCloseTimer = null;
  }, 320);
}

if (btnDetailResult) {
  btnDetailResult.addEventListener('click', () => {
    openDetailBookModal();
  });
}

if (btnCopyDetailBook) {
  btnCopyDetailBook.addEventListener('click', async () => {
    const plainText = buildDetailBookPlainText();
    if (!plainText) return;
    sound.playUiClick('soft');
    const copied = await copyTextToClipboard(plainText);
    if (copied) {
      btnCopyDetailBook.textContent = '✓ 已複製';
      btnCopyDetailBook.classList.add('copied');
      if (copyFeedbackTimer) clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = setTimeout(() => {
        if (btnCopyDetailBook) {
          btnCopyDetailBook.textContent = '複製文字';
          btnCopyDetailBook.classList.remove('copied');
        }
        copyFeedbackTimer = null;
      }, 1800);
    }
  });
}

if (btnCloseDetailBook) {
  btnCloseDetailBook.addEventListener('click', () => {
    // 若正在檢視單筆過往紀錄，點擊「← 返回紀錄」直接在同一個書框內切換回紀錄列表（不關閉視窗、絕不閃回桌面）
    if (detailBookViewMode === 'history-detail') {
      openHistoryBookModal();
      return;
    }
    closeDetailBookModal();
  });
}

let webtoonPanelObserver = null;
let lastWebtoonMood = 'closing_peace';

function disconnectWebtoonObserver() {
  if (webtoonPanelObserver) {
    webtoonPanelObserver.disconnect();
    webtoonPanelObserver = null;
  }
}

function ensureWebtoonObserver() {
  disconnectWebtoonObserver();
  if (typeof IntersectionObserver === 'undefined' || !webtoonTheaterEl) {
    document.querySelectorAll('.toon-panel').forEach((el) => el.classList.add('revealed'));
    return;
  }
  webtoonPanelObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          webtoonPanelObserver?.unobserve(entry.target);
          if (webtoonTheaterEl && webtoonTheaterEl.scrollTop > 18) {
            sound.playWebtoonPanelReveal();
          }
        }
      }
    },
    {
      root: webtoonTheaterEl,
      threshold: 0.14,
      rootMargin: '0px 0px -6% 0px'
    }
  );
  webtoonTheaterEl.querySelectorAll('.toon-panel:not(.revealed)').forEach((el) => {
    webtoonPanelObserver.observe(el);
  });
}

function resetWebtoonTheater() {
  disconnectWebtoonObserver();
  lastWebtoonMood = 'closing_peace';
  if (webtoonTheaterEl) {
    webtoonTheaterEl.classList.add('hidden', 'scroll-locked');
    webtoonTheaterEl.scrollTop = 0;
  }
  if (webtoonAwakeningStageEl) {
    webtoonAwakeningStageEl.classList.remove('phase-thinking', 'phase-awake', 'phase-ready');
  }
  if (webtoonOpeningBubbleEl) {
    webtoonOpeningBubbleEl.innerHTML = '';
  }
  if (webtoonSwipeCueEl) {
    webtoonSwipeCueEl.classList.remove('scrolled-away', 'hidden');
  }
  if (webtoonStripEl) {
    webtoonStripEl.classList.remove('strip-ready');
    webtoonStripEl.innerHTML = '';
  }
  if (webtoonFollowupStreamEl) {
    webtoonFollowupStreamEl.innerHTML = '';
  }
  if (webtoonBottomDockEl) {
    webtoonBottomDockEl.classList.add('hidden');
  }
}

function createWebtoonPanelArticle(panel) {
  const article = document.createElement('article');
  article.className = 'toon-panel';

  const userQuestionHeader = panel.followUpQuestion
    ? `<div class="followup-user-plaque">
        <div class="followup-user-eyebrow">✦ 你的延伸追問 ${panel.followUpIndex || ''}</div>
        <div>「${escapeHtml(panel.followUpQuestion)}」</div>
      </div>`
    : '';

  const bubblesHtml =
    Array.isArray(panel.bubbles) && panel.bubbles.length > 0
      ? `<div class="speech-group">
          ${panel.bubbles
            .map(
              (b) =>
                `<div class="speech-bubble ${b.align || ''} ${b.style || ''}">${escapeHtml(b.text)}</div>`
            )
            .join('')}
        </div>`
      : '';

  const cardsHtml =
    Array.isArray(panel.cards) && panel.cards.length > 0
      ? `<div class="embedded-cards-row">
          ${panel.cards
            .map((c) => {
              const orientCls = c.isCrossed ? 'crossed' : c.isReversed ? 'reversed' : '';
              return `
                <div class="mini-card-chip" title="點擊查看詳細結果">
                  <img class="mini-card-thumb ${orientCls}" src="${c.imageUrl}" alt="${escapeHtml(c.cardName)}" />
                  <div class="mini-card-meta">
                    <span class="mini-card-slot">【${escapeHtml(c.slotLabel)}】</span>
                    <span class="mini-card-name">${escapeHtml(c.cardName)}</span>
                    ${c.keyPoint ? `<span class="mini-card-key">${escapeHtml(c.keyPoint)}</span>` : ''}
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>`
      : '';

  const concernsHtml =
    Array.isArray(panel.concerns) && panel.concerns.length > 0
      ? `<div class="webtoon-concern-box">
          <div class="action-scroll-title">✦ 重點疑問解答</div>
          ${panel.concerns
            .map(
              (cr) => `
                <div class="concern-qa-item">
                  <div class="concern-qa-q">・${escapeHtml(cr.concern)}</div>
                  <div>${escapeHtml(cr.answer)}</div>
                </div>
              `
            )
            .join('')}
        </div>`
      : '';

  const actionsHtml =
    Array.isArray(panel.actions) && panel.actions.length > 0
      ? `<div class="action-scroll-box">
          <div class="action-scroll-title">✦ 給你的具體建議</div>
          ${panel.actions
            .map(
              (a, idx) => `
                <div class="action-item">
                  <div class="action-item-head">${idx + 1}. ${escapeHtml(a.title)}</div>
                  <div>${escapeHtml(a.detail)}</div>
                </div>
              `
            )
            .join('')}
        </div>`
      : '';

  article.innerHTML = `
    ${userQuestionHeader}
    <div class="panel-art-frame ${panel.frameClass || 'frame-standard'}">
      <span class="panel-section-tag">${escapeHtml(panel.sectionTag || '索拉雅解牌')}</span>
      <img
        class="panel-art-img"
        src="${panel.img}"
        style="object-position: ${panel.imgPos || 'center'};"
        alt="${escapeHtml(panel.sectionTag || '索拉雅')}"
        loading="eager"
      />
    </div>
    ${bubblesHtml}
    ${concernsHtml}
    ${cardsHtml}
    ${actionsHtml}
  `;

  article.querySelectorAll('.mini-card-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      openDetailBookModal();
    });
  });

  return article;
}

function syncFollowUpUi() {
  if (!readingFollowupWrapEl || !readingFollowupFormEl || !readingFollowupInputEl || !readingFollowupDoneEl) {
    return;
  }
  if (!isReadingStreamComplete || !latestReadingResult) {
    readingFollowupWrapEl.classList.add('hidden');
    return;
  }

  readingFollowupWrapEl.classList.remove('hidden');
  const remaining = MAX_FOLLOWUP_TURNS - currentFollowUps.length;
  if (remaining > 0) {
    readingFollowupFormEl.classList.remove('hidden');
    readingFollowupDoneEl.classList.add('hidden');
    readingFollowupInputEl.placeholder = `追問細節（剩 ${remaining} 次）…`;
    readingFollowupInputEl.disabled = isFollowUpBusy;
    if (readingFollowupSendBtn) readingFollowupSendBtn.disabled = isFollowUpBusy;
  } else {
    readingFollowupFormEl.classList.add('hidden');
    readingFollowupDoneEl.classList.remove('hidden');
  }
}

async function submitFollowUpQuestion(forcedQuestionText = '') {
  if (
    flow.stage !== FLOW_STAGES.FULL_READING ||
    !isReadingStreamComplete ||
    isFollowUpBusy ||
    currentFollowUps.length >= MAX_FOLLOWUP_TURNS ||
    !readingFollowupInputEl
  ) {
    return;
  }

  const qText = (forcedQuestionText || readingFollowupInputEl.value || '').trim();
  if (!qText) return;
  sound.playUiClick('gold');

  const runId = flow.runId;
  const nextIdx = currentFollowUps.length + 1;
  isFollowUpBusy = true;
  readingFollowupInputEl.value = '';
  readingFollowupInputEl.blur();
  syncFollowUpUi();

  // 若有前一次暫時連線中斷提示，重送時先清除
  if (webtoonFollowupStreamEl) {
    webtoonFollowupStreamEl
      .querySelectorAll('.webtoon-followup-retry-notice')
      .forEach((el) => el.remove());
  }

  const pendingEl = document.createElement('div');
  pendingEl.className = 'webtoon-followup-pending';
  pendingEl.textContent = `✦ 索拉雅正對照牌陣思索你的追問……`;
  if (webtoonFollowupStreamEl) {
    webtoonFollowupStreamEl.appendChild(pendingEl);
  }
  requestAnimationFrame(() => {
    pendingEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  let replyText = '';
  let replyMood = null;
  try {
    const res = await sorayaFollowUpReading({
      question: qText,
      drawBrief: activeDrawBrief,
      spread: currentSpread,
      drawnItems: theater.drawnItems,
      chatHistory: chatHistory.slice(),
      readingResult: latestReadingResult,
      followUpHistory: currentFollowUps.map((f) => ({
        question: f.question,
        answer: f.answer
      }))
    });
    replyText = res?.reply || '';
    replyMood = res?.mood || null;
  } catch (err) {
    console.error('Follow-up API failed:', err);
    if (pendingEl.parentNode) {
      pendingEl.parentNode.removeChild(pendingEl);
    }
    if (!flow.isActiveRun(runId) || flow.stage !== FLOW_STAGES.FULL_READING) {
      return;
    }
    // 嚴格只採用 gemini-4-neon 回覆：若網路中斷，不塞罐頭假回答、不扣除追問次數，並提供一鍵「再試一次」按鈕
    isFollowUpBusy = false;
    readingFollowupInputEl.value = qText;
    syncFollowUpUi();
    if (webtoonFollowupStreamEl) {
      const retryNote = document.createElement('div');
      retryNote.className = 'webtoon-followup-pending webtoon-followup-retry-notice';
      retryNote.innerHTML = `
        <div class="webtoon-retry-note-msg">✦ 剛才網路連線稍微中斷（未扣除追問次數，問題已保留）</div>
        <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn">↻ 再試一次</button>
      `;
      const retryBtn = retryNote.querySelector('.webtoon-inline-retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          submitFollowUpQuestion(qText);
        });
      }
      webtoonFollowupStreamEl.appendChild(retryNote);
      requestAnimationFrame(() => {
        retryNote.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    return;
  }

  if (pendingEl.parentNode) {
    pendingEl.parentNode.removeChild(pendingEl);
  }
  if (!flow.isActiveRun(runId) || flow.stage !== FLOW_STAGES.FULL_READING) {
    return;
  }

  const newPanels = composeFollowUpWebtoonPanels({
    question: qText,
    answer: replyText,
    mood: replyMood,
    followUpIndex: nextIdx,
    lastUsedMood: lastWebtoonMood,
    drawnItems: theater.drawnItems
  });

  let firstAddedArticle = null;
  for (const p of newPanels) {
    lastWebtoonMood = p.mood || lastWebtoonMood;
    const art = createWebtoonPanelArticle(p);
    if (!firstAddedArticle) firstAddedArticle = art;
    if (webtoonFollowupStreamEl) {
      webtoonFollowupStreamEl.appendChild(art);
    }
    if (webtoonPanelObserver) {
      webtoonPanelObserver.observe(art);
    } else {
      art.classList.add('revealed');
    }
  }

  currentFollowUps.push({ question: qText, answer: replyText, mood: replyMood });
  updateHistoryEntryFollowUps(activeHistoryEntryId, currentFollowUps);

  isFollowUpBusy = false;
  syncFollowUpUi();

  if (firstAddedArticle) {
    sound.playWebtoonPanelReveal();
    requestAnimationFrame(() => {
      firstAddedArticle.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        firstAddedArticle.classList.add('revealed');
      }, 140);
    });
  }
}

if (readingFollowupFormEl) {
  readingFollowupFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    submitFollowUpQuestion();
  });
}

let mainReadingAttemptSeq = 0;
let isMainReadingRetrying = false;

function retryStage7MainReading() {
  if (flow.stage !== FLOW_STAGES.FULL_READING || isMainReadingRetrying) return;
  isMainReadingRetrying = true;
  forceCloseDetailBookModal();
  clearPrefetchedReading();
  enterStage7FullReading({ isRetry: true });
}

/**
 * 階段 7：索拉雅沉浸式條漫解牌劇場
 * 1) 轉為全黑後，整個四層 848:1264 舞台一起下移在底部閉眼思考（若背景 gemini-4-neon 仍在收尾即自然銜接等待）
 * 2) 解牌完成後光線變亮、索拉雅睜開金眸，首句開場與題目匾額淡入
 * 3) 解鎖往上滑動，使用者往上滑的過程中條漫分鏡依語意與字數長度一格一格淡入呈現
 * 4) 底部可直接追問（往下長出新的條漫格）、一鍵複製文字、查看牌陣明細或再占一次
 */
async function enterStage7FullReading(options = {}) {
  const isRetry = Boolean(options.isRetry);
  const runId = flow.runId;
  const attemptSeq = ++mainReadingAttemptSeq;
  const isCurrentAttempt = () =>
    attemptSeq === mainReadingAttemptSeq &&
    flow.isActiveRun(runId) &&
    flow.stage === FLOW_STAGES.FULL_READING;

  try {
    forceCloseDetailBookModal();
    preloadWebtoonImagesOnce();
    latestReadingSections = [];
    latestReadingResult = null;
    currentFollowUps = [];
    isFollowUpBusy = false;
    activeHistoryEntryId = null;
    isReadingStreamComplete = false;

    resetWebtoonTheater();
    document.body.classList.add('soraya-contemplating', 'stage7-black-seed');
    flow.transitionTo(FLOW_STAGES.FULL_READING);
    sound.setStageMix(FLOW_STAGES.FULL_READING, { thinking: true });
    consultPanel.classList.add('hidden');
    sorayaStage.setActive(false);

    if (readingSpreadNameEl) {
      readingSpreadNameEl.textContent = currentSpread ? `✦ ${currentSpread.name}` : '✦ 牌陣解讀';
    }
    if (webtoonQuestionTextEl) {
      webtoonQuestionTextEl.textContent = activeQuestionText || '靜心聆聽牌陣此刻想告訴你的訊息';
    }
    if (webtoonThinkingWhisperEl) {
      webtoonThinkingWhisperEl.textContent = isRetry
        ? '✦ 索拉雅正重新連線感應這組牌陣訊息……'
        : theater.drawnItems.length === 1
          ? '✦ 索拉雅正低眉感應這張牌的訊息……'
          : '✦ 索拉雅正低眉感應整組牌陣訊息……';
    }

    if (webtoonTheaterEl) {
      webtoonTheaterEl.classList.remove('hidden');
      webtoonTheaterEl.scrollTop = 0;
      requestAnimationFrame(() => {
        if (webtoonTheaterEl) webtoonTheaterEl.scrollTop = 0;
      });
    }

    // 優先承接翻牌階段已在背景預先啟動的 gemini-4-neon 解牌請求
    const apiPromise =
      prefetchedReadingPromise && prefetchedReadingRunId === runId
        ? prefetchedReadingPromise
        : startPrefetchReadingForCurrentRun() ||
          sorayaReadSpread({
            drawBrief: activeDrawBrief,
            crystallizedQuestion: activeQuestionText,
            spread: currentSpread,
            drawnItems: theater.drawnItems,
            chatHistory: chatHistory.slice()
          });

    const seedOk = await waitActiveRun(runId, 160);
    if (!seedOk || !isCurrentAttempt()) return;
    document.body.classList.remove('stage7-black-seed');

    // Step 1：整個四層場景一起下移，索拉雅在畫面底部閉眼思考
    if (webtoonAwakeningStageEl) {
      webtoonAwakeningStageEl.classList.add('phase-thinking');
    }

    let readingRes = null;
    let didMainReadingFail = false;
    try {
      // 至少保留沉靜閉眼感應儀式感；若 API 尚在運算則自然維持底部思考畫面直到完成
      const [res, waitOk] = await Promise.all([
        apiPromise,
        waitActiveRun(runId, isRetry ? 900 : 1750)
      ]);
      if (!waitOk || !isCurrentAttempt()) return;
      readingRes = res;
    } catch (err) {
      if (!isCurrentAttempt()) return;
      console.error('Reading API failed:', err);
      didMainReadingFail = true;
      clearPrefetchedReading();
      readingRes = {
        sections: [
          {
            title: '✦ 連線稍有中斷',
            body: '剛才網路連線稍微不穩，桌上抽出的牌已經為你完整保留，點擊「再試一次」即可重新請索拉雅解讀這組牌。'
          }
        ]
      };
    }

    latestReadingResult = readingRes.readingResult || null;
    latestReadingSections = readingRes.sections || [];
    if (readingRes.source !== 'tier-upgrade-required' && latestReadingResult) {
      activeHistoryEntryId = recordCompletedReadingToHistory();
    }

    if (didMainReadingFail) {
      if (webtoonOpeningBubbleEl) {
        webtoonOpeningBubbleEl.innerHTML = `
          <div class="webtoon-retry-hero">
            <div class="webtoon-retry-text">✦ 剛才網路連線稍微中斷，桌上抽出的牌已為你完整保留，無須重新抽牌。</div>
            <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn">
              ↻ 再試一次（重新解讀這組牌）
            </button>
          </div>
        `;
        const heroRetryBtn = webtoonOpeningBubbleEl.querySelector('.webtoon-inline-retry-btn');
        if (heroRetryBtn) {
          heroRetryBtn.addEventListener('click', retryStage7MainReading);
        }
      }
      if (webtoonSwipeCueEl) {
        webtoonSwipeCueEl.classList.add('hidden');
      }
      if (webtoonStripEl) {
        webtoonStripEl.innerHTML = `
          <div class="webtoon-followup-pending webtoon-followup-retry-notice">
            <div class="webtoon-retry-note-msg">✦ 尚未取得解牌結果，你可點擊下方按鈕重新連線解牌，或先點「詳細結果」查看抽出的牌面：</div>
            <button type="button" class="glass-btn primary-btn webtoon-inline-retry-btn">
              ↻ 再試一次（重新解讀這組牌）
            </button>
          </div>
        `;
        const stripRetryBtn = webtoonStripEl.querySelector('.webtoon-inline-retry-btn');
        if (stripRetryBtn) {
          stripRetryBtn.addEventListener('click', retryStage7MainReading);
        }
      }
    } else {
      const isDailyDraw =
        activeDrawBrief?.questionCategory === 'daily' && theater.drawnItems.length === 1;
      const stripData = composeWebtoonStripData({
        readingResult: latestReadingResult,
        sections: latestReadingSections,
        drawnItems: theater.drawnItems,
        isDailyDraw
      });

      if (webtoonOpeningBubbleEl) {
        webtoonOpeningBubbleEl.textContent = stripData.openingLine;
      }
      if (webtoonSwipeCueEl) {
        webtoonSwipeCueEl.classList.remove('hidden', 'scrolled-away');
      }

      if (webtoonStripEl) {
        webtoonStripEl.innerHTML = '';
        for (const panel of stripData.panels) {
          lastWebtoonMood = panel.mood || lastWebtoonMood;
          webtoonStripEl.appendChild(createWebtoonPanelArticle(panel));
        }
      }
    }

    // Step 2：變亮，索拉雅緩緩睜開琥珀金雙眼
    document.body.classList.remove('soraya-contemplating');
    sound.setStageMix(FLOW_STAGES.FULL_READING, { thinking: false });
    if (webtoonAwakeningStageEl) {
      webtoonAwakeningStageEl.classList.remove('phase-thinking');
      webtoonAwakeningStageEl.classList.add('phase-awake');
    }

    const awakeOk = await waitActiveRun(runId, 720);
    if (!awakeOk || !isCurrentAttempt()) return;

    // Step 3：條漫開場與往上滑提示 Fade-in，解鎖原生滑動，使用者往上滑逐格浮現並開放底部 2 次追問！
    isReadingStreamComplete = true;
    syncFollowUpUi();
    if (webtoonBottomDockEl) {
      webtoonBottomDockEl.classList.remove('hidden');
    }
    if (webtoonAwakeningStageEl) {
      webtoonAwakeningStageEl.classList.add('phase-ready');
    }
    if (webtoonStripEl) {
      webtoonStripEl.classList.add('strip-ready');
    }
    if (webtoonTheaterEl) {
      webtoonTheaterEl.classList.remove('scroll-locked');
      if (!didMainReadingFail) {
        webtoonTheaterEl.scrollTop = 0;
        requestAnimationFrame(() => {
          if (webtoonTheaterEl) webtoonTheaterEl.scrollTop = 0;
        });
      }
    }
    ensureWebtoonObserver();
  } finally {
    if (attemptSeq === mainReadingAttemptSeq) {
      isMainReadingRetrying = false;
    }
  }
}

/**
 * 階段 6 結束轉入階段 7：
 * 1) 先 Fade Out 成純黑 (0.68s)
 * 2) 在 100% 純黑布幕遮蔽下，立即將階段 7 舞台切為 100% 不透明純黑並完成首幀繪製
 * 3) 確認底層舞台已是純黑後，無過渡直接卸下黑幕，交由舞台著色器從全黑單向漸亮索拉雅（中間絕不閃亮）
 */
function transitionStage6ToStage7WithBlackFade() {
  const runId = flow.runId;
  resetBlackCurtain();
  if (!stageBlackCurtainEl) {
    enterStage7FullReading();
    return;
  }

  stageBlackCurtainEl.classList.add('active');

  // 預留 740ms 確保 0.68s 黑幕已 100% 完全遮黑
  flow.setTimeout(() => {
    if (!flow.isActiveRun(runId)) return;
    enterStage7FullReading();

    // 等兩個繪製幀確保 #sanctuary-screen (opacity:1) 與 WebGL 純黑首幀已提交至螢幕緩衝區，再瞬間卸下黑幕
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!flow.isActiveRun(runId) || !stageBlackCurtainEl) return;
        stageBlackCurtainEl.classList.add('instant-release');
        stageBlackCurtainEl.classList.remove('active');
        flow.setTimeout(() => {
          if (stageBlackCurtainEl) {
            stageBlackCurtainEl.classList.remove('instant-release');
          }
        }, 60);
      });
    });
  }, 740);
}

btnNewConsultation.addEventListener('click', () => {
  sound.playUiClick('gold');
  enterStage2Clarify({ playGreeting: true });
});

function renderSlotPills() {
  if (!currentSpread) return;
  const totalSlots = currentSpread.slots.length;
  const drawnCount = theater.drawnItems.length;
  const mode = physics.mode;
  const showPills = mode === 'FANNED' || mode === 'FANNING';
  slotPillsEl.classList.toggle('hidden', !showPills);
  if (!showPills) return;

  // 6 張以上中大型牌陣（馬蹄鐵 7、維納斯 8、塞爾特十字 10）採用單行精簡進度膠囊，確保頂部牌匾高度穩定不擠壓下方牌列
  if (totalSlots >= 6) {
    if (drawnCount >= totalSlots) {
      slotPillsEl.innerHTML = `<span class="slot-pill done">✓ 全 ${totalSlots} 張牌位已選齊</span>`;
      return;
    }
    slotPillsEl.innerHTML = currentSpread.slots
      .map((s, idx) => {
        if (idx < drawnCount) {
          return `<span class="slot-pill done">✓${idx + 1}</span>`;
        }
        if (idx === drawnCount && mode === 'FANNED') {
          return `<span class="slot-pill current">${idx + 1}. ${s.label}</span>`;
        }
        return `<span class="slot-pill">${idx + 1}</span>`;
      })
      .join('');
    return;
  }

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
    spreadTitleEl.textContent = `${currentSpread.name} · 共 ${totalSlots} 張`;
  }
  if (activeQuestionText) {
    questionSubEl.textContent = `「${activeQuestionText}」`;
    questionSubEl.classList.remove('hidden');
  } else {
    questionSubEl.classList.add('hidden');
  }
  renderSlotPills();

  btnSecondary.style.display = '';
  btnPrimary.style.display = '';
  const carouselScrubberEl = document.getElementById('carousel-scrubber-bar');
  if (carouselScrubberEl) {
    const showScrubber = mode === 'FANNED' && drawnCount < totalSlots && postDrawStage === 'NONE';
    carouselScrubberEl.classList.toggle('hidden', !showScrubber);
  }

  if (mode === 'STACKED') {
    statusHint.textContent = `${currentSpread ? currentSpread.desc : ''} · 輕觸牌堆開始洗牌`;
    btnSecondary.textContent = '重新提問';
    btnPrimary.textContent = '✦ 開始洗牌';
    borderLineMat.opacity = flow.stage === FLOW_STAGES.MEDITATE ? 0.0 : 0.20;
  } else if (mode === 'SHUFFLING') {
    statusHint.textContent = '一面默想問題，一面隨心撥洗牌組';
    btnSecondary.textContent = '重新提問';
    btnPrimary.textContent = '✦ 收牌展開';
    borderLineMat.opacity = 0.24;
  } else if (mode === 'GATHERING' || mode === 'STACK_PAUSE') {
    statusHint.textContent = '正在收攏牌組…';
    btnSecondary.style.display = 'none';
    btnPrimary.style.display = 'none';
    borderLineMat.opacity = 0.14;
  } else if (mode === 'FANNING') {
    statusHint.textContent = '正在展開命運弧形牌扇…';
    btnSecondary.style.display = 'none';
    btnPrimary.style.display = 'none';
    borderLineMat.opacity = 0.12 * (1 - drawCameraBlend);
    updateFannedHudClearance();
  } else if (mode === 'FANNED') {
    borderLineMat.opacity = 0.0;

    if (drawnCount >= totalSlots) {
      btnSecondary.style.display = 'none';
      btnPrimary.style.display = 'none';
      statusHint.textContent = '牌陣已選齊';
    } else {
      btnSecondary.textContent = '重新洗牌';
      btnPrimary.style.display = '';
      btnPrimary.textContent = '✦ 抽取此牌';
      const nextSlot = currentSpread.slots[drawnCount];
      statusHint.textContent = `第 ${drawnCount + 1} 張「${nextSlot.label}」— 左右撥動大牌扇，點中央亮框牌或按下方抽取`;
    }
  } else if (mode === 'REVEAL') {
    borderLineMat.opacity = 0.0;
    btnSecondary.style.display = 'none';
    if (theater.stage === 'COMPLETE' && !hasAutoOpenedReading) {
      btnPrimary.style.display = '';
      btnPrimary.textContent = '✦ 開始解讀';
    } else {
      btnPrimary.style.display = 'none';
    }
    if (theater.stage === 'INTRO_DIM') {
      statusHint.textContent = '牌陣已就位，即將揭曉牌面…';
    } else if (theater.stage === 'SEQUENTIAL_FLIP') {
      const idx = theater.currentRevealIdx;
      const slot = currentSpread.slots[Math.min(idx, totalSlots - 1)];
      statusHint.textContent = `第 ${idx + 1} 張「${slot.label}」`;
    } else if (theater.stage === 'COMPLETE') {
      statusHint.textContent = '牌面已全數揭曉';
    }
  }
}

/**
 * 階段 3：注入意念（接收選定牌陣與標準 DrawSessionBrief 交接資料進入牌桌；若 skipToDraw=true 則跳過冥想儀式直接預洗並展開進入抽牌）
 */
function enterStage3Meditate(spread, briefOrQuestion = '', { skipToDraw = false } = {}) {
  flow.nextRun();
  typewriterTimer = null;
  readingStreamTimer = null;
  resetBlackCurtain();
  stopMeditationRitual();
  forceCloseDetailBookModal();

  consultPanel.classList.add('hidden');
  resetWebtoonTheater();
  sorayaStage.setActive(false);

  currentSpread = spread || pickRandomSpread();
  if (briefOrQuestion && typeof briefOrQuestion === 'object') {
    activeDrawBrief = briefOrQuestion;
    activeQuestionText = briefOrQuestion.coreQuestion || '';
  } else {
    const qStr = typeof briefOrQuestion === 'string' ? briefOrQuestion : '';
    activeDrawBrief = buildQuickSpreadDrawBrief(currentSpread.id, qStr);
    activeQuestionText = activeDrawBrief.coreQuestion || qStr;
  }
  isReadingStreamComplete = false;
  hasAutoOpenedReading = false;
  clearPrefetchedReading();

  vignetteEl.classList.remove('active');
  deckDismissProgress = 0;
  postDrawStage = 'NONE';
  postDrawTimer = 0;
  cardInstanced.visible = true;
  shadowInstanced.visible = true;
  debugInstanced.visible = false;
  highlightMesh.visible = false;

  physics.restoreAllDrawnCards();
  physics.canDrawCards = true;
  applyDrawCameraZoom(0);
  theater.resetWithSpread(currentSpread);
  updateCameraAndBounds();

  if (skipToDraw) {
    physics.initNeatStack({ preShuffle: true });
    flow.transitionTo(FLOW_STAGES.DRAW);
    syncHudByMode();
    updateCameraAndBounds();
    updateFannedHudClearance();
    physics.gatherAndFan();
    syncHudByMode();
    return;
  }

  physics.initNeatStack();
  flow.transitionTo(FLOW_STAGES.MEDITATE);
  borderLineMat.opacity = 0.0;
  startMeditationRitual(activeQuestionText);
  syncHudByMode();
}

/**
 * 階段 4：洗牌（散開整疊塔羅牌讓使用者搓洗，可隨時收牌展開進入階段 5 抽牌）
 */
function enterStage4Shuffle() {
  flow.transitionTo(FLOW_STAGES.SHUFFLE);
  if (physics.mode === 'STACKED') {
    physics.scatterDeck();
  }
  syncHudByMode();
}

/**
 * 階段 5：抽牌（空間拓撲收攏並展開多排微弧階梯牌列，依牌位慢拉抽出）
 */
function enterStage5Draw() {
  if (meditationState !== 'INACTIVE') {
    stopMeditationRitual();
  }
  flow.transitionTo(FLOW_STAGES.DRAW);
  physics.gatherAndFan();
  syncHudByMode();
}

/**
 * 階段 6：抽牌單張展示（桌面清空後進入暗場聚光燈，逐張拿近翻開展示單張短牌義；同步確認背景解牌預取已啟動）
 */
function enterStage6SingleReveal() {
  applyDrawCameraZoom(0);
  flow.transitionTo(FLOW_STAGES.SINGLE_REVEAL);
  startPrefetchReadingForCurrentRun();
  theater.beginSpotlightIntro();
}

let lastCarouselFocusedSlot = null;

physics.onModeChange = (nextMode) => {
  if (nextMode === 'SHUFFLING') {
    sound.playScatterDeck();
    if (flow.stage === FLOW_STAGES.MEDITATE) {
      flow.transitionTo(FLOW_STAGES.SHUFFLE);
    }
  } else if (nextMode === 'GATHERING') {
    sound.playGatherDeck();
  } else if (nextMode === 'FANNING') {
    lastCarouselFocusedSlot = null;
    sound.playRibbonFanSweep();
    if (flow.stage === FLOW_STAGES.SHUFFLE) {
      flow.transitionTo(FLOW_STAGES.DRAW);
    }
  } else if (nextMode === 'FANNED' && flow.stage === FLOW_STAGES.SHUFFLE) {
    flow.transitionTo(FLOW_STAGES.DRAW);
  }
  syncHudByMode();
};

const carouselRangeEl = document.getElementById('carousel-range');
const carouselPosLabelEl = document.getElementById('carousel-pos-label');
const carouselPrevBtnEl = document.getElementById('carousel-prev-btn');
const carouselNextBtnEl = document.getElementById('carousel-next-btn');

physics.onPreselectChange = null;
physics.onCarouselChange = ({ continuousIndex, focusedSlot, totalUndrawn }) => {
  if (physics.mode === 'FANNED' && postDrawStage === 'NONE') {
    if (lastCarouselFocusedSlot !== null && focusedSlot !== lastCarouselFocusedSlot) {
      const sp = 0.85 + Math.min(1.15, Math.abs(physics.carouselVel || 0) * 0.08);
      sound.playCarouselTick(sp);
    }
    lastCarouselFocusedSlot = focusedSlot;
  }
  if (carouselPosLabelEl) {
    carouselPosLabelEl.textContent = `第 ${focusedSlot + 1} / ${totalUndrawn} 張`;
  }
  if (carouselRangeEl) {
    const maxVal = Math.max(0, totalUndrawn - 1);
    if (Number(carouselRangeEl.max) !== maxVal) {
      carouselRangeEl.max = String(maxVal);
    }
    if (!physics.isScrubberDragging) {
      carouselRangeEl.value = String(continuousIndex);
    }
  }
};

if (carouselRangeEl) {
  carouselRangeEl.addEventListener('input', () => {
    if (flow.stage !== FLOW_STAGES.DRAW || physics.mode !== 'FANNED' || !physics.canDrawCards) return;
    physics.setCarouselIndex(Number(carouselRangeEl.value), { dragging: true });
  });
  const finishScrub = () => {
    if (!physics.isScrubberDragging) return;
    physics.setCarouselIndex(Number(carouselRangeEl.value), { dragging: false });
  };
  carouselRangeEl.addEventListener('change', finishScrub);
  carouselRangeEl.addEventListener('pointerup', finishScrub);
  carouselRangeEl.addEventListener('pointercancel', finishScrub);
}

if (carouselPrevBtnEl) {
  carouselPrevBtnEl.addEventListener('click', () => {
    if (flow.stage === FLOW_STAGES.DRAW && physics.mode === 'FANNED' && postDrawStage === 'NONE') {
      physics.stepCarouselBy(-1);
    }
  });
}

if (carouselNextBtnEl) {
  carouselNextBtnEl.addEventListener('click', () => {
    if (flow.stage === FLOW_STAGES.DRAW && physics.mode === 'FANNED' && postDrawStage === 'NONE') {
      physics.stepCarouselBy(1);
    }
  });
}

canvasEl.addEventListener(
  'wheel',
  (e) => {
    if (flow.stage !== FLOW_STAGES.DRAW || physics.mode !== 'FANNED' || !physics.canDrawCards || postDrawStage !== 'NONE') {
      return;
    }
    e.preventDefault();
    const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    physics.nudgeCarouselWheel(primaryDelta * 0.012);
  },
  { passive: false }
);

window.addEventListener('keydown', (e) => {
  if (flow.stage !== FLOW_STAGES.DRAW || physics.mode !== 'FANNED' || !physics.canDrawCards || postDrawStage !== 'NONE') {
    return;
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    physics.stepCarouselBy(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    physics.stepCarouselBy(1);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    physics.confirmCarouselSelection();
  }
});

physics.onCardDraw = (card) => {
  sound.playCardDraw();
  theater.addDrawnCard(card);
  if (theater.drawnItems.length >= currentSpread.slots.length) {
    // 選完牌陣最後一張決定的瞬間：鎖死卡牌互動，並立即在背景預先啟動 AI 解牌請求（讓整個收牌與翻牌期間同步運算）
    physics.lockCardInteraction();
    highlightMesh.visible = false;
    startPrefetchReadingForCurrentRun();
    postDrawStage = 'WAIT_CARD_EXIT';
    postDrawTimer = 0;
    syncHudByMode();
  } else {
    syncHudByMode();
  }
};

// ==================== 階段 1：Loading（小說扉頁直書迎賓與核心資源預載） ====================
const loadingCurtainEl = document.getElementById('loading-curtain');
const loadingBarFillEl = document.getElementById('loading-bar-fill');
const loadingStatusLabelEl = document.getElementById('loading-status-label');

currentSpread = TAROT_SPREADS[0];
theater.resetWithSpread(currentSpread);
physics.initNeatStack();
renderer.render(scene, camera);
enterStage2Clarify({ playGreeting: false, keepLoadingStage: true });

(async function runStage1LoadingSequence() {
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
      loadingStatusLabelEl.textContent = `✦ 點亮燭火中 · ${pct}%`;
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
    [
      uiDialogueFrameUrl,
      uiPlaqueGoldUrl,
      uiPlaqueDarkUrl,
      uiOilPatchUrl,
      activeTheme.ui.loadingBookplateUrl
    ].map(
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
  if (loadingStatusLabelEl) loadingStatusLabelEl.textContent = '✦ 燭火已暖，請入座';

  const elapsed = performance.now() - startMs;
  if (elapsed < 2300) {
    await new Promise((r) => setTimeout(r, 2300 - elapsed));
  }

  const openingRunId = flow.runId;

  // 1. Loading 畫面先平滑淡出至 100% 純黑
  if (loadingCurtainEl) {
    loadingCurtainEl.classList.add('fade-to-black');
    await new Promise((r) => setTimeout(r, 880));
  }
  if (!flow.isActiveRun(openingRunId)) return;

  // 2. 在全黑狀態下確保索拉雅舞台為純黑＋閉眼＋對話框隱藏，無縫切換並移除 Loading 遮罩（零閃屏）
  consultPanel.classList.add('intro-hidden');
  sorayaStage.prepareDarkClosedEyes();
  sorayaStage.resize();
  sorayaStage.update(0.016, performance.now());
  flow.transitionTo(FLOW_STAGES.CLARIFY);
  if (loadingCurtainEl && loadingCurtainEl.parentNode) {
    loadingCurtainEl.parentNode.removeChild(loadingCurtainEl);
  }

  // 3. 在純黑的索拉雅畫面稍作停頓後，畫面緩慢亮起（此時索拉雅仍輕闔雙眼）
  await new Promise((r) => setTimeout(r, 260));
  if (!flow.isActiveRun(openingRunId) || flow.stage !== FLOW_STAGES.CLARIFY) return;
  sorayaStage.beginSlowOpeningBrighten({ charRate: 0.56, bgRate: 0.46, bgDelay: 0.14 });

  // 4. 畫面漸亮至柔和可見後，索拉雅緩緩睜開雙眼（保留原本柔和的漸亮速率，避免亮度突然加速）
  await new Promise((r) => setTimeout(r, 1350));
  if (!flow.isActiveRun(openingRunId) || flow.stage !== FLOW_STAGES.CLARIFY) return;
  document.body.classList.remove('soraya-contemplating');
  sorayaStatusDot.classList.remove('thinking');
  sorayaStage.awakenToFullBrightness('IDLE');

  // 5. 雙眼張開凝視後，對話框才平滑 fade in
  await new Promise((r) => setTimeout(r, 680));
  if (!flow.isActiveRun(openingRunId) || flow.stage !== FLOW_STAGES.CLARIFY) return;
  consultPanel.classList.remove('intro-hidden');

  // 6. 對話框浮現定位後，開場對話文字才開始逐字浮現
  await new Promise((r) => setTimeout(r, 780));
  if (!flow.isActiveRun(openingRunId) || flow.stage !== FLOW_STAGES.CLARIFY) return;
  startSorayaOpeningGreeting();
})();

// ==================== 8. 觸控／滑鼠與按鈕事件綁定 ====================
canvasEl.addEventListener('pointerdown', (e) => {
  if (!flow.isTableScene()) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();

  const pt = clientEventToTable(e.clientX, e.clientY);
  if (!pt) return;

  // 階段 3 (注入意念)：玩家按住中央牌組時綻放粉彩擴散波，同時上方說明框淡出；1 秒內重新按回可無縫延續冥想
  if (flow.stage === FLOW_STAGES.MEDITATE) {
    if (meditationState === 'DISSIPATING') return;
    const isNearCenterDeck =
      Math.abs(pt.x) <= CARD_WIDTH * 1.85 && Math.abs(pt.z) <= CARD_LENGTH * 1.45;
    if (isNearCenterDeck) {
      meditationHoldPointerId = e.pointerId;
      canvasEl.setPointerCapture(e.pointerId);
      meditationState = 'HOLDING';
      meditationReleaseTimer = 0;
      sound.setMeditationHold(true);
      meditationFingerUv.x = e.clientX / Math.max(1, window.innerWidth);
      meditationFingerUv.y = e.clientY / Math.max(1, window.innerHeight);
      if (meditationLayerEl) {
        meditationLayerEl.classList.add('is-holding', 'prompt-faded');
      }
    }
    return;
  }

  // 階段 6 (抽牌單張展示)：逐張翻開停頓期間輕點可加速；全部翻完歸位後點擊任一張牌可再度拿近翻看／放回
  if (flow.stage === FLOW_STAGES.SINGLE_REVEAL || physics.mode === 'REVEAL') {
    if (!hasAutoOpenedReading && (theater.stage === 'SEQUENTIAL_FLIP' || theater.stage === 'COMPLETE')) {
      theater.handleTap(pt.x, pt.z);
    }
    return;
  }

  // 階段 5 (抽牌)：抽齊最後一張牌的瞬間立即拒絕任何觸控與按下事件，防止殘留高亮金框
  if (physics.mode === 'FANNED' && (!physics.canDrawCards || postDrawStage !== 'NONE')) {
    return;
  }

  canvasEl.setPointerCapture(e.pointerId);
  physics.onPointerDown(e.pointerId, pt.x, pt.z, e.pointerType);
  if (physics.mode !== 'FANNED') {
    syncHudByMode();
  }
});

canvasEl.addEventListener('pointermove', (e) => {
  if (!flow.isTableScene()) return;
  if (flow.stage === FLOW_STAGES.MEDITATE) {
    if (e.pointerId === meditationHoldPointerId) {
      e.preventDefault();
      meditationFingerUv.x = e.clientX / Math.max(1, window.innerWidth);
      meditationFingerUv.y = e.clientY / Math.max(1, window.innerHeight);
    }
    return;
  }
  const pt = clientEventToTable(e.clientX, e.clientY);
  if (
    e.pointerType === 'mouse' &&
    physics.mode === 'FANNED' &&
    physics.canDrawCards &&
    postDrawStage === 'NONE' &&
    pt
  ) {
    physics.setHoverPoint(pt.x, pt.z);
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
  if (flow.stage === FLOW_STAGES.MEDITATE) {
    if (e.pointerId === meditationHoldPointerId) {
      meditationHoldPointerId = null;
      if (canvasEl.hasPointerCapture(e.pointerId)) {
        canvasEl.releasePointerCapture(e.pointerId);
      }
      if (meditationState === 'HOLDING') {
        meditationState = 'RELEASE_COUNTDOWN';
        meditationReleaseTimer = 0;
        sound.setMeditationHold(false);
      }
    }
    return;
  }
  if (!physics.pointers.has(e.pointerId)) {
    if (canvasEl.hasPointerCapture(e.pointerId)) {
      canvasEl.releasePointerCapture(e.pointerId);
    }
    return;
  }
  physics.onPointerUp(e.pointerId);
  if (canvasEl.hasPointerCapture(e.pointerId)) {
    canvasEl.releasePointerCapture(e.pointerId);
  }
  if (physics.mode !== 'FANNED') {
    syncHudByMode();
  }
}

window.addEventListener('blur', () => {
  if (flow.stage === FLOW_STAGES.MEDITATE && meditationState === 'HOLDING') {
    meditationHoldPointerId = null;
    meditationState = 'RELEASE_COUNTDOWN';
    meditationReleaseTimer = 0;
    sound.setMeditationHold(false);
  }
});

canvasEl.addEventListener('pointerup', handlePointerEnd);
canvasEl.addEventListener('pointercancel', handlePointerEnd);

window.addEventListener('contextmenu', (e) => {
  if (flow.isTableScene()) e.preventDefault();
});
document.addEventListener('gesturestart', (e) => e.preventDefault());

btnSecondary.addEventListener('click', () => {
  if (flow.stage === FLOW_STAGES.SHUFFLE) {
    sound.playUiClick('soft');
    // 洗牌階段點擊「重新提問」-> 回到階段 2 (釐清問題)
    enterStage2Clarify({ playGreeting: true });
  } else if (flow.stage === FLOW_STAGES.DRAW && physics.mode === 'FANNED') {
    if (!physics.canDrawCards || postDrawStage !== 'NONE') return;
    // 抽牌中途點擊「重新洗牌」-> 回到階段 4 (洗牌)
    vignetteEl.classList.remove('active');
    deckDismissProgress = 0;
    postDrawStage = 'NONE';
    postDrawTimer = 0;
    highlightMesh.visible = false;
    physics.restoreAllDrawnCards();
    physics.canDrawCards = true;
    theater.resetWithSpread(currentSpread);
    flow.transitionTo(FLOW_STAGES.SHUFFLE);
    physics.gatherToStack(false);
    statusHint.textContent = '重新收牌並打散…';
    flow.setTimeout(() => {
      if (flow.stage === FLOW_STAGES.SHUFFLE) {
        physics.scatterDeck();
      }
    }, 520);
  }
});

btnPrimary.addEventListener('click', () => {
  if (flow.stage === FLOW_STAGES.SHUFFLE) {
    if (physics.mode === 'STACKED') {
      physics.scatterDeck();
    } else if (physics.mode === 'SHUFFLING') {
      // 由階段 4 (洗牌) 進入階段 5 (抽牌)
      enterStage5Draw();
    }
  } else if (
    flow.stage === FLOW_STAGES.DRAW &&
    physics.mode === 'FANNED' &&
    physics.canDrawCards &&
    postDrawStage === 'NONE'
  ) {
    // 階段 5 (3D 弧形命運轉盤)：確認抽出中央高亮牌
    physics.confirmCarouselSelection();
  } else if (
    (flow.stage === FLOW_STAGES.SINGLE_REVEAL || physics.mode === 'REVEAL') &&
    theater.stage === 'COMPLETE' &&
    !hasAutoOpenedReading
  ) {
    // 階段 6 全部翻完歸位後點擊「✦ 開始解讀」-> 淡出全黑進入階段 7 完整結果解析
    sound.playUiClick('gold');
    hasAutoOpenedReading = true;
    theater.closeInspect();
    btnPrimary.style.display = 'none';
    transitionStage6ToStage7WithBlackFade();
  }
});

// ==================== 9. 渲染迴圈 ====================
const dummyObj = new THREE.Object3D();
const shadowDummy = new THREE.Object3D();
const hiddenMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
const WORLD_X_AXIS = new THREE.Vector3(1, 0, 0);
const WORLD_Y_AXIS = new THREE.Vector3(0, 1, 0);
const WORLD_Z_AXIS = new THREE.Vector3(0, 0, 1);
const qYawTmp = new THREE.Quaternion();
const qBankTmp = new THREE.Quaternion();
const qPitchTmp = new THREE.Quaternion();
const tempInstColor = new THREE.Color(1, 1, 1);
for (let i = 0; i < MAX_CARDS; i++) {
  cardInstanced.setColorAt(i, tempInstColor);
}
if (cardInstanced.instanceColor) {
  cardInstanced.instanceColor.needsUpdate = true;
}
const renderSlotPool = Array.from({ length: MAX_CARDS }, () => ({
  cardIdx: 0,
  rx: 0,
  ry: 0,
  rz: 0,
  rAngle: 0,
  rTiltX: 0,
  rTiltZ: 0,
  wBankZ: 0,
  wPitchX: 0,
  cScale: 1,
  scaleY: 1,
  shade: 1,
  alpha: 1
}));
const activeRenderSlots = [];
let prevTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);

  const dt = (now - prevTime) / 1000;
  prevTime = now;

  // 若目前處於索拉雅對坐帳篷階段（1_LOADING / 2_CLARIFY / 7_FULL_READING），更新 2.5D 舞台並暫停底層 3D 渲染節省效能
  if (flow.isSanctuaryScene()) {
    sorayaStage.update(dt, now);
    return;
  }

  physics.step(dt);

  // 同步驅動「扇形展開後鏡頭推進靠近牌扇／抽齊退場時鏡頭平滑拉回全桌面」真實 3D 運鏡
  let targetCamBlend = 0;
  if (physics.mode === 'FANNING' || physics.mode === 'GATHERING') {
    targetCamBlend = physics.fanZoomProgress || 0;
  } else if (physics.mode === 'FANNED') {
    if (postDrawStage === 'NONE' || postDrawStage === 'WAIT_CARD_EXIT') {
      targetCamBlend = 1;
    } else if (postDrawStage === 'DISMISS_DECK') {
      const pullOutU = Math.max(0, Math.min(1, (deckDismissProgress - 0.18) / 0.82));
      targetCamBlend = 1 - pullOutU * pullOutU * (3 - 2 * pullOutU);
    } else {
      targetCamBlend = 0;
    }
  }
  if (Math.abs(targetCamBlend - drawCameraBlend) > 0.0001) {
    applyDrawCameraZoom(targetCamBlend);
    if (physics.mode === 'FANNING') {
      borderLineMat.opacity = 0.12 * (1 - drawCameraBlend);
    }
  }

  theater.update(dt, now);

  const activeCount = physics.activeCount;
  const clampedFrameDt = Math.min(dt, 0.05);

  if (physics.mode === 'SHUFFLING') {
    let movingCount = 0;
    let speedSum = 0;
    for (let i = 0; i < activeCount; i++) {
      const c = physics.cards[i];
      if (c.isDrawn) continue;
      const sp = Math.hypot(c.vx, c.vz);
      if (sp > 0.08) {
        movingCount++;
        speedSum += sp;
      }
    }
    sound.updateShuffleFriction(movingCount > 0 ? speedSum / movingCount : 0, movingCount);
  } else if (sound.shuffleGain && sound.shuffleGain.gain.value > 0.0005) {
    sound.updateShuffleFriction(0, 0);
  }

  // 階段 3 (注入意念) 更新：按住綻放溫柔呼吸幻光 -> 放開滿 1 秒後光暈散去並無縫進入階段 4 (洗牌)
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
        sound.playMeditationBloom();
        enterStage4Shuffle();
      }
      if (meditationScatterTriggered && meditationAuraAlpha <= 0.005) {
        stopMeditationRitual();
      }
    }
  }

  // 階段 5 -> 階段 6 過渡：最後一張抽出牌收妥後，剩餘卡牌往下散落出畫面，接著進入階段 6 (抽牌單張展示)
  if (postDrawStage === 'WAIT_CARD_EXIT') {
    if (theater.areAllDrawnCardsCollected()) {
      postDrawTimer += clampedFrameDt;
      if (postDrawTimer >= 0.08) {
        prepareDeckScatterDown();
        postDrawStage = 'DISMISS_DECK';
        postDrawTimer = 0;
        deckDismissProgress = 0.001;
        syncHudByMode();
      }
    }
  } else if (postDrawStage === 'DISMISS_DECK') {
    deckDismissElapsed += clampedFrameDt;
    deckDismissProgress = Math.min(1, deckDismissElapsed / Math.max(0.2, deckDismissMaxDuration));
    if (deckDismissProgress >= 1) {
      cardInstanced.visible = false;
      shadowInstanced.visible = false;
      debugInstanced.visible = false;
      postDrawStage = 'PRE_REVEAL_PAUSE';
      postDrawTimer = 0;
    }
  } else if (postDrawStage === 'PRE_REVEAL_PAUSE') {
    postDrawTimer += clampedFrameDt;
    if (postDrawTimer >= 0.18) {
      postDrawStage = 'NONE';
      enterStage6SingleReveal();
    }
  }

  if (cardInstanced.visible) {
    const isScatteringOut = deckDismissProgress > 0;
    const isFanWheelMode =
      physics.mode === 'FANNED' || physics.mode === 'FANNING' || physics.mode === 'GATHERING';

    activeRenderSlots.length = 0;

    for (let i = 0; i < MAX_CARDS; i++) {
      const c = physics.cards[i];
      const cScale = c.renderScale ?? 1.0;
      let cAlpha = isFanWheelMode || isScatteringOut ? (c.cardAlpha ?? 1.0) : 1.0;
      if (i >= activeCount || c.isDrawn || cScale <= 0.015 || cAlpha <= 0.006) {
        continue;
      }

      let rx = c.x;
      let ry = c.y;
      let rz = c.z;
      let rAngle = c.angle;
      let rTiltX = c.tiltX;
      let rTiltZ = c.tiltZ;
      let wBankZ = c.worldBankZ || 0;
      let wPitchX = c.worldPitchX || 0;
      let shade = 1.0;
      let scaleY = 1.0;

      if (isScatteringOut) {
        // 抽完牌陣後，拱扇上可見剩餘卡牌維持原本嚴格對稱 Y 層次，零初速往下飄落並同步柔和 Fade-out
        const spec = deckScatterOutSpecs[i];
        if (!spec) continue;
        ry = c.y;
        rTiltX = 0;
        rTiltZ = 0;
        shade = c.depthShade ?? 1.0;
        scaleY = 0.28;

        const u = Math.max(
          0,
          Math.min(1, (deckDismissElapsed - spec.delay) / Math.max(0.1, spec.duration))
        );
        const easeZ = 0.58 * (1 - Math.cos(u * Math.PI * 0.5)) + 0.42 * (u * u);
        const easeLateral = u * u * (3 - 2 * u);
        const swayX = spec.swayAmp * Math.sin(u * Math.PI * 1.15);

        rx = c.x + spec.dx * easeLateral + swayX;
        rz = c.z + spec.dz * easeZ;
        rAngle = c.angle + spec.spinYaw * easeLateral;
        wBankZ *= 1 - 0.35 * easeLateral;
        cAlpha *= Math.max(0, 1 - easeZ * 0.92);
        if (cAlpha <= 0.006) continue;
      } else if (meditationAuraAlpha > 0.002 && physics.mode === 'STACKED') {
        ry +=
          meditationAuraAlpha *
          (0.006 + 0.008 * (0.5 - 0.5 * Math.cos(meditationElapsed * 1.48))) *
          (i / Math.max(1, activeCount));
      } else if (
        physics.mode === 'FANNED' ||
        physics.mode === 'FANNING' ||
        physics.mode === 'SHUFFLING'
      ) {
        scaleY = 0.28;
      }

      if (isFanWheelMode && !isScatteringOut) {
        shade = c.depthShade ?? 1.0;
      }

      const rec = renderSlotPool[i];
      rec.cardIdx = i;
      rec.rx = rx;
      rec.ry = ry;
      rec.rz = rz;
      rec.rAngle = rAngle;
      rec.rTiltX = rTiltX;
      rec.rTiltZ = rTiltZ;
      rec.wBankZ = wBankZ;
      rec.wPitchX = wPitchX;
      rec.cScale = cScale;
      rec.scaleY = scaleY;
      rec.shade = shade;
      rec.alpha = cAlpha;
      activeRenderSlots.push(rec);
    }

    // 關鍵嚴格 Z-Order 排序：依真實 3D 高度 ry 由低至高（由遠而近）排序 InstancedMesh 繪製槽位，
    // 確保半透明 Fade-out 尾端牌永遠先畫在底層、中央主牌永遠最後畫在最頂層，100% 杜絕穿插與半透明遮擋瑕疵！
    activeRenderSlots.sort((a, b) => a.ry - b.ry || a.cardIdx - b.cardIdx);

    const visCount = activeRenderSlots.length;
    for (let slot = 0; slot < visCount; slot++) {
      const rec = activeRenderSlots[slot];

      dummyObj.position.set(rec.rx, rec.ry, rec.rz);
      if (Math.abs(rec.wBankZ) > 0.0005 || Math.abs(rec.wPitchX) > 0.0005) {
        qYawTmp.setFromAxisAngle(WORLD_Y_AXIS, rec.rAngle);
        qBankTmp.setFromAxisAngle(WORLD_Z_AXIS, rec.wBankZ);
        qPitchTmp.setFromAxisAngle(WORLD_X_AXIS, rec.wPitchX);
        dummyObj.quaternion.copy(qPitchTmp).multiply(qBankTmp).multiply(qYawTmp);
      } else {
        dummyObj.rotation.set(rec.rTiltX, rec.rAngle, rec.rTiltZ, 'YXZ');
      }
      dummyObj.scale.set(rec.cScale, rec.scaleY, rec.cScale);
      dummyObj.updateMatrix();
      cardInstanced.setMatrixAt(slot, dummyObj.matrix);
      cardAlphaArray[slot] = rec.alpha;

      if (Math.abs(rec.shade - 1.0) > 0.002) {
        const warmMix = Math.min(1, Math.max(0, (rec.shade - 0.40) / 0.65));
        const rCol = rec.shade * (0.91 + 0.10 * warmMix);
        const gCol = rec.shade * (0.90 + 0.095 * warmMix);
        const bCol = rec.shade * (1.07 - 0.09 * warmMix);
        tempInstColor.setRGB(rCol, gCol, bCol);
      } else {
        tempInstColor.setRGB(1, 1, 1);
      }
      cardInstanced.setColorAt(slot, tempInstColor);

      if (debugInstanced.visible) {
        const deckId = physics.cards[rec.cardIdx].deckId;
        cellOffsets[slot * 2] = deckId % debugAtlas.cols;
        cellOffsets[slot * 2 + 1] = Math.floor(deckId / debugAtlas.cols);
        debugInstanced.setMatrixAt(slot, dummyObj.matrix);
      }

      const shadowOffset = Math.min(0.24, rec.ry * 0.28);
      shadowDummy.position.set(rec.rx + shadowOffset * 0.62, 0.0032, rec.rz + shadowOffset);
      shadowDummy.rotation.set(0, rec.rAngle, 0);
      const sScale = (1.0 + Math.min(0.085, rec.ry * 0.11)) * rec.cScale;
      shadowDummy.scale.set(sScale, 1, sScale);
      shadowDummy.updateMatrix();
      shadowInstanced.setMatrixAt(slot, shadowDummy.matrix);
      shadowAlphaArray[slot] = rec.alpha;
    }

    for (let slot = visCount; slot < MAX_CARDS; slot++) {
      cardInstanced.setMatrixAt(slot, hiddenMatrix);
      shadowInstanced.setMatrixAt(slot, hiddenMatrix);
      cardAlphaArray[slot] = 0;
      shadowAlphaArray[slot] = 0;
      if (debugInstanced.visible) {
        debugInstanced.setMatrixAt(slot, hiddenMatrix);
      }
    }

    cardInstanced.instanceMatrix.needsUpdate = true;
    cardAlphaAttr.needsUpdate = true;
    if (cardInstanced.instanceColor) {
      cardInstanced.instanceColor.needsUpdate = true;
    }
    shadowInstanced.instanceMatrix.needsUpdate = true;
    shadowAlphaAttr.needsUpdate = true;
    if (debugInstanced.visible) {
      cellAttr.needsUpdate = true;
      debugInstanced.instanceMatrix.needsUpdate = true;
    }
  }

  // 更新 3D 弧形命運轉盤正中央聚光主牌的金色呼吸光框（同步跟隨主牌懸浮高度、立體傾角與放大倍率）
  const hl = physics.highlightedCard;
  if (
    (physics.mode === 'FANNED' || physics.mode === 'FANNING') &&
    physics.canDrawCards &&
    postDrawStage === 'NONE' &&
    deckDismissProgress <= 0 &&
    hl &&
    !hl.isDrawn &&
    hl.borderGlow > 0.006 &&
    (hl.renderScale ?? 1.0) > 0.05
  ) {
    highlightMesh.visible = true;
    highlightMesh.position.set(hl.x, hl.y + CARD_THICKNESS * 0.28 + 0.0015, hl.z);
    qYawTmp.setFromAxisAngle(WORLD_Y_AXIS, hl.angle);
    qBankTmp.setFromAxisAngle(WORLD_Z_AXIS, hl.worldBankZ || 0);
    qPitchTmp.setFromAxisAngle(WORLD_X_AXIS, hl.worldPitchX || 0);
    highlightMesh.quaternion.copy(qPitchTmp).multiply(qBankTmp).multiply(qYawTmp);
    const glow = Math.min(1, hl.borderGlow);
    const subtleBreath = 0.96 + 0.04 * Math.sin(now * 0.0065);
    const hlScale = (0.992 + glow * 0.016) * (hl.renderScale ?? 1.0);
    highlightMesh.scale.set(hlScale, 1, hlScale);
    highlightMat.opacity = Math.min(1.0, glow * 0.98 * subtleBreath);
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
