/**
 * 索拉雅條漫分鏡導演引擎 (Soraya Webtoon Panel Director)
 *
 * 負責將 `gemini-4-neon` 解牌結果、延伸追問與離線保底內容，
 * 依據「語意情緒標籤 (mood)」與「字數長度節奏」動態編排為不重複鏡位的條漫分鏡序列。
 */

import { getActiveTheme } from './themeSystem.js';

function resolveThemePanelImg(id, fallbackUrl) {
  const theme = getActiveTheme();
  return theme?.webtoon?.[id] || fallbackUrl;
}

export const WEBTOON_PANELS = Object.freeze({
  firm_closeup: {
    id: 'firm_closeup',
    get img() {
      return resolveThemePanelImg('firm_closeup', './assets/webtoon/p03_firm_closeup.jpg');
    },
    frameClass: 'frame-cinematic',
    imgPos: 'center 28%',
    primaryAlign: 'align-right',
    bubbleVariant: 'style-firm'
  },
  look_cards_solemn: {
    id: 'look_cards_solemn',
    get img() {
      return resolveThemePanelImg('look_cards_solemn', './assets/webtoon/p04_look_cards_solemn.jpg');
    },
    frameClass: 'frame-standard',
    imgPos: 'center center',
    primaryAlign: 'align-left',
    bubbleVariant: ''
  },
  silent_pause: {
    id: 'silent_pause',
    get img() {
      return resolveThemePanelImg('silent_pause', './assets/webtoon/p05_silent_pause.jpg');
    },
    frameClass: 'frame-whisper-strip',
    imgPos: 'center 32%',
    primaryAlign: 'align-left',
    bubbleVariant: 'style-whisper'
  },
  hesitant_side: {
    id: 'hesitant_side',
    get img() {
      return resolveThemePanelImg('hesitant_side', './assets/webtoon/p06_hesitant_side.jpg');
    },
    frameClass: 'frame-standard',
    imgPos: 'center 24%',
    primaryAlign: 'align-left',
    bubbleVariant: ''
  },
  reserved_over_shoulder: {
    id: 'reserved_over_shoulder',
    get img() {
      return resolveThemePanelImg(
        'reserved_over_shoulder',
        './assets/webtoon/p07_reserved_over_shoulder.jpg'
      );
    },
    frameClass: 'frame-standard',
    imgPos: 'center 22%',
    primaryAlign: 'align-right',
    bubbleVariant: ''
  },
  solemn_medium: {
    id: 'solemn_medium',
    get img() {
      return resolveThemePanelImg('solemn_medium', './assets/webtoon/p08_solemn_medium.jpg');
    },
    frameClass: 'frame-standard',
    imgPos: 'center 22%',
    primaryAlign: 'align-left',
    bubbleVariant: ''
  },
  empathetic_sigh: {
    id: 'empathetic_sigh',
    get img() {
      return resolveThemePanelImg('empathetic_sigh', './assets/webtoon/p09_empathetic_sigh.jpg');
    },
    frameClass: 'frame-standard',
    imgPos: 'center 22%',
    primaryAlign: 'align-left',
    bubbleVariant: ''
  },
  hand_touch_card: {
    id: 'hand_touch_card',
    get img() {
      return resolveThemePanelImg('hand_touch_card', './assets/webtoon/p10_hand_touch_card.jpg');
    },
    frameClass: 'frame-cinematic',
    imgPos: 'center center',
    primaryAlign: 'align-right',
    bubbleVariant: ''
  },
  insight_spark: {
    id: 'insight_spark',
    get img() {
      return resolveThemePanelImg('insight_spark', './assets/webtoon/p11_insight_spark.jpg');
    },
    frameClass: 'frame-standard',
    imgPos: 'center 20%',
    primaryAlign: 'align-right',
    bubbleVariant: ''
  },
  gentle_warm: {
    id: 'gentle_warm',
    get img() {
      return resolveThemePanelImg('gentle_warm', './assets/webtoon/p12_gentle_warm.jpg');
    },
    frameClass: 'frame-standard',
    imgPos: 'center 22%',
    primaryAlign: 'align-left',
    bubbleVariant: ''
  },
  lean_whisper: {
    id: 'lean_whisper',
    get img() {
      return resolveThemePanelImg('lean_whisper', './assets/webtoon/p13_lean_whisper.jpg');
    },
    frameClass: 'frame-standard',
    imgPos: 'center 24%',
    primaryAlign: 'align-left',
    bubbleVariant: ''
  },
  closing_peace: {
    id: 'closing_peace',
    get img() {
      return resolveThemePanelImg('closing_peace', './assets/webtoon/p14_closing_peace.jpg');
    },
    frameClass: 'frame-wide-closing',
    imgPos: 'center 28%',
    primaryAlign: 'align-left',
    bubbleVariant: ''
  }
});

