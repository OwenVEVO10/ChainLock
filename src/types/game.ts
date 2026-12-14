export type Suit = 'diamond' | 'circle' | 'triangle' | 'square';

export interface TileCard {
  id: string;
  word: string;
  suit: Suit;
}

export type SlotRuleKind =
  | { type: 'suit'; suit: Suit }
  | { type: 'notSuit'; suit: Suit }
  | { type: 'length'; length: number }
  | { type: 'minLength'; min: number }
  | { type: 'startsWith'; letter: string }
  | { type: 'endsWith'; letter: string }
  | { type: 'contains'; letter: string }
  | { type: 'suitAndLength'; suit: Suit; length: number };

export interface SlotSpec {
  rule: SlotRuleKind;
  label: string;
  /** Semantic clue describing the link from previous word to this word (for Tier 2 Hint & Victory breakdown) */
  bridgeClue: string;
  /** Compound phrase formed by previousWord -> thisWord, e.g. "MOONLIGHT" or "MOON LIGHT" */
  linkPhrase: string;
}

export interface Puzzle {
  id: string;
  title: string;
  difficulty: 'Standardowy' | 'Sprytny' | 'Mistrzowski';
  startAnchor: string;
  endAnchor: string;
  /** Closing link phrase formed by solution[3] -> endAnchor */
  closingLinkPhrase: string;
  /** 4 ordered solution tiles corresponding to slots 0..3 */
  solution: [TileCard, TileCard, TileCard, TileCard];
  /** 4 plausible decoy tiles */
  decoys: [TileCard, TileCard, TileCard, TileCard];
  /** 4 tile-logic specs corresponding to slots 0..3 */
  slots: [SlotSpec, SlotSpec, SlotSpec, SlotSpec];
}

export type TileEvaluation = 'exact' | 'shifted' | 'decoy';

export interface AttemptRecord {
  tileIds: [string, string, string, string];
  evaluations: [TileEvaluation, TileEvaluation, TileEvaluation, TileEvaluation];
}

export interface HintUsage {
  /** Tier 1: Eliminate 2 unused decoy cards */
  tier1Used: boolean;
  /** Tier 2: Reveal semantic bridge clue for next unsolved slot */
  tier2SlotIndex: number | null;
  /** Tier 3: Lock exact card into next unsolved slot */
  tier3SlotIndex: number | null;
}

export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'VICTORY' | 'GAME_OVER';

export interface SavedPuzzleProgress {
  puzzleKey: string; // e.g. "daily-2026-12-13" or "archive-p04"
  puzzleId: string;
  isDaily: boolean;
  dailyNumber?: number;
  dateKey?: string;
  placedIds: (string | null)[];
  lockedSlots: boolean[];
  attempts: AttemptRecord[];
  eliminatedDecoyIds: string[];
  confirmedChainIds: string[];
  hints: HintUsage;
  status: 'in_progress' | 'won' | 'lost';
  trayOrder: string[];
  completedAt?: number;
}

export interface PlayerStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  flawlessSolves: number; // Won with 0 hints used
  lastDailyWinDate: string | null;
  attemptDistribution: [number, number, number, number]; // Wins on attempt 1, 2, 3, 4
  completedPuzzleIds: string[];
}
