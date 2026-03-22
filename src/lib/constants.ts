import { Badge, DailyChallenge } from './types';

export const TRAINING = {
  PRACTICE_DAY_SESSION_MINUTES: 15,
  OFF_DAY_SESSION_MINUTES: 30,
  REST_DAY_OF_WEEK: 0,
  DRILLS_PER_PRACTICE_DAY: 3,
  DRILLS_PER_OFF_DAY: 5,
  REST_BETWEEN_DRILLS_SECONDS: 30,
};

export const WELLNESS = {
  MIN_HEALTHY_SLEEP_HOURS: 8,
  MIN_HEALTHY_WATER_GLASSES: 6,
  LOW_ENERGY_THRESHOLD: 2,
  SORENESS_CONSECUTIVE_DAY_ALERT: 3,
};

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const SHORT_DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const preloadedBadges: Badge[] = [
  { id: 'b1', name: 'First Touch', description: 'Complete your first training session', icon: '⭐', category: 'Special', requirement_type: 'totalSessions', requirement_value: 1 },
  { id: 'b2', name: 'Hat Trick', description: 'Train 3 days in a row', icon: '🔥', category: 'Streak', requirement_type: 'streakDays', requirement_value: 3 },
  { id: 'b3', name: 'On Fire', description: 'Train 7 days in a row', icon: '🔥', category: 'Streak', requirement_type: 'streakDays', requirement_value: 7 },
  { id: 'b4', name: 'Unstoppable', description: 'Train 30 days in a row', icon: '🛡️', category: 'Streak', requirement_type: 'streakDays', requirement_value: 30 },
  { id: 'b5', name: 'Golden Boot', description: 'Complete 50 shooting drills', icon: '👟', category: 'Volume', requirement_type: 'categoryDrills', requirement_value: 50 },
  { id: 'b6', name: 'Speed Demon', description: 'Complete 50 speed drills', icon: '🐇', category: 'Volume', requirement_type: 'categoryDrills', requirement_value: 50 },
  { id: 'b7', name: 'Weak Foot Warrior', description: 'Complete 25 weak foot drills', icon: '⚽', category: 'Skill', requirement_type: 'categoryDrills', requirement_value: 25 },
  { id: 'b8', name: 'Century Club', description: 'Complete 100 training sessions', icon: '🏅', category: 'Volume', requirement_type: 'totalSessions', requirement_value: 100 },
  { id: 'b9', name: 'Record Breaker', description: 'Set 10 personal records', icon: '🏆', category: 'Skill', requirement_type: 'personalRecords', requirement_value: 10 },
  { id: 'b10', name: 'Goal Getter', description: 'Meet weekly goals 4 weeks in a row', icon: '🎯', category: 'Special', requirement_type: 'weeklyGoalsMet', requirement_value: 4 },
];

export const dailyChallengeTemplates = [
  'Every shot aims for the far post today',
  'Use only your weak foot for the first 5 minutes',
  'Invent a new move and try it 5 times',
  'Do every drill at full speed — no walking',
  'Try to beat your best dribbling time by 1 second',
  'Take 10 extra shots after your session',
  'Practice your celebration after every made shot',
  'Do 5 extra toe taps between every drill',
  'Try juggling the ball 10 times without dropping',
  'Sprint back to start position after every drill',
  'Practice with your eyes up — no looking at the ball',
  'Challenge yourself: complete the whole session without stopping',
  'Add 5 extra reps to every drill today',
  'Try a new skill move you have never done before',
];

export function getTodayChallenge(): DailyChallenge {
  const now = new Date();
  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  const idx = dayOfYear % dailyChallengeTemplates.length;
  const categories = ['Speed', 'Shooting', 'Dribbling', 'Ball Mastery', 'Passing', 'Footwork'] as const;
  return {
    title: 'Daily Challenge',
    description: dailyChallengeTemplates[idx],
    category: categories[dayOfYear % categories.length],
    is_completed: false,
  };
}

export const quotes = {
  personalRecord: [
    '"I didn\'t come this far to only come this far." — Megan Rapinoe',
    '"The more you sweat in practice, the less you bleed in battle." — Pelé',
    '"Records are made to be broken. And you just proved it!"',
  ],
  missedDays: [
    '"It\'s not about being the best. It\'s about being better than yesterday." — Wayne Rooney',
    '"Champions keep playing until they get it right." — Billie Jean King',
    '"Today is a great day to get back on the ball!"',
  ],
  restDay: [
    '"Rest is not idleness. It\'s the key to your next breakthrough."',
    '"Even Messi takes rest days. Recharge and come back stronger!"',
    '"Recovery is training too. Your body is rebuilding right now."',
  ],
  general: [
    '"The ball is my best friend." — Pelé',
    '"I\'m always looking to improve." — Cristiano Ronaldo',
    '"Play for the name on the front of the jersey." — Mia Hamm',
    '"Success is no accident." — Pelé',
    '"Every day is a chance to be better."',
  ],
};

export function getMotivationQuote(streak: number): string {
  const dayOfWeek = new Date().getDay();
  let pool: string[];
  if (dayOfWeek === 0) pool = quotes.restDay;
  else if (streak === 0) pool = quotes.missedDays;
  else pool = quotes.general;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return sec === 0 ? `${min} min` : `${min}m ${sec}s`;
}

export function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function getStartOfWeek(): Date {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day;
  return new Date(now.getFullYear(), now.getMonth(), diff, 0, 0, 0);
}
