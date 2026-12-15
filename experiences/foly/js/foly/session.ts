import type { FolyDiscovery, FolySessionEntry } from './types.js';

// Discoveries live only in this page's memory, never in restorable browser storage.

export const TOTAL_BOXES = 100_000;
const LEGACY_KEY = 'foly:session:v1';

export interface FolySession {
  readonly opened: number[];
  readonly history: FolySessionEntry[];
  record(box: number, discovery: FolyDiscovery): FolySessionEntry;
}

export function createSession(storage: Storage | null | undefined): FolySession {
  const state: { opened: number[]; history: FolySessionEntry[] } = { opened: [], history: [] };
  try { storage?.removeItem(LEGACY_KEY); } catch { /* Storage may be blocked. */ }
  return {
    get opened(): number[] { return state.opened; },
    get history(): FolySessionEntry[] { return state.history; },
    record(box: number, discovery: FolyDiscovery): FolySessionEntry {
      const entry: FolySessionEntry = { n: state.history.length + 1, box, at: Date.now(), discovery };
      state.opened.push(box);
      state.history.push(entry);
      return entry;
    },
  };
}
