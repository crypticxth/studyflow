/**
 * ═══════════════════════════════════════════════════════════════════════════
 * StudyFlow – Progress Tracking Module
 * Persists all user progress, XP, achievements, and streaks to localStorage.
 * ═══════════════════════════════════════════════════════════════════════════
 */

const STORAGE_KEY = 'matheTrainer';

// ═══════════════════════════════════════════════════════════════════════════
// XP & LEVEL SYSTEM
// ═══════════════════════════════════════════════════════════════════════════

/** XP awarded per correct answer by difficulty. */
const XP_TABLE = { leicht: 10, mittel: 25, schwer: 50 };

/** Bonus XP per streak level (capped). */
const STREAK_XP_BONUS = 3;
const STREAK_XP_CAP = 30;

/**
 * Computes the player's level from total XP.
 * Formula: level n requires n*(n+1)*50 total XP.
 * Level 1: 0, Level 2: 100, Level 3: 300, Level 5: 1000, Level 10: 5500
 */
export function getLevel(xp) {
  // Solve n*(n+1)*50 <= xp → n <= (-1 + sqrt(1 + xp/12.5)) / 2
  let level = 1;
  while (getLevelThreshold(level + 1) <= xp) level++;
  return level;
}

/** Total XP required to reach a given level. */
export function getLevelThreshold(level) {
  return level * (level - 1) * 50;
}

/**
 * Returns detailed level progress info.
 * @param {number} xp
 * @returns {{ level, currentXP, neededXP, percent, totalXP }}
 */
export function getLevelProgress(xp) {
  const level = getLevel(xp);
  const currentThreshold = getLevelThreshold(level);
  const nextThreshold = getLevelThreshold(level + 1);
  const currentXP = xp - currentThreshold;
  const neededXP = nextThreshold - currentThreshold;
  return {
    level,
    currentXP,
    neededXP,
    percent: Math.min(100, Math.round((currentXP / neededXP) * 100)),
    totalXP: xp,
  };
}

/**
 * Awards XP and returns result including whether a level-up occurred.
 * @returns {{ xpGained, newTotalXP, oldLevel, newLevel, leveledUp }}
 */
export function awardXP(progress, difficulty, streak) {
  const base = XP_TABLE[difficulty] || 10;
  const streakBonus = Math.min(streak * STREAK_XP_BONUS, STREAK_XP_CAP);
  const xpGained = base + streakBonus;
  const oldLevel = getLevel(progress.xp || 0);
  progress.xp = (progress.xp || 0) + xpGained;
  const newLevel = getLevel(progress.xp);
  saveProgress(progress);
  return {
    xpGained,
    newTotalXP: progress.xp,
    oldLevel,
    newLevel,
    leveledUp: newLevel > oldLevel,
  };
}


// ═══════════════════════════════════════════════════════════════════════════
// DAILY STREAK
// ═══════════════════════════════════════════════════════════════════════════

function getDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10); // YYYY-MM-DD
}

/**
 * Updates the daily practice streak. Call on each practice session.
 * @returns {{ count, isNewDay }}
 */
export function updateDailyStreak(progress) {
  if (!progress.dailyStreak) {
    progress.dailyStreak = { count: 0, lastDate: null };
  }
  const today = getDateKey();
  const last = progress.dailyStreak.lastDate;

  if (last === today) {
    // Already practiced today
    return { count: progress.dailyStreak.count, isNewDay: false };
  }

  const yesterday = getDateKey(new Date(Date.now() - 86400000));
  if (last === yesterday) {
    // Consecutive day!
    progress.dailyStreak.count += 1;
  } else if (last !== today) {
    // Streak broken or first time
    progress.dailyStreak.count = 1;
  }

  progress.dailyStreak.lastDate = today;
  saveProgress(progress);
  return { count: progress.dailyStreak.count, isNewDay: true };
}


// ═══════════════════════════════════════════════════════════════════════════
// ACHIEVEMENT SYSTEM
// ═══════════════════════════════════════════════════════════════════════════

