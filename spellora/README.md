# Spellora

A mobile-first Progressive Web App (PWA) for exam & academic English spelling practice. Works 100% offline with zero build steps or external dependencies.

## Features
- **Listen & Spell Practice**: Web Speech API audio pronunciation with normal speed, **Slow 0.6×**, **In sentence**, and post-answer **Spell aloud** playback.
- **US / UK Accent Support**: Switch between American (`en-US`) and British (`en-GB`) pronunciation voices and optionally accept variant spellings (e.g., `maneuver` / `manoeuvre`).
- **Progressive Hints**: Optional **Definition**, **Sentence**, **Pattern**, and **Tip** hints — answering without hints earns **Clean Spell** mastery credit.
- **Letter-by-Letter Diff**: Misspelled attempts show exact character-level alignment (matching, missing, and extra/wrong letters).
- **Spaced Repetition & Auto-Retry**: Missed words return once later in the same session and are prioritized in future reviews.
- **135 Curated Words across 9 Categories**: 3 Skill Levels (**Beginner**, **Intermediate**, **Advanced**) plus 6 Topic Categories (Common Demons, Academic Core, Silent Letters, Double Letters, Loanwords, and SAT / GRE Elite).
- **Word Bank**: Search, filter by status/deck, bookmark tricky words, tap to hear, and toggle **Hide words** to self-test.
- **Daily Goal, Streak & Dark Mode**: Persistent local progress with a 7-day activity chart and deck mastery bars.

## How to Run Locally
Open a terminal in `c:\WR file\spellora` and serve it with Node.js (or any static server):

```powershell
npx --yes serve .
```

Or simply open `index.html` directly in Chrome/Edge for a quick preview (note: offline Service Worker caching and PWA install require `http://localhost` or `https://`).

## Install on Phone
1. Host the `spellora` folder on any static host (GitHub Pages, Netlify, Cloudflare Pages, or Vercel).
2. Open the HTTPS URL on your phone:
   - **Android (Chrome)**: Tap the menu → **Install app** / **Add to Home screen**.
   - **iOS (Safari)**: Tap **Share** → **Add to Home Screen**.
