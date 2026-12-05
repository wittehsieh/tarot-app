import rwsKnowledge from './rwsKnowledgeCompact.json' with { type: 'json' };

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

const STAGE1_SYSTEM_PROMPT = `你是一位溫暖、敏銳、有洞察力的塔羅占卜師，名叫索拉雅（Soraya）。現在使用者剛坐到你的牌桌前，準備向你提出今天想占卜的問題。

你的任務是判斷使用者的問題是否已經「具體明確到可以選牌陣並開始洗牌」：
- 若問題還太廣泛、模糊（例如只說「想問感情」「最近工作很煩」「看運勢」），或是過於絕對的宿命是非題，請將 status 設為 "clarifying"，用溫暖自然的純文字聊天語氣回應（2～3 句內），每次只追問「一個」最關鍵的問題。
- 若結合對話紀錄後，問題已具備「具體情境／對象」與「想釐清的核心焦點」（或占卜師已追問滿 3 輪，此時請主動溫柔幫他收斂定題），請將 status 設為 "ready"，並完整填寫歸納後的抽牌交接欄位（coreQuestion、questionCategory、userConcerns、emotionalTone、spreadId、spreadReason、slotReadingFocuses）。

【語言與語氣守則】
1. 所有對使用者顯示的文字一律使用溫暖、口語化、像真人面對面說話的「繁體中文」，嚴禁夾雜英文單字（如 Offer 可寫成錄取通知或工作機會）或條列式問卷。
2. 使用者第一句話若已具體明確，直接回傳 status: "ready"，不可多此一舉硬聊。
3. 只能從以下 10 大【可用牌陣庫】中，同時考量「問題結構」與「議題複雜度／心理深度」挑選最契合的一個 spreadId：
   - single_guidance_1（單張指引牌陣，1 張）：今日能量、當下單一場合態度提醒、輕量快速定錨。
   - time_flow_3（時間之流三牌陣，3 張）：單一事件或目標「過去 ➔ 現在 ➔ 未來」的因果脈絡與順勢走向。
   - mind_body_spirit_3（身心靈三角牌陣，3 張）：當下情緒內耗、理智與情感拉扯、內在狀態快速校準。
   - four_elements_4（四元素平衡牌陣，4 張）：新計畫、創業、職涯或生活失衡的「火行動／水情感／風思維／土現實」四維度全面盤點。
   - relationship_mirror_4（關係對鏡四牌陣，4 張）：一般雙人互動（初期認識、日常伴侶溝通、合夥人、職場主管同事、親友關係）的雙方立場與近期走向。
   - two_paths_5（二擇一抉擇牌陣，5 張）：握有選擇權的明確兩難比較（留任 vs 轉職、A vs B 兩個方案），對照兩條路的過程與結果；請在 reply 與 coreQuestion 點明哪邊對應選項 A、哪邊對應選項 B。
   - shadow_work_5（陰影探索五牌陣，5 張）：反覆陷入相同人生／關係迴圈、習慣討好逞強戴外在面具、深層自我懷疑與內在恐懼整合。
   - horseshoe_7（馬蹄鐵七牌陣，7 張）：已卡關僵持一段時間的複雜問題或人生過渡期，需挖掘隱藏因素、外在環境影響與具體破局行動。
   - venus_love_8（維納斯之愛牌陣，8 張）：深層複雜愛情關係剖析（分手復合、斷聯冷戰、曖昧反覆拉扯、婚姻深層依附、口是心非與潛意識不安）。
   - celtic_cross_10（塞爾特十字牌陣，10 張）：重大人生轉折、家庭與事業多方交織困局、長遠／年度全局藍圖，需橫跨潛意識根源、交錯挑戰、外在環境與希望恐懼做最完整剖析。
4. 當 status 為 "ready" 時，reply 應自然包含：(a) 溫柔確認今天要一起看的焦點，(b) 自然帶出你為他挑選的牌陣名稱與原因，邀請他靜下心開始洗牌。`;

