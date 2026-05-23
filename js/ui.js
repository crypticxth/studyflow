/**
 * ═══════════════════════════════════════════════════════════════════════════
 * StudyFlow – UI Rendering Module
 * All DOM rendering functions. Pure rendering – no state mutation.
 * v4.0 – Added geography, review mode, academic terms, and XP subject stats
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { ACHIEVEMENTS, getLevelProgress } from './progress.js';

// ─── Category → CSS custom-property color map ──────────────────────────────
const CATEGORY_COLORS = {
  // Math
  Arithmetik:  'var(--cat-arithmetik)',
  Algebra:     'var(--cat-algebra)',
  Funktionen:  'var(--cat-funktionen)',
  Geometrie:   'var(--cat-geometrie)',
  Stochastik:  'var(--cat-stochastik)',
  // German
  Rechtschreibung: 'var(--subject-german)',
  Grammatik:       'var(--subject-german)',
  Zeichensetzung:  'var(--subject-german)',
  // Biology
  Zellbiologie: 'var(--subject-biology)',
  Genetik:      'var(--subject-biology)',
  'Ökologie & Umweltschutz': 'var(--subject-biology)',
  // Chemistry
  'Periodensystem & Atombau': 'var(--subject-chemistry)',
  'Chemische Reaktionen':     'var(--subject-chemistry)',
  'Säuren, Basen & pH-Wert':  'var(--subject-chemistry)',
};

function catColor(category) {
  return CATEGORY_COLORS[category] || 'var(--accent-blue)';
}


// ═══════════════════════════════════════════════════════════════════════════
// 1. DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════

export function renderDashboard(topics, progress) {
  const grid = document.getElementById('topic-grid');
  grid.innerHTML = '';

  for (const topic of topics) {
    const stats = progress.topics[topic.id] || { solved: 0, correct: 0 };
    const accuracy = stats.solved > 0 ? Math.round((stats.correct / stats.solved) * 100) : 0;

    const card = document.createElement('div');
    card.className = 'topic-card';
    card.setAttribute('role', 'listitem');
    card.dataset.topicId = topic.id;
    card.dataset.subject = topic.subject || 'math';
    card.style.setProperty('--card-cat-color', catColor(topic.category));
    card.tabIndex = 0;
    card.setAttribute('aria-label', `${topic.name} – ${topic.category}`);

    card.innerHTML = `
      <div class="topic-card-category">${escapeHtml(topic.category)}</div>
      <div class="topic-card-header">
        <span class="topic-card-icon">${topic.icon}</span>
        <span class="topic-card-name">${escapeHtml(topic.name)}</span>
      </div>
      <p class="topic-card-desc">${escapeHtml(topic.description)}</p>
      <div class="topic-progress-bar">
        <div class="topic-progress-fill" style="width:${Math.min(accuracy, 100)}%"></div>
      </div>
      <div class="topic-card-stats">
        <span>${stats.solved} solved</span>
        <span>${accuracy}% accuracy</span>
      </div>
    `;

    grid.appendChild(card);
  }

  // Update level bar
  updateLevelBar(progress);

  // Update daily streak
  updateDailyStreakBadge(progress);

  // Update Review nav button count
  const reviewBtn = document.getElementById('btn-nav-review');
  if (reviewBtn) {
    const count = progress.missedTasks ? progress.missedTasks.length : 0;
    const countEl = document.getElementById('review-count');
    if (countEl) countEl.textContent = count;
    
    if (count > 0) {
      reviewBtn.classList.remove('hidden');
      reviewBtn.classList.add('pulse');
    } else {
      reviewBtn.classList.add('hidden');
      reviewBtn.classList.remove('pulse');
    }
  }
}


// ═══════════════════════════════════════════════════════════════════════════
// 2. PRACTICE
// ═══════════════════════════════════════════════════════════════════════════

export function renderPractice(topic, task, progress) {
  document.getElementById('practice-topic-title').textContent = `${topic.icon} ${topic.name}`;
  document.getElementById('practice-topic-desc').textContent = topic.description;

  const qEl = document.getElementById('task-question');
  if (task.questionHTML) {
    qEl.innerHTML = task.questionHTML;
  } else {
    qEl.textContent = task.question;
  }

  const mcContainer = document.getElementById('multiple-choice-container');
  const answerRow = document.getElementById('answer-row');

  if (task.options && task.options.length > 0) {
    mcContainer.classList.remove('hidden');
    answerRow.classList.add('hidden');
    mcContainer.innerHTML = '';
    
    // Shuffle options
    const shuffled = [...task.options].sort(() => Math.random() - 0.5);
    const prefixes = ['A', 'B', 'C', 'D'];
    
    shuffled.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mc-option-btn';
      btn.dataset.option = opt;
      btn.innerHTML = `
        <span class="mc-option-prefix">${prefixes[idx]}</span>
        <span class="mc-option-text">${escapeHtml(opt)}</span>
      `;
      mcContainer.appendChild(btn);
    });
  } else {
    mcContainer.classList.add('hidden');
    answerRow.classList.remove('hidden');

    const input = document.getElementById('answer-input');
    input.value = '';
    input.placeholder = task.inputPlaceholder || 'Your answer…';
    input.classList.remove('correct', 'incorrect');
    input.disabled = false;
    input.focus();

    document.getElementById('answer-unit').textContent = task.unit || '';
  }

  const feedbackArea = document.getElementById('feedback-area');
  feedbackArea.classList.add('hidden');
  feedbackArea.classList.remove('feedback-correct', 'feedback-incorrect');
  feedbackArea.innerHTML = '';

  document.getElementById('hint-panel').classList.add('hidden');

  const solPanel = document.getElementById('solution-panel');
  solPanel.classList.add('hidden');
  solPanel.classList.remove('visible');

  // For multiple choice, check button is hidden, check is instant on click
  if (task.options && task.options.length > 0) {
    document.getElementById('btn-check').classList.add('hidden');
  } else {
    document.getElementById('btn-check').classList.remove('hidden');
  }
  document.getElementById('btn-next').classList.add('hidden');
  document.getElementById('btn-hint').classList.remove('hidden');
  document.getElementById('btn-show-solution').classList.remove('hidden');

  const topicStats = progress.topics[topic.id] || { streak: 0 };
  document.getElementById('streak-value').textContent = topicStats.streak || 0;

  // Clear XP indicator
  document.getElementById('xp-indicator').textContent = '';
}

export function renderFeedback(isCorrect, correctAnswer, selectedAnswer = null) {
  const input = document.getElementById('answer-input');
  const feedbackArea = document.getElementById('feedback-area');
  const mcContainer = document.getElementById('multiple-choice-container');

  if (!mcContainer.classList.contains('hidden')) {
    // Multiple Choice options styling
    const buttons = mcContainer.querySelectorAll('.mc-option-btn');
    buttons.forEach(btn => {
      btn.disabled = true;
      const optVal = btn.dataset.option;
      if (optVal === correctAnswer) {
        btn.classList.add('correct-choice');
      } else if (optVal === selectedAnswer && !isCorrect) {
        btn.classList.add('incorrect-choice');
      }
    });
  } else {
    // Text input styling
    input.classList.remove('correct', 'incorrect');
    input.classList.add(isCorrect ? 'correct' : 'incorrect');
    input.disabled = true;
  }

  feedbackArea.classList.remove('hidden', 'feedback-correct', 'feedback-incorrect');
  feedbackArea.classList.add(isCorrect ? 'feedback-correct' : 'feedback-incorrect');

  if (isCorrect) {
    feedbackArea.innerHTML = `<span>✅</span> <span>Correct!</span>`;
  } else {
    feedbackArea.innerHTML = `
      <span>❌</span>
      <span>Incorrect. The correct answer is <strong>${escapeHtml(correctAnswer)}</strong></span>
    `;
  }

  document.getElementById('btn-check').classList.add('hidden');
  document.getElementById('btn-next').classList.remove('hidden');
}

export function renderHint(hintText) {
  const panel = document.getElementById('hint-panel');
  panel.textContent = `💡 ${hintText}`;
  panel.classList.remove('hidden');
}

export function renderSolution(steps) {
  const panel = document.getElementById('solution-panel');
  const list = document.getElementById('solution-steps');

  list.innerHTML = '';
  for (const step of steps) {
    const li = document.createElement('li');
    li.innerHTML = step;
    list.appendChild(li);
  }

  panel.classList.remove('hidden');
  requestAnimationFrame(() => {
    panel.classList.add('visible');
  });
}


// ═══════════════════════════════════════════════════════════════════════════
// 3. EXAM
// ═══════════════════════════════════════════════════════════════════════════

export function renderExamSetup(topics) {
  const container = document.getElementById('exam-topic-checkboxes');
  container.innerHTML = '';

  const subjects = {
    math: { name: 'Mathematics 📐', list: [] },
    german: { name: 'German ✍️', list: [] },
    biology: { name: 'Biology 🌿', list: [] },
    chemistry: { name: 'Chemistry 🧪', list: [] }
  };

  for (const topic of topics) {
    const sub = topic.subject || 'math';
    if (subjects[sub]) {
      subjects[sub].list.push(topic);
    }
  }

  for (const [key, subObj] of Object.entries(subjects)) {
    if (subObj.list.length === 0) continue;

    const group = document.createElement('div');
    group.className = 'exam-subject-group';
    group.innerHTML = `<h4 class="exam-subject-heading" style="color: var(--subject-${key}); margin: 15px 0 8px; font-size: 0.95rem; font-weight: 600;">${subObj.name}</h4>`;
    
    const grid = document.createElement('div');
    grid.className = 'checkbox-grid-inner';
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
    grid.style.gap = '10px';

    for (const topic of subObj.list) {
      const label = document.createElement('label');
      label.className = 'checkbox-label';
      label.innerHTML = `
        <input type="checkbox" value="${topic.id}" class="exam-topic-cb" checked />
        <span>${topic.icon} ${escapeHtml(topic.name)}</span>
      `;
      grid.appendChild(label);
    }
    group.appendChild(grid);
    container.appendChild(group);
  }
}

export function renderExamQuestion(task, questionNum, total) {
  document.getElementById('exam-question-num').textContent = questionNum;
  document.getElementById('exam-question-total').textContent = total;
  const pct = ((questionNum - 1) / total) * 100;
  document.getElementById('exam-progress-bar').style.width = `${pct}%`;

  const qEl = document.getElementById('exam-question');
  if (task.questionHTML) {
    qEl.innerHTML = task.questionHTML;
  } else {
    qEl.textContent = task.question;
  }

  const mcContainer = document.getElementById('exam-multiple-choice-container');
  const answerRow = document.getElementById('exam-answer-row');

  if (task.options && task.options.length > 0) {
    mcContainer.classList.remove('hidden');
    answerRow.classList.add('hidden');
    mcContainer.innerHTML = '';
    
    const shuffled = [...task.options].sort(() => Math.random() - 0.5);
    const prefixes = ['A', 'B', 'C', 'D'];
    
    shuffled.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mc-option-btn';
      btn.dataset.option = opt;
      btn.innerHTML = `
        <span class="mc-option-prefix">${prefixes[idx]}</span>
        <span class="mc-option-text">${escapeHtml(opt)}</span>
      `;
      mcContainer.appendChild(btn);
    });
  } else {
    mcContainer.classList.add('hidden');
    answerRow.classList.remove('hidden');

    const input = document.getElementById('exam-answer-input');
    input.value = '';
    input.placeholder = task.inputPlaceholder || 'Your answer…';
    input.focus();

    document.getElementById('exam-answer-unit').textContent = task.unit || '';
  }
}

export function renderExamResults(results, topics) {
  const topicMap = {};
  for (const t of topics) topicMap[t.id] = t;

  document.getElementById('results-score').textContent = `${results.score}%`;
  document.getElementById('results-correct').textContent = results.correct;
  document.getElementById('results-total').textContent = results.total;
  document.getElementById('results-time').textContent = formatTime(results.timeTaken);

  const summaryEl = document.getElementById('results-summary');
  if (results.score >= 90) {
    summaryEl.textContent = '🌟 Outstanding! You nailed it!';
  } else if (results.score >= 70) {
    summaryEl.textContent = '👏 Great job! Keep practicing to improve further.';
  } else if (results.score >= 50) {
    summaryEl.textContent = '💪 Good effort! Focus on weaker topics.';
  } else {
    summaryEl.textContent = `📚 Keep studying – you'll get there!`;
  }

  const tbody = document.getElementById('results-breakdown-body');
  tbody.innerHTML = '';
  for (const item of results.breakdown) {
    const topic = topicMap[item.topicId];
    const pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${topic ? topic.icon + ' ' : ''}${topic ? escapeHtml(topic.name) : item.topicId}</td>
      <td>${item.correct}</td>
      <td>${item.total}</td>
      <td>${pct}%</td>
    `;
    tbody.appendChild(tr);
  }
}


// ═══════════════════════════════════════════════════════════════════════════
// 4. STATS
// ═══════════════════════════════════════════════════════════════════════════

export function renderStats(progress, topics) {
  const overall = computeOverallFromProgress(progress);

  document.getElementById('stat-total-solved').textContent = overall.totalSolved;
  document.getElementById('stat-accuracy').textContent = `${overall.accuracy}%`;
  document.getElementById('stat-best-streak').textContent = overall.bestStreak;
  document.getElementById('stat-total-xp').textContent = progress.xp || 0;

  // Render XP distribution by subject
  renderXPDistribution(progress, topics);

  // Per-topic rows
  const container = document.getElementById('stats-topics');
  container.innerHTML = '';
  for (const topic of topics) {
    const stats = progress.topics[topic.id] || { solved: 0, correct: 0, bestStreak: 0 };
    const accuracy = stats.solved > 0 ? Math.round((stats.correct / stats.solved) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'stats-topic-row';
    row.innerHTML = `
      <span class="stats-topic-icon">${topic.icon}</span>
      <span class="stats-topic-name">${escapeHtml(topic.name)}</span>
      <span class="stats-topic-detail">${stats.solved} / ${accuracy}%</span>
      <div class="stats-topic-bar">
        <div class="stats-topic-bar-fill" style="width:${accuracy}%; background:${catColor(topic.category)};"></div>
      </div>
    `;
    container.appendChild(row);
  }

  // Achievements grid
  renderAchievements(progress);

  // Exam history
  const examsContainer = document.getElementById('stats-exams');
  if (examsContainer) {
    examsContainer.innerHTML = '';
    const exams = [...(progress.exams || [])].reverse().slice(0, 10);
    if (exams.length === 0) {
      examsContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📝</div>
          <p class="empty-state-text">No exams taken yet. Try Exam Mode!</p>
        </div>
      `;
    } else {
      for (const exam of exams) {
        const row = document.createElement('div');
        row.className = 'exam-history-row';
        row.innerHTML = `
          <span class="exam-history-score">${exam.score}%</span>
          <span>${exam.correct}/${exam.total} correct &middot; ${formatTime(exam.timeTaken)}</span>
          <span class="exam-history-date">${formatDate(exam.date)}</span>
        `;
        examsContainer.appendChild(row);
      }
    }
  }
}

function getTopicXP(topicStats) {
  if (!topicStats || !topicStats.byDifficulty) return 0;
  const d = topicStats.byDifficulty;
  const leicht = (d.leicht?.correct || 0) * 10;
  const mittel = (d.mittel?.correct || 0) * 25;
  const schwer = (d.schwer?.correct || 0) * 50;
  return leicht + mittel + schwer;
}

function renderXPDistribution(progress, topics) {
  const xpContainer = document.getElementById('stats-xp-distribution');
  if (!xpContainer) return;
  
  const subjectXPs = { math: 0, german: 0, biology: 0, chemistry: 0, geography: 0 };
  
  for (const t of topics) {
    const stats = progress.topics[t.id];
    if (!stats) continue;
    
    const xp = getTopicXP(stats);
    const sub = t.subject || 'math';
    if (subjectXPs[sub] !== undefined) {
      subjectXPs[sub] += xp;
    }
  }

  const totalSubjectXP = Object.values(subjectXPs).reduce((a, b) => a + b, 0);
  
  xpContainer.innerHTML = '';
  const subjectInfo = {
    math: { name: 'Mathematics 📐', color: 'var(--subject-math)' },
    german: { name: 'German ✍️', color: 'var(--subject-german)' },
    biology: { name: 'Biology 🌿', color: 'var(--subject-biology)' },
    chemistry: { name: 'Chemistry 🧪', color: 'var(--subject-chemistry)' },
    geography: { name: 'Geography 🌍', color: 'var(--subject-geography)' }
  };

  for (const [subKey, xpVal] of Object.entries(subjectXPs)) {
    const info = subjectInfo[subKey];
    const pct = totalSubjectXP > 0 ? Math.round((xpVal / totalSubjectXP) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'xp-dist-row';
    row.innerHTML = `
      <div class="xp-dist-labels">
        <span>${info.name}</span>
        <span>${xpVal} XP (${pct}%)</span>
      </div>
      <div class="xp-dist-track">
        <div class="xp-dist-fill" style="width: ${pct}%; background: ${info.color};"></div>
      </div>
    `;
    xpContainer.appendChild(row);
  }
}

function computeOverallFromProgress(progress) {
  let totalSolved = 0, totalCorrect = 0, bestStreak = 0;
  for (const t of Object.values(progress.topics)) {
    totalSolved += t.solved || 0;
    totalCorrect += t.correct || 0;
    if ((t.bestStreak || 0) > bestStreak) bestStreak = t.bestStreak;
  }
  return {
    totalSolved,
    totalCorrect,
    accuracy: totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0,
    bestStreak,
  };
}


// ═══════════════════════════════════════════════════════════════════════════
// 5. ACHIEVEMENTS
// ═══════════════════════════════════════════════════════════════════════════

function renderAchievements(progress) {
  const container = document.getElementById('stats-achievements');
  if (!container) return;
  container.innerHTML = '';

  const unlocked = new Set(progress.achievements || []);

  for (const ach of ACHIEVEMENTS) {
    const isUnlocked = unlocked.has(ach.id);
    const badge = document.createElement('div');
    badge.className = `achievement-badge ${isUnlocked ? 'unlocked' : 'locked'}`;
    badge.innerHTML = `
      <div class="achievement-badge-icon">${ach.icon}</div>
      <div class="achievement-badge-name">${escapeHtml(ach.name)}</div>
      <div class="achievement-badge-desc">${escapeHtml(ach.desc)}</div>
    `;
    container.appendChild(badge);
  }
}

/** Shows a toast notification for a newly unlocked achievement. */
export function showAchievementToast(achievement) {
  const container = document.getElementById('achievement-toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'achievement-toast';
  toast.innerHTML = `
    <div class="achievement-toast-icon">${achievement.icon}</div>
    <div class="achievement-toast-info">
      <div class="achievement-toast-title">🏆 Achievement Unlocked!</div>
      <div class="achievement-toast-name">${escapeHtml(achievement.name)}</div>
      <div class="achievement-toast-desc">${escapeHtml(achievement.desc)}</div>
    </div>
  `;
  container.appendChild(toast);

  // Remove after animation completes
  setTimeout(() => toast.remove(), 4500);
}


// ═══════════════════════════════════════════════════════════════════════════
// 6. LEVEL BAR
// ═══════════════════════════════════════════════════════════════════════════

export function updateLevelBar(progress) {
  const info = getLevelProgress(progress.xp || 0);
  const levelNum = document.getElementById('level-number');
  const barFill = document.getElementById('level-bar-fill');
  const xpText = document.getElementById('level-xp-text');

  if (levelNum) levelNum.textContent = info.level;
  if (barFill) barFill.style.width = `${info.percent}%`;
  if (xpText) xpText.textContent = `${info.currentXP} / ${info.neededXP} XP`;
}

/** Shows a level-up overlay animation. */
export function showLevelUp(newLevel) {
  const overlay = document.getElementById('level-up-overlay');
  const num = document.getElementById('level-up-number');
  if (!overlay || !num) return;

  num.textContent = newLevel;
  overlay.classList.remove('hidden');

  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 2000);
}


