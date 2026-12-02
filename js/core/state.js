window.HanYu = window.HanYu || {};

(function () {
  const STORAGE_KEY = 'hanyu_academy_state_v1';

  const defaultState = {
    theme: 'light',
    speechRate: 0.95,
    xp: 40,
    masteredWords: [],
    savedWords: ['你好', '学习', '一举两得'],
    masteredGrammar: [],
    completedQuizzes: [],
    customWords: [],
    examHistory: [],
    dictationDone: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
    updateSidebarProgress();
  }

  function addXP(points, reason) {
    state.xp = (state.xp || 0) + points;
    saveState();
    if (reason) showToast(`+${points} XP · ${reason}`);
  }

  function toggleListItem(listKey, id, xpPoints, addedLabel) {
    const arr = state[listKey] || [];
    const idx = arr.indexOf(id);
    let added = false;
    if (idx === -1) {
      arr.push(id);
      added = true;
      if (xpPoints) addXP(xpPoints, addedLabel);
    } else {
      arr.splice(idx, 1);
    }
    state[listKey] = arr;
    saveState();
    return added;
  }

  function updateSidebarProgress() {
    const xpEl = document.getElementById('sidebar-xp');
    const fillEl = document.getElementById('sidebar-progress-fill');
    const miniEl = document.getElementById('sidebar-stats-mini');
    if (xpEl) xpEl.textContent = `${state.xp} XP`;
    if (fillEl) {
      const pct = Math.min(100, Math.max(6, Math.round((state.xp / 1000) * 100)));
      fillEl.style.width = `${pct}%`;
    }
    if (miniEl) {
      miniEl.textContent = `${state.masteredWords.length} từ đã thuộc · ${state.masteredGrammar.length} ngữ pháp`;
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // Web Speech API for authentic Mandarin Chinese (zh-CN) pronunciation
  let zhVoice = null;
  function pickChineseVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    zhVoice =
      voices.find(v => /zh[-_]CN/i.test(v.lang) && /Microsoft|Google|Ting/i.test(v.name)) ||
      voices.find(v => /zh[-_]CN/i.test(v.lang)) ||
      voices.find(v => /^zh/i.test(v.lang)) ||
      null;
    return zhVoice;
  }

  if ('speechSynthesis' in window) {
    pickChineseVoice();
    window.speechSynthesis.onvoiceschanged = pickChineseVoice;
  }

  function speakChinese(text, customRate) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'zh-CN';
      utter.rate = customRate || state.speechRate || 0.95;
      const v = zhVoice || pickChineseVoice();
      if (v) utter.voice = v;
      window.speechSynthesis.speak(utter);
    } catch {
      showToast('Không thể phát âm lúc này.');
    }
  }

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAllDictionaryWords() {
    const base = window.HanYu.DICTIONARY_DATA || [];
    const custom = Array.isArray(state.customWords) ? state.customWords : [];
    const seen = new Set();
    const merged = [];
    // Custom words first so newly imported/added words are immediately visible
    for (const item of [...custom, ...base]) {
      if (item && item.cn && !seen.has(item.cn)) {
        seen.add(item.cn);
        merged.push(item);
      }
    }
    return merged;
  }

  function addCustomWords(newItems) {
    if (!Array.isArray(state.customWords)) state.customWords = [];
    const existingSet = new Set(getAllDictionaryWords().map(w => w.cn));
    let addedCount = 0;
    for (const raw of newItems) {
      const cn = String(raw.cn || '').trim();
      if (!cn || existingSet.has(cn)) continue;
      existingSet.add(cn);
      const py = String(raw.py || '').trim();
      state.customWords.unshift({
        cn,
        py: py || '—',
        pyPlain: normalizeText(raw.pyPlain || py).replace(/\s+/g, ''),
        hv: String(raw.hv || '—').trim(),
        pos: String(raw.pos || 'Tùy chỉnh').trim(),
        level: String(raw.level || 'Tùy chỉnh').trim(),
        radical: String(raw.radical || cn.charAt(0)).trim(),
        strokes: Number(raw.strokes) || cn.length * 6,
        vi: String(raw.vi || 'Chưa có mô tả nghĩa.').trim(),
        ex: Array.isArray(raw.ex) ? raw.ex : [],
        collocations: Array.isArray(raw.collocations) ? raw.collocations : [],
        isCustom: true
      });
      addedCount++;
    }
    if (addedCount > 0) {
      addXP(Math.min(50, addedCount * 5), `Đã nhập ${addedCount} từ vựng mới`);
    } else {
      saveState();
    }
    return addedCount;
  }

  function deleteCustomWord(cn) {
    state.customWords = (state.customWords || []).filter(w => w.cn !== cn);
    saveState();
  }

  function recordExamResult(result) {
    if (!Array.isArray(state.examHistory)) state.examHistory = [];
    state.examHistory.unshift(result);
    if (state.examHistory.length > 20) state.examHistory = state.examHistory.slice(0, 20);
    addXP(result.passed ? 40 : 15, `Hoàn thành ${result.title} (${result.score}/100)`);
  }

  window.HanYu.Core = {
    state,
    saveState,
    addXP,
    toggleListItem,
    updateSidebarProgress,
    showToast,
    speakChinese,
    normalizeText,
    escapeHtml,
    getAllDictionaryWords,
    addCustomWords,
    deleteCustomWord,
    recordExamResult
  };
})();
