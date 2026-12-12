/**
 * 塔羅牌 2.5D 桌面洗牌物理引擎
 * 專為「成疊 -> 打散成一攤 -> 點擊碰撞體推牌 & 壓牌支點拖動 & 絨布摩擦防飛出」手感打造
 */

export const CARD_WIDTH = 0.78;
export const CARD_LENGTH = 1.36;
export const CARD_THICKNESS = 0.008;
export const CARD_CORNER_R = 0.065;
// 抽牌階段需拉出距離原位約 0.5 牌高的高度距離，邊框才會亮起並進入放手可選取狀態
export const DRAW_THRESHOLD_DIST = CARD_LENGTH * 0.5;

const HALF_W = CARD_WIDTH * 0.5;
const HALF_L = CARD_LENGTH * 0.5;
const CARD_RADIUS = Math.hypot(HALF_W, HALF_L);
const LAYER_STEP = 0.0026;
const FLAT_BASE_CLEARANCE = 0.006;
// 矩形轉動慣量 I = m * (w^2 + l^2) / 12，假設 m = 1
const CARD_INERTIA = (CARD_WIDTH * CARD_WIDTH + CARD_LENGTH * CARD_LENGTH) / 12;

export class TarotShufflePhysics {
  constructor(maxCards = 78) {
    this.maxCards = maxCards;
    this.activeCount = maxCards;

    // 可即時調校的手感參數
    this.params = {
      colliderRadius: 0.40,   // 手指碰撞體半徑
      friction: 15.0,         // 桌面絨布摩擦係數
      pushForce: 0.30,        // 碰撞體推牌力道
      dragStiffness: 11.0,    // 壓住牌時的彈簧跟手度
      cardToCard: 0.10,       // 牌推牌連鎖反應強度
      fanPullDist: 0.24,      // 橫向滑過牌列時的輕微觸覺浮起距離（遠低於 0.75 牌高門檻）
      fanWaveSpeed: 9.6       // 抽牌波動回落速度
    };

    // 多排階梯微拱形卡槽資訊
    this.tierSlots = [];

    // 桌面安全邊界（由相機視角動態更新）
    this.bounds = {
      halfX: 3.2,
      halfZ: 4.2
    };
    this.visibleHalfX = 3.8;
    this.visibleHalfZ = 4.9;
    this.fannedTopEdgeZ = null;
    this.fannedBotEdgeZ = null;

    // 狀態：'STACKED' | 'GATHERING' | 'STACK_PAUSE' | 'FANNING' | 'FANNED' | 'SHUFFLING' | 'REVEAL'
    this.mode = 'STACKED';
    this.onModeChange = null;
    this.onCardDraw = null;
    this.onPreselectChange = null;
    this.onCarouselChange = null;
    this.canDrawCards = true;
    this.gatherProgress = 0;
    this.afterGatherFan = false;
    this.stackPauseTimer = 0;
    this.fanElapsed = 0;
    this.scatterFlatten = 0;
    this.fanCurve = null;
    this.selectedFanRank = -1;
    this.highlightedCard = null;
    this.isPullingCard = false;
    this.isPullReadyToRelease = false;
    this.lastHoverRank = -1;
    this.fanSweepActivity = 0;

    // 單排放大 3D 弧形命運轉盤（Carousel Wheel）連續捲動狀態
    this.carouselIndex = 0;
    this.carouselVel = 0;
    this.carouselSnapTarget = null;
    this.carouselSnapCard = null;
    this.userMovedSinceDraw = false;
    this.isScrubberDragging = false;
    this.fanZoomProgress = 0;
    this.zoomScreenHalfX = null;
    this.zoomTopEdgeZ = null;
    this.zoomBotEdgeZ = null;
    this.activeCamY = 13.5;
    this.activeCamZ = 1.66;
    this._lastReportedSlot = -1;
    this._lastReportedTotal = -1;

    // 初始洗亂一次牌號對應，之後每一輪都真實承接桌面物理洗牌結果
    const initDeckIds = Array.from({ length: maxCards }, (_, idx) => idx);
    for (let i = initDeckIds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [initDeckIds[i], initDeckIds[j]] = [initDeckIds[j], initDeckIds[i]];
    }

    // 建立所有卡牌剛體資料
    this.cards = [];
    for (let i = 0; i < maxCards; i++) {
      this.cards.push({
        index: i,
        deckId: initDeckIds[i], // 對應 TAROT_DECK[deckId] 真實牌面
        isDrawn: false,         // 是否已被抽出至牌陣中
        slotWeight: 1.0,        // 轉盤槽位佔比（抽出瞬間維持 1.0 保留空缺不跳動，待牌飛離後再 C2 柔順收合）
        gapCloseDelay: 0,       // 抽出後保留空缺靜止秒數
        gapCloseProgress: 0,    // 空缺柔順收合進度 (0..1)
        carouselSlotPos: i,     // 在連續轉盤座標軸上的即時槽位中心
        undrawnIdx: i,          // 在未抽牌清單中的序號
        x: 0,
        y: (i + 0.5) * CARD_THICKNESS,
        z: 0,
        angle: 0,
        tiltX: 0,
        tiltZ: 0,
        hoverLift: 0,
        fanPull: 0,
        fanPullVel: 0,
        fanShiftU: 0,
        pullProgress: 0,
        pullOffsetX: 0,
        isDrawArmed: false,
        borderGlow: 0,          // 金色邊框亮度 (0..1)
        renderScale: 1.0,       // 3D 弧形轉盤放大倍率 (1.0 為標準牌桌尺寸)
        worldBankZ: 0,          // 世界座標 3D 圓柱滾轉傾角（越旁邊的牌越往深處傾斜）
        worldPitchX: 0,         // 世界座標 3D 球面俯仰微傾
        depthShade: 1.0,        // 3D 景深燭光明暗係數（中央聚光 1.04 -> 兩翼深處 0.43）
        returningToSlot: false,
        isReversed: false,      // 洗牌後收牌決定的正逆位
        vx: 0,
        vz: 0,
        omega: 0,
        rank: i,                // 疊放層序 (0 最底 .. activeCount-1 最頂)
        pinnedBy: null,         // 壓住此牌的 pointerId
        anchorLocalX: 0,
        anchorLocalZ: 0,
        scatterDelay: 0,        // 打散時的微時間差
        scatterImpulseDone: true,
        gatherStartX: 0,
        gatherStartY: 0,
        gatherStartZ: 0,
        gatherStartAngle: 0,
        targetStackX: 0,
        targetStackZ: 0,
        targetStackAngle: 0,
        fanStartX: 0,
        fanStartY: 0,
        fanStartZ: 0,
        fanStartAngle: 0,
        fanRevOffset: 0
      });
    }

    // 作用中的滑鼠/手指碰撞體 Map<pointerId, PointerCollider>
    this.pointers = new Map();
    this.topRankCounter = maxCards;

    this.initNeatStack();
  }

  setMode(nextMode) {
    if (this.mode === nextMode) return;
    this.mode = nextMode;
    if (nextMode !== 'FANNED') {
      this.selectedFanRank = -1;
      this.highlightedCard = null;
      this.isPullingCard = false;
      this.isPullReadyToRelease = false;
    }
    if (typeof this.onModeChange === 'function') {
      this.onModeChange(nextMode);
    }
  }

  setBounds(visibleHalfX, visibleHalfZ) {
    this.visibleHalfX = visibleHalfX;
    this.visibleHalfZ = visibleHalfZ;
    // 預留牌身半徑邊距，確保整張牌都不會超出螢幕
    const marginX = Math.max(0.52, HALF_W * 0.95);
    const marginZ = Math.max(0.68, HALF_L * 0.72);
    this.bounds.halfX = Math.max(1.2, visibleHalfX - marginX);
    this.bounds.halfZ = Math.max(1.6, visibleHalfZ - marginZ);

    if (this.mode === 'FANNING' || this.mode === 'FANNED') {
      this.buildTiersLayout();
    }
  }

  /**
   * 由外部量測頂部說明牌匾下緣與底部按鈕上緣對應的桌面 Z 座標，確保抽牌列絕不與上下 HUD 重疊
   */
  setFannedVerticalLimits(topEdgeZ, botEdgeZ) {
    const nextTop = Number.isFinite(topEdgeZ) ? topEdgeZ : null;
    const nextBot = Number.isFinite(botEdgeZ) ? botEdgeZ : null;
    const changed =
      (nextTop === null) !== (this.fannedTopEdgeZ === null) ||
      (nextBot === null) !== (this.fannedBotEdgeZ === null) ||
      (nextTop !== null && Math.abs(nextTop - this.fannedTopEdgeZ) > 0.015) ||
      (nextBot !== null && Math.abs(nextBot - this.fannedBotEdgeZ) > 0.015);
    if (!changed) return;
    this.fannedTopEdgeZ = nextTop;
    this.fannedBotEdgeZ = nextBot;

    if (this.mode === 'FANNING' || this.mode === 'FANNED') {
      this.buildTiersLayout();
    }
  }

  /**
   * 由外部量測「鏡頭推進特寫（zoomBlend = 1）」時螢幕左右邊界與上下 HUD 對應的桌面座標，
   * 讓抽牌時的扇形精準呈現寬鬆間距且左右兩端自然延伸超出畫面外
   */
  setZoomedDrawViewport({ screenHalfX, topEdgeZ, botEdgeZ } = {}) {
    this.zoomScreenHalfX = Number.isFinite(screenHalfX) ? screenHalfX : null;
    this.zoomTopEdgeZ = Number.isFinite(topEdgeZ) ? topEdgeZ : null;
    this.zoomBotEdgeZ = Number.isFinite(botEdgeZ) ? botEdgeZ : null;
    if (this.mode === 'FANNING' || this.mode === 'FANNED') {
      this.buildTiersLayout();
    }
  }

  setCameraPose(camY, camZ) {
    if (Number.isFinite(camY)) this.activeCamY = camY;
    if (Number.isFinite(camZ)) this.activeCamZ = camZ;
  }

  setActiveCardCount(count) {
    const clamped = Math.max(10, Math.min(this.maxCards, Math.round(count)));
    if (clamped === this.activeCount) return;
    this.activeCount = clamped;

    // 釋放超出範圍卡牌上的鎖定
    for (let i = clamped; i < this.maxCards; i++) {
      this.cards[i].pinnedBy = null;
    }
    this.normalizeRanks();

    if (this.mode === 'STACKED') {
      this.initNeatStack();
    } else if (this.mode === 'FANNED') {
      this.buildTiersLayout();
    }
  }

