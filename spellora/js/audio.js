/* ============================================================
   Spellora — Pronunciation (Web Speech) & Subtle Sound FX
   ============================================================ */

class SpelloraAudio {
  constructor() {
    this.synth = window.speechSynthesis || null;
    this.voices = [];
    this.audioCtx = null;
    this.speakingCallback = null;

    if (this.synth) {
      this.loadVoices();
      if (typeof this.synth.onvoiceschanged !== 'undefined') {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices() || [];
  }

  isSupported() {
    return Boolean(this.synth && typeof SpeechSynthesisUtterance !== 'undefined');
  }

  pickVoice(accent) {
    if (!this.voices.length) this.loadVoices();
    const target = accent.toLowerCase();
    const langPrefix = target.split('-')[0];

    // Prefer high-quality natural/enhanced voices matching exact accent
    const exact = this.voices.filter(
      (v) => v.lang && v.lang.toLowerCase().replace('_', '-') === target
    );
    if (exact.length) {
      const preferred = exact.find((v) =>
        /natural|neural|google|samantha|daniel|serena|kate|alex|microsoft/i.test(v.name)
      );
      return preferred || exact[0];
    }

    // Fallback to any English voice
    const anyEn = this.voices.filter(
      (v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix)
    );
    return anyEn[0] || null;
  }

  stop() {
    const cb = this.speakingCallback;
    this.speakingCallback = null;
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch {
        // Ignore
      }
    }
    if (cb) {
      cb(false);
    }
  }

  speak(text, { accent = 'en-US', rate = 0.92, onStateChange = null } = {}) {
    if (!this.isSupported()) {
      return false;
    }

    this.stop();
    this.speakingCallback = onStateChange;

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = accent;
    utter.rate = rate;
    utter.pitch = 1.0;

    const voice = this.pickVoice(accent);
    if (voice) {
      utter.voice = voice;
    }

    utter.onstart = () => {
      if (onStateChange) onStateChange(true);
    };
    utter.onend = () => {
      if (onStateChange) onStateChange(false);
    };
    utter.onerror = () => {
      if (onStateChange) onStateChange(false);
    };

    try {
      this.synth.speak(utter);
      return true;
    } catch {
      if (onStateChange) onStateChange(false);
      return false;
    }
  }

  spellAloud(word, options = {}) {
    const spaced = word.split('').join(', ');
    return this.speak(spaced, { ...options, rate: 0.78 });
  }

  ensureAudioCtx() {
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  playChime(type, enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playTone = (freq, start, duration, volume = 0.08, wave = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    if (type === 'correct') {
      playTone(523.25, now, 0.16, 0.07);        // C5
      playTone(659.25, now + 0.08, 0.24, 0.08); // E5
    } else if (type === 'wrong') {
      playTone(260, now, 0.16, 0.06, 'triangle');
      playTone(208, now + 0.09, 0.22, 0.06, 'triangle');
    } else if (type === 'complete') {
      playTone(523.25, now, 0.15, 0.07);
      playTone(659.25, now + 0.1, 0.15, 0.07);
      playTone(783.99, now + 0.2, 0.28, 0.08);
    }
  }
}

window.spelloraAudio = new SpelloraAudio();
