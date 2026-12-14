import type {
  AttemptRecord,
  HintUsage,
  PlayerStats,
  SavedPuzzleProgress,
  TileEvaluation,
} from '../types/game';

const STATS_KEY = 'chainwork_stats_pl_v1';
const PROGRESS_PREFIX = 'chainwork_progress_pl_v1_';

export const DEFAULT_STATS: PlayerStats = {
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  maxStreak: 0,
  flawlessSolves: 0,
  lastDailyWinDate: null,
  attemptDistribution: [0, 0, 0, 0],
  completedPuzzleIds: [],
};

export function loadStats(): PlayerStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { ...DEFAULT_STATS, attemptDistribution: [0, 0, 0, 0], completedPuzzleIds: [] };
    const parsed = JSON.parse(raw) as Partial<PlayerStats>;
    return {
      gamesPlayed: parsed.gamesPlayed ?? 0,
      gamesWon: parsed.gamesWon ?? 0,
      currentStreak: parsed.currentStreak ?? 0,
      maxStreak: parsed.maxStreak ?? 0,
      flawlessSolves: parsed.flawlessSolves ?? 0,
      lastDailyWinDate: parsed.lastDailyWinDate ?? null,
      attemptDistribution:
        Array.isArray(parsed.attemptDistribution) && parsed.attemptDistribution.length === 4
          ? (parsed.attemptDistribution as [number, number, number, number])
          : [0, 0, 0, 0],
      completedPuzzleIds: Array.isArray(parsed.completedPuzzleIds) ? parsed.completedPuzzleIds : [],
    };
  } catch {
    return { ...DEFAULT_STATS, attemptDistribution: [0, 0, 0, 0], completedPuzzleIds: [] };
  }
}

export function saveStats(stats: PlayerStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // ignore storage errors
  }
}

function getPreviousDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  const py = dt.getFullYear();
  const pm = String(dt.getMonth() + 1).padStart(2, '0');
  const pd = String(dt.getDate()).padStart(2, '0');
  return `${py}-${pm}-${pd}`;
}

export function countHintsUsed(hints: HintUsage): number {
  let count = 0;
  if (hints.tier1Used) count += 1;
  if (hints.tier2SlotIndex !== null) count += 1;
  if (hints.tier3SlotIndex !== null) count += 1;
  return count;
}

export function recordGameOutcome(params: {
  won: boolean;
  attemptsUsed: number;
  hints: HintUsage;
  puzzleId: string;
  isDaily: boolean;
  dateKey?: string;
}): PlayerStats {
  const prev = loadStats();
  const next: PlayerStats = {
    ...prev,
    attemptDistribution: [...prev.attemptDistribution] as [number, number, number, number],
    completedPuzzleIds: [...prev.completedPuzzleIds],
  };

  next.gamesPlayed += 1;

  if (params.won) {
    next.gamesWon += 1;
    const idx = Math.min(3, Math.max(0, params.attemptsUsed - 1));
    next.attemptDistribution[idx] += 1;

    if (countHintsUsed(params.hints) === 0) {
      next.flawlessSolves += 1;
    }

    if (!next.completedPuzzleIds.includes(params.puzzleId)) {
      next.completedPuzzleIds.push(params.puzzleId);
    }

    if (params.isDaily && params.dateKey) {
      if (next.lastDailyWinDate === params.dateKey) {
        // Już zaliczone dzisiaj
      } else if (next.lastDailyWinDate === getPreviousDateKey(params.dateKey)) {
        next.currentStreak += 1;
        next.lastDailyWinDate = params.dateKey;
      } else {
        next.currentStreak = 1;
        next.lastDailyWinDate = params.dateKey;
      }
      if (next.currentStreak > next.maxStreak) {
        next.maxStreak = next.currentStreak;
      }
    }
  } else if (params.isDaily && params.dateKey) {
    next.currentStreak = 0;
  }

  saveStats(next);
  return next;
}

export function loadProgress(puzzleKey: string): SavedPuzzleProgress | null {
  try {
    const raw = localStorage.getItem(PROGRESS_PREFIX + puzzleKey);
    if (!raw) return null;
    return JSON.parse(raw) as SavedPuzzleProgress;
  } catch {
    return null;
  }
}

export function saveProgress(progress: SavedPuzzleProgress): void {
  try {
    localStorage.setItem(PROGRESS_PREFIX + progress.puzzleKey, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

export function clearProgress(puzzleKey: string): void {
  try {
    localStorage.removeItem(PROGRESS_PREFIX + puzzleKey);
  } catch {
    // ignore storage errors
  }
}

const EVAL_SYMBOL: Record<TileEvaluation, string> = {
  exact: '🟩',
  shifted: '🟨',
  decoy: '⬜',
};

export function buildSpoilerFreeShareText(params: {
  isDaily: boolean;
  dailyNumber?: number;
  puzzleTitle: string;
  won: boolean;
  attempts: AttemptRecord[];
  hints: HintUsage;
  streak: number;
}): string {
  const headerTag =
    params.isDaily && params.dailyNumber
      ? `CHAINWORK #${params.dailyNumber}`
      : `CHAINWORK · ${params.puzzleTitle}`;
  const score = params.won ? `${params.attempts.length}/4` : 'X/4';
  const hintsUsed = countHintsUsed(params.hints);

  const tierGlyphs = [
    params.hints.tier1Used ? '◆' : '◇',
    params.hints.tier2SlotIndex !== null ? '◆' : '◇',
    params.hints.tier3SlotIndex !== null ? '◆' : '◇',
  ].join('');

  const gridLines = params.attempts.map((attempt) =>
    attempt.evaluations.map((ev) => EVAL_SYMBOL[ev]).join('')
  );

  const metaParts = [`Podpowiedzi ${hintsUsed}/3 (${tierGlyphs})`];
  if (params.isDaily && params.streak > 0) {
    metaParts.push(`Seria ${params.streak}`);
  }

  return [`${headerTag} · ${score}`, metaParts.join(' · '), '', ...gridLines].join('\n');
}
