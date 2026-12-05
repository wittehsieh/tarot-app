/**
 * 星光塔羅帳篷 — 七大核心流程階段定義與狀態控制器
 *
 * 1. LOADING       ：Loading（扉頁直書迎賓與貼圖資源預載）
 * 2. CLARIFY       ：釐清問題（索拉雅純文字問診與推薦牌陣）
 * 3. MEDITATE      ：注入意念（按住中央牌組誠心默念三次、粉彩光波向外擴散）
 * 4. SHUFFLE       ：洗牌（78 張牌散開搓洗、保留真實空間拓撲順序與正逆位）
 * 5. DRAW          ：抽牌（多排階梯展開、滑動選牌並往上慢拉放開抽出）
 * 6. SINGLE_REVEAL ：抽牌單張展示（暗場聚光燈逐張拿近翻開與單張短牌義）
 * 7. FULL_READING  ：完整結果解析（先呈現頂端互動牌陣 ➔ 索拉雅閉眼微暗沉思等待 API ➔ 睜眼回亮展開完整解析）
 */

export const FLOW_STAGES = Object.freeze({
  LOADING: '1_LOADING',
  CLARIFY: '2_CLARIFY',
  MEDITATE: '3_MEDITATE',
  SHUFFLE: '4_SHUFFLE',
  DRAW: '5_DRAW',
  SINGLE_REVEAL: '6_SINGLE_REVEAL',
  FULL_READING: '7_FULL_READING'
});

export const STAGE_META = Object.freeze({
  [FLOW_STAGES.LOADING]: {
    step: 1,
    nameZh: 'Loading',
    sceneMode: 'SANCTUARY'
  },
  [FLOW_STAGES.CLARIFY]: {
    step: 2,
    nameZh: '釐清問題',
    sceneMode: 'SANCTUARY'
  },
  [FLOW_STAGES.MEDITATE]: {
    step: 3,
    nameZh: '注入意念',
    sceneMode: 'TABLE'
  },
  [FLOW_STAGES.SHUFFLE]: {
    step: 4,
    nameZh: '洗牌',
    sceneMode: 'TABLE'
  },
  [FLOW_STAGES.DRAW]: {
    step: 5,
    nameZh: '抽牌',
    sceneMode: 'TABLE'
  },
  [FLOW_STAGES.SINGLE_REVEAL]: {
    step: 6,
    nameZh: '抽牌單張展示',
    sceneMode: 'TABLE'
  },
  [FLOW_STAGES.FULL_READING]: {
    step: 7,
    nameZh: '完整結果解析',
    sceneMode: 'SANCTUARY'
  }
});

export class TarotFlowController {
  constructor(onStageChange = null) {
    this.stage = FLOW_STAGES.LOADING;
    this.runId = 1;
    this.onStageChange = onStageChange;
    this.timeouts = new Set();
    this.intervals = new Set();
  }

  /**
   * 開啟新一局或跨階段重設時遞增 runId，讓所有舊局尚未完成的 Promise / 計時器自動失效，徹底杜絕非同步競態
   */
  nextRun() {
    this.clearTimers();
    this.runId += 1;
    return this.runId;
  }

  isActiveRun(runId) {
    return runId === this.runId;
  }

  transitionTo(nextStage) {
    if (!STAGE_META[nextStage]) {
      throw new Error(`Unknown tarot flow stage: ${nextStage}`);
    }
    const prevStage = this.stage;
    this.stage = nextStage;
    document.body.dataset.stage = nextStage;

    // 統一由階段狀態機驅動 body 視覺模式 class，避免散落各處造成狀態殘留
    const isLoading = nextStage === FLOW_STAGES.LOADING;
    const isSanctuary =
      nextStage === FLOW_STAGES.LOADING ||
      nextStage === FLOW_STAGES.CLARIFY ||
      nextStage === FLOW_STAGES.FULL_READING;
    const isMeditate = nextStage === FLOW_STAGES.MEDITATE;
    const isReading = nextStage === FLOW_STAGES.FULL_READING;

    document.body.classList.toggle('is-loading', isLoading);
    document.body.classList.toggle('sanctuary-mode', isSanctuary);
    document.body.classList.toggle('meditation-mode', isMeditate);
    document.body.classList.toggle('reading-view', isReading);

    if (nextStage !== FLOW_STAGES.SINGLE_REVEAL) {
      document.body.classList.remove('closeup-active');
    }
    if (nextStage !== FLOW_STAGES.CLARIFY && nextStage !== FLOW_STAGES.FULL_READING) {
      document.body.classList.remove('soraya-contemplating');
    }

    if (typeof this.onStageChange === 'function' && prevStage !== nextStage) {
      this.onStageChange(nextStage, prevStage);
    }
  }

  isSanctuaryScene() {
    return STAGE_META[this.stage]?.sceneMode === 'SANCTUARY';
  }

  isTableScene() {
    return STAGE_META[this.stage]?.sceneMode === 'TABLE';
  }

  setTimeout(fn, delayMs) {
    const expectedRun = this.runId;
    const id = window.setTimeout(() => {
      this.timeouts.delete(id);
      if (this.runId === expectedRun) {
        fn();
      }
    }, delayMs);
    this.timeouts.add(id);
    return id;
  }

  setInterval(fn, intervalMs) {
    const expectedRun = this.runId;
    const id = window.setInterval(() => {
      if (this.runId !== expectedRun) {
        this.clearInterval(id);
        return;
      }
      fn();
    }, intervalMs);
    this.intervals.add(id);
    return id;
  }

  clearTimeout(id) {
    if (id != null) {
      window.clearTimeout(id);
      this.timeouts.delete(id);
    }
  }

  clearInterval(id) {
    if (id != null) {
      window.clearInterval(id);
      this.intervals.delete(id);
    }
  }

  clearTimers() {
    for (const id of this.timeouts) {
      window.clearTimeout(id);
    }
    this.timeouts.clear();
    for (const id of this.intervals) {
      window.clearInterval(id);
    }
    this.intervals.clear();
  }
}
