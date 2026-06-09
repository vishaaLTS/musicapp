/* ═══════════════════════════════════════════════════════════════
   SwaraSadhana — State & Data Management
   Manages: user profile, progress, achievements, streaks, XP
   ═══════════════════════════════════════════════════════════════ */

const SS = (() => {
  'use strict';

  const STORAGE_KEY = 'swarasadhana_v1';

  // ── Default State ──────────────────────────────────────────
  const DEFAULT_STATE = {
    user: null,          // logged-in user
    users: {},           // all registered users (keyed by email)
    currentUser: null,   // email of logged-in user
  };

  // Default user profile template
  const USER_TEMPLATE = (name, email, instrument, level) => ({
    name, email, instrument, level,
    avatar: '🎵',
    createdAt: Date.now(),
    lastSeen: Date.now(),

    // XP & Levels
    xp: 0,
    appLevel: 1,

    // Streaks
    streak: 0,
    longestStreak: 0,
    lastPracticeDate: null,

    // Module & Lesson Progress
    currentModule: 0,
    currentLesson: 0,
    completedLessons: [],  // array of "moduleIndex-lessonIndex"
    lessonScores: {},      // "m-l" => { pitchAccuracy, rhythmAccuracy, quizScore, completedAt }

    // Practice sessions
    sessions: [],          // { date, durationMin, pitchAccuracy, module, lesson }
    totalPracticeMin: 0,

    // Daily Tasks
    dailyTaskDate: null,
    dailyTasksDone: [],    // indices of completed tasks today

    // Achievements
    unlockedAchievements: [],
    seenAchievements: [],

    // Trainer data
    pitchSessions: [],     // { date, note, accuracy, shruti }
    talaSessions: [],      // { date, tala, accuracy, bpm }

    // Settings
    shruti: 'C',
    selectedInstrument: instrument,
    theme: 'dark',
    language: 'en',
    notifications: true,
  });

  // ── Load / Save ────────────────────────────────────────────
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { ...DEFAULT_STATE };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  }

  let _state = load();

  // ── Public API ─────────────────────────────────────────────
  const api = {

    // --- Auth ---
    register(name, email, password, instrument, level) {
      _state = load();
      if (_state.users[email]) throw new Error('Email already registered');
      const user = USER_TEMPLATE(name, email, instrument, level);
      user.passwordHash = btoa(password); // simple obfuscation (not real security)
      _state.users[email] = user;
      _state.currentUser = email;
      save(_state);
      return user;
    },

    login(email, password) {
      _state = load();
      const user = _state.users[email];
      if (!user) throw new Error('No account found with that email');
      if (user.passwordHash !== btoa(password)) throw new Error('Incorrect password');
      user.lastSeen = Date.now();
      _state.currentUser = email;
      save(_state);
      return user;
    },

    logout() {
      _state.currentUser = null;
      save(_state);
    },

    isLoggedIn() {
      _state = load();
      return !!_state.currentUser && !!_state.users[_state.currentUser];
    },

    getUser() {
      _state = load();
      if (!_state.currentUser) return null;
      return _state.users[_state.currentUser] || null;
    },

    // --- Update user field ---
    updateUser(updates) {
      _state = load();
      if (!_state.currentUser) return;
      Object.assign(_state.users[_state.currentUser], updates);
      save(_state);
    },

    // --- XP & Level ---
    addXP(amount) {
      _state = load();
      if (!_state.currentUser) return { levelUp: false, newLevel: 1 };
      const user = _state.users[_state.currentUser];
      const oldLevel = user.appLevel;
      user.xp += amount;
      // Level thresholds: 100, 250, 500, 900, 1400, 2000, 2700, ...
      const thresholds = [0,100,250,500,900,1400,2000,2700,3600,4600,5800,7200,8800,10600,12600,15000];
      let newLevel = 1;
      for (let i = thresholds.length - 1; i >= 0; i--) {
        if (user.xp >= thresholds[i]) { newLevel = i + 1; break; }
      }
      user.appLevel = newLevel;
      save(_state);
      return { levelUp: newLevel > oldLevel, newLevel, xp: user.xp };
    },

    getXPForLevel(level) {
      const t = [0,100,250,500,900,1400,2000,2700,3600,4600,5800,7200,8800,10600,12600,15000];
      return { current: t[Math.min(level-1, t.length-1)], next: t[Math.min(level, t.length-1)] };
    },

    // --- Streak ---
    updateStreak() {
      _state = load();
      if (!_state.currentUser) return;
      const user = _state.users[_state.currentUser];
      const today = new Date().toDateString();
      if (user.lastPracticeDate === today) return user.streak;

      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (user.lastPracticeDate === yesterday) {
        user.streak++;
      } else {
        user.streak = 1;
      }
      user.longestStreak = Math.max(user.longestStreak, user.streak);
      user.lastPracticeDate = today;
      save(_state);
      return user.streak;
    },

    // --- Lesson Progress ---
    completeLesson(moduleIdx, lessonIdx, scores) {
      _state = load();
      if (!_state.currentUser) return;
      const user = _state.users[_state.currentUser];
      const key = `${moduleIdx}-${lessonIdx}`;
      if (!user.completedLessons.includes(key)) {
        user.completedLessons.push(key);
      }
      user.lessonScores[key] = { ...scores, completedAt: Date.now() };

      // Advance current lesson/module
      const curriculum = window.CURRICULUM || [];
      const module = curriculum[moduleIdx];
      if (module) {
        if (lessonIdx + 1 < module.lessons.length) {
          if (moduleIdx === user.currentModule && lessonIdx >= user.currentLesson) {
            user.currentLesson = lessonIdx + 1;
          }
        } else if (moduleIdx === user.currentModule) {
          if (moduleIdx + 1 < curriculum.length) {
            user.currentModule = moduleIdx + 1;
            user.currentLesson = 0;
          }
        }
      }
      save(_state);
    },

    isLessonCompleted(moduleIdx, lessonIdx) {
      const user = api.getUser();
      return user ? user.completedLessons.includes(`${moduleIdx}-${lessonIdx}`) : false;
    },

    isLessonUnlocked(moduleIdx, lessonIdx) {
      const user = api.getUser();
      if (!user) return false;
      if (moduleIdx === 0 && lessonIdx === 0) return true;
      if (moduleIdx < user.currentModule) return true;
      if (moduleIdx === user.currentModule && lessonIdx <= user.currentLesson) return true;
      return false;
    },

    getModuleProgress(moduleIdx) {
      const user = api.getUser();
      if (!user) return 0;
      const curriculum = window.CURRICULUM || [];
      const module = curriculum[moduleIdx];
      if (!module) return 0;
      const total = module.lessons.length;
      const done = module.lessons.filter((_, i) => user.completedLessons.includes(`${moduleIdx}-${i}`)).length;
      return total > 0 ? Math.round((done / total) * 100) : 0;
    },

    // --- Practice Sessions ---
    addPracticeSession(session) {
      _state = load();
      if (!_state.currentUser) return;
      const user = _state.users[_state.currentUser];
      user.sessions.push({ ...session, date: new Date().toDateString() });
      if (user.sessions.length > 90) user.sessions = user.sessions.slice(-90);
      user.totalPracticeMin = (user.totalPracticeMin || 0) + (session.durationMin || 0);
      save(_state);
    },

    // --- Daily Tasks ---
    getDailyTasks() {
      const user = api.getUser();
      if (!user) return [];
      const today = new Date().toDateString();
      // Reset daily tasks if new day
      if (user.dailyTaskDate !== today) {
        api.updateUser({ dailyTaskDate: today, dailyTasksDone: [] });
      }
      return generateDailyTasks(user);
    },

    completeDailyTask(idx) {
      _state = load();
      if (!_state.currentUser) return;
      const user = _state.users[_state.currentUser];
      if (!user.dailyTasksDone.includes(idx)) {
        user.dailyTasksDone.push(idx);
      }
      save(_state);
    },

    completeDailyTaskByType(type) {
      _state = load();
      if (!_state.currentUser) return { completed: false };
      const user = _state.users[_state.currentUser];
      const today = new Date().toDateString();
      if (user.dailyTaskDate !== today) {
        user.dailyTaskDate = today;
        user.dailyTasksDone = [];
      }
      const tasks = generateDailyTasks(user);
      const taskIdx = tasks.findIndex(t => t.type === type);
      if (taskIdx !== -1 && !user.dailyTasksDone.includes(taskIdx)) {
        user.dailyTasksDone.push(taskIdx);
        save(_state);
        const xpResult = api.addXP(task.xp);
        return { completed: true, xp: task.xp, levelUp: xpResult.levelUp, newLevel: xpResult.newLevel, title: task.title };
      }
      save(_state);
      return { completed: false };
    },

    // --- Achievements ---
    unlockAchievement(id) {
      _state = load();
      if (!_state.currentUser) return false;
      const user = _state.users[_state.currentUser];
      if (user.unlockedAchievements.includes(id)) return false;
      user.unlockedAchievements.push(id);
      save(_state);
      return true;
    },

    checkAchievements() {
      const user = api.getUser();
      if (!user) return [];
      const newlyUnlocked = [];
      ACHIEVEMENT_DEFS.forEach(ach => {
        if (!user.unlockedAchievements.includes(ach.id) && ach.condition(user)) {
          if (api.unlockAchievement(ach.id)) {
            newlyUnlocked.push(ach);
          }
        }
      });
      return newlyUnlocked;
    },

    // --- Pitch / Tala sessions ---
    addPitchSession(session) {
      _state = load();
      if (!_state.currentUser) return;
      const user = _state.users[_state.currentUser];
      user.pitchSessions = user.pitchSessions || [];
      user.pitchSessions.push({ ...session, date: new Date().toISOString() });
      if (user.pitchSessions.length > 30) user.pitchSessions = user.pitchSessions.slice(-30);
      save(_state);
    },

    addTalaSession(session) {
      _state = load();
      if (!_state.currentUser) return;
      const user = _state.users[_state.currentUser];
      user.talaSessions = user.talaSessions || [];
      user.talaSessions.push({ ...session, date: new Date().toISOString() });
      if (user.talaSessions.length > 30) user.talaSessions = user.talaSessions.slice(-30);
      save(_state);
    },

    // --- Settings ---
    setSetting(key, value) {
      api.updateUser({ [key]: value });
    },

    getSetting(key, defaultVal) {
      const user = api.getUser();
      return user ? (user[key] ?? defaultVal) : defaultVal;
    },

  };

  // ── Daily Task Generator ────────────────────────────────────
  function generateDailyTasks(user) {
    const curriculum = window.CURRICULUM || [];
    const m = Math.min(user.currentModule, curriculum.length - 1);
    const tasks = [
      {
        id: 0,
        icon: '🎵',
        title: 'Pitch Trainer',
        description: 'Practice 5 swaras in the pitch trainer',
        xp: 20,
        type: 'pitch',
        action: 'pitch-trainer',
      },
      {
        id: 1,
        icon: '🥁',
        title: 'Tala Practice',
        description: `Keep Adi tala for 2 minutes`,
        xp: 15,
        type: 'tala',
        action: 'tala-trainer',
      },
      {
        id: 2,
        icon: '📖',
        title: 'Complete a Lesson',
        description: curriculum[m] ? `Study: ${curriculum[m].title}` : 'Complete any lesson',
        xp: 30,
        type: 'lesson',
        action: 'modules',
      },
    ];
    return tasks;
  }

  // ── Achievement Definitions ─────────────────────────────────
  const ACHIEVEMENT_DEFS = [
    { id: 'first_lesson',    icon: '🌟', name: 'First Step',       desc: 'Complete your first lesson',              xp: 50,  condition: u => u.completedLessons.length >= 1 },
    { id: 'streak_3',        icon: '🔥', name: 'On Fire',          desc: '3-day practice streak',                   xp: 30,  condition: u => u.streak >= 3 },
    { id: 'streak_7',        icon: '🌠', name: 'Saptha Swara',     desc: '7-day practice streak',                   xp: 100, condition: u => u.streak >= 7 },
    { id: 'streak_30',       icon: '👑', name: 'Mastery Crown',    desc: '30-day practice streak',                  xp: 500, condition: u => u.streak >= 30 },
    { id: 'lessons_5',       icon: '📚', name: 'Eager Learner',    desc: 'Complete 5 lessons',                      xp: 75,  condition: u => u.completedLessons.length >= 5 },
    { id: 'lessons_10',      icon: '🎓', name: 'Diligent Student', desc: 'Complete 10 lessons',                     xp: 150, condition: u => u.completedLessons.length >= 10 },
    { id: 'lessons_25',      icon: '🏛️', name: 'Scholar',         desc: 'Complete 25 lessons',                     xp: 300, condition: u => u.completedLessons.length >= 25 },
    { id: 'module1_done',    icon: '🎸', name: 'Foundation Built', desc: 'Complete Module 1: Foundation',           xp: 200, condition: u => (u.currentModule || 0) >= 1 },
    { id: 'module2_done',    icon: '🎶', name: 'Geetham Singer',   desc: 'Complete Module 2: Geethams',             xp: 300, condition: u => (u.currentModule || 0) >= 2 },
    { id: 'module3_done',    icon: '🥁', name: 'Rhythm Keeper',    desc: 'Complete Module 3: Alankarams',           xp: 400, condition: u => (u.currentModule || 0) >= 3 },
    { id: 'module4_done',    icon: '🎻', name: 'Varnam Master',    desc: 'Complete Module 4: Varnams',              xp: 600, condition: u => (u.currentModule || 0) >= 4 },
    { id: 'xp_500',         icon: '⭐', name: 'Rising Star',      desc: 'Earn 500 XP',                             xp: 50,  condition: u => u.xp >= 500 },
    { id: 'xp_2000',        icon: '💫', name: 'Music Devotee',    desc: 'Earn 2000 XP',                            xp: 100, condition: u => u.xp >= 2000 },
    { id: 'perfect_pitch',  icon: '🎯', name: 'Perfect Pitch',    desc: 'Score 95%+ in pitch trainer',             xp: 100, condition: u => (u.pitchSessions||[]).some(s => s.accuracy >= 95) },
    { id: 'tala_master',    icon: '⏱️', name: 'Tala Keeper',      desc: 'Score 90%+ in tala trainer',              xp: 80,  condition: u => (u.talaSessions||[]).some(s => s.accuracy >= 90) },
    { id: 'practice_60',    icon: '⏰', name: 'Hour Practiced',    desc: 'Practice for 60 total minutes',           xp: 100, condition: u => (u.totalPracticeMin || 0) >= 60 },
    { id: 'practice_300',   icon: '🕐', name: 'Dedicated',        desc: 'Practice for 300 total minutes',          xp: 200, condition: u => (u.totalPracticeMin || 0) >= 300 },
    { id: 'level_5',        icon: '🏅', name: 'Level 5',          desc: 'Reach App Level 5',                       xp: 100, condition: u => u.appLevel >= 5 },
    { id: 'level_10',       icon: '🏆', name: 'Level 10',         desc: 'Reach App Level 10',                      xp: 300, condition: u => u.appLevel >= 10 },
    { id: 'all_tasks',      icon: '✅', name: 'Full Day',         desc: 'Complete all daily tasks in one day',     xp: 50,  condition: u => (u.dailyTasksDone||[]).length >= 3 },
  ];

  // Expose achievements for other modules
  api.ACHIEVEMENTS = ACHIEVEMENT_DEFS;

  return api;
})();

// Make globally available
window.SS = SS;
