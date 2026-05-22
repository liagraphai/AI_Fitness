// ============================================================
// app.js — 页面交互逻辑
// 功能：tab 切换、渲染假数据到页面、画图表
// ============================================================

// 等页面加载完再执行
document.addEventListener('DOMContentLoaded', function () {
  initTabs();
  renderOverview();
  renderPlan();
  renderCoach();
  renderChart();
});

// ============================================================
// 1. Tab 切换功能
// ============================================================
function initTabs() {
  var buttons = document.querySelectorAll('.tab-btn');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // 移除所有 active
      buttons.forEach(function (b) { b.classList.remove('active'); });
      document.querySelectorAll('.tab-content').forEach(function (t) {
        t.classList.remove('active');
      });

      // 给当前按钮和对应内容加 active
      btn.classList.add('active');
      var tabId = btn.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });
}

// ============================================================
// 2. 渲染"体测概览"页面
// ============================================================
function renderOverview() {
  var d = overviewData;

  // 顶部日期
  document.getElementById('header-date').textContent =
    d.date + ' ' + d.weekday + ' · ' + d.type;

  // 卡片元信息
  document.getElementById('overview-datetime').textContent =
    d.date + ' · ' + d.startTime;
  document.getElementById('overview-duration').textContent = d.duration;

  // Hero 大数字
  document.getElementById('overview-avg').innerHTML =
    d.avgIntensity + '<small>avg</small>';

  // peak 和卡路里
  document.getElementById('overview-peak').textContent = d.peakIntensity;
  document.getElementById('overview-cal').textContent = '· ' + d.calories + ' kcal';

  // 动作时间轴（每个动作按时长比例显示）
  var strip = document.getElementById('actions-strip');
  var zoneColors = {
    1: 'var(--z1)', 2: 'var(--z2)', 3: 'var(--z3)',
    4: 'var(--z4)', 5: 'var(--z5)'
  };
  var flexValues = [22, 18, 25, 20, 15]; // 近似时间比例

  exercises.forEach(function (ex, i) {
    var chip = document.createElement('div');
    chip.className = 'action-chip';
    chip.style.background = zoneColors[ex.peakZone];
    chip.style.flex = flexValues[i];
    chip.textContent = ex.name;
    strip.appendChild(chip);
  });

  // 4 个指标卡
  var metricsData = [
    { label: 'TRIMP', value: d.trimp, unit: '' },
    { label: 'Z2 时长', value: d.z2Duration, unit: '' },
    { label: '恢复', value: '24', unit: 'h' },
    { label: '完成度', value: d.completion, unit: '%' }
  ];

  var grid = document.getElementById('metrics-grid');
  metricsData.forEach(function (m) {
    var div = document.createElement('div');
    div.className = 'metric';
    div.innerHTML =
      '<div class="metric-label">' + m.label + '</div>' +
      '<div class="metric-value">' + m.value +
      (m.unit ? '<small>' + m.unit + '</small>' : '') +
      '</div>';
    grid.appendChild(div);
  });
}

// ============================================================
// 3. 渲染"训练计划"页面
// ============================================================
function renderPlan() {
  // 动作列表
  var list = document.getElementById('exercise-list');

  exercises.forEach(function (ex) {
    var isWarning = ex.completion < 100;
    var zoneColors = {
      1: 'var(--z1)', 2: 'var(--z2)', 3: 'var(--z3)',
      4: 'var(--z4)', 5: 'var(--z5)'
    };

    var html = '<div class="exercise-card' + (isWarning ? ' warning' : '') + '">';
    html += '<div class="exercise-header">';
    html += '<span class="exercise-name"><span class="index">' + ex.id + '.</span>' + ex.name + ' <span style="color:var(--fg-muted);font-size:12px">' + ex.nameCN + '</span></span>';
    html += '<span class="exercise-duration">' + ex.duration + '</span>';
    html += '</div>';

    html += '<div class="exercise-details">';
    html += '<span>' + ex.sets + ' × ' + ex.reps + '</span>';
    html += '<span class="zone-badge" style="background:' + zoneColors[ex.peakZone] + '20; color:' + zoneColors[ex.peakZone] + '">peak Z' + ex.peakZone + '</span>';
    html += '<span class="completion ' + (isWarning ? 'partial' : 'full') + '">' + ex.completion + '% (' + ex.completedReps + ')</span>';
    html += '</div>';

    if (ex.warning) {
      html += '<div class="exercise-warning">! ' + ex.warning + '</div>';
    }

    html += '</div>';
    list.innerHTML += html;
  });

  // 周计划
  var planContainer = document.getElementById('weekly-plan');
  weeklyPlan.forEach(function (p) {
    var rowClass = 'plan-row';
    if (p.status === 'recommend') rowClass += ' recommend';
    if (p.status === 'rest') rowClass += ' rest';

    var html = '<div class="' + rowClass + '">';
    html += '<span class="plan-day">' + p.day + '</span>';
    html += '<span class="plan-focus">' + p.focus + '</span>';
    html += '<span class="plan-meta">' + p.intensity + ' · ' + p.duration + '</span>';
    html += '</div>';
    planContainer.innerHTML += html;
  });
}

