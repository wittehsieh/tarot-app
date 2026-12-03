import * as THREE from 'three';
import {
  createTarotBackTextures,
  createTableTexture,
  createCardShadowTexture,
  createCardHighlightTexture,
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

const MAX_CARDS = 78;

// ==================== 1. 初始化場景、相機與渲染器 ====================
const container = document.getElementById('canvas-container');
const statusHint = document.getElementById('status-hint');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#0d0814');

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 3.5, 26);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
container.appendChild(renderer.domElement);

// ==================== 2. 燈光配置（溫暖燭光 + 星月冷光邊緣反光） ====================
const ambientLight = new THREE.AmbientLight('#cbb8e8', 1.15);
scene.add(ambientLight);

const mainSpot = new THREE.DirectionalLight('#ffe4b5', 2.4);
mainSpot.position.set(2.2, 11.5, 3.8);
scene.add(mainSpot);

const rimLight = new THREE.DirectionalLight('#90a8ff', 0.9);
rimLight.position.set(-4.5, 8.0, -5.0);
scene.add(rimLight);

// ==================== 3. 絲絨牌桌與邊界框線 ====================
const tableTex = createTableTexture();
const tableGeo = new THREE.PlaneGeometry(26, 26);
tableGeo.rotateX(-Math.PI / 2);
const tableMat = new THREE.MeshStandardMaterial({
  map: tableTex,
  roughness: 0.92,
  metalness: 0.05
});
const tableMesh = new THREE.Mesh(tableGeo, tableMat);
tableMesh.position.y = 0;
scene.add(tableMesh);