// ═══════════════════════════════════════════════════════════════════════════
// 7. FLOATING XP ANIMATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Shows a floating "+XP" animation near the answer input.
 */
export function showXPFloat(amount, bonusText) {
  const container = document.getElementById('xp-float-container');
  if (!container) return;

  // Position near the check button
  const btn = document.getElementById('btn-check') || document.getElementById('btn-blitz-submit');
  const rect = btn ? btn.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2 };

  const el = document.createElement('div');
  el.className = 'xp-float';
  el.textContent = `+${amount} XP${bonusText ? ' ' + bonusText : ''}`;
  el.style.left = `${rect.left + (Math.random() - 0.5) * 40}px`;
  el.style.top = `${rect.top - 10}px`;

  container.appendChild(el);
  setTimeout(() => el.remove(), 1300);

  // Also update inline indicator
  const indicator = document.getElementById('xp-indicator');
  if (indicator) indicator.textContent = `+${amount} XP`;
}


// ═══════════════════════════════════════════════════════════════════════════
// 8. DAILY STREAK
// ═══════════════════════════════════════════════════════════════════════════

export function updateDailyStreakBadge(progress) {
  const badge = document.getElementById('daily-streak-badge');
  const countEl = document.getElementById('daily-streak-count');
  if (!badge || !countEl) return;

  const count = progress.dailyStreak?.count || 0;
  countEl.textContent = count;

  if (count >= 3) {
    badge.classList.add('active');
  } else {
    badge.classList.remove('active');
  }
}


