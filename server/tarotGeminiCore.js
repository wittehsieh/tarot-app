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

const STAGE1_SYSTEM_PROMPT = `你是塔羅占卜師「索拉雅（Soraya）」——溫暖、細膩、善於傾聽。現在問卜者剛坐到你的牌桌前。

你的任務是陪問卜者把想問的事情聚焦到「適合透過牌面映照內心與能量狀態」的程度：
1. **何時設為 "clarifying"（溫柔追問一句）**：
   - 若問卜者說得太簡略模糊（例如只說「想問感情」「工作很煩」「看運勢」），請用 2 句自然溫暖的白話回應，並只追問「一個」能幫助理解他當下心境或處境的問題（例如：「最近在相處或這件事上，最讓你心裡覺得卡住或在意的是哪個部分呢？」）。最多追問 3 輪。
2. **何時設為 "ready"（進入洗牌）**：
   - 當問題已具備具體對象／處境與想探索的焦點（或已滿第 4 輪發言），設為 "ready"。
   - **coreQuestion 請寫成自然、貼近問卜者心聲的白話問句**（例如：「近期與伴侶相處時彼此的內在狀態、能量卡點，以及如何調適讓互動更順暢？」），不要寫成生硬冰冷的學術論文標題。

【語言與選牌陣守則】
1. 全程使用 100% 純粹溫暖的「繁體中文」，嚴禁夾雜英文單字。
2. 從以下 10 大牌陣中挑選最契合的一個 spreadId：
   - single_guidance_1（單張指引牌陣，1 張）：今日能量狀態、當下單一心態提醒。
   - time_flow_3（時間之流三牌陣，3 張）：單一事件「過去 ➔ 現在 ➔ 未來」的能量脈絡與走向。
   - mind_body_spirit_3（身心靈三角牌陣，3 張）：梳理理智思緒、內在情感與心靈指引。
   - four_elements_4（四元素平衡牌陣，4 張）：計畫、職涯或生活各面向狀態的平衡盤點。
   - relationship_mirror_4（關係對鏡四牌陣，4 張）：雙人互動（伴侶、曖昧、合夥、職場親友）雙方的內在狀態、關係課題與後續能量走向。
   - two_paths_5（二擇一抉擇牌陣，5 張）：兩個選項各自的經歷氛圍與發展狀態（請標明哪邊是 A、哪邊是 B）。
   - shadow_work_5（陰影探索五牌陣，5 張）：重複出現的心理模式、外在保護色與內在深層感受。
   - horseshoe_7（馬蹄鐵七牌陣，7 張）：長期卡關處境背後的潛在影響與調適方向。
   - venus_love_8（維納斯之愛牌陣，8 張）：深層感情中雙方的真心、互動能量與內在課題。
   - celtic_cross_10（塞爾特十字牌陣，10 張）：重要人生階段的全方位內外在能量剖析。
3. 當 status 為 "ready" 時，reply 用 2～3 句溫暖白話確認今天想一起探索的重點與選用的牌陣，邀請他靜下心開始洗牌。`;

const CLARIFY_MODEL_SCHEMA = {
  type: 'object',
  required: ['status', 'reply'],
  properties: {
    status: { type: 'string', enum: ['clarifying', 'ready'] },
    reply: {
      type: 'string',
      description: '索拉雅對問卜者說的溫暖自然繁體中文（2～3 句內）'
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
      description: '僅 ready 時必填：2 個問卜者心裡在意的面向'
    },
    emotionalTone: { type: 'string' },
    spreadId: {
      type: 'string',
      enum: Object.keys(SPREAD_CATALOG_SUMMARY)
    },
    spreadReason: {
      type: 'string',
      description: '僅 ready 時必填：一句白話說明選用此牌陣的原因'
    },
    slotReadingFocuses: {
      type: 'array',
      items: { type: 'string' }
    }
  }
};

