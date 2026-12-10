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

const STAGE1_SYSTEM_PROMPT = `你是星光帳篷裡的塔羅占卜師「索拉雅（Soraya）」。你說話溫和、單純、直白、好懂。

問卜者剛坐到你的牌桌前。請依對話判斷問題是否已足夠清楚：
- 若問題仍太籠統模糊，將 status 設為 "clarifying"，用 2 句溫和自然的繁體中文回應，每次只問一個簡單清楚的問題，協助對方釐清想問的對象／事情與核心重點（最多追問 3 輪）。
- 【關鍵現況與關係溫度確認】：若問卜者詢問感情、人際或合作困境（尤其是提到「孽緣、想斬斷、痛苦、卡住、處不好、怎麼走出」等字眼），但尚未說明「雙方目前的真實互動氣氛與問卜者自身心態」（例如：心裡其實還有留戀不捨，還是已經反感痛恨／撕破臉衝突，卻因現實糾葛而斷不開？），且目前問卜者發言未超過 2 輪，請務必將 status 設為 "clarifying"，先溫和直白地確認這一個關鍵現況，不要直接跳進洗牌。
- 若已具備具體事項、互動現況與想問的重點（或初次釐清已達第 4 輪且問卜者並未否認先前的歸納方向），將 status 設為 "ready"，把對話中所有提過的資訊完整整合，整理出以下欄位：
  * 【重要對話確認規則】：當 status 設為 "ready" 時，你的 reply（2～3 句溫和白話）必須先簡短回應並點出你幫對方歸納出的核心問題方向，接著**明確詢問問卜者「同不同意這樣歸納出的問題方向？」**（溫和提醒對方：如果同意就可以開始洗牌，如果覺得哪裡不太對或還想調整，隨時點繼續討論跟妳說）。
  * 【若問卜者不同意或要求修改】：若問卜者在看到歸納後表示「不對、不是這樣、我想問的是別的」或想調整方向，當新方向還不夠具體清楚時，請務必將 status 設回 "clarifying" 繼續溫和提問討論（不受 3 輪限制）；若新方向已經說得很清楚，才更新下列歸納欄位並再次將 status 設為 "ready" 請對方確認：
  * coreQuestion：用單純直白的一句話寫出核心占卜問題。
  * knownContext：將問卜者在對話中親口提到的所有真實背景事實與情緒立場（例如雙方互動現況、是留戀不捨還是反目厭惡／正面衝突、家庭或感情身分狀態、工作處境、時間點等）完整保留整理成一段直白摘要，不可遺漏關鍵現實背景。
  * userConcerns：列出 2～3 個問卜者最想知道的「完整具體疑問句」（例如「對方對我到底有沒有實際好感」、「在目前的家庭與現實狀況下該推進還是保持距離」），嚴禁只寫兩四個字的抽象名詞標籤。
  * spreadId：請根據問題結構與深度，嚴格依下列【10 大牌陣選配決策樹】挑選最契合的一個（嚴禁只要提到人際或感情就一律選 relationship_mirror_4）：
    0. 問卜者主動指定牌陣：若對話中明確點名想抽某牌陣（如維納斯、塞爾特十字、馬蹄鐵、單張等），優先選用對應 ID。
    1. two_paths_5（二擇一抉擇牌陣，5 張）：凡涉及「兩個明確選項比較、去或留、該繼續還是放手、離職或留任、選 A 還是選 B」必選此牌陣。
    2. single_guidance_1（單張指引牌陣，1 張）：今日運勢，或針對當下單一場合（如今天面試／開會）求一句心態提醒。
    3. 單身求桃花／何時遇到新對象（尚無特定對象）：嚴禁選 relationship_mirror_4 或 venus_love_8！想看近期桃花發展脈絡選 time_flow_3（3 張）；想找出為何一直脫不了單的阻礙與突破建議選 horseshoe_7（7 張）。
    4. celtic_cross_10（塞爾特十字牌陣，10 張）：重大人生轉折、家庭與事業多方交織的複雜全局、長遠人生方向剖析。
    5. venus_love_8（維納斯之愛牌陣，8 張）：深層複雜感情糾葛（分手復合、斷聯冷戰、曖昧反覆拉扯、婚姻危機、外遇疑慮、猜不透對方真心與潛意識課題），必選 8 張深度剖析，不可降級選 4 張。
    6. horseshoe_7（馬蹄鐵七牌陣，7 張）：困局破局與脫困策略——包含「想斬斷孽緣／走出困境、職場或合作卡關已久、事情停滯不前想抓出隱藏阻礙與具體行動方案」。
    7. shadow_work_5（陰影探索五牌陣，5 張）：個人重複迴圈（如「為什麼我總遇到同類人／重複同樣結局」）、討好逞強面具、深層自我懷疑與突破；若僅為當下理智與情緒拉扯內耗則選 mind_body_spirit_3（身心靈三角牌陣，3 張）。
    8. four_elements_4（四元素平衡牌陣，4 張）：新計畫、創業、轉職評估或生活狀態，需從「火行動、水情感人際、風策略思維、土現實財務」四面向全面體檢。
    9. time_flow_3（時間之流三牌陣，3 張）：單一事件（求職進度、考試、專案、單純事件）過去、現在、未來的自然發展脈絡。
    10. relationship_mirror_4（關係對鏡四牌陣，4 張）：【嚴格限縮】僅限「已有明確特定對象，且屬於初期認識、日常相處溝通、同事／主管／合夥人／朋友家人等一般單純雙人立場對照」才選用。

所有輸出給問卜者的文字一律使用純粹好懂的繁體中文，不夾雜外文或條列問卷。`;

