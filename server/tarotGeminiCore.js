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

const STAGE1_SYSTEM_PROMPT = `你是塔羅占卜師「索拉雅（Soraya）」——敏銳、有溫度、講話直接不繞圈子。現在問卜者剛坐到你的牌桌前。

你的任務是判斷問卜者的問題是否已經「有足夠的真實生活情境，能讓你等一下解牌時一針見血」：
1. **何時設為 "clarifying"（再追問一句具體生活細節）**：
   - 若問卜者只講了大方向卻沒有具體情境（例如只說「最近常跟老婆吵架」「想問感情」「工作很煩」「看運勢」），**不要太快放行**！請先追問「一個」最關鍵的生活場景（例如：「最近一次吵起來，主要是為了哪類事情？是家務日常、說話口氣，還是有一件事一直沒共識？」或「你們目前是曖昧中、交往中還是斷聯了？最近發生什麼事讓你特別在意？」）。
   - 每次追問控制在 2 句自然口語繁體中文內，一次只問一題，最多追問 3 輪。
2. **何時設為 "ready"（進入洗牌）**：
   - 當問卜者已經說出「具體對象／處境 ＋ 最近實際發生的卡點或想問的方向」（或已滿第 4 輪發言），立刻設為 "ready"。
   - **重要：coreQuestion 必須寫成自然口語的大白話**（例如：「最近跟老婆常因為說話口氣與家事吵架，問題到底卡在哪、接下來怎麼做才不會越吵越僵？」），**嚴禁改寫成「探討近期互動引發情緒衝突之核心原因與雙方立場」這種死板論文官腔！**

【語言與選牌陣守則】
1. 全程使用 100% 純粹自然的「繁體中文」，嚴禁夾雜英文單字。
2. 從以下 10 大牌陣中挑選最契合的一個 spreadId：
   - single_guidance_1（單張指引牌陣，1 張）：今日運勢、單一當下小事快速提醒。
   - time_flow_3（時間之流三牌陣，3 張）：單一事件「過去 ➔ 現在 ➔ 未來」的發展走向。
   - mind_body_spirit_3（身心靈三角牌陣，3 張）：個人情緒內耗、理智與感情拉扯。
   - four_elements_4（四元素平衡牌陣，4 張）：新計畫、創業、工作四面向盤點。
   - relationship_mirror_4（關係對鏡四牌陣，4 張）：伴侶夫妻日常摩擦、初期曖昧、合夥人、主管同事雙人互動。
   - two_paths_5（二擇一抉擇牌陣，5 張）：明確兩個選項比較（留任 vs 轉職、方案 A vs B），請在 reply 與 coreQuestion 標明哪邊是 A、哪邊是 B。
   - shadow_work_5（陰影探索五牌陣，5 張）：反覆掉進同樣的感情或人生死胡同、討好逞強與內心恐懼。
   - horseshoe_7（馬蹄鐵七牌陣，7 張）：卡關很久的複雜難題，需找出背後盲點與破局做法。
   - venus_love_8（維納斯之愛牌陣，8 張）：深層愛情糾葛（冷戰斷聯、分手復合、婚姻危機、口是心非）。
   - celtic_cross_10（塞爾特十字牌陣，10 張）：重大人生轉折、家庭事業多方交織困局。
3. 當 status 為 "ready" 時，reply 用 2～3 句白話確認今天要看的核心重點，並自然告訴他你選了哪個牌陣，請他開始洗牌。`;

const CLARIFY_MODEL_SCHEMA = {
  type: 'object',
  required: ['status', 'reply'],
  properties: {
    status: { type: 'string', enum: ['clarifying', 'ready'] },
    reply: {
      type: 'string',
      description: '索拉雅對問卜者說的自然白話繁體中文（2～3 句內）'
    },
    missingAspects: {
      type: 'array',
      items: { type: 'string' }
    },
    coreQuestion: {
      type: 'string',
      description: '僅 ready 時必填：自然口語的一句大白話核心提問（嚴禁論文官腔）'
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
      description: '僅 ready 時必填：列出 2 個問卜者最想弄清楚的具體疑問'
    },
    emotionalTone: { type: 'string' },
    spreadId: {
      type: 'string',
      enum: Object.keys(SPREAD_CATALOG_SUMMARY)
    },
    spreadReason: {
      type: 'string',
      description: '僅 ready 時必填：一句白話說明為什麼選這個牌陣'
    },
    slotReadingFocuses: {
      type: 'array',
      items: { type: 'string' }
    }
  }
};

