/* ═══════════════════════════════════════════════════════
   Chart Configuration · Intensity Curves + Event Annotations
   ═══════════════════════════════════════════════════════ */

const zoneBackgroundPlugin = {
  id: 'zoneBackground',
  beforeDraw(chart) {
    const { ctx, chartArea } = chart;
    if (!chartArea) return;
    const { left, right, top, bottom } = chartArea;
    const y = chart.scales.y;
    if (!y) return;

    const zones = [
      { min: 90, max: 108, color: 'rgba(107, 182, 255, 0.08)' },
      { min: 108, max: 126, color: 'rgba(74, 222, 128, 0.08)' },
      { min: 126, max: 144, color: 'rgba(250, 204, 21, 0.08)' },
      { min: 144, max: 162, color: 'rgba(251, 146, 60, 0.10)' },
      { min: 162, max: 185, color: 'rgba(239, 68, 68, 0.10)' }
    ];

    ctx.save();
    zones.forEach(zone => {
      const yTop = y.getPixelForValue(zone.max);
      const yBottom = y.getPixelForValue(zone.min);
      ctx.fillStyle = zone.color;
      ctx.fillRect(left, yTop, right - left, yBottom - yTop);
    });

    // Zone labels on right
    ctx.font = '500 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    [
      { val: 99, label: 'Z1', color: '#6BB6FF' },
      { val: 117, label: 'Z2', color: '#4ADE80' },
      { val: 135, label: 'Z3', color: '#FACC15' },
      { val: 153, label: 'Z4', color: '#FB923C' },
      { val: 173, label: 'Z5', color: '#EF4444' }
    ].forEach(z => {
      const yPos = y.getPixelForValue(z.val);
      ctx.fillStyle = z.color;
      ctx.globalAlpha = 0.5;
      ctx.fillText(z.label, right - 4, yPos + 3);
    });
    ctx.restore();
  }
};

// Event annotation plugin — draws markers + labels on the curve
const eventAnnotationPlugin = {
  id: 'eventAnnotation',
  afterDraw(chart) {
    if (!chart.data.labels || !EVENTS) return;
    const { ctx, chartArea } = chart;
    if (!chartArea) return;
    const x = chart.scales.x;
    const y = chart.scales.y;
    if (!x || !y) return;

    ctx.save();
    EVENTS.forEach(event => {
      const dataIndex = Math.round(event.time / 20);
      if (dataIndex >= INTENSITY_CURVE.length) return;

      const xPos = x.getPixelForValue(dataIndex);
      const yPos = y.getPixelForValue(INTENSITY_CURVE[dataIndex].intensity);

      // Vertical dashed line
      ctx.strokeStyle = event.type === 'danger' ? '#EF4444' : '#FB923C';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.moveTo(xPos, chartArea.top);
      ctx.lineTo(xPos, chartArea.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      // Dot on the curve
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = event.type === 'danger' ? '#EF4444' : '#FB923C';
      ctx.beginPath();
      ctx.arc(xPos, yPos, 3, 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.globalAlpha = 0.7;
      ctx.font = '500 8px "Inter", sans-serif';
      ctx.fillStyle = '#E8EEF5';
      ctx.textAlign = 'center';
      ctx.fillText(event.label, xPos, chartArea.top + 10);
    });
    ctx.restore();
  }
};

let chartInitialized = false;

function initMainChart(canvasId) {
  if (chartInitialized) return null;
  const ctx = document.getElementById(canvasId);
  if (!ctx) return null;
  chartInitialized = true;

  const labels = INTENSITY_CURVE.map((p, i) => {
    const min = Math.floor(p.time / 60);
    const sec = p.time % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  });

  const data = INTENSITY_CURVE.map(p => p.intensity);

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data,
        borderColor: '#E8EEF5',
        borderWidth: 1.5,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHoverBackgroundColor: '#00E5FF',
        pointHoverBorderColor: '#E8EEF5',
        pointHoverBorderWidth: 2,
        tension: 0.4,
        fill: { target: 'origin', above: 'rgba(232, 238, 245, 0.03)' }
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800, easing: 'easeOutQuart' },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(20, 26, 34, 0.95)',
          borderColor: '#243140',
          borderWidth: 1,
          titleFont: { family: "'JetBrains Mono'", size: 10 },
          bodyFont: { family: "'JetBrains Mono'", size: 12, weight: '600' },
          titleColor: '#8A95A4',
          bodyColor: '#E8EEF5',
          padding: { top: 8, bottom: 8, left: 12, right: 12 },
          cornerRadius: 8,
          displayColors: false,
          callbacks: {
            title(context) {
              const idx = context[0].dataIndex;
              const point = INTENSITY_CURVE[idx];
              return `${context[0].label} · ${point.exercise}`;
            },
            label(context) {
              return `HR ${context.raw}`;
            }
          }
        }
      },
      scales: {
        x: {
          display: true,
          grid: { display: false },
          ticks: { color: '#4A5566', font: { family: "'JetBrains Mono'", size: 9 }, maxTicksLimit: 5, maxRotation: 0 },
          border: { display: false }
        },
        y: {
          display: true,
          min: 90,
          max: 185,
          grid: { color: 'rgba(36, 49, 64, 0.3)', lineWidth: 0.5 },
          ticks: { color: '#4A5566', font: { family: "'JetBrains Mono'", size: 9 }, stepSize: 18 },
          border: { display: false }
        }
      }
    },
    plugins: [zoneBackgroundPlugin, eventAnnotationPlugin]
  });
}

// Sparklines
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawSparkline(canvasId, data, peakZone) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const w = 280, h = 32;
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

  const colors = { 3: '#FACC15', 4: '#FB923C', 5: '#EF4444' };
  const strokeColor = colors[peakZone] || '#8A95A4';

  ctx.beginPath();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  data.forEach((val, i) => {
    const x = padding + (i / (data.length - 1)) * (w - padding * 2);
    const y = h - padding - ((val - min) / range) * (h - padding * 2);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.lineTo(w - padding, h);
  ctx.lineTo(padding, h);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, hexToRgba(strokeColor, 0.15));
  grad.addColorStop(1, hexToRgba(strokeColor, 0));
  ctx.fillStyle = grad;
  ctx.fill();
}

let sparklinesDrawn = false;
function initSparklines() {
  if (sparklinesDrawn) return;
  sparklinesDrawn = true;
  EXERCISES.forEach(ex => {
    drawSparkline(`sparkline-${ex.id}`, ex.curve, ex.peakZone);
  });
}
