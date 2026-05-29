/* ═══════════════════════════════════════════════════════
   App Logic · Tab Navigation, Interactions, Animations
   ═══════════════════════════════════════════════════════ */

let mainChart = null;
let activeTab = 'overview';
let bodyTabAnimated = false;
let activeFatigueGroup = null; // Currently highlighted fatigue group

// --- Tab Navigation ---
function switchTab(tabId) {
  if (activeTab === tabId) return;
  activeTab = tabId;

  // Clear temporary states from previous tab
  clearTemporaryStates();

  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  // Update screens with animation
  document.querySelectorAll('.screen').forEach(screen => {
    const isTarget = screen.id === `screen-${tabId}`;
    screen.classList.toggle('active', isTarget);
    if (isTarget) {
      screen.scrollTop = 0;
    }
  });

  // Initialize chart on first overview visit
  if (tabId === 'overview' && !mainChart) {
    setTimeout(() => {
      mainChart = initMainChart('intensity-chart');
    }, 100);
  }

  // Initialize sparklines on first exercises visit
  if (tabId === 'exercises') {
    setTimeout(initSparklines, 150);
  }

  // Trigger body tab animation
  if (tabId === 'body') {
    setTimeout(animateBodyTab, 150);
  }
}

// --- Clear temporary UI states ---
function clearTemporaryStates() {
  // Remove highlight pulses
  document.querySelectorAll('.highlight-pulse').forEach(el => {
    el.classList.remove('highlight-pulse');
  });
  // Remove expanded states
  document.querySelectorAll('.expanded').forEach(el => {
    el.classList.remove('expanded');
  });
  // Clear fatigue group highlight
  clearFatigueHighlight();
}

// --- Action Strip Click → Navigate to Exercise ---
function navigateToExercise(exerciseId) {
  switchTab('exercises');

  setTimeout(() => {
    const card = document.querySelector(`[data-exercise-id="${exerciseId}"]`);
    if (card) {
      const screen = document.getElementById('screen-exercises');
      const cardTop = card.offsetTop - 60;
      screen.scrollTo({ top: cardTop, behavior: 'smooth' });

      setTimeout(() => {
        card.classList.add('highlight-pulse');
        setTimeout(() => card.classList.remove('highlight-pulse'), 1800);
      }, 300);
    }
  }, 350);
}

// --- Body Tab Animation ---
function animateBodyTab() {
  // Animate fatigue bars
  const bars = document.querySelectorAll('.fatigue-bar-fill');
  bars.forEach((bar, i) => {
    bar.style.transition = `width 0.7s ease-out ${i * 0.1}s`;
    bar.style.width = bar.dataset.width;
  });

  // Show body map images with fade-in
  document.querySelectorAll('.body-map-item img').forEach(img => {
    img.classList.add('visible');
  });

  if (!bodyTabAnimated) {
    bodyTabAnimated = true;
  }
}

// ═══════════════════════════════════════════════════════
// Fatigue Group Interaction (SVG ↔ Bar bidirectional)
// ═══════════════════════════════════════════════════════

function highlightFatigueGroup(groupId) {
  // If tapping the same group, toggle off
  if (activeFatigueGroup === groupId) {
    clearFatigueHighlight();
    return;
  }

  activeFatigueGroup = groupId;

  // --- Highlight fatigue bar row ---
  document.querySelectorAll('.fatigue-row').forEach(row => {
    if (row.dataset.fatigueGroup === groupId) {
      row.classList.add('is-active');
    } else {
      row.classList.remove('is-active');
    }
  });

  // --- Highlight SVG muscle groups ---
  document.querySelectorAll('.muscle-group').forEach(g => {
    if (g.dataset.fatigueGroup === groupId) {
      g.classList.add('is-active');
      g.classList.remove('is-dimmed');
    } else {
      g.classList.remove('is-active');
      g.classList.add('is-dimmed');
    }
  });
}

function clearFatigueHighlight() {
  activeFatigueGroup = null;

  document.querySelectorAll('.fatigue-row.is-active').forEach(row => {
    row.classList.remove('is-active');
  });

  document.querySelectorAll('.muscle-group').forEach(g => {
    g.classList.remove('is-active');
    g.classList.remove('is-dimmed');
  });
}

// --- Page Load Animation ---
function initPageAnimations() {
  const device = document.querySelector('.device-frame');
  if (device) {
    device.classList.add('loaded');
  }

  // Initialize chart after device frame appears
  setTimeout(() => {
    mainChart = initMainChart('intensity-chart');
  }, 500);
}

