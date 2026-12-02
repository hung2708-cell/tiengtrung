window.HanYu = window.HanYu || {};

window.HanYu.GRAMMAR_DATA = [
  // ================= HSK 1 =================
  {
    id: 'g1-svo',
    level: 'HSK 1',
    category: 'Cấu trúc câu',
    title: 'Trật tự câu cơ bản & Vị trí Thời gian – Địa điểm',
    pattern: 'Chủ ngữ + [Thời gian] + [Địa điểm] + Động từ + Tân ngữ',
    summary: 'Tiếng Trung giống tiếng Việt ở cấu trúc S + V + O, nhưng Trạng ngữ thời gian và địa điểm LUÔN đặt TRƯỚC động từ.',
    explanation: 'Trong tiếng Việt ta nói "Tôi học tiếng Trung ở trường vào sáng mai", nhưng tiếng Trung bắt buộc đưa Thời gian và Địa điểm lên trước động từ: "Tôi + sáng mai + ở trường + học tiếng Trung". Thời gian có thể đặt trước hoặc sau Chủ ngữ.',
    mistake: 'Sai: 我学习中文在学校。 ❌  →  Đúng: 我在学校学习中文。 ✅',
    examples: [
      { cn: '我明天在图书馆学习汉语。', py: 'Wǒ míngtiān zài túshūguǎn xuéxí Hànyǔ.', vi: 'Ngày mai tôi học tiếng Hán ở thư viện.' },
      { cn: '晚上八点我在家看书。', py: 'Wǎnshang bā diǎn wǒ zài jiā kànshū.', vi: '8 giờ tối tôi đọc sách ở nhà.' },
      { cn: '他每天早上喝咖啡。', py: 'Tā měitiān zǎoshang hē kāfēi.', vi: 'Mỗi sáng anh ấy đều uống cà phê.' }
    ]
  },
  {
    id: 'g1-shi',
    level: 'HSK 1',
    category: 'Cấu trúc câu',
    title: 'Câu chữ 是 (shì) — "Là"',
    pattern: 'Chủ ngữ + 是 / 不是 + Danh từ',
    summary: 'Dùng để nối chủ ngữ với danh từ (nghề nghiệp, quốc tịch, danh tính). KHÔNG dùng 是 trước tính từ!',
    explanation: 'Chữ 是 tương đương "là" trong tiếng Việt. Phủ định dùng 不是 (đọc biến điệu là bú shì). Lưu ý quan trọng: tuyệt đối không dùng 是 để nối trực tiếp với tính từ như tiếng Anh (is happy), mà phải dùng phó từ mức độ như 很 (hěn).',
    mistake: 'Sai: 她是很漂亮。 ❌  →  Đúng: 她很漂亮。 ✅ (Cô ấy rất xinh đẹp)',
    examples: [
      { cn: '我是越南人，他是中国人。', py: 'Wǒ shì Yuènán rén, tā shì Zhōngguó rén.', vi: 'Tôi là người Việt Nam, anh ấy là người Trung Quốc.' },
      { cn: '王老师不是医生，她是老师。', py: 'Wáng lǎoshī bú shì yīshēng, tā shì lǎoshī.', vi: 'Cô Vương không phải bác sĩ, cô ấy là giáo viên.' },
      { cn: '这是我的汉语书。', py: 'Zhè shì wǒ de Hànyǔ shū.', vi: 'Đây là sách tiếng Hán của tôi.' }
    ]
  },
  {
    id: 'g1-hen',
    level: 'HSK 1',
    category: 'Cấu trúc câu',
    title: 'Câu vị ngữ tính từ với 很 (hěn)',
    pattern: 'Chủ ngữ + 很 / 非常 / 不 + Tính từ',
    summary: 'Khi tính từ làm vị ngữ trong câu khẳng định trung tính, tiếng Trung thường thêm 很 trước tính từ để giữ nhịp điệu câu.',
    explanation: 'Trong câu "我很好" (Tôi khỏe), chữ 很 thường bị làm nhạt nghĩa (không nhất thiết dịch là "rất"). Nếu bỏ 很 mà chỉ nói "我好" thì câu mang hàm ý so sánh ngầm ("Tôi tốt, còn anh ấy thì không"). Phủ định dùng 不 + Tính từ.',
    mistake: 'Tránh nói cộc lốc: 今天冷。 (trừ khi so sánh)  →  Tự nhiên hơn: 今天很冷。 ✅',
    examples: [
      { cn: '今天天气很热。', py: 'Jīntiān tiānqì hěn rè.', vi: 'Thời tiết hôm nay nóng.' },
      { cn: '这本书不贵，很便宜。', py: 'Zhè běn shū bú guì, hěn piányi.', vi: 'Cuốn sách này không đắt, rất rẻ.' },
      { cn: '中国菜非常好吃。', py: 'Zhōngguó cài fēicháng hǎochī.', vi: 'Món ăn Trung Quốc vô cùng ngon.' }
    ]
  },
  {
    id: 'g1-de',
    level: 'HSK 1',
    category: 'Trợ từ',
    title: 'Trợ từ kết cấu 的 (de) — Sở hữu & Định ngữ',
    pattern: 'Định ngữ (Người sở hữu / Tính từ / Cụm từ) + 的 + Danh từ trung tâm',
    summary: 'Biểu thị sở hữu ("của") hoặc nối tính từ/mệnh đề mô tả với danh từ đứng SAU nó — ngược hoàn toàn thứ tự tiếng Việt!',
    explanation: 'Trong tiếng Việt ta nói "cuốn sách mới của tôi" (Danh từ trước, mô tả sau), nhưng tiếng Trung đặt TẤT CẢ phần mô tả lên TRƯỚC 的 và danh từ chính đứng cuối cùng. Với quan hệ ruột thịt thân thiết (mẹ tôi, nhà tôi), có thể lược bỏ 的: 我妈妈, 我家.',
    mistake: 'Sai: 书的新 ❌  →  Đúng: 新的书 ✅ (Sách mới)',
    examples: [
      { cn: '这是我朋友的手机。', py: 'Zhè shì wǒ péngyou de shǒujī.', vi: 'Đây là điện thoại của bạn tôi.' },
      { cn: '我喜欢安静的地方。', py: 'Wǒ xǐhuan ānjìng de dìfang.', vi: 'Tôi thích những nơi yên tĩnh.' },
      { cn: '昨天买的苹果很甜。', py: 'Zuótiān mǎi de píngguǒ hěn tián.', vi: 'Táo mua hôm qua rất ngọt.' }
    ]
  },
  {
    id: 'g1-questions',
    level: 'HSK 1',
    category: 'Câu nghi vấn',
    title: 'Các dạng câu hỏi cơ bản (吗, 呢, 什么, 哪, 谁, 几, 多少)',
    pattern: 'Câu trần thuật + 吗？  |  Chủ ngữ + Động từ + Từ để hỏi?',
    summary: 'Câu hỏi tiếng Trung KHÔNG đảo ngữ! Chỉ cần thêm 吗 vào cuối câu hoặc thay từ để hỏi vào đúng vị trí của câu trả lời.',
    explanation: '1) Thêm 吗 (ma) vào cuối câu trần thuật để hỏi Có/Không. 2) Dùng 呢 (ne) để hỏi vắn tắt ("...thì sao?"). 3) Với các đại từ nghi vấn (什么 cái gì, 谁 ai, 哪儿 ở đâu, 几 mấy, 多少 bao nhiêu), đặt chúng tại đúng vị trí câu trả lời và KHÔNG thêm 吗 ở cuối.',
    mistake: 'Sai: 你叫什么名字吗？ ❌  →  Đúng: 你叫什么名字？ ✅',
    examples: [
      { cn: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', vi: 'Bạn là học sinh phải không?' },
      { cn: '我很好，你呢？', py: 'Wǒ hěn hǎo, nǐ ne?', vi: 'Tôi rất khỏe, còn bạn thì sao?' },
      { cn: '这个杯子多少钱？', py: 'Zhège bēizi duōshao qián?', vi: 'Cái cốc này bao nhiêu tiền?' },
      { cn: '你去哪儿？', py: 'Nǐ qù nǎr?', vi: 'Bạn đi đâu vậy?' }
    ]
  },
  {
    id: 'g1-you-mei',
    level: 'HSK 1',
    category: 'Động từ',
    title: 'Động từ 有 (yǒu) & Phủ định 没有 (méiyǒu)',
    pattern: 'A + 有 / 没有 + B  |  Địa điểm + 有 + Danh từ',
    summary: 'Biểu thị "có / sở hữu" hoặc "tồn tại ở đâu có cái gì". Phủ định của 有 LUÔN là 没有, không bao giờ dùng 不有!',
    explanation: 'Chữ 有 dùng trong hai ngữ cảnh: (1) Sở hữu cá nhân ("Tôi có anh trai"), (2) Tồn tại ở vị trí ("Trên bàn có một quyển sách"). Khi phủ định tuyệt đối không dùng 不, chỉ dùng 没 hoặc 没有.',
    mistake: 'Sai: 我不有钱。 ❌  →  Đúng: 我没有钱。 ✅',
    examples: [
      { cn: '我有一个姐姐和一个弟弟。', py: 'Wǒ yǒu yí gè jiějie hé yí gè dìdi.', vi: 'Tôi có một chị gái và một em trai.' },
      { cn: '今天我没有时间。', py: 'Jīntiān wǒ méiyǒu shíjiān.', vi: 'Hôm nay tôi không có thời gian.' },
      { cn: '桌子上有一台电脑。', py: 'Zhuōzi shàng yǒu yì tái diànnǎo.', vi: 'Trên bàn có một chiếc máy tính.' }
    ]
  },
  {
    id: 'g1-measure',
    level: 'HSK 1',
    category: 'Lượng từ',
    title: 'Số từ + Lượng từ + Danh từ & Phân biệt 二 (èr) vs 两 (liǎng)',
    pattern: 'Số từ / 这 / 那 / 几 + Lượng từ + Danh từ',
    summary: 'Giữa số đếm (hoặc 这/那/几) và danh từ BẮT BUỘC phải có Lượng từ (量词). Trước lượng từ dùng 两 (liǎng), không dùng 二!',
    explanation: 'Mỗi nhóm danh từ có lượng từ riêng: 个 (chung), 本 (sách/vở), 杯 (cốc/ly), 位 (người - trang trọng), 张 (vật phẳng: bàn, vé, giấy), 件 (quần áo, sự việc), 只 (động vật nhỏ). Khi đếm số 2 trước lượng từ phải dùng 两 (两个人, 两本书).',
    mistake: 'Sai: 二个人 / 三书 ❌  →  Đúng: 两个人 / 三本书 ✅',
    examples: [
      { cn: '请给我两杯热茶。', py: 'Qǐng gěi wǒ liǎng bēi rè chá.', vi: 'Vui lòng cho tôi hai ly trà nóng.' },
      { cn: '我买了三本中文词典。', py: 'Wǒ mǎi le sān běn Zhōngwén cídiǎn.', vi: 'Tôi đã mua ba cuốn từ điển tiếng Trung.' },
      { cn: '这位是我们的李老师。', py: 'Zhè wèi shì wǒmen de Lǐ lǎoshī.', vi: 'Vị này là thầy/cô Lý của chúng tôi.' }
    ]
  },
  {
    id: 'g1-modal',
    level: 'HSK 1',
    category: 'Động từ năng nguyện',
    title: 'Phân biệt 会 (huì), 能 (néng), 可以 (kěyǐ)',
    pattern: 'Chủ ngữ + 会 / 能 / 可以 + Động từ',
    summary: 'Cả ba đều có thể dịch là "có thể / biết", nhưng khác nhau về nguồn gốc khả năng: học được (会), điều kiện/năng lực (能), được phép (可以).',
    explanation: '• 会 (huì): Kỹ năng phải thông qua học tập mới làm được (nói ngoại ngữ, lái xe, bơi); hoặc dự đoán "sẽ" xảy ra.\n• 能 (néng): Khả năng thể chất hoặc điều kiện khách quan cho phép (có thể uống 5 ly, không bị cản trở).\n• 可以 (kěyǐ): Xin phép / được phép (Có thể ngồi đây không?), hoặc đề xuất.',
    mistake: 'Sai khi hỏi "Bạn biết nói tiếng Trung không?": 你能说汉语吗？(chưa chuẩn) → Đúng: 你会说汉语吗？ ✅',
    examples: [
      { cn: '我会说一点儿汉语。', py: 'Wǒ huì shuō yìdiǎnr Hànyǔ.', vi: 'Tôi biết nói một chút tiếng Hán.' },
      { cn: '明天可能会下雨。', py: 'Míngtiān kěnéng huì xiàyǔ.', vi: 'Ngày mai có thể sẽ mưa.' },
      { cn: '请问，我可以坐在这儿吗？', py: 'Qǐngwèn, wǒ kěyǐ zuò zài zhèr ma?', vi: 'Xin hỏi, tôi có thể ngồi ở đây không?' },
      { cn: '我生病了，今天不能去上班。', py: 'Wǒ shēngbìng le, jīntiān bù néng qù shàngbān.', vi: 'Tôi bị ốm rồi, hôm nay không thể đi làm.' }
    ]
  },
  {
    id: 'g1-le',
    level: 'HSK 1',
    category: 'Trợ từ',
    title: 'Trợ từ 了 (le) — Hoàn thành & Thay đổi trạng thái',
    pattern: 'Động từ + 了 + Tân ngữ  |  Câu + 了',
    summary: '了 KHÔNG đơn giản là "thì quá khứ", mà biểu thị hành động đã hoàn tất (đứng sau động từ) hoặc sự thay đổi tình huống mới (đứng cuối câu).',
    explanation: '1) 了 động thái (sau động từ): Hành động đã hoàn thành (我买了一件衣服). Khi phủ định hành động đã xảy ra, dùng 没 + Động từ và BỎ 了 (我没买衣服).\n2) 了 ngữ khí (cuối câu): Biểu thị sự thay đổi trạng thái ("Trời mưa rồi", "Tôi không muốn ăn nữa rồi").',
    mistake: 'Sai: 我昨天没去了北京。 ❌  →  Đúng: 我昨天没去北京。 ✅ (Phủ định với 没 phải bỏ 了!)',
    examples: [
      { cn: '我昨天看了一部中国电影。', py: 'Wǒ zuótiān kàn le yí bù Zhōngguó diànyǐng.', vi: 'Hôm qua tôi đã xem một bộ phim Trung Quốc.' },
      { cn: '下雨了，快回家吧！', py: 'Xiàyǔ le, kuài huíjiā ba!', vi: 'Trời mưa rồi, mau về nhà thôi!' },
      { cn: '我早上没吃早饭。', py: 'Wǒ zǎoshang méi chī zǎofàn.', vi: 'Sáng nay tôi chưa/không ăn sáng.' }
    ]
  },

  // ================= HSK 2 =================
  {
    id: 'g2-bi',
    level: 'HSK 2',
    category: 'So sánh',
    title: 'Câu so sánh hơn chữ 比 (bǐ)',
    pattern: 'A + 比 + B + Tính từ (+ Mức độ: 一点儿 / 得多 / 多了 / Số lượng)',
    summary: 'Dùng để so sánh A hơn B về một đặc điểm nào đó. Tuyệt đối KHÔNG dùng 很 (hěn) trong câu chữ 比!',
    explanation: 'Để nói "hơn một chút" dùng 一点儿 (yìdiǎnr); "hơn nhiều" dùng 得多 (de duō) hoặc 多了 (duō le) đặt SAU tính từ. Phủ định của 比 là 没有 (A 没有 B + Tính từ: A không ... bằng B).',
    mistake: 'Sai: 他比我很高。 ❌  →  Đúng: 他比我高得多。 / 他比我高五厘米。 ✅',
    examples: [
      { cn: '今天比昨天冷一点儿。', py: 'Jīntiān bǐ zuótiān lěng yìdiǎnr.', vi: 'Hôm nay lạnh hơn hôm qua một chút.' },
      { cn: '坐高铁比坐汽车快多了。', py: 'Zuò gāotiě bǐ zuò qìchē kuài duō le.', vi: 'Đi tàu cao tốc nhanh hơn đi ô tô nhiều.' },
      { cn: '哥哥没有弟弟高。', py: 'Gēge méiyǒu dìdi gāo.', vi: 'Anh trai không cao bằng em trai.' }
    ]
  },
  {
    id: 'g2-de-comp',
    level: 'HSK 2',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ trạng thái với 得 (de)',
    pattern: '(Chủ ngữ + Động từ + Tân ngữ) + Động từ + 得 + Phó từ + Tính từ',
    summary: 'Dùng để đánh giá, miêu tả mức độ hoặc cách thức thực hiện một hành động (nói rất trôi chảy, chạy rất nhanh, nấu rất ngon).',
    explanation: 'Khi động từ có mang tân ngữ (như 说汉语, 做饭), ta PHẢI lặp lại động từ một lần nữa trước 得, hoặc đưa tân ngữ lên đầu câu. Ví dụ: "他说汉语说得很好" hoặc "他汉语说得很好".',
    mistake: 'Sai: 他说汉语得很好。 ❌  →  Đúng: 他说汉语说得很好。 ✅',
    examples: [
      { cn: '你汉字写得非常漂亮！', py: 'Nǐ Hànzì xiě de fēicháng piàoliang!', vi: 'Bạn viết chữ Hán đẹp quá!' },
      { cn: '她每天起得很早，睡得很晚。', py: 'Tā měitiān qǐ de hěn zǎo, shuì de hěn wǎn.', vi: 'Mỗi ngày cô ấy dậy rất sớm, ngủ rất muộn.' },
      { cn: '他跑得比我快。', py: 'Tā pǎo de bǐ wǒ kuài.', vi: 'Anh ấy chạy nhanh hơn tôi.' }
    ]
  },
  {
    id: 'g2-guo',
    level: 'HSK 2',
    category: 'Trợ từ',
    title: 'Trợ từ 过 (guo) — Từng trải nghiệm',
    pattern: 'Chủ ngữ + Động từ + 过 + Tân ngữ  |  Phủ định: 没(有) + Động từ + 过',
    summary: 'Biểu thị kinh nghiệm từng làm gì trong quá khứ (và hành động đó đã kết thúc, không còn tiếp diễn ở hiện tại).',
    explanation: 'Khác với 了 (phủ định bỏ 了), khi phủ định với 过 ta GIỮ NGUYÊN 过: 我没去过北京 (Tôi chưa từng đi Bắc Kinh). Hỏi kinh nghiệm: Động từ + 过 + ... + 吗？ hoặc ...没有？',
    mistake: 'Sai: 我以前去了中国两次。 ❌ (nhấn trải nghiệm) → Đúng: 我以前去过中国两次。 ✅',
    examples: [
      { cn: '你吃过北京烤鸭吗？', py: 'Nǐ chī guo Běijīng kǎoyā ma?', vi: 'Bạn đã từng ăn vịt quay Bắc Kinh chưa?' },
      { cn: '我没看过这本书。', py: 'Wǒ méi kàn guo zhè běn shū.', vi: 'Tôi chưa từng đọc cuốn sách này.' },
      { cn: '他学过三年中文。', py: 'Tā xué guo sān nián Zhōngwén.', vi: 'Anh ấy từng học tiếng Trung ba năm.' }
    ]
  },
  {
    id: 'g2-zhengzai',
    level: 'HSK 2',
    category: 'Thì & Thể',
    title: 'Hành động đang diễn ra: 正在 / 在 ... 呢',
    pattern: 'Chủ ngữ + (正)在 + Động từ + Tân ngữ (+ 呢)',
    summary: 'Diễn tả hành động đang xảy ra tại thời điểm nói (tương đương "đang...").',
    explanation: 'Có thể dùng độc lập 在, 正在, hoặc kết hợp thêm trợ từ 呢 (ne) ở cuối câu để câu tự nhiên, mềm mại hơn. Phủ định dùng 没在 + Động từ (và bỏ 呢).',
    mistake: 'Sai: 我正在是学生。 ❌ (Không dùng với động từ trạng thái 是, 有, 知道)',
    examples: [
      { cn: '我正在复习明天的考试呢。', py: 'Wǒ zhèngzài fùxí míngtiān de kǎoshì ne.', vi: 'Tôi đang ôn tập cho kỳ thi ngày mai đây.' },
      { cn: '别吵，宝宝在睡觉呢。', py: 'Bié chǎo, bǎobao zài shuìjiào ne.', vi: 'Đừng ồn ào, em bé đang ngủ đấy.' },
      { cn: '我没在看电视，我在做作业。', py: 'Wǒ méi zài kàn diànshì, wǒ zài zuò zuòyè.', vi: 'Tôi không đang xem TV, tôi đang làm bài tập.' }
    ]
  },
  {
    id: 'g2-yinwei',
    level: 'HSK 2',
    category: 'Liên từ',
    title: 'Cặp liên từ Nguyên nhân – Kết quả & Chuyển ngoặt',
    pattern: '因为...，所以... (Bởi vì... nên...)  |  虽然...，但是... (Tuy... nhưng...)',
    summary: 'Trong tiếng Trung, hai cặp liên từ này thường đi ĐỦ CẢ CẶP cùng nhau trong một câu (khác tiếng Anh không dùng both because & so).',
    explanation: '• 因为 (yīnwèi) ... 所以 (suǒyǐ) ...: Vì ... cho nên ...\n• 虽然 (suīrán) ... 但是 (dànshì) ...: Tuy rằng ... nhưng mà ...\nChủ ngữ có thể đặt trước hoặc sau 因为/虽然 tùy trường hợp hai vế cùng chủ ngữ hay khác chủ ngữ.',
    mistake: 'Lưu ý: Trong tiếng Trung hoàn toàn ĐÚNG khi dùng cả 因为 và 所以 cùng lúc!',
    examples: [
      { cn: '因为堵车，所以我迟到了。', py: 'Yīnwèi dǔchē, suǒyǐ wǒ chídào le.', vi: 'Vì tắc đường nên tôi đã đến muộn.' },
      { cn: '虽然汉字很难，但是我觉得很有意思。', py: 'Suīrán Hànzì hěn nán, dànshì wǒ juéde hěn yǒu yìsi.', vi: 'Tuy chữ Hán rất khó, nhưng tôi thấy rất thú vị.' },
      { cn: '他虽然年纪不大，但是经验非常丰富。', py: 'Tā suīrán niánjì bú dà, dànshì jīngyàn fēicháng fēngfù.', vi: 'Tuy anh ấy tuổi không lớn, nhưng kinh nghiệm vô cùng phong phú.' }
    ]
  },
  {
    id: 'g2-jiu-cai',
    level: 'HSK 2',
    category: 'Phó từ',
    title: 'Phân biệt 就 (jiù) và 才 (cái) về thời gian',
    pattern: 'Thời gian + 就 + Động từ + 了 (Sớm/Nhanh)  |  Thời gian + 才 + Động từ (Muộn/Chậm)',
    summary: '就 biểu thị người nói cảm thấy sự việc xảy ra SỚM, nhanh, dễ dàng; 才 biểu thị cảm thấy MUỘN, lâu, khó khăn.',
    explanation: 'Cùng một mốc thời gian, cảm nhận chủ quan quyết định dùng 就 hay 才. Điểm ngữ pháp cực kỳ hay gặp trong đề thi HSK: câu có 就 thường đi với 了 cuối câu; câu có 才 KHÔNG đi với 了 cuối câu!',
    mistake: 'Sai: 他十点才来了。 ❌  →  Đúng: 他十点才来。 ✅ (Mãi 10 giờ anh ấy mới đến)',
    examples: [
      { cn: '八点上课，他七点半就到了。', py: 'Bā diǎn shàngkè, tā qī diǎn bàn jiù dào le.', vi: '8 giờ vào lớp, 7 giờ rưỡi anh ấy đã đến rồi (sớm).' },
      { cn: '八点上课，他八点半才来。', py: 'Bā diǎn shàngkè, tā bā diǎn bàn cái lái.', vi: '8 giờ vào lớp, tận 8 giờ rưỡi anh ấy mới đến (muộn).' },
      { cn: '我学了三个月就会说日常汉语了。', py: 'Wǒ xué le sān gè yuè jiù huì shuō rìcháng Hànyǔ le.', vi: 'Tôi học có 3 tháng là đã biết nói tiếng Hán giao tiếp rồi.' }
    ]
  },
  {
    id: 'g2-result-comp',
    level: 'HSK 2',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ kết quả (完, 懂, 见, 到, 好, 错)',
    pattern: 'Động từ + Bổ ngữ kết quả (完 / 懂 / 见 / 到 / 好 / 错) (+ 了)',
    summary: 'Đặt ngay sau động từ để nêu rõ kết quả của hành động: 看 (nhìn) vs 看见 (nhìn thấy), 听 (nghe) vs 听懂 (nghe hiểu).',
    explanation: 'Tiếng Trung phân biệt rất rõ hành động và kết quả: 找 là tìm (chưa biết có thấy không), 找到 là tìm thấy; 做 là làm, 做完 là làm xong, 做好 là làm xong chu đáo, 做错 là làm sai. Phủ định dùng 没 + Động từ + Bổ ngữ (没听懂, 没看完).',
    mistake: 'Sai: 我看我的朋友在商店。 ❌  →  Đúng: 我在商店看见了我的朋友。 ✅',
    examples: [
      { cn: '今天的作业我已经写完了。', py: 'Jīntiān de zuòyè wǒ yǐjīng xiě wán le.', vi: 'Bài tập hôm nay tôi đã viết xong rồi.' },
      { cn: '老师说得太快，我没听懂。', py: 'Lǎoshī shuō de tài kuài, wǒ méi tīng dǒng.', vi: 'Thầy nói nhanh quá, tôi không nghe hiểu.' },
      { cn: '饭做好了，快来吃吧！', py: 'Fàn zuò hǎo le, kuài lái chī ba!', vi: 'Cơm nấu xong xuôi rồi, mau ra ăn đi!' }
    ]
  },

  // ================= HSK 3 =================
  {
    id: 'g3-ba',
    level: 'HSK 3',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 把 (bǎ) — Xử lý & Tác động đối tượng',
    pattern: 'Chủ ngữ + 把 + Tân ngữ (xác định) + Động từ + Thành phần khác (了/bổ ngữ/động từ lặp)',
    summary: 'Nhấn mạnh chủ ngữ đã xử lý, di chuyển hoặc làm thay đổi trạng thái của một tân ngữ xác định.',
    explanation: 'Ba điều kiện vàng của câu chữ 把:\n1. Tân ngữ sau 把 phải xác định (người nói và nghe đều biết là cái gì).\n2. Động từ phải có tính tác động/xử lý (không dùng 是, 有, 喜欢, 知道).\n3. Sau động từ KHÔNG được đứng trơ trọi một chữ, bắt buộc có thành phần khác (bổ ngữ kết quả/xu hướng, 了, 着, 在/到/给...). Phủ định 没/别 đặt TRƯỚC 把!',
    mistake: 'Sai: 我把书看。 ❌  →  Đúng: 我把那本书看完了。 ✅ | Phủ định: 别把手机忘了。 ✅',
    examples: [
      { cn: '请把窗户打开，屋里太热了。', py: 'Qǐng bǎ chuānghu dǎkāi, wūlǐ tài rè le.', vi: 'Vui lòng mở cửa sổ ra, trong phòng nóng quá.' },
      { cn: '我把护照忘在家里了。', py: 'Wǒ bǎ hùzhào wàng zài jiālǐ le.', vi: 'Tôi để quên hộ chiếu ở nhà mất rồi.' },
      { cn: '他把房间打扫得干干净净。', py: 'Tā bǎ fángjiān dǎsǎo de gāngānjìngjìng.', vi: 'Anh ấy dọn dẹp căn phòng sạch sẽ tinh tươm.' }
    ]
  },
  {
    id: 'g3-bei',
    level: 'HSK 3',
    category: 'Câu đặc biệt',
    title: 'Câu bị động chữ 被 (bèi) / 叫 / 让',
    pattern: 'Đối tượng chịu tác động + 被 (+ Tác nhân) + Động từ + Thành phần khác',
    summary: 'Diễn tả ý bị động ("bị / được"). Trong văn nói hay dùng 叫 (jiào) hoặc 让 (ràng) thay cho 被 (khi đó phải có tác nhân).',
    explanation: 'Cũng giống câu chữ 把, động từ trong câu bị động phải có thành phần kèm theo sau nó (了, bổ ngữ kết quả...). Phủ định 没/不 và phó từ đặt TRƯỚC 被. Khi dùng 被 có thể lược bỏ tác nhân ("Ví bị trộm mất rồi"), nhưng dùng 叫/让 thì bắt buộc nêu tác nhân.',
    mistake: 'Sai: 我的蛋糕被弟弟吃。 ❌  →  Đúng: 我的蛋糕被弟弟吃掉了。 ✅',
    examples: [
      { cn: '我的自行车被人偷走了。', py: 'Wǒ de zìxíngchē bèi rén tōu zǒu le.', vi: 'Xe đạp của tôi bị người ta trộm mất rồi.' },
      { cn: '杯子被小猫打破了。', py: 'Bēizi bèi xiǎomāo dǎpò le.', vi: 'Cái cốc bị mèo con làm vỡ mất rồi.' },
      { cn: '这件事已经被大家知道了。', py: 'Zhè jiàn shì yǐjīng bèi dàjiā zhīdào le.', vi: 'Chuyện này đã bị mọi người biết hết rồi.' }
    ]
  },
  {
    id: 'g3-yue',
    level: 'HSK 3',
    category: 'Cấu trúc câu',
    title: 'Cấu trúc tăng tiến 越...越... (yuè...yuè...) & 越来越',
    pattern: '越 + A + 越 + B (Càng... càng...)  |  越来越 + Tính từ / Động từ tâm lý (Ngày càng...)',
    summary: 'Biểu thị mức độ tăng dần theo thời gian (越来越) hoặc sự biến đổi tỷ lệ thuận giữa hai yếu tố (越A越B).',
    explanation: '• 越来越 (yuèláiyuè): KHÔNG thêm 很 hay 非常 trước tính từ ("越来越好", không nói "越来越很好").\n• 越 A 越 B: A thay đổi kéo theo B thay đổi theo (Trời càng lúc càng tối, mưa càng rơi càng to).',
    mistake: 'Sai: 他的中文越来越很好。 ❌  →  Đúng: 他的中文越来越好。 ✅',
    examples: [
      { cn: '雨越下越大，我们别出门了。', py: 'Yǔ yuè xià yuè dà, wǒmen bié chūmén le.', vi: 'Mưa rơi càng lúc càng to, chúng ta đừng ra ngoài nữa.' },
      { cn: '中文越学越有意思。', py: 'Zhōngwén yuè xué yuè yǒu yìsi.', vi: 'Tiếng Trung càng học càng thấy thú vị.' },
      { cn: '城市里的生活越来越方便了。', py: 'Chéngshì lǐ de shēnghuó yuèláiyuè fāngbiàn le.', vi: 'Cuộc sống ở thành phố ngày càng tiện lợi.' }
    ]
  },
  {
    id: 'g3-chule',
    level: 'HSK 3',
    category: 'Liên từ',
    title: '除了...以外，都 / 还... (Ngoài... ra, đều / còn...)',
    pattern: '除了 + X (+ 以外)，... 都 (Loại trừ)  |  除了 + X (+ 以外)，... 还 / 也 (Bao gồm thêm)',
    summary: 'Một cấu trúc mang 2 sắc thái ngược nhau tùy vào phó từ phía sau là 都 (trừ X ra) hay 还/也 (không chỉ X mà còn...).',
    explanation: '• Đi với 都 (dōu): Loại trừ X khỏi tập hợp ("Trừ tiểu Minh ra, mọi người đều đi").\n• Đi với 还 (hái) / 也 (yě): Bổ sung thêm vào X ("Ngoài tiếng Trung ra, tôi còn biết tiếng Anh").',
    mistake: 'Chú ý phân biệt 都 (trừ ra) và 还/也 (ngoài ra còn) để không dịch ngược nghĩa câu!',
    examples: [
      { cn: '除了中文以外，我还会说英语和日语。', py: 'Chúle Zhōngwén yǐwài, wǒ hái huì shuō Yīngyǔ hé Rìyǔ.', vi: 'Ngoài tiếng Trung ra, tôi còn biết nói tiếng Anh và tiếng Nhật.' },
      { cn: '除了星期天以外，我每天都要上班。', py: 'Chúle xīngqītiān yǐwài, wǒ měitiān dōu yào shàngbān.', vi: 'Trừ Chủ nhật ra, ngày nào tôi cũng phải đi làm.' },
      { cn: '除了辣的菜，其他我都喜欢吃。', py: 'Chúle là de cài, qítā wǒ dōu xǐhuan chī.', vi: 'Trừ món cay ra, những món khác tôi đều thích ăn.' }
    ]
  },
  {
    id: 'g3-zhe',
    level: 'HSK 3',
    category: 'Trợ từ',
    title: 'Trợ từ trạng thái 着 (zhe) — Duy trì trạng thái',
    pattern: 'Động từ + 着  |  Địa điểm + Động từ + 着 + Danh từ  |  Động từ 1 + 着 + Động từ 2',
    summary: 'Biểu thị trạng thái đang duy trì tĩnh (cửa đang mở, mặc áo đỏ) hoặc hai hành động đồng thời (cười nói, nằm đọc sách).',
    explanation: 'Khác với 在 (hành động động đang diễn ra: đang mở cửa), 着 nhấn mạnh kết quả trạng thái đang giữ nguyên (cửa đang ở trạng thái mở: 门开着). Phủ định dùng 没 + Động từ + 着.',
    mistake: 'Phân biệt: 他正在穿衣服 (Anh ấy đang xỏ áo vào) vs 他穿着红衣服 (Anh ấy đang mặc trên người chiếc áo đỏ).',
    examples: [
      { cn: '墙上挂着一幅中国山水画。', py: 'Qiáng shàng guà zhe yì fú Zhōngguó shānshuǐhuà.', vi: 'Trên tường đang treo một bức tranh sơn thủy Trung Quốc.' },
      { cn: '她笑着对我说"谢谢"。', py: 'Tā xiào zhe duì wǒ shuō "xièxie".', vi: 'Cô ấy vừa cười vừa nói "cảm ơn" với tôi.' },
      { cn: '外面太冷了，窗子关着吧。', py: 'Wàimiàn tài lěng le, chuāngzi guān zhe ba.', vi: 'Bên ngoài lạnh lắm, cứ đóng cửa sổ lại đi.' }
    ]
  },
  {
    id: 'g3-condition',
    level: 'HSK 3',
    category: 'Liên từ',
    title: 'Câu điều kiện: 如果...就..., 只要...就..., 只有...才...',
    pattern: '如果...就 (Nếu... thì)  |  只要...就 (Chỉ cần... là)  |  只有...才 (Chỉ có... mới)',
    summary: 'Ba cấp độ điều kiện quan trọng nhất từ trung cấp: giả thiết (如果), điều kiện đủ (只要), và điều kiện duy nhất bắt buộc (只有).',
    explanation: '• 如果 (rúguǒ) ... 就 (jiù): Nếu ... thì ... (giả thiết thông thường).\n• 只要 (zhǐyào) ... 就 (jiù): Chỉ cần ... là sẽ ... (điều kiện đủ, dễ đạt).\n• 只有 (zhǐyǒu) ... 才 (cái): Chỉ có ... mới ... (điều kiện cần duy nhất, nhấn mạnh không có cách khác).',
    mistake: 'Sai: 只有努力，就会成功。 ❌  →  Đúng: 只有努力，才会成功。 ✅ (只有 luôn đi với 才!)',
    examples: [
      { cn: '如果明天不下雨，我们就去爬山。', py: 'Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.', vi: 'Nếu ngày mai không mưa thì chúng ta đi leo núi.' },
      { cn: '只要你坚持每天练习，汉字就会写得很好。', py: 'Zhǐyào nǐ jiānchí měitiān liànxí, Hànzì jiù huì xiě de hěn hǎo.', vi: 'Chỉ cần bạn kiên trì luyện mỗi ngày, chữ Hán sẽ viết rất đẹp.' },
      { cn: '只有互相尊重，友谊才能长久。', py: 'Zhǐyǒu hùxiāng zūnzhòng, yǒuyì cái néng chángjiǔ.', vi: 'Chỉ có tôn trọng lẫn nhau thì tình bạn mới có thể bền lâu.' }
    ]
  },
  {
    id: 'g3-direction',
    level: 'HSK 3',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ xu hướng kép (上来, 下去, 出来, 进去, 起来)',
    pattern: 'Động từ + (上/下/进/出/回/过/起) + 来 (hướng về người nói) / 去 (ra xa người nói)',
    summary: 'Chỉ phương hướng cụ thể của chuyển động theo vị trí người nói, đồng thời mang nhiều nghĩa mở rộng cực phổ biến.',
    explanation: '• 来 (lái): Hướng tiến lại gần người nói (走进来 đi vào đây).\n• 去 (qù): Hướng đi ra xa người nói (走出去 đi ra ngoài kia).\n• Nghĩa mở rộng hay gặp: 起来 (bắt đầu làm gì: 笑起来 bật cười; hồi tưởng: 想起来 nhớ ra), 下去 (tiếp tục làm gì: 坚持下去 kiên trì tiếp), 出来 (nhận ra: 看出来 nhìn ra).',
    mistake: 'Khi tân ngữ chỉ địa điểm (như 教室, 楼), đặt tân ngữ GIỮA hai thành phần: 走进教室来 ✅ (không nói 走进来教室 ❌).',
    examples: [
      { cn: '请大家走进教室来吧。', py: 'Qǐng dàjiā zǒu jìn jiàoshì lái ba.', vi: 'Mời mọi người bước vào trong lớp học đi.' },
      { cn: '我终于想起来他的名字了！', py: 'Wǒ zhōngyú xiǎng qǐlái tā de míngzi le!', vi: 'Cuối cùng tôi cũng nhớ ra tên anh ấy rồi!' },
      { cn: '虽然很难，但我们要坚持学下去。', py: 'Suīrán hěn nán, dàn wǒmen yào jiānchí xué xiàqù.', vi: 'Tuy rất khó nhưng chúng ta phải kiên trì học tiếp.' }
    ]
  },

  // ================= HSK 4 =================
  {
    id: 'g4-bujin',
    level: 'HSK 4',
    category: 'Liên từ',
    title: 'Liên từ tăng tiến 不仅...而且... & Song song 既...又...',
    pattern: '不仅 / 不但 + A，而且 + B (Không những... mà còn...)  |  既 + A + 又 + B (Vừa... vừa...)',
    summary: 'Hai cặp liên từ cốt lõi của HSK 4 giúp câu văn giàu sắc thái, mạch lạc khi mô tả ưu điểm hoặc lập luận.',
    explanation: '• 不仅...而且...: Vế sau có mức độ cao hơn vế trước. Nếu cùng chủ ngữ, chủ ngữ đứng TRƯỚC 不仅 (他不仅聪明，而且努力). Nếu khác chủ ngữ, chủ ngữ đứng SAU 不仅 (不仅他会，我也会).\n• 既...又...: Hai đặc điểm ngang hàng tồn tại đồng thời (vừa rẻ vừa ngon: 既便宜又好吃).',
    mistake: 'Sai: 不仅他会做饭，而且会画画。 ❌ → Đúng: 他不仅会做饭，而且会画画。 ✅ (Cùng 1 chủ ngữ đưa lên đầu!)',
    examples: [
      { cn: '学习中文不仅能了解中国文化，而且对工作很有帮助。', py: 'Xuéxí Zhōngwén bùjǐn néng liǎojiě Zhōngguó wénhuà, érqiě duì gōngzuò hěn yǒu bāngzhù.', vi: 'Học tiếng Trung không chỉ giúp hiểu văn hóa Trung Quốc mà còn rất có ích cho công việc.' },
      { cn: '这家餐厅的环境既优雅又安静。', py: 'Zhè jiā cāntīng de huánjìng jì yōuyǎ yòu ānjìng.', vi: 'Không gian nhà hàng này vừa trang nhã vừa yên tĩnh.' },
      { cn: '不仅年轻人喜欢，连老年人也很喜欢。', py: 'Bùjǐn niánqīngrén xǐhuan, lián lǎoniánrén yě hěn xǐhuan.', vi: 'Không chỉ người trẻ thích mà ngay cả người lớn tuổi cũng rất thích.' }
    ]
  },
  {
    id: 'g4-wulun',
    level: 'HSK 4',
    category: 'Liên từ',
    title: 'Điều kiện không giới hạn: 无论 / 不管 ... 都 / 也 ...',
    pattern: '无论 / 不管 + (Đại từ nghi vấn / A 还是 B)，... 都 / 也 ...',
    summary: 'Diễn tả "bất kể / cho dù ... như thế nào đi nữa, kết quả cũng không thay đổi".',
    explanation: 'Sau 无论 (trang trọng hơn) hoặc 不管 (khẩu ngữ hơn) BẮT BUỘC phải là một cấu trúc mang tính lựa chọn/bất định: từ để hỏi (什么, 谁, 怎么, 多么), dạng chính phản (去不去), hoặc 还是 (A hay B). Vế sau luôn có 都 hoặc 也.',
    mistake: 'Sai: 无论下雨，我都要去。 ❌ (Thiếu tính lựa chọn) → Đúng: 无论下不下雨，我都要去。 ✅',
    examples: [
      { cn: '无论遇到什么困难，都不要放弃。', py: 'Wúlùn yùdào shénme kùnnan, dōu búyào fàngqì.', vi: 'Bất kể gặp phải khó khăn gì cũng đừng bỏ cuộc.' },
      { cn: '不管刮风还是下雨，他都坚持跑步。', py: 'Bùguǎn guāfēng háishi xiàyǔ, tā dōu jiānchí pǎobù.', vi: 'Dù trời gió hay mưa, anh ấy đều kiên trì chạy bộ.' },
      { cn: '无论多忙，我们也要照顾好自己的身体。', py: 'Wúlùn duō máng, wǒmen yě yào zhàogù hǎo zìjǐ de shēntǐ.', vi: 'Dù bận đến mấy, chúng ta cũng phải chăm sóc tốt sức khỏe bản thân.' }
    ]
  },
  {
    id: 'g4-jishi-jiran',
    level: 'HSK 4',
    category: 'Liên từ',
    title: 'Phân biệt 即使...也... (Cho dù) và 既然...就... (Một khi đã)',
    pattern: '即使 + Giả thiết cực đoan，也 + Kết quả  |  既然 + Sự thật đã biết，就 + Suy luận/Đề xuất',
    summary: '即使 giả định điều CHƯA xảy ra ("cho dù... cũng..."); 既然 dựa trên sự thật ĐÃ xảy ra ("đã... rồi thì...").',
    explanation: '• 即使 (jíshǐ)...也...: Giả thiết nhượng bộ (Cho dù thất bại cũng không hối hận).\n• 既然 (jìrán)...就...: Đã chấp nhận tiền đề sự thật rồi nên đưa ra kết luận hợp lý phía sau (Đã quyết định học rồi thì phải học cho nghiêm túc).',
    mistake: 'Đừng nhầm 虽然 (sự thật đối lập) với 即使 (giả thiết chưa xảy ra)!',
    examples: [
      { cn: '即使再忙，我也每天抽出半小时看书。', py: 'Jíshǐ zài máng, wǒ yě měitiān chōuchū bàn xiǎoshí kànshū.', vi: 'Cho dù bận đến mấy, tôi cũng dành ra nửa tiếng mỗi ngày để đọc sách.' },
      { cn: '既然你已经答应了，就应该按时完成。', py: 'Jìrán nǐ yǐjīng dāying le, jiù yīnggāi ànshí wánchéng.', vi: 'Một khi bạn đã nhận lời rồi thì nên hoàn thành đúng hạn.' },
      { cn: '既然天气这么好，我们不如出去散散步吧。', py: 'Jìrán tiānqì zhème hǎo, wǒmen bùrú chūqù sànsanbù ba.', vi: 'Đã trời đẹp thế này rồi, chi bằng ta ra ngoài đi dạo đi.' }
    ]
  },
  {
    id: 'g4-lian',
    level: 'HSK 4',
    category: 'Câu đặc biệt',
    title: 'Cấu trúc nhấn mạnh 连...都 / 也... (Ngay cả... cũng...)',
    pattern: '连 + Thành phần nhấn mạnh + 都 / 也 + Động từ / Tính từ',
    summary: 'Nhấn mạnh một ví dụ cực đoan để làm nổi bật mức độ của sự việc ("Ngay cả A cũng..., huống chi những thứ khác").',
    explanation: 'Thành phần đứng sau 连 có thể là chủ ngữ (连小孩都懂 — ngay cả trẻ con cũng hiểu), tân ngữ (他连饭都没吃 — anh ấy đến cơm cũng chưa ăn), hoặc kết hợp với 一 + Lượng từ + 都/也不/没 (连一句话也没说 — ngay cả một câu cũng không nói).',
    mistake: 'Lưu ý: Trong cấu trúc nhấn mạnh phủ định "chút nào cũng không", đặt 一 + Lượng từ sau 连: 他连一口水都没喝。',
    examples: [
      { cn: '这个问题太简单了，连小学生都会做。', py: 'Zhège wèntí tài jiǎndān le, lián xiǎoxuéshēng dōu huì zuò.', vi: 'Câu hỏi này quá đơn giản, ngay cả học sinh tiểu học cũng biết làm.' },
      { cn: '他忙得连午饭都没时间吃。', py: 'Tā máng de lián wǔfàn dōu méi shíjiān chī.', vi: 'Anh ấy bận đến nỗi ngay cả cơm trưa cũng không có thời gian ăn.' },
      { cn: '我连他的名字都忘了。', py: 'Wǒ lián tā de míngzi dōu wàng le.', vi: 'Tôi quên mất cả tên anh ấy rồi.' }
    ]
  },
  {
    id: 'g4-zhisuoyi',
    level: 'HSK 4',
    category: 'Liên từ',
    title: 'Nhấn mạnh nguyên nhân: 之所以...是因为...',
    pattern: 'Chủ ngữ + 之所以 + Kết quả，是因为 + Nguyên nhân',
    summary: 'Đảo trật tự nêu KẾT QUẢ trước rồi mới giải thích NGUYÊN NHÂN phía sau — cực kỳ hay dùng trong văn viết và thuyết trình.',
    explanation: 'Tương đương "Sở dĩ ... là bởi vì ...". So với 因为...所以..., cấu trúc 之所以...是因为... trang trọng hơn và tập trung nhấn mạnh lý do cốt lõi đằng sau một hiện tượng đã rõ.',
    mistake: 'Đặt 之所以 SAU chủ ngữ (nếu cùng chủ ngữ): 他之所以成功，是因为他从不放弃。',
    examples: [
      { cn: '我之所以选择学习中文，是因为我对历史很感兴趣。', py: 'Wǒ zhīsuǒyǐ xuǎnzé xuéxí Zhōngwén, shì yīnwèi wǒ duì lìshǐ hěn gǎn xìngqù.', vi: 'Sở dĩ tôi chọn học tiếng Trung là vì tôi rất hứng thú với lịch sử.' },
      { cn: '这家小店之所以受欢迎，是因为味道正宗、价格合理。', py: 'Zhè jiā xiǎodiàn zhīsuǒyǐ shòu huānyíng, shì yīnwèi wèidào zhèngzōng, jiàgé hélǐ.', vi: 'Sở dĩ quán nhỏ này được yêu thích là vì hương vị chuẩn gốc và giá cả hợp lý.' }
    ]
  },
  {
    id: 'g4-suizhe',
    level: 'HSK 4',
    category: 'Giới từ',
    title: 'Giới từ 随着 (suízhe) & Phân biệt 对 / 对于 / 关于',
    pattern: '随着 + Danh từ/Cụm biến đổi，...  |  对/对于 (đối với)  |  关于 (về việc)',
    summary: '随着 diễn tả "cùng với sự phát triển/thay đổi của..., kéo theo..."; phân biệt ba giới từ đối tượng dễ nhầm nhất ở HSK 4.',
    explanation: '• 随着 (suízhe): Cùng với (sự trôi đi của thời gian, sự phát triển của công nghệ...).\n• 对 (duì): Đối với (rộng nhất, dùng cho thái độ/tác động, có thể đặt sau chủ ngữ).\n• 对于 (duìyú): Đối với (trang trọng hơn, hay đứng đầu câu chỉ đối tượng bàn luận).\n• 关于 (guānyú): Về (chỉ phạm vi chủ đề, thường đứng đầu câu hoặc làm định ngữ với 的).',
    mistake: 'Sai: 我关于这件事很感兴趣。 ❌  →  Đúng: 我对这件事很感兴趣。 ✅',
    examples: [
      { cn: '随着科技的发展，人工智能越来越普及。', py: 'Suízhe kējì de fāzhǎn, réngōng zhìnéng yuèláiyuè pǔjí.', vi: 'Cùng với sự phát triển của khoa học công nghệ, trí tuệ nhân tạo ngày càng phổ biến.' },
      { cn: '关于明天的会议安排，我们还需要再讨论一下。', py: 'Guānyú míngtiān de huìyì ānpái, wǒmen hái xūyào zài tǎolùn yíxià.', vi: 'Về lịch trình cuộc họp ngày mai, chúng ta vẫn cần thảo luận thêm một chút.' },
      { cn: '对于初学者来说，声调是最重要的基础。', py: 'Duìyú chūxuézhě lái shuō, shēngdiào shì zuì zhòngyào de jīchǔ.', vi: 'Đối với người mới bắt đầu, thanh điệu là nền tảng quan trọng nhất.' }
    ]
  },

  // ================= HSK 5 =================
  {
    id: 'g5-yuqi',
    level: 'HSK 5',
    category: 'Liên từ',
    title: 'Cấu trúc lựa chọn: 与其...不如... & 宁可...也不...',
    pattern: '与其 + A，不如 + B (Thà làm B còn hơn A)  |  宁可 + A，也不 + B (Thà chịu A chứ quyết không B)',
    summary: 'Hai cấu trúc so sánh lựa chọn nâng cao: 与其...不如... thiên về lời khuyên hợp lý (bỏ A chọn B); 宁可...也不... thể hiện ý chí kiên quyết (chọn A bỏ B).',
    explanation: 'Chú ý chiều lựa chọn ngược nhau:\n• 与其 A 不如 B ⟶ CHỌN B ("Thay vì ngồi đợi, chi bằng chủ động hành động").\n• 宁可 A 也不 B ⟶ CHỌN A ("Thà chịu thiệt một chút chứ quyết không nói dối").',
    mistake: 'Rất nhiều bạn học nhầm lẫn vế nào được chọn! Nhớ: 不如 chọn vế SAU; 宁可 chọn vế TRƯỚC.',
    examples: [
      { cn: '与其在家里发呆，不如出去运动一下。', py: 'Yǔqí zài jiālǐ fādāi, bùrú chūqù yùndòng yíxià.', vi: 'Thay vì ngồi ngẩn người ở nhà, chi bằng ra ngoài vận động một chút.' },
      { cn: '与其抱怨环境，不如先改变自己。', py: 'Yǔqí bàoyuàn huánjìng, bùrú xiān gǎibiàn zìjǐ.', vi: 'Thay vì than phiền hoàn cảnh, thà rằng hãy tự thay đổi chính mình trước.' },
      { cn: '他宁可自己多加班，也不愿拖累团队的进度。', py: 'Tā nìngkě zìjǐ duō jiābān, yě búyuàn tuōlěi tuánduì de jìndù.', vi: 'Anh ấy thà tự mình tăng ca thêm chứ không muốn kéo chậm tiến độ cả nhóm.' }
    ]
  },
  {
    id: 'g5-chufei',
    level: 'HSK 5',
    category: 'Liên từ',
    title: 'Điều kiện loại trừ: 除非...否则 / 不然 / 才...',
    pattern: '除非 + Điều kiện duy nhất，否则 / 不然 + Hậu quả  |  除非 + A，才 + B',
    summary: 'Biểu thị "trừ phi... nếu không thì..." hoặc "chỉ trừ khi... thì mới...".',
    explanation: '• 除非 A，否则/不然 B: Trừ phi A xảy ra, nếu không thì sẽ dẫn đến B.\n• 除非 A，才 B: Tương tự 只有...才 nhưng giọng điệu nhấn mạnh kiên quyết hơn (Trừ phi chính anh ấy đến, tôi mới đi).',
    mistake: 'Phân biệt kết hợp: 否则/不然 dẫn ra kết quả trái ngược; 才 dẫn ra kết quả khi điều kiện thỏa mãn.',
    examples: [
      { cn: '除非你亲眼看见，否则你一定不会相信。', py: 'Chúfēi nǐ qīnyǎn kànjiàn, fǒuzé nǐ yídìng bú huì xiāngxìn.', vi: 'Trừ phi bạn tận mắt nhìn thấy, nếu không bạn chắc chắn sẽ không tin.' },
      { cn: '除非有特殊情况，不然会议按原计划进行。', py: 'Chúfēi yǒu tèshū qíngkuàng, bùrán huìyì àn yuán jìhuà jìnxíng.', vi: 'Trừ khi có tình huống đặc biệt, nếu không cuộc họp vẫn diễn ra theo kế hoạch ban đầu.' }
    ]
  },
  {
    id: 'g5-feibuke',
    level: 'HSK 5',
    category: 'Câu đặc biệt',
    title: 'Phủ định kép nhấn mạnh: 非...不可 & 再...不过了',
    pattern: '非 + Động từ/Hành động + 不可 (Nhất định phải)  |  再 + Tính từ + 不过了 (Không gì... hơn được nữa)',
    summary: 'Hai mẫu câu cực kỳ tự nhiên của người bản xứ để nhấn mạnh quyết tâm tuyệt đối hoặc mức độ tột đỉnh.',
    explanation: '• 非...不可 (fēi...bùkě): Nghĩa đen là "nếu không làm thế thì không được" → nhất định phải làm, hoặc tất yếu sẽ xảy ra.\n• 再 + Tính từ + 不过了: Cực kỳ, nhất quả đất (再合适不过了: không thể nào phù hợp hơn được nữa!).',
    mistake: 'Lưu ý: 非...不可 dùng cho cả quyết tâm chủ quan lẫn dự đoán hậu quả tất yếu (Đi muộn thế này kiểu gì cũng bị mắng!).',
    examples: [
      { cn: '这次考试我非通过不可！', py: 'Zhè cì kǎoshì wǒ fēi tōngguò bùkě!', vi: 'Kỳ thi lần này tôi nhất định phải thi đỗ cho bằng được!' },
      { cn: '这个方案考虑得非常周到，真是再合适不过了。', py: 'Zhège fāng\'àn kǎolǜ de fēicháng zhōudào, zhēn shì zài héshì búguò le.', vi: 'Phương án này cân nhắc vô cùng chu đáo, quả thực không thể phù hợp hơn nữa.' },
      { cn: '你穿得这么少，今天非感冒不可。', py: 'Nǐ chuān de zhème shǎo, jīntiān fēi gǎnmào bùkě.', vi: 'Bạn mặc phong phanh thế này, hôm nay kiểu gì cũng bị cảm cho xem.' }
    ]
  },
  {
    id: 'g5-hekuang',
    level: 'HSK 5',
    category: 'Liên từ',
    title: 'Lập luận phản vấn: 何况 (hékuàng) & 岂不是 (qǐbúshì)',
    pattern: 'A 都..., 何况 / 更何况 B (呢)？  |  ...岂不是...吗？ (Chẳng phải là... sao?)',
    summary: 'Công cụ hùng biện sắc bén: 何况 ("huống hồ / huống chi") đẩy lập luận lên cao hơn; 岂不是 ("chẳng lẽ không phải... sao") nhấn mạnh điều hiển nhiên.',
    explanation: '• 何况 thường đi với 连...都 ở vế trước để so sánh mức độ (Người lớn còn chưa làm nổi, huống chi trẻ con!).\n• 岂不是 mang sắc thái văn viết hoặc tranh luận nhẹ, dùng câu hỏi tu từ để khẳng định mạnh mẽ.',
    mistake: 'Sau 岂不是 thường kết thúc bằng dấu hỏi chấm (?) và trợ từ 吗 hoặc 嘛.',
    examples: [
      { cn: '连本地人都会迷路，更何况我这个第一次来的游客呢？', py: 'Lián běndìrén dōu huì mílù, gèng hékuàng wǒ zhège dì yī cì lái de yóukè ne?', vi: 'Ngay cả người bản địa còn lạc đường, huống chi là du khách mới đến lần đầu như tôi?' },
      { cn: '如果半途而废，之前的努力岂不是白费了吗？', py: 'Rúguǒ bàntú ér fèi, zhīqián de nǔlì qǐbúshì báifèi le ma?', vi: 'Nếu bỏ dở giữa chừng, chẳng phải bao nỗ lực trước đây đều uổng phí hết sao?' }
    ]
  },
  {
    id: 'g5-haoburongyi',
    level: 'HSK 5',
    category: 'Phó từ',
    title: 'Cảm xúc & Nỗ lực: 好不容易 (cực khổ mãi mới) & 总算 (rốt cuộc cũng)',
    pattern: '好不容易 + 才 + Động từ  |  总算 + Động từ + 了',
    summary: 'Cạm bẫy dịch nghĩa kinh điển: 好不容易 KHÔNG phải là "rất dễ", mà nghĩa là "vất vả lắm, khó khăn lắm mới..."!',
    explanation: 'Trong tiếng Trung khẩu ngữ, 好不容易 = 好容易 = vô cùng không dễ dàng, luôn đi với 才 để nhấn mạnh phải trải qua nhiều gian nan mới đạt được. 总算 (zǒngsuàn) diễn tả sự nhẹ nhõm khi cuối cùng mong đợi cũng thành hiện thực.',
    mistake: 'Bẫy cực lớn: 好容易 và 好不容易 CÓ NGHĨA GIỐNG HỆT NHAU (đều là "khó khăn lắm mới...")!',
    examples: [
      { cn: '我好不容易才买到回家的火车票。', py: 'Wǒ hǎobùróngyì cái mǎidào huíjiā de huǒchēpiào.', vi: 'Tôi vất vả lắm mới mua được vé tàu về quê.' },
      { cn: '找了半天，总算把钥匙找到了。', py: 'Zhǎo le bàntiān, zǒngsuàn bǎ yàoshi zhǎodào le.', vi: 'Tìm cả buổi trời, rốt cuộc cũng tìm thấy chìa khóa rồi.' }
    ]
  },

  // ================= HSK 6 =================
  {
    id: 'g6-classical',
    level: 'HSK 6',
    category: 'Văn viết cao cấp',
    title: 'Hư từ Văn ngôn trong tiếng Trung hiện đại (之, 其, 所, 以...为...)',
    pattern: 'A 之 B (= 的)  |  其 (= 他/它的)  |  所 + Động từ (+ 的)  |  以 A 为 B (Lấy A làm B)',
    summary: 'Để đọc hiểu báo chí, học thuật và chinh phục HSK 6, bắt buộc phải nắm 4 yếu tố văn ngôn rút gọn xuất hiện dày đặc này.',
    explanation: '• 之 (zhī): Thay cho 的 trong cụm trang trọng (成功之道 — con đường thành công; 百分之八十 — 80%).\n• 其 (qí): Đại từ sở hữu "của nó / họ" (其中 — trong đó; 其次 — tiếp theo; 尽其所能 — hết sức mình).\n• 所 (suǒ): Đặt trước động từ để danh từ hóa đối tượng chịu tác động (众所周知 — mọi người đều biết; 我所了解的 — những gì tôi hiểu).\n• 以 A 为 B: Lấy A làm B / Xem A là B (以人为本 — lấy con người làm gốc; 以此为戒 — lấy đây làm bài học).',
    mistake: 'Đừng dịch máy móc từng chữ — hãy nhận diện cấu trúc cố định để nắm nghĩa nhanh khi đọc báo!',
    examples: [
      { cn: '这家企业始终坚持"以人为本、诚信为先"的理念。', py: 'Zhè jiā qǐyè shǐzhōng jiānchí "yǐ rén wéi běn, chéngxìn wéi xiān" de lǐniàn.', vi: 'Doanh nghiệp này luôn kiên trì triết lý "lấy con người làm gốc, chữ tín lên hàng đầu".' },
      { cn: '众所周知，语言是人类沟通最重要的桥梁之一。', py: 'Zhòngsuǒzhōuzhī, yǔyán shì rénlèi gōutōng zuì zhòngyào de qiáoliáng zhī yī.', vi: 'Như mọi người đều biết, ngôn ngữ là một trong những cầu nối quan trọng nhất của nhân loại.' },
      { cn: '我们必须分析其中存在的问题，并寻找解决之道。', py: 'Wǒmen bìxū fēnxī qízhōng cúnzài de wèntí, bìng xúnzhǎo jiějué zhī dào.', vi: 'Chúng ta cần phân tích những vấn đề tồn tại trong đó và tìm ra giải pháp.' }
    ]
  },
  {
    id: 'g6-guran',
    level: 'HSK 6',
    category: 'Văn viết cao cấp',
    title: 'Lập luận biện chứng: 固然...但是... & 未免 (wèimiǎn)',
    pattern: 'A + 固然 + Tính từ/Mệnh đề，但是 + B  |  ...未免 + 太/有点儿 + Tính từ',
    summary: '固然 thừa nhận mặt hợp lý của quan điểm đối lập trước khi phản biện sắc bén; 未免 bày tỏ sự phê bình uyển chuyển ("khó tránh khỏi hơi...").',
    explanation: '• 固然 (gùrán): "Đành rằng / Cố nhiên là...", trang trọng và khách quan hơn 虽然, cực chuẩn cho bài viết nghị luận.\n• 未免 (wèimiǎn): "Khó tránh khỏi / Xem ra hơi quá...", giúp đưa ra nhận xét chê bai một cách lịch sự, có chừng mực (Thường dùng với 太, 过于, 有点儿).',
    mistake: '未免 luôn mang sắc thái đánh giá chưa hài lòng/hơi quá mức, không dùng cho lời khen thuần túy.',
    examples: [
      { cn: '天赋固然重要，但后天的努力才是决定成败的关键。', py: 'Tiānfù gùrán zhòngyào, dàn hòutiān de nǔlì cái shì juédìng chéngbài de guānjiàn.', vi: 'Thiên phú cố nhiên quan trọng, nhưng nỗ lực rèn luyện mới là chìa khóa quyết định thành bại.' },
      { cn: '为了这点小事就大发脾气，未免太小题大做了。', py: 'Wèile zhè diǎn xiǎoshì jiù dàfā píqi, wèimiǎn tài xiǎotídàzuò le.', vi: 'Chỉ vì chút chuyện nhỏ này mà nổi giận đùng đùng, xem ra hơi chuyện bé xé ra to quá rồi.' }
    ]
  },
  {
    id: 'g6-moguoyu',
    level: 'HSK 6',
    category: 'Văn viết cao cấp',
    title: 'So sánh tuyệt đối: 莫过于 (mòguòyú) & 无非 (wúfēi)',
    pattern: 'A + 莫过于 + B (Không gì bằng B)  |  A + 无非(是) + B (Chẳng qua chỉ là B)',
    summary: '莫过于 đưa ra mức độ tối thượng ("không có gì ... hơn là ..."); 无非 thu gọn bản chất vấn đề ("chẳng qua chỉ là ... mà thôi").',
    explanation: '• 莫过于 (Hán-Việt: Mạc quá ư): Thường đi kèm 最 ở vế trước (人生最幸福的事，莫过于... — Điều hạnh phúc nhất đời người không gì hơn là...).\n• 无非 (Vô phi): Rút gọn vấn đề về bản chất đơn giản nhất, thường kèm 罢了 / 而已 ở cuối câu.',
    mistake: 'Không ghép 莫过于 với tính từ đơn lẻ — vế sau 莫过于 phải là danh từ hoặc cụm động từ/mệnh đề.',
    examples: [
      { cn: '世上最珍贵的财富，莫过于健康的身体和真挚的友谊。', py: 'Shìshàng zuì zhēnguì de cáifù, mòguòyú jiànkāng de shēntǐ hé zhēnzhì de yǒuyì.', vi: 'Tài sản quý giá nhất trên đời không gì bằng cơ thể khỏe mạnh và tình bạn chân thành.' },
      { cn: '他这么做的目的，无非是想引起大家的注意罢了。', py: 'Tā zhème zuò de mùdì, wúfēi shì xiǎng yǐnqǐ dàjiā de zhùyì bàle.', vi: 'Mục đích anh ấy làm vậy chẳng qua chỉ là muốn thu hút sự chú ý của mọi người mà thôi.' }
    ]
  },
  {
    id: 'g6-chengyu-syntax',
    level: 'HSK 6',
    category: 'Thành ngữ',
    title: 'Cách vận dụng Thành ngữ 4 chữ (成语) đúng chức năng ngữ pháp',
    pattern: 'Làm Vị ngữ | Làm Định ngữ (+ 的) | Làm Trạng ngữ (+ 地) | Làm Bổ ngữ (得 + 成语)',
    summary: 'Thành ngữ tiếng Trung không chỉ để trang trí câu — mỗi thành ngữ có chức năng từ loại riêng (động từ, tính từ, danh từ) cần đặt đúng vị trí.',
    explanation: 'Bốn vị trí chuẩn mực:\n1. Vị ngữ: 这个城市人山人海 (Thành phố này đông nghịt người).\n2. Định ngữ: 一举两得的方法 (Phương pháp một công đôi việc).\n3. Trạng ngữ: 坚持不懈地努力 (Nỗ lực kiên trì không ngừng nghỉ).\n4. Bổ ngữ: 说得头头是道 (Nói năng rành mạch có lý có tình).',
    mistake: 'Sai: 非常人山人海 ❌ (Nhiều thành ngữ tự thân đã chứa nghĩa "rất/cực kỳ", KHÔNG thêm 很/非常 phía trước!)',
    examples: [
      { cn: '只要坚持不懈地学习，任何难关都能克服。', py: 'Zhǐyào jiānchí bùxiè de xuéxí, rènhé nánguān dōu néng kèfú.', vi: 'Chỉ cần kiên trì học tập không ngừng nghỉ, bất kỳ cửa ải khó khăn nào cũng có thể vượt qua.' },
      { cn: '骑自行车上班既锻炼身体又环保，真是一举两得。', py: 'Qí zìxíngchē shàngbān jì duànliàn shēntǐ yòu huánbǎo, zhēn shì yìjǔliǎngdé.', vi: 'Đạp xe đi làm vừa rèn luyện sức khỏe vừa bảo vệ môi trường, thật là một công đôi việc.' },
      { cn: '读万卷书，行万里路，才能真正做到学以致用。', py: 'Dú wàn juǎn shū, xíng wàn lǐ lù, cái néng zhēnzhèng zuòdào xuéyǐzhìyòng.', vi: 'Đọc vạn cuốn sách, đi vạn dặm đường mới có thể thực sự học đi đôi với hành.' }
    ]
  }
];