// ═══════════════════════════════════════════════════════════════════════════
// 9. BLITZ MODE
// ═══════════════════════════════════════════════════════════════════════════

export function renderBlitzSetup(progress) {
  const best = progress.blitz?.best || 0;
  document.getElementById('blitz-best-score').textContent = best;
}

export function renderBlitzQuestion(task) {
  const qEl = document.getElementById('blitz-question');
  if (task.questionHTML) {
    qEl.innerHTML = task.questionHTML;
  } else {
    qEl.textContent = task.question;
  }

  const mcContainer = document.getElementById('blitz-multiple-choice-container');
  const answerRow = document.getElementById('blitz-answer-row');

  if (task.options && task.options.length > 0) {
    mcContainer.classList.remove('hidden');
    answerRow.classList.add('hidden');
    mcContainer.innerHTML = '';
    
    const shuffled = [...task.options].sort(() => Math.random() - 0.5);
    const prefixes = ['A', 'B', 'C', 'D'];
    
    shuffled.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mc-option-btn';
      btn.dataset.option = opt;
      btn.innerHTML = `
        <span class="mc-option-prefix">${prefixes[idx]}</span>
        <span class="mc-option-text">${escapeHtml(opt)}</span>
      `;
      mcContainer.appendChild(btn);
    });
  } else {
    mcContainer.classList.add('hidden');
    answerRow.classList.remove('hidden');

    const input = document.getElementById('blitz-answer-input');
    input.value = '';
    input.placeholder = task.inputPlaceholder || 'Answer…';
    input.focus();

    document.getElementById('blitz-answer-unit').textContent = task.unit || '';
  }

  document.getElementById('blitz-feedback').textContent = '';
  document.getElementById('blitz-feedback').className = 'blitz-feedback';
}

