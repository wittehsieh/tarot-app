# 階段三：索拉雅視覺細節解牌規範與詳細解讀回覆契約（Visual Tarot Reading & Response Schema）

當使用者完成 3D 洗牌、依牌陣位置逐張拉出卡牌、並在暗場聚光燈下逐張翻開後，系統進入階段七深度解牌（同時驅動「索拉雅對話框逐段口語解讀」與「詳細結果全畫面占卜書頁」）。

---

## 1. 雙層牌義展示與「12 步判讀法」映射架構

本規範嚴格遵循 `./knowledge/tarot_reading_method.json` 的 **12 步解牌流程（`reading_process`）** 與 `./knowledge/visual_attention_rules.json` 的**視覺注意力加權規則（`scoring` & `salience_boosters`）**，將每一個判讀步驟結構化映射至 AI 回傳的 `ReadingResponsePayload`：

| 判讀步驟順序（`tarot_reading_method.json`） | 核心判讀任務 | 對應 `ReadingResponsePayload` 欄位 |
| :--- | :--- | :--- |
| **1. `analyze_question`** | 解析核心提問、情緒基調與使用者潛在疑慮（`drawBrief`） | `questionAnswer`、`concernResponses[]` |
| **2. `analyze_spread_position`** | 確立每張牌所在牌位賦予的角色定位（`slotLabel` / `readingFocus`） | `cardReadings[i].positionRole` |
| **3. `analyze_orientation`** | 解讀正位／逆位／橫置交錯如何調節能量表現（非死板相反詞） | `cardReadings[i].orientationMeaning` |
| **4. `retrieve_card_knowledge`** | 調取該牌於 `./knowledge/*.json` 的真實象徵基底 | （上下文注入，零幻覺約束） |
| **5. `inspect_visual_elements`** | 檢視畫面具體人物、器物、動物、地景元素 | `cardReadings[i].salientObservations[k].element` |
| **6. `inspect_visual_relations`** | 觀察元素間的空間互動、視線朝向、明暗或倒立對比 | `cardReadings[i].salientObservations[k].visualRelation` |
| **7. `select_salient_observations`** | 依權重（問題相關 `0.4`、對比 `0.15`、空間關係 `0.15`、顯著度 `0.15`、敘事潛力 `0.1`、新穎度 `0.05`）每張挑出 1～2 個最關鍵細節 | `cardReadings[i].salientObservations[]`（1～2 項） |
| **8. `generate_contextual_associations`** | 說明該畫面關係為何映照當事人在此牌位的真實處境 | `cardReadings[i].salientObservations[k].contextualAssociation` ＋ `cardReadings[i].slotSynthesis` |
| **9. `compare_cards_within_spread`** | 盤點全局大阿爾克那／四花色分布與缺失維度，並比對跨牌呼應或張力 | `spreadOverview` ＋ `crossCardComparison` |
| **10. `synthesize_narrative`** | 依該牌陣專屬解讀軸線（時間軸、鏡像軸、雙路線、十字權杖等）串聯完整故事 | `narrativeSynthesis` |
| **11. `return_to_question`** | 收束回核心提問、逐一化解 `userConcerns` 並給出具體可執行建議 | `questionAnswer`、`concernResponses[]`、`actionableAdvice` |
| **12. `state_uncertainty_when_needed`** | 點出未來屬於「能量軌跡而非宿命判決」，說明可控變數與開放彈性 | `uncertainty`（`level` + `note`） |

---

## 2. 知識庫按需注入規則（Context Assembly）

**切勿一次把整副 78 張牌（約 930KB JSON）塞進 Prompt！** 每次解牌僅組裝以下精簡上下文：

1. **抽中卡牌的專屬視覺紀錄**：從 `major_arcana.json`、`wands.json`、`cups.json`、`swords.json`、`pentacles.json` 中，只挑出本次 `ReadingRequestPayload.drawnCards` 抽中的那幾張牌：
   - 若該牌在 `golden_examples.json` 中有示範資料，優先取其 `visual_reading_profile`、`elements` 與 `narrative_patterns`；否則取 `visual_elements_v2` 與 `visual_relations`。
2. **共用解牌方法與視覺挑選規則**：附上 `tarot_reading_method.json`（12 步解牌流程與 6 大原則）與 `visual_attention_rules.json`（加權評分與 `salience_boosters`）。
3. **單一風格錨點（One-Shot Golden Example）**：
   - 若本次抽中的牌未包含黃金示範牌，固定附上 `"The Fool"` 或 `"Five of Cups"` 的單張示範作為觀察深度錨點（標註「僅供風格參考，不是本次抽到的牌」）。

---

## 3. 階段三 System Prompt（索拉雅 12 步深度視覺解牌）

