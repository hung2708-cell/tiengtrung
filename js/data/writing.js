window.HanYu = window.HanYu || {};

window.HanYu.WRITING_DATA = {
  basicStrokes: [
    {
      id: 'heng',
      hanzi: '横',
      pinyin: 'héng',
      viet: 'Nét Ngang',
      direction: 'Trái ⟶ Phải',
      technique: 'Đặt bút nhấn nhẹ, kéo thẳng từ trái sang phải (hơi chếch lên khoảng 3° cho chữ vững và đẹp), kết thúc nhấn nhẹ thu bút.',
      samples: ['一', '二', '三', '十', '大'],
      svg: '<path d="M 18 52 Q 50 48 82 47" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="18" cy="52" r="4.5" fill="#C83E37"/><path d="M 75 42 L 84 47 L 76 53" fill="none" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'shu',
      hanzi: '竖',
      pinyin: 'shù',
      viet: 'Nét Sổ (Thẳng đứng)',
      direction: 'Trên ⟶ Dưới',
      technique: 'Đặt bút từ trên cao, kéo thẳng đứng vuông góc xuống dưới. Có 2 dạng: Sổ kim (nhọn đầu cuối như chữ 十) và Sổ rũ sương (tròn đầu cuối như chữ 工).',
      samples: ['十', '中', '山', '木', '丰'],
      svg: '<path d="M 50 16 L 50 84" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="50" cy="16" r="4.5" fill="#C83E37"/><path d="M 44 76 L 50 86 L 56 76" fill="none" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'pie',
      hanzi: '撇',
      pinyin: 'piě',
      viet: 'Nét Phẩy',
      direction: 'Trên phải ⟶ Dưới trái',
      technique: 'Đặt bút chắc ở phía trên bên phải, kéo cong mềm mại xuống phía dưới bên trái và nhấc dần bút tạo đuôi nhọn sắc nét.',
      samples: ['人', '八', '大', '天', '千'],
      svg: '<path d="M 68 18 Q 56 54 24 82" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="68" cy="18" r="4.5" fill="#C83E37"/><path d="M 24 72 L 22 83 L 33 81" fill="none" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'na',
      hanzi: '捺',
      pinyin: 'nà',
      viet: 'Nét Mác',
      direction: 'Trên trái ⟶ Dưới phải',
      technique: 'Khởi bút nhẹ từ trên trái, kéo xuống phải và ấn mạnh dần tay bút, đến gần cuối dừng nhẹ rồi vuốt ngang ra bên phải tạo chân mác.',
      samples: ['人', '大', '木', '文', '这'],
      svg: '<path d="M 24 22 Q 48 56 82 78" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="24" cy="22" r="4.5" fill="#C83E37"/><path d="M 73 79 L 84 79 L 79 69" fill="none" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'dian',
      hanzi: '点',
      pinyin: 'diǎn',
      viet: 'Nét Chấm',
      direction: 'Chấm nghiêng từ trên xuống dưới',
      technique: 'Đặt nhẹ đầu bút rồi ấn dần xuống theo hướng hơi chéo phải để tạo hình giọt nước đầy đặn, gọn gàng.',
      samples: ['六', '主', '永', '心', '火'],
      svg: '<path d="M 42 36 Q 53 48 58 62" stroke="currentColor" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="42" cy="36" r="4.5" fill="#C83E37"/>'
    },
    {
      id: 'ti',
      hanzi: '提',
      pinyin: 'tí',
      viet: 'Nét Hất',
      direction: 'Dưới trái ⟶ Trên phải',
      technique: 'Nhấn bút ở góc dưới bên trái, sau đó hất nhanh và nhọn về phía trên bên phải. Thường xuất hiện ở bộ thủy (氵), bộ thủ (扌).',
      samples: ['习', '打', '汉', '江', '冷'],
      svg: '<path d="M 24 72 Q 52 56 78 32" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="24" cy="72" r="4.5" fill="#C83E37"/><path d="M 69 32 L 80 30 L 77 41" fill="none" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'zhe',
      hanzi: '折',
      pinyin: 'zhé',
      viet: 'Nét Gập (Ngang gập / Sổ gập)',
      direction: 'Chuyển hướng gập góc liền mạch (1 nét)',
      technique: 'Viết nét ngang (hoặc sổ), dừng bút nhấn nhẹ tại góc gập rồi chuyển hướng vuông góc đi xuống/sang ngang mà KHÔNG nhấc bút.',
      samples: ['口', '日', '山', '目', '国'],
      svg: '<path d="M 22 28 L 72 28 L 72 78" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="22" cy="28" r="4.5" fill="#C83E37"/><path d="M 66 71 L 72 80 L 78 71" fill="none" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'gou',
      hanzi: '钩',
      pinyin: 'gōu',
      viet: 'Nét Móc (Sổ móc / Ngang móc)',
      direction: 'Kéo thẳng rồi hất móc sắc ở cuối nét',
      technique: 'Cuối nét sổ hoặc nét cong, dừng nhẹ tụ lực rồi móc nhanh lên phía trái hoặc trên tạo đầu móc sắc gọn.',
      samples: ['小', '水', '手', '了', '心'],
      svg: '<path d="M 56 16 L 56 78 L 36 66" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="56" cy="16" r="4.5" fill="#C83E37"/><path d="M 38 75 L 34 65 L 45 65" fill="none" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'shuwangou',
      hanzi: '竖弯钩',
      pinyin: 'shù wān gōu',
      viet: 'Sổ cong móc',
      direction: 'Xuống ⟶ Cong phải ⟶ Móc lên',
      technique: 'Sổ xuống, uốn cong mềm sang phải nằm ngang rồi hất móc thẳng đứng lên trên (ví dụ: 七, 儿, 也, 电).',
      samples: ['七', '儿', '也', '电', '元'],
      svg: '<path d="M 28 20 L 28 64 Q 28 76 42 76 L 74 76 L 74 58" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="28" cy="20" r="4.5" fill="#C83E37"/>'
    },
    {
      id: 'xiegou',
      hanzi: '斜钩',
      pinyin: 'xié gōu',
      viet: 'Nét Nghiêng móc',
      direction: 'Kéo cong chéo phải xuống dưới rồi móc lên',
      technique: 'Kéo dài hơi cong chéo xuống góc dưới phải tạo dáng vững chãi, cuối nét hất móc thẳng lên (chữ 我, 钱, 成).',
      samples: ['我', '成', '钱', '找', '民'],
      svg: '<path d="M 30 18 Q 46 58 72 80 L 76 62" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="30" cy="18" r="4.5" fill="#C83E37"/>'
    },
    {
      id: 'wogou',
      hanzi: '卧钩',
      pinyin: 'wò gōu',
      viet: 'Nét Nằm móc',
      direction: 'Cong nằm như trăng khuyết rồi móc về trong',
      technique: 'Đặt bút uốn cong nằm ngang giống hình vầng trăng lưỡi liềm, cuối nét móc chéo vào tâm chữ (chữ 心, 思, 想).',
      samples: ['心', '思', '想', '您', '感'],
      svg: '<path d="M 22 44 Q 34 78 76 74 L 68 58" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="22" cy="44" r="4.5" fill="#C83E37"/>'
    },
    {
      id: 'hengzhegou',
      hanzi: '横折钩',
      pinyin: 'héng zhé gōu',
      viet: 'Ngang gập móc',
      direction: 'Ngang ⟶ Gập xuống ⟶ Móc trái',
      technique: 'Kết hợp nét ngang, gập vuông góc đi xuống và móc vào trong bên trái (chữ 月, 习, 同, 问).',
      samples: ['月', '习', '同', '问', '用'],
      svg: '<path d="M 22 24 L 74 24 L 74 80 L 58 68" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="22" cy="24" r="4.5" fill="#C83E37"/>'
    }
  ],

  strokeRules: [
    {
      num: 1,
      title: 'Ngang trước, sổ sau',
      chinese: '先横后竖',
      pinyin: 'Xiān héng hòu shù',
      desc: 'Khi nét ngang và nét sổ giao nhau, luôn viết nét ngang trước rồi mới kéo nét sổ đi qua sau.',
      examples: ['十', '干', '丰', '木']
    },
    {
      num: 2,
      title: 'Phẩy trước, mác sau',
      chinese: '先撇后捺',
      pinyin: 'Xiān piě hòu nà',
      desc: 'Khi nét phẩy (chếch trái) và nét mác (chếch phải) đi thành cặp, viết nét phẩy trước rồi mới viết nét mác.',
      examples: ['人', '八', '大', '天']
    },
    {
      num: 3,
      title: 'Trên trước, dưới sau',
      chinese: '从上到下',
      pinyin: 'Cóng shàng dào xià',
      desc: 'Các bộ phận xếp chồng theo chiều dọc thì viết từ phần trên cùng xuống lần lượt đến phần đáy.',
      examples: ['三', '二', '京', '字']
    },
    {
      num: 4,
      title: 'Trái trước, phải sau',
      chinese: '从左到右',
      pinyin: 'Cóng zuǒ dào yòu',
      desc: 'Các bộ phận xếp cạnh nhau theo chiều ngang thì hoàn thành phần bên trái trước rồi viết phần bên phải.',
      examples: ['你', '好', '明', '川']
    },
    {
      num: 5,
      title: 'Ngoài trước, trong sau',
      chinese: '先外后内',
      pinyin: 'Xiān wài hòu nèi',
      desc: 'Với chữ có khung bao quanh phía trên hoặc ba mặt (như 门, 冂), viết khung bao ngoài trước rồi mới điền phần bên trong.',
      examples: ['月', '问', '同', '风']
    },
    {
      num: 6,
      title: 'Vào trước, đóng cửa sau',
      chinese: '先进后关',
      pinyin: 'Xiān jìn hòu guān',
      desc: 'Với chữ có khung đóng kín 4 mặt (bộ 囗), viết 3 cạnh mở trước, điền toàn bộ chữ bên trong, cuối cùng mới kéo nét ngang đáy đóng cửa lại.',
      examples: ['国', '回', '日', '目']
    },
    {
      num: 7,
      title: 'Giữa trước, hai bên sau',
      chinese: '先中间后两边',
      pinyin: 'Xiān zhōngjiān hòu liǎngbiān',
      desc: 'Với chữ đối xứng hai bên có trục thẳng ở giữa, viết trục giữa trước rồi mới viết cánh trái và cánh phải để cân đối.',
      examples: ['小', '水', '山', '永']
    }
  ],

  radicals: [
    { glyph: '一', variant: '', strokes: 1, hanViet: 'Nhất', meaning: 'Số một, mặt đất', examples: ['一', '三', '天'] },
    { glyph: '人', variant: '亻', strokes: 2, hanViet: 'Nhân', meaning: 'Con người (đứng bên trái thành 亻)', examples: ['你', '他', '休'] },
    { glyph: '刀', variant: '刂', strokes: 2, hanViet: 'Đao', meaning: 'Con dao, cắt gọt', examples: ['分', '到', '利'] },
    { glyph: '力', variant: '', strokes: 2, hanViet: 'Lực', meaning: 'Sức mạnh, cố gắng', examples: ['动', '努', '助'] },
    { glyph: '十', variant: '', strokes: 2, hanViet: 'Thập', meaning: 'Số mười, đầy đủ', examples: ['千', '早', '南'] },
    { glyph: '又', variant: '', strokes: 2, hanViet: 'Hựu', meaning: 'Bàn tay phải, lặp lại', examples: ['友', '双', '取'] },
    { glyph: '冫', variant: '', strokes: 2, hanViet: 'Băng', meaning: 'Nước đá, lạnh giá', examples: ['冷', '冰', '准'] },
    { glyph: '讠', variant: '言', strokes: 2, hanViet: 'Ngôn', meaning: 'Lời nói, ngôn ngữ', examples: ['说', '请', '谢'] },
    { glyph: '口', variant: '', strokes: 3, hanViet: 'Khẩu', meaning: 'Cái miệng, lời nói, ăn uống', examples: ['吃', '喝', '叫'] },
    { glyph: '囗', variant: '', strokes: 3, hanViet: 'Vi', meaning: 'Vây quanh, lãnh thổ', examples: ['国', '回', '园'] },
    { glyph: '土', variant: '', strokes: 3, hanViet: 'Thổ', meaning: 'Đất đai, địa điểm', examples: ['在', '地', '坐'] },
    { glyph: '大', variant: '', strokes: 3, hanViet: 'Đại', meaning: 'To lớn, người dang tay', examples: ['天', '太', '夫'] },
    { glyph: '女', variant: '', strokes: 3, hanViet: 'Nữ', meaning: 'Phụ nữ, mẹ, chị em', examples: ['好', '妈', '姐'] },
    { glyph: '子', variant: '', strokes: 3, hanViet: 'Tử', meaning: 'Con cái, trẻ nhỏ', examples: ['学', '字', '孩'] },
    { glyph: '宀', variant: '', strokes: 3, hanViet: 'Miên', meaning: 'Mái nhà, che chở', examples: ['家', '安', '字'] },
    { glyph: '小', variant: '', strokes: 3, hanViet: 'Tiểu', meaning: 'Nhỏ bé', examples: ['少', '尖', '常'] },
    { glyph: '山', variant: '', strokes: 3, hanViet: 'Sơn', meaning: 'Ngọn núi', examples: ['岁', '岛', '峰'] },
    { glyph: '工', variant: '', strokes: 3, hanViet: 'Công', meaning: 'Công việc, thợ thủ công', examples: ['左', '差', '巧'] },
    { glyph: '广', variant: '', strokes: 3, hanViet: 'Nghiễm', meaning: 'Mái hiên rộng, cửa hàng', examples: ['店', '床', '座'] },
    { glyph: '弓', variant: '', strokes: 3, hanViet: 'Cung', meaning: 'Cây cung, kéo căng', examples: ['张', '强', '引'] },
    { glyph: '彳', variant: '', strokes: 3, hanViet: 'Xích', meaning: 'Bước chân đi, đường phố', examples: ['很', '行', '得'] },
    { glyph: '氵', variant: '水', strokes: 3, hanViet: 'Thủy', meaning: 'Nước, sông biển, chất lỏng', examples: ['汉', '河', '洗'] },
    { glyph: '忄', variant: '心', strokes: 3, hanViet: 'Tâm', meaning: 'Trái tim, tình cảm, suy nghĩ', examples: ['忙', '快', '情'] },
    { glyph: '扌', variant: '手', strokes: 3, hanViet: 'Thủ', meaning: 'Bàn tay, động tác cầm nắm', examples: ['打', '找', '把'] },
    { glyph: '艹', variant: '艸', strokes: 3, hanViet: 'Thảo', meaning: 'Cỏ cây, hoa lá, thực vật', examples: ['茶', '花', '菜'] },
    { glyph: '辶', variant: '辵', strokes: 3, hanViet: 'Sước', meaning: 'Đi lại, di chuyển trên đường', examples: ['这', '进', '远'] },
    { glyph: '纟', variant: '糸', strokes: 3, hanViet: 'Mịch', meaning: 'Sợi tơ, vải vóc, kết nối', examples: ['给', '红', '练'] },
    { glyph: '饣', variant: '食', strokes: 3, hanViet: 'Thực', meaning: 'Thức ăn, ăn uống', examples: ['饭', '饿', '饮'] },
    { glyph: '心', variant: '忄', strokes: 4, hanViet: 'Tâm', meaning: 'Trái tim, cảm xúc', examples: ['想', '思', '您'] },
    { glyph: '手', variant: '扌', strokes: 4, hanViet: 'Thủ', meaning: 'Bàn tay', examples: ['看', '拿', '掌'] },
    { glyph: '日', variant: '', strokes: 4, hanViet: 'Nhật', meaning: 'Mặt trời, ngày, thời gian', examples: ['明', '时', '早'] },
    { glyph: '月', variant: '', strokes: 4, hanViet: 'Nguyệt / Nhục', meaning: 'Mặt trăng, tháng; hoặc thịt/cơ thể', examples: ['朋', '期', '脸'] },
    { glyph: '木', variant: '', strokes: 4, hanViet: 'Mộc', meaning: 'Cây cối, đồ gỗ', examples: ['休', '本', '桌'] },
    { glyph: '火', variant: '灬', strokes: 4, hanViet: 'Hỏa', meaning: 'Lửa, nóng, nấu nướng', examples: ['热', '烧', '点'] },
    { glyph: '王', variant: '玉', strokes: 4, hanViet: 'Vương / Ngọc', meaning: 'Vua hoặc đá quý (ngọc)', examples: ['现', '玩', '班'] },
    { glyph: '贝', variant: '', strokes: 4, hanViet: 'Bối', meaning: 'Vỏ sò (tiền tệ cổ), tài sản', examples: ['贵', '买', '费'] },
    { glyph: '车', variant: '', strokes: 4, hanViet: 'Xa', meaning: 'Xe cộ, phương tiện', examples: ['轻', '辆', '转'] },
    { glyph: '门', variant: '', strokes: 3, hanViet: 'Môn', meaning: 'Cánh cửa, cổng', examples: ['问', '间', '开'] },
    { glyph: '目', variant: '', strokes: 5, hanViet: 'Mục', meaning: 'Con mắt, nhìn ngắm', examples: ['看', '睡', '眼'] },
    { glyph: '石', variant: '', strokes: 5, hanViet: 'Thạch', meaning: 'Đá, cứng rắn', examples: ['破', '研', '碗'] },
    { glyph: '禾', variant: '', strokes: 5, hanViet: 'Hòa', meaning: 'Cây lúa, nông nghiệp', examples: ['和', '秋', '种'] },
    { glyph: '钅', variant: '金', strokes: 5, hanViet: 'Kim', meaning: 'Kim loại, vàng bạc, tiền', examples: ['钱', '银', '钟'] },
    { glyph: '竹', variant: '⺮', strokes: 6, hanViet: 'Trúc', meaning: 'Cây tre trúc, đồ đan lát', examples: ['笑', '笔', '第'] },
    { glyph: '米', variant: '', strokes: 6, hanViet: 'Mễ', meaning: 'Hạt gạo, lương thực', examples: ['粉', '精', '糖'] },
    { glyph: '耳', variant: '', strokes: 6, hanViet: 'Nhĩ', meaning: 'Đôi tai, nghe ngóng', examples: ['听', '联', '职'] },
    { glyph: '衣', variant: '衤', strokes: 6, hanViet: 'Y', meaning: 'Quần áo, trang phục', examples: ['初', '补', '裤'] },
    { glyph: '足', variant: '⻊', strokes: 7, hanViet: 'Túc', meaning: 'Bàn chân, chạy nhảy', examples: ['跑', '路', '跳'] },
    { glyph: '雨', variant: '', strokes: 8, hanViet: 'Vũ', meaning: 'Mưa, hiện tượng thời tiết', examples: ['雪', '零', '雷'] }
  ],

  // Detailed Vietnamese character breakdowns for popular characters
  charInfo: {
    '你': { pinyin: 'nǐ', hanViet: 'Nhĩ', meaning: 'Bạn, anh, chị', radical: '亻 (Nhân đứng)', strokes: 7, structure: 'Trái – Phải (⿰)', mnemonic: 'Người (亻) đứng cạnh chữ 尔 — đại từ chỉ người đối diện.', steps: ['Phẩy (trái)', 'Sổ thẳng', 'Phẩy ngắn', 'Ngang móc', 'Sổ móc ở giữa', 'Phẩy trái', 'Chấm phải'] },
    '好': { pinyin: 'hǎo', hanViet: 'Hảo', meaning: 'Tốt, đẹp, khỏe', radical: '女 (Nữ)', strokes: 6, structure: 'Trái – Phải (⿰)', mnemonic: 'Người mẹ (女) ôm đứa con (子) — hình ảnh hạnh phúc, tốt đẹp.', steps: ['Phẩy chấm (bộ Nữ)', 'Phẩy', 'Ngang hất', 'Ngang phẩy (chữ Tử)', 'Cong móc', 'Ngang dài'] },
    '我': { pinyin: 'wǒ', hanViet: 'Ngã', meaning: 'Tôi, tớ, mình', radical: '戈 (Qua)', strokes: 7, structure: 'Độc thể / Hợp thể', mnemonic: 'Bàn tay (手) cầm vũ khí (戈) tự bảo vệ bản thân — nghĩa là "tôi".', steps: ['Phẩy ngắn trên trái', 'Ngang dài', 'Sổ móc', 'Hất lên phải', 'Nghiêng móc dài (斜钩)', 'Phẩy chéo xuống trái', 'Chấm nhỏ góc trên phải'] },
    '中': { pinyin: 'zhōng', hanViet: 'Trung', meaning: 'Ở giữa, trung tâm, Trung Quốc', radical: '丨 (Cổn)', strokes: 4, structure: 'Độc thể (đối xứng)', mnemonic: 'Một đường thẳng xuyên chính giữa hình chữ nhật — nghĩa là trung tâm.', steps: ['Sổ trái', 'Ngang gập phải', 'Ngang đáy đóng khung', 'Sổ thẳng xuyên tâm từ trên xuống dưới'] },
    '国': { pinyin: 'guó', hanViet: 'Quốc', meaning: 'Đất nước, quốc gia', radical: '囗 (Vi)', strokes: 8, structure: 'Bao kín 4 mặt (⿴)', mnemonic: 'Viên ngọc quý (玉) được bảo vệ bên trong biên giới (囗) là quốc gia. Áp dụng quy tắc "Vào trước đóng sau".', steps: ['Sổ trái khung ngoài', 'Ngang gập phải khung ngoài', 'Ngang trên chữ Ngọc', 'Ngang giữa chữ Ngọc', 'Sổ giữa chữ Ngọc', 'Ngang dưới chữ Ngọc', 'Chấm nhỏ bên phải', 'Ngang đáy đóng kín khung 囗'] },
    '学': { pinyin: 'xué', hanViet: 'Học', meaning: 'Học tập, nghiên cứu', radical: '子 (Tử)', strokes: 8, structure: 'Trên – Dưới (⿱)', mnemonic: 'Đứa trẻ (子) ngồi dưới mái trường (冖) tiếp thu tri thức (⺌).', steps: ['Chấm trái', 'Chấm giữa', 'Phẩy phải', 'Chấm trái mái hiên', 'Ngang móc mái hiên', 'Ngang phẩy chữ Tử', 'Cong móc chữ Tử', 'Ngang dài'] },
    '习': { pinyin: 'xí', hanViet: 'Tập', meaning: 'Ôn tập, luyện tập, thói quen', radical: '乙 (Ất)', strokes: 3, structure: 'Độc thể', mnemonic: 'Hình ảnh đôi cánh chim non vỗ đi vỗ lại để tập bay.', steps: ['Ngang gập móc (横折钩)', 'Chấm nhỏ bên trong', 'Nét hất (提) từ dưới trái lên'] },
    '永': { pinyin: 'yǒng', hanViet: 'Vĩnh', meaning: 'Mãi mãi, vĩnh cửu', radical: '水 (Thủy)', strokes: 5, structure: 'Độc thể', mnemonic: 'Chữ mẫu nổi tiếng "Vĩnh Tự Bát Pháp" (永字八法) hội tụ đủ 8 nét cơ bản của thư pháp Hán.', steps: ['Chấm đỉnh đầu', 'Ngang gập sổ móc dài', 'Ngang phẩy bên trái', 'Phẩy ngắn trên phải', 'Mác dài kéo xuống dưới phải'] },
    '人': { pinyin: 'rén', hanViet: 'Nhân', meaning: 'Con người', radical: '人 (Nhân)', strokes: 2, structure: 'Độc thể', mnemonic: 'Hai nét tựa vào nhau như hình dáng con người đứng bằng hai chân. Quy tắc: Phẩy trước mác sau.', steps: ['Phẩy dài từ trên xuống dưới trái', 'Mác từ thân phẩy kéo xuống phải'] },
    '爱': { pinyin: 'ài', hanViet: 'Ái', meaning: 'Yêu thương, thích', radical: '爫 (Trảo)', strokes: 10, structure: 'Trên – Dưới (⿱)', mnemonic: 'Bàn tay (爫) che chở (冖) cho người bạn thân (友) bên dưới.', steps: ['Phẩy ngang trên đỉnh', 'Chấm trái', 'Chấm giữa', 'Phẩy phải', 'Chấm mái trái', 'Ngang móc mái', 'Ngang giữa', 'Phẩy dài chữ Hữu', 'Ngang phẩy', 'Mác dài'] },
    '汉': { pinyin: 'hàn', hanViet: 'Hán', meaning: 'Tiếng Hán, dân tộc Hán', radical: '氵 (Thủy)', strokes: 5, structure: 'Trái – Phải (⿰)', mnemonic: 'Ba giọt nước (氵) sông Hán Thủy ghép với bộ Hựu (又).', steps: ['Chấm trên trái', 'Chấm giữa trái', 'Hất lên (bộ 氵)', 'Ngang phẩy (bộ 又)', 'Mác dài'] },
    '语': { pinyin: 'yǔ', hanViet: 'Ngữ', meaning: 'Ngôn ngữ, tiếng nói', radical: '讠 (Ngôn)', strokes: 9, structure: 'Trái – Phải (⿰)', mnemonic: 'Bộ Ngôn (讠 - lời nói) kết hợp với chữ Ngô (吾).', steps: ['Chấm (讠)', 'Ngang gập hất (讠)', 'Ngang trên chữ 五', 'Sổ hơi nghiêng', 'Ngang gập', 'Ngang dài', 'Sổ trái chữ 口', 'Ngang gập chữ 口', 'Ngang đáy đóng 口'] },
    '谢': { pinyin: 'xiè', hanViet: 'Tạ', meaning: 'Cảm ơn', radical: '讠 (Ngôn)', strokes: 12, structure: 'Trái – Giữa – Phải (⿲)', mnemonic: 'Dùng lời nói (讠) khiêm tốn cúi mình (身) đúng phép tắc (寸) để cảm ơn.', steps: ['Bộ Ngôn (2 nét: chấm, ngang gập hất)', 'Chữ Thân 身 (7 nét: phẩy, sổ, ngang gập móc, 2 ngang trong, hất dài, phẩy xuyên)', 'Chữ Thốn 寸 (3 nét: ngang, sổ móc, chấm)'] },
    '水': { pinyin: 'shuǐ', hanViet: 'Thủy', meaning: 'Nước', radical: '水 (Thủy)', strokes: 4, structure: 'Đối xứng', mnemonic: 'Dòng nước chảy ở giữa và sóng bắn sang hai bên. Quy tắc: Giữa trước hai bên sau.', steps: ['Sổ móc ở chính giữa', 'Ngang phẩy bên trái', 'Phẩy ngắn trên phải', 'Mác kéo xuống dưới phải'] },
    '心': { pinyin: 'xīn', hanViet: 'Tâm', meaning: 'Trái tim, tấm lòng', radical: '心 (Tâm)', strokes: 4, structure: 'Độc thể', mnemonic: 'Hình ảnh quả tim với ba chấm xung quanh nét nằm móc (卧钩).', steps: ['Chấm trái hơi hướng xuống', 'Nét nằm móc (卧钩)', 'Chấm giữa phía trên', 'Chấm phải ngoài cùng'] },
    '家': { pinyin: 'jiā', hanViet: 'Gia', meaning: 'Gia đình, nhà cửa', radical: '宀 (Miên)', strokes: 10, structure: 'Trên – Dưới (⿱)', mnemonic: 'Dưới mái nhà (宀) có nuôi lợn (豕) — biểu tượng gia đình ấm no thời xưa.', steps: ['Chấm đỉnh mái', 'Chấm trái mái', 'Ngang móc mái', 'Ngang ngắn', 'Phẩy ngắn', 'Cong móc đứng', 'Phẩy trong 1', 'Phẩy trong 2', 'Phẩy ngắn phải', 'Mác dài'] },
    '龙': { pinyin: 'lóng', hanViet: 'Long', meaning: 'Con rồng', radical: '龙 (Long)', strokes: 5, structure: 'Độc thể', mnemonic: 'Dáng rồng uốn lượn bay lên trời với nét sổ cong móc mạnh mẽ.', steps: ['Ngang', 'Phẩy dài', 'Sổ cong móc (竖弯钩)', 'Phẩy ngắn giao vào móc', 'Chấm trên phải'] },
    '福': { pinyin: 'fú', hanViet: 'Phúc', meaning: 'Phúc lành, may mắn', radical: '礻 (Thị)', strokes: 13, structure: 'Trái – Phải (⿰)', mnemonic: 'Có áo mặc/tế lễ (礻), một mái nhà (一), miệng ăn (口) và ruộng đất (田) là có Phúc.', steps: ['Bộ 礻 (4 nét: chấm, ngang phẩy, sổ, chấm)', 'Ngang trên', 'Chữ 口 (3 nét)', 'Chữ 田 (5 nét: sổ, ngang gập, ngang trong, sổ trong, ngang đóng)'] }
  }
};
