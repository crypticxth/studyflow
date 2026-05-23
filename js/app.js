/**
 * ═══════════════════════════════════════════════════════════════════════════
 * StudyFlow – Main Application Controller
 * Hash-based SPA router + state management + event wiring.
 * v4.0 – Geography, Review Mode, German Fremdwörter, and Subject Stats
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ─── Generator imports (dynamic, fault-tolerant) ───────────────────────────
const GENERATOR_PATHS = [
  './generators/grundrechenarten.js',
  './generators/bruchrechnung.js',
  './generators/prozentrechnung.js',
  './generators/zinsrechnung.js',
  './generators/potenzen-wurzeln.js',
  './generators/lineare-gleichungen.js',
  './generators/quadratische-gleichungen.js',
  './generators/lineare-funktionen.js',
  './generators/quadratische-funktionen.js',
  './generators/geometrie-flaechen.js',
  './generators/geometrie-koerper.js',
  './generators/pythagoras-trigonometrie.js',
  './generators/wahrscheinlichkeit.js',
  './generators/statistik.js',
  './generators/strahlensaetze.js',
  // German, Biology, Chemistry
  './generators/deutsch-rechtschreibung.js',
  './generators/deutsch-grammatik.js',
  './generators/deutsch-zeichensetzung.js',
  './generators/bio-zellbiologie.js',
  './generators/bio-genetik.js',
  './generators/bio-oekologie.js',
  './generators/chemie-periodensystem.js',
  './generators/chemie-reaktionen.js',
  './generators/chemie-saeuren-basen.js',
  // v4.0 additions
  './generators/deutsch-fremdwoerter.js',
  './generators/erdkunde-deutschland-europa.js',
  './generators/erdkunde-plattentektonik.js',
  './generators/erdkunde-klima-oekosysteme.js',
];

const topicModules = [];

const results = await Promise.allSettled(
  GENERATOR_PATHS.map(p => import(p))
);

for (let i = 0; i < results.length; i++) {
  const r = results[i];
  if (r.status === 'fulfilled' && r.value?.default) {
    const mod = r.value.default;
    const path = GENERATOR_PATHS[i];
    
    // Inject subject category
    if (path.includes('/deutsch-')) {
      mod.subject = 'german';
    } else if (path.includes('/bio-')) {
      mod.subject = 'biology';
    } else if (path.includes('/chemie-')) {
      mod.subject = 'chemistry';
    } else if (path.includes('/erdkunde-')) {
      mod.subject = 'geography';
    } else {
      mod.subject = 'math';
    }
    
    topicModules.push(mod);
  } else if (r.status === 'rejected') {
    console.warn('[app] Failed to load generator:', r.reason);
  }
}

console.log(`[app] Loaded ${topicModules.length}/${GENERATOR_PATHS.length} generators`);

// ─── Static imports ────────────────────────────────────────────────────────
import {
  renderDashboard,
  renderPractice,
  renderFeedback,
  renderHint,
  renderSolution,
  renderExamSetup,
  renderExamQuestion,
  renderExamResults,
  renderStats,
  renderBlitzSetup,
  renderBlitzQuestion,
  updateBlitzScore,
  updateBlitzTimer,
  showBlitzFeedback,
  renderBlitzResults,
  showConfetti,
  animateStreak,
  switchView,
  updateExamTimer,
  showXPFloat,
  showLevelUp,
  showAchievementToast,
  updateLevelBar,
  updateDailyStreakBadge,
} from './ui.js';

import {
  loadProgress,
  saveProgress,
  recordAnswer,
  getTopicStats,
  getOverallStats,
  recordExam,
  getExamHistory,
  resetProgress,
  getRecommendedDifficulty,
  awardXP,
  getLevelProgress,
  updateDailyStreak,
  checkAndAwardAchievements,
  recordBlitz,
  addMissedTask,
  removeMissedTask,
} from './progress.js';

import {
  playCorrect,
  playIncorrect,
  playLevelUp,
  playAchievement,
  playCombo,
  playTick,
  toggleMute,
  isMuted,
} from './sounds.js';


// ═══════════════════════════════════════════════════════════════════════════
// APPLICATION STATE
// ═══════════════════════════════════════════════════════════════════════════

const state = {
  progress: loadProgress(),
  currentTopic: null,
  currentTask: null,
  currentDifficulty: 'leicht',
  answered: false,
  activeSubject: 'all', // active subject tab filter

  // Review Mode state
  isReviewMode: false,
  reviewIndex: 0,
  reviewTasks: [],
  currentReviewItem: null,

  // Exam state
  examTopics: [],
  examQuestions: [],
  examAnswers: [],
  examCurrentIndex: 0,
  examTimerId: null,
  examSecondsLeft: 0,
  examStartTime: null,
  examSelectedAnswer: null, // multiple-choice selection in exam

  // Blitz state
  blitzTimerId: null,
  blitzSecondsLeft: 60,
  blitzScore: 0,
  blitzTotal: 0,
  blitzCurrentTask: null,
  blitzRunning: false,
};


// ═══════════════════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════

function init() {
  // Update daily streak
  updateDailyStreak(state.progress);

  // Render initial view
  renderDashboard(topicModules, state.progress);

  // Wire up event listeners
  wireNavigation();
  wirePractice();
  wireExam();
  wireBlitz();
  wireStats();
  wireSound();

  // Handle hash routing
  handleRoute();
  window.addEventListener('hashchange', handleRoute);

  console.log('[app] StudyFlow v4.0 initialized ✅');
}


// ═══════════════════════════════════════════════════════════════════════════
// ROUTING
// ═══════════════════════════════════════════════════════════════════════════

function handleRoute() {
  const hash = window.location.hash.slice(1);

  if (!hash || hash === '') {
    showDashboard();
  } else if (hash === 'review') {
    startReview();
  } else if (hash.startsWith('practice/')) {
    const topicId = hash.replace('practice/', '');
    const topic = topicModules.find(t => t.id === topicId);
    if (topic) {
      startPractice(topic);
    } else {
      showDashboard();
    }
  } else if (hash === 'exam') {
    showExamSetup();
  } else if (hash === 'stats') {
    showStats();
  } else if (hash === 'blitz') {
    showBlitzSetup();
  } else {
    showDashboard();
  }
}


// ═══════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════

function showDashboard() {
  switchView('view-dashboard');
  const filtered = state.activeSubject === 'all'
    ? topicModules
    : topicModules.filter(t => t.subject === state.activeSubject);
  renderDashboard(filtered, state.progress);
}


// ═══════════════════════════════════════════════════════════════════════════
// PRACTICE
// ═══════════════════════════════════════════════════════════════════════════

function startPractice(topic) {
  state.currentTopic = topic;
  state.answered = false;

  // Get recommended difficulty
  const recommended = getRecommendedDifficulty(state.progress, topic.id);
  state.currentDifficulty = recommended;

  // Set difficulty radio
  const radios = document.querySelectorAll('#difficulty-selector input[name="difficulty"]');
  radios.forEach(r => { r.checked = r.value === recommended; });

  generateNewTask();
  switchView('view-practice');
}

function generateNewTask() {
  if (state.isReviewMode) {
    state.reviewIndex += 1;
    loadNextReviewTask();
    return;
  }

  state.answered = false;
  try {
    state.currentTask = state.currentTopic.generateTask(state.currentDifficulty);
    renderPractice(state.currentTopic, state.currentTask, state.progress);
  } catch (err) {
    console.error('[app] Task generation failed:', err);
  }
}

function checkAnswer(userAnswerOverride = null) {
  if (state.answered || !state.currentTask) return;
  
  let userAnswer;
  if (userAnswerOverride !== null && typeof userAnswerOverride !== 'object') {
    userAnswer = String(userAnswerOverride);
  } else {
    const input = document.getElementById('answer-input');
    userAnswer = input ? input.value.trim() : '';
  }
  
  if (!userAnswer) return;

  state.answered = true;
  const isCorrect = state.currentTask.checkAnswer(userAnswer);
  const correctAnswer = state.currentTask.getCorrectAnswer();

  if (state.isReviewMode) {
    renderFeedback(isCorrect, correctAnswer, userAnswerOverride);
    
    if (isCorrect) {
      playCorrect();
      
      // Award correction XP (15 flat XP)
      state.progress.xp = (state.progress.xp || 0) + 15;
      saveProgress(state.progress);
      updateLevelBar(state.progress);
      showXPFloat(15, '🔁 Corrected!');
      
      // Remove from missed
      removeMissedTask(state.progress, state.currentReviewItem.id);
    } else {
      playIncorrect();
    }
  } else {
    // Record in progress
    const result = recordAnswer(
      state.progress, state.currentTopic.id,
      state.currentDifficulty, isCorrect
    );

    // Render feedback
    renderFeedback(isCorrect, correctAnswer, userAnswerOverride);

    if (isCorrect) {
      // Sound
      playCorrect();
      if (result.streak > 1 && result.streak % 3 === 0) playCombo();

      // XP
      const xpResult = awardXP(state.progress, state.currentDifficulty, result.streak);
      showXPFloat(xpResult.xpGained, result.streak > 2 ? `🔥×${result.streak}` : '');
      updateLevelBar(state.progress);

      // Level up?
      if (xpResult.leveledUp) {
        playLevelUp();
        showLevelUp(xpResult.newLevel);
        showConfetti();
      }

      // Streak animation
      animateStreak(result.streak);

      // Milestone confetti
      if (result.milestoneReached && !xpResult.leveledUp) {
        showConfetti();
      }
    } else {
      playIncorrect();
      animateStreak(0);
      
      // Save to review list
      addMissedTask(
        state.progress,
        state.currentTopic.id,
        state.currentTopic.name,
        state.currentTopic.icon,
        state.currentTask,
        state.currentDifficulty
      );
    }
  }

  // Check achievements
  const newAchievements = checkAndAwardAchievements(state.progress);
  for (const ach of newAchievements) {
    playAchievement();
    showAchievementToast(ach);
  }

  // Update daily streak badge
  updateDailyStreakBadge(state.progress);
}


// ═══════════════════════════════════════════════════════════════════════════
// BLITZ MODE
// ═══════════════════════════════════════════════════════════════════════════

function showBlitzSetup() {
  switchView('view-blitz');
  document.getElementById('blitz-setup').classList.remove('hidden');
  document.getElementById('blitz-active').classList.add('hidden');
  document.getElementById('blitz-results').classList.add('hidden');
  renderBlitzSetup(state.progress);
}

function startBlitz() {
  state.blitzScore = 0;
  state.blitzTotal = 0;
  state.blitzSecondsLeft = 60;
  state.blitzRunning = true;

  document.getElementById('blitz-setup').classList.add('hidden');
  document.getElementById('blitz-active').classList.remove('hidden');
  document.getElementById('blitz-results').classList.add('hidden');

  updateBlitzScore(0);
  updateBlitzTimer(60);

  // Generate first question
  blitzNextQuestion();

  // Start countdown
  state.blitzTimerId = setInterval(() => {
    state.blitzSecondsLeft -= 1;
    updateBlitzTimer(state.blitzSecondsLeft);

    if (state.blitzSecondsLeft <= 10) playTick();

    if (state.blitzSecondsLeft <= 0) {
      endBlitz();
    }
  }, 1000);
}

function blitzNextQuestion() {
  const selSubject = document.getElementById('blitz-subject-select').value;
  const available = selSubject === 'all'
    ? topicModules
    : topicModules.filter(t => t.subject === selSubject);

  if (available.length === 0) {
    blitzNextQuestionFallback();
    return;
  }

  const topic = available[Math.floor(Math.random() * available.length)];
  try {
    state.blitzCurrentTask = topic.generateTask('leicht');
    renderBlitzQuestion(state.blitzCurrentTask);
  } catch (err) {
    console.warn('[blitz] Task generation failed, retrying:', err);
    blitzNextQuestion();
  }
}

// Fallback just in case
function blitzNextQuestionFallback() {
  const topic = topicModules[Math.floor(Math.random() * topicModules.length)];
  state.blitzCurrentTask = topic.generateTask('leicht');
  renderBlitzQuestion(state.blitzCurrentTask);
}

function blitzSubmit(userAnswerOverride = null) {
  if (!state.blitzRunning || !state.blitzCurrentTask) return;

  let userAnswer;
  if (userAnswerOverride !== null && typeof userAnswerOverride !== 'object') {
    userAnswer = String(userAnswerOverride);
  } else {
    const input = document.getElementById('blitz-answer-input');
    userAnswer = input ? input.value.trim() : '';
    if (!userAnswer) return;
  }

  state.blitzTotal += 1;
  const isCorrect = state.blitzCurrentTask.checkAnswer(userAnswer);
  const correctAnswer = state.blitzCurrentTask.getCorrectAnswer();

  if (isCorrect) {
    state.blitzScore += 1;
    updateBlitzScore(state.blitzScore);
    playCorrect();
  } else {
    playIncorrect();
  }

  showBlitzFeedback(isCorrect, userAnswerOverride, correctAnswer);

  // Immediately next question (slightly longer delay for MC so they see correctness)
  const delay = state.blitzCurrentTask.options ? 400 : 200;
  setTimeout(() => {
    if (state.blitzRunning) blitzNextQuestion();
  }, delay);
}

function endBlitz() {
  state.blitzRunning = false;
  clearInterval(state.blitzTimerId);

  // Award XP: 10 per correct answer
  const xpEarned = state.blitzScore * 10;
  if (xpEarned > 0) {
    state.progress.xp = (state.progress.xp || 0) + xpEarned;
    saveProgress(state.progress);
    updateLevelBar(state.progress);
  }

  // Record blitz result
  const bestResult = recordBlitz(state.progress, state.blitzScore);

  // Check achievements
  const newAchievements = checkAndAwardAchievements(state.progress);
  for (const ach of newAchievements) {
    playAchievement();
    showAchievementToast(ach);
  }

  // Show results
  document.getElementById('blitz-active').classList.add('hidden');
  document.getElementById('blitz-results').classList.remove('hidden');
  renderBlitzResults(state.blitzScore, xpEarned, bestResult);

  if (bestResult.isNewBest && state.blitzScore >= 5) {
    showConfetti();
    playLevelUp();
  }
}


// ═══════════════════════════════════════════════════════════════════════════
// EXAM MODE
// ═══════════════════════════════════════════════════════════════════════════

function showExamSetup() {
  switchView('view-exam');
  document.getElementById('exam-setup').classList.remove('hidden');
  document.getElementById('exam-progress').classList.add('hidden');
  document.getElementById('exam-results').classList.add('hidden');
  renderExamSetup(topicModules);

  // Load saved settings
  const s = state.progress.settings;
  document.getElementById('exam-question-count').value = s.examQuestionCount;
  document.getElementById('exam-time-limit').value = s.examTimeLimit;
}

function startExam() {
  // Collect selected topics
  const checkboxes = document.querySelectorAll('.exam-topic-cb:checked');
  const selectedIds = [...checkboxes].map(cb => cb.value);

  if (selectedIds.length === 0) {
    alert('Please select at least one topic.');
    return;
  }

  const questionCount = parseInt(document.getElementById('exam-question-count').value, 10) || 20;
  const timeLimit = parseInt(document.getElementById('exam-time-limit').value, 10) || 45;

  // Save settings
  state.progress.settings.examQuestionCount = questionCount;
  state.progress.settings.examTimeLimit = timeLimit;
  saveProgress(state.progress);

  // Generate questions
  const selectedTopics = topicModules.filter(t => selectedIds.includes(t.id));
  state.examQuestions = [];
  state.examAnswers = [];
  state.examTopics = selectedTopics;

  const difficulties = ['leicht', 'mittel', 'schwer'];

  for (let i = 0; i < questionCount; i++) {
    const topic = selectedTopics[i % selectedTopics.length];
    const diff = difficulties[Math.floor(Math.random() * 3)];
    try {
      const task = topic.generateTask(diff);
      state.examQuestions.push({ task, topicId: topic.id, difficulty: diff });
    } catch (err) {
      console.warn('[exam] Failed to generate question, trying again:', err);
      i--;
      if (state.examQuestions.length > questionCount * 2) break;
    }
  }

  state.examCurrentIndex = 0;
  state.examStartTime = Date.now();
  state.examSecondsLeft = timeLimit * 60;

  // Switch view
  document.getElementById('exam-setup').classList.add('hidden');
  document.getElementById('exam-progress').classList.remove('hidden');

  // Show first question
  showExamQuestion();

  // Start timer
  state.examTimerId = setInterval(() => {
    state.examSecondsLeft -= 1;
    updateExamTimer(state.examSecondsLeft);

    if (state.examSecondsLeft <= 0) {
      finishExam();
    }
  }, 1000);
}

function showExamQuestion() {
  if (state.examCurrentIndex >= state.examQuestions.length) {
    finishExam();
    return;
  }

  const q = state.examQuestions[state.examCurrentIndex];
  state.examSelectedAnswer = null; // reset MC selection
  renderExamQuestion(q.task, state.examCurrentIndex + 1, state.examQuestions.length);
}

function submitExamAnswer() {
  const q = state.examQuestions[state.examCurrentIndex];
  let userAnswer;
  
  if (q.task.options && q.task.options.length > 0) {
    userAnswer = state.examSelectedAnswer || '';
  } else {
    const input = document.getElementById('exam-answer-input');
    userAnswer = input.value.trim();
  }

  const isCorrect = userAnswer ? q.task.checkAnswer(userAnswer) : false;
  state.examAnswers.push({ topicId: q.topicId, isCorrect });

  // Record in progress
  recordAnswer(state.progress, q.topicId, q.difficulty, isCorrect);

  state.examCurrentIndex += 1;
  showExamQuestion();
}

function finishExam() {
  clearInterval(state.examTimerId);

  const timeTaken = Math.round((Date.now() - state.examStartTime) / 1000);
  const total = state.examAnswers.length;
  const correct = state.examAnswers.filter(a => a.isCorrect).length;
  const score = total > 0 ? Math.round((correct / total) * 100) : 0;

  // Build breakdown
  const breakdownMap = {};
  for (const a of state.examAnswers) {
    if (!breakdownMap[a.topicId]) breakdownMap[a.topicId] = { topicId: a.topicId, correct: 0, total: 0 };
    breakdownMap[a.topicId].total += 1;
    if (a.isCorrect) breakdownMap[a.topicId].correct += 1;
  }

  const examResult = {
    score, correct, total, timeTaken,
    breakdown: Object.values(breakdownMap),
  };

  recordExam(state.progress, examResult);

  // Award XP for exam
  const xpEarned = correct * 15;
  if (xpEarned > 0) {
    state.progress.xp = (state.progress.xp || 0) + xpEarned;
    saveProgress(state.progress);
    updateLevelBar(state.progress);
  }

  // Check achievements
  const newAchievements = checkAndAwardAchievements(state.progress);
  for (const ach of newAchievements) {
    playAchievement();
    showAchievementToast(ach);
  }

  // Show results
  document.getElementById('exam-progress').classList.add('hidden');
  document.getElementById('exam-results').classList.remove('hidden');
  renderExamResults(examResult, topicModules);

  if (score >= 90) showConfetti();
}


// ═══════════════════════════════════════════════════════════════════════════
// STATS
// ═══════════════════════════════════════════════════════════════════════════

function showStats() {
  switchView('view-stats');
  renderStats(state.progress, topicModules);
}


// ═══════════════════════════════════════════════════════════════════════════
// REVIEW MODE
// ═══════════════════════════════════════════════════════════════════════════

function startReview() {
  const missed = state.progress.missedTasks || [];
  if (missed.length === 0) {
    window.location.hash = '';
    return;
  }

  state.isReviewMode = true;
  state.reviewTasks = [...missed];
  state.reviewIndex = 0;
  
  loadNextReviewTask();
  switchView('view-practice');
}

function loadNextReviewTask() {
  if (state.reviewIndex >= state.reviewTasks.length) {
    endReview();
    return;
  }
  
  state.answered = false;
  const item = state.reviewTasks[state.reviewIndex];
  state.currentReviewItem = item;
  state.currentTopic = {
    id: item.topicId,
    name: item.topicName,
    icon: item.topicIcon,
    description: 'Review: Wiederhole deine Fehler.'
  };

  state.currentTask = {
    question: item.task.question,
    questionHTML: item.task.questionHTML,
    options: item.task.options,
    hint: item.task.hint,
    solutionSteps: item.task.solutionSteps,
    unit: item.task.unit,
    checkAnswer(userInput) {
      const cleanedUser = userInput.trim().toLowerCase().replace(',', '.');
      const cleanedAns = item.task.answer.trim().toLowerCase().replace(',', '.');
      
      const userNum = parseFloat(cleanedUser);
      const ansNum = parseFloat(cleanedAns);
      if (!isNaN(userNum) && !isNaN(ansNum)) {
        return Math.abs(userNum - ansNum) < 0.01;
      }
      return cleanedUser === cleanedAns;
    },
    getCorrectAnswer() {
      return item.task.answer;
    }
  };

  state.currentDifficulty = item.difficulty;
  
  // Render
  renderPractice(state.currentTopic, state.currentTask, state.progress);
  
  // Hide difficulty selector during review
  const diffSelector = document.getElementById('difficulty-selector');
  if (diffSelector) diffSelector.style.display = 'none';

  // Customize headers for review
  document.getElementById('practice-topic-title').textContent = `🔁 Review: ${item.topicName}`;
}

function endReview() {
  state.isReviewMode = false;
  
  // Restore difficulty selector
  const diffSelector = document.getElementById('difficulty-selector');
  if (diffSelector) diffSelector.style.display = 'flex';
  
  playLevelUp();
  showConfetti();
  alert('All missed tasks corrected! Good job! 🎉');
  window.location.hash = '';
}

function exitPractice() {
  state.isReviewMode = false;
  const diffSelector = document.getElementById('difficulty-selector');
  if (diffSelector) diffSelector.style.display = 'flex';
  window.location.hash = '';
}


// ═══════════════════════════════════════════════════════════════════════════
// EVENT WIRING
// ═══════════════════════════════════════════════════════════════════════════

function wireNavigation() {
  // Topic card click
  document.getElementById('topic-grid').addEventListener('click', (e) => {
    const card = e.target.closest('.topic-card');
    if (card) {
      window.location.hash = `practice/${card.dataset.topicId}`;
    }
  });

  // Keyboard support for topic cards
  document.getElementById('topic-grid').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.topic-card');
      if (card) {
        e.preventDefault();
        window.location.hash = `practice/${card.dataset.topicId}`;
      }
    }
  });

  // Nav buttons
  document.getElementById('btn-nav-stats').addEventListener('click', () => {
    window.location.hash = 'stats';
  });
  document.getElementById('btn-nav-exam').addEventListener('click', () => {
    window.location.hash = 'exam';
  });
  document.getElementById('btn-nav-blitz').addEventListener('click', () => {
    window.location.hash = 'blitz';
  });
  document.getElementById('btn-nav-review').addEventListener('click', () => {
    window.location.hash = 'review';
  });

  // Subject tab clicks
  const subjectTabs = document.getElementById('subject-tabs');
  if (subjectTabs) {
    subjectTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (btn) {
        document.querySelectorAll('#subject-tabs .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeSubject = btn.dataset.subject;
        showDashboard();
      }
    });
  }

  // Level up overlay click to dismiss
  document.getElementById('level-up-overlay').addEventListener('click', () => {
    document.getElementById('level-up-overlay').classList.add('hidden');
  });
}

function wirePractice() {
  // Back button in practice
  document.getElementById('btn-back-practice').addEventListener('click', exitPractice);

  // Check answer
  document.getElementById('btn-check').addEventListener('click', () => checkAnswer());

  // Enter key to submit
  document.getElementById('answer-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (state.answered) {
        generateNewTask();
      } else {
        checkAnswer();
      }
    }
    if (e.key === 'Tab') {
      e.preventDefault();
    }
  });

  // Hint button
  document.getElementById('btn-hint').addEventListener('click', () => {
    if (state.currentTask?.hint) {
      renderHint(state.currentTask.hint);
    }
  });

  // Solution button
  document.getElementById('btn-show-solution').addEventListener('click', () => {
    if (state.currentTask?.solutionSteps) {
      renderSolution(state.currentTask.solutionSteps);
    }
  });

  // Click on MC options
  document.getElementById('multiple-choice-container').addEventListener('click', (e) => {
    if (state.answered) return;
    const btn = e.target.closest('.mc-option-btn');
    if (btn) {
      checkAnswer(btn.dataset.option);
    }
  });

  // Next button
  document.getElementById('btn-next').addEventListener('click', generateNewTask);

  // Difficulty change
  document.getElementById('difficulty-selector').addEventListener('change', (e) => {
    if (e.target.name === 'difficulty') {
      state.currentDifficulty = e.target.value;
      generateNewTask();
    }
  });
}

function wireExam() {
  document.getElementById('btn-back-exam').addEventListener('click', () => {
    clearInterval(state.examTimerId);
    window.location.hash = '';
  });

  document.getElementById('btn-start-exam').addEventListener('click', startExam);

  // MC options click in exam
  document.getElementById('exam-multiple-choice-container').addEventListener('click', (e) => {
    const btn = e.target.closest('.mc-option-btn');
    if (btn) {
      document.querySelectorAll('#exam-multiple-choice-container .mc-option-btn').forEach(b => {
        b.classList.remove('selected-exam');
      });
      btn.classList.add('selected-exam');
      state.examSelectedAnswer = btn.dataset.option;
    }
  });

  document.getElementById('btn-exam-next').addEventListener('click', submitExamAnswer);

  document.getElementById('exam-answer-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitExamAnswer();
    }
  });

  document.getElementById('exam-select-all').addEventListener('change', (e) => {
    const checked = e.target.checked;
    document.querySelectorAll('.exam-topic-cb').forEach(cb => { cb.checked = checked; });
  });

  document.getElementById('btn-exam-retry').addEventListener('click', showExamSetup);
  document.getElementById('btn-exam-home').addEventListener('click', () => {
    window.location.hash = '';
  });
}

function wireBlitz() {
  document.getElementById('btn-back-blitz').addEventListener('click', () => {
    clearInterval(state.blitzTimerId);
    state.blitzRunning = false;
    window.location.hash = '';
  });

  document.getElementById('btn-start-blitz').addEventListener('click', startBlitz);

  // MC option click in blitz
  document.getElementById('blitz-multiple-choice-container').addEventListener('click', (e) => {
    const btn = e.target.closest('.mc-option-btn');
    if (btn && state.blitzRunning) {
      blitzSubmit(btn.dataset.option);
    }
  });

  document.getElementById('btn-blitz-submit').addEventListener('click', () => blitzSubmit());

  document.getElementById('blitz-answer-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      blitzSubmit();
    }
  });

  document.getElementById('btn-blitz-retry').addEventListener('click', () => {
    showBlitzSetup();
    setTimeout(startBlitz, 100);
  });

  document.getElementById('btn-blitz-home').addEventListener('click', () => {
    window.location.hash = '';
  });
}

function wireStats() {
  document.getElementById('btn-back-stats').addEventListener('click', () => {
    window.location.hash = '';
  });

  document.getElementById('btn-reset-progress').addEventListener('click', () => {
    if (confirm('Really reset ALL progress? This cannot be undone!')) {
      resetProgress();
      state.progress = loadProgress();
      showDashboard();
    }
  });
}

function wireSound() {
  const btn = document.getElementById('btn-sound-toggle');
  btn.addEventListener('click', () => {
    const muted = toggleMute();
    btn.textContent = muted ? '🔇' : '🔊';
    btn.classList.toggle('muted', muted);
  });
}


// ═══════════════════════════════════════════════════════════════════════════
// BOOT
// ═══════════════════════════════════════════════════════════════════════════

init();