export function getActiveWebtoonImageUrls() {
  return Object.values(WEBTOON_PANELS).map((p) => p.img);
}

export const ALL_WEBTOON_IMAGE_URLS = Object.freeze(getActiveWebtoonImageUrls());

function oppositeAlign(align) {
  return align === 'align-right' ? 'align-left' : 'align-right';
}

function normalizeEscapedNewlines(text) {
  return String(text || '')
    .replace(/\\r\\n|\\n|\\r/g, '\n')
    .replace(/\r\n?/g, '\n');
}

/**
 * 依據文字語意關鍵字自動推斷最貼切的分鏡神情（供離線模式或舊版歷史紀錄保底使用）
 */
export function inferMoodFromText(text, defaultMood = 'gentle_warm') {
  const s = String(text || '');
  if (!s) return defaultMood;

  if (/踩煞車|守住界線|紅線|不能忽略|風險|盲點|停止|不要再|警訊/.test(s)) {
    return 'solemn_medium';
  }
  if (/疲憊|內耗|委屈|壓力|辛苦|緊繃|心累|焦慮|硬撐/.test(s)) {
    return 'empathetic_sigh';
  }
  if (/逆位|受阻|暫緩|時機未|勉強|遲疑|急著|卡住/.test(s)) {
    return 'hesitant_side';
  }
  if (/保留|觀望|未明|顧慮|還沒準備好|距離|冷靜/.test(s)) {
    return 'reserved_over_shoulder';
  }
  if (/轉機|突破|好轉|明朗|機會|順流|打開|迎來/.test(s)) {
    return 'insight_spark';
  }
  if (/溫和|平靜|放鬆|安心|慢慢|照顧自己|踏實/.test(s)) {
    return 'gentle_warm';
  }
  return defaultMood;
}

/**
 * 防重複鏡位選擇器：確保相鄰分鏡絕不重複同一張圖，並優先選用本局尚未出場的鏡位
 */
function pickUniqueMood(desiredMood, usedSet, lastMood, fallbackPool = []) {
  const validDesired = WEBTOON_PANELS[desiredMood] ? desiredMood : null;
  if (validDesired && validDesired !== lastMood && !usedSet.has(validDesired)) {
    usedSet.add(validDesired);
    return validDesired;
  }

  for (const cand of fallbackPool) {
    if (WEBTOON_PANELS[cand] && cand !== lastMood && !usedSet.has(cand)) {
      usedSet.add(cand);
      return cand;
    }
  }

  if (validDesired && validDesired !== lastMood) {
    usedSet.add(validDesired);
    return validDesired;
  }

  for (const cand of fallbackPool) {
    if (WEBTOON_PANELS[cand] && cand !== lastMood) {
      usedSet.add(cand);
      return cand;
    }
  }

  const anyDiff = Object.keys(WEBTOON_PANELS).find((k) => k !== lastMood) || 'gentle_warm';
  usedSet.add(anyDiff);
  return anyDiff;
}

/**
 * 依字數長度將單段文字拆分為 1～2 顆錯位對話氣泡，避免單顆氣泡字數過長壓迫畫面
 */
