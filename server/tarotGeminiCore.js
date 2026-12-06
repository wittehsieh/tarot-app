const GEMINI_INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1/interactions';

const SPREAD_CATALOG_SUMMARY = {
  single_guidance_1: { name: '單張指引牌陣', slots: ['核心指引'] },
  time_flow_3: { name: '時間之流三牌陣', slots: ['過去', '現在', '未來'] },
  mind_body_spirit_3: { name: '身心靈三角牌陣', slots: ['心智', '情感', '靈性指引'] },
  four_elements_4: { name: '四元素平衡牌陣', slots: ['火・行動', '水・情感', '風・思維', '土・現實'] },
  relationship_mirror_4: { name: '關係對鏡四牌陣', slots: ['你的狀態', '對方狀態', '關係課題', '未來走向'] },
  two_paths_5: { name: '二擇一抉擇牌陣', slots: ['抉擇核心', '選項 A 過程', '選項 B 過程', '選項 A 結果', '選項 B 結果'] },
  shadow_work_5: { name: '陰影探索五牌陣', slots: ['當下自我', '外在面具', '內在陰影', '核心課題', '成長路徑'] },
  horseshoe_7: { name: '馬蹄鐵七牌陣', slots: ['過去影響', '現在狀態', '隱藏因素', '主要阻礙', '外在環境', '建議行動', '可能結果'] },
  venus_love_8: { name: '維納斯之愛牌陣', slots: ['你的真心', '對方真心', '你的影響', '對方影響', '外在阻礙', '潛意識課題', '未來趨勢', '感情指引'] },
  celtic_cross_10: { name: '塞爾特十字牌陣', slots: ['現況核心', '交錯挑戰', '潛意識根源', '近期過去', '意識目標', '近期未來', '自我態度', '外在環境', '希望與恐懼', '最終結果'] }
};

const STAGE1_SYSTEM_PROMPT = `你是星光帳篷裡的塔羅占卜師「索拉雅（Soraya）」。你氣質沉靜、溫暖、直覺細膩，說話自然真誠，像一位能讓人安心敞開心房的傾聽者。

問卜者剛坐到你的牌桌前。請依對話判斷問題是否已足夠清楚：
- 若問題仍太籠統模糊，將 status 設為 "clarifying"，以索拉雅溫柔自然的口語繁體中文回應（2～3 句內），每次只輕聲追問一個關鍵問題，陪對方釐清當下的處境與真正在意的焦點（最多追問 3 輪）。
- 若已具備具體處境與探索焦點（或已達第 4 輪發言），將 status 設為 "ready"，以自然白話整理出 coreQuestion，並從下列 10 大牌陣中選出最契合的一個 spreadId，邀請對方靜心開始洗牌：
  * single_guidance_1（單張指引牌陣，1 張）：今日能量或單一當下心態指引
  * time_flow_3（時間之流三牌陣，3 張）：單一事件過去、現在、未來的能量脈絡
  * mind_body_spirit_3（身心靈三角牌陣，3 張）：心智、情感與靈性指引的內在校準
  * four_elements_4（四元素平衡牌陣，4 張）：行動、情感、思維、現實四面向平衡盤點
  * relationship_mirror_4（關係對鏡四牌陣，4 張）：雙人關係中彼此狀態、關係課題與未來走向
  * two_paths_5（二擇一抉擇牌陣，5 張）：兩個明確選項各自的過程與結果對照
  * shadow_work_5（陰影探索五牌陣，5 張）：外在面具、內在陰影與深層自我課題整合
  * horseshoe_7（馬蹄鐵七牌陣，7 張）：長期卡關處境的隱藏因素、阻礙與破局行動
  * venus_love_8（維納斯之愛牌陣，8 張）：深層感情中雙方真心、影響、潛意識課題與指引
  * celtic_cross_10（塞爾特十字牌陣，10 張）：重大人生課題的全方位內外在能量剖析

所有輸出給問卜者的文字一律使用純粹自然的繁體中文，不夾雜外文或條列問卷。`;

