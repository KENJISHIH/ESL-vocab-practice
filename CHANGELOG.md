# 更新日誌 Changelog

本專案的功能更新紀錄，最新在最上面。日期為實際上線（push）日。

## 2026-12-27

- **📗 Grammar 文法新增「Unit 9」**：第三人稱單數的特殊變化 has（have）、goes（go）、does（do），出自 Grammar Space Beginner 2 Unit 9 Grammar Station 的 exceptions；含中文、單字與例句發音
- **Unit 9 加入字尾 y 的規則 10 字**：y 前面是母音直接加 s（plays、stays、pays、enjoys、buys），是子音去 y 加 ies（cries、flies、studies、tries、carries）；中文欄只提示 y 前面是母音或子音，Spell 時要自己判斷
- Grammar 文法的全選選項改名為「🔥 ALL Grammar」（原本顯示成週次 W3-W9）

## 2026-12-25

- **新增「✏️ Week 12–18 複習小考」考試範圍**（2026 Fall 下拉選單）：依 12/24 Class Note「複習背第 12~18 周的單字，下周考」，共 70 字；Study／Cards／Quiz／Spell／🎧 聽寫都可用
- **W17 小考錯字種進「🔁 複習錯過的字」**：practice、crowded（拼錯）、parade、celebration、holiday（字義配錯）

## 2026-11-28

- **新增「✏️ Week 12–14 複習小考」考試範圍**（2026 Fall 下拉選單）：依 11/27 Class Note「下周複習小考 Week 12~14 周的單字」，共 30 字；Study／Cards／Quiz／Spell／🎧 聽寫都可用

## 2026-11-14

- **2026 Fall 單字本補齊：W13–W19、W22 共 8 週 80 字上線**（W10／W11、W20／W21 是複習考試週，本來就沒有新字）→ 全學期 18 週 180 字到齊
  - 每週都有中文釋義、單字發音（Achernar）、例句發音（Edge TTS Jenny，160 句）；Study／Cards／Quiz／Spell／🎧 聽寫全部可用
  - OCR 結果逐字對照課本照片校對過；課本本身的錯字在站上改正，以免背到錯的拼法：W18 `exersice`→`exercise`、W19 `checkes`→`checks`、`childrren`→`children`、`sause`→`cause`，另補兩句漏掉的句號（gear、monitor 例句）
- **🔀 易混淆練習區加 8 組（共 14 組）**，從全學期單字比對拼法／讀音挑出：crate／crater／cracker、explore／explode／explain、float／flood、teach／reach／search（含 taught）、busy／bushy、musty／mustache、exciting／excitement（考詞性）、predator／operator；例句自編，新增 62 個音檔
  - 字對單字的範圍從 W1–W9 放寬為整個 2026 Fall（`tools/test_confusable.js` 跟著改）
- 幕後：`sw.js` 快取跳到 v6

## 2026-11-07

