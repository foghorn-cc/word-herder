import { GameHistoryEntry } from '@word-herder/engine';

export type EntitlementStatus = 'unlocked' | 'locked';

/**
 * Everything the app needs from "the backend" — deliberately small, since
 * cap-002 settled the real backend to data + auth only. One interface so
 * the stub (below) and the real Supabase/RevenueCat implementation are
 * interchangeable; screens never talk to Supabase/RevenueCat directly.
 */
export interface Backend {
  /** The word for a given local-date key (YYYY-MM-DD), same for every player. */
  getWordOfDay(dateKey: string): Promise<string>;

  /** Native only — web never calls these (per cap-002, web has no purchase path). */
  getEntitlementStatus(): Promise<EntitlementStatus>;
  purchase(): Promise<EntitlementStatus>;

  /** Whether the native app's one free (pre-purchase) puzzle has been used. */
  hasPlayedFreePuzzle(): Promise<boolean>;
  markFreePuzzlePlayed(): Promise<void>;

  /** Native only, and only once entitled — stats/streaks are account-gated. */
  getStatsHistory(): Promise<GameHistoryEntry[]>;
  recordGameResult(entry: GameHistoryEntry): Promise<void>;
  resetStats(): Promise<void>;
}
