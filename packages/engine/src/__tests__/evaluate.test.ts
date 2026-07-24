import { evaluateGuess, isWinningResult } from '../evaluate';

describe('evaluateGuess', () => {
  it('marks every letter correct on an exact match', () => {
    const result = evaluateGuess('crane', 'crane');
    expect(result.map((r) => r.state)).toEqual(['correct', 'correct', 'correct', 'correct', 'correct']);
    expect(isWinningResult(result)).toBe(true);
  });

  it('marks every letter absent with no overlap at all', () => {
    const result = evaluateGuess('abcde', 'fghij');
    expect(result.map((r) => r.state)).toEqual(['absent', 'absent', 'absent', 'absent', 'absent']);
  });

  it('is case-insensitive', () => {
    const result = evaluateGuess('CRANE', 'crane');
    expect(result.map((r) => r.state)).toEqual(['correct', 'correct', 'correct', 'correct', 'correct']);
  });

  it('does not over-count a duplicated guess letter beyond how many remain in the answer', () => {
    // answer has 2 'a's and 3 'b's; guess has 3 'a's and 2 'b's, none in the
    // right position — only as many of each are marked present as exist.
    const result = evaluateGuess('bbaaa', 'aabbb');
    expect(result.map((r) => r.state)).toEqual(['present', 'present', 'present', 'present', 'absent']);
  });

  it('claims correct-position matches before distributing the rest as present', () => {
    // answer "aabbb": one 'a' is claimed by the correct match at index 1,
    // leaving one more 'a' to distribute — to the first remaining
    // occurrence in guess order, not all of them.
    const result = evaluateGuess('baaaa', 'aabbb');
    expect(result.map((r) => r.state)).toEqual(['present', 'correct', 'present', 'absent', 'absent']);
  });

  it('throws on non-5-letter input', () => {
    expect(() => evaluateGuess('bad', 'crane')).toThrow();
  });
});

describe('isWinningResult', () => {
  it('is false if any letter is not correct', () => {
    const result = evaluateGuess('crank', 'crane');
    expect(isWinningResult(result)).toBe(false);
  });
});
