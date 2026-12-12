import * as THREE from 'three';
import { TAROT_DECK } from './spreads.js';
import { CARD_WIDTH, CARD_LENGTH, CARD_THICKNESS } from './physics.js';
import { getCardShortMeaningZh } from './sorayaEngine.js';

const SLOT_FRAME_W = CARD_WIDTH + 0.14;
const SLOT_FRAME_L = CARD_LENGTH + 0.14;

const SLOT_FRAME_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SLOT_FRAME_FRAG = `
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uCrossed;
  varying vec2 vUv;

  void main() {
    if (uReveal <= 0.001 || uOpacity <= 0.001) discard;
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a <= 0.004) discard;

    // 確保無論直放或塞爾特十字橫置框 (RY=+90°)，皆嚴格由螢幕上方(-Z)往下方(+Z)柔和浮現
    float topDist = uCrossed > 0.5 ? (1.0 - vUv.x) : (1.0 - vUv.y);
    float feather = 0.16;
    float edge = uReveal * (1.0 + feather);
    float wipe = 1.0 - smoothstep(edge - feather, edge, topDist);

    // 由上而下描繪時，前緣帶一抹溫潤暖金微光
    float activeSweep = step(0.005, uReveal) * step(uReveal, 0.995);
    float sweepGlow = exp(-pow((topDist - (edge - feather * 0.5)) / 0.075, 2.0)) * activeSweep;
    vec3 col = tex.rgb + vec3(0.22, 0.16, 0.06) * sweepGlow;

    float alpha = tex.a * wipe * uOpacity;
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * 負責管理：
 * 1) 抽牌期間已抽出卡牌的雙面 3D 模型與上方暫存列動畫
 * 2) 全部抽完後的暗場轉場 + 頂部聚光燈打亮中央金色矩形框牌陣
 * 3) 一張一張「拿近到眼前同時翻開 -> 停一下細看 -> 放回桌上牌陣金框中 -> 再翻下一張」
 */
export class RevealTheater {
  constructor({
    scene,
    camera,
    cardGeo,
    backMat,
    shadowGeo,
    shadowMat,
    spotlightPoolTex,
    lights,
    closeupBannerEl,
    onStateChange,
    onSoundEvent
  }) {
    this.scene = scene;
    this.camera = camera;
    this.cardGeo = cardGeo;
    this.backMat = backMat;
    this.shadowGeo = shadowGeo;
    this.shadowMat = shadowMat;
    this.lights = lights; // { ambientLight, mainSpot, rimLight }
    this.closeupBannerEl = closeupBannerEl;
    this.onStateChange = onStateChange;
    this.onSoundEvent = onSoundEvent;

    this.textureLoader = new THREE.TextureLoader();
    this.faceTextureCache = new Map();

    // 桌面牌陣金色矩形框共用平面幾何與貼圖（卡牌置於金框中央）
    this.slotFrameGeo = new THREE.PlaneGeometry(SLOT_FRAME_W, SLOT_FRAME_L);
    this.slotFrameGeo.rotateX(-Math.PI / 2);
    this.slotFrameTex = createGoldenSlotFrameTexture();

    // 金色矩形框正下方的牌位意義大字標籤平面（手機直向清晰易讀，不寫牌名）
    this.slotLabelGeo = new THREE.PlaneGeometry(1.56, 0.44);
    this.slotLabelGeo.rotateX(-Math.PI / 2);

    // 3D 燙金側邊共用材質
    this.goldRimMat = new THREE.MeshStandardMaterial({
      color: '#d9ac59',
      metalness: 0.78,
      roughness: 0.28
    });

    // 戲劇性中央聚光燈（暗場時由正上方打向牌陣中央，光錐涵蓋至 10 張塞爾特十字外圍牌位）
    this.theaterSpot = new THREE.SpotLight('#ffefd1', 0, 28, 0.72, 0.76, 1.12);
    this.theaterSpot.position.set(0, 12.2, 0.6);
    this.theaterSpot.target.position.set(0, 0, 0);
    this.scene.add(this.theaterSpot);
    this.scene.add(this.theaterSpot.target);

    // 拿近到眼前時的柔和補光燈，確保暗場下近看牌面依然清晰細膩
    this.closeupLight = new THREE.PointLight('#fff6e6', 0, 7.5, 1.4);
    this.scene.add(this.closeupLight);

    // 拿近卡牌時位於卡牌正後方的景深柔暗遮罩：壓暗後方桌面牌陣與桌面標籤，讓眼前卡牌完全置頂突出（支援超寬螢幕滿版覆蓋）
    const backdropGeo = new THREE.PlaneGeometry(42, 30);
    this.closeupBackdropMat = new THREE.MeshBasicMaterial({
      color: '#05030b',
      transparent: true,
      opacity: 0,
      depthTest: true,
      depthWrite: false
    });
    this.closeupBackdropMesh = new THREE.Mesh(backdropGeo, this.closeupBackdropMat);
    this.closeupBackdropMesh.renderOrder = 24;
    this.closeupBackdropMesh.visible = false;
    this.scene.add(this.closeupBackdropMesh);

    // 桌面聚光燈柔和金光池
    const poolGeo = new THREE.PlaneGeometry(8.4, 8.8);
    poolGeo.rotateX(-Math.PI / 2);
    this.poolMat = new THREE.MeshBasicMaterial({
      map: spotlightPoolTex,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    this.poolMesh = new THREE.Mesh(poolGeo, this.poolMat);
    this.poolMesh.position.y = 0.002;
    this.poolMesh.renderOrder = 0;
    this.poolMesh.visible = false;
    this.scene.add(this.poolMesh);

    this.spread = null;
    this.drawnItems = [];
    // 'IDLE' | 'COLLECTING' | 'INTRO_DIM' | 'SEQUENTIAL_FLIP' | 'COMPLETE'
    this.stage = 'IDLE';
    this.stageTimer = 0;
    this.dimFactor = 0; // 0 = 正常洗牌抽牌亮度, 1 = 暗場聚光燈模式
    this.currentRevealIdx = 0;
    this.cardPhaseTimer = 0;
    this.inspectingIdx = -1;
    this.inspectBlend = 0;
    this.lastCrossCenterToggle = 0;

    this.visibleHalfX = 2.6;
    this.visibleHalfZ = 4.8;
    this.fullTopZ = 6.0;
  }

  setViewportBounds(visibleHalfX, visibleHalfZ, fullTopZ = 6.0) {
    this.visibleHalfX = visibleHalfX;
    this.visibleHalfZ = visibleHalfZ;
    this.fullTopZ = Math.max(visibleHalfZ + 1.0, fullTopZ);
    if (this.drawnItems.length > 0) {
      this.recomputeSpreadTargets();
    }
  }

  /**
   * 開啟新一輪占卜並綁定本次隨機選出的牌陣
   */
  resetWithSpread(spread) {
    this.clearMeshes();
    this.spread = spread;
    this.drawnItems = [];
    this.stage = 'COLLECTING';
    this.stageTimer = 0;
    this.dimFactor = 0;
    this.currentRevealIdx = 0;
    this.cardPhaseTimer = 0;
    this.inspectingIdx = -1;
    this.inspectBlend = 0;
    this.lastCrossCenterToggle = 0;
    this._lastBannerKey = '';
    this.setCloseupFocusUI(false);
    this.applyLighting(0, 0);
    this.updateCloseupBackdrop(0);
    this.hideCloseupBanner();
  }

  setCloseupFocusUI(active) {
    document.body.classList.toggle('closeup-active', Boolean(active));
  }

  clearMeshes() {
    for (const item of this.drawnItems) {
      this.scene.remove(item.mesh);
      this.scene.remove(item.shadow);
      this.scene.remove(item.frameMesh);
      this.scene.remove(item.labelMesh);
      item.frontMat.dispose();
      item.frameMat.dispose();
      item.labelMat.dispose();
      item.labelTex.dispose();
    }
    this.drawnItems = [];
  }

  getFaceTexture(deckCard) {
    if (this.faceTextureCache.has(deckCard.id)) {
      return this.faceTextureCache.get(deckCard.id);
    }
    const tex = this.textureLoader.load(deckCard.imageUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    this.faceTextureCache.set(deckCard.id, tex);
    return tex;
  }

  /**
   * 玩家在牌列中確認抽出一張牌時呼叫
   */
  addDrawnCard(physicsCard) {
    if (!this.spread) return;
    const slotIdx = this.drawnItems.length;
    if (slotIdx >= this.spread.slots.length) return;

    const slot = this.spread.slots[slotIdx];
    const deckCard = TAROT_DECK[physicsCard.deckId % TAROT_DECK.length];
    const faceTex = this.getFaceTexture(deckCard);

    // 牌面採用無鏡面反光的柔和霧面紙質渲染 (toneMapped: false)，徹底消除翻牌與聚光燈下的刺眼白光反光
    const frontMat = new THREE.MeshBasicMaterial({
      map: faceTex,
      color: new THREE.Color(0.86, 0.83, 0.78),
      toneMapped: false
    });

    const mesh = new THREE.Mesh(this.cardGeo, [
      this.backMat,
      frontMat,
      this.goldRimMat
    ]);
    const initScale = physicsCard.renderScale || 1.0;
    mesh.renderOrder = 6;
    mesh.position.set(physicsCard.x, physicsCard.y + 0.012, physicsCard.z);
    mesh.scale.setScalar(initScale);
    const initYaw = normalizeAngle(physicsCard.angle);
    mesh.rotation.set(0, initYaw, 0, 'XYZ');
    this.scene.add(mesh);

    const shadow = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    shadow.renderOrder = 4;
    shadow.position.set(physicsCard.x, 0.007, physicsCard.z);
    shadow.scale.setScalar(initScale);
    shadow.rotation.y = initYaw;
    this.scene.add(shadow);

    // 建立桌面牌陣金色矩形框（支援每張牌落地瞬間由上而下浮現的獨立著色器材質）
    const frameMat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: this.slotFrameTex },
        uReveal: { value: 0 },
        uOpacity: { value: 1 },
        uCrossed: { value: slot.crossed ? 1 : 0 }
      },
      vertexShader: SLOT_FRAME_VERT,
      fragmentShader: SLOT_FRAME_FRAG,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    const frameMesh = new THREE.Mesh(this.slotFrameGeo, frameMat);
    frameMesh.renderOrder = 2;
    frameMesh.visible = false;
    this.scene.add(frameMesh);

    // 建立金色矩形框正下方的牌位名稱大字標籤（僅標示此牌位代表什麼，不寫抽到的牌名）
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 624;
    labelCanvas.height = 176;
    drawSlotLabelCanvas(labelCanvas, slot.label);

    const labelTex = new THREE.CanvasTexture(labelCanvas);
    labelTex.colorSpace = THREE.SRGBColorSpace;
    labelTex.anisotropy = 4;

    const labelMat = new THREE.MeshBasicMaterial({
      map: labelTex,
      transparent: true,
      opacity: 0,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    const labelMesh = new THREE.Mesh(this.slotLabelGeo, labelMat);
    labelMesh.renderOrder = 3;
    labelMesh.visible = false;
    this.scene.add(labelMesh);

    const totalSlots = this.spread.slots.length;
    const isCrossedSlot = Boolean(slot.crossed);
    // 傳統塞爾特十字第 2 張橫置交錯牌不分正逆位，以橫放張力解讀
    const effectiveReversed = isCrossedSlot ? false : physicsCard.isReversed;
    // 抽出的牌直接往上移出畫面頂端外（模擬對面塔羅師伸手將牌收走保管）
    const awayX = physicsCard.x * 0.32;
    const awayZ = -(this.fullTopZ + CARD_LENGTH + 0.75);

    const item = {
      slotIdx,
      slot,
      isCrossed: isCrossedSlot,
      deckCard,
      isReversed: effectiveReversed,
      mesh,
      shadow,
      frontMat,
      frameMat,
      frameMesh,
      labelCanvas,
      labelTex,
      labelMat,
      labelMesh,
      // 往上移出畫面的收牌動畫狀態
      awayAnim: 0,
      fromX: physicsCard.x,
      fromY: physicsCard.y + 0.012,
      fromZ: physicsCard.z,
      fromScale: initScale,
      fromYaw: initYaw,
      awayX,
      awayY: 0.06,
      awayZ,
      awayYaw: isCrossedSlot ? Math.PI * 0.5 : effectiveReversed ? Math.PI : 0,
      // 暗場後由塔羅師從畫面正上方擺入中央牌陣的起點與目標點
      introFromX: 0,
      introFromY: 0.05,
      introFromZ: awayZ,
      introFromScale: 0.96,
      spreadX: 0,
      spreadZ: 0,
      spreadScale: 1.0,
      labelScale: 1.0,
      tableY: isCrossedSlot ? 0.032 : 0.018,
      tableYaw: isCrossedSlot ? Math.PI * 0.5 : effectiveReversed ? Math.PI : 0,
      inspectAnim: 0,
      revealed: false
    };

    this.drawnItems.push(item);
    this.recomputeSpreadTargets();

    // 檢查是否已經抽滿該牌陣所需的全部張數！
    const isAllDrawn = this.drawnItems.length >= totalSlots;
    if (typeof this.onStateChange === 'function') {
      this.onStateChange({
        stage: this.stage,
        drawnCount: this.drawnItems.length,
        totalSlots,
        isAllDrawn
      });
    }
  }

  areAllDrawnCardsCollected() {
    return (
      this.drawnItems.length > 0 &&
      this.drawnItems.every((item) => item.awayAnim >= 1)
    );
  }

  recomputeSpreadTargets() {
    if (!this.spread) return;
    const aspect = this.visibleHalfX / Math.max(0.5, this.visibleHalfZ);
    const isPortrait = aspect < 0.95;
    const count = this.spread.slots.length;

    // 依牌陣張數 (1～10 張) 自適應調整牌框比例與下方牌位字體倍率，兼顧大牌陣完整排開與手機字體清晰度
    let spreadCardScale = 0.98;
    if (isPortrait) {
      if (count === 1) {
        spreadCardScale = 1.28;
      } else if (count >= 10) {
        spreadCardScale = 0.58;
      } else if (count >= 8) {
        spreadCardScale = 0.66;
      } else if (count >= 7) {
        spreadCardScale = 0.74;
      } else if (count >= 5) {
        spreadCardScale = this.spread.id === 'shadow_work_5' ? 0.94 : 1.00;
      } else if (
        this.spread.id === 'mind_body_spirit_3' ||
        this.spread.id === 'relationship_mirror_4'
      ) {
        spreadCardScale = 1.18;
      } else {
        spreadCardScale = 1.12;
      }
    } else {
      if (count === 1) {
        spreadCardScale = 1.16;
      } else if (count >= 10) {
        spreadCardScale = 0.60;
      } else if (count >= 8) {
        spreadCardScale = 0.64;
      } else if (count >= 7) {
        spreadCardScale = 0.74;
      } else if (count >= 5) {
        spreadCardScale = this.spread.id === 'shadow_work_5' ? 0.86 : 0.92;
      }
    }

    const labelScale = count >= 8 ? Math.max(0.76, spreadCardScale) : Math.max(0.84, spreadCardScale);
    const zBias = isPortrait ? -0.22 : -0.10;
    const maxX = Math.max(0.95, this.visibleHalfX - SLOT_FRAME_W * spreadCardScale * 0.54);
    const maxZ = Math.max(1.5, this.visibleHalfZ - SLOT_FRAME_L * spreadCardScale * 0.44);

    for (const item of this.drawnItems) {
      const coord = isPortrait ? item.slot.portrait : item.slot.landscape;
      item.spreadX = clamp(coord.x, -maxX, maxX);
      item.spreadZ = clamp(coord.z + zBias, -maxZ, maxZ);
      item.spreadScale = spreadCardScale;
      item.labelScale = labelScale;
    }
  }

  emitSound(type, payload = {}) {
    if (typeof this.onSoundEvent === 'function') {
      this.onSoundEvent(type, payload);
    }
  }

  beginSpotlightIntro() {
    this.stage = 'INTRO_DIM';
    this.stageTimer = 0;
    this.setCloseupFocusUI(false);
    this.recomputeSpreadTargets();
    this.emitSound('spotlight_intro');

    const offTopZ = -(this.fullTopZ + CARD_LENGTH + 0.65);
    for (const item of this.drawnItems) {
      item.mesh.visible = true;
      item.shadow.visible = true;
      item.introFromX = item.spreadX * 0.35;
      item.introFromY = 0.06;
      item.introFromZ = offTopZ;
      item.introFromScale = item.spreadScale;
      item.introFromYaw = item.tableYaw;
      item._flipSoundPlayed = false;
    }

    if (typeof this.onStateChange === 'function') {
      this.onStateChange({
        stage: 'INTRO_DIM',
        drawnCount: this.drawnItems.length,
        totalSlots: this.spread.slots.length,
        isAllDrawn: true
      });
    }
  }

  /**
   * 計算「拿近到眼前」的 3D 世界座標與正對鏡頭俯仰角
   */
  getCloseupPose() {
    const camPos = this.camera.position;
    const forward = new THREE.Vector3(0, 0, 0).sub(camPos).normalize();
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion);

    // 依螢幕高度自適應微調距離與上移量，讓卡牌穩居畫面中上方、下方完整留給卡牌介紹橫幅且絕不重疊
    const vh = window.innerHeight || 780;
    const dist = vh < 560 ? 5.15 : vh < 680 ? 4.85 : 4.65;
    const upOffset = vh < 560 ? 0.28 : 0.24;
    const pos = camPos
      .clone()
      .addScaledVector(forward, dist)
      .addScaledVector(up, upOffset);

    // 相機位於 (0, cos(tilt)*D, sin(tilt)*D)，繞 X 軸正轉 tiltRad 即可讓卡牌表面完全垂直正對鏡頭
    const camPitch = Math.atan2(camPos.z, camPos.y);
    return { pos, camPitch };
  }

  updateCloseupBackdrop(liftBlend) {
    const alpha = clamp((liftBlend - 0.60) / 0.40, 0, 1) * 0.60;
    if (alpha <= 0.005) {
      this.closeupBackdropMesh.visible = false;
      this.closeupBackdropMat.opacity = 0;
      return;
    }
    const camPos = this.camera.position;
    const forward = new THREE.Vector3(0, 0, 0).sub(camPos).normalize();
    // 置於近看卡牌 (dist ~4.65..5.15) 後方、桌面所有牌與標籤 (dist >= 9.1) 前方
    this.closeupBackdropMesh.position.copy(camPos).addScaledVector(forward, 7.6);
    this.closeupBackdropMesh.quaternion.copy(this.camera.quaternion);
    this.closeupBackdropMat.opacity = alpha;
    this.closeupBackdropMesh.visible = true;
  }

  /**
   * 玩家在開牌過程中點擊畫面：
   * - 若正在眼前停頓展示，可提前結束停頓放回桌面
   * - 若已全部翻開 (COMPLETE)，點擊桌面某張牌可再次拿近端詳／放回
   */
  handleTap(worldX, worldZ) {
    if (this.stage === 'SEQUENTIAL_FLIP') {
      // 若正在眼前停頓階段 (0.90s ~ 2.25s)，輕點可加速進入放回桌面階段
      if (this.cardPhaseTimer > 0.90 && this.cardPhaseTimer < 2.25) {
        this.cardPhaseTimer = 2.25;
      }
      return true;
    }

    if (this.stage === 'COMPLETE') {
      if (this.inspectingIdx >= 0) {
        // 正在端詳某張牌 -> 點擊平滑放回桌上金框
        this.closeInspect();
        return true;
      }

      // 檢測是否點中牌桌上的某張牌陣卡牌（支援塞爾特十字中心直橫雙牌分別點擊與交替檢視）
      const hits = [];
      for (let i = 0; i < this.drawnItems.length; i++) {
        const item = this.drawnItems[i];
        const baseHw = SLOT_FRAME_W * item.spreadScale * 0.56;
        const baseHl = SLOT_FRAME_L * item.spreadScale * 0.56;
        const hw = item.isCrossed ? baseHl : baseHw;
        const hl = item.isCrossed ? baseHw : baseHl;
        if (
          Math.abs(worldX - item.spreadX) <= hw &&
          Math.abs(worldZ - item.spreadZ) <= hl
        ) {
          hits.push(i);
        }
      }

      if (hits.length > 0) {
        let chosenIdx = hits[hits.length - 1];
        if (hits.length === 2 && this.drawnItems[hits[1]]?.isCrossed) {
          // 點在十字正中心重疊區時，交替翻看第 1 張（現況核心）與第 2 張（交錯挑戰）
          chosenIdx = hits[this.lastCrossCenterToggle % 2];
          this.lastCrossCenterToggle += 1;
        }
        this.inspectingIdx = chosenIdx;
        this.setCloseupFocusUI(true);
        this.showCloseupBanner(this.drawnItems[chosenIdx]);
        this.emitSound('card_pickup', { index: chosenIdx, inspect: true });
        return true;
      }
    }
    return false;
  }

  closeInspect() {
    const wasInspecting = this.inspectingIdx >= 0;
    this.inspectingIdx = -1;
    this.setCloseupFocusUI(false);
    this.hideCloseupBanner();
    if (wasInspecting) {
      this.emitSound('card_putdown');
    }
  }

  showCloseupBanner(item) {
    if (!this.closeupBannerEl || !item) return;
    const key = `${item.slotIdx}:${item.deckCard?.id || ''}:${item.isReversed ? 1 : 0}:${item.isCrossed ? 1 : 0}`;
    if (this._lastBannerKey !== key) {
      this._lastBannerKey = key;
      const orientText = item.isCrossed ? '橫置交錯' : item.isReversed ? '逆位' : '正位';
      const orientClass = item.isCrossed ? 'up-tag' : item.isReversed ? 'rev-tag' : 'up-tag';
      const meaningZh = getCardShortMeaningZh(item.deckCard.enName, item.isReversed) || item.slot.hint;
      this.closeupBannerEl.innerHTML = `
        <div class="cb-slot">第 ${item.slotIdx + 1} 張 · ${item.slot.label}</div>
        <div class="cb-name">${item.deckCard.zhName}</div>
        <div class="cb-orient ${orientClass}">${orientText}</div>
        <div class="cb-desc">${meaningZh}</div>
      `;
    }
    if (this.closeupBannerEl.classList.contains('hidden')) {
      this.closeupBannerEl.classList.remove('hidden');
    }
  }

  hideCloseupBanner() {
    if (!this.closeupBannerEl) return;
    if (!this.closeupBannerEl.classList.contains('hidden')) {
      this.closeupBannerEl.classList.add('hidden');
    }
  }

  applyLighting(dimT, closeupGlowT) {
    const { ambientLight, mainSpot, rimLight } = this.lights;
    // 環境光與桌面主光隨 dimT 壓暗，聚光燈強度溫和適中（不刺眼、不造成牌背或金邊過曝）
    ambientLight.intensity = lerp(1.15, 0.20, dimT);
    mainSpot.intensity = lerp(2.35, 0.14, dimT);
    rimLight.intensity = lerp(0.9, 0.24, dimT);

    this.theaterSpot.intensity = dimT * 15.5;
    this.poolMesh.visible = dimT > 0.01;
    this.poolMat.opacity = dimT * 0.72;

    const { pos } = this.getCloseupPose();
    this.closeupLight.position.set(pos.x, pos.y + 0.9, pos.z + 0.8);
    this.closeupLight.intensity = closeupGlowT * 0.85;
  }

  stepAwayCollectItems(clampedDt) {
    for (const item of this.drawnItems) {
      if (item.awayAnim >= 1) {
        item.mesh.visible = false;
        item.shadow.visible = false;
        continue;
      }
      item.awayAnim = Math.min(1, item.awayAnim + clampedDt * 1.45);
      // 放開手指後，卡牌平順優雅往畫面正上方滑出收走，完整播畢後才進入後續流程
      const a = item.awayAnim;
      const t = a * (0.38 + 0.62 * a);
      const liftY = Math.sin(a * Math.PI) * 0.16;

      const x = lerp(item.fromX, item.awayX, t);
      const z = lerp(item.fromZ, item.awayZ, t);
      const y = lerp(item.fromY, item.awayY, t) + liftY;

      let targetYaw = item.awayYaw;
      if (targetYaw - item.fromYaw > Math.PI) targetYaw -= Math.PI * 2;
      if (targetYaw - item.fromYaw < -Math.PI) targetYaw += Math.PI * 2;
      const yaw = lerp(item.fromYaw, targetYaw, t);

      const curScale = lerp(item.fromScale || 1.0, 1.0, t);
      item.mesh.position.set(x, y, z);
      item.mesh.scale.setScalar(curScale);
      item.mesh.rotation.set(0, yaw, 0, 'XYZ');

      item.shadow.position.set(x + 0.02, 0.002, z + 0.04);
      item.shadow.scale.setScalar(curScale);
      item.shadow.rotation.y = yaw;
      item.labelMesh.visible = false;

      if (item.awayAnim >= 1) {
        item.mesh.visible = false;
        item.shadow.visible = false;
      }
    }
  }

  update(dt, nowMs) {
    const clampedDt = Math.min(dt, 0.05);

    if (this.stage === 'COLLECTING') {
      this.stepAwayCollectItems(clampedDt);
      return;
    }

    if (this.stage === 'INTRO_DIM') {
      // 逐張精準連動呈現：
      // 1) 每張牌從上方滑入牌陣並落定於 landTime_i
      // 2) 該張牌一落地的瞬間 (t >= landTime_i)，它的金色矩形框立即由上而下柔和浮現 (frameDur = 0.72s)
      // 3) 該金框完全出現後 (t >= landTime_i + frameDur)，下方的牌位意義字體才柔和顯影 (labelDur = 0.62s)
      // 4) 全部牌位字體皆浮現完畢後，短暫停頓 0.38s，再開始一張一張翻開卡牌
      this.stageTimer += clampedDt;
      const t = this.stageTimer;
      const n = this.drawnItems.length;
      const cardStagger = n >= 7 ? 0.20 : 0.28;
      const flightDur = 0.68;
      const frameDur = 0.72;
      const labelDur = 0.62;
      const lastLandTime = 0.08 + Math.max(0, n - 1) * cardStagger + flightDur;
      const totalDur = lastLandTime + frameDur + labelDur + 0.38;

      const dimEase = easeInOutCubic(clamp(t / 0.85, 0, 1));
      this.dimFactor = dimEase;
      this.applyLighting(this.dimFactor, 0);
      this.updateCloseupBackdrop(0);

      for (let i = 0; i < n; i++) {
        const item = this.drawnItems[i];
        const startTime = 0.08 + i * cardStagger;
        const landTime = startTime + flightDur;
        const localRaw = clamp((t - startTime) / flightDur, 0, 1);
        const easeT = easeOutCubic(localRaw);
        const arcLift = Math.sin(localRaw * Math.PI) * 0.16;

        const x = lerp(item.introFromX, item.spreadX, easeT);
        const z = lerp(item.introFromZ, item.spreadZ, easeT);
        const y = lerp(item.introFromY, item.tableY, easeT) + arcLift;

        item.mesh.renderOrder = item.isCrossed ? 8 : 6;
        item.mesh.position.set(x, y, z);
        item.mesh.scale.setScalar(item.spreadScale);
        item.mesh.rotation.set(0, item.introFromYaw, 0, 'XYZ');

        item.shadow.visible = true;
        item.shadow.position.set(x + 0.025, 0.008, z + 0.04);
        item.shadow.scale.setScalar(item.spreadScale);
        item.shadow.rotation.y = item.introFromYaw;

        // 一落地瞬間 (t >= landTime)，金框由上而下柔和浮現
        const frameU = clamp((t - landTime) / frameDur, 0, 1);
        const frameReveal = 0.5 - 0.5 * Math.cos(frameU * Math.PI);

        // 金框完全出現後 (t >= landTime + frameDur)，下方字體才開始柔和浮現
        const labelU = clamp((t - (landTime + frameDur)) / labelDur, 0, 1);
        const labelAlpha = 0.5 - 0.5 * Math.cos(labelU * Math.PI);

        this.applySingleSlotFrameAndLabel(item, frameReveal, 1.0, labelAlpha, 1 - labelAlpha);
      }

      if (t >= totalDur) {
        this.stage = 'SEQUENTIAL_FLIP';
        this.currentRevealIdx = 0;
        this.cardPhaseTimer = 0;
        this.setCloseupFocusUI(true);
        const firstItem = this.drawnItems[0];
        if (firstItem) {
          firstItem._flipSoundPlayed = false;
          this.emitSound('card_pickup', { index: 0, isReversed: firstItem.isReversed });
        }
        if (typeof this.onStateChange === 'function') {
          this.onStateChange({
            stage: 'SEQUENTIAL_FLIP',
            revealIndex: 0,
            totalSlots: this.drawnItems.length
          });
        }
      }
      return;
    }

    if (this.stage === 'SEQUENTIAL_FLIP') {
      // 逐張翻牌劇場：
      // 0.00 ~ 0.92s：從牌桌金框拿起飛到眼前 + 同步翻轉 180° 掀開牌面
      // 0.92 ~ 2.28s：停在眼前細看（微幅呼吸懸浮 + 顯示牌名正逆位與牌位介紹）
      // 2.28 ~ 3.02s：放回牌桌中央對應金色矩形框中（正面朝上）
      // 3.02 ~ 3.24s：短暫停頓後換下一張
      this.cardPhaseTimer += clampedDt;
      const t = this.cardPhaseTimer;
      const activeItem = this.drawnItems[this.currentRevealIdx];
      const { pos: closeupPos, camPitch } = this.getCloseupPose();

      let liftBlend = 0;
      let flipBlend = 0;
      let bannerVisible = false;

      if (t <= 0.92) {
        liftBlend = easeInOutCubic(t / 0.92);
        flipBlend = easeInOutCubic(clamp((t - 0.10) / 0.78, 0, 1));
        if (!activeItem._flipSoundPlayed && flipBlend >= 0.38) {
          activeItem._flipSoundPlayed = true;
          this.emitSound('card_flip', {
            index: this.currentRevealIdx,
            isReversed: activeItem.isReversed,
            isCrossed: activeItem.isCrossed
          });
        }
        if (t > 0.65) bannerVisible = true;
      } else if (t <= 2.28) {
        liftBlend = 1.0;
        flipBlend = 1.0;
        bannerVisible = true;
      } else if (t <= 3.02) {
        const putBackT = easeInOutCubic((t - 2.28) / (3.02 - 2.28));
        liftBlend = 1.0 - putBackT;
        flipBlend = 1.0;
        if (!activeItem.revealed && putBackT > 0.55) {
          this.markItemRevealedLabel(activeItem);
        }
      } else {
        liftBlend = 0;
        flipBlend = 1.0;
        if (!activeItem.revealed) {
          this.markItemRevealedLabel(activeItem);
        }
      }

      if (bannerVisible) {
        this.showCloseupBanner(activeItem);
      } else {
        this.hideCloseupBanner();
      }

      this.applyLighting(1.0, liftBlend);
      this.updateCloseupBackdrop(liftBlend);

      const breathY = liftBlend > 0.95 ? Math.sin(nowMs * 0.004) * 0.015 : 0;
      const closeupYaw = activeItem.isReversed ? Math.PI : 0;
      const yaw = lerp(activeItem.tableYaw, closeupYaw, liftBlend);
      const pitch = camPitch * liftBlend;
      const roll = Math.PI * flipBlend;

      for (let i = 0; i < this.drawnItems.length; i++) {
        const di = this.drawnItems[i];
        di.mesh.renderOrder =
          i === this.currentRevealIdx && liftBlend > 0.02 ? 30 : di.isCrossed ? 8 : 6;
      }

      activeItem.mesh.position.set(
        lerp(activeItem.spreadX, closeupPos.x, liftBlend),
        lerp(activeItem.tableY, closeupPos.y + breathY, liftBlend),
        lerp(activeItem.spreadZ, closeupPos.z, liftBlend)
      );
      activeItem.mesh.scale.setScalar(lerp(activeItem.spreadScale, 1.02, liftBlend));
      activeItem.mesh.rotation.set(pitch, yaw, roll, 'XYZ');
      // 拿近時呈現溫潤清晰的原色紙面，放回桌面時轉為柔和燭光暖紙色，完全不刺眼
      const lum = lerp(0.84, 0.96, liftBlend);
      activeItem.frontMat.color.setRGB(lum, lum * 0.98, lum * 0.94);

      // 拿近時桌面陰影淡出縮小，放回桌面金框時恢復
      activeItem.shadow.visible = liftBlend < 0.85;
      activeItem.shadow.position.set(
        activeItem.spreadX + 0.025,
        0.008,
        activeItem.spreadZ + 0.04
      );
      activeItem.shadow.scale.setScalar(activeItem.spreadScale * (1 - liftBlend * 0.6));
      activeItem.shadow.rotation.y = yaw;

      // 拿近期間背景桌面金框與牌位標籤同步微幅壓低透明度並置於景深遮罩後方，完全不干擾眼前卡牌
      const bgSlotAlpha = lerp(1.0, 0.36, liftBlend);
      this.updateSlotFramesAndLabels3D(bgSlotAlpha);

      if (t >= 3.24) {
        activeItem.mesh.renderOrder = activeItem.isCrossed ? 8 : 6;
        this.currentRevealIdx++;
        this.cardPhaseTimer = 0;
        if (this.currentRevealIdx >= this.drawnItems.length) {
          this.stage = 'COMPLETE';
          this.inspectingIdx = -1;
          this.inspectBlend = 0;
          // 解除 closeup-active 以讓底部「✦ 開始解讀」按鈕浮現（頂部說明卡仍由 6_SINGLE_REVEAL 保持隱藏）
          this.setCloseupFocusUI(false);
          this.hideCloseupBanner();
          this.applyLighting(1.0, 0);
          this.updateCloseupBackdrop(0);
          this.updateSlotFramesAndLabels3D(1.0);
          if (typeof this.onStateChange === 'function') {
            this.onStateChange({
              stage: 'COMPLETE',
              totalSlots: this.drawnItems.length
            });
          }
        } else {
          const nextItem = this.drawnItems[this.currentRevealIdx];
          if (nextItem) {
            nextItem._flipSoundPlayed = false;
            this.emitSound('card_pickup', {
              index: this.currentRevealIdx,
              isReversed: nextItem.isReversed
            });
          }
          if (typeof this.onStateChange === 'function') {
            this.onStateChange({
              stage: 'SEQUENTIAL_FLIP',
              revealIndex: this.currentRevealIdx,
              totalSlots: this.drawnItems.length
            });
          }
        }
      }
      return;
    }

    if (this.stage === 'COMPLETE') {
      // 全部翻完歸位後靜置於金框中，下方顯示「✦ 開始解讀」按鈕；點擊任一張牌可再度拿近細看與放回
      const { pos: closeupPos, camPitch } = this.getCloseupPose();
      const breathY = Math.sin(nowMs * 0.0035) * 0.014;
      let maxInspectB = 0;

      for (let i = 0; i < this.drawnItems.length; i++) {
        const item = this.drawnItems[i];
        const isTarget = i === this.inspectingIdx;
        if (isTarget) {
          item.inspectAnim = Math.min(1, item.inspectAnim + clampedDt * 2.2);
        } else {
          item.inspectAnim = Math.max(0, item.inspectAnim - clampedDt * 2.4);
        }

        const b = easeInOutCubic(item.inspectAnim);
        if (b > maxInspectB) maxInspectB = b;

        const closeupYaw = item.isReversed ? Math.PI : 0;
        const yaw = lerp(item.tableYaw, closeupYaw, b);
        item.mesh.renderOrder = b > 0.02 ? 30 : item.isCrossed ? 8 : 6;
        item.mesh.position.set(
          lerp(item.spreadX, closeupPos.x, b),
          lerp(item.tableY, closeupPos.y + breathY * b, b),
          lerp(item.spreadZ, closeupPos.z, b)
        );
        item.mesh.scale.setScalar(lerp(item.spreadScale, 1.03, b));
        item.mesh.rotation.set(camPitch * b, yaw, Math.PI, 'XYZ');
        const lum = lerp(0.84, 0.96, b);
        item.frontMat.color.setRGB(lum, lum * 0.98, lum * 0.94);

        item.shadow.visible = b < 0.85;
        item.shadow.position.set(
          item.spreadX + 0.025,
          0.008,
          item.spreadZ + 0.04
        );
        item.shadow.scale.setScalar(item.spreadScale * (1 - b * 0.6));
        item.shadow.rotation.y = yaw;
      }

      this.inspectBlend = maxInspectB;
      this.applyLighting(1.0, maxInspectB);
      this.updateCloseupBackdrop(maxInspectB);

      const bgSlotAlpha = lerp(1.0, 0.34, maxInspectB);
      this.updateSlotFramesAndLabels3D(bgSlotAlpha);
    }
  }

  markItemRevealedLabel(item) {
    item.revealed = true;
  }

  applySingleSlotFrameAndLabel(item, frameReveal, frameOpacity, labelAlpha, labelRiseOffset = 0) {
    if (frameReveal <= 0.003 || frameOpacity <= 0.003) {
      item.frameMesh.visible = false;
      item.frameMat.uniforms.uReveal.value = 0;
      item.frameMat.uniforms.uOpacity.value = 0;
    } else {
      item.frameMesh.visible = true;
      item.frameMesh.position.set(
        item.spreadX,
        item.isCrossed ? 0.0052 : 0.0045,
        item.spreadZ
      );
      item.frameMesh.rotation.y = item.isCrossed ? Math.PI * 0.5 : 0;
      item.frameMesh.scale.setScalar(item.spreadScale);
      item.frameMat.uniforms.uReveal.value = frameReveal;
      item.frameMat.uniforms.uOpacity.value = frameOpacity;
    }

    if (labelAlpha <= 0.005) {
      item.labelMesh.visible = false;
      item.labelMat.opacity = 0;
    } else {
      // 若為塞爾特十字第 2 張橫置交錯牌，標籤排在第 1 張「現況核心」正下方，雙行清晰不重疊
      const baseHalfL = SLOT_FRAME_L * 0.5 * item.spreadScale;
      const labelScale = item.labelScale || item.spreadScale;
      const crossedStackZ = item.isCrossed ? 0.30 * labelScale : 0;
      const labelOffsetZ =
        baseHalfL + (0.18 + labelRiseOffset * 0.04) * labelScale + crossedStackZ;
      item.labelMesh.visible = true;
      item.labelMesh.position.set(item.spreadX, 0.0062, item.spreadZ + labelOffsetZ);
      item.labelMesh.scale.setScalar(labelScale);
      item.labelMat.opacity = labelAlpha;
    }
  }

  updateSlotFramesAndLabels3D(opacity = 1) {
    for (let i = 0; i < this.drawnItems.length; i++) {
      this.applySingleSlotFrameAndLabel(this.drawnItems[i], 1.0, opacity, opacity, 0);
    }
  }
}

/**
 * 繪製桌面牌陣專用的手繪鑲金矩形框貼圖（卡牌將置於矩形框正中央）
 */
function createGoldenSlotFrameTexture() {
  const canvas = document.createElement('canvas');
  const w = 512;
  const h = Math.round((w * SLOT_FRAME_L) / SLOT_FRAME_W);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  const pad = 20;
  const rx = pad;
  const ry = pad;
  const rw = w - pad * 2;
  const rh = h - pad * 2;
  const cornerR = 14;

  // 1. 框內微暗絲絨底襯，讓牌位在暗場大理石桌面上清晰浮現
  ctx.save();
  ctx.beginPath();
  traceRoundedRect(ctx, rx, ry, rw, rh, cornerR);
  ctx.fillStyle = 'rgba(9, 7, 18, 0.42)';
  ctx.fill();
  ctx.restore();

  // 2. 金色矩形外框柔和光暈＋金屬漸層主框線
  const goldGrad = ctx.createLinearGradient(0, ry, w, ry + rh);
  goldGrad.addColorStop(0.0, '#f3d488');
  goldGrad.addColorStop(0.28, '#fff1be');
  goldGrad.addColorStop(0.55, '#d5a149');
  goldGrad.addColorStop(0.82, '#fbe3a0');
  goldGrad.addColorStop(1.0, '#c6913a');

  ctx.save();
  ctx.shadowColor = 'rgba(238, 192, 102, 0.48)';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  traceRoundedRect(ctx, rx, ry, rw, rh, cornerR);
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = goldGrad;
  ctx.stroke();
  ctx.restore();

  // 3. 內側細緻雙線金絲邊與四角微小直角飾紋
  const innerInset = 13;
  ctx.save();
  ctx.beginPath();
  traceRoundedRect(
    ctx,
    rx + innerInset,
    ry + innerInset,
    rw - innerInset * 2,
    rh - innerInset * 2,
    Math.max(4, cornerR - 6)
  );
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 232, 176, 0.34)';
  ctx.stroke();

  // 四角精緻金角標記
  const tickLen = 22;
  const cOff = 6;
  ctx.strokeStyle = '#ffe9af';
  ctx.lineWidth = 3;
  const corners = [
    [rx + cOff, ry + cOff, 1, 1],
    [rx + rw - cOff, ry + cOff, -1, 1],
    [rx + cOff, ry + rh - cOff, 1, -1],
    [rx + rw - cOff, ry + rh - cOff, -1, -1]
  ];
  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * tickLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * tickLen, cy);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 繪製金色矩形框正下方的牌位意義大字（純文字無底色無邊框，手機螢幕清晰易讀）
 */
function drawSlotLabelCanvas(canvas, roleText) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const fontStack = '"Noto Serif TC", "Songti TC", "PingFang TC", serif';
  const charCount = Array.from(roleText).length;
  const fontSize = charCount >= 5 ? 72 : 86;
  ctx.font = `700 ${fontSize}px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.96)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = '#ffebb8';
  ctx.fillText(roleText, w * 0.5, h * 0.5 + 2);
  ctx.restore();
}

function traceRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function normalizeAngle(a) {
  let res = a % (Math.PI * 2);
  if (res > Math.PI) res -= Math.PI * 2;
  if (res < -Math.PI) res += Math.PI * 2;
  return res;
}
