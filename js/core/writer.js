window.HanYu = window.HanYu || {};

(function () {
  // Unified Hanzi Writer + Offline Calligraphy Brush Engine
  function createStudio(config) {
    const {
      targetEl,
      canvasEl,
      ghostEl,
      statusEl,
      size = 300
    } = config;

    let writer = null;
    let currentChar = '永';
    let mode = 'animate'; // 'animate' | 'quiz' | 'brush'
    let speed = 1;
    let isDrawing = false;
    let brushColor = '#1F1B18';
    let brushWidth = 10;
    let strokesHistory = [];
    let currentStrokePts = [];

    const ctx = canvasEl ? canvasEl.getContext('2d') : null;
    if (canvasEl) {
      canvasEl.width = size;
      canvasEl.height = size;
    }

    function setStatus(text) {
      if (statusEl) statusEl.textContent = text;
    }

    function clearBrush() {
      strokesHistory = [];
      if (ctx) ctx.clearRect(0, 0, size, size);
    }

    function redrawBrush() {
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);
      for (const s of strokesHistory) {
        if (!s.pts.length) continue;
        ctx.beginPath();
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        for (let i = 1; i < s.pts.length; i++) {
          ctx.lineTo(s.pts[i].x, s.pts[i].y);
        }
        ctx.stroke();
      }
    }

    function undoBrush() {
      strokesHistory.pop();
      redrawBrush();
    }

    function getCanvasPoint(e) {
      const rect = canvasEl.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * size,
        y: ((clientY - rect.top) / rect.height) * size
      };
    }

    if (canvasEl && ctx) {
      const onStart = (e) => {
        if (mode !== 'brush') return;
        e.preventDefault();
        isDrawing = true;
        const pt = getCanvasPoint(e);
        currentStrokePts = [pt];
        strokesHistory.push({ color: brushColor, width: brushWidth, pts: currentStrokePts });
        ctx.beginPath();
        ctx.fillStyle = brushColor;
        ctx.arc(pt.x, pt.y, brushWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      };

      const onMove = (e) => {
        if (!isDrawing || mode !== 'brush') return;
        e.preventDefault();
        const pt = getCanvasPoint(e);
        const prev = currentStrokePts[currentStrokePts.length - 1];
        currentStrokePts.push(pt);
        ctx.beginPath();
        ctx.strokeStyle = brushColor;
        ctx.lineWidth = brushWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      };

      const onEnd = () => {
        isDrawing = false;
      };

      canvasEl.addEventListener('mousedown', onStart);
      canvasEl.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);
      canvasEl.addEventListener('touchstart', onStart, { passive: false });
      canvasEl.addEventListener('touchmove', onMove, { passive: false });
      canvasEl.addEventListener('touchend', onEnd);
    }

    function loadCharacter(char, nextMode) {
      const clean = (char || '永').trim().charAt(0);
      if (!clean) return;
      currentChar = clean;
      if (nextMode) mode = nextMode;

      if (ghostEl) {
        ghostEl.textContent = currentChar;
        ghostEl.style.display = mode === 'brush' ? 'grid' : 'none';
      }

      if (canvasEl) {
        canvasEl.style.pointerEvents = mode === 'brush' ? 'auto' : 'none';
        canvasEl.style.display = mode === 'brush' ? 'block' : 'none';
      }

      if (targetEl) {
        targetEl.innerHTML = '';
        targetEl.style.display = mode === 'brush' ? 'none' : 'block';
      }

      if (mode === 'brush') {
        clearBrush();
        setStatus(`Chế độ Bút thư pháp tự do: Tập đồ theo chữ mẫu "${currentChar}".`);
        return;
      }

      if (typeof window.HanziWriter === 'undefined') {
        if (ghostEl) ghostEl.style.display = 'grid';
        setStatus(`Chưa tải được thư viện nét trực tuyến. Hãy chuyển sang "Tập viết tự do" để luyện viết chữ "${currentChar}".`);
        return;
      }

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      setStatus(`Đang tải dữ liệu thứ tự nét cho chữ "${currentChar}"...`);

      try {
        writer = window.HanziWriter.create(targetEl, currentChar, {
          width: size,
          height: size,
          padding: 18,
          showOutline: true,
          showCharacter: mode === 'animate',
          strokeAnimationSpeed: speed,
          delayBetweenStrokes: Math.round(320 / speed),
          strokeColor: isDark ? '#F4EFE6' : '#1F1B18',
          radicalColor: '#C83E37',
          outlineColor: isDark ? '#443D36' : '#DDD4C6',
          drawingColor: '#2E6F5E',
          drawingWidth: 18,
          showHintAfterMisses: 2,
          highlightOnComplete: true,
          onLoadCharDataSuccess: (data) => {
            const count = data && data.strokes ? data.strokes.length : '?';
            if (mode === 'animate') {
              setStatus(`Chữ "${currentChar}" gồm ${count} nét. Nhấn "Chạy mô phỏng" để xem từng nét (bộ thủ tô màu đỏ chu sa).`);
              writer.animateCharacter();
            } else if (mode === 'quiz') {
              setStatus(`Chế độ Luyện nét (${count} nét): Kéo chuột/ngón tay viết đúng thứ tự nét!`);
              startQuiz(count);
            }
          },
          onLoadCharDataError: () => {
            if (ghostEl) ghostEl.style.display = 'grid';
            setStatus(`Không có dữ liệu nét trực tuyến cho "${currentChar}". Bạn vẫn có thể luyện bằng chế độ Bút tự do.`);
          }
        });
      } catch {
        if (ghostEl) ghostEl.style.display = 'grid';
        setStatus(`Đang hiển thị mẫu chữ "${currentChar}".`);
      }
    }

    function startQuiz(totalStrokes) {
      if (!writer) return;
      writer.quiz({
        onMistake: (strokeData) => {
          setStatus(`Chưa đúng nét số ${strokeData.strokeNum + 1}. Hãy thử lại đúng hướng bút thuận!`);
        },
        onCorrectStroke: (strokeData) => {
          setStatus(`Chính xác! Đã xong nét ${strokeData.strokeNum + 1}/${totalStrokes} (${strokeData.strokesRemaining} nét còn lại).`);
        },
        onComplete: (summaryData) => {
          setStatus(`Xuất sắc! Hoàn thành chữ "${currentChar}" (lỗi: ${summaryData.totalMistakes}).`);
          window.HanYu.Core.addXP(15, `Hoàn thành luyện viết chữ ${currentChar}`);
        }
      });
    }

    function animate() {
      if (mode === 'brush') {
        loadCharacter(currentChar, 'animate');
        return;
      }
      if (writer) {
        writer.animateCharacter();
      }
    }

    function loopAnimate() {
      if (mode === 'brush') {
        loadCharacter(currentChar, 'animate');
        return;
      }
      if (writer) {
        writer.loopCharacterAnimation();
      }
    }

    function setSpeed(nextSpeed) {
      speed = nextSpeed;
      if (mode !== 'brush') loadCharacter(currentChar, mode);
    }

    function setBrushOptions({ color, width }) {
      if (color) brushColor = color;
      if (width) brushWidth = width;
    }

    return {
      loadCharacter,
      animate,
      loopAnimate,
      setSpeed,
      clearBrush,
      undoBrush,
      setBrushOptions,
      getCurrentChar: () => currentChar,
      getMode: () => mode
    };
  }

  // Compact inline Hanzi animation widget for Dictionary Drawer
  function renderMiniAnimatedChar(containerEl, char) {
    if (!containerEl || !char) return;
    containerEl.innerHTML = '';
    const ch = char.charAt(0);
    if (typeof window.HanziWriter === 'undefined') {
      containerEl.innerHTML = `<span class="cn-serif" style="font-size:66px;font-weight:700;">${ch}</span>`;
      return;
    }
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    try {
      const w = window.HanziWriter.create(containerEl, ch, {
        width: 112,
        height: 112,
        padding: 8,
        showOutline: true,
        strokeColor: isDark ? '#F4EFE6' : '#1F1B18',
        radicalColor: '#C83E37',
        outlineColor: isDark ? '#443D36' : '#DDD4C6',
        strokeAnimationSpeed: 1.15,
        delayBetweenStrokes: 200,
        onLoadCharDataError: () => {
          containerEl.innerHTML = `<span class="cn-serif" style="font-size:66px;font-weight:700;">${ch}</span>`;
        }
      });
      w.animateCharacter();
      containerEl.onclick = () => w.animateCharacter();
      containerEl.style.cursor = 'pointer';
      containerEl.title = 'Nhấn để xem lại nét viết';
    } catch {
      containerEl.innerHTML = `<span class="cn-serif" style="font-size:66px;font-weight:700;">${ch}</span>`;
    }
  }

  window.HanYu.Writer = {
    createStudio,
    renderMiniAnimatedChar
  };
})();
