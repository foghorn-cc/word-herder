import answersData from './data/answers.json';
import validGuessesData from './data/validGuesses.json';

/** Curated list a puzzle's answer is drawn from — words a player would recognize. */
export const ANSWERS: readonly string[] = answersData as string[];

/**
 * Every word accepted as a guess: the curated answers plus a much larger,
 * permissive dictionary. Built once as a Set for O(1) membership checks.
 */
export const VALID_GUESSES: ReadonlySet<string> = new Set([
  ...ANSWERS,
  ...(validGuessesData as string[]),
]);

export function isValidWord(word: string): boolean {
  return VALID_GUESSES.has(word.toLowerCase());
}
