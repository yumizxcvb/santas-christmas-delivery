/* =========================================================================
 * Santa's Christmas Delivery - 題庫資料檔 (Question Bank)
 * -------------------------------------------------------------------------
 * 總共 50 題，每場遊戲隨機抽出 30 題（不重複，涵蓋四大題型）：
 *   - picture   (圖片猜單字 / 剪影題) : 20 題 → 每場隨機抽 12 題
 *   - spelling  (英文拼字)             : 10 題 → 每場隨機抽  6 題
 *   - meaning   (單字意思)             : 10 題 → 每場隨機抽  6 題
 *   - en_to_zh  (英翻中)               : 10 題 → 每場隨機抽  6 題
 *
 * 【老師／家長修改教學】
 *   每題都有：
 *     id      : 唯一編號（請勿重複）
 *     type    : 'picture' | 'spelling' | 'meaning' | 'en_to_zh'
 *     prompt  : 題目文字
 *     options : 四個選項（只能有一個正確答案）
 *     answer  : 正確答案文字（必須與 options 中其中一項完全相同）
 *     word    : （選填）顯示在卡片上的英文單字
 *     zh      : （選填）中文提示或單字意思
 *     imageKey: （選填）對應 src/assets/silhouettes.js 中的剪影名稱
 * ========================================================================= */

window.SantaGame = window.SantaGame || {};

