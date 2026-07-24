import { GuessOutcome, WORD_LENGTH } from './types';
import { evaluateGuess } from './evaluate';
import { isValidWord } from './wordList';

/**
 * Validates and scores a guess in one step: checks length and dictionary
 * membership before evaluating, so callers only ever see 'invalid' for
 * guesses that can't be typed for real (i.e. never for the answer itself,
 * which isn't dictionary-restricted in the same sense).
 */
export function submitGuess(guess: string, answer: string): GuessOutcome {
  const g = guess.trim().toLowerCase();

  if (g.length !== WORD_LENGTH) {
    return { status: 'invalid', reason: 'wrong-length' };
  }
  if (!isValidWord(g)) {
    return { status: 'invalid', reason: 'not-a-word' };
  }

  return { status: 'scored', result: evaluateGuess(g, answer) };
}
