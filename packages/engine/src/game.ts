import { GameState, MAX_GUESSES } from './types';
import { submitGuess } from './validate';
import { isWinningResult } from './evaluate';

export function createGame(answer: string): GameState {
  return { answer: answer.toLowerCase(), guesses: [], status: 'in-progress' };
}

export type ApplyGuessResult =
  | { ok: true; game: GameState }
  | { ok: false; reason: 'wrong-length' | 'not-a-word' | 'game-over' };

/** Returns a new GameState — never mutates the one passed in. */
export function applyGuess(game: GameState, guess: string): ApplyGuessResult {
  if (game.status !== 'in-progress') {
    return { ok: false, reason: 'game-over' };
  }

  const outcome = submitGuess(guess, game.answer);
  if (outcome.status === 'invalid') {
    return { ok: false, reason: outcome.reason };
  }

  const guesses = [...game.guesses, outcome.result];
  const won = isWinningResult(outcome.result);
  const status = won ? 'won' : guesses.length >= MAX_GUESSES ? 'lost' : 'in-progress';

  return { ok: true, game: { ...game, guesses, status } };
}
