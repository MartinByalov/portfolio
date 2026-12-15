import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import fsp from 'fs/promises';
import crypto from 'crypto';
import { spawn, spawnSync } from 'child_process';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load missing environment variables from local .env without overriding explicit process.env values
(function loadDotEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    if (!(key in process.env)) process.env[key] = trimmed.slice(eq + 1).trim();
  }
})();
const require = createRequire(import.meta.url);
const typeScriptArgs = [path.join(__dirname, 'node_modules', 'typescript', 'bin', 'tsc'), '-p', path.join(__dirname, 'tsconfig.json')];
// `npm run dev` builds once before the compiled utils are imported, because dist/ is not in git.
if (process.argv.includes('--compile')) spawnSync(process.execPath, typeScriptArgs, { stdio: 'inherit' });
const { newsImageCandidates } = await import('./dist/utils/newsImages.js');
const { ZipArchive } = require('archiver');
const classroomStorageRoot = path.join(__dirname, 'uploads', 'classroom-drop');
interface ClassroomFile {
  id: string;
  originalName: string;
  storedPath: string;
  studentName?: string;
  studentKey?: string;
  comment?: string;
  size: number;
  mimeType: string;
  uploadedAt: number;
}
interface ClassroomRoom {
  id: string;
  teacherToken: string;
  title: string;
  instructions: string;
  createdAt: number;
  expiresAt: number;
  materials: ClassroomFile[];
  submissions: ClassroomFile[];
}
const classroomRooms = new Map<string, ClassroomRoom>();
const classroomUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => {
      fs.mkdir(classroomStorageRoot, { recursive: true }, err => cb(err, classroomStorageRoot));
    }
  }),
  limits: { fileSize: 25 * 1024 * 1024 }
});

const classroomAllowedExtensions = new Set([
  '.doc', '.docx', '.pdf', '.xls', '.xlsx', '.ppt', '.pptx', '.csv',
  '.txt', '.zip', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.odt', '.ods', '.odp'
]);

function classroomId() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

function classroomToken() {
  return `${crypto.randomUUID()}${crypto.randomUUID()}`;
}

function classroomPublicFile(file: ClassroomFile) {
  return {
    id: file.id,
    name: file.originalName,
    ...(file.studentName ? { studentName: file.studentName } : {}),
    size: file.size,
    mimeType: file.mimeType,
    uploadedAt: file.uploadedAt
  };
}

function classroomRoomResponse(room: ClassroomRoom, includeSubmissions = false) {
  return {
    id: room.id,
    title: room.title,
    instructions: room.instructions,
    createdAt: room.createdAt,
    expiresAt: room.expiresAt,
    materials: room.materials.map(classroomPublicFile),
    ...(includeSubmissions ? { submissions: room.submissions.map(classroomSubmissionResponse) } : {})
  };
}

function classroomSubmissionResponse(file: ClassroomFile) {
  return { ...classroomPublicFile(file), comment: file.comment || '', status: 'Предадено' };
}

function findClassroomRoom(req: Request, res: Response) {
  const room = classroomRooms.get(String(req.params.roomId || '').toUpperCase());
  if (!room || room.expiresAt < Date.now()) {
    if (room) classroomRooms.delete(room.id);
    res.status(404).json({ error: 'Стаята не е намерена или е изтекла.' });
    return null;
  }
  return room;
}

function classroomFileAllowed(originalName: string) {
  const extension = path.extname(originalName || '').toLowerCase();
  return classroomAllowedExtensions.has(extension);
}

function classroomOriginalName(originalName?: string) {
  let name = String(originalName || 'file');
  // Some multipart clients expose UTF-8 filenames decoded as Latin-1.
  const mojibakeScore = (value: string) => (value.match(/[ÃÂÐÑ]/g) || []).length + (value.match(/�/g) || []).length * 3;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (!/[ÃÂÐÑ]/.test(name)) break;
    try {
      const repaired = Buffer.from(name, 'latin1').toString('utf8');
      if (repaired.includes('�') || mojibakeScore(repaired) >= mojibakeScore(name)) break;
      name = repaired;
    } catch { break; }
  }
  return name;
}

