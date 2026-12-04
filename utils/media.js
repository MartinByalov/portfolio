// Central media URL resolver backed by Google Drive manifest
export const DRIVE_MANIFEST_URL = new URL('../data/drive-media-manifest.json', import.meta.url);
const ASSET_SCOPE_RE = /^(?:it-\d+(?:-\d+)*|it-1[12]-(?:data|media|web|ict)(?:-\d+)+|inf-1[12]-(?:oop|sda|db|is)(?:-\d+)+|kaos-\d+(?:-\d+)*|python-\d+(?:-\d+)*|software|portfolio|about|ideas|blog|glossary)\//i;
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
export const DEFAULT_MEDIA_CDN_BASE_URL = 'https://it-media-assets.pages.dev';
const driveEntriesByPath = new Map();
const pathByDriveId = new Map();
let mediaCdnBaseUrl = DEFAULT_MEDIA_CDN_BASE_URL;
let manifestLoadPromise = null;
function normalizeCdnBaseUrl(rawUrl) {
    return String(rawUrl || '').trim().replace(/\/+$/, '');
}
export function setMediaCdnBaseUrl(baseUrl) {
    mediaCdnBaseUrl = normalizeCdnBaseUrl(baseUrl);
}
const DOWNLOAD_ONLY_EXT_RE = /\.(?:zip|rar|7z|docx?|xlsx?|pptx?|pdf|csv|txt)(?:[?#].*)?$/i;
export function getCdnAssetUrl(relPath) {
    if (!mediaCdnBaseUrl || !relPath)
        return '';
    if (DOWNLOAD_ONLY_EXT_RE.test(relPath))
        return '';
    const clean = String(relPath)
        .trim()
        .replace(/\\/g, '/')
        .replace(/^\/+/, '')
        .split('/')
        .map(segment => encodeURIComponent(segment))
        .join('/');
    return clean ? `${mediaCdnBaseUrl}/${clean}` : '';
}
function normalizeManifestKey(rawKey) {
    return String(rawKey || '')
        .trim()
        .replace(/\\/g, '/')
        .replace(/^\.\//, '')
        .replace(/^\/?(?:assets\/)?/, '')
        .toLowerCase();
}
export function setDriveMediaManifest(manifest) {
    driveEntriesByPath.clear();
    pathByDriveId.clear();
    if (manifest && typeof manifest === 'object' && ('baseUrl' in manifest || 'cdnBaseUrl' in manifest)) {
        setMediaCdnBaseUrl(manifest.baseUrl || manifest.cdnBaseUrl || DEFAULT_MEDIA_CDN_BASE_URL);
    }
    else if (!mediaCdnBaseUrl) {
        setMediaCdnBaseUrl(DEFAULT_MEDIA_CDN_BASE_URL);
    }
    const files = manifest && typeof manifest === 'object' ? (manifest.files || manifest) : {};
    for (const [rawPath, entry] of Object.entries(files)) {
        if (rawPath === 'baseUrl' || rawPath === 'cdnBaseUrl' || rawPath === 'version' || rawPath === 'provider' || rawPath === 'rootFolderId' || rawPath === 'updatedAt')
            continue;
        if (!entry)
            continue;
        const id = typeof entry === 'string' ? entry.trim() : String(entry.id || entry.fileId || '').trim();
        if (!id)
            continue;
        const cleanPath = String(rawPath).trim().replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/?(?:assets\/)?/, '');
        const key = normalizeManifestKey(cleanPath);
        const mimeType = typeof entry === 'object' && entry.mimeType ? String(entry.mimeType) : '';
        driveEntriesByPath.set(key, { id, mimeType, path: cleanPath });
        if (!pathByDriveId.has(id))
            pathByDriveId.set(id, cleanPath);
    }
}
export function loadDriveMediaManifest(force = false) {
    if (manifestLoadPromise && !force)
        return manifestLoadPromise;
    manifestLoadPromise = (async () => {
        try {
            if (typeof fetch === 'function' && typeof window !== 'undefined') {
                const res = await fetch(DRIVE_MANIFEST_URL.href, { cache: 'no-cache' });
                if (res.ok) {
                    const data = await res.json();
                    setDriveMediaManifest(data);
                }
            }
            else if (typeof process !== 'undefined' && process.versions?.node) {
                const fs = await import('node:fs');
                const { fileURLToPath } = await import('node:url');
                const filePath = fileURLToPath(DRIVE_MANIFEST_URL);
                if (fs.existsSync(filePath)) {
                    setDriveMediaManifest(JSON.parse(fs.readFileSync(filePath, 'utf8')));
                }
            }
        }
        catch {
            // Keep empty manifest map when manifest cannot be read
        }
        return driveEntriesByPath.size;
    })();
    return manifestLoadPromise;
}
export function extractDriveFileId(value) {
    if (typeof value !== 'string')
        return '';
    const s = value.trim();
    if (!s)
        return '';
    const direct = s.match(/^gdrive:([a-zA-Z0-9_-]{10,})$/i);
    if (direct)
        return direct[1];
    const filePathMatch = s.match(/^https?:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/i);
    if (filePathMatch)
        return filePathMatch[1];
    const lh3Match = s.match(/^https?:\/\/lh\d\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]{10,})/i);
    if (lh3Match)
        return lh3Match[1];
    const queryMatch = s.match(/^https?:\/\/(?:drive\.google\.com|drive\.usercontent\.google\.com)\/(?:open|uc|thumbnail|download)\?[^#]*[?&]id=([a-zA-Z0-9_-]{10,})/i);
    if (queryMatch)
        return queryMatch[1];
    const queryFirst = s.match(/^https?:\/\/(?:drive\.google\.com|drive\.usercontent\.google\.com)\/(?:open|uc|thumbnail|download)\?id=([a-zA-Z0-9_-]{10,})/i);
    if (queryFirst)
        return queryFirst[1];
    return '';
}
export function getDriveImageUrl(fileId) {
    return `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}`;
}
export function getDriveThumbnailUrl(fileId, width = 2000) {
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w${width}`;
}
export function getDriveVideoUrl(fileId) {
    return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download&confirm=t`;
}
export function getDriveDownloadUrl(fileId) {
    return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download&confirm=t`;
}
export function getDriveVideoFallbackUrl(fileId) {
    return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;
}
export function getDrivePreviewUrl(fileId) {
    return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
}
export function isAudioMediaPath(value) {
    if (typeof value !== 'string')
        return false;
    const trimmed = value.trim();
    if (/\.(?:mp3|ogg|wav|m4a|flac)(?:[?#].*)?$/i.test(trimmed))
        return true;
    const rel = normalizeAssetPath(trimmed);
    const entry = rel ? driveEntriesByPath.get(normalizeManifestKey(rel)) : null;
    return Boolean(entry && entry.mimeType && entry.mimeType.startsWith('audio/'));
}
export function isVideoMediaPath(value) {
    if (typeof value !== 'string')
        return false;
    const trimmed = value.trim();
    if (/\.(?:mp4|webm|m4v|mov)(?:[?#].*)?$/i.test(trimmed))
        return true;
    const rel = normalizeAssetPath(trimmed);
    const entry = rel ? driveEntriesByPath.get(normalizeManifestKey(rel)) : null;
    if (entry && entry.mimeType && entry.mimeType.startsWith('video/'))
        return true;
    const id = extractDriveFileId(trimmed);
    if (id) {
        const mappedPath = pathByDriveId.get(id);
        if (mappedPath && /\.(?:mp4|webm|m4v|mov)$/i.test(mappedPath))
            return true;
        const mappedEntry = mappedPath ? driveEntriesByPath.get(normalizeManifestKey(mappedPath)) : null;
        if (mappedEntry && mappedEntry.mimeType && mappedEntry.mimeType.startsWith('video/'))
            return true;
    }
    return false;
}
export function normalizeAssetPath(value) {
    if (typeof value !== 'string')
        return '';
    const p = value.trim();
    if (!p || p.includes('IMAGE_PLACEHOLDER'))
        return '';
    if (/^(?:https?:|data:|blob:|gdrive:)/i.test(p)) {
        const driveId = extractDriveFileId(p);
        return driveId && pathByDriveId.has(driveId) ? pathByDriveId.get(driveId) : '';
    }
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
export function getMediaCandidates(value, options = {}) {
    if (typeof value !== 'string')
        return [];
    const trimmed = value.trim();
    if (!trimmed || trimmed.includes('IMAGE_PLACEHOLDER'))
        return [value];
    if (/^(?:data:|blob:)/i.test(trimmed))
        return [trimmed];
    const relPath = normalizeAssetPath(trimmed);
    const manifestEntry = relPath ? driveEntriesByPath.get(normalizeManifestKey(relPath)) : null;
    const directDriveId = extractDriveFileId(trimmed);
    const driveId = directDriveId || manifestEntry?.id || '';
    const isVideo = Boolean(options.isVideo)
        || isVideoMediaPath(trimmed)
        || isAudioMediaPath(trimmed)
        || Boolean(manifestEntry?.mimeType && (manifestEntry.mimeType.startsWith('video/') || manifestEntry.mimeType.startsWith('audio/')));
    // Direct media (images, video, audio) loads strictly from Cloudflare Pages by relative path.
    const cdnPath = relPath || (directDriveId && pathByDriveId.get(directDriveId)) || '';
    const cdnUrl = getCdnAssetUrl(cdnPath);
    if (cdnUrl) {
        return [cdnUrl];
    }
    const urls = [];
    if (driveId) {
        if (isVideo) {
            urls.push(getDriveVideoUrl(driveId), getDriveVideoFallbackUrl(driveId));
        }
        else {
            urls.push(getDriveImageUrl(driveId), getDriveThumbnailUrl(driveId));
        }
    }
    else {
        urls.push(trimmed);
    }
    return Array.from(new Set(urls.filter(Boolean)));
}
export function resolveMediaUrl(value, options = {}) {
    if (typeof value !== 'string')
        return value;
    const trimmed = value.trim();
    if (!trimmed || trimmed.includes('IMAGE_PLACEHOLDER'))
        return value;
    const candidates = getMediaCandidates(trimmed, options);
    return candidates[0] || value;
}
export function resolveDriveIdForMedia(value) {
    if (typeof value !== 'string')
        return '';
    const direct = extractDriveFileId(value);
    if (direct)
        return direct;
    const relPath = normalizeAssetPath(value);
    if (relPath) {
        const entry = driveEntriesByPath.get(normalizeManifestKey(relPath));
        if (entry?.id)
            return entry.id;
    }
    const directKey = normalizeManifestKey(value);
    return directKey ? (driveEntriesByPath.get(directKey)?.id || '') : '';
}
export function resolveDownloadUrl(value) {
    if (typeof value !== 'string')
        return value;
    const trimmed = value.trim();
    if (!trimmed)
        return value;
    const directId = extractDriveFileId(trimmed);
    if (directId)
        return getDriveDownloadUrl(directId);
    const cleaned = trimmed.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\//, '');
    const lessonMatch = cleaned.match(/^lessons\/(?:it|kaos)-\d+\/((?:it|kaos)-\d+(?:-\d+)*\/.+)$/i);
    const candidates = lessonMatch ? [lessonMatch[1], cleaned] : [cleaned];
    for (const key of candidates) {
        const entry = driveEntriesByPath.get(normalizeManifestKey(key));
        if (entry?.id)
            return getDriveDownloadUrl(entry.id);
    }
    return value;
}
export function resolveOptionalDriveMedia(driveKey, localFallback, options = {}) {
    const driveId = resolveDriveIdForMedia(driveKey);
    if (options.type === 'download') {
        return driveId ? getDriveDownloadUrl(driveId) : localFallback;
    }
    const relPath = normalizeAssetPath(driveKey) || String(driveKey || '').trim().replace(/\\/g, '/').replace(/^\/?(?:assets\/)?/, '');
    const cdnUrl = ASSET_SCOPE_RE.test(relPath) ? getCdnAssetUrl(relPath) : '';
    if (cdnUrl)
        return cdnUrl;
    if (!driveId)
        return localFallback;
    const isStream = options.type === 'video'
        || options.type === 'audio'
        || Boolean(options.isVideo)
        || isVideoMediaPath(driveKey)
        || isAudioMediaPath(driveKey);
    return isStream ? getDriveVideoUrl(driveId) : getDriveImageUrl(driveId);
}
export function advanceMediaFallback(el, originalValue = '') {
    if (!el)
        return false;
    const sourceRef = el.dataset?.mediaSrc || originalValue || el.getAttribute?.('src') || el.src || '';
    const localFallback = el.dataset?.fallbackLocal || '';
    if (!sourceRef && !localFallback)
        return false;
    const isVideo = el.tagName === 'VIDEO';
    const isAudio = el.tagName === 'AUDIO';
    const candidates = sourceRef
        ? getMediaCandidates(sourceRef, { isVideo: isVideo || isAudio || isAudioMediaPath(sourceRef) })
        : [];
    if (localFallback && !candidates.includes(localFallback)) {
        candidates.push(localFallback);
    }
    if (candidates.length <= 1)
        return false;
    const currentSrc = el.getAttribute?.('src') || el.src || '';
    let idx = Number.parseInt(el.dataset?.fallbackIndex || '-1', 10);
    if (Number.isNaN(idx) || idx < 0) {
        const foundIdx = candidates.indexOf(currentSrc);
        idx = foundIdx >= 0 ? foundIdx : 0;
    }
    const nextIdx = idx + 1;
    if (nextIdx >= candidates.length)
        return false;
    if (el.dataset) {
        if (!el.dataset.mediaSrc && sourceRef)
            el.dataset.mediaSrc = sourceRef;
        el.dataset.fallbackIndex = String(nextIdx);
    }
    el.src = candidates[nextIdx];
    if ((isVideo || isAudio) && typeof el.load === 'function')
        el.load();
    return true;
}
const LESSON_RESOURCE_HREF_RE = /^\/?(?:lessons\/(?:it|kaos)-\d+\/)?(?:it|kaos)-\d+(?:-\d+)*\/[^/]+\.(?:zip|rar|7z|docx?|xlsx?|pptx?|pdf|csv|txt)$/i;
export function resolveLessonMedia(value, key = '') {
    if (Array.isArray(value)) {
        return value.map(item => resolveLessonMedia(item));
    }
    if (value && typeof value === 'object') {
        return Object.fromEntries(Object.entries(value).map(([childKey, childValue]) => [
            childKey,
            resolveLessonMedia(childValue, childKey)
        ]));
    }
    if (typeof value === 'string') {
        if (MEDIA_KEYS.has(key)) {
            return resolveMediaUrl(value);
        }
        if (key === 'href' && LESSON_RESOURCE_HREF_RE.test(value.trim())) {
            return resolveDownloadUrl(value);
        }
        // Resolve relative asset image src inside inline HTML content strings
        if (value.includes('<img') || value.includes('src=')) {
            return value.replace(/src=["']((?:\.?\/?assets\/)?(?:it-\d+(?:-\d+)*|it-1[12]-(?:data|media|web|ict)(?:-\d+)+|inf-1[12]-(?:oop|sda|db|is)(?:-\d+)+|kaos-\d+(?:-\d+)*|other|glossary)\/[^"']+)["']/gi, (match, p1) => `src="${resolveMediaUrl(p1)}"`);
        }
    }
    return value;
}
export function getCleanMediaInfo(rawPath) {
    if (!rawPath || typeof rawPath !== 'string')
        return { fullPath: '', relativePath: '', fileName: '' };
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
export function recoverFailedMediaElements(root = typeof document !== 'undefined' ? document : null) {
    if (!root || typeof root.querySelectorAll !== 'function')
        return;
    root.querySelectorAll('img[data-fallback-local]').forEach(img => {
        if (img.complete && img.naturalWidth === 0) {
            advanceMediaFallback(img);
        }
    });
}
if (typeof window !== 'undefined') {
    window.__portfolioMediaFallback = advanceMediaFallback;
    window.addEventListener('error', (event) => {
        const target = event?.target;
        if (target && target.tagName === 'IMG' && target.dataset?.fallbackLocal) {
            advanceMediaFallback(target);
        }
    }, true);
}
