window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.dictionary = function (container, params) {
  const {
    state,
    speakChinese,
    toggleListItem,
    normalizeText,
    escapeHtml,
    getAllDictionaryWords,
    addCustomWords,
    deleteCustomWord,
    showToast
  } = window.HanYu.Core;

  let query = (params && params.query) || '';
  let levelFilter = 'ALL';
  let posFilter = 'ALL';
  let savedOnly = false;
  let showManager = false;
  let allWords = getAllDictionaryWords();
  let selectedWord = (params && params.word) || (allWords[0] ? allWords[0].cn : '');
  let activeDetailChar = selectedWord.charAt(0);

  const levels = ['ALL', 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6', 'Tùy chỉnh'];

  function refreshWords() {
    allWords = getAllDictionaryWords();
  }

  function getFiltered() {
    refreshWords();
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

  function parseCSV(text) {
    const lines = String(text || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const items = [];
    for (let i = 0; i < lines.length; i++) {
      // Split CSV supporting simple quoted fields
      const cols = [];
      let cur = '';
      let inQuotes = false;
      for (let j = 0; j < lines[i].length; j++) {
        const ch = lines[i][j];
        if (ch === '"') {
          inQuotes = !inQuotes;
        } else if (ch === ',' && !inQuotes) {
          cols.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      cols.push(cur.trim());

      // Skip header row if detected
      if (i === 0 && /^(cn|hanzi|chữ hán|word)/i.test(cols[0])) continue;
      if (!cols[0]) continue;

      items.push({
        cn: cols[0],
        py: cols[1] || '',
        hv: cols[2] || '',
        level: cols[3] || 'Tùy chỉnh',
        vi: cols[4] || cols[2] || 'Chưa có nghĩa',
        pos: cols[5] || 'Tùy chỉnh'
      });
    }
    return items;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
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
              ${entry.isCustom ? '<span class="badge badge-indigo">Tự nhập</span>' : ''}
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
          ${entry.isCustom ? `<button class="btn btn-secondary btn-sm" id="dict-del-custom" style="color:var(--accent);">🗑️ Xóa từ này</button>` : ''}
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
      updateSavedBtnLabel();
      renderListAndDetail();
    });
    document.getElementById('dict-master-btn').addEventListener('click', () => {
      toggleListItem('masteredWords', entry.cn, 10, `Thuộc từ "${entry.cn}"`);
      renderListAndDetail();
    });

    const delBtn = document.getElementById('dict-del-custom');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        deleteCustomWord(entry.cn);
        showToast(`Đã xóa từ tùy chỉnh "${entry.cn}".`);
        selectedWord = '';
        renderListAndDetail();
      });
    }

    detailEl.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakChinese(btn.dataset.speak));
    });
  }

  function updateSavedBtnLabel() {
    const savedBtn = document.getElementById('dict-saved-toggle');
    if (!savedBtn) return;
    savedBtn.classList.toggle('btn-jade', savedOnly);
    savedBtn.classList.toggle('btn-secondary', !savedOnly);
    savedBtn.textContent = `${savedOnly ? '★ Đang lọc Sổ tay' : '☆ Sổ tay đã lưu'} (${state.savedWords.length})`;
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
            <span class="badge ${w.isCustom ? 'badge-indigo' : 'badge-neutral'}">${escapeHtml(w.level)}</span>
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
        if (window.innerWidth <= 1040) {
          const detailBox = document.getElementById('dict-detail');
          if (detailBox) detailBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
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

  function renderManagerPanel() {
    const panel = document.getElementById('dict-manager-panel');
    if (!panel) return;
    panel.classList.toggle('hidden', !showManager);
  }

  refreshWords();
  const posList = ['ALL', ...Array.from(new Set(allWords.map(w => w.pos)))];

  container.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-eyebrow">Từ điển Trung – Việt đa năng</div>
        <h1 class="page-title">Từ Điển Hán – Việt & Quản Lý Kho Từ Vựng</h1>
        <p class="page-desc">Tra cứu theo Chữ Hán, Pinyin không dấu (nihao, xuexi), âm Hán-Việt hoặc nghĩa tiếng Việt — kèm mô phỏng nét viết và công cụ nhập/xuất hàng loạt từ vựng CSV/JSON.</p>
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <button id="toggle-manager-btn" class="btn btn-primary btn-sm">📥 Thêm / Nhập CSV·JSON</button>
        <div id="dict-count" class="badge badge-red" style="padding:7px 14px; font-size:13px;"></div>
      </div>
    </div>

    <!-- Import / Export / Add Custom Word Drawer -->
    <div id="dict-manager-panel" class="card hidden" style="margin-bottom:20px; border-left:4px solid var(--indigo);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
        <h2 style="margin:0; font-size:17px; font-weight:800;">📥 Mở rộng kho từ vựng (Thêm thủ công & Nhập/Xuất CSV · JSON)</h2>
        <button id="close-manager-btn" class="btn btn-secondary btn-sm">✕ Đóng</button>
      </div>

      <div class="grid-2" style="gap:18px;">
        <!-- Manual Add -->
        <div style="background:var(--bg); padding:15px; border-radius:12px; border:1px solid var(--border);">
          <div style="font-weight:800; font-size:14px; margin-bottom:10px;">1. Thêm nhanh 1 từ mới</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
            <input id="add-cn" placeholder="Chữ Hán (vd: 梦想)" class="form-input" />
            <input id="add-py" placeholder="Pinyin (vd: mèngxiǎng)" class="form-input" />
            <input id="add-hv" placeholder="Hán-Việt (vd: mộng tưởng)" class="form-input" />
            <select id="add-lv" class="form-input">
              <option value="HSK 1">HSK 1</option>
              <option value="HSK 2">HSK 2</option>
              <option value="HSK 3">HSK 3</option>
              <option value="HSK 4" selected>HSK 4</option>
              <option value="HSK 5">HSK 5</option>
              <option value="HSK 6">HSK 6</option>
              <option value="Tùy chỉnh">Tùy chỉnh</option>
            </select>
          </div>
          <input id="add-vi" placeholder="Nghĩa tiếng Việt (vd: Ước mơ, hoài bão)" class="form-input" style="width:100%; margin-bottom:10px;" />
          <button id="btn-add-one" class="btn btn-primary btn-sm">+ Thêm vào Từ điển</button>
        </div>

        <!-- Bulk Import / Export CSV & JSON -->
        <div style="background:var(--bg); padding:15px; border-radius:12px; border:1px solid var(--border);">
          <div style="font-weight:800; font-size:14px; margin-bottom:6px;">2. Nhập / Xuất hàng loạt (CSV hoặc JSON)</div>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-bottom:8px;">
            Định dạng CSV mỗi dòng: <code>Chữ Hán,Pinyin,Hán-Việt,Cấp độ,Nghĩa Việt</code>
          </div>
          <textarea id="bulk-csv-text" rows="3" placeholder="梦想,mèngxiǎng,mộng tưởng,HSK 4,Ước mơ hoài bão&#10;努力,nǔlì,nỗ lực,HSK 3,Cố gắng nỗ lực" style="width:100%; padding:10px; border-radius:10px; border:1px solid var(--border); background:var(--surface); font-size:13px; resize:vertical;"></textarea>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
            <button id="btn-import-text" class="btn btn-jade btn-sm">✓ Nhập từ khung trên</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              📂 Chọn tệp .CSV / .JSON
              <input id="bulk-file-input" type="file" accept=".csv,.json,.txt" style="display:none;" />
            </label>
            <button id="btn-export-csv" class="btn btn-secondary btn-sm">⬇ Xuất CSV</button>
            <button id="btn-export-json" class="btn btn-secondary btn-sm">⬇ Xuất JSON</button>
          </div>
        </div>
      </div>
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

  document.getElementById('toggle-manager-btn').addEventListener('click', () => {
    showManager = !showManager;
    renderManagerPanel();
  });
  document.getElementById('close-manager-btn').addEventListener('click', () => {
    showManager = false;
    renderManagerPanel();
  });

  document.getElementById('btn-add-one').addEventListener('click', () => {
    const cn = document.getElementById('add-cn').value.trim();
    const py = document.getElementById('add-py').value.trim();
    const hv = document.getElementById('add-hv').value.trim();
    const level = document.getElementById('add-lv').value;
    const vi = document.getElementById('add-vi').value.trim();
    if (!cn || !vi) {
      showToast('Vui lòng nhập ít nhất Chữ Hán và Nghĩa tiếng Việt!');
      return;
    }
    const added = addCustomWords([{ cn, py, hv, level, vi }]);
    if (added) {
      document.getElementById('add-cn').value = '';
      document.getElementById('add-py').value = '';
      document.getElementById('add-hv').value = '';
      document.getElementById('add-vi').value = '';
      selectedWord = cn;
      activeDetailChar = cn.charAt(0);
      renderListAndDetail();
    } else {
      showToast(`Từ "${cn}" đã tồn tại trong từ điển.`);
    }
  });

  document.getElementById('btn-import-text').addEventListener('click', () => {
    const raw = document.getElementById('bulk-csv-text').value.trim();
    if (!raw) {
      showToast('Vui lòng dán danh sách CSV hoặc JSON vào khung trước khi nhập.');
      return;
    }
    let parsed = [];
    try {
      if (raw.startsWith('[')) parsed = JSON.parse(raw);
      else parsed = parseCSV(raw);
    } catch {
      showToast('Định dạng JSON/CSV chưa hợp lệ. Hãy kiểm tra lại!');
      return;
    }
    const added = addCustomWords(parsed);
    if (added > 0) {
      document.getElementById('bulk-csv-text').value = '';
      selectedWord = parsed[0].cn;
      renderListAndDetail();
    } else {
      showToast('Không có từ mới nào được thêm (có thể tất cả đã trùng với từ điển hiện có).');
    }
  });

  document.getElementById('bulk-file-input').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '').trim();
      try {
        const parsed = file.name.toLowerCase().endsWith('.json') ? JSON.parse(content) : parseCSV(content);
        const added = addCustomWords(Array.isArray(parsed) ? parsed : []);
        if (added > 0) renderListAndDetail();
        else showToast('Không tìm thấy từ mới hợp lệ trong tệp.');
      } catch {
        showToast('Không thể đọc tệp đã chọn. Hãy dùng định dạng UTF-8 CSV hoặc JSON.');
      }
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  });

  document.getElementById('btn-export-csv').addEventListener('click', () => {
    const rows = getFiltered();
    const header = 'cn,py,hv,level,vi,pos\n';
    const body = rows.map(r => [r.cn, r.py, r.hv, r.level, r.vi, r.pos].map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadFile('hanyu-duong-tu-dien.csv', '\uFEFF' + header + body, 'text/csv;charset=utf-8;');
    showToast(`Đã xuất ${rows.length} mục từ ra tệp CSV!`);
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const rows = getFiltered();
    downloadFile('hanyu-duong-tu-dien.json', JSON.stringify(rows, null, 2), 'application/json;charset=utf-8;');
    showToast(`Đã xuất ${rows.length} mục từ ra tệp JSON!`);
  });

  document.getElementById('dict-search-input').addEventListener('input', (e) => {
    query = e.target.value;
    renderListAndDetail();
  });

  document.getElementById('dict-pos-select').addEventListener('change', (e) => {
    posFilter = e.target.value;
    renderListAndDetail();
  });

  document.getElementById('dict-saved-toggle').addEventListener('click', () => {
    savedOnly = !savedOnly;
    updateSavedBtnLabel();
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