- **新增「🔬 Science 補充單字」**（下拉選單最下面新群組，3 組共 34 字，另有「🔥 ALL Science 補充」）：週三 Science 期中考的題目、選項與課本重點裡常出現、但 W1–W9 單字本沒有的關鍵字，先認得它們答題會快很多
  - 🌱 植物（Ch1，13 字）：seed、sprout、flower、fruit、root、stem、sunlight、life cycle、pine tree、cone、shell、alive、living thing
  - 🐾 動物（Ch2，13 字）：insect、backbone、classify、feather、fur、scaly、gill、fin、lay eggs、give birth、jellyfish、butterfly、skunk
  - 🔗 食物鏈與棲地（Ch3，8 字）：lizard、eagle、hawk、dragonfly、food web、hunt、beaver、dam
  - Study／Cards／Quiz／Spell／🎧 聽寫全部可用；有中文釋義、單字與例句發音（34 個單字音檔＋68 句例句音檔，Edge TTS Jenny）；定義與例句自編
  - 已在 W1–W9 或其他學期單字本的字（oxygen、mineral、seedling、pollen、ripe、petal、trait、survive、reptile、amphibian、mammal、larva、pupa、adult、predator、prey、food chain、habitat、camouflage、adaptation、endangered、drought、flood、lung、snake、sun、energy…）不重複放
  - 幕後：資料檔 `sciencesup_week01–03_data.js`（借用 `sync_manifest.py` 的 `*_week*_data.js` 規則，semester＝`science-sup`；選單名稱在 `vocab_manifest.js` 的 `SCIENCE_SUP_LABELS`）；`tools/gen_word_tts_edge.py` 補單字音檔（Edge TTS、無日配額）；`check_coverage.py` 對 science-sup 不要求每組 10 字；`sw.js` 快取跳到 v5
  - 之後要加字：在 `sciencesup_weekNN_data.js` 加字 → `python3 tools/sync_manifest.py` → `python3 tools/gen_word_tts_edge.py --all-sciencesup` 與 `python3 tools/gen_example_tts.py sciencesup_weekNN_data.js` → `check_coverage.py science-sup` → `sw.js` 的 CACHE 跳版
- **新增「🔀 易混淆練習區」**（底部導覽「易混淆」，不管下拉選哪一週都能進）：專門練「長得像、意思不同」的字
  - 起因：複習期中考時發現心心常把 **scratched／stretchy** 搞混
  - 進去先看**字對卡片列表**，點一組看**對照卡**：兩個字上下並排大字、**不同的字母標色**、詞性＋中文＋提示，每個字和它的變化形都有 🔈
  - 練習流程：一句有空格的例句 → 選正確的字（二選一、三選一）→ **選對後把字藏起來，自己拼出來**（不容錯，錯的字母標紅）→ 看中文翻譯與理由
  - 答錯：馬上標出正解和理由，同一題稍後**再出一次**（不算成績）；錯的字、拼錯的字都會進「🔁 複習錯過的字」
  - 金幣沿用既有規則：選對 +10，每個單字每天一次
  - 目前 6 組、共 43 題：scratch／stretchy、protect／predator、giggle／shiver／snuggle（她 11/4 Reading 複習卷的錯）、crunch／crash、larva／pupa、petal／pollen（Science）
  - 另有「🎲 全部混合」（每組輪流抽，一輪 10 題）
  - 例句都是自編的；新增 53 個音檔（變化形單字 10 個、例句 43 句，Edge TTS Jenny）
- 要加新字對：在 `confusable_sets.js` 加一組 → `node tools/test_confusable.js` → `python3 tools/gen_confusable_tts.py` → `sw.js` 的 CACHE 跳版
- 幕後：純邏輯在 `confusable.js`，`node tools/test_confusable.js` 守著（38 項）；`sw.js` 快取跳到 v4（新音檔是 cache-first）

## 2026-10-19

- **統一 10 個單字的中文釋義**（Fall W1–W8）：habitat 只留「棲息地」、camouflage 主譯名改「保護色」、adult 改「成體（長大的動物）」、lantern 改「提燈；露營燈」、noise 改「聲音；吵鬧聲」、surprise 補「驚喜」、seedling 只留「幼苗」、trait 括號改「生物的特點」、shelter 解釋收進括號、mineral 補「礦物」；分號前第一個是主譯名

## 2026-10-14

- **2026 Fall W9 上線**（ranger、urban、explore、path、visitor、tour、busy｜Science：endangered、drought、flood），含中文釋義、單字與例句發音；10/26 起首頁「今天」會自動排到 W9
- **2026 Fall W12 上線**（important、explain、teach、wade、search、Boy Scout、exciting｜Science：fossil、extinct、change），同樣含中文與發音；單字本沒有 W10、W11
- 修正 giggle 按喇叭沒聲音（之前漏了單字音檔）

## 2026-10-11

