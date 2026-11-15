// Make the figure of the enemies for the Stonktrooper blog post by running the game's own drawing code.
//
//   node scripts/make-stonktrooper-figures.mjs 'C:\...\stickmo\node_modules\@playwright\test'
//
// It starts a Vite dev server on the game project (read only: the Vite cache goes to a temporary folder), opens
// an empty page of that server in Chromium of Playwright, imports the game's drawing module there and draws onto a
// canvas. The canvas is saved as a PNG. This is a render of the characters, not a screenshot of the game.
//
// Writes to materials/stonktrooper/:
//   heads.png   bear and bull heads, day and night, calm and charging (drawAnimalHead)
import { createRequire } from 'node:module';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const GAME = 'C:\\Users\\MartinByalov\\Documents\\GitHub\\stonktrooper';
const OUT = path.join(import.meta.dirname, '..', 'materials', 'stonktrooper');
if (!process.argv[2]) throw new Error('Pass the absolute path of an installed @playwright/test package.');
const { chromium } = createRequire(import.meta.url)(path.resolve(process.argv[2]));
const { createServer } = await import(pathToFileURL(path.join(GAME, 'node_modules', 'vite', 'dist', 'node', 'index.js')).href);

mkdirSync(OUT, { recursive: true });
const server = await createServer({
  root: GAME,
  cacheDir: mkdtempSync(path.join(tmpdir(), 'stonk-vite-')),
  server: { port: 5599, strictPort: true, host: '127.0.0.1' },
  logLevel: 'error'
});
await server.listen();
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  page.on('pageerror', error => { throw error; });
  // Any plain file of the server gives a page on the right origin, where the game's modules can be imported.
  await page.goto('http://127.0.0.1:5599/robots.txt');

  const heads = await page.evaluate(async () => {
    const { drawAnimalHead } = await import('/src/animalRenderer.ts');
    const cell = { w: 250, h: 230 }, scale = 6.4;
    const variants = [['bear', false], ['bear', true], ['bull', false], ['bull', true]];
    const canvas = document.createElement('canvas');
    canvas.width = cell.w * 4; canvas.height = cell.h * 2;
    const ctx = canvas.getContext('2d');
    // Top row: day. Bottom row: night. Columns: calm bear, charging bear, calm bull, charging bull.
    for (const dark of [false, true]) {
      variants.forEach(([type, charging], column) => {
        const row = dark ? 1 : 0;
        ctx.save();
        ctx.fillStyle = dark ? '#0f172a' : '#ffffff';
        ctx.fillRect(column * cell.w, row * cell.h, cell.w, cell.h);
        ctx.translate(column * cell.w + cell.w * 0.58, row * cell.h + cell.h * 0.55);
        ctx.scale(scale, scale);
        drawAnimalHead(ctx, type, charging, dark);
        ctx.restore();
      });
    }
    return canvas.toDataURL('image/png');
  });
  writeFileSync(path.join(OUT, 'heads.png'), Buffer.from(heads.split(',')[1], 'base64'));
  console.log('heads.png written');
} finally {
  await browser.close();
  await server.close();
}
