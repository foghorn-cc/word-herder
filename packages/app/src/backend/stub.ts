import { ANSWERS, GameHistoryEntry } from '@word-herder/engine';
import { Backend, EntitlementStatus } from './types';

/**
 * TEMPORARY stand-in for the real Supabase/RevenueCat backend (fea-001 is
 * blocked on those accounts existing — see the orb's Notes). Picks a
 * deterministic word per date so the game is playable end-to-end locally.
 * All state is in-memory only — it resets on every reload. Swap this for a
 * real implementation of `Backend` once Supabase/RevenueCat are set up;
 * nothing above the backend layer should need to change.
 */
function hashDateKey(dateKey: string): number {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return hash;
}

let entitlement: EntitlementStatus = 'locked';
let freePuzzlePlayed = false;
const history: GameHistoryEntry[] = [];

export const stubBackend: Backend = {
  async getWordOfDay(dateKey) {
    const index = hashDateKey(dateKey) % ANSWERS.length;
    return ANSWERS[index];
  },

  async getEntitlementStatus() {
    return entitlement;
  },

  async purchase() {
    entitlement = 'unlocked';
    return entitlement;
  },

  async hasPlayedFreePuzzle() {
    return freePuzzlePlayed;
  },

  async markFreePuzzlePlayed() {
    freePuzzlePlayed = true;
  },

  async getStatsHistory() {
    return [...history];
  },

  async recordGameResult(entry) {
    history.push(entry);
  },

  async resetStats() {
    history.length = 0;
  },
};
