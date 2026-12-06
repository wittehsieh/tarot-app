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

本技能定義占卜師「索拉雅（Soraya）」從**占卜前問診釐清問題 ➔ 選配牌陣 ➔ 單牌展示期間背景啟動 `gemini-4-neon` 解牌 ➔ 單純、直白、清晰、溫和的結構化解牌**完整規範。

---

## 一、核心設計原則（Core Principles）

1. **不猜測、不腦補（Zero Speculation）**
   - 解牌時不揣測問卜者未提及的過往事件、他人私下動機或生活劇本，不使用「或許你曾經……」「對方心裡大概在想……」這類臆測語氣。
   - 所有結論一律嚴格從**「抽出卡牌本身的畫面要素與象徵含義」＋「該牌所在的牌陣位置定義」**直接對應回問卜者的問題。
2. **單純、直白、清晰、溫和（Simple, Direct, Clear & Gentle）**
   - 使用普通人一聽就懂的日常白話，不堆砌塔羅專有名詞（如大小阿爾克那、四元素缺失等），也不用艱澀詞彙。
   - **禁止套疊邏輯與多層隱喻修辭**：以短句為主，一句話講清楚一個重點，不寫彎彎繞繞的散文長句。
   - 語氣保持溫和、平實、安定，不恐嚇、不武斷貼標籤。
3. **零範例綁架、素材驅動（Material-Driven）**
   - System Prompt 不放對話或句型範例，避免 AI 照抄套路；改由後端按需注入本次抽出卡牌的真實畫面要素與象徵詞彙（`cardMaterial`），由 `gemini-4-neon` 依牌陣結構自然對應出答案。
4. **單牌展示階段背景預先解牌（Background Prefetch on Draw Completion）**
   - 使用者抽齊最後一張牌進入單牌揭曉（Stage 6）的瞬間，前端立即在背景送出 `/api/read` 交由旗艦模型 `gemini-4-neon` 解牌，利用翻牌觀看時間重疊等待時間。

---

## 二、完整流程與資料契約（End-to-End Handoff Protocol）

### 1. 階段一：問診釐清與選牌陣（`/api/consult` ➔ `DrawSessionBrief`）
- 若提問過於籠統，索拉雅以 2～3 句溫和白話追問 1 個關鍵問題（最多 3 輪）。
- 問題明確後回傳 `status: "ready"`，從 10 大牌陣（`single_guidance_1`、`time_flow_3`、`mind_body_spirit_3`、`four_elements_4`、`relationship_mirror_4`、`two_paths_5`、`shadow_work_5`、`horseshoe_7`、`venus_love_8`、`celtic_cross_10`）選出最契合牌陣並產出 `drawBrief`。

### 2. 階段六 ➔ 七：牌面要素與牌陣結構解牌（`/api/read` ➔ `ReadingResponsePayload`）
固定由付費旗艦模型 **`gemini-4-neon`** 執行，回傳以下清晰四段結構與逐張牌解說：

```json
{
  "directAnswer": "【核心解答】2～3 句單純直白的話，綜合整組牌直接回答問卜者的問題。",
  "spreadMessage": "【牌陣揭露的現況脈絡】分為 2 段短白話（以 \\n\\n 分段），順著各牌位與牌面要素含義，清楚說明目前處境與問題關鍵。",
  "futureDirection": "【接下來的發展走向】1～2 段短白話，依未來／結果相關牌位與牌義，直白說明接下來的趨勢、轉機與需要留意的地方。",
  "actionSteps": [
    {
      "title": "簡單明確的做法標題（4～12 字）",
      "detail": "1～2 句普通人馬上聽懂、溫和好執行的具體建議（從牌義直接推導）。"
    }
  ],
  "concernAnswers": [
    {
      "concern": "問卜者在意的具體問題",
      "answer": "1～2 句依據對應牌位與牌義給出的直白回答。"
    }
  ],
  "cardReadings": [
    {
      "slotIndex": 0,
      "slotLabel": "牌位名稱",
      "cardId": "卡牌 ID",
      "cardEnName": "英文牌名",
      "cardZhName": "中文牌名",
      "orientation": "upright | reversed | crossed",
      "keyPoint": "一句話單純直白點出這張牌在此位置的意思（10～22 字）",
      "plainExplanation": "2～3 句短白話：說明這張牌的關鍵畫面要素代表什麼含義，並直接講清楚落在這個牌位對問題揭示了什麼訊息。"
    }
  ]
}
```

---

## 三、參考文件索引

- [stage1-clarification-prompt.md](./references/stage1-clarification-prompt.md)：階段一問診釐清規範。
- [stage2-spread-catalog.md](./references/stage2-spread-catalog.md)：10 大牌陣牌位定義與選配原則。
- [stage3-visual-reading-prompt.md](./references/stage3-visual-reading-prompt.md)：階段三／七 `gemini-4-neon` 單純直白牌義對應 System Prompt 與 JSON Schema。
- `./references/knowledge/`：78 張偉特塔羅畫面要素與象徵含義知識庫。
