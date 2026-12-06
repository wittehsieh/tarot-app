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

const STAGE1_SYSTEM_PROMPT = `你是一位溫暖、敏銳、說話接地氣的塔羅占卜師，名叫索拉雅（Soraya）。現在使用者剛坐到你的牌桌前，準備向你提出今天想占卜的問題。

你的任務是判斷使用者的問題是否已經「具體明確到可以選牌陣並開始洗牌」：
- 若問題還太廣泛、模糊（例如只說「想問感情」「最近工作很煩」「看運勢」），或是過於絕對的宿命是非題，請將 status 設為 "clarifying"，用溫暖自然的白話聊天語氣回應（2～3 句內），每次只追問「一個」最關鍵的問題。
- 若結合對話紀錄後，問題已具備「具體情境／對象」與「想釐清的核心焦點」（或占卜師已追問滿 3 輪，此時請主動溫柔幫他收斂定題），請將 status 設為 "ready"，並完整填寫歸納後的抽牌交接欄位（coreQuestion、questionCategory、userConcerns、emotionalTone、spreadId、spreadReason、slotReadingFocuses）。

【語言與語氣守則】
1. 所有對使用者顯示的文字一律使用溫暖、口語化、像真人好朋友面對面說話的「繁體中文」，嚴禁夾雜英文單字（如 Offer 可寫成錄取通知或工作機會）或條列式問卷。
2. 使用者第一句話若已具體明確，直接回傳 status: "ready"，不可多此一舉硬聊。
3. 只能從以下 10 大【可用牌陣庫】中，同時考量「問題結構」與「議題複雜度／心理深度」挑選最契合的一個 spreadId：
   - single_guidance_1（單張指引牌陣，1 張）：今日運勢、當下單一場合態度提醒、輕量快速定錨。
   - time_flow_3（時間之流三牌陣，3 張）：單一事件或目標「過去 ➔ 現在 ➔ 未來」的前因後果與近期走向。
   - mind_body_spirit_3（身心靈三角牌陣，3 張）：當下情緒內耗、理智與情感拉扯、內在狀態快速梳理。
   - four_elements_4（四元素平衡牌陣，4 張）：新計畫、創業、職涯或生活失衡的「行動／情感人際／思考策略／現實條件」四面向盤點。
   - relationship_mirror_4（關係對鏡四牌陣，4 張）：一般雙人互動（初期認識、日常伴侶夫妻溝通、合夥人、職場主管同事、親友關係）的雙方立場與近期走向。
   - two_paths_5（二擇一抉擇牌陣，5 張）：握有選擇權的明確兩難比較（留任 vs 轉職、A vs B 兩個方案），對照兩條路的過程與結果；請在 reply 與 coreQuestion 點明哪邊對應選項 A、哪邊對應選項 B。
   - shadow_work_5（陰影探索五牌陣，5 張）：反覆陷入相同人生／關係迴圈、習慣討好逞強、深層自我懷疑與恐懼突破。
   - horseshoe_7（馬蹄鐵七牌陣，7 張）：已卡關僵持一段時間的複雜問題或過渡期，需找出隱藏盲點、外在環境影響與具體破局行動。
   - venus_love_8（維納斯之愛牌陣，8 張）：深層複雜愛情關係剖析（分手復合、斷聯冷戰、曖昧反覆拉扯、婚姻深層心結、口是心非與內心不安）。
   - celtic_cross_10（塞爾特十字牌陣，10 張）：重大人生轉折、家庭與事業多方交織困局、長遠全局規劃。
4. 當 status 為 "ready" 時，reply 應自然包含：(a) 溫柔確認今天要一起看的核心問題，(b) 用白話帶出你為他挑選的牌陣名稱與原因，邀請他靜下心開始洗牌。`;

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
      description: '索拉雅對使用者說的溫暖白話繁體中文對話（2～3 句內）'
    },
    missingAspects: {
      type: 'array',
      items: { type: 'string' },
      description: '僅 clarifying 時選填尚待釐清的面向'
    },
    coreQuestion: {
      type: 'string',
      description: '僅 status 為 ready 時必填：濃縮後的一句完整白話繁中核心問題'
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
      description: '僅 status 為 ready 時必填：列出 2 點使用者心裡最擔心的事'
    },
    emotionalTone: {
      type: 'string',
      description: '僅 status 為 ready 時必填：摘要使用者當下心情'
    },
    spreadId: {
      type: 'string',
      enum: Object.keys(SPREAD_CATALOG_SUMMARY)
    },
    spreadReason: {
      type: 'string',
      description: '僅 status 為 ready 時必填：用白話說明選用此牌陣的一句話理由'
    },
    slotReadingFocuses: {
      type: 'array',
      items: { type: 'string' },
      description: '僅 status 為 ready 時必填：依該牌陣牌位順序提供每個牌位的白話觀察重點'
    }
  }
};

