---
name: tarot-divination
description: >-
  Complete Tarot consultation, question clarification, spread selection, and RWS
  visual card reading skill (persona: Soraya 索拉雅). Use this skill whenever
  designing, implementing, testing, or executing Tarot question clarification
  dialogues, AI spread recommendations, or Rider-Waite-Smith card readings in
  tarot-app.
---

# 塔羅問診釐清、選牌陣與視覺解牌技能（Soraya Tarot Divination Skill）

本技能封裝了塔羅占卜師「索拉雅（Soraya）」從**占卜前純文字問診釐清問題 ➔ 智能選配牌陣 ➔ 3D 洗牌抽牌翻牌 ➔ 牌面視覺細節深度解牌**的完整規範與 78 張偉特塔羅（RWS）知識庫。

---

## 完整占卜四階段流程（End-to-End Flow）

```text
[階段一：純文字聊天問診釐清]
  使用者輸入初始問題（或點擊「直接抽牌」跳過問診）
   ├─ 點擊「直接抽牌」 ➔ 自動產生每日運勢 DrawSessionBrief
   │    固定採用 single_guidance_1（單張指引牌陣），核心問題：「今日整體運勢與當下最需要注意的事為何？」
   ├─ 若提問太廣泛／模糊／宿命是非題 ➔ status: "clarifying"
   │    索拉雅以溫暖口語繁中同理回應，一次只追問「1 個」關鍵問題（最多追問 3 輪）
   └─ 當具備「具體主體處境＋核心探索焦點」 ➔ status: "ready"
        產出標準交接物件 drawBrief (DrawSessionBrief)：
        包含 coreQuestion（核心問題）、userConcerns（使用者可能的疑慮清單）、
        emotionalTone（情緒脈絡）、spreadId / spreadName / spreadReason（使用牌陣與理由）、
        slotFocusMap（各牌位針對此問題的觀察重點）
          │
          ▼
[階段二：3D 牌桌洗牌與連續慢拉抽牌]
  前端接收 drawBrief，鎖定 spreadId 對應的牌陣（1～10 張，共 10 大牌陣）
   ➔ 注入意念頁顯示 drawBrief.coreQuestion 引導默念
   ➔ 78 張牌打散搓洗（保留真實空間拓撲順序與正逆位）
   ➔ 收攏展開為多排微弧階梯牌列
   ➔ 依各牌位引導，按住卡牌拉出達 0.75 牌高亮起金框後放開逐張抽出
          │
          ▼
[階段三：暗場聚光燈逐張近看翻牌]
  抽出動畫與剩餘牌組收空動畫完整播畢後，進入暗場聚光燈
   ➔ 每張牌落地瞬間由上而下浮現金框、再浮現牌位名稱，全部到位後逐張拿近翻開
          │
          ▼
[階段四：索拉雅視覺細節整合解牌]
  前端組裝 ReadingRequestPayload = { drawBrief, drawnCards } 送交 AI 解牌
   ➔ 結合 drawBrief.coreQuestion + drawBrief.userConcerns + 抽中卡牌正逆位 + RWS 視覺元素庫
   ➔ 挑出關鍵畫面細節與跨牌呼應，溫柔回應核心問題並化解潛在疑慮（summary / observations / interpretation / advice）
```

---

## 參考文件與知識庫索引（Progressive Disclosure References）

實作或調整對應環節時，請按需讀取以下專用規範與資料檔：

1. **階段一：模糊問題純文字問診與收斂規範**
   - [stage1-clarification-prompt.md](./references/stage1-clarification-prompt.md)：包含「明確問題三要素判準」、「一次一問＆最多三輪上限守則」、階段一 System Prompt、`clarify_and_select_spread` JSON Schema，以及感情／轉職／合夥等標準多輪對話範例。
