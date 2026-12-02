window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.dashboard = function (container) {
  const { state, speakChinese, escapeHtml, getAllDictionaryWords } = window.HanYu.Core;
  const dict = getAllDictionaryWords();
  const grammar = window.HanYu.GRAMMAR_DATA;
  const radicals = window.HanYu.WRITING_DATA.radicals;

  // Deterministic Word of the Day based on calendar date
  const dayIdx = Math.floor(Date.now() / 86400000) % dict.length;
  const wotd = dict[dayIdx] || dict[0];

  const roadmapStages = [
    {
      stage: 'Giai đoạn 0 · Nhập môn',
      title: 'Pinyin, Thanh điệu & Quy tắc Nét viết',
      color: '#2E6F5E',
      desc: 'Nắm vững 23 thanh mẫu, 36 vận mẫu, 4 thanh điệu + biến điệu, 8 nét cơ bản và 7 quy tắc bút thuận.',
      action: () => window.HanYu.App.navigate('pinyin'),
      btnLabel: 'Học Pinyin ngay →'
    },
    {
      stage: 'Giai đoạn 1 · HSK 1',
      title: 'Sơ cấp 1 — Giao tiếp sinh tồn',
      color: '#2E6F5E',
      desc: '150 từ cốt lõi: chào hỏi, làm quen, số đếm, mua sắm, cấu trúc S+V+O, 是, 很, 的, 有 và lượng từ.',
      action: () => window.HanYu.App.navigate('courses', { level: 'HSK 1' }),
      btnLabel: 'Vào lớp HSK 1 →'
    },
    {
      stage: 'Giai đoạn 2 · HSK 2',
      title: 'Sơ cấp 2 — Sinh hoạt & Mô tả',
      color: '#2B6CB0',
      desc: '300 từ thiết yếu: câu so sánh 比, bổ ngữ trạng thái 得, kinh nghiệm 过, cặp liên từ 因为...所以...',
      action: () => window.HanYu.App.navigate('courses', { level: 'HSK 2' }),
      btnLabel: 'Vào lớp HSK 2 →'
    },
    {
      stage: 'Giai đoạn 3 · HSK 3',
      title: 'Trung cấp 1 — Câu đặc biệt & Phản xạ',
      color: '#B8862B',
      desc: '600 từ thông dụng: làm chủ câu chữ 把, câu bị động 被, bổ ngữ xu hướng và giao tiếp công sở.',
      action: () => window.HanYu.App.navigate('courses', { level: 'HSK 3' }),
      btnLabel: 'Vào lớp HSK 3 →'
    },
    {
      stage: 'Giai đoạn 4 · HSK 4',
      title: 'Trung cấp 2 — Lập luận & Xã hội',
      color: '#C83E37',
      desc: '1.200 từ: diễn đạt trôi chảy quan điểm với 不仅...而且..., 无论...都..., 之所以...是因为...',
      action: () => window.HanYu.App.navigate('courses', { level: 'HSK 4' }),
      btnLabel: 'Vào lớp HSK 4 →'
    },
    {
      stage: 'Giai đoạn 5 · HSK 5–6',
      title: 'Cao cấp — Học thuật, Văn viết & Thành ngữ',
      color: '#7C3AED',
      desc: '2.500–5.000+ từ: đọc hiểu báo chí, hư từ văn ngôn hiện đại (之, 其, 所) và vận dụng thành ngữ 4 chữ.',
      action: () => window.HanYu.App.navigate('courses', { level: 'HSK 6' }),
      btnLabel: 'Chinh phục HSK 5–6 →'
    }
  ];

  container.innerHTML = `
    <section class="hero-banner">
      <div>
        <span class="badge" style="background: rgba(255,255,255,0.16); color: #FAF7F2;">Lộ trình chuẩn HSK 0 → 6</span>
        <h1 class="hero-title">Chinh phục Tiếng Trung bài bản từ con số 0 đến thông thạo</h1>
        <p class="hero-desc">
          Tổng hợp đầy đủ phát âm Pinyin, hội thoại thực chiến, hệ thống ngữ pháp trọng tâm, mô phỏng viết chữ Hán từng nét và từ điển Trung – Việt có âm Hán-Việt.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-jump="pinyin">🎵 Bắt đầu từ Pinyin</button>
          <button class="btn" style="background: rgba(255,255,255,0.14); color: #FFF; border-color: rgba(255,255,255,0.22);" data-jump="writing">✍️ Phòng Luyện Viết</button>
          <button class="btn" style="background: rgba(255,255,255,0.14); color: #FFF; border-color: rgba(255,255,255,0.22);" data-jump="listening">🎧 Luyện Nghe & Chính Tả</button>
          <button class="btn" style="background: rgba(255,255,255,0.14); color: #FFF; border-color: rgba(255,255,255,0.22);" data-jump="exam">⏱️ Thi Thử HSK</button>
        </div>
      </div>

      <div class="wotd-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:11.5px; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; opacity:0.8;">Từ vựng hôm nay</span>
          <span class="badge" style="background:rgba(255,255,255,0.18); color:#FFF;">${escapeHtml(wotd.level)}</span>
        </div>
        <div class="wotd-hanzi">${escapeHtml(wotd.cn)}</div>
        <div style="font-size:16px; font-weight:600; color:#F8D58B;">${escapeHtml(wotd.py)} · <span style="opacity:0.85; font-weight:500;">Hán-Việt: ${escapeHtml(wotd.hv)}</span></div>
        <div style="font-size:13.5px; margin:8px 0 14px; opacity:0.9;">${escapeHtml(wotd.vi)}</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="wotd-speak" class="btn btn-sm" style="background:#FFF; color:#1F1B18;">🔊 Nghe phát âm</button>
          <button id="wotd-write" class="btn btn-sm" style="background:rgba(255,255,255,0.15); color:#FFF; border-color:rgba(255,255,255,0.25);">✍️ Luyện viết</button>
          <button id="wotd-dict" class="btn btn-sm" style="background:rgba(255,255,255,0.15); color:#FFF; border-color:rgba(255,255,255,0.25);">Xem chi tiết</button>
        </div>
      </div>
    </section>

    <section class="grid-4" style="margin-bottom:28px;">
      <div class="card">
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">ĐIỂM TÍCH LŨY</div>
        <div style="font-size:28px; font-weight:800; color:var(--accent); margin:4px 0;">${state.xp} XP</div>
        <div style="font-size:12.5px; color:var(--text-secondary);">Học đều mỗi ngày để thăng cấp</div>
      </div>
      <div class="card">
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">NGỮ PHÁP ĐÃ NẮM</div>
        <div style="font-size:28px; font-weight:800; color:var(--jade); margin:4px 0;">${state.masteredGrammar.length} / ${grammar.length}</div>
        <div style="font-size:12.5px; color:var(--text-secondary);">Chuyên đề HSK 1 → HSK 6</div>
      </div>
      <div class="card">
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">TỪ ĐÃ THUỘC & LƯU</div>
        <div style="font-size:28px; font-weight:800; color:var(--gold); margin:4px 0;">${state.masteredWords.length} · ${state.savedWords.length}</div>
        <div style="font-size:12.5px; color:var(--text-secondary);">Kho từ điển ${dict.length} mục chọn lọc</div>
      </div>
      <div class="card">
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">HỆ THỐNG BỘ THỦ</div>
        <div style="font-size:28px; font-weight:800; color:var(--indigo); margin:4px 0;">${radicals.length} bộ</div>
        <div style="font-size:12.5px; color:var(--text-secondary);">12 nét cơ bản & 7 quy tắc bút thuận</div>
      </div>
    </section>

    <div class="page-header" style="margin-bottom:16px;">
      <div>
        <div class="page-eyebrow">Bản đồ học tập</div>
        <h2 style="margin:0; font-size:22px; font-weight:800;">Lộ trình tổng hợp từ Nhập môn đến Cao cấp (HSK 0 → 6)</h2>
      </div>
    </div>

    <section class="roadmap-grid" id="roadmap-grid"></section>

    <section class="card" style="margin-top:26px; border-left:5px solid var(--jade);">
      <div class="page-eyebrow" style="color:var(--jade);">Cẩm nang tự học cho người Việt</div>
      <h2 style="margin:0 0 8px; font-size:20px; font-weight:800;">⏱️ Mất bao lâu để học được tiếng Trung & Lịch học 40 phút/ngày</h2>
      <p style="margin:0 0 16px; font-size:14px; color:var(--text-secondary);">
        Nhờ lợi thế <strong>~60–70% từ vựng Hán-Việt tương đồng</strong>, người Việt học tiếng Trung nhanh hơn đáng kể so với người Âu Mỹ nếu đi đúng thứ tự: <em>Pinyin → Nét & Bộ thủ → Từ vựng/Hội thoại → Nghe chép chính tả</em>.
      </p>

      <div class="grid-4" style="margin-bottom:18px;">
        <div style="background:var(--bg); padding:13px; border-radius:11px; border:1px solid var(--border);">
          <div class="badge badge-jade" style="margin-bottom:6px;">1,5 – 3 tháng</div>
          <div style="font-weight:800; font-size:14.5px;">HSK 1–2 (Sinh tồn)</div>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">Đọc chuẩn Pinyin, giao tiếp du lịch, mua sắm, giới thiệu bản thân (30–45 phút/ngày).</div>
        </div>
        <div style="background:var(--bg); padding:13px; border-radius:11px; border:1px solid var(--border);">
          <div class="badge badge-gold" style="margin-bottom:6px;">4 – 6 tháng</div>
          <div style="font-weight:800; font-size:14.5px;">HSK 3 (Giao tiếp tốt)</div>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">Trò chuyện đời sống hằng ngày, làm chủ câu 把/被, gõ nhắn tin WeChat trôi chảy.</div>
        </div>
        <div style="background:var(--bg); padding:13px; border-radius:11px; border:1px solid var(--border);">
          <div class="badge badge-red" style="margin-bottom:6px;">8 – 12 tháng</div>
          <div style="font-weight:800; font-size:14.5px;">HSK 4 (Công sở & Du học)</div>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">Làm việc môi trường tiếng Trung, đủ chuẩn xin học bổng đại học, đọc tin cơ bản.</div>
        </div>
        <div style="background:var(--bg); padding:13px; border-radius:11px; border:1px solid var(--border);">
          <div class="badge badge-indigo" style="margin-bottom:6px;">1,5 – 2,5 năm</div>
          <div style="font-weight:800; font-size:14.5px;">HSK 5–6 (Thông thạo)</div>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">Đọc báo, phim không phụ đề, viết học thuật & dùng thành ngữ 4 chữ tự nhiên.</div>
        </div>
      </div>

      <div style="background:var(--bg); padding:14px 16px; border-radius:12px; border:1px solid var(--border); font-size:13.5px;">
        <strong>📅 Công thức vàng 40 phút mỗi ngày trên Hán Ngữ Đường:</strong>
        <ul style="margin:8px 0 0; padding-left:18px; display:flex; flex-direction:column; gap:5px; color:var(--text-secondary);">
          <li><strong>10 phút — Khởi động:</strong> Ôn 10–15 thẻ Flashcard ở mục <em>Khóa học HSK</em> hoặc luyện 4 thanh điệu ở <em>Nhập môn Pinyin</em>.</li>
          <li><strong>10 phút — Viết & Nhớ chữ:</strong> Vào <em>Cách viết & Bộ thủ</em> luyện viết 5 chữ mới bằng chế độ chấm lỗi trên Mễ Tự Cách.</li>
          <li><strong>10 phút — Ngữ pháp & Hội thoại:</strong> Đọc 1 điểm ngữ pháp, nghe lặp lại bài hội thoại (ẩn Pinyin ở lượt 2).</li>
          <li><strong>10 phút — Phản xạ nghe:</strong> Chép chính tả 2–3 câu ở <em>Luyện nghe & Chính tả</em>; cuối tuần làm 1 đề ở <em>Thi thử HSK bấm giờ</em>.</li>
        </ul>
      </div>
    </section>
  `;

  container.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => window.HanYu.App.navigate(btn.dataset.jump));
  });

  document.getElementById('wotd-speak').addEventListener('click', () => speakChinese(wotd.cn));
  document.getElementById('wotd-write').addEventListener('click', () => window.HanYu.App.navigate('writing', { char: wotd.cn.charAt(0), word: wotd.cn }));
  document.getElementById('wotd-dict').addEventListener('click', () => window.HanYu.App.navigate('dictionary', { word: wotd.cn }));

  const roadEl = document.getElementById('roadmap-grid');
  roadmapStages.forEach((st) => {
    const card = document.createElement('div');
    card.className = 'card card-hover stage-card';
    card.style.borderTopColor = st.color;
    card.innerHTML = `
      <div class="stage-num">${escapeHtml(st.stage)}</div>
      <h3 style="margin:0; font-size:17px; font-weight:800; line-height:1.35;">${escapeHtml(st.title)}</h3>
      <p style="margin:0; font-size:13.5px; color:var(--text-secondary); flex:1;">${escapeHtml(st.desc)}</p>
      <div>
        <button class="btn btn-secondary btn-sm stage-go">${escapeHtml(st.btnLabel)}</button>
      </div>
    `;
    card.querySelector('.stage-go').addEventListener('click', st.action);
    roadEl.appendChild(card);
  });
};