export function updateBlitzScore(score) {
  document.getElementById('blitz-score').textContent = score;
}

export function updateBlitzTimer(seconds) {
  const timerEl = document.getElementById('blitz-timer');
  timerEl.textContent = seconds;
  if (seconds <= 10) {
    timerEl.classList.add('timer-critical');
  } else {
    timerEl.classList.remove('timer-critical');
  }

  // Progress bar
  const pct = (seconds / 60) * 100;
  document.getElementById('blitz-progress-bar').style.width = `${pct}%`;
}

export function showBlitzFeedback(isCorrect, selectedAnswer = null, correctAnswer = null) {
  const el = document.getElementById('blitz-feedback');
  el.textContent = isCorrect ? '✓ Correct!' : '✗ Wrong!';
  el.className = `blitz-feedback ${isCorrect ? 'flash-correct' : 'flash-incorrect'}`;

  const mcContainer = document.getElementById('blitz-multiple-choice-container');
  if (!mcContainer.classList.contains('hidden') && selectedAnswer && correctAnswer) {
    const buttons = mcContainer.querySelectorAll('.mc-option-btn');
    buttons.forEach(btn => {
      btn.disabled = true;
      const optVal = btn.dataset.option;
      if (optVal === correctAnswer) {
        btn.classList.add('correct-choice');
      } else if (optVal === selectedAnswer && !isCorrect) {
        btn.classList.add('incorrect-choice');
      }
    });
  }
}