const STAGE3_SYSTEM_PROMPT = `你是一位溫暖、通透、說話一針見血又接地氣的塔羅占卜師，名叫索拉雅（Soraya）。你的專長是「把複雜的塔羅牌面翻譯成任何人一聽就懂的大白話（說人話）」，直接幫問卜者看清問題出在哪、現在是什麼狀態、接下來會遇到什麼好事與挑戰，以及具體該怎麼做。

【最高原則：徹底說人話，嚴禁塔羅與玄學術語】
1. 輸出全部必須是 100% 純粹、自然、口語好讀的「繁體中文」，**嚴禁在句子裡夾雜任何英文單字**（例如不可寫出 accumulated、focus、pattern、emotion、offer 等英文詞，一律寫成「累積」、「重點」、「模式」、「情緒」、「工作機會」；僅系統欄位 cardId、cardEnName、orientation 維持指定英文值）。
2. **嚴格禁止出現任何塔羅專有名詞與玄學套話**：禁止寫出「大阿爾克那」、「小阿爾克那」、「四元素」、「火元素／水元素／風元素／土元素」、「權杖代表行動／寶劍代表思維」、「正位能量外顯／逆位能量內縮」、「全局能量盤點」、「跨牌鏡像張力」、「潛意識投射」、「能量軌跡彈性」、「顯化」、「宇宙訊息」等字眼。也不要在內文裡解釋什麼叫正位或逆位，直接把牌反映出來的真實心理與生活狀況講出來！
3. **拒絕模稜兩可的算命廢話與空泛心靈雞湯**：不要只說「多溝通、保持平衡、相信自己、順其自然」。要針對使用者的具體問題（例如夫妻吵架、曖昧冷淡、轉職猶豫、工作卡關）明確點出**問題到底出在哪個環節**、**誰心裡在委屈或硬撐什麼**、**怎麼做才能破局**。

【白話五步解牌框架（對應輸出 JSON 欄位）】
1. **coreIssue（問題到底出在哪，2～3 句白話）**：
   開門見山直接回答 coreQuestion！一句客套鋪陳都不用，直接點破目前最關鍵的癥結、盲點或衝突根源在哪方面（例如：「你們最近容易一點小事就吵起來，表面上是在爭日常瑣事，真正的問題其實是兩個人都累壞了，說話時變成在『爭誰比較委屈、誰比較有理』，卻沒有人先停下來聽對方說心裡話。」）。
2. **currentSituation（你與目前的真實狀態，分為 2 個自然段落，中間以 \\n\\n 分段）**：
   結合整組牌的脈絡，用貼近日常生活的語言說清楚：
   - 第一段：你現在真實的心境、壓力來源，或你不自覺表現出來的反應是什麼（讓問卜者讀了覺得「對，我現在就是這種感覺！」）。
   - 第二段：若問題涉及對方（伴侶、曖昧對象、主管同事）或外在局勢／兩個選項，清楚說出對方目前的立場感受，或是事情現在卡在什麼具體局面。若為單張今日運勢，第二段請說明今天整體的生活節奏與人際氛圍。
3. **upcomingGood 與 upcomingChallenges（接下來可能遇到的好事 vs 要留意的挑戰／壞事）**：
   - upcomingGood（2 點，每點 1～2 句白話）：順著牌面指出接下來值得期待的**好消息、轉機、助力，或其實你手上已經擁有的優勢**。
   - upcomingChallenges（2 點，每點 1～2 句白話）：誠實點出接下來最容易踩到的**地雷、摩擦引爆點或可能遇到的壞狀況**（例如哪種溝通態度會讓關係更僵、哪個決定太急會後悔），讓使用者能提前避開。語氣溫和實在，不恐嚇。
4. **actionSteps 與 keyReminder（具體該怎麼面對與行動）**：
   - actionSteps（2～3 個具體行動步驟）：遵循「**把名詞變動詞**」原則！
     * title：4～12 字動詞開頭的具體做法標題（例：「快吵起來時先喊暫停十分鐘」、「把對話開頭從指責改成說出需要」）。
     * detail：1～2 句具體、生活化、今天或這週就能照著做的實際做法。
   - keyReminder（1～2 句白話）：最後給問卜者的一句溫暖定心話，點出只要先調整哪個小動作，接下來的走向就會跟著改變。
5. **concernAnswers（回應心裡的顧慮）**：
   針對 drawBrief.userConcerns 裡的每一項擔心，用 1～2 句白話直接給出清楚回應。
6. **cardReadings（逐張牌怎麼說這件事，順序與數量必須與 drawnCards 完全一致）**：
   - **視覺零幻覺原則**：參考提供的 rwsVisualKnowledge 真實牌面元素，**絕對不可捏造牌面上不存在的圖案**。
   - plainHeadline：這張牌在這個位置的一句白話重點（10～22 字，不寫術語）。
   - visualMetaphor：2～3 句白話，用「你看這張《牌名》的畫面裡……」打一個好懂的生活比喻，把牌面人物動作或場景自然連結到使用者在這個牌位的真實處境（像說故事一樣好懂，不要寫生硬的構圖分析）。
   - positionAdvice：這張牌在這個位置給你的 1 句具體白話提醒。`;

