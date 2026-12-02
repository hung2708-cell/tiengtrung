window.HanYu = window.HanYu || {};
window.HanYu.Views = window.HanYu.Views || {};

window.HanYu.Views.exam = function (container) {
  const exams = window.HanYu.PRACTICE_DATA.mockExams;
  const { state, speakChinese, recordExamResult, escapeHtml } = window.HanYu.Core;

  let phase = 'lobby'; // 'lobby' | 'taking' | 'result'
  let activeExam = null;
  let qIndex = 0;
  let answers = {};
  let remainingSec = 0;
  let timerId = null;
  let lastResult = null;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  // Register cleanup hook so navigating away cleanly stops countdown timer
  window.HanYu.AppCleanup = stopTimer;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startExam(examId) {
    activeExam = exams.find(e => e.id === examId) || exams[0];
    phase = 'taking';
    qIndex = 0;
    answers = {};
    remainingSec = activeExam.durationSec;
    stopTimer();

    timerId = setInterval(() => {
      remainingSec--;
      const timerEl = document.getElementById('exam-timer-val');
      if (timerEl) {
        timerEl.textContent = `⏱️ ${formatTime(Math.max(0, remainingSec))}`;
        timerEl.classList.toggle('danger', remainingSec <= 60);
      }
      if (remainingSec <= 0) {
        submitExam(true);
      }
    }, 1000);

    render();
  }

  function submitExam(autoTimeout) {
    stopTimer();
    const total = activeExam.questions.length;
    let correct = 0;
    const sectionStats = {};

    activeExam.questions.forEach((q, idx) => {
      if (!sectionStats[q.section]) sectionStats[q.section] = { total: 0, correct: 0 };
      sectionStats[q.section].total++;
      if (answers[idx] === q.answer) {
        correct++;
        sectionStats[q.section].correct++;
      }
    });

    const score = Math.round((correct / total) * 100);
    const passed = score >= activeExam.passScore;
    const usedSec = activeExam.durationSec - Math.max(0, remainingSec);

    lastResult = {
      examId: activeExam.id,
      title: activeExam.title,
      badge: activeExam.badge,
      score,
      correct,
      total,
      passed,
      usedSec,
      autoTimeout: !!autoTimeout,
      sectionStats,
      date: new Date().toLocaleString('vi-VN')
    };

    recordExamResult({
      title: activeExam.title,
      badge: activeExam.badge,
      score,
      correct,
      total,
      passed,
      usedSec,
      date: lastResult.date
    });

    phase = 'result';
    render();
  }

  function render() {
    if (phase === 'lobby') {
      const history = state.examHistory || [];
      container.innerHTML = `
        <div class="page-header">
          <div>
            <div class="page-eyebrow">Đánh giá năng lực chuẩn HSK</div>
            <h1 class="page-title">Phòng Thi Thử HSK Có Bấm Giờ</h1>
            <p class="page-desc">Luyện tâm lý phòng thi thực tế với đồng hồ đếm ngược, tích hợp đủ kỹ năng Nghe hiểu – Ngữ pháp – Đọc hiểu – Thành ngữ và chấm điểm ngay theo chuẩn Đạt ≥ 60/100.</p>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:28px;">
          ${exams.map(ex => `
            <div class="card card-hover" style="display:flex; flex-direction:column; gap:10px; border-top:4px solid var(--accent);">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge badge-red">${escapeHtml(ex.badge)}</span>
                <span class="badge badge-neutral">⏱️ ${Math.round(ex.durationSec / 60)} phút · ${ex.questions.length} câu</span>
              </div>
              <h2 style="margin:0; font-size:18px; font-weight:800;">${escapeHtml(ex.title)}</h2>
              <p style="margin:0; font-size:13.5px; color:var(--text-secondary); flex:1;">${escapeHtml(ex.desc)}</p>
              <div style="font-size:12.5px; color:var(--text-muted);">Chuẩn đạt: <strong>${ex.passScore}/100 điểm</strong></div>
              <button class="btn btn-primary start-exam-btn" data-exid="${ex.id}" style="width:100%; margin-top:4px;">
                ▶ Bắt đầu làm bài thi
              </button>
            </div>
          `).join('')}
        </div>

        <div class="card">
          <h3 style="margin:0 0 12px; font-size:17px; font-weight:800;">📊 Lịch sử điểm thi gần đây</h3>
          ${history.length ? `
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${history.map(h => `
                <div class="example-row" style="align-items:center;">
                  <div>
                    <div style="font-weight:700; font-size:14.5px;">${escapeHtml(h.title)}</div>
                    <div style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(h.date)} · Thời gian làm bài: ${formatTime(h.usedSec || 0)}</div>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-size:18px; font-weight:800; color:${h.passed ? 'var(--jade)' : 'var(--accent)'};">${h.score}/100</span>
                    <span class="badge ${h.passed ? 'badge-jade' : 'badge-red'}">${h.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div style="text-align:center; padding:24px; color:var(--text-muted); font-size:14px;">
              Bạn chưa hoàn thành bài thi thử nào. Hãy chọn một cấp độ ở trên để kiểm tra trình độ hiện tại nhé!
            </div>
          `}
        </div>
      `;

      container.querySelectorAll('.start-exam-btn').forEach(btn => {
        btn.addEventListener('click', () => startExam(btn.dataset.exid));
      });
    } else if (phase === 'taking') {
      const q = activeExam.questions[qIndex];
      const answeredCount = Object.keys(answers).length;
      const total = activeExam.questions.length;

      container.innerHTML = `
        <div class="exam-topbar card" style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-red">${escapeHtml(activeExam.badge)}</span>
            <strong style="margin-left:8px; font-size:16px;">${escapeHtml(activeExam.title)}</strong>
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <div class="exam-timer" id="exam-timer-val">⏱️ ${formatTime(remainingSec)}</div>
            <button class="btn btn-jade btn-sm" id="exam-submit-btn">Nộp bài (${answeredCount}/${total})</button>
            <button class="btn btn-secondary btn-sm" id="exam-exit-btn">Thoát</button>
          </div>
        </div>

        <div class="exam-layout">
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <span class="badge badge-indigo">Phần: ${escapeHtml(q.section)}</span>
              <span style="font-size:13px; color:var(--text-muted);">Câu <strong>${qIndex + 1} / ${total}</strong></span>
            </div>

            ${q.audio ? `
              <div class="audio-stage-box" style="margin-bottom:16px; padding:16px;">
                <div style="font-size:13px; color:var(--text-secondary); margin-bottom:10px;">🎧 Bấm nghe đoạn hội thoại / phát thanh cho câu hỏi này:</div>
                <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
                  <button class="btn btn-primary btn-sm" id="exam-audio-norm">🔊 Nghe chuẩn</button>
                  <button class="btn btn-secondary btn-sm" id="exam-audio-slow">🐢 Nghe chậm</button>
                </div>
              </div>
            ` : ''}

            <h2 style="margin:0 0 16px; font-size:18px; font-weight:800; line-height:1.45;">
              Câu ${qIndex + 1}: ${escapeHtml(q.q)}
            </h2>

            <div style="display:flex; flex-direction:column; gap:10px;">
              ${q.options.map((opt, oIdx) => {
                const isSelected = answers[qIndex] === oIdx;
                return `
                  <button class="quiz-option ${isSelected ? 'exam-selected' : ''}" data-eopt="${oIdx}">
                    <strong>${String.fromCharCode(65 + oIdx)}.</strong> <span class="cn-sans">${escapeHtml(opt)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div style="display:flex; justify-content:space-between; margin-top:22px; padding-top:16px; border-top:1px solid var(--border);">
              <button class="btn btn-secondary" id="exam-prev" ${qIndex === 0 ? 'disabled' : ''}>← Câu trước</button>
              ${qIndex < total - 1
                ? `<button class="btn btn-primary" id="exam-next">Câu tiếp theo →</button>`
                : `<button class="btn btn-jade" id="exam-finish-inline">✓ Hoàn thành & Nộp bài</button>`
              }
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 10px; font-size:14.5px; font-weight:800;">Bảng câu hỏi</h3>
            <div class="exam-palette">
              ${activeExam.questions.map((_, idx) => {
                const isCur = idx === qIndex;
                const isDone = answers[idx] !== undefined;
                return `
                  <button class="palette-btn ${isCur ? 'current' : ''} ${isDone ? 'answered' : ''}" data-jumpq="${idx}">
                    ${idx + 1}
                  </button>
                `;
              }).join('')}
            </div>
            <div style="margin-top:14px; font-size:12px; color:var(--text-muted); display:flex; flex-direction:column; gap:4px;">
              <span>• Đã chọn: <strong>${answeredCount}/${total}</strong> câu</span>
              <span>• Bạn có thể chuyển qua lại bất kỳ câu nào trước khi nộp bài.</span>
            </div>
          </div>
        </div>
      `;

      if (q.audio) {
        document.getElementById('exam-audio-norm').addEventListener('click', () => speakChinese(q.audio, 0.92));
        document.getElementById('exam-audio-slow').addEventListener('click', () => speakChinese(q.audio, 0.68));
      }

      container.querySelectorAll('[data-eopt]').forEach(btn => {
        btn.addEventListener('click', () => {
          answers[qIndex] = Number(btn.dataset.eopt);
          render();
        });
      });

      container.querySelectorAll('[data-jumpq]').forEach(btn => {
        btn.addEventListener('click', () => {
          qIndex = Number(btn.dataset.jumpq);
          render();
        });
      });

      document.getElementById('exam-prev').addEventListener('click', () => {
        if (qIndex > 0) { qIndex--; render(); }
      });

      const nextBtn = document.getElementById('exam-next');
      if (nextBtn) nextBtn.addEventListener('click', () => { qIndex++; render(); });

      const finishInline = document.getElementById('exam-finish-inline');
      if (finishInline) finishInline.addEventListener('click', () => submitExam(false));

      document.getElementById('exam-submit-btn').addEventListener('click', () => submitExam(false));
      document.getElementById('exam-exit-btn').addEventListener('click', () => {
        stopTimer();
        phase = 'lobby';
        render();
      });
    } else if (phase === 'result' && lastResult) {
      container.innerHTML = `
        <div class="card" style="text-align:center; padding:32px 24px; margin-bottom:22px; border-top:5px solid ${lastResult.passed ? 'var(--jade)' : 'var(--accent)'};">
          <div class="badge ${lastResult.passed ? 'badge-jade' : 'badge-red'}" style="font-size:13px; padding:5px 14px; margin-bottom:10px;">
            ${lastResult.passed ? '🏆 CHÚC MỪNG — ĐẠT CHUẨN HSK' : '📌 CHƯA ĐẠT — CẦN ÔN TẬP THÊM'}
          </div>
          <h1 style="margin:4px 0 8px; font-size:26px; font-weight:800;">${escapeHtml(lastResult.title)}</h1>
          <div style="font-size:56px; font-weight:900; color:${lastResult.passed ? 'var(--jade)' : 'var(--accent)'}; line-height:1.1; margin:10px 0;">
            ${lastResult.score}<span style="font-size:24px; color:var(--text-muted);">/100</span>
          </div>
          <div style="font-size:14.5px; color:var(--text-secondary); margin-bottom:18px;">
            Đúng <strong>${lastResult.correct}/${lastResult.total}</strong> câu · Thời gian hoàn thành: <strong>${formatTime(lastResult.usedSec)}</strong>
            ${lastResult.autoTimeout ? ' (Hết giờ tự động nộp bài)' : ''}
          </div>

          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-bottom:20px;">
            ${Object.entries(lastResult.sectionStats).map(([sec, st]) => `
              <span class="badge badge-neutral" style="padding:6px 12px; font-size:12.5px;">
                ${escapeHtml(sec)}: ${st.correct}/${st.total}
              </span>
            `).join('')}
          </div>

          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="result-retry">↻ Thi lại đề này</button>
            <button class="btn btn-secondary" id="result-lobby">← Về danh sách đề thi</button>
          </div>
        </div>

        <h2 style="font-size:20px; font-weight:800; margin:0 0 14px;">Chi tiết lời giải từng câu</h2>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${activeExam.questions.map((q, idx) => {
            const chosen = answers[idx];
            const ok = chosen === q.answer;
            return `
              <div class="card" style="border-left:4px solid ${ok ? 'var(--jade)' : 'var(--accent)'};">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                  <span class="badge badge-neutral">Câu ${idx + 1} · ${escapeHtml(q.section)}</span>
                  <span class="badge ${ok ? 'badge-jade' : 'badge-red'}">${ok ? '✓ Đúng' : '✕ Sai'}</span>
                </div>
                <div style="font-weight:700; font-size:15px; margin-bottom:8px;">${escapeHtml(q.q)}</div>
                ${q.audio ? `
                  <div style="font-size:13.5px; color:var(--jade); margin-bottom:8px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span>🎧 Transcript: <strong class="cn-sans">${escapeHtml(q.audio)}</strong></span>
                    <button class="audio-btn" data-speak="${escapeHtml(q.audio)}">🔊 Nghe lại</button>
                  </div>
                ` : ''}
                <div style="font-size:13.5px; color:var(--text-secondary);">
                  Bạn chọn: <strong>${chosen !== undefined ? escapeHtml(q.options[chosen]) : '(Bỏ trống)'}</strong> ·
                  Đáp án đúng: <strong style="color:var(--jade);">${escapeHtml(q.options[q.answer])}</strong>
                </div>
                <div class="grammar-mistake" style="margin-top:8px; margin-bottom:0; background:var(--bg); border-color:var(--border);">
                  <strong>Giải thích:</strong> ${escapeHtml(q.explain)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      document.getElementById('result-retry').addEventListener('click', () => startExam(activeExam.id));
      document.getElementById('result-lobby').addEventListener('click', () => { phase = 'lobby'; render(); });
      container.querySelectorAll('[data-speak]').forEach(btn => {
        btn.addEventListener('click', () => speakChinese(btn.dataset.speak));
      });
    }
  }

  render();
};
