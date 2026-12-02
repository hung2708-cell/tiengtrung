window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.grammar = function (container, params) {
  const allGrammar = window.HanYu.GRAMMAR_DATA;
  const { state, speakChinese, toggleListItem, normalizeText, escapeHtml } = window.HanYu.Core;

  let selectedLevel = (params && params.level) || 'ALL';
  let selectedCat = 'ALL';
  let query = (params && params.query) || '';

  const levels = ['ALL', 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'];
  const categories = ['ALL', ...Array.from(new Set(allGrammar.map(g => g.category)))];

  function getFiltered() {
    const q = normalizeText(query);
    return allGrammar.filter(g => {
      if (selectedLevel !== 'ALL' && g.level !== selectedLevel) return false;
      if (selectedCat !== 'ALL' && g.category !== selectedCat) return false;
      if (!q) return true;
      const haystack = normalizeText([g.title, g.pattern, g.summary, g.explanation, g.category, g.level].join(' '));
      return haystack.includes(q) || g.title.includes(query) || g.pattern.includes(query);
    });
  }

  function renderList() {
    const listEl = document.getElementById('grammar-list');
    const countEl = document.getElementById('grammar-count');
    const items = getFiltered();
    if (countEl) countEl.textContent = `Hiển thị ${items.length} / ${allGrammar.length} chuyên đề ngữ pháp`;

    if (!items.length) {
      listEl.innerHTML = `<div class="card" style="text-align:center; padding:36px; color:var(--text-muted);">Không tìm thấy điểm ngữ pháp phù hợp với bộ lọc hiện tại.</div>`;
      return;
    }

    listEl.innerHTML = items.map(g => {
      const done = state.masteredGrammar.includes(g.id);
      const lvlNum = Number(g.level.replace('HSK ', ''));
      const badgeCls = lvlNum <= 2 ? 'badge-jade' : lvlNum <= 4 ? 'badge-gold' : 'badge-red';
      return `
        <article class="card" id="grammar-${g.id}">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
            <div>
              <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:6px;">
                <span class="badge ${badgeCls}">${escapeHtml(g.level)}</span>
                <span class="badge badge-neutral">${escapeHtml(g.category)}</span>
                ${done ? '<span class="badge badge-jade">✓ Đã nắm vững</span>' : ''}
              </div>
              <h2 style="margin:0; font-size:19px; font-weight:800;">${escapeHtml(g.title)}</h2>
            </div>
            <button class="btn btn-sm ${done ? 'btn-jade' : 'btn-secondary'} toggle-g-btn" data-gid="${g.id}">
              ${done ? '✓ Đã thuộc' : 'Đánh dấu đã hiểu'}
            </button>
          </div>

          <div class="grammar-formula">${escapeHtml(g.pattern)}</div>

          <p style="margin:8px 0 6px; font-weight:600; font-size:14.5px;">${escapeHtml(g.summary)}</p>
          <p style="margin:0; font-size:13.8px; color:var(--text-secondary); white-space:pre-line;">${escapeHtml(g.explanation)}</p>

          ${g.mistake ? `
            <div class="grammar-mistake">
              <strong>⚠️ Lưu ý lỗi người Việt hay mắc:</strong> ${escapeHtml(g.mistake)}
            </div>
          ` : ''}

          <div class="example-list">
            ${g.examples.map(ex => `
              <div class="example-row">
                <div>
                  <div class="example-cn">${escapeHtml(ex.cn)}</div>
                  <div class="example-py">${escapeHtml(ex.py)}</div>
                  <div class="example-vi">${escapeHtml(ex.vi)}</div>
                </div>
                <button class="audio-btn" data-speak="${escapeHtml(ex.cn)}" title="Nghe câu ví dụ">🔊 Nghe</button>
              </div>
            `).join('')}
          </div>
        </article>
      `;
    }).join('');

    listEl.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakChinese(btn.dataset.speak));
    });

    listEl.querySelectorAll('.toggle-g-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleListItem('masteredGrammar', btn.dataset.gid, 20, 'Hoàn thành điểm ngữ pháp');
        renderList();
      });
    });
  }

  container.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Bách khoa ngữ pháp tiếng Trung</div>
        <h1 class="page-title">Ngữ Pháp Tổng Hợp Từ Sơ Cấp Đến Cao Cấp</h1>
        <p class="page-desc">Hệ thống hóa cấu trúc câu, bổ ngữ, liên từ và văn ngôn hiện đại từ HSK 1 đến HSK 6 kèm cảnh báo lỗi thường gặp và ví dụ có âm thanh.</p>
      </div>
      <div id="grammar-count" class="badge badge-neutral" style="padding:7px 13px; font-size:12.5px;"></div>
    </div>

    <div class="card" style="margin-bottom:20px;">
      <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center; margin-bottom:14px;">
        <input
          id="grammar-search"
          type="search"
          value="${escapeHtml(query)}"
          placeholder="Tìm điểm ngữ pháp: 把, 被, 比, 了, 越...越..., 无论, 之所以..."
          style="flex:1; min-width:240px; height:40px; padding:0 14px; border-radius:10px; border:1px solid var(--border); background:var(--bg); outline:none;"
        />
        <select id="grammar-cat" style="height:40px; padding:0 12px; border-radius:10px; border:1px solid var(--border); background:var(--bg);">
          ${categories.map(cat => `<option value="${escapeHtml(cat)}" ${cat === selectedCat ? 'selected' : ''}>${cat === 'ALL' ? 'Tất cả nhóm chủ đề' : escapeHtml(cat)}</option>`).join('')}
        </select>
      </div>
      <div class="filter-row" style="margin-bottom:0;" id="grammar-level-pills">
        ${levels.map(lv => `
          <button class="pill-filter ${lv === selectedLevel ? 'active' : ''}" data-lv="${lv}">
            ${lv === 'ALL' ? 'Tất cả HSK 1–6' : lv}
          </button>
        `).join('')}
      </div>
    </div>

    <div id="grammar-list" style="display:flex; flex-direction:column; gap:18px;"></div>
  `;

  document.getElementById('grammar-search').addEventListener('input', (e) => {
    query = e.target.value;
    renderList();
  });

  document.getElementById('grammar-cat').addEventListener('change', (e) => {
    selectedCat = e.target.value;
    renderList();
  });

  container.querySelectorAll('[data-lv]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedLevel = btn.dataset.lv;
      container.querySelectorAll('[data-lv]').forEach(x => x.classList.toggle('active', x.dataset.lv === selectedLevel));
      renderList();
    });
  });

  renderList();

  if (params && params.focusId) {
    const target = document.getElementById(`grammar-${params.focusId}`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};
