import { applyGuess, createGame } from '../game';
import { MAX_GUESSES } from '../types';

describe('applyGuess', () => {
  it('wins the game on a correct guess', () => {
    const game = createGame('crane');
    const outcome = applyGuess(game, 'crane');
    expect(outcome.ok).toBe(true);
    if (outcome.ok) {
      expect(outcome.game.status).toBe('won');
      expect(outcome.game.guesses).toHaveLength(1);
    }
  });

  it('does not mutate the game state passed in', () => {
    const game = createGame('crane');
    applyGuess(game, 'aahed');
    expect(game.guesses).toHaveLength(0);
  });

  it('rejects an invalid guess without consuming an attempt', () => {
    const game = createGame('crane');
    const outcome = applyGuess(game, 'zzzzz');
    expect(outcome).toEqual({ ok: false, reason: 'not-a-word' });
  });

  it('loses after the max number of wrong guesses', () => {
    let game = createGame('crane');
    const wrongGuesses = ['aahed', 'aalii', 'aargh', 'aarti', 'abaca', 'abaci'];
    expect(wrongGuesses).toHaveLength(MAX_GUESSES);

    for (const [i, guess] of wrongGuesses.entries()) {
      const outcome = applyGuess(game, guess);
      expect(outcome.ok).toBe(true);
      if (!outcome.ok) throw new Error('expected ok');
      game = outcome.game;
      if (i < wrongGuesses.length - 1) {
        expect(game.status).toBe('in-progress');
      }
    }

    expect(game.status).toBe('lost');
    expect(game.guesses).toHaveLength(MAX_GUESSES);
  });

  it('refuses further guesses once the game is over', () => {
    let game = createGame('crane');
    const won = applyGuess(game, 'crane');
    expect(won.ok).toBe(true);
    if (!won.ok) throw new Error('expected ok');
    game = won.game;

    const after = applyGuess(game, 'aahed');
    expect(after).toEqual({ ok: false, reason: 'game-over' });
  });
});