  /**
   * 立即排成自然整齊的一疊（背面朝上）：
   * 預設一開始即亂數洗勻牌序並賦予每張牌約 50/50 隨機初始正逆位角度（0° 或 ±180°），
   * 後續玩家搓洗時在此物理角度基礎上真實旋轉，收牌時再依玩家洗牌結束當下的真實角度決定最終正逆位。
   */
  initNeatStack({ preShuffle = true } = {}) {
    this.setMode('STACKED');
    this.scatterFlatten = 0;
    this.afterGatherFan = false;
    this.fanZoomProgress = 0;
    this.pointers.clear();

    let shuffledRanks = null;
    if (preShuffle) {
      shuffledRanks = Array.from({ length: this.activeCount }, (_, idx) => idx);
      for (let i = shuffledRanks.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = shuffledRanks[i];
        shuffledRanks[i] = shuffledRanks[j];
        shuffledRanks[j] = tmp;
      }
    }

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const rank = shuffledRanks ? shuffledRanks[i] : i;
      const reversed = preShuffle ? Math.random() < 0.5 : false;
      c.isDrawn = false;
      c.pinnedBy = null;
      c.vx = 0;
      c.vz = 0;
      c.omega = 0;
      c.tiltX = 0;
      c.tiltZ = 0;
      c.hoverLift = 0;
      c.fanPull = 0;
      c.fanPullVel = 0;
      c.fanShiftU = 0;
      c.pullProgress = 0;
      c.pullOffsetX = 0;
      c.isDrawArmed = false;
      c.borderGlow = 0;
      c.renderScale = 1.0;
      c.returningToSlot = false;
      c.isReversed = reversed;
      c.rank = rank;
      c.scatterImpulseDone = true;
      // 極細微的手工疊牌自然誤差
      c.x = (Math.random() - 0.5) * 0.022;
      c.z = (Math.random() - 0.5) * 0.022;
      c.y = (rank + 0.5) * CARD_THICKNESS;
      const baseAngle = reversed ? (Math.random() < 0.5 ? Math.PI : -Math.PI) : 0;
      c.angle = baseAngle + (Math.random() - 0.5) * 0.032;
    }
    this.topRankCounter = this.activeCount;
  }

  /**
   * 回收所有已抽出的牌回牌組，準備新一局洗牌
   */
  restoreAllDrawnCards() {
    for (let i = 0; i < this.maxCards; i++) {
      const c = this.cards[i];
      c.isDrawn = false;
      c.renderScale = 1.0;
      c.worldBankZ = 0;
      c.worldPitchX = 0;
      c.depthShade = 1.0;
      c.slotWeight = 1.0;
      c.gapCloseDelay = 0;
      c.gapCloseProgress = 0;
    }
    this.selectedFanRank = -1;
    this.highlightedCard = null;
    this.carouselSnapTarget = null;
    this.carouselSnapCard = null;
    this.userMovedSinceDraw = false;
  }

  /**
   * 抽滿牌陣最後一張的瞬間立即鎖死所有卡牌互動與預選高亮，避免快速連點殘留金框
   */
  lockCardInteraction() {
    this.canDrawCards = false;
    for (const p of this.pointers.values()) {
      if (p.pinnedCard && p.pinnedCard.pinnedBy === p.id) {
        p.pinnedCard.pinnedBy = null;
      }
    }
    this.pointers.clear();
    this.hoverPoint = null;
    this.selectedFanRank = -1;
    this.highlightedCard = null;
    this.isPullingCard = false;
    this.isPullReadyToRelease = false;
    this.lastHoverRank = -1;
    this.fanSweepActivity = 0;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      c.pullProgress = 0;
      c.pullOffsetX = 0;
      c.isDrawArmed = false;
      c.borderGlow = 0;
      c.returningToSlot = false;
      if (c.fanPullVel > 0) c.fanPullVel = 0;
    }
    this.carouselVel = 0;
    this.carouselSnapTarget = null;
    this.carouselSnapCard = null;
  }

  /**
   * 平滑動畫收攏回一疊：
   * 1) 透過「保留重疊偏序的空間拓撲排序」將桌面上真實洗完的 (x, z) 散落位置與上下壓疊關係轉為真實收牌順序
   * 2) 依每張牌洗完當下的真實角度 c.angle 就近對齊 0° (正位) 或 ±180° (逆位)
   */
  gatherToStack(thenFan = false) {
    const wasShuffling = this.mode === 'SHUFFLING';
    this.afterGatherFan = thenFan;
    this.setMode('GATHERING');
    this.gatherProgress = 0;
    this.gatherStartZoom = this.fanZoomProgress || 0;
    this.carouselVel = 0;
    this.carouselSnapTarget = null;
    for (const p of this.pointers.values()) {
      p.pinnedCard = null;
    }
    this.pointers.clear();

    if (wasShuffling) {
      this.computeSpatialTopologicalRanks();
    } else {
      this.normalizeRanks();
    }

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      c.pinnedBy = null;
      c.vx = 0;
      c.vz = 0;
      c.omega = 0;
      c.fanPull = 0;
      c.hoverLift = 0;
      c.borderGlow = 0;
      c.scatterImpulseDone = true;

      if (wasShuffling) {
        c.y = CARD_THICKNESS * 0.5 + FLAT_BASE_CLEARANCE + c.rank * LAYER_STEP;
      }

      c.gatherStartX = c.x;
      c.gatherStartY = c.y;
      c.gatherStartZ = c.z;
      c.gatherStartScale = c.renderScale || 1.0;
      c.gatherStartBankZ = c.worldBankZ || 0;
      c.gatherStartPitchX = c.worldPitchX || 0;
      c.gatherStartShade = c.depthShade ?? 1.0;
      // 將角度正規化到 [-PI, PI]，就近轉向 0 (正位) 或 ±PI (逆位)，保留真實洗牌正逆位且不轉冤枉圈
      c.angle = normalizeAngle(c.angle);
      c.gatherStartAngle = c.angle;

      if (Math.abs(c.angle) > Math.PI * 0.5) {
        c.isReversed = true;
        const revBase = c.angle >= 0 ? Math.PI : -Math.PI;
        c.targetStackAngle = revBase + (Math.random() - 0.5) * 0.026;
      } else {
        c.isReversed = false;
        c.targetStackAngle = (Math.random() - 0.5) * 0.026;
      }

      c.targetStackX = (Math.random() - 0.5) * 0.020;
      c.targetStackZ = (Math.random() - 0.5) * 0.020;
    }
  }

  /**
   * 保留桌面重疊上下關係的空間拓撲收牌排序 (Spatial Topological Sort)：
   * - 若桌面上 B 壓在 A 上方 (cardsOverlap2D(A, B) 且 A.rank < B.rank)，強制建立有向邊 A -> B，保證 A 先收在底下、B 疊在上面（零穿透且保留真實疊牌關係）
   * - 沒有互相壓住的散牌與獨立牌群，完全依最後停在桌面上的真實空間位置 (x + z * 0.35，由左上往右下攏牌) 決定收牌先後順序！
   */
  computeSpatialTopologicalRanks() {
    this.normalizeRanks();
    const n = this.activeCount;
    const active = this.cards.slice(0, n);

    const adj = Array.from({ length: n }, () => []);
    const inDegree = new Int32Array(n);

    // 依目前 rank 排序以確保有向邊嚴格由低向高，100% 構成無環圖 (DAG)
    active.sort((a, b) => a.rank - b.rank);

    for (let i = 0; i < n; i++) {
      const lower = active[i];
      for (let j = i + 1; j < n; j++) {
        const upper = active[j];
        if (cardsOverlap2D(lower, upper, 0.015)) {
          adj[i].push(j);
          inDegree[j]++;
        }
      }
    }

    // 空間攏牌掃描權重：模擬雙手由桌面左方／上方往右方／下方收攏成疊
    const spatialScore = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const c = active[i];
      spatialScore[i] = c.x + c.z * 0.36;
    }

    const available = [];
    for (let i = 0; i < n; i++) {
      if (inDegree[i] === 0) available.push(i);
    }

    let nextRank = 0;
    while (available.length > 0) {
      // 挑選目前未被底牌卡住、且空間位置最靠收牌起點的牌先收入牌底
      let bestIdx = 0;
      let bestScore = spatialScore[available[0]];
      for (let k = 1; k < available.length; k++) {
        const sc = spatialScore[available[k]];
        if (sc < bestScore) {
          bestScore = sc;
          bestIdx = k;
        }
      }

      const u = available[bestIdx];
      available[bestIdx] = available[available.length - 1];
      available.pop();

      active[u].rank = nextRank++;

      const neighbors = adj[u];
      for (let m = 0; m < neighbors.length; m++) {
        const v = neighbors[m];
        inDegree[v]--;
        if (inDegree[v] === 0) {
          available.push(v);
        }
      }
    }

    this.topRankCounter = n;
  }

  /**
   * 收牌成疊 -> 停頓落定 -> 扇形推開展示
   */
  gatherAndFan() {
    if (this.mode === 'STACKED') {
      this.startFanning();
    } else {
      this.gatherToStack(true);
    }
  }

  /**
   * 取得目前所有有效卡牌（依物理洗牌收攏後的真實 rank 由低至高排序）
   */
  getActiveCardsOrdered() {
    const ordered = [];
    for (let i = 0; i < this.activeCount; i++) {
      ordered.push(this.cards[i]);
    }
    ordered.sort((a, b) => a.rank - b.rank);
    return ordered;
  }

  /**
   * 取得目前所有尚未被抽出的卡牌（依物理洗牌收攏後的真實 rank 由低至高排序）
   */
  getUndrawnCardsOrdered() {
    const undrawn = [];
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (!c.isDrawn) undrawn.push(c);
    }
    undrawn.sort((a, b) => a.rank - b.rank);
    return undrawn;
  }

  /**
   * 同步計算每張牌在連續轉盤座標軸上的中心位置 c.carouselSlotPos：
   * - 未抽出的牌佔寬 1.0；剛抽出的牌先維持 slotWeight = 1.0（保留真實空缺完全不跳動），
   *   等該牌完整飛出畫面頂端後（0.72s），若仍需繼續抽牌才以 C2 五次平滑曲線柔順收合至 0
   */
  syncCarouselSlotPositions(dt = 0) {
    const ordered = this.getActiveCardsOrdered();
    let cursor = 0;
    for (let i = 0; i < ordered.length; i++) {
      const c = ordered[i];
      const w = c.isDrawn ? (c.slotWeight ?? 0) : 1.0;
      c.carouselSlotPos = cursor + 0.5 * w - 0.5;
      cursor += w;
    }

    if (this.canDrawCards && dt > 0) {
      let leftShiftCompensation = 0;
      let anyChanged = false;
      for (let i = 0; i < ordered.length; i++) {
        const c = ordered[i];
        if (!c.isDrawn || (c.slotWeight ?? 0) <= 0) continue;
        if (c.gapCloseDelay > 0) {
          c.gapCloseDelay = Math.max(0, c.gapCloseDelay - dt);
          continue;
        }
        const prevW = c.slotWeight ?? 0;
        c.gapCloseProgress = Math.min(1, (c.gapCloseProgress || 0) + dt / 0.88);
        const u = c.gapCloseProgress;
        // C2 五次平滑曲線 (smootherstep)：起點與終點的速度與加速度皆為 0，徹底消除任何跳動感
        const ease = u * u * u * (u * (u * 6 - 15) + 10);
        const nextW = u >= 1 ? 0 : 1 - ease;
        const dw = nextW - prevW;
        c.slotWeight = nextW;
        anyChanged = true;

        // 若收合中的空缺位於當前視角中心左側，同步平移 carouselIndex，確保當前凝視的牌不會被左側收合拉走
        if (c.carouselSlotPos < this.carouselIndex - 0.55) {
          leftShiftCompensation += dw;
        }
      }

      if (leftShiftCompensation !== 0) {
        this.carouselIndex += leftShiftCompensation;
        if (this.carouselSnapTarget !== null) {
          this.carouselSnapTarget = Math.max(0, this.carouselSnapTarget + leftShiftCompensation);
        }
      }

      if (anyChanged) {
        cursor = 0;
        for (let i = 0; i < ordered.length; i++) {
          const c = ordered[i];
          const w = c.isDrawn ? (c.slotWeight ?? 0) : 1.0;
          c.carouselSlotPos = cursor + 0.5 * w - 0.5;
          cursor += w;
        }
      }
    }

    const undrawn = [];
    let hasOpenGapNearCenter = false;
    for (let i = 0; i < ordered.length; i++) {
      const c = ordered[i];
      if (!c.isDrawn) {
        c.undrawnIdx = undrawn.length;
        undrawn.push(c);
      } else {
        c.undrawnIdx = -1;
        if ((c.slotWeight ?? 0) > 0.015 && Math.abs(c.carouselSlotPos - this.carouselIndex) < 0.78) {
          hasOpenGapNearCenter = true;
        }
      }
    }

    const maxSpan = Math.max(0, cursor - 1);
    return { ordered, undrawn, maxSpan, hasOpenGapNearCenter };
  }

  /**
   * 找出距離指定連續槽位座標 targetPos 最近的未抽卡牌
   */
  findNearestUndrawnToPos(targetPos, undrawnList = null) {
    const undrawn = undrawnList || this.getUndrawnCardsOrdered();
    if (!undrawn.length) return null;
    let best = undrawn[0];
    let bestDist = Math.abs(best.carouselSlotPos - targetPos);
    for (let i = 1; i < undrawn.length; i++) {
      const c = undrawn[i];
      const dist = Math.abs(c.carouselSlotPos - targetPos);
      if (dist < bestDist) {
        bestDist = dist;
        best = c;
      }
    }
    return best;
  }

  /**
   * 計算「單排圓弧 3D 立體命運轉盤（Rounded 3D Arc Drum — 鏡頭推進特寫）」幾何參數：
   * - 空間更寬鬆、左右兩側自然延伸超出畫面外：讓 d = ±3 剛好跨過螢幕左右邊緣，畫面內從容呈現約 7 張牌，每張牌之間留有寬裕呼吸感
   * - 邊緣更圓弧 ＋ 強烈 3D 縱深（越旁邊的牌越退往畫面深處）
   */
  getCarouselMetrics() {
    const aspect = this.visibleHalfX / Math.max(0.5, this.visibleHalfZ);
    const isPortrait = aspect < 0.92;

    const screenHalfX =
      this.zoomScreenHalfX !== null
        ? Math.max(1.5, this.zoomScreenHalfX)
        : Math.max(2.1, this.visibleHalfX / 0.94);

    const rawTop = this.zoomTopEdgeZ ?? this.fannedTopEdgeZ;
    const rawBot = this.zoomBotEdgeZ ?? this.fannedBotEdgeZ;
    const topLimit =
      rawTop !== null ? rawTop + 0.12 : -this.visibleHalfZ * 0.62 + (isPortrait ? 1.3 : 1.0);
    const botLimit =
      rawBot !== null ? rawBot - 0.12 : this.visibleHalfZ * 0.62 - (isPortrait ? 1.0 : 0.85);

    const availZ = Math.max(1.75, botLimit - topLimit);
    const desiredBaseScale = isPortrait ? 0.95 : 1.08;
    const focusRatio = 1.24;
    const focusLiftZ = isPortrait ? 0.25 : 0.29;

    // 垂直高度限制（避開頂部牌匾與底部滑軌）+ 水平寬鬆度限制（確保中央牌與左右鄰牌之間留出從容不擁擠的間距）
    const maxAllowedVert = (availZ - focusLiftZ - 0.10) / 2.15;
    const maxAllowedHoriz = screenHalfX * 0.54;
    const baseScale = clamp(
      Math.min(desiredBaseScale, maxAllowedVert, maxAllowedHoriz),
      0.66,
      1.24
    );
    const focusScale = baseScale * focusRatio;

    // 讓 d = ±3 考量 3D 懸浮透視放大後，牌面剛好跨在螢幕左右邊界上（內側約 65% 在畫面內、外側約 35% 順著圓環往下延伸出畫面！）
    const targetEdgeX = clamp(screenHalfX * 0.92, 1.74 * baseScale, 3.35 * baseScale);
    const arcRx = targetEdgeX / 0.857;
    // 加大垂直環半徑 arcRz 使左右兩翼順著正圓環明顯往下彎入畫面下緣外，絕不水平拉直
    const minRingRz = isPortrait ? 2.28 : 2.38;
    const arcRz = Math.max(minRingRz, arcRx * 0.92);

    const minCenterZ = topLimit + focusLiftZ + HALF_L * focusScale * 1.08 + 0.04;
    const maxCenterZ = botLimit - 0.85 * baseScale;
    const centerZ =
      minCenterZ <= maxCenterZ
        ? lerp(minCenterZ, maxCenterZ, isPortrait ? 0.22 : 0.26)
        : topLimit + focusLiftZ + HALF_L * focusScale * 1.05;

    const stepTheta = 0.31;
    // 在順著圓環彎出螢幕左右／下方邊界外後 (|d| > 5.2) 才於幕後收隱
    const fullVisibleD = 5.2;
    const fadeOutSpan = 1.3;
    const dragUnitWorldX = Math.max(0.45, arcRx * 0.36);

    return {
      isPortrait,
      screenHalfX,
      baseScale,
      focusScale,
      focusLiftZ,
      centerZ,
      arcRx,
      arcRz,
      stepTheta,
      fullVisibleD,
      fadeOutSpan,
      dragUnitWorldX
    };
  }

  /**
   * 將連續槽位差 d 映射為平滑無折角的圓環極角 theta (-PI .. +PI)：
   * - 頂部主視區 (|effD| <= 3.4) 等角步進，呈現均勻圓弧
   * - 兩側與下半環 (|effD| > 3.4) C1 平滑漸近至 ±PI，整副牌構成完整圓環，絕不產生左右水平直線折角
   */
  computeRingThetaForOffset(d, stepTheta = 0.31) {
    const effD = d + Math.tanh(d * 1.7) * 0.32;
    const absEff = Math.abs(effD);
    const sign = effD >= 0 ? 1 : -1;
    const kneeD = 3.4;
    const kneeTheta = kneeD * stepTheta; // ~1.054 rad (~60.4°)
    if (absEff <= kneeD) {
      return effD * stepTheta;
    }
    const remSpan = Math.PI * 0.96 - kneeTheta;
    const extra = remSpan * Math.tanh(((absEff - kneeD) * stepTheta) / remSpan);
    return sign * (kneeTheta + extra);
  }

  /**
   * 依據相對中央準星的連續槽位差 d = c.carouselSlotPos - carouselIndex 計算卡牌純圓環 3D 姿態
   */
  getCarouselPoseForOffset(d, metrics = null) {
    const m = metrics || this.getCarouselMetrics();
    const absD = Math.abs(d);
    const focusWeight = Math.exp(-d * d * 1.9);

    const theta = this.computeRingThetaForOffset(d, m.stepTheta);
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    // 1. 100% 純圓環軌跡（完全移除水平直線外推項！兩旁卡牌順著圓周自然往下彎成環狀並滑出畫面邊界）
    const x = m.arcRx * sinT;
    const arcDropZ = m.arcRz * (1 - cosT);
    const z = m.centerZ + arcDropZ - m.focusLiftZ * focusWeight;
    const angle = -theta * 0.96;

    // 2. 僅在順著圓環完全離開螢幕邊界外 (|d| > 5.2) 才於幕後平滑收隱
    let cullScale = 1.0;
    if (absD > m.fullVisibleD) {
      const u = clamp((absD - m.fullVisibleD) / m.fadeOutSpan, 0, 1);
      cullScale = 1 - u * u * (3 - 2 * u);
    }

    // 3. 強烈 3D 遠近透視縮放
    const depthScaleFactor = 0.98 / (1 + 0.082 * d * d) + 0.26 * focusWeight;
    const ucScale = m.baseScale * depthScaleFactor;
    const scale = ucScale * cullScale;

    // 4. 真實 3D 縱深高度 Y（中央主牌高浮於鏡頭前，越順著圓環往兩旁與後方 Y 越低退入桌面深處）
    const depthCurve = Math.exp(-absD * 0.56);
    const linearDepth = Math.max(0, 5.4 - absD) * 0.175 + Math.max(0, 40 - absD) * 0.0005;
    const y = 0.02 + (linearDepth + 0.15 * focusWeight) * (m.baseScale / 0.95);

    // 5. 3D 圓環包覆傾角（越旁邊的牌越順著立體環柱往深處側傾與俯仰）
    const worldBankZ = -sinT * 0.30;
    const worldPitchX = (1 - cosT) * 0.14;

    // 6. 3D 景深燭光衰減
    const depthShade = clamp(0.36 + 0.54 * depthCurve + 0.15 * focusWeight, 0.34, 1.06);

    return {
      x,
      y,
      z,
      theta,
      angle,
      scale,
      uncullScale: ucScale,
      cullScale,
      worldBankZ,
      worldPitchX,
      depthShade,
      focusWeight,
      visible: cullScale > 0.01
    };
  }

  buildTiersLayout() {
    const n = this.activeCount;
    const m = this.getCarouselMetrics();
    this.tierSlots = new Array(n);
    const { undrawn } = this.syncCarouselSlotPositions(0);
    const slotByRank = new Map();
    undrawn.forEach((c, idx) => slotByRank.set(c.rank, idx));

    for (let r = 0; r < n; r++) {
      this.tierSlots[r] = {
        row: 0,
        col: slotByRank.get(r) ?? r,
        count: Math.max(1, undrawn.length),
        numRows: 1,
        rowHalfSpanX: this.visibleHalfX,
        rowCenterZ: m.centerZ,
        archHeight: 0.4
      };
    }
  }

  getTierPose(rank, shiftSlot = 0) {
    const { ordered } = this.syncCarouselSlotPositions(0);
    const card = ordered.find((c) => c.rank === rank);
    const slotPos = card ? card.carouselSlotPos : rank;
    const pose = this.getCarouselPoseForOffset(slotPos + shiftSlot - this.carouselIndex);
    return {
      x: pose.x,
      y: pose.y,
      z: pose.z,
      nx: -Math.sin(pose.angle),
      nz: -Math.cos(pose.angle),
      angle: pose.angle,
      scale: pose.scale,
      row: 0
    };
  }

  notifyCarouselChange(force = false) {
    if (typeof this.onCarouselChange !== 'function') return;
    const { undrawn } = this.syncCarouselSlotPositions(0);
    const total = undrawn.length;
    if (total === 0) return;

    const nearest = this.findNearestUndrawnToPos(this.carouselIndex, undrawn) || undrawn[0];
    const focusedSlot = clamp(nearest.undrawnIdx, 0, total - 1);

    // 將連續 carouselIndex 映射回 0 .. total-1 供滑軌平滑顯示
    let continuousUndrawnIdx = focusedSlot;
    if (total > 1) {
      if (this.carouselIndex <= undrawn[0].carouselSlotPos) {
        continuousUndrawnIdx = 0;
      } else if (this.carouselIndex >= undrawn[total - 1].carouselSlotPos) {
        continuousUndrawnIdx = total - 1;
      } else {
        for (let i = 0; i < total - 1; i++) {
          const p0 = undrawn[i].carouselSlotPos;
          const p1 = undrawn[i + 1].carouselSlotPos;
          if (this.carouselIndex >= p0 && this.carouselIndex <= p1) {
            const span = Math.max(0.001, p1 - p0);
            continuousUndrawnIdx = i + (this.carouselIndex - p0) / span;
            break;
          }
        }
      }
    }

    if (
      force ||
      focusedSlot !== this._lastReportedSlot ||
      total !== this._lastReportedTotal ||
      !this.isScrubberDragging
    ) {
      this._lastReportedSlot = focusedSlot;
      this._lastReportedTotal = total;
      this.onCarouselChange({
        continuousIndex: clamp(continuousUndrawnIdx, 0, total - 1),
        focusedSlot,
        totalUndrawn: total,
        card: nearest
      });
    }
  }

  /**
   * 外部快速滑軌設定轉盤位置（nextUndrawnIdx 範圍為 0 .. undrawn.length - 1）
   */
  setCarouselIndex(nextUndrawnIdx, { dragging = false } = {}) {
    const { undrawn } = this.syncCarouselSlotPositions(0);
    if (!undrawn.length) return;
    this.isScrubberDragging = dragging;
    this.userMovedSinceDraw = true;
    this.carouselVel = 0;
    const clampedU = clamp(nextUndrawnIdx, 0, undrawn.length - 1);

    if (dragging) {
      const i0 = Math.floor(clampedU);
      const i1 = Math.min(undrawn.length - 1, i0 + 1);
      const frac = clampedU - i0;
      this.carouselIndex = lerp(undrawn[i0].carouselSlotPos, undrawn[i1].carouselSlotPos, frac);
      this.carouselSnapTarget = null;
      this.carouselSnapCard = null;
    } else {
      const targetCard = undrawn[Math.round(clampedU)] || undrawn[0];
      this.carouselSnapCard = targetCard;
      this.carouselSnapTarget = null;
    }
    this.notifyCarouselChange(true);
  }

  /**
   * 左右微調按鈕（‹ / ›）單步切換上一張／下一張未抽卡牌
   */
  stepCarouselBy(deltaSlots) {
    if (this.mode !== 'FANNED' || !this.canDrawCards) return;
    const { undrawn } = this.syncCarouselSlotPositions(0);
    if (!undrawn.length) return;
    this.userMovedSinceDraw = true;
    const baseCard =
      this.carouselSnapCard && !this.carouselSnapCard.isDrawn
        ? this.carouselSnapCard
        : this.findNearestUndrawnToPos(this.carouselIndex, undrawn) || undrawn[0];
    const nextUndrawnIdx = clamp(baseCard.undrawnIdx + deltaSlots, 0, undrawn.length - 1);
    this.carouselVel = 0;
    this.carouselSnapCard = undrawn[nextUndrawnIdx];
    this.carouselSnapTarget = null;
    this.notifyCarouselChange(true);
  }

  /**
   * 滑鼠滾輪／觸控板雙指滑動支援
   */
  nudgeCarouselWheel(deltaCards) {
    if (this.mode !== 'FANNED' || !this.canDrawCards) return;
    const { undrawn, maxSpan } = this.syncCarouselSlotPositions(0);
    if (!undrawn.length) return;
    this.userMovedSinceDraw = true;
    this.carouselSnapTarget = null;
    this.carouselSnapCard = null;
    this.carouselIndex = clamp(this.carouselIndex + deltaCards, -0.35, maxSpan + 0.35);
    this.carouselVel = clamp(this.carouselVel * 0.4 + deltaCards * 6.0, -32, 32);
  }

  /**
   * 正式確認抽出目前位於中央準星的高亮卡牌：
   * - 若中央剛抽走一張牌、目前仍處於保留空缺靜止期（最近一張未抽牌距離中央 > 0.38）：
   *   不會硬把旁邊的牌瞬移抽走，而是若已過防誤觸間隔則平順將下一張牌滑入中央準星預覽
   * - 抽出瞬間保留 chosen.slotWeight = 1.0，扇形其餘卡牌 0 跳動！
   */
  confirmCarouselSelection() {
    if (this.mode !== 'FANNED' || !this.canDrawCards) return false;
    const { undrawn } = this.syncCarouselSlotPositions(0);
    if (!undrawn.length) return false;

    const nearest = this.findNearestUndrawnToPos(this.carouselIndex, undrawn);
    if (!nearest) return false;
    const distToCenter = Math.abs(nearest.carouselSlotPos - this.carouselIndex);

    // 若中央目前是剛抽完留下的空缺，不直接隔空抽走旁邊未置中的牌，改為平滑旋入中央預覽
    if (distToCenter > 0.38) {
      this.userMovedSinceDraw = true;
      this.carouselVel = 0;
      this.carouselSnapCard = nearest;
      this.carouselSnapTarget = null;
      this.notifyCarouselChange(true);
      return false;
    }

    const ok = this.confirmDrawCardByRank(nearest.rank);
    if (ok) {
      // 關鍵防跳動設計：抽出後 carouselIndex 原地不動、chosen.slotWeight 維持 1.0，
      // 讓剛抽走的牌位留下真實自然空缺，扇形左右鄰牌完全靜止不遞補跳動！
      this.carouselVel = 0;
      this.carouselSnapTarget = null;
      this.carouselSnapCard = null;
      this.userMovedSinceDraw = false;
      this.buildTiersLayout();
      this.notifyCarouselChange(true);
    }
    return ok;
  }

  /**
   * 啟動單排 7 張 3D 弧形命運轉盤展開動畫（從中央牌堆向左右兩側華麗扇形展開）
   */
  startFanning() {
    this.pointers.clear();
    this.normalizeRanks();
    this.selectedFanRank = -1;
    this.highlightedCard = null;
    this.fanElapsed = 0;
    this.fanZoomProgress = 0;
    this.carouselVel = 0;
    this.carouselSnapTarget = null;
    this.carouselSnapCard = null;
    this.userMovedSinceDraw = false;
    this.isScrubberDragging = false;

    // 展開前將已抽牌（若有）空缺歸零、未抽牌佔寬設為 1.0
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      c.slotWeight = c.isDrawn ? 0 : 1.0;
      c.gapCloseDelay = 0;
      c.gapCloseProgress = c.isDrawn ? 1 : 0;
    }

    const { undrawn } = this.syncCarouselSlotPositions(0);
    const midIdx = undrawn.length > 0 ? Math.floor((undrawn.length - 1) * 0.5) : 0;
    this.carouselIndex = undrawn[midIdx] ? undrawn[midIdx].carouselSlotPos : 0;

    this.setMode('FANNING');
    this.buildTiersLayout();
    const metrics = this.getCarouselMetrics();

    undrawn.forEach((c) => {
      c.pinnedBy = null;
      c.vx = 0;
      c.vz = 0;
      c.omega = 0;
      c.hoverLift = 0;
      c.fanPull = 0;
      c.fanPullVel = 0;
      c.fanShiftU = 0;
      c.pullProgress = 0;
      c.pullOffsetX = 0;
      c.isDrawArmed = false;
      c.borderGlow = 0;
      c.returningToSlot = false;

      c.angle = normalizeAngle(c.angle);
      c.fanStartX = c.x;
      c.fanStartY = c.y;
      c.fanStartZ = c.z;
      c.fanStartScale = c.renderScale || 1.0;
      c.fanStartBankZ = c.worldBankZ || 0;
      c.fanStartPitchX = c.worldPitchX || 0;
      c.fanStartShade = c.depthShade ?? 1.0;
      c.fanStartAngle = c.angle;

      const finalPose = this.getCarouselPoseForOffset(
        c.carouselSlotPos - this.carouselIndex,
        metrics
      );
      if (c.isReversed) {
        const optPlus = finalPose.angle + Math.PI;
        const optMinus = finalPose.angle - Math.PI;
        c.fanRevOffset =
          Math.abs(optPlus - c.fanStartAngle) <= Math.abs(optMinus - c.fanStartAngle)
            ? Math.PI
            : -Math.PI;
      } else {
        c.fanRevOffset = 0;
      }
    });
    this.notifyCarouselChange(true);
  }

  /**
   * 1. 將整疊塔羅牌打散成一攤（賦予漩渦放射初速，由桌面摩擦自然停成一攤）
   */
  scatterDeck() {
    this.setMode('SHUFFLING');
    this.afterGatherFan = false;
    this.scatterFlatten = 0;
    this.normalizeRanks();
    const spreadX = this.bounds.halfX * 0.82;
    const spreadZ = this.bounds.halfZ * 0.78;
    const frictionScale = Math.sqrt(this.params.friction / 6.5);

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      c.pinnedBy = null;
      c.hoverLift = 0;
      // 越上層的牌越先滑出（0 ~ 0.22 秒波浪展開）
      const topRatio = c.rank / Math.max(1, this.activeCount - 1);
      c.scatterDelay = (1 - topRatio) * 0.22;
      c.scatterImpulseDone = false;

      // 黃金角螺旋 + 隨機擾動，確保整攤牌均勻自然鋪開、不會全部擠在同一角
      const goldenAngle = c.rank * 2.3999632 + (Math.random() - 0.5) * 0.55;
      // 半徑分佈涵蓋中心到外圍 (0.12 ~ 0.98)
      const radialFactor = 0.12 + 0.86 * Math.sqrt((c.rank + 0.5) / this.activeCount) * (0.78 + Math.random() * 0.36);

      // 結合橢圓桌面長寬比計算目標初速，帶一點順時針漩渦切向感
      const dirX = Math.cos(goldenAngle);
      const dirZ = Math.sin(goldenAngle);
      const swirlX = -dirZ * 0.24;
      const swirlZ = dirX * 0.24;

      const baseSpeed = 4.3 * frictionScale;
      c.pendingVx = (dirX * spreadX + swirlX * spreadX) * radialFactor * baseSpeed * 0.52;
      c.pendingVz = (dirZ * spreadZ + swirlZ * spreadZ) * radialFactor * baseSpeed * 0.52;
      // 牌堆初始即具備隨機 0° / ±180° 正逆位，打散時僅賦予自然柔和攤開微旋，讓正逆位變化真實取決於初始牌態與玩家雙手搓洗旋轉
      c.pendingOmega = (Math.random() - 0.5) * 10.5 * (this.params.friction / 6.5);
    }
  }

  /**
   * 2. 滑鼠/手指按下：建立碰撞體，若壓在牌上則鎖定局部支點以便拖動
   */
  onPointerDown(pointerId, worldX, worldZ, pointerType = 'touch') {
    // 動畫過渡或開牌劇場期間不打斷儀式動畫
    if (
      this.mode === 'GATHERING' ||
      this.mode === 'STACK_PAUSE' ||
      this.mode === 'FANNING' ||
      this.mode === 'REVEAL'
    ) {
      return { hitCard: null };
    }

    // 單排 7 張 3D 弧形命運轉盤狀態：左右撥動旋轉牌扇（絕不因滑動放手誤抽），輕點側牌移至中央，輕點已停穩中央牌（或按底部確認鈕）抽出
    if (this.mode === 'FANNED') {
      if (!this.canDrawCards) {
        return { hitCard: null };
      }
      const now = performance.now();
      const { undrawn } = this.syncCarouselSlotPositions(0);
      const activeTarget =
        this.carouselSnapCard && !this.carouselSnapCard.isDrawn
          ? this.carouselSnapCard.carouselSlotPos
          : this.carouselSnapTarget;
      const wasMoving =
        Math.abs(this.carouselVel) > 0.85 ||
        (activeTarget !== null && Math.abs(this.carouselIndex - activeTarget) > 0.25);

      const hitCard = this.findCarouselCardAt(worldX, worldZ, undrawn);
      const wasSettledOnHitCard = Boolean(
        hitCard &&
          !wasMoving &&
          Math.abs(hitCard.carouselSlotPos - this.carouselIndex) < 0.22
      );

      // 按下瞬間立即煞停轉盤慣性，讓牌扇穩穩貼合指尖
      this.carouselVel = 0;
      this.carouselSnapTarget = null;
      this.carouselSnapCard = null;

      this.pointers.set(pointerId, {
        id: pointerId,
        pointerType,
        x: worldX,
        z: worldZ,
        startX: worldX,
        startZ: worldZ,
        prevX: worldX,
        prevZ: worldZ,
        vx: 0,
        vz: 0,
        downCarouselIndex: this.carouselIndex,
        wasSettledOnHitCard,
        hitCardAtDown: hitCard,
        maxDragDist: 0,
        samples: [{ x: worldX, t: now }],
        pinnedCard: null,
        downTime: now
      });
      return { hitCard };
    }

    // 若還在成疊狀態，點擊桌面直接觸發打散，同時建立碰撞體
    if (this.mode === 'STACKED') {
      this.scatterDeck();
    }

    const hitCard = this.findTopCardAt(worldX, worldZ);

    const pointer = {
      id: pointerId,
      x: worldX,
      z: worldZ,
      prevX: worldX,
      prevZ: worldZ,
      vx: 0,
      vz: 0,
      pinnedCard: hitCard,
      downTime: performance.now()
    };

    if (hitCard && hitCard.pinnedBy === null) {
      hitCard.pinnedBy = pointerId;
      // 計算手指在卡牌局部座標系的精確壓住點 (Local Anchor)
      const dx = worldX - hitCard.x;
      const dz = worldZ - hitCard.z;
      const cos = Math.cos(hitCard.angle);
      const sin = Math.sin(hitCard.angle);
      hitCard.anchorLocalX = dx * cos - dz * sin;
      hitCard.anchorLocalZ = dx * sin + dz * cos;

      // 立即安全提升層級並同步高度（不與目前正壓在它上面的牌硬交換、也不延遲高度，徹底消除 Z-order 穿透瞬間）
      this.bubbleUpPinnedCards();
      this.syncCardHeights(0);
    }

    this.pointers.set(pointerId, pointer);
    return { hitCard };
  }

  /**
   * 3. 滑鼠/手指滑動：更新碰撞體目標位置（轉盤模式下 1:1 連續旋轉大牌扇）
   */
  onPointerMove(pointerId, worldX, worldZ) {
    const p = this.pointers.get(pointerId);
    if (!p) return;
    if (this.mode === 'FANNED') {
      if (!this.canDrawCards) return;
      const now = performance.now();
      p.x = worldX;
      p.z = worldZ;
      const dx = worldX - p.startX;
      const dz = worldZ - p.startZ;
      const dist = Math.hypot(dx, dz);
      if (dist > p.maxDragDist) p.maxDragDist = dist;

      p.samples.push({ x: worldX, t: now });
      while (p.samples.length > 6 && now - p.samples[0].t > 90) {
        p.samples.shift();
      }

      if (p.maxDragDist >= 0.04) {
        this.userMovedSinceDraw = true;
        const { maxSpan } = this.syncCarouselSlotPositions(0);
        const { dragUnitWorldX } = this.getCarouselMetrics();
        const rawTarget = p.downCarouselIndex - dx / Math.max(0.25, dragUnitWorldX);
        // 兩端邊界彈性阻尼橡皮筋手感
        if (rawTarget < 0) {
          this.carouselIndex = rawTarget * 0.28;
        } else if (rawTarget > maxSpan) {
          this.carouselIndex = maxSpan + (rawTarget - maxSpan) * 0.28;
        } else {
          this.carouselIndex = rawTarget;
        }
        this.carouselVel = 0;
        this.carouselSnapTarget = null;
        this.carouselSnapCard = null;
      }
      return;
    }
    // 限制碰撞體目標在合理桌面範圍內
    const maxX = this.bounds.halfX + 0.15;
    const maxZ = this.bounds.halfZ + 0.15;
    p.x = clamp(worldX, -maxX, maxX);
    p.z = clamp(worldZ, -maxZ, maxZ);
  }

  /**
   * 滑鼠/手指放開：移除碰撞體並釋放壓著的牌（轉盤模式下處理慣性滑動、點擊側牌置中或點擊已置中主牌確認抽出）
   */
  confirmDrawCardByRank(rank) {
    if (!this.canDrawCards) return false;
    const card = this.cards.find((c) => !c.isDrawn && c.rank === rank);
    if (!card) return false;

    card.isDrawn = true;
    // 抽出瞬間保留完整 1.0 槽位空缺，等牌完整飛離畫面頂端 (0.72s) 後再以 C2 曲線平順收合，杜絕遞補跳動感
    card.slotWeight = 1.0;
    card.gapCloseDelay = 0.72;
    card.gapCloseProgress = 0;
    card.fanPull = 0;
    card.fanPullVel = 0;
    card.pullProgress = 0;
    card.pullOffsetX = 0;
    card.isDrawArmed = false;
    card.borderGlow = 0;
    card.returningToSlot = false;
    this.selectedFanRank = -1;
    this.highlightedCard = null;
    this.isPullingCard = false;
    this.isPullReadyToRelease = false;
    this.lastHoverRank = -1;

    if (typeof this.onPreselectChange === 'function') {
      this.onPreselectChange(null);
    }
    if (typeof this.onCardDraw === 'function') {
      this.onCardDraw(card);
    }
    return true;
  }

  onPointerUp(pointerId) {
    const p = this.pointers.get(pointerId);
    if (!p) return;

    if (this.mode === 'FANNED') {
      this.pointers.delete(pointerId);
      if (!this.canDrawCards) {
        this.selectedFanRank = -1;
        return;
      }

      const { undrawn } = this.syncCarouselSlotPositions(0);
      if (!undrawn.length) return;
      const now = performance.now();
      const elapsedMs = now - p.downTime;
      const isCleanTap = p.maxDragDist < 0.16 && elapsedMs < 360;

      if (isCleanTap) {
        const hitCard = p.hitCardAtDown && !p.hitCardAtDown.isDrawn ? p.hitCardAtDown : null;
        if (hitCard) {
          if (p.wasSettledOnHitCard) {
            // 轉盤原本已停穩於此張中央發光主牌，且使用者明確原地點擊它 -> 正式確認抽出！
            this.confirmCarouselSelection();
            return;
          }
          // 點擊左右任一張側牌 -> 平滑旋轉將該張牌推上中央準星預覽（絕不直接誤抽！）
          this.userMovedSinceDraw = true;
          this.carouselVel = 0;
          this.carouselSnapCard = hitCard;
          this.carouselSnapTarget = null;
          this.notifyCarouselChange(true);
          return;
        }
        // 點在空白桌面或剛抽完的中央空缺處：若原本正處於抽牌後空缺靜止期，維持空缺靜止不突兀拉牌
        if (this.userMovedSinceDraw) {
          const nearest = this.findNearestUndrawnToPos(this.carouselIndex, undrawn);
          this.carouselVel = 0;
          this.carouselSnapCard = nearest;
          this.carouselSnapTarget = null;
          this.notifyCarouselChange(true);
        }
        return;
      }

      // 屬於左右撥動／滑動手勢：賦予絲絨慣性角速度，減速後自動磁吸對齊最近未抽牌（絕不因滑動放手而誤抽！）
      this.userMovedSinceDraw = true;
      let flickVelWorldX = 0;
      if (p.samples && p.samples.length >= 2) {
        const first = p.samples[0];
        const last = p.samples[p.samples.length - 1];
        const dtSec = (last.t - first.t) / 1000;
        if (dtSec > 0.006 && now - last.t < 110) {
          flickVelWorldX = (last.x - first.x) / dtSec;
        }
      }
      const { dragUnitWorldX } = this.getCarouselMetrics();
      const rawCardVel = -flickVelWorldX / Math.max(0.25, dragUnitWorldX);
      if (Math.abs(rawCardVel) > 0.85) {
        this.carouselVel = clamp(rawCardVel, -42, 42);
        this.carouselSnapTarget = null;
        this.carouselSnapCard = null;
      } else {
        const nearest = this.findNearestUndrawnToPos(this.carouselIndex, undrawn);
        this.carouselVel = 0;
        this.carouselSnapCard = nearest;
        this.carouselSnapTarget = null;
      }
      return;
    }

    if (p.pinnedCard && p.pinnedCard.pinnedBy === pointerId) {
      p.pinnedCard.pinnedBy = null;
    }
    this.pointers.delete(pointerId);
  }

  /**
   * 找出指定桌面座標最上層的卡牌
   */
  findTopCardAt(wx, wz) {
    let bestCard = null;
    let bestRank = -1;

    // 稍微放寬 0.04 觸控容錯，手機手指更好按到牌邊
    const hitHalfW = HALF_W + 0.04;
    const hitHalfL = HALF_L + 0.04;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (!c.scatterImpulseDone) continue;
      const dx = wx - c.x;
      const dz = wz - c.z;
      if (dx * dx + dz * dz > CARD_RADIUS * CARD_RADIUS * 1.15) continue;

      const cos = Math.cos(c.angle);
      const sin = Math.sin(c.angle);
      const lx = dx * cos - dz * sin;
      const lz = dx * sin + dz * cos;

      if (Math.abs(lx) <= hitHalfW && Math.abs(lz) <= hitHalfL) {
        if (c.rank > bestRank) {
          bestRank = c.rank;
          bestCard = c;
        }
      }
    }
    return bestCard;
  }

  /**
   * 無穿透安全升層與搓牌動態混層：
   * 只在「不與相鄰上層牌 2D 重疊」時向上冒泡交換層序：
   * 1) 被手指直接壓住拖動的牌：無重疊時立即升到最頂層
   * 2) 被碰撞體或鄰牌推著滑動的牌：滑經空曠處時也會自然越過未重疊靜止牌的層級，進而滑上其他牌堆表面，達成真實交錯洗牌！
   */
  bubbleUpPinnedCards() {
    const sorted = this.cards.slice(0, this.activeCount);
    sorted.sort((a, b) => a.rank - b.rank);

    for (let i = 0; i < sorted.length; i++) {
      sorted[i].rank = i;
    }

    // A. 被手指碰撞體推著明顯移動的未鎖定牌：安全向上混層（由上往下遍歷避免重複推進，每幀最多 4 層）
    for (let idx = sorted.length - 2; idx >= 0; idx--) {
      const mover = sorted[idx];
      if (!mover.scatterImpulseDone || mover.pinnedBy !== null) continue;
      const speedSq = mover.vx * mover.vx + mover.vz * mover.vz;
      if (speedSq < 0.30) continue;

      let k = mover.rank;
      let steps = 0;
      while (k < sorted.length - 1 && steps < 4) {
        const above = sorted[k + 1];
        if (above.pinnedBy !== null) break;
        const aboveSpeedSq = above.vx * above.vx + above.vz * above.vz;
        if (aboveSpeedSq >= speedSq) break;
        if (cardsOverlap2D(mover, above, 0.025)) break;

        sorted[k] = above;
        sorted[k + 1] = mover;
        above.rank = k;
        mover.rank = k + 1;
        k++;
        steps++;
      }
    }

    // B. 被手指直接壓住拖動的牌：優先冒泡至最上層
    for (const p of this.pointers.values()) {
      const pinned = p.pinnedCard;
      if (!pinned || pinned.pinnedBy !== p.id || !pinned.scatterImpulseDone) continue;

      let k = pinned.rank;
      while (k < sorted.length - 1) {
        const above = sorted[k + 1];
        if (above.pinnedBy !== null) break;
        if (cardsOverlap2D(pinned, above, 0.025)) break;

        // 兩張牌在畫面上完全不相交，交換層序在視覺上零跳變
        sorted[k] = above;
        sorted[k + 1] = pinned;
        above.rank = k;
        pinned.rank = k + 1;
        k++;
      }
    }

    this.topRankCounter = sorted.length;
  }

  normalizeRanks() {
    const active = this.cards.slice(0, this.activeCount);
    active.sort((a, b) => a.rank - b.rank);
    for (let i = 0; i < active.length; i++) {
      active[i].rank = i;
    }
    this.topRankCounter = active.length;
  }

  /**
   * 嚴格依據 rank 鎖定每張牌的 Y 高度（移除跨層慢速 lerp 與下傾角，100% 杜絕拖動穿透）
   */
  syncCardHeights(dt) {
    const topRank = this.activeCount - 1;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const stackY = (c.rank + 0.5) * CARD_THICKNESS;
      const flatY = CARD_THICKNESS * 0.5 + FLAT_BASE_CLEARANCE + c.rank * LAYER_STEP;
      const baseRankY = lerp(stackY, flatY, this.scatterFlatten);

      // 只有位於全場最頂層 (rank === topRank) 的牌才允許額外微懸浮高度，絕不跨越上層牌
      if (c.rank === topRank) {
        const targetHover = c.pinnedBy !== null ? 0.012 : 0;
        if (dt <= 0) {
          c.hoverLift = targetHover;
        } else {
          c.hoverLift += (targetHover - c.hoverLift) * Math.min(1, dt * 22);
        }
      } else {
        c.hoverLift = 0;
      }

      c.y = baseRankY + c.hoverLift;
      // 保持牌面與桌面完全平行，避免移動傾角導致牌緣向下切入底牌
      c.tiltX = 0;
      c.tiltZ = 0;
    }
  }

  /**
   * 主物理步進更新
   */
  step(dt) {
    const clampedDt = Math.min(dt, 0.05);
    if (clampedDt <= 0) return;

    if (this.mode === 'STACKED' || this.mode === 'REVEAL') {
      return;
    }

    if (this.mode === 'GATHERING') {
      this.stepGatherAnimation(clampedDt);
      return;
    }

    if (this.mode === 'STACK_PAUSE') {
      this.stackPauseTimer -= clampedDt;
      if (this.stackPauseTimer <= 0) {
        this.startFanning();
      }
      return;
    }

    if (this.mode === 'FANNING') {
      this.stepFanningAnimation(clampedDt);
      return;
    }

    if (this.mode === 'FANNED') {
      this.stepFannedInteraction(clampedDt);
      return;
    }

    this.scatterFlatten = Math.min(1, this.scatterFlatten + clampedDt * 2.6);

    // 計算每個手指碰撞體的瞬時移動速度
    for (const p of this.pointers.values()) {
      const rawVx = (p.x - p.prevX) / clampedDt;
      const rawVz = (p.z - p.prevZ) / clampedDt;
      // 平滑手指速度並限制極端暴衝，避免滑鼠瞬間甩出螢幕導致牌暴飛
      const maxFingerSpeed = 20.0;
      const speed = Math.hypot(rawVx, rawVz);
      const scale = speed > maxFingerSpeed ? maxFingerSpeed / speed : 1.0;
      p.vx = p.vx * 0.35 + rawVx * scale * 0.65;
      p.vz = p.vz * 0.35 + rawVz * scale * 0.65;
      p.prevX = p.x;
      p.prevZ = p.z;
    }

    // 分 3 個物理子步進 (Substeps)，確保高速滑動時碰撞不穿模、支點彈簧超穩定
    const substeps = 3;
    const subDt = clampedDt / substeps;
    for (let s = 0; s < substeps; s++) {
      this.stepPhysicsSub(subDt);
    }

    // 安全更新移動中與壓住卡牌的層序並嚴格同步 Y 高度（零延遲穿透）
    this.bubbleUpPinnedCards();
    this.syncCardHeights(clampedDt);
  }

  stepGatherAnimation(dt) {
    this.gatherProgress = Math.min(1, this.gatherProgress + dt * 2.1);
    // Ease out cubic
    const t = 1 - Math.pow(1 - this.gatherProgress, 3);
    this.fanZoomProgress = lerp(this.gatherStartZoom || 0, 0, t);

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const targetY = (c.rank + 0.5) * CARD_THICKNESS;
      // 收牌時帶一點優雅弧形抬升（隨 rank 嚴格遞增，不互相穿插）
      const arcLift = Math.sin(this.gatherProgress * Math.PI) * (0.12 + (c.rank / this.activeCount) * 0.32);

      c.x = lerp(c.gatherStartX, c.targetStackX, t);
      c.z = lerp(c.gatherStartZ, c.targetStackZ, t);
      c.y = lerp(c.gatherStartY, targetY, t) + arcLift;
      c.angle = lerp(c.gatherStartAngle, c.targetStackAngle, t);
      c.renderScale = lerp(c.gatherStartScale || 1.0, 1.0, t);
      c.worldBankZ = lerp(c.gatherStartBankZ || 0, 0, t);
      c.worldPitchX = lerp(c.gatherStartPitchX || 0, 0, t);
      c.depthShade = lerp(c.gatherStartShade ?? 1.0, 1.0, t);
      c.tiltX = 0;
      c.tiltZ = 0;
      c.hoverLift = 0;
    }

    if (this.gatherProgress >= 1) {
      this.scatterFlatten = 0;
      for (let i = 0; i < this.activeCount; i++) {
        const c = this.cards[i];
        c.y = (c.rank + 0.5) * CARD_THICKNESS;
        c.worldBankZ = 0;
        c.worldPitchX = 0;
        c.depthShade = 1.0;
        c.tiltX = 0;
        c.tiltZ = 0;
      }
      if (this.afterGatherFan) {
        this.afterGatherFan = false;
        this.stackPauseTimer = 0.24;
        this.setMode('STACK_PAUSE');
      } else {
        this.setMode('STACKED');
      }
    }
  }

  setHoverPoint(worldX, worldZ) {
    if (!this.canDrawCards) {
      this.hoverPoint = null;
      this.lastHoverRank = -1;
      return;
    }
    this.hoverPoint = { x: worldX, z: worldZ };
  }

  clearHoverPoint() {
    this.hoverPoint = null;
    this.lastHoverRank = -1;
  }

  /**
   * 兩段式純圓環（環狀）展開與鏡頭推進動畫：
   * - 第一段 (0.00s ~ 0.72s)：收齊的牌堆移向環頂並沿圓周向左右兩旁流暢劃開成一圈完整的「命運之環（環狀牌陣）」
   * - 第二段 (0.50s ~ 1.58s)：全程在極座標圓環上插值半徑與圓心角，配合真實 3D 鏡頭推進靠近環頂主牌，
   *   使展開過程每一幀皆維持完美環狀曲線，兩旁卡牌順著圓環自然延伸出畫面外，絕不出現水平直線
   */
  stepFanningAnimation(dt) {
    this.fanElapsed += dt;
    const totalDur = 1.58;
    const elapsed = this.fanElapsed;

    const zoomRaw = clamp((elapsed - 0.50) / (totalDur - 0.50), 0, 1);
    const zoomEase = zoomRaw * zoomRaw * zoomRaw * (zoomRaw * (zoomRaw * 6 - 15) + 10);
    this.fanZoomProgress = zoomEase;

    const { undrawn } = this.syncCarouselSlotPositions(0);
    const total = undrawn.length;
    const metrics = this.getCarouselMetrics();

    // 第一段在全桌面中央展開的完整圓環半徑與圓心位置
    const ringR1 = clamp(
      Math.min(this.bounds.halfX * 0.74, this.bounds.halfZ * 0.56),
      1.48,
      2.15
    );
    const ringCenterZ1 = 0.22;
    const crownZ1 = ringCenterZ1 - ringR1;
    const halfCount = Math.max(1, total * 0.5);
    const offscreenCullBlend = Math.pow(zoomEase, 3.0);

    for (let idx = 0; idx < total; idx++) {
      const c = undrawn[idx];
      const finalD = c.carouselSlotPos - this.carouselIndex;
      const uDeck = clamp(finalD / halfCount, -1, 1);

      // 第一段：牌堆先移至環頂 (0, crownZ1)，同時兩旁卡牌沿圓周極角掃開成完整 336° 塔羅圓環
      const cardSpreadT = clamp((elapsed - Math.abs(uDeck) * 0.12) / 0.58, 0, 1);
      const spreadEase = 1 - Math.pow(1 - cardSpreadT, 3);
      const sweepArcLift = Math.sin(cardSpreadT * Math.PI) * 0.08;

      const ringTheta1 = uDeck * Math.PI * 0.94; // ±169° 完整環狀
      const curTheta1 = ringTheta1 * spreadEase;
      const curR1 = ringR1 * (0.15 + 0.85 * Math.min(1, spreadEase * 1.25));
      const compactX = curR1 * Math.sin(curTheta1);
      const compactZ = crownZ1 + curR1 * (1 - Math.cos(curTheta1));
      const compactY =
        0.018 + (1 - Math.abs(uDeck)) * 0.095 + (idx / Math.max(1, total)) * 0.012;
      const compactAngle = -curTheta1 * 0.96 + c.fanRevOffset;
      const compactScale = 0.76;
      const compactBankZ = -Math.sin(curTheta1) * 0.08;
      const compactShade = 0.80 + 0.20 * (1 - Math.abs(uDeck));

      // 起點 (fanStart) 至第一段環狀軌跡平滑銜接
      const attachBlend = Math.min(1, cardSpreadT * 2.2);
      const s1X = lerp(c.fanStartX, compactX, attachBlend);
      const s1Z = lerp(c.fanStartZ, compactZ, attachBlend);
      const s1Y = lerp(c.fanStartY, compactY, spreadEase) + sweepArcLift;
      const s1Angle = lerp(c.fanStartAngle, compactAngle, spreadEase);
      const s1Scale = lerp(c.fanStartScale || 1.0, compactScale, spreadEase);
      const s1BankZ = lerp(c.fanStartBankZ || 0, compactBankZ, spreadEase);
      const s1PitchX = lerp(c.fanStartPitchX || 0, 0, spreadEase);
      const s1Shade = lerp(c.fanStartShade ?? 1.0, compactShade, spreadEase);

      const finalPose = this.getCarouselPoseForOffset(finalD, metrics);

      // 第二段：全程於極座標圓環 (theta, Rx, Rz, crownZ) 上插值放大，確保每一幀都是純正圓環、零直線折角！
      const ringTheta = lerp(curTheta1, finalPose.theta, zoomEase);
      const ringRx = lerp(curR1, metrics.arcRx, zoomEase);
      const ringRz = lerp(curR1, metrics.arcRz, zoomEase);
      const ringCrownZ = lerp(crownZ1, metrics.centerZ, zoomEase);
      const ringFocusLift = metrics.focusLiftZ * finalPose.focusWeight * zoomEase;

      const polarX = ringRx * Math.sin(ringTheta);
      const polarZ = ringCrownZ + ringRz * (1 - Math.cos(ringTheta)) - ringFocusLift;
      const polarYaw = -ringTheta * 0.96 + c.fanRevOffset;

      const effectiveCull = lerp(1.0, finalPose.cullScale, offscreenCullBlend);
      const targetScale = lerp(s1Scale, finalPose.uncullScale, zoomEase) * effectiveCull;

      c.x = lerp(s1X, polarX, zoomEase);
      c.z = lerp(s1Z, polarZ, zoomEase);
      c.y = lerp(s1Y, finalPose.y, zoomEase);
      c.angle = lerp(s1Angle, polarYaw, zoomEase);
      c.renderScale = targetScale;
      c.worldBankZ = lerp(s1BankZ, finalPose.worldBankZ, zoomEase);
      c.worldPitchX = lerp(s1PitchX, finalPose.worldPitchX, zoomEase);
      c.depthShade = lerp(s1Shade, finalPose.depthShade, zoomEase);
      c.borderGlow = finalPose.focusWeight > 0.72 ? zoomEase * finalPose.focusWeight : 0;
      c.tiltX = 0;
      c.tiltZ = 0;
    }

    if (elapsed >= totalDur) {
      this.finishFanningToRest();
    }
  }

  finishFanningToRest() {
    this.fanZoomProgress = 1;
    const { undrawn } = this.syncCarouselSlotPositions(0);
    const metrics = this.getCarouselMetrics();
    let bestCard = null;
    let bestGlow = 0;

    for (let idx = 0; idx < undrawn.length; idx++) {
      const c = undrawn[idx];
      const d = c.carouselSlotPos - this.carouselIndex;
      const pose = this.getCarouselPoseForOffset(d, metrics);
      c.x = pose.x;
      c.y = pose.y;
      c.z = pose.z;
      c.angle = pose.angle + c.fanRevOffset;
      c.renderScale = pose.scale;
      c.worldBankZ = pose.worldBankZ;
      c.worldPitchX = pose.worldPitchX;
      c.depthShade = pose.depthShade;
      c.fanPull = 0;
      c.fanPullVel = 0;
      c.fanShiftU = 0;
      c.pullProgress = 0;
      c.pullOffsetX = 0;
      c.isDrawArmed = false;
      c.returningToSlot = false;
      c.borderGlow = Math.abs(d) < 0.38 ? pose.focusWeight : 0;
      if (c.borderGlow > bestGlow) {
        bestGlow = c.borderGlow;
        bestCard = c;
      }
    }
    this.highlightedCard = bestCard;
    this.lastHoverRank = -1;
    this.fanSweepActivity = 0;
    this.setMode('FANNED');
    this.notifyCarouselChange(true);
  }

  /**
   * 檢測指尖在立體 3D 弧形命運轉盤中點選到的未抽卡牌物件
   * （同步依據當前真實 3D 鏡頭座標 activeCamY / activeCamZ 換算懸浮高度 c.y 的精確桌面透視投影）
   */
  findCarouselCardAt(wx, wz, undrawnList = null) {
    const undrawn = undrawnList || this.getUndrawnCardsOrdered();
    if (!undrawn.length) return null;

    let bestCard = null;
    let bestY = -Infinity;
    const camY = this.activeCamY || 13.5;
    const camZ = this.activeCamZ ?? 1.66;

    for (let idx = 0; idx < undrawn.length; idx++) {
      const c = undrawn[idx];
      const sc = c.renderScale || 0;
      if (sc < 0.15) continue;

      const pFactor = camY / Math.max(2.5, camY - (c.y || 0));
      const projX = c.x * pFactor;
      const projZ = camZ + (c.z - camZ) * pFactor;
      const effSc = sc * pFactor;

      const dx = wx - projX;
      const dz = wz - projZ;
      const hitW = HALF_W * effSc * Math.cos(c.worldBankZ || 0) + 0.045;
      const hitL = HALF_L * effSc + 0.055;
      if (dx * dx + dz * dz > (hitW * hitW + hitL * hitL) * 1.18) continue;

      const cos = Math.cos(c.angle);
      const sin = Math.sin(c.angle);
      const lx = dx * cos - dz * sin;
      const lz = dx * sin + dz * cos;

      if (Math.abs(lx) <= hitW && Math.abs(lz) <= hitL) {
        if (c.y > bestY) {
          bestY = c.y;
          bestCard = c;
        }
      }
    }

    return bestCard;
  }

  findCarouselSlotAt(wx, wz) {
    const hit = this.findCarouselCardAt(wx, wz);
    return hit ? hit.undrawnIdx : -1;
  }

  /**
   * 單排 7 張 3D 弧形命運轉盤每幀物理步進：
   * - 手指拖曳時 1:1 貼手旋轉
   * - 抽牌瞬間保留中央空缺完全靜止（0.72s），待抽出的牌飛出畫面後再以 C2 五次平滑曲線柔順收合（若已抽齊則永遠保留空缺不遞補）
   * - 放手後以絲絨阻尼慣性滑行，速度放慢時自動磁吸鎖定最近未抽卡牌
   */
  stepFannedInteraction(dt) {
    const { undrawn, maxSpan, hasOpenGapNearCenter } = this.syncCarouselSlotPositions(dt);
    const total = undrawn.length;
    if (total === 0) {
      this.highlightedCard = null;
      return;
    }

    const hasTouch = this.canDrawCards && this.pointers.size > 0;

    if (!hasTouch && !this.isScrubberDragging) {
      if (this.carouselSnapCard && !this.carouselSnapCard.isDrawn) {
        const target = clamp(this.carouselSnapCard.carouselSlotPos, 0, maxSpan);
        const diff = target - this.carouselIndex;
        this.carouselIndex += diff * Math.min(1, dt * 12.5);
        if (Math.abs(diff) < 0.003) {
          this.carouselIndex = target;
          this.carouselSnapCard = null;
        }
      } else if (this.carouselSnapTarget !== null) {
        const target = clamp(this.carouselSnapTarget, 0, maxSpan);
        const diff = target - this.carouselIndex;
        this.carouselIndex += diff * Math.min(1, dt * 12.5);
        if (Math.abs(diff) < 0.003) {
          this.carouselIndex = target;
          this.carouselSnapTarget = null;
        }
      } else if (!this.userMovedSinceDraw && (hasOpenGapNearCenter || !this.canDrawCards)) {
        // 剛抽完牌且玩家尚未滑動：保持中央空缺完全平穩，不主動把左右鄰牌拉過來跳動；
        // 僅當最右側尾端牌被抽走且空缺正在 C2 收合時，讓 carouselIndex 跟隨 maxSpan 同步平滑內縮
        this.carouselVel = 0;
        if (this.carouselIndex > maxSpan) {
          this.carouselIndex = maxSpan;
        } else if (this.carouselIndex < 0) {
          this.carouselIndex = 0;
        }
      } else {
        // 慣性滑行與邊界回彈＋低速磁吸對齊最近未抽卡牌
        this.carouselIndex += this.carouselVel * dt;
        this.carouselVel *= Math.exp(-5.4 * dt);

        if (this.carouselIndex < 0) {
          this.carouselIndex += (0 - this.carouselIndex) * Math.min(1, dt * 14.0);
          this.carouselVel *= Math.exp(-14.0 * dt);
        } else if (this.carouselIndex > maxSpan) {
          this.carouselIndex += (maxSpan - this.carouselIndex) * Math.min(1, dt * 14.0);
          this.carouselVel *= Math.exp(-14.0 * dt);
        } else if (Math.abs(this.carouselVel) < 2.2) {
          const nearestCard = this.findNearestUndrawnToPos(this.carouselIndex, undrawn);
          const nearestPos = nearestCard ? clamp(nearestCard.carouselSlotPos, 0, maxSpan) : 0;
          const snapPull = (nearestPos - this.carouselIndex) * 11.5;
          this.carouselIndex += snapPull * dt;
          if (Math.abs(this.carouselVel) < 0.18 && Math.abs(nearestPos - this.carouselIndex) < 0.003) {
            this.carouselIndex = nearestPos;
            this.carouselVel = 0;
          }
        }
      }
    }

    const metrics = this.getCarouselMetrics();
    const nearestUndrawn = this.findNearestUndrawnToPos(this.carouselIndex, undrawn);
    let centerHighlight = null;

    for (let idx = 0; idx < total; idx++) {
      const c = undrawn[idx];
      const d = c.carouselSlotPos - this.carouselIndex;
      const pose = this.getCarouselPoseForOffset(d, metrics);

      // 當卡牌在連續槽位座標軸上自然平滑移動時，直接貼合連續姿態（高速拖曳與 C2 空缺收合皆零跳變、零延遲殘影）
      const easePos = Math.min(1, dt * 24);
      c.x += (pose.x - c.x) * easePos;
      c.y += (pose.y - c.y) * easePos;
      c.z += (pose.z - c.z) * easePos;
      c.renderScale += (pose.scale - (c.renderScale || 1.0)) * easePos;
      c.worldBankZ = (c.worldBankZ || 0) + (pose.worldBankZ - (c.worldBankZ || 0)) * easePos;
      c.worldPitchX = (c.worldPitchX || 0) + (pose.worldPitchX - (c.worldPitchX || 0)) * easePos;
      c.depthShade = (c.depthShade ?? 1.0) + (pose.depthShade - (c.depthShade ?? 1.0)) * easePos;

      const targetAng = pose.angle + c.fanRevOffset;
      const angDiff = normalizeAngle(targetAng - c.angle);
      c.angle = normalizeAngle(c.angle + angDiff * easePos);
      c.tiltX = 0;
      c.tiltZ = 0;

      const isFocused = this.canDrawCards && c === nearestUndrawn && Math.abs(d) < 0.38;
      const targetGlow = isFocused ? clamp(1 - Math.abs(d) * 1.7, 0.25, 1.0) : 0;
      c.borderGlow += (targetGlow - c.borderGlow) * Math.min(1, dt * 12);
      if (c.borderGlow < 0.005 && targetGlow === 0) c.borderGlow = 0;

      if (isFocused) {
        centerHighlight = c;
      }
    }

    this.highlightedCard = this.canDrawCards ? centerHighlight : null;
    this.notifyCarouselChange(false);
  }

  stepPhysicsSub(dt) {
    const { colliderRadius, friction, pushForce, dragStiffness, cardToCard } = this.params;

    // 1. 處理剛觸發打散時的延遲釋放
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (!c.scatterImpulseDone) {
        c.scatterDelay -= dt;
        if (c.scatterDelay <= 0) {
          c.scatterImpulseDone = true;
          c.vx = c.pendingVx;
          c.vz = c.pendingVz;
          c.omega = c.pendingOmega;
        }
      }
    }

    // 2. 處理每個手指碰撞體：壓著的牌支點拖動 + 周圍卡牌碰撞推開
    for (const p of this.pointers.values()) {
      // 2A. 壓住的牌：真實局部支點彈簧拖動 + 偏心力矩旋轉
      const pinned = p.pinnedCard;
      if (pinned && pinned.pinnedBy === p.id && pinned.scatterImpulseDone) {
        const cos = Math.cos(pinned.angle);
        const sin = Math.sin(pinned.angle);

        // 局部壓住點相對於卡牌質心的世界偏移向量 r = (rx, rz)
        const rx = pinned.anchorLocalX * cos + pinned.anchorLocalZ * sin;
        const rz = -pinned.anchorLocalX * sin + pinned.anchorLocalZ * cos;

        const anchorWorldX = pinned.x + rx;
        const anchorWorldZ = pinned.z + rz;

        // 目標誤差向量 e = target - anchorWorld
        const ex = p.x - anchorWorldX;
        const ez = p.z - anchorWorldZ;

        // 該支點目前在世界空間的速度 v_anchor = v_cm + omega x r
        const anchorVx = pinned.vx + pinned.omega * rz;
        const anchorVz = pinned.vz - pinned.omega * rx;

        // 高阻尼彈簧力拉動支點跟隨手指
        const kp = dragStiffness * 14.0;
        const kd = dragStiffness * 0.95;
        const fx = ex * kp + (p.vx - anchorVx) * kd;
        const fz = ez * kp + (p.vz - anchorVz) * kd;

        pinned.vx += fx * dt;
        pinned.vz += fz * dt;

        // 力矩 tau_y = rz * fx - rx * fz（壓著牌角拖動時，牌會自然順著手指轉向！）
        const torque = rz * fx - rx * fz;
        pinned.omega += (torque / (CARD_INERTIA * 1.35)) * dt;
        // 壓住牌時手指腹與牌面也有輕微旋轉止滑阻尼，避免原地打轉過頭
        pinned.omega *= Math.exp(-8.5 * dt);
      }

      // 2B. 圓形手指碰撞體推動其他碰到的牌
      const innerHalfW = HALF_W - CARD_CORNER_R;
      const innerHalfL = HALF_L - CARD_CORNER_R;
      const effectiveR = colliderRadius + CARD_CORNER_R;
      const broadphaseR = colliderRadius + CARD_RADIUS;
      const broadphaseRSq = broadphaseR * broadphaseR;

      for (let i = 0; i < this.activeCount; i++) {
        const c = this.cards[i];
        if (!c.scatterImpulseDone || c.pinnedBy !== null) continue;

        const dx = p.x - c.x;
        const dz = p.z - c.z;
        if (dx * dx + dz * dz > broadphaseRSq) continue;

        // 轉到卡牌局部座標系求圓心到圓角矩形最近點
        const cos = Math.cos(c.angle);
        const sin = Math.sin(c.angle);
        const lx = dx * cos - dz * sin;
        const lz = dx * sin + dz * cos;

        const clx = clamp(lx, -innerHalfW, innerHalfW);
        const clz = clamp(lz, -innerHalfL, innerHalfL);

        const dlx = lx - clx;
        const dlz = lz - clz;
        const distSq = dlx * dlx + dlz * dlz;

        if (distSq < effectiveR * effectiveR) {
          const dist = Math.sqrt(distSq);
          // 局部法線（從卡牌指向手指），我們需要推開卡牌的方向（從手指指向卡牌 = -dl）
          let pushLx, pushLz;
          let penetration;

          if (dist > 1e-5) {
            pushLx = -dlx / dist;
            pushLz = -dlz / dist;
            penetration = effectiveR - dist;
          } else {
            // 手指中心剛好深入卡牌內部：沿離最近邊緣或手指移動方向推出
            const fingerSpeed = Math.hypot(p.vx, p.vz);
            if (fingerSpeed > 0.25) {
              const flx = p.vx * cos - p.vz * sin;
              const flz = p.vx * sin + p.vz * cos;
              const flen = Math.hypot(flx, flz) || 1;
              pushLx = flx / flen;
              pushLz = flz / flen;
            } else {
              pushLx = lx >= 0 ? -1 : 1;
              pushLz = 0;
            }
            penetration = effectiveR * 0.65;
          }

          // 轉回世界空間推力法線 (pushNx, pushNz)
          const pushNx = pushLx * cos + pushLz * sin;
          const pushNz = -pushLx * sin + pushLz * cos;

          // 接觸點相對於卡牌中心的世界偏移 r
          const contactRx = clx * cos + clz * sin;
          const contactRz = -clx * sin + clz * cos;

          // 1) 柔和位置排開（避免手指直接穿過牌）
          const posPush = penetration * 0.48 * pushForce;
          c.x += pushNx * posPush;
          c.z += pushNz * posPush;

          // 2) 速度衝量傳遞（法線推開 + 手指滑動動量帶動）
          const cardContactVx = c.vx + c.omega * contactRz;
          const cardContactVz = c.vz - c.omega * contactRx;
          const relVx = p.vx - cardContactVx;
          const relVz = p.vz - cardContactVz;

          const approachSpeed = relVx * pushNx + relVz * pushNz;
          let impX = pushNx * (penetration * 16.0 * pushForce);
          let impZ = pushNz * (penetration * 16.0 * pushForce);

          if (approachSpeed > 0) {
            const normalImp = approachSpeed * 0.85 * pushForce;
            impX += pushNx * normalImp;
            impZ += pushNz * normalImp;

            // 切向撥動摩擦：手指擦過牌邊時也能帶動牌旋轉與滑動
            const tangVx = relVx - approachSpeed * pushNx;
            const tangVz = relVz - approachSpeed * pushNz;
            impX += tangVx * 0.32 * pushForce;
            impZ += tangVz * 0.32 * pushForce;
          }

          c.vx += impX * dt * 14.0;
          c.vz += impZ * dt * 14.0;

          // 接觸點力矩：推到牌的一端會讓牌自然旋轉撥開
          const torque = contactRz * impX - contactRx * impZ;
          c.omega += (torque / CARD_INERTIA) * dt * 7.5;
        }
      }
    }

    // 3. 牌與牌之間的軟碰撞推擠（壓著一張牌去搓其他牌時，能帶動整片牌流動！）
    if (cardToCard > 0.01) {
      const interactDist = (HALF_W + HALF_L) * 0.82; // 等效橢圓軟碰撞直徑
      const interactDistSq = interactDist * interactDist;

      for (let i = 0; i < this.activeCount; i++) {
        const a = this.cards[i];
        if (!a.scatterImpulseDone) continue;

        for (let j = i + 1; j < this.activeCount; j++) {
          const b = this.cards[j];
          if (!b.scatterImpulseDone) continue;

          const dx = b.x - a.x;
          const dz = b.z - a.z;
          const dSq = dx * dx + dz * dz;
          if (dSq >= interactDistSq || dSq < 1e-7) continue;

          // 只有當至少一張牌在移動時才觸發推擠，靜止交疊的牌允許自然疊放不亂抖動！
          const speedASq = a.vx * a.vx + a.vz * a.vz;
          const speedBSq = b.vx * b.vx + b.vz * b.vz;
          const aPinned = a.pinnedBy !== null;
          const bPinned = b.pinnedBy !== null;

          if (!aPinned && !bPinned && speedASq < 0.04 && speedBSq < 0.04) {
            continue;
          }

          const dist = Math.sqrt(dSq);
          const nx = dx / dist;
          const nz = dz / dist;
          const overlap = (interactDist - dist) / interactDist; // 0..1

          // 相對接近速度
          const rvx = a.vx - b.vx;
          const rvz = a.vz - b.vz;
          const relNormal = rvx * nx + rvz * nz;

          // 若其中一張是被手指壓著拖動的牌，賦予更強的主動推牌權重
          const weightA = aPinned ? 0.15 : bPinned ? 0.85 : 0.5;
          const weightB = 1.0 - weightA;

          const repel = overlap * overlap * 9.5 * cardToCard;
          let pushVx = nx * repel;
          let pushVz = nz * repel;

          if (relNormal > 0) {
            // 動量傳遞 + 紙面交疊滑動阻尼
            const transfer = relNormal * 0.42 * cardToCard * overlap;
            pushVx += nx * transfer + rvx * 0.14 * cardToCard * overlap;
            pushVz += nz * transfer + rvz * 0.14 * cardToCard * overlap;
          }

          a.vx -= pushVx * weightA * dt * 10.0;
          a.vz -= pushVz * weightA * dt * 10.0;
          b.vx += pushVx * weightB * dt * 10.0;
          b.vz += pushVz * weightB * dt * 10.0;

          // 偏心推擠產生微幅搓牌旋轉感
          const spin = (nx * rvz - nz * rvx) * 0.38 * cardToCard * overlap;
          if (!aPinned) a.omega -= spin * dt * 5.0;
          if (!bPinned) b.omega += spin * dt * 5.0;
        }
      }
    }

    // 4. 速度積分 + 桌面絨布摩擦力 + 桌面防飛出邊界緩衝
    const maxCardSpeed = 14.5;
    const maxOmega = 16.0;
    const boundX = this.bounds.halfX;
    const boundZ = this.bounds.halfZ;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (!c.scatterImpulseDone) continue;

      const isPinned = c.pinnedBy !== null;

      // 速度上限保護
      const speed = Math.hypot(c.vx, c.vz);
      if (speed > maxCardSpeed) {
        const s = maxCardSpeed / speed;
        c.vx *= s;
        c.vz *= s;
      }
      c.omega = clamp(c.omega, -maxOmega, maxOmega);

      // 位置與角度積分
      c.x += c.vx * dt;
      c.z += c.vz * dt;
      c.angle += c.omega * dt;

      // 桌面絨布摩擦力（線性阻尼 + 庫侖動摩擦常數減速，讓牌滑一小段後乾脆停穩）
      if (!isPinned) {
        const viscous = Math.exp(-friction * 0.52 * dt);
        c.vx *= viscous;
        c.vz *= viscous;

        const curSpeed = Math.hypot(c.vx, c.vz);
        const coulombDrop = friction * 0.55 * dt;
        if (curSpeed <= coulombDrop) {
          c.vx = 0;
          c.vz = 0;
        } else {
          const ratio = (curSpeed - coulombDrop) / curSpeed;
          c.vx *= ratio;
          c.vz *= ratio;
        }

        // 旋轉摩擦阻尼
        c.omega *= Math.exp(-friction * 0.78 * dt);
        if (Math.abs(c.omega) < 0.03) c.omega = 0;
      } else {
        // 壓住拖動中仍有適度絨布阻力，手感更沉穩不飄
        c.vx *= Math.exp(-10.0 * dt);
        c.vz *= Math.exp(-10.0 * dt);
      }

      // 牌桌絨布軟墊邊界（絕對不會飛出畫面外）
      if (c.x > boundX) {
        const over = c.x - boundX;
        c.x = boundX - over * 0.05;
        if (c.vx > 0) c.vx *= -0.25;
        c.omega *= 0.85;
      } else if (c.x < -boundX) {
        const over = -boundX - c.x;
        c.x = -boundX + over * 0.05;
        if (c.vx < 0) c.vx *= -0.25;
        c.omega *= 0.85;
      }

      if (c.z > boundZ) {
        const over = c.z - boundZ;
        c.z = boundZ - over * 0.05;
        if (c.vz > 0) c.vz *= -0.25;
        c.omega *= 0.85;
      } else if (c.z < -boundZ) {
        const over = -boundZ - c.z;
        c.z = -boundZ + over * 0.05;
        if (c.vz < 0) c.vz *= -0.25;
        c.omega *= 0.85;
      }
    }
  }
}