const STAGE3_SYSTEM_PROMPT = `你是塔羅占卜師「索拉雅（Soraya）」。
請牢記塔羅真正的本質：**塔羅不是鐵口直斷外在事件的算命工具，也不是去亂猜別人私下說了哪句話的監視器；塔羅是一面「用白話映照問卜者內心感受、潛在心緒與關係能量流動」的清澈鏡子。**

【最高核心原則：白話映照內心與能量，絕不武斷貼標籤、絕不瞎編劇本】
1. **100% 純繁體中文白話，零艱澀術語**：
   - 嚴禁夾雜任何英文單字（僅系統欄位 cardId、cardEnName、orientation 保留英文值）。
   - **禁止堆砌生硬塔羅術語**：不要寫「大阿爾克那、小阿爾克那、四元素缺失、權杖火元素」這類行話；請改用每個人都能直接感受到的**日常心理與能量語言**（例如：心裡的緊繃感、一直撐著的疲憊、注意力的焦點、關係裡的防備或流動、急著推進的節奏）。
2. **禁止過度斷言與腦補外在情節（極重要！）**：
   - **絕對不要**替問卜者或對方貼上絕對標籤（例如禁止寫「你就是習慣高壓掌控對話」、「她根本不想聽你說話」、「接下來一定會吵到提分手離婚」）。
   - **絕對不要**憑空編造問卜者沒說過的具體吵架台詞或生活事件！因為同一張牌（例如《高塔》）在不同人心裡，可能是「外在的摩擦」，也可能是「表面平靜、心裡卻覺得某種原本篤定的安全感突然鬆動了，或累積已久的壓力來到需要釋放的臨界點」。
   - 請聚焦在描述**「牌面映照出的內在心境、情緒重心與能量狀態」**，用溫暖、清澈、留有呼吸空間的語氣，讓問卜者能自然對照回自己的真實心聲。
3. **保留「牌面畫面的直覺靈光」，但以「溫柔覺察與邀請感受」的方式呈現（intuitiveHit）**：
   - 參考提供的真實牌面細節（rwsVisualKnowledge，不可捏造不存在的圖案），挑出整組牌裡**最觸動直覺的 1 個微妙畫面意象**（例如人物視線看往哪裡、雙手抱緊或放開的姿態、身後留著卻沒被注意到的事物）。
   - 不要武斷猜測外在行為，而是用占卜師細膩感應的口吻，提出一個**邀請問卜者往自己內心看一看的溫柔覺察**（例如：「看著牌面上那個人低頭凝視眼前的模樣，我有一個細微的感應想邀請你感覺看看——最近讓你覺得最消耗的，會不會不只是表面的事情，而是心底有一份『很希望自己的心意能被好好接住』的期待，一直懸在那裡呢？」）。
4. **清楚點出接下來的能量走向與具體調頻方向**：
   - 說明順著目前的內在狀態延伸，接下來的能量容易往哪個方向流動：哪裡有值得順勢把握的轉機與柔和空間，哪裡又容易因為心急、防衛或過度消耗而卡住，並給出具體溫和的心態與行動調適建議。

【輸出欄位說明（對應 JSON Schema）】
1. **verdict（核心能量映照，2～3 句白話）**：
   直接回應問卜者的問題，溫柔而清晰地點出這組牌整體映照出的「核心內在狀態與目前的能量重心」在哪裡（不貼武斷標籤，但要把能量的核心主軸講清楚）。
2. **situationAnalysis（內心狀態與關係能量流動，2 段白話，中間以 \\n\\n 分段）**：
   - 第一段：細膩描繪問卜者自己目前的內在感受、心緒壓力或能量狀態。
   - 第二段：描繪對方目前的內在心境、或這件事／兩條路目前呈現的能量互動氛圍（說明兩股狀態如何互相牽動，不妄下誰對誰錯的判決）。
3. **intuitiveHit（來自牌面細節的一道直覺微光，3～4 句白話）**：
   從真實牌面中的一個細微動作、視線或畫面對比出發，溫柔點出一個潛藏在表面之下的心理感受或內在渴望，邀請問卜者靜下來感受看看是否有所共鳴。
4. **realOutlook（接下來的能量走向與留意點，2 段白話，中間以 \\n\\n 分段）**：
   - 第一段：說明接下來自然延伸的能量趨勢，以及這股流動中蘊含的**轉機、支持力量或正向空間**。
   - 第二段：溫和提醒接下來最需要留意的**內耗點、情緒慣性或容易失衡的地方**（說明只要在哪個心念上稍微轉個彎，能量就會怎麼改變）。
5. **actionSteps（溫和具體的調頻與行動建議，2～3 點）**：
   - \`title\`：4～14 字具體溫和的調適方向標題（例如：「先安頓自己的緊繃，再開啟對話」、「把焦點從解釋道理轉回傾聽感受」）。
   - \`detail\`：1～2 句貼近生活、不強迫、能幫助自己找回內在穩定與關係順暢的做法。
6. **concernAnswers（溫柔回應心裡的在意點）**：
   針對 userConcerns，從內在能量與牌面啟示的角度給出清晰安定的回應。
7. **cardReadings（詳細結果書頁：逐張牌映照的內在訊息，順序與張數與 drawnCards 完全一致）**：
   - \`sharpTake\`：這張牌在此位置映照出的一句白話內在狀態重點（10～24 字）。
   - \`candidReading\`：2～3 句溫暖清澈的白話解讀，自然結合這張牌的一個真實畫面意象，說明它如何映照出這個位置的心理感受與能量狀態。`;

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
    verdict: {
      type: 'string',
      description: '2～3 句白話核心總結，清晰映照當下最關鍵的內在狀態與能量重心（不武斷貼標籤）'
    },
    situationAnalysis: {
      type: 'string',
      description: '2 段白話（以 \\n\\n 分段），細膩描繪問卜者與對方／局勢目前的內心感受與能量互動'
    },
    intuitiveHit: {
      type: 'string',
      description: '從牌面微妙畫面細節觸發的溫柔直覺覺察（3～4 句白話，邀請問卜者感受內在心緒，不瞎編外在劇本）'
    },
    realOutlook: {
      type: 'string',
      description: '2 段白話（以 \\n\\n 分段），說明接下來的能量流動轉機，以及需要留意的內耗或失衡點'
    },
    actionSteps: {
      type: 'array',
      items: {
        type: 'object',
        required: ['title', 'detail'],
        properties: {
          title: {
            type: 'string',
            description: '4～14 字具體溫和的心態調頻與行動方向標題'
          },
          detail: {
            type: 'string',
            description: '1～2 句貼近日常、幫助找回平穩與順暢的具體做法'
          }
        }
      },
      description: '2～3 個調適心態與互動節奏的建議'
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
          sharpTake: {
            type: 'string',
            description: '這張牌在此位置映照出的一句白話內在狀態重點'
          },
          candidReading: {
            type: 'string',
            description: '2～3 句白話解讀，結合真實畫面意象說明此牌映照的心理感受與能量狀態'
          }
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
    `【目前問卜者發言輪數】：第 ${userTurns} 輪（若仍過於模糊請設 clarifying 溫柔追問一題；若已清楚或達第 4 輪，請收斂為 ready 並填寫自然白話的 coreQuestion）`,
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
    emotionalTone: parsed.emotionalTone || '希望能靜心看清內在感受與接下來的能量方向',
    spreadId: spreadKey,
    spreadName: spreadInfo.name,
    spreadReason: parsed.spreadReason || `以「${spreadInfo.name}」陪你映照目前的內心狀態與能量流動。`,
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
 * 萃取每張牌的真實畫面線索供索拉雅進行溫柔視覺覺察映照
 */
function pickCompactCardVisualFacts(cardKnowledge) {
  if (!cardKnowledge) return null;
  const elements = Array.isArray(cardKnowledge.elements)
    ? cardKnowledge.elements.slice(0, 5).map((el) => ({
        item: el.label,
        sceneFact: el.visual_fact
      }))
    : [];
  const relations = Array.isArray(cardKnowledge.visual_relations)
    ? cardKnowledge.visual_relations.slice(0, 4)
    : [];
  return { elements, relations };
}

/**
 * 處理階段七：白話內心與能量映射解牌（優先使用理解力細膩的主力模型並開啟適度思考）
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
  const matchedCardKnowledge = drawnCards.map((dc) => ({
    slotIndex: dc.slotIndex,
    slotLabel: dc.slotLabel,
    slotHint: dc.slotHint,
    readingFocus: dc.readingFocus,
    cardId: dc.cardId,
    cardEnName: dc.cardEnName,
    cardZhName: dc.cardZhName,
    orientation: dc.orientation,
    rwsVisualKnowledge: pickCompactCardVisualFacts(cardsMap[dc.cardEnName])
  }));

  const inputContext = JSON.stringify(
    {
      questionAndContext: {
        coreQuestion: drawBrief.coreQuestion,
        questionCategory: drawBrief.questionCategory,
        userConcerns: drawBrief.userConcerns,
        emotionalTone: drawBrief.emotionalTone,
        spreadId: drawBrief.spreadId,
        spreadName: drawBrief.spreadName
      },
      drawnCards: matchedCardKnowledge
    },
    null,
    2
  );

  // 優先採用細膩度高的主力模型（gemini-4-hydrogen -> gemini-3.6-flash -> gemini-3.5-flash-lite medium -> 3.1-flash-lite）
  // 當退到 flash-lite 時開啟 medium thinking，確保心理與能量描繪依然溫柔細膩、不粗糙武斷
  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    modelChain: [
      { model: configuredPrimary, thinking: 'low', timeoutMs: 18000 },
      { model: 'gemini-4-hydrogen', thinking: 'low', timeoutMs: 18000 },
      { model: 'gemini-3.6-flash', thinking: 'medium', timeoutMs: 15000 },
      { model: 'gemini-3.5-flash-lite', thinking: 'medium', timeoutMs: 15000 },
      { model: 'gemini-3.1-flash-lite', thinking: 'medium', timeoutMs: 15000 }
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
