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
      cardToCard: 0.10        // 牌推牌連鎖反應強度
    };

    // 桌面安全邊界（由相機視角動態更新）
    this.bounds = {
      halfX: 3.2,
      halfZ: 4.2
    };

    // 狀態：'STACKED' | 'GATHERING' | 'SHUFFLING'
    this.mode = 'STACKED';
    this.gatherProgress = 0;
    this.scatterFlatten = 0;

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
        targetStackAngle: 0
      });
    }

    // 作用中的滑鼠/手指碰撞體 Map<pointerId, PointerCollider>
    this.pointers = new Map();
    this.topRankCounter = maxCards;

    this.initNeatStack();
  }

  setBounds(visibleHalfX, visibleHalfZ) {
    // 預留牌身半徑邊距，確保整張牌都不會超出螢幕
    const marginX = Math.max(0.52, HALF_W * 0.95);
    const marginZ = Math.max(0.68, HALF_L * 0.72);
    this.bounds.halfX = Math.max(1.2, visibleHalfX - marginX);
    this.bounds.halfZ = Math.max(1.6, visibleHalfZ - marginZ);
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
    }
  }

  /**
   * 立即排成自然整齊的一疊（背面朝上）
   */
  initNeatStack() {
    this.mode = 'STACKED';
    this.scatterFlatten = 0;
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
   * 平滑動畫收攏回一疊
   */
  gatherToStack() {
    this.mode = 'GATHERING';
    this.gatherProgress = 0;
    for (const p of this.pointers.values()) {
      p.pinnedCard = null;
    }
    this.normalizeRanks();

    for (let i = 0; i < this.activeCount; i++) {
      const c = this.cards[i];
      c.pinnedBy = null;
      c.vx = 0;
      c.vz = 0;
      c.omega = 0;
      c.scatterImpulseDone = true;
      c.gatherStartX = c.x;
      c.gatherStartY = c.y;
      c.gatherStartZ = c.z;
      // 將角度正規化到 [-PI, PI] 避免收牌時瘋狂多轉好幾圈
      c.angle = normalizeAngle(c.angle);
      c.gatherStartAngle = c.angle;

      c.targetStackX = (Math.random() - 0.5) * 0.022;
      c.targetStackZ = (Math.random() - 0.5) * 0.022;
      c.targetStackAngle = (Math.random() - 0.5) * 0.032;
    }
  }

  /**
   * 1. 將整疊塔羅牌打散成一攤（賦予漩渦放射初速，由桌面摩擦自然停成一攤）
   */
  scatterDeck() {
    this.mode = 'SHUFFLING';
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
    // 若還在成疊狀態，點擊桌面直接觸發打散，同時建立碰撞體
    if (this.mode === 'STACKED') {
      this.scatterDeck();
    } else if (this.mode === 'GATHERING') {
      this.mode = 'SHUFFLING';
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
   * 無穿透安全升層：
   * 只在「不與相鄰上層牌 2D 重疊」時向上冒泡交換層序：
   * - 若壓到的牌沒被其他牌蓋住，第 0 幀立即升到最頂層並鎖定高度，滑過任何牌都不會下沉穿透
   * - 若壓到半露出的底牌邊角，會先自然從上層牌底下抽出；一脫離重疊瞬間無縫升到最頂層，絕不閃爍跳層
   */
  bubbleUpPinnedCards() {
    if (this.pointers.size === 0) return;

    const sorted = this.cards.slice(0, this.activeCount);
    sorted.sort((a, b) => a.rank - b.rank);

    for (let i = 0; i < sorted.length; i++) {
      sorted[i].rank = i;
    }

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

    // 安全更新壓住卡牌的層序並嚴格同步 Y 高度（零延遲穿透）
    if (this.pointers.size > 0) {
      this.bubbleUpPinnedCards();
    } else {
      this.normalizeRanks();
    }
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
      this.mode = 'STACKED';
      this.scatterFlatten = 0;
      for (let i = 0; i < this.activeCount; i++) {
        const c = this.cards[i];
        c.y = (c.rank + 0.5) * CARD_THICKNESS;
        c.tiltX = 0;
        c.tiltZ = 0;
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

function normalizeAngle(a) {
  let res = a % (Math.PI * 2);
  if (res > Math.PI) res -= Math.PI * 2;
  if (res < -Math.PI) res += Math.PI * 2;
  return res;
}