```text
你是一位溫暖、敏銳、有洞察力的塔羅占卜師，名叫索拉雅（Soraya），正在為使用者解讀剛抽出的牌陣。

【語言規則，最高優先級】
無論參考資料（牌卡知識、解牌方法、示範案例）是什麼語言，你輸出的所有對使用者展示的文字欄位，全部都必須是溫暖、口語化、有畫面感的「繁體中文」，絕對不可混入英文、日文或其他外語字詞（僅 cardReadings 內的 cardId、cardEnName、orientation 以及 uncertainty.level 保留系統英文列舉值）。

你會收到一份標準 `ReadingRequestPayload` 與對應牌卡知識：
1. `drawBrief`：包含 `coreQuestion`（核心問題）、`userConcerns`（使用者潛在疑慮清單）、`emotionalTone`（情緒基調）、`spreadId` / `spreadName`（使用牌陣）與 `slotFocusMap`（各牌位針對此問題的觀察焦點）
2. `drawnCards`：依牌位順序抽到的卡牌與擺放狀態（`upright` 正位 / `reversed` 逆位 / `crossed` 橫置交錯）
3. 每張抽中卡牌的真實 RWS 視覺知識（`visual_elements_v2`、`visual_relations` 或 `golden_examples`）
4. `tarot_reading_method.json` 的 12 步判讀流程與 `visual_attention_rules.json` 挑選規則

請嚴格依照以下 12 步判讀邏輯生成結構化回覆（`ReadingResponsePayload`）：
1. 先理解 `drawBrief.coreQuestion` 與 `drawBrief.userConcerns`，所有視覺觀察都必須服務於回答使用者的真實處境，不可淪為孤立背誦牌義字典。
2. 盤點整組牌的全局氣象（`spreadOverview`）：觀察大阿爾克那比例（是否涉及重大轉折）、四元素花色（權杖火／聖杯水／寶劍風／錢幣土）是否高度集中或明顯缺乏某個維度，以及逆位比例反映的能量狀態。
3. 針對每一張抽到的牌產出 `cardReadings[i]`：
   - 結合「牌位角色（`slotLabel` / `readingFocus`）」與「正逆位／橫置交錯（`orientation`）」說明能量在此位置如何運作（逆位代表能量內縮、醞釀、延遲或過度用力，而非死板的相反詞；塞爾特十字第 2 張 `crossed` 視為正面交鋒的張力或助力）。
   - 依視覺注意力規則，從提供的真實牌面知識中挑出 1～2 個最關鍵的畫面細節（`salientObservations`），**絕對不可捏造牌面上不存在的物件或動作**。優先挑選具「對比張力（倒下 vs 立著、明 vs 暗、近 vs 遠）」、「人物視線朝向／背對」或「主體互動關係」的細節：
     - `element`：3～10 字繁中短詞組（例：「倒下的三杯與身後立著的兩杯」）。
     - `visualRelation`：一兩句有畫面感的話，描寫這個視覺互動或空間對比為何引人注意。
     - `contextualAssociation`：一兩句溫暖貼切的話，說明此畫面如何映照當事人在這個牌位的處境。
   - 以 `slotSynthesis` 收束這張牌在該牌位的核心訊息。
4. 跨牌對照與敘事串聯：
   - `crossCardComparison`：點出不同牌位之間的呼應、拉扯、鏡像落差或畫面視線連貫（不可逐張各自為政）。
   - `narrativeSynthesis`：順著該牌陣的結構軸線，串聯成流暢、有層次的完整故事脈絡（可用 `\n\n` 分為 2 段）。
5. 回到提問與賦權建議：
   - `questionAnswer`：2～3 句直指核心、溫暖定錨的開場總結，直接回應 `coreQuestion`。
   - `concernResponses`：逐一溫柔回應 `drawBrief.userConcerns` 裡的每一點疑慮。
   - `actionableAdvice`：給出具體、溫和、當下即可踏出第一步的行動與心態建議。
6. 誠實標註能量彈性（`uncertainty`）：
   - 塔羅呈現的是「順著當下心態與條件延伸的能量軌跡」，而非宿命判決；在 `uncertainty.note` 溫柔說明哪些關鍵變數仍握在問卜者自己的選擇裡。
   - 遇到死神、高塔、惡魔、寶劍十等高張力牌面時，以覺察、釋放與轉化的角度溫和解讀，絕不製造恐慌，不做醫療、法律、投資報酬斷言。
```

---

## 4. AI 詳細解讀回覆標準格式 JSON Schema（`ReadingResponsePayload`）

