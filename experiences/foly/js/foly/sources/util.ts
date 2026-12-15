import type { FolyFetchContext, FolyRawDiscovery, FolySource, FolyVisualType } from '../types.js';

// Shared helpers for source adapters. An adapter is { id, name, category, fetch({ json, random }) }
// and returns a raw discovery: { title, subject, subtitle, description, quote, reveal, image, thumb, url, credit }.

export const source = (
  id: string,
  name: string,
  category: string,
  fetch: (ctx: FolyFetchContext) => Promise<FolyRawDiscovery>,
  visualType: FolyVisualType = 'image'
): FolySource => ({ id, name, category, fetch, visualType });

export const int = (random: () => number, max: number): number => Math.floor(random() * max);

export const pickOne = <T>(random: () => number, items?: T[] | null): T | undefined =>
  items?.length ? items[int(random, items.length)] : undefined;

export const pad = (value: number | string): string => String(value).padStart(2, '0');

export const join = (...parts: unknown[]): string =>
  (parts.flat(Infinity) as unknown[])
    .filter((part) => part != null && String(part).trim())
    .join(' · ');

export function https(value: string): string;
export function https<T>(value: T): T;
export function https(value: unknown): unknown {
  return typeof value === 'string' ? value.replace(/^http:\/\//, 'https://') : value;
}

export const randomDate = (random: () => number, from: Date): Date => {
  const first = from.getTime();
  const last = Date.now() - 864e5;
  return new Date(first + int(random, (last - first) / 864e5) * 864e5);
};

export const isoDay = (date: Date): string =>
  `${date.getUTCFullYear()}/${pad(date.getUTCMonth() + 1)}/${pad(date.getUTCDate())}`;

// Fetches a list once per page load and reuses it for later draws.
const memo = new Map<string, Promise<any>>();
export const once = <T = any>(key: string, load: () => Promise<T>): Promise<T> => {
  if (!memo.has(key)) {
    memo.set(
      key,
      load().catch((error) => {
        memo.delete(key);
        throw error;
      })
    );
  }
  return memo.get(key) as Promise<T>;
};

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  '#39': "'"
};

export const text = (html: unknown): string =>
  String(html ?? '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&(#\d+|#x[\da-f]+|\w+);/gi, (match, code: string) => {
      if (code[0] === '#') {
        return String.fromCodePoint(code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1)));
      }
      return ENTITIES[code.toLowerCase()] ?? match;
    })
    .replace(/[ \t\r\f\v]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .trim();

export const fail = (reason: string): never => {
  throw new Error(reason);
};
