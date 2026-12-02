window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.listening = function (container, params) {
  const itemsAll = window.HanYu.PRACTICE_DATA.dictationItems;
  const { state, speakChinese, toggleListItem, addXP, normalizeText, escapeHtml } = window.HanYu.Core;

  let levelFilter = (params && params.level) || 'ALL';
  let mode = 'dictation'; // 'dictation' | 'builder' | 'choice'
  let currentIdx = 0;

  // Per-question transient state
  let userInput = '';
  let hintLevel = 0; // 0: none, 1: vi, 2: pinyin, 3: full
  let feedback = null; // { ok, msg, pct }
  let selectedTokens = [];
  let shuffledTokens = [];
  let choiceOptions = [];
  let chosenOption = null;

  const levels = ['ALL', 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'];

  function getFiltered() {
    return levelFilter === 'ALL' ? itemsAll : itemsAll.filter(it => it.level === levelFilter);
  }

  function deterministicShuffle(arr, seedStr) {
    const copy = arr.slice();
    let seed = 0;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function resetQuestionState(item) {
    userInput = '';
    hintLevel = 0;
    feedback = null;
    selectedTokens = [];
    chosenOption = null;
    if (item) {
      shuffledTokens = deterministicShuffle(
        item.tokens.map((t, i) => ({ text: t, idx: i })),
        item.id + '_tok'
      );
      choiceOptions = deterministicShuffle(
        [item.cn, ...(item.distractors || [])],
        item.id + '_opt'
      );
    }
  }

  function stripPunctuation(s) {
    return String(s || '')
      .replace(/[，。！？、,.!?\s"“”'‘’\-—]/g, '')
      .toLowerCase();
  }

  function checkDictation(item) {
    const raw = userInput.trim();
    if (!raw) {
      feedback = { ok: false, msg: 'Hãy nhập chữ Hán hoặc Pinyin không dấu bạn nghe được rồi bấm Kiểm tra nhé!' };
      render();
      return;
    }

    const cleanUser = stripPunctuation(raw);
    const cleanCn = stripPunctuation(item.cn);
    const cleanPy = stripPunctuation(normalizeText(item.pyPlain));
    const userPy = stripPunctuation(normalizeText(raw));

    const exactCn = cleanUser === cleanCn;
    const exactPy = userPy === cleanPy;

    if (exactCn || exactPy) {
      feedback = {
        ok: true,
        msg: `Chính xác 100%! (${exactCn ? 'Khớp hoàn hảo Hán tự' : 'Khớp hoàn hảo Pinyin'})`
      };
      if (!state.dictationDone.includes(item.id)) {
        toggleListItem('dictationDone', item.id, 15, `Hoàn thành chép chính tả ${item.level}`);
      }
      hintLevel = 3;
    } else {
      // Compute character overlap similarity
      const targetRef = /[\u4e00-\u9fff]/.test(cleanUser) ? cleanCn : cleanPy;
      const cmpUser = /[\u4e00-\u9fff]/.test(cleanUser) ? cleanUser : userPy;
      let matches = 0;
      const targetChars = Array.from(targetRef);
      const userChars = Array.from(cmpUser);
      userChars.forEach(ch => {
        const idx = targetChars.indexOf(ch);
        if (idx !== -1) {
          matches++;
          targetChars.splice(idx, 1);
        }
      });
      const pct = Math.round((matches / Math.max(targetRef.length, cmpUser.length, 1)) * 100);
      feedback = {
        ok: false,
        msg: `Độ khớp đạt khoảng ${pct}%. Hãy nghe chậm lại (0.68x) hoặc nhấn "Gợi ý" để đối chiếu nhé!`
      };
    }
    render();
  }

  function checkBuilder(item) {
    const built = selectedTokens.map(t => t.text).join('');
    const expected = item.tokens.join('');
    if (built === expected) {
      feedback = { ok: true, msg: 'Xuất sắc! Bạn đã ghép đúng chính xác thứ tự câu nghe được.' };
      if (!state.dictationDone.includes(item.id)) {
        toggleListItem('dictationDone', item.id, 15, `Ghép đúng câu nghe ${item.level}`);
      }
      hintLevel = 3;
    } else {
      feedback = { ok: false, msg: 'Thứ tự các cụm từ chưa chuẩn lắm. Bạn có thể bấm vào cụm từ đã chọn để gỡ ra và xếp lại!' };
    }
    render();
  }

  function render() {
    const list = getFiltered();
    if (currentIdx >= list.length) currentIdx = 0;
    const item = list[currentIdx];
    if (!shuffledTokens.length && item) resetQuestionState(item);

    const completedCount = (state.dictationDone || []).length;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <div class="page-eyebrow">Phản xạ nghe & Chính tả HSK 1–6</div>
          <h1 class="page-title">Phòng Luyện Nghe & Chép Chính Tả</h1>
          <p class="page-desc">Rèn tai nghe tiếng Trung chuẩn qua 3 chế độ: Chép chính tả (nhận cả chữ Hán và Pinyin không dấu), Ghép cụm từ theo âm thanh và Nghe hiểu chọn đáp án.</p>
        </div>
        <div class="badge badge-jade" style="padding:7px 14px; font-size:13px;">
          ✓ Đã chinh phục ${completedCount} / ${itemsAll.length} câu nghe
        </div>
      </div>

      <div class="filter-row">
        ${levels.map(lv => `
          <button class="pill-filter ${lv === levelFilter ? 'active' : ''}" data-llv="${lv}">
            ${lv === 'ALL' ? 'Tất cả HSK 1–6' : lv}
          </button>
        `).join('')}
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${mode === 'dictation' ? 'active' : ''}" data-lmode="dictation">⌨️ Chép chính tả (Hán tự / Pinyin)</button>
        <button class="tab-btn ${mode === 'builder' ? 'active' : ''}" data-lmode="builder">🧩 Nghe & Ghép câu</button>
        <button class="tab-btn ${mode === 'choice' ? 'active' : ''}" data-lmode="choice">🎧 Nghe hiểu chọn đáp án</button>
      </div>

      ${item ? `
        <div class="card" style="max-width:860px; margin:0 auto;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="badge badge-red">${escapeHtml(item.level)}</span>
              <span style="font-size:13.5px; color:var(--text-muted);">Câu <strong>${currentIdx + 1} / ${list.length}</strong></span>
              ${state.dictationDone.includes(item.id) ? '<span class="badge badge-jade">✓ Đã hoàn thành</span>' : ''}
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-secondary btn-sm" id="listen-prev">← Câu trước</button>
              <button class="btn btn-secondary btn-sm" id="listen-next">Câu tiếp →</button>
            </div>
          </div>

          <div class="audio-stage-box">
            <div style="font-size:13.5px; color:var(--text-secondary); margin-bottom:12px;">
              Nhấn để nghe câu tiếng Trung (có thể nghe lại nhiều lần ở tốc độ chậm):
            </div>
            <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
              <button class="btn btn-primary" id="listen-play-norm">🔊 Nghe tốc độ chuẩn (0.95x)</button>
              <button class="btn btn-secondary" id="listen-play-slow">🐢 Nghe chậm rõ từng chữ (0.68x)</button>
              <button class="btn btn-secondary" id="listen-play-fast">⚡ Nghe nhanh bản xứ (1.18x)</button>
            </div>
          </div>

          <div id="listen-interactive-area" style="margin-top:20px;"></div>

          ${feedback ? `
            <div class="grammar-mistake" style="margin-top:16px; background:${feedback.ok ? 'var(--jade-soft)' : 'var(--accent-soft)'}; border-color:transparent;">
              <strong>${feedback.ok ? '🎉 ' : '💡 '}</strong>${escapeHtml(feedback.msg)}
            </div>
          ` : ''}

          ${hintLevel > 0 ? `
            <div style="margin-top:16px; padding:14px 16px; border-radius:12px; background:var(--bg); border:1px solid var(--border);">
              <div style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:6px;">
                ${hintLevel >= 3 ? 'Đáp án đầy đủ' : `Gợi ý mức ${hintLevel}`}
              </div>
              <div style="font-size:14px; color:var(--text-secondary);"><strong>Nghĩa tiếng Việt:</strong> ${escapeHtml(item.vi)}</div>
              ${hintLevel >= 2 ? `<div style="font-size:14.5px; color:var(--jade); font-weight:600; margin-top:4px;"><strong>Pinyin:</strong> ${escapeHtml(item.py)}</div>` : ''}
              ${hintLevel >= 3 ? `
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:6px;">
                  <div class="cn-serif" style="font-size:24px; font-weight:700; color:var(--accent);">${escapeHtml(item.cn)}</div>
                  <button class="btn btn-secondary btn-sm" id="listen-open-write">✍️ Tập viết câu này</button>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      ` : ''}
    `;

    // Bind filters & navigation
    container.querySelectorAll('[data-llv]').forEach(btn => {
      btn.addEventListener('click', () => {
        levelFilter = btn.dataset.llv;
        currentIdx = 0;
        const nextList = getFiltered();
        resetQuestionState(nextList[0]);
        render();
      });
    });

    container.querySelectorAll('[data-lmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.lmode;
        resetQuestionState(item);
        render();
      });
    });

    if (!item) return;

    document.getElementById('listen-prev').addEventListener('click', () => {
      currentIdx = (currentIdx - 1 + list.length) % list.length;
      resetQuestionState(list[currentIdx]);
      render();
    });

    document.getElementById('listen-next').addEventListener('click', () => {
      currentIdx = (currentIdx + 1) % list.length;
      resetQuestionState(list[currentIdx]);
      render();
    });

    document.getElementById('listen-play-norm').addEventListener('click', () => speakChinese(item.cn, 0.95));
    document.getElementById('listen-play-slow').addEventListener('click', () => speakChinese(item.cn, 0.68));
    document.getElementById('listen-play-fast').addEventListener('click', () => speakChinese(item.cn, 1.18));

    const openWrite = document.getElementById('listen-open-write');
    if (openWrite) {
      openWrite.addEventListener('click', () => {
        const firstCn = (item.cn.match(/[\u4e00-\u9fff]/) || ['永'])[0];
        window.HanYu.App.navigate('writing', { char: firstCn, word: item.cn });
      });
    }

    const area = document.getElementById('listen-interactive-area');

    if (mode === 'dictation') {
      area.innerHTML = `
        <label for="dictation-input" style="display:block; font-size:13.5px; font-weight:700; margin-bottom:8px;">
          Gõ lại câu bạn nghe được (bằng chữ Hán hoặc Pinyin không dấu):
        </label>
        <input
          id="dictation-input"
          type="text"
          value="${escapeHtml(userInput)}"
          placeholder="Ví dụ: 我每天早上喝一杯热茶  hoặc  wo meitian zaoshang..."
          style="width:100%; height:48px; padding:0 16px; border-radius:12px; border:1.5px solid var(--border); background:var(--bg); font-size:16px; outline:none;"
        />
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
          <button class="btn btn-primary" id="btn-check-dictation">✓ Kiểm tra đáp án</button>
          <button class="btn btn-secondary" id="btn-hint-next">
            💡 ${hintLevel === 0 ? 'Gợi ý 1: Xem nghĩa Việt' : hintLevel === 1 ? 'Gợi ý 2: Xem Pinyin' : 'Hiện đáp án đầy đủ'}
          </button>
          <button class="btn btn-secondary" id="btn-clear-dictation">↻ Nhập lại</button>
        </div>
      `;

      const inp = document.getElementById('dictation-input');
      inp.addEventListener('input', (e) => { userInput = e.target.value; });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkDictation(item); });

      document.getElementById('btn-check-dictation').addEventListener('click', () => checkDictation(item));
      document.getElementById('btn-hint-next').addEventListener('click', () => {
        hintLevel = Math.min(3, hintLevel + 1);
        render();
      });
      document.getElementById('btn-clear-dictation').addEventListener('click', () => {
        userInput = '';
        feedback = null;
        render();
      });
    } else if (mode === 'builder') {
      const usedSet = new Set(selectedTokens.map(t => t.idx));
      area.innerHTML = `
        <div style="font-size:13.5px; font-weight:700; margin-bottom:8px;">Câu bạn đang ghép (nhấn vào từ đã chọn để gỡ bỏ):</div>
        <div class="token-dropzone" id="token-dropzone">
          ${selectedTokens.length ? selectedTokens.map((t, pos) => `
            <button class="token-chip selected" data-rm="${pos}">${escapeHtml(t.text)}</button>
          `).join('') : '<span style="color:var(--text-muted); font-size:13.5px;">Nhấn vào các mảnh chữ Hán bên dưới theo đúng thứ tự bạn nghe thấy...</span>'}
        </div>

        <div style="font-size:13px; color:var(--text-muted); margin:14px 0 8px;">Kho cụm từ xáo trộn:</div>
        <div style="display:flex; gap:9px; flex-wrap:wrap;">
          ${shuffledTokens.map((t, sPos) => `
            <button class="token-chip" data-pick-tok="${sPos}" ${usedSet.has(t.idx) ? 'disabled' : ''}>
              ${escapeHtml(t.text)}
            </button>
          `).join('')}
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <button class="btn btn-primary" id="btn-check-builder">✓ Kiểm tra câu đã ghép</button>
          <button class="btn btn-secondary" id="btn-reset-builder">↻ Xếp lại từ đầu</button>
          <button class="btn btn-secondary" id="btn-builder-hint">💡 Gợi ý</button>
        </div>
      `;

      area.querySelectorAll('[data-pick-tok]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tok = shuffledTokens[Number(btn.dataset.pickTok)];
          selectedTokens.push(tok);
          feedback = null;
          render();
        });
      });

      area.querySelectorAll('[data-rm]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedTokens.splice(Number(btn.dataset.rm), 1);
          feedback = null;
          render();
        });
      });

      document.getElementById('btn-check-builder').addEventListener('click', () => checkBuilder(item));
      document.getElementById('btn-reset-builder').addEventListener('click', () => {
        selectedTokens = [];
        feedback = null;
        render();
      });
      document.getElementById('btn-builder-hint').addEventListener('click', () => {
        hintLevel = Math.min(3, hintLevel + 1);
        render();
      });
    } else if (mode === 'choice') {
      const answered = chosenOption !== null;
      area.innerHTML = `
        <div style="font-size:13.5px; font-weight:700; margin-bottom:10px;">Chọn câu chữ Hán khớp với nội dung bạn vừa nghe:</div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${choiceOptions.map((opt, idx) => {
            let cls = 'quiz-option';
            if (answered) {
              if (opt === item.cn) cls += ' correct';
              else if (idx === chosenOption) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-cidx="${idx}" ${answered ? 'disabled' : ''}>
                <strong>${String.fromCharCode(65 + idx)}.</strong> <span class="cn-sans" style="font-size:16.5px;">${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;

      area.querySelectorAll('[data-cidx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.cidx);
          chosenOption = idx;
          hintLevel = 3;
          if (choiceOptions[idx] === item.cn) {
            feedback = { ok: true, msg: 'Chính xác! Tai nghe của bạn rất nhạy.' };
            if (!state.dictationDone.includes(item.id)) {
              toggleListItem('dictationDone', item.id, 15, `Nghe hiểu chính xác câu ${item.level}`);
            } else {
              addXP(5);
            }
          } else {
            feedback = { ok: false, msg: 'Chưa đúng rồi. Hãy xem đáp án đầy đủ bên dưới và nghe lại nhé!' };
          }
          render();
        });
      });
    }
  }

  resetQuestionState(getFiltered()[0]);
  render();
};