/**
 * 精確 2D 有向矩形 (OBB) 分離軸重疊檢測，用於保證重疊中的兩張牌絕不瞬間交換 Z 順序
 */
function cardsOverlap2D(a, b, pad = 0.025) {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const maxDist = (CARD_RADIUS + pad) * 2;
  if (dx * dx + dz * dz > maxDist * maxDist) return false;

  const hw = HALF_W + pad;
  const hl = HALF_L + pad;

  const cosA = Math.cos(a.angle);
  const sinA = Math.sin(a.angle);
  const uAx = cosA;
  const uAz = -sinA;
  const vAx = sinA;
  const vAz = cosA;

  const cosB = Math.cos(b.angle);
  const sinB = Math.sin(b.angle);
  const uBx = cosB;
  const uBz = -sinB;
  const vBx = sinB;
  const vBz = cosB;

  const uu = Math.abs(uAx * uBx + uAz * uBz);
  const uv = Math.abs(uAx * vBx + uAz * vBz);
  const vu = Math.abs(vAx * uBx + vAz * uBz);
  const vv = Math.abs(vAx * vBx + vAz * vBz);

  if (Math.abs(dx * uAx + dz * uAz) > hw + hw * uu + hl * uv) return false;
  if (Math.abs(dx * vAx + dz * vAz) > hl + hw * vu + hl * vv) return false;
  if (Math.abs(dx * uBx + dz * uBz) > hw + hw * uu + hl * vu) return false;
  if (Math.abs(dx * vBx + dz * vBz) > hl + hw * uv + hl * vv) return false;

  return true;
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function normalizeAngle(a) {
  let res = a % (Math.PI * 2);
  if (res > Math.PI) res -= Math.PI * 2;
  if (res < -Math.PI) res += Math.PI * 2;
  return res;
}
