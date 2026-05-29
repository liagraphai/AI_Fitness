/* ═══════════════════════════════════════════════════════
   App Logic · Live Mode + Review Screens
   ═══════════════════════════════════════════════════════ */

let mainChart = null;
let activeTab = 'overview';
let bodyTabAnimated = false;
let activeFatigueGroup = null;

// ═══════════════════════════════════════════════════════
// Live Mode → Review Mode transition
// ═══════════════════════════════════════════════════════

function endTraining() {
  document.getElementById('screen-live').classList.remove('active');
  document.getElementById('screen-live').classList.add('hidden');
  document.getElementById('review-mode').classList.remove('hidden');

  setTimeout(() => {
    mainChart = initMainChart('intensity-chart');
  }, 300);
}

// ═══════════════════════════════════════════════════════
// Tab Navigation
// ═══════════════════════════════════════════════════════

function switchTab(tabId) {
  if (activeTab === tabId) return;
  activeTab = tabId;

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  document.querySelectorAll('#review-mode .screen').forEach(screen => {
    const isTarget = screen.id === `screen-${tabId}`;
    screen.classList.toggle('active', isTarget);
    if (isTarget) screen.scrollTop = 0;
  });

  if (tabId === 'exercises') {
    setTimeout(initSparklines, 150);
  }

  if (tabId === 'body') {
    setTimeout(animateBodyTab, 150);
  }
}

// ═══════════════════════════════════════════════════════
// Screen 1: Action Strip
// ═══════════════════════════════════════════════════════

function buildActionStrip() {
  const container = document.getElementById('action-strip');
  if (!container) return;

  container.innerHTML = EXERCISES.map((ex, i) => {
    const zoneColors = { 3: 'var(--z3)', 4: 'var(--z4)', 5: 'var(--z5)' };
    const bg = zoneColors[ex.peakZone] || 'var(--z2)';
    let transition = '';
    if (i < EXERCISES.length - 1 && ex.transitionAfter) {
      transition = `<div class="action-transition" title="Transition ${ex.transitionAfter}"></div>`;
    }
    return `<div class="action-chip" style="flex: ${ex.durationSec}; background: ${bg}"
                 onclick="navigateToExercise(${ex.id})" title="${ex.name}">
              <span>${ex.name}</span>
            </div>${transition}`;
  }).join('');
}

function navigateToExercise(exerciseId) {
  switchTab('exercises');
  setTimeout(() => {
    const card = document.querySelector(`[data-exercise-id="${exerciseId}"]`);
    if (card) {
      const screen = document.getElementById('screen-exercises');
      screen.scrollTo({ top: card.offsetTop - 60, behavior: 'smooth' });
      card.classList.add('highlight-pulse');
      setTimeout(() => card.classList.remove('highlight-pulse'), 1800);
    }
  }, 350);
}

// ═══════════════════════════════════════════════════════
// Screen 2: Exercise Cards
// ═══════════════════════════════════════════════════════

function buildExerciseCards() {
  const container = document.getElementById('exercise-list');
  if (!container) return;

  container.innerHTML = EXERCISES.map(ex => {
    const isExpanded = ex.alert;
    return `
    <div class="exercise-card ${ex.alert ? 'alert-card' : ''} ${isExpanded ? 'expanded' : ''}"
         data-exercise-id="${ex.id}">
      <div class="exercise-header" onclick="toggleExerciseCard(this.parentElement)">
        <div class="exercise-num">${String(ex.id).padStart(2, '0')}</div>
        <div class="exercise-info">
          <div class="exercise-name">${ex.name}</div>
          <div class="exercise-meta">${ex.sets} × ${ex.reps} · ${ex.duration}</div>
        </div>
        <div class="exercise-stats">
          <span class="zone-badge zone-${ex.peakZone}">Z${ex.peakZone}</span>
          <span class="completion-badge ${ex.completion < 100 ? 'incomplete' : ''}">${ex.completion}%</span>
        </div>
      </div>
      <div class="exercise-metrics">
        <span class="pace-drift ${ex.paceDriftStatus}">Drift ${ex.paceDrift}</span>
        ${ex.transitionAfter ? `<span class="transition-tag ${ex.transitionStatus}">T ${ex.transitionAfter}</span>` : ''}
      </div>
      <div class="exercise-curve">
        <canvas id="sparkline-${ex.id}" width="280" height="32"></canvas>
      </div>
      ${isExpanded ? buildExpandedSection(ex) : ''}
    </div>`;
  }).join('');
}

