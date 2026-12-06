# 階段三：索拉雅白話實用解牌規範與回覆契約（Plain-Language Actionable Tarot Reading Schema）

當使用者完成 3D 洗牌、依牌陣位置逐張拉出卡牌、並在暗場聚光燈下逐張翻開後，系統進入階段七解牌（同時驅動「索拉雅對話框逐段白話解讀」與「詳細結果全畫面占卜書頁」）。

---

## 1. 核心設計哲學：徹底說人話（See ➔ Feel ➔ Do 白話五步框架）

一般塔羅解說最常犯的錯誤是堆砌專有名詞（大阿爾克那、四元素缺失、正位能量外顯、跨牌鏡像張力）或給出模稜兩可的心靈雞湯，導致問卜者看完仍不知道「問題到底出在哪」或「明天該怎麼做」。

本規範結合現代白話占卜諮詢實務（**現況盲點診斷 ➔ 好事與地雷預警 ➔ 名詞變動詞的具體對策 ➔ 牌面畫面生活比喻**），嚴格執行以下 5 步結構：

1. **`coreIssue`（問題到底出在哪）**：開門見山用 2～3 句白話點破真正的癥結與盲點。
2. **`currentSituation`（你與目前的真實狀態）**：用 2 段生活化白話說清楚當事人現在的真實感受，以及對方立場或當前局勢。
3. **`upcomingGood` ＆ `upcomingChallenges`（接下來的好事轉機 vs 要注意的挑戰地雷）**：明確列出 2 點好消息／優勢，以及 2 點容易踩到的坑或摩擦引爆點。
4. **`actionSteps` ＆ `keyReminder`（具體該怎麼面對）**：遵循「將名詞變動詞」原則，提供 2～3 個動詞開頭、今天就能執行的具體步驟與一句定心提醒。
5. **`cardReadings`（逐張牌怎麼說這件事）**：以 `rwsKnowledgeCompact.json` 真實牌面元素為基底（零幻覺），但轉譯成「你看這張《牌名》的畫面裡……」的生活故事比喻（`plainHeadline` + `visualMetaphor` + `positionAdvice`），完全禁止塔羅專有名詞。

---

## 2. 標準回覆 JSON Schema（`ReadingResponsePayload`）

詳見 `server/tarotGeminiCore.js` 中的 `STAGE3_SYSTEM_PROMPT` 與 `READING_RESPONSE_JSON_SCHEMA`。前端對話框（`readingResponseToSpokenSections`）與詳細結果書頁（`openDetailBookModal`）皆直接消費此單一結構。