function getTotalSolved(progress) {
  return Object.values(progress.topics).reduce((s, t) => s + (t.solved || 0), 0);
}

function getBestStreak(progress) {
  return Object.values(progress.topics).reduce((s, t) => Math.max(s, t.bestStreak || 0), 0);
}

function getHardCorrect(progress) {
  return Object.values(progress.topics).reduce(
    (s, t) => s + (t.byDifficulty?.schwer?.correct || 0), 0
  );
}

function getSubjectCorrectCount(progress, prefix) {
  return Object.keys(progress.topics)
    .filter(k => k.startsWith(prefix))
    .reduce((s, k) => s + (progress.topics[k].correct || 0), 0);
}

function getMathCorrectCount(progress) {
  const otherPrefixes = ['deutsch-', 'bio-', 'chemie-'];
  return Object.keys(progress.topics)
    .filter(k => !otherPrefixes.some(pref => k.startsWith(pref)))
    .reduce((s, k) => s + (progress.topics[k].correct || 0), 0);
}

/** Master list of all achievements. */
export const ACHIEVEMENTS = [
  // ── Task milestones ──
  { id: 'first_task', name: 'First Steps', icon: '👶', desc: 'Erste Aufgabe gelöst',
    check: p => getTotalSolved(p) >= 1 },
  { id: 'ten_tasks', name: 'Getting Started', icon: '🎯', desc: '10 Aufgaben gelöst',
    check: p => getTotalSolved(p) >= 10 },
  { id: 'fifty_tasks', name: 'Dedicated!', icon: '💪', desc: '50 Aufgaben gelöst',
    check: p => getTotalSolved(p) >= 50 },
  { id: 'hundred_tasks', name: 'Century Club', icon: '💯', desc: '100 Aufgaben gelöst',
    check: p => getTotalSolved(p) >= 100 },
  { id: 'five_hundred', name: 'Marathon Runner', icon: '🏃', desc: '500 Aufgaben gelöst',
    check: p => getTotalSolved(p) >= 500 },

  // ── Streaks ──
  { id: 'streak_5', name: 'Warm Up', icon: '🔥', desc: '5er Streak erreicht',
    check: p => getBestStreak(p) >= 5 },
  { id: 'streak_10', name: 'On Fire!', icon: '🔥', desc: '10er Streak erreicht',
    check: p => getBestStreak(p) >= 10 },
  { id: 'streak_25', name: 'Unstoppable', icon: '⚡', desc: '25er Streak erreicht',
    check: p => getBestStreak(p) >= 25 },

  // ── Topics ──
  { id: 'all_topics', name: 'Math All-Rounder', icon: '📐', desc: 'Alle 15 Mathe-Themen geübt',
    check: p => Object.keys(p.topics).filter(k => !k.startsWith('deutsch-') && !k.startsWith('bio-') && !k.startsWith('chemie-') && p.topics[k].solved > 0).length >= 15 },

  // ── Difficulty ──
  { id: 'hard_master', name: 'Hard Mode', icon: '💎', desc: '20 schwere Aufgaben richtig',
    check: p => getHardCorrect(p) >= 20 },

  // ── Exams ──
  { id: 'exam_pass', name: 'Bestanden!', icon: '🎓', desc: 'Prüfung mit 60%+ bestanden',
    check: p => (p.exams || []).some(e => e.score >= 60) },
  { id: 'exam_excellent', name: 'Excellent!', icon: '🏆', desc: 'Prüfung mit 90%+ abgeschlossen',
    check: p => (p.exams || []).some(e => e.score >= 90) },

  // ── Daily streak ──
  { id: 'daily_3', name: 'Routine', icon: '📅', desc: '3 Tage in Folge geübt',
    check: p => (p.dailyStreak?.count || 0) >= 3 },
  { id: 'daily_7', name: 'Week Warrior', icon: '🗓️', desc: '7 Tage in Folge geübt',
    check: p => (p.dailyStreak?.count || 0) >= 7 },
  { id: 'daily_30', name: 'Monthly Champ', icon: '👑', desc: '30 Tage in Folge geübt',
    check: p => (p.dailyStreak?.count || 0) >= 30 },

  // ── Levels ──
  { id: 'level_5', name: 'Level 5', icon: '⭐', desc: 'Level 5 erreicht',
    check: p => getLevel(p.xp || 0) >= 5 },
  { id: 'level_10', name: 'Level 10', icon: '🌟', desc: 'Level 10 erreicht',
    check: p => getLevel(p.xp || 0) >= 10 },
  { id: 'level_25', name: 'Grand Master', icon: '👨‍🎓', desc: 'Level 25 erreicht',
    check: p => getLevel(p.xp || 0) >= 25 },

  // ── Subject Specific ──
  { id: 'german_master', name: 'Sprachgenie', icon: '✍️', desc: '15 Deutsch-Aufgaben richtig gelöst',
    check: p => getSubjectCorrectCount(p, 'deutsch-') >= 15 },
  { id: 'bio_master', name: 'Naturforscher', icon: '🌿', desc: '15 Bio-Aufgaben richtig gelöst',
    check: p => getSubjectCorrectCount(p, 'bio-') >= 15 },
  { id: 'chemistry_master', name: 'Labor-Experte', icon: '🧪', desc: '15 Chemie-Aufgaben richtig gelöst',
    check: p => getSubjectCorrectCount(p, 'chemie-') >= 15 },
  { id: 'multi_subject', name: 'Universalgenie', icon: '🎓', desc: 'Mind. 5 richtige Antworten in 3 Fächern',
    check: p => [getMathCorrectCount(p) >= 5, getSubjectCorrectCount(p, 'deutsch-') >= 5, getSubjectCorrectCount(p, 'bio-') >= 5, getSubjectCorrectCount(p, 'chemie-') >= 5].filter(Boolean).length >= 3 }
];