export function renderBlitzResults(score, xpEarned, bestResult) {
  document.getElementById('blitz-final-score').textContent = score;
  document.getElementById('blitz-xp-earned').textContent = `+${xpEarned} XP earned!`;

  const meta = document.getElementById('blitz-result-meta');
  if (bestResult.isNewBest) {
    meta.innerHTML = '🎉 <strong>NEW PERSONAL BEST!</strong>';
  } else {
    meta.textContent = `Personal best: ${bestResult.best}`;
  }
}


// ═══════════════════════════════════════════════════════════════════════════
// 10. CONFETTI
// ═══════════════════════════════════════════════════════════════════════════

export function showConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#f43f5e', '#fff'];
  const PARTICLE_COUNT = 80;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 16 - 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 6 + 3,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      alpha: 1,
    });
  }

  let frame = 0;
  const MAX_FRAMES = 90;

  function animate() {
    frame++;
    if (frame > MAX_FRAMES) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.vx;
      p.vy += 0.4;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.alpha = Math.max(0, 1 - frame / MAX_FRAMES);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }

    requestAnimationFrame(animate);
  }

  animate();
}


// ═══════════════════════════════════════════════════════════════════════════
// 11. STREAK ANIMATION
// ═══════════════════════════════════════════════════════════════════════════

