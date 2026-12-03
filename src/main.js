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
import { pickRandomSpread } from './spreads.js';
import { RevealTheater } from './revealTheater.js';

const MAX_CARDS = 78;

// ==================== 1. 初始化場景、相機與渲染器 ====================
const container = document.getElementById('canvas-container');
const spreadTitleEl = document.getElementById('spread-title');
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

// 載入真實大理石金紋桌布與古典巴洛克牌背貼圖
const texLoader = new THREE.TextureLoader();
texLoader.load('./assets/cards/desktop_web.jpg', (tex) => {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tableMat.map = tex;
  tableMat.needsUpdate = true;
});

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

texLoader.load('./assets/cards/card_back_web.jpg', (tex) => {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cardMat.map = tex;
  cardMat.needsUpdate = true;
});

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

// ==================== 7. 牌陣隨機抽選與完整占卜流程控制 ====================
const canvasEl = renderer.domElement;
const btnSecondary = document.getElementById('btn-secondary');
const btnPrimary = document.getElementById('btn-primary');
const tuningPanel = document.getElementById('tuning-panel');
const toggleTuningBtn = document.getElementById('toggle-tuning-btn');
const closeTuningBtn = document.getElementById('close-tuning-btn');
const btnResetParams = document.getElementById('btn-reset-params');

let currentSpread = null;
let autoScatterTimer = null;
let pendingScatterTimeout = null;
let deckDismissProgress = 0; // 0 = 正常顯示牌海, 0..1 = 抽齊後牌海柔和退場
// 'NONE' | 'WAIT_CARD_EXIT' | 'DISMISS_DECK' | 'PRE_REVEAL_PAUSE'
let postDrawStage = 'NONE';
let postDrawTimer = 0;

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
  renderSlotPills();

  btnSecondary.style.display = '';
  btnPrimary.style.display = '';

  if (mode === 'STACKED') {
    statusHint.textContent = `${currentSpread.desc} · 點擊牌堆或「打散洗牌」開始`;
    btnSecondary.textContent = '換個牌陣';
    btnPrimary.textContent = '✦ 打散洗牌';
    borderLineMat.opacity = 0.20;
  } else if (mode === 'SHUFFLING') {
    statusHint.textContent = `默想問題並搓洗塔羅牌，完成後點擊下方「✦ 收牌並展開」`;
    btnSecondary.textContent = '換個牌陣';
    btnPrimary.textContent = '✦ 收牌並展開';
    borderLineMat.opacity = 0.24;
  } else if (mode === 'GATHERING' || mode === 'STACK_PAUSE') {
    statusHint.textContent = '正在依桌面位置收攏塔羅牌並整理正逆位…';
    borderLineMat.opacity = 0.14;
  } else if (mode === 'FANNING') {
    statusHint.textContent = '正在展開牌列，準備依序抽取牌陣…';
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
    if (theater.stage === 'INTRO_DIM') {
      statusHint.textContent = '牌陣已就位，聚光燈準備揭曉牌面…';
      btnSecondary.style.display = 'none';
      btnPrimary.style.display = 'none';
    } else if (theater.stage === 'SEQUENTIAL_FLIP') {
      const idx = theater.currentRevealIdx;
      const slot = currentSpread.slots[Math.min(idx, totalSlots - 1)];
      statusHint.textContent = `正在揭曉第 ${idx + 1}/${totalSlots} 張【${slot.label}】（輕點畫面可加速）`;
      btnSecondary.style.display = 'none';
      btnPrimary.style.display = 'none';
    } else if (theater.stage === 'COMPLETE') {
      statusHint.textContent = '全部揭曉完成！點擊桌上任一張牌可拿近細看';
      btnSecondary.style.display = 'none';
      btnPrimary.textContent = '✦ 隨機新牌陣・再測一局';
    }
  }
}

/**
 * 開啟全新一局（隨機抽選新牌陣 -> 恢復燈光與 78 張牌 -> 打散洗牌）
 */
function startNewRandomRound(immediateScatter = true) {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);

  currentSpread = pickRandomSpread(currentSpread ? currentSpread.id : null);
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

  if (immediateScatter) {
    physics.initNeatStack();
    syncHudByMode();
    autoScatterTimer = setTimeout(() => {
      if (physics.mode === 'STACKED') {
        physics.scatterDeck();
      }
    }, 550);
  } else {
    physics.initNeatStack();
    syncHudByMode();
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

// 初始化第一局隨機牌陣！
const chkShowCollider = document.getElementById('inp-showCollider');
const chkShowDebug = document.getElementById('inp-showDebug');

startNewRandomRound(false);
autoScatterTimer = setTimeout(() => {
  if (physics.mode === 'STACKED') {
    physics.scatterDeck();
  }
}, 850);

// ==================== 8. 觸控／滑鼠與按鈕事件綁定 ====================
canvasEl.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();

  if (autoScatterTimer) {
    clearTimeout(autoScatterTimer);
    autoScatterTimer = null;
  }

  const pt = clientEventToTable(e.clientX, e.clientY);
  if (!pt) return;

  // 若在開牌劇場階段，交由劇場處理（加速停頓或點擊牌面放大端詳）
  if (physics.mode === 'REVEAL') {
    theater.handleTap(pt.x, pt.z);
    return;
  }

  canvasEl.setPointerCapture(e.pointerId);
  physics.onPointerDown(e.pointerId, pt.x, pt.z, e.pointerType);
  syncHudByMode();
});

canvasEl.addEventListener('pointermove', (e) => {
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
  if (!physics.pointers.has(e.pointerId)) return;
  physics.onPointerUp(e.pointerId);
  if (canvasEl.hasPointerCapture(e.pointerId)) {
    canvasEl.releasePointerCapture(e.pointerId);
  }
  syncHudByMode();
}

canvasEl.addEventListener('pointerup', handlePointerEnd);
canvasEl.addEventListener('pointercancel', handlePointerEnd);

window.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

btnSecondary.addEventListener('click', () => {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);

  if (physics.mode === 'STACKED' || physics.mode === 'SHUFFLING') {
    // 換一個隨機牌陣並重新打散
    startNewRandomRound(true);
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

  if (physics.mode === 'STACKED') {
    physics.scatterDeck();
  } else if (physics.mode === 'SHUFFLING') {
    physics.gatherAndFan();
  } else if (physics.mode === 'REVEAL') {
    // 開牌結束 -> 隨機換下一個牌陣再玩一局！
    startNewRandomRound(true);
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

  physics.step(dt);
  theater.update(dt, now);

  const activeCount = physics.activeCount;
  const clampedFrameDt = Math.min(dt, 0.05);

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

      // 未抽的牌向中央微攏並直接往正上方 (-Z) 移出畫面外，維持真實牌面原尺寸
      const rx = c.x * (1 - dismissEase * 0.42);
      const rz = c.z - dismissEase * sweepUpDist;

      dummyObj.position.set(rx, c.y, rz);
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
