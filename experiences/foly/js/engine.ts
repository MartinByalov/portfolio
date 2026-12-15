import type { ItemInteraction } from './interactions.js';
import type { Rights } from './license.js';

export interface SnapshotRecord {
  id?: string | number;
  title?: string;
  image?: string;
  url?: string;
  detail?: string;
}

export interface FormatQuery {
  term?: string;
  category?: string;
  taxon?: string;
  type?: string;
  originalCaption?: boolean;
  record?: SnapshotRecord;
}

export interface ProviderConfig {
  id: string;
  adapter: string;
  query: FormatQuery;
}

export interface FormatRequirements {
  image: boolean;
  commercialReuse: boolean;
}

export interface FormatConfig {
  id: string;
  title: string;
  group: string;
  source: string;
  adapter: string;
  query: FormatQuery;
  interaction: string | null;
  enabled: boolean;
  providers?: ProviderConfig[];
  providerSelection?: 'daily-rotation' | 'priority';
  fallbackFamily?: string;
  requirements?: FormatRequirements;
}

export interface VisualSpec {
  type: string;
  value: number;
  min: number;
  max: number;
  label: string;
}

export interface FolyItem {
  id: string;
  formatId: string;
  title: string;
  subtitle?: string | null;
  description: string | null;
  image: string | null;
  imageAlt?: string | null;
  sourceName: string;
  sourceUrl?: string | null;
  sourceItemUrl?: string | null;
  author?: string | null;
  license?: string | null;
  licenseUrl?: string | null;
  attribution?: string | null;
  date?: string | null;
  facts: string[];
  interaction?: ItemInteraction | null;
  mediaAllowed?: boolean;
  sourceId?: string | null;
  publicDomain?: boolean;
  copyright?: string | null;
  unavailable?: boolean;
  mediaVerified?: boolean | null;
  mediaLicense?: string | null;
  mediaLicenseUrl?: string | null;
  mediaAttribution?: string | null;
  imageRevision?: number;
  rights?: Rights | null;
  visual?: VisualSpec | null;
  state?: string;
}

export type RawFolyItem = Partial<FolyItem>;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  readonly length?: number;
  key?(index: number): string | null;
  removeItem?(key: string): void;
}

export interface ItemCache {
  key?: (id: string) => string;
  get(id: string): FolyItem | null;
  set(id: string, item: FolyItem): void;
}

export type LegacyAdapter = (format: FormatConfig, date: Date) => Promise<RawFolyItem | null> | RawFolyItem | null;

