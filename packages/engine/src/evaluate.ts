import { GuessResult, LetterState, WORD_LENGTH } from './types';

/**
 * Scores a guess against the answer using Wordle's two-pass rule: exact
 * matches are claimed first, then duplicate letters are matched against
 * whatever of that letter remains unclaimed in the answer (not the raw
 * count), so e.g. guessing "ERROR" against answer "ROBOT" doesn't mark more
 * Rs/Os as present than actually remain.
 */
export function evaluateGuess(guess: string, answer: string): GuessResult {
  const g = guess.toLowerCase();
  const a = answer.toLowerCase();
  if (g.length !== WORD_LENGTH || a.length !== WORD_LENGTH) {
    throw new Error(`evaluateGuess requires ${WORD_LENGTH}-letter words`);
  }

  const states: LetterState[] = new Array(WORD_LENGTH).fill('absent');
  const remaining = new Map<string, number>();

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (g[i] === a[i]) {
      states[i] = 'correct';
    } else {
      remaining.set(a[i], (remaining.get(a[i]) ?? 0) + 1);
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (states[i] === 'correct') continue;
    const left = remaining.get(g[i]) ?? 0;
    if (left > 0) {
      states[i] = 'present';
      remaining.set(g[i], left - 1);
    }
  }

  return states.map((state, i) => ({ letter: g[i], state }));
}

export function isWinningResult(result: GuessResult): boolean {
  return result.every((letterResult) => letterResult.state === 'correct');
}
