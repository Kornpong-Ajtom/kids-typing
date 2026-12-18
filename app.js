// Kids Typing & English Vocabulary App Logic

(function () {
  const STORAGE_KEY = 'kids_typing_vocab_v1';

  const QWERTY_ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  const LEVEL_LABELS = {
    1: '⭐ ง่าย (3–4 ตัว)',
    2: '⭐⭐ ปานกลาง',
    3: '⭐⭐⭐ ท้าทาย'
  };

  const PRAISE_PHRASES = [
    'เก่งมาก!',
    'เยี่ยมเลย!',
    'สุดยอด!',
    'เก่งที่สุด!'
  ];

  const STEP_PRAISES = [
    (ch) => `🌟 เก่งมาก! ตัว ${ch} ถูกต้อง!`,
    (ch) => `👏 เยี่ยมเลย! เติม ${ch} ถูกแล้ว!`,
    (ch) => `💖 ใช่แล้ว! ตัว ${ch} เก่งจัง!`,
    (ch) => `✨ ถูกต้องนะ! ตัว ${ch}!`
  ];

  const SPOKEN_PRAISES = ['Great job!', 'Awesome!', 'Well done!', 'Super!'];

  const state = {
    category: 'fruits',
    mode: 'practice', // 'practice' | 'missing' | 'memory'
    wordIndex: 0,
    targetIndices: [],
    stepPos: 0,
    stars: 0,
    learnedWords: [],
    hintRevealed: false,
    isTransitioning: false,
    thaiImeDetected: false,
    settings: {
      muted: false,
      speakLetter: true,
      autoSpeak: true,
      speakThai: true,
      showPhonetic: true,
      levelFilter: 'all'
    }
  };

  // DOM Elements
  const el = {
    catBtn: document.getElementById('btn-category'),
    catIcon: document.getElementById('cat-icon'),
    catLabel: document.getElementById('cat-label'),
    modeButtons: document.querySelectorAll('#mode-switch .mode-opt'),
    vocabBookBtn: document.getElementById('btn-vocab-book'),
    starCount: document.getElementById('star-count'),
    starBadge: document.querySelector('.star-badge'),
    soundBtn: document.getElementById('btn-sound'),
    settingsBtn: document.getElementById('btn-settings'),

    wordCatPill: document.getElementById('word-cat-pill'),
    wordLevelPill: document.getElementById('word-level-pill'),
    wordProgressText: document.getElementById('word-progress-text'),
    wordProgressFill: document.getElementById('word-progress-fill'),
    hintBtn: document.getElementById('btn-hint'),
    skipBtn: document.getElementById('btn-skip'),

    heroSpeakBtn: document.getElementById('btn-hero-speak'),
    heroEmoji: document.getElementById('hero-emoji'),
    heroSwatch: document.getElementById('hero-swatch'),
    heroNumBadge: document.getElementById('hero-num-badge'),
    thaiMeaning: document.getElementById('thai-meaning'),
    phoneticHint: document.getElementById('phonetic-hint'),
    modeHelperText: document.getElementById('mode-helper-text'),
    praiseToast: document.getElementById('praise-toast'),
    celebrateBanner: document.getElementById('celebrate-banner'),
    letterTiles: document.getElementById('letter-tiles'),
    speakWordBtn: document.getElementById('btn-speak-word'),
    spellWordBtn: document.getElementById('btn-spell-word'),

    keyboardGrid: document.getElementById('keyboard-grid'),
    thaiImeBadge: document.getElementById('thai-ime-badge'),

    modalCategory: document.getElementById('modal-category'),
    categoryGrid: document.getElementById('category-grid'),
    modalVocab: document.getElementById('modal-vocab'),
    vocabBookGrid: document.getElementById('vocab-book-grid'),
    learnedCount: document.getElementById('learned-count'),
    modalSettings: document.getElementById('modal-settings'),

    optSpeakLetter: document.getElementById('opt-speak-letter'),
    optAutoSpeak: document.getElementById('opt-auto-speak'),
    optSpeakThai: document.getElementById('opt-speak-thai'),
    optShowPhonetic: document.getElementById('opt-show-phonetic'),
    optLevelFilter: document.getElementById('opt-level-filter'),
    btnResetProgress: document.getElementById('btn-reset-progress'),

    confettiCanvas: document.getElementById('confetti-canvas')
  };

  let transitionTimer = null;
  let praiseTimer = null;
  const keyElements = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.stars === 'number') state.stars = saved.stars;
      if (Array.isArray(saved.learnedWords)) state.learnedWords = saved.learnedWords;
      if (typeof saved.category === 'string') state.category = saved.category;
      if (saved.mode === 'challenge') {
        state.mode = 'memory';
      } else if (saved.mode === 'practice' || saved.mode === 'missing' || saved.mode === 'memory') {
        state.mode = saved.mode;
      }
      if (saved.settings && typeof saved.settings === 'object') {
        state.settings = { ...state.settings, ...saved.settings };
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stars: state.stars,
          learnedWords: state.learnedWords,
          category: state.category,
          mode: state.mode,
          settings: state.settings
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function getFilteredWords() {
    let list = window.VOCAB_LIST;
    if (state.category !== 'all') {
      list = list.filter((item) => item.category === state.category);
    }
    if (state.settings.levelFilter !== 'all') {
      const lvl = Number(state.settings.levelFilter);
      const filteredByLevel = list.filter((item) => item.level === lvl);
      if (filteredByLevel.length > 0) {
        list = filteredByLevel;
      }
    }
    return list;
  }

  function getCurrentWord() {
    const list = getFilteredWords();
    if (!list.length) return window.VOCAB_LIST[0];
    if (state.wordIndex >= list.length) state.wordIndex = 0;
    return list[state.wordIndex];
  }

  function getCategoryMeta(catId) {
    return window.VOCAB_CATEGORIES.find((c) => c.id === catId) || window.VOCAB_CATEGORIES[0];
  }

  function computeTargetIndices(word, mode) {
    const len = word.length;
    const all = Array.from({ length: len }, (_, i) => i);
    if (mode !== 'missing') return all;

    // Hide ~45% of letters in Missing Letters mode, keeping at least 1 clue letter visible
    const hideCount = Math.max(1, Math.min(len - 1, Math.round(len * 0.45)));
    const pool = [...all];
    // Shuffle pool with Fisher-Yates
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, hideCount).sort((a, b) => a - b);
  }

  function getActiveCharIndex() {
    if (state.stepPos >= state.targetIndices.length) return -1;
    return state.targetIndices[state.stepPos];
  }

  function buildKeyboard() {
    el.keyboardGrid.innerHTML = '';
    QWERTY_ROWS.forEach((row, rowIdx) => {
      const rowDiv = document.createElement('div');
      rowDiv.className = `kb-row kb-row-${rowIdx + 1}`;
      row.forEach((letter) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kb-key';
        btn.textContent = letter;
        btn.dataset.key = letter;
        btn.setAttribute('aria-label', `ปุ่ม ${letter}`);
        btn.addEventListener('click', () => handleLetterInput(letter));
        rowDiv.appendChild(btn);
        keyElements[letter] = btn;
      });
      el.keyboardGrid.appendChild(rowDiv);
    });
  }

  function updateHeaderUI() {
    const cat = getCategoryMeta(state.category);
    el.catIcon.textContent = cat.icon;
    el.catLabel.textContent = cat.name;

    el.modeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });

    el.starCount.textContent = String(state.stars);
    el.soundBtn.textContent = state.settings.muted ? '🔇' : '🔊';
    el.soundBtn.classList.toggle('muted', state.settings.muted);
    window.SoundEngine.setMuted(state.settings.muted);
  }

  function updateKeyboardHighlight() {
    const wordObj = getCurrentWord();
    const activeIdx = getActiveCharIndex();
    const targetLetter =
      !state.isTransitioning && activeIdx >= 0 && activeIdx < wordObj.word.length
        ? wordObj.word[activeIdx]
        : null;

    const showTarget =
      Boolean(targetLetter) && (state.mode === 'practice' || state.hintRevealed);

    Object.entries(keyElements).forEach(([letter, btn]) => {
      btn.classList.toggle('target', showTarget && letter === targetLetter);
    });
  }

  function hidePraiseToast() {
    clearTimeout(praiseTimer);
    el.praiseToast.classList.add('hidden');
  }

  function showStepPraise(letter) {
    clearTimeout(praiseTimer);
    const fn = STEP_PRAISES[Math.floor(Math.random() * STEP_PRAISES.length)];
    el.praiseToast.textContent = fn(letter);
    el.praiseToast.classList.remove('hidden');
    praiseTimer = setTimeout(() => {
      el.praiseToast.classList.add('hidden');
    }, 1150);
  }

  function renderWord({ speakOnLoad = false, recomputeTargets = true } = {}) {
    window.SoundEngine.stopSpelling();
    hidePraiseToast();

    const list = getFilteredWords();
    const item = getCurrentWord();
    const catMeta = getCategoryMeta(item.category);

    if (recomputeTargets) {
      state.targetIndices = computeTargetIndices(item.word, state.mode);
      state.stepPos = 0;
    }

    el.wordCatPill.textContent = `${catMeta.icon} ${catMeta.name}`;
    el.wordLevelPill.textContent = LEVEL_LABELS[item.level] || '⭐ ง่าย';

    const pos = state.wordIndex + 1;
    const total = list.length;
    el.wordProgressText.textContent = `คำที่ ${pos} / ${total}`;
    el.wordProgressFill.style.width = `${Math.round((pos / total) * 100)}%`;

    // Hero visual (swatch for colors, badgeText for numbers, emoji otherwise)
    el.heroEmoji.classList.add('hidden');
    el.heroSwatch.classList.add('hidden');
    el.heroNumBadge.classList.add('hidden');

    if (item.swatch) {
      el.heroSwatch.classList.remove('hidden');
      el.heroSwatch.style.backgroundColor = item.swatch;
    } else if (item.badgeText) {
      el.heroNumBadge.classList.remove('hidden');
      el.heroNumBadge.textContent = item.badgeText;
      el.heroNumBadge.style.backgroundColor = item.badgeColor || '#3B82F6';
    } else {
      el.heroEmoji.classList.remove('hidden');
      el.heroEmoji.textContent = item.emoji;
    }

    el.thaiMeaning.textContent = item.thai;
    el.phoneticHint.textContent = `อ่านว่า: ${item.phonetic}`;
    el.phoneticHint.classList.toggle('hidden', !state.settings.showPhonetic);

    if (state.mode === 'missing') {
      el.modeHelperText.textContent = '🧩 ลองทายและพิมพ์ตัวอักษรที่หายไปในช่อง ? นะ';
      el.modeHelperText.classList.remove('hidden');
    } else if (state.mode === 'memory') {
      el.modeHelperText.textContent = '🧠 ฝึกจำคำศัพท์! ดูรูปและฟังเสียงแล้วลองสะกดเองทั้งหมด (รับ +2 ⭐)';
      el.modeHelperText.classList.remove('hidden');
    } else {
      el.modeHelperText.classList.add('hidden');
    }

    el.celebrateBanner.classList.add('hidden');

    renderTiles();
    updateKeyboardHighlight();

    if (speakOnLoad && state.settings.autoSpeak) {
      setTimeout(() => {
        if (!state.isTransitioning) {
          window.SoundEngine.speakWord(item.word, '', { speakThai: false });
        }
      }, 150);
    }
  }

  function renderTiles() {
    const item = getCurrentWord();
    const letters = item.word.split('');
    const activeIdx = getActiveCharIndex();
    const targetSet = new Set(state.targetIndices);

    el.letterTiles.innerHTML = '';
    el.letterTiles.classList.toggle('tiles-compact', letters.length >= 8);

    letters.forEach((ch, idx) => {
      const tile = document.createElement('div');
      tile.className = 'tile';
      tile.dataset.index = String(idx);

      if (!targetSet.has(idx)) {
        // Pre-filled clue letter in 'missing' mode
        tile.classList.add('clue');
        tile.textContent = ch;
      } else {
        const targetPos = state.targetIndices.indexOf(idx);
        if (targetPos < state.stepPos) {
          tile.classList.add('done');
          tile.textContent = ch;
        } else if (idx === activeIdx) {
          tile.classList.add('active');
          if (state.mode !== 'practice' && !state.hintRevealed) {
            tile.textContent = '?';
            tile.classList.add('hidden-letter');
          } else {
            tile.textContent = ch;
          }
        } else {
          tile.classList.add('pending');
          if (state.mode !== 'practice') {
            tile.textContent = '?';
            tile.classList.add('hidden-letter');
          } else {
            tile.textContent = ch;
          }
        }
      }

      el.letterTiles.appendChild(tile);
    });
  }

  function flashKey(letter, className) {
    const btn = keyElements[letter];
    if (!btn) return;
    btn.classList.remove('correct-flash', 'wrong-flash');
    void btn.offsetWidth;
    btn.classList.add(className);
    setTimeout(() => {
      btn.classList.remove(className);
    }, 280);
  }

  function handleLetterInput(rawLetter) {
    if (state.isTransitioning) return;
    const letter = String(rawLetter || '').toUpperCase();
    if (!/^[A-Z]$/.test(letter)) return;

    window.SoundEngine.stopSpelling();

    const item = getCurrentWord();
    const activeIdx = getActiveCharIndex();
    if (activeIdx < 0) return;

    const expected = item.word[activeIdx];

    if (letter === expected) {
      const completedStep = state.stepPos;
      state.stepPos += 1;
      state.hintRevealed = false;

      flashKey(letter, 'correct-flash');
      window.SoundEngine.playCorrectTone(completedStep);

      if (state.stepPos >= state.targetIndices.length) {
        completeCurrentWord(item);
      } else {
        if (state.mode !== 'practice') {
          showStepPraise(letter);
        }
        if (state.settings.speakLetter) {
          window.SoundEngine.speakLetter(letter);
        }
        renderTiles();
        updateKeyboardHighlight();
      }
    } else {
      flashKey(letter, 'wrong-flash');
      window.SoundEngine.playWrongTone();
      const activeTile = el.letterTiles.querySelector(`.tile[data-index="${activeIdx}"]`);
      if (activeTile) {
        activeTile.classList.remove('wrong');
        void activeTile.offsetWidth;
        activeTile.classList.add('wrong');
        setTimeout(() => activeTile.classList.remove('wrong'), 340);
      }
    }
  }

  function completeCurrentWord(item) {
    state.isTransitioning = true;
    hidePraiseToast();
    renderTiles();
    updateKeyboardHighlight();

    const rewardStars = state.mode === 'memory' ? 2 : 1;
    state.stars += rewardStars;
    if (!state.learnedWords.includes(item.word)) {
      state.learnedWords.push(item.word);
    }
    saveState();
    updateHeaderUI();

    el.starBadge.classList.remove('pop');
    void el.starBadge.offsetWidth;
    el.starBadge.classList.add('pop');

    el.heroSpeakBtn.classList.remove('bounce');
    void el.heroSpeakBtn.offsetWidth;
    el.heroSpeakBtn.classList.add('bounce');

    const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
    if (state.mode === 'missing') {
      el.celebrateBanner.textContent = `🎉 ${praise} เติมคำที่หายไปถูกครบ! ${item.word} = ${item.thai}`;
    } else if (state.mode === 'memory') {
      el.celebrateBanner.textContent = `🏆 ${praise} จำคำศัพท์ได้เยี่ยม! ${item.word} = ${item.thai} (+2 ⭐)`;
    } else {
      el.celebrateBanner.textContent = `🎉 ${praise} ${item.word} = ${item.thai}`;
    }
    el.celebrateBanner.classList.remove('hidden');

    launchConfetti();
    window.SoundEngine.playCelebrateFanfare();

    const spokenPraise =
      state.mode !== 'practice'
        ? SPOKEN_PRAISES[Math.floor(Math.random() * SPOKEN_PRAISES.length)]
        : '';

    setTimeout(() => {
      window.SoundEngine.speakWord(item.word, item.thai, {
        speakThai: state.settings.speakThai,
        praisePrefix: spokenPraise,
        cancelPrev: true
      });
    }, 260);

    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => {
      goToNextWord();
    }, 2050);
  }

  function goToNextWord() {
    clearTimeout(transitionTimer);
    const list = getFilteredWords();
    state.wordIndex = (state.wordIndex + 1) % list.length;
    state.hintRevealed = false;
    state.isTransitioning = false;
    renderWord({ speakOnLoad: true, recomputeTargets: true });
  }

  function extractPhysicalLetter(e) {
    if (e.code && /^Key([A-Z])$/.test(e.code)) {
      const letter = e.code.slice(3);
      if (e.key && /[\u0E00-\u0E7F]/.test(e.key) && !state.thaiImeDetected) {
        state.thaiImeDetected = true;
        el.thaiImeBadge.classList.remove('hidden');
      }
      return letter;
    }
    if (e.key && /^[a-zA-Z]$/.test(e.key)) {
      return e.key.toUpperCase();
    }
    return null;
  }

  function isAnyModalOpen() {
    return (
      !el.modalCategory.classList.contains('hidden') ||
      !el.modalVocab.classList.contains('hidden') ||
      !el.modalSettings.classList.contains('hidden')
    );
  }

  function closeAllModals() {
    el.modalCategory.classList.add('hidden');
    el.modalVocab.classList.add('hidden');
    el.modalSettings.classList.add('hidden');
  }

  function openCategoryModal() {
    el.categoryGrid.innerHTML = '';
    window.VOCAB_CATEGORIES.forEach((cat) => {
      const count =
        cat.id === 'all'
          ? window.VOCAB_LIST.length
          : window.VOCAB_LIST.filter((w) => w.category === cat.id).length;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `cat-card ${state.category === cat.id ? 'selected' : ''}`;
      card.innerHTML = `
        <span class="cat-card-icon">${cat.icon}</span>
        <span class="cat-card-name">${cat.name}</span>
        <span class="cat-card-count">${count} คำศัพท์</span>
      `;
      card.addEventListener('click', () => {
        clearTimeout(transitionTimer);
        state.category = cat.id;
        state.wordIndex = 0;
        state.hintRevealed = false;
        state.isTransitioning = false;
        saveState();
        updateHeaderUI();
        closeAllModals();
        renderWord({ speakOnLoad: true, recomputeTargets: true });
      });
      el.categoryGrid.appendChild(card);
    });
    el.modalCategory.classList.remove('hidden');
  }

  function openVocabBookModal() {
    const allWords = window.VOCAB_LIST;
    el.learnedCount.textContent = `${state.learnedWords.length} / ${allWords.length}`;
    el.vocabBookGrid.innerHTML = '';

    allWords.forEach((item) => {
      const isLearned = state.learnedWords.includes(item.word);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `vocab-item ${isLearned ? 'learned' : ''}`;

      const visualHtml = item.badgeText
        ? `<span class="vocab-item-badge" style="background:${item.badgeColor || '#3B82F6'}">${item.badgeText}</span>`
        : `<span class="vocab-item-emoji">${item.emoji}</span>`;

      card.innerHTML = `
        ${visualHtml}
        <span class="vocab-item-word">${item.word} ${isLearned ? '✅' : ''}</span>
        <span class="vocab-item-thai">${item.thai}</span>
      `;
      card.addEventListener('click', () => {
        window.SoundEngine.speakWord(item.word, item.thai, { speakThai: true });
      });
      el.vocabBookGrid.appendChild(card);
    });

    el.modalVocab.classList.remove('hidden');
  }

  function syncSettingsUI() {
    el.optSpeakLetter.checked = state.settings.speakLetter;
    el.optAutoSpeak.checked = state.settings.autoSpeak;
    el.optSpeakThai.checked = state.settings.speakThai;
    el.optShowPhonetic.checked = state.settings.showPhonetic;
    el.optLevelFilter.value = state.settings.levelFilter;
  }

  // Lightweight Confetti Animation
  const confettiParticles = [];
  let confettiAnimId = null;

  function launchConfetti() {
    const canvas = el.confettiCanvas;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#f97316', '#22c55e', '#3b82f6', '#facc15', '#ec4899', '#a855f7'];
    for (let i = 0; i < 65; i += 1) {
      confettiParticles.push({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.42,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 3,
        size: 6 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        alpha: 1
      });
    }

    if (!confettiAnimId) {
      stepConfetti();
    }
  }

  function stepConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = confettiParticles.length - 1; i >= 0; i -= 1) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vRot;
      p.alpha -= 0.013;

      if (p.alpha <= 0 || p.y > canvas.height + 20) {
        confettiParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      ctx.restore();
    }

    if (confettiParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(stepConfetti);
    } else {
      confettiAnimId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function bindEvents() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isAnyModalOpen()) {
        closeAllModals();
        return;
      }
      if (isAnyModalOpen()) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;

      const letter = extractPhysicalLetter(e);
      if (letter) {
        e.preventDefault();
        handleLetterInput(letter);
      }
    });

    el.catBtn.addEventListener('click', openCategoryModal);

    el.modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.mode;
        if (!nextMode || nextMode === state.mode) return;
        clearTimeout(transitionTimer);
        state.mode = nextMode;
        state.hintRevealed = false;
        state.isTransitioning = false;
        saveState();
        updateHeaderUI();
        renderWord({ speakOnLoad: false, recomputeTargets: true });
      });
    });

    el.vocabBookBtn.addEventListener('click', openVocabBookModal);

    el.soundBtn.addEventListener('click', () => {
      state.settings.muted = !state.settings.muted;
      saveState();
      updateHeaderUI();
    });

    el.settingsBtn.addEventListener('click', () => {
      syncSettingsUI();
      el.modalSettings.classList.remove('hidden');
    });

    el.heroSpeakBtn.addEventListener('click', () => {
      const item = getCurrentWord();
      el.heroSpeakBtn.classList.remove('bounce');
      void el.heroSpeakBtn.offsetWidth;
      el.heroSpeakBtn.classList.add('bounce');
      window.SoundEngine.speakWord(item.word, item.thai, { speakThai: false });
    });

    el.speakWordBtn.addEventListener('click', () => {
      const item = getCurrentWord();
      window.SoundEngine.speakWord(item.word, item.thai, { speakThai: false });
    });

    el.spellWordBtn.addEventListener('click', () => {
      const item = getCurrentWord();
      window.SoundEngine.spellOutWord(
        item.word,
        (idx) => {
          el.letterTiles.querySelectorAll('.tile').forEach((tile, tIdx) => {
            tile.classList.toggle('speaking-focus', tIdx === idx);
          });
        },
        () => {
          el.letterTiles.querySelectorAll('.tile').forEach((tile) => {
            tile.classList.remove('speaking-focus');
          });
        }
      );
    });

    el.hintBtn.addEventListener('click', () => {
      if (state.isTransitioning) return;
      const item = getCurrentWord();
      const activeIdx = getActiveCharIndex();
      if (activeIdx < 0) return;
      const target = item.word[activeIdx];
      state.hintRevealed = true;
      renderTiles();
      updateKeyboardHighlight();
      if (target) {
        window.SoundEngine.speakLetter(target);
      }
    });

    el.skipBtn.addEventListener('click', goToNextWord);

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-close');
        document.getElementById(id).classList.add('hidden');
      });
    });

    [el.modalCategory, el.modalVocab, el.modalSettings].forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
        }
      });
    });

    el.optSpeakLetter.addEventListener('change', () => {
      state.settings.speakLetter = el.optSpeakLetter.checked;
      saveState();
    });
    el.optAutoSpeak.addEventListener('change', () => {
      state.settings.autoSpeak = el.optAutoSpeak.checked;
      saveState();
    });
    el.optSpeakThai.addEventListener('change', () => {
      state.settings.speakThai = el.optSpeakThai.checked;
      saveState();
    });
    el.optShowPhonetic.addEventListener('change', () => {
      state.settings.showPhonetic = el.optShowPhonetic.checked;
      saveState();
      el.phoneticHint.classList.toggle('hidden', !state.settings.showPhonetic);
    });
    el.optLevelFilter.addEventListener('change', () => {
      state.settings.levelFilter = el.optLevelFilter.value;
      state.wordIndex = 0;
      state.hintRevealed = false;
      state.isTransitioning = false;
      saveState();
      renderWord({ speakOnLoad: true, recomputeTargets: true });
    });

    el.btnResetProgress.addEventListener('click', () => {
      state.stars = 0;
      state.learnedWords = [];
      saveState();
      updateHeaderUI();
      closeAllModals();
    });
  }

  function init() {
    loadState();
    buildKeyboard();
    bindEvents();
    updateHeaderUI();
    renderWord({ speakOnLoad: false, recomputeTargets: true });
  }

  init();
})();