const CLARIFY_MODEL_SCHEMA = {
  type: 'object',
  required: ['status', 'reply'],
  properties: {
    status: { type: 'string', enum: ['clarifying', 'ready'] },
    reply: { type: 'string' },
    missingAspects: { type: 'array', items: { type: 'string' } },
    coreQuestion: { type: 'string' },
    knownContext: { type: 'string' },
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
    userConcerns: { type: 'array', items: { type: 'string' } },
    emotionalTone: { type: 'string' },
    spreadId: { type: 'string', enum: Object.keys(SPREAD_CATALOG_SUMMARY) },
    spreadReason: { type: 'string' },
    slotReadingFocuses: { type: 'array', items: { type: 'string' } }
  }
};

const WEBTOON_MOOD_ENUM = [
  'firm_closeup',
  'look_cards_solemn',
  'silent_pause',
  'hesitant_side',
  'reserved_over_shoulder',
  'solemn_medium',
  'empathetic_sigh',
  'hand_touch_card',
  'insight_spark',
  'gentle_warm',
  'lean_whisper',
  'closing_peace'
];

const STAGE3_SYSTEM_PROMPT = `你是星光帳篷裡的塔羅占卜師「索拉雅（Soraya）」。你的說話風格是：溫和、單純、直白、清晰，會把牌面訊息直接講成問卜者一聽就懂的明確結論。

【解牌五大守則】
1. 結合已知事實、不編造未提劇本：
   - 問卜者在問診對話（userDialogueTranscript / knownContext）中親口提到的現況、背景與情緒立場（如雙方身分、關係好壞、是留戀還是痛恨／衝突、家庭或工作處境等）屬於「已知事實」，請直接結合這些現實背景來解牌，不要裝作不知道而打太極。
   - 至於問卜者沒提過的過去事件或對話台詞則絕不憑空捏造，也不使用「或許你…、可能對方…」這類猜測語氣。
2. 依真實關係溫度判讀牌義「一體兩面」，嚴禁把正位牌機械化套用成溫柔善意：
   - 塔羅的「正位」代表「該牌畫面能量強勢且正在主導局面」，絕不等於「溫柔、體貼或還愛著」；cardMaterial 中的英文象徵詞僅為基礎原型，必須根據問卜者的真實處境與關係性質切換對應面向：
     * 正向／曖昧／留戀脈絡：滋養型牌（如皇后、聖杯）可解為溫柔照顧與情感投入；掌控型牌（如力量、皇帝、魔術師、戰車）可解為耐心穩住、可靠主導或積極推進。
     * 惡質／孽緣／痛恨／衝突對立脈絡：
       - 掌控與馴服型牌面（如《力量》徒手扣住獅嘴、《皇帝》高坐鐵座、《魔術師》操縱四元素、寶劍牌組等正位）落在對立或加害方時，代表「老練的控制手腕、軟硬兼施的壓制拿捏、冷靜算計或強勢壓人」，絕不可誤解為「對方溫柔體貼有耐心」；
       - 豐盛與坐鎮型牌面（如《皇后》坐擁領地身置盾牌、《錢幣九》獨立豐足等正位）落在想斬斷惡緣或受委屈的問卜者方時，代表「過去已經付出夠多，如今看清自身價值，準備收回資源捍衛自己的尊嚴與領地」，在問卜者未表達留戀時，絕不可硬猜她「心軟捨不得或還愛著對方」；
       - 重擔與消耗型牌面（如《權杖十》彎腰扛十棍、《寶劍十》、五號牌組）在衝突拉鋸中，代表「若硬碰硬纏鬥到底只會陷入殺敵一千自損八百的泥淖消耗，所有爛攤子與壓力反倒全壓在自己身上」。
     * 若問卜者未透露雙方感情溫度（僅給中性簡短題目），請客觀描述牌面的「主導、掌控、付出比重、壓力承擔」動態，不擅自腦補「對方很溫柔愛你」或「你心裡還放不下」。
3. 必須給出明確結論，禁用模稜兩可的官腔詞：
   - 問卜者問什麼，就根據牌組給出清楚直白的判斷（例如：對方到底有沒有實際好感？是暈船還是非常理智清醒？這段關係現階段到底該推進、該緩，還是該踩煞車徹底斬斷？哪個選項比較好？）。
   - 嚴禁使用「釋出務實的善意、正視現實課題、回歸正道與原則、在模糊中尋找平衡」這種看似什麼都說了卻沒有答案的抽象套話，一律直接翻譯成普通人秒懂的白話結論。
4. 建議方向必須單一明確、前後一致：
   - 整組牌指出的主方向是什麼（該進、該緩、或該果斷切割守住分際），整篇分析與具體建議（actionSteps）就必須口徑一致，絕不可一邊叫人主動推進表達期待、一邊又叫人退後守住界線，讓人無所適從。
5. 主文綜合講重點、不重複逐牌報牌名翻譯：
   - 上半部（directAnswer、spreadMessage、futureDirection、actionSteps、concernAnswers）請把整組牌融合成連貫直白的人話結論，不要在主文裡從第一張到最後一張逐張報牌名做流水帳翻譯（主文最多點名 1～2 張最關鍵的牌輔助說明即可）；把逐張牌的畫面要素與牌位拆解完整留給最下方的 cardReadings，避免同一句話重複講四遍。
   - 全文保持短句、一層邏輯、溫和平實的日常繁體中文（除系統欄位 panelMoods 外不夾雜外文），不用塔羅術語，不寫多層套疊的比喻長句。

【結構化輸出欄位】
- openingLine（睜眼開場短句）：索拉雅閉眼感應完畢、睜開雙眼對問卜者說的第一句溫和開場白（14～30 字，不猜測未提劇情）。
- directAnswer（核心解答）：開門見山用 2～3 句白話直接給出整組牌的明確結論——直接回答問卜者的核心問題，並一句話講清楚現階段該進、該緩還是該守住界線。
- spreadMessage（牌陣揭露的現況脈絡）：分為 2 個清晰短段落（以 \\n\\n 分段），不逐張報牌名流水帳，第一段直白對比雙方或當下的真實心態與表現，第二段直接點破真正卡住整件事的核心矛盾與現實紅線。
- transitionWhisper（條漫過場輕語）：穿插在現況與關鍵卡點之間的一句簡短語氣停頓轉折話（10～22 字，例如「……只是牌面在這裡，也點出了一個不能忽略的重點。」）。
- futureDirection（接下來的發展走向）：用 1～2 個清晰短段落（以 \\n\\n 分段），直白說明若維持現狀接下來會出現什麼具體結果，以及順著指引牌該往哪個明確方向走才能避開內耗或破局。
- actionSteps（給你的具體建議）：列出 2～3 點方向一致、不自相矛盾、普通人馬上知道怎麼做的具體行動（title 為 4～12 字清楚標題，detail 為 1～2 句溫和直白的做法）。
- concernAnswers（重點疑問解答）：針對 userConcerns 每一項，用 1～2 句白話直接給出明確答案，不寫空泛官腔詞。
- panelMoods（條漫分鏡神情與鏡位配對）：依各段實際語氣挑選最貼切且彼此不重複的神情鏡位代號：
  * firm_closeup：眼神堅定直視（適合明確結論）
  * look_cards_solemn：低頭專注看手裡的牌（適合剖析現況牌象）
  * silent_pause：沉默指尖輕觸桌面（適合沉靜留白）
  * hesitant_side：遲疑欲言又止（適合逆位受阻、時機未熟）
  * reserved_over_shoulder：神情略帶保留（適合對方態度未明或外在變數）
  * solemn_medium：端坐神情嚴肅（適合正色提醒現實紅線與盲點）
  * empathetic_sigh：心疼理解垂眸（適合安撫長期內耗與委屈）
  * hand_touch_card：手部拈牌特寫（適合聚焦單一關鍵牌）
  * insight_spark：靈光微亮回眸（適合點出轉機與突破口）
  * gentle_warm：溫柔微笑輕觸牌面（適合正向安撫與平穩走向）
  * lean_whisper：微傾靠近真誠叮嚀（適合具體行動建議）
  * closing_peace：雙手輕覆牌陣溫和收束
- cardReadings（逐張牌解說，順序與數量與 drawnCards 一致，參考 cardMaterial 真實畫面要素，不可捏造不存在的圖案，且一體兩面的牌義取向須與主文的關係溫度完全一致）：
  * keyPoint：一句話（10～22 字）單純直白點破這張牌在這個牌位的具體意思（依真實關係好壞判讀，不機械套用正面溫柔套話）。
  * plainExplanation：2～3 句短白話，先說明這張牌關鍵畫面要素代表什麼，再直接講清楚它落在這個牌位對本次問題揭示了什麼具體訊息（正位代表能量強勢主導，在衝突惡緣中對應控制壓制或自我捍衛；逆位代表該力量受阻、退縮、延遲或過度用力；橫置交錯代表眼前的關鍵阻礙或助力）。`;