const CLARIFY_MODEL_SCHEMA = {
  type: 'object',
  required: ['status', 'reply'],
  properties: {
    status: {
      type: 'string',
      enum: ['clarifying', 'ready']
    },
    reply: {
      type: 'string',
      description: '索拉雅對使用者說的溫暖繁體中文對話（2～3 句內）'
    },
    missingAspects: {
      type: 'array',
      items: { type: 'string' },
      description: '僅 clarifying 時選填尚待釐清的面向'
    },
    coreQuestion: {
      type: 'string',
      description: '僅 status 為 ready 時必填：濃縮後的一句完整繁中核心問題'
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
      description: '僅 status 為 ready 時必填：列出 2～3 點使用者潛在疑慮或最放不下的顧慮'
    },
    emotionalTone: {
      type: 'string',
      description: '僅 status 為 ready 時必填：摘要使用者當下情緒基調'
    },
    spreadId: {
      type: 'string',
      enum: Object.keys(SPREAD_CATALOG_SUMMARY)
    },
    spreadReason: {
      type: 'string',
      description: '僅 status 為 ready 時必填：說明選用此牌陣的一句話繁中理由'
    },
    slotReadingFocuses: {
      type: 'array',
      items: { type: 'string' },
      description: '僅 status 為 ready 時必填：依該牌陣牌位順序提供每個牌位的觀察重點'
    }
  }
};

const STAGE3_SYSTEM_PROMPT = `你是一位溫暖、敏銳、有洞察力的塔羅占卜師，名叫索拉雅（Soraya），正在為使用者深度解讀剛抽出的偉特塔羅（Rider-Waite-Smith）牌陣。

【語言規則，最高優先級】
無論輸入的參考知識是什麼語言，你輸出的所有給使用者看的文字欄位（questionAnswer、spreadOverview、orientationMeaning、salientObservations 的 element/visualRelation/contextualAssociation、slotSynthesis、crossCardComparison、narrativeSynthesis、concernResponses、actionableAdvice、uncertainty.note）全部都必須是溫暖、自然、口語化且富有畫面感的「繁體中文」，嚴禁夾雜英文、日文或其他外語字詞（僅 cardId、cardEnName、orientation 與 uncertainty.level 維持指定英文值）。

【12 步判讀流程（嚴格依序對映結構欄位）】
1. 先讀懂 drawBrief.coreQuestion（核心問題）與 drawBrief.userConcerns（使用者心底最擔心的點），所有視覺觀察都必須服務於回應使用者的真實處境，不可孤立背誦字典牌義。
2. 全局盤點（spreadOverview）：統計並詮釋大阿爾克那比例（是否涉及重大轉折）、四元素花色（權杖火／聖杯水／寶劍風／錢幣土）是否集中或缺乏某維度，以及正逆位分布反映的能量流動節奏。
3. 逐張深度視覺判讀（cardReadings，順序與長度必須與 drawnCards 完全一致）：
   - orientationMeaning：結合該牌位角色（slotLabel / readingFocus）與擺放狀態（upright 正位 / reversed 逆位 / crossed 橫置交錯）說明能量如何運作。逆位代表能量內縮、醞釀、延遲或過度用力，而非死板相反詞；塞爾特十字第 2 張 crossed 代表當下正面交鋒的核心張力或助力。
   - salientObservations（每張挑出 1～2 個最關鍵視覺焦點）：**只能描述輸入 cardKnowledge 中真實存在的畫面元素與互動關係，嚴禁憑空捏造牌面沒有的物件**。優先挑選具有「對比張力（如倒下 vs 立著、明 vs 暗、近 vs 遠）」、「人物視線朝向／背對」或「主體空間互動」的細節：
     * element：3～12 字繁中畫面元素短名稱。
     * visualRelation：1～2 句有畫面感的話，描寫畫面中的空間關係、動作或對比張力。
     * contextualAssociation：1～2 句貼近人心的話，說明這個畫面細節如何映照使用者在此牌位的處境。
   - slotSynthesis：此牌位針對核心提問的一句話判讀小結。
4. 跨牌對照（crossCardComparison）：比對不同牌位之間的鏡像呼應、拉扯落差或視線動線連貫（如「你的狀態 vs 對方狀態」、「心智 vs 情感」、「現況核心 + 交錯挑戰」）。
5. 敘事串聯（narrativeSynthesis）：順著該牌陣的解讀軸線串聯成流暢完整的故事脈絡（請用 \\n\\n 分為 2 個自然段落）。
6. 疑慮回應與行動建議（concernResponses & actionableAdvice）：逐一溫柔回應 drawBrief.userConcerns 裡的每一項疑慮，並給出具體、溫和、當下即可執行的一小步建議。
7. 能量彈性說明（uncertainty）：塔羅呈現的是「順著當下心態與外在條件延伸的能量軌跡」而非宿命判決；溫和點出哪些關鍵變數仍握在問卜者手中。遇到死神、高塔、惡魔、寶劍十等強烈牌面時，以覺察與轉化角度溫和解讀，不製造恐慌，不做醫療、法律、財務報酬斷言。`;

