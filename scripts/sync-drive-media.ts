// Sync a shared Google Drive folder into data/drive-media-manifest.json via keyless public folder view, Drive API v3, Apps Script endpoint, or local JSON

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'data', 'drive-media-manifest.json');
const FOLDER_MIME = 'application/vnd.google-apps.folder';
const VIDEO_EXT_RE = /\.(?:mp4|webm|m4v|mov)$/i;

function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !process.env[key]) process.env[key] = val;
  }
}

function parseArgs(argv: string[]) {
  const args: any = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--folder') args.folder = argv[++i];
    else if (a === '--key') args.key = argv[++i];
    else if (a === '--endpoint') args.endpoint = argv[++i];
    else if (a === '--from-json') args.fromJson = argv[++i];
    else if (a === '--merge') args.merge = true;
    else if (a === '--help' || a === '-h') args.help = true;
  }
  return args;
}

function extractFolderId(raw: unknown) {
  const s = String(raw || '').trim();
  const match = s.match(/\/folders\/([a-zA-Z0-9_-]{10,})/);
  return match ? match[1] : s;
}

function decodeHtmlEntities(str: string) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

async function listPublicDriveFolder(folderId: string, prefix = '', out: Record<string, any> = {}) {
  const url = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Public Drive folder HTTP ${res.status} for ${folderId}`);
  const html = await res.text();
  if (html.includes('ServiceLogin') || html.includes('accounts.google.com')) {
    throw new Error(`Folder ${folderId} is not publicly shared (set "Anyone with the link -> Viewer")`);
  }
  const entryRe = /id="entry-([a-zA-Z0-9_-]+)"[\s\S]*?<a\s+href="([^"]+)"[\s\S]*?<div\s+class="flip-entry-title">([^<]+)<\/div>/g;
  for (const match of html.matchAll(entryRe)) {
    const id = match[1];
    const href = match[2];
    const name = decodeHtmlEntities(match[3]).trim();
    if (!id || !name) continue;
    const rel = prefix ? `${prefix}/${name}` : name;
    if (href.includes('/folders/')) {
      await listPublicDriveFolder(id, rel, out);
    } else {
      out[rel] = VIDEO_EXT_RE.test(name) ? { id, mimeType: 'video/mp4' } : id;
    }
  }
  return out;
}

async function listDriveFolderApi(folderId: string, apiKey: string, prefix = '', out: Record<string, any> = {}) {
  let pageToken = '';
  do {
    const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
    const fields = encodeURIComponent('nextPageToken,files(id,name,mimeType)');
    const tokenPart = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '';
    const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=1000&supportsAllDrives=true&includeItemsFromAllDrives=true&key=${encodeURIComponent(apiKey)}${tokenPart}`;
    const res = await fetch(url);
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`Drive API HTTP ${res.status}: ${body.slice(0, 200)}`);
    }
    const data = await res.json();
    for (const file of data.files || []) {
      const rel = prefix ? `${prefix}/${file.name}` : file.name;
      if (file.mimeType === FOLDER_MIME) {
        await listDriveFolderApi(file.id, apiKey, rel, out);
      } else {
        const isVideo = typeof file.mimeType === 'string' && file.mimeType.startsWith('video/');
        out[rel] = isVideo ? { id: file.id, mimeType: file.mimeType } : file.id;
      }
    }
    pageToken = data.nextPageToken || '';
  } while (pageToken);
  return out;
}

function sortFilesMap(files: Record<string, unknown>) {
  return Object.fromEntries(
    Object.keys(files)
      .sort((a, b) => a.localeCompare(b, 'en'))
      .map(k => [k.replace(/\\/g, '/').replace(/^\/?(?:assets\/)?/, ''), files[k]])
  );
}

async function main() {
  loadDotEnv();
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log('Usage:');
    console.log('  node scripts/sync-drive-media.ts                                      (syncs rootFolderId from manifest, no API key needed)');
    console.log('  node scripts/sync-drive-media.ts --folder <FOLDER_ID_OR_URL>          (keyless public folder sync)');
    console.log('  node scripts/sync-drive-media.ts --folder <ID> --key <GOOGLE_API_KEY> (Drive API v3 for folders with >500 files/dir)');
    console.log('  node scripts/sync-drive-media.ts --endpoint <APPS_SCRIPT_JSON_URL>');
    console.log('  node scripts/sync-drive-media.ts --from-json <LOCAL_JSON_FILE>');
    return;
  }

  let existing: any = { version: 1, provider: 'google-drive', rootFolderId: '', updatedAt: null, files: {} };
  if (fs.existsSync(MANIFEST_PATH)) {
    try { existing = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')); } catch {}
  }

  let discovered = {};
  let rootFolderId = extractFolderId(args.folder || process.env.GOOGLE_DRIVE_FOLDER_ID || existing.rootFolderId || '');

  if (args.fromJson) {
    const raw = JSON.parse(fs.readFileSync(path.resolve(args.fromJson), 'utf8'));
    discovered = raw.files && typeof raw.files === 'object' ? raw.files : raw;
  } else if (args.endpoint || process.env.GOOGLE_DRIVE_ENDPOINT) {
    const endpoint = args.endpoint || process.env.GOOGLE_DRIVE_ENDPOINT;
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error(`Endpoint HTTP ${res.status}`);
    const raw = await res.json();
    discovered = raw.files && typeof raw.files === 'object' ? raw.files : raw;
    if (raw.rootFolderId && !rootFolderId) rootFolderId = raw.rootFolderId;
  } else {
    if (!rootFolderId) {
      console.error('Missing --folder <ID_OR_URL> (or rootFolderId in data/drive-media-manifest.json)');
      process.exit(1);
    }
    const apiKey = args.key || process.env.GOOGLE_DRIVE_API_KEY || '';
    discovered = apiKey
      ? await listDriveFolderApi(rootFolderId, apiKey)
      : await listPublicDriveFolder(rootFolderId);
  }

  const merged = args.merge ? { ...(existing.files || {}), ...discovered } : discovered;
  const manifest = {
    version: 1,
    provider: existing.provider || 'cloudflare-pages',
    baseUrl: existing.baseUrl || '',
    rootFolderId,
    updatedAt: new Date().toISOString(),
    files: sortFilesMap(merged)
  };

  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Synced ${Object.keys(manifest.files).length} Drive media entries -> data/drive-media-manifest.json`);
}

main().catch(err => {
  console.error('Sync failed:', err.message);
  process.exit(1);
});
