import { normalizeLanguage, t } from './locale.js';
import { fetchJson } from './resolver.js';
import type { FolyDiscovery, JsonFetcher } from './types.js';

export type TextTranslator = (text: string, from: string, to: string) => Promise<string>;

// MyMemory GET accepts at most 500 UTF-8 bytes per segment.
export function translationSegments(text: string, limit: number = 480): string[] {
  if (!Number.isInteger(limit) || limit < 4 || limit > 500) throw new RangeError('Invalid translation byte limit');
  const segments: string[] = [];
  let remaining = String(text);
  const encoder = new TextEncoder();
  while (remaining) {
    let segment = '';
    let bytes = 0;
    for (const character of remaining) {
      const size = encoder.encode(character).length;
      if (bytes + size > limit) break;
      segment += character;
      bytes += size;
    }
    if (segment.length < remaining.length) {
      const boundaries = [...segment.matchAll(/[.!?。！？]\s+|\s+/gu)];
      const sentences = boundaries.filter((match) => /[.!?。！？]/u.test(match[0]));
      const boundary = sentences.at(-1) || boundaries.at(-1);
      if (boundary && boundary.index !== undefined && boundary.index > 0) {
        segment = segment.slice(0, boundary.index + boundary[0].length);
      }
    }
    segments.push(segment);
    remaining = remaining.slice(segment.length);
  }
  return segments;
}

export function createTranslationClient({
  json = fetchJson,
  delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),
}: {
  json?: JsonFetcher;
  delay?: (ms: number) => Promise<void>;
} = {}): TextTranslator {
  const cache = new Map<string, Promise<string>>();
  let queue: Promise<unknown> = Promise.resolve();
  const request = (url: string): Promise<any> => {
    const pending = queue.then(async () => {
      for (let attempt = 0; ; attempt++) {
        try {
          return await json(url);
        } catch (error) {
          const msg = error instanceof Error ? error.message : String(error);
          if (attempt >= 1 || !/HTTP (?:502|503|504)|fetch failed|failed to fetch|network|timeout|aborted/i.test(msg)) {
            throw error;
          }
          await delay(300);
        }
      }
    });
    queue = pending.catch(() => {});
    return pending;
  };

  return async (text: string, from: string, to: string): Promise<string> => {
    if (!text || from === to) return text;
    const key = JSON.stringify([text, from, to]);
    const existing = cache.get(key);
    if (existing) return existing;

    const pending = (async (): Promise<string> => {
      const translated: string[] = [];
      for (const segment of translationSegments(text)) {
        if (!segment.trim()) {
          translated.push(segment);
          continue;
        }
        const url = `https://api.mymemory.translated.net/get?${new URLSearchParams({
          q: segment.trim(),
          langpair: `${from}|${to}`,
        })}`;
        const result = await request(url);
        const value = result.responseData?.translatedText;
        if (
          Number(result.responseStatus) !== 200 ||
          result.quotaFinished ||
          typeof value !== 'string' ||
          !value.trim()
        ) {
          throw Error('Translation unavailable');
        }
        if (/^(?:MYMEMORY WARNING|QUERY LENGTH LIMIT EXCEEDED|INVALID LANGUAGE PAIR)/i.test(value.trim())) {
          throw Error('Translation unavailable');
        }
        const leading = segment.match(/^\s*/u)?.[0] ?? '';
        const trailing = segment.match(/\s*$/u)?.[0] ?? '';
        translated.push(leading + value.trim() + trailing);
      }
      return translated.join('');
    })();
    cache.set(key, pending);
    pending.catch(() => cache.delete(key));
    return pending;
  };
}

export async function translateDiscovery(
  original: FolyDiscovery,
  requestedLanguage: string,
  translate: TextTranslator
): Promise<FolyDiscovery> {
  const language = normalizeLanguage(requestedLanguage);
  if (original.language === language) return original;
  const sourceLang = original.language || 'en';
  const result: FolyDiscovery = {
    ...original,
    rights: { ...original.rights },
    language,
    originalLanguage: original.language,
    machineTranslated: true,
  };
  const fields: Array<'title' | 'description' | 'subtitle' | 'quote' | 'reveal'> = [
    'title',
    'description',
    'subtitle',
    'quote',
    'reveal',
  ];
  for (const field of fields) {
    if (original[field]) result[field] = await translate(original[field], sourceLang, language);
  }
  if (original.options) {
    result.options = await Promise.all(original.options.map((text) => translate(text, sourceLang, language)));
  }
  if (original.quizChoice) {
    result.quizChoice = await translate(original.quizChoice, sourceLang, language);
  }
  const topic = original.sourceId?.replace(/^wikipedia-/, '');
  if (topic) {
    result.category = t(topic === 'today' ? 'today' : topic, language);
    result.subject = result.category;
  }
  // This is a display adaptation. The original source and rights evidence stay intact.
  return result;
}

export function createDiscoveryTranslator(
  translate: TextTranslator = createTranslationClient()
): (discovery: FolyDiscovery, language: string) => Promise<FolyDiscovery> {
  const originals = new WeakMap<FolyDiscovery, FolyDiscovery>();
  const versions = new WeakMap<FolyDiscovery, Map<string, Promise<FolyDiscovery>>>();
  return async (discovery: FolyDiscovery, language: string): Promise<FolyDiscovery> => {
    const original = originals.get(discovery) || discovery;
    if (original.language === language) return original;
    let cache = versions.get(original);
    if (!cache) {
      cache = new Map();
      versions.set(original, cache);
    }
    let pending = cache.get(language);
    if (!pending) {
      pending = translateDiscovery(original, language, translate).then((result) => {
        originals.set(result, original);
        return result;
      });
      cache.set(language, pending);
      pending.catch(() => cache!.delete(language));
    }
    return pending;
  };
}