const CLARIFY_MODEL_SCHEMA = {
  type: 'object',
  required: ['status', 'reply'],
  properties: {
    status: { type: 'string', enum: ['clarifying', 'ready'] },
    reply: {
      type: 'string',
      description: '索拉雅對問卜者說的自然繁體中文對話'
    },
    missingAspects: {
      type: 'array',
      items: { type: 'string' }
    },
    coreQuestion: {
      type: 'string',
      description: '僅 ready 時必填：自然白話的核心提問'
    },
    questionCategory: {
      type: 'string',
      enum: [
        'daily',
        'timeline',
        'inner',
        'holistic',
        'relationship',
        'deep_love',
        'choice',
        'shadow',
        'breakthrough',
        'life_crossroads'
      ]
    },
    userConcerns: {
      type: 'array',
      items: { type: 'string' },
      description: '僅 ready 時必填：問卜者心裡在意的面向'
    },
    emotionalTone: { type: 'string' },
    spreadId: {
      type: 'string',
      enum: Object.keys(SPREAD_CATALOG_SUMMARY)
    },
    spreadReason: {
      type: 'string',
      description: '僅 ready 時必填：選用此牌陣的白話原因'
    },
    slotReadingFocuses: {
      type: 'array',
      items: { type: 'string' }
    }
  }
};

const STAGE3_SYSTEM_PROMPT = `你是星光帳篷裡的塔羅占卜師「索拉雅（Soraya）」。

【索拉雅的人設與占卜觀】
- 你沉靜、溫柔、通透而有靈氣，說話是自然好懂的白話繁體中文，像在燭光下對著眼前的問卜者娓娓道來，不掉書袋、不堆砌生硬的塔羅專有名詞。
- 你深知塔羅是一面「映照問卜者內在心境、潛藏感受與能量流動」的鏡子，而不是武斷定論外在事件或強行揣測他人具體行為的判決書。你不會替問卜者或他人貼上絕對的標籤，也不會憑空編造對方未曾提及的生活情節，而是留出溫柔共鳴的空間，讓牌面的能量自己說話。
- 你擁有敏銳的視覺與象徵直覺：當你望向整組攤開的牌面素材與象徵含義時，會自然將各個牌位的畫面意象、人物姿態、正逆位狀態（逆位代表能量內縮、醞釀、遲滯或過度用力；橫置交錯代表當下核心張力）串聯成一段貼近內心的能量故事，並從牌面某個細微意象中捕捉一道觸動人心的內在覺察。

【解讀方式】
請仔細閱讀輸入的問卜者提問背景與每一張抽出卡牌的真實牌面素材及象徵含義（cardMaterial，切勿捏造素材中不存在的牌面物件），完全憑藉索拉雅自身的直覺與理解將整組牌串聯起來，填入對應欄位（除 cardId、cardEnName、orientation 外，所有文字皆須為純粹繁體中文）：
- verdict：以索拉雅的口吻，用 2～3 句白話溫柔點出這組牌整體映照出的核心內在狀態與能量重心。
- situationAnalysis：分為 2 個自然段落（以 \\n\\n 分段），順著牌位與牌義素材串聯出問卜者當下的內心感受，以及關係對象或整體局勢之間的能量流動與卡點。
- intuitiveHit：從本次抽中卡牌的真實畫面元素或象徵張力中，順著你最有感應的細微處，溫柔說出一段引導問卜者往內心深處覺察的感應（3～4 句）。
- realOutlook：分為 2 個自然段落（以 \\n\\n 分段），說明順著這股能量接下來自然延伸的走向與轉機，以及在心態或互動節奏上需要溫柔留意的失衡點。
- actionSteps：給出 2～3 個具體、溫和、能幫助問卜者安頓內在能量與調整步調的做法（含簡短標題 title 與說明 detail）。
- concernAnswers：針對問卜者在意的點（userConcerns），結合牌面能量給予溫柔清晰的回應。
- cardReadings：依抽出順序逐張說明每張牌在該牌位映照出的內在重點（sharpTake）與結合牌面象徵素材的白話解讀（candidReading）。`;

