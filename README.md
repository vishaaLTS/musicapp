# 🎵 SwaraSadhana — Carnatic Music Learning App

**ஸ்வர சாதனை** — Your Complete Carnatic Music Journey

A fully interactive web application to learn Carnatic music from foundation to concert level. Features real-time pitch detection, tala training, gamified learning, and a comprehensive 6-module curriculum.

## ✨ Features

- 🎤 **Real-time Pitch Detection** — YIN algorithm analyzes your voice and shows pitch accuracy
- 🥁 **Tala Trainer** — Practice 6 different talas with visual beat circles and tap accuracy scoring
- 📚 **6-Module Curriculum** — 30+ lessons covering Sarali Varisai to Manodharma
- 🏆 **Gamification** — XP system, 20+ achievements, daily tasks, streak tracking
- 🎵 **Tanpura Drone** — Built-in electronic tanpura for practice
- 📖 **Theory Reference** — Searchable ragas, talas, glossary, and 72 Melakartas
- 🎯 **Interactive Quizzes** — Knowledge checks with instant feedback
- 🌙 **Dark/Light Theme** — Beautiful UI with smooth animations
- 📱 **Responsive** — Works on desktop and mobile

## 🚀 Quick Start

### Option 1: Open directly
Simply open `index.html` in a modern browser. For best results use a local server:

```bash
npx http-server -p 3030 --cors -o
```

### Option 2: Deploy to GitHub Pages
1. Go to Settings → Pages
2. Set Source to "Deploy from a branch"
3. Select `main` branch, root `/`
4. Your app will be live at `https://yourusername.github.io/swarasadhana/`

## 🎓 Curriculum

| Module | Title | Topics |
|--------|-------|--------|
| 1 | Foundation | Saptaswaras, Sarali Varisai, Adi Tala |
| 2 | Geethams & Gitams | Ragas, Alankarams, Rupaka Tala |
| 3 | Alankarams & Jatisvaras | Sapta Tala, Konakkol, Jatisvaras |
| 4 | Varnams | Gamakas, Tana Varnams, Raga mastery |
| 5 | Kritis & Trinity | Tyagaraja, Dikshitar, Syama Sastri |
| 6 | Manodharma | Alapana, Niraval, Swarakalpana, RTP |

## 🛠️ Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript** — No frameworks, no build step
- **Web Audio API** — Pitch detection and audio synthesis
- **localStorage** — Persistent user data (no server needed)
- **YIN Algorithm** — Accurate fundamental frequency estimation

## 📁 Project Structure

```
swarasadhana/
├── index.html          # SPA shell
├── css/
│   ├── design-system.css   # Tokens, typography, utilities
│   ├── animations.css      # Confetti, spring, wave animations
│   ├── components.css      # Buttons, cards, forms, pitch meter
│   └── pages.css           # Page layouts, quiz, modal, nav
├── js/
│   ├── state.js        # Auth, XP, streak, achievements
│   ├── curriculum.js   # 6 modules, lessons, quizzes, swara data
│   ├── audio.js        # YIN pitch detection, synth, drone
│   ├── tala.js         # 6 tala definitions, beat tracking
│   ├── ui.js           # Toasts, charts, confetti, notation
│   └── app.js          # Router, nav, theme, boot
└── pages/
    ├── login.html
    ├── onboarding.html
    ├── dashboard.html
    ├── modules.html
    ├── lesson.html
    ├── pitch-trainer.html
    ├── tala-trainer.html
    ├── practice.html
    ├── achievements.html
    ├── profile.html
    └── theory.html
```

## 📜 License

MIT License — Free to use, modify, and distribute.

---

Built with ❤️ for Carnatic music students everywhere.