2. **階段二：10 大牌陣大全與選配決策樹**
   - [stage2-spread-catalog.md](./references/stage2-spread-catalog.md)：對齊 `src/spreads.js` 完整實作啟用的 **10 大牌陣**（`single_guidance_1`、`time_flow_3`、`mind_body_spirit_3`、`four_elements_4`、`relationship_mirror_4`、`two_paths_5`、`shadow_work_5`、`horseshoe_7`、`venus_love_8`、`celtic_cross_10`）牌位定義、空間排列、問題類型與議題深度選配決策樹。
3. **階段三／四：索拉雅視覺細節解牌規範**
   - [stage3-visual-reading-prompt.md](./references/stage3-visual-reading-prompt.md)：包含按需注入單張知識（避免載入整副 1MB JSON）、One-Shot Golden Example 挑選、階段三 System Prompt 與 `tarot_reading` JSON Schema。
4. **78 張偉特塔羅知識庫（`./references/knowledge/`）**
   - [card_meanings_zh.json](./references/knowledge/card_meanings_zh.json)：78 張牌正逆位繁體中文一句話牌義（用於翻牌當下即時展示）。
   - [tarot_reading_method.json](./references/knowledge/tarot_reading_method.json) ＆ [visual_attention_rules.json](./references/knowledge/visual_attention_rules.json)：12 步解牌法與視覺焦點評分規則。
   - 牌面視覺元素詳解：[major_arcana.json](./references/knowledge/major_arcana.json)、[wands.json](./references/knowledge/wands.json)、[cups.json](./references/knowledge/cups.json)、[swords.json](./references/knowledge/swords.json)、[pentacles.json](./references/knowledge/pentacles.json)。

---

## 跨階段標準資料溝通契約（AI ↔ 抽牌階段 Handoff Protocol）

前後端（及 AI 問診引擎 `src/sorayaEngine.js` 與 3D 牌桌 `src/main.js`）統一採用以下兩份 JSON 契約溝通：

### 1. AI 問診歸納 ➔ 交付抽牌階段：`DrawSessionBrief`（`drawBrief`）
當問診完成（`status === "ready"`）或點擊「直接抽牌」時，AI 歸納輸出此結構供 3D 洗牌抽牌與後續解牌使用：
```json
{
  "coreQuestion": "同時拿到新創與大公司的 Offer，兩條路各自的發展過程與最終結果為何？",
  "questionCategory": "choice",
  "userConcerns": [
    "擔心新創風險過高缺乏穩定保障",
    "害怕留在大公司錯失職涯突破與成長空間"
  ],
  "emotionalTone": "站在兩難路口反覆權衡，渴望看清利弊後安心下決定",
  "spreadId": "two_paths_5",
  "spreadName": "二擇一抉擇牌陣",
  "spreadReason": "能同時對照兩個選項各自的經歷過程與最終局勢。",
  "slotFocusMap": [
    { "slotIndex": 0, "slotLabel": "抉擇核心", "readingFocus": "此次選擇背後真正最在意的底層價值" },
    { "slotIndex": 1, "slotLabel": "選項 A 過程", "readingFocus": "選擇新創近期將經歷的適應與變化" },
    { "slotIndex": 2, "slotLabel": "選項 B 過程", "readingFocus": "選擇大公司近期將經歷的環境與節奏" },
    { "slotIndex": 3, "slotLabel": "選項 A 結果", "readingFocus": "新創路線帶來的長遠收穫與局勢" },
    { "slotIndex": 4, "slotLabel": "選項 B 結果", "readingFocus": "大公司路線帶來的長遠收穫與局勢" }
  ]
}
```
- **「直接抽牌」預設契約**：若使用者不經問診直接點擊右上角「直接抽牌」，固定產生 `spreadId: "single_guidance_1"`、`questionCategory: "daily"`、`coreQuestion: "今日整體運勢與當下最需要注意的事為何？"` 的 `DrawSessionBrief`。