- **Spell 新增「🙈 只聽不看」開關**：打開後不顯示挖空字母和四選一字母按鈕，只聽發音、自己打出整個字，按確認（或 Enter）馬上批改
  - 定義和中文提示保留，聽不清楚可以靠意思猜；但提示裡如果剛好寫著答案（pajamas 的「(pajamas)」、larva 的「larvae」、enemy 的「enemies」），會自動換成底線
  - 出題照原本 Spell 的隨機規則，所有週次都能用；開關會記住，下次打開還是同一個模式
  - 比對規則跟聽寫考試相同（只忽略大小寫與頭尾空白）；答對 +10 金幣（每字每天一次），答錯揭曉正確拼法、錯的字母標紅、錯字進「🔁 複習錯過的字」
  - 關掉開關就是原本的 Spell，玩法不變

## 2026-10-10

- **新增「🎧 聽寫考試 Dictation」**（先只開 2026 Fall「✏️ Spelling Check 2 (W4-W6)」與「❌ 錯字集中營」）：
  照 Spelling Check Part A 的考法——每題唸「Number N → 單字（慢）→ 第一句例句 → 單字」，
  停 20 秒讓她自己用鍵盤打出完整的字，時間到自動下一題；10 題唸完再快速重唸一輪讓她檢查，按「交卷」才批改
  - 一次抽 10 題（7 Reading + 3 Science，順序隨機）；範圍不足 10 字就全部出
  - 畫面上從頭到尾不出現單字、釋義或提示底線；中途切去別的分頁考試就作廢（不能偷看）
  - 批改不容錯（pajame ≠ pajamas），只忽略大小寫與頭尾／連續空白；每字 7 分、滿分 70，錯的字母標紅
  - 錯字自動進「🔁 複習錯過的字」；答對每字 +10 金幣（每字每天一次）；結果頁可「錯的字再練一次」
  - 選到其他週次或範圍時底部不會出現「聽寫」；之後要開放別週，在 `vocab_manifest.js` 的 `EXAM_RANGES` 加 `dictation: true` 即可
  - 最後的檢查畫面每一題旁邊有 🔈，按了只重唸那一題（單字 → 例句 → 單字），可以一直按，確認沒問題再交卷
  - 「Number 1」～「Number 10」也是 Achernar 預錄音檔（`audio/number N.m4a`），跟單字同一個聲音，不再用瀏覽器語音
- 幕後：抽題／比對／逐字元對齊的純邏輯獨立在 `dictation.js`，`node tools/test_dictation.js` 守著（30 項）

## 2026-10-03

- **新增「📗 Grammar 文法」選單：Unit 3 不規則複數**（Grammar Space Beginner 2 Unit 03）
  - 10 個要背的字：men、feet、teeth、geese、mice、children、oxen，加上單複數長一樣的 fish、sheep、deer
  - 題目寫成「one child → two ___」，Study／Cards／Quiz／Spell 都能直接練；單字與例句都有發音
  - 例句是自己編的，不是課本原文
  - 文法區只有一個 Unit 時不顯示「ALL」選項，也不會變成打開網站時的預設
- 幕後：`tools/sync_manifest.py`／`tools/check_coverage.py` 認得 `grammar_week*_data.js`（檔名的 week 就是 Unit 編號）

## 2026-09-25

- **紅圈與挖空題補上 Week 1–3**：2026 Fall Week 1–4 全部都有了，
  「✏️ Spelling Check 1 (W1-W3)」複習範圍也會出挖空題
  - Week 3 老師是畫底線、Week 1 的 Science 是用螢光筆標，意思一樣，網站統一畫成紅圈
- 幕後：`tools/json_to_js.py` 重跑 OCR 轉檔不會再洗掉紅圈資料（`tools/test_keys_preserve.py` 守著）
- **釋義上出現老師的紅圈**（先試 2026 Fall Week 4）：課本上老師用紅筆圈的關鍵字（例如 special 的
  **not usual**），列表、卡片、拼字提示都會用紅框圈起來，一眼看到要背哪幾個字
  - 老師有時畫圈、有時畫底線，網站統一用紅圈；老師沒圈的字（Week 4 的三個 Science 單字）照舊顯示
