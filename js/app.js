window.HanYu = window.HanYu || {};

(function () {
  const { state, saveState, updateSidebarProgress, normalizeText, escapeHtml, showToast } = window.HanYu.Core;
  let currentRoute = 'dashboard';

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const appView = document.getElementById('app-view');
  const searchInput = document.getElementById('global-search-input');
  const searchDropdown = document.getElementById('global-search-results');
  const themeBtn = document.getElementById('theme-toggle-btn');
  const rateBtn = document.getElementById('speech-rate-btn');
  const rateLabel = document.getElementById('speech-rate-label');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    saveState();
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
  }

  function navigate(route, params) {
    if (typeof window.HanYu.AppCleanup === 'function') {
      window.HanYu.AppCleanup();
      window.HanYu.AppCleanup = null;
    }
    const viewFn = window.HanYu.Views[route] || window.HanYu.Views.dashboard;
    currentRoute = route;

    document.querySelectorAll('.nav-item, .mb-nav-item[data-route]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.route === route);
    });

    closeMobileSidebar();
    searchDropdown.classList.add('hidden');
    appView.innerHTML = '';
    viewFn(appView, params || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Global Instant Search across Dictionary + Grammar + Radicals
  function handleGlobalSearch(rawQuery) {
    const q = rawQuery.trim();
    if (!q) {
      searchDropdown.classList.add('hidden');
      return;
    }
    const qNorm = normalizeText(q);

    const dictMatches = window.HanYu.Core.getAllDictionaryWords().filter(w => {
      const hay = normalizeText([w.cn, w.py, w.pyPlain, w.hv, w.vi].join(' '));
      return w.cn.includes(q) || hay.includes(qNorm);
    }).slice(0, 6);

    const grammarMatches = window.HanYu.GRAMMAR_DATA.filter(g => {
      const hay = normalizeText([g.title, g.pattern, g.summary, g.level].join(' '));
      return g.title.includes(q) || g.pattern.includes(q) || hay.includes(qNorm);
    }).slice(0, 4);

    const singleChinese = q.match(/[\u4e00-\u9fff]/);

    let html = '';
    if (dictMatches.length) {
      html += `<div class="nav-group-label" style="padding:6px 10px;">Từ điển Trung – Việt</div>`;
      html += dictMatches.map(w => `
        <button class="search-result-item" data-act="dict" data-val="${escapeHtml(w.cn)}">
          <span class="search-result-hanzi">${escapeHtml(w.cn)}</span>
          <div style="min-width:0; flex:1;">
            <div style="font-weight:700; font-size:13.5px;">${escapeHtml(w.py)} <span style="color:var(--text-muted); font-weight:500;">(${escapeHtml(w.hv)})</span></div>
            <div style="font-size:12.5px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(w.vi)}</div>
          </div>
          <span class="badge badge-neutral">${escapeHtml(w.level)}</span>
        </button>
      `).join('');
    }

    if (grammarMatches.length) {
      html += `<div class="nav-group-label" style="padding:8px 10px 6px;">Ngữ pháp</div>`;
      html += grammarMatches.map(g => `
        <button class="search-result-item" data-act="grammar" data-val="${escapeHtml(g.id)}">
          <span class="badge badge-gold" style="min-width:56px; justify-content:center;">${escapeHtml(g.level)}</span>
          <div style="min-width:0; flex:1;">
            <div style="font-weight:700; font-size:13.5px;">${escapeHtml(g.title)}</div>
            <div style="font-size:12px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(g.pattern)}</div>
          </div>
        </button>
      `).join('');
    }

    if (singleChinese) {
      html += `<div class="nav-group-label" style="padding:8px 10px 6px;">Phòng Luyện Viết</div>`;
      html += `
        <button class="search-result-item" data-act="write" data-val="${escapeHtml(q)}">
          <span class="search-result-hanzi">${escapeHtml(singleChinese[0])}</span>
          <div>
            <div style="font-weight:700; font-size:13.5px;">Xem mô phỏng thứ tự nét chữ "${escapeHtml(q)}"</div>
            <div style="font-size:12px; color:var(--text-secondary);">Mở ngay trong Phòng Luyện Viết Mễ Tự Cách</div>
          </div>
        </button>
      `;
    }

    if (!html) {
      html = `<div style="padding:18px; text-align:center; font-size:13.5px; color:var(--text-muted);">Không tìm thấy kết quả cho "${escapeHtml(q)}".</div>`;
    }

    searchDropdown.innerHTML = html;
    searchDropdown.classList.remove('hidden');

    searchDropdown.querySelectorAll('.search-result-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        const val = btn.dataset.val;
        searchInput.value = '';
        searchDropdown.classList.add('hidden');
        if (act === 'dict') navigate('dictionary', { word: val });
        else if (act === 'grammar') navigate('grammar', { focusId: val });
        else if (act === 'write') navigate('writing', { char: val.match(/[\u4e00-\u9fff]/)[0], word: val });
      });
    });
  }

  function init() {
    applyTheme(state.theme || 'light');
    updateSidebarProgress();
    if (rateLabel) rateLabel.textContent = `${state.speechRate.toFixed(1)}x`;

    document.querySelectorAll('.nav-item, .mb-nav-item[data-route]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.route));
    });

    const mbMoreBtn = document.getElementById('mb-more-btn');
    if (mbMoreBtn) {
      mbMoreBtn.addEventListener('click', () => {
        sidebar.classList.add('open');
        backdrop.classList.add('show');
      });
    }

    document.getElementById('open-sidebar-btn').addEventListener('click', () => {
      sidebar.classList.add('open');
      backdrop.classList.add('show');
    });
    document.getElementById('close-sidebar-btn').addEventListener('click', closeMobileSidebar);
    backdrop.addEventListener('click', closeMobileSidebar);

    themeBtn.addEventListener('click', () => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      // Re-render current view so HanziWriter stroke colors match theme cleanly
      if (currentRoute === 'writing' || currentRoute === 'dictionary') {
        navigate(currentRoute);
      }
    });

    const rates = [0.7, 0.95, 1.2];
    rateBtn.addEventListener('click', () => {
      const idx = rates.findIndex(r => Math.abs(r - state.speechRate) < 0.08);
      const nextRate = rates[(idx + 1) % rates.length];
      state.speechRate = nextRate;
      saveState();
      rateLabel.textContent = `${nextRate.toFixed(1)}x`;
      showToast(`Tốc độ đọc tiếng Trung: ${nextRate.toFixed(1)}x`);
    });

    searchInput.addEventListener('input', (e) => handleGlobalSearch(e.target.value));
    searchInput.addEventListener('focus', (e) => {
      if (e.target.value.trim()) handleGlobalSearch(e.target.value);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.global-search-wrap')) {
        searchDropdown.classList.add('hidden');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape') {
        searchDropdown.classList.add('hidden');
        closeMobileSidebar();
      }
    });

    navigate('dashboard');
  }

  window.HanYu.App = { navigate };
  document.addEventListener('DOMContentLoaded', init);
})();
