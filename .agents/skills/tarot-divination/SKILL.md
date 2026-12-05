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
  使用者輸入初始問題
   ├─ 若太廣泛／模糊／宿命是非題 ➔ status: "clarifying"
   │    索拉雅以溫暖口語繁中同理回應，一次只追問「1 個」關鍵問題（最多追問 3 輪）
   └─ 當具備「具體主體處境＋核心探索焦點」 ➔ status: "ready"
        產出濃縮後的 crystallizedQuestion + recommendedSpreadId + spreadReason
          │
          ▼
[階段二：3D 牌桌洗牌與連續慢拉抽牌]
  鎖定 recommendedSpreadId 對應的牌陣（1～10 張，共 10 大牌陣）
   ➔ 78 張牌打散搓洗（保留真實空間拓撲順序與正逆位）
   ➔ 收攏展開為多排微弧階梯牌列
   ➔ 依各牌位引導，按住卡牌拉出達 0.75 牌高亮起金框後放開逐張抽出
          │
          ▼
[階段三：暗場聚光燈逐張近看翻牌]
  抽出動畫與剩餘牌組收空動畫完整播畢後，進入暗場聚光燈
   ➔ 逐張拿近眼前翻開，即時顯示 card_meanings_zh.json 正逆位繁中一句話短牌義
          │
          ▼
[階段四：索拉雅視覺細節整合解牌]
  結合 crystallizedQuestion + 牌陣牌位意義 + 抽中卡牌正逆位 + RWS 視覺元素庫
   ➔ 挑出關鍵畫面細節與跨牌呼應，輸出溫暖口語繁中結構化解讀（summary / observations / interpretation / advice）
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

## 品質檢核清單（Validation Checklist）

在實作或測試 AI 問診與解牌時，請確認滿足以下條件：
- [ ] **不放行空泛提問**：輸入「我想算感情」「看工作」「最近運勢」時，必須回傳 `status: "clarifying"` 並溫柔追問具體處境，不可直接開牌。
- [ ] **不重複盤問已明確提問**：輸入已包含對象／處境與核心焦點時，第 1 輪即回傳 `status: "ready"`，零多餘追問。
- [ ] **純文字真人聊天感**：每次追問僅問 1 個關鍵問題（2～3 句內），無列點問卷、無中英夾雜，且最多追問 3 輪必定協助收斂定題。
- [ ] **牌陣 ID 嚴格對齊**：`recommendedSpreadId` 必定屬於 `src/spreads.js` 定義的合法牌陣 ID。
- [ ] **零幻覺視覺解牌**：所有牌面細節描寫（`observations`）必須出自該張牌於 `references/knowledge/*.json` 內的真實 `visual_elements_v2` 或 `golden_case_v3`。
