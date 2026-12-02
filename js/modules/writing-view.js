window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.writing = function (container, params) {
  const wData = window.HanYu.WRITING_DATA;
  const { speakChinese, escapeHtml } = window.HanYu.Core;

  let activeTab = (params && params.tab) || 'studio'; // 'studio' | 'strokes' | 'rules' | 'radicals'
  let activeWord = (params && params.word) || '永';
  let activeChar = (params && params.char) || activeWord.charAt(0) || '永';
  let studioMode = 'animate'; // 'animate' | 'quiz' | 'brush'
  let strokeFilter = 'ALL';
  let studio = null;

  const presetChars = ['永', '你', '好', '我', '中', '国', '学', '习', '汉', '语', '爱', '人', '水', '心', '家', '龙', '福', '谢'];

  function extractChineseChars(str) {
    const matches = (str || '').match(/[\u4e00-\u9fff]/g);
    return matches ? Array.from(new Set(matches)) : [];
  }

  function renderStudioDetails() {
    const infoBox = document.getElementById('char-detail-box');
    if (!infoBox) return;

    const info = wData.charInfo[activeChar];
    const dictHit = window.HanYu.Core.getAllDictionaryWords().find(d => d.cn === activeChar);

    if (info) {
      infoBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
          <div>
            <div style="display:flex; align-items:baseline; gap:12px;">
              <span class="cn-serif" style="font-size:44px; font-weight:700; color:var(--accent); line-height:1;">${escapeHtml(activeChar)}</span>
              <div>
                <div style="font-size:20px; font-weight:800; color:var(--jade);">${escapeHtml(info.pinyin)}</div>
                <div style="font-size:13.5px; color:var(--text-secondary);">Hán-Việt: <strong>${escapeHtml(info.hanViet)}</strong> · ${escapeHtml(info.meaning)}</div>
              </div>
            </div>
          </div>
          <button class="audio-btn" id="detail-speak">🔊 Nghe phát âm</button>
        </div>

        <div class="grid-3" style="gap:10px; margin-bottom:14px;">
          <div style="background:var(--bg); padding:10px 12px; border-radius:10px; border:1px solid var(--border);">
            <div style="font-size:11px; color:var(--text-muted); font-weight:700;">BỘ THỦ</div>
            <div style="font-weight:700; margin-top:2px;">${escapeHtml(info.radical)}</div>
          </div>
          <div style="background:var(--bg); padding:10px 12px; border-radius:10px; border:1px solid var(--border);">
            <div style="font-size:11px; color:var(--text-muted); font-weight:700;">SỐ NÉT</div>
            <div style="font-weight:700; margin-top:2px;">${info.strokes} nét</div>
          </div>
          <div style="background:var(--bg); padding:10px 12px; border-radius:10px; border:1px solid var(--border);">
            <div style="font-size:11px; color:var(--text-muted); font-weight:700;">KẾT CẤU CHỮ</div>
            <div style="font-weight:700; margin-top:2px;">${escapeHtml(info.structure)}</div>
          </div>
        </div>

        <div class="grammar-mistake" style="margin-top:0; background:var(--jade-soft); border-color:rgba(46,111,94,0.25);">
          <strong>💡 Mẹo ghi nhớ mặt chữ:</strong> ${escapeHtml(info.mnemonic)}
        </div>

        <h3 style="margin:14px 0 8px; font-size:14.5px; font-weight:800;">Mô tả trình tự từng nét viết:</h3>
        <ol style="margin:0; padding-left:20px; display:flex; flex-direction:column; gap:5px; font-size:13.8px; color:var(--text-secondary);">
          ${info.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
        </ol>
      `;
    } else {
      infoBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <div style="display:flex; align-items:baseline; gap:12px;">
            <span class="cn-serif" style="font-size:44px; font-weight:700; color:var(--accent); line-height:1;">${escapeHtml(activeChar)}</span>
            <div>
              ${dictHit ? `<div style="font-size:18px; font-weight:800; color:var(--jade);">${escapeHtml(dictHit.py)} · Hán-Việt: ${escapeHtml(dictHit.hv)}</div><div style="font-size:13.5px; color:var(--text-secondary);">${escapeHtml(dictHit.vi)}</div>` : `<div style="font-size:15px; font-weight:700;">Chữ Hán tùy chọn</div><div style="font-size:13px; color:var(--text-secondary);">Xem mô phỏng thứ tự nét trực tiếp trên ô Mễ Tự Cách bên trái.</div>`}
            </div>
          </div>
          <button class="audio-btn" id="detail-speak">🔊 Nghe</button>
        </div>
        <div class="grammar-mistake" style="margin-top:8px;">
          <strong>Gợi ý áp dụng 7 quy tắc bút thuận:</strong> Quan sát nét tô màu <span style="color:var(--accent); font-weight:700;">đỏ chu sa</span> để nhận biết bộ thủ gốc của chữ "${escapeHtml(activeChar)}", sau đó chuyển sang chế độ <strong>Luyện nét (Quiz)</strong> để tự tay viết lại đúng thứ tự!
        </div>
      `;
    }

    const speakBtn = document.getElementById('detail-speak');
    if (speakBtn) speakBtn.addEventListener('click', () => speakChinese(activeChar));
  }

  function render() {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <div class="page-eyebrow">Thư pháp & Bút thuận chuẩn</div>
          <h1 class="page-title">Mô Tả Cách Viết Chữ Hán & Hệ Thống Bộ Thủ</h1>
          <p class="page-desc">Xem mô phỏng động từng nét cho hơn 9.000 chữ Hán, luyện viết có chấm lỗi trực tiếp trên lưới Mễ Tự Cách (米字格), học 12 nét cơ bản, 7 quy tắc bút thuận và 48 bộ thủ cốt lõi.</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${activeTab === 'studio' ? 'active' : ''}" data-tab="studio">✍️ Phòng Luyện Viết</button>
        <button class="tab-btn ${activeTab === 'strokes' ? 'active' : ''}" data-tab="strokes">🖌️ 12 Nét Cơ Bản & Biến Thể</button>
        <button class="tab-btn ${activeTab === 'rules' ? 'active' : ''}" data-tab="rules">📏 7 Quy Tắc Bút Thuận</button>
        <button class="tab-btn ${activeTab === 'radicals' ? 'active' : ''}" data-tab="radicals">🧩 48 Bộ Thủ Thông Dụng</button>
      </div>

      <div id="writing-body"></div>
    `;

    container.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });

    const body = document.getElementById('writing-body');

    if (activeTab === 'studio') {
      const wordChars = extractChineseChars(activeWord);
      const displayChips = wordChars.length > 1
        ? Array.from(new Set([...wordChars, ...presetChars]))
        : presetChars;

      body.innerHTML = `
        <div class="writing-layout">
          <div class="card" style="text-align:center;">
            <div style="display:flex; gap:8px; margin-bottom:14px; width:100%;">
              <input
                id="char-custom-input"
                type="text"
                value="${escapeHtml(activeWord)}"
                placeholder="Nhập chữ Hán (vd: 你好, 梦想)..."
                style="flex:1; min-width:0; width:100%; height:40px; padding:0 12px; border-radius:10px; border:1px solid var(--border); background:var(--bg); font-size:16px;"
              />
              <button id="char-load-btn" class="btn btn-primary btn-sm" style="flex-shrink:0;">Tải chữ</button>
            </div>

            <div class="filter-row" style="justify-content:center; margin-bottom:14px;">
              <button class="pill-filter ${studioMode === 'animate' ? 'active' : ''}" data-smode="animate">▶ Mô phỏng nét</button>
              <button class="pill-filter ${studioMode === 'quiz' ? 'active' : ''}" data-smode="quiz">✏️ Luyện nét (Chấm lỗi)</button>
              <button class="pill-filter ${studioMode === 'brush' ? 'active' : ''}" data-smode="brush">🖌️ Bút tự do</button>
            </div>

            <div class="mizige-stage">
              <div id="mizige-ghost" class="mizige-ghost">${escapeHtml(activeChar)}</div>
              <div id="mizige-target" class="mizige-layer"></div>
              <canvas id="mizige-canvas" class="mizige-layer"></canvas>
            </div>

            <div id="writer-status" style="margin-top:12px; font-size:13px; color:var(--text-secondary); min-height:38px;"></div>

            <div id="studio-controls" style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:10px;">
              ${studioMode !== 'brush' ? `
                <button id="btn-anim-play" class="btn btn-primary btn-sm">▶ Chạy lại</button>
                <button id="btn-anim-loop" class="btn btn-secondary btn-sm">🔁 Lặp liên tục</button>
                <button id="btn-speed-slow" class="btn btn-secondary btn-sm">🐢 Chậm</button>
                <button id="btn-speed-norm" class="btn btn-secondary btn-sm">⚡ Vừa</button>
              ` : `
                <button id="btn-brush-ink" class="btn btn-secondary btn-sm">⚫ Mực đen</button>
                <button id="btn-brush-red" class="btn btn-secondary btn-sm">🔴 Chu sa đỏ</button>
                <button id="btn-brush-undo" class="btn btn-secondary btn-sm">↩ Hoàn tác</button>
                <button id="btn-brush-clear" class="btn btn-primary btn-sm">🗑️ Xóa bảng</button>
              `}
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:18px;">
            <div class="card" id="char-detail-box"></div>

            <div class="card">
              <h3 style="margin:0 0 6px; font-size:15px; font-weight:800;">Chọn nhanh chữ mẫu có phân tích chi tiết</h3>
              <p style="margin:0; font-size:13px; color:var(--text-muted);">Nhấn vào bất kỳ chữ nào bên dưới để mô phỏng nét viết và xem mẹo ghi nhớ.</p>
              <div class="char-picker-strip">
                ${displayChips.map(ch => `
                  <button class="char-chip ${ch === activeChar ? 'active' : ''}" data-pick="${escapeHtml(ch)}">${escapeHtml(ch)}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      const stageEl = document.querySelector('.mizige-stage');
      const stageSize = stageEl ? Math.max(220, Math.round(stageEl.clientWidth)) : 300;

      studio = window.HanYu.Writer.createStudio({
        targetEl: document.getElementById('mizige-target'),
        canvasEl: document.getElementById('mizige-canvas'),
        ghostEl: document.getElementById('mizige-ghost'),
        statusEl: document.getElementById('writer-status'),
        size: stageSize
      });

      studio.loadCharacter(activeChar, studioMode);
      renderStudioDetails();

      const loadFromInput = () => {
        const raw = document.getElementById('char-custom-input').value.trim();
        const chars = extractChineseChars(raw);
        if (!chars.length) {
          window.HanYu.Core.showToast('Vui lòng nhập ít nhất 1 ký tự chữ Hán (ví dụ: 你好, 永, 梦想).');
          return;
        }
        activeWord = raw;
        activeChar = chars[0];
        render();
      };

      document.getElementById('char-load-btn').addEventListener('click', loadFromInput);
      document.getElementById('char-custom-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') loadFromInput();
      });

      body.querySelectorAll('[data-smode]').forEach(btn => {
        btn.addEventListener('click', () => {
          studioMode = btn.dataset.smode;
          render();
        });
      });

      body.querySelectorAll('[data-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeChar = btn.dataset.pick;
          body.querySelectorAll('.char-chip').forEach(x => x.classList.toggle('active', x.dataset.pick === activeChar));
          studio.loadCharacter(activeChar, studioMode);
          renderStudioDetails();
        });
      });

      if (studioMode !== 'brush') {
        document.getElementById('btn-anim-play').addEventListener('click', () => {
          if (studioMode === 'quiz') studio.loadCharacter(activeChar, 'quiz');
          else studio.animate();
        });
        document.getElementById('btn-anim-loop').addEventListener('click', () => studio.loopAnimate());
        document.getElementById('btn-speed-slow').addEventListener('click', () => studio.setSpeed(0.55));
        document.getElementById('btn-speed-norm').addEventListener('click', () => studio.setSpeed(1.15));
      } else {
        document.getElementById('btn-brush-ink').addEventListener('click', () => studio.setBrushOptions({ color: '#1F1B18' }));
        document.getElementById('btn-brush-red').addEventListener('click', () => studio.setBrushOptions({ color: '#C83E37' }));
        document.getElementById('btn-brush-undo').addEventListener('click', () => studio.undoBrush());
        document.getElementById('btn-brush-clear').addEventListener('click', () => studio.clearBrush());
      }
    } else if (activeTab === 'strokes') {
      body.innerHTML = `
        <div class="card" style="margin-bottom:18px; background:var(--gold-soft); border-color:rgba(184,134,43,0.28);">
          <strong>Nguyên lý "Vĩnh Tự Bát Pháp" (永字八法):</strong> Toàn bộ hàng vạn chữ Hán đều được cấu tạo từ 8 nét cơ bản (Ngang, Sổ, Phẩy, Mác, Chấm, Hất, Gập, Móc) cùng các nét ghép biến thể. Chấm đỏ trong hình là <strong>điểm khởi bút</strong>!
        </div>
        <div class="grid-2">
          ${wData.basicStrokes.map(st => `
            <div class="card" style="display:flex; gap:16px; align-items:flex-start;">
              <svg class="stroke-card-svg" viewBox="0 0 100 100" aria-hidden="true">${st.svg}</svg>
              <div style="flex:1; min-width:0;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                  <div style="font-weight:800; font-size:16px;">
                    <span class="cn-serif" style="color:var(--accent); font-size:20px;">${escapeHtml(st.hanzi)}</span>
                    · ${escapeHtml(st.viet)}
                  </div>
                  <span class="badge badge-neutral">${escapeHtml(st.pinyin)}</span>
                </div>
                <div style="font-size:12.5px; font-weight:700; color:var(--jade); margin:4px 0;">Hướng bút: ${escapeHtml(st.direction)}</div>
                <p style="margin:0 0 10px; font-size:13.2px; color:var(--text-secondary);">${escapeHtml(st.technique)}</p>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <span style="font-size:12px; color:var(--text-muted);">Chữ mẫu:</span>
                  ${st.samples.map(ch => `
                    <button class="char-chip sample-jump" data-ch="${escapeHtml(ch)}" style="width:34px; height:34px; font-size:18px;" title="Luyện viết chữ ${ch}">${escapeHtml(ch)}</button>
                  `).join('')}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      body.querySelectorAll('.sample-jump').forEach(btn => {
        btn.addEventListener('click', () => {
          activeChar = btn.dataset.ch;
          activeWord = btn.dataset.ch;
          activeTab = 'studio';
          studioMode = 'animate';
          render();
        });
      });
    } else if (activeTab === 'rules') {
      body.innerHTML = `
        <div class="grid-2">
          ${wData.strokeRules.map(rule => `
            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span class="badge badge-red">Quy tắc số ${rule.num}</span>
                <span class="cn-serif" style="font-size:20px; font-weight:700; color:var(--accent);">${escapeHtml(rule.chinese)}</span>
              </div>
              <h3 style="margin:0 0 4px; font-size:18px; font-weight:800;">${escapeHtml(rule.title)}</h3>
              <div style="font-size:13px; color:var(--jade); font-weight:600; margin-bottom:8px;">${escapeHtml(rule.pinyin)}</div>
              <p style="margin:0 0 14px; font-size:13.8px; color:var(--text-secondary);">${escapeHtml(rule.desc)}</p>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span style="font-size:12.5px; font-weight:600; color:var(--text-muted);">Nhấn để xem mô phỏng:</span>
                ${rule.examples.map(ch => `
                  <button class="char-chip rule-jump" data-ch="${escapeHtml(ch)}" title="Xem nét viết chữ ${ch}">${escapeHtml(ch)}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;

      body.querySelectorAll('.rule-jump').forEach(btn => {
        btn.addEventListener('click', () => {
          activeChar = btn.dataset.ch;
          activeWord = btn.dataset.ch;
          activeTab = 'studio';
          studioMode = 'animate';
          render();
        });
      });
    } else if (activeTab === 'radicals') {
      const strokeCounts = ['ALL', 1, 2, 3, 4, 5, 6, 7, 8];
      const filtered = strokeFilter === 'ALL'
        ? wData.radicals
        : wData.radicals.filter(r => r.strokes === Number(strokeFilter));

      body.innerHTML = `
        <div class="card" style="margin-bottom:18px;">
          <div style="font-size:14px; color:var(--text-secondary); margin-bottom:12px;">
            Hiểu <strong>48 bộ thủ cốt lõi</strong> này giúp bạn giải mã nghĩa của hơn 80% chữ Hán thông dụng (ví dụ thấy bộ <strong>氵</strong> liên quan đến nước, bộ <strong>忄/心</strong> liên quan đến cảm xúc, bộ <strong>讠</strong> liên quan đến lời nói).
          </div>
          <div class="filter-row" style="margin-bottom:0;">
            ${strokeCounts.map(sc => `
              <button class="pill-filter ${String(strokeFilter) === String(sc) ? 'active' : ''}" data-sc="${sc}">
                ${sc === 'ALL' ? `Tất cả (${wData.radicals.length})` : `${sc} nét`}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="radical-grid">
          ${filtered.map(r => `
            <div class="card card-hover" style="padding:15px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div class="radical-glyph">${escapeHtml(r.glyph)}</div>
                <span class="badge badge-neutral">${r.strokes} nét</span>
              </div>
              ${r.variant ? `<div style="font-size:12px; color:var(--jade); font-weight:700; margin-top:2px;">Biến thể: ${escapeHtml(r.variant)}</div>` : ''}
              <div style="font-weight:800; font-size:15px; margin-top:6px;">Bộ ${escapeHtml(r.hanViet)}</div>
              <div style="font-size:12.8px; color:var(--text-secondary); margin:3px 0 10px;">${escapeHtml(r.meaning)}</div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                ${r.examples.map(ch => `
                  <button class="char-chip rad-jump" data-ch="${escapeHtml(ch)}" style="width:32px; height:32px; font-size:17px;" title="Luyện viết chữ ${ch}">${escapeHtml(ch)}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;

      body.querySelectorAll('[data-sc]').forEach(btn => {
        btn.addEventListener('click', () => {
          strokeFilter = btn.dataset.sc;
          render();
        });
      });

      body.querySelectorAll('.rad-jump').forEach(btn => {
        btn.addEventListener('click', () => {
          activeChar = btn.dataset.ch;
          activeWord = btn.dataset.ch;
          activeTab = 'studio';
          studioMode = 'animate';
          render();
        });
      });
    }
  }

  render();
};
