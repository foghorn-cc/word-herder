/**
 * The puzzle "day" a player is on, in their local timezone — used both to
 * query the word-of-day and to key stats history. Deliberately not UTC:
 * the daily reset happens at each player's local midnight.
 */
export function todayKey(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
