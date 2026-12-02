window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.pinyin = function (container) {
  const data = window.HanYu.PINYIN_DATA;
  const { speakChinese, escapeHtml } = window.HanYu.Core;

  let activeTab = 'tones';
  let selectedSyllableKey = 'm+a';

  const combinerPairs = Object.keys(data.combinerSamples);

  function addToneMark(base, toneNum) {
    const map = {
      a: ['ā', 'á', 'ǎ', 'à'],
      o: ['ō', 'ó', 'ǒ', 'ò'],
      e: ['ē', 'é', 'ě', 'è'],
      i: ['ī', 'í', 'ǐ', 'ì'],
      u: ['ū', 'ú', 'ǔ', 'ù'],
      ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ']
    };
    const priority = ['a', 'o', 'e'];
    for (const v of priority) {
      if (base.includes(v)) return base.replace(v, map[v][toneNum - 1]);
    }
    if (base.includes('iu')) return base.replace('u', map.u[toneNum - 1]);
    if (base.includes('ui')) return base.replace('i', map.i[toneNum - 1]);
    for (const v of ['i', 'u', 'ü']) {
      if (base.includes(v)) return base.replace(v, map[v][toneNum - 1]);
    }
    return base;
  }

  function render() {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <div class="page-eyebrow">Giai đoạn 0 · Nhập môn phát âm</div>
          <h1 class="page-title">Phòng Luyện Pinyin & 4 Thanh Điệu</h1>
          <p class="page-desc">Nhấn vào bất kỳ âm tiết, thanh điệu hoặc ví dụ nào để nghe phát âm chuẩn tiếng Trung phổ thông (Putonghua).</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${activeTab === 'tones' ? 'active' : ''}" data-tab="tones">🎵 4 Thanh điệu & Biến điệu</button>
        <button class="tab-btn ${activeTab === 'initials' ? 'active' : ''}" data-tab="initials">🗣️ 23 Thanh mẫu (Phụ âm đầu)</button>
        <button class="tab-btn ${activeTab === 'finals' ? 'active' : ''}" data-tab="finals">🎶 36 Vận mẫu & 16 Âm đọc liền</button>
        <button class="tab-btn ${activeTab === 'combiner' ? 'active' : ''}" data-tab="combiner">🧪 Ghép vần thực hành</button>
      </div>

      <div id="pinyin-tab-body"></div>
    `;

    container.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });

    const body = document.getElementById('pinyin-tab-body');

    if (activeTab === 'tones') {
      body.innerHTML = `
        <div class="tone-grid">
          ${data.tones.map(t => `
            <div class="card card-hover tone-card" data-speak="${escapeHtml(t.exampleHanzi)}">
              <div class="badge" style="background:${t.color}20; color:${t.color}; margin-bottom:8px;">Cao độ ${escapeHtml(t.pitch)}</div>
              <svg class="tone-svg" viewBox="0 0 160 110" aria-hidden="true">
                <line x1="16" y1="22" x2="144" y2="22" stroke="var(--border)" stroke-dasharray="3 3"/>
                <line x1="16" y1="58" x2="144" y2="58" stroke="var(--border)" stroke-dasharray="3 3"/>
                <line x1="16" y1="94" x2="144" y2="94" stroke="var(--border)" stroke-dasharray="3 3"/>
                <path d="${t.svgPath}" fill="none" stroke="${t.color}" stroke-width="5" stroke-linecap="round"/>
              </svg>
              <div class="tone-hanzi" style="color:${t.color};">${escapeHtml(t.exampleHanzi)}</div>
              <div style="font-size:18px; font-weight:800;">${escapeHtml(t.examplePinyin)}</div>
              <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:6px;">(${escapeHtml(t.meaning)})</div>
              <div style="font-size:12.5px; font-weight:700; margin-bottom:4px;">${escapeHtml(t.name)}</div>
              <p style="font-size:12.5px; color:var(--text-secondary); margin:0; text-align:left;">${escapeHtml(t.desc)}</p>
              <div style="margin-top:10px;"><span class="audio-btn">🔊 Nghe mẫu</span></div>
            </div>
          `).join('')}
        </div>

        <h2 style="font-size:20px; font-weight:800; margin:12px 0 14px;">Quy tắc Biến điệu & Ghép âm bắt buộc phải nhớ</h2>
        <div class="grid-2">
          ${data.sandhiRules.map(rule => `
            <div class="card">
              <h3 style="margin:0 0 8px; font-size:16px; font-weight:800;">${escapeHtml(rule.title)}</h3>
              <div class="grammar-formula">${escapeHtml(rule.formula)}</div>
              <p style="margin:0 0 12px; font-size:13.5px; color:var(--text-secondary);">${escapeHtml(rule.detail)}</p>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${rule.examples.map(ex => `
                  <button class="audio-btn" data-speak="${escapeHtml(ex.hanzi)}" style="padding:7px 12px; border-radius:10px;">
                    <span class="cn-serif" style="font-size:17px; color:var(--text);">${escapeHtml(ex.hanzi)}</span>
                    <span>${escapeHtml(ex.written)} → <strong style="color:var(--accent);">${escapeHtml(ex.spoken)}</strong></span>
                    <span style="opacity:0.75;">(${escapeHtml(ex.meaning)})</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeTab === 'initials') {
      body.innerHTML = `
        <div class="card" style="margin-bottom:18px; background:var(--jade-soft); border-color:rgba(46,111,94,0.28);">
          <strong>Mẹo cho người Việt:</strong> Chú ý phân biệt các cặp <strong>Không bật hơi vs Bật hơi</strong> (b/p, d/t, g/k, j/q, z/c, zh/ch). Đặt bàn tay trước miệng: âm bật hơi sẽ thổi luồng khí rất rõ vào lòng bàn tay!
        </div>
        <div id="py-tip-banner" class="card" style="margin-bottom:18px; display:flex; justify-content:space-between; align-items:center; gap:14px; flex-wrap:wrap;">
          <div>
            <span class="badge badge-red">Mẹo phát âm</span>
            <span id="py-tip-text" style="margin-left:8px; font-weight:600;">Nhấn vào một thanh mẫu bên dưới để nghe âm thanh và xem hướng dẫn vị trí lưỡi/môi.</span>
          </div>
        </div>
        ${data.initialGroups.map(g => `
          <div class="card" style="margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
              <h3 style="margin:0; font-size:16px; font-weight:800;">${escapeHtml(g.group)}</h3>
              <span style="font-size:13px; color:var(--text-muted);">${escapeHtml(g.note)}</span>
            </div>
            <div class="pinyin-matrix-grid">
              ${g.items.map(it => `
                <button class="py-tile" data-speak="${escapeHtml(it.speak)}" data-tip="${escapeHtml(`${it.py} (mẫu: ${it.sample}): ${it.tip}`)}">
                  <div class="py-tile-main">${escapeHtml(it.py)}</div>
                  <div class="py-tile-sample">${escapeHtml(it.sample)}</div>
                  <div style="font-size:11px; color:var(--text-muted); margin-top:4px;">🔊 Nghe</div>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      `;
    } else if (activeTab === 'finals') {
      body.innerHTML = `
        <div id="py-tip-banner" class="card" style="margin-bottom:18px;">
          <span class="badge badge-jade">Hướng dẫn vận mẫu</span>
          <span id="py-tip-text" style="margin-left:8px; font-weight:600;">Nhấn vào bất kỳ vận mẫu nào để nghe âm chuẩn và đối chiếu với âm tiếng Việt.</span>
        </div>
        ${data.finalGroups.map(g => `
          <div class="card" style="margin-bottom:16px;">
            <h3 style="margin:0 0 12px; font-size:16px; font-weight:800;">${escapeHtml(g.group)}</h3>
            <div class="pinyin-matrix-grid">
              ${g.items.map(it => `
                <button class="py-tile" data-speak="${escapeHtml(it.speak)}" data-tip="${escapeHtml(`${it.py}: ${it.tip}`)}">
                  <div class="py-tile-main">${escapeHtml(it.py)}</div>
                  <div class="py-tile-sample">${escapeHtml(it.speak)}</div>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}

        <div class="card">
          <h3 style="margin:0 0 6px; font-size:16px; font-weight:800;">16 Âm tiết đọc liền không đánh vần (整体认读音节)</h3>
          <p style="margin:0 0 12px; font-size:13.5px; color:var(--text-secondary);">Ghi nhớ đọc thẳng nguyên âm tiết, đặc biệt nhóm zhi/chi/shi/ri và zi/ci/si đọc chữ "i" gần như âm "ư".</p>
          <div class="pinyin-matrix-grid">
            ${data.wholeSyllables.map(it => `
              <button class="py-tile" data-speak="${escapeHtml(it.sample)}" data-tip="${escapeHtml(`${it.py} (${it.sample}): ${it.tip}`)}">
                <div class="py-tile-main">${escapeHtml(it.py)}</div>
                <div class="py-tile-sample">${escapeHtml(it.sample)}</div>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activeTab === 'combiner') {
      const [init, fin] = selectedSyllableKey.split('+');
      const baseSyllable = init + fin;
      const chars = data.combinerSamples[selectedSyllableKey] || ['妈', '麻', '马', '骂'];

      body.innerHTML = `
        <div class="card" style="margin-bottom:20px;">
          <h3 style="margin:0 0 8px; font-size:17px; font-weight:800;">Chọn tổ hợp Thanh mẫu + Vận mẫu để luyện 4 thanh điệu liên tiếp</h3>
          <div class="filter-row" style="margin-bottom:0;">
            ${combinerPairs.map(k => {
              const label = k.replace('+', ' + ');
              return `<button class="pill-filter ${k === selectedSyllableKey ? 'active' : ''}" data-pair="${k}">${label}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
            <div>
              <div style="font-size:13px; color:var(--text-muted);">Âm tiết đang luyện</div>
              <div style="font-size:28px; font-weight:800;">
                <span style="color:var(--accent);">${init}</span> + <span style="color:var(--jade);">${fin}</span> = <span>${baseSyllable}</span>
              </div>
            </div>
            <button id="play-all-tones" class="btn btn-primary">🔊 Đọc liên tiếp cả 4 thanh</button>
          </div>

          <div class="grid-4">
            ${[1, 2, 3, 4].map((tNum, idx) => {
              const toneColors = ['#C83E37', '#2E6F5E', '#B8862B', '#3B5B92'];
              const marked = addToneMark(baseSyllable, tNum);
              const ch = chars[idx];
              return `
                <button class="card card-hover" data-speak="${escapeHtml(ch)}" style="text-align:center; border-top:4px solid ${toneColors[idx]};">
                  <div style="font-size:12px; font-weight:700; color:${toneColors[idx]};">Thanh ${tNum}</div>
                  <div class="cn-serif" style="font-size:48px; font-weight:700; margin:6px 0;">${escapeHtml(ch)}</div>
                  <div style="font-size:22px; font-weight:800;">${escapeHtml(marked)}</div>
                  <div style="margin-top:8px; font-size:12px; color:var(--text-muted);">Nhấn để nghe 🔊</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;

      body.querySelectorAll('[data-pair]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedSyllableKey = btn.dataset.pair;
          render();
        });
      });

      const playAllBtn = document.getElementById('play-all-tones');
      if (playAllBtn) {
        playAllBtn.addEventListener('click', () => {
          speakChinese(chars.join('，'), 0.78);
        });
      }
    }

    // Bind audio and tip interactions
    body.querySelectorAll('[data-speak]').forEach(el => {
      el.addEventListener('click', () => {
        speakChinese(el.dataset.speak);
        if (el.dataset.tip) {
          const tipEl = document.getElementById('py-tip-text');
          if (tipEl) tipEl.textContent = el.dataset.tip;
          body.querySelectorAll('.py-tile.selected').forEach(x => x.classList.remove('selected'));
          el.classList.add('selected');
        }
      });
    });
  }

  render();
};