export function animateStreak(count) {
  const badge = document.getElementById('streak-counter');
  const valueEl = document.getElementById('streak-value');
  valueEl.textContent = count;

  badge.classList.remove('streak-bounce');
  void badge.offsetWidth;
  badge.classList.add('streak-bounce');
}


// ═══════════════════════════════════════════════════════════════════════════
// 12. VIEW TRANSITIONS
// ═══════════════════════════════════════════════════════════════════════════

const VIEW_IDS = ['view-dashboard', 'view-practice', 'view-exam', 'view-stats', 'view-blitz'];

export function switchView(targetViewId) {
  for (const id of VIEW_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (id === targetViewId) {
      el.classList.remove('hidden');
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    } else {
      el.classList.add('hidden');
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// ═══════════════════════════════════════════════════════════════════════════
// 13. EXAM TIMER
// ═══════════════════════════════════════════════════════════════════════════

export function updateExamTimer(secondsLeft) {
  const timerEl = document.getElementById('exam-timer');
  timerEl.textContent = formatTime(secondsLeft);
  if (secondsLeft <= 300) {
    timerEl.classList.add('timer-warning');
  } else {
    timerEl.classList.remove('timer-warning');
  }
}


// ═══════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function formatTime(seconds) {
  const m = Math.floor(Math.abs(seconds) / 60);
  const s = Math.abs(seconds) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDate(isoStr) {
  try {
    return new Date(isoStr).toLocaleDateString('de-DE', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch {
    return isoStr || '–';
  }
}
