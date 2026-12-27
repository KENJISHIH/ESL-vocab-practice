// Grammar Space Beginner 2 — Unit 09 Present Simple（p.38 Grammar Station 的 exceptions 欄：have–has、go–goes、do–does）
// 不是單字本的字，是文法課要背的第三人稱單數特殊變化；檔名用 week09 只是借用 sync_manifest 的掃描規則，
// 09 指的是 Unit 09，選單上會顯示成「Unit 9」。
// 心心 W17 作業（p.40–41）把 has 寫成 haves；Kenji 2026-12-27 指定加這三組。
// def 用「I ___ → she ___」：Quiz 看定義選字、Spell 看提示拼字都能直接用；例句是自編的，不是課本原文。
const grammarUnit9Data = [
    {
        word: 'has',
        zh: '有（have 配 he／she／it 的形式）',
        pos: '(v.)',
        def: 'I have → she ___ (not haves!)',
        ex: '1. I have a cat. My sister has a dog.<br>2. Anna has two dogs, but she doesn\'t have a cat.',
        category: 'Grammar',
    },
    {
        word: 'goes',
        zh: '去（go 配 he／she／it 的形式）',
        pos: '(v.)',
        def: 'I go → he ___',
        ex: '1. We go to school by bus. My brother goes by bike.<br>2. Dad goes to work at eight o\'clock.',
        category: 'Grammar',
    },
    {
        word: 'does',
        zh: '做（do 配 he／she／it 的形式）',
        pos: '(v.)',
        def: 'I do → she ___',
        ex: '1. I do my homework after dinner. Tom does his homework after school.<br>2. She does not like milk.',
        category: 'Grammar',
    },
    // ─── 字尾 y 的規則（2026-12-27 Kenji 指定；心心 W17 把 plays 寫成 plaies）───
    // 看 y 前面那個字母：母音（a e i o u）→ 直接加 s；子音 → 去 y 加 ies。
    // play／cry／fly／study／try 是課本 p.38 表上的字，其餘自選。中文欄只寫「y 前面是母音／子音」不寫結論（Spell 模式會顯示中文，寫結論等於給答案）。
    {
        word: 'plays',
        zh: '玩（play：y 前面 a 是母音）',
        pos: '(v.)',
        def: 'I play → he ___',
        ex: '1. I play the piano. My sister plays the violin.<br>2. Jack plays soccer after school.',
        category: 'Grammar',
    },
    {
        word: 'stays',
        zh: '待；留（stay：y 前面 a 是母音）',
        pos: '(v.)',
        def: 'I stay → she ___',
        ex: '1. I stay at school until four. My brother stays until five.<br>2. The cat stays in the house when it rains.',
        category: 'Grammar',
    },
    {
        word: 'pays',
        zh: '付錢（pay：y 前面 a 是母音）',
        pos: '(v.)',
        def: 'I pay → he ___',
        ex: '1. Dad pays for the ice cream.<br>2. She pays with her card at the shop.',
        category: 'Grammar',
    },
    {
        word: 'enjoys',
        zh: '喜愛；享受（enjoy：y 前面 o 是母音）',
        pos: '(v.)',
        def: 'I enjoy → she ___',
        ex: '1. Grandma enjoys reading books.<br>2. My dog enjoys running in the park.',
        category: 'Grammar',
    },
    {
        word: 'buys',
        zh: '買（buy：y 前面 u 是母音）',
        pos: '(v.)',
        def: 'I buy → he ___',
        ex: '1. Mom buys fresh bread every morning.<br>2. He buys a new pencil at the store.',
        category: 'Grammar',
    },
    {
        word: 'cries',
        zh: '哭（cry：y 前面 r 是子音）',
        pos: '(v.)',
        def: 'I cry → she ___',
        ex: '1. The baby cries at night.<br>2. My little brother cries when he is hungry.',
        category: 'Grammar',
    },
    {
        word: 'flies',
        zh: '飛（fly：y 前面 l 是子音）',
        pos: '(v.)',
        def: 'I fly → it ___',
        ex: '1. The bird flies over the tree.<br>2. My dad flies a kite on windy days.',
        category: 'Grammar',
    },
    {
        word: 'studies',
        zh: '讀書；學習（study：y 前面 d 是子音）',
        pos: '(v.)',
        def: 'I study → she ___',
        ex: '1. She studies English every day.<br>2. My brother studies math after dinner.',
        category: 'Grammar',
    },
    {
        word: 'tries',
        zh: '嘗試（try：y 前面 r 是子音）',
        pos: '(v.)',
        def: 'I try → he ___',
        ex: '1. He tries a new food every week.<br>2. Amy tries her best in every test.',
        category: 'Grammar',
    },
    {
        word: 'carries',
        zh: '搬；提（carry：y 前面 r 是子音）',
        pos: '(v.)',
        def: 'I carry → she ___',
        ex: '1. Mom carries a big bag.<br>2. The boy carries his books to school.',
        category: 'Grammar',
    },
];