export function dayKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function seed(text: string): number {
  let value = 2166136261;
  for (const char of text) {
    value ^= char.charCodeAt(0);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

export function pick<T>(items: readonly T[], key: string): T | null {
  return items.length ? items[seed(key) % items.length] : null;
}

export function shuffle<T>(items: readonly T[], key: string): T[] {
  const result = [...items];
  let state = seed(key);
  for (let i = result.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function safeUrl(value: string | null | undefined, hosts: readonly string[]): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && hosts.some(host => url.hostname === host || url.hostname.endsWith(`.${host}`));
  } catch {
    return false;
  }
}

export function cardImageUrl(value: string): string {
  try {
    const url = new URL(value);
    if (url.hostname === 'images.metmuseum.org') url.pathname = url.pathname.replace('/web-large/', '/web-thumb/');
    if (url.hostname === 'ids.si.edu' && !url.search && url.pathname.endsWith('&max=640')) {
      url.pathname = url.pathname.slice(0, -8);
      url.searchParams.set('max', '640');
    }
    if (['inaturalist-open-data.s3.amazonaws.com', 'static.inaturalist.org'].includes(url.hostname)) {
      url.pathname = url.pathname.replace(/(\/photos\/\d+\/)original\.(jpe?g|png)$/i, '$1medium.$2');
    }
    return url.href;
  } catch {
    return value;
  }
}

export function isMediaAllowed(item: RawFolyItem | null | undefined): boolean {
  if (!item?.image || !item.mediaAllowed) return false;
  if (item.sourceId && ['wikidata', 'wikipedia', 'nasaLibrary'].includes(item.sourceId)) {
    return (
      item.mediaVerified === true &&
      /^(CC0|Public domain|CC BY(?:-SA)? [\d.]+)$/i.test(item.mediaLicense || '') &&
      safeUrl(item.image, ['upload.wikimedia.org', 'thumb.wikimedia.org'])
    );
  }
  if (item.sourceId === 'smithsonian') {
    return item.publicDomain === true && item.license === 'CC0' && safeUrl(item.image, ['ids.si.edu']);
  }
  if (item.sourceId === 'met') {
    return item.publicDomain === true && item.license === 'CC0' && safeUrl(item.image, ['images.metmuseum.org']);
  }
  if (item.sourceId === 'cleveland') {
    return item.publicDomain === true && item.license === 'CC0' && safeUrl(item.image, ['openaccess-cdn.clevelandart.org']);
  }
  if (item.sourceId === 'chicago') {
    return item.publicDomain === true && item.license === 'CC0' && safeUrl(item.image, ['artic.edu']);
  }
  if (item.sourceId === 'gbif') {
    try {
      const url = new URL(item.image);
      return (
        url.protocol === 'https:' &&
        !!item.license &&
        ['CC0', 'CC BY', 'CC BY-SA'].includes(item.license) &&
        !!item.attribution &&
        /^https?:\/\/creativecommons\.org\/(publicdomain\/zero|licenses\/(by|by-sa))\//.test(item.licenseUrl || '')
      );
    } catch {
      return false;
    }
  }
  if (item.sourceId === 'nasa') {
    return item.publicDomain === true && !item.copyright && safeUrl(item.image, ['nasa.gov']);
  }
  return false;
}

export function normalize(item: RawFolyItem | null | undefined): FolyItem | null {
  if (!item?.id || !item?.formatId || !item?.title || !item?.sourceName) return null;
  const candidateUrl = item.sourceItemUrl ?? null;
  const sourceItemUrl =
    candidateUrl &&
    safeUrl(candidateUrl, [
      'metmuseum.org',
      'wikipedia.org',
      'wikimedia.org',
      'wikidata.org',
      'opentdb.com',
      'usgs.gov',
      'nasa.gov',
      'clevelandart.org',
      'artic.edu',
      'gbif.org',
      'si.edu',
      'n2t.net',
    ])
      ? candidateUrl
      : null;
  const image = isMediaAllowed(item) && item.image ? cardImageUrl(item.image) : null;
  return {
    id: item.id,
    formatId: item.formatId,
    title: item.title,
    subtitle: item.subtitle ?? null,
    description: item.description ?? null,
    image,
    imageAlt: item.imageAlt ?? null,
    sourceName: item.sourceName,
    sourceUrl: item.sourceUrl ?? null,
    sourceItemUrl,
    author: item.author ?? null,
    license: item.license ?? null,
    licenseUrl: item.licenseUrl ?? null,
    attribution: item.attribution ?? null,
    date: item.date ?? null,
    facts: Array.isArray(item.facts) ? item.facts.slice(0, 3) : [],
    interaction: item.interaction ?? null,
    mediaAllowed: !!image,
    sourceId: item.sourceId || null,
    publicDomain: item.publicDomain === true,
    copyright: item.copyright ?? null,
    unavailable: item.unavailable === true,
    mediaVerified: item.mediaVerified ?? null,
    mediaLicense: item.mediaLicense ?? null,
    mediaLicenseUrl: item.mediaLicenseUrl ?? null,
    mediaAttribution: item.mediaAttribution ?? null,
  };
}

export function dayCache(storage: StorageLike, date: Date): ItemCache {
  const prefix = `foly:v2:${dayKey(date)}:`;
  const expiry = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1).getTime();
  return {
    key: id => prefix + id,
    get(id) {
      try {
        const raw = storage.getItem(prefix + id);
        const entry = raw ? (JSON.parse(raw) as { expires?: number; item?: FolyItem }) : null;
        return entry?.expires === expiry && entry?.item ? entry.item : null;
      } catch {
        return null;
      }
    },
    set(id, item) {
      try {
        storage.setItem(prefix + id, JSON.stringify({ expires: expiry, item }));
      } catch {
        /* Quota or private browsing. */
      }
    },
  };
}

export async function resolve(
  format: FormatConfig,
  date: Date,
  cache: ItemCache,
  loaders: Record<string, LegacyAdapter>,
  fallback: (format: FormatConfig, date: Date) => Promise<RawFolyItem | null> | RawFolyItem | null,
): Promise<FolyItem | null> {
  const key = `${format.source}:${format.id}`;
  const saved = cache.get(key);
  const needsImageRefresh = saved && saved.imageRevision !== 4;
  if (saved?.formatId === format.id && saved?.title && saved?.sourceName && !needsImageRefresh) return normalize(saved);
  let item: FolyItem | null = null;
  try {
    item = normalize(await loaders[format.adapter]?.(format, date));
  } catch {
    /* Safe fallback below. */
  }
  if ((!item || !item.image) && ['met', 'cleveland', 'chicago'].includes(format.source)) {
    for (const adapter of ['cleveland', 'chicago']) {
      if (adapter === format.adapter || !loaders[adapter]) continue;
      try {
        const candidate = normalize(await loaders[adapter](format, date));
        if (candidate?.image) {
          item = candidate;
          break;
        }
      } catch {
        /* Try the next compatible museum. */
      }
    }
  }
  if (!item) {
    try {
      item = normalize(await fallback(format, date));
    } catch {
      item = null;
    }
  }
  if (item && !item.unavailable) cache.set(key, { ...item, imageRevision: 4 });
  return item;
}

export function queueTasks(limit = 4): <T>(task: () => Promise<T> | T) => Promise<T> {
  let active = 0;
  const waiting: Array<{ run: () => Promise<void> }> = [];
  const drain = (): void => {
    while (active < limit && waiting.length) {
      const job = waiting.shift()!;
      active++;
      job.run().finally(() => {
        active--;
        drain();
      });
    }
  };
  return <T>(task: () => Promise<T> | T): Promise<T> =>
    new Promise<T>((done, fail) => {
      waiting.push({ run: () => Promise.resolve().then(task).then(done, fail) });
      drain();
    });
}
