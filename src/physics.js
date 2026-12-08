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
        isDrawArmed: false,     // 是否已拉出達 >= 0.75 牌高門檻（放手即選取）
        borderGlow: 0,          // 金色邊框亮度 (0..1)
        returningToSlot: false, // 低於門檻放手時平滑飛回原位狀態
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
      this.cards[i].isDrawn = false;
    }
    this.selectedFanRank = -1;
    this.highlightedCard = null;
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
      c.scatterImpulseDone = true;

      if (wasShuffling) {
        c.y = CARD_THICKNESS * 0.5 + FLAT_BASE_CLEARANCE + c.rank * LAYER_STEP;
      }

      c.gatherStartX = c.x;
      c.gatherStartY = c.y;
      c.gatherStartZ = c.z;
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
   * 計算「多排階梯微拱形」各排配置：
   * 手機直向自動排成 4 排 (19/20/20/19)，橫向排成 3 排 (26/26/26)，免捲動一眼看齊且間距放大 3~4 倍
   */
  buildTiersLayout() {
    const aspect = this.visibleHalfX / Math.max(0.5, this.visibleHalfZ);
    const numRows = aspect < 0.95 ? 4 : 3;
    const n = this.activeCount;

    const baseCount = Math.floor(n / numRows);
    const rem = n % numRows;
    const rowCounts = new Array(numRows).fill(baseCount);
    // 餘數優先分配給中間排，視覺最對稱
    const startMid = Math.floor((numRows - rem) / 2);
    for (let r = 0; r < rem; r++) {
      rowCounts[(startMid + r) % numRows]++;
    }

    const maxHalfSpanX = Math.max(
      1.0,
      Math.min(this.visibleHalfX - HALF_W - 0.18, aspect < 0.95 ? 4.2 : 4.45)
    );
    const archHeight = aspect < 0.95 ? 0.10 : 0.14;

    // 嚴格確保最上方第一排（含拱形隆起與往上拉出空間）完全位於頂部說明牌匾下方，絕不重疊遮擋
    const fallbackTopCenterZ = -this.visibleHalfZ + HALF_L + (aspect < 0.95 ? 1.28 : 1.12);
    const minRow0CenterZ =
      this.fannedTopEdgeZ !== null
        ? Math.max(
            fallbackTopCenterZ,
            this.fannedTopEdgeZ + HALF_L + archHeight + (aspect < 0.95 ? 0.20 : 0.28)
          )
        : fallbackTopCenterZ;

    const fallbackBotCenterZ = this.visibleHalfZ - HALF_L + 0.18;
    const maxRowLastCenterZ =
      this.fannedBotEdgeZ !== null
        ? Math.min(fallbackBotCenterZ, this.fannedBotEdgeZ - HALF_L - 0.08)
        : fallbackBotCenterZ;

    const availableSpan = Math.max(0.9, maxRowLastCenterZ - minRow0CenterZ);
    // 拉開各排垂直間距（大於牌長 1.36），讓每一列之間都保有清晰舒適的桌面間隔
    const maxGap = aspect < 0.95 ? 1.78 : 1.72;
    const rowGap = numRows > 1 ? Math.min(maxGap, availableSpan / (numRows - 1)) : 0;
    const blockSpan = (numRows - 1) * rowGap;
    const firstRowCenterZ = Math.max(
      minRow0CenterZ,
      (minRow0CenterZ + maxRowLastCenterZ - blockSpan) * 0.5 + 0.02
    );

    this.tierSlots = new Array(n);
    let rankCursor = 0;
    for (let r = 0; r < numRows; r++) {
      const count = rowCounts[r];
      const rowCenterZ = firstRowCenterZ + r * rowGap;
      // 若該排張數較少，微幅縮減寬度保持一致間距美感
      const widthRatio = count / Math.max(...rowCounts);
      const rowHalfSpanX = maxHalfSpanX * (0.92 + 0.08 * widthRatio);

      for (let col = 0; col < count; col++) {
        this.tierSlots[rankCursor] = {
          row: r,
          col,
          count,
          numRows,
          rowHalfSpanX,
          rowCenterZ,
          archHeight
        };
        rankCursor++;
      }
    }
  }

  getTierPose(rank, shiftSlot = 0) {
    if (this.tierSlots.length !== this.activeCount) {
      this.buildTiersLayout();
    }
    const info = this.tierSlots[clamp(Math.round(rank), 0, this.activeCount - 1)];
    if (!info) return { x: 0, z: 0, nx: 0, nz: -1, angle: 0, row: 0 };

    const denom = Math.max(1, info.count - 1);
    const virtualCol = clamp(info.col + shiftSlot, -0.35, info.count - 1 + 0.35);
    const u = info.count > 1 ? (virtualCol / denom) * 2 - 1 : 0; // [-1, +1]

    const x = u * info.rowHalfSpanX;
    const z = info.rowCenterZ - info.archHeight * (1 - u * u);

    // 拋物線切線 (rowHalfSpanX, 2 * archHeight * u)，外法線 (tz, -tx)
    const tx = info.rowHalfSpanX;
    const tz = 2 * info.archHeight * u;
    const nLen = Math.hypot(tx, tz) || 1;
    const nx = tz / nLen;
    const nz = -tx / nLen;
    const angle = Math.atan2(-nx, -nz);

    return { x, z, nx, nz, angle, row: info.row };
  }

  /**
   * 啟動多排階梯推開動畫
   */
  startFanning() {
    this.pointers.clear();
    this.normalizeRanks();
    this.selectedFanRank = -1;
    this.highlightedCard = null;
    this.fanElapsed = 0;
    // 先切換至 FANNING 觸發 HUD 渲染進度銘牌並量測最新高度，再計算多排抽牌列座標
    this.setMode('FANNING');
    this.buildTiersLayout();

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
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
      c.fanStartAngle = c.angle;

      const finalPose = this.getTierPose(c.rank, 0);
      // 保持收牌時決定的正逆位，選擇最近轉向角避免多轉 360°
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
    }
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

    // 展開展示狀態：按著牌拉出距離原位 >= 0.75 牌高時邊框亮起，放開即選取；低於此高度邊框暗下，放開則飛回原處
    if (this.mode === 'FANNED') {
      if (!this.canDrawCards) {
        return { hitCard: null };
      }
      const hitRank = this.findFanCardRankAt(worldX, worldZ);
      const hitCard =
        hitRank >= 0
          ? this.cards.find((c) => !c.isDrawn && c.rank === hitRank)
          : null;

      if (hitCard) {
        hitCard.returningToSlot = false;
      }

      if (hitRank >= 0) {
        this.selectedFanRank = hitRank;
        if (typeof this.onPreselectChange === 'function') {
          this.onPreselectChange(hitCard);
        }
      } else {
        this.selectedFanRank = -1;
      }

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
        anchorRank: hitRank,
        anchorX: worldX,
        anchorZ: worldZ,
        pullingRank: -1,
        pullTargetDist: 0,
        initialLift: hitCard ? Math.max(0, hitCard.fanPull) : 0,
        maxRawUp: 0,
        pinnedCard: null,
        lastFanRank: hitRank,
        downTime: performance.now()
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
   * 3. 滑鼠/手指滑動：更新碰撞體目標位置
   */
  onPointerMove(pointerId, worldX, worldZ) {
    const p = this.pointers.get(pointerId);
    if (!p) return;
    if (this.mode === 'FANNED') {
      if (!this.canDrawCards) return;
      p.x = worldX;
      p.z = worldZ;
      return;
    }
    // 限制碰撞體目標在合理桌面範圍內
    const maxX = this.bounds.halfX + 0.15;
    const maxZ = this.bounds.halfZ + 0.15;
    p.x = clamp(worldX, -maxX, maxX);
    p.z = clamp(worldZ, -maxZ, maxZ);
  }

  /**
   * 滑鼠/手指放開：移除碰撞體並釋放壓著的牌（保留慣性滑行與桌面摩擦減速）
   */
  confirmDrawCardByRank(rank) {
    if (!this.canDrawCards) return false;
    const card = this.cards.find((c) => !c.isDrawn && c.rank === rank);
    if (!card) return false;

    card.isDrawn = true;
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
      if (!this.canDrawCards) {
        this.selectedFanRank = -1;
        this.isPullingCard = false;
        this.isPullReadyToRelease = false;
        this.pointers.delete(pointerId);
        return;
      }
      const wasPullingRank = p.pullingRank;

      this.isPullingCard = false;
      this.isPullReadyToRelease = false;
      this.pointers.delete(pointerId);

      if (wasPullingRank >= 0) {
        const pulledCard = this.cards.find((c) => !c.isDrawn && c.rank === wasPullingRank);
        if (pulledCard && pulledCard.isDrawArmed) {
          // 已拉出距離原位 >= 0.75 牌高且邊框亮起：放開手指即正式選取這張牌
          this.confirmDrawCardByRank(wasPullingRank);
          return;
        }
        // 未達或已拖回低於 0.75 牌高高度：取消選取，讓卡牌平滑飛回原位
        if (pulledCard) {
          pulledCard.isDrawArmed = false;
          pulledCard.returningToSlot = true;
        }
      }

      // 若僅輕觸或橫向滑過未拉滿 0.75 牌高，放開後亦全部歸回原位
      this.selectedFanRank = -1;
      if (typeof this.onPreselectChange === 'function') {
        this.onPreselectChange(null);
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

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const targetY = (c.rank + 0.5) * CARD_THICKNESS;
      // 收牌時帶一點優雅弧形抬升（隨 rank 嚴格遞增，不互相穿插）
      const arcLift = Math.sin(this.gatherProgress * Math.PI) * (0.12 + (c.rank / this.activeCount) * 0.32);

      c.x = lerp(c.gatherStartX, c.targetStackX, t);
      c.z = lerp(c.gatherStartZ, c.targetStackZ, t);
      c.y = lerp(c.gatherStartY, targetY, t) + arcLift;
      c.angle = lerp(c.gatherStartAngle, c.targetStackAngle, t);
      c.tiltX = 0;
      c.tiltZ = 0;
      c.hoverLift = 0;
    }

    if (this.gatherProgress >= 1) {
      this.scatterFlatten = 0;
      for (let i = 0; i < this.activeCount; i++) {
        const c = this.cards[i];
        c.y = (c.rank + 0.5) * CARD_THICKNESS;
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
   * 多排階梯牌列展開動畫（依排數分組移至各排左端起點，再由上而下微錯開同步向右抹開）
   */
  stepFanningAnimation(dt) {
    this.fanElapsed += dt;

    const moveDur = 0.32;
    const sweepStart = 0.32;
    const sweepDur = 0.86;
    const moveT = smoothstep(clamp(this.fanElapsed / moveDur, 0, 1));
    const rawSweep = clamp((this.fanElapsed - sweepStart) / sweepDur, 0, 1);
    const sweepEase = 1 - Math.pow(1 - rawSweep, 3);

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const stackY = (c.rank + 0.5) * CARD_THICKNESS;
      const flatY = CARD_THICKNESS * 0.5 + FLAT_BASE_CLEARANCE + c.rank * LAYER_STEP;

      const info = this.tierSlots[c.rank];
      const rowDelay = info ? info.row * 0.07 : 0;
      const rowSweep =
        1 -
        Math.pow(
          1 - clamp((this.fanElapsed - sweepStart - rowDelay) / (sweepDur - 0.12), 0, 1),
          3
        );
      const startRankOfRow = c.rank - (info ? info.col : 0);
      const anchorPose = this.getTierPose(startRankOfRow, 0);
      const targetCol = info ? info.col : 0;
      const maxCol = info ? Math.max(1, info.count - 1) : 1;
      const curCol = Math.min(rowSweep * maxCol, targetCol);
      const currentPose = this.getTierPose(startRankOfRow, curCol);

      if (this.fanElapsed <= sweepStart) {
        const liftArc = Math.sin(moveT * Math.PI) * 0.08;
        c.x = lerp(c.fanStartX, anchorPose.x, moveT);
        c.z = lerp(c.fanStartZ, anchorPose.z, moveT);
        c.y = lerp(c.fanStartY, stackY, moveT) + liftArc;
        c.angle = lerp(c.fanStartAngle, anchorPose.angle + c.fanRevOffset, moveT);
      } else {
        c.x = currentPose.x;
        c.z = currentPose.z;
        c.angle = currentPose.angle + c.fanRevOffset;
        c.y = lerp(stackY, flatY, sweepEase);
      }

      c.tiltX = 0;
      c.tiltZ = 0;
    }

    if (this.fanElapsed >= sweepStart + sweepDur + 0.08) {
      this.finishFanningToRest();
    }
  }

  finishFanningToRest() {
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const pose = this.getTierPose(c.rank, 0);
      c.x = pose.x;
      c.z = pose.z;
      c.y = CARD_THICKNESS * 0.5 + c.rank * LAYER_STEP;
      c.angle = pose.angle + c.fanRevOffset;
      c.fanPull = 0;
      c.fanPullVel = 0;
      c.fanShiftU = 0;
      c.pullProgress = 0;
      c.pullOffsetX = 0;
      c.isDrawArmed = false;
      c.borderGlow = 0;
      c.returningToSlot = false;
    }
    this.lastHoverRank = -1;
    this.fanSweepActivity = 0;
    this.setMode('FANNED');
  }

  /**
   * 依據多排階梯基準位置檢測指尖對應的卡牌 rank
   */
  findFanCardRankAt(wx, wz) {
    let bestRank = -1;

    // 1) 若目前已有一張大幅抽出的預選牌，優先檢查是否直接點在該張突出牌身上
    if (this.selectedFanRank >= 0) {
      for (let i = 0; i < this.activeCount; i++) {
        const c = this.cards[i];
        if (c.isDrawn || c.rank !== this.selectedFanRank) continue;
        const dx = wx - c.x;
        const dz = wz - c.z;
        const cos = Math.cos(c.angle);
        const sin = Math.sin(c.angle);
        const lx = dx * cos - dz * sin;
        const lz = dx * sin + dz * cos;
        if (Math.abs(lx) <= HALF_W + 0.04 && Math.abs(lz) <= HALF_L + 0.04) {
          bestRank = c.rank;
        }
        break;
      }
    }

    // 2) 對基準位置做精確 OBB 檢測（上層蓋下層，取最高 rank，跳過已抽出的牌）
    const outerReach = 0.24;
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (c.isDrawn) continue;
      const basePose = this.getTierPose(c.rank, 0);
      const dx = wx - basePose.x;
      const dz = wz - basePose.z;
      if (dx * dx + dz * dz > (CARD_RADIUS + 0.45) * (CARD_RADIUS + 0.45)) continue;

      const cos = Math.cos(basePose.angle);
      const sin = Math.sin(basePose.angle);
      const lx = dx * cos - dz * sin;
      const lz = dx * sin + dz * cos;

      if (Math.abs(lx) <= HALF_W + 0.03 && lz >= -(HALF_L + outerReach) && lz <= HALF_L + 0.10) {
        if (c.rank > bestRank) {
          bestRank = c.rank;
        }
      }
    }

    return bestRank;
  }

  /**
   * 對手指單幀連續滑過的同排區間 [r1..r2] 注入柔和向外波動速度，避免快速滑動漏牌斷波
   */
  injectFanSweepWave(r1, r2, waveScale = 1.0) {
    if (r1 < 0 || r2 < 0) return;
    if (this.tierSlots[r1]?.row !== this.tierSlots[r2]?.row) {
      r1 = r2;
    }

    const span = Math.abs(r2 - r1);
    if (span > 26) return;

    const lo = Math.min(r1, r2);
    const hi = Math.max(r1, r2);
    const pullDist = this.params.fanPullDist;
    const waveSpeed = this.params.fanWaveSpeed;
    const attenuation = 1 / (1 + span * 0.055);
    const impulseVel = pullDist * waveSpeed * 0.68 * attenuation * waveScale;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (c.isDrawn) continue;
      if (c.rank >= lo && c.rank <= hi) {
        if (c.fanPullVel < impulseVel) {
          c.fanPullVel = impulseVel;
        }
      }
    }
    this.fanSweepActivity = Math.min(1, this.fanSweepActivity + Math.max(1, span) * 0.18 * waveScale);
  }

  /**
   * 多排階梯抽牌手勢互動：
   * 1) 橫向滑過牌列僅有微幅觸覺起伏（邊框不發光）
   * 2) 按住牌往上拉出距離原位 >= 0.75 牌高 (DRAW_THRESHOLD_DIST = 1.02) 時，牌的金色邊框才會亮起，此時放開即選取該張牌
   * 3) 若持續拖曳回低於 0.75 牌高的高度，邊框亮度隨即暗下；此時放開則平滑飛回原位
   */
  stepFannedInteraction(dt) {
    if (!this.canDrawCards) {
      if (this.pointers.size > 0) this.pointers.clear();
      this.hoverPoint = null;
      this.selectedFanRank = -1;
      this.lastHoverRank = -1;
      this.isPullingCard = false;
      this.isPullReadyToRelease = false;
    }

    let activeTouch = null;
    for (const p of this.pointers.values()) {
      const rawVx = (p.x - p.prevX) / dt;
      const rawVz = (p.z - p.prevZ) / dt;
      p.vx = p.vx * 0.35 + rawVx * 0.65;
      p.vz = p.vz * 0.35 + rawVz * 0.65;
      p.prevX = p.x;
      p.prevZ = p.z;
      if (this.canDrawCards) {
        activeTouch = p;
      }
    }

    let targetRank = -1;

    if (activeTouch) {
      if (activeTouch.pullingRank < 0) {
        const hitRank = this.findFanCardRankAt(activeTouch.x, activeTouch.z);

        // 若手指仍在同一張牌上微幅往下挪動，同步更新起拉基準點，讓反轉往上拉時零延遲響應
        if (
          activeTouch.anchorRank >= 0 &&
          hitRank === activeTouch.anchorRank &&
          activeTouch.z > activeTouch.anchorZ
        ) {
          activeTouch.anchorZ = activeTouch.z;
        }

        const upDelta = activeTouch.anchorZ - activeTouch.z;
        const sideDelta = Math.abs(activeTouch.x - activeTouch.anchorX);

        // 當手指在某張牌上轉為往上拖移 (-Z) 時，鎖定該張牌進入拖曳拉牌狀態
        if (
          this.canDrawCards &&
          activeTouch.anchorRank >= 0 &&
          upDelta >= 0.12 &&
          upDelta > sideDelta * 0.90
        ) {
          activeTouch.pullingRank = activeTouch.anchorRank;
          const lockCard = this.cards.find((c) => !c.isDrawn && c.rank === activeTouch.pullingRank);
          activeTouch.initialLift = lockCard ? Math.max(0, lockCard.fanPull) : 0;
          activeTouch.maxRawUp = upDelta;
          if (lockCard) lockCard.returningToSlot = false;
        } else if (hitRank >= 0) {
          if (activeTouch.lastFanRank >= 0 && activeTouch.lastFanRank !== hitRank) {
            this.injectFanSweepWave(activeTouch.lastFanRank, hitRank, 1.0);
          } else if (activeTouch.lastFanRank < 0) {
            this.injectFanSweepWave(hitRank, hitRank, 0.7);
          }
          if (activeTouch.anchorRank !== hitRank) {
            activeTouch.anchorRank = hitRank;
            activeTouch.anchorX = activeTouch.x;
            activeTouch.anchorZ = activeTouch.z;
            const nextCard = this.cards.find((c) => !c.isDrawn && c.rank === hitRank);
            activeTouch.initialLift = nextCard ? Math.max(0, nextCard.fanPull) : 0;
            activeTouch.maxRawUp = 0;
          }
          activeTouch.lastFanRank = hitRank;
          if (this.selectedFanRank !== hitRank) {
            this.selectedFanRank = hitRank;
            const selCard = this.cards.find((c) => !c.isDrawn && c.rank === hitRank) || null;
            if (typeof this.onPreselectChange === 'function') {
              this.onPreselectChange(selCard);
            }
          }
          targetRank = hitRank;
        }
      }

      if (activeTouch.pullingRank >= 0) {
        const rawUp = activeTouch.anchorZ - activeTouch.z;
        if (rawUp > activeTouch.maxRawUp) {
          activeTouch.maxRawUp = rawUp;
        }
        if (activeTouch.maxRawUp >= 0.30) {
          activeTouch.initialLift = 0;
        }

        const hitRankNow = this.findFanCardRankAt(activeTouch.x, activeTouch.z);
        if (
          rawUp <= 0.04 &&
          activeTouch.maxRawUp < 0.36 &&
          hitRankNow >= 0 &&
          hitRankNow !== activeTouch.pullingRank &&
          Math.abs(activeTouch.vx) > Math.abs(activeTouch.vz) * 1.15
        ) {
          // 僅在微幅試拉後直接推回原列並明顯橫移至鄰牌時，無縫切換回橫滑挑牌
          const prevCard = this.cards.find((c) => !c.isDrawn && c.rank === activeTouch.pullingRank);
          if (prevCard) {
            prevCard.isDrawArmed = false;
            prevCard.returningToSlot = true;
          }
          activeTouch.pullingRank = -1;
          activeTouch.pullTargetDist = 0;
          activeTouch.anchorRank = hitRankNow;
          activeTouch.anchorX = activeTouch.x;
          activeTouch.anchorZ = activeTouch.z;
          activeTouch.lastFanRank = hitRankNow;
          activeTouch.maxRawUp = 0;
          targetRank = hitRankNow;
          this.selectedFanRank = hitRankNow;
        } else {
          // 1:1 連續跟隨手指高度（往上拉超過 0.75 牌高或再往下拖回原位皆平滑貼合指尖）
          if (rawUp >= 0) {
            const carryLift =
              Math.max(0, activeTouch.initialLift - rawUp) *
              clamp(1 - rawUp / 0.55, 0, 1) *
              clamp(rawUp / 0.08, 0, 1);
            activeTouch.pullTargetDist = rawUp + carryLift;
          } else {
            activeTouch.pullTargetDist = Math.max(-0.30, rawUp * 0.58);
          }

          targetRank = activeTouch.pullingRank;
          if (this.selectedFanRank !== targetRank) {
            this.selectedFanRank = targetRank;
            const selCard = this.cards.find((c) => !c.isDrawn && c.rank === targetRank) || null;
            if (typeof this.onPreselectChange === 'function') {
              this.onPreselectChange(selCard);
            }
          }
        }
      }
    } else {
      // 未按住任何手指時不保留突出預選牌，確保放手後卡牌完整歸位
      this.selectedFanRank = -1;
      if (this.hoverPoint) {
        const hoverRank = this.findFanCardRankAt(this.hoverPoint.x, this.hoverPoint.z);
        if (hoverRank >= 0) {
          if (this.lastHoverRank >= 0 && this.lastHoverRank !== hoverRank) {
            this.injectFanSweepWave(this.lastHoverRank, hoverRank, 0.75);
          }
          this.lastHoverRank = hoverRank;
          targetRank = hoverRank;
        } else {
          this.lastHoverRank = -1;
        }
      } else {
        this.lastHoverRank = -1;
      }
    }

    // 滑動活躍度隨時間柔和衰減
    this.fanSweepActivity = Math.max(0, this.fanSweepActivity - dt * 2.8);

    const pullDist = this.params.fanPullDist;
    const waveSpeed = this.params.fanWaveSpeed;

    const omegaRise = waveSpeed;
    const dampRise = 2 * 0.94 * omegaRise;
    const stiffRise = omegaRise * omegaRise;

    const omegaFall = waveSpeed * 0.72;
    const dampFall = 2 * 0.96 * omegaFall;
    const stiffFall = omegaFall * omegaFall;

    // 低於 0.75 牌高放開手指時，俐落柔順飛回原位的彈簧參數
    const omegaReturn = 14.5;
    const dampReturn = 2 * 0.93 * omegaReturn;
    const stiffReturn = omegaReturn * omegaReturn;

    // 手指按著拖曳卡牌時的緊密貼手彈簧參數（往上拉出與往下拖回皆即時跟手）
    const omegaDrag = 28.0;
    const dampDrag = 2 * 0.96 * omegaDrag;
    const stiffDrag = omegaDrag * omegaDrag;

    const shiftEase = Math.min(1, dt * (waveSpeed * 1.25));
    let currentHighlighted = null;
    let highestGlow = 0;
    let nextPullReady = false;
    const activePullRank = activeTouch ? activeTouch.pullingRank : -1;
    const activePullCard =
      activePullRank >= 0 ? this.cards.find((c) => !c.isDrawn && c.rank === activePullRank) : null;
    const activePullProg = activePullCard ? activePullCard.pullProgress : 0;
    const targetRow = targetRank >= 0 ? this.tierSlots[targetRank]?.row : -1;
    const maxDeckRestY =
      CARD_THICKNESS * 0.5 + FLAT_BASE_CLEARANCE + this.activeCount * LAYER_STEP;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (c.isDrawn) continue;
      const isBeingPulled = c.rank === activePullRank && activeTouch !== null;
      const sameRow = targetRank >= 0 && this.tierSlots[c.rank]?.row === targetRow;
      const diff = sameRow ? c.rank - targetRank : 999;
      const absDiff = Math.abs(diff);

      const basePose = this.getTierPose(c.rank, 0);
      let targetPull = 0;
      let targetShiftSlot = 0;

      if (isBeingPulled) {
        const maxPullToTop = Math.max(
          DRAW_THRESHOLD_DIST * 2.25,
          basePose.z + this.visibleHalfZ + 1.4
        );
        targetPull = clamp(activeTouch.pullTargetDist, -0.32, maxPullToTop);
      } else if (sameRow && !c.returningToSlot) {
        if (absDiff === 0) {
          targetPull = pullDist;
        } else {
          const rippleBell =
            Math.exp(-absDiff * absDiff * 0.38) * pullDist * 0.55 * this.fanSweepActivity;
          const steadyNeighbor = absDiff === 1 ? 0.03 : 0;
          targetPull = Math.max(steadyNeighbor, rippleBell);

          const sign = diff > 0 ? 1 : -1;
          const partStrength =
            0.52 * (1 - this.fanSweepActivity * 0.45) * (1 - activePullProg * 0.65);
          targetShiftSlot = sign * partStrength * Math.exp(-(absDiff - 1) * 0.45);
        }
      }

      const isRising = targetPull > c.fanPull;
      let k;
      let d;
      if (isBeingPulled) {
        k = stiffDrag;
        d = dampDrag;
      } else if (c.returningToSlot) {
        k = stiffReturn;
        d = dampReturn;
      } else if (isRising) {
        k = stiffRise;
        d = dampRise;
      } else {
        k = stiffFall;
        d = dampFall;
      }

      const accel = k * (targetPull - c.fanPull) - d * c.fanPullVel;
      c.fanPullVel += accel * dt;
      c.fanPull += c.fanPullVel * dt;

      if (!isBeingPulled && !c.returningToSlot) {
        if (c.fanPull < 0) {
          c.fanPull = 0;
          if (c.fanPullVel < 0) c.fanPullVel = 0;
        } else if (c.fanPull > pullDist * 1.18) {
          c.fanPull = pullDist * 1.18;
          if (c.fanPullVel > 0) c.fanPullVel = 0;
        }
      }

      c.fanShiftU += (targetShiftSlot - c.fanShiftU) * shiftEase;
      const pose = this.getTierPose(c.rank, c.fanShiftU);

      c.pullProgress = clamp(Math.max(0, c.fanPull) / DRAW_THRESHOLD_DIST, 0, 1);

      if (isBeingPulled) {
        const followT = smoothstep(clamp(c.pullProgress * 1.35, 0, 1));
        const targetOffX = clamp(activeTouch.x - activeTouch.anchorX, -1.6, 1.6) * 0.82 * followT;
        c.pullOffsetX += (targetOffX - c.pullOffsetX) * Math.min(1, dt * 20);
      } else {
        const returnEase = c.returningToSlot ? Math.min(1, dt * 15) : Math.min(1, dt * 12);
        c.pullOffsetX += (0 - c.pullOffsetX) * returnEase;
        if (
          c.returningToSlot &&
          Math.abs(c.fanPull) < 0.008 &&
          Math.abs(c.fanPullVel) < 0.04 &&
          Math.abs(c.pullOffsetX) < 0.008
        ) {
          c.fanPull = 0;
          c.fanPullVel = 0;
          c.pullOffsetX = 0;
          c.returningToSlot = false;
        }
      }

      const alignStraight = smoothstep(c.pullProgress);
      const dirX = lerp(pose.nx, 0, alignStraight);
      const dirZ = lerp(pose.nz, -1, alignStraight);
      const baseY = CARD_THICKNESS * 0.5 + FLAT_BASE_CLEARANCE + c.rank * LAYER_STEP;
      const liftT =
        isBeingPulled || c.returningToSlot
          ? smoothstep(clamp(Math.abs(c.fanPull) / 0.30, 0, 1))
          : 0;

      c.x = pose.x + dirX * c.fanPull + c.pullOffsetX;
      c.z = pose.z + dirZ * c.fanPull;
      c.y = lerp(baseY, maxDeckRestY + 0.08, liftT);

      const straightAngle = c.isReversed
        ? c.fanRevOffset >= 0
          ? Math.PI
          : -Math.PI
        : 0;
      c.angle = lerp(pose.angle + c.fanRevOffset, straightAngle, alignStraight);
      c.tiltX = 0;
      c.tiltZ = 0;

      // 精確計算卡牌相對原位向上拉出的真實高度距離：達 >= 0.75 牌高 (1.02) 時亮起邊框，低於此高度則暗下
      const pulledHeightFromOrigin = basePose.z - c.z;
      const armedNow = isBeingPulled && pulledHeightFromOrigin >= DRAW_THRESHOLD_DIST - 0.006;
      c.isDrawArmed = armedNow;

      const targetGlow = armedNow ? 1.0 : 0.0;
      const glowRate = targetGlow > c.borderGlow ? 11.5 : 8.5;
      c.borderGlow += (targetGlow - c.borderGlow) * Math.min(1, dt * glowRate);
      if (c.borderGlow < 0.004 && targetGlow === 0) {
        c.borderGlow = 0;
      }

      if (armedNow) {
        nextPullReady = true;
      }

      if (isBeingPulled) {
        currentHighlighted = c;
        highestGlow = Math.max(highestGlow, c.borderGlow);
      } else if (!activePullCard && c.borderGlow > highestGlow) {
        highestGlow = c.borderGlow;
        currentHighlighted = c;
      }
    }

    this.highlightedCard = currentHighlighted;

    const nextPulling = activePullRank >= 0;
    if (nextPulling !== this.isPullingCard || nextPullReady !== this.isPullReadyToRelease) {
      this.isPullingCard = nextPulling;
      this.isPullReadyToRelease = nextPullReady;
      if (typeof this.onPreselectChange === 'function') {
        this.onPreselectChange(currentHighlighted);
      }
    }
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
