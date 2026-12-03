/**
 * 塔羅牌 2.5D 桌面洗牌物理引擎
 * 專為「成疊 -> 打散成一攤 -> 點擊碰撞體推牌 & 壓牌支點拖動 & 絨布摩擦防飛出」手感打造
 */

export const CARD_WIDTH = 0.78;
export const CARD_LENGTH = 1.34;
export const CARD_THICKNESS = 0.008;
export const CARD_CORNER_R = 0.065;

const HALF_W = CARD_WIDTH * 0.5;
const HALF_L = CARD_LENGTH * 0.5;
const CARD_RADIUS = Math.hypot(HALF_W, HALF_L);
const LAYER_STEP = 0.0012;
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
      fanPullDist: 0.62,      // 扇形抽牌預選突出距離
      fanWaveSpeed: 5.2       // 扇形彈出與波動回落速度（越小越柔慢具波浪尾韻）
    };

    // 桌面安全邊界（由相機視角動態更新）
    this.bounds = {
      halfX: 3.2,
      halfZ: 4.2
    };
    this.visibleHalfX = 3.8;
    this.visibleHalfZ = 4.9;

    // 狀態：'STACKED' | 'GATHERING' | 'STACK_PAUSE' | 'FANNING' | 'FANNED' | 'SHUFFLING'
    this.mode = 'STACKED';
    this.onModeChange = null;
    this.gatherProgress = 0;
    this.afterGatherFan = false;
    this.stackPauseTimer = 0;
    this.fanElapsed = 0;
    this.scatterFlatten = 0;
    this.fanCurve = null;
    this.selectedFanRank = -1;
    this.highlightedCard = null;
    this.lastHoverRank = -1;
    this.fanSweepActivity = 0;

    // 建立所有卡牌剛體資料
    this.cards = [];
    for (let i = 0; i < maxCards; i++) {
      this.cards.push({
        index: i,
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
      this.buildFanCurve();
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
      this.buildFanCurve();
    }
  }

  /**
   * 立即排成自然整齊的一疊（背面朝上）
   */
  initNeatStack() {
    this.setMode('STACKED');
    this.scatterFlatten = 0;
    this.afterGatherFan = false;
    this.pointers.clear();
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      c.pinnedBy = null;
      c.vx = 0;
      c.vz = 0;
      c.omega = 0;
      c.tiltX = 0;
      c.tiltZ = 0;
      c.hoverLift = 0;
      c.fanPull = 0;
      c.isReversed = false;
      c.rank = i;
      c.scatterImpulseDone = true;
      // 極細微的手工疊牌自然誤差
      c.x = (Math.random() - 0.5) * 0.022;
      c.z = (Math.random() - 0.5) * 0.022;
      c.y = (i + 0.5) * CARD_THICKNESS;
      c.angle = (Math.random() - 0.5) * 0.032;
    }
    this.topRankCounter = this.activeCount;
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
        c.y = CARD_THICKNESS * 0.5 + c.rank * LAYER_STEP;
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
   * 建立自適應螢幕比例的等弧長扇形軌跡（直向手機為修長馬蹄扇弧，橫向螢幕為寬闊圓拱扇弧）
   */
  buildFanCurve() {
    const aspect = this.visibleHalfX / Math.max(0.5, this.visibleHalfZ);
    // 預留牌半長 + 大幅抽出距離，確保要抽的那張牌往外突出半張牌身也不會超出手機螢幕邊緣
    const marginRadial = HALF_L + 0.54;

    let halfSpan, Rx, Rz, pivotZ;
    if (aspect < 0.95) {
      // 手機直向螢幕：修長飽滿的馬蹄形大扇弧，充分利用上下空間讓 78 張牌清晰展開
      halfSpan = (100 * Math.PI) / 180;
      Rx = Math.max(1.05, Math.min(this.visibleHalfX - marginRadial, 2.4));
      Rz = Math.max(1.45, Math.min(this.visibleHalfZ * 0.62, 2.85));
      const topExtent = Rz + HALF_L + 0.35;
      const botExtent = Rz * Math.abs(Math.cos(halfSpan)) + HALF_W * 1.05;
      pivotZ = (topExtent - botExtent) * 0.5 + 0.08;
    } else {
      // 電腦／平板橫向螢幕：經典寬幅扇形拱弧
      halfSpan = (62 * Math.PI) / 180;
      Rx = Math.max(1.8, Math.min(this.visibleHalfX - marginRadial, 4.2));
      Rz = Math.max(1.38, Math.min(this.visibleHalfZ * 0.96, 2.65));
      const topExtent = Rz + HALF_L + 0.35;
      const botInner = Rz * Math.cos(halfSpan) - HALF_L * 0.58;
      pivotZ = (topExtent + botInner) * 0.5;
    }

    const sampleCount = 256;
    const samples = [];
    let totalLen = 0;

    for (let k = 0; k <= sampleCount; k++) {
      const ratio = k / sampleCount;
      const theta = -halfSpan + ratio * (halfSpan * 2);
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      const x = Rx * sinT;
      const z = pivotZ - Rz * cosT;

      // 橢圓切線 (Rx cosT, Rz sinT)，外法線為 (Rz sinT, -Rx cosT)
      const rawNx = Rz * sinT;
      const rawNz = -Rx * cosT;
      const nLen = Math.hypot(rawNx, rawNz) || 1;
      const nx = rawNx / nLen;
      const nz = rawNz / nLen;

      // 讓卡牌長軸 (-Z) 對準外法線 (nx, nz) => (-sin(angle), -cos(angle)) = (nx, nz)
      const angle = Math.atan2(-nx, -nz);

      if (k > 0) {
        const prev = samples[k - 1];
        totalLen += Math.hypot(x - prev.x, z - prev.z);
      }

      samples.push({ x, z, nx, nz, angle, arcLen: totalLen });
    }

    this.fanCurve = { samples, totalLen };
  }

  /**
   * 依等弧長參數 u ∈ [0, 1] 取樣扇形軌跡上的位置、外法線與角度
   */
  sampleFanCurve(u) {
    if (!this.fanCurve) this.buildFanCurve();
    const { samples, totalLen } = this.fanCurve;
    const clampedU = clamp(u, 0, 1);
    const targetLen = clampedU * totalLen;

    let lo = 0;
    let hi = samples.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].arcLen <= targetLen) lo = mid;
      else hi = mid;
    }

    const a = samples[lo];
    const b = samples[hi];
    const segLen = b.arcLen - a.arcLen;
    const t = segLen > 1e-6 ? (targetLen - a.arcLen) / segLen : 0;

    return {
      x: lerp(a.x, b.x, t),
      z: lerp(a.z, b.z, t),
      nx: lerp(a.nx, b.nx, t),
      nz: lerp(a.nz, b.nz, t),
      angle: lerp(a.angle, b.angle, t)
    };
  }

  /**
   * 啟動扇形推開動畫（整疊先移至左端起點，再沿圓弧將整副牌抹開成扇形）
   */
  startFanning() {
    this.pointers.clear();
    this.normalizeRanks();
    this.buildFanCurve();
    this.fanElapsed = 0;
    this.setMode('FANNING');

    const startPose = this.sampleFanCurve(0);

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      c.pinnedBy = null;
      c.vx = 0;
      c.vz = 0;
      c.omega = 0;
      c.hoverLift = 0;
      c.fanPull = 0;

      c.angle = normalizeAngle(c.angle);
      c.fanStartX = c.x;
      c.fanStartY = c.y;
      c.fanStartZ = c.z;
      c.fanStartAngle = c.angle;

      // 保持收牌時決定的正逆位，選擇最近轉向角避免多轉 360°
      if (c.isReversed) {
        const optPlus = startPose.angle + Math.PI;
        const optMinus = startPose.angle - Math.PI;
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
      c.pendingOmega = (Math.random() - 0.5) * 9.5;
    }
  }

  /**
   * 2. 滑鼠/手指按下：建立碰撞體，若壓在牌上則鎖定局部支點以便拖動
   */
  onPointerDown(pointerId, worldX, worldZ) {
    // 動畫過渡期間（收牌中／停頓中／扇形推展中）不打斷儀式動畫
    if (
      this.mode === 'GATHERING' ||
      this.mode === 'STACK_PAUSE' ||
      this.mode === 'FANNING'
    ) {
      return { hitCard: null };
    }

    // 扇形展示狀態：記錄觸控點以驅動預選牌柔慢波動抽出；點擊空白處則收起預選牌
    if (this.mode === 'FANNED') {
      const hitRank = this.findFanCardRankAt(worldX, worldZ);
      this.selectedFanRank = hitRank;
      this.pointers.set(pointerId, {
        id: pointerId,
        x: worldX,
        z: worldZ,
        prevX: worldX,
        prevZ: worldZ,
        vx: 0,
        vz: 0,
        pinnedCard: null,
        lastFanRank: hitRank,
        downTime: performance.now()
      });
      const hitCard = hitRank >= 0 ? this.cards.find((c) => c.rank === hitRank) : null;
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
  onPointerUp(pointerId) {
    const p = this.pointers.get(pointerId);
    if (!p) return;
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
      const flatY = CARD_THICKNESS * 0.5 + c.rank * LAYER_STEP;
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

    if (this.mode === 'STACKED') {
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
    this.hoverPoint = { x: worldX, z: worldZ };
  }

  clearHoverPoint() {
    this.hoverPoint = null;
    this.lastHoverRank = -1;
  }

  /**
   * 兩段式扇形展開動畫：
   * 1) 0.00s ~ 0.34s：整疊牌平移對齊至扇弧左端起點
   * 2) 0.34s ~ 1.22s：模擬手掌沿弧線抹開牌堆，底牌依序留在絨布弧線上，層序高度 100% 嚴格遞增
   */
  stepFanningAnimation(dt) {
    this.fanElapsed += dt;
    const moveDur = 0.34;
    const sweepStart = 0.34;
    const sweepDur = 0.88;

    const startPose = this.sampleFanCurve(0);
    const moveT = smoothstep(clamp(this.fanElapsed / moveDur, 0, 1));
    const rawSweep = clamp((this.fanElapsed - sweepStart) / sweepDur, 0, 1);
    // Ease out cubic 讓扇形尾端優雅減速停定
    const handU = 1 - Math.pow(1 - rawSweep, 3);

    const denom = Math.max(1, this.activeCount - 1);

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const targetU = c.rank / denom;

      const stackY = (c.rank + 0.5) * CARD_THICKNESS;
      const flatY = CARD_THICKNESS * 0.5 + c.rank * LAYER_STEP;

      if (this.fanElapsed <= sweepStart) {
        // 第一段：整疊移向扇形左端起點
        const liftArc = Math.sin(moveT * Math.PI) * 0.08;
        c.x = lerp(c.fanStartX, startPose.x, moveT);
        c.z = lerp(c.fanStartZ, startPose.z, moveT);
        c.y = lerp(c.fanStartY, stackY, moveT) + liftArc;
        c.angle = lerp(c.fanStartAngle, startPose.angle + c.fanRevOffset, moveT);
      } else {
        // 第二段：手掌沿弧線推展至 handU，尚未落定的上層牌隨手掌一起沿曲線前進
        const currentU = Math.min(handU, targetU);
        const pose = this.sampleFanCurve(currentU);

        // 若第一段尾端與第二段前 0.04s 交疊，平滑收斂至曲線位置
        c.x = lerp(c.fanStartX, pose.x, moveT);
        c.z = lerp(c.fanStartZ, pose.z, moveT);
        c.angle = lerp(c.fanStartAngle, pose.angle + c.fanRevOffset, moveT);

        // 隨 handU 推進，落定的牌平滑貼合絨布高度（flatten 隨 rank 遞減，保證 Y 嚴格遞增零穿透）
        const flatten = smoothstep(clamp((handU - targetU * 0.82) / 0.22, 0, 1));
        c.y = lerp(stackY, flatY, flatten);
      }

      c.tiltX = 0;
      c.tiltZ = 0;
    }

    if (this.fanElapsed >= sweepStart + sweepDur + 0.05) {
      for (let i = 0; i < this.activeCount; i++) {
        const c = this.cards[i];
        const pose = this.sampleFanCurve(c.rank / denom);
        c.x = pose.x;
        c.z = pose.z;
        c.y = CARD_THICKNESS * 0.5 + c.rank * LAYER_STEP;
        c.angle = pose.angle + c.fanRevOffset;
        c.fanPull = 0;
        c.fanPullVel = 0;
        c.fanShiftU = 0;
      }
      this.lastHoverRank = -1;
      this.fanSweepActivity = 0;
      this.setMode('FANNED');
    }
  }

  /**
   * 依據靜態基準扇形曲線檢測指尖對應的卡牌 rank（避免鄰牌讓位或牌滑出時造成邊界來回跳動）
   */
  findFanCardRankAt(wx, wz) {
    const denom = Math.max(1, this.activeCount - 1);
    let bestRank = -1;

    // 1) 若目前已有一張大幅抽出的預選牌，優先檢查是否直接點在該張突出牌身上
    if (this.selectedFanRank >= 0) {
      for (let i = 0; i < this.activeCount; i++) {
        const c = this.cards[i];
        if (c.rank !== this.selectedFanRank) continue;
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

    // 2) 對靜態扇弧基準位置做精確 OBB 檢測（上層蓋下層，取最高 rank）
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const basePose = this.sampleFanCurve(c.rank / denom);
      const dx = wx - basePose.x;
      const dz = wz - basePose.z;
      if (dx * dx + dz * dz > (CARD_RADIUS + 0.45) * (CARD_RADIUS + 0.45)) continue;

      const cos = Math.cos(basePose.angle);
      const sin = Math.sin(basePose.angle);
      const lx = dx * cos - dz * sin;
      const lz = dx * sin + dz * cos;

      // 外側給予適度觸控延伸區，手指沿牌尖外緣滑動也能順暢選牌
      if (Math.abs(lx) <= HALF_W + 0.025 && lz >= -(HALF_L + 0.36) && lz <= HALF_L + 0.10) {
        if (c.rank > bestRank) {
          bestRank = c.rank;
        }
      }
    }

    if (bestRank >= 0) return bestRank;

    // 3) 邊緣容錯：找距離基準扇弧中心最近的一張牌
    let bestDistSq = 0.55 * 0.55;
    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const basePose = this.sampleFanCurve(c.rank / denom);
      const dx = wx - basePose.x;
      const dz = wz - basePose.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestRank = c.rank;
      }
    }
    return bestRank;
  }

  /**
   * 對手指單幀連續滑過的區間 [r1..r2] 注入柔和向外波動速度，避免快速滑動漏牌斷波
   */
  injectFanSweepWave(r1, r2) {
    if (r1 < 0 || r2 < 0 || r1 === r2) return;
    const span = Math.abs(r2 - r1);
    if (span > 26) return;

    const lo = Math.min(r1, r2);
    const hi = Math.max(r1, r2);
    const pullDist = this.params.fanPullDist;
    const waveSpeed = this.params.fanWaveSpeed;
    // 滑過時賦予優雅的初速脈衝，形成琴弦／海浪般的尾韻波峰
    const attenuation = 1 / (1 + span * 0.055);
    const impulseVel = pullDist * waveSpeed * 0.76 * attenuation;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      if (c.rank >= lo && c.rank <= hi) {
        if (c.fanPullVel < impulseVel) {
          c.fanPullVel = impulseVel;
        }
      }
    }
    this.fanSweepActivity = Math.min(1, this.fanSweepActivity + span * 0.22);
  }

  /**
   * 扇形抽牌預選與波動互動：
   * - 採用二階阻尼彈簧（慢速柔順浮出 + 更悠長的回落阻尼），讓手指滑過整排牌時呈現流暢波浪尾韻
   * - 手指停在要抽的那張牌上時，波浪平息、目標牌緩緩推至最大突出距離 (params.fanPullDist) 並讓鄰牌微幅讓位
   */
  stepFannedInteraction(dt) {
    const denom = Math.max(1, this.activeCount - 1);

    let activeTouch = null;
    for (const p of this.pointers.values()) {
      activeTouch = p;
    }

    let targetRank = this.selectedFanRank;
    if (activeTouch) {
      const hitRank = this.findFanCardRankAt(activeTouch.x, activeTouch.z);
      if (hitRank >= 0) {
        if (activeTouch.lastFanRank >= 0 && activeTouch.lastFanRank !== hitRank) {
          this.injectFanSweepWave(activeTouch.lastFanRank, hitRank);
        }
        activeTouch.lastFanRank = hitRank;
        this.selectedFanRank = hitRank;
        targetRank = hitRank;
      }
    } else if (this.hoverPoint) {
      const hoverRank = this.findFanCardRankAt(this.hoverPoint.x, this.hoverPoint.z);
      if (hoverRank >= 0) {
        if (this.lastHoverRank >= 0 && this.lastHoverRank !== hoverRank) {
          this.injectFanSweepWave(this.lastHoverRank, hoverRank);
        }
        this.lastHoverRank = hoverRank;
        targetRank = hoverRank;
      } else {
        this.lastHoverRank = -1;
      }
    }

    // 滑動活躍度隨時間柔和衰減：滑動中鄰牌共享柔和鐘形波峰，停下手指時收斂聚焦至單一預選牌
    this.fanSweepActivity = Math.max(0, this.fanSweepActivity - dt * 2.8);

    const pullDist = this.params.fanPullDist;
    const waveSpeed = this.params.fanWaveSpeed;

    // 二階彈簧參數：上升溫潤不突兀，回落更慢以保留優雅波浪長尾
    const omegaRise = waveSpeed;
    const dampRise = 2 * 0.94 * omegaRise;
    const stiffRise = omegaRise * omegaRise;

    const omegaFall = waveSpeed * 0.60;
    const dampFall = 2 * 0.96 * omegaFall;
    const stiffFall = omegaFall * omegaFall;

    const shiftEase = Math.min(1, dt * (waveSpeed * 1.25));
    let currentHighlighted = null;

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      const diff = targetRank >= 0 ? c.rank - targetRank : 999;
      const absDiff = Math.abs(diff);

      let targetPull = 0;
      let targetShiftU = 0;

      if (targetRank >= 0) {
        if (absDiff === 0) {
          targetPull = pullDist;
          currentHighlighted = c;
        } else {
          // 滑動瞬間帶起鐘形鄰牌波浪，手指停定後收斂至極小值以凸顯單張待抽牌
          const rippleBell = Math.exp(-absDiff * absDiff * 0.38) * pullDist * 0.56 * this.fanSweepActivity;
          const steadyNeighbor = absDiff === 1 ? 0.04 : 0;
          targetPull = Math.max(steadyNeighbor, rippleBell);

          const sign = diff > 0 ? 1 : -1;
          const partStrength = 0.016 * (1 - this.fanSweepActivity * 0.55);
          targetShiftU = sign * partStrength * Math.exp(-(absDiff - 1) * 0.42);
        }
      }

      const isRising = targetPull > c.fanPull;
      const k = isRising ? stiffRise : stiffFall;
      const d = isRising ? dampRise : dampFall;

      const accel = k * (targetPull - c.fanPull) - d * c.fanPullVel;
      c.fanPullVel += accel * dt;
      c.fanPull += c.fanPullVel * dt;

      if (c.fanPull < 0) {
        c.fanPull = 0;
        if (c.fanPullVel < 0) c.fanPullVel = 0;
      } else if (c.fanPull > pullDist * 1.12) {
        c.fanPull = pullDist * 1.12;
        if (c.fanPullVel > 0) c.fanPullVel = 0;
      }

      c.fanShiftU += (targetShiftU - c.fanShiftU) * shiftEase;

      const baseU = c.rank / denom;
      const shiftedU = clamp(baseU + c.fanShiftU, 0, 1);
      const pose = this.sampleFanCurve(shiftedU);

      c.x = pose.x + pose.nx * c.fanPull;
      c.z = pose.z + pose.nz * c.fanPull;
      c.y = CARD_THICKNESS * 0.5 + c.rank * LAYER_STEP;
      c.angle = pose.angle + c.fanRevOffset;
      c.tiltX = 0;
      c.tiltZ = 0;
    }

    this.highlightedCard = currentHighlighted;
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
