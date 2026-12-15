import { dayKey, pick } from './engine.js';
import type { FolyItem, FormatConfig } from './engine.js';
import { SOURCE_REGISTRY } from './registry.js';
import { shortDescription } from './copy.js';

interface BackupRecord {
  id: string;
  title: string;
  description?: string;
  sourceName?: string;
  sourceId?: string;
  sourceItemUrl?: string;
  license?: string;
}

interface BackupData {
  pools?: Record<string, BackupRecord[]>;
}

let backup: Promise<BackupData | null> | undefined;

export async function fallback(format: FormatConfig, date: Date): Promise<FolyItem> {
  if (format.source === 'wikidata') {
    try {
      if (!backup) {
        backup = fetch('./data/knowledge-backup.json')
          .then(response => {
            if (!response.ok) throw new Error('Backup missing');
            return response.json() as Promise<BackupData>;
          })
          .catch(() => null);
      }
      const data = await backup;
      const category = format.query?.category;
      const record = category ? pick(data?.pools?.[category] || [], `${dayKey(date)}:${format.id}:backup`) : null;
      if (record) {
        return {
          id: record.id,
          formatId: format.id,
          title: record.title,
          description: shortDescription(record.description),
          sourceName: record.sourceName || 'Wikidata',
          sourceId: record.sourceId || 'wikidata',
          sourceItemUrl: record.sourceItemUrl,
          license: record.license,
          licenseUrl:
            record.sourceId === 'wikipedia'
              ? 'https://creativecommons.org/licenses/by-sa/4.0/'
              : 'https://creativecommons.org/publicdomain/zero/1.0/',
          attribution: record.sourceName || 'Wikidata',
          image: null,
          mediaAllowed: false,
          facts: [],
          date: dayKey(date),
        };
      }
    } catch {
      /* Continue to concise retry state. */
    }
  }
  return {
    id: `unavailable:${dayKey(date)}:${format.id}`,
    formatId: format.id,
    title: format.title,
    description: 'Try this pick again.',
    sourceName: SOURCE_REGISTRY[format.source]?.name || 'Foly',
    sourceId: format.source,
    image: null,
    date: dayKey(date),
    facts: [],
    interaction: null,
    mediaAllowed: false,
    unavailable: true,
  };
}
