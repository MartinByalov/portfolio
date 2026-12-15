export type FolyVisualType = 'image' | 'chart' | 'text';
export type FolyDiscoveryKind = 'image' | 'chart' | 'question' | 'text' | 'fact';

export interface FolyPolicy {
  provider: string;
  terms: string;
  available?: boolean;
  reason?: string;
  kind?: string;
  creditRequired?: boolean;
  content?: string;
}

export interface FolyChartRow {
  label: string;
  value: number;
}

export interface FolyRights {
  metadataLicense?: string;
  metadataLicenseUrl?: string;
  metadataProvider?: string;
  mediaLicense?: string;
  mediaLicenseUrl?: string;
  sourceItemUrl?: string;
  mediaUrl?: string | null;
  thumbUrl?: string | null;
  verifiedBy?: string;
  verifiedAt?: string;
  author?: string;
  source_url?: string;
  license_url?: string;
  license_name?: string;
  licenseEvidenceUrl?: string;
  deliveryMode?: string;
  retention?: string;
  attribution?: string;
  creator?: string;
  mediaTitle?: string;
  originalMediaUrl?: string;
  changes?: string;
  creditRequired?: boolean;
  chartProvider?: string;
  chartData?: string;
  historyUrl?: string;
  revisionUrl?: string;
  text?: string;
  textExcerpted?: boolean;
  imageEvidence?: string;
  imageCreator?: string;
  imageTitle?: string;
  imageAttribution?: string;
  imageCredit?: string;
  imageChanges?: string;
}

export interface FolyRawDiscovery {
  kind?: FolyDiscoveryKind;
  title?: string;
  subject?: string;
  subtitle?: string;
  description?: string;
  quote?: string;
  reveal?: string;
  image?: string | null;
  thumb?: string | null;
  url?: string;
  sourcePageUrl?: string;
  credit?: string;
  language?: string;
  options?: string[];
  chart?: FolyChartRow[];
  chartCountry?: string;
  rights?: FolyRights;
  nsfw?: boolean;
  adult?: boolean;
  explicit?: boolean;
  safe?: boolean;
}

export interface FolyDiscovery {
  sourceId: string;
  sourceName: string;
  category: string;
  kind: FolyDiscoveryKind;
  title: string;
  language?: string;
  originalLanguage?: string;
  machineTranslated?: boolean;
  rights: FolyRights;
  subject: string;
  subtitle: string;
  description: string;
  quote: string;
  reveal: string;
  image: string | null;
  thumb: string | null;
  url: string | null;
  sourcePageUrl?: string;
  credit: string;
  options?: string[];
  quizChoice?: string;
  chart?: FolyChartRow[];
  chartCountry?: string;
}

export type JsonFetcher = ((
  url: string,
  options?: {
    timeout?: number;
    signal?: AbortSignal;
    fetcher?: typeof globalThis.fetch;
    accept?: string;
  }
) => Promise<any>) & { cacheIdentity?: JsonFetcher };

export type ImageLoader = (
  url: string,
  options?: { timeout?: number; ImageClass?: typeof globalThis.Image }
) => Promise<string | void>;

export interface FolyFetchContext {
  json: JsonFetcher;
  random: () => number;
  imageLoader?: ImageLoader;
  category?: string;
}

export interface FolySource {
  id: string;
  name: string;
  category: string;
  fetch: (ctx: FolyFetchContext) => Promise<FolyRawDiscovery>;
  visualType?: FolyVisualType;
  enabled?: boolean;
  language?: string;
  languages?: string[];
  factCapable?: boolean;
  rightsPolicy?: FolyPolicy | null;
  imageCapable?: boolean;
  visualCapable?: boolean;
}

export interface FolySessionEntry {
  n: number;
  box: number;
  at: number;
  discovery: FolyDiscovery;
}
