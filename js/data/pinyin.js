window.HanYu = window.HanYu || {};

window.HanYu.PINYIN_DATA = {
  tones: [
    {
      num: 1,
      name: 'Thanh 1 (Âm bình — 阴平)',
      mark: 'ā',
      pitch: '55',
      color: '#C83E37',
      examplePinyin: 'mā',
      exampleHanzi: '妈',
      meaning: 'Mẹ',
      desc: 'Đọc cao, ngang và đều giọng, giữ nguyên độ cao từ đầu đến cuối (như nốt Sol ngân dài, không lên không xuống).',
      tip: 'Giống tiếng Việt đọc chữ "ma" nhưng nâng cao giọng hơn và kéo dài đều.',
      svgPath: 'M 20 26 L 140 26'
    },
    {
      num: 2,
      name: 'Thanh 2 (Dương bình — 阳平)',
      mark: 'á',
      pitch: '35',
      color: '#2E6F5E',
      examplePinyin: 'má',
      exampleHanzi: '麻',
      meaning: 'Tê / Cây gai',
      desc: 'Đọc từ độ cao trung bình đi vút lên cao, cảm giác như đang hỏi ngược lại "Hả?".',
      tip: 'Gần giống dấu sắc (´) trong tiếng Việt nhưng lên giọng mềm và kéo dài hơn một chút.',
      svgPath: 'M 20 62 Q 80 48 140 24'
    },
    {
      num: 3,
      name: 'Thanh 3 (Thượng thanh — 上声)',
      mark: 'ǎ',
      pitch: '214',
      color: '#B8862B',
      examplePinyin: 'mǎ',
      exampleHanzi: '马',
      meaning: 'Con ngựa',
      desc: 'Hạ giọng xuống mức thấp nhất rồi vòng lên. Trong giao tiếp tự nhiên, thường đọc "nửa thanh 3" (chỉ xuống thấp 21).',
      tip: 'Gần giống dấu hỏi (?) giọng miền Bắc khi đọc rõ, nhưng nhấn xuống sâu ở cổ họng.',
      svgPath: 'M 20 68 Q 55 96 82 90 Q 112 72 140 42'
    },
    {
      num: 4,
      name: 'Thanh 4 (Khứ thanh — 去声)',
      mark: 'à',
      pitch: '51',
      color: '#3B5B92',
      examplePinyin: 'mà',
      exampleHanzi: '骂',
      meaning: 'Mắng',
      desc: 'Bắt đầu từ mức cao nhất rồi rơi mạnh, dứt khoát xuống thấp nhất — ngắn, sắc và có lực.',
      tip: 'Như khi bạn ra lệnh dứt khoát hoặc nói chữ "hạ!" thật nhanh và mạnh từ trên cao xuống.',
      svgPath: 'M 20 22 Q 78 52 140 94'
    },
    {
      num: 0,
      name: 'Thanh nhẹ (Khinh thanh — 轻声)',
      mark: 'a',
      pitch: '•',
      color: '#6E665E',
      examplePinyin: 'ma',
      exampleHanzi: '吗',
      meaning: 'Trợ từ nghi vấn (không?)',
      desc: 'Không có dấu thanh, đọc rất nhẹ, ngắn và lướt qua, độ cao phụ thuộc vào thanh điệu của âm tiết đứng ngay trước nó.',
      tip: 'Ví dụ: 妈妈 (māma), 谢谢 (xièxie), 爸爸 (bàba). Đọc lướt khoảng 1/2 độ dài âm bình thường.',
      svgPath: 'M 74 56 A 6 6 0 1 0 86 56 A 6 6 0 1 0 74 56'
    }
  ],

  sandhiRules: [
    {
      title: '1. Biến điệu hai thanh 3 liền nhau (3 + 3 → 2 + 3)',
      formula: 'Thanh 3 + Thanh 3  ⟶  Thanh 2 + Thanh 3',
      detail: 'Khi hai âm tiết mang thanh 3 đứng cạnh nhau, âm tiết đầu tiên đọc đổi thành thanh 2 (khi viết Pinyin vẫn giữ nguyên dấu thanh 3 gốc).',
      examples: [
        { hanzi: '你好', written: 'nǐ hǎo', spoken: 'ní hǎo', meaning: 'Xin chào' },
        { hanzi: '很好', written: 'hěn hǎo', spoken: 'hén hǎo', meaning: 'Rất tốt' },
        { hanzi: '水果', written: 'shuǐguǒ', spoken: 'shuíguǒ', meaning: 'Hoa quả' }
      ]
    },
    {
      title: '2. Biến điệu của chữ 不 (bù — không)',
      formula: '不 (bù) + Thanh 4  ⟶  bú + Thanh 4',
      detail: 'Đứng độc lập hoặc trước thanh 1, 2, 3 thì đọc nguyên gốc là bù (thanh 4). Đứng trước thanh 4 thì đổi thành bú (thanh 2).',
      examples: [
        { hanzi: '不对', written: 'bù duì', spoken: 'bú duì', meaning: 'Không đúng' },
        { hanzi: '不是', written: 'bù shì', spoken: 'bú shì', meaning: 'Không phải' },
        { hanzi: '不去', written: 'bù qù', spoken: 'bú qù', meaning: 'Không đi' },
        { hanzi: '不吃', written: 'bù chī', spoken: 'bù chī', meaning: 'Không ăn (giữ nguyên)' }
      ]
    },
    {
      title: '3. Biến điệu của chữ 一 (yī — một)',
      formula: 'Đếm số: yī  |  + Thanh 4 → yí  |  + Thanh 1, 2, 3 → yì',
      detail: 'Khi đếm số thứ tự (第一, 一二三) đọc là yī. Khi đứng trước thanh 4 đọc thành yí (thanh 2). Khi đứng trước thanh 1, 2, 3 đọc thành yì (thanh 4).',
      examples: [
        { hanzi: '一个', written: 'yī gè', spoken: 'yí gè', meaning: 'Một cái' },
        { hanzi: '一天', written: 'yī tiān', spoken: 'yì tiān', meaning: 'Một ngày' },
        { hanzi: '一年', written: 'yī nián', spoken: 'yì nián', meaning: 'Một năm' },
        { hanzi: '一起', written: 'yī qǐ', spoken: 'yì qǐ', meaning: 'Cùng nhau' }
      ]
    },
    {
      title: '4. Quy tắc viết tắt với ü (j, q, x, y)',
      formula: 'j / q / x / y + ü  ⟶  ju, qu, xu, yu (bỏ hai chấm)',
      detail: 'j, q, x, y không bao giờ ghép với u mà chỉ ghép với ü, nên khi viết lược bỏ hai dấu chấm trên đầu nhưng vẫn đọc tròn môi như ü.',
      examples: [
        { hanzi: '去', written: 'qù', spoken: 'qǜ', meaning: 'Đi' },
        { hanzi: '学习', written: 'xuéxí', spoken: 'xüéxí', meaning: 'Học tập' },
        { hanzi: '鱼', written: 'yú', spoken: 'yǘ', meaning: 'Con cá' }
      ]
    }
  ],

  initialGroups: [
    {
      group: 'Âm hai môi (双唇音)',
      note: 'Khép hai môi rồi mở ra phát âm.',
      items: [
        { py: 'b', sample: '爸', speak: '波', tip: 'Đọc gần như "p" tiếng Việt (không bật hơi, không rung thanh quản như "b" Việt).' },
        { py: 'p', sample: '怕', speak: '坡', tip: 'Giống "b" nhưng BẬT HƠI mạnh (đặt tờ giấy trước miệng sẽ thấy bay).' },
        { py: 'm', sample: '妈', speak: '摸', tip: 'Giống âm "m" trong tiếng Việt.' }
      ]
    },
    {
      group: 'Âm môi răng (唇齿音)',
      note: 'Răng trên chạm nhẹ môi dưới.',
      items: [
        { py: 'f', sample: '发', speak: '佛', tip: 'Giống âm "ph" trong tiếng Việt.' }
      ]
    },
    {
      group: 'Âm đầu lưỡi giữa (舌尖中音)',
      note: 'Đầu lưỡi chạm lợi hàm trên.',
      items: [
        { py: 'd', sample: '大', speak: '得', tip: 'Đọc gần như "t" tiếng Việt (không bật hơi).' },
        { py: 't', sample: '他', speak: '特', tip: 'Đọc như "th" tiếng Việt, BẬT HƠI mạnh.' },
        { py: 'n', sample: '你', speak: '呢', tip: 'Giống âm "n" trong tiếng Việt.' },
        { py: 'l', sample: '来', speak: '勒', tip: 'Giống âm "l" trong tiếng Việt.' }
      ]
    },
    {
      group: 'Âm cuống lưỡi (舌根音)',
      note: 'Nâng phần gốc lưỡi chạm ngạc mềm.',
      items: [
        { py: 'g', sample: '哥', speak: '哥', tip: 'Đọc gần như "c / k" tiếng Việt (không bật hơi).' },
        { py: 'k', sample: '看', speak: '科', tip: 'Đọc như "kh" tiếng Việt nhưng BẬT HƠI mạnh từ cuống họng.' },
        { py: 'h', sample: '好', speak: '喝', tip: 'Nằm giữa âm "h" và "kh" nhẹ của tiếng Việt, có ma sát nhẹ ở cổ.' }
      ]
    },
    {
      group: 'Âm mặt lưỡi (舌面音)',
      note: 'Mặt lưỡi áp sát ngạc cứng, đầu lưỡi đặt sau răng dưới.',
      items: [
        { py: 'j', sample: '家', speak: '鸡', tip: 'Đọc gần như "ch" mềm (không bật hơi), miệng hơi mỉm cười.' },
        { py: 'q', sample: '去', speak: '七', tip: 'Như âm "j" nhưng BẬT HƠI mạnh, gần giống "ch" bật hơi.' },
        { py: 'x', sample: '谢', speak: '西', tip: 'Đọc gần như "x" mềm tiếng Việt, đầu lưỡi hướng xuống răng dưới.' }
      ]
    },
    {
      group: 'Âm đầu lưỡi trước (舌尖前音)',
      note: 'Đầu lưỡi phẳng đặt sát mặt sau răng cửa trên, KHÔNG uốn lưỡi.',
      items: [
        { py: 'z', sample: '在', speak: '资', tip: 'Đọc gần như "ch" nhẹ nhưng không bật hơi, phát âm thẳng qua kẽ răng.' },
        { py: 'c', sample: '菜', speak: '雌', tip: 'Như "z" nhưng BẬT HƠI mạnh ("ts" bật hơi).' },
        { py: 's', sample: '三', speak: '思', tip: 'Giống "x" tiếng Việt nhưng sắc hơn (xì hơi nhẹ qua kẽ răng).' }
      ]
    },
    {
      group: 'Âm đầu lưỡi sau / Uốn lưỡi (舌尖后音)',
      note: 'Cong đầu lưỡi lên chạm nhẹ vòm miệng trên.',
      items: [
        { py: 'zh', sample: '中', speak: '知', tip: 'Đọc giống "tr" miền Bắc uốn lưỡi, không bật hơi.' },
        { py: 'ch', sample: '吃', speak: '吃', tip: 'Uốn lưỡi như "zh" nhưng BẬT HƠI mạnh.' },
        { py: 'sh', sample: '是', speak: '诗', tip: 'Đọc giống "s" uốn lưỡi nặng trong tiếng Việt.' },
        { py: 'r', sample: '人', speak: '日', tip: 'Uốn lưỡi và rung nhẹ, giống "r" nhưng không rung đầu lưỡi quá mạnh.' }
      ]
    },
    {
      group: 'Bán nguyên âm (零声母引导)',
      note: 'Đứng đầu âm tiết khi vận mẫu bắt đầu bằng i, u, ü.',
      items: [
        { py: 'y', sample: '一', speak: '衣', tip: 'Đọc như âm "i" dài dẫn vào nguyên âm sau.' },
        { py: 'w', sample: '我', speak: '乌', tip: 'Đọc tròn môi như "u / qu" nhẹ.' }
      ]
    }
  ],

  finalGroups: [
    {
      group: 'Vận mẫu đơn (单韵母 — 6 âm)',
      items: [
        { py: 'a', speak: '啊', tip: 'Mở rộng miệng, đọc giống "a" tiếng Việt.' },
        { py: 'o', speak: '喔', tip: 'Tròn môi, đọc lai giữa "ô" và "ua" (uô).' },
        { py: 'e', speak: '鹅', tip: 'Môi dẹt tự nhiên, đọc giống "ơ" hơi kéo về "ưa".' },
        { py: 'i', speak: '衣', tip: 'Giống "i" tiếng Việt. (Sau z,c,s,zh,ch,sh,r đọc như "ư").' },
        { py: 'u', speak: '乌', tip: 'Chu môi tròn, giống "u" tiếng Việt.' },
        { py: 'ü', speak: '迂', tip: 'Miệng tròn như đọc "u" nhưng phát ra âm "i" (như "uy" không mở miệng).' }
      ]
    },
    {
      group: 'Vận mẫu kép (复韵母 — 13 âm)',
      items: [
        { py: 'ai', speak: '爱', tip: 'Giống "ai" tiếng Việt.' },
        { py: 'ei', speak: '诶', tip: 'Giống "ây" tiếng Việt.' },
        { py: 'ao', speak: '奥', tip: 'Giống "ao" tiếng Việt.' },
        { py: 'ou', speak: '欧', tip: 'Giống "âu" tiếng Việt.' },
        { py: 'ia', speak: '呀', tip: 'Đọc nhanh "i + a" (ya).' },
        { py: 'ie', speak: '耶', tip: 'Đọc gần như "ia / iê" (nhấn âm ê).' },
        { py: 'ua', speak: '蛙', tip: 'Giống "oa" tiếng Việt.' },
        { py: 'uo', speak: '窝', tip: 'Giống "uô" tiếng Việt.' },
        { py: 'üe', speak: '约', tip: 'Đọc nhanh "ü + ê" (uyê).' },
        { py: 'iao', speak: '要', tip: 'Đọc nhanh "i + ao" (eo).' },
        { py: 'iou (iu)', speak: '优', tip: 'Khi ghép với thanh mẫu viết là "iu", đọc là "i + âu" (iêu).' },
        { py: 'uai', speak: '外', tip: 'Giống "oai" tiếng Việt.' },
        { py: 'uei (ui)', speak: '威', tip: 'Khi ghép viết là "ui", đọc là "u + ây" (uây).' }
      ]
    },
    {
      group: 'Vận mẫu mũi trước -n (前鼻韵母 — 8 âm)',
      items: [
        { py: 'an', speak: '安', tip: 'Giống "an" tiếng Việt.' },
        { py: 'en', speak: '恩', tip: 'Giống "ân" tiếng Việt.' },
        { py: 'in', speak: '因', tip: 'Giống "in" tiếng Việt.' },
        { py: 'ün', speak: '晕', tip: 'Đọc "ü + n" (uyn).' },
        { py: 'ian', speak: '烟', tip: 'Đọc giống "ien" (i + en), KHÔNG đọc là "ian".' },
        { py: 'uan', speak: '弯', tip: 'Giống "oan" tiếng Việt.' },
        { py: 'uen (un)', speak: '温', tip: 'Khi ghép viết là "un", đọc là "uân".' },
        { py: 'üan', speak: '冤', tip: 'Đọc là "uy + en" (uyên).' }
      ]
    },
    {
      group: 'Vận mẫu mũi sau -ng & uốn lưỡi (后鼻韵母 & 卷舌 — 9 âm)',
      items: [
        { py: 'ang', speak: '昂', tip: 'Giống "ang" tiếng Việt, vang sâu.' },
        { py: 'eng', speak: '鞥', tip: 'Giống "âng" tiếng Việt, mũi sau.' },
        { py: 'ing', speak: '英', tip: 'Giống "inh" (i + êng) tiếng Việt.' },
        { py: 'ong', speak: '翁', tip: 'Giống "ung" tròn môi.' },
        { py: 'iang', speak: '央', tip: 'Đọc nhanh "i + ang".' },
        { py: 'uang', speak: '汪', tip: 'Giống "oang" tiếng Việt.' },
        { py: 'ueng', speak: '翁', tip: 'Đọc là "uâng" (viết độc lập là weng).' },
        { py: 'iong', speak: '拥', tip: 'Đọc là "i + ung".' },
        { py: 'er', speak: '二', tip: 'Đọc "ơ" đồng thời cuộn cong đầu lưỡi lên (âm uốn lưỡi đặc trưng Bắc Kinh).' }
      ]
    }
  ],

  wholeSyllables: [
    { py: 'zhi', sample: '知', tip: 'Uốn lưỡi, âm i đọc kéo dài như "ư"' },
    { py: 'chi', sample: '吃', tip: 'Uốn lưỡi bật hơi + "ư"' },
    { py: 'shi', sample: '师', tip: 'Uốn lưỡi nhẹ + "ư"' },
    { py: 'ri', sample: '日', tip: 'Uốn lưỡi rung nhẹ + "ư"' },
    { py: 'zi', sample: '资', tip: 'Không uốn lưỡi + "ư"' },
    { py: 'ci', sample: '次', tip: 'Không uốn lưỡi bật hơi + "ư"' },
    { py: 'si', sample: '四', tip: 'Không uốn lưỡi xì hơi + "ư"' },
    { py: 'yi', sample: '一', tip: 'Đọc thẳng là "i"' },
    { py: 'wu', sample: '五', tip: 'Đọc thẳng là "u"' },
    { py: 'yu', sample: '鱼', tip: 'Đọc tròn môi là "ü"' },
    { py: 'ye', sample: '也', tip: 'Đọc là "iê"' },
    { py: 'yue', sample: '月', tip: 'Đọc là "uyê"' },
    { py: 'yuan', sample: '元', tip: 'Đọc là "uyên"' },
    { py: 'yin', sample: '音', tip: 'Đọc là "in"' },
    { py: 'yun', sample: '云', tip: 'Đọc là "uyn"' },
    { py: 'ying', sample: '英', tip: 'Đọc là "inh"' }
  ],

  combinerSamples: {
    'm+a': ['妈', '麻', '马', '骂'],
    'b+a': ['八', '拔', '把', '爸'],
    'd+a': ['搭', '答', '打', '大'],
    't+a': ['他', '塔', '踏', '踏'],
    'n+i': ['妮', '尼', '你', '逆'],
    'h+ao': ['蒿', '豪', '好', '号'],
    'zh+ong': ['中', '重', '肿', '种'],
    'x+ue': ['薛', '学', '雪', '血'],
    'sh+i': ['诗', '十', '使', '是'],
    'w+o': ['窝', '我', '我', '卧'],
    'l+ai': ['来', '来', '来', '赖'],
    'g+uo': ['锅', '国', '果', '过'],
    'j+ia': ['家', '夹', '假', '架'],
    'q+u': ['区', '渠', '取', '去'],
    'ch+i': ['吃', '池', '尺', '翅'],
    'r+en': ['人', '人', '忍', '认'],
    'z+ai': ['栽', '载', '宰', '在'],
    'c+ai': ['猜', '才', '彩', '菜'],
    's+an': ['三', '伞', '伞', '散'],
    'f+an': ['翻', '烦', '反', '饭'],
    'k+an': ['刊', '看', '砍', '看'],
    'p+eng': ['烹', '朋', '捧', '碰']
  }
};
