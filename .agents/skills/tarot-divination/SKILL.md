---
name: tarot-divination
description: >-
  Complete Tarot consultation, question clarification, spread selection, and RWS
  card-element reading skill (persona: Soraya 索拉雅). Use this skill whenever
  designing, implementing, testing, or executing Tarot question clarification
  dialogues, AI spread recommendations, or Rider-Waite-Smith card readings in
  tarot-app.
---

# 塔羅問診選陣與牌義直白解讀技能（Soraya Tarot Divination Skill）

本技能定義占卜師「索拉雅（Soraya）」從**占卜前問診釐清問題並保留真實背景 ➔ 選配牌陣 ➔ 單牌展示期間背景啟動 `gemini-4-neon` 解牌 ➔ 單純、直白、有明確結論、不重複打太極的結構化解牌**完整規範。

---

## 一、核心設計原則（Core Principles）

1. **結合已知事實、不編造未提劇本（Known Facts In, Zero Speculation Out）**
   - 問診對話中問卜者親口說過的背景與情緒立場（如雙方身分、關係好壞、是留戀還是反目衝突、家庭與工作處境等）會完整傳遞至解牌階段（`knownContext` / `userDialogueTranscript`），屬於**已知事實**，解牌時直接結合回答，不裝作不知道而打太極。
   - 若問卜者詢問「孽緣、想斬斷、痛苦、處不好」卻尚未說明雙方真實互動溫度（是心裡還留戀不捨，還是已反感痛恨／撕破臉衝突），問診階段（Stage 1）會先溫和確認這一個關鍵現況再進入洗牌。
   - 問卜者未提及的過往事件或對話劇本則絕不憑空腦補，不使用「或許你曾經……」「對方心裡大概在想……」這類臆測語氣。
2. **依真實關係溫度判讀牌義「一體兩面」（Contextual Polarity of Card Symbolism）**
   - 塔羅「正位」代表**該牌畫面能量強勢且正在主導局面**，絕不等於「溫柔、善意或還愛著」；必須依關係好壞切換對應面向：
     - **正向／曖昧／留戀脈絡**：《皇后》＝溫柔照顧與情感投入；《力量》＝耐心穩住與包容。
     - **惡質／孽緣／痛恨／衝突對立脈絡**：掌控型正位牌（如《力量》扣住獅嘴、《皇帝》、《魔術師》）落在對立方＝老練的控制手腕、軟硬兼施的壓制拿捏，絕不可誤解為「溫柔體貼」；豐盛坐鎮型正位牌（如《皇后》坐擁領地身置盾牌、《錢幣九》）落在想斷開的問卜者方＝曾經付出夠多、如今看清自我價值收回資源捍衛主權，絕不可硬猜「心軟捨不得」；重擔型牌（如《權杖十》）在正面廝殺中＝硬拼爭輸贏只會陷入獨自扛下所有消耗的慘勝。
   - 延伸追問（Stage 4）中若問卜者補充或更正了最新現況（如糾正「現在已經沒安撫了，正在廝殺」），一律以最新事實為最高準則，動態重新對焦同一組牌的一體兩面牌義作答。
3. **必須下明確結論，禁用抽象官腔詞（Clear Verdict, No Vague Jargon）**
   - 針對問卜者的問題，必須依據牌組給出清楚直白的判斷（例如：對方到底有沒有實際好感？心態是清醒還是暈船？現階段到底該推進、該暫緩，還是該踩煞車守住界線？）。
   - 嚴禁使用「釋出務實的善意、正視現實課題、回歸正道與原則」這類看似什麼都說了卻沒有答案的抽象套話，一律翻成普通人秒懂的白話結論。
4. **建議方向單一明確、主文不重複逐牌報牌名（Consistent Direction & Zero Redundancy）**
   - 整篇分析與具體建議（`actionSteps`）必須順著同一個主方向（該進、該緩、或該守分際），不可前後矛盾。
   - 上半部主文直接講整組牌融合成的人話結論與卡點，不在主文裡逐張報牌名做流水帳翻譯；逐張牌的畫面要素與牌位拆解完整留給最下方的 `cardReadings`。
5. **單純、直白、清晰、溫和 ＆ 單牌階段背景預先解牌**
   - 短句、一層邏輯、日常繁體中文，不用塔羅術語、不用多層套疊的散文隱喻，語氣溫和平實。
   - 抽齊最後一張牌進入單牌揭曉（Stage 6）瞬間，前端立即在背景送出 `/api/read` 交由旗艦模型 `gemini-4-neon` 解牌。

---

## 二、完整流程與資料契約（End-to-End Handoff Protocol）