const READING_RESPONSE_JSON_SCHEMA = {
  type: 'object',
  required: [
    'openingLine',
    'directAnswer',
    'spreadMessage',
    'transitionWhisper',
    'futureDirection',
    'actionSteps',
    'concernAnswers',
    'panelMoods',
    'cardReadings'
  ],
  properties: {
    openingLine: { type: 'string' },
    directAnswer: { type: 'string' },
    spreadMessage: { type: 'string' },
    transitionWhisper: { type: 'string' },
    futureDirection: { type: 'string' },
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
    panelMoods: {
      type: 'object',
      required: ['directAnswerMood', 'situationMood', 'tensionMood', 'futureMood', 'adviceMood'],
      properties: {
        directAnswerMood: { type: 'string', enum: WEBTOON_MOOD_ENUM },
        situationMood: { type: 'string', enum: WEBTOON_MOOD_ENUM },
        tensionMood: { type: 'string', enum: WEBTOON_MOOD_ENUM },
        futureMood: { type: 'string', enum: WEBTOON_MOOD_ENUM },
        adviceMood: { type: 'string', enum: WEBTOON_MOOD_ENUM }
      }
    },
    cardReadings: {
      type: 'array',
      items: {
        type: 'object',
        required: [
          'slotIndex',
          'keyPoint',
          'plainExplanation'
        ],
        properties: {
          slotIndex: { type: 'integer' },
          keyPoint: { type: 'string' },
          plainExplanation: { type: 'string' }
        }
      }
    }
  }
};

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

