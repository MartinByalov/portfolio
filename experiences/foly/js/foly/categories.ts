import type { FolySource } from './types.js';

export interface CategorySummaryItem {
  name: string;
  registered: number;
  enabled: number;
}

export function categorySummary(sources: FolySource[]): CategorySummaryItem[] {
  return [...new Set(sources.map((source) => source.category))]
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({
      name,
      registered: sources.filter((source) => source.category === name).length,
      enabled: sources.filter((source) => source.category === name && source.enabled).length,
    }));
}

export function matchesCategory(category: string, query: string): boolean {
  const normalize = (value: unknown): string =>
    String(value).normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase().trim();
  const name = normalize(category);
  return normalize(query).split(/\s+/).every((term) => name.includes(term));
}
