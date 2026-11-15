// Pass an installed Playwright package directory as argv[2]. No screenshots.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';

if (!process.argv[2]) throw new Error('Pass the absolute path of an installed @playwright/test package.');
const require = createRequire(import.meta.url);
const { chromium } = require(path.resolve(process.argv[2]));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));

const viewer = id => page.locator(`[data-glb-viewer][data-model="${id}"]`);
const models = [['stk-001', '17946'], ['stk-002', '972'], ['avatar', '290'], ['knight', '1698']];

// Every viewer loads only when it is scrolled near, and shows its own measured triangle count.
async function waitForModel(id, triangles) {
  await viewer(id).scrollIntoViewIfNeeded();
  await page.waitForFunction(([model, expected]) => document.querySelector(`[data-glb-viewer][data-model="${model}"]`)?.dataset.triangles === expected, [id, triangles]);
  assert.equal(await viewer(id).locator('.blender-stage').getAttribute('aria-busy'), 'false');
}

try {
  await page.goto('http://localhost:3000/#/blog/blender-blueprints');
  await viewer('stk-001').waitFor();
  assert.equal(await page.locator('[data-glb-viewer]').count(), 4);
  assert.equal(await page.locator('.blender-stage canvas').count(), 4);

  // No view buttons, no tabs and no separate viewer heading.
  assert.equal(await page.locator('[data-view]').count(), 0);
  assert.equal(await page.locator('.sandbox-tab-btn').count(), 0);
  assert.equal(await page.getByText('GLB визуализатор').count(), 0);

  // The viewers are lazy: the last one has not started loading while the page is at the top.
  assert.match(await viewer('knight').locator('[role="status"]').textContent(), /когато стигнеш/);

  for (const [id, triangles] of models) await waitForModel(id, triangles);
  assert.equal(await viewer('knight').getAttribute('data-meshes'), '17');

  // Each model sits in the section that presents it.
  for (const [id, section] of [['stk-001', 'blender-grass'], ['stk-002', 'blender-dirt'], ['avatar', 'blender-voxel'], ['knight', 'blender-voxel']]) {
    assert.equal(await page.locator(`#${section} [data-glb-viewer][data-model="${id}"]`).count(), 1, id);
  }

  // Controls of one viewer do not touch the others.
  const knight = viewer('knight');
  await knight.locator('[data-action="wire"]').click();
  assert.equal(await knight.locator('[data-action="wire"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await viewer('avatar').locator('[data-action="wire"]').getAttribute('aria-pressed'), 'false');
  await knight.locator('[data-action="rotate"]').click();
  assert.equal(await knight.locator('[data-action="rotate"]').getAttribute('aria-pressed'), 'true');
  await knight.locator('[data-action="rotate"]').click();
  await knight.locator('canvas').focus();
  for (const key of ['ArrowLeft', 'ArrowUp', '+', '-', 'Home']) await page.keyboard.press(key);

  // A failed request shows a message, ends the busy state and can be retried.
  await page.route('**/models/avatar.glb', route => route.abort());
  await page.reload();
  await viewer('avatar').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('[data-glb-viewer][data-model="avatar"] .blender-status')?.textContent.includes('Неуспешно'));
  assert.equal(await viewer('avatar').locator('.blender-stage').getAttribute('aria-busy'), 'false');
  await page.unroute('**/models/avatar.glb');
  await viewer('avatar').locator('[data-action="retry"]').click();
  await waitForModel('avatar', '290');

  // Leaving the article disposes every viewer and returning builds them again.
  for (let i = 0; i < 3; i += 1) {
    await page.evaluate(() => { location.hash = '#/blog'; });
    await page.locator('#cardBlenderBlueprints').waitFor();
    assert.equal(await page.locator('.blender-stage canvas').count(), 0);
    await page.locator('#cardBlenderBlueprints').click();
    await waitForModel('stk-001', '17946');
  }
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  assert.equal(await page.locator('.blender-stage canvas').count(), 4);
  assert.deepEqual(errors, []);
  console.log('PASS: four inline GLB viewers, lazy loading, controls per viewer, no view buttons, failed load and retry, route cleanup, dark theme, no page errors.');
} finally {
  await browser.close();
}