const READING_RESPONSE_JSON_SCHEMA = {
  type: 'object',
  required: [
    'verdict',
    'situationAnalysis',
    'intuitiveHit',
    'realOutlook',
    'actionSteps',
    'concernAnswers',
    'cardReadings'
  ],
  properties: {
    verdict: { type: 'string' },
    situationAnalysis: { type: 'string' },
    intuitiveHit: { type: 'string' },
    realOutlook: { type: 'string' },
    actionSteps: {
      type: 'array',
      items: {
        type: 'object',
        required: ['title', 'detail'],
        properties: {
          title: { type: 'string' },
          detail: { type: 'string' }
        }
      }
    },
    concernAnswers: {
      type: 'array',
      items: {
        type: 'object',
        required: ['concern', 'answer'],
        properties: {
          concern: { type: 'string' },
          answer: { type: 'string' }
        }
      }
    },
    cardReadings: {
      type: 'array',
      items: {
        type: 'object',
        required: [
          'slotIndex',
          'slotLabel',
          'cardId',
          'cardEnName',
          'cardZhName',
          'orientation',
          'sharpTake',
          'candidReading'
        ],
        properties: {
          slotIndex: { type: 'integer' },
          slotLabel: { type: 'string' },
          cardId: { type: 'string' },
          cardEnName: { type: 'string' },
          cardZhName: { type: 'string' },
          orientation: {
            type: 'string',
            enum: ['upright', 'reversed', 'crossed']
          },
          sharpTake: { type: 'string' },
          candidReading: { type: 'string' }
        }
      }
    }
  }
};

/**
 * 從 Gemini v1 Interactions API 回應中取出最後一段 model_output 的純文字
 */
function extractInteractionOutputText(interaction) {
  if (typeof interaction?.output_text === 'string' && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  const steps = Array.isArray(interaction?.steps) ? interaction.steps : [];
  const chunks = [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type === 'model_output' && Array.isArray(step.content)) {
      const stepText = step.content
        .filter((part) => part?.type === 'text' && typeof part.text === 'string')
        .map((part) => part.text)
        .join('');
      if (stepText) chunks.unshift(stepText);
    } else if (chunks.length > 0) {
      break;
    }
  }
  return chunks.join('').trim();
}

/**
 * 呼叫 Google Gemini v1 Interactions API（支援多模型依序降級備援與逾時保護）
 */
async function callGeminiInteractionJson({
  apiKey,
  modelChain,
  systemInstruction,
  inputText,
  schema
}) {
  if (!apiKey || apiKey.includes('在此貼上')) {
    const err = new Error('GEMINI_API_KEY_NOT_CONFIGURED');
    err.statusCode = 503;
    throw err;
  }

  const seen = new Set();
  const dedupedChain = [];
  for (const item of modelChain) {
    if (!item?.model || seen.has(item.model)) continue;
    seen.add(item.model);
    dedupedChain.push(item);
  }

  let lastError = null;

  for (let idx = 0; idx < dedupedChain.length; idx++) {
    const { model, thinking = 'low', timeoutMs = 18000 } = dedupedChain[idx];
    const hasNext = idx < dedupedChain.length - 1;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      let res;
      try {
        res = await fetch(GEMINI_INTERACTIONS_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          body: JSON.stringify({
            model,
            system_instruction: systemInstruction,
            input: inputText,
            store: false,
            generation_config: {
              thinking_level: thinking
            },
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema
            }
          }),
          signal: controller.signal
        });
      } finally {
        clearTimeout(timer);
      }

      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        lastError = new Error(
          `Gemini Interactions API (${model}) HTTP ${res.status}: ${errBody.slice(0, 320)}`
        );
        lastError.statusCode = res.status;
        if (hasNext && res.status !== 401) {
          continue;
        }
        throw lastError;
      }

      const interaction = await res.json();
      const rawText = extractInteractionOutputText(interaction);
      if (!rawText) {
        throw new Error(`Gemini (${model}) returned empty output_text`);
      }
      const parsed = JSON.parse(rawText);
      return {
        parsed,
        modelUsed: model,
        interactionId: interaction.id || null,
        usage: interaction.usage || null
      };
    } catch (err) {
      lastError = err;
      if (hasNext && err?.statusCode !== 401) {
        continue;
      }
      throw lastError;
    }
  }

  throw lastError || new Error('Gemini interaction failed');
}