// 桌面有效範圍淡金內框（隨螢幕比例自動縮放，標示防飛出邊界）
const borderLineMat = new THREE.LineBasicMaterial({
  color: '#d8ab58',
  transparent: true,
  opacity: 0.28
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

// ==================== 4. 塔羅牌 InstancedMesh 與柔和接觸陰影 ====================
const { colorTex, metalTex } = createTarotBackTextures();
const cardGeo = createRoundedCardGeometry(CARD_WIDTH, CARD_LENGTH, CARD_THICKNESS, CARD_CORNER_R);
const cardMat = new THREE.MeshStandardMaterial({
  map: colorTex,
  metalnessMap: metalTex,
  metalness: 0.62,
  roughness: 0.36
});

const cardInstanced = new THREE.InstancedMesh(cardGeo, cardMat, MAX_CARDS);
cardInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
cardInstanced.frustumCulled = false;
cardInstanced.renderOrder = 2;
scene.add(cardInstanced);

// 接觸陰影 InstancedMesh（1 個 Draw Call 呈現立體層次，手機零負擔）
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

// 測試驗證用：78 張牌號 (01~78) 與正逆位 (↑/↓) 圖集疊層（單一 Draw Call，預設隱藏）
const debugAtlas = createDebugCardAtlas(MAX_CARDS);
const debugGeo = new THREE.PlaneGeometry(CARD_WIDTH * 0.92, CARD_LENGTH * 0.94);
debugGeo.rotateX(-Math.PI / 2);
debugGeo.translate(0, CARD_THICKNESS * 0.5 + 0.00025, 0);

const cellOffsets = new Float32Array(MAX_CARDS * 2);
for (let i = 0; i < MAX_CARDS; i++) {
  cellOffsets[i * 2] = i % debugAtlas.cols;
  cellOffsets[i * 2 + 1] = Math.floor(i / debugAtlas.cols);
}
debugGeo.setAttribute('aCell', new THREE.InstancedBufferAttribute(cellOffsets, 2));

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

// 扇形預選抽牌時的金色微光高亮外框（深度測試開啟，自然受上層牌遮擋且清楚標示要抽的那張牌）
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

// ==================== 5. 物理系統與指尖碰撞體視覺物件 ====================
const physics = new TarotShufflePhysics(MAX_CARDS);
let showColliderVisual = true;

// 建立可複用的碰撞體光圈池（支援手機多指同時洗牌）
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

function updateCameraAndBounds() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const aspect = w / Math.max(1, h);

  camera.aspect = aspect;

  // 針對直向手機螢幕自動拉高相機距離，確保 78 張牌有寬敞的洗牌空間
  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const minWorldWidth = 5.6;
  const minWorldHeight = 7.4;

  const distForHeight = minWorldHeight / (2 * Math.tan(vFovRad / 2));
  const distForWidth = minWorldWidth / (2 * Math.tan(vFovRad / 2) * aspect);
  const camDist = Math.max(9.2, distForHeight, distForWidth);

  // 略帶 7° 微傾視角讓燙金牌邊與金屬光澤更立體，同時維持近乎正俯視的精準操控感
  const tiltRad = THREE.MathUtils.degToRad(7);
  camera.position.set(0, Math.cos(tiltRad) * camDist, Math.sin(tiltRad) * camDist);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();

  // 量測畫面上下左右安全可視範圍（避開頂部標題與底部按鈕）
  const rightHit = screenNdcToTable(0.94, 0);
  const topHit = screenNdcToTable(0, 0.80);
  const bottomHit = screenNdcToTable(0, -0.80);

  const visibleHalfX = rightHit ? Math.abs(rightHit.x) : 2.8;
  const visibleHalfZ = topHit && bottomHit
    ? Math.min(Math.abs(topHit.z), Math.abs(bottomHit.z))
    : 3.6;

  physics.setBounds(visibleHalfX, visibleHalfZ);

  // 更新桌面防飛出提示內框
  const frameX = physics.bounds.halfX + CARD_WIDTH * 0.52;
  const frameZ = physics.bounds.halfZ + CARD_LENGTH * 0.52;
  borderLine.scale.set(frameX, 1, frameZ);

  renderer.setSize(w, h);
}

function screenNdcToTable(ndcX, ndcY) {
  tempNdc.set(ndcX, ndcY);
  raycaster.setFromCamera(tempNdc, camera);
  const hit = raycaster.ray.intersectPlane(tablePlane, new THREE.Vector3());
  return hit;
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

window.addEventListener('resize', updateCameraAndBounds);
updateCameraAndBounds();

// ==================== 7. 滑鼠與手機多點觸控事件 (Pointer Events) ====================
const canvasEl = renderer.domElement;
let autoScatterTimer = null;

const btnSecondary = document.getElementById('btn-secondary');
const btnPrimary = document.getElementById('btn-primary');
const spreadQuickSwitch = document.getElementById('spread-quick-switch');
const allSpreadBtns = document.querySelectorAll('[data-spread]');
const tuningPanel = document.getElementById('tuning-panel');
const toggleTuningBtn = document.getElementById('toggle-tuning-btn');
const closeTuningBtn = document.getElementById('close-tuning-btn');
const btnResetParams = document.getElementById('btn-reset-params');

let pendingScatterTimeout = null;

function syncSpreadButtons() {
  for (const btn of allSpreadBtns) {
    btn.classList.toggle('active', btn.dataset.spread === physics.spreadStyle);
  }
}

for (const btn of allSpreadBtns) {
  btn.addEventListener('click', () => {
    const style = btn.dataset.spread;
    physics.setSpreadStyle(style);
    syncSpreadButtons();
    syncHudByMode();
  });
}

function syncHudByMode() {
  const mode = physics.mode;
  const showQuickSwitch = mode === 'FANNED' || mode === 'FANNING';
  spreadQuickSwitch.classList.toggle('hidden', !showQuickSwitch);

  if (mode === 'STACKED') {
    statusHint.textContent = '點擊牌堆或下方「打散牌堆」，將塔羅牌攤開洗牌';
    btnSecondary.textContent = '展開牌陣';
    btnPrimary.textContent = '✦ 打散牌堆';
    borderLineMat.opacity = 0.24;
  } else if (mode === 'SHUFFLING') {
    statusHint.textContent = '搓牌完成後，點擊下方「✦ 收牌並展開」陳列抽牌';
    btnSecondary.textContent = '重新打散';
    btnPrimary.textContent = '✦ 收牌並展開';
    borderLineMat.opacity = 0.28;
  } else if (mode === 'GATHERING' || mode === 'STACK_PAUSE') {
    statusHint.textContent = '正在收攏塔羅牌並整理正逆位…';
    borderLineMat.opacity = 0.16;
  } else if (mode === 'FANNING') {
    statusHint.textContent =
      physics.spreadStyle === 'wheel'
        ? '正在展開大轉盤滑動扇形…'
        : '正在展開多排階梯微拱牌列…';
    borderLineMat.opacity = 0.10;
  } else if (mode === 'FANNED') {
    statusHint.textContent =
      physics.spreadStyle === 'wheel'
        ? '左右滑動可轉動全副 78 張牌；輕點或上拉單張牌即可抽出預覽'
        : '手指在任一排橫向滑過可波動選牌，停在目標牌上即抽出預覽';
    btnSecondary.textContent = '重播展開';
    btnPrimary.textContent = '✦ 重新洗牌';
    borderLineMat.opacity = 0.10;
  }
}

physics.onModeChange = () => {
  syncHudByMode();
};

canvasEl.addEventListener('pointerdown', (e) => {
  // 僅左鍵或觸控筆/手指
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();

  if (autoScatterTimer) {
    clearTimeout(autoScatterTimer);
    autoScatterTimer = null;
  }

  canvasEl.setPointerCapture(e.pointerId);
  const pt = clientEventToTable(e.clientX, e.clientY);
  if (!pt) return;

  physics.onPointerDown(e.pointerId, pt.x, pt.z);
  syncHudByMode();
});

canvasEl.addEventListener('pointermove', (e) => {
  const pt = clientEventToTable(e.clientX, e.clientY);
  if (e.pointerType === 'mouse' && physics.mode === 'FANNED' && pt) {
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
  if (!physics.pointers.has(e.pointerId)) return;
  physics.onPointerUp(e.pointerId);
  if (canvasEl.hasPointerCapture(e.pointerId)) {
    canvasEl.releasePointerCapture(e.pointerId);
  }
}

canvasEl.addEventListener('pointerup', handlePointerEnd);
canvasEl.addEventListener('pointercancel', handlePointerEnd);

// 電腦版滾輪／觸控板雙指滑動也可順暢轉動大轉盤扇形
canvasEl.addEventListener(
  'wheel',
  (e) => {
    if (physics.mode === 'FANNED' && physics.spreadStyle === 'wheel') {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      physics.scrollWheelBy(delta * 0.025);
    }
  },
  { passive: false }
);

// 防止手機長按跳出選單或雙指縮放頁面
window.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

function triggerReshuffle() {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);

  if (physics.mode === 'STACKED') {
    physics.scatterDeck();
  } else {
    physics.gatherToStack(false);
    statusHint.textContent = '重新收牌並打散…';
    pendingScatterTimeout = setTimeout(() => {
      physics.scatterDeck();
    }, 520);
  }
}

btnSecondary.addEventListener('click', () => {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);

  if (physics.mode === 'SHUFFLING') {
    // 洗牌中點左側「重新打散」
    triggerReshuffle();
  } else {
    // 成疊或已扇形展開時：執行／重播「收牌 -> 扇形展開」
    physics.gatherAndFan();
  }
});

btnPrimary.addEventListener('click', () => {
  if (autoScatterTimer) clearTimeout(autoScatterTimer);
  if (pendingScatterTimeout) clearTimeout(pendingScatterTimeout);

  if (physics.mode === 'SHUFFLING') {
    // 洗牌完成 -> 收牌成疊並扇形展開！
    physics.gatherAndFan();
  } else {
    // 成疊或扇形狀態 -> 重新打散洗牌
    triggerReshuffle();
  }
});

syncHudByMode();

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

const chkShowCollider = document.getElementById('inp-showCollider');
chkShowCollider.addEventListener('change', () => {
  showColliderVisual = chkShowCollider.checked;
});

const chkShowDebug = document.getElementById('inp-showDebug');
chkShowDebug.addEventListener('change', () => {
  debugInstanced.visible = chkShowDebug.checked;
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

// 進場展示：先呈現背面朝上整齊一疊塔羅牌 0.85 秒，接著自動打散成一攤供玩家直接體驗搓牌！
autoScatterTimer = setTimeout(() => {
  if (physics.mode === 'STACKED') {
    physics.scatterDeck();
  }
}, 850);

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

  const activeCount = physics.activeCount;

  // 更新 78 張塔羅牌與接觸陰影矩陣
  for (let i = 0; i < MAX_CARDS; i++) {
    if (i >= activeCount) {
      cardInstanced.setMatrixAt(i, hiddenMatrix);
      shadowInstanced.setMatrixAt(i, hiddenMatrix);
      debugInstanced.setMatrixAt(i, hiddenMatrix);
      continue;
    }

    const c = physics.cards[i];
    dummyObj.position.set(c.x, c.y, c.z);
    dummyObj.rotation.set(c.tiltX, c.angle, c.tiltZ, 'YXZ');
    dummyObj.updateMatrix();
    cardInstanced.setMatrixAt(i, dummyObj.matrix);
    if (debugInstanced.visible) {
      debugInstanced.setMatrixAt(i, dummyObj.matrix);
    }

    // 陰影貼在桌面上，隨高度微幅偏移，營造懸浮與疊牌厚度感
    const shadowOffset = Math.min(0.08, c.y * 0.35);
    shadowDummy.position.set(c.x + shadowOffset * 0.6, 0.0015, c.z + shadowOffset);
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

  // 更新扇形預選抽牌金色微光外框
  const hl = physics.highlightedCard;
  if (physics.mode === 'FANNED' && hl && hl.fanPull > 0.05) {
    highlightMesh.visible = true;
    highlightMesh.position.set(hl.x, hl.y + CARD_THICKNESS * 0.5 + 0.0004, hl.z);
    highlightMesh.rotation.set(0, hl.angle, 0);
    const pullRatio = Math.min(1, hl.fanPull / Math.max(0.2, physics.params.fanPullDist));
    highlightMat.opacity = 0.85 * pullRatio;
  } else {
    highlightMesh.visible = false;
  }

  // 更新指尖碰撞體光圈視覺（僅在搓牌階段顯示大推牌光圈，扇形階段改由卡牌滑出波紋回饋）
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

      // 若壓住了某張牌，中心亮點呈現琥珀金吸附狀態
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
