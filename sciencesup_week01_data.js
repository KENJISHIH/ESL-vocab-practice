// 🔬 Science 補充 1：植物 Plants（Science 課本 Ch1，p.24–43）
// 不是單字本的字，是 Science 期中考題目、選項、課本重點裡常出現、但 W1–W9 單字本沒有的關鍵字，
// 認得它們答題會快很多。檔名用 week01 只是借用 sync_manifest 的掃描規則（01＝第 1 組，選單顯示成「🌱 植物」）。
// 已在 W1–W9 的字（oxygen／mineral／seedling／pollen／ripe／petal／trait／survive…）不重複放。
// 課本出處（印刷頁碼）：seed／flower／fruit p.30；sprout／life cycle／pine tree／cone p.34；
//   root／stem／sunlight p.26；living thing／alive p.24、p.70；shell p.33、p.73。
// 定義與例句全部自編，不抄課本與老師卷（公開站）。
const sciSup1Data = [
    {
        word: 'seed',
        zh: '種子',
        pos: '(n.)',
        def: 'a small thing from a plant that can grow into a new plant',
        ex: '1. I planted a sunflower seed in a pot.<br>2. A tiny seed can grow into a big tree.',
        category: 'Science',
    },
    {
        word: 'sprout',
        zh: '發芽；萌芽',
        pos: '(v.)',
        def: 'to start to grow out of a seed',
        ex: '1. Beans sprout in a few days if they get water.<br>2. The seed will sprout in warm, wet soil.',
        category: 'Science',
    },
    {
        word: 'flower',
        zh: '花',
        pos: '(n.)',
        def: 'the colorful part of a plant that can make seeds',
        ex: '1. The bee sat on a yellow flower.<br>2. This flower smells so sweet.',
        category: 'Science',
    },
    {
        word: 'fruit',
        zh: '水果；果實',
        pos: '(n.)',
        def: 'the part of a plant that holds the seeds',
        ex: '1. An apple is a fruit with seeds inside.<br>2. Birds like to eat sweet fruit.',
        category: 'Science',
    },
    {
        word: 'root',
        zh: '根',
        pos: '(n.)',
        def: 'the part of a plant under the ground that takes in water',
        ex: '1. The roots hold the tree in the ground.<br>2. Roots take water from the soil.',
        category: 'Science',
    },
    {
        word: 'stem',
        zh: '莖',
        pos: '(n.)',
        def: 'the part of a plant that holds it up and carries water',
        ex: '1. The flower sits on a long green stem.<br>2. Water moves up the stem to the leaves.',
        category: 'Science',
    },
    {
        word: 'sunlight',
        zh: '陽光',
        pos: '(n.)',
        def: 'the light that comes from the Sun',
        ex: '1. Plants need sunlight to make food.<br>2. Warm sunlight came through the window.',
        category: 'Science',
    },
    {
        word: 'life cycle',
        zh: '生命週期',
        pos: '(n.)',
        def: 'all the changes a living thing goes through, from being young to being an adult',
        ex: '1. A frog has a life cycle with many changes.<br>2. Every living thing has its own life cycle.',
        category: 'Science',
    },
    {
        word: 'pine tree',
        zh: '松樹',
        pos: '(n.)',
        def: 'a tall tree with thin green needles instead of flat leaves',
        ex: '1. A pine tree stays green in winter.<br>2. We hung lights on the pine tree.',
        category: 'Science',
    },
    {
        word: 'cone',
        zh: '毬果；松果',
        pos: '(n.)',
        def: 'the hard brown part of a pine tree that holds its seeds',
        ex: '1. A pine cone fell from the tree.<br>2. Seeds are hiding inside the cone.',
        category: 'Science',
    },
    {
        word: 'shell',
        zh: '殼',
        pos: '(n.)',
        def: 'the hard outside cover of a seed, an egg, or an animal like a turtle',
        ex: '1. The turtle hid inside its shell.<br>2. The little chick broke its egg shell.',
        category: 'Science',
    },
    {
        word: 'alive',
        zh: '活著的；有生命的',
        pos: '(adj.)',
        def: 'living; not dead',
        ex: '1. Plants and animals are alive.<br>2. Water helps the little fish stay alive.',
        category: 'Science',
    },
    {
        word: 'living thing',
        zh: '生物',
        pos: '(n.)',
        def: 'a plant or an animal; anything that is alive',
        ex: '1. A tree is a living thing, but a rock is not.<br>2. All living things need water.',
        category: 'Science',
    },
];