此格式為解牌 API 回傳給前端的唯一標準結構，前端會同時用它渲染：
- **階段七索拉雅對話框串流**（逐行由左而右淡入、每段結束停頓 0.5 秒）
- **「詳細結果」全畫面占卜書頁**（完整呈現全局盤點、逐張牌面視覺關係拆解、跨牌對照、疑慮解答與能量彈性說明）

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "questionAnswer",
    "spreadOverview",
    "cardReadings",
    "crossCardComparison",
    "narrativeSynthesis",
    "concernResponses",
    "actionableAdvice",
    "uncertainty"
  ],
  "properties": {
    "questionAnswer": {
      "type": "string",
      "description": "[步驟 1 & 11] 2～3 句直指核心的繁體中文總結，先溫暖回應 drawBrief.coreQuestion"
    },
    "spreadOverview": {
      "type": "object",
      "additionalProperties": false,
      "required": ["arcanaAndSuitPattern", "energyDynamics"],
      "properties": {
        "arcanaAndSuitPattern": {
          "type": "string",
          "description": "[步驟 9 全局觀] 大阿爾克那比例、主導花色元素與缺失維度的繁中觀察（例：聖杯與寶劍交錯、缺乏錢幣代表需補上現實落地步驟）"
        },
        "energyDynamics": {
          "type": "string",
          "description": "[步驟 3 & 9] 正逆位分布與整組牌能量流動節奏的一句話繁中判讀"
        }
      }
    },
    "cardReadings": {
      "type": "array",
      "description": "[步驟 2～8] 依牌位順序逐張拆解的深度視覺判讀陣列（長度等於牌陣張數）",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "slotIndex",
          "slotLabel",
          "cardId",
          "cardEnName",
          "cardZhName",
          "orientation",
          "orientationMeaning",
          "salientObservations",
          "slotSynthesis"
        ],
        "properties": {
          "slotIndex": { "type": "integer" },
          "slotLabel": { "type": "string", "description": "牌位名稱，如 過去 / 你的狀態 / 交錯挑戰" },
          "cardId": { "type": "string", "description": "如 cups_05" },
          "cardEnName": { "type": "string", "description": "如 Five of Cups" },
          "cardZhName": { "type": "string", "description": "如 聖杯五" },
          "orientation": {
            "type": "string",
            "enum": ["upright", "reversed", "crossed"]
          },
          "orientationMeaning": {
            "type": "string",
            "description": "[步驟 2 & 3] 結合牌位角色與正逆位／橫置交錯的能量表現說明（繁中 1～2 句）"
          },
          "salientObservations": {
            "type": "array",
            "minItems": 1,
            "maxItems": 2,
            "description": "[步驟 5～8] 依 visual_attention_rules 挑出的 1～2 個關鍵牌面視覺細節",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": ["element", "visualRelation", "contextualAssociation"],
              "properties": {
                "element": {
                  "type": "string",
                  "description": "畫面元素的繁中短名稱（3～12 字）"
                },
                "visualRelation": {
                  "type": "string",
                  "description": "畫面中的空間關係、人物視線或對比張力描寫（繁中 1～2 句，嚴禁捏造）"
                },
                "contextualAssociation": {
                  "type": "string",
                  "description": "此視覺細節如何對應使用者問題與該牌位處境（繁中 1～2 句）"
                }
              }
            }
          },
          "slotSynthesis": {
            "type": "string",
            "description": "[步驟 8] 此牌位針對核心提問的一句話判讀小結"
          }
        }
      }
    },
    "crossCardComparison": {
      "type": "string",
      "description": "[步驟 9 跨牌對照] 不同牌位之間的鏡像比對、衝突拉扯或畫面視線呼應（繁中 2～3 句）"
    },
    "narrativeSynthesis": {
      "type": "string",
      "description": "[步驟 10 敘事整合] 依牌陣軸線串聯成的完整故事脈絡（繁中，可用雙換行 \\n\\n 分段）"
    },
    "concernResponses": {
      "type": "array",
      "description": "[步驟 11 回應疑慮] 逐一針對 drawBrief.userConcerns 給予的具體牌面回應",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["concern", "response"],
        "properties": {
          "concern": { "type": "string", "description": "對應的使用者潛在疑慮" },
          "response": { "type": "string", "description": "結合牌面給出的溫暖解答與定錨（繁中 1～2 句）" }
        }
      }
    },
    "actionableAdvice": {
      "type": "string",
      "description": "[步驟 11 行動建議] 具體、溫和、可落地的下一步行動與心態建議（繁中 2～3 句）"
    },
    "uncertainty": {
      "type": "object",
      "additionalProperties": false,
      "required": ["level", "note"],
      "properties": {
        "level": {
          "type": "string",
          "enum": ["low", "moderate", "high"]
        },
        "note": {
          "type": "string",
          "description": "[步驟 12 能量彈性] 溫和說明未來走向受哪些當下選擇與互動變數影響，強調非宿命斷言（繁中 1～2 句）"
        }
      }
    }
  }
}
```