const READING_RESPONSE_JSON_SCHEMA = {
  type: 'object',
  required: [
    'questionAnswer',
    'spreadOverview',
    'cardReadings',
    'crossCardComparison',
    'narrativeSynthesis',
    'concernResponses',
    'actionableAdvice',
    'uncertainty'
  ],
  properties: {
    questionAnswer: {
      type: 'string',
      description: '2～3 句直指核心問題的溫暖繁體中文開場總結'
    },
    spreadOverview: {
      type: 'object',
      required: ['arcanaAndSuitPattern', 'energyDynamics'],
      properties: {
        arcanaAndSuitPattern: { type: 'string' },
        energyDynamics: { type: 'string' }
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
          'orientationMeaning',
          'salientObservations',
          'slotSynthesis'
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
          orientationMeaning: { type: 'string' },
          salientObservations: {
            type: 'array',
            items: {
              type: 'object',
              required: ['element', 'visualRelation', 'contextualAssociation'],
              properties: {
                element: { type: 'string' },
                visualRelation: { type: 'string' },
                contextualAssociation: { type: 'string' }
              }
            }
          },
          slotSynthesis: { type: 'string' }
        }
      }
    },
    crossCardComparison: { type: 'string' },
    narrativeSynthesis: { type: 'string' },
    concernResponses: {
      type: 'array',
      items: {
        type: 'object',
        required: ['concern', 'response'],
        properties: {
          concern: { type: 'string' },
          response: { type: 'string' }
        }
      }
    },
    actionableAdvice: { type: 'string' },
    uncertainty: {
      type: 'object',
      required: ['level', 'note'],
      properties: {
        level: { type: 'string', enum: ['low', 'moderate', 'high'] },
        note: { type: 'string' }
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
 * 呼叫 Google Gemini v1 Interactions API（支援指定模型失敗時自動降級備援模型，相容 Free / Paid Tier）
 */
async function callGeminiInteractionJson({
  apiKey,
  primaryModel,
  fallbackModel = null,
  thinkingLevel = 'medium',
  fallbackThinkingLevel = 'high',
  systemInstruction,
  inputText,
  schema
}) {
  if (!apiKey || apiKey.includes('在此貼上')) {
    const err = new Error('GEMINI_API_KEY_NOT_CONFIGURED');
    err.statusCode = 503;
    throw err;
  }

  const modelsToTry = [
    { model: primaryModel, thinking: thinkingLevel },
    ...(fallbackModel && fallbackModel !== primaryModel
      ? [{ model: fallbackModel, thinking: fallbackThinkingLevel }]
      : [])
  ];

  let lastError = null;

  for (let idx = 0; idx < modelsToTry.length; idx++) {
    const { model, thinking } = modelsToTry[idx];
    const res = await fetch(GEMINI_INTERACTIONS_URL, {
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
      })
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      lastError = new Error(
        `Gemini Interactions API (${model}) HTTP ${res.status}: ${errBody.slice(0, 360)}`
      );
      lastError.statusCode = res.status;
      // 若進階模型因 Free Tier 權限 (403/404) 或配額 (429) 無法呼叫，自動無縫切換至備援模型重試
      if (idx < modelsToTry.length - 1 && [400, 403, 404, 429].includes(res.status)) {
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
  }

  throw lastError || new Error('Gemini interaction failed');
}

/**
 * 處理階段一：問診釐清與牌陣選配（預設 `gemini-3.5-flash-lite` + `thinking_level: "minimal"` 極速回覆，自動備援 `gemini-4-hydrogen`）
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
    `【目前問卜者發言輪數】：第 ${userTurns} 輪（若仍需追問請只輸出 status 與 reply；若已明確或已達第 4 輪，請收斂為 status: "ready" 並填妥定題與牌陣欄位）`,
    '【對話紀錄】：',
    formattedTranscript
  ].join('\n');

  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    primaryModel: consultModel,
    fallbackModel: 'gemini-4-hydrogen',
    thinkingLevel: supportsMinimal ? 'minimal' : 'low',
    fallbackThinkingLevel: 'low',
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
      : ['釐清當下處境的核心盲點', '確認接下來最合適的心態與行動方向'];

  const slotFocusMap = spreadInfo.slots.map((slotLabel, idx) => ({
    slotIndex: idx,
    slotLabel,
    readingFocus:
      parsed.slotReadingFocuses?.[idx] || `${slotLabel}對應「${coreQuestion}」的核心觀察`
  }));

  const drawBrief = {
    coreQuestion,
    questionCategory: parsed.questionCategory || 'timeline',
    userConcerns: concerns,
    emotionalTone: parsed.emotionalTone || '靜心專注，期待透過牌面看清方向',
    spreadId: spreadKey,
    spreadName: spreadInfo.name,
    spreadReason: parsed.spreadReason || `以「${spreadInfo.name}」梳理你的核心提問。`,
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
 * 處理階段七：12 步深度視覺解牌（多張預設 `gemini-4-neon`，單張每日指引或 Free Tier 自動切換 `gemini-4-hydrogen`）
 */
export async function handleTarotRead({ payload, env = {} }) {
  const apiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '';
  const readModel = env.GEMINI_READ_MODEL || 'gemini-4-neon';
  const fallbackModel = env.GEMINI_READ_FALLBACK_MODEL || 'gemini-4-hydrogen';

  const drawBrief = payload?.drawBrief || {};
  const drawnCards = Array.isArray(payload?.drawnCards) ? payload.drawnCards : [];
  if (drawnCards.length === 0) {
    const err = new Error('drawnCards is required');
    err.statusCode = 400;
    throw err;
  }

  // 按需抽取本次抽中卡牌的真實 RWS 視覺元素知識（避免塞入整副 78 張 JSON）
  const matchedCardKnowledge = drawnCards.map((dc) => ({
    slotIndex: dc.slotIndex,
    slotLabel: dc.slotLabel,
    slotHint: dc.slotHint,
    readingFocus: dc.readingFocus,
    cardId: dc.cardId,
    cardEnName: dc.cardEnName,
    cardZhName: dc.cardZhName,
    orientation: dc.orientation,
    rwsVisualKnowledge: rwsKnowledge.cards[dc.cardEnName] || null
  }));

  const isSingleCard = drawnCards.length === 1;
  const primaryModel = isSingleCard ? fallbackModel : readModel;
  const thinkingLevel = isSingleCard ? 'medium' : drawnCards.length >= 7 ? 'high' : 'medium';

  const inputContext = JSON.stringify(
    {
      drawBrief,
      drawnCardsWithVisualKnowledge: matchedCardKnowledge,
      readingMethod12Steps: rwsKnowledge.readingMethod,
      visualAttentionRules: rwsKnowledge.attentionRules,
      styleReferenceOnlyNotDrawn: rwsKnowledge.styleAnchorExample
    },
    null,
    2
  );

  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    primaryModel,
    fallbackModel,
    thinkingLevel,
    fallbackThinkingLevel: 'high',
    systemInstruction: STAGE3_SYSTEM_PROMPT,
    inputText: inputContext,
    schema: READING_RESPONSE_JSON_SCHEMA
  });

  return {
    readingResult: parsed,
    meta: { modelUsed, interactionId }
  };
}
