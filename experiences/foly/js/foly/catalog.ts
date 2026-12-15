import { SOURCES } from './sources.js';
import { createFactSources } from './wikipedia.js';
import { discover, fetchJson, type DiscoverOptions } from './resolver.js';
import { loadImage } from './images.js';
import { normalizeLanguage } from './locale.js';
import type { FolyDiscovery, FolySource } from './types.js';

export function discoveryCatalog(requestedLanguage?: string | null): {
  primary: FolySource[];
  fallback: FolySource[];
} {
  const language = normalizeLanguage(requestedLanguage);
  return {
    primary: createFactSources(language),
    fallback: SOURCES.filter((source) => source.enabled && source.languages?.includes(language)),
  };
}

export interface DiscoverWithFallbackOptions extends DiscoverOptions {
  timeout?: number;
  language?: string;
}

// Admission and returned content must both satisfy the selected language.
// Unknown-language adapters remain available in preview, not in the homepage fallback.
export async function discoverWithFallback(
  primary: FolySource[],
  fallback: FolySource[],
  options: DiscoverWithFallbackOptions = {}
): Promise<FolyDiscovery & { failed: string[] }> {
  if (options.timeout !== undefined) {
    const controller = new AbortController();
    const timeout = options.timeout;
    if (!Number.isFinite(timeout) || timeout <= 0) throw new RangeError('Invalid discovery timeout');
    let timer: ReturnType<typeof setTimeout> | undefined;
    const expired = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        const error = new Error('Discovery timed out');
        controller.abort(error);
        reject(error);
      }, timeout);
    });
    const { timeout: _ignored, ...rest } = options;
    const baseJson = options.json || fetchJson;
    const baseImageLoader = options.imageLoader || loadImage;
    try {
      return await Promise.race([
        expired,
        discoverWithFallback(primary, fallback, {
          ...rest,
          signal: controller.signal,
          json: Object.assign(
            (url: string) => {
              controller.signal.throwIfAborted();
              return baseJson(url, { timeout: Math.min(4000, timeout), signal: controller.signal });
            },
            { cacheIdentity: baseJson }
          ),
          imageLoader: (url: string) => {
            controller.signal.throwIfAborted();
            return baseImageLoader(url, { timeout: Math.min(4000, timeout) });
          },
        }),
      ]);
    } finally {
      clearTimeout(timer);
      controller.abort(new Error('Discovery opening finished'));
    }
  }
  const language = normalizeLanguage(options.language || primary[0]?.language);
  const scoped = (sources: FolySource[]): FolySource[] =>
    sources
      .filter((source) => source.language === language || source.languages?.includes(language))
      .map((source) => ({
        ...source,
        fetch: async (context) => {
          const raw = await source.fetch(context);
          if (raw?.language !== language) throw Error('Discovery language does not match selected language');
          return raw;
        },
      }));
  try {
    return await discover(scoped(primary), options);
  } catch (error) {
    options.signal?.throwIfAborted();
    const primaryFailed = (error as { failed?: string[] } | null)?.failed || [];
    try {
      const result = await discover(scoped(fallback), options);
      return { ...result, failed: [...primaryFailed, ...(result.failed || [])] };
    } catch (fallbackError) {
      const fb = fallbackError as { failed?: string[] };
      fb.failed = [...primaryFailed, ...(fb.failed || [])];
      throw fallbackError;
    }
  }
}
