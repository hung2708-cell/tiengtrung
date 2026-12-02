window.HanYu = window.HanYu || {};

window.HanYu.PRACTICE_DATA = {
  // Listening & Dictation sentences from HSK 1 -> HSK 6
  dictationItems: [
    {
      id: 'd1-1', level: 'HSK 1',
      cn: '我每天早上喝一杯热茶。',
      py: 'Wǒ měitiān zǎoshang hē yì bēi rè chá.',
      pyPlain: 'wo meitian zaoshang he yi bei re cha',
      vi: 'Mỗi sáng tôi đều uống một ly trà nóng.',
      tokens: ['我', '每天早上', '喝', '一杯', '热茶'],
      distractors: ['我每天晚上吃一碗米饭。', '他明天早上喝一杯咖啡。', '我每天早上在学校看书。']
    },
    {
      id: 'd1-2', level: 'HSK 1',
      cn: '请问，这本汉语词典多少钱？',
      py: 'Qǐngwèn, zhè běn Hànyǔ cídiǎn duōshao qián?',
      pyPlain: 'qingwen zhe ben hanyu cidian duoshao qian',
      vi: 'Xin hỏi, cuốn từ điển tiếng Hán này bao nhiêu tiền?',
      tokens: ['请问', '这本', '汉语词典', '多少钱'],
      distractors: ['请问，你叫什么名字？', '这本汉语书非常好看。', '我买了三本中文词典。']
    },
    {
      id: 'd1-3', level: 'HSK 1',
      cn: '明天我在图书馆学习中文。',
      py: 'Míngtiān wǒ zài túshūguǎn xuéxí Zhōngwén.',
      pyPlain: 'mingtian wo zai tushuguan xuexi zhongwen',
      vi: 'Ngày mai tôi học tiếng Trung ở thư viện.',
      tokens: ['明天', '我', '在图书馆', '学习', '中文'],
      distractors: ['昨天我在家里看中国电影。', '我每天去学校听老师讲课。', '明天我和朋友去商店买衣服。']
    },
    {
      id: 'd2-1', level: 'HSK 2',
      cn: '今天的天气比昨天冷得多。',
      py: 'Jīntiān de tiānqì bǐ zuótiān lěng de duō.',
      pyPlain: 'jintian de tianqi bi zuotian leng de duo',
      vi: 'Thời tiết hôm nay lạnh hơn hôm qua nhiều.',
      tokens: ['今天的天气', '比', '昨天', '冷得多'],
      distractors: ['今天的天气比昨天热一点儿。', '明天可能会下一场大雨。', '我觉得秋天的天气最舒服。']
    },
    {
      id: 'd2-2', level: 'HSK 2',
      cn: '因为堵车，所以我迟到了二十分钟。',
      py: 'Yīnwèi dǔchē, suǒyǐ wǒ chídào le èrshí fēnzhōng.',
      pyPlain: 'yinwei duche suoyi wo chidao le ershi fenzhong',
      vi: 'Vì tắc đường nên tôi đã đến muộn hai mươi phút.',
      tokens: ['因为', '堵车', '所以', '我迟到了', '二十分钟'],
      distractors: ['虽然下雨了，但是他准时到了。', '我坐地铁去公司只要二十分钟。', '因为生病了，所以我今天在家休息。']
    },
    {
      id: 'd2-3', level: 'HSK 2',
      cn: '你汉字写得非常漂亮！',
      py: 'Nǐ Hànzì xiě de fēicháng piàoliang!',
      pyPlain: 'ni hanzi xie de feichang piaoliang',
      vi: 'Bạn viết chữ Hán đẹp vô cùng!',
      tokens: ['你', '汉字', '写得', '非常漂亮'],
      distractors: ['你的汉语说得非常流利！', '这本书的插画非常好看！', '她每天早上起得非常早！']
    },
    {
      id: 'd3-1', level: 'HSK 3',
      cn: '请把窗户打开，屋里太热了。',
      py: 'Qǐng bǎ chuānghu dǎkāi, wūlǐ tài rè le.',
      pyPlain: 'qing ba chuanghu dakai wuli tai re le',
      vi: 'Vui lòng mở cửa sổ ra, trong phòng nóng quá.',
      tokens: ['请把', '窗户', '打开', '屋里', '太热了'],
      distractors: ['外面太冷了，请把门关上。', '我把护照忘在家里了。', '他把房间打扫得干干净净。']
    },
    {
      id: 'd3-2', level: 'HSK 3',
      cn: '只要坚持每天练习，中文就会越来越流利。',
      py: 'Zhǐyào jiānchí měitiān liànxí, Zhōngwén jiù huì yuèláiyuè liúlì.',
      pyPlain: 'zhiyao jianchi meitian lianxi zhongwen jiu hui yuelaiyue liuli',
      vi: 'Chỉ cần kiên trì luyện tập mỗi ngày, tiếng Trung sẽ ngày càng trôi chảy.',
      tokens: ['只要', '坚持每天练习', '中文就会', '越来越流利'],
      distractors: ['除了中文以外，我还会说英语。', '虽然汉字很难，但是越学越有意思。', '只有互相尊重，友谊才能长久。']
    },
    {
      id: 'd4-1', level: 'HSK 4',
      cn: '随着科技的发展，远程学习越来越普及。',
      py: 'Suízhe kējì de fāzhǎn, yuǎnchéng xuéxí yuèláiyuè pǔjí.',
      pyPlain: 'suizhe keji de fazhan yuancheng xuexi yuelaiyue puji',
      vi: 'Cùng với sự phát triển của khoa học công nghệ, học trực tuyến ngày càng phổ biến.',
      tokens: ['随着', '科技的发展', '远程学习', '越来越普及'],
      distractors: ['关于明天的会议安排，我们再讨论一下。', '学习中文不仅能了解文化，而且对工作有帮助。', '无论遇到什么困难，都不要轻易放弃。']
    },
    {
      id: 'd4-2', level: 'HSK 4',
      cn: '无论遇到什么困难，我们都不应该轻易放弃。',
      py: 'Wúlùn yùdào shénme kùnnan, wǒmen dōu bù yīnggāi qīngyì fàngqì.',
      pyPlain: 'wulun yudao shenme kunnan women dou bu yinggai qingyi fangqi',
      vi: 'Bất kể gặp phải khó khăn gì, chúng ta đều không nên dễ dàng từ bỏ.',
      tokens: ['无论', '遇到什么困难', '我们都', '不应该', '轻易放弃'],
      distractors: ['即使再忙，我也每天抽出时间看书。', '既然你已经答应了，就应该按时完成。', '他之所以成功，是因为他非常努力。']
    },
    {
      id: 'd5-1', level: 'HSK 5',
      cn: '与其抱怨环境，不如先主动改变自己。',
      py: 'Yǔqí bàoyuàn huánjìng, bùrú xiān zhǔdòng gǎibiàn zìjǐ.',
      pyPlain: 'yuqi baoyuan huanjing buru xian zhudong gaibian ziji',
      vi: 'Thay vì than phiền hoàn cảnh, chi bằng chủ động thay đổi chính mình trước.',
      tokens: ['与其', '抱怨环境', '不如先', '主动改变自己'],
      distractors: ['除非你亲眼看见，否则你不会相信。', '我好不容易才买到回家的火车票。', '他宁可自己加班，也不愿拖累团队。']
    },
    {
      id: 'd6-1', level: 'HSK 6',
      cn: '掌握了部首规律，记汉字就能事半功倍。',
      py: 'Zhǎngwò le bùshǒu guīlǜ, jì Hànzì jiù néng shìbàngōngbèi.',
      pyPlain: 'zhangwo le bushou guilv ji hanzi jiu neng shibangongbei',
      vi: 'Nắm vững quy luật bộ thủ thì ghi nhớ chữ Hán sẽ đạt hiệu quả gấp bội.',
      tokens: ['掌握了', '部首规律', '记汉字', '就能', '事半功倍'],
      distractors: ['读万卷书行万里路，才能学以致用。', '天赋固然重要，但后天努力才是关键。', '良好的家风会在潜移默化中塑造品格。']
    }
  ],

  // Timed HSK Mock Exams (3 tiers covering HSK 1-2, HSK 3-4, HSK 5-6)
  mockExams: [
    {
      id: 'exam-hsk12',
      title: 'Đề Thi Thử Sơ Cấp (HSK 1 – HSK 2)',
      badge: 'Sơ cấp',
      durationSec: 600, // 10 phút
      passScore: 60,
      desc: 'Đánh giá nền tảng phát âm, nghe hiểu giao tiếp sinh tồn, lượng từ, so sánh 比 và cấu trúc câu cơ bản.',
      questions: [
        {
          section: 'Nghe hiểu',
          audio: '请问，这杯热茶多少钱？十五块一杯，两杯二十五块。',
          q: 'Nghe đoạn hội thoại và cho biết: Mua HAI ly trà nóng hết bao nhiêu tiền?',
          options: ['15 tệ (十五块)', '20 tệ (二十块)', '25 tệ (二十五块)', '30 tệ (三十块)'],
          answer: 2,
          explain: 'Đoạn hội thoại nói: "十五块一杯，两杯二十五块" (15 tệ một ly, hai ly 25 tệ).'
        },
        {
          section: 'Nghe hiểu',
          audio: '我昨天没去学校，因为我感冒了，在家里休息了一整天。',
          q: 'Hôm qua người nói đã ở đâu?',
          options: ['Ở trường học (在学校)', 'Ở thư viện (在图书馆)', 'Ở nhà nghỉ ngơi (在家里休息)', 'Ở bệnh viện (在医院)'],
          answer: 2,
          explain: 'Câu nghe được: "我昨天没去学校... 在家里休息了一整天" (Hôm qua tôi không đến trường, ở nhà nghỉ cả ngày).'
        },
        {
          section: 'Nghe hiểu',
          audio: '今天比昨天冷得多，你出门的时候多穿点儿衣服吧。',
          q: 'So với hôm qua, thời tiết hôm nay như thế nào?',
          options: ['Nóng hơn hôm qua nhiều', 'Lạnh hơn hôm qua nhiều', 'Ấm áp hơn một chút', 'Có tuyết rơi rất to'],
          answer: 1,
          explain: 'Cấu trúc "今天比昨天冷得多" nghĩa là hôm nay lạnh hơn hôm qua rất nhiều.'
        },
        {
          section: 'Ngữ pháp & Đọc hiểu',
          q: 'Chọn câu đúng trật tự tiếng Trung cho nghĩa "Ngày mai tôi học tiếng Trung ở thư viện":',
          options: ['我学习中文在图书馆明天。', '我明天在图书馆学习中文。', '我在图书馆学习中文明天。', '明天学习中文我在图书馆。'],
          answer: 1,
          explain: 'Trạng ngữ Thời gian (明天) và Địa điểm (在图书馆) phải đặt TRƯỚC động từ (学习).'
        },
        {
          section: 'Ngữ pháp & Đọc hiểu',
          q: 'Điền từ thích hợp: "Tôi đã mua ___ cuốn sách tiếng Hán" — 我买了___本汉语书。',
          options: ['二', '两', '个', '是'],
          answer: 1,
          explain: 'Trước lượng từ (本) luôn dùng 两 (liǎng), không dùng 二.'
        },
        {
          section: 'Ngữ pháp & Đọc hiểu',
          q: 'Chọn câu PHỦ ĐỊNH đúng của "我昨天看了那部电影" (Hôm qua tôi đã xem bộ phim đó):',
          options: ['我昨天不看了那部电影。', '我昨天没看了那部电影。', '我昨天没看那部电影。', '我昨天没有看了那部电影。'],
          answer: 2,
          explain: 'Phủ định hành động trong quá khứ dùng 没 + Động từ và BẮT BUỘC bỏ 了.'
        },
        {
          section: 'Ngữ pháp & Đọc hiểu',
          q: 'Điền trợ từ đúng: "Cô ấy hát rất hay" — 她唱歌唱___非常好听。',
          options: ['的', '地', '得', '了'],
          answer: 2,
          explain: 'Bổ ngữ trạng thái đánh giá mức độ hành động luôn dùng 得 (de) đứng ngay sau động từ.'
        },
        {
          section: 'Ngữ pháp & Đọc hiểu',
          q: 'Hoàn thành câu: "8 giờ vào lớp, mãi 8 giờ 40 anh ấy mới đến" — 八点上课，他八点四十___来。',
          options: ['就', '才', '在', '正'],
          answer: 1,
          explain: '才 (cái) biểu thị hành động xảy ra MUỘN hơn dự kiến (và không thêm 了 ở cuối câu).'
        },
        {
          section: 'Đọc hiểu',
          q: 'Đọc đoạn ngắn: "我学过两年中文，去过一次上海，还没去过北京。" — Câu nào ĐÚNG?',
          options: ['Người nói đã đi Bắc Kinh hai lần.', 'Người nói chưa từng đi Thượng Hải.', 'Người nói từng đi Thượng Hải một lần nhưng chưa đi Bắc Kinh.', 'Người nói mới học tiếng Trung 1 tháng.'],
          answer: 2,
          explain: '"去过一次上海，还没去过北京" = Đã từng đi Thượng Hải 1 lần, vẫn chưa từng đi Bắc Kinh.'
        },
        {
          section: 'Chữ Hán & Bút thuận',
          q: 'Chữ 国 (Quốc) áp dụng quy tắc bút thuận đặc trưng nào để hoàn thiện nét cuối cùng?',
          options: ['Phẩy trước mác sau', 'Vào trước đóng cửa sau (先进后关)', 'Giữa trước hai bên sau', 'Dưới trước trên sau'],
          answer: 1,
          explain: 'Chữ có khung đóng kín 4 mặt (bộ 囗) viết khung mở trước, điền chữ 玉 bên trong rồi kéo nét ngang đáy đóng cửa cuối cùng.'
        }
      ]
    },
    {
      id: 'exam-hsk34',
      title: 'Đề Thi Thử Trung Cấp (HSK 3 – HSK 4)',
      badge: 'Trung cấp',
      durationSec: 720, // 12 phút
      passScore: 60,
      desc: 'Kiểm tra câu chữ 把, câu bị động 被, bổ ngữ xu hướng, cặp liên từ tăng tiến/điều kiện và đọc hiểu công sở.',
      questions: [
        {
          section: 'Nghe hiểu',
          audio: '除了辣的菜以外，其他的中国菜我都非常喜欢吃。',
          q: 'Người nói KHÔNG thích ăn món nào?',
          options: ['Món ngọt', 'Món cay (辣的菜)', 'Tất cả các món Trung Quốc', 'Món ăn vặt'],
          answer: 1,
          explain: '"除了...以外...都..." mang nghĩa loại trừ: Trừ món cay ra, tất cả món Trung khác đều thích.'
        },
        {
          section: 'Nghe hiểu',
          audio: '我之所以每天坚持跑步，是因为运动不仅能强身健体，而且能缓解工作压力。',
          q: 'Theo người nói, lý do kiên trì chạy bộ mỗi ngày là gì?',
          options: ['Để chuẩn bị thi marathon quốc tế', 'Vừa rèn sức khỏe vừa giảm áp lực công việc', 'Vì bác sĩ bắt buộc phải chạy', 'Vì nhà ngay sát công viên'],
          answer: 1,
          explain: 'Cấu trúc "之所以...是因为..." nhấn mạnh nguyên nhân: "不仅能强身健体，而且能缓解工作压力".'
        },
        {
          section: 'Ngữ pháp',
          q: 'Chọn câu chữ 把 viết ĐÚNG ngữ pháp:',
          options: ['我把那份文件已经发给经理了。', '我已经把那份文件发给经理了。', '我已经把那份文件发。', '我把那份文件没发给经理。'],
          answer: 1,
          explain: 'Phó từ (已经, 没, 别) phải đặt TRƯỚC 把, và sau động từ phải có thành phần kèm theo (给经理了).'
        },
        {
          section: 'Ngữ pháp',
          q: 'Điền cặp liên từ đúng: "___ gặp phải khó khăn gì, chúng ta ___ không bỏ cuộc."',
          options: ['虽然...但是...', '无论...都...', '因为...所以...', '既然...就...'],
          answer: 1,
          explain: '无论 + từ nghi vấn (什么困难) + 都 diễn tả điều kiện không giới hạn ("bất kể... đều...").'
        },
        {
          section: 'Ngữ pháp',
          q: 'Chọn câu ĐÚNG với liên từ tăng tiến 不仅...而且...:',
          options: ['不仅他懂设计，而且会写代码。', '他不仅懂设计，而且会写代码。', '他懂不仅设计，而且会写代码。', '不仅懂他设计，而且他会写代码。'],
          answer: 1,
          explain: 'Khi hai vế có CÙNG một chủ ngữ (他), chủ ngữ bắt buộc đứng TRƯỚC 不仅.'
        },
        {
          section: 'Ngữ pháp',
          q: 'Điền giới từ thích hợp: "___ việc sắp xếp hội nghị ngày mai, mọi người có ý kiến gì không?"',
          options: ['对', '关于', '把', '随着'],
          answer: 1,
          explain: '关于 (về việc...) dùng đứng đầu câu để nêu phạm vi chủ đề thảo luận.'
        },
        {
          section: 'Ngữ pháp',
          q: 'Chọn nghĩa đúng của câu: "这个问题太简单了，连五岁的小孩都会做。"',
          options: ['Câu này khó đến mức trẻ 5 tuổi không làm nổi.', 'Câu này đơn giản đến nỗi ngay cả trẻ 5 tuổi cũng biết làm.', 'Chỉ có trẻ 5 tuổi mới thích làm câu này.', 'Trẻ 5 tuổi và người lớn đều làm sai câu này.'],
          answer: 1,
          explain: 'Cấu trúc "连...都..." nhấn mạnh: "Ngay cả ... cũng ...".'
        },
        {
          section: 'Đọc hiểu',
          q: 'Đọc câu: "既然你已经决定了出国留学，就应该提前做好语言和心理准备。" — Thái độ người nói là gì?',
          options: ['Phản đối việc đi du học', 'Chấp nhận quyết định đã đưa ra và khuyên chuẩn bị kỹ lưỡng', 'Nghi ngờ người nghe chưa quyết định', 'Hỏi xem khi nào đi du học'],
          answer: 1,
          explain: '既然...就... dựa trên tiền đề sự thật đã xác định ("Một khi đã...") để đưa ra lời khuyên hợp lý.'
        },
        {
          section: 'Bổ ngữ',
          q: 'Trong câu "我终于想起来他的名字了！", cụm "起来" mang nghĩa mở rộng nào?',
          options: ['Đứng dậy', 'Hồi tưởng, nhớ ra', 'Tiếp tục làm việc', 'Bắt đầu mưa'],
          answer: 1,
          explain: 'Động từ 想 + 起来 mang nghĩa mở rộng là "nhớ ra, hồi tưởng lại được".'
        },
        {
          section: 'Từ vựng HSK 4',
          q: 'Chọn từ thích hợp điền vào chỗ trống: "有效的___能够消除团队中的大部分误会。"',
          options: ['沟通 (giao tiếp)', '堵车 (tắc đường)', '便宜 (rẻ)', '感冒 (cảm cúm)'],
          answer: 0,
          explain: '"有效的沟通" = Giao tiếp hiệu quả có thể xóa bỏ phần lớn hiểu lầm trong nhóm.'
        }
      ]
    },
    {
      id: 'exam-hsk56',
      title: 'Đề Thi Thử Cao Cấp (HSK 5 – HSK 6)',
      badge: 'Cao cấp',
      durationSec: 900, // 15 phút
      passScore: 60,
      desc: 'Thử thách đọc hiểu học thuật, cấu trúc lựa chọn/phản vấn, hư từ văn ngôn hiện đại (之, 其, 所) và thành ngữ 4 chữ.',
      questions: [
        {
          section: 'Nghe hiểu cao cấp',
          audio: '与其一味焦虑人工智能会替代人类，不如主动掌握新工具，提升自己的核心竞争力。',
          q: 'Quan điểm cốt lõi của người nói là gì?',
          options: ['Nên cấm hoàn toàn trí tuệ nhân tạo', 'Thay vì lo âu bị thay thế, hãy chủ động học công cụ mới để nâng năng lực cạnh tranh', 'Con người chắc chắn sẽ mất hết việc làm', 'Công cụ mới quá khó để làm chủ'],
          answer: 1,
          explain: 'Cấu trúc "与其 A，不如 B" khuyên chọn vế B: chủ động làm chủ công cụ mới.'
        },
        {
          section: 'Ngữ pháp HSK 5',
          q: 'Phân biệt sắc thái: Trong câu "他宁可自己多加班，也不愿拖累团队进度", anh ấy chọn làm gì?',
          options: ['Tự mình tăng ca thêm', 'Kéo chậm tiến độ nhóm', 'Nghỉ việc ngay lập tức', 'Không làm cả hai'],
          answer: 0,
          explain: '宁可 A 也不 B = Thà chọn A chứ quyết không làm B.'
        },
        {
          section: 'Cạm bẫy từ vựng',
          q: 'Câu "我好不容易才抢到一张音乐会门票" có nghĩa chính xác là gì?',
          options: ['Tôi mua được vé hòa nhạc cực kỳ dễ dàng', 'Tôi vất vả khó khăn lắm mới săn được một tấm vé hòa nhạc', 'Buổi hòa nhạc không hay chút nào', 'Tôi không hề muốn mua vé hòa nhạc'],
          answer: 1,
          explain: '好不容易 là cụm cố định nghĩa là "rất không dễ dàng / gian nan lắm mới...".'
        },
        {
          section: 'Văn ngôn hiện đại',
          q: 'Trong câu "世上最珍贵的财富，___健康的身体和真挚的友谊。", điền cụm nào chuẩn nhất?',
          options: ['无非', '莫过于', '未免', '固然'],
          answer: 1,
          explain: '最...莫过于... = "... nhất không gì hơn là / không gì bằng...".'
        },
        {
          section: 'Lập luận biện chứng',
          q: 'Điền từ đúng sắc thái phê bình nhẹ nhàng: "为了这点小事就大发脾气，___太小题大做了。"',
          options: ['固然', '未免', '何况', '总算'],
          answer: 1,
          explain: '未免 (khó tránh khỏi / xem ra hơi quá) dùng để đưa ra lời nhận xét chê trách uyển chuyển.'
        },
        {
          section: 'Thành ngữ HSK 6',
          q: 'Chọn thành ngữ đúng điền vào câu: "掌握了正确的学习方法，往往能达到___的效果。" (ít công mà hiệu quả gấp đôi)',
          options: ['画蛇添足', '半途而废', '事半功倍', '水落石出'],
          answer: 2,
          explain: '事半功倍 (sự bán công bội): bỏ nửa công sức mà đạt hiệu quả gấp đôi.'
        },
        {
          section: 'Thành ngữ HSK 6',
          q: 'Thành ngữ "潜移默化" phù hợp nhất với ngữ cảnh nào sau đây?',
          options: ['Thay đổi hoàn toàn chỉ sau một cuộc cãi vã', 'Ảnh hưởng âm thầm lâu dài của môi trường giáo dục tới nhân cách trẻ em', 'Một vụ tai nạn xảy ra đột ngột', 'Tốc độ đường truyền internet cực nhanh'],
          answer: 1,
          explain: '潜移默化 (tiềm di mặc hóa): chuyển hóa dần dần một cách âm thầm nhưng thấm sâu.'
        },
        {
          section: 'Hư từ văn ngôn',
          q: 'Cụm từ "以人为本" sử dụng cấu trúc ngữ pháp văn ngôn nào?',
          options: ['以 A 为 B (Lấy A làm B)', '所 + Động từ', '岂不是...吗', '非...不可'],
          answer: 0,
          explain: '以人为本 = Lấy con người (人) làm gốc (本), thuộc mẫu "以 A 为 B".'
        }
      ]
    }
  ]
};