// ============================================================
// 4. 渲染"AI 教练"页面
// ============================================================
function renderCoach() {
  // 综合得分
  document.getElementById('coach-score').textContent = overviewData.score;
  document.getElementById('coach-tag').textContent = '高强度功能性训练';

  // 肌群疲劳度条形图
  var fatigueSection = document.getElementById('fatigue-section');
  muscleFatigue.forEach(function (m) {
    var html = '<div class="fatigue-bar-group">';
    html += '<div class="fatigue-label-row">';
    html += '<span class="fatigue-name">' + m.group + '</span>';
    html += '<span class="fatigue-value">' + m.value + '%</span>';
    html += '</div>';
    html += '<div class="fatigue-track">';
    html += '<div class="fatigue-fill ' + m.status + '" style="width:' + m.value + '%"></div>';
    html += '</div>';
    html += '</div>';
    fatigueSection.innerHTML += html;
  });

  // AI 建议
  var adviceSection = document.getElementById('advice-section');
  var icons = {
    warning: '!',
    suggest: '+',
    info: 'i'
  };

  coachAdvice.forEach(function (a) {
    var html = '<div class="advice-card">';
    html += '<div class="advice-icon ' + a.type + '">' + icons[a.type] + '</div>';
    html += '<div class="advice-text">' + a.text + '</div>';
    html += '</div>';
    adviceSection.innerHTML += html;
  });
}

// ============================================================
// 5. 画强度曲线图（用 Chart.js）
// ============================================================
function renderChart() {
  var ctx = document.getElementById('intensityChart').getContext('2d');

  // 生成时间标签（每 30 秒一个点）
  var labels = intensityCurve.map(function (_, i) {
    var minutes = Math.floor(i * 0.5);
    var seconds = (i % 2 === 0) ? '00' : '30';
    return minutes + ':' + seconds;
  });

  // Zone 背景色带插件（在图表背景画 5 个区间颜色条）
  var zoneBandsPlugin = {
    id: 'zoneBands',
    beforeDraw: function (chart) {
      var ctx = chart.ctx;
      var yAxis = chart.scales.y;
      var area = chart.chartArea;

      // Zone 边界值和颜色
      var zones = [
        { min: 90,  max: 110, color: 'rgba(107,182,255,0.10)' },  // Z1
        { min: 110, max: 130, color: 'rgba(74,222,128,0.10)' },   // Z2
        { min: 130, max: 150, color: 'rgba(250,204,21,0.10)' },   // Z3
        { min: 150, max: 170, color: 'rgba(251,146,60,0.10)' },   // Z4
        { min: 170, max: 190, color: 'rgba(239,68,68,0.12)' }    // Z5
      ];

      zones.forEach(function (z) {
        var yTop = yAxis.getPixelForValue(z.max);
        var yBottom = yAxis.getPixelForValue(z.min);
        ctx.fillStyle = z.color;
        ctx.fillRect(area.left, yTop, area.right - area.left, yBottom - yTop);
      });
    }
  };

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        data: intensityCurve,
        borderColor: '#E8EEF5',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHoverBackgroundColor: '#00E5FF',
        tension: 0.3,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1C2530',
          borderColor: '#243140',
          borderWidth: 1,
          titleFont: { family: "'JetBrains Mono'", size: 11 },
          bodyFont: { family: "'JetBrains Mono'", size: 11 },
          callbacks: {
            title: function (items) {
              return items[0].label;
            },
            label: function (item) {
              return '强度: ' + item.raw;
            }
          }
        }
      },
      scales: {
        x: {
          display: false
        },
        y: {
          min: 90,
          max: 185,
          grid: {
            color: 'rgba(36,49,64,0.5)',
            drawBorder: false
          },
          ticks: {
            color: '#4A5566',
            font: { family: "'JetBrains Mono'", size: 10 },
            stepSize: 20
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    },
    plugins: [zoneBandsPlugin]
  });
}
