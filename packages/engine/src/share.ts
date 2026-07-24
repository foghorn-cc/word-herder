import { GuessResult, LetterState, MAX_GUESSES } from './types';

const TILE_EMOJI: Record<LetterState, string> = {
  correct: '\u{1F7E9}', // green square
  present: '\u{1F7E8}', // yellow square
  absent: '\u{2B1B}', // black square
};

export interface ShareOptions {
  /** Puzzle number (e.g. days since launch) — omit to leave it out of the header. */
  puzzleNumber?: number;
  /** Appended as a call-to-action link, e.g. the web app / store listing. */
  url?: string;
}

/** Builds Wordle-style spoiler-free share text: tile grid only, never the answer. */
export function buildShareText(
  guesses: GuessResult[],
  won: boolean,
  options: ShareOptions = {},
): string {
  const scoreLabel = won ? `${guesses.length}/${MAX_GUESSES}` : `X/${MAX_GUESSES}`;
  const header = `word-herder${options.puzzleNumber != null ? ` #${options.puzzleNumber}` : ''} ${scoreLabel}`;
  const grid = guesses
    .map((guess) => guess.map((letterResult) => TILE_EMOJI[letterResult.state]).join(''))
    .join('\n');

  return [header, '', grid, ...(options.url ? ['', options.url] : [])].join('\n');
}
