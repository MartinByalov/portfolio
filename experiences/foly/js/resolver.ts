import { dayKey, shuffle, seed } from './engine.js';
import type { FolyItem, FormatConfig, ItemCache, ProviderConfig } from './engine.js';
import { validateRights } from './license.js';
import type { ValidationResult } from './license.js';
import { imageAvailable } from './media-health.js';
import type { SourceConfig } from './registry.js';
import { circuitBreaker, withNetworkRetry } from './resolution-network.js';
import type { CircuitBreaker, RetryOptions } from './resolution-network.js';
import type { PoolLoader } from './runtime-pools.js';

export interface EditionContext {
  usedIds: Set<string>;
  usedUrls: Set<string>;
  usedMedia: Set<string>;
  usedTitles: Set<string>;
  isDuplicate(item: FolyItem): boolean;
  claim(item: FolyItem): boolean;
}

export interface ResolutionContext {
  edition: EditionContext;
  circuitBreaker: CircuitBreaker;
  checkMedia: (url: string | null | undefined) => Promise<boolean>;
  debug: (format: FormatConfig, provider: ProviderConfig, reason: string) => void;
  cache?: ItemCache;
  sources?: Readonly<Record<string, SourceConfig>>;
  loaders?: Record<string, PoolLoader>;
  localPools?: Record<string, FolyItem[]>;
  retry?: RetryOptions;
}

export type ResolutionContextOptions = Partial<ResolutionContext>;

type KeyKind = 'id' | 'url' | 'media' | 'title';

export function editionContext(): EditionContext {
  const usedIds = new Set<string>();
  const usedUrls = new Set<string>();
  const usedMedia = new Set<string>();
  const usedTitles = new Set<string>();
  const owners = new Map<string, string>();
  const detailUrl = (item: FolyItem): string | null => {
    try {
      const url = new URL(item.sourceItemUrl!);
      return url.pathname === '/' && !url.search ? null : url.href;
    } catch {
      return null;
    }
  };
  const keys = (item: FolyItem): Array<[KeyKind, string]> =>
    (
      [
        ['id', item.id],
        ['url', detailUrl(item)],
        ['media', item.image],
        ['title', item.title?.trim().toLocaleLowerCase()],
      ] as Array<[KeyKind, string | null | undefined]>
    ).filter((entry): entry is [KeyKind, string] => Boolean(entry[1]));
  const buckets: Record<KeyKind, Set<string>> = {
    id: usedIds,
    url: usedUrls,
    media: usedMedia,
    title: usedTitles,
  };
  return {
    usedIds,
    usedUrls,
    usedMedia,
    usedTitles,
    isDuplicate(item: FolyItem): boolean {
      return keys(item).some(([kind, value]) => owners.has(`${kind}:${value}`) && owners.get(`${kind}:${value}`) !== item.formatId);
    },
    claim(item: FolyItem): boolean {
      if (this.isDuplicate(item)) return false;
      for (const [kind, value] of keys(item)) {
        owners.set(`${kind}:${value}`, item.formatId);
        buckets[kind].add(value);
      }
      return true;
    },
  };
}

export function createResolutionContext(options: ResolutionContextOptions = {}): ResolutionContext {
  return {
    edition: editionContext(),
    circuitBreaker: circuitBreaker(),
    checkMedia: imageAvailable,
    debug: (format, provider, reason) => {
      if ((globalThis as { FOLY_DEBUG?: unknown }).FOLY_DEBUG) console.debug(`[${format.id}] ${provider.id}: ${reason}`);
    },
    ...options,
  };
}

