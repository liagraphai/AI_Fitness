/* ═══════════════════════════════════════════════════════
   Chart Configuration · Intensity Curves
   Uses Chart.js v4 with zone background plugin
   ═══════════════════════════════════════════════════════ */

// Custom plugin: Zone background bands
const zoneBackgroundPlugin = {
  id: 'zoneBackground',
  beforeDraw(chart) {
    const { ctx, chartArea } = chart;
    if (!chartArea) return;
    const { left, right, top, bottom } = chartArea;
    const y = chart.scales.y;
    if (!y) return;

    const zones = [
      { min: 90, max: 108, color: 'rgba(107, 182, 255, 0.10)' },
      { min: 108, max: 126, color: 'rgba(74, 222, 128, 0.10)' },
      { min: 126, max: 144, color: 'rgba(250, 204, 21, 0.10)' },
      { min: 144, max: 162, color: 'rgba(251, 146, 60, 0.12)' },
      { min: 162, max: 185, color: 'rgba(239, 68, 68, 0.12)' }
    ];

    ctx.save();
    zones.forEach(zone => {
      const yTop = y.getPixelForValue(zone.max);
      const yBottom = y.getPixelForValue(zone.min);
      ctx.fillStyle = zone.color;
      ctx.fillRect(left, yTop, right - left, yBottom - yTop);
    });

    // Zone labels on right edge
    ctx.font = '500 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    const zoneLabels = [
      { val: 99, label: 'Z1', color: '#6BB6FF' },
      { val: 117, label: 'Z2', color: '#4ADE80' },
      { val: 135, label: 'Z3', color: '#FACC15' },
      { val: 153, label: 'Z4', color: '#FB923C' },
      { val: 173, label: 'Z5', color: '#EF4444' }
    ];
    zoneLabels.forEach(z => {
      const yPos = y.getPixelForValue(z.val);
      ctx.fillStyle = z.color;
      ctx.globalAlpha = 0.6;
      ctx.fillText(z.label, right - 4, yPos + 3);
    });
    ctx.restore();
  }
};

// Chart initialization guard
let chartInitialized = false;

// Initialize main intensity chart (Screen 1)
function initMainChart(canvasId) {
  if (chartInitialized) return null;

  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;

  chartInitialized = true;

  const labels = INTENSITY_CURVE.map(p => {
    const min = Math.floor(p.time / 60);
    const sec = p.time % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  });

  const data = INTENSITY_CURVE.map(p => p.intensity);

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        borderColor: '#E8EEF5',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: '#00E5FF',
        pointHoverBorderColor: '#E8EEF5',
        pointHoverBorderWidth: 2,
        tension: 0.4,
        fill: {
          target: 'origin',
          above: 'rgba(232, 238, 245, 0.04)'
        }
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 900,
        easing: 'easeOutQuart'
      },
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(20, 26, 34, 0.95)',
          borderColor: '#243140',
          borderWidth: 1,
          titleFont: { family: "'JetBrains Mono'", size: 10, weight: '500' },
          bodyFont: { family: "'JetBrains Mono'", size: 12, weight: '600' },
          titleColor: '#8A95A4',
          bodyColor: '#E8EEF5',
          padding: { top: 8, bottom: 8, left: 12, right: 12 },
          cornerRadius: 8,
          displayColors: false,
          position: 'nearest',
          callbacks: {
            title: function(context) {
              const idx = context[0].dataIndex;
              const point = INTENSITY_CURVE[idx];
              return `${context[0].label} · ${point.exercise}`;
            },
            label: function(context) {
              return `Intensity ${context.raw}`;
            }
          }
        }
      },
      scales: {
        x: {
          display: true,
          grid: { display: false },
          ticks: {
            color: '#4A5566',
            font: { family: "'JetBrains Mono'", size: 9, weight: '500' },
            maxTicksLimit: 5,
            maxRotation: 0
          },
          border: { display: false }
        },
        y: {
          display: true,
          min: 90,
          max: 185,
          grid: {
            color: 'rgba(36, 49, 64, 0.4)',
            lineWidth: 0.5
          },
          ticks: {
            color: '#4A5566',
            font: { family: "'JetBrains Mono'", size: 9, weight: '500' },
            stepSize: 18,
            callback: function(value) { return value; }
          },
          border: { display: false }
        }
      }
    },
    plugins: [zoneBackgroundPlugin]
  });

  return chart;
}

// Hex color to rgba string helper
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Draw mini sparkline on canvas
function drawSparkline(canvasId, data, peakZone, isAlert) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const w = 280;
  const h = 32;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 2;

  // Color based on peak zone
  const colors = { 3: '#FACC15', 4: '#FB923C', 5: '#EF4444' };
  const strokeColor = colors[peakZone] || '#8A95A4';

  // Draw line
  ctx.beginPath();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  data.forEach((val, i) => {
    const x = padding + (i / (data.length - 1)) * (w - padding * 2);
    const y = h - padding - ((val - min) / range) * (h - padding * 2);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Fill gradient below line
  ctx.lineTo(w - padding, h);
  ctx.lineTo(padding, h);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, hexToRgba(strokeColor, 0.15));
  grad.addColorStop(1, hexToRgba(strokeColor, 0));
  ctx.fillStyle = grad;
  ctx.fill();
}

// Sparkline initialization guard
let sparklinesDrawn = false;

function initSparklines() {
  if (sparklinesDrawn) return;
  sparklinesDrawn = true;

  EXERCISES.forEach(ex => {
    drawSparkline(`sparkline-${ex.id}`, ex.curve, ex.peakZone, ex.alert);
  });
}