### 1. 階段一：問診釐清、定題後補充背景與選牌陣（`/api/consult` ➔ `DrawSessionBrief`）
- 若提問過於籠統，索拉雅以 2 句溫和白話追問 1 個關鍵問題（最多 3 輪）。
- 問題明確後回傳 `status: "ready"`，同時保留 `knownContext`（問卜者親口提到的真實背景摘要）與完整的具體疑問句 `userConcerns`，並從 10 大牌陣選出最契合牌陣產出 `drawBrief`。
- 定題後若問卜者點擊「補充背景」（`forceReady: true`），系統會將新補充的資訊完整併入 `knownContext`、`coreQuestion` 與 `userConcerns` 後維持 `status: "ready"`，讓問卜者確認無誤再進入洗牌。

### 2. 階段六 ➔ 七：牌面要素與 14 格條漫動態分鏡解牌（`/api/read` ➔ `ReadingResponsePayload`）與延伸追問（`/api/followup`）
- 固定由付費旗艦模型 **`gemini-4-neon`** 執行主解牌，進入解牌時畫面轉全黑、四層場景整體下移由索拉雅在底部閉眼思考，解牌就緒後變亮睜眼，隨問卜者往上滑逐格浮現 14 格分鏡圖庫對應的條漫畫面；完成後自動存入本機占卜紀錄簿（`localStorage`，最多保留最近 20 筆）。
- 滑至條漫底部開放針對桌上同一組已抽牌陣追問最多 **2 次**（`/api/followup`，正式環境嚴格鎖定 `gemini-4-neon`、絕不靜默退回離線罐頭模板，並強制緊扣原始問診背景 `coreQuestion`／`knownContext`／`userDialogueTranscript` 與已抽牌面要素逐一回答所有子問題；若網路瞬斷則自動重試，仍失敗時保留輸入文字且不扣除追問次數），索拉雅的新回答會在下方直接長出新的條漫格，並同步更新本機紀錄與「複製文字」內容。
- 主解牌回傳以下清晰結構、條漫情緒鏡位（`panelMoods`）與逐張牌解說：

```json
{
  "openingLine": "【睜眼開場短句】索拉雅在底部睜開雙眼時說的第一句溫和開場白（14～30 字）。",
  "directAnswer": "【核心解答】開門見山用 2～3 句白話直接回答核心問題，並一句話點出現在該進、該緩還是該守住界線。",
  "spreadMessage": "【牌陣揭露的現況脈絡】分為 2 段短白話（以 \\n\\n 分段），不逐張報牌名流水帳，第一段直白對比雙方／當下真實心態，第二段直接點破核心矛盾與現實紅線。",
  "transitionWhisper": "【條漫過場輕語】現況與關鍵卡點之間的簡短停頓轉折話（10～22 字）。",
  "futureDirection": "【接下來的發展走向】1～2 段短白話，直白說明若維持現狀會出現什麼具體結果，以及順著指引該往哪個明確方向走。",
  "actionSteps": [
    {
      "title": "方向一致的明確標題（4～12 字）",
      "detail": "1～2 句不自相矛盾、普通人馬上知道怎麼做的具體行動建議。"
    }
  ],
  "concernAnswers": [
    {
      "concern": "問卜者的具體疑問",
      "answer": "1～2 句白話直接給出明確答案，不寫空泛官腔詞。"
    }
  ],
  "panelMoods": {
    "directAnswerMood": "firm_closeup",
    "situationMood": "look_cards_solemn",
    "tensionMood": "hesitant_side",
    "futureMood": "insight_spark",
    "adviceMood": "lean_whisper"
  },
  "cardReadings": [
    {
      "slotIndex": 0,
      "slotLabel": "牌位名稱",
      "cardId": "卡牌 ID",
      "cardEnName": "英文牌名",
      "cardZhName": "中文牌名",
      "orientation": "upright | reversed | crossed",
      "keyPoint": "一句話單純直白點破這張牌在此位置的具體意思（10～22 字）",
      "plainExplanation": "2～3 句短白話：說明這張牌關鍵畫面要素代表什麼，再直接講清楚落在這個牌位揭示了什麼具體訊息。"
    }
  ]
}
```

---

## 三、參考文件索引

- [stage1-clarification-prompt.md](./references/stage1-clarification-prompt.md)：階段一問診釐清規範。
- [stage2-spread-catalog.md](./references/stage2-spread-catalog.md)：10 大牌陣牌位定義與選配原則。
- [stage3-visual-reading-prompt.md](./references/stage3-visual-reading-prompt.md)：階段三／七 `gemini-4-neon` 直白下結論解牌 System Prompt 與 JSON Schema。
- `./references/knowledge/`：78 張偉特塔羅畫面要素與象徵含義知識庫。
