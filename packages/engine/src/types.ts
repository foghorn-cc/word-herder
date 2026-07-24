export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export type LetterState = 'correct' | 'present' | 'absent';

export interface LetterResult {
  letter: string;
  state: LetterState;
}

export type GuessResult = LetterResult[];

export type GuessOutcome =
  | { status: 'invalid'; reason: 'wrong-length' | 'not-a-word' }
  | { status: 'scored'; result: GuessResult };

export interface GameState {
  answer: string;
  guesses: GuessResult[];
  status: 'in-progress' | 'won' | 'lost';
}

export interface GameHistoryEntry {
  /** ISO date (YYYY-MM-DD) the puzzle was played on. */
  date: string;
  won: boolean;
  guessCount: number;
}

export interface Stats {
  gamesPlayed: number;
  winPercent: number;
  currentStreak: number;
  maxStreak: number;
  /** Index 0 = won in 1 guess, ... index 5 = won in 6 guesses. */
  guessDistribution: number[];
}
