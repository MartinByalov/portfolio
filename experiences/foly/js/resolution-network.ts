export interface NetworkErrorLike {
  status?: number;
  name?: string;
  retryAfter?: string | null;
}

export interface CircuitBreakerOptions {
  threshold?: number;
  cooldown?: number;
  now?: () => number;
}

export interface CircuitBreaker {
  isOpen(id: string): boolean;
  success(id: string): void;
  failure(id: string, error: unknown): void;
}

export interface RetryOptions {
  sleep?: (ms: number) => Promise<void>;
  retries?: number;
  jitter?: number;
}

export interface RequestQueueOptions {
  globalLimit?: number;
  hostLimit?: number;
}

const retryable = new Set<number>([408, 425, 429, 500, 502, 503, 504]);

export const isInfrastructureFailure = (error: unknown): boolean => {
  const err = error as NetworkErrorLike | null | undefined;
  return (
    (typeof err?.status === 'number' && retryable.has(err.status)) ||
    (typeof err?.name === 'string' && ['AbortError', 'TimeoutError'].includes(err.name)) ||
    error instanceof TypeError
  );
};

export function circuitBreaker({ threshold = 3, cooldown = 600000, now = Date.now }: CircuitBreakerOptions = {}): CircuitBreaker {
  const entries = new Map<string, { count: number; at: number }>();
  return {
    isOpen(id: string): boolean {
      const e = entries.get(id);
      return !!e && e.count >= threshold && now() - e.at < cooldown;
    },
    success(id: string): void {
      entries.delete(id);
    },
    failure(id: string, error: unknown): void {
      if (!isInfrastructureFailure(error)) return;
      const e = entries.get(id);
      entries.set(id, { count: (e && now() - e.at < cooldown ? e.count : 0) + 1, at: now() });
    },
  };
}

// One shared scheduler for legacy adapters and candidate-pool adapters.
export const scheduleRequest = requestQueue();

export async function withNetworkRetry<T>(
  work: () => Promise<T>,
  { sleep = ms => new Promise(r => setTimeout(r, ms)), retries = 2, jitter = 0 }: RetryOptions = {},
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      if (attempt >= Math.min(2, retries) || !isInfrastructureFailure(error)) throw error;
      const header = (error as NetworkErrorLike | null | undefined)?.retryAfter;
      const seconds = header == null ? NaN : Number(header);
      const retryAfter = Number.isFinite(seconds) ? seconds * 1000 : header ? Date.parse(header) - Date.now() : NaN;
      // Do not hold a card for a long Retry-After; advance to another provider.
      if (retryAfter > 7000) throw error;
      await sleep(Math.max([250, 700][attempt] + jitter, Number.isFinite(retryAfter) ? retryAfter : 0));
    }
  }
}

export function requestQueue({ globalLimit = 4, hostLimit = 2 }: RequestQueueOptions = {}): <T>(
  url: string,
  work: () => Promise<T> | T,
) => Promise<T> {
  let active = 0;
  const hosts = new Map<string, number>();
  const waiting: Array<{ host: string; run: () => Promise<void> }> = [];
  const drain = (): void => {
    for (let i = 0; i < waiting.length && active < globalLimit; ) {
      const job = waiting[i];
      if ((hosts.get(job.host) || 0) >= hostLimit) {
        i++;
        continue;
      }
      waiting.splice(i, 1);
      active++;
      hosts.set(job.host, (hosts.get(job.host) || 0) + 1);
      job.run().finally(() => {
        active--;
        hosts.set(job.host, (hosts.get(job.host) ?? 1) - 1);
        drain();
      });
    }
  };
  return <T>(url: string, work: () => Promise<T> | T): Promise<T> =>
    new Promise<T>((resolve, reject) => {
      waiting.push({
        host: new URL(url).host,
        run: () => Promise.resolve().then(work).then(resolve, reject),
      });
      drain();
    });
}
