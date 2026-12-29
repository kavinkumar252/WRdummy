/* ============================================================
   Spellora — Main App Controller
   ============================================================ */

(() => {
  const store = window.spelloraStore;
  const audio = window.spelloraAudio;
  const decks = SPELLORA_DECKS;
  const words = SPELLORA_WORDS;
  const alphabet = SPELLORA_ALPHABET;
  const deckMap = Object.fromEntries(decks.map((d) => [d.id, d]));

  const EXAM_TIPS = [
    'Spell first without hints to earn Clean Spell credit and faster mastery.',
    'Watch for silent letters in words like “parliament”, “indict”, and “subtle”.',
    'Use Slow 0.6× audio to hear unstressed middle vowels clearly.',
    'Double consonant pairs are the #1 trap — check C/M/R/S before submitting.',
    'In Word Bank, tap “Hide words” to turn the dictionary into a quick audio drill.',
    'Missed words automatically return once later in your session to lock in memory.'
  ];

  const RING_CIRCUMFERENCE = 2 * Math.PI * 42; // 263.89

  // App state
  let currentTab = 'home';
  let deferredInstallPrompt = null;
  let toastTimer = null;

  // Home category filter state
  let homeCatFilter = 'all';

  // Alphabet learning state
  let alphaFilter = 'all';
  let alphaSelected = 'A';
  let alphaTourRunning = false;
  let alphaTourTimer = null;

  // Word bank filter state
  let bankSearch = '';
  let bankStatus = 'all';
  let bankDeck = 'all';
  let bankHideWords = false;
  let bankFilteredWords = [];
  let bankPlayAllRunning = false;
  let bankPlayAllTimer = null;

  // Practice session state
  let exerciseMode = 'listen'; // 'listen' | 'missing' | 'scramble' | 'quiz'
  let session = {
    active: false,
    mode: 'smart',      // 'smart' | 'deck' | 'weak' | 'custom'
    deckId: null,
    queue: [],          // array of { word, isRetry }
    index: 0,
    totalOriginal: 0,
    results: new Map(), // wordId -> { word, firstTryCorrect, usedHint, attempts }
    requeuedIds: new Set(),
    hintsUsed: new Set(),
    answered: false,
    currentItem: null,
    missingIndices: [],
    scrambleBank: [],   // [{ id, ch, used }]
    scrambleSlots: [],  // [null | { bankId, ch, hinted }]
    quizOptions: [],    // [string, string, string, string]
    quizSelected: null  // string | null
  };

  // DOM helper
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg, ms = 2400) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ============ Theme ============
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    $('theme-icon-moon').classList.toggle('hidden', isDark);
    $('theme-icon-sun').classList.toggle('hidden', !isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0F131C' : '#3B4CCA');
  }

  function toggleTheme() {
    const next = store.getSettings().theme === 'dark' ? 'light' : 'dark';
    store.updateSetting('theme', next);
    applyTheme(next);
  }

  // ============ Navigation ============
  function switchTab(tab) {
    currentTab = tab;
    stopAlphabetTour();
    stopBankPlayAll();
    audio.stop();

    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach((n) => {
      const active = n.dataset.tab === tab;
      n.classList.toggle('active', active);
      n.setAttribute('aria-current', active ? 'page' : 'false');
    });

    const shell = document.querySelector('.app-shell');

    if (tab === 'practice') {
      shell.classList.add('in-practice');
      $('view-practice').classList.add('active');
      if (!session.active) {
        startSmartSession();
      } else {
        setTimeout(() => {
          if (!session.answered) $('spell-input').focus();
        }, 120);
      }
      return;
    }

    shell.classList.remove('in-practice');
    $(`view-${tab}`).classList.add('active');
    $('main-content').scrollTop = 0;

    if (tab === 'home') renderHome();
    if (tab === 'alphabet') renderAlphabet();
    if (tab === 'bank') renderBank();
    if (tab === 'stats') renderStats();
  }

  // ============ Header & Home ============
  function renderTopBar() {
    $('streak-count').textContent = String(store.getStreak());
  }

  function getWordOfTheDay() {
    const dayIndex = Math.floor(Date.now() / 86400000) % words.length;
    return words[dayIndex];
  }

  function getGreetingPrefix() {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good morning';
    if (hr < 17) return 'Good afternoon';
    return 'Good evening';
  }

  function renderHome() {
    renderTopBar();
    const settings = store.getSettings();
    const today = store.getTodayProgress();
    const counts = store.getCounts(words);
    const accuracy = store.getAccuracy();
    const streak = store.getStreak();
    const user = store.getUser();
    const bookmarkedCount = words.filter((w) => store.getWordProgress(w.id).bookmarked).length;

    // Greeting & Avatar
    const dateStr = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
    $('home-date-label').textContent = dateStr;
    if (user && user.name) {
      const first = user.name.trim().split(' ')[0];
      $('hero-heading').textContent = `${getGreetingPrefix()}, ${first}`;
      $('home-avatar-text').textContent = first.charAt(0).toUpperCase();
    } else {
      $('hero-heading').textContent = `${getGreetingPrefix()}, learner`;
      $('home-avatar-text').textContent = 'S';
    }

    // Goal ring & daily metrics
    const done = today.practiced;
    const goal = settings.dailyGoal;
    const pct = Math.min(1, done / goal);
    const pctInt = Math.round(pct * 100);
    const ring = $('goal-ring-fill');
    ring.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct));
    ring.classList.toggle('complete', done >= goal);

    $('goal-done').textContent = String(done);
    $('goal-total').textContent = `/${goal}`;
    $('home-today-correct').textContent = String(today.correct);
    $('home-today-pct').textContent = `${pctInt}%`;
    $('home-streak-mini').textContent = String(streak);

    if (done === 0) {
      $('hero-sub').textContent = `Goal: ${goal} words today · ${words.length} ready to spell.`;
      $('btn-start-daily-label').textContent = 'Start Listen & Spell';
    } else if (done < goal) {
      const left = goal - done;
      $('hero-sub').textContent = `${left} more word${left === 1 ? '' : 's'} to reach your daily target.`;
      $('btn-start-daily-label').textContent = 'Continue Practice';
    } else {
      $('hero-sub').textContent = 'Daily goal complete — great consistency!';
      $('btn-start-daily-label').textContent = 'Practice Bonus Round';
    }

    // 7-day dot strip inside hero card
    const week = store.getLast7Days();
    $('home-week-dots').innerHTML = week.map((d) => {
      const active = d.practiced > 0;
      const cls = `week-dot ${active ? 'done' : ''} ${d.isToday ? 'today' : ''}`;
      return `
        <div class="week-dot-col">
          <span class="${cls}" title="${d.label}: ${d.practiced} word${d.practiced === 1 ? '' : 's'}">${active ? '✓' : d.label.charAt(0)}</span>
          <span class="week-dot-lbl ${d.isToday ? 'today' : ''}">${d.label.slice(0, 2)}</span>
        </div>
      `;
    }).join('');

    // Weak words CTA
    const weakBtn = $('btn-review-weak');
    if (counts.weak > 0) {
      weakBtn.classList.remove('hidden');
      $('weak-count-home').textContent = String(counts.weak);
    } else {
      weakBtn.classList.add('hidden');
    }

    // Focus Queue Cards
    $('focus-due-count').textContent = String(counts.due);
    $('focus-weak-count').textContent = String(counts.weak);
    $('focus-saved-count').textContent = String(bookmarkedCount);

    // Word of the Day spotlight
    const wotd = getWordOfTheDay();
    $('wotd-word').textContent = wotd.word;
    $('wotd-pos').textContent = wotd.pos;
    $('wotd-phonetic').textContent = wotd.phonetic;
    $('wotd-def').textContent = wotd.definition;
    const wotdSentHtml = escapeHtml(wotd.sentence).replace(
      '_____',
      `<strong>${escapeHtml(wotd.word)}</strong>`
    );
    $('wotd-example').innerHTML = `“${wotdSentHtml}”`;

    // Overall Summary Row
    $('home-mastered').textContent = String(counts.mastered);
    $('home-accuracy').textContent = accuracy === null ? '—' : `${accuracy}%`;
    $('home-clean-spells').textContent = String(store.state.totals.cleanSpells);

    // Alphabet progress shortcut badge
    $('home-alpha-progress').textContent = `${store.getLearnedLetters().length}/${alphabet.length}`;

    // Skill Levels (Beginner / Intermediate / Advanced)
    const levelDecks = decks.filter((d) => d.group === 'level');
    const levelWordCount = levelDecks.reduce((sum, d) => sum + words.filter((w) => w.deck === d.id).length, 0);
    $('level-total-label').textContent = `${levelDecks.length} levels · ${levelWordCount} words`;

    const levelList = $('level-list');
    levelList.innerHTML = levelDecks.map((deck) => {
      const deckWords = words.filter((w) => w.deck === deck.id);
      const mastered = deckWords.filter((w) => store.getWordStatus(w.id) === 'mastered').length;
      const pctDeck = Math.round((mastered / deckWords.length) * 100);
      return `
        <button class="level-card" data-deck="${deck.id}" type="button">
          <div class="level-badge" style="color:${deck.color}; background:${deck.bg};">${escapeHtml(deck.glyph)}</div>
          <div class="level-body">
            <div class="level-title-row">
              <h4 class="level-name">${escapeHtml(deck.name)}</h4>
              <span class="level-tag" style="color:${deck.color}; background:${deck.bg};">${escapeHtml(deck.level)}</span>
            </div>
            <p class="level-desc">${escapeHtml(deck.description)}</p>
            <div class="level-progress-row">
              <div class="level-progress-bar">
                <div class="level-progress-fill" style="width:${pctDeck}%; background:${deck.color};"></div>
              </div>
              <span class="level-progress-text">${mastered}/${deckWords.length}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    levelList.querySelectorAll('.level-card').forEach((card) => {
      card.addEventListener('click', () => startDeckSession(card.dataset.deck));
    });

    // Topic Categories with filter
    const topicDecks = decks.filter((d) => d.group !== 'level');
    const topicWordCount = topicDecks.reduce((sum, d) => sum + words.filter((w) => w.deck === d.id).length, 0);
    $('deck-total-label').textContent = `${topicDecks.length} categories · ${topicWordCount} words`;
    const grid = $('deck-grid');

    const enriched = topicDecks.map((deck) => {
      const deckWords = words.filter((w) => w.deck === deck.id);
      const mastered = deckWords.filter((w) => store.getWordStatus(w.id) === 'mastered').length;
      const attempted = deckWords.filter((w) => store.getWordProgress(w.id).attempts > 0).length;
      const pctDeck = Math.round((mastered / deckWords.length) * 100);
      return { deck, total: deckWords.length, mastered, attempted, pctDeck };
    });

    const filteredDecks = enriched.filter(({ mastered, attempted, total }) => {
      if (homeCatFilter === 'active') return attempted > 0 && mastered < total;
      if (homeCatFilter === 'new') return attempted === 0;
      if (homeCatFilter === 'done') return mastered === total;
      return true;
    });

    if (!filteredDecks.length) {
      const msg =
        homeCatFilter === 'active' ? 'No categories in progress yet — tap any category to begin.' :
        homeCatFilter === 'done' ? 'No completed categories yet. Keep practicing!' :
        'Every category has been started!';
      grid.innerHTML = `<div class="deck-empty">${msg}</div>`;
    } else {
      grid.innerHTML = filteredDecks.map(({ deck, total, mastered, attempted, pctDeck }) => `
        <button class="deck-card" data-deck="${deck.id}" type="button">
          <div class="deck-card-top">
            <div class="deck-icon" style="color:${deck.color}; background:${deck.bg};">${escapeHtml(deck.glyph)}</div>
            <span class="deck-count-pill">${total} words</span>
          </div>
          <h4 class="deck-name">${escapeHtml(deck.name)}</h4>
          <p class="deck-desc">${escapeHtml(deck.description)}</p>
          <div class="deck-progress-wrap">
            <div class="deck-progress-bar">
              <div class="deck-progress-fill" style="width:${pctDeck}%; background:${deck.color};"></div>
            </div>
            <div class="deck-progress-text">
              <span>${mastered}/${total} mastered</span>
              <span>${mastered === total ? 'Done' : attempted > 0 ? `${pctDeck}%` : 'Start →'}</span>
            </div>
          </div>
        </button>
      `).join('');

      grid.querySelectorAll('.deck-card').forEach((card) => {
        card.addEventListener('click', () => startDeckSession(card.dataset.deck));
      });
    }

    // Rotating tip by day of year
    const dayIdx = Math.floor(Date.now() / 86400000) % EXAM_TIPS.length;
    $('daily-tip-text').textContent = EXAM_TIPS[dayIdx];
  }

  // ============ Session Builders ============
  function buildPriorityPool(pool, limit) {
    const dueWeak = [];
    const unseen = [];
    const learning = [];
    const mastered = [];

    for (const w of shuffle(pool)) {
      const st = store.getWordStatus(w.id);
      if (st === 'weak' || store.isDue(w.id)) dueWeak.push(w);
      else if (st === 'new') unseen.push(w);
      else if (st === 'learning') learning.push(w);
      else mastered.push(w);
    }

    const ordered = [...dueWeak, ...unseen, ...learning, ...mastered];
    return ordered.slice(0, Math.min(limit, ordered.length));
  }

  function beginSession(selectedWords, mode, deckId = null) {
    if (!selectedWords.length) {
      showToast('No words available for this session.');
      return;
    }

    session = {
      active: true,
      mode,
      deckId,
      queue: selectedWords.map((word) => ({ word, isRetry: false })),
      index: 0,
      totalOriginal: selectedWords.length,
      results: new Map(),
      requeuedIds: new Set(),
      hintsUsed: new Set(),
      answered: false,
      currentItem: null
    };

    $('practice-summary').classList.add('hidden');
    $('practice-active').classList.remove('hidden');

    if (currentTab !== 'practice') {
      switchTab('practice');
    } else {
      document.querySelector('.app-shell').classList.add('in-practice');
    }

    loadCurrentCard();
  }

  function startSmartSession() {
    const limit = store.getSettings().sessionSize;
    beginSession(buildPriorityPool(words, limit), 'smart');
  }

  function startDeckSession(deckId) {
    const deckWords = words.filter((w) => w.deck === deckId);
    const limit = Math.min(store.getSettings().sessionSize, deckWords.length);
    beginSession(buildPriorityPool(deckWords, limit), 'deck', deckId);
  }

  function startWeakSession() {
    const weakWords = words.filter((w) => store.getWordStatus(w.id) === 'weak');
    if (!weakWords.length) {
      showToast('No weak words right now — nice work!');
      return;
    }
    beginSession(shuffle(weakWords).slice(0, 15), 'weak');
  }

  // ============ Practice Card ============
  function setSpeakerAnimating(isSpeaking) {
    $('btn-speak-word').classList.toggle('speaking', isSpeaking);
  }

  function speakCurrentWord(rate = 0.92) {
    const item = session.currentItem;
    if (!item) return;
    const accent = store.getSettings().accent;
    const ok = audio.speak(item.word.word, {
      accent,
      rate,
      onStateChange: setSpeakerAnimating
    });
    if (!ok) {
      showToast('Speech synthesis is unavailable in this browser. Use the Definition/Sentence hints.');
    }
  }

  function speakCurrentSentence() {
    const item = session.currentItem;
    if (!item) return;
    const full = item.word.sentence.replace('_____', item.word.word);
    const accent = store.getSettings().accent;
    const ok = audio.speak(full, {
      accent,
      rate: 0.94,
      onStateChange: setSpeakerAnimating
    });
    if (!ok) {
      showToast('Speech synthesis is unavailable in this browser.');
    }
  }

  function buildPattern(word) {
    return word
      .split('')
      .map((ch, idx) => {
        if (idx === 0) return ch;
        if (idx === word.length - 1 && word.length >= 6) return ch;
        return '_';
      })
      .join(' ');
  }

  // Pick smart, tricky letters to hide (vowels, doubled letters, middle chars)
  function buildMissingIndices(word, difficulty = 'Medium') {
    const lower = word.toLowerCase();
    const len = lower.length;
    if (len <= 3) return [len - 1];

    let targetCount = 2;
    if (len >= 6 && len <= 8) targetCount = difficulty === 'Easy' ? 2 : 3;
    else if (len >= 9 && len <= 11) targetCount = difficulty === 'Easy' ? 3 : 4;
    else if (len >= 12) targetCount = 5;

    const scored = [];
    for (let i = 1; i < len; i++) {
      const ch = lower[i];
      let score = 0;
      if ('aeiou'.includes(ch)) score += 3;
      if (i > 0 && lower[i - 1] === ch) score += 5; // Double consonant/vowel trap!
      if (i + 1 < len && lower[i + 1] === ch) score += 4;
      if (i >= 1 && i < len - 1) score += 2; // Prefer middle letters
      if ('cghknpqsw'.includes(ch)) score += 1; // Common silent/tricky consonants
      score += Math.random() * 1.6; // Slight variety across replays
      scored.push({ i, score });
    }

    scored.sort((a, b) => b.score - a.score);
    const chosen = scored.slice(0, Math.min(targetCount, scored.length)).map((x) => x.i);
    chosen.sort((a, b) => a - b);
    return chosen;
  }

  function syncModeTabsUI() {
    const isListen = exerciseMode === 'listen';
    const isMissing = exerciseMode === 'missing';
    const isScramble = exerciseMode === 'scramble';
    const isQuiz = exerciseMode === 'quiz';

    $('mode-tab-listen').classList.toggle('active', isListen);
    $('mode-tab-listen').setAttribute('aria-selected', String(isListen));
    $('mode-tab-missing').classList.toggle('active', isMissing);
    $('mode-tab-missing').setAttribute('aria-selected', String(isMissing));
    $('mode-tab-scramble').classList.toggle('active', isScramble);
    $('mode-tab-scramble').setAttribute('aria-selected', String(isScramble));
    $('mode-tab-quiz').classList.toggle('active', isQuiz);
    $('mode-tab-quiz').setAttribute('aria-selected', String(isQuiz));

    $('hint-btn-pattern').classList.toggle('hidden', !isListen);
    $('hint-btn-definition').classList.toggle('hidden', !isListen);
  }

  // ============ Multiple-Choice Quiz (4 Realistic Options) ============
  function generateSpellingOptions(wordObj) {
    const target = wordObj.word.toLowerCase();
    const blocked = new Set([
      target,
      ...(Array.isArray(wordObj.alternates) ? wordObj.alternates.map((a) => a.toLowerCase()) : [])
    ]);
    const candidates = new Set();
    const add = (str) => {
      const clean = str.toLowerCase();
      if (clean && clean.length >= 2 && !blocked.has(clean) && clean !== target) {
        candidates.add(clean);
      }
    };

    // 1. Common suffix confusions
    const suffixPairs = [
      ['ence', 'ance'], ['ance', 'ence'],
      ['ency', 'ancy'], ['able', 'ible'], ['ible', 'able'],
      ['ery', 'ary'], ['ary', 'ery'], ['tion', 'sion'], ['sion', 'tion'],
      ['ious', 'eous'], ['eous', 'ious'], ['ous', 'us'],
      ['ment', 'mant'], ['ize', 'ise'], ['ar', 'er'], ['er', 'ar'],
      ['or', 'er'], ['ant', 'ent'], ['ent', 'ant'], ['ie', 'ei'], ['ei', 'ie']
    ];
    for (const [from, to] of suffixPairs) {
      if (target.endsWith(from)) {
        add(target.slice(0, -from.length) + to);
      }
    }

    // 2. Collapse doubled letters (e.g. accommodate -> acommodate / accomodate)
    for (let i = 0; i < target.length - 1; i++) {
      if (target[i] === target[i + 1]) {
        add(target.slice(0, i) + target.slice(i + 1));
      }
    }

    // 3. Double a single middle consonant (e.g. separate -> sepparate)
    for (let i = 1; i < target.length - 2; i++) {
      const ch = target[i];
      if ('bcdfglmnprst'.includes(ch) && target[i - 1] !== ch && target[i + 1] !== ch) {
        add(target.slice(0, i) + ch + target.slice(i));
      }
    }

    // 4. Silent / tricky letter drop
    const silentDrops = ['h', 'k', 'p', 'g', 'b', 'c', 't', 'w', 'm', 'n'];
    for (let i = 0; i < target.length - 1; i++) {
      if (silentDrops.includes(target[i]) && 'nrlshtmc'.includes(target[i + 1])) {
        add(target.slice(0, i) + target.slice(i + 1));
      }
    }

    // 5. Common ei/ie swap anywhere in the word
    if (target.includes('ei')) add(target.replace('ei', 'ie'));
    if (target.includes('ie')) add(target.replace('ie', 'ei'));

    // 6. Middle vowel swaps (e<->a, i<->e, o<->u)
    const vSwap = { a: 'e', e: 'a', i: 'e', o: 'u', u: 'o' };
    for (let i = 1; i < target.length - 1; i++) {
      if (vSwap[target[i]]) {
        add(target.slice(0, i) + vSwap[target[i]] + target.slice(i + 1));
      }
    }

    // 7. Adjacent transposition fallback
    for (let i = 1; i < target.length - 2; i++) {
      if (target[i] !== target[i + 1]) {
        add(target.slice(0, i) + target[i + 1] + target[i] + target.slice(i + 2));
      }
    }

    const distractors = shuffle(Array.from(candidates)).slice(0, 3);
    // Guarantee exactly 3 distractors even for very short words
    let padIdx = 0;
    const extras = ['e', 'a', 'i', 's'];
    while (distractors.length < 3) {
      const fake = target + extras[padIdx % extras.length];
      padIdx += 1;
      if (!blocked.has(fake) && !distractors.includes(fake)) {
        distractors.push(fake);
      }
    }

    return shuffle([target, ...distractors]);
  }

  function initQuiz(w) {
    session.quizOptions = generateSpellingOptions(w);
    session.quizSelected = null;
    $('quiz-pos').textContent = w.pos;
    $('quiz-def').textContent = w.definition;
    $('btn-skip-quiz').classList.remove('hidden');
    renderQuizOptions(false);
  }

  function renderQuizOptions(revealed = false) {
    const container = $('quiz-options');
    const expected = session.currentItem ? session.currentItem.word.word.toLowerCase() : '';
    const keys = ['A', 'B', 'C', 'D'];

    container.innerHTML = session.quizOptions.map((opt, idx) => {
      let cls = '';
      let mark = '';
      if (revealed) {
        if (opt === expected) {
          cls = 'correct';
          mark = '✓';
        } else if (opt === session.quizSelected) {
          cls = 'wrong';
          mark = '✕';
        }
      }
      return `
        <button type="button" class="quiz-option ${cls}" data-quiz-opt="${escapeHtml(opt)}" ${revealed ? 'disabled' : ''}>
          <span class="quiz-opt-key">${keys[idx]}</span>
          <span class="quiz-opt-text">${escapeHtml(opt)}</span>
          <span class="quiz-opt-mark" aria-hidden="true">${mark}</span>
        </button>
      `;
    }).join('');

    if (!revealed) {
      container.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          session.quizSelected = btn.dataset.quizOpt;
          checkAnswer(false);
        });
      });
    }
  }

  // ============ Word Scramble Helpers ============
  function makeScrambledBank(word) {
    const letters = word.toLowerCase().split('');
    const distinct = new Set(letters).size;
    let mixed = [...letters];
    if (distinct > 1) {
      for (let tries = 0; tries < 14; tries++) {
        mixed = shuffle(letters);
        if (mixed.join('') !== word.toLowerCase()) break;
      }
    }
    return mixed.map((ch, idx) => ({ id: idx, ch, used: false }));
  }

  function initScramble(w) {
    session.scrambleBank = makeScrambledBank(w.word);
    session.scrambleSlots = new Array(w.word.length).fill(null);
    $('scramble-pos').textContent = w.pos;
    $('scramble-def').textContent = w.definition;
    $('scramble-instruction').textContent = `Arrange all ${w.word.length} letters to spell the word`;
    $('btn-check-scramble').classList.remove('hidden');
    $('btn-skip-scramble').classList.remove('hidden');
    $('btn-scramble-shuffle').classList.remove('hidden');
    $('btn-scramble-clear').classList.remove('hidden');
    $('btn-scramble-hint').classList.remove('hidden');
    renderScramble();
  }

  function renderScramble(grading = null) {
    const answerEl = $('scramble-answer');
    const bankEl = $('scramble-bank');
    const expected = session.currentItem ? session.currentItem.word.word.toLowerCase() : '';

    answerEl.innerHTML = session.scrambleSlots.map((slot, idx) => {
      if (!slot) {
        return `<span class="sc-slot" aria-label="Empty slot ${idx + 1}"></span>`;
      }
      let extraClass = 'filled';
      if (grading === 'skip') extraClass = 'wrong';
      else if (grading) {
        extraClass = slot.ch === expected[idx] ? 'ok' : 'wrong';
      } else if (slot.hinted) {
        extraClass = 'filled hinted';
      }
      const ch = grading === 'skip' ? expected[idx] : slot.ch;
      return `<button type="button" class="sc-slot ${extraClass}" data-slot-idx="${idx}" ${session.answered ? 'disabled' : ''} aria-label="Remove letter ${escapeHtml(ch)}">${escapeHtml(ch)}</button>`;
    }).join('');

    bankEl.innerHTML = session.scrambleBank.map((tile) => `
      <button type="button" class="sc-bank-tile ${tile.used ? 'used' : ''}" data-bank-id="${tile.id}" ${tile.used || session.answered ? 'disabled' : ''} aria-label="Use letter ${escapeHtml(tile.ch)}">${escapeHtml(tile.ch)}</button>
    `).join('');

    if (!session.answered) {
      answerEl.querySelectorAll('[data-slot-idx]').forEach((btn) => {
        btn.addEventListener('click', () => removeScrambleSlot(Number(btn.dataset.slotIdx)));
      });
      bankEl.querySelectorAll('[data-bank-id]').forEach((btn) => {
        btn.addEventListener('click', () => placeScrambleTile(Number(btn.dataset.bankId)));
      });
    }
  }

  function placeScrambleTile(bankId) {
    if (session.answered || exerciseMode !== 'scramble') return;
    const tile = session.scrambleBank.find((t) => t.id === bankId && !t.used);
    const emptyIdx = session.scrambleSlots.findIndex((s) => s === null);
    if (!tile || emptyIdx === -1) return;
    tile.used = true;
    session.scrambleSlots[emptyIdx] = { bankId: tile.id, ch: tile.ch, hinted: false };
    renderScramble();
  }

  function removeScrambleSlot(slotIdx) {
    if (session.answered || exerciseMode !== 'scramble') return;
    const slot = session.scrambleSlots[slotIdx];
    if (!slot || slot.hinted) return;
    const tile = session.scrambleBank.find((t) => t.id === slot.bankId);
    if (tile) tile.used = false;
    session.scrambleSlots[slotIdx] = null;
    renderScramble();
  }

  function shuffleScrambleBank() {
    if (session.answered || exerciseMode !== 'scramble') return;
    session.scrambleBank = shuffle(session.scrambleBank);
    renderScramble();
  }

  function clearScramble() {
    if (session.answered || exerciseMode !== 'scramble') return;
    session.scrambleSlots.forEach((slot, idx) => {
      if (slot && !slot.hinted) {
        const tile = session.scrambleBank.find((t) => t.id === slot.bankId);
        if (tile) tile.used = false;
        session.scrambleSlots[idx] = null;
      }
    });
    renderScramble();
  }

  function hintScrambleLetter() {
    if (!session.currentItem || session.answered || exerciseMode !== 'scramble') return;
    const expected = session.currentItem.word.word.toLowerCase();
    const targetIdx = session.scrambleSlots.findIndex((slot, idx) => !slot || slot.ch !== expected[idx]);
    if (targetIdx === -1) return;

    const needed = expected[targetIdx];
    // Free whatever is currently in targetIdx
    const prev = session.scrambleSlots[targetIdx];
    if (prev) {
      const prevTile = session.scrambleBank.find((t) => t.id === prev.bankId);
      if (prevTile) prevTile.used = false;
      session.scrambleSlots[targetIdx] = null;
    }

    // Grab matching tile from unused bank (or steal from another wrong slot)
    let tile = session.scrambleBank.find((t) => !t.used && t.ch === needed);
    if (!tile) {
      const wrongIdx = session.scrambleSlots.findIndex(
        (slot, idx) => slot && !slot.hinted && slot.ch === needed && expected[idx] !== needed
      );
      if (wrongIdx !== -1) {
        const stolen = session.scrambleSlots[wrongIdx];
        tile = session.scrambleBank.find((t) => t.id === stolen.bankId);
        if (tile) tile.used = false;
        session.scrambleSlots[wrongIdx] = null;
      }
    }
    if (!tile) return;

    tile.used = true;
    session.scrambleSlots[targetIdx] = { bankId: tile.id, ch: tile.ch, hinted: true };
    session.hintsUsed.add('scramble');
    renderScramble();
  }

  function renderMissingLetters(w) {
    session.missingIndices = buildMissingIndices(w.word, w.difficulty);
    const missingSet = new Set(session.missingIndices);

    $('missing-pos').textContent = w.pos;
    $('missing-def').textContent = w.definition;
    $('missing-instruction').textContent =
      `Fill in the ${session.missingIndices.length} missing letter${session.missingIndices.length === 1 ? '' : 's'}`;

    const container = $('missing-tiles');
    container.innerHTML = w.word
      .split('')
      .map((ch, idx) => {
        if (!missingSet.has(idx)) {
          return `<span class="ml-tile ml-tile-given" aria-hidden="true">${escapeHtml(ch)}</span>`;
        }
        return `<input
          type="text"
          class="ml-tile ml-tile-input"
          data-ml-idx="${idx}"
          maxlength="1"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="none"
          spellcheck="false"
          inputmode="text"
          aria-label="Missing letter at position ${idx + 1}"
        />`;
      })
      .join('');

    const inputs = Array.from(container.querySelectorAll('.ml-tile-input'));
    inputs.forEach((inp, pos) => {
      inp.addEventListener('input', () => {
        const val = inp.value.replace(/[^a-zA-Z]/g, '').slice(-1).toLowerCase();
        inp.value = val;
        if (val && pos + 1 < inputs.length) {
          // Jump to next empty blank (or immediate next)
          const nextEmpty = inputs.slice(pos + 1).find((el) => !el.value) || inputs[pos + 1];
          nextEmpty.focus();
        }
      });

      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !inp.value && pos > 0) {
          e.preventDefault();
          inputs[pos - 1].focus();
          inputs[pos - 1].value = '';
        } else if (e.key === 'ArrowLeft' && pos > 0) {
          e.preventDefault();
          inputs[pos - 1].focus();
        } else if (e.key === 'ArrowRight' && pos + 1 < inputs.length) {
          e.preventDefault();
          inputs[pos + 1].focus();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (session.answered) advanceWord();
          else checkAnswer(false);
        }
      });
    });

    if (inputs.length) {
      setTimeout(() => inputs[0].focus(), 80);
    }
  }

  function revealOneMissingLetter() {
    if (!session.currentItem || session.answered || exerciseMode !== 'missing') return;
    const w = session.currentItem.word.word;
    const inputs = Array.from($('missing-tiles').querySelectorAll('.ml-tile-input'));
    const targetInput = inputs.find((inp) => {
      const idx = Number(inp.dataset.mlIdx);
      return inp.value.toLowerCase() !== w[idx].toLowerCase();
    });

    if (!targetInput) return;
    const idx = Number(targetInput.dataset.mlIdx);
    targetInput.value = w[idx].toLowerCase();
    targetInput.classList.add('revealed');
    session.hintsUsed.add('letter');

    // Move focus to next empty blank if any
    const nextEmpty = inputs.find((inp) => !inp.value);
    if (nextEmpty) nextEmpty.focus();
    else $('btn-check-missing').focus();
  }

  function setExerciseMode(mode) {
    if (exerciseMode === mode) return;
    exerciseMode = mode;
    syncModeTabsUI();
    if (session.active && session.currentItem && !session.answered) {
      loadCurrentCard();
    }
  }

  function loadCurrentCard() {
    if (session.index >= session.queue.length) {
      showSessionSummary();
      return;
    }

    const item = session.queue[session.index];
    session.currentItem = item;
    session.hintsUsed = new Set();
    session.answered = false;

    const w = item.word;
    const deck = deckMap[w.deck];
    const progress = store.getWordProgress(w.id);
    const settings = store.getSettings();

    syncModeTabsUI();

    // Header progress
    const total = session.queue.length;
    const pct = (session.index / total) * 100;
    $('session-progress-fill').style.width = `${pct}%`;
    $('session-progress-bar').setAttribute('aria-valuenow', String(Math.round(pct)));
    $('session-counter').textContent = `${session.index + 1}/${total}`;

    // Meta
    $('practice-category').textContent = item.isRetry
      ? `Retry · ${deck.name}`
      : deck.name;
    $('practice-difficulty').textContent = w.difficulty;
    $('accent-badge').textContent = settings.accent === 'en-GB' ? 'UK' : 'US';

    const bmBtn = $('practice-bookmark');
    bmBtn.classList.toggle('active', Boolean(progress.bookmarked));

    // Reset hints
    document.querySelectorAll('.hint-chip').forEach((btn) => btn.classList.remove('used'));
    $('hints-panel').innerHTML = '';
    $('hints-panel').classList.add('hidden');

    // Reset feedback
    $('feedback-panel').classList.add('hidden');
    $('feedback-panel').classList.remove('correct', 'wrong');

    // Toggle active mode UI
    const isListen = exerciseMode === 'listen';
    const isMissing = exerciseMode === 'missing';
    const isScramble = exerciseMode === 'scramble';
    const isQuiz = exerciseMode === 'quiz';
    $('spell-form').classList.toggle('hidden', !isListen);
    $('missing-letters-box').classList.toggle('hidden', !isMissing);
    $('scramble-box').classList.toggle('hidden', !isScramble);
    $('quiz-box').classList.toggle('hidden', !isQuiz);

    if (isListen) {
      const input = $('spell-input');
      input.value = '';
      input.disabled = false;
      $('btn-clear-input').classList.add('hidden');
      setTimeout(() => input.focus(), 80);
    } else if (isMissing) {
      renderMissingLetters(w);
      $('btn-check-missing').classList.remove('hidden');
      $('btn-reveal-letter').classList.remove('hidden');
      $('btn-skip-missing').classList.remove('hidden');
    } else if (isScramble) {
      initScramble(w);
    } else {
      initQuiz(w);
    }

    // Scroll top
    $('main-content').scrollTop = 0;

    // Auto pronounce
    if (settings.autoSpeak) {
      setTimeout(() => {
        if (session.currentItem === item && !session.answered) {
          speakCurrentWord(0.92);
        }
      }, 220);
    }
  }

  function revealHint(type) {
    if (!session.currentItem || session.answered) return;
    const w = session.currentItem.word;

    if (session.hintsUsed.has(type)) return;
    session.hintsUsed.add(type);
    $(`hint-btn-${type}`).classList.add('used');

    const panel = $('hints-panel');
    panel.classList.remove('hidden');

    const row = document.createElement('div');
    row.className = 'hint-item';

    if (type === 'definition') {
      row.innerHTML = `<span class="hint-label">Definition (${escapeHtml(w.pos)})</span>${escapeHtml(w.definition)}`;
    } else if (type === 'sentence') {
      row.innerHTML = `<span class="hint-label">In a sentence</span>“${escapeHtml(w.sentence)}”`;
    } else if (type === 'pattern') {
      const pattern = buildPattern(w.word);
      row.innerHTML = `<span class="hint-label">Pattern (${w.word.length} letters)</span><span class="pattern-display">${escapeHtml(pattern)}</span>`;
    } else if (type === 'tip') {
      row.innerHTML = `<span class="hint-label">Memory tip</span>${escapeHtml(w.tip)}`;
    }

    panel.appendChild(row);
  }

  // ============ Letter-by-Letter Diff (LCS alignment) ============
  function computeLetterDiff(attempt, target) {
    const a = attempt.toLowerCase();
    const b = target.toLowerCase();
    const m = a.length;
    const n = b.length;

    // DP matrix for LCS length
    const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (a[i] === b[j]) dp[i][j] = 1 + dp[i + 1][j + 1];
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const tiles = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) {
        tiles.push({ ch: b[j], kind: 'ok' });
        i += 1;
        j += 1;
      } else if (dp[i][j + 1] >= dp[i + 1][j]) {
        tiles.push({ ch: b[j], kind: 'miss' });
        j += 1;
      } else {
        tiles.push({ ch: a[i], kind: 'extra' });
        i += 1;
      }
    }
    while (j < n) {
      tiles.push({ ch: b[j], kind: 'miss' });
      j += 1;
    }
    while (i < m) {
      tiles.push({ ch: a[i], kind: 'extra' });
      i += 1;
    }
    return tiles;
  }

  // ============ Check Answer ============
  function checkAnswer(skip = false) {
    if (!session.currentItem || session.answered) return;

    const item = session.currentItem;
    const w = item.word;
    const isMissingMode = exerciseMode === 'missing';
    const isScrambleMode = exerciseMode === 'scramble';
    const isQuizMode = exerciseMode === 'quiz';

    let raw = '';
    let missingInputs = [];

    if (isQuizMode) {
      raw = skip ? '' : (session.quizSelected || '');
      if (!skip && !raw) return;
    } else if (isScrambleMode) {
      const anyEmpty = session.scrambleSlots.some((s) => s === null);
      if (!skip && anyEmpty) {
        const ansWrap = $('scramble-answer');
        ansWrap.classList.remove('shake');
        void ansWrap.offsetWidth;
        ansWrap.classList.add('shake');
        showToast('Place all letters before checking.', 1800);
        return;
      }
      raw = session.scrambleSlots.map((s) => (s ? s.ch : '')).join('');
    } else if (isMissingMode) {
      missingInputs = Array.from($('missing-tiles').querySelectorAll('.ml-tile-input'));
      const anyEmpty = missingInputs.some((inp) => !inp.value.trim());

      if (!skip && anyEmpty) {
        const tilesWrap = $('missing-tiles');
        tilesWrap.classList.remove('shake');
        void tilesWrap.offsetWidth;
        tilesWrap.classList.add('shake');
        const firstEmpty = missingInputs.find((inp) => !inp.value.trim());
        if (firstEmpty) firstEmpty.focus();
        showToast('Fill in all missing letters first.', 1800);
        return;
      }

      // Reconstruct full word from given tiles + typed inputs
      const chars = w.word.split('');
      missingInputs.forEach((inp) => {
        const idx = Number(inp.dataset.mlIdx);
        chars[idx] = inp.value.trim().toLowerCase();
      });
      raw = chars.join('');
    } else {
      const inputEl = $('spell-input');
      raw = inputEl.value.trim();

      if (!skip && !raw) {
        const wrap = $('input-wrap');
        wrap.classList.remove('shake');
        void wrap.offsetWidth;
        wrap.classList.add('shake');
        inputEl.focus();
        return;
      }
    }

    const settings = store.getSettings();
    const cleaned = raw.toLowerCase().replace(/\s+/g, '');
    const expected = w.word.toLowerCase();
    const alternates = settings.allowVariants && Array.isArray(w.alternates)
      ? w.alternates.map((alt) => alt.toLowerCase())
      : [];

    let isCorrect = false;
    let matchedVariant = null;

    if (!skip) {
      if (cleaned === expected) {
        isCorrect = true;
      } else if (alternates.includes(cleaned)) {
        isCorrect = true;
        matchedVariant = cleaned;
      }
    }

    const usedHint = session.hintsUsed.size > 0;
    session.answered = true;

    if (isQuizMode) {
      renderQuizOptions(true);
      $('btn-skip-quiz').classList.add('hidden');
    } else if (isScrambleMode) {
      renderScramble(skip ? 'skip' : (isCorrect ? 'ok' : 'checked'));
      $('btn-check-scramble').classList.add('hidden');
      $('btn-skip-scramble').classList.add('hidden');
      $('btn-scramble-shuffle').classList.add('hidden');
      $('btn-scramble-clear').classList.add('hidden');
      $('btn-scramble-hint').classList.add('hidden');
    } else if (isMissingMode) {
      missingInputs.forEach((inp) => {
        const idx = Number(inp.dataset.mlIdx);
        inp.disabled = true;
        const ok = inp.value.trim().toLowerCase() === expected[idx];
        inp.classList.remove('revealed');
        inp.classList.add(skip ? 'wrong' : (ok || isCorrect) ? 'ok' : 'wrong');
        if (skip) inp.value = expected[idx];
      });
    } else {
      $('spell-input').disabled = true;
    }

    // Record spaced-repetition attempt (only count daily stats on original card, not in-session retry)
    store.recordAttempt(w.id, isCorrect, usedHint, !item.isRetry);

    // Track session summary per word
    if (!session.results.has(w.id)) {
      session.results.set(w.id, {
        word: w,
        firstTryCorrect: isCorrect,
        usedHint,
        attempts: 1
      });
    } else {
      session.results.get(w.id).attempts += 1;
    }

    // Requeue once if wrong on first try
    let requeued = false;
    if (!isCorrect && !item.isRetry && !session.requeuedIds.has(w.id)) {
      session.requeuedIds.add(w.id);
      const insertAt = Math.min(session.queue.length, session.index + 3);
      session.queue.splice(insertAt, 0, { word: w, isRetry: true });
      requeued = true;
    }

    // Feedback audio chime
    audio.playChime(isCorrect ? 'correct' : 'wrong', settings.soundEffects);

    // Render feedback panel (keep colored tiles visible in Missing Letters mode!)
    $('spell-form').classList.add('hidden');
    if (isMissingMode) {
      $('btn-check-missing').classList.add('hidden');
      $('btn-reveal-letter').classList.add('hidden');
      $('btn-skip-missing').classList.add('hidden');
    }
    const panel = $('feedback-panel');
    panel.classList.remove('hidden', 'correct', 'wrong');
    panel.classList.add(isCorrect ? 'correct' : 'wrong');

    $('feedback-icon').textContent = isCorrect ? '✓' : '✕';
    if (isCorrect) {
      $('feedback-title').textContent = usedHint ? 'Correct (with hint)' : 'Clean Spell!';
    } else {
      $('feedback-title').textContent = skip ? 'Word revealed' : 'Not quite right';
    }

    $('revealed-word').textContent = w.word;
    $('revealed-phonetic').textContent = w.phonetic;
    $('revealed-pos').textContent = w.pos;

    const varNote = $('variant-note');
    if (matchedVariant) {
      varNote.textContent = `Accepted variant spelling “${matchedVariant}”.`;
      varNote.classList.remove('hidden');
    } else if (w.alternates && w.alternates.length) {
      varNote.textContent = `Also accepted (UK/US): ${w.alternates.join(', ')}`;
      varNote.classList.remove('hidden');
    } else {
      varNote.classList.add('hidden');
    }

    // Letter diff box
    const diffBox = $('diff-box');
    if (!isCorrect && !skip && cleaned) {
      const tiles = computeLetterDiff(cleaned, expected);
      $('diff-tiles').innerHTML = tiles
        .map((t) => `<span class="diff-tile ${t.kind}">${escapeHtml(t.ch)}</span>`)
        .join('');
      diffBox.classList.remove('hidden');
    } else {
      diffBox.classList.add('hidden');
    }

    $('reveal-def').textContent = w.definition;
    $('reveal-sentence').textContent = `“${w.sentence.replace('_____', w.word)}”`;
    $('reveal-tip').textContent = `Tip: ${w.tip}`;

    $('requeue-note').classList.toggle('hidden', !requeued);

    const isLast = session.index + 1 >= session.queue.length;
    $('btn-next-word').textContent = isLast ? 'View Summary →' : 'Next Word →';

    // Keep progress bar updated immediately
    const pct = ((session.index + 1) / session.queue.length) * 100;
    $('session-progress-fill').style.width = `${pct}%`;

    renderTopBar();
  }

  function advanceWord() {
    if (!session.active) return;
    audio.stop();
    session.index += 1;
    loadCurrentCard();
  }

  function showSessionSummary() {
    session.active = false;
    audio.playChime('complete', store.getSettings().soundEffects);

    $('practice-active').classList.add('hidden');
    $('practice-summary').classList.remove('hidden');
    $('session-progress-fill').style.width = '100%';
    $('session-counter').textContent = 'Done';

    const items = Array.from(session.results.values());
    const total = items.length;
    const firstTryCorrect = items.filter((r) => r.firstTryCorrect).length;
    const clean = items.filter((r) => r.firstTryCorrect && !r.usedHint).length;
    const acc = total > 0 ? Math.round((firstTryCorrect / total) * 100) : 0;

    $('sum-accuracy').textContent = `${acc}%`;
    $('sum-correct').textContent = `${firstTryCorrect}/${total}`;
    $('sum-clean').textContent = String(clean);

    if (acc >= 90) {
      $('summary-title').textContent = 'Outstanding precision!';
      $('summary-sub').textContent = 'Your spelling recall is razor-sharp today.';
    } else if (acc >= 70) {
      $('summary-title').textContent = 'Solid session!';
      $('summary-sub').textContent = 'Keep revisiting missed words to lock them in.';
    } else {
      $('summary-title').textContent = 'Good practice round!';
      $('summary-sub').textContent = 'Every tough word gets easier on the next recall.';
    }

    $('summary-words').innerHTML = items.map((r) => `
      <div class="sum-word-row">
        <div class="sum-word-main">
          <button type="button" class="sum-play-btn" data-sum-play="${r.word.id}" aria-label="Pronounce ${escapeHtml(r.word.word)}">
            <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
          </button>
          <span class="sum-word-left">${escapeHtml(r.word.word)}</span>
        </div>
        <span class="sum-word-status ${r.firstTryCorrect ? 'ok' : 'miss'}">
          ${r.firstTryCorrect ? (r.usedHint ? 'Hint used' : 'Clean') : 'Missed'}
        </span>
      </div>
    `).join('');

    $('summary-words').querySelectorAll('[data-sum-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = words.find((x) => x.id === btn.dataset.sumPlay);
        if (w) {
          const ok = audio.speak(w.word, { accent: store.getSettings().accent, rate: 0.9, button: btn });
          if (!ok) showToast('Speech synthesis unavailable in this browser.');
        }
      });
    });

    const missedWords = items.filter((r) => !r.firstTryCorrect).map((r) => r.word);
    const retryBtn = $('btn-retry-missed');
    if (missedWords.length > 0) {
      retryBtn.classList.remove('hidden');
      retryBtn.textContent = `Practice Missed (${missedWords.length})`;
      retryBtn.onclick = () => beginSession(missedWords, 'custom');
    } else {
      retryBtn.classList.add('hidden');
    }
  }

  function exitPractice() {
    audio.stop();
    session.active = false;
    switchTab('home');
  }

  // ============ Alphabet Learning Section ============
  function getSelectedAlpha() {
    return alphabet.find((a) => a.letter === alphaSelected) || alphabet[0];
  }

  function renderAlphabet() {
    const learnedCount = store.getLearnedLetters().length;
    const pct = Math.round((learnedCount / alphabet.length) * 100);
    $('alpha-progress-text').textContent = `${learnedCount} of ${alphabet.length} letters learned`;
    $('alpha-progress-fill').style.width = `${pct}%`;

    const entry = getSelectedAlpha();
    const idx = alphabet.findIndex((a) => a.letter === entry.letter);
    const isVowel = entry.type === 'vowel';
    const isLearned = store.isLetterLearned(entry.letter);

    $('alpha-big-tile').classList.toggle('vowel', isVowel);
    $('alpha-upper').textContent = entry.letter;
    $('alpha-lower').textContent = entry.lower;

    const badge = $('alpha-type-badge');
    badge.textContent = isVowel ? 'Vowel' : 'Consonant';
    badge.classList.toggle('vowel', isVowel);

    $('alpha-index-badge').textContent = `${idx + 1} / ${alphabet.length}`;
    $('alpha-ipa').textContent = entry.ipa;
    $('alpha-phonetic-name').textContent = `“${entry.phoneticName}”`;
    $('alpha-sound-guide').textContent = entry.soundGuide;
    $('alpha-tip-text').textContent = entry.tip;

    const exWrap = $('alpha-examples');
    exWrap.innerHTML = entry.examples.map((ex) => `
      <button type="button" class="alpha-ex-card" data-ex-word="${escapeHtml(ex.word)}" aria-label="Hear ${escapeHtml(ex.word)}">
        <span class="alpha-ex-word">${escapeHtml(ex.word)}</span>
        <span class="alpha-ex-ipa">${escapeHtml(ex.phonetic)}</span>
        <span class="alpha-ex-sound">${escapeHtml(ex.sound)}</span>
      </button>
    `).join('');

    exWrap.querySelectorAll('[data-ex-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ok = audio.speak(btn.dataset.exWord, { accent: store.getSettings().accent, rate: 0.88 });
        if (!ok) showToast('Speech synthesis unavailable in this browser.');
      });
    });

    const learnedBtn = $('btn-alpha-learned');
    learnedBtn.classList.toggle('learned', isLearned);
    learnedBtn.textContent = isLearned ? '✓ Learned' : 'Mark Learned';

    $('btn-alpha-prev').disabled = idx === 0;
    $('btn-alpha-next').disabled = idx === alphabet.length - 1;

    renderAlphabetGrid();
  }

  function renderAlphabetGrid() {
    const filtered = alphabet.filter((item) => {
      if (alphaFilter === 'vowel') return item.type === 'vowel';
      if (alphaFilter === 'consonant') return item.type === 'consonant';
      if (alphaFilter === 'unlearned') return !store.isLetterLearned(item.letter);
      return true;
    });

    const grid = $('alpha-grid');
    if (!filtered.length) {
      grid.innerHTML = `<div class="deck-empty" style="grid-column:1/-1;">All 26 letters marked learned!</div>`;
      return;
    }

    grid.innerHTML = filtered.map((item) => {
      const isVowel = item.type === 'vowel';
      const isActive = item.letter === alphaSelected;
      const isLearned = store.isLetterLearned(item.letter);
      return `
        <button type="button" class="alpha-tile ${isVowel ? 'vowel' : ''} ${isActive ? 'active' : ''}" data-alpha="${item.letter}" aria-label="Letter ${item.letter}">
          ${isVowel && !isLearned ? '<span class="alpha-tile-vowel-dot" aria-hidden="true"></span>' : ''}
          ${isLearned ? '<span class="alpha-tile-check" aria-hidden="true">✓</span>' : ''}
          <span class="alpha-tile-main">${item.letter}${item.lower}</span>
          <span class="alpha-tile-sub">${escapeHtml(item.phoneticName.split(' ')[0])}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-alpha]').forEach((tile) => {
      tile.addEventListener('click', () => {
        stopAlphabetTour();
        alphaSelected = tile.dataset.alpha;
        renderAlphabet();
        audio.speak(alphaSelected, { accent: store.getSettings().accent, rate: 0.85 });
      });
    });
  }

  function stepAlphabet(delta) {
    stopAlphabetTour();
    const idx = alphabet.findIndex((a) => a.letter === alphaSelected);
    const nextIdx = Math.max(0, Math.min(alphabet.length - 1, idx + delta));
    alphaSelected = alphabet[nextIdx].letter;
    renderAlphabet();
    audio.speak(alphaSelected, { accent: store.getSettings().accent, rate: 0.85 });
  }

  function stopAlphabetTour() {
    alphaTourRunning = false;
    clearTimeout(alphaTourTimer);
    alphaTourTimer = null;
    const lbl = $('btn-play-az-label');
    if (lbl) lbl.textContent = 'Play A–Z';
  }

  function startAlphabetTour() {
    if (!audio.isSupported()) {
      showToast('Speech synthesis is unavailable in this browser.');
      return;
    }
    alphaTourRunning = true;
    $('btn-play-az-label').textContent = 'Stop';
    let idx = 0;

    const playNext = () => {
      if (!alphaTourRunning || idx >= alphabet.length) {
        stopAlphabetTour();
        return;
      }
      const currentIdx = idx;
      let advanced = false;
      const entry = alphabet[currentIdx];
      alphaSelected = entry.letter;
      renderAlphabet();
      const firstEx = entry.examples[0].word;
      audio.speak(`${entry.letter}. For ${firstEx}.`, {
        accent: store.getSettings().accent,
        rate: 0.9,
        onStateChange: (speaking) => {
          if (!speaking && !advanced && alphaTourRunning) {
            advanced = true;
            idx = currentIdx + 1;
            alphaTourTimer = setTimeout(playNext, 350);
          }
        }
      });
    };

    playNext();
  }

  // ============ Word Bank ============
  function initBankDeckFilters() {
    const container = $('bank-deck-filters');
    const pills = [
      `<button class="filter-pill filter-pill-sub active" data-deck="all">All decks</button>`,
      ...decks.map(
        (d) => `<button class="filter-pill filter-pill-sub" data-deck="${d.id}">${escapeHtml(d.name)}</button>`
      )
    ];
    container.innerHTML = pills.join('');
    container.querySelectorAll('.filter-pill-sub').forEach((btn) => {
      btn.addEventListener('click', () => {
        bankDeck = btn.dataset.deck;
        container.querySelectorAll('.filter-pill-sub').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderBank();
      });
    });
  }

  function getFilteredBankWords() {
    const q = bankSearch.trim().toLowerCase();
    return words.filter((w) => {
      if (bankDeck !== 'all' && w.deck !== bankDeck) return false;
      const st = store.getWordStatus(w.id);
      const p = store.getWordProgress(w.id);
      if (bankStatus === 'due' && !store.isDue(w.id)) return false;
      if (bankStatus === 'weak' && st !== 'weak') return false;
      if (bankStatus === 'bookmarked' && !p.bookmarked) return false;
      if (bankStatus === 'mastered' && st !== 'mastered') return false;

      if (q) {
        const hay = `${w.word} ${w.definition} ${w.sentence} ${deckMap[w.deck].name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function formatSentenceHtml(w, maskWord = false) {
    const replacement = maskWord
      ? '_____'
      : `<strong class="word-example-hl">${escapeHtml(w.word)}</strong>`;
    return `“${escapeHtml(w.sentence).replace('_____', replacement)}”`;
  }

  function stopBankPlayAll() {
    bankPlayAllRunning = false;
    clearTimeout(bankPlayAllTimer);
    bankPlayAllTimer = null;
    const lbl = $('btn-bank-play-label');
    if (lbl) lbl.textContent = 'Play All';
    document.querySelectorAll('.word-card.playing-now').forEach((el) => el.classList.remove('playing-now'));
  }

  function startBankPlayAll() {
    if (!audio.isSupported()) {
      showToast('Speech synthesis unavailable in this browser.');
      return;
    }
    if (!bankFilteredWords.length) return;

    bankPlayAllRunning = true;
    $('btn-bank-play-label').textContent = 'Stop';
    let idx = 0;

    const playNext = () => {
      if (!bankPlayAllRunning || idx >= bankFilteredWords.length) {
        stopBankPlayAll();
        return;
      }
      const currentIdx = idx;
      let advanced = false;
      const w = bankFilteredWords[currentIdx];

      document.querySelectorAll('.word-card.playing-now').forEach((el) => el.classList.remove('playing-now'));
      const card = document.querySelector(`[data-card-id="${w.id}"]`);
      const playBtn = document.querySelector(`[data-play="${w.id}"]`);
      if (card) {
        card.classList.add('playing-now');
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      audio.speak(w.word, {
        accent: store.getSettings().accent,
        rate: 0.9,
        button: playBtn,
        onStateChange: (speaking) => {
          if (!speaking && !advanced && bankPlayAllRunning) {
            advanced = true;
            idx = currentIdx + 1;
            bankPlayAllTimer = setTimeout(playNext, 550);
          }
        }
      });
    };

    playNext();
  }

  function renderBank() {
    stopBankPlayAll();
    bankFilteredWords = getFilteredBankWords();
    $('bank-count').textContent = `${bankFilteredWords.length} word${bankFilteredWords.length === 1 ? '' : 's'}`;

    const practiceFilteredBtn = $('btn-practice-filtered');
    practiceFilteredBtn.classList.toggle('hidden', bankFilteredWords.length === 0);
    $('btn-bank-play-all').classList.toggle('hidden', bankFilteredWords.length === 0);

    const list = $('word-list');
    if (!bankFilteredWords.length) {
      list.innerHTML = `<div class="empty-state">No words match your current filter.</div>`;
      return;
    }

    list.innerHTML = bankFilteredWords.map((w) => {
      const p = store.getWordProgress(w.id);
      const st = store.getWordStatus(w.id);
      const deck = deckMap[w.deck];
      const stLabel =
        st === 'mastered' ? 'Mastered' :
        st === 'weak' ? 'Weak' :
        st === 'learning' ? 'Learning' : 'New';

      return `
        <article class="word-card" data-card-id="${w.id}">
          <div class="word-card-head">
            <button class="word-play-btn" data-play="${w.id}" type="button" aria-label="Pronounce ${escapeHtml(w.word)}">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
            </button>
            <div class="word-head-main">
              <div class="word-top">
                <span class="word-title ${bankHideWords ? 'blurred' : ''}" data-peek="${w.id}">${escapeHtml(w.word)}</span>
                <span class="word-pos">${escapeHtml(w.pos)}</span>
              </div>
              <span class="word-phonetic">${escapeHtml(w.phonetic)}</span>
            </div>
            <button class="bookmark-btn ${p.bookmarked ? 'active' : ''}" data-bm="${w.id}" type="button" aria-label="Bookmark word">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
          </div>

          <div class="word-meaning-row">
            <span class="word-meta-label">Meaning</span>${escapeHtml(w.definition)}
          </div>

          <div class="word-example-box">
            <p class="word-example-text" data-sent-for="${w.id}">${formatSentenceHtml(w, bankHideWords)}</p>
            <button class="word-sent-btn" data-play-sent="${w.id}" type="button" aria-label="Hear example sentence">
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
              Listen
            </button>
          </div>

          <div class="word-card-foot">
            <div class="word-tags">
              <span class="status-dot-pill ${st}">${stLabel}</span>
              <span class="status-dot-pill">${escapeHtml(deck.name)}</span>
            </div>
            <div class="word-foot-right">
              <button class="word-mini-audio" data-play-slow="${w.id}" type="button" title="Hear slowly">Slow</button>
              <button class="word-mini-audio" data-spell-word="${w.id}" type="button" title="Hear letters spelled aloud">Spell</button>
              <button class="word-tip-btn" data-tip-toggle="${w.id}" type="button">Tip</button>
            </div>
          </div>

          <div class="word-tip-box hidden" id="word-tip-${w.id}">
            <strong>Spelling tip:</strong> ${escapeHtml(w.tip)}
          </div>
        </article>
      `;
    }).join('');

    list.querySelectorAll('[data-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopBankPlayAll();
        const w = words.find((x) => x.id === btn.dataset.play);
        if (w) {
          const ok = audio.speak(w.word, { accent: store.getSettings().accent, rate: 0.9, button: btn });
          if (!ok) showToast('Speech synthesis unavailable in this browser.');
        }
      });
    });

    list.querySelectorAll('[data-play-slow]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopBankPlayAll();
        const w = words.find((x) => x.id === btn.dataset.playSlow);
        if (w) {
          const ok = audio.speak(w.word, { accent: store.getSettings().accent, rate: 0.58, button: btn });
          if (!ok) showToast('Speech synthesis unavailable in this browser.');
        }
      });
    });

    list.querySelectorAll('[data-spell-word]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopBankPlayAll();
        const w = words.find((x) => x.id === btn.dataset.spellWord);
        if (w) {
          const ok = audio.spellAloud(w.word, { accent: store.getSettings().accent, button: btn });
          if (!ok) showToast('Speech synthesis unavailable in this browser.');
        }
      });
    });

    list.querySelectorAll('[data-play-sent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopBankPlayAll();
        const w = words.find((x) => x.id === btn.dataset.playSent);
        if (w) {
          const full = w.sentence.replace('_____', w.word);
          const ok = audio.speak(full, { accent: store.getSettings().accent, rate: 0.92, button: btn });
          if (!ok) showToast('Speech synthesis unavailable in this browser.');
        }
      });
    });

    list.querySelectorAll('[data-tip-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(`word-tip-${btn.dataset.tipToggle}`);
        if (!box) return;
        const hidden = box.classList.toggle('hidden');
        btn.textContent = hidden ? 'Tip' : 'Hide tip';
      });
    });

    list.querySelectorAll('[data-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const active = store.toggleBookmark(btn.dataset.bm);
        btn.classList.toggle('active', active);
        if (bankStatus === 'bookmarked' && !active) renderBank();
      });
    });

    list.querySelectorAll('[data-peek]').forEach((el) => {
      el.addEventListener('click', () => {
        if (!bankHideWords) return;
        const revealed = el.classList.toggle('peek');
        const id = el.dataset.peek;
        const w = words.find((x) => x.id === id);
        const sentEl = list.querySelector(`[data-sent-for="${id}"]`);
        if (w && sentEl) {
          sentEl.innerHTML = formatSentenceHtml(w, !revealed);
        }
      });
    });
  }

  // ============ Stats & Settings ============
  function renderStats() {
    renderTopBar();
    const counts = store.getCounts(words);
    const acc = store.getAccuracy();
    const settings = store.getSettings();

    $('stat-streak').textContent = String(store.getStreak());
    $('stat-mastered').textContent = String(counts.mastered);
    $('stat-accuracy').textContent = acc === null ? '—' : `${acc}%`;
    $('stat-total').textContent = String(store.state.totals.attempts);

    // 7-day chart
    const days = store.getLast7Days();
    const weekTotal = days.reduce((s, d) => s + d.practiced, 0);
    const maxVal = Math.max(settings.dailyGoal, ...days.map((d) => d.practiced), 1);
    $('week-total-label').textContent = `${weekTotal} word${weekTotal === 1 ? '' : 's'}`;

    $('week-chart').innerHTML = days.map((d) => {
      const h = d.practiced > 0 ? Math.max(8, Math.round((d.practiced / maxVal) * 100)) : 0;
      return `
        <div class="bar-col ${d.isToday ? 'today' : ''}">
          <span class="bar-val">${d.practiced || ''}</span>
          <div class="bar-track">
            <div class="bar-fill" style="height:${h}%"></div>
          </div>
          <span class="bar-day">${d.label}</span>
        </div>
      `;
    }).join('');

    // Deck mastery bars
    $('mastery-list').innerHTML = decks.map((deck) => {
      const deckWords = words.filter((w) => w.deck === deck.id);
      const mastered = deckWords.filter((w) => store.getWordStatus(w.id) === 'mastered').length;
      const pct = Math.round((mastered / deckWords.length) * 100);
      return `
        <div class="mastery-row">
          <div class="mastery-row-top">
            <span>${escapeHtml(deck.name)}</span>
            <span>${mastered}/${deckWords.length} · ${pct}%</span>
          </div>
          <div class="mastery-track">
            <div class="mastery-fill" style="width:${pct}%; background:${deck.color};"></div>
          </div>
        </div>
      `;
    }).join('');

    // Sync settings UI
    document.querySelectorAll('[data-accent]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accent === settings.accent);
    });
    $('voice-status-label').textContent = audio.getVoiceLabel(settings.accent);
    $('setting-daily-goal').value = String(settings.dailyGoal);
    $('setting-session-size').value = String(settings.sessionSize);
    $('setting-auto-speak').checked = settings.autoSpeak;
    $('setting-sound-fx').checked = settings.soundEffects;
    $('setting-variants').checked = settings.allowVariants;

    // Sync account row
    const user = store.getUser();
    if (user) {
      $('account-name-label').textContent = user.name;
      $('account-email-label').textContent = user.email;
      $('btn-account-action').textContent = 'Sign Out';
    } else {
      $('account-name-label').textContent = 'Guest Learner';
      $('account-email-label').textContent = 'Progress stored locally on this device';
      $('btn-account-action').textContent = 'Log In';
    }
  }

  // ============ Wire Events ============
  function bindEvents() {
    // Scroll shadow on header
    $('main-content').addEventListener('scroll', (e) => {
      $('top-bar').classList.toggle('scrolled', e.target.scrollTop > 6);
    });

    // Bottom navigation
    document.querySelectorAll('.nav-item').forEach((item) => {
      item.addEventListener('click', () => switchTab(item.dataset.tab));
    });

    // Theme
    $('theme-toggle').addEventListener('click', toggleTheme);

    // Home actions
    $('home-avatar-btn').addEventListener('click', () => switchTab('stats'));
    $('btn-open-alphabet').addEventListener('click', () => switchTab('alphabet'));
    $('btn-start-daily').addEventListener('click', () => {
      exerciseMode = 'listen';
      startSmartSession();
    });
    $('btn-start-missing').addEventListener('click', () => {
      exerciseMode = 'missing';
      startSmartSession();
    });
    $('btn-start-scramble').addEventListener('click', () => {
      exerciseMode = 'scramble';
      startSmartSession();
    });
    $('btn-start-quiz').addEventListener('click', () => {
      exerciseMode = 'quiz';
      startSmartSession();
    });

    // Practice mode switcher & Missing Letters / Scramble / Quiz controls
    document.querySelectorAll('[data-exercise-mode]').forEach((tab) => {
      tab.addEventListener('click', () => setExerciseMode(tab.dataset.exerciseMode));
    });
    $('btn-check-missing').addEventListener('click', () => checkAnswer(false));
    $('btn-reveal-letter').addEventListener('click', revealOneMissingLetter);
    $('btn-skip-missing').addEventListener('click', () => checkAnswer(true));
    $('btn-check-scramble').addEventListener('click', () => checkAnswer(false));
    $('btn-skip-scramble').addEventListener('click', () => checkAnswer(true));
    $('btn-scramble-shuffle').addEventListener('click', shuffleScrambleBank);
    $('btn-scramble-clear').addEventListener('click', clearScramble);
    $('btn-scramble-hint').addEventListener('click', hintScrambleLetter);
    $('btn-skip-quiz').addEventListener('click', () => checkAnswer(true));

    // Alphabet view actions
    $('btn-alpha-say').addEventListener('click', () => {
      const entry = getSelectedAlpha();
      const ok = audio.speak(entry.letter, { accent: store.getSettings().accent, rate: 0.85 });
      if (!ok) showToast('Speech synthesis unavailable in this browser.');
    });

    $('btn-alpha-sound').addEventListener('click', () => {
      const entry = getSelectedAlpha();
      const ok = audio.speak(entry.spokenText, { accent: store.getSettings().accent, rate: 0.88 });
      if (!ok) showToast('Speech synthesis unavailable in this browser.');
    });

    $('btn-alpha-prev').addEventListener('click', () => stepAlphabet(-1));
    $('btn-alpha-next').addEventListener('click', () => stepAlphabet(1));

    $('btn-alpha-learned').addEventListener('click', () => {
      const nowLearned = store.toggleLetterLearned(alphaSelected);
      renderAlphabet();
      showToast(nowLearned ? `Marked “${alphaSelected}” as learned` : `Unmarked “${alphaSelected}”`, 1500);
    });

    $('btn-play-az').addEventListener('click', () => {
      if (alphaTourRunning) stopAlphabetTour();
      else startAlphabetTour();
    });

    document.querySelectorAll('#alpha-filters [data-alpha-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        alphaFilter = btn.dataset.alphaFilter;
        document.querySelectorAll('#alpha-filters [data-alpha-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderAlphabetGrid();
      });
    });
    $('btn-review-weak').addEventListener('click', startWeakSession);

    $('btn-focus-due').addEventListener('click', () => {
      const dueWords = words.filter((w) => store.isDue(w.id));
      if (!dueWords.length) {
        showToast('No words due for review right now!');
        return;
      }
      beginSession(shuffle(dueWords).slice(0, 15), 'custom');
    });

    $('btn-focus-weak').addEventListener('click', startWeakSession);

    $('btn-focus-saved').addEventListener('click', () => {
      const saved = words.filter((w) => store.getWordProgress(w.id).bookmarked);
      if (!saved.length) {
        showToast('Bookmark words during practice or in the Word Bank.');
        return;
      }
      beginSession(shuffle(saved).slice(0, 15), 'custom');
    });

    $('wotd-play').addEventListener('click', () => {
      const wotd = getWordOfTheDay();
      const ok = audio.speak(wotd.word, { accent: store.getSettings().accent, rate: 0.9, button: $('wotd-play') });
      if (!ok) showToast('Speech synthesis unavailable in this browser.');
    });

    $('wotd-practice').addEventListener('click', () => {
      beginSession([getWordOfTheDay()], 'custom');
    });

    document.querySelectorAll('#home-cat-filters [data-cat-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        homeCatFilter = btn.dataset.catFilter;
        document.querySelectorAll('#home-cat-filters [data-cat-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderHome();
      });
    });

    // Practice controls
    $('btn-exit-practice').addEventListener('click', exitPractice);
    $('btn-speak-word').addEventListener('click', () => speakCurrentWord(0.92));
    $('btn-speak-slow').addEventListener('click', () => speakCurrentWord(0.6));
    $('btn-speak-sentence').addEventListener('click', speakCurrentSentence);
    $('btn-spell-aloud').addEventListener('click', () => {
      if (session.currentItem) {
        audio.spellAloud(session.currentItem.word.word, {
          accent: store.getSettings().accent,
          onStateChange: setSpeakerAnimating
        });
      }
    });

    $('practice-bookmark').addEventListener('click', () => {
      if (!session.currentItem) return;
      const active = store.toggleBookmark(session.currentItem.word.id);
      $('practice-bookmark').classList.toggle('active', active);
      showToast(active ? 'Saved to bookmarks' : 'Removed from bookmarks', 1600);
    });

    document.querySelectorAll('.hint-chip').forEach((btn) => {
      btn.addEventListener('click', () => revealHint(btn.dataset.hint));
    });

    const input = $('spell-input');
    input.addEventListener('input', () => {
      $('btn-clear-input').classList.toggle('hidden', !input.value);
    });
    $('btn-clear-input').addEventListener('click', () => {
      input.value = '';
      $('btn-clear-input').classList.add('hidden');
      input.focus();
    });

    $('spell-form').addEventListener('submit', (e) => {
      e.preventDefault();
      checkAnswer(false);
    });
    $('btn-skip-word').addEventListener('click', () => checkAnswer(true));
    $('btn-next-word').addEventListener('click', advanceWord);

    // Summary actions
    $('btn-practice-again').addEventListener('click', () => {
      if (session.mode === 'deck' && session.deckId) {
        startDeckSession(session.deckId);
      } else {
        startSmartSession();
      }
    });
    $('btn-summary-home').addEventListener('click', () => switchTab('home'));

    // Global keyboard shortcuts during practice
    document.addEventListener('keydown', (e) => {
      if (currentTab !== 'practice' || !session.active) return;
      if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        speakCurrentWord(0.92);
        return;
      }
      if (e.key === 'Enter' && session.answered && !$('feedback-panel').classList.contains('hidden')) {
        e.preventDefault();
        advanceWord();
        return;
      }
      if (exerciseMode === 'quiz' && !session.answered) {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = map[e.key.toLowerCase()];
        if (idx !== undefined && session.quizOptions[idx]) {
          e.preventDefault();
          session.quizSelected = session.quizOptions[idx];
          checkAnswer(false);
        }
        return;
      }
      if (exerciseMode === 'scramble' && !session.answered) {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (e.key === 'Enter') {
          e.preventDefault();
          checkAnswer(false);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          for (let i = session.scrambleSlots.length - 1; i >= 0; i--) {
            if (session.scrambleSlots[i] && !session.scrambleSlots[i].hinted) {
              removeScrambleSlot(i);
              break;
            }
          }
        } else if (/^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const ch = e.key.toLowerCase();
          const tile = session.scrambleBank.find((t) => !t.used && t.ch === ch);
          if (tile) {
            e.preventDefault();
            placeScrambleTile(tile.id);
          }
        }
      }
    });

    // Bank controls
    $('bank-search').addEventListener('input', (e) => {
      bankSearch = e.target.value;
      renderBank();
    });

    $('btn-toggle-blur').addEventListener('click', () => {
      bankHideWords = !bankHideWords;
      const btn = $('btn-toggle-blur');
      btn.classList.toggle('active', bankHideWords);
      btn.textContent = bankHideWords ? 'Show words' : 'Hide words';
      renderBank();
    });

    document.querySelectorAll('#bank-status-filters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        bankStatus = btn.dataset.filter;
        document.querySelectorAll('#bank-status-filters .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderBank();
      });
    });

    $('btn-practice-filtered').addEventListener('click', () => {
      if (bankFilteredWords.length) {
        beginSession(shuffle(bankFilteredWords).slice(0, 15), 'custom');
      }
    });

    $('btn-bank-play-all').addEventListener('click', () => {
      if (bankPlayAllRunning) {
        stopBankPlayAll();
        audio.stop();
      } else {
        startBankPlayAll();
      }
    });

    // Settings
    document.querySelectorAll('[data-accent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.updateSetting('accent', btn.dataset.accent);
        document.querySelectorAll('[data-accent]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        $('voice-status-label').textContent = audio.getVoiceLabel(btn.dataset.accent);
        showToast(`Accent set to ${btn.dataset.accent === 'en-GB' ? 'British (UK)' : 'American (US)'}`);
      });
    });

    $('btn-test-voice').addEventListener('click', () => {
      const accent = store.getSettings().accent;
      const ok = audio.speak('accommodate', { accent, rate: 0.9, button: $('btn-test-voice') });
      if (!ok) showToast('Speech synthesis unavailable in this browser.');
    });

    $('setting-daily-goal').addEventListener('change', (e) => {
      store.updateSetting('dailyGoal', Number(e.target.value));
      renderStats();
    });

    $('setting-session-size').addEventListener('change', (e) => {
      store.updateSetting('sessionSize', Number(e.target.value));
    });

    $('setting-auto-speak').addEventListener('change', (e) => {
      store.updateSetting('autoSpeak', e.target.checked);
    });

    $('setting-sound-fx').addEventListener('change', (e) => {
      store.updateSetting('soundEffects', e.target.checked);
    });

    $('setting-variants').addEventListener('change', (e) => {
      store.updateSetting('allowVariants', e.target.checked);
    });

    // Welcome screen & Auth screen (Log In / Register)
    $('btn-welcome-start').addEventListener('click', () => openAuthScreen('register'));
    $('btn-welcome-login').addEventListener('click', () => openAuthScreen('login'));
    $('btn-auth-back').addEventListener('click', closeAuthScreen);

    document.querySelectorAll('[data-auth-mode]').forEach((tab) => {
      tab.addEventListener('click', () => setAuthMode(tab.dataset.authMode));
    });
    $('link-to-register').addEventListener('click', () => setAuthMode('register'));
    $('link-to-login').addEventListener('click', () => setAuthMode('login'));

    document.querySelectorAll('.pw-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inputEl = $(btn.dataset.pwTarget);
        const showing = inputEl.type === 'text';
        inputEl.type = showing ? 'password' : 'text';
        btn.textContent = showing ? 'Show' : 'Hide';
        btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
      });
    });

    $('btn-auth-guest').addEventListener('click', () => {
      store.completeOnboarding();
      closeAuthScreen();
      hideWelcome();
      renderHome();
      showToast('Exploring as Guest Learner');
    });

    $('btn-account-action').addEventListener('click', () => {
      if (store.getUser()) {
        store.signOut();
        showToast('Signed out.');
        showWelcome();
      } else {
        openAuthScreen('login');
      }
    });

    $('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = $('login-email').value.trim();
      const password = $('login-password').value;
      const errEl = $('login-error');

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = 'Please enter a valid email address.';
        errEl.classList.remove('hidden');
        $('login-email').focus();
        return;
      }
      if (!password) {
        errEl.textContent = 'Please enter your password.';
        errEl.classList.remove('hidden');
        $('login-password').focus();
        return;
      }

      const res = await store.authenticate({ email, password });
      if (!res.ok) {
        errEl.textContent = res.error;
        errEl.classList.remove('hidden');
        return;
      }

      errEl.classList.add('hidden');
      closeAuthScreen();
      hideWelcome();
      renderHome();
      if (currentTab === 'stats') renderStats();
      showToast(`Welcome back, ${res.user.name.split(' ')[0]}!`);
    });

    $('register-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = $('reg-name').value.trim();
      const email = $('reg-email').value.trim();
      const password = $('reg-password').value;
      const confirm = $('reg-confirm').value;
      const errEl = $('register-error');

      if (!name) {
        errEl.textContent = 'Please enter your full name.';
        errEl.classList.remove('hidden');
        $('reg-name').focus();
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = 'Please enter a valid email address.';
        errEl.classList.remove('hidden');
        $('reg-email').focus();
        return;
      }
      if (password.length < 6) {
        errEl.textContent = 'Password must be at least 6 characters long.';
        errEl.classList.remove('hidden');
        $('reg-password').focus();
        return;
      }
      if (password !== confirm) {
        errEl.textContent = 'Passwords do not match.';
        errEl.classList.remove('hidden');
        $('reg-confirm').focus();
        return;
      }

      const res = await store.registerAccount({ name, email, password });
      if (!res.ok) {
        errEl.textContent = res.error;
        errEl.classList.remove('hidden');
        return;
      }

      errEl.classList.add('hidden');
      closeAuthScreen();
      hideWelcome();
      renderHome();
      if (currentTab === 'stats') renderStats();
      showToast(`Account created — welcome, ${res.user.name.split(' ')[0]}!`);
    });

    // Reset modal
    $('btn-reset-progress').addEventListener('click', () => {
      $('modal-backdrop').classList.remove('hidden');
    });
    $('modal-cancel').addEventListener('click', () => {
      $('modal-backdrop').classList.add('hidden');
    });
    $('modal-backdrop').addEventListener('click', (e) => {
      if (e.target === $('modal-backdrop')) $('modal-backdrop').classList.add('hidden');
    });
    $('modal-confirm').addEventListener('click', () => {
      store.reset();
      $('modal-backdrop').classList.add('hidden');
      renderStats();
      showToast('Progress cleared.');
    });

    // PWA install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $('install-row').classList.remove('hidden');
    });

    $('btn-install-app').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      $('install-row').classList.add('hidden');
    });
  }

  // ============ Welcome & Auth Screen ============
  function showWelcome() {
    const el = $('welcome-screen');
    el.classList.remove('hidden', 'exit');
  }

  function hideWelcome() {
    const el = $('welcome-screen');
    if (el.classList.contains('hidden')) return;
    el.classList.add('exit');
    setTimeout(() => {
      el.classList.add('hidden');
      el.classList.remove('exit');
    }, 360);
  }

  function setAuthMode(mode) {
    const isLogin = mode === 'login';
    $('tab-login').classList.toggle('active', isLogin);
    $('tab-login').setAttribute('aria-selected', String(isLogin));
    $('tab-register').classList.toggle('active', !isLogin);
    $('tab-register').setAttribute('aria-selected', String(!isLogin));

    $('login-form').classList.toggle('hidden', !isLogin);
    $('register-form').classList.toggle('hidden', isLogin);
    $('login-error').classList.add('hidden');
    $('register-error').classList.add('hidden');

    $('auth-heading').textContent = isLogin ? 'Welcome back' : 'Create your account';
    $('auth-subtitle').textContent = isLogin
      ? 'Log in to continue your spelling practice.'
      : 'Save your streak, bookmarks, and mastery progress.';

    setTimeout(() => {
      const target = isLogin ? $('login-email') : $('reg-name');
      if (target) target.focus();
    }, 60);
  }

  function openAuthScreen(mode = 'login') {
    $('login-form').reset();
    $('register-form').reset();
    document.querySelectorAll('.pw-toggle').forEach((btn) => {
      const inputEl = $(btn.dataset.pwTarget);
      if (inputEl) inputEl.type = 'password';
      btn.textContent = 'Show';
      btn.setAttribute('aria-label', 'Show password');
    });
    $('auth-screen').classList.remove('hidden');
    setAuthMode(mode);
  }

  function closeAuthScreen() {
    $('auth-screen').classList.add('hidden');
  }

  // ============ Splash Screen ============
  function initSplash() {
    const splash = $('splash-screen');
    if (!splash) {
      if (!store.isOnboarded()) showWelcome();
      return;
    }

    // Prepare welcome screen behind splash so transition is seamless
    if (!store.isOnboarded()) {
      showWelcome();
    }

    let dismissed = false;
    let timer = null;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(timer);
      document.removeEventListener('keydown', dismiss);
      splash.classList.add('exit');
      setTimeout(() => {
        splash.remove();
      }, 520);
    };

    timer = setTimeout(dismiss, 2450);
    splash.addEventListener('click', dismiss, { once: true });
    document.addEventListener('keydown', dismiss);
  }

  // ============ Init ============
  function init() {
    applyTheme(store.getSettings().theme);
    initBankDeckFilters();
    bindEvents();
    renderHome();
    initSplash();

    // Register service worker for offline PWA support
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
