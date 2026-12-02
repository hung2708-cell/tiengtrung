window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.dictionary = function (container, params) {
  const allWords = window.HanYu.DICTIONARY_DATA;
  const { state, speakChinese, toggleListItem, normalizeText, escapeHtml } = window.HanYu.Core;

  let query = (params && params.query) || '';
  let levelFilter = 'ALL';
  let posFilter = 'ALL';
  let savedOnly = false;
  let selectedWord = (params && params.word) || allWords[0].cn;
  let activeDetailChar = selectedWord.charAt(0);

  const levels = ['ALL', 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'];
  const posList = ['ALL', ...Array.from(new Set(allWords.map(w => w.pos)))];

  function getFiltered() {
    const qNorm = normalizeText(query);
    return allWords.filter(w => {
      if (savedOnly && !state.savedWords.includes(w.cn)) return false;
      if (levelFilter !== 'ALL' && w.level !== levelFilter) return false;
      if (posFilter !== 'ALL' && w.pos !== posFilter) return false;
      if (!qNorm) return true;
      const hay = normalizeText([w.cn, w.py, w.pyPlain, w.hv, w.vi, w.pos, ...(w.collocations || [])].join(' '));
      return w.cn.includes(query.trim()) || hay.includes(qNorm);
    });
  }

  function renderDetail(entry) {
    const detailEl = document.getElementById('dict-detail');
    if (!detailEl) return;

    if (!entry) {
      detailEl.innerHTML = `<div class="card" style="text-align:center; padding:40px; color:var(--text-muted);">Chọn một mục từ bên trái để xem chi tiết Hán-Việt, cách viết từng chữ và ví dụ song ngữ.</div>`;
      return;
    }

    const chars = Array.from(entry.cn).filter(c => /[\u4e00-\u9fff]/.test(c));
    if (!chars.includes(activeDetailChar)) activeDetailChar = chars[0] || entry.cn.charAt(0);
    const isSaved = state.savedWords.includes(entry.cn);
    const isMastered = state.masteredWords.includes(entry.cn);

    detailEl.innerHTML = `
      <div class="card dict-detail-sticky">
        <div style="display:flex; gap:18px; align-items:flex-start; flex-wrap:wrap; margin-bottom:16px;">
          <div style="flex:1; min-width:200px;">
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:6px;">
              <span class="badge badge-red">${escapeHtml(entry.level)}</span>
              <span class="badge badge-neutral">${escapeHtml(entry.pos)}</span>
              <span class="badge badge-gold">Bộ ${escapeHtml(entry.radical)} · ${entry.strokes} nét</span>
            </div>
            <div class="cn-serif" style="font-size:44px; font-weight:700; line-height:1.15;">${escapeHtml(entry.cn)}</div>
            <div style="font-size:19px; font-weight:800; color:var(--jade); margin-top:4px;">${escapeHtml(entry.py)}</div>
            <div style="font-size:13.5px; color:var(--text-secondary); margin-top:2px;">Âm Hán-Việt: <strong>${escapeHtml(entry.hv)}</strong></div>
          </div>

          <div style="text-align:center;">
            <div id="dict-mini-writer" class="mini-mizige"></div>
            <div style="font-size:11px; color:var(--text-muted); margin-top:4px;">Nhấn ô chữ để xem nét</div>
          </div>
        </div>

        ${chars.length > 1 ? `
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
            <span style="font-size:12.5px; color:var(--text-muted); font-weight:600;">Xem nét từng chữ:</span>
            ${chars.map(ch => `
              <button class="char-chip ${ch === activeDetailChar ? 'active' : ''}" data-dchar="${escapeHtml(ch)}" style="width:36px; height:36px; font-size:19px;">${escapeHtml(ch)}</button>
            `).join('')}
          </div>
        ` : ''}

        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
          <button class="btn btn-primary btn-sm" id="dict-speak-norm">🔊 Phát âm chuẩn</button>
          <button class="btn btn-secondary btn-sm" id="dict-speak-slow">🐢 Đọc chậm</button>
          <button class="btn btn-secondary btn-sm" id="dict-open-studio">✍️ Mở Phòng Luyện Viết</button>
          <button class="btn btn-sm ${isSaved ? 'btn-jade' : 'btn-secondary'}" id="dict-save-btn">
            ${isSaved ? '★ Đã lưu sổ tay' : '☆ Lưu sổ tay'}
          </button>
          <button class="btn btn-sm ${isMastered ? 'btn-jade' : 'btn-secondary'}" id="dict-master-btn">
            ${isMastered ? '✓ Đã thuộc' : 'Đánh dấu thuộc'}
          </button>
        </div>

        <div style="padding:13px 15px; border-radius:11px; background:var(--bg); border:1px solid var(--border); margin-bottom:14px;">
          <div style="font-size:11.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px;">Nghĩa tiếng Việt</div>
          <div style="font-size:15.5px; font-weight:600;">${escapeHtml(entry.vi)}</div>
        </div>

        ${entry.collocations && entry.collocations.length ? `
          <div style="margin-bottom:14px;">
            <div style="font-size:12.5px; font-weight:800; margin-bottom:7px;">Cụm từ ghép & Từ liên quan</div>
            <div style="display:flex; gap:7px; flex-wrap:wrap;">
              ${entry.collocations.map(col => `
                <button class="audio-btn" data-speak="${escapeHtml(col.split('(')[0].trim())}" style="border-radius:9px;">
                  <span class="cn-sans">${escapeHtml(col)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${entry.ex && entry.ex.length ? `
          <div>
            <div style="font-size:12.5px; font-weight:800; margin-bottom:6px;">Ví dụ thực tế</div>
            <div class="example-list" style="margin-top:0;">
              ${entry.ex.map(ex => `
                <div class="example-row">
                  <div>
                    <div class="example-cn">${escapeHtml(ex.cn)}</div>
                    <div class="example-py">${escapeHtml(ex.py)}</div>
                    <div class="example-vi">${escapeHtml(ex.vi)}</div>
                  </div>
                  <button class="audio-btn" data-speak="${escapeHtml(ex.cn)}">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    window.HanYu.Writer.renderMiniAnimatedChar(document.getElementById('dict-mini-writer'), activeDetailChar);

    detailEl.querySelectorAll('[data-dchar]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeDetailChar = btn.dataset.dchar;
        renderDetail(entry);
      });
    });

    document.getElementById('dict-speak-norm').addEventListener('click', () => speakChinese(entry.cn, 0.95));
    document.getElementById('dict-speak-slow').addEventListener('click', () => speakChinese(entry.cn, 0.65));
    document.getElementById('dict-open-studio').addEventListener('click', () => {
      window.HanYu.App.navigate('writing', { char: activeDetailChar, word: entry.cn });
    });
    document.getElementById('dict-save-btn').addEventListener('click', () => {
      toggleListItem('savedWords', entry.cn, 5, `Lưu "${entry.cn}" vào sổ tay`);
      renderListAndDetail();
    });
    document.getElementById('dict-master-btn').addEventListener('click', () => {
      toggleListItem('masteredWords', entry.cn, 10, `Thuộc từ "${entry.cn}"`);
      renderListAndDetail();
    });

    detailEl.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakChinese(btn.dataset.speak));
    });
  }

  function renderListAndDetail() {
    const listEl = document.getElementById('dict-list');
    const countEl = document.getElementById('dict-count');
    const items = getFiltered();

    if (countEl) countEl.textContent = `${items.length} mục từ`;

    if (!items.length) {
      listEl.innerHTML = `<div class="card" style="text-align:center; padding:32px; color:var(--text-muted);">Không tìm thấy từ nào khớp với từ khóa "${escapeHtml(query)}". Thử tìm theo Pinyin không dấu (vd: xuexi, hanyu) hoặc nghĩa tiếng Việt!</div>`;
      renderDetail(null);
      return;
    }

    let currentEntry = items.find(w => w.cn === selectedWord);
    if (!currentEntry) {
      currentEntry = items[0];
      selectedWord = currentEntry.cn;
      activeDetailChar = selectedWord.charAt(0);
    }

    listEl.innerHTML = items.map(w => {
      const isSelected = w.cn === selectedWord;
      const isSaved = state.savedWords.includes(w.cn);
      return `
        <div class="dict-row ${isSelected ? 'active' : ''}" data-word="${escapeHtml(w.cn)}">
          <div style="min-width:0; flex:1;">
            <div style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap;">
              <span class="cn-serif" style="font-size:24px; font-weight:700;">${escapeHtml(w.cn)}</span>
              <span style="font-size:14px; font-weight:700; color:var(--jade);">${escapeHtml(w.py)}</span>
              <span style="font-size:12.5px; color:var(--text-muted);">(${escapeHtml(w.hv)})</span>
            </div>
            <div style="font-size:13.5px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px;">
              ${escapeHtml(w.vi)}
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            ${isSaved ? '<span title="Đã lưu" style="color:var(--gold);">★</span>' : ''}
            <span class="badge badge-neutral">${escapeHtml(w.level)}</span>
            <button class="audio-btn dict-row-speak" data-speak="${escapeHtml(w.cn)}" title="Nghe">🔊</button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.dict-row').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.dict-row-speak')) return;
        selectedWord = row.dataset.word;
        activeDetailChar = selectedWord.charAt(0);
        renderListAndDetail();
      });
    });

    listEl.querySelectorAll('.dict-row-speak').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        speakChinese(btn.dataset.speak);
      });
    });

    renderDetail(currentEntry);
  }

  container.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Từ điển Trung – Việt đa năng</div>
        <h1 class="page-title">Từ Điển Hán – Việt & Thành Ngữ Tích Hợp</h1>
        <p class="page-desc">Tra cứu thông minh theo Chữ Hán, Pinyin không dấu (nihao, xuexi), âm Hán-Việt hoặc nghĩa tiếng Việt — kèm mô phỏng nét viết trực tiếp ngay trong từ điển.</p>
      </div>
      <div id="dict-count" class="badge badge-red" style="padding:7px 14px; font-size:13px;"></div>
    </div>

    <div class="card" style="margin-bottom:20px;">
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:14px;">
        <input
          id="dict-search-input"
          type="search"
          value="${escapeHtml(query)}"
          placeholder="Nhập chữ Hán (学习), Pinyin (xuexi), Hán-Việt (học tập) hoặc tiếng Việt (du lịch)..."
          style="flex:1; min-width:250px; height:42px; padding:0 14px; border-radius:10px; border:1px solid var(--border); background:var(--bg); font-size:14.5px; outline:none;"
        />
        <select id="dict-pos-select" style="height:42px; padding:0 12px; border-radius:10px; border:1px solid var(--border); background:var(--bg);">
          ${posList.map(p => `<option value="${escapeHtml(p)}">${p === 'ALL' ? 'Tất cả loại từ' : escapeHtml(p)}</option>`).join('')}
        </select>
        <button id="dict-saved-toggle" class="btn btn-secondary">☆ Sổ tay đã lưu (${state.savedWords.length})</button>
      </div>

      <div class="filter-row" style="margin-bottom:0;">
        ${levels.map(lv => `
          <button class="pill-filter ${lv === levelFilter ? 'active' : ''}" data-dlv="${lv}">
            ${lv === 'ALL' ? 'Tất cả HSK' : lv}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="dict-layout">
      <div id="dict-list" class="dict-list"></div>
      <div id="dict-detail"></div>
    </div>
  `;

  document.getElementById('dict-search-input').addEventListener('input', (e) => {
    query = e.target.value;
    renderListAndDetail();
  });

  document.getElementById('dict-pos-select').addEventListener('change', (e) => {
    posFilter = e.target.value;
    renderListAndDetail();
  });

  const savedBtn = document.getElementById('dict-saved-toggle');
  savedBtn.addEventListener('click', () => {
    savedOnly = !savedOnly;
    savedBtn.classList.toggle('btn-jade', savedOnly);
    savedBtn.classList.toggle('btn-secondary', !savedOnly);
    savedBtn.textContent = `${savedOnly ? '★ Đang lọc Sổ tay' : '☆ Sổ tay đã lưu'} (${state.savedWords.length})`;
    renderListAndDetail();
  });

  container.querySelectorAll('[data-dlv]').forEach(btn => {
    btn.addEventListener('click', () => {
      levelFilter = btn.dataset.dlv;
      container.querySelectorAll('[data-dlv]').forEach(x => x.classList.toggle('active', x.dataset.dlv === levelFilter));
      renderListAndDetail();
    });
  });

  renderListAndDetail();
};