- **Meaning Quiz 新題型：關鍵字挖空**：把紅圈的字挖掉，從四個選項選回來
  （例如「scary = ____; make you feel scared」→ frightening），約三分之一的題目會出這種
  - 整句都被圈的字（protect = to keep safe）不出挖空題，因為挖完就只剩單字，跟原本的題型重複
  - 沒有紅圈資料的週次完全不受影響

## 2026-09-11

- **Meaning Quiz 答完會追問詞性怎麼寫**
  - 選對單字之後多一題「這個字的詞性怎麼寫？」，答對再加 10 金幣
  - 誘答故意放**近似的錯誤寫法**（`n.` 配 `n`、`nn.`；`phr. v.` 配 `ph.r.`、`ph. v.`、`phr.`），
    因為 Week 1 拼字考扣分的地方是 `go shopping` 寫成 `ph.r.`、`breathe` 的 `v` 漏掉點——
    她知道詞性，錯的是縮寫格式，所以要練的是寫法不是分類
  - 金幣一天一個字只給一次，跟原本的意思題一樣，不能重複刷
  - 詞性同時是兩類的字（例如 `near` 是 `(adv./adj.)`）不追問，避免出一題沒有標準答案的
- **意思題不再把詞性印在題目上**：以前「看單字選定義」會顯示 `word (n.)`，現在追問就是在考這個，
  先寫出來等於送分
- 修正 `go shopping`、`take a shower` 的詞性標記：`(ph.) (v.)` → **`(phr. v.)`**，
  跟老師課堂上用的寫法一致（不改的話她會練到一個考試會被圈起來的答案）

## 2026-09-07

- **例句可以點來聽了**：每個單字的兩句例句各多一顆 🔈，列表模式與卡片模式都有
  - 例句發音用 Edge TTS（en-US-JennyNeural、語速 -25%）預錄全站 680 句，放在 `audio/ex/`；
    單字發音維持原本的音色不變
  - 唸出來的是乾淨的句子，畫面上的「1.」「2.」編號不會被唸進去
  - 萬一某句還沒有音檔，會自動退回瀏覽器內建語音，不會變成沒聲音
- 幕後：新增 `tools/gen_example_tts.py`，之後上新的一週跑一次 `--all` 就會補齊缺的例句音檔

## 2026-09-01

- **新增家長設定**（點右上角金幣、輸入密碼進入）
  - 直接設定金幣數量，或一鍵 +1000
  - 一鍵解鎖所有商店物品（不扣金幣）
  - **備份／還原**：把存檔複製成一段文字存到備忘錄，之後可以貼回來還原
  - 加這個是因為金幣與已買的物品只存在該台裝置的瀏覽器裡，換瀏覽器、
    清除瀏覽資料、或 iPhone 長期沒開都可能整份不見
- **2026 Fall 開學，W1–W8 上線**：共 80 個字，中文釋義 100%、真人發音 79/80
  （`giggle` 撞到當日語音配額，隔天補上）
  - 打開網站就會停在「今天該背的兩個字」，不用自己找週次
  - 這學期的 W10／W11 是複習＋期中考、W20／W21 是複習＋期末考，那四週沒有新單字
- **「今天」改成中午換日**：老師下午才上 ESL 課教新字，所以早上打開看到的是昨天教的
  那兩個字（正好複習），過了中午才換成今天新教的。以前照午夜換日，早上出門前會看到
  還沒教的字
- 幕後：OCR 流程改成可以直接吃手機翻拍的 HEIC 照片（這學期的單字本是拍的不是掃的），
  且一週跨兩頁時會兩頁一起辨識，才抓得到週次與完整的 10 個字
- 幕後：新增資料檔自動接線與完整性檢查，避免漏掉中文釋義或發音

## 2026-08-31

老師改成「每天背兩個單字」，這一版把網站從查閱工具改成會記進度的練習工具。