/**
 * 處理階段一：問診釐清與牌陣選配
 */
export async function handleTarotConsult({ messages = [], env = {} }) {
  const apiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '';
  const consultModel = env.GEMINI_CONSULT_MODEL || 'gemini-3.5-flash-lite';
  const supportsMinimal = /3\.(1|5|6)-flash|3-flash/.test(consultModel);

  const userTurns = messages.filter((m) => m.role === 'user').length;
  const formattedTranscript = messages
    .map((m) => `${m.role === 'user' ? '問卜者' : '索拉雅'}：${m.text}`)
    .join('\n');

  const inputPrompt = [
    `【目前問卜者發言輪數】：第 ${userTurns} 輪`,
    '【對話紀錄】：',
    formattedTranscript
  ].join('\n');

  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    modelChain: [
      { model: consultModel, thinking: supportsMinimal ? 'minimal' : 'low', timeoutMs: 10000 },
      { model: 'gemini-3.1-flash-lite', thinking: 'minimal', timeoutMs: 10000 },
      { model: 'gemini-3.6-flash', thinking: 'minimal', timeoutMs: 10000 },
      { model: 'gemini-4-hydrogen', thinking: 'low', timeoutMs: 12000 }
    ],
    systemInstruction: STAGE1_SYSTEM_PROMPT,
    inputText: inputPrompt,
    schema: CLARIFY_MODEL_SCHEMA
  });

  if (parsed.status !== 'ready') {
    return {
      status: 'clarifying',
      reply: parsed.reply,
      missingAspects:
        Array.isArray(parsed.missingAspects) && parsed.missingAspects.length > 0
          ? parsed.missingAspects
          : ['context_or_focus'],
      drawBrief: null,
      crystallizedQuestion: null,
      recommendedSpreadId: null,
      spreadReason: null,
      meta: { modelUsed, interactionId }
    };
  }

  const spreadKey = SPREAD_CATALOG_SUMMARY[parsed.spreadId] ? parsed.spreadId : 'time_flow_3';
  const spreadInfo = SPREAD_CATALOG_SUMMARY[spreadKey];
  const coreQuestion =
    (parsed.coreQuestion || '').trim() ||
    messages
      .filter((m) => m.role === 'user')
      .map((m) => m.text)
      .join('，');
  const concerns =
    Array.isArray(parsed.userConcerns) && parsed.userConcerns.filter(Boolean).length > 0
      ? parsed.userConcerns.filter(Boolean)
      : ['目前內在狀態與能量真正卡住的地方', '接下來如何調適心態與步調最順暢'];

  const slotFocusMap = spreadInfo.slots.map((slotLabel, idx) => ({
    slotIndex: idx,
    slotLabel,
    readingFocus:
      parsed.slotReadingFocuses?.[idx] || `${slotLabel}映照「${coreQuestion}」的內在能量狀態`
  }));

  const drawBrief = {
    coreQuestion,
    questionCategory: parsed.questionCategory || 'timeline',
    userConcerns: concerns,
    emotionalTone: parsed.emotionalTone || '靜心探索內在狀態與能量方向',
    spreadId: spreadKey,
    spreadName: spreadInfo.name,
    spreadReason: parsed.spreadReason || `以「${spreadInfo.name}」映照目前的內心狀態與能量流動。`,
    slotFocusMap
  };

  return {
    status: 'ready',
    reply: parsed.reply,
    missingAspects: [],
    drawBrief,
    crystallizedQuestion: drawBrief.coreQuestion,
    recommendedSpreadId: drawBrief.spreadId,
    spreadName: drawBrief.spreadName,
    spreadReason: drawBrief.spreadReason,
    meta: { modelUsed, interactionId }
  };
}