export function splitTextIntoBubbles(rawText, primaryAlign = 'align-left', firstStyle = '') {
  const cleaned = normalizeEscapedNewlines(rawText).replace(/\s*\n+\s*/g, ' ').trim();
  if (!cleaned) return [];

  const chars = Array.from(cleaned);
  if (chars.length <= 62) {
    return [
      {
        align: primaryAlign,
        style: firstStyle,
        text: cleaned
      }
    ];
  }

  // 尋找最接近中點的句號／問號／驚嘆號／分號自然斷句點
  const mid = Math.floor(chars.length * 0.5);
  let bestSplitIdx = -1;
  let bestDist = Infinity;

  for (let i = 16; i < chars.length - 14; i++) {
    const ch = chars[i];
    if (ch === '。' || ch === '！' || ch === '？' || ch === '；') {
      const dist = Math.abs(i - mid);
      if (dist < bestDist) {
        bestDist = dist;
        bestSplitIdx = i + 1;
      }
    }
  }

  // 若無句號則退而求其次找逗號斷開
  if (bestSplitIdx === -1) {
    for (let i = 20; i < chars.length - 16; i++) {
      if (chars[i] === '，' || chars[i] === '、') {
        const dist = Math.abs(i - mid);
        if (dist < bestDist) {
          bestDist = dist;
          bestSplitIdx = i + 1;
        }
      }
    }
  }

  if (bestSplitIdx === -1) {
    return [
      {
        align: primaryAlign,
        style: firstStyle,
        text: cleaned
      }
    ];
  }

  const part1 = chars.slice(0, bestSplitIdx).join('').trim();
  const part2 = chars.slice(bestSplitIdx).join('').trim();
  if (!part2) {
    return [{ align: primaryAlign, style: firstStyle, text: part1 }];
  }

  return [
    {
      align: primaryAlign,
      style: firstStyle,
      text: part1
    },
    {
      align: oppositeAlign(primaryAlign),
      style: 'second-beat',
      text: part2
    }
  ];
}

function buildMiniCardChipItem(drawnItem, idx, cardReading = null) {
  if (!drawnItem) return null;
  const orientText = drawnItem.isCrossed
    ? '橫置'
    : drawnItem.isReversed
      ? '逆位'
      : '正位';
  const zhName = cardReading?.cardZhName || drawnItem.deckCard?.zhName || '';
  const slotLabel = cardReading?.slotLabel || drawnItem.slot?.label || `第 ${idx + 1} 張`;
  const keyPoint =
    cardReading?.keyPoint ||
    drawnItem.slot?.hint ||
    '';

  return {
    slotIndex: idx,
    slotLabel,
    cardName: `${zhName}（${orientText}）`,
    imageUrl: drawnItem.deckCard?.imageUrl || `./assets/cards/${drawnItem.deckCard?.id || 'major_00_fool'}.jpg`,
    isReversed: Boolean(drawnItem.isReversed),
    isCrossed: Boolean(drawnItem.isCrossed),
    keyPoint
  };
}

/**
 * 將完整解牌資料編排為條漫結構：
 * - openingLine：底部睜眼時的第一句開場白
 * - panels：往上滑逐格浮現的分鏡陣列
 */
