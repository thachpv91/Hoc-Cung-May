/* =========================================================
   Học Cùng Mây — Dữ liệu Tiếng Anh 1 Global Success (HK1)
   Bộ sách Kết nối tri thức với cuộc sống • Unit 1 – Unit 8
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  const UNITS = [
    {
      id: 'u1',
      num: 1,
      icon: '⚽',
      semester: 'hk1',
      title: 'In the school playground',
      vi: 'Ở sân trường',
      letter: 'B',
      lower: 'b',
      phonetic: '/b/',
      pattern: "Hi, I'm … / Bye, …",
      color: '#3b82f6',
      soft: '#dbeafe',
      dark: '#1d4ed8',
      words: ['ball', 'bike', 'book', 'bill']
    },
    {
      id: 'u2',
      num: 2,
      icon: '🎂',
      semester: 'hk1',
      title: 'In the dining room',
      vi: 'Ở phòng ăn',
      letter: 'C',
      lower: 'c',
      phonetic: '/k/',
      pattern: 'I have a …',
      color: '#f59e0b',
      soft: '#fef3c7',
      dark: '#b45309',
      words: ['cake', 'car', 'cat', 'cup']
    },
    {
      id: 'u3',
      num: 3,
      icon: '🍎',
      semester: 'hk1',
      title: 'At the street market',
      vi: 'Ở chợ phố',
      letter: 'A',
      lower: 'a',
      phonetic: '/æ/',
      pattern: 'This is my …',
      color: '#ef4444',
      soft: '#fee2e2',
      dark: '#b91c1c',
      words: ['apple', 'bag', 'can', 'hat']
    },
    {
      id: 'u4',
      num: 4,
      icon: '🐶',
      semester: 'hk1',
      title: 'In the bedroom',
      vi: 'Ở phòng ngủ',
      letter: 'D',
      lower: 'd',
      phonetic: '/d/',
      pattern: 'This is a …',
      color: '#8b5cf6',
      soft: '#ede9fe',
      dark: '#6d28d9',
      words: ['desk', 'dog', 'door', 'duck']
    },
    {
      id: 'u5',
      num: 5,
      icon: '🐟',
      semester: 'hk1',
      title: 'At the fish and chip shop',
      vi: 'Ở quán cá và khoai tây chiên',
      letter: 'I',
      lower: 'i',
      phonetic: '/ɪ/',
      pattern: 'I like …',
      color: '#06b6d4',
      soft: '#cffafe',
      dark: '#0e7490',
      words: ['chicken', 'chips', 'fish', 'milk']
    },
    {
      id: 'u6',
      num: 6,
      icon: '✏️',
      semester: 'hk1',
      title: 'In the classroom',
      vi: 'Trong phòng học',
      letter: 'E',
      lower: 'e',
      phonetic: '/e/',
      pattern: "It's a red …",
      color: '#ec4899',
      soft: '#fce7f3',
      dark: '#be185d',
      words: ['bell', 'pen', 'pencil', 'red']
    },
    {
      id: 'u7',
      num: 7,
      icon: '🐐',
      semester: 'hk1',
      title: 'In the garden',
      vi: 'Trong vườn',
      letter: 'G',
      lower: 'g',
      phonetic: '/ɡ/',
      pattern: "There's a …",
      color: '#22c55e',
      soft: '#dcfce7',
      dark: '#15803d',
      words: ['garden', 'gate', 'girl', 'goat']
    },
    {
      id: 'u8',
      num: 8,
      icon: '🐴',
      semester: 'hk1',
      title: 'In the park',
      vi: 'Trong công viên',
      letter: 'H',
      lower: 'h',
      phonetic: '/h/',
      pattern: 'Touch your …',
      color: '#f97316',
      soft: '#ffedd5',
      dark: '#c2410c',
      words: ['hair', 'hand', 'head', 'horse']
    }
  ];

  // Học kỳ. Khi có dữ liệu HK2 (Unit 9–16), thêm UNITS/VOCAB và entry
  // { id: 'hk2', label: 'Học kỳ 2', shortLabel: 'HK2', unitRange: [9, 16], defaultGroups: [...] }
  const SEMESTERS = [
    {
      id: 'hk1',
      label: 'Học kỳ 1',
      shortLabel: 'HK1',
      unitRange: [1, 8],
      defaultGroups: [
        { id: 'hk1_first', label: 'Nửa đầu HK1', desc: 'Unit 1 – Unit 4', icon: '📘', color: 'violet', units: [1, 2, 3, 4] },
        { id: 'hk1_second', label: 'Nửa cuối HK1', desc: 'Unit 5 – Unit 8', icon: '📗', color: 'green', units: [5, 6, 7, 8] }
      ]
    }
  ];

  // 32 Core Vocabulary Words (4 per Unit)
  const VOCAB = {
    // ---- UNIT 1: B/b ----
    ball: {
      id: 'ball', word: 'ball', phrase: 'a ball', unit: 1, letter: 'b',
      ipa: '/bɔːl/', vi: 'quả bóng',
      sentence: 'This is my ball.', sentenceVi: 'Đây là quả bóng của tớ.',
      confusables: ['bell', 'bike', 'book'],
      missing: [{ pattern: 'ball', blanks: [0] }, { pattern: 'ball', blanks: [0, 2] }]
    },
    bike: {
      id: 'bike', word: 'bike', phrase: 'a bike', unit: 1, letter: 'b',
      ipa: '/baɪk/', vi: 'xe đạp',
      sentence: 'I have a bike.', sentenceVi: 'Tớ có một chiếc xe đạp.',
      confusables: ['book', 'ball', 'car'],
      missing: [{ pattern: 'bike', blanks: [0] }, { pattern: 'bike', blanks: [0, 2] }]
    },
    book: {
      id: 'book', word: 'book', phrase: 'a book', unit: 1, letter: 'b',
      ipa: '/bʊk/', vi: 'quyển sách',
      sentence: 'This is a book.', sentenceVi: 'Đây là một quyển sách.',
      confusables: ['bag', 'ball', 'bike'],
      missing: [{ pattern: 'book', blanks: [0] }, { pattern: 'book', blanks: [0, 3] }]
    },
    bill: {
      id: 'bill', word: 'Bill', phrase: 'Bill', unit: 1, letter: 'b',
      ipa: '/bɪl/', vi: 'bạn Bill',
      sentence: "Hi, I'm Bill.", sentenceVi: 'Xin chào, tớ là Bill.',
      confusables: ['girl', 'ball', 'bell'],
      missing: [{ pattern: 'Bill', blanks: [0] }, { pattern: 'Bill', blanks: [0, 1] }]
    },

    // ---- UNIT 2: C/c ----
    cake: {
      id: 'cake', word: 'cake', phrase: 'a cake', unit: 2, letter: 'c',
      ipa: '/keɪk/', vi: 'bánh ngọt',
      sentence: 'I have a cake.', sentenceVi: 'Tớ có một cái bánh ngọt.',
      confusables: ['cup', 'car', 'cat'],
      missing: [{ pattern: 'cake', blanks: [0] }, { pattern: 'cake', blanks: [0, 2] }]
    },
    car: {
      id: 'car', word: 'car', phrase: 'a car', unit: 2, letter: 'c',
      ipa: '/kɑː(r)/', vi: 'ô tô đồ chơi',
      sentence: 'I have a car.', sentenceVi: 'Tớ có một chiếc ô tô.',
      confusables: ['cat', 'cup', 'can'],
      missing: [{ pattern: 'car', blanks: [0] }, { pattern: 'car', blanks: [0, 2] }]
    },
    cat: {
      id: 'cat', word: 'cat', phrase: 'a cat', unit: 2, letter: 'c',
      ipa: '/kæt/', vi: 'con mèo',
      sentence: "It's a cat.", sentenceVi: 'Đó là một chú mèo.',
      confusables: ['car', 'hat', 'dog'],
      missing: [{ pattern: 'cat', blanks: [0] }, { pattern: 'cat', blanks: [0, 1] }]
    },
    cup: {
      id: 'cup', word: 'cup', phrase: 'a cup', unit: 2, letter: 'c',
      ipa: '/kʌp/', vi: 'cái cốc',
      sentence: 'I have a cup.', sentenceVi: 'Tớ có một cái cốc.',
      confusables: ['can', 'cake', 'cat'],
      missing: [{ pattern: 'cup', blanks: [0] }, { pattern: 'cup', blanks: [0, 2] }]
    },

    // ---- UNIT 3: A/a ----
    apple: {
      id: 'apple', word: 'apple', phrase: 'an apple', unit: 3, letter: 'a',
      ipa: '/ˈæpl/', vi: 'quả táo',
      sentence: 'This is my apple.', sentenceVi: 'Đây là quả táo của tớ.',
      confusables: ['ball', 'cake', 'hat'],
      missing: [{ pattern: 'apple', blanks: [0] }, { pattern: 'apple', blanks: [0, 4] }]
    },
    bag: {
      id: 'bag', word: 'bag', phrase: 'a bag', unit: 3, letter: 'a',
      ipa: '/bæɡ/', vi: 'cái túi / cặp',
      sentence: 'This is my bag.', sentenceVi: 'Đây là cái túi của tớ.',
      confusables: ['book', 'hat', 'can'],
      missing: [{ pattern: 'bag', blanks: [1] }, { pattern: 'bag', blanks: [0, 1] }]
    },
    can: {
      id: 'can', word: 'can', phrase: 'a can', unit: 3, letter: 'a',
      ipa: '/kæn/', vi: 'lon nước',
      sentence: 'This is my can.', sentenceVi: 'Đây là cái lon của tớ.',
      confusables: ['cup', 'cat', 'car'],
      missing: [{ pattern: 'can', blanks: [1] }, { pattern: 'can', blanks: [0, 1] }]
    },
    hat: {
      id: 'hat', word: 'hat', phrase: 'a hat', unit: 3, letter: 'a',
      ipa: '/hæt/', vi: 'cái mũ',
      sentence: 'This is my hat.', sentenceVi: 'Đây là cái mũ của tớ.',
      confusables: ['cat', 'hand', 'bag'],
      missing: [{ pattern: 'hat', blanks: [1] }, { pattern: 'hat', blanks: [0, 1] }]
    },

    // ---- UNIT 4: D/d ----
    desk: {
      id: 'desk', word: 'desk', phrase: 'a desk', unit: 4, letter: 'd',
      ipa: '/desk/', vi: 'cái bàn học',
      sentence: 'This is a desk.', sentenceVi: 'Đây là một cái bàn học.',
      confusables: ['door', 'dog', 'duck'],
      missing: [{ pattern: 'desk', blanks: [0] }, { pattern: 'desk', blanks: [0, 1] }]
    },
    dog: {
      id: 'dog', word: 'dog', phrase: 'a dog', unit: 4, letter: 'd',
      ipa: '/dɒɡ/', vi: 'con chó',
      sentence: 'This is a dog.', sentenceVi: 'Đây là một chú chó.',
      confusables: ['duck', 'cat', 'goat'],
      missing: [{ pattern: 'dog', blanks: [0] }, { pattern: 'dog', blanks: [0, 2] }]
    },
    door: {
      id: 'door', word: 'door', phrase: 'a door', unit: 4, letter: 'd',
      ipa: '/dɔː(r)/', vi: 'cánh cửa',
      sentence: 'This is a door.', sentenceVi: 'Đây là một cánh cửa.',
      confusables: ['desk', 'gate', 'dog'],
      missing: [{ pattern: 'door', blanks: [0] }, { pattern: 'door', blanks: [0, 3] }]
    },
    duck: {
      id: 'duck', word: 'duck', phrase: 'a duck', unit: 4, letter: 'd',
      ipa: '/dʌk/', vi: 'con vịt',
      sentence: 'This is a duck.', sentenceVi: 'Đây là một chú vịt.',
      confusables: ['dog', 'chicken', 'goat'],
      missing: [{ pattern: 'duck', blanks: [0] }, { pattern: 'duck', blanks: [0, 3] }]
    },

    // ---- UNIT 5: I/i ----
    chicken: {
      id: 'chicken', word: 'chicken', phrase: 'chicken', unit: 5, letter: 'i',
      ipa: '/ˈtʃɪkɪn/', vi: 'thịt gà / gà rán',
      sentence: 'I have a chicken.', sentenceVi: 'Tớ có một con gà quay.',
      confusables: ['chips', 'fish', 'milk'],
      missing: [{ pattern: 'chicken', blanks: [2, 5] }, { pattern: 'chicken', blanks: [2] }]
    },
    chips: {
      id: 'chips', word: 'chips', phrase: 'chips', unit: 5, letter: 'i',
      ipa: '/tʃɪps/', vi: 'khoai tây chiên',
      sentence: 'I like chips.', sentenceVi: 'Tớ thích khoai tây chiên.',
      confusables: ['chicken', 'fish', 'milk'],
      missing: [{ pattern: 'chips', blanks: [2] }, { pattern: 'chips', blanks: [2, 4] }]
    },
    fish: {
      id: 'fish', word: 'fish', phrase: 'fish', unit: 5, letter: 'i',
      ipa: '/fɪʃ/', vi: 'món cá',
      sentence: 'I like fish.', sentenceVi: 'Tớ thích ăn cá.',
      confusables: ['chips', 'chicken', 'milk'],
      missing: [{ pattern: 'fish', blanks: [1] }, { pattern: 'fish', blanks: [0, 1] }]
    },
    milk: {
      id: 'milk', word: 'milk', phrase: 'milk', unit: 5, letter: 'i',
      ipa: '/mɪlk/', vi: 'sữa',
      sentence: 'I like milk.', sentenceVi: 'Tớ thích uống sữa.',
      confusables: ['chips', 'can', 'cup'],
      missing: [{ pattern: 'milk', blanks: [1] }, { pattern: 'milk', blanks: [0, 1] }]
    },

    // ---- UNIT 6: E/e ----
    bell: {
      id: 'bell', word: 'bell', phrase: 'a bell', unit: 6, letter: 'e',
      ipa: '/bel/', vi: 'cái chuông',
      sentence: 'This is my bell.', sentenceVi: 'Đây là cái chuông của tớ.',
      confusables: ['ball', 'pen', 'pencil'],
      missing: [{ pattern: 'bell', blanks: [1] }, { pattern: 'bell', blanks: [0, 1] }]
    },
    pen: {
      id: 'pen', word: 'pen', phrase: 'a pen', unit: 6, letter: 'e',
      ipa: '/pen/', vi: 'bút mực',
      sentence: 'I have a pen.', sentenceVi: 'Tớ có một cái bút mực.',
      confusables: ['pencil', 'bell', 'red'],
      missing: [{ pattern: 'pen', blanks: [1] }, { pattern: 'pen', blanks: [0, 1] }]
    },
    pencil: {
      id: 'pencil', word: 'pencil', phrase: 'a pencil', unit: 6, letter: 'e',
      ipa: '/ˈpensl/', vi: 'bút chì',
      sentence: 'I have a pencil.', sentenceVi: 'Tớ có một cái bút chì.',
      confusables: ['pen', 'bell', 'book'],
      missing: [{ pattern: 'pencil', blanks: [1] }, { pattern: 'pencil', blanks: [1, 4] }]
    },
    red: {
      id: 'red', word: 'red', phrase: 'red', unit: 6, letter: 'e',
      ipa: '/red/', vi: 'màu đỏ',
      sentence: "It's red.", sentenceVi: 'Nó màu đỏ.',
      confusables: ['pen', 'bell', 'desk'],
      missing: [{ pattern: 'red', blanks: [1] }, { pattern: 'red', blanks: [0, 1] }]
    },

    // ---- UNIT 7: G/g ----
    garden: {
      id: 'garden', word: 'garden', phrase: 'a garden', unit: 7, letter: 'g',
      ipa: '/ˈɡɑːdn/', vi: 'khu vườn',
      sentence: "There's a garden.", sentenceVi: 'Có một khu vườn.',
      confusables: ['gate', 'goat', 'girl'],
      missing: [{ pattern: 'garden', blanks: [0, 3] }, { pattern: 'garden', blanks: [0] }]
    },
    gate: {
      id: 'gate', word: 'gate', phrase: 'a gate', unit: 7, letter: 'g',
      ipa: '/ɡeɪt/', vi: 'cái cổng',
      sentence: "There's a gate.", sentenceVi: 'Có một cái cổng.',
      confusables: ['garden', 'door', 'goat'],
      missing: [{ pattern: 'gate', blanks: [0] }, { pattern: 'gate', blanks: [0, 2] }]
    },
    girl: {
      id: 'girl', word: 'girl', phrase: 'a girl', unit: 7, letter: 'g',
      ipa: '/ɡɜːl/', vi: 'bé gái / bạn nữ',
      sentence: "There's a girl.", sentenceVi: 'Có một bạn gái.',
      confusables: ['goat', 'hair', 'bill'],
      missing: [{ pattern: 'girl', blanks: [0] }, { pattern: 'girl', blanks: [0, 2] }]
    },
    goat: {
      id: 'goat', word: 'goat', phrase: 'a goat', unit: 7, letter: 'g',
      ipa: '/ɡəʊt/', vi: 'con dê',
      sentence: "There's a goat.", sentenceVi: 'Có một chú dê.',
      confusables: ['horse', 'dog', 'gate'],
      missing: [{ pattern: 'goat', blanks: [0] }, { pattern: 'goat', blanks: [0, 2] }]
    },

    // ---- UNIT 8: H/h ----
    hair: {
      id: 'hair', word: 'hair', phrase: 'hair', unit: 8, letter: 'h',
      ipa: '/heə(r)/', vi: 'tóc',
      sentence: 'Touch your hair.', sentenceVi: 'Hãy chạm vào tóc của con.',
      confusables: ['head', 'hand', 'hat'],
      missing: [{ pattern: 'hair', blanks: [0] }, { pattern: 'hair', blanks: [0, 2] }]
    },
    hand: {
      id: 'hand', word: 'hand', phrase: 'a hand', unit: 8, letter: 'h',
      ipa: '/hænd/', vi: 'bàn tay',
      sentence: 'Touch your hand.', sentenceVi: 'Hãy chạm vào bàn tay của con.',
      confusables: ['horse', 'head', 'hair'],
      missing: [{ pattern: 'hand', blanks: [0] }, { pattern: 'hand', blanks: [0, 3] }]
    },
    head: {
      id: 'head', word: 'head', phrase: 'head', unit: 8, letter: 'h',
      ipa: '/hed/', vi: 'cái đầu',
      sentence: 'Touch your head.', sentenceVi: 'Hãy chạm vào đầu của con.',
      confusables: ['hair', 'hand', 'hat'],
      missing: [{ pattern: 'head', blanks: [0, 3] }, { pattern: 'head', blanks: [0] }]
    },
    horse: {
      id: 'horse', word: 'horse', phrase: 'a horse', unit: 8, letter: 'h',
      ipa: '/hɔːs/', vi: 'con ngựa',
      sentence: "There's a horse.", sentenceVi: 'Có một chú ngựa.',
      confusables: ['hand', 'goat', 'dog'],
      missing: [{ pattern: 'horse', blanks: [0] }, { pattern: 'horse', blanks: [0, 2] }]
    }
  };

  // Extra textbook scene/color helpers (not counted in the 32 core words)
  const EXTRAS = {
    bill_hi: {
      id: 'bill_hi', word: 'Hi', sentence: "Hi, I'm Bill.", unit: 1
    },
    bill_bye: {
      id: 'bill_bye', word: 'Bye', sentence: 'Bye, Bill.', unit: 1
    },
    red_pen: {
      id: 'red_pen', word: 'red pen', sentence: "It's a red pen.", unit: 6
    },
    red_pencil: {
      id: 'red_pencil', word: 'red pencil', sentence: "It's a red pencil.", unit: 6
    },
    red_bell: {
      id: 'red_bell', word: 'red bell', sentence: "It's a red bell.", unit: 6
    },
    red_desk: {
      id: 'red_desk', word: 'red desk', sentence: "It's a red desk.", unit: 6
    }
  };

  // Match sentences used in Read & Match (including exact worksheet sentences!)
  const MATCH_ITEMS = [
    { id: 'm_chicken', imgId: 'chicken', sentence: 'I have a chicken.', unit: 5 },
    { id: 'm_chips', imgId: 'chips', sentence: 'I like chips.', unit: 5 },
    { id: 'm_goat', imgId: 'goat', sentence: "There's a goat.", unit: 7 },
    { id: 'm_horse', imgId: 'horse', sentence: "There's a horse.", unit: 8 },
    { id: 'm_bell', imgId: 'bell', sentence: 'This is my bell.', unit: 6 },
    { id: 'm_cat', imgId: 'cat', sentence: "It's a cat.", unit: 2 },
    { id: 'm_ball', imgId: 'ball', sentence: 'This is my ball.', unit: 1 },
    { id: 'm_bike', imgId: 'bike', sentence: 'I have a bike.', unit: 1 },
    { id: 'm_book', imgId: 'book', sentence: 'This is a book.', unit: 1 },
    { id: 'm_bill', imgId: 'bill_hi', sentence: "Hi, I'm Bill.", unit: 1 },
    { id: 'm_cake', imgId: 'cake', sentence: 'I have a cake.', unit: 2 },
    { id: 'm_car', imgId: 'car', sentence: 'I have a car.', unit: 2 },
    { id: 'm_cup', imgId: 'cup', sentence: 'I have a cup.', unit: 2 },
    { id: 'm_apple', imgId: 'apple', sentence: 'This is my apple.', unit: 3 },
    { id: 'm_bag', imgId: 'bag', sentence: 'This is my bag.', unit: 3 },
    { id: 'm_can', imgId: 'can', sentence: 'This is my can.', unit: 3 },
    { id: 'm_hat', imgId: 'hat', sentence: 'This is my hat.', unit: 3 },
    { id: 'm_desk', imgId: 'desk', sentence: 'This is a desk.', unit: 4 },
    { id: 'm_dog', imgId: 'dog', sentence: 'This is a dog.', unit: 4 },
    { id: 'm_door', imgId: 'door', sentence: 'This is a door.', unit: 4 },
    { id: 'm_duck', imgId: 'duck', sentence: 'This is a duck.', unit: 4 },
    { id: 'm_fish', imgId: 'fish', sentence: 'I like fish.', unit: 5 },
    { id: 'm_milk', imgId: 'milk', sentence: 'I like milk.', unit: 5 },
    { id: 'm_rpen', imgId: 'red_pen', sentence: "It's a red pen.", unit: 6 },
    { id: 'm_rpencil', imgId: 'red_pencil', sentence: "It's a red pencil.", unit: 6 },
    { id: 'm_rbell', imgId: 'red_bell', sentence: "It's a red bell.", unit: 6 },
    { id: 'm_rdesk', imgId: 'red_desk', sentence: "It's a red desk.", unit: 6 },
    { id: 'm_garden', imgId: 'garden', sentence: "There's a garden.", unit: 7 },
    { id: 'm_gate', imgId: 'gate', sentence: "There's a gate.", unit: 7 },
    { id: 'm_girl', imgId: 'girl', sentence: "There's a girl.", unit: 7 },
    { id: 'm_hair', imgId: 'hair', sentence: 'Touch your hair.', unit: 8 },
    { id: 'm_hand', imgId: 'hand', sentence: 'Touch your hand.', unit: 8 },
    { id: 'm_head', imgId: 'head', sentence: 'Touch your head.', unit: 8 }
  ];

  // 5 Curated Word Bank Sets (Set 1 mirrors Photo 4 exactly!)
  const WORD_BANK_SETS = [
    {
      id: 'wb1',
      name: 'Bộ 1 (Giống phiếu mẫu)',
      words: ['Hi', 'girl', 'ball', 'milk', 'pen', 'Bye'],
      items: [
        { imgId: 'bill_bye', before: '', after: ', Bill.', answer: 'Bye', unit: 1 },
        { imgId: 'bill_hi', before: '', after: ", I'm Bill.", answer: 'Hi', unit: 1 },
        { imgId: 'pen', before: 'I have a ', after: '.', answer: 'pen', unit: 6 },
        { imgId: 'ball', before: 'This is my ', after: '.', answer: 'ball', unit: 1 },
        { imgId: 'girl', before: "There's a ", after: '.', answer: 'girl', unit: 7 },
        { imgId: 'milk', before: 'I like ', after: '.', answer: 'milk', unit: 5 }
      ]
    },
    {
      id: 'wb2',
      name: 'Bộ 2 (Unit 1–4)',
      words: ['bike', 'book', 'car', 'cat', 'apple', 'hat'],
      items: [
        { imgId: 'bike', before: 'I have a ', after: '.', answer: 'bike', unit: 1 },
        { imgId: 'book', before: 'This is a ', after: '.', answer: 'book', unit: 1 },
        { imgId: 'car', before: 'I have a ', after: '.', answer: 'car', unit: 2 },
        { imgId: 'cat', before: "It's a ", after: '.', answer: 'cat', unit: 2 },
        { imgId: 'apple', before: 'This is my ', after: '.', answer: 'apple', unit: 3 },
        { imgId: 'hat', before: 'This is my ', after: '.', answer: 'hat', unit: 3 }
      ]
    },
    {
      id: 'wb3',
      name: 'Bộ 3 (Unit 2–4)',
      words: ['cake', 'cup', 'bag', 'desk', 'dog', 'duck'],
      items: [
        { imgId: 'cake', before: 'I have a ', after: '.', answer: 'cake', unit: 2 },
        { imgId: 'cup', before: 'I have a ', after: '.', answer: 'cup', unit: 2 },
        { imgId: 'bag', before: 'This is my ', after: '.', answer: 'bag', unit: 3 },
        { imgId: 'desk', before: 'This is a ', after: '.', answer: 'desk', unit: 4 },
        { imgId: 'dog', before: 'This is a ', after: '.', answer: 'dog', unit: 4 },
        { imgId: 'duck', before: 'This is a ', after: '.', answer: 'duck', unit: 4 }
      ]
    },
    {
      id: 'wb4',
      name: 'Bộ 4 (Unit 5–7)',
      words: ['chicken', 'chips', 'fish', 'bell', 'pencil', 'goat'],
      items: [
        { imgId: 'chicken', before: 'I have a ', after: '.', answer: 'chicken', unit: 5 },
        { imgId: 'chips', before: 'I like ', after: '.', answer: 'chips', unit: 5 },
        { imgId: 'fish', before: 'I like ', after: '.', answer: 'fish', unit: 5 },
        { imgId: 'bell', before: 'This is my ', after: '.', answer: 'bell', unit: 6 },
        { imgId: 'pencil', before: 'I have a ', after: '.', answer: 'pencil', unit: 6 },
        { imgId: 'goat', before: "There's a ", after: '.', answer: 'goat', unit: 7 }
      ]
    },
    {
      id: 'wb5',
      name: 'Bộ 5 (Unit 7–8)',
      words: ['garden', 'gate', 'hair', 'hand', 'head', 'horse'],
      items: [
        { imgId: 'garden', before: "There's a ", after: '.', answer: 'garden', unit: 7 },
        { imgId: 'gate', before: "There's a ", after: '.', answer: 'gate', unit: 7 },
        { imgId: 'hair', before: 'Touch your ', after: '.', answer: 'hair', unit: 8 },
        { imgId: 'hand', before: 'Touch your ', after: '.', answer: 'hand', unit: 8 },
        { imgId: 'head', before: 'Touch your ', after: '.', answer: 'head', unit: 8 },
        { imgId: 'horse', before: "There's a ", after: '.', answer: 'horse', unit: 8 }
      ]
    }
  ];

  // 12 Unlockable Stickers
  const STICKERS = [
    { id: 'first_play', name: 'Bước Đầu Tiên', desc: 'Hoàn thành 1 lượt chơi đầu tiên', color: '#38bdf8', icon: 'cloud' },
    { id: 'stars_10', name: 'Sao Nhỏ Chăm Chỉ', desc: 'Tích lũy được 10 ngôi sao', color: '#fbbf24', icon: 'star' },
    { id: 'stars_30', name: 'Mây Tỏa Sáng', desc: 'Tích lũy được 30 ngôi sao', color: '#f59e0b', icon: 'sun' },
    { id: 'stars_60', name: 'Cầu Vồng Rực Rỡ', desc: 'Tích lũy được 60 ngôi sao', color: '#ec4899', icon: 'rainbow' },
    { id: 'stars_100', name: 'Công Chúa Ngôi Sao', desc: 'Tích lũy được 100 ngôi sao', color: '#8b5cf6', icon: 'crown' },
    { id: 'listen_pro', name: 'Tai Thính Siêu Phàm', desc: 'Hoàn thành đủ 3 game Nghe', color: '#06b6d4', icon: 'headphones' },
    { id: 'circle_star', name: 'Thánh Khoanh Tròn', desc: 'Hoàn thành Look, Read & Circle', color: '#db2777', icon: 'target' },
    { id: 'match_master', name: 'Bậc Thầy Nối Dây', desc: 'Hoàn thành Read & Match', color: '#eab308', icon: 'heart' },
    { id: 'spelling_star', name: 'Phù Thủy Chữ Cái', desc: 'Hoàn thành Fill Missing Letter', color: '#f43f5e', icon: 'sparkle' },
    { id: 'word_bank_wiz', name: 'Bút Chì Thông Thái', desc: 'Hoàn thành Look, Read & Complete', color: '#2563eb', icon: 'pencil' },
    { id: 'all_modes', name: 'Nhà Thám Hiểm', desc: 'Thử đủ cả 8 trò chơi ôn tập', color: '#10b981', icon: 'rocket' },
    { id: 'exam_champ', name: 'Quán Quân HK1', desc: 'Đạt từ 9.0 trở lên bài Thi Thử', color: '#f97316', icon: 'trophy' }
  ];

  // -------------------- Unit filters --------------------
  // filterSpec: 'all' | 'r1' | 'r2' | 'u1'..'u16' | 'units:1,2,3' | number[]
  function normalizeUnits(units) {
    const known = new Set(UNITS.map(u => u.num));
    return [...new Set((Array.isArray(units) ? units : []).map(Number))]
      .filter(n => known.has(n))
      .sort((a, b) => a - b);
  }

  // null nghĩa là "tất cả Unit"
  function parseFilterUnits(filterSpec) {
    let raw = null;
    if (Array.isArray(filterSpec)) raw = filterSpec;
    else if (filterSpec === 'r1') raw = [1, 2, 3, 4];
    else if (filterSpec === 'r2') raw = [5, 6, 7, 8];
    else if (typeof filterSpec === 'string') {
      if (filterSpec.startsWith('units:')) raw = filterSpec.slice(6).split(',');
      else if (/^u\d+$/.test(filterSpec)) raw = [filterSpec.slice(1)];
    }
    if (!raw) return null;
    const units = normalizeUnits(raw);
    return units.length ? units : null;
  }

  function getWordsByFilter(filterSpec) {
    const all = Object.values(VOCAB);
    const units = parseFilterUnits(filterSpec);
    return units ? all.filter(w => units.includes(w.unit)) : all;
  }

  function getMatchItemsByFilter(filterSpec) {
    const units = parseFilterUnits(filterSpec);
    if (!units) return MATCH_ITEMS.slice();
    const exact = MATCH_ITEMS.filter(m => units.includes(m.unit));
    if (exact.length >= 4) return exact;
    // Pad slightly if a unit has 3 entries
    const pool = MATCH_ITEMS.filter(m => !units.includes(m.unit));
    return exact.concat(pool.slice(0, 4 - exact.length));
  }

  function allUnitsLabel() {
    const nums = UNITS.map(u => u.num);
    return `Tất cả Unit ${Math.min(...nums)}–${Math.max(...nums)}`;
  }

  function getFilterLabel(filterSpec) {
    if (filterSpec === 'r1') return 'Nửa đầu HK1 (U1–4)';
    if (filterSpec === 'r2') return 'Nửa cuối HK1 (U5–8)';
    const units = parseFilterUnits(filterSpec);
    if (!units) return allUnitsLabel();
    if (units.length === 1) {
      const u = UNITS.find(x => x.num === units[0]);
      return `Unit ${u.num} (${u.letter}/${u.lower}) • ${u.vi}`;
    }
    const key = units.join(',');
    for (const sem of SEMESTERS) {
      const semUnits = getUnitsBySemester(sem.id).map(u => u.num);
      if (semUnits.join(',') === key) return `${sem.label} (U${semUnits[0]}–${semUnits[semUnits.length - 1]})`;
      const group = sem.defaultGroups.find(g => g.units.join(',') === key);
      if (group) return `${group.label} (U${units[0]}–${units[units.length - 1]})`;
    }
    return `${units.map(n => `U${n}`).join(', ')} (${getWordsByFilter(units).length} từ)`;
  }

  // -------------------- Semesters --------------------
  function getUnitsBySemester(semesterId) {
    return UNITS.filter(u => u.semester === semesterId);
  }

  function getAvailableSemesters() {
    return SEMESTERS.filter(s => getUnitsBySemester(s.id).length > 0);
  }

  function getDefaultSemesterId(savedSemesterId) {
    const available = getAvailableSemesters().map(s => s.id);
    if (available.includes(savedSemesterId)) return savedSemesterId;
    if (savedSemesterId === 'all' && available.length > 1) return 'all';
    const month = new Date().getMonth() + 1;
    return (month >= 2 && month <= 8 && available.includes('hk2')) ? 'hk2' : 'hk1';
  }

  HCM.DATA = {
    UNITS,
    SEMESTERS,
    VOCAB,
    EXTRAS,
    MATCH_ITEMS,
    WORD_BANK_SETS,
    STICKERS,
    PHONICS_POOL: ['a', 'b', 'c', 'd', 'e', 'g', 'h', 'i', 'f', 'm', 'p', 't'],
    normalizeUnits,
    parseFilterUnits,
    getWordsByFilter,
    getMatchItemsByFilter,
    getFilterLabel,
    getUnitsBySemester,
    getAvailableSemesters,
    getDefaultSemesterId
  };
})();