### 2. 抽牌翻牌完成 ➔ 送交 AI 解牌階段：`ReadingRequestPayload`
當使用者在 3D 牌桌抽完並翻開全部牌面後，前端將原封保留的 `drawBrief` 與實際抽出的 `drawnCards` 一併送入解牌 API：
```json
{
  "drawBrief": { "...同上 DrawSessionBrief..." },
  "drawnCards": [
    {
      "slotIndex": 0,
      "slotLabel": "抉擇核心",
      "slotHint": "面對這個選擇時你最核心的內在動機",
      "readingFocus": "此次選擇背後真正最在意的底層價值",
      "cardId": "major_06_lovers",
      "cardEnName": "The Lovers",
      "cardZhName": "戀人",
      "orientation": "upright"
    }
  ]
}
```
（註：`orientation` 值為 `"upright"` | `"reversed"` | `"crossed"`，其中 `"crossed"` 專用於塞爾特十字第 2 張橫置交錯牌。）

### 3. AI 白話實用解牌 ➔ 回傳前端對話框與詳細結果書頁：`ReadingResponsePayload`
嚴格採用**「白話實用五步解牌框架（診斷問題核心 ➔ 說明目前狀態 ➔ 預見好事與挑戰 ➔ 具體動詞行動步驟 ➔ 牌面生活比喻）」**，完全禁用大／小阿爾克那、四元素缺失、能量外顯／內縮等塔羅專有名詞（完整 JSON Schema 詳見 [stage3-visual-reading-prompt.md](./references/stage3-visual-reading-prompt.md)）：
```json
{
  "coreIssue": "一針見血用 2～3 句白話點破問題到底出在哪個核心盲點",
  "currentSituation": "用 2 段白話（\\n\\n 分段）說明你目前的真實感受，以及對方立場或當前局勢",
  "upcomingGood": [
    "接下來可能遇到的好事、轉機或有利條件 1",
    "接下來可能遇到的好事、轉機或有利條件 2"
  ],
  "upcomingChallenges": [
    "接下來要留意的挑戰、摩擦地雷或壞狀況 1",
    "接下來要留意的挑戰、摩擦地雷或壞狀況 2"
  ],
  "actionSteps": [
    {
      "title": "動詞開頭的具體做法標題（4～12 字）",
      "detail": "今天或這週就能照著做的生活化具體做法"
    }
  ],
  "keyReminder": "溫暖踏實的一句收尾定心話",
  "concernAnswers": [
    {
      "concern": "擔心新創風險過高缺乏穩定保障",
      "answer": "用白話直接給出清楚回應"
    }
  ],
  "cardReadings": [
    {
      "slotIndex": 0,
      "slotLabel": "抉擇核心",
      "cardId": "major_06_lovers",
      "cardEnName": "The Lovers",
      "cardZhName": "戀人",
      "orientation": "upright",
      "plainHeadline": "這張牌在此位置的一句白話重點",
      "visualMetaphor": "結合真實牌面畫面打一個好懂的生活比喻（零幻覺、零術語）",
      "positionAdvice": "這張牌在此位置給使用者的一句具體提醒"
    }
  ]
}
```

---

## 品質檢核清單（Validation Checklist）

在實作或測試 AI 問診與解牌時，請確認滿足以下條件：
- [ ] **不放行空泛提問**：輸入「我想算感情」「看工作」「最近運勢」時，必須回傳 `status: "clarifying"` 並溫柔追問具體處境，不可直接開牌。
- [ ] **不重複盤問已明確提問**：輸入已包含對象／處境與核心焦點時，第 1 輪即回傳 `status: "ready"`，零多餘追問。
- [ ] **純文字真人聊天感**：每次追問僅問 1 個關鍵問題（2～3 句內），無列點問卷、無中英夾雜，且最多追問 3 輪必定協助收斂定題。
- [ ] **牌陣 ID 嚴格對齊**：`recommendedSpreadId` 必定屬於 `src/spreads.js` 定義的合法牌陣 ID。
- [ ] **零幻覺視覺解牌**：所有牌面細節描寫（`observations`）必須出自該張牌於 `references/knowledge/*.json` 內的真實 `visual_elements_v2` 或 `golden_case_v3`。