// Helper to load .env variables into process.env if present
function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    try {
      const content = fs.readFileSync(envPath, 'utf8');
      content.split(/\r?\n/).forEach(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx !== -1) {
          const key = trimmed.slice(0, eqIdx).trim();
          const val = trimmed.slice(eqIdx + 1).trim();
          process.env[key] = val;
        }
      });
    } catch (e: any) {
      console.warn('Could not read .env:', e.message);
    }
  }
}
loadEnv();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const liveReloadClients = new Set<Response>();
const liveReloadExtensions = new Set(['.html', '.htm', '.css', '.js', '.json', '.md', '.mdx']);
const liveReloadIgnoredDirectories = new Set(['.git', 'node_modules']);
let liveReloadTimer: NodeJS.Timeout | null = null;

app.use(express.json());

// Server-Sent Events endpoint for browser live reload during local development.
app.get('/__live_reload', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  res.write(': connected\n\n');

  liveReloadClients.add(res);
  req.on('close', () => liveReloadClients.delete(res));
});

function notifyLiveReload(filePath: string) {
  if (liveReloadTimer) clearTimeout(liveReloadTimer);
  liveReloadTimer = setTimeout(() => {
    liveReloadTimer = null;
    broadcastReload(filePath);
  }, 100);
}

function broadcastReload(filePath: string) {
  const relativePath = path.relative(__dirname, filePath);
  const payload = JSON.stringify({ path: relativePath, timestamp: Date.now() });
  for (const client of liveReloadClients) {
    try {
      client.write(`event: reload\ndata: ${payload}\n\n`);
    } catch {
      liveReloadClients.delete(client);
    }
  }
}

function watchForLiveReload(directory: string) {
  if (!fs.existsSync(directory)) return;
  try {
    fs.watch(directory, { recursive: true }, (eventType, filename) => {
      if (!filename) return;
      const fileName = String(filename);
      const parts = fileName.split(/[\\/]/);
      if (parts.some(part => liveReloadIgnoredDirectories.has(part))) return;
      const extension = path.extname(fileName).toLowerCase();
      if (liveReloadExtensions.has(extension)) {
        notifyLiveReload(path.join(directory, fileName));
      }
    });
  } catch (error: any) {
    console.warn(`[live-reload] Could not watch ${directory}: ${error.message}`);
  }
}

// Live reload watcher is disabled by default; set LIVE_RELOAD=1 to enable it.
if (process.env.LIVE_RELOAD === '1') {
  watchForLiveReload(__dirname);
}

// Ensure proper mime type mapping for epub files
express.static.mime.define({
  'application/epub+zip': ['epub']
});

// Serve static assets from lesson directories
app.use('/lessons', express.static(path.join(__dirname, 'curriculum', 'lessons')));
app.use('/it-8-2-5', express.static(path.join(__dirname, 'it-8-2-5')));
app.use('/it-8-2-5', express.static(path.join(__dirname, 'curriculum', 'lessons', 'it-8', 'it-8-2-5')));
// Keep the legacy root URL working for links that predate the tools directory.
app.get('/inv.html', (req, res) => {
  res.redirect('/tools/inv.html');
});
// Redirect legacy calculators path to the canonical index page
app.get('/tools/calculators/calculators.html', (req, res) => {
  res.redirect('/tools/calculators/index.html');
});
// Browsers request this conventional path when a page has no explicit icon.
app.get('/favicon.ico', (req, res) => {
  res.redirect('https://it-media-assets.pages.dev/portfolio/favicon.svg');
});
// Block static exposure of internal server files, private sources, build output, uploads, dependencies, and dotfiles
const BLOCKED_STATIC_RE = /^\/(?:dist|private|uploads|worker|node_modules)(?:\/|$)|^\/(?:server\.[jt]s|package(?:-lock)?\.json|[^/]+\.md)$|(?:^|\/)\.[^/]+/i;
app.use((req, res, next) => {
  if (req.path.startsWith('/api/') || req.path === '/__live_reload') return next();
  if (BLOCKED_STATIC_RE.test(req.path)) return res.status(404).end();
  next();
});
app.use(express.static(path.join(__dirname, 'dist')));
app.use(express.static(__dirname, {
  dotfiles: 'deny',
  extensions: ['html', 'htm'],
  index: ['index.html']
}));

