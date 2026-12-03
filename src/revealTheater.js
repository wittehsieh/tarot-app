import * as THREE from 'three';
import { TAROT_DECK } from './spreads.js';
import { CARD_WIDTH, CARD_LENGTH, CARD_THICKNESS } from './physics.js';

/**
 * 負責管理：
 * 1) 抽牌期間已抽出卡牌的雙面 3D 模型與上方暫存列動畫
 * 2) 全部抽完後的暗場轉場 + 頂部聚光燈打亮中央牌陣
 * 3) 一張一張「拿近到眼前同時翻開 -> 停一下細看 -> 放回桌上牌陣位置 -> 再翻下一張」
 * 4) 全部翻完後可點擊桌上任一張牌再次拿近端詳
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
    slotLabelsContainer,
    closeupBannerEl,
    onStateChange
  }) {
    this.scene = scene;
    this.camera = camera;
    this.cardGeo = cardGeo;
    this.backMat = backMat;
    this.shadowGeo = shadowGeo;
    this.shadowMat = shadowMat;
    this.lights = lights; // { ambientLight, mainSpot, rimLight }
    this.slotLabelsContainer = slotLabelsContainer;
    this.closeupBannerEl = closeupBannerEl;
    this.onStateChange = onStateChange;

    this.textureLoader = new THREE.TextureLoader();
    this.faceTextureCache = new Map();

    // 3D 燙金側邊共用材質
    this.goldRimMat = new THREE.MeshStandardMaterial({
      color: '#d9ac59',
      metalness: 0.78,
      roughness: 0.28
    });

    // 戲劇性中央聚光燈（暗場時由正上方打向牌陣中央）
    this.theaterSpot = new THREE.SpotLight('#ffefd1', 0, 26, 0.56, 0.76, 1.2);
    this.theaterSpot.position.set(0, 12.2, 0.6);
    this.theaterSpot.target.position.set(0, 0, 0);
    this.scene.add(this.theaterSpot);
    this.scene.add(this.theaterSpot.target);

    // 拿近到眼前時的柔和補光燈，確保暗場下近看牌面依然清晰細膩
    this.closeupLight = new THREE.PointLight('#fff6e6', 0, 7.5, 1.4);
    this.scene.add(this.closeupLight);

    // 桌面聚光燈柔和金光池
    const poolGeo = new THREE.PlaneGeometry(6.8, 6.8);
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
    this.applyLighting(0, 0);
    this.hideCloseupBanner();
  }

  clearMeshes() {
    for (const item of this.drawnItems) {
      this.scene.remove(item.mesh);
      this.scene.remove(item.shadow);
      item.frontMat.dispose();
      if (item.labelEl && item.labelEl.parentNode) {
        item.labelEl.parentNode.removeChild(item.labelEl);
      }
    }
    this.drawnItems = [];
    if (this.slotLabelsContainer) {
      this.slotLabelsContainer.innerHTML = '';
    }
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
    mesh.renderOrder = 6;
    mesh.position.set(physicsCard.x, physicsCard.y + 0.012, physicsCard.z);
    const initYaw = normalizeAngle(physicsCard.angle);
    mesh.rotation.set(0, initYaw, 0, 'XYZ');
    this.scene.add(mesh);

    const shadow = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    shadow.renderOrder = 1;
    shadow.position.set(physicsCard.x, 0.002, physicsCard.z);
    shadow.rotation.y = initYaw;
    this.scene.add(shadow);

    // 建立桌面牌陣位置標籤 DOM
    const labelEl = document.createElement('div');
    labelEl.className = 'spread-slot-label';
    labelEl.innerHTML = `
      <span class="slot-role">${slotIdx + 1}. ${slot.label}</span>
      <span class="slot-card-name">待翻開</span>
    `;
    this.slotLabelsContainer.appendChild(labelEl);

    const totalSlots = this.spread.slots.length;
    // 抽出的牌直接往上移出畫面頂端外（模擬對面塔羅師伸手將牌收走保管）
    const awayX = physicsCard.x * 0.32;
    const awayZ = -(this.fullTopZ + CARD_LENGTH + 0.75);

    const item = {
      slotIdx,
      slot,
      deckCard,
      isReversed: physicsCard.isReversed,
      mesh,
      shadow,
      frontMat,
      labelEl,
      // 往上移出畫面的收牌動畫狀態
      awayAnim: 0,
      fromX: physicsCard.x,
      fromY: physicsCard.y + 0.012,
      fromZ: physicsCard.z,
      fromYaw: initYaw,
      awayX,
      awayY: 0.06,
      awayZ,
      awayYaw: physicsCard.isReversed ? Math.PI : 0,
      // 暗場後由塔羅師從畫面正上方擺入中央牌陣的起點與目標點
      introFromX: 0,
      introFromY: 0.05,
      introFromZ: awayZ,
      introFromScale: 0.96,
      spreadX: 0,
      spreadZ: 0,
      spreadScale: 1.0,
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

    if (isAllDrawn) {
      // 先讓最後一張抽出的牌與剩餘牌海一起往上收出畫面外 (0.58s)，再進入暗場聚光燈擺陣！
      this.stage = 'COLLECT_LAST';
      this.stageTimer = 0;
    }
  }

  recomputeSpreadTargets() {
    if (!this.spread) return;
    const aspect = this.visibleHalfX / Math.max(0.5, this.visibleHalfZ);
    const isPortrait = aspect < 0.95;

    // 針對特別窄的手機螢幕自動微調牌陣縮放，確保完全落在聚光燈與畫面中央
    const spreadCardScale = isPortrait && this.spread.slots.length >= 5 ? 0.88 : 0.96;

    for (const item of this.drawnItems) {
      const coord = isPortrait ? item.slot.portrait : item.slot.landscape;
      const maxX = Math.max(0.9, this.visibleHalfX - CARD_WIDTH * 0.62);
      const maxZ = Math.max(1.2, this.visibleHalfZ - CARD_LENGTH * 0.68);
      item.spreadX = clamp(coord.x, -maxX, maxX);
      item.spreadZ = clamp(coord.z, -maxZ, maxZ);
      item.spreadScale = spreadCardScale;
    }
  }

  beginSpotlightIntro() {
    this.stage = 'INTRO_DIM';
    this.stageTimer = 0;
    this.recomputeSpreadTargets();

    const offTopZ = -(this.fullTopZ + CARD_LENGTH + 0.65);
    for (const item of this.drawnItems) {
      item.mesh.visible = true;
      item.shadow.visible = true;
      item.introFromX = item.spreadX * 0.35;
      item.introFromY = 0.06;
      item.introFromZ = offTopZ;
      item.introFromScale = item.spreadScale;
      item.introFromYaw = item.isReversed ? Math.PI : 0;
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

    // 距離鏡頭 4.55 單位，微幅偏上 0.14 單位留出下方牌名橫幅空間
    const dist = 4.55;
    const pos = camPos
      .clone()
      .addScaledVector(forward, dist)
      .addScaledVector(up, 0.14);

    // 相機位於 (0, cos(tilt)*D, sin(tilt)*D)，繞 X 軸正轉 tiltRad 即可讓卡牌表面完全垂直正對鏡頭
    const camPitch = Math.atan2(camPos.z, camPos.y);
    return { pos, camPitch };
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
        // 正在端詳某張牌 -> 點擊放回桌上
        this.inspectingIdx = -1;
        this.hideCloseupBanner();
        return true;
      }

      // 檢測是否點中牌桌上的某張牌陣卡牌
      const hw = CARD_WIDTH * 0.55;
      const hl = CARD_LENGTH * 0.55;
      for (let i = 0; i < this.drawnItems.length; i++) {
        const item = this.drawnItems[i];
        if (
          Math.abs(worldX - item.spreadX) <= hw &&
          Math.abs(worldZ - item.spreadZ) <= hl
        ) {
          this.inspectingIdx = i;
          this.showCloseupBanner(item);
          return true;
        }
      }
    }
    return false;
  }

  showCloseupBanner(item) {
    if (!this.closeupBannerEl) return;
    const orientText = item.isReversed ? '逆位 Reversed' : '正位 Upright';
    const orientClass = item.isReversed ? 'rev-tag' : 'up-tag';
    this.closeupBannerEl.innerHTML = `
      <div class="cb-slot">第 ${item.slotIdx + 1} 張 · 【${item.slot.label}】</div>
      <div class="cb-name">${item.deckCard.zhName} <span>${item.deckCard.enName}</span></div>
      <div class="cb-orient ${orientClass}">${orientText}</div>
    `;
    this.closeupBannerEl.classList.remove('hidden');
  }

  hideCloseupBanner() {
    if (!this.closeupBannerEl) return;
    this.closeupBannerEl.classList.add('hidden');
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
      item.awayAnim = Math.min(1, item.awayAnim + clampedDt * 1.85);
      // 先微幅浮起再滑順加速往正上方移出畫面（像被對面塔羅師抽走）
      const t = easeInOutCubic(item.awayAnim);
      const liftY = Math.sin(item.awayAnim * Math.PI) * 0.22;

      const x = lerp(item.fromX, item.awayX, t);
      const z = lerp(item.fromZ, item.awayZ, t);
      const y = lerp(item.fromY, item.awayY, t) + liftY;

      let targetYaw = item.awayYaw;
      if (targetYaw - item.fromYaw > Math.PI) targetYaw -= Math.PI * 2;
      if (targetYaw - item.fromYaw < -Math.PI) targetYaw += Math.PI * 2;
      const yaw = lerp(item.fromYaw, targetYaw, t);

      item.mesh.position.set(x, y, z);
      item.mesh.scale.setScalar(1.0);
      item.mesh.rotation.set(0, yaw, 0, 'XYZ');

      item.shadow.position.set(x + 0.02, 0.002, z + 0.04);
      item.shadow.scale.setScalar(1.0);
      item.shadow.rotation.y = yaw;
      item.labelEl.style.opacity = '0';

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

    if (this.stage === 'COLLECT_LAST') {
      // 等待最後一張牌與桌面剩餘牌列一起往上收出畫面後，再開啟暗場聚光燈擺陣
      this.stageTimer += clampedDt;
      this.stepAwayCollectItems(clampedDt);
      if (this.stageTimer >= 0.62) {
        this.beginSpotlightIntro();
      }
      return;
    }

    if (this.stage === 'INTRO_DIM') {
      // 1.35 秒：畫面變暗 + 聚光燈亮起 + 塔羅師將收走的牌從畫面正上方依序擺入中央牌陣（背面朝上）
      this.stageTimer += clampedDt;
      const dur = 1.35;
      const rawT = clamp(this.stageTimer / dur, 0, 1);
      const dimEase = easeInOutCubic(clamp(this.stageTimer / 0.95, 0, 1));

      this.dimFactor = dimEase;
      this.applyLighting(this.dimFactor, 0);

      const n = this.drawnItems.length;
      for (let i = 0; i < n; i++) {
        const item = this.drawnItems[i];
        // 依牌位順序帶微時間差從上方滑入中央牌陣
        const stagger = n > 1 ? (i / (n - 1)) * 0.24 : 0;
        const localRaw = clamp((rawT - stagger * 0.8) / (1 - stagger * 0.8), 0, 1);
        const easeT = easeOutCubic(localRaw);
        const arcLift = Math.sin(localRaw * Math.PI) * 0.18;

        const x = lerp(item.introFromX, item.spreadX, easeT);
        const z = lerp(item.introFromZ, item.spreadZ, easeT);
        const y = lerp(item.introFromY, 0.016, easeT) + arcLift;

        item.mesh.position.set(x, y, z);
        item.mesh.scale.setScalar(item.spreadScale);
        item.mesh.rotation.set(0, item.introFromYaw, 0, 'XYZ');

        item.shadow.visible = true;
        item.shadow.position.set(x + 0.03, 0.002, z + 0.05);
        item.shadow.scale.setScalar(item.spreadScale);
        item.shadow.rotation.y = item.introFromYaw;
      }

      this.updateSlotLabelsProjection(rawT > 0.45 ? (rawT - 0.45) / 0.55 : 0);

      if (rawT >= 1) {
        this.stage = 'SEQUENTIAL_FLIP';
        this.currentRevealIdx = 0;
        this.cardPhaseTimer = 0;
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
      // 0.00 ~ 0.92s：從牌桌拿起飛到眼前 + 同步翻轉 180° 掀開牌面
      // 0.92 ~ 2.28s：停在眼前細看（微幅呼吸懸浮 + 顯示牌名正逆位）
      // 2.28 ~ 3.02s：放回牌桌中央對應牌陣位置（正面朝上）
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

      const breathY = liftBlend > 0.95 ? Math.sin(nowMs * 0.004) * 0.015 : 0;
      const yaw = activeItem.isReversed ? Math.PI : 0;
      const pitch = camPitch * liftBlend;
      const roll = Math.PI * flipBlend;

      activeItem.mesh.position.set(
        lerp(activeItem.spreadX, closeupPos.x, liftBlend),
        lerp(0.018, closeupPos.y + breathY, liftBlend),
        lerp(activeItem.spreadZ, closeupPos.z, liftBlend)
      );
      activeItem.mesh.scale.setScalar(lerp(activeItem.spreadScale, 1.04, liftBlend));
      activeItem.mesh.rotation.set(pitch, yaw, roll, 'XYZ');
      // 拿近時呈現溫潤清晰的原色紙面，放回桌面時轉為柔和燭光暖紙色，完全不刺眼
      const lum = lerp(0.84, 0.96, liftBlend);
      activeItem.frontMat.color.setRGB(lum, lum * 0.98, lum * 0.94);

      // 拿近時桌面陰影淡出縮小，放回桌面時恢復
      activeItem.shadow.visible = liftBlend < 0.85;
      activeItem.shadow.position.set(
        activeItem.spreadX + 0.03,
        0.002,
        activeItem.spreadZ + 0.05
      );
      activeItem.shadow.scale.setScalar(activeItem.spreadScale * (1 - liftBlend * 0.6));

      this.updateSlotLabelsProjection(1.0, liftBlend > 0.25 ? this.currentRevealIdx : -1);

      if (t >= 3.24) {
        this.currentRevealIdx++;
        this.cardPhaseTimer = 0;
        if (this.currentRevealIdx >= this.drawnItems.length) {
          this.stage = 'COMPLETE';
          this.hideCloseupBanner();
          this.applyLighting(1.0, 0);
          if (typeof this.onStateChange === 'function') {
            this.onStateChange({
              stage: 'COMPLETE',
              totalSlots: this.drawnItems.length
            });
          }
        } else if (typeof this.onStateChange === 'function') {
          this.onStateChange({
            stage: 'SEQUENTIAL_FLIP',
            revealIndex: this.currentRevealIdx,
            totalSlots: this.drawnItems.length
          });
        }
      }
      return;
    }

    if (this.stage === 'COMPLETE') {
      // 全部翻開後靜置於聚光燈下；若點擊某張牌可隨時再次拿近細看
      const targetInspect = this.inspectingIdx >= 0 ? 1 : 0;
      this.inspectBlend += (targetInspect - this.inspectBlend) * Math.min(1, clampedDt * 10);
      this.applyLighting(1.0, this.inspectBlend);

      const { pos: closeupPos, camPitch } = this.getCloseupPose();
      const breathY = Math.sin(nowMs * 0.0035) * 0.014;

      for (let i = 0; i < this.drawnItems.length; i++) {
        const item = this.drawnItems[i];
        const isInspected = i === this.inspectingIdx;
        const b = isInspected ? this.inspectBlend : 0;
        const yaw = item.isReversed ? Math.PI : 0;

        item.mesh.position.set(
          lerp(item.spreadX, closeupPos.x, b),
          lerp(0.018, closeupPos.y + breathY, b),
          lerp(item.spreadZ, closeupPos.z, b)
        );
        item.mesh.scale.setScalar(lerp(item.spreadScale, 1.05, b));
        item.mesh.rotation.set(camPitch * b, yaw, Math.PI, 'XYZ');
        const lum = lerp(0.84, 0.96, b);
        item.frontMat.color.setRGB(lum, lum * 0.98, lum * 0.94);
        item.shadow.visible = b < 0.8;
      }

      this.updateSlotLabelsProjection(1.0, this.inspectingIdx);
    }
  }

  markItemRevealedLabel(item) {
    item.revealed = true;
    const orientShort = item.isReversed ? '逆位' : '正位';
    const orientCls = item.isReversed ? 'rev' : 'up';
    item.labelEl.innerHTML = `
      <span class="slot-role">${item.slotIdx + 1}. ${item.slot.label}</span>
      <span class="slot-card-name revealed ${orientCls}">${item.deckCard.zhName} · ${orientShort}</span>
    `;
  }

  updateSlotLabelsProjection(globalAlpha = 1, hiddenIdx = -1) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const projVec = new THREE.Vector3();

    for (let i = 0; i < this.drawnItems.length; i++) {
      const item = this.drawnItems[i];
      if (i === hiddenIdx || globalAlpha <= 0.01) {
        item.labelEl.style.opacity = '0';
        continue;
      }

      const offsetZ = CARD_LENGTH * item.spreadScale * 0.5 + 0.19;
      projVec.set(item.spreadX, 0.02, item.spreadZ + offsetZ);
      projVec.project(this.camera);

      const sx = (projVec.x * 0.5 + 0.5) * w;
      const sy = (-projVec.y * 0.5 + 0.5) * h;

      item.labelEl.style.transform = `translate(-50%, -50%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
      item.labelEl.style.opacity = String(globalAlpha.toFixed(2));
    }
  }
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