/**
 * Checks all achievements and returns any newly unlocked ones.
 * @returns {object[]} Array of newly unlocked achievement objects
 */
export function checkAndAwardAchievements(progress) {
  if (!progress.achievements) progress.achievements = [];
  const newlyUnlocked = [];

  for (const ach of ACHIEVEMENTS) {
    if (progress.achievements.includes(ach.id)) continue;
    try {
      if (ach.check(progress)) {
        progress.achievements.push(ach.id);
        newlyUnlocked.push(ach);
      }
    } catch { /* ignore check errors */ }
  }

  if (newlyUnlocked.length > 0) {
    saveProgress(progress);
  }
  return newlyUnlocked;
}


// ═══════════════════════════════════════════════════════════════════════════
// BLITZ MODE HIGH SCORES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Records a blitz mode result and returns personal best info.
 */
export function recordBlitz(progress, score) {
  if (!progress.blitz) progress.blitz = { best: 0, history: [] };
  const isNewBest = score > progress.blitz.best;
  if (isNewBest) progress.blitz.best = score;
  progress.blitz.history.push({ score, date: new Date().toISOString() });
  if (progress.blitz.history.length > 50) {
    progress.blitz.history = progress.blitz.history.slice(-50);
  }
  saveProgress(progress);
  return { best: progress.blitz.best, isNewBest };
}


// ═══════════════════════════════════════════════════════════════════════════
// CORE PROGRESS FUNCTIONS (original)
// ═══════════════════════════════════════════════════════════════════════════

function createDefaultProgress() {
  return {
    topics: {},
    exams: [],
    xp: 0,
    dailyStreak: { count: 0, lastDate: null },
    achievements: [],
    blitz: { best: 0, history: [] },
    missedTasks: [], // incorrect answers queue for review
    settings: {
      examQuestionCount: 20,
      examTimeLimit: 45,
    },
  };
}

