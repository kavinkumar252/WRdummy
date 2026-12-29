/* ============================================================
   Spellora — Persistence & Spaced Repetition Store
   ============================================================ */

const STORAGE_KEY = 'spellora_v1';

const DEFAULT_SETTINGS = {
  accent: 'en-US',
  dailyGoal: 10,
  sessionSize: 10,
  autoSpeak: true,
  soundEffects: true,
  allowVariants: true,
  theme: 'light'
};

function getTodayKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function hashPassword(password, salt) {
  const input = `${salt}:${password}`;
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      const buf = new TextEncoder().encode(input);
      const digest = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fall through to lightweight fallback on restricted file:// origins
  }
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 'fb_' + (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

function createEmptyState() {
  return {
    version: 1,
    onboarded: false,
    user: null,     // { name, email, signedInAt }
    accounts: {},   // email -> { name, email, passwordHash, createdAt }
    settings: { ...DEFAULT_SETTINGS },
    words: {},      // wordId -> { attempts, correct, streak, intervalDays, nextReview, lastWrong, bookmarked, cleanCount }
    learnedLetters: [], // ['A', 'B', ...]
    dailyLog: {},   // 'YYYY-MM-DD' -> { practiced, correct }
    totals: {
      attempts: 0,
      correct: 0,
      cleanSpells: 0
    }
  };
}

class SpelloraStore {
  constructor() {
    this.state = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      return {
        version: 1,
        onboarded: Boolean(parsed.onboarded),
        user: parsed.user && parsed.user.email ? parsed.user : null,
        accounts: parsed.accounts || {},
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
        words: parsed.words || {},
        learnedLetters: Array.isArray(parsed.learnedLetters) ? parsed.learnedLetters : [],
        dailyLog: parsed.dailyLog || {},
        totals: {
          attempts: parsed.totals?.attempts || 0,
          correct: parsed.totals?.correct || 0,
          cleanSpells: parsed.totals?.cleanSpells || 0
        }
      };
    } catch {
      return createEmptyState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore quota / privacy mode failures gracefully
    }
  }

  reset() {
    const keepTheme = this.state.settings.theme;
    const keepUser = this.state.user;
    const keepOnboarded = this.state.onboarded;
    const keepAccounts = this.state.accounts;
    this.state = createEmptyState();
    this.state.settings.theme = keepTheme;
    this.state.user = keepUser;
    this.state.onboarded = keepOnboarded;
    this.state.accounts = keepAccounts;
    this.save();
  }

  getUser() {
    return this.state.user;
  }

  isOnboarded() {
    return Boolean(this.state.onboarded || this.state.user);
  }

  completeOnboarding() {
    this.state.onboarded = true;
    this.save();
  }

  async registerAccount({ name, email, password }) {
    const key = email.trim().toLowerCase();
    if (this.state.accounts[key]) {
      return { ok: false, error: 'An account with this email already exists. Please log in.' };
    }
    const passwordHash = await hashPassword(password, key);
    const account = {
      name: name.trim(),
      email: key,
      passwordHash,
      createdAt: Date.now()
    };
    this.state.accounts[key] = account;
    this.state.user = {
      name: account.name,
      email: account.email,
      signedInAt: Date.now()
    };
    this.state.onboarded = true;
    this.save();
    return { ok: true, user: this.state.user };
  }

  async authenticate({ email, password }) {
    const key = email.trim().toLowerCase();
    const account = this.state.accounts[key];
    if (!account) {
      return { ok: false, error: 'No account found for this email. Please register first.' };
    }
    const passwordHash = await hashPassword(password, key);
    if (account.passwordHash !== passwordHash) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    this.state.user = {
      name: account.name,
      email: account.email,
      signedInAt: Date.now()
    };
    this.state.onboarded = true;
    this.save();
    return { ok: true, user: this.state.user };
  }

  signIn({ name, email }) {
    this.state.user = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      signedInAt: Date.now()
    };
    this.state.onboarded = true;
    this.save();
    return this.state.user;
  }

  signOut() {
    this.state.user = null;
    this.state.onboarded = false;
    this.save();
  }

  getLearnedLetters() {
    return this.state.learnedLetters || [];
  }

  isLetterLearned(letter) {
    return this.getLearnedLetters().includes(letter);
  }

  toggleLetterLearned(letter) {
    const list = new Set(this.getLearnedLetters());
    if (list.has(letter)) list.delete(letter);
    else list.add(letter);
    this.state.learnedLetters = Array.from(list).sort();
    this.save();
    return list.has(letter);
  }

  getSettings() {
    return this.state.settings;
  }

  updateSetting(key, value) {
    this.state.settings[key] = value;
    this.save();
  }

  getWordProgress(id) {
    if (!this.state.words[id]) {
      return {
        attempts: 0,
        correct: 0,
        streak: 0,
        intervalDays: 0,
        nextReview: 0,
        lastWrong: false,
        bookmarked: false,
        cleanCount: 0
      };
    }
    return this.state.words[id];
  }

  getWordStatus(id) {
    const p = this.getWordProgress(id);
    if (p.attempts === 0) return 'new';
    if (p.streak >= 3 && p.intervalDays >= 6) return 'mastered';
    if (p.lastWrong || (p.attempts >= 2 && p.correct / p.attempts < 0.6)) return 'weak';
    return 'learning';
  }

  isDue(id) {
    const p = this.getWordProgress(id);
    if (p.attempts === 0) return false;
    return p.nextReview <= Date.now();
  }

  toggleBookmark(id) {
    const existing = { ...this.getWordProgress(id) };
    existing.bookmarked = !existing.bookmarked;
    this.state.words[id] = existing;
    this.save();
    return existing.bookmarked;
  }

  recordAttempt(id, isCorrect, usedHint, countsForDaily = true) {
    const p = { ...this.getWordProgress(id) };
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;

    p.attempts += 1;

    if (isCorrect) {
      p.correct += 1;
      p.lastWrong = false;
      if (!usedHint) {
        p.cleanCount += 1;
        p.streak += 1;
        if (p.streak === 1) p.intervalDays = 1;
        else if (p.streak === 2) p.intervalDays = 3;
        else if (p.streak === 3) p.intervalDays = 7;
        else p.intervalDays = Math.min(45, Math.round(p.intervalDays * 2.1));
      } else {
        // Correct with hint keeps progress gentle without leaping to mastered
        p.streak = Math.max(1, p.streak);
        p.intervalDays = Math.max(1, Math.min(2, p.intervalDays || 1));
      }
      p.nextReview = now + p.intervalDays * dayMs;
    } else {
      p.lastWrong = true;
      p.streak = 0;
      p.intervalDays = 0;
      p.nextReview = now + 10 * 60 * 1000; // Due again soon
    }

    this.state.words[id] = p;

    if (countsForDaily) {
      this.state.totals.attempts += 1;
      if (isCorrect) {
        this.state.totals.correct += 1;
        if (!usedHint) this.state.totals.cleanSpells += 1;
      }
      const today = getTodayKey();
      const entry = this.state.dailyLog[today] || { practiced: 0, correct: 0 };
      entry.practiced += 1;
      if (isCorrect) entry.correct += 1;
      this.state.dailyLog[today] = entry;
    }

    this.save();
    return p;
  }

  getTodayProgress() {
    return this.state.dailyLog[getTodayKey()] || { practiced: 0, correct: 0 };
  }

  getStreak() {
    let streak = 0;
    const todayLog = this.state.dailyLog[getTodayKey()];
    // Allow streak to stay alive if user hasn't practiced today yet but practiced yesterday
    let startOffset = todayLog && todayLog.practiced > 0 ? 0 : 1;

    for (let i = startOffset; i < 365; i++) {
      const key = getTodayKey(-i);
      const entry = this.state.dailyLog[key];
      if (entry && entry.practiced > 0) {
        streak += 1;
      } else {
        break;
      }
    }
    return streak;
  }

  getAccuracy() {
    if (this.state.totals.attempts === 0) return null;
    return Math.round((this.state.totals.correct / this.state.totals.attempts) * 100);
  }

  getLast7Days() {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getTodayKey(-i);
      const entry = this.state.dailyLog[key] || { practiced: 0, correct: 0 };
      result.push({
        key,
        label: dayNames[d.getDay()],
        practiced: entry.practiced,
        correct: entry.correct,
        isToday: i === 0
      });
    }
    return result;
  }

  getCounts(allWords) {
    let mastered = 0;
    let weak = 0;
    let due = 0;
    for (const w of allWords) {
      const st = this.getWordStatus(w.id);
      if (st === 'mastered') mastered += 1;
      if (st === 'weak') weak += 1;
      if (this.isDue(w.id)) due += 1;
    }
    return { mastered, weak, due };
  }
}

window.spelloraStore = new SpelloraStore();
