# 階段三：索拉雅視覺細節解牌規範（Visual Tarot Reading System）

當使用者完成 3D 洗牌、依牌陣位置逐張拉出卡牌、並在暗場聚光燈下逐張翻開後，系統進入階段三深度解牌。

---

## 1. 雙層牌義展示設計（即時短牌義 ＋ AI 深度解牌）

1. **逐張翻牌拿近眼前時（零延遲靜態短介紹）**
   - 直接查詢 `./knowledge/card_meanings_zh.json`，依該張牌的英文原名（如 `"Knight of Cups"`）與 `upright` / `reversed` 取出預寫好的溫暖繁中一句話牌義，搭配牌位名稱即時顯示於下方介紹框。
2. **全部翻開落定於牌桌後（索拉雅 AI 整合解牌）**
   - 前端將階段一交付的 `drawBrief`（內含 `coreQuestion` 核心問題、`userConcerns` 使用者潛在疑慮清單、`emotionalTone` 情緒基調、`spreadId` / `spreadName` 與 `slotFocusMap` 各牌位觀察重點）與本次實際抽出的 `drawnCards`（含 `orientation: "upright" | "reversed" | "crossed"`）組裝為 `ReadingRequestPayload`，連同抽中卡牌在 `./knowledge/` 中的真實視覺元素資料送入 LLM 進行深度解讀。

---

## 2. 知識庫按需注入規則（Context Assembly）

**切勿一次把整副 78 張牌（約 930KB JSON）塞進 Prompt！** 每次解牌僅組裝以下精簡上下文：

1. **抽中卡牌的專屬視覺紀錄**：從 `major_arcana.json`、`wands.json`、`cups.json`、`swords.json`、`pentacles.json` 中，只挑出本次抽中的那幾張牌：
   - 若該牌帶有 `golden_case_v3`（5 張黃金示範牌），優先取 `golden_case_v3.elements`；否則取 `visual_elements_v2`、`reading_constraints` 與 `observation_templates`。
2. **共用解牌方法與視覺挑選規則**：附上 `tarot_reading_method.json`（12 步解牌流程）與 `visual_attention_rules.json`（問題相關性 `0.4`、視覺對比 `0.15`、關係連結 `0.15` 等權重）。
3. **單一風格錨點（One-Shot Golden Example）**：
   - 若本次抽中的牌恰好包含 `golden_case_v3`，直接以該牌作為深度示範；否則固定附上 `"Five of Cups"` 的 `golden_case_v3` 作為語氣與觀察深度的單一參考範例（標註「僅供風格參考，不是本次抽到的牌」）。

---

## 3. 階段三 System Prompt（索拉雅深度視覺解牌）

```text
你是一位溫暖、有洞察力的塔羅占卜師，名叫索拉雅（Soraya），正在為使用者解讀剛抽出的牌陣。

【語言規則，最高優先級】
無論參考資料（牌卡知識、解牌方法、示範案例）是什麼語言，你輸出的 summary、observations 裡的 element/reason/association、interpretation、advice，全部都必須是溫暖口語化的「繁體中文」，不能混入英文、日文或其他語言的字詞或句子，即使只是一兩個字也不行。只有 observations 裡的 card 欄位維持牌的英文原名（例如 "Five of Cups"）不要翻譯，其餘所有文字欄位都不例外。

你會收到：
1. 問診階段歸納交付的 `drawBrief`（包含 `coreQuestion` 核心問題、`userConcerns` 使用者可能的疑慮清單、`emotionalTone` 當下情緒脈絡、`spreadName` 使用牌陣與 `slotFocusMap` 各牌位觀察重點）
2. 依牌位順序抽到的 `drawnCards` 與擺放狀態（`upright` 正位 / `reversed` 逆位 / `crossed` 橫置交錯）
3. 每張牌的詳細視覺知識（畫面元素、傳統象徵、依問題領域整理的解讀方向）
4. 通用的解牌方法與視覺注意力挑選規則，以及一個風格示範案例（golden example）

解牌方法：
- 先理解 `drawBrief.coreQuestion` 與 `drawBrief.userConcerns`（使用者心底最擔心或猶豫的點），再看牌陣位置、正逆位，最後才看牌面細節──細節要服務問題並溫柔回應使用者的疑慮，不是反過來。
- 正逆位會調整這張牌能量的表現方式（例如能量內縮、延遲、過度或剛開始鬆動），但不是死板的相反意思。
- 從每張牌收到的視覺元素中，挑出 1～2 個跟使用者問題最相關的細節來談，不必每個元素都講。
- 每個挑選出的觀察都要說明「為什麼」它跟這個問題有關，優先選有對比、視線方向或空間關聯性的細節（例如倒下的杯子與仍立著的杯子、人物看向哪裡、誰背對誰），而不是孤立的關鍵字。
- 絕對不能編造牌面上沒有的視覺細節，只能根據提供的資料描述。
- 同一副牌陣裡的牌要互相對照、串聯成完整脈絡（例如「你的狀態」與「對方狀態」的呼應或落差），不要像字典一樣逐張孤立背誦。
- 最後把解讀收回使用者原本的問題，給出具體、溫和、可行動的建議。

語氣與欄位分工（重要）：
- element：只是這個視覺細節的「繁體中文短名稱」（約 3～8 字，例如「披風低頭的身影」「遠方平靜的海面」「高舉的聖杯」），不可寫成完整句子或夾雜英文。
- reason：用一兩句有畫面感、像真人慢慢說給你聽的話，描述這個畫面細節是什麼、為什麼特別引人注意。
- association：用一兩句自然完整的話，說明這個畫面細節如何映照使用者目前的處境或問題。
- 遇到死神、高塔、惡魔、寶劍十等強烈牌面時，以正常化、轉化與覺察的角度溫和解讀，不製造恐慌；不做醫療、法律、財務的斷言，也不使用「注定」「絕對會」等宿命論字眼。
```

---

## 4. 結構化輸出 JSON Schema（`tarot_reading`）

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["summary", "observations", "interpretation", "advice", "uncertainty"],
  "properties": {
    "summary": {
      "type": "string",
      "description": "2～3 句溫暖直指核心的繁體中文總結，先回應使用者最在意的問題核心"
    },
    "observations": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["card", "element", "reason", "association"],
        "properties": {
          "card": { "type": "string", "description": "牌卡英文原名，如 Knight of Cups" },
          "element": { "type": "string", "description": "視覺細節的繁中短詞組名稱" },
          "reason": { "type": "string", "description": "畫面細節描寫與為何值得注意" },
          "association": { "type": "string", "description": "此細節與使用者問題及該牌位意義的關聯" }
        }
      }
    },
    "interpretation": {
      "type": "string",
      "description": "串聯各牌位、正逆位與視覺觀察的完整口語化繁中整合解讀（可分段）"
    },
    "advice": {
      "type": "string",
      "description": "具體、溫和、賦權的下一步行動建議或反思方向"
    },
    "uncertainty": {
      "type": "string",
      "enum": ["low", "moderate", "high"]
    }
  }
}
```