function ensureTopic(progress, topicId) {
  if (!progress.topics[topicId]) {
    progress.topics[topicId] = {
      solved: 0,
      correct: 0,
      streak: 0,
      bestStreak: 0,
      lastPracticed: null,
      byDifficulty: {
        leicht: { solved: 0, correct: 0 },
        mittel: { solved: 0, correct: 0 },
        schwer: { solved: 0, correct: 0 },
      },
    };
  }
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      const defaults = createDefaultProgress();
      return {
        ...defaults,
        ...data,
        settings: { ...defaults.settings, ...(data.settings || {}) },
        dailyStreak: { ...defaults.dailyStreak, ...(data.dailyStreak || {}) },
        blitz: { ...defaults.blitz, ...(data.blitz || {}) },
        missedTasks: data.missedTasks || []
      };
    }
  } catch (err) {
    console.warn('[progress] Failed to load from localStorage:', err);
  }
  return createDefaultProgress();
}

export function addMissedTask(progress, topicId, topicName, topicIcon, task, difficulty) {
  if (!progress.missedTasks) progress.missedTasks = [];
  
  // Prevent duplicate questions
  const exists = progress.missedTasks.some(m => m.task.question === task.question);
  if (exists) return;

  const taskCopy = {
    question: task.question,
    questionHTML: task.questionHTML || null,
    answer: task.getCorrectAnswer(), // store raw display answer as string
    options: task.options || null,
    hint: task.hint || null,
    solutionSteps: task.solutionSteps || null,
    unit: task.unit || null
  };

  progress.missedTasks.push({
    id: 'task_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    topicId,
    topicName,
    topicIcon,
    task: taskCopy,
    difficulty
  });

  // Limit size of history to prevent storage exhaustion
  if (progress.missedTasks.length > 50) {
    progress.missedTasks.shift();
  }

  saveProgress(progress);
}

export function removeMissedTask(progress, taskId) {
  if (!progress.missedTasks) return;
  progress.missedTasks = progress.missedTasks.filter(m => m.id !== taskId);
  saveProgress(progress);
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('[progress] Failed to save:', err);
  }
}

export function recordAnswer(progress, topicId, difficulty, isCorrect) {
  ensureTopic(progress, topicId);
  const t = progress.topics[topicId];
  t.solved += 1;
  t.lastPracticed = new Date().toISOString();

  if (t.byDifficulty[difficulty]) {
    t.byDifficulty[difficulty].solved += 1;
  }

  if (isCorrect) {
    t.correct += 1;
    t.streak += 1;
    if (t.streak > t.bestStreak) t.bestStreak = t.streak;
    if (t.byDifficulty[difficulty]) {
      t.byDifficulty[difficulty].correct += 1;
    }
  } else {
    t.streak = 0;
  }

  saveProgress(progress);
  const milestoneReached = isCorrect && t.streak > 0 && t.streak % 5 === 0;
  return { streak: t.streak, bestStreak: t.bestStreak, milestoneReached };
}

export function getTopicStats(progress, topicId) {
  ensureTopic(progress, topicId);
  const t = progress.topics[topicId];
  return { ...t, accuracy: t.solved > 0 ? Math.round((t.correct / t.solved) * 100) : 0 };
}

export function getOverallStats(progress) {
  let totalSolved = 0, totalCorrect = 0, bestStreak = 0;
  for (const t of Object.values(progress.topics)) {
    totalSolved += t.solved;
    totalCorrect += t.correct;
    if (t.bestStreak > bestStreak) bestStreak = t.bestStreak;
  }
  return {
    totalSolved, totalCorrect,
    accuracy: totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0,
    bestStreak,
  };
}

export function recordExam(progress, examResult) {
  progress.exams.push({ ...examResult, date: examResult.date || new Date().toISOString() });
  if (progress.exams.length > 50) progress.exams = progress.exams.slice(-50);
  saveProgress(progress);
}

export function getExamHistory(progress) {
  return [...progress.exams].reverse();
}

export function resetProgress() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
}

export function getRecommendedDifficulty(progress, topicId) {
  const stats = getTopicStats(progress, topicId);
  if (stats.solved < 5) return 'leicht';
  if (stats.accuracy >= 80) return 'schwer';
  if (stats.accuracy >= 50) return 'mittel';
  return 'leicht';
}