export function composeWebtoonStripData({
  readingResult = null,
  sections = [],
  drawnItems = [],
  isDailyDraw = false
} = {}) {
  const usedMoods = new Set();
  let lastMood = '';
  const panels = [];

  const pushPanel = ({ mood, fallbackPool, sectionTag, bubbles = [], cards = [], concerns = [], actions = [], isClosing = false }) => {
    const chosenMood = pickUniqueMood(mood, usedMoods, lastMood, fallbackPool);
    lastMood = chosenMood;
    const spec = WEBTOON_PANELS[chosenMood] || WEBTOON_PANELS.gentle_warm;
    panels.push({
      mood: chosenMood,
      sectionTag,
      frameClass: spec.frameClass,
      img: spec.img,
      imgPos: spec.imgPos,
      primaryAlign: spec.primaryAlign,
      bubbleVariant: spec.bubbleVariant,
      bubbles,
      cards,
      concerns,
      actions,
      isClosing
    });
    return chosenMood;
  };

  // 若為錯誤提示或尚未開通付費層級等純文字 sections 保底情況
  if (!readingResult || typeof readingResult.directAnswer !== 'string') {
    const fallbackOpening = '牌面訊息已經整理好了，往上滑動看看目前的提醒吧。';
    const fallbackMoodCycle = ['solemn_medium', 'look_cards_solemn', 'gentle_warm', 'lean_whisper'];
    (sections || []).forEach((sec, idx) => {
      const m = fallbackMoodCycle[idx % fallbackMoodCycle.length];
      const spec = WEBTOON_PANELS[m];
      pushPanel({
        mood: m,
        fallbackPool: fallbackMoodCycle,
        sectionTag: String(sec.title || '索拉雅的提醒').replace(/^✦\s*/, ''),
        bubbles: splitTextIntoBubbles(sec.body, spec.primaryAlign)
      });
    });
    return {
      openingLine: fallbackOpening,
      panels
    };
  }

  const moods = readingResult.panelMoods || {};
  const cardReadings = Array.isArray(readingResult.cardReadings) ? readingResult.cardReadings : [];
  const allMiniCards = drawnItems
    .map((item, idx) => buildMiniCardChipItem(item, idx, cardReadings[idx]))
    .filter(Boolean);

  // 開場睜眼第一句話
  const openingLine =
    normalizeEscapedNewlines(readingResult.openingLine || '').trim() ||
    (isDailyDraw
      ? '今天這張牌的提醒很清楚，先放輕鬆，讓我來慢慢說給你聽。'
      : '牌陣已經把脈絡攤開了。先深呼吸，讓我來慢慢說給你聽。');

  // 1) 第 1 格：核心解答（眼神堅定直視 / 單日溫暖定調）
  const directMoodDesired =
    moods.directAnswerMood ||
    (isDailyDraw ? inferMoodFromText(readingResult.directAnswer, 'firm_closeup') : 'firm_closeup');
  const p1Mood = pickUniqueMood(directMoodDesired, usedMoods, lastMood, [
    'firm_closeup',
    'solemn_medium',
    'gentle_warm'
  ]);
  lastMood = p1Mood;
  const p1Spec = WEBTOON_PANELS[p1Mood];
  panels.push({
    mood: p1Mood,
    sectionTag: isDailyDraw ? '今日核心解答' : '核心解答',
    frameClass: p1Spec.frameClass,
    img: p1Spec.img,
    imgPos: p1Spec.imgPos,
    bubbles: splitTextIntoBubbles(
      readingResult.directAnswer,
      p1Spec.primaryAlign,
      p1Mood === 'firm_closeup' ? 'style-firm' : ''
    ),
    cards: [],
    concerns: [],
    actions: []
  });

  // 2) 拆解 spreadMessage 段落（現況脈絡 vs 核心卡點）
  const spreadParas = normalizeEscapedNewlines(readingResult.spreadMessage || '')
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  // 分配牌卡小晶片至現況格、卡點格與走向格，避免單格塞滿過多張牌
  let cardsForSituation = [];
  let cardsForTension = [];
  let cardsForExtraInsert = [];
  let cardsForFuture = [];

  if (allMiniCards.length === 1) {
    cardsForSituation = [allMiniCards[0]];
  } else if (allMiniCards.length <= 4) {
    const splitAt = Math.ceil((allMiniCards.length - 1) / 2);
    cardsForSituation = allMiniCards.slice(0, splitAt);
    cardsForTension = allMiniCards.slice(splitAt, allMiniCards.length - 1);
    cardsForFuture = [allMiniCards[allMiniCards.length - 1]];
  } else {
    // 5～10 張中大型牌陣：均勻分流至三個看牌節點與未來格
    const c1 = Math.ceil(allMiniCards.length * 0.34);
    const c2 = Math.ceil(allMiniCards.length * 0.68);
    cardsForSituation = allMiniCards.slice(0, c1);
    cardsForTension = allMiniCards.slice(c1, c2);
    cardsForExtraInsert = allMiniCards.slice(c2, allMiniCards.length - 1);
    cardsForFuture = [allMiniCards[allMiniCards.length - 1]];
  }

  if (spreadParas.length > 0) {
    const sitMood = pickUniqueMood(
      moods.situationMood || 'look_cards_solemn',
      usedMoods,
      lastMood,
      ['look_cards_solemn', 'hand_touch_card', 'empathetic_sigh']
    );
    lastMood = sitMood;
    const sitSpec = WEBTOON_PANELS[sitMood];
    panels.push({
      mood: sitMood,
      sectionTag: isDailyDraw ? '牌面要素訊息' : '牌陣揭露的現況',
      frameClass: sitSpec.frameClass,
      img: sitSpec.img,
      imgPos: sitSpec.imgPos,
      bubbles: splitTextIntoBubbles(spreadParas[0], sitSpec.primaryAlign),
      cards: cardsForSituation,
      concerns: [],
      actions: []
    });
  }

  // 3) 若有第二段現況矛盾（非單張短篇），先插入一格「沉默留白／拈牌過場」營造條漫呼吸停頓，再接核心卡點格
  if (spreadParas.length > 1) {
    const whisperLine =
      normalizeEscapedNewlines(readingResult.transitionWhisper || '').trim() ||
      ( !isDailyDraw && allMiniCards.length >= 3
        ? '……接著往下看，牌陣在這裡點出了整件事最關鍵的卡點。'
        : '' );

    if (whisperLine) {
      pushPanel({
        mood: 'silent_pause',
        fallbackPool: ['silent_pause', 'hand_touch_card'],
        sectionTag: '牌面轉折',
        bubbles: [
          {
            align: '',
            style: 'style-whisper',
            text: whisperLine
          }
        ]
      });
    }

    const restSpreadText = spreadParas.slice(1).join(' ');
    const inferredTension = inferMoodFromText(restSpreadText, 'hesitant_side');
    const tenMood = pickUniqueMood(
      moods.tensionMood || inferredTension,
      usedMoods,
      lastMood,
      ['hesitant_side', 'reserved_over_shoulder', 'solemn_medium', 'empathetic_sigh']
    );
    lastMood = tenMood;
    const tenSpec = WEBTOON_PANELS[tenMood];
    panels.push({
      mood: tenMood,
      sectionTag: '關鍵課題與卡點',
      frameClass: tenSpec.frameClass,
      img: tenSpec.img,
      imgPos: tenSpec.imgPos,
      bubbles: splitTextIntoBubbles(restSpreadText, tenSpec.primaryAlign),
      cards: cardsForTension,
      concerns: [],
      actions: []
    });
  } else if (cardsForTension.length > 0) {
    // 單段現況但有多張牌時，將剩餘現況牌併入前一格
    if (panels.length > 0) {
      panels[panels.length - 1].cards = [...panels[panels.length - 1].cards, ...cardsForTension];
    }
  }

  // 4) 若為 5～10 張大型牌陣且仍有中間關鍵牌位，插入「手部拈牌特寫 (P10)」展示這些牌位的重點訊息
  if (cardsForExtraInsert.length > 0) {
    const summaryLine = cardsForExtraInsert
      .slice(0, 2)
      .map((c) => `「${c.slotLabel}」的${c.cardName.replace(/（.*）/, '')}提醒著：${c.keyPoint}`)
      .join('；');
    const handMood = pickUniqueMood('hand_touch_card', usedMoods, lastMood, [
      'hand_touch_card',
      'look_cards_solemn'
    ]);
    lastMood = handMood;
    const handSpec = WEBTOON_PANELS[handMood];
    panels.push({
      mood: handMood,
      sectionTag: '深層牌位對照',
      frameClass: handSpec.frameClass,
      img: handSpec.img,
      imgPos: handSpec.imgPos,
      bubbles: summaryLine ? splitTextIntoBubbles(summaryLine, handSpec.primaryAlign) : [],
      cards: cardsForExtraInsert,
      concerns: [],
      actions: []
    });
  }

  // 5) 重點疑問直答（非單日占卜且有具體疑問時獨立成一格清晰問答分鏡）
  const validConcerns = Array.isArray(readingResult.concernAnswers)
    ? readingResult.concernAnswers.filter((c) => c && c.concern && c.answer)
    : [];
  if (!isDailyDraw && validConcerns.length > 0) {
    const concernTextSample = validConcerns.map((c) => c.answer).join(' ');
    const cMood = pickUniqueMood(
      inferMoodFromText(concernTextSample, 'reserved_over_shoulder'),
      usedMoods,
      lastMood,
      ['reserved_over_shoulder', 'solemn_medium', 'empathetic_sigh', 'hand_touch_card']
    );
    lastMood = cMood;
    const cSpec = WEBTOON_PANELS[cMood];
    panels.push({
      mood: cMood,
      sectionTag: '重點疑問直答',
      frameClass: cSpec.frameClass,
      img: cSpec.img,
      imgPos: cSpec.imgPos,
      bubbles: [],
      cards: [],
      concerns: validConcerns,
      actions: []
    });
  }

  // 6) 接下來的發展走向（靈光轉機回眸 P11 / 溫柔微笑 P12 / 審慎保留 P07）
  if (readingResult.futureDirection) {
    const futInferred = inferMoodFromText(readingResult.futureDirection, 'insight_spark');
    const futMood = pickUniqueMood(
      moods.futureMood || futInferred,
      usedMoods,
      lastMood,
      ['insight_spark', 'gentle_warm', 'reserved_over_shoulder']
    );
    lastMood = futMood;
    const futSpec = WEBTOON_PANELS[futMood];
    panels.push({
      mood: futMood,
      sectionTag: isDailyDraw ? '接下來的走向' : '接下來的發展走向',
      frameClass: futSpec.frameClass,
      img: futSpec.img,
      imgPos: futSpec.imgPos,
      bubbles: splitTextIntoBubbles(readingResult.futureDirection, futSpec.primaryAlign),
      cards: cardsForFuture,
      concerns: [],
      actions: []
    });
  }

  // 7) 給你的具體建議（微傾真誠叮嚀 P13 / 溫柔微笑 P12 ＋ 鑲金建議框）
  const validActions = Array.isArray(readingResult.actionSteps)
    ? readingResult.actionSteps.filter((a) => a && a.title && a.detail)
    : [];
  if (validActions.length > 0) {
    const advMood = pickUniqueMood(
      moods.adviceMood || 'lean_whisper',
      usedMoods,
      lastMood,
      ['lean_whisper', 'gentle_warm']
    );
    lastMood = advMood;
    const advSpec = WEBTOON_PANELS[advMood];
    panels.push({
      mood: advMood,
      sectionTag: isDailyDraw ? '今日溫和提醒' : '給你的具體建議',
      frameClass: advSpec.frameClass,
      img: advSpec.img,
      imgPos: advSpec.imgPos,
      bubbles: [
        {
          align: advSpec.primaryAlign,
          style: '',
          text: isDailyDraw
            ? '最後把這份提醒收進心裡，今天照著這個步調走就會很踏實：'
            : '最後，順著整組牌指出的方向，這幾步做法現在最能幫到你：'
        }
      ],
      cards: [],
      concerns: [],
      actions: validActions
    });
  }

  // 8) 收尾格：星光帳篷全景溫和收束 (P14)，自然銜接下方追問與複製／明細功能
  pushPanel({
    mood: 'closing_peace',
    fallbackPool: ['closing_peace', 'gentle_warm'],
    sectionTag: '星光牌陣總結',
    bubbles: [
      {
        align: 'align-left',
        style: '',
        text: '牌面的核心訊息都為你攤開了。如果心裡還有想確認的細節，可以直接在下方追問我，或點開「詳細結果」保存完整解說。'
      }
    ],
    isClosing: true
  });

  return {
    openingLine,
    panels
  };
}

