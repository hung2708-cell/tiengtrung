window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.courses = function (container, params) {
  const courses = window.HanYu.COURSES_DATA;
  const { state, speakChinese, toggleListItem, addXP, escapeHtml } = window.HanYu.Core;

  let currentLevel = (params && params.level) || 'HSK 1';
  let activeSubTab = 'dialogue'; // 'dialogue' | 'flashcards' | 'quiz'
  let showPinyin = true;
  let showVi = true;
  let cardIdx = 0;
  let cardFlipped = false;
  let quizAnswers = {};

  function getCourse() {
    return courses.find(c => c.level === currentLevel) || courses[0];
  }

  function getAllVocab(course) {
    const out = [];
    course.lessons.forEach(l => l.vocab.forEach(v => out.push(v)));
    return out;
  }

  function render() {
    const course = getCourse();
    const vocabList = getAllVocab(course);
    if (cardIdx >= vocabList.length) cardIdx = 0;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <div class="page-eyebrow">Chương trình chuẩn HSK 1 → HSK 6</div>
          <h1 class="page-title">Khóa Học Tiếng Trung Theo Cấp Độ</h1>
          <p class="page-desc">Luyện nghe hội thoại thực tế, học từ vựng bằng thẻ Flashcard 3D tương tác và kiểm tra kiến thức ngay sau mỗi cấp độ.</p>
        </div>
      </div>

      <div class="filter-row">
        ${courses.map(c => `
          <button class="pill-filter ${c.level === currentLevel ? 'active' : ''}" data-level="${c.level}">
            ${c.level} · ${c.badge}
          </button>
        `).join('')}
      </div>

      <div class="card" style="margin-bottom:20px; border-left:5px solid ${course.color}; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
            <span class="badge" style="background:${course.color}20; color:${course.color};">${course.level} · ${course.badge}</span>
            <span class="badge badge-neutral">${course.targetWords}</span>
          </div>
          <p style="margin:6px 0 0; font-size:14px; color:var(--text-secondary);">${escapeHtml(course.tagline)}</p>
        </div>
        <button class="btn btn-secondary btn-sm" id="jump-level-grammar">📐 Xem Ngữ pháp ${course.level}</button>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${activeSubTab === 'dialogue' ? 'active' : ''}" data-subtab="dialogue">💬 Bài khóa & Hội thoại (${course.lessons.length})</button>
        <button class="tab-btn ${activeSubTab === 'flashcards' ? 'active' : ''}" data-subtab="flashcards">🃏 Flashcard Từ vựng (${vocabList.length})</button>
        <button class="tab-btn ${activeSubTab === 'quiz' ? 'active' : ''}" data-subtab="quiz">✅ Trắc nghiệm ${course.level} (${course.quiz.length} câu)</button>
      </div>

      <div id="course-body"></div>
    `;

    container.querySelectorAll('[data-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentLevel = btn.dataset.level;
        cardIdx = 0;
        cardFlipped = false;
        quizAnswers = {};
        render();
      });
    });

    container.querySelectorAll('[data-subtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSubTab = btn.dataset.subtab;
        cardFlipped = false;
        render();
      });
    });

    document.getElementById('jump-level-grammar').addEventListener('click', () => {
      window.HanYu.App.navigate('grammar', { level: currentLevel });
    });

    const body = document.getElementById('course-body');

    if (activeSubTab === 'dialogue') {
      body.innerHTML = `
        <div class="filter-row">
          <button class="btn btn-secondary btn-sm" id="toggle-py">${showPinyin ? '👁️ Đang hiện Pinyin' : '🙈 Đang ẩn Pinyin'}</button>
          <button class="btn btn-secondary btn-sm" id="toggle-vi">${showVi ? '👁️ Đang hiện Dịch Việt' : '🙈 Đang ẩn Dịch Việt'}</button>
        </div>

        ${course.lessons.map((lesson, lIdx) => `
          <div class="card" style="margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
              <div>
                <h2 style="margin:0; font-size:19px; font-weight:800;">${escapeHtml(lesson.title)}</h2>
                <div style="font-size:13.5px; color:var(--text-secondary); margin-top:4px;">Mục tiêu: ${escapeHtml(lesson.goal)}</div>
              </div>
              <button class="btn btn-primary btn-sm play-dialogue-btn" data-lidx="${lIdx}">🔊 Nghe toàn bộ hội thoại</button>
            </div>

            <div class="example-list">
              ${lesson.dialogue.map(line => `
                <div class="example-row">
                  <div style="flex:1;">
                    <div style="font-size:11.5px; font-weight:700; color:var(--accent); margin-bottom:2px;">${escapeHtml(line.spk)}</div>
                    <div class="example-cn">${escapeHtml(line.cn)}</div>
                    ${showPinyin ? `<div class="example-py">${escapeHtml(line.py)}</div>` : ''}
                    ${showVi ? `<div class="example-vi">${escapeHtml(line.vi)}</div>` : ''}
                  </div>
                  <button class="audio-btn" data-speak="${escapeHtml(line.cn)}">🔊</button>
                </div>
              `).join('')}
            </div>

            <h3 style="margin:18px 0 10px; font-size:15px; font-weight:800;">Từ mới trọng tâm trong bài</h3>
            <div class="grid-3">
              ${lesson.vocab.map(v => {
                const isMastered = state.masteredWords.includes(v.cn);
                return `
                  <div class="card" style="padding:12px 14px; background:var(--bg);">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <span class="cn-serif" style="font-size:24px; font-weight:700;">${escapeHtml(v.cn)}</span>
                      <div style="display:flex; gap:6px;">
                        <button class="audio-btn" data-speak="${escapeHtml(v.cn)}" title="Nghe">🔊</button>
                        <button class="audio-btn write-jump-btn" data-word="${escapeHtml(v.cn)}" title="Luyện viết">✍️</button>
                      </div>
                    </div>
                    <div style="font-size:13.5px; font-weight:600; color:var(--jade); margin-top:2px;">${escapeHtml(v.py)} <span style="color:var(--text-muted); font-weight:400;">(${escapeHtml(v.hv)})</span></div>
                    <div style="font-size:13.5px; margin:4px 0 8px;">${escapeHtml(v.vi)}</div>
                    <button class="btn btn-sm ${isMastered ? 'btn-jade' : 'btn-secondary'} master-word-btn" data-word="${escapeHtml(v.cn)}" style="width:100%;">
                      ${isMastered ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc'}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      `;

      document.getElementById('toggle-py').addEventListener('click', () => { showPinyin = !showPinyin; render(); });
      document.getElementById('toggle-vi').addEventListener('click', () => { showVi = !showVi; render(); });

      body.querySelectorAll('.play-dialogue-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const lesson = course.lessons[Number(btn.dataset.lidx)];
          const fullText = lesson.dialogue.map(d => d.cn).join('。');
          speakChinese(fullText, 0.88);
        });
      });

      body.querySelectorAll('.write-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          window.HanYu.App.navigate('writing', { char: btn.dataset.word.charAt(0), word: btn.dataset.word });
        });
      });

      body.querySelectorAll('.master-word-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          toggleListItem('masteredWords', btn.dataset.word, 10, `Thuộc từ "${btn.dataset.word}"`);
          render();
        });
      });
    } else if (activeSubTab === 'flashcards') {
      const card = vocabList[cardIdx];
      const isMastered = state.masteredWords.includes(card.cn);

      body.innerHTML = `
        <div style="text-align:center; margin-bottom:14px; font-size:13.5px; color:var(--text-muted);">
          Thẻ <strong>${cardIdx + 1} / ${vocabList.length}</strong> · Nhấn vào thẻ để lật xem Pinyin, Hán-Việt & Nghĩa tiếng Việt
        </div>

        <div class="flashcard-scene">
          <div id="fc-el" class="flashcard ${cardFlipped ? 'flipped' : ''}">
            <div class="flashcard-face flashcard-front">
              <span class="badge badge-red" style="margin-bottom:14px;">${course.level}</span>
              <div class="flashcard-hanzi">${escapeHtml(card.cn)}</div>
              <div style="margin-top:16px; display:flex; gap:10px;">
                <button class="audio-btn" id="fc-speak" style="padding:7px 14px;">🔊 Nghe phát âm</button>
              </div>
              <div style="margin-top:18px; font-size:12px; color:var(--text-muted);">Nhấn để lật mặt sau ↻</div>
            </div>

            <div class="flashcard-face flashcard-back">
              <div class="cn-serif" style="font-size:38px; font-weight:700; color:var(--accent);">${escapeHtml(card.cn)}</div>
              <div style="font-size:22px; font-weight:800; color:var(--jade); margin-top:4px;">${escapeHtml(card.py)}</div>
              <div style="font-size:13.5px; color:var(--text-muted); margin-top:2px;">Âm Hán-Việt: <strong>${escapeHtml(card.hv)}</strong></div>
              <div style="font-size:19px; font-weight:700; margin-top:14px;">${escapeHtml(card.vi)}</div>
              <div style="margin-top:18px; display:flex; gap:8px;">
                <button class="btn btn-secondary btn-sm" id="fc-write">✍️ Luyện viết chữ này</button>
              </div>
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:22px;">
          <button class="btn btn-secondary" id="fc-prev">← Thẻ trước</button>
          <button class="btn ${isMastered ? 'btn-jade' : 'btn-primary'}" id="fc-master">
            ${isMastered ? '✓ Đã thuộc từ này' : '✓ Đánh dấu đã thuộc (+10 XP)'}
          </button>
          <button class="btn btn-secondary" id="fc-next">Thẻ tiếp →</button>
        </div>
      `;

      document.getElementById('fc-el').addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        cardFlipped = !cardFlipped;
        document.getElementById('fc-el').classList.toggle('flipped', cardFlipped);
      });

      document.getElementById('fc-speak').addEventListener('click', (e) => {
        e.stopPropagation();
        speakChinese(card.cn);
      });

      document.getElementById('fc-write').addEventListener('click', (e) => {
        e.stopPropagation();
        window.HanYu.App.navigate('writing', { char: card.cn.charAt(0), word: card.cn });
      });

      document.getElementById('fc-prev').addEventListener('click', () => {
        cardIdx = (cardIdx - 1 + vocabList.length) % vocabList.length;
        cardFlipped = false;
        render();
      });

      document.getElementById('fc-next').addEventListener('click', () => {
        cardIdx = (cardIdx + 1) % vocabList.length;
        cardFlipped = false;
        render();
      });

      document.getElementById('fc-master').addEventListener('click', () => {
        toggleListItem('masteredWords', card.cn, 10, `Thuộc từ "${card.cn}"`);
        render();
      });
    } else if (activeSubTab === 'quiz') {
      const answeredCount = Object.keys(quizAnswers).length;
      const correctCount = course.quiz.reduce((acc, q, i) => acc + (quizAnswers[i] === q.answer ? 1 : 0), 0);

      body.innerHTML = `
        <div class="card" style="margin-bottom:18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <strong>Bài kiểm tra nhanh ${course.level}</strong>
            <div style="font-size:13px; color:var(--text-secondary);">Đã trả lời: ${answeredCount}/${course.quiz.length} · Chính xác: <strong style="color:var(--jade);">${correctCount}</strong></div>
          </div>
          <button class="btn btn-secondary btn-sm" id="quiz-reset">↻ Làm lại bài thi</button>
        </div>

        <div style="display:flex; flex-direction:column; gap:16px;">
          ${course.quiz.map((item, qIdx) => {
            const chosen = quizAnswers[qIdx];
            const isAnswered = chosen !== undefined;
            return `
              <div class="card">
                <div style="font-weight:700; font-size:15.5px; margin-bottom:12px;">Câu ${qIdx + 1}: ${escapeHtml(item.q)}</div>
                <div class="grid-2" style="gap:10px;">
                  ${item.options.map((opt, oIdx) => {
                    let cls = 'quiz-option';
                    if (isAnswered) {
                      if (oIdx === item.answer) cls += ' correct';
                      else if (oIdx === chosen) cls += ' wrong';
                    }
                    return `
                      <button class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${isAnswered ? 'disabled' : ''}>
                        <strong>${String.fromCharCode(65 + oIdx)}.</strong> <span class="cn-sans">${escapeHtml(opt)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${isAnswered ? `
                  <div class="grammar-mistake" style="margin-top:12px; margin-bottom:0; background:${chosen === item.answer ? 'var(--jade-soft)' : 'var(--accent-soft)'}; border-color:transparent;">
                    <strong>${chosen === item.answer ? '✅ Chính xác!' : '❌ Chưa chính xác.'}</strong> ${escapeHtml(item.explain)}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;

      document.getElementById('quiz-reset').addEventListener('click', () => {
        quizAnswers = {};
        render();
      });

      body.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const qIdx = Number(btn.dataset.q);
          const oIdx = Number(btn.dataset.o);
          quizAnswers[qIdx] = oIdx;
          if (oIdx === course.quiz[qIdx].answer) {
            addXP(15, `Trả lời đúng câu hỏi ${course.level}`);
          }
          render();
        });
      });
    }

    body.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakChinese(btn.dataset.speak));
    });
  }

  render();
};
