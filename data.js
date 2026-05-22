// ============================================================
// data.js — 所有 mock 假数据都放这里
// 数据来源：产品策划书中的演示用例
// ============================================================

// 训练概览数据
const overviewData = {
  date: '2026-05-20',
  weekday: '周二',
  startTime: '18:32',
  type: 'Hyrox 风模拟',
  duration: '32:14',
  avgIntensity: 148,
  peakIntensity: 178,
  calories: 189,
  trimp: 87,
  z2Duration: '8:30',
  recovery: '24h',
  completion: 80,
  score: 82
};

// 强度曲线数据（模拟 32 分钟内的强度变化，每 30 秒一个点）
const intensityCurve = [
  100, 105, 112, 118, 125, 130, 135, 140, 145, 150,
  155, 160, 165, 168, 170, 172, 175, 178, 175, 170,
  165, 160, 155, 150, 148, 145, 142, 140, 138, 135,
  132, 130, 128, 135, 140, 148, 155, 160, 165, 170,
  172, 175, 170, 165, 158, 152, 148, 145, 150, 155,
  160, 165, 170, 168, 162, 155, 148, 142, 138, 135,
  130, 125, 120, 115
];

// 动作序列数据
const exercises = [
  {
    id: 1,
    name: 'Air Squat',
    nameCN: '空气深蹲',
    sets: 4,
    reps: 20,
    duration: '5:12',
    peakZone: 3,
    completion: 100,
    completedReps: '20/20',
    muscles: ['腿', '臀']
  },
  {
    id: 2,
    name: 'Pull-up',
    nameCN: '引体向上',
    sets: 4,
    reps: 10,
    duration: '4:48',
    peakZone: 5,
    completion: 100,
    completedReps: '10/10',
    muscles: ['背', '二头']
  },
  {
    id: 3,
    name: 'Thruster',
    nameCN: '推举深蹲',
    sets: 4,
    reps: 12,
    duration: '7:05',
    peakZone: 5,
    completion: 92,
    completedReps: '11/12',
    warning: '最后一组未完成 — 动作变形风险',
    muscles: ['腿', '肩', '核心']
  },
  {
    id: 4,
    name: 'Burpee',
    nameCN: '波比跳',
    sets: 4,
    reps: 15,
    duration: '8:20',
    peakZone: 5,
    completion: 100,
    completedReps: '15/15',
    muscles: ['全身']
  },
  {
    id: 5,
    name: 'Box Jump',
    nameCN: '跳箱',
    sets: 4,
    reps: 12,
    duration: '6:49',
    peakZone: 4,
    completion: 100,
    completedReps: '12/12',
    muscles: ['腿', '臀']
  }
];

// 肌群疲劳数据（用于"AI 教练"页面）
const muscleFatigue = [
  { group: '腿 / 臀链', value: 88, status: 'high' },
  { group: '胸 / 前三角', value: 82, status: 'high' },
  { group: '核心', value: 62, status: 'medium' },
  { group: '背 / 拉链', value: 28, status: 'low' }
];

// AI 教练建议
const coachAdvice = [
  {
    type: 'warning',
    text: '推链已 82% 刺激，24h 内不建议再练胸 / 肩推类动作'
  },
  {
    type: 'suggest',
    text: '拉链仅 28%，明日推荐：拉链为主 + Z2 有氧 60 分钟'
  },
  {
    type: 'info',
    text: 'Thruster 最后一组未完成，建议下次降低负重 5% 或减少至 10 reps'
  }
];

// 训练计划（下周建议）
const weeklyPlan = [
  { day: '周一', focus: '拉链 + 核心', intensity: 'Z3-Z4', duration: '50min', status: 'recommend' },
  { day: '周二', focus: '有氧恢复', intensity: 'Z2', duration: '60min', status: 'recovery' },
  { day: '周三', focus: '推链 + 腿', intensity: 'Z4-Z5', duration: '45min', status: 'normal' },
  { day: '周四', focus: '休息日', intensity: '-', duration: '-', status: 'rest' },
  { day: '周五', focus: 'Hyrox 模拟', intensity: 'Z4-Z5', duration: '35min', status: 'normal' },
  { day: '周六', focus: '拉链 + 有氧', intensity: 'Z3', duration: '55min', status: 'normal' },
  { day: '周日', focus: '休息 / 轻度活动', intensity: 'Z1', duration: '-', status: 'rest' }
];