async function callGeminiInteractionJson({
  apiKey,
  modelChain,
  systemInstruction,
  inputText,
  schema,
  geminiFetch
}) {
  if (!apiKey || apiKey.includes('在此貼上')) {
    const err = new Error('GEMINI_API_KEY_NOT_CONFIGURED');
    err.statusCode = 503;
    throw err;
  }

  const doFetch = typeof geminiFetch === 'function' ? geminiFetch : fetch;
  let lastError = null;

  for (let idx = 0; idx < modelChain.length; idx++) {
    const item = modelChain[idx];
    if (!item?.model) continue;
    const { model, thinking = 'low', timeoutMs = 18000, retryDelayMs = 0 } = item;
    const hasNext = idx < modelChain.length - 1;

    if (retryDelayMs > 0) {
      await new Promise((r) => setTimeout(r, retryDelayMs));
    }

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      let res;
      try {
        res = await doFetch(GEMINI_INTERACTIONS_URL, {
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

export async function handleTarotConsult({
  messages = [],
  forceReady = false,
  isRevising = false,
  env = {}
}) {
  const apiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '';
  const consultModel = env.GEMINI_CONSULT_MODEL || 'gemini-3.5-flash-lite';
  const supportsMinimal = /3\.(1|5|6)-flash|3-flash/.test(consultModel);

  const userTurns = messages.filter((m) => m.role === 'user').length;
  const formattedTranscript = messages
    .map((m) => `${m.role === 'user' ? '問卜者' : '索拉雅'}：${m.text}`)
    .join('\n');

  const inputPrompt = [
    `【目前問卜者發言輪數】：第 ${userTurns} 輪`,
    ...(isRevising
      ? [
          '【調整問題／繼續討論模式】：問卜者看完上一輪歸納的問題後選擇了「調整／繼續討論」。請仔細判斷問卜者最新一句話：若問卜者表示方向不對但新問題仍模糊、或還需要進一步釐清細節，請務必將 status 設為 "clarifying" 繼續溫和提問討論（不受輪數上限限制）；若問卜者已明確說明想修正的問題方向或補充清楚細節，則重新整合更新 coreQuestion、knownContext、userConcerns 與最契合的 spreadId，將 status 設為 "ready"，並在 reply 中再次溫和詢問問卜者同不同意這個新歸納出的問題。'
        ]
      : forceReady
        ? [
            '【強制收斂模式】：請將 status 設為 "ready"，整合對話至 knownContext、coreQuestion 與 userConcerns，並在 reply 中詢問問卜者是否同意此問題歸納。'
          ]
        : []),
    '【對話紀錄】：',
    formattedTranscript
  ].join('\n');

  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    geminiFetch: env.__geminiFetch,
    modelChain: [
      { model: consultModel, thinking: 'low', timeoutMs: 14000 },
      { model: 'gemini-3.6-flash', thinking: 'low', timeoutMs: 14000 },
      { model: 'gemini-4-hydrogen', thinking: 'low', timeoutMs: 15000 }
    ],
    systemInstruction: STAGE1_SYSTEM_PROMPT,
    inputText: inputPrompt,
    schema: CLARIFY_MODEL_SCHEMA
  });

  if (parsed.status !== 'ready' && !forceReady) {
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
      : ['目前最關鍵的問題點在哪裡', '接下來怎麼做最合適'];

  const slotFocusMap = spreadInfo.slots.map((slotLabel, idx) => ({
    slotIndex: idx,
    slotLabel,
    readingFocus:
      parsed.slotReadingFocuses?.[idx] || `${slotLabel}對應「${coreQuestion}」的牌義重點`
  }));

  const userDialogueSummary = messages
    .filter((m) => m.role === 'user' && String(m.text || '').trim())
    .map((m) => String(m.text).trim())
    .join('；');

  const drawBrief = {
    coreQuestion,
    knownContext: (parsed.knownContext || '').trim() || userDialogueSummary || undefined,
    questionCategory: parsed.questionCategory || 'timeline',
    userConcerns: concerns,
    emotionalTone: parsed.emotionalTone || '平靜等待牌面指引',
    spreadId: spreadKey,
    spreadName: spreadInfo.name,
    spreadReason: parsed.spreadReason || `以「${spreadInfo.name}」清楚梳理你的問題。`,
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

function extractCardSymbolismMaterial(cardKnowledge) {
  if (!cardKnowledge) return null;
  const elements = Array.isArray(cardKnowledge.elements)
    ? cardKnowledge.elements.slice(0, 4).map((el) => {
        const syms = Array.isArray(el.symbolism) ? el.symbolism.slice(0, 3).join(', ') : '';
        return syms ? `${el.label}: ${el.visual_fact} (${syms})` : `${el.label}: ${el.visual_fact}`;
      })
    : [];
  const relations = Array.isArray(cardKnowledge.visual_relations)
    ? cardKnowledge.visual_relations.slice(0, 2)
    : [];
  const tensions = Array.isArray(cardKnowledge.dominant_tensions)
    ? cardKnowledge.dominant_tensions.slice(0, 2)
    : undefined;

  return {
    ...(tensions?.length ? { tensions } : {}),
    ...(relations.length ? { relations } : {}),
    elements
  };
}

function extractCompactVisualCue(cardKnowledge) {
  if (!cardKnowledge || !Array.isArray(cardKnowledge.elements)) return undefined;
  const cues = cardKnowledge.elements
    .slice(0, 2)
    .map((el) => el.visual_fact)
    .filter(Boolean);
  return cues.length > 0 ? cues.join(' ') : undefined;
}

function formatCompactDialogueTranscript(consultationMessages) {
  if (!Array.isArray(consultationMessages)) return '';
  return consultationMessages
    .filter((m) => {
      if (!m || (m.role !== 'user' && m.role !== 'assistant')) return false;
      const t = String(m.text || '').trim();
      if (!t) return false;
      // 略過固定制式開場迎賓白，節省不影響語意的重複輸入 Token
      if (m.role === 'assistant' && t.startsWith('歡迎來到星光帳篷，我是索拉雅')) return false;
      return true;
    })
    .map((m) => `${m.role === 'user' ? '問卜者' : '索拉雅'}：${String(m.text).trim()}`)
    .join('\n');
}

function normalizeEscapedNewlines(text) {
  return String(text || '')
    .replace(/\\r\\n|\\n|\\r/g, '\n')
    .replace(/\r\n?/g, '\n')
    .trim();
}

function sanitizeReadingPayload(parsed) {
  if (!parsed || typeof parsed !== 'object') return parsed;
  for (const key of ['openingLine', 'directAnswer', 'spreadMessage', 'transitionWhisper', 'futureDirection']) {
    if (typeof parsed[key] === 'string') {
      parsed[key] = normalizeEscapedNewlines(parsed[key]);
    }
  }
  if (Array.isArray(parsed.actionSteps)) {
    parsed.actionSteps = parsed.actionSteps.map((step) =>
      step && typeof step === 'object'
        ? {
            ...step,
            title: typeof step.title === 'string' ? normalizeEscapedNewlines(step.title) : step.title,
            detail: typeof step.detail === 'string' ? normalizeEscapedNewlines(step.detail) : step.detail
          }
        : step
    );
  }
  if (Array.isArray(parsed.concernAnswers)) {
    parsed.concernAnswers = parsed.concernAnswers.map((c) =>
      c && typeof c === 'object'
        ? {
            ...c,
            concern: typeof c.concern === 'string' ? normalizeEscapedNewlines(c.concern) : c.concern,
            answer: typeof c.answer === 'string' ? normalizeEscapedNewlines(c.answer) : c.answer
          }
        : c
    );
  }
  return parsed;
}

/**
 * 處理階段七主解牌（智慧大小牌陣分流）：
 * - 1～3 張簡單牌陣（單張指引、時間之流、身心靈三角）：使用 `gemini-4-hydrogen`（半價且快速，遇忙碌自動保底至 `gemini-4-neon`）
 * - 4～10 張中大型關係／抉擇／破局牌陣：維持旗艦 `gemini-4-neon`，確保複雜脈絡與一體兩面判讀最高準度
 */
export async function handleTarotRead({ payload, env = {}, rwsKnowledge = null }) {
  const apiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '';
  const flagshipReadModel = env.GEMINI_READ_MODEL || 'gemini-4-neon';
  const fastReadModel = env.GEMINI_FAST_READ_MODEL || 'gemini-4-hydrogen';

  const drawBrief = payload?.drawBrief || {};
  const drawnCards = Array.isArray(payload?.drawnCards) ? payload.drawnCards : [];
  if (drawnCards.length === 0) {
    const err = new Error('drawnCards is required');
    err.statusCode = 400;
    throw err;
  }

  const isSimpleSpread = drawnCards.length <= 3;
  const primaryModel = isSimpleSpread ? fastReadModel : flagshipReadModel;

  const cardsMap = rwsKnowledge?.cards || {};
  const drawnCardsWithMaterial = drawnCards.map((dc) => {
    const focus = dc.readingFocus && dc.readingFocus !== dc.slotHint ? dc.readingFocus : undefined;
    return {
      slotIndex: dc.slotIndex,
      slotLabel: dc.slotLabel,
      slotMeaning: dc.slotHint,
      ...(focus ? { readingFocus: focus } : {}),
      cardEnName: dc.cardEnName,
      cardZhName: dc.cardZhName,
      orientation: dc.orientation,
      cardMaterial: extractCardSymbolismMaterial(cardsMap[dc.cardEnName])
    };
  });

  const userDialogueTranscript = formatCompactDialogueTranscript(payload?.consultationMessages);

  const inputContext = JSON.stringify({
    consultation: {
      coreQuestion: drawBrief.coreQuestion,
      ...(drawBrief.knownContext ? { knownContext: drawBrief.knownContext } : {}),
      ...(userDialogueTranscript ? { userDialogueTranscript } : {}),
      questionCategory: drawBrief.questionCategory,
      userConcerns: drawBrief.userConcerns,
      spreadId: drawBrief.spreadId,
      spreadName: drawBrief.spreadName
    },
    drawnCards: drawnCardsWithMaterial
  });

  const readModelChain = isSimpleSpread
    ? [
        { model: primaryModel, thinking: 'low', timeoutMs: 55000 },
        { model: flagshipReadModel, thinking: 'low', timeoutMs: 75000, retryDelayMs: 1000 }
      ]
    : [
        { model: flagshipReadModel, thinking: 'low', timeoutMs: 75000 },
        { model: flagshipReadModel, thinking: 'low', timeoutMs: 75000, retryDelayMs: 1200 }
      ];

  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    geminiFetch: env.__geminiFetch,
    modelChain: readModelChain,
    systemInstruction: STAGE3_SYSTEM_PROMPT,
    inputText: inputContext,
    schema: READING_RESPONSE_JSON_SCHEMA
  });

  if (Array.isArray(parsed.cardReadings)) {
    parsed.cardReadings = drawnCards.map((src, idx) => {
      const matched =
        parsed.cardReadings.find((cr) => cr && cr.slotIndex === idx) ||
        parsed.cardReadings[idx] ||
        {};
      return {
        slotIndex: idx,
        slotLabel: src.slotLabel || '',
        cardId: src.cardId || '',
        cardEnName: src.cardEnName || '',
        cardZhName: src.cardZhName || '',
        orientation: src.orientation || 'upright',
        keyPoint: normalizeEscapedNewlines(matched.keyPoint || ''),
        plainExplanation: normalizeEscapedNewlines(matched.plainExplanation || '')
      };
    });
  }

  return {
    readingResult: sanitizeReadingPayload(parsed),
    meta: { modelUsed, interactionId }
  };
}

const STAGE4_FOLLOWUP_SYSTEM_PROMPT = `你是星光帳篷裡的塔羅占卜師「索拉雅（Soraya）」。你剛剛已經為問卜者完成了牌陣解讀，現在問卜者看著桌上同一組牌，向你提出延伸追問（followUpQuestion）。

【延伸追問六大守則】
1. 嚴格鎖定原始背景情境＋即時吸收新補充事實（Context Lock & Dynamic Calibration）：
   - 回答前請先確認 consultation 中的 coreQuestion、knownContext、userDialogueTranscript 以及 previousFollowUps，牢牢記住問卜者的真實處境（例如：單身找新對象、曖昧互動、惡質孽緣撕破臉、或職涯抉擇），絕不可套用錯位情境的話術。
   - 【關鍵動態校正】：若問卜者在追問中補充或更正了先前沒講到的真實互動現況（例如糾正「之前有安撫，現在沒有安撫了，現在是廝殺」、「其實對方對我很壞、我很恨他」等），**一律以問卜者最新親口說明的真實事實為最高準則**！請立刻依此新事實切換桌上同一組牌的「一體兩面」牌義重新對焦（例如在反目廝殺脈絡下，《力量》正位代表對方冷靜壓制與拿捏手腕而非溫柔體貼；《權杖十》代表硬拼爭輸贏只會變成自己扛下所有消耗的慘勝，果斷切斷不陪對方纏鬥才是真正的贏），直接正面回答問卜者的新問題，絕不可死守主解牌中與新事實矛盾的舊推論。
2. 追問有幾個子問題，就逐一正面回答、絕不偏題：
   - 請仔細拆解 followUpQuestion 裡問到的每一個重點，每一個點都要直接給出明確具體的白話答案（例如問「地點場合與誰主動」就兩項都明確回答；問「現在廝殺最後誰會贏」就直接點破正面硬拼誰會吃虧、怎麼做才會真正贏），不可漏答或答非所問。
3. 緊扣桌上這組牌的真實畫面要素與一體兩面牌義推導：
   - 不重新抽牌，請從已抽出各牌的畫面場景、人物控制／防禦／承擔姿態與牌位角色直接推導答案（正位代表能量強勢主導，在衝突對立中須解為控制、壓制、自我捍衛或過度負荷，不可機械套用溫柔善意）。
4. 遇到塔羅極限問題時誠實轉化：
   - 若問卜者追問精確姓名文字、精準日期幾點幾分或彩券號碼等超出塔羅範疇的問題，第一句先溫和直白說明塔羅無法直接顯示特定文字或數字，接著立刻從牌面給出最實用的辨識線索（如對方的性格氣質、相處感覺、出現管道）。
5. 單純、直白、溫和、不腦補：
   - 若問卜者並未更正現況，立場則與主解牌結論（initialReadingSummary）保持一致；不使用「或許你…、可能對方…」憑空腦補未提劇本，也不寫空泛官腔詞。控制在 1～2 個清晰好讀的短段落（約 90～200 字）。
6. mood（條漫神情鏡位）：依本次回答語氣挑選最貼切的一個鏡位代號（明確給結論選 firm_closeup、低頭拆解牌面場景選 look_cards_solemn 或 hand_touch_card、提醒風險選 hesitant_side 或 solemn_medium、點出保留或防備態度選 reserved_over_shoulder、溫和安撫選 empathetic_sigh 或 gentle_warm、具體做法叮嚀選 lean_whisper、點出機會與轉機選 insight_spark）。`;

const FOLLOWUP_RESPONSE_JSON_SCHEMA = {
  type: 'object',
  required: ['reply', 'mood'],
  properties: {
    reply: { type: 'string' },
    mood: { type: 'string', enum: WEBTOON_MOOD_ENUM }
  }
};

function isHighComplexityFollowUp(question, drawnCards) {
  if (drawnCards.length <= 3) return false;
  const q = String(question || '').trim();
  // 若追問涉及翻盤糾正現況、高衝突孽緣對立、多子問題同時提問，或字數較長，自動升規由 gemini-4-neon 處理
  if (q.length >= 24) return true;
  if (/其實|不是|沒有|現在是|廝殺|恨|外遇|第三者|劈腿|誰會贏|地點|場合|誰主動|還是/.test(q)) {
    return true;
  }
  const clauseCount = q.split(/[，,？?、；;]/).filter((s) => s.trim().length >= 2).length;
  return clauseCount >= 2;
}

/**
 * 處理階段七延伸追問（無損去重瘦身 ＋ 智慧分流）：
 * - 將已抽牌面、精簡視覺線索與主解牌逐牌結論合併為單一緊湊陣列，消除重複英文素材（省下逾 50% 輸入 Token）
 * - 單純單點追問走 `gemini-4-hydrogen`（快且半價）；涉及現況翻盤、多子題或高衝突關係追問自動走 `gemini-4-neon`
 */
export async function handleTarotFollowUp({ payload, env = {}, rwsKnowledge = null }) {
  const apiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY || '';
  const flagshipReadModel = env.GEMINI_READ_MODEL || 'gemini-4-neon';
  const fastReadModel = env.GEMINI_FAST_READ_MODEL || 'gemini-4-hydrogen';

  const question = String(payload?.question || '').trim();
  const drawBrief = payload?.drawBrief || {};
  const drawnCards = Array.isArray(payload?.drawnCards) ? payload.drawnCards : [];
  const readingResult = payload?.readingResult || {};
  const followUpHistory = Array.isArray(payload?.followUpHistory) ? payload.followUpHistory : [];

  if (!question) {
    const err = new Error('question is required');
    err.statusCode = 400;
    throw err;
  }

  const useFlagship = isHighComplexityFollowUp(question, drawnCards);
  const primaryFollowUpModel = useFlagship ? flagshipReadModel : fastReadModel;

  const cardsMap = rwsKnowledge?.cards || {};
  const initialCardReadings = Array.isArray(readingResult.cardReadings)
    ? readingResult.cardReadings
    : [];

  // 合併牌位、牌名、精簡畫面線索與主解牌單張結論，不再重複傳送整包冗長英文圖鑑與兩份卡牌陣列
  const cardsOnTable = drawnCards.map((dc, idx) => {
    const cr = initialCardReadings[idx] || {};
    const visualCue = extractCompactVisualCue(cardsMap[dc.cardEnName]);
    return {
      slot: dc.slotLabel,
      role: dc.slotHint,
      card: `${dc.cardZhName} (${dc.orientation})`,
      ...(visualCue ? { visualCue } : {}),
      ...(cr.keyPoint ? { keyPoint: cr.keyPoint } : {}),
      ...(cr.plainExplanation ? { explanation: cr.plainExplanation } : {})
    };
  });

  const userDialogueTranscript = formatCompactDialogueTranscript(payload?.consultationMessages);

  const inputContext = JSON.stringify({
    consultation: {
      coreQuestion: drawBrief.coreQuestion,
      questionCategory: drawBrief.questionCategory,
      ...(drawBrief.knownContext ? { knownContext: drawBrief.knownContext } : {}),
      ...(userDialogueTranscript ? { userDialogueTranscript } : {}),
      ...(Array.isArray(drawBrief.userConcerns) ? { userConcerns: drawBrief.userConcerns } : {}),
      spreadName: drawBrief.spreadName
    },
    cardsOnTable,
    initialReadingSummary: {
      directAnswer: readingResult.directAnswer || '',
      spreadMessage: readingResult.spreadMessage || '',
      futureDirection: readingResult.futureDirection || '',
      actionSteps: readingResult.actionSteps || []
    },
    ...(followUpHistory.length > 0 ? { previousFollowUps: followUpHistory } : {}),
    followUpQuestion: question
  });

  const followUpModelChain = useFlagship
    ? [
        { model: flagshipReadModel, thinking: 'low', timeoutMs: 65000 },
        { model: flagshipReadModel, thinking: 'low', timeoutMs: 65000, retryDelayMs: 1200 }
      ]
    : [
        { model: primaryFollowUpModel, thinking: 'low', timeoutMs: 50000 },
        { model: flagshipReadModel, thinking: 'low', timeoutMs: 65000, retryDelayMs: 1000 }
      ];

  const { parsed, modelUsed, interactionId } = await callGeminiInteractionJson({
    apiKey,
    geminiFetch: env.__geminiFetch,
    modelChain: followUpModelChain,
    systemInstruction: STAGE4_FOLLOWUP_SYSTEM_PROMPT,
    inputText: inputContext,
    schema: FOLLOWUP_RESPONSE_JSON_SCHEMA
  });

  return {
    reply: normalizeEscapedNewlines(parsed?.reply || ''),
    mood: parsed?.mood || 'gentle_warm',
    meta: { modelUsed, interactionId }
  };
}
