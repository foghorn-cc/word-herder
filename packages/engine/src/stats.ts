import { GameHistoryEntry, MAX_GUESSES, Stats } from './types';

/** History entries may arrive in any order — always sorted by date first. */
export function computeStats(history: GameHistoryEntry[]): Stats {
  const sorted = [...history].sort((a, b) => a.date.localeCompare(b.date));

  const gamesPlayed = sorted.length;
  const wins = sorted.filter((entry) => entry.won).length;
  const winPercent = gamesPlayed === 0 ? 0 : Math.round((wins / gamesPlayed) * 100);

  let currentStreak = 0;
  let maxStreak = 0;
  let running = 0;
  for (const entry of sorted) {
    running = entry.won ? running + 1 : 0;
    maxStreak = Math.max(maxStreak, running);
  }
  // Current streak is the run ending at the most recent entry.
  for (let i = sorted.length - 1; i >= 0 && sorted[i].won; i--) {
    currentStreak++;
  }

  const guessDistribution = new Array(MAX_GUESSES).fill(0);
  for (const entry of sorted) {
    if (entry.won && entry.guessCount >= 1 && entry.guessCount <= MAX_GUESSES) {
      guessDistribution[entry.guessCount - 1]++;
    }
  }

  return { gamesPlayed, winPercent, currentStreak, maxStreak, guessDistribution };
}
