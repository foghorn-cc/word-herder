import { submitGuess } from '../validate';
import { ANSWERS } from '../wordList';

describe('submitGuess', () => {
  it('rejects a guess of the wrong length', () => {
    const outcome = submitGuess('cat', 'crane');
    expect(outcome).toEqual({ status: 'invalid', reason: 'wrong-length' });
  });

  it('rejects a 5-letter string that is not a real word', () => {
    const outcome = submitGuess('zzzzz', 'crane');
    expect(outcome).toEqual({ status: 'invalid', reason: 'not-a-word' });
  });

  it('scores a valid word from the answer list', () => {
    const answer = ANSWERS[0];
    const outcome = submitGuess(answer, answer);
    expect(outcome.status).toBe('scored');
    if (outcome.status === 'scored') {
      expect(outcome.result.every((r) => r.state === 'correct')).toBe(true);
    }
  });

  it('accepts guesses beyond the answer list, from the wider valid-guess dictionary', () => {
    // "aahed" is a valid Wordle guess but never an answer.
    const outcome = submitGuess('aahed', ANSWERS[0]);
    expect(outcome.status).toBe('scored');
  });
});