function buildExpandedSection(ex) {
  if (!ex.roundSplits) return '';
  return `
    <div class="exercise-expanded">
      <div class="expanded-section">
        <div class="expanded-label">Round Split</div>
        <div class="round-splits">
          ${ex.roundSplits.map((s, i) => `<div class="split-row"><span>R${i+1}</span><span>${s}</span></div>`).join('')}
          <div class="split-drift">衰减 ${ex.paceDrift}</div>
        </div>
      </div>
      ${ex.problemAnalysis ? `
      <div class="expanded-section">
        <div class="expanded-label">问题定位</div>
        <div class="expanded-text">${ex.problemAnalysis}</div>
      </div>` : ''}
      ${ex.nextStrategy ? `
      <div class="expanded-section">
        <div class="expanded-label">下次策略</div>
        <div class="expanded-text strategy">${ex.nextStrategy}</div>
      </div>` : ''}
    </div>`;
}

function toggleExerciseCard(card) {
  const ex = EXERCISES.find(e => e.id === parseInt(card.dataset.exerciseId));
  if (!ex) return;

  if (card.querySelector('.exercise-expanded')) {
    card.querySelector('.exercise-expanded').remove();
    card.classList.remove('expanded');
  } else {
    card.classList.add('expanded');
    const section = buildExpandedSection(ex);
    if (section) card.insertAdjacentHTML('beforeend', section);
  }
}

// ═══════════════════════════════════════════════════════
// Screen 3: System Load Bars + Suggestions
// ═══════════════════════════════════════════════════════

function buildSystemLoadBars() {
  const container = document.getElementById('system-load-bars');
  if (!container) return;

  container.innerHTML = SYSTEM_LOADS.map(sl => `
    <div class="fatigue-row" data-fatigue-group="${sl.group}">
      <div class="fatigue-label">${sl.label}</div>
      <div class="fatigue-bar-track">
        <div class="fatigue-bar-fill fatigue-${sl.status}"
             data-width="${sl.fatigue}%"
             style="width: 0%"></div>
      </div>
      <div class="fatigue-value">${sl.fatigue}%</div>
      ${sl.fatigue < 30 ? '<div class="fatigue-badge">推荐</div>' : ''}
    </div>`).join('');
}

function buildSuggestions() {
  const container = document.getElementById('suggestions-list');
  if (!container) return;

  const icons = {
    shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    target: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
  };

  container.innerHTML = SUGGESTIONS.map(s => `
    <div class="suggestion-item" onclick="toggleEvidence(this)">
      <div class="suggestion-icon">${icons[s.icon]}</div>
      <div class="suggestion-content">
        <div class="suggestion-text">${s.text}</div>
        <div class="suggestion-evidence hidden">
          <div class="evidence-label">依据：</div>
          ${s.evidence.map(e => `<div class="evidence-item">· ${e}</div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function toggleEvidence(item) {
  const evidence = item.querySelector('.suggestion-evidence');
  if (evidence) evidence.classList.toggle('hidden');
}

// ═══════════════════════════════════════════════════════
// Body Tab Animation + Fatigue Interaction
// ═══════════════════════════════════════════════════════

function animateBodyTab() {
  document.querySelectorAll('.body-map-item img').forEach(img => {
    img.classList.add('visible');
  });

  const bars = document.querySelectorAll('.fatigue-bar-fill');
  bars.forEach((bar, i) => {
    bar.style.transition = `width 0.7s ease-out ${i * 0.1}s`;
    bar.style.width = bar.dataset.width;
  });

  bodyTabAnimated = true;
}

function highlightFatigueGroup(groupId) {
  if (activeFatigueGroup === groupId) {
    clearFatigueHighlight();
    return;
  }
  activeFatigueGroup = groupId;
  document.querySelectorAll('.fatigue-row').forEach(row => {
    row.classList.toggle('is-active', row.dataset.fatigueGroup === groupId);
  });
}

function clearFatigueHighlight() {
  activeFatigueGroup = null;
  document.querySelectorAll('.fatigue-row.is-active').forEach(row => {
    row.classList.remove('is-active');
  });
}

// ═══════════════════════════════════════════════════════
// Initialize
// ═══════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  buildExerciseCards();
  buildSystemLoadBars();
  buildSuggestions();
  buildActionStrip();

  document.getElementById('btn-end-training').addEventListener('click', endTraining);

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('.body-hotspot').forEach(el => {
    el.addEventListener('click', function(e) {
      e.stopPropagation();
      highlightFatigueGroup(this.dataset.fatigueGroup);
    });
  });

  const loadBars = document.getElementById('system-load-bars');
  if (loadBars) {
    loadBars.addEventListener('click', function(e) {
      const row = e.target.closest('.fatigue-row');
      if (row) highlightFatigueGroup(row.dataset.fatigueGroup);
    });
  }

  const bodyScreen = document.getElementById('screen-body');
  if (bodyScreen) {
    bodyScreen.addEventListener('click', function(e) {
      if (!e.target.closest('.fatigue-row') && !e.target.closest('.body-hotspot')) {
        clearFatigueHighlight();
      }
    });
  }
});