- **新增「⭐ 今天」每日模式**：依日期自動算出今天該背哪兩個字（照該週單字表順序切，Day1 = 第 1-2 個字），開啟網站預設就停在今天的進度，不用自己找週次
  - 首頁多一張今日進度卡：今天是第幾週第幾天、兩個字各自完成了沒、連續完成幾天
  - 週末與國定假日不加新字，改成複習本週到目前為止學過的字
- **新增「🔁 複習錯過的字」**：答錯過而且還沒練熟的字會自動收進這裡，錯最多的排最前面；同一個字答對 3 次就自動畢業
- **新增熟練度追蹤**：每個字的對錯次數會記下來，單字列表上用 ✅ 熟了 / 🔁 要複習 / 📖 練習中 標示
- **Quiz 強化**
  - 新增反向題型：除了看定義選單字，也會看單字選定義
  - 「今天」模式下誘答選項改從整週抽，不會變成二選一
  - 優先出今天還沒答對的字
- **Spell 大幅強化**
  - 出題時給提示（英文定義＋中文釋義）並先唸一次，不再是盲猜字形
  - 依單字長度挖 1–3 個空格（原本固定只挖一個字母），要全部拼完才算答對
  - 新增「🔈 再聽一次」
- **金幣改成每個字每天只給一次**：避免同一個字重複刷；完成當天兩個字另外加發 50 金幣
- **可離線使用**：加到主畫面後沒網路也能開（新增 service worker）

修正與整理：

- 修正右上角金幣列的 HTML 破版（金幣圖示與數字跑到樣式外面）
- 修正圖片快取設定：以前每次重新整理都會重抓約 5MB 圖片，現在正常快取
- 修正 W21 `ran` 的詞性標成名詞（應為動詞）
- 統一詞性寫法（`(pronoun)`→`(pron.)`、`(prep)`→`(prep.)`、斜線前後不留空格）
- 移除 13 張換裝系統改版後沒人用的圖片（約 2.8MB）與對應死 CSS
- `batch_tts.py` 撞到 Gemini 每日配額時會乾淨中止整批，不再每個字空燒 3.5 分鐘；已產生的音檔照樣保留並推上去

## 2026-06-17

- **W12 補上發音與中文釋義** → 期末考範圍（W12–W21，共 9 週 90 字）發音＋中文全部到位
- **W17 / W19 / W20 / W21 補上中文釋義**

## 2026-06-14

- **新增「中文釋義」開關**：單字列表上方可一鍵展開／收合該週所有單字的中文意思，預設收合、切換週次自動歸零
- **W13–W15 補上 Achernar 真人發音**
- **Quiz 強化**
  - 答題後可按「🔈 聽答案發音」聽正解（答對、答錯都能聽）
  - 答錯時自動把正確選項標成綠色，看著＋聽著一起訂正
  - 答對／答錯的回饋語音（Correct / Try again）改用 Achernar 真人語音
- **下拉選單新增「📘 複習 (W13-W16)」範圍**

## 2026-06-13

- **Avatar Shop 換裝系統上線**：用練習賺到的金幣幫角色換裝（整套服裝、帽子、鞋子、配件、寵物、背景場景）
- **可加到 iPhone 主畫面像 App 使用**（PWA）：專屬 App 圖示（公主城堡場景），開啟為全螢幕、沒有瀏覽器網址列

## 2026-06-08

- **單字發音改用預錄 Achernar 真人音檔**（無音檔時自動退回瀏覽器語音），發音更自然

## 2026-05-03

- 下拉選單新增「期中考範圍 (W1-W9)」「期末考範圍 (W12-W21)」快選

## 2026-04-26

- 新增 Reading／Science 類別切換
- 擴充新學期單字的 OCR 流程可自動略過非單字頁

---

> 更完整的逐筆紀錄見 [GitHub commit 歷史](https://github.com/KENJISHIH/ESL-vocab-practice/commits/main)。
