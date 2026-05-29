/* ═══════════════════════════════════════════════════════
   Mock Data · Training Session
   4 Rounds For Time · 2026-05-20
   Based on 页面功能设计.txt spec
   ═══════════════════════════════════════════════════════ */

const SESSION = {
  date: '2026.05.20',
  day: 'Tue',
  time: '18:32',
  wod: '4 Rounds For Time',
  timeCap: '35:00',
  duration: '32:14',
  durationSec: 1934,
  prevDuration: '33:32',
  improvement: '比上次快 1:18',
  avgHR: 148,
  peakHR: 178,
  calories: 189,
  // New spec metrics
  z5Time: '11:40',
  z5Percent: 36,
  paceDrift: '+28%',
  transitionLoss: '00:54',
  recoveryRisk: '中高',
  // Diagnosis
  diagnosis: '最大瓶颈：Thruster 后半程掉速',
  diagnosisDetail: 'Z5 红线累计 11:40，占比 36%',
  // Pacing Score (Screen 3)
  pacingScore: 82,
  pacingLabel: 'Pacing Score',
  pacingDesc: '配速执行评分'
};

// Event annotations for the intensity curve
const EVENTS = [
  { time: 400, label: '首次进入 Z5', type: 'warning' },
  { time: 920, label: 'Thruster 开始掉速', type: 'danger' },
  { time: 1490, label: '恢复失败', type: 'danger' },
  { time: 1870, label: '最后一组 11/12', type: 'alert' }
];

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
    paceDrift: '+8%',
    paceDriftStatus: 'normal',
    transitionAfter: '0:12',
    transitionStatus: 'normal',
    alert: false,
    alertText: '',
    roundSplits: ['1:14', '1:16', '1:18', '1:24'],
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
    paceDrift: '+12%',
    paceDriftStatus: 'normal',
    transitionAfter: '0:18',
    transitionStatus: 'warning',
    alert: false,
    alertText: '',
    roundSplits: ['1:05', '1:08', '1:14', '1:21'],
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
    paceDrift: '+44%',
    paceDriftStatus: 'danger',
    transitionAfter: '0:14',
    transitionStatus: 'normal',
    alert: true,
    alertText: '最后一组 11 / 12，后半程配速衰减 28%',
    problemAnalysis: '最后一组完成 11 / 12，后半程配速衰减 28%，疑似进入技术崩盘区。',
    nextStrategy: '建议拆成 6 + 6，组间短休 8–12 秒；不建议硬顶 12 连，优先保证动作质量。',
    roundSplits: ['1:28', '1:39', '1:51', '2:07'],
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
    paceDrift: '+18%',
    paceDriftStatus: 'warning',
    transitionAfter: '0:10',
    transitionStatus: 'normal',
    alert: false,
    alertText: '',
    roundSplits: ['1:55', '2:02', '2:08', '2:15'],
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
    paceDrift: '+14%',
    paceDriftStatus: 'normal',
    transitionAfter: null,
    transitionStatus: null,
    alert: false,
    alertText: '',
    roundSplits: ['1:32', '1:38', '1:44', '1:55'],
    curve: [142, 149, 155, 160, 162, 164, 161, 157, 151, 144, 138]
  }
];

// Upgraded to 6 body systems per spec
const SYSTEM_LOADS = [
  { id: 'legs', label: '腿 / 臀链', fatigue: 88, status: 'high', group: 'posterior-chain' },
  { id: 'shoulder-push', label: '肩推系统', fatigue: 82, status: 'high', group: 'anterior-push' },
  { id: 'cardio', label: '心肺红线', fatigue: 76, status: 'high', group: 'cardio' },
  { id: 'core', label: '核心稳定', fatigue: 62, status: 'mid', group: 'core' },
  { id: 'grip', label: '握力', fatigue: 34, status: 'low', group: 'grip' },
  { id: 'back', label: '背 / 拉链', fatigue: 28, status: 'low', group: 'posterior-pull' }
];

// Upgraded suggestions with evidence chains
const SUGGESTIONS = [
  {
    icon: 'shield',
    text: '24h 内不建议继续安排高强度腿推类训练。',
    evidence: [
      '腿 / 臀链负荷 88%',
      'Thruster 最后一组 11 / 12',
      'Z5 红线累计 11:40',
      '后半程配速衰减 28%'
    ]
  },
  {
    icon: 'target',
    text: '明日可优先安排背 / 拉链技术容量或 Z2 有氧。',
    evidence: [
      '背 / 拉链当前负荷 28%',
      '心肺红线偏高，不建议继续做高乳酸 WOD',
      '腿 / 臀链恢复压力较高'
    ]
  },
  {
    icon: 'alert',
    text: 'Thruster 下次建议降低负荷或提前拆组。',
    evidence: [
      '最后一组完成 11 / 12',
      '后半程配速衰减 28%',
      '疑似进入技术崩盘区'
    ]
  }
];

// Live Mode data
const LIVE_MODE = {
  currentRound: 3,
  totalRounds: 4,
  currentExercise: 'Thruster',
  currentReps: 8,
  totalReps: 12,
  targetPaceDiff: '+12s',
  paceStatus: 'behind',
  currentHR: 176,
  currentZone: 5,
  zoneLabel: '红线区',
  voicePrompt: '你比目标慢 12 秒，下一轮不要冲。'
};

// Generate deterministic intensity curve
function generateIntensityCurve() {
  const points = [];
  const totalSeconds = 1934;
  const interval = 20;
  const numPoints = Math.floor(totalSeconds / interval);

  const boundaries = [
    { start: 0, end: 312, name: 'Air Squat', baseRange: [105, 142] },
    { start: 312, end: 600, name: 'Pull-up', baseRange: [135, 175] },
    { start: 600, end: 1025, name: 'Thruster', baseRange: [142, 178] },
    { start: 1025, end: 1525, name: 'Burpee', baseRange: [144, 175] },
    { start: 1525, end: 1934, name: 'Box Jump', baseRange: [132, 165] }
  ];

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
      intensity = low + range * Math.min(progress * 1.1, 0.95) * (0.9 + variation(i));
    } else if (exercise.name === 'Pull-up') {
      const shape = progress < 0.3 ? progress / 0.3 : (1 - (progress - 0.3) * 0.15);
      intensity = low + range * shape * (0.95 + variation(i));
    } else if (exercise.name === 'Thruster') {
      const peak = progress > 0.5 && progress < 0.8 ? 1.0 : 0.88;
      intensity = low + range * peak * (0.95 + variation(i));
    } else if (exercise.name === 'Burpee') {
      intensity = low + range * 0.88 * (0.95 + variation(i));
    } else {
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

const ZONES = {
  z1: { min: 90, max: 108, label: 'Z1', color: '#6BB6FF' },
  z2: { min: 108, max: 126, label: 'Z2', color: '#4ADE80' },
  z3: { min: 126, max: 144, label: 'Z3', color: '#FACC15' },
  z4: { min: 144, max: 162, label: 'Z4', color: '#FB923C' },
  z5: { min: 162, max: 185, label: 'Z5', color: '#EF4444' }
};
