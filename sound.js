// Sound Effects (Web Audio API) & Voice Pronunciation (Web Speech API)

(function () {
  let audioCtx = null;
  let muted = false;
  let spellTimer = null;

  const SCALE_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
  const LETTER_SPEAK_MAP = {
    A: 'Ay',
    I: 'Eye',
    O: 'Oh',
    U: 'You'
  };

  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function setMuted(isMuted) {
    muted = Boolean(isMuted);
    if (muted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function isMuted() {
    return muted;
  }

  function playTone(freq, duration = 0.16, type = 'sine', volume = 0.18, delay = 0) {
    if (muted) return;
    const ctx = getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playCorrectTone(stepIndex = 0) {
    const freq = SCALE_FREQS[stepIndex % SCALE_FREQS.length];
    playTone(freq, 0.18, 'triangle', 0.22, 0);
    playTone(freq * 2, 0.12, 'sine', 0.07, 0.01);
  }

  function playWrongTone() {
    if (muted) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  function playCelebrateFanfare() {
    if (muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.24, 'triangle', 0.2, idx * 0.08);
    });
  }

  function pickVoice(langPrefix) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) return null;
    const exact = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix.toLowerCase()) && v.localService);
    return exact || voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix.toLowerCase())) || null;
  }

  function speakText(text, lang = 'en-US', { rate = 0.85, pitch = 1.06, cancelPrev = true, onEnd = null } = {}) {
    if (muted || !('speechSynthesis' in window) || !text) {
      if (onEnd) onEnd();
      return;
    }
    try {
      if (cancelPrev) {
        window.speechSynthesis.cancel();
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = rate;
      utter.pitch = pitch;
      const voice = pickVoice(lang.split('-')[0]);
      if (voice) utter.voice = voice;
      if (onEnd) utter.onend = onEnd;
      utter.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      if (onEnd) onEnd();
    }
  }

  function speakWord(word, thaiMeaning = '', { speakThai = false, praisePrefix = '', cancelPrev = true } = {}) {
    if (muted) return;
    const cleanWord = String(word || '').toLowerCase();
    const spokenEnglish = praisePrefix ? `${praisePrefix} ${cleanWord}` : cleanWord;
    speakText(spokenEnglish, 'en-US', {
      rate: 0.82,
      pitch: 1.06,
      cancelPrev,
      onEnd: () => {
        if (speakThai && thaiMeaning) {
          speakText(thaiMeaning, 'th-TH', { rate: 0.92, pitch: 1.04, cancelPrev: false });
        }
      }
    });
  }

  function speakLetter(letter) {
    if (muted || !letter) return;
    const upper = String(letter).toUpperCase();
    const spoken = LETTER_SPEAK_MAP[upper] || upper;
    speakText(spoken, 'en-US', { rate: 0.92, pitch: 1.1, cancelPrev: true });
  }

  function stopSpelling() {
    if (spellTimer) {
      clearTimeout(spellTimer);
      spellTimer = null;
    }
  }

  function spellOutWord(word, onStep, onDone) {
    stopSpelling();
    const letters = String(word || '').toUpperCase().split('');
    if (!letters.length) return;

    let idx = 0;
    function next() {
      if (idx >= letters.length) {
        if (onStep) onStep(-1);
        spellTimer = setTimeout(() => {
          speakWord(word, '', { speakThai: false, cancelPrev: true });
          if (onDone) onDone();
        }, 240);
        return;
      }
      if (onStep) onStep(idx);
      speakLetter(letters[idx]);
      idx += 1;
      spellTimer = setTimeout(next, 560);
    }
    next();
  }

  // Warm up voices list on supported browsers
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  window.SoundEngine = {
    setMuted,
    isMuted,
    playCorrectTone,
    playWrongTone,
    playCelebrateFanfare,
    speakWord,
    speakLetter,
    spellOutWord,
    stopSpelling
  };
})();