window.SantaGame.QUESTION_BANK = [
  /* ===================== A. Picture Questions (20 題) ===================== */
  {
    id: 'pic-01',
    type: 'picture',
    imageKey: 'santa',
    prompt: 'What is it?',
    promptZh: '猜猜看！這個剪影是誰呢？',
    options: ['Santa Claus', 'snowman', 'reindeer', 'elf'],
    answer: 'Santa Claus',
    zh: '聖誕老人'
  },
  {
    id: 'pic-02',
    type: 'picture',
    imageKey: 'tree',
    prompt: 'What is it?',
    promptZh: '猜猜看！這個黑色剪影是什麼？',
    options: ['Christmas tree', 'wreath', 'candy cane', 'candle'],
    answer: 'Christmas tree',
    zh: '聖誕樹'
  },
  {
    id: 'pic-03',
    type: 'picture',
    imageKey: 'snowman',
    prompt: 'What is it?',
    promptZh: '猜猜看！這個黑色剪影是什麼？',
    options: ['snowman', 'gingerbread man', 'angel', 'snowflake'],
    answer: 'snowman',
    zh: '雪人'
  },
  {
    id: 'pic-04',
    type: 'picture',
    imageKey: 'reindeer',
    prompt: 'What do you want?',
    promptZh: '你想要什麼呢？看看黑色剪影！',
    options: ['reindeer', 'sleigh', 'bell', 'mitten'],
    answer: 'reindeer',
    zh: '馴鹿'
  },
  {
    id: 'pic-05',
    type: 'picture',
    imageKey: 'sleigh',
    prompt: 'What is it?',
    promptZh: '猜猜看！這個黑色剪影是什麼？',
    options: ['sleigh', 'chimney', 'fireplace', 'present'],
    answer: 'sleigh',
    zh: '雪橇'
  },
  {
    id: 'pic-06',
    type: 'picture',
    imageKey: 'stocking',
    prompt: 'What do you have?',
    promptZh: '你有什麼東西呢？看看剪影猜單字！',
    options: ['stocking', 'mitten', 'bell', 'star'],
    answer: 'stocking',
    zh: '聖誕襪'
  },
  {
    id: 'pic-07',
    type: 'picture',
    imageKey: 'present',
    prompt: 'What do you want?',
    promptZh: '聖誕節你想要什麼呢？',
    options: ['present', 'ornament', 'candle', 'wreath'],
    answer: 'present',
    zh: '禮物'
  },
  {
    id: 'pic-08',
    type: 'picture',
    imageKey: 'bell',
    prompt: 'What do you have?',
    promptZh: '你有什麼東西呢？看看剪影！',
    options: ['bell', 'star', 'ornament', 'stocking'],
    answer: 'bell',
    zh: '鈴鐺'
  },
  {
    id: 'pic-09',
    type: 'picture',
    imageKey: 'candycane',
    prompt: 'What do you want?',
    promptZh: '你想要哪一個聖誕點心呢？',
    options: ['candy cane', 'gingerbread man', 'candle', 'chimney'],
    answer: 'candy cane',
    zh: '拐杖糖'
  },
  {
    id: 'pic-10',
    type: 'picture',
    imageKey: 'wreath',
    prompt: 'What is it?',
    promptZh: '猜猜看！掛在門上的這個剪影是什麼？',
    options: ['wreath', 'ornament', 'snowflake', 'star'],
    answer: 'wreath',
    zh: '聖誕花圈'
  },
  {
    id: 'pic-11',
    type: 'picture',
    imageKey: 'gingerbread',
    prompt: 'What do you want?',
    promptZh: '你想要吃哪一個可愛的餅乾呢？',
    options: ['gingerbread man', 'snowman', 'elf', 'Santa Claus'],
    answer: 'gingerbread man',
    zh: '薑餅人'
  },
  {
    id: 'pic-12',
    type: 'picture',
    imageKey: 'snowflake',
    prompt: 'What is it?',
    promptZh: '猜猜看！冬天從天空飄下來的是什麼？',
    options: ['snowflake', 'star', 'wreath', 'bell'],
    answer: 'snowflake',
    zh: '雪花'
  },
  {
    id: 'pic-13',
    type: 'picture',
    imageKey: 'star',
    prompt: 'What do you have?',
    promptZh: '你有什麼閃亮亮的東西呢？',
    options: ['star', 'snowflake', 'bell', 'candle'],
    answer: 'star',
    zh: '星星'
  },
  {
    id: 'pic-14',
    type: 'picture',
    imageKey: 'chimney',
    prompt: 'What is it?',
    promptZh: '聖誕老人會從這裡爬進屋子喔！',
    options: ['chimney', 'fireplace', 'sleigh', 'present'],
    answer: 'chimney',
    zh: '煙囪'
  },
  {
    id: 'pic-15',
    type: 'picture',
    imageKey: 'elf',
    prompt: 'What is it?',
    promptZh: '猜猜看！誰是聖誕老人的小幫手？',
    options: ['elf', 'Santa Claus', 'angel', 'snowman'],
    answer: 'elf',
    zh: '小精靈'
  },
  {
    id: 'pic-16',
    type: 'picture',
    imageKey: 'mitten',
    prompt: 'What do you have?',
    promptZh: '冬天戴在手上暖呼呼的東西是什麼？',
    options: ['mitten', 'stocking', 'present', 'wreath'],
    answer: 'mitten',
    zh: '連指手套'
  },
  {
    id: 'pic-17',
    type: 'picture',
    imageKey: 'candle',
    prompt: 'What do you have?',
    promptZh: '看看剪影！它會發光、暖暖的喔！',
    options: ['candle', 'bell', 'candy cane', 'star'],
    answer: 'candle',
    zh: '蠟燭'
  },
  {
    id: 'pic-18',
    type: 'picture',
    imageKey: 'angel',
    prompt: 'What is it?',
    promptZh: '猜猜看！有翅膀和光環的剪影是誰？',
    options: ['angel', 'elf', 'snowman', 'gingerbread man'],
    answer: 'angel',
    zh: '天使'
  },
  {
    id: 'pic-19',
    type: 'picture',
    imageKey: 'ornament',
    prompt: 'What do you have?',
    promptZh: '掛在聖誕樹上圓圓的裝飾品是什麼？',
    options: ['ornament', 'wreath', 'bell', 'present'],
    answer: 'ornament',
    zh: '聖誕球飾品'
  },
  {
    id: 'pic-20',
    type: 'picture',
    imageKey: 'fireplace',
    prompt: 'What is it?',
    promptZh: '猜猜看！房子裡面暖呼呼、掛襪子的地方！',
    options: ['fireplace', 'chimney', 'sleigh', 'Christmas tree'],
    answer: 'fireplace',
    zh: '壁爐'
  },

  /* ===================== B. Spelling Questions (10 題) ===================== */
  {
    id: 'spl-01',
    type: 'spelling',
    imageKey: 'stocking',
    zh: '聖誕襪',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「聖誕襪」正確的英文拼字！',
    options: ['stocking', 'stucking', 'stacking', 'stockeng'],
    answer: 'stocking'
  },
  {
    id: 'spl-02',
    type: 'spelling',
    imageKey: 'reindeer',
    zh: '馴鹿',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「馴鹿」正確的英文拼字！',
    options: ['reindeer', 'raindeer', 'riendeer', 'reinder'],
    answer: 'reindeer'
  },
  {
    id: 'spl-03',
    type: 'spelling',
    imageKey: 'sleigh',
    zh: '雪橇',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「雪橇」正確的英文拼字！',
    options: ['sleigh', 'sliegh', 'slegh', 'slaigh'],
    answer: 'sleigh'
  },
  {
    id: 'spl-04',
    type: 'spelling',
    imageKey: 'chimney',
    zh: '煙囪',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「煙囪」正確的英文拼字！',
    options: ['chimney', 'chimny', 'cheminy', 'chimey'],
    answer: 'chimney'
  },
  {
    id: 'spl-05',
    type: 'spelling',
    imageKey: 'snowman',
    zh: '雪人',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「雪人」正確的英文拼字！',
    options: ['snowman', 'snoman', 'snowmon', 'snowmann'],
    answer: 'snowman'
  },
  {
    id: 'spl-06',
    type: 'spelling',
    imageKey: 'present',
    zh: '禮物',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「禮物」正確的英文拼字！',
    options: ['present', 'presant', 'prezent', 'prisent'],
    answer: 'present'
  },
  {
    id: 'spl-07',
    type: 'spelling',
    imageKey: 'gingerbread',
    zh: '薑餅',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「薑餅」正確的英文拼字！',
    options: ['gingerbread', 'gingerbred', 'jingerbread', 'gingerbraed'],
    answer: 'gingerbread'
  },
  {
    id: 'spl-08',
    type: 'spelling',
    imageKey: 'candycane',
    zh: '拐杖糖',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「拐杖糖」正確的英文拼字！',
    options: ['candy cane', 'candie cane', 'candy cain', 'cendy cane'],
    answer: 'candy cane'
  },
  {
    id: 'spl-09',
    type: 'spelling',
    imageKey: 'wreath',
    zh: '聖誕花圈',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「聖誕花圈」正確的英文拼字！',
    options: ['wreath', 'wreeth', 'wreth', 'wraeth'],
    answer: 'wreath'
  },
  {
    id: 'spl-10',
    type: 'spelling',
    imageKey: 'mitten',
    zh: '連指手套',
    prompt: 'Choose the correct spelling!',
    promptZh: '請選出「連指手套」正確的英文拼字！',
    options: ['mitten', 'miten', 'mittan', 'metten'],
    answer: 'mitten'
  },

  /* ===================== C. Word Meaning Questions (10 題) ===================== */
  {
    id: 'mng-01',
    type: 'meaning',
    word: 'Santa Claus',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A kind old man in red who brings gifts.',
      'A tiny white ice crystal from the sky.',
      'A round ring of leaves hung on a door.',
      'A shiny metal thing that goes jingle.'
    ],
    answer: 'A kind old man in red who brings gifts.',
    zh: '聖誕老人'
  },
  {
    id: 'mng-02',
    type: 'meaning',
    word: 'sleigh',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A vehicle that slides over snow.',
      'A sweet brown cookie shaped like a person.',
      'A pipe on a roof where smoke goes out.',
      'A big sock hung by the fireplace.'
    ],
    answer: 'A vehicle that slides over snow.',
    zh: '雪橇'
  },
  {
    id: 'mng-03',
    type: 'meaning',
    word: 'chimney',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A pipe on the roof where smoke goes out.',
      'A deer with big antlers in the snow.',
      'A pretty ball hung on a Christmas tree.',
      'A warm glove for winter days.'
    ],
    answer: 'A pipe on the roof where smoke goes out.',
    zh: '煙囪'
  },
  {
    id: 'mng-04',
    type: 'meaning',
    word: 'stocking',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A big sock hung up to hold small gifts.',
      'A sweet stick with red and white stripes.',
      'A bright shape shining in the night sky.',
      'A cute little helper who makes toys.'
    ],
    answer: 'A big sock hung up to hold small gifts.',
    zh: '聖誕襪'
  },
  {
    id: 'mng-05',
    type: 'meaning',
    word: 'reindeer',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A deer with antlers that pulls the sleigh.',
      'A person made of three balls of snow.',
      'A box with a pretty bow inside.',
      'A stick of wax with a small flame.'
    ],
    answer: 'A deer with antlers that pulls the sleigh.',
    zh: '馴鹿'
  },
  {
    id: 'mng-06',
    type: 'meaning',
    word: 'wreath',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A round ring of green leaves and bows.',
      'A vehicle pulled by reindeer on snow.',
      'A shiny metal thing that rings loudly.',
      'A tiny white flake falling in winter.'
    ],
    answer: 'A round ring of green leaves and bows.',
    zh: '聖誕花圈'
  },
  {
    id: 'mng-07',
    type: 'meaning',
    word: 'ornament',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A pretty decoration hung on a tree.',
      'A warm place inside with a glowing fire.',
      'A sweet cookie with icing buttons.',
      'A cold white animal in the ocean.'
    ],
    answer: 'A pretty decoration hung on a tree.',
    zh: '聖誕樹飾品'
  },
  {
    id: 'mng-08',
    type: 'meaning',
    word: 'gingerbread',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A sweet brown cookie shaped like a person.',
      'A pipe on top of a cozy snowy house.',
      'A big red bag full of toys.',
      'A bright gold star on a tree top.'
    ],
    answer: 'A sweet brown cookie shaped like a person.',
    zh: '薑餅'
  },
  {
    id: 'mng-09',
    type: 'meaning',
    word: 'snowflake',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A tiny white ice crystal falling in winter.',
      'A red and white striped sweet candy.',
      'A round decoration on a front door.',
      'A cheerful old man with a white beard.'
    ],
    answer: 'A tiny white ice crystal falling in winter.',
    zh: '雪花'
  },
  {
    id: 'mng-10',
    type: 'meaning',
    word: 'bell',
    prompt: 'What does it mean?',
    promptZh: '請選出正確的英文解釋！',
    options: [
      'A shiny metal thing that rings "jingle!"',
      'A big sock hung near the fireplace.',
      'A soft glove that keeps fingers warm.',
      'A tall green tree with lights on it.'
    ],
    answer: 'A shiny metal thing that rings "jingle!"',
    zh: '鈴鐺'
  },

  /* ===================== D. English to Chinese (10 題) ===================== */
  {
    id: 'zh-01',
    type: 'en_to_zh',
    word: 'Merry Christmas',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['聖誕快樂', '新年快樂', '生日快樂', '節日假期'],
    answer: '聖誕快樂'
  },
  {
    id: 'zh-02',
    type: 'en_to_zh',
    word: 'Christmas Eve',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['聖誕夜（平安夜）', '聖誕樹頂', '北極村莊', '雪人派對'],
    answer: '聖誕夜（平安夜）'
  },
  {
    id: 'zh-03',
    type: 'en_to_zh',
    word: 'North Pole',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['北極', '南極', '雪橇', '煙囪'],
    answer: '北極'
  },
  {
    id: 'zh-04',
    type: 'en_to_zh',
    word: 'jingle',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['叮叮噹噹響', '下大雪', '吃餅乾', '點蠟燭'],
    answer: '叮叮噹噹響'
  },
  {
    id: 'zh-05',
    type: 'en_to_zh',
    word: 'wish',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['願望／許願', '禮物盒', '雪花', '冬天的風'],
    answer: '願望／許願'
  },
  {
    id: 'zh-06',
    type: 'en_to_zh',
    word: 'celebrate',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['慶祝', '包裝', '睡覺', '迷路'],
    answer: '慶祝'
  },
  {
    id: 'zh-07',
    type: 'en_to_zh',
    word: 'decorate',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['裝飾', '運送', '烘焙', '許願'],
    answer: '裝飾'
  },
  {
    id: 'zh-08',
    type: 'en_to_zh',
    word: 'holiday',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['節日／假期', '聖誕襪', '星期一', '功課表'],
    answer: '節日／假期'
  },
  {
    id: 'zh-09',
    type: 'en_to_zh',
    word: 'fireplace',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['壁爐', '花園', '雪地', '客廳門'],
    answer: '壁爐'
  },
  {
    id: 'zh-10',
    type: 'en_to_zh',
    word: 'wrap',
    prompt: 'What is this in Chinese?',
    promptZh: '請選出正確的中文翻譯！',
    options: ['包裝（禮物）', '寄出（信件）', '打開（窗戶）', '唱歌（報佳音）'],
    answer: '包裝（禮物）'
  }
];
