export interface Question {
  rung: number; // 1 to 10
  topic: 'Science' | 'History' | 'Geography' | 'Language' | 'Food' | 'Sport' | 'Film' | 'Music';
  q: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
}

export interface Ladder {
  id: number; // 1 to 30
  title: string;
  questions: Question[];
}

export type RankTitle =
  | 'Warming up'
  | 'Sharp'
  | 'Clever'
  | 'Brilliant'
  | 'Near genius'
  | 'Summit';

export interface RankInfo {
  title: RankTitle;
  message: string;
}

export function getRankInfo(rungsReached: number): RankInfo {
  if (rungsReached <= 2) {
    return {
      title: 'Warming up',
      message: 'Every climb starts at the bottom! Your brain is stretched and ready for the next run.',
    };
  }
  if (rungsReached <= 4) {
    return {
      title: 'Sharp',
      message: 'Nicely done! You cleared the opening stretch with confidence.',
    };
  }
  if (rungsReached <= 6) {
    return {
      title: 'Clever',
      message: 'Great climb! You made it past the halfway point where the air starts getting thin.',
    };
  }
  if (rungsReached <= 8) {
    return {
      title: 'Brilliant',
      message: 'Impressive work! Those upper rungs take real general-knowledge range.',
    };
  }
  if (rungsReached === 9) {
    return {
      title: 'Near genius',
      message: 'One step from the very top! That was an extraordinary climb.',
    };
  }
  return {
    title: 'Summit',
    message: 'A flawless 10 out of 10! You planted your flag right at the peak today.',
  };
}

export function formatShareText(
  ladderNumber: number,
  rungsReached: number,
  siteUrl: string
): string {
  const rank = getRankInfo(rungsReached).title;
  const filled = '🟩'.repeat(Math.max(0, Math.min(10, rungsReached)));
  const empty = '⬜'.repeat(Math.max(0, 10 - Math.min(10, rungsReached)));
  const cleanUrl = siteUrl.split('?')[0].split('#')[0];
  return `Trivia Ladder #${ladderNumber}: ${rungsReached}/10 ${rank}\n${filled}${empty}\n${cleanUrl}`;
}

export function formatChallengeUrl(
  rungsReached: number,
  ladderNumber: number,
  baseUrl: string
): string {
  const cleanBase = baseUrl.split('?')[0].split('#')[0];
  return `${cleanBase}?beat=${rungsReached}&ladder=${ladderNumber}`;
}

export function parseChallengeParam(search: string): { beat: number | null; ladder: number | null } {
  const params = new URLSearchParams(search);
  const beatRaw = params.get('beat');
  const ladderRaw = params.get('ladder');
  let beat: number | null = null;
  let ladder: number | null = null;

  if (beatRaw !== null && /^\d+$/.test(beatRaw)) {
    const val = parseInt(beatRaw, 10);
    if (val >= 0 && val <= 10) {
      beat = val;
    }
  }
  if (ladderRaw !== null && /^\d+$/.test(ladderRaw)) {
    const val = parseInt(ladderRaw, 10);
    if (val >= 1 && val <= 30) {
      ladder = val;
    }
  }
  return { beat, ladder };
}

export interface PlayerStats {
  gamesPlayed: number;
  currentStreak: number;
  bestStreak: number;
  lastPlayedDate: string | null; // YYYY-MM-DD
  lastCompletedLadderId: number | null;
  lastTodayScore: number | null;
  lastTodayAnswers: number[]; // indices chosen in today's run
  distribution: number[]; // array of length 11 for scores 0..10
}

export function createInitialStats(): PlayerStats {
  return {
    gamesPlayed: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastPlayedDate: null,
    lastCompletedLadderId: null,
    lastTodayScore: null,
    lastTodayAnswers: [],
    distribution: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  };
}

export function getLocalDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPreviousDateString(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateString(dt);
}

export function getDailyLadderNumber(dateStr: string, totalLadders: number = 30): number {
  // Deterministic epoch start: 2026-11-20 so 2026-12-01 is Ladder #12
  const [y, m, d] = dateStr.split('-').map(Number);
  const target = Date.UTC(y, m - 1, d);
  const epoch = Date.UTC(2026, 10, 20); // Nov 20, 2026
  const diffDays = Math.floor((target - epoch) / (1000 * 60 * 60 * 24));
  const mod = ((diffDays % totalLadders) + totalLadders) % totalLadders;
  return mod + 1;
}

export function recordDailyGameResult(
  prev: PlayerStats,
  rungsReached: number,
  todayStr: string,
  ladderId: number,
  answersChosen: number[] = []
): PlayerStats {
  if (prev.lastPlayedDate === todayStr) {
    return prev;
  }

  const yesterdayStr = getPreviousDateString(todayStr);
  const isConsecutive = prev.lastPlayedDate === yesterdayStr;
  const newCurrentStreak = isConsecutive ? prev.currentStreak + 1 : 1;
  const newBestStreak = Math.max(prev.bestStreak, newCurrentStreak);

  const clampedScore = Math.max(0, Math.min(10, rungsReached));
  const nextDist = [...(prev.distribution.length === 11 ? prev.distribution : new Array(11).fill(0))];
  nextDist[clampedScore] = (nextDist[clampedScore] || 0) + 1;

  return {
    gamesPlayed: prev.gamesPlayed + 1,
    currentStreak: newCurrentStreak,
    bestStreak: newBestStreak,
    lastPlayedDate: todayStr,
    lastCompletedLadderId: ladderId,
    lastTodayScore: clampedScore,
    lastTodayAnswers: answersChosen,
    distribution: nextDist,
  };
}
