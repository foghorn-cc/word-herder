import { buildShareText } from '../share';
import { evaluateGuess } from '../evaluate';

describe('buildShareText', () => {
  const guesses = [evaluateGuess('crank', 'crane'), evaluateGuess('crane', 'crane')];

  it('never includes the plain-text answer or guesses — only emoji tiles', () => {
    const text = buildShareText(guesses, true);
    expect(text).not.toMatch(/crane|crank/i);
    expect(text).toContain('\u{1F7E9}'); // green
  });

  it('shows guesses/max on a win', () => {
    const text = buildShareText(guesses, true);
    expect(text.split('\n')[0]).toBe('word-herder 2/6');
  });

  it("shows X/max on a loss", () => {
    const text = buildShareText(guesses, false);
    expect(text.split('\n')[0]).toBe('word-herder X/6');
  });

  it('includes the puzzle number when given', () => {
    const text = buildShareText(guesses, true, { puzzleNumber: 142 });
    expect(text.split('\n')[0]).toBe('word-herder #142 2/6');
  });

  it('appends the url as a call-to-action when given', () => {
    const text = buildShareText(guesses, true, { url: 'https://word-herder.app' });
    expect(text.trim().endsWith('https://word-herder.app')).toBe(true);
  });
});
