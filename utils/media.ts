// Central media URL resolver: lesson pictures, video and audio load from the Cloudflare Pages media site

// The parts of an <img>, <video> or <audio> element that the fallback logic uses
export interface FallbackElement {
  tagName?: string;
  src?: string;
  dataset?: { [name: string]: string | undefined };
  getAttribute?(name: string): string | null;
  load?(): void;
}

export interface MediaInfo {
  fullPath: string;
  relativePath: string;
  fileName: string;
}

declare global {
  interface Window {
    __portfolioMediaFallback?: typeof advanceMediaFallback;
  }
}

const ASSET_SCOPE_RE = /^(?:it-\d+(?:-\d+)*|it-1[12]-(?:data|media|web|ict)(?:-\d+)*|inf-1[12]-(?:oop|sda|db|is)(?:-\d+)*|kaos-\d+(?:-\d+)*|python(?:-\d+)*|html|software|portfolio|about|ideas|blog|glossary)\//i;

const MEDIA_KEYS = new Set([
  'src',
  'image',
  'imagePath',
  'beforeImage',
  'afterImage',
  'poster',
  'assetPath',
  'thumbnail',
  'backgroundImage',
  'path',
  'fileName',
  'img',
  'logo',
  'iconImage'
]);

const MEDIA_CDN_BASE_URL = 'https://it-media-assets.pages.dev';

const DOWNLOAD_ONLY_EXT_RE = /\.(?:zip|rar|7z|docx?|xlsx?|pptx?|pdf|csv|txt)(?:[?#].*)?$/i;

function getCdnAssetUrl(relPath: string): string {
  if (!relPath) return '';
  if (DOWNLOAD_ONLY_EXT_RE.test(relPath)) return '';
  const clean = String(relPath)
    .trim()
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .split('/')
    .map(segment => encodeURIComponent(segment))
    .join('/');
  return clean ? `${MEDIA_CDN_BASE_URL}/${clean}` : '';
}

export function isVideoMediaPath(value: unknown): boolean {
  return typeof value === 'string' && /\.(?:mp4|webm|m4v|mov)(?:[?#].*)?$/i.test(value.trim());
}

// A path inside the media site, such as "it-8/it-8-3-1/photo.webp", or '' for full addresses and other values
function normalizeAssetPath(value: unknown): string {
  if (typeof value !== 'string') return '';
  const p = value.trim();
  if (!p || p.includes('IMAGE_PLACEHOLDER')) return '';
  if (/^(?:https?:|data:|blob:)/i.test(p)) return '';
  const normalized = p
    .replace(/\\/g, '/')
    .replace(/^\.\//, '')
    .replace(/^\/assets\//, '')
    .replace(/^assets\//, '')
    .replace(/^\/images\//, 'portfolio/')
    .replace(/^images\//, 'portfolio/')
    .replace(/^\/src\/assets\/images\//, 'portfolio/')
    .replace(/^src\/assets\/images\//, 'portfolio/');
  return ASSET_SCOPE_RE.test(normalized) ? normalized : '';
}

// Pictures, video and audio inside the media site load from it by their relative path; anything else stays as it is
export function getMediaCandidates(value: string): string[] {
  if (typeof value !== 'string') return [];
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('IMAGE_PLACEHOLDER')) return [value];
  if (/^(?:data:|blob:)/i.test(trimmed)) return [trimmed];
  const cdnUrl = getCdnAssetUrl(normalizeAssetPath(trimmed));
  return [cdnUrl || trimmed];
}

export function resolveMediaUrl(value: string): string {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('IMAGE_PLACEHOLDER')) return value;
  const candidates = getMediaCandidates(trimmed);
  return candidates[0] || value;
}

export function advanceMediaFallback(el: FallbackElement | null | undefined, originalValue = ''): boolean {
  if (!el) return false;
  const sourceRef = el.dataset?.mediaSrc || originalValue || el.getAttribute?.('src') || el.src || '';
  const localFallback = el.dataset?.fallbackLocal || '';
  if (!sourceRef && !localFallback) return false;
  const isVideo = el.tagName === 'VIDEO';
  const isAudio = el.tagName === 'AUDIO';
  const candidates = sourceRef ? getMediaCandidates(sourceRef) : [];
  if (localFallback && !candidates.includes(localFallback)) {
    candidates.push(localFallback);
  }
  if (candidates.length <= 1) return false;

  const currentSrc = el.getAttribute?.('src') || el.src || '';
  let idx = Number.parseInt(el.dataset?.fallbackIndex || '-1', 10);
  if (Number.isNaN(idx) || idx < 0) {
    const foundIdx = candidates.indexOf(currentSrc);
    idx = foundIdx >= 0 ? foundIdx : 0;
  }
  const nextIdx = idx + 1;
  if (nextIdx >= candidates.length) return false;

  if (el.dataset) {
    if (!el.dataset.mediaSrc && sourceRef) el.dataset.mediaSrc = sourceRef;
    el.dataset.fallbackIndex = String(nextIdx);
  }
  el.src = candidates[nextIdx];
  if ((isVideo || isAudio) && typeof el.load === 'function') el.load();
  return true;
}

export function resolveLessonMedia(value: any, key = ''): any {
  if (Array.isArray(value)) {
    return value.map(item => resolveLessonMedia(item));
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([childKey, childValue]) => [
        childKey,
        resolveLessonMedia(childValue, childKey)
      ])
    );
  }
  if (typeof value === 'string') {
    if (MEDIA_KEYS.has(key)) {
      return resolveMediaUrl(value);
    }
    // Resolve relative asset image src inside inline HTML content strings
    if (value.includes('<img') || value.includes('src=')) {
      return value.replace(
        /src=["']((?:\.?\/?assets\/)?(?:it-\d+(?:-\d+)*|it-1[12]-(?:data|media|web|ict)(?:-\d+)*|inf-1[12]-(?:oop|sda|db|is)(?:-\d+)*|kaos-\d+(?:-\d+)*|python(?:-\d+)*|html|other|glossary)\/[^"']+)["']/gi,
        (match, p1) => `src="${resolveMediaUrl(p1)}"`
      );
    }
  }
  return value;
}

export function getCleanMediaInfo(rawPath: string): MediaInfo {
  if (!rawPath || typeof rawPath !== 'string') return { fullPath: '', relativePath: '', fileName: '' };
  const trimmed = rawPath.trim();
  const rel = normalizeAssetPath(trimmed);
  const clean = rel || trimmed
    .replace(/^\/?(?:assets\/)?/, '')
    .replace(/^\.\//, '');

  const fileName = clean.split('/').pop() || '';
  const resolved = resolveMediaUrl(rel || trimmed);
  return {
    fullPath: resolved || trimmed,
    relativePath: clean,
    fileName
  };
}

export function recoverFailedMediaElements(root: ParentNode | null = typeof document !== 'undefined' ? document : null): void {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  root.querySelectorAll<HTMLImageElement>('img[data-fallback-local]').forEach(img => {
    if (img.complete && img.naturalWidth === 0) {
      advanceMediaFallback(img);
    }
  });
}

if (typeof window !== 'undefined') {
  window.__portfolioMediaFallback = advanceMediaFallback;
  window.addEventListener('error', (event) => {
    const target = event?.target as HTMLImageElement | null;
    if (target && target.tagName === 'IMG' && target.dataset?.fallbackLocal) {
      advanceMediaFallback(target);
    }
  }, true);
}
