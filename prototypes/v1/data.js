/* ═══════════════════════════════════════════════════════
   Mock Data · Training Session
   Hyrox Simulation · 2026-05-20
   ═══════════════════════════════════════════════════════ */

const SESSION = {
  date: '2026.05.20',
  day: 'Tue',
  time: '18:32',
  type: 'Hyrox 模拟',
  duration: '32:14',
  durationSec: 1934,
  avgIntensity: 148,
  peakIntensity: 178,
  calories: 189,
  trimp: 87,
  z2Time: '8:30',
  recovery: '24h',
  completion: 80,
  score: 82,
  scoreMax: 100,
  scoreLabel: '综合表现得分'
};

const EXERCISES = [
  {
    id: 1,
    name: 'Air Squat',
    sets: 4,
    reps: 20,
    duration: '5:12',
    durationSec: 312,
    peakZone: 3,
    completion: 100,
    alert: false,
    alertText: '',
    // Gradual warmup ramp
    curve: [105, 110, 116, 122, 128, 133, 137, 140, 138, 134, 128]
  },
  {
    id: 2,
    name: 'Pull-up',
    sets: 4,
    reps: 10,
    duration: '4:48',
    durationSec: 288,
    peakZone: 5,
    completion: 100,
    alert: false,
    alertText: '',
    // Quick spike to Z5
    curve: [132, 140, 152, 160, 168, 174, 172, 166, 158, 148, 140]
  },
  {
    id: 3,
    name: 'Thruster',
    sets: 4,
    reps: 12,
    duration: '7:05',
    durationSec: 425,
    peakZone: 5,
    completion: 92,
    alert: true,
    alertText: '最后一组完成 11 / 12 · 峰值进入 Z5 · 存在动作变形风险',
    // Sustained high plateau with peak
    curve: [140, 150, 160, 167, 172, 176, 178, 176, 173, 168, 162]
  },
  {
    id: 4,
    name: 'Burpee',
    sets: 4,
    reps: 15,
    duration: '8:20',
    durationSec: 500,
    peakZone: 5,
    completion: 100,
    alert: false,
    alertText: '',
    // High sustained output
    curve: [146, 154, 161, 166, 170, 174, 172, 169, 164, 157, 150]
  },
  {
    id: 5,
    name: 'Box Jump',
    sets: 4,
    reps: 12,
    duration: '6:49',
    durationSec: 409,
    peakZone: 4,
    completion: 100,
    alert: false,
    alertText: '',
    // Moderate with gradual decrease (fatigue tail-off)
    curve: [142, 149, 155, 160, 162, 164, 161, 157, 151, 144, 138]
  }
];

const MUSCLE_GROUPS = [
  { id: 'legs', label: '腿 / 臀链', fatigue: 88, status: 'high' },
  { id: 'chest', label: '胸 / 前三角', fatigue: 82, status: 'high' },
  { id: 'core', label: '核心', fatigue: 62, status: 'mid' },
  { id: 'back', label: '背 / 拉链', fatigue: 28, status: 'low' }
];

const SUGGESTIONS = [
  {
    icon: 'shield',
    text: '腿 / 臀链刺激已达 88%，24h 内不建议继续安排高强度下肢训练。'
  },
  {
    icon: 'target',
    text: '背 / 拉链当前疲劳值 28%，明日可优先安排拉链训练或 Z2 有氧。'
  },
  {
    icon: 'alert',
    text: 'Thruster 最后一组完成 11 / 12，下次建议降低负重或减少每组 reps，优先保证动作质量。'
  },
  {
    icon: 'shield',
    text: '本次 Z4–Z5 区间占比较高，下一次训练可降低冲刺密度，安排技术或低强度容量训练。'
  }
];

// Generate deterministic intensity curve (seeded, no randomness)
function generateIntensityCurve() {
  const points = [];
  const totalSeconds = 1934;
  const interval = 20;
  const numPoints = Math.floor(totalSeconds / interval);

  // Exercise boundaries
  const boundaries = [
    { start: 0, end: 312, name: 'Air Squat', baseRange: [105, 142] },
    { start: 312, end: 600, name: 'Pull-up', baseRange: [135, 175] },
    { start: 600, end: 1025, name: 'Thruster', baseRange: [142, 178] },
    { start: 1025, end: 1525, name: 'Burpee', baseRange: [144, 175] },
    { start: 1525, end: 1934, name: 'Box Jump', baseRange: [132, 165] }
  ];

  // Simple deterministic pseudo-variation based on index
  function variation(i) {
    return Math.sin(i * 0.7) * 0.06 + Math.sin(i * 1.3) * 0.04;
  }

  for (let i = 0; i <= numPoints; i++) {
    const sec = i * interval;
    const exercise = boundaries.find(b => sec >= b.start && sec < b.end) || boundaries[4];
    const progress = Math.min((sec - exercise.start) / (exercise.end - exercise.start), 1);

    const [low, high] = exercise.baseRange;
    const range = high - low;
    let intensity;

    if (exercise.name === 'Air Squat') {
      // Smooth ramp-up from low
      intensity = low + range * Math.min(progress * 1.1, 0.95) * (0.9 + variation(i));
    } else if (exercise.name === 'Pull-up') {
      // Fast rise, plateau, slight dip
      const shape = progress < 0.3 ? progress / 0.3 : (1 - (progress - 0.3) * 0.15);
      intensity = low + range * shape * (0.95 + variation(i));
    } else if (exercise.name === 'Thruster') {
      // Sustained high with peak at 60-80%
      const peak = progress > 0.5 && progress < 0.8 ? 1.0 : 0.88;
      intensity = low + range * peak * (0.95 + variation(i));
    } else if (exercise.name === 'Burpee') {
      // High plateau with slight undulation
      intensity = low + range * 0.88 * (0.95 + variation(i));
    } else {
      // Gradual decline (accumulating fatigue)
      intensity = low + range * (0.9 - progress * 0.35) * (0.95 + variation(i));
    }

    points.push({
      time: sec,
      intensity: Math.round(Math.max(100, Math.min(180, intensity))),
      exercise: exercise.name
    });
  }

  return points;
}

const INTENSITY_CURVE = generateIntensityCurve();

// Zone thresholds (based on intensity scale 90-185)
const ZONES = {
  z1: { min: 90, max: 108, label: 'Z1', color: '#6BB6FF' },
  z2: { min: 108, max: 126, label: 'Z2', color: '#4ADE80' },
  z3: { min: 126, max: 144, label: 'Z3', color: '#FACC15' },
  z4: { min: 144, max: 162, label: 'Z4', color: '#FB923C' },
  z5: { min: 162, max: 185, label: 'Z5', color: '#EF4444' }
};
