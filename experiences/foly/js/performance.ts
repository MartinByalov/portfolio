import { dayKey } from './engine.js';
import type { StorageLike } from './engine.js';

export interface ResponseCache {
  get<T = unknown>(key: string): T | null;
  set(key: string, data: unknown): void;
}

export interface BatchLookupOptions {
  delay?: number;
  max?: number;
}

// Small API responses are cached separately from final items. This avoids
// downloading a shared pool again when a different card is visited after refresh.
export function responseCache(storage: StorageLike | null | undefined, date: Date, maxBytes = 180000): ResponseCache {
  const prefix = `foly:responses:v1:${dayKey(date)}:`;
  const expires = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1).getTime();
  return {
    get<T = unknown>(key: string): T | null {
      try {
        const raw = storage?.getItem(prefix + key);
        const entry = raw ? (JSON.parse(raw) as { expires?: number; data?: T }) : null;
        return entry?.expires === expires ? (entry.data ?? null) : null;
      } catch {
        return null;
      }
    },
    set(key: string, data: unknown): void {
      try {
        const serialized = JSON.stringify({ expires, data });
        if (serialized.length * 2 <= maxBytes) storage?.setItem(prefix + key, serialized);
      } catch {
        /* A full/disabled storage must not block rendering. */
      }
    },
  };
}

export function sharedRequests(cache: ResponseCache, failureTTL = 30000): <T>(key: string, work: () => Promise<T> | T) => Promise<T> {
  const requests = new Map<string, { failedAt: number; promise: Promise<unknown> }>();
  return <T>(key: string, work: () => Promise<T> | T): Promise<T> => {
    const existing = requests.get(key);
    if (existing && (!existing.failedAt || Date.now() - existing.failedAt < failureTTL)) {
      return existing.promise as Promise<T>;
    }
    const saved = cache.get<T>(key);
    if (saved !== null) {
      const promise = Promise.resolve(saved);
      requests.set(key, { failedAt: 0, promise });
      return promise;
    }
    const entry: { failedAt: number; promise?: Promise<T> } = { failedAt: 0 };
    const promise = Promise.resolve()
      .then(work)
      .then(
        data => {
          cache.set(key, data);
          return data;
        },
        error => {
          entry.failedAt = Date.now();
          throw error;
        },
      );
    entry.promise = promise;
    requests.set(key, entry as { failedAt: number; promise: Promise<unknown> });
    return promise;
  };
}

// Coalesce titles arriving together. Each caller receives only its own result.
export function batchLookup<K, V>(
  load: (keys: K[]) => Promise<Map<K, V>>,
  { delay = 24, max = 40 }: BatchLookupOptions = {},
): (key: K) => Promise<V | null> {
  const waiting = new Map<K, Array<{ resolve: (value: V | null) => void; reject: (reason?: unknown) => void }>>();
  let timer: number | null = null;
  async function flush(): Promise<void> {
    timer = null;
    const entries = [...waiting.entries()].slice(0, max);
    entries.forEach(([key]) => waiting.delete(key));
    if (waiting.size) timer = setTimeout(flush, delay);
    try {
      const results = await load(entries.map(([key]) => key));
      entries.forEach(([key, callbacks]) => callbacks.forEach(({ resolve }) => resolve(results.get(key) ?? null)));
    } catch (error) {
      entries.forEach(([, callbacks]) => callbacks.forEach(({ reject }) => reject(error)));
    }
  }
  return (key: K): Promise<V | null> =>
    new Promise((resolve, reject) => {
      let callbacks = waiting.get(key);
      if (!callbacks) {
        callbacks = [];
        waiting.set(key, callbacks);
      }
      callbacks.push({ resolve, reject });
      if (timer === null) timer = setTimeout(flush, delay);
    });
}

// Bound DOM work per animation frame rather than rendering a burst of responses.
export function frameQueue<TCard, TItem>(
  render: (card: TCard, item: TItem) => void,
  requestFrame: (callback: () => void) => unknown,
  perFrame = 2,
): (card: TCard, item: TItem) => void {
  const waiting: Array<{ card: TCard; item: TItem }> = [];
  let scheduled = false;
  function flush(): void {
    const batch = waiting.splice(0, perFrame);
    for (const { card, item } of batch) render(card, item);
    if (waiting.length) requestFrame(flush);
    else scheduled = false;
  }
  return (card: TCard, item: TItem): void => {
    waiting.push({ card, item });
    if (!scheduled) {
      scheduled = true;
      requestFrame(flush);
    }
  };
}

export function pruneOldCache(storage: StorageLike | null | undefined, today: Date): void {
  if (!storage || typeof storage.length !== 'number' || typeof storage.key !== 'function' || typeof storage.removeItem !== 'function') {
    return;
  }
  const keep = dayKey(today);
  try {
    const obsolete: string[] = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (key && /^foly:(?:v\d+|responses:v\d+):\d{4}-\d{2}-\d{2}:/.test(key) && !key.includes(`:${keep}:`)) {
        obsolete.push(key);
      }
    }
    obsolete.forEach(key => storage.removeItem!(key));
  } catch {
    /* Private browsing. */
  }
}