// --- Build Dynamic Content ---
function buildExerciseCards() {
  const container = document.getElementById('exercise-list');
  if (!container) return;

  container.innerHTML = EXERCISES.map(ex => `
    <div class="exercise-card ${ex.alert ? 'alert-card' : ''}"
         data-exercise-id="${ex.id}">
      <div class="exercise-header">
        <div class="exercise-num">${String(ex.id).padStart(2, '0')}</div>
        <div class="exercise-info">
          <div class="exercise-name">${ex.name}</div>
          <div class="exercise-meta">${ex.sets} \u00d7 ${ex.reps} \u00b7 ${ex.duration}</div>
        </div>
        <div class="exercise-stats">
          <span class="zone-badge zone-${ex.peakZone}">Z${ex.peakZone}</span>
          <span class="completion-badge ${ex.completion < 100 ? 'incomplete' : ''}">${ex.completion}%</span>
        </div>
      </div>
      <div class="exercise-curve">
        <canvas id="sparkline-${ex.id}" width="280" height="32"></canvas>
      </div>
      ${ex.alert ? `
        <div class="exercise-alert">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          <span>${ex.alertText}</span>
        </div>
      ` : ''}
    </div>
  `).join('');
}

function buildFatigueBars() {
  const container = document.getElementById('fatigue-bars');
  if (!container) return;

  // Map from MUSCLE_GROUPS data-id to fatigue-group identifier
  const groupMap = {
    legs: 'posterior-chain',
    chest: 'anterior-push',
    core: 'core',
    back: 'posterior-pull'
  };

  container.innerHTML = MUSCLE_GROUPS.map(mg => {
    const fatigueGroup = groupMap[mg.id] || mg.id;
    return `
    <div class="fatigue-row" data-muscle="${mg.id}" data-fatigue-group="${fatigueGroup}">
      <div class="fatigue-label">${mg.label}</div>
      <div class="fatigue-bar-track">
        <div class="fatigue-bar-fill fatigue-${mg.status}"
             data-width="${mg.fatigue}%"
             style="width: 0%"></div>
      </div>
      <div class="fatigue-value">${mg.fatigue}%</div>
      ${mg.fatigue < 30 ? '<div class="fatigue-badge">\u63A8\u8350</div>' : ''}
    </div>`;
  }).join('');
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
    <div class="suggestion-item">
      <div class="suggestion-icon">${icons[s.icon]}</div>
      <div class="suggestion-text">${s.text}</div>
    </div>
  `).join('');
}

// --- Build Action Strip (Screen 1) ---
function buildActionStrip() {
  const container = document.getElementById('action-strip');
  if (!container) return;

  container.innerHTML = EXERCISES.map(ex => {
    const zoneColors = { 3: 'var(--z3)', 4: 'var(--z4)', 5: 'var(--z5)' };
    const bg = zoneColors[ex.peakZone] || 'var(--z2)';
    return `<div class="action-chip"
                 style="flex: ${ex.durationSec}; background: ${bg}"
                 onclick="navigateToExercise(${ex.id})"
                 title="${ex.name}">
              <span>${ex.name}</span>
            </div>`;
  }).join('');
}

// --- Bind SVG Muscle Group Click Events ---
function bindMuscleGroupClicks() {
  document.querySelectorAll('.muscle-group').forEach(g => {
    g.addEventListener('click', function(e) {
      e.stopPropagation();
      const group = this.dataset.fatigueGroup;
      if (group) {
        highlightFatigueGroup(group);
      }
    });
  });
  // Bind body-map hotspot clicks (for PNG-based body maps)
  document.querySelectorAll('.body-hotspot').forEach(el => {
    el.addEventListener('click', function(e) {
      e.stopPropagation();
      const group = this.dataset.fatigueGroup;
      if (group) {
        highlightFatigueGroup(group);
      }
    });
  });
}

// --- Bind Fatigue Bar Click Events ---
function bindFatigueBarClicks() {
  document.getElementById('fatigue-bars').addEventListener('click', function(e) {
    const row = e.target.closest('.fatigue-row');
    if (row) {
      const group = row.dataset.fatigueGroup;
      if (group) {
        highlightFatigueGroup(group);
      }
    }
  });
}

// --- Click outside to clear ---
function bindBodyScreenDismiss() {
  const bodyScreen = document.getElementById('screen-body');
  bodyScreen.addEventListener('click', function(e) {
    if (!e.target.closest('.fatigue-row') && !e.target.closest('.muscle-group') && !e.target.closest('.body-hotspot')) {
      clearFatigueHighlight();
    }
  });
}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', function() {
  // Build dynamic content
  buildExerciseCards();
  buildFatigueBars();
  buildSuggestions();
  buildActionStrip();

  // Bind tab events
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Bind fatigue interaction (SVG ↔ bars)
  bindMuscleGroupClicks();
  bindFatigueBarClicks();
  bindBodyScreenDismiss();

  // Page load animation
  setTimeout(initPageAnimations, 200);
});