// Temporary no-account classroom rooms for distributing and collecting files.
app.post('/api/classroom/rooms', async (req, res) => {
  const title = String(req.body?.title || '').trim().slice(0, 120);
  const instructions = String(req.body?.instructions || '').trim().slice(0, 5000);
  if (!title) return res.status(400).json({ error: 'Заглавието е задължително.' });

  let id;
  do { id = classroomId(); } while (classroomRooms.has(id));
  const room = {
    id,
    teacherToken: classroomToken(),
    title,
    instructions,
    createdAt: Date.now(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
    materials: [],
    submissions: []
  };
  classroomRooms.set(id, room);
  res.status(201).json({ ...classroomRoomResponse(room, true), teacherToken: room.teacherToken });
});

app.get('/api/classroom/rooms/:roomId', (req, res) => {
  const room = findClassroomRoom(req, res);
  if (!room) return;
  const isTeacher = req.query.teacherToken === room.teacherToken;
  const response = classroomRoomResponse(room, isTeacher);
  if (!isTeacher && req.query.studentKey) {
    response.submissions = room.submissions.filter(file => file.studentKey === String(req.query.studentKey)).map(classroomSubmissionResponse);
  }
  res.json({ ...response, isTeacher });
});

app.post('/api/classroom/rooms/:roomId/materials', classroomUpload.single('file'), async (req, res) => {
  const room = findClassroomRoom(req, res);
  if (!room) return;
  if (req.body?.teacherToken !== room.teacherToken) {
    if (req.file) await fsp.unlink(req.file.path).catch(() => {});
    return res.status(403).json({ error: 'Невалиден учителски ключ.' });
  }
  const originalName = classroomOriginalName(req.file?.originalname);
  if (!req.file || !classroomFileAllowed(originalName)) {
    if (req.file) await fsp.unlink(req.file.path).catch(() => {});
    return res.status(400).json({ error: 'Файлът е задължителен или типът му не е разрешен.' });
  }
  const file = { id: crypto.randomUUID(), originalName, storedPath: req.file.path, size: req.file.size, mimeType: req.file.mimetype, uploadedAt: Date.now() };
  room.materials.push(file);
  res.status(201).json({ file: classroomPublicFile(file) });
});

app.post('/api/classroom/rooms/:roomId/submissions', classroomUpload.single('file'), async (req, res) => {
  const room = findClassroomRoom(req, res);
  if (!room) return;
  const originalName = classroomOriginalName(req.file?.originalname);
  if (!req.file || !classroomFileAllowed(originalName)) {
    if (req.file) await fsp.unlink(req.file.path).catch(() => {});
    return res.status(400).json({ error: 'Файлът е задължителен или типът му не е разрешен.' });
  }
  const studentName = String(req.body?.studentName || '').trim().slice(0, 80);
  const studentKey = String(req.body?.studentKey || '').trim().slice(0, 120);
  const comment = String(req.body?.comment || '').trim().slice(0, 2000);
  if (!studentName || !studentKey) {
    await fsp.unlink(req.file.path).catch(() => {});
    return res.status(400).json({ error: 'Името е задължително.' });
  }
  const file = { id: crypto.randomUUID(), originalName, storedPath: req.file.path, studentName, studentKey, comment, size: req.file.size, mimeType: req.file.mimetype, uploadedAt: Date.now() };
  room.submissions.push(file);
  res.status(201).json({ file: classroomPublicFile(file) });
});

app.get('/api/classroom/files/:fileId', async (req, res) => {
  for (const room of classroomRooms.values()) {
    const file = [...room.materials, ...room.submissions].find(item => item.id === req.params.fileId);
    if (file && room.expiresAt >= Date.now()) return res.download(file.storedPath, file.originalName);
  }
  res.status(404).json({ error: 'Файлът не е намерен.' });
});

app.get('/api/classroom/rooms/:roomId/submissions.zip', async (req, res) => {
  const room = findClassroomRoom(req, res);
  if (!room) return;
  if (req.query.teacherToken !== room.teacherToken) return res.status(403).json({ error: 'Невалиден учителски ключ.' });
  res.attachment(`${room.id}-zadaniya.zip`);
  const archive = new ZipArchive({ zlib: { level: 9 } });
  archive.on('error', (error: any) => { if (!res.headersSent) res.status(500).json({ error: error.message }); });
  archive.pipe(res);
  for (const file of room.submissions) archive.file(file.storedPath, { name: `${file.studentName} - ${file.originalName}` });
  await archive.finalize();
});

// In-memory news cache for resilient news feed
let newsCache: Record<string, unknown[]> | null = null;
let newsCacheTime = 0;
const NEWS_CACHE_DURATION = 15 * 60 * 1000; // 15 mins

const BACKEND_FALLBACK_NEWS = {
  Technologies: [
    { title: 'AI революция в образованието: Как изкуственият интелект променя начина на учене', link: 'https://kaldata.com', source: 'kaldata.com', date: '', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&q=90' },
    { title: 'Нови технологии за киберсигурност и защита на данните в училищата', link: 'https://kaldata.com', source: 'kaldata.com', date: '', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=90' },
    { title: 'Програмиране и компютърно моделиране в съвременното 8-класно образование', link: 'https://devstyler.bg', source: 'devstyler.bg', date: '', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=90' },
    { title: 'Виртуалната и добавена реалност влизат в учебните кабинети по ИТ', link: 'https://technews.bg', source: 'technews.bg', date: '', image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=1600&q=90' }
  ],
  Education: [
    { title: 'МОН обяви нови стандарти и дигитални ресурси за българските училища', link: 'https://www.mon.bg', source: 'mon.bg', date: '', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=90' },
    { title: 'Българските учители получиха нови интерактивни инструменти за обучение', link: 'https://prepodavame.bg', source: 'prepodavame.bg', date: '', image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1600&q=90' },
    { title: 'Национална програма за подкрепа на STEM центрове в средните училища', link: 'https://ruo-sofia-grad.com', source: 'ruo-sofia-grad.com', date: '', image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&q=90' },
    { title: 'Нови дигитални учебни платформи и ресурси за часовете по технологии', link: 'https://www.mon.bg', source: 'mon.bg', date: '', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=90' }
  ],
  Science: [
    { title: 'Български ученици спечелиха призови места на международна олимпиада по роботика', link: 'https://nauka.bg', source: 'nauka.bg', date: '', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1600&q=90' },
    { title: 'Пробив в квантовите изчисления и квантовата криптография', link: 'https://nauka.bg', source: 'nauka.bg', date: '', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1600&q=90' },
    { title: 'Научно изследване: Повишен интерес на учениците към инженерните науки и математиката', link: 'https://nauka.bg', source: 'nauka.bg', date: '', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1600&q=90' },
    { title: 'Български учени разработват нови методи за зелена и устойчива енергия', link: 'https://nauka.bg', source: 'nauka.bg', date: '', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1600&q=90' }
  ],
  Innovations: [
    { title: 'Български технологичен стартъп с престижно европейско признание за иновации', link: 'https://technews.bg', source: 'technews.bg', date: '', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=90' },
    { title: 'Иновативни методи за проектно-базирано обучение и работа в екип', link: 'https://prepodavame.bg', source: 'prepodavame.bg', date: '', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=90' },
    { title: 'Облачни среди и платформи за съвместна работа в училищната среда', link: 'https://devstyler.bg', source: 'devstyler.bg', date: '', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=90' },
    { title: 'Дигитални иновации и автоматизация в съвременното образование', link: 'https://kaldata.com', source: 'kaldata.com', date: '', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=90' }
  ]
};

async function fetchFeedSafe(url: string) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const apiUrl = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(url);
    const res = await fetch(apiUrl, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.status === 'ok' && Array.isArray(data.items)) {
      return data.items.map((item: any) => ({
        title: (item.title || '').replace(/<[^>]*>/g, '').trim(),
        link: item.link || '#',
        source: (item.author || (data.feed && data.feed.title) || 'Новини').replace(/<[^>]*>/g, '').trim(),
        date: item.pubDate || '',
        images: newsImageCandidates(item)
      })).filter((item: any) => item.title && item.link && item.link !== '#');
    }
  } catch {}
  return null;
}

app.get('/api/news', async (req, res) => {
  const now = Date.now();
  if (newsCache && (now - newsCacheTime < NEWS_CACHE_DURATION)) {
    return res.json({ status: 'ok', data: newsCache, cached: true });
  }

  const result = { ...BACKEND_FALLBACK_NEWS };

  try {
    const [tech, edu, sci, inno] = await Promise.allSettled([
      fetchFeedSafe('https://www.kaldata.com/feed'),
      fetchFeedSafe('https://prepodavame.bg/feed'),
      fetchFeedSafe('https://www.sciencedaily.com/rss/all.xml'),
      fetchFeedSafe('https://devstyler.bg/blog/feed')
    ]);

    if (tech.status === 'fulfilled' && tech.value && tech.value.length) {
      result.Technologies = tech.value.slice(0, 8);
    }
    if (edu.status === 'fulfilled' && edu.value && edu.value.length) {
      result.Education = edu.value.slice(0, 8);
    }
    if (sci.status === 'fulfilled' && sci.value && sci.value.length) {
      result.Science = sci.value.slice(0, 8);
    }
    if (inno.status === 'fulfilled' && inno.value && inno.value.length) {
      result.Innovations = inno.value.slice(0, 8);
    }

    newsCache = result;
    newsCacheTime = now;
  } catch {}

  res.json({ status: 'ok', data: result, cached: false });
});

// Verify Portfolio access code (used only when the Node dev server runs -
// the public GitHub Pages build is static and asks the Cloudflare Worker instead). The plaintext code must never be hardcoded here:
// set PORTFOLIO_ACCESS_CODE in the local environment.
const LOCAL_GATE_MAX_ATTEMPTS = 5;
const LOCAL_GATE_WINDOW_MS = 10 * 60 * 1000;
const localGateAttempts = new Map<string, { count: number; startedAt: number }>();

function localHashesMatch(input: string, expected: string) {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

app.post('/api/portfolio/verify', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const ip = req.ip || 'local';
  const now = Date.now();
  const entry = localGateAttempts.get(ip);
  if (entry && now - entry.startedAt <= LOCAL_GATE_WINDOW_MS && entry.count >= LOCAL_GATE_MAX_ATTEMPTS) {
    return res.status(429).json({ status: 'error', success: false, message: 'Твърде много опити. Опитайте по-късно.' });
  }
  if (entry && now - entry.startedAt > LOCAL_GATE_WINDOW_MS) {
    localGateAttempts.delete(ip);
  }

  const { code } = req.body || {};
  const correctCode = String(process.env.PORTFOLIO_ACCESS_CODE || '').trim();
  const contentKey = String(process.env.PORTFOLIO_CONTENT_KEY || '').trim();
  const inputCode = typeof code === 'string' ? code.trim() : '';

  if (!correctCode || !contentKey) {
    return res.status(503).json({ status: 'error', success: false, message: 'Достъпът не е конфигуриран.' });
  }

  if (inputCode && inputCode.length <= 64 && !/\s/.test(inputCode) && localHashesMatch(inputCode, correctCode)) {
    localGateAttempts.delete(ip);
    return res.json({ status: 'ok', success: true, contentKey });
  }

  const cur = localGateAttempts.get(ip);
  if (!cur || now - cur.startedAt > LOCAL_GATE_WINDOW_MS) {
    localGateAttempts.set(ip, { count: 1, startedAt: now });
  } else {
    cur.count += 1;
  }
  return res.status(403).json({ status: 'error', success: false, message: 'Невалиден код за достъп.' });
});

// Same-origin TTS proxy (avoids cross-origin audio blocking & referrer issues)
const TTS_ALLOWED_LANGS = new Set(['bg', 'en', 'de', 'fr', 'es', 'ru']);
app.get('/api/tts', async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 200);
  if (!q) return res.status(400).json({ error: 'Missing q' });
  const rawLang = String(req.query.tl || 'bg').trim().toLowerCase();
  const tl = TTS_ALLOWED_LANGS.has(rawLang) ? rawLang : 'bg';
  const slow = req.query.slow === '1' || req.query.slow === 'true';
  const speed = slow ? '0.3' : '1';
  const upstreamUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(q)}&tl=${tl}&ttsspeed=${speed}&client=tw-ob`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const upstream = await fetch(upstreamUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const ct = upstream.headers.get('content-type') || '';
    if (!upstream.ok || (!ct.includes('audio') && !ct.includes('octet-stream'))) {
      return res.status(502).json({ error: 'Upstream TTS unavailable' });
    }
    const buf = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', 'attachment; filename="speech.mp3"');
    }
    return res.send(buf);
  } catch (err) {
    return res.status(502).json({ error: 'TTS fetch failed' });
  } finally {
    clearTimeout(timer);
  }
});

// Route fallback to index.html for root or SPA paths
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// `npm run dev` also compiles TypeScript on every change. Each .js file is written next to its .ts file.
function watchTypeScript() {
  const child = spawn(process.execPath, [...typeScriptArgs, '--watch', '--preserveWatchOutput'], { stdio: 'inherit' });
  child.on('exit', code => console.warn(`[typescript] Compiler stopped (exit ${code}).`));
}

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  if (process.argv.includes('--compile')) watchTypeScript();
});