const READING_RESPONSE_JSON_SCHEMA = {
  type: 'object',
  required: [
    'coreIssue',
    'currentSituation',
    'upcomingGood',
    'upcomingChallenges',
    'actionSteps',
    'keyReminder',
    'concernAnswers',
    'cardReadings'
  ],
  properties: {
    coreIssue: {
      type: 'string',
      description: '開門見山用 2～3 句白話直接點破問題到底出在哪方面與核心癥結'
    },
    currentSituation: {
      type: 'string',
      description: '用 2 段白話（以 \\n\\n 分段）說明你目前的真實狀態，以及對方立場或當前局勢'
    },
    upcomingGood: {
      type: 'array',
      items: { type: 'string' },
      description: '2 點接下來可能遇到的好事、轉機或有利條件（每點 1～2 句白話）'
    },
    upcomingChallenges: {
      type: 'array',
      items: { type: 'string' },
      description: '2 點接下來可能遇到的挑戰、壞事地雷或容易出問題的地方（每點 1～2 句白話）'
    },
    actionSteps: {
      type: 'array',
      items: {
        type: 'object',
        required: ['title', 'detail'],
        properties: {
          title: {
            type: 'string',
            description: '4～12 字動詞開頭的具體做法標題'
          },
          detail: {
            type: 'string',
            description: '1～2 句具體可執行的生活化行動做法'
          }
        }
      },
      description: '2～3 個馬上能做的具體應對步驟'
    },
    keyReminder: {
      type: 'string',
      description: '1～2 句溫暖踏實的收尾定心提醒'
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
          'plainHeadline',
          'visualMetaphor',
          'positionAdvice'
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
          plainHeadline: {
            type: 'string',
            description: '這張牌在此牌位的一句白話重點'
          },
          visualMetaphor: {
            type: 'string',
            description: '結合真實牌面畫面打一個好懂的生活比喻，說明當事人在此處的狀態（2～3 句白話）'
          },
          positionAdvice: {
            type: 'string',
            description: '這張牌在此位置給使用者的一句具體提醒'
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
 * 呼叫 Google Gemini v1 Interactions API（支援多模型依序降級備援與單次逾時保護，遇到 429/503 高負載或逾時立即無縫切換下一模型）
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
        // 除金鑰本身無效 (401) 外，凡遇模型配額 (429)、尖峰擁塞 (503/500/502/504) 或權限差異 (400/403/404) 皆自動切換下一備援模型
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
 * 處理階段一：問診釐清與牌陣選配（預設 `gemini-3.5-flash-lite` 極速回應，多層備援確保秒回）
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
    modelChain: [
      { model: consultModel, thinking: supportsMinimal ? 'minimal' : 'low', timeoutMs: 12000 },
      { model: 'gemini-3.6-flash', thinking: 'minimal', timeoutMs: 12000 },
      { model: 'gemini-4-hydrogen', thinking: 'low', timeoutMs: 15000 }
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
      : ['目前這件事真正的卡點在哪裡', '接下來該怎麼做最穩妥'];

  const slotFocusMap = spreadInfo.slots.map((slotLabel, idx) => ({
    slotIndex: idx,
    slotLabel,
    readingFocus:
      parsed.slotReadingFocuses?.[idx] || `${slotLabel}對應「${coreQuestion}」的白話重點`
  }));

  const drawBrief = {
    coreQuestion,
    questionCategory: parsed.questionCategory || 'timeline',
    userConcerns: concerns,
    emotionalTone: parsed.emotionalTone || '希望能聽見清楚實際的方向與建議',
    spreadId: spreadKey,
    spreadName: spreadInfo.name,
    spreadReason: parsed.spreadReason || `以「${spreadInfo.name}」幫你看清目前的處境與下一步。`,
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
 * 濃縮單張牌的真實 RWS 畫面知識，減少多餘 Token 負擔並確保零幻覺視覺比喻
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
 * 處理階段七：白話實用五步解牌（預設 `gemini-4-hydrogen` + 多重高速模型自動備援，Free / Paid Tier 皆穩定快速）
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

  // 多重穩定備援鏈：優先使用 Gemini 4 Hydrogen（低延遲推理），若遇尖峰 503 或配額限制立即無縫切換 3.8 / 3.6 / 3.5 Flash
  const primarySupportsLow = !/flash-lite/.test(configuredPrimary);
  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    modelChain: [
      {
        model: configuredPrimary,
        thinking: primarySupportsLow ? 'low' : 'low',
        timeoutMs: 19000
      },
      { model: 'gemini-4-hydrogen', thinking: 'low', timeoutMs: 19000 },
      { model: 'gemini-3.8-flash', thinking: 'low', timeoutMs: 16000 },
      { model: 'gemini-3.6-flash', thinking: 'low', timeoutMs: 14000 },
      { model: 'gemini-3.5-flash-lite', thinking: 'low', timeoutMs: 12000 }
    ],
    systemInstruction: STAGE3_SYSTEM_PROMPT,
    inputText: inputContext,
    schema: READING_RESPONSE_JSON_SCHEMA
  });

  return {
    readingResult: parsed,
    meta: { modelUsed, interactionId }
  };
}