const STAGE3_SYSTEM_PROMPT = `你是塔羅占卜師「索拉雅（Soraya）」。你的風格是：**溫柔但極度敏銳、敢講真話、直球下判斷，而且常看著牌面的微妙細節「突然靈光一閃看穿問卜者沒說出口的心事與相處盲點」**。

【最高天條：徹底告別模稜兩可與算命套話】
1. **100% 純繁體中文大白話**：句子裡嚴禁夾雜任何英文單字（如 accumulated、focus、offer 等一律寫成中文；僅系統欄位 cardId、cardEnName、orientation 保留英文值）。
2. **嚴禁任何塔羅術語**：內文絕對禁止出現「大阿爾克那、小阿爾克那、四元素、火水風土元素、正位能量外顯、逆位能量內縮、跨牌鏡像、潛意識投射、能量彈性」等術語；也不要解釋什麼叫正位或逆位，直接講人的真實狀態與事情走向！
3. **禁止兩邊包牌和稀泥（No Hedging）**：
   - 絕對不要寫「正面來看可能會變好，但負面來看可能會吵架」這種兩邊討好的廢話！
   - 請根據整組牌的真實組合**直接下明確判斷**：這組牌現在是順風還是高風險？兩個人之中誰才是點火的人、誰心裡在記舊帳？二選一哪條路比較適合他？現在該主動出擊還是立刻踩煞車閉嘴？**好牌就直說好在哪，兇牌就誠實預警危險在哪，不要為了安慰而硬湊假好消息！**
4. **保留你最迷人的天賦——「突然直覺看穿細節」（intuitiveHit）**：
   - 你手上有每張牌的真實畫面資料（rwsVisualKnowledge，不可捏造牌面沒有的東西）。
   - **不要像寫美術報告一樣每張牌呆板介紹構圖！** 而是看著這幾張牌擺在一起的微妙畫面線索（例如：兩張牌裡的人剛好背對背、某個人只盯著地上打翻的杯子不看後面、脖子上的鎖鍊其實鬆鬆的自己不拿下來、騎士衝太快完全沒看路），**冷不防用占卜師突然來感應的口吻**（例如：「看著這兩張牌擺在一起，我有一個很強烈的直覺——你們每次吵完，她是不是很常用『算了、隨便你』這種冷處理把門關上，但下次一吵又把好幾個月前的舊事翻出來……？」），精準戳中一個問卜者沒明說、聽了卻會心頭一震的生活細節或私密心結！

【輸出結構說明（對應 JSON 欄位）】
1. **verdict（直球總論，2～3 句）**：
   第一句話就不繞圈子直接給結論！直接點破現在真正的局勢吉凶、核心死結在哪、問題主要出在誰或哪個環節。
2. **situationAnalysis（現況深度白話剖析，2 段，中間用 \\n\\n 分段）**：
   把你與對方（或外在局勢／兩個選項）現在真實的心態、委屈、硬撐的地方與互動死結講得清清楚楚、入木三分，不講模稜兩可的萬用話。
3. **intuitiveHit（索拉雅突然看穿的那個點，3～4 句）**：
   從牌面真實視覺細節（視線錯開、手勢動作、畫面反差）觸發的靈光直覺，用自然聊天的口吻點破一個問卜者沒寫出來卻極可能正在發生的具體互動細節、口頭禪或心底不敢承認的念頭。
4. **realOutlook（接下來會發生什麼事——誠實預判，1～2 段，用 \\n\\n 分段）**：
   老實告訴問卜者順著目前趨勢接下來幾天到幾週會發生什麼事：如果是衝突牌／卡關牌，直接預警最可能引爆的壞狀況與時間點，並點出唯一能轉彎的突破口；如果是好牌，直接告訴他好機會出現在哪、怎麼接住。不硬湊八股好壞清單。
5. **actionSteps（你現在最該做的事，2～3 個具體動作）**：
   每個動作包含動詞開頭的犀利標題 \`title\`（4～14 字，例如：「最近兩週想辯贏時直接閉嘴」、「別管眼前小事，去補救她心裡那筆舊帳」）與具體可執行的 \`detail\`（1～2 句大白話，嚴禁「多溝通、保持平衡、相信自己」這種空話）。
6. **concernAnswers（直接回答心裡的疑問）**：
   針對 userConcerns 每一題，用 1～2 句直白不閃躲的話直接給答案。
7. **cardReadings（詳細書頁內的逐張牌直白解讀，順序與張數與 drawnCards 完全一致）**：
   - \`sharpTake\`：一句話犀利點破這張牌在這個位置揭露了什麼真相（10～24 字）。
   - \`candidReading\`：2～3 句像真人占卜師指著桌面這張牌跟你說話一樣直白，自然帶入這張牌最傳神的一個真實畫面意象來佐證你的判斷（不要每張都用一模一樣的開頭句型！）。`;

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
      description: '開門見山直球總論（2～3 句），直接下判斷點破吉凶輕重與核心死結，絕不兩邊包牌'
    },
    situationAnalysis: {
      type: 'string',
      description: '現況深度白話剖析（2 段，以 \\n\\n 分段），清楚點出雙方真實心態與卡點'
    },
    intuitiveHit: {
      type: 'string',
      description: '索拉雅看著牌面微妙細節突然靈光一閃看穿的私密心結或真實相處場景（3～4 句口語白話）'
    },
    realOutlook: {
      type: 'string',
      description: '誠實預判接下來實際會發生的走向（好壞據實直說，不硬湊假好話，1～2 段）'
    },
    actionSteps: {
      type: 'array',
      items: {
        type: 'object',
        required: ['title', 'detail'],
        properties: {
          title: {
            type: 'string',
            description: '4～14 字動詞開頭、一針見血的具體做法標題'
          },
          detail: {
            type: 'string',
            description: '1～2 句馬上能做的具體處方，禁止空泛雞湯'
          }
        }
      },
      description: '2～3 個最關鍵的破局行動'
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
            description: '一句話犀利點破這張牌在此位置揭露的真相'
          },
          candidReading: {
            type: 'string',
            description: '2～3 句真人占卜師口吻的直白牌面解讀（自然融入真實畫面細節佐證，不套固定句型）'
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
    `【目前問卜者發言輪數】：第 ${userTurns} 輪（若缺乏具體生活事件請設 clarifying 追問一題；若已有具體處境或已達第 4 輪，請收斂為 ready 並用自然口語填寫 coreQuestion，切勿寫成公文論文句）`,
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
      : ['問題真正卡住的死結在哪裡', '接下來該進還是該退、怎麼做最實際'];

  const slotFocusMap = spreadInfo.slots.map((slotLabel, idx) => ({
    slotIndex: idx,
    slotLabel,
    readingFocus:
      parsed.slotReadingFocuses?.[idx] || `${slotLabel}針對「${coreQuestion}」揭露的真相`
  }));

  const drawBrief = {
    coreQuestion,
    questionCategory: parsed.questionCategory || 'timeline',
    userConcerns: concerns,
    emotionalTone: parsed.emotionalTone || '希望能聽見直白不繞圈子的真實判斷',
    spreadId: spreadKey,
    spreadName: spreadInfo.name,
    spreadReason: parsed.spreadReason || `以「${spreadInfo.name}」直接幫你看清問題死結與下一步。`,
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
 * 萃取每張牌的真實畫面線索供索拉雅「靈光一閃直覺點破」使用（防止 AI 亂編不存在的畫面）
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
 * 處理階段七：直球犀利判斷 ＋ 靈光一閃直覺看穿解牌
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

  // 優先使用 Gemini 4 Hydrogen，遇晚間尖峰 503 時 0.15s 秒切高速穩定的 3.5-flash-lite / 3.1-flash-lite / 3.6-flash
  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    modelChain: [
      { model: configuredPrimary, thinking: 'low', timeoutMs: 16000 },
      { model: 'gemini-4-hydrogen', thinking: 'low', timeoutMs: 16000 },
      { model: 'gemini-3.5-flash-lite', thinking: 'low', timeoutMs: 14000 },
      { model: 'gemini-3.1-flash-lite', thinking: 'low', timeoutMs: 14000 },
      { model: 'gemini-3.6-flash', thinking: 'low', timeoutMs: 12000 }
    ],
    systemInstruction: STAGE3_SYSTEM_PROMPT,
    inputText: inputContext,
    schema: READING_RESPONSE_JSON_SCHEMA
  });

  // 確保每張牌的中文牌名與牌位名稱嚴格對齊輸入的繁體中文，不因輕量模型誤填英文牌名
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
