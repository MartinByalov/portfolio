import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { decryptProtectedHtml } from '../dist/utils/protected-content.js';
import { EXPERIENCE_BLOB, PORTFOLIO_BLOB } from '../dist/layout/protected-blobs.js';

function readEnvKey() {
  if (process.env.PORTFOLIO_CONTENT_KEY) return process.env.PORTFOLIO_CONTENT_KEY.trim();
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return '';
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (t.startsWith('PORTFOLIO_CONTENT_KEY=')) {
      return t.slice('PORTFOLIO_CONTENT_KEY='.length).trim();
    }
  }
  return '';
}

test('protected blobs leak zero plaintext in compiled JS and source TS', () => {
  const checkedFiles = [
    'layout/protected-blobs.ts',
    'layout/experience.ts',
    'layout/portfolio.ts',
    'dist/layout/protected-blobs.js',
    'dist/layout/experience.js',
    'dist/layout/portfolio.js',
  ];
  const forbidden = [
    'Княгиня Евдокия',
    'Софийски университет',
    '1TyOJoACNrRlJoWhylwpRltHohH5QcfZa',
    '1cHJYjZfonKquMdo-i4lyuB3rTA0foeoA',
    'izkustvo-i-tehnologii.mp4',
  ];
  for (const rel of checkedFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    for (const token of forbidden) {
      assert.equal(content.includes(token), false, `${rel} must not contain plaintext token: ${token}`);
    }
  }
});

test('decryptProtectedHtml rejects wrong key and tampered blob', async () => {
  const wrongKey = Buffer.alloc(32, 7).toString('base64');
  await assert.rejects(() => decryptProtectedHtml(EXPERIENCE_BLOB, wrongKey));
  await assert.rejects(() => decryptProtectedHtml(PORTFOLIO_BLOB, wrongKey));
  await assert.rejects(() => decryptProtectedHtml({ ...EXPERIENCE_BLOB, iv: Buffer.alloc(12, 1).toString('base64') }, wrongKey));
});

test('decryptProtectedHtml restores experience and portfolio HTML with valid key', async (t) => {
  const key = readEnvKey();
  if (!key) {
    t.skip('PORTFOLIO_CONTENT_KEY not available in CI without .env');
    return;
  }
  const expHtml = await decryptProtectedHtml(EXPERIENCE_BLOB, key);
  assert.ok(expHtml.includes('Професионално развитие и квалификация'));
  assert.ok(expHtml.includes('1cHJYjZfonKquMdo-i4lyuB3rTA0foeoA'));
  assert.ok(!expHtml.includes('{{MEDIA:'));

  const portHtml = await decryptProtectedHtml(PORTFOLIO_BLOB, key);
  assert.ok(portHtml.includes('УЧИТЕЛСКО ПОРТФОЛИО'));
  assert.ok(portHtml.includes('profile.webp'));
  assert.ok(!portHtml.includes('{{MEDIA:'));
});