export async function validateResolvedItem(
  item: FolyItem | null | undefined,
  format: FormatConfig,
  ctx: ResolutionContext,
): Promise<ValidationResult> {
  if (!item || item.formatId !== format.id || !item.id || !item.title?.trim() || !item.sourceName || item.unavailable) {
    return { ok: false, reason: 'missing_required_field' };
  }
  if (!item.sourceId || !ctx.sources?.[item.sourceId]) return { ok: false, reason: 'invalid_source' };
  const rights = validateRights(item.rights, !!item.image);
  if (!rights.ok) return rights;
  if (format.requirements?.image && !item.image) return { ok: false, reason: 'missing_required_field' };
  if (item.image && !(await ctx.checkMedia(item.image))) return { ok: false, reason: 'media_failed' };
  if (ctx.edition.isDuplicate(item)) return { ok: false, reason: 'duplicate_item' };
  return { ok: true };
}

export function providerSequence(format: FormatConfig, date: Date): ProviderConfig[] {
  const providers = format.providers || [];
  return format.providerSelection === 'daily-rotation'
    ? shuffle(providers, `${dayKey(date)}:${format.id}:providers`)
    : providers.slice();
}

export async function resolveGuaranteed(format: FormatConfig, date: Date, ctx: ResolutionContext): Promise<FolyItem> {
  const key = `foly:v3:${dayKey(date)}:${format.id}`;
  const accept = async (candidate: FolyItem): Promise<{ ok: true; item: FolyItem } | { ok: false; reason?: string }> => {
    let verdict: ValidationResult;
    try {
      verdict = await validateResolvedItem(candidate, format, ctx);
    } catch {
      return { ok: false, reason: 'missing_required_field' };
    }
    if (!verdict.ok) return { ok: false, reason: verdict.reason };
    if (!ctx.edition.claim(candidate)) return { ok: false, reason: 'duplicate_item' };
    return { ok: true, item: { ...candidate, state: 'resolved' } };
  };
  let cached: FolyItem | null | undefined;
  try {
    cached = ctx.cache?.get(key);
  } catch {
    /* Blocked storage is not a content failure. */
  }
  const save = (item: FolyItem): void => {
    try {
      ctx.cache?.set(key, item);
    } catch {
      /* Keep the resolved card. */
    }
  };
  if (cached) {
    const verdict = await accept(cached);
    if (verdict.ok) return verdict.item;
  }
  for (const provider of providerSequence(format, date)) {
    if (ctx.circuitBreaker.isOpen(provider.id)) continue;
    const loader = ctx.loaders?.[provider.adapter];
    if (!loader) {
      ctx.debug(format, provider, 'invalid_source');
      continue;
    }
    let pool: FolyItem[];
    try {
      pool = await withNetworkRetry(() => loader(provider.query, format, date), { ...ctx.retry, jitter: seed(provider.id) % 75 });
      ctx.circuitBreaker.success(provider.id);
    } catch (error) {
      ctx.circuitBreaker.failure(provider.id, error);
      ctx.debug(format, provider, (error as { status?: number } | null)?.status === 429 ? 'rate_limited' : 'network_error');
      continue;
    }
    if (!Array.isArray(pool) || !pool.length) {
      ctx.debug(format, provider, 'empty_pool');
      continue;
    }
    for (const candidate of shuffle(pool, `${dayKey(date)}:${format.id}:${provider.id}`).slice(0, 8)) {
      const verdict = await accept(candidate);
      if (!verdict.ok) {
        ctx.debug(format, provider, verdict.reason || 'missing_required_field');
        continue;
      }
      save(verdict.item);
      return verdict.item;
    }
  }
  const local = (format.fallbackFamily ? ctx.localPools?.[format.fallbackFamily] : undefined) || [];
  for (const candidate of shuffle(local.filter(item => item.formatId === format.id), `${dayKey(date)}:${format.id}:local`)) {
    // Local guarantee cannot depend on third-party media hosts.
    if (candidate.image && !candidate.image.startsWith('./media/')) continue;
    const verdict = await accept(candidate);
    if (verdict.ok) {
      save(verdict.item);
      return verdict.item;
    }
  }
  throw new Error(`Build invariant violated: no validated local fallback for ${format.id}`);
}
