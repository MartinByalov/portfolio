// Pass an installed Playwright package directory as argv[2]. Uses Chromium of Playwright. No screenshots.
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

async function open(card, article, images) {
  await page.goto('http://localhost:3000/#/blog');
  await page.locator(card).waitFor();
  await page.locator(card).click();
  await page.locator(article).waitFor();
  for (const image of await page.locator(`${article} img`).all()) await image.scrollIntoViewIfNeeded();
  assert.equal(await page.locator(`${article} img`).count(), images);
  await page.waitForFunction(selector => [...document.querySelectorAll(`${selector} img`)].every(img => img.complete && img.naturalWidth > 0), article);
}

try {
  // The catalogue: both cards show their picture as the background.
  await page.goto('http://localhost:3000/#/blog');
  await page.locator('#cardMellowfin').waitFor();
  const background = id => page.locator(id).evaluate(card => getComputedStyle(card, '::before').backgroundImage);
  assert.match(await background('#cardMellowfin'), /mellowfin\/island\.png/);
  assert.match(await background('#cardStonktrooper'), /stonktrooper\/desktop-home-page\.webp/);

  // Mellowfin: pictures load, the layer buttons switch the picture, the legends are there.
  await open('#cardMellowfin', '.mellowfin-article', 11); // the header picture and ten figures
  assert.match(await page.locator('.mellowfin-article .tut-header img').getAttribute('src'), /mellowfin\/island\.png/);
  const switchBox = page.locator('.gp-switch').first();
  const opacity = index => switchBox.locator('.gp-stack img').nth(index).evaluate(image => Number(getComputedStyle(image).opacity));
  assert.equal(await opacity(0), 1);
  assert.equal(await opacity(1), 0);
  await switchBox.locator('label.gp-layer-button').nth(1).click();
  // The change is a short fade, so wait for it to end instead of reading the value in the middle.
  await page.waitForFunction(() => {
    const images = document.querySelectorAll('.gp-switch')[0].querySelectorAll('.gp-stack img');
    return Number(getComputedStyle(images[1]).opacity) > 0.99 && Number(getComputedStyle(images[0]).opacity) < 0.01;
  });
  assert.ok((await opacity(0)) < 0.01);
  assert.equal(await page.locator('.mellowfin-article .gp-legend').count(), 2);
  await page.locator('a.tut-header-pill[href="#mf-order"]').click();
  await page.waitForFunction(() => document.querySelector('#mf-order')?.getBoundingClientRect().top < window.innerHeight);
  assert.equal(await page.locator('.mellowfin-article .code-copy-btn').count(), 5);

  // Stonktrooper: pictures load, the colour table and the canvas boxes are drawn.
  await open('#cardStonktrooper', '.stonktrooper-article', 17); // the header picture and 16 pictures from the games
  assert.equal(await page.locator('.gp-shot').count(), 3);
  assert.equal(await page.locator('.gp-tile').count(), 12);
  assert.match(await page.locator('.stonktrooper-article .tut-header img').getAttribute('src'), /desktop-home-page\.webp/);
  assert.equal(await page.locator('.gp-arch .gp-box').count(), 6);
  assert.equal(await page.locator('.stonktrooper-article .ilist').count(), 3);
  // A step with inline code stays in one line of text (the code is not a column of its own), in the colours of the code blocks.
  const step = await page.locator('#st-google .ilist li').first().evaluate(li => {
    const text = li.querySelector('span').getBoundingClientRect();
    const code = getComputedStyle(li.querySelector('code'));
    return { lines: Math.round(text.height / parseFloat(getComputedStyle(li).lineHeight || '24')), background: code.backgroundColor, color: code.color };
  });
  assert.ok(step.lines <= 1, `the first step has ${step.lines} lines`);
  assert.equal(step.background, 'rgb(17, 24, 39)');
  assert.equal(step.color, 'rgb(226, 232, 240)');
  assert.equal(await page.locator('.gp-mechanics .ov-card').count(), 8);
  assert.equal(await page.locator('.gp-compare tbody tr').count(), 4);
  // The trailer is a real video that loads its metadata and is not played automatically.
  const video = page.locator('.gp-video video');
  await video.scrollIntoViewIfNeeded();
  const state = await video.evaluate(async element => { element.preload = 'metadata'; await new Promise((resolve, reject) => { if (element.readyState >= 1) resolve(); element.addEventListener('loadedmetadata', resolve); element.addEventListener('error', () => reject(new Error('trailer failed')), { once: true }); element.load(); }); return { width: element.videoWidth, height: element.videoHeight, duration: element.duration, paused: element.paused }; });
  assert.deepEqual([state.width, state.height, state.paused], [1280, 720, true]);
  assert.ok(state.duration > 59 && state.duration < 60, `duration ${state.duration}`);
  assert.equal(await page.locator('.stonktrooper-article .code-copy-btn').count(), 5);
  // The Worker box sits below the browser box: the diagram reads from top to bottom.
  const [client, worker] = await Promise.all([page.locator('.gp-box-client').boundingBox(), page.locator('.gp-box-worker').boundingBox()]);
  assert.ok(worker.y > client.y + client.height - 1, 'Worker below the browser');

  // Light and dark themes keep the text readable.
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => document.documentElement.setAttribute('data-theme', value), theme);
    const [text, backdrop] = await page.locator('.gp-section .step-body > p').first().evaluate(paragraph => [
      getComputedStyle(paragraph).color,
      getComputedStyle(document.body).backgroundColor
    ]);
    assert.notEqual(text, backdrop, `${theme} theme`);
  }
  assert.deepEqual(errors, []);
  console.log('PASS: two cards with their pictures, both posts with loaded pictures, layer switch, legends, colour table, canvas boxes, copy buttons, themes, no page errors.');
} finally {
  await browser.close();
}
