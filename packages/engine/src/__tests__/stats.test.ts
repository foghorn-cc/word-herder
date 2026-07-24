import { computeStats } from '../stats';
import { GameHistoryEntry } from '../types';

function entry(date: string, won: boolean, guessCount = 3): GameHistoryEntry {
  return { date, won, guessCount };
}

describe('computeStats', () => {
  it('returns zeroed stats for no history', () => {
    expect(computeStats([])).toEqual({
      gamesPlayed: 0,
      winPercent: 0,
      currentStreak: 0,
      maxStreak: 0,
      guessDistribution: [0, 0, 0, 0, 0, 0],
    });
  });

  it('computes games played and win percent', () => {
    const stats = computeStats([entry('2026-01-01', true), entry('2026-01-02', false), entry('2026-01-03', true)]);
    expect(stats.gamesPlayed).toBe(3);
    expect(stats.winPercent).toBe(67); // 2/3 rounded
  });

  it('computes current streak as the run ending at the most recent game, regardless of input order', () => {
    const history = [
      entry('2026-01-03', true),
      entry('2026-01-01', true),
      entry('2026-01-02', false),
      entry('2026-01-04', true),
    ];
    const stats = computeStats(history);
    // Sorted: 01(win) 02(loss) 03(win) 04(win) -> current streak is 2 (03,04)
    expect(stats.currentStreak).toBe(2);
    expect(stats.maxStreak).toBe(2);
  });

  it('resets current streak to 0 if the most recent game was a loss, but keeps the historical max', () => {
    const history = [
      entry('2026-01-01', true),
      entry('2026-01-02', true),
      entry('2026-01-03', true),
      entry('2026-01-04', false),
    ];
    const stats = computeStats(history);
    expect(stats.currentStreak).toBe(0);
    expect(stats.maxStreak).toBe(3);
  });

  it('builds the guess distribution from wins only, indexed by guess count', () => {
    const history = [
      entry('2026-01-01', true, 1),
      entry('2026-01-02', true, 3),
      entry('2026-01-03', false, 6),
      entry('2026-01-04', true, 3),
    ];
    const stats = computeStats(history);
    expect(stats.guessDistribution).toEqual([1, 0, 2, 0, 0, 0]);
  });
});