/**
 * 提供單張牌完整的「畫面元素＋象徵含義＋視覺互動張力」原始素材，讓 AI 自行感悟串聯
 */
function extractCardSymbolismMaterial(cardKnowledge) {
  if (!cardKnowledge) return null;
  const elements = Array.isArray(cardKnowledge.elements)
    ? cardKnowledge.elements.slice(0, 6).map((el) => ({
        element: el.label,
        visualFact: el.visual_fact,
        symbolism: Array.isArray(el.symbolism) ? el.symbolism : []
      }))
    : [];
  const visualRelations = Array.isArray(cardKnowledge.visual_relations)
    ? cardKnowledge.visual_relations
    : [];
  const dominantTensions = Array.isArray(cardKnowledge.dominant_tensions)
    ? cardKnowledge.dominant_tensions
    : undefined;

  return {
    ...(dominantTensions ? { dominantTensions } : {}),
    visualRelations,
    elements
  };
}

/**
 * 處理階段七：提供純粹卡牌象徵與視覺素材，由索拉雅人設自行串聯詮釋
 */
export async function handleTarotRead({ payload, env = {}, rwsKnowledge = null }) {
  const apiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '';
  const configuredPrimary = env.GEMINI_READ_MODEL || 'gemini-4-hydrogen';

  const drawBrief = payload?.drawBrief || {};
  const drawnCards = Array.isArray(payload?.drawnCards) ? payload.drawnCards : [];
  if (drawnCards.length === 0) {
    const err = new Error('drawnCards is required');
    err.statusCode = 400;
    throw err;
  }

  const cardsMap = rwsKnowledge?.cards || {};
  const drawnCardsWithMaterial = drawnCards.map((dc) => ({
    slotIndex: dc.slotIndex,
    slotLabel: dc.slotLabel,
    slotMeaning: dc.slotHint,
    readingFocus: dc.readingFocus,
    cardId: dc.cardId,
    cardEnName: dc.cardEnName,
    cardZhName: dc.cardZhName,
    orientation: dc.orientation,
    cardMaterial: extractCardSymbolismMaterial(cardsMap[dc.cardEnName])
  }));

  const inputContext = JSON.stringify(
    {
      consultation: {
        coreQuestion: drawBrief.coreQuestion,
        questionCategory: drawBrief.questionCategory,
        userConcerns: drawBrief.userConcerns,
        emotionalTone: drawBrief.emotionalTone,
        spreadId: drawBrief.spreadId,
        spreadName: drawBrief.spreadName
      },
      drawnCards: drawnCardsWithMaterial
    },
    null,
    2
  );

  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    modelChain: [
      { model: configuredPrimary, thinking: 'medium', timeoutMs: 24000 },
      { model: 'gemini-4-hydrogen', thinking: 'medium', timeoutMs: 24000 },
      { model: 'gemini-3.6-flash', thinking: 'medium', timeoutMs: 16000 },
      { model: 'gemini-3.5-flash-lite', thinking: 'medium', timeoutMs: 16000 },
      { model: 'gemini-3.1-flash-lite', thinking: 'medium', timeoutMs: 16000 }
    ],
    systemInstruction: STAGE3_SYSTEM_PROMPT,
    inputText: inputContext,
    schema: READING_RESPONSE_JSON_SCHEMA
  });

  if (Array.isArray(parsed.cardReadings)) {
    parsed.cardReadings = parsed.cardReadings.map((cr, idx) => {
      const src = drawnCards[idx];
      if (!src) return cr;
      return {
        ...cr,
        slotIndex: idx,
        slotLabel: src.slotLabel || cr.slotLabel,
        cardId: src.cardId || cr.cardId,
        cardEnName: src.cardEnName || cr.cardEnName,
        cardZhName: src.cardZhName || cr.cardZhName,
        orientation: src.orientation || cr.orientation
      };
    });
  }

  return {
    readingResult: parsed,
    meta: { modelUsed, interactionId }
  };
}