/**
 * 將延伸追問（Follow-up）轉換為往下長出的新條漫分鏡（若回答較長自動拆成 2 格不同鏡位）
 */
export function composeFollowUpWebtoonPanels({
  question,
  answer,
  mood = null,
  followUpIndex = 1,
  lastUsedMood = 'closing_peace',
  drawnItems = []
} = {}) {
  const used = new Set([lastUsedMood]);
  const normalizedAnswer = normalizeEscapedNewlines(answer);
  const paras = normalizedAnswer
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  // 若回答中點名了某張抽出的牌，自動附帶該張小牌卡晶片方便對照
  const matchedCards = [];
  const fullAns = normalizedAnswer;
  drawnItems.forEach((item, idx) => {
    const zh = item?.deckCard?.zhName;
    if (zh && fullAns.includes(zh) && matchedCards.length < 2) {
      matchedCards.push(buildMiniCardChipItem(item, idx));
    }
  });

  const baseMood =
    (mood && WEBTOON_PANELS[mood] && mood !== 'closing_peace' ? mood : null) ||
    inferMoodFromText(fullAns, followUpIndex % 2 === 1 ? 'look_cards_solemn' : 'gentle_warm');

  const firstMood = pickUniqueMood(baseMood, used, lastUsedMood, [
    'look_cards_solemn',
    'firm_closeup',
    'gentle_warm',
    'reserved_over_shoulder',
    'lean_whisper',
    'insight_spark'
  ]);
  const firstSpec = WEBTOON_PANELS[firstMood];

  if (paras.length <= 1) {
    return [
      {
        isFollowUp: true,
        followUpQuestion: question,
        followUpIndex,
        mood: firstMood,
        sectionTag: `延伸追問 ${followUpIndex}`,
        frameClass: firstSpec.frameClass,
        img: firstSpec.img,
        imgPos: firstSpec.imgPos,
        bubbles: splitTextIntoBubbles(fullAns, firstSpec.primaryAlign),
        cards: matchedCards,
        concerns: [],
        actions: []
      }
    ];
  }

  // 兩段式追問回答：拆成兩格不同鏡位條漫，閱讀節奏更生動
  const secondDesired = inferMoodFromText(paras.slice(1).join(' '), 'lean_whisper');
  const secondMood = pickUniqueMood(secondDesired, used, firstMood, [
    'lean_whisper',
    'gentle_warm',
    'insight_spark',
    'solemn_medium'
  ]);
  const secondSpec = WEBTOON_PANELS[secondMood];

  return [
    {
      isFollowUp: true,
      followUpQuestion: question,
      followUpIndex,
      mood: firstMood,
      sectionTag: `延伸追問 ${followUpIndex}`,
      frameClass: firstSpec.frameClass,
      img: firstSpec.img,
      imgPos: firstSpec.imgPos,
      bubbles: splitTextIntoBubbles(paras[0], firstSpec.primaryAlign),
      cards: matchedCards,
      concerns: [],
      actions: []
    },
    {
      isFollowUp: true,
      followUpQuestion: null,
      followUpIndex,
      mood: secondMood,
      sectionTag: `追問指引`,
      frameClass: secondSpec.frameClass,
      img: secondSpec.img,
      imgPos: secondSpec.imgPos,
      bubbles: splitTextIntoBubbles(paras.slice(1).join(' '), secondSpec.primaryAlign),
      cards: [],
      concerns: [],
      actions: []
    }
  ];
}
