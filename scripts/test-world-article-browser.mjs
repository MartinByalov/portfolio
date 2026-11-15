// Pass an installed Playwright package directory as argv[2]. Uses Chromium of Playwright, the server at localhost:3000 and no screenshots.
// The viewers load real packages, so the run needs a few minutes. WebGL runs on the software renderer of Chromium.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';

if (!process.argv[2]) throw new Error('Pass the absolute path of an installed @playwright/test package.');
const require = createRequire(import.meta.url);
const { chromium } = require(path.resolve(process.argv[2]));
const browser = await chromium.launch({ headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
page.on('requestfailed', request => errors.push(`failed: ${request.url()}`));

try {
  // The card shows the picture of the header, and the header picture has the size of the other posts.
  await page.goto('http://localhost:3000/#/blog');
  await page.locator('#cardWorldLots').waitFor();
  assert.match(await page.locator('#cardWorldLots').evaluate(card => getComputedStyle(card, '::before').backgroundImage), /globe\/cover\.webp/);
  await page.locator('#cardWorldLots').click();
  await page.locator('.world-article').waitFor();
  await page.locator('.wg-stage').waitFor();
  assert.equal(await page.locator('.world-article h2').count(), 10);
  assert.equal(await page.locator('.tut-header-pill').count(), 7);
  await page.waitForFunction(() => [...document.querySelectorAll('.tut-header img')].every(img => img.complete && img.naturalWidth > 0));
  const header = await page.locator('.tut-header-avatar-large').evaluate(image => [Math.round(image.getBoundingClientRect().width), Math.round(image.getBoundingClientRect().height)]);
  assert.deepEqual(header, [140, 140], 'the same size as the header pictures of the lessons');

  // ---------- the three viewers ----------
  const viewers = page.locator('[data-globe-viewer]');
  assert.equal(await viewers.count(), 3);
  const dioramas = viewers.nth(0), cells = viewers.nth(1), globe = viewers.nth(2);
  const stat = (viewer, name) => viewer.locator('canvas').evaluate((canvas, key) => Number(canvas.dataset[key] || 0), name);
  const ready = async viewer => { await viewer.scrollIntoViewIfNeeded(); await viewer.evaluate(element => new Promise(resolve => { const check = () => (element.dataset.ready === 'true' ? resolve() : setTimeout(check, 200)); check(); })); };

  // 1. The dioramas one by one. The lightest one is loaded at once, a button loads another and hides the first.
  await ready(dioramas);
  await page.waitForFunction(() => document.querySelector('[data-mode="dioramas"] .gv-chip[data-zone="7"]').classList.contains('gv-loaded'), null, { timeout: 120000 });
  assert.equal(await dioramas.locator('.gv-chip[data-zone="7"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await dioramas.locator('.gv-chip').count(), 10);
  assert.equal(await dioramas.locator('[data-layer]').count(), 0, 'no layers without a globe');
  await page.waitForFunction(() => Number(document.querySelector('[data-mode="dioramas"] canvas').dataset.calls || 0) > 5, null, { timeout: 60000 });
  const callsOfSeven = await stat(dioramas, 'calls');
  await dioramas.locator('.gv-chip[data-zone="4"]').click();
  await page.waitForFunction(() => document.querySelector('[data-mode="dioramas"] .gv-chip[data-zone="4"]').classList.contains('gv-loaded'), null, { timeout: 120000 });
  assert.equal(await dioramas.locator('.gv-chip[data-zone="4"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await dioramas.locator('.gv-chip[data-zone="7"]').getAttribute('aria-pressed'), 'false');
  await page.waitForFunction(before => Number(document.querySelector('[data-mode="dioramas"] canvas').dataset.calls || 0) !== before, callsOfSeven, { timeout: 60000 });

  // 2. The globe of cells.
  await ready(cells);
  await page.waitForFunction(() => Number(document.querySelector('[data-mode="cells"] canvas').dataset.triangles || 0) > 100000, null, { timeout: 90000 });
  assert.equal(await cells.locator('.gv-chip[data-zone]').count(), 0);
  assert.equal(await cells.locator('[data-layer="zones"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await cells.locator('[data-layer="grid"]').getAttribute('aria-pressed'), 'false');
  await cells.locator('[data-layer="grid"]').click();
  assert.equal(await cells.locator('[data-layer="grid"]').getAttribute('aria-pressed'), 'true');
  await cells.locator('[data-layer="zones"]').click();
  assert.equal(await cells.locator('[data-layer="zones"]').getAttribute('aria-pressed'), 'false');

  // 3. The dioramas on the globe: the first one is loaded, the controls are the controls of the project.
  await ready(globe);
  await page.waitForFunction(() => document.querySelector('[data-mode="globe"] .gv-chip[data-zone="7"]').classList.contains('gv-loaded'), null, { timeout: 120000 });
  await page.waitForFunction(() => Number(document.querySelector('[data-mode="globe"] canvas').dataset.triangles || 0) > 100000, null, { timeout: 90000 });
  await globe.locator('.gv-chip[data-zone="0"]').click();
  assert.equal(await globe.locator('.gv-chip[data-zone="0"]').getAttribute('aria-pressed'), 'true');
  // The camera is written into the page every twenty frames, and the software renderer is slow, so every step waits for a new value.
  const camera = async () => (await globe.locator('canvas').getAttribute('data-camera')).split(',').map(Number);
  const settle = async before => {
    await page.waitForFunction(value => document.querySelector('[data-mode="globe"] canvas').dataset.camera !== value, before.join(','), { timeout: 60000 });
    await page.waitForTimeout(300);
  };
  // The flight back to the globe ends at the distance of the overview (about 630 from the centre).
  await page.waitForFunction(() => { const value = document.querySelector('[data-mode="globe"] canvas').dataset.camera; return value && Math.hypot(...value.split(',').map(Number)) > 600; }, null, { timeout: 90000 });
  const distance = position => Math.hypot(...position);
  const moved = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const canvasBox = await globe.locator('canvas').boundingBox();
  const centre = { x: canvasBox.x + canvasBox.width / 2, y: canvasBox.y + canvasBox.height / 2 };
  await page.mouse.move(centre.x, centre.y);
  // The wheel zooms: the camera gets closer to the globe.
  const before = await camera();
  await page.mouse.wheel(0, -400);
  await settle(before);
  const afterWheel = await camera();
  assert.ok(distance(afterWheel) < distance(before) - 5, `the wheel zooms: ${before} -> ${afterWheel}`);
  // The left button turns the globe, the middle button tilts, the right button orbits around the point in the centre.
  for (const button of ['left', 'middle', 'right']) {
    const start = await camera();
    await page.mouse.move(centre.x, centre.y);
    await page.mouse.down({ button });
    await page.mouse.move(centre.x + 140, centre.y + 60, { steps: 6 });
    await page.mouse.up({ button });
    await settle(start);
    assert.ok(moved(start, await camera()) > 5, `the ${button} button moves the camera`);
  }
  assert.equal(await globe.locator('canvas').evaluate(canvas => canvas.oncontextmenu === null), true);

  // ---------- the gallery ----------
  const gallery = page.locator('[data-room-gallery]');
  await gallery.scrollIntoViewIfNeeded();
  const loaded = () => page.evaluate(() => [...document.querySelectorAll('.wg-room')].map(room => [...room.querySelectorAll('img')].filter(img => img.getAttribute('src')).length));
  await page.waitForFunction(() => document.querySelectorAll('.wg-room')[0].querySelector('img').complete);
  const counts = await loaded();
  assert.equal(counts[0], 8);
  assert.equal(counts[1], 7);
  assert.equal(counts[9], 6, 'the last room is next to the first one');
  assert.equal(counts[4], 0, 'a far room is not loaded');
  // No caption and no dots under the room. The arrows are white and sit in the bottom corners, over the room.
  assert.equal(await page.locator('.wg-caption, .wg-bar, .wg-dots, .wg-dot').count(), 0);
  const corners = await page.evaluate(() => {
    const stage = document.querySelector('.wg-stage').getBoundingClientRect();
    const read = selector => { const element = document.querySelector(selector); const box = element.getBoundingClientRect(); return { left: box.left - stage.left, right: stage.right - box.right, bottom: stage.bottom - box.bottom, color: getComputedStyle(element).color }; };
    return { prev: read('.wg-arrow-prev'), next: read('.wg-arrow-next') };
  });
  assert.equal(corners.prev.color, 'rgb(255, 255, 255)');
  assert.equal(corners.next.color, 'rgb(255, 255, 255)');
  assert.ok(corners.prev.left >= 0 && corners.prev.left < 30 && corners.prev.bottom >= 0 && corners.prev.bottom < 30, `previous arrow ${JSON.stringify(corners.prev)}`);
  assert.ok(corners.next.right >= 0 && corners.next.right < 30 && corners.next.bottom >= 0 && corners.next.bottom < 30, `next arrow ${JSON.stringify(corners.next)}`);

  const walls = () => page.evaluate(() => {
    const stage = document.querySelector('.wg-stage').getBoundingClientRect();
    return [...document.querySelectorAll('.wg-room.wg-current .wg-side')].filter(side => side.querySelector('img')).map(side => ({
      side: side.className.replace('wg-side wg-side-', ''),
      visible: [...side.querySelectorAll('img')].map(img => {
        const r = img.getBoundingClientRect();
        return { width: r.width, height: r.height, inside: r.right > stage.left && r.left < stage.right && r.bottom > stage.top && r.top < stage.bottom };
      })
    }));
  });
  const first = await walls();
  assert.deepEqual(first.map(wall => wall.side), ['back', 'left', 'right']);
  for (const wall of first) for (const picture of wall.visible) assert.ok(picture.inside && picture.width > 20 && picture.height > 20, `${wall.side} picture in the box`);
  const left = first[1].visible;
  assert.ok(left[0].height > left[1].height && left[1].height > left[2].height, 'the pictures get smaller away from the viewer');

  // Moving: the arrows and the keys. A move is three short steps, so wait until the gallery is free.
  const settled = () => page.waitForFunction(() => document.querySelector('[data-room-gallery]').dataset.busy === 'false');
  const title = () => page.locator('[data-wg-title]').textContent();
  assert.equal(await title(), 'Зона 1');
  await page.locator('.wg-arrow-next').click();
  await page.waitForFunction(() => document.querySelector('[data-wg-title]').textContent === 'Зона 2');
  await settled();
  await page.locator('.wg-stage').focus();
  await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(() => document.querySelector('[data-wg-title]').textContent === 'Зона 1');
  await settled();
  await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(() => document.querySelector('[data-wg-title]').textContent === 'Зона 10');
  await settled();
  assert.equal((await loaded())[9], 6);
  assert.equal(await page.locator('.wg-room.wg-current').count(), 1, 'one current room');
  for (let step = 0; step < 5; step++) {
    await page.locator('.wg-arrow-prev').click();
    await settled();
  }
  assert.equal(await title(), 'Зона 5');
  for (const wall of await walls()) for (const picture of wall.visible) assert.ok(picture.inside, `${wall.side} picture in the box after moving`);

  // Zoom: the camera moves into the room, the pictures on the back wall grow, and it goes back.
  // The camera moves with a transition and the page is busy with the viewers, so a height counts when it has reached what is expected
  // and has stopped changing.
  const rawHeight = async () => (await walls())[0].visible[0].height;
  const reach = async (accept, what) => {
    let last = -1;
    for (let tries = 0; tries < 120; tries++) {
      const height = await rawHeight();
      if (accept(height) && Math.abs(height - last) < 0.4) return height;
      last = height;
      await page.waitForTimeout(400);
    }
    throw new Error(`the back wall did not reach: ${what}, last height ${last}`);
  };
  const backHeight = () => reach(() => true, 'a stable height');
  const normal = await backHeight();
  await page.locator('.wg-zoom-btn[data-zoom="in"]').click();
  await page.locator('.wg-zoom-btn[data-zoom="in"]').click();
  await page.waitForFunction(() => document.querySelector('[data-room-gallery]').dataset.zoom === '2');
  const zoomed = await reach(height => height > normal * 1.1, 'zoom 2');
  assert.ok(zoomed > normal * 1.1, `the back wall at zoom 2: ${zoomed} against ${normal}`);
  for (let step = 0; step < 5; step++) await page.keyboard.press('+');
  await page.waitForFunction(() => document.querySelector('[data-room-gallery]').dataset.zoom === '6');
  const maxHeight = await reach(height => height > zoomed * 1.2, 'the maximum zoom');
  assert.ok(maxHeight > zoomed * 1.2, `closer at the maximum: ${maxHeight} against ${zoomed} and ${normal}`);
  await page.keyboard.press('+');
  assert.equal(await page.locator('[data-room-gallery]').getAttribute('data-zoom'), '6', 'the zoom stops at the maximum');
  await page.keyboard.press('0');
  await page.waitForFunction(() => document.querySelector('[data-room-gallery]').dataset.zoom === '0');
  assert.ok(Math.abs((await reach(height => Math.abs(height - normal) < 1.5, 'the start')) - normal) < 1.5, 'back at the start');
  const box = await page.locator('.wg-stage').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.keyboard.down('Control');
  await page.mouse.wheel(0, -120);
  await page.keyboard.up('Control');
  await page.waitForFunction(() => document.querySelector('[data-room-gallery]').dataset.zoom === '1');
  await page.keyboard.press('0');

  // A click on a picture opens ONE window, the lightbox of the site, on the whole screen, with the close button as the only control.
  const lightbox = page.locator('.lb-lightbox');
  await page.locator('.wg-room.wg-current .wg-side-back .wg-img').first().click({ force: true });
  await page.locator('.lb-lightbox.open').waitFor();
  assert.equal(await page.locator('.lb-lightbox.open').count(), 1, 'one window');
  assert.equal(await page.locator('dialog[open]').count(), 0);
  assert.match(await lightbox.locator('img').getAttribute('src'), /scenery\/z05-1-l\.webp/);
  await page.waitForFunction(() => document.querySelector('.lb-lightbox-img').naturalWidth === 1600);
  const screen = await lightbox.evaluate(element => { const r = element.getBoundingClientRect(); return [r.x, r.y, r.width, r.height, innerWidth, innerHeight]; });
  assert.deepEqual(screen.slice(0, 4), [0, 0, screen[4], screen[5]], 'the window is the whole screen');
  const controls = await lightbox.evaluate(element => [...element.querySelectorAll('button')].filter(button => button.getClientRects().length).map(button => button.getAttribute('aria-label')));
  assert.equal(controls.length, 1, 'only the close button');
  assert.match(controls[0], /Затвори/);
  await lightbox.locator('.lb-lightbox-close').click();
  await page.waitForFunction(() => !document.querySelector('.lb-lightbox').classList.contains('open'));
  await page.locator('.wg-room.wg-current .wg-side-back .wg-img').nth(1).click({ force: true });
  await page.locator('.lb-lightbox.open').waitFor();
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('.lb-lightbox').classList.contains('open'));

  // ---------- the second part ----------
  // The artifacts of the archive in one strip that moves by itself. A click on one opens it in the same full screen window.
  const strip = page.locator('.wd-strip');
  await strip.scrollIntoViewIfNeeded();
  await page.locator('.wd-strip-item').first().waitFor();
  assert.equal(await page.locator('.wd-strip-item').count(), 42, 'the 21 artifacts shown twice, so the strip joins its beginning');
  const labels = await page.locator('.wd-strip-item span').allTextContents();
  assert.deepEqual(labels.slice(0, 21), Array.from({ length: 21 }, (_, index) => `VA-${String(index + 1).padStart(6, '0')}`), 'the picture without a number is VA-000021');
  await page.waitForFunction(() => [...document.querySelectorAll('.wd-strip-item img')].slice(0, 5).every(img => img.complete && img.naturalWidth === 320));
  await page.mouse.move(5, 5);
  const startAt = await strip.evaluate(element => element.scrollLeft);
  // About 36 px a second. The software renderer makes the page slow, so wait for a clear move instead of counting a fixed time.
  await page.waitForFunction(start => document.querySelector('.wd-strip').scrollLeft - start > 25, startAt, { timeout: 30000 });
  // It stops under the mouse.
  const stripBox = await strip.boundingBox();
  await page.mouse.move(stripBox.x + stripBox.width / 2, stripBox.y + 40);
  // On a busy page the mouse event can come late, so wait until the strip has stopped.
  let stopped = -1;
  for (let tries = 0; tries < 12; tries++) {
    const now = await strip.evaluate(element => element.scrollLeft);
    if (now === stopped) break;
    stopped = now;
    await page.waitForTimeout(500);
  }
  await page.waitForTimeout(800);
  const afterWait = await strip.evaluate(element => element.scrollLeft);
  assert.ok(Math.abs(afterWait - stopped) < 3, `the strip waits under the mouse: ${stopped} -> ${afterWait}`);
  await page.locator('.wd-strip-item').nth(20).scrollIntoViewIfNeeded();
  await page.locator('.wd-strip-item').nth(20).click();
  await page.locator('.lb-lightbox.open').waitFor();
  assert.equal(await page.locator('.lb-lightbox.open').count(), 1, 'one window');
  assert.match(await lightbox.locator('img').getAttribute('src'), /vault\/va-000021-l\.webp/);
  await page.waitForFunction(() => document.querySelector('.lb-lightbox-img').naturalWidth === 1254);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('.lb-lightbox').classList.contains('open'));

  // The cycle of the drop: waiting, active with a real artifact, many claims, and back to idle.
  const warp = page.locator('[data-warp-demo]');
  await warp.scrollIntoViewIfNeeded();
  await warp.locator('[data-rarity="COMMON"]').click();
  assert.equal(await warp.locator('[data-rarity="COMMON"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await warp.locator('[data-rarity="RARE"]').getAttribute('aria-pressed'), 'false');
  await warp.locator('[data-act="run"]').click();
  assert.equal(await warp.locator('[data-state]').textContent(), 'WAITING');
  assert.equal(await warp.locator('[data-act="claim"]').isDisabled(), true);
  assert.equal(await warp.locator('[data-picture] img').isHidden(), true, 'the artifact is hidden while it waits');
  await page.waitForFunction(() => document.querySelector('[data-warp-demo] [data-state]').textContent === 'ACTIVE', null, { timeout: 15000 });
  assert.equal(await warp.locator('[data-picture] img').isVisible(), true);
  assert.match(await warp.locator('[data-name]').textContent(), /^VA-\d{6}$/);
  await warp.locator('[data-act="claim"]').click();
  await warp.locator('[data-act="claim"]').click();
  assert.equal(await warp.locator('[data-claims]').textContent(), '2', 'a claim does not close the window');
  assert.equal(await warp.locator('[data-state]').textContent(), 'ACTIVE');
  await page.waitForFunction(() => document.querySelector('[data-warp-demo] [data-state]').textContent === 'IDLE', null, { timeout: 15000 });
  assert.equal(await warp.locator('[data-feed] li').count(), 4, 'stirring, surfaced, window, sunk');
  assert.match(await warp.locator('[data-feed] li').first().textContent(), /SANK BACK/);
  assert.equal(await warp.locator('[data-act="run"]').isEnabled(), true);

  // The bridges between two creatures of the project.
  const fusion = page.locator('[data-fusion-demo]');
  await fusion.scrollIntoViewIfNeeded();
  assert.equal(await fusion.locator('select[data-side="a"] option').count(), 50);
  const relation = () => fusion.locator('tbody tr:first-child th').textContent();
  assert.match(await relation(), /^[A-Z_]+$/);
  assert.match(await fusion.locator('[data-status]').textContent(), /Намерени правила/);
  await fusion.locator('select[data-side="b"]').selectOption({ index: 7 });
  assert.match(await relation(), /^[A-Z_]+$/);

  // The certificate: valid, broken by one raised value, valid again.
  const cert = page.locator('[data-cert-demo]');
  await cert.scrollIntoViewIfNeeded();
  assert.match(await cert.locator('[data-text]').textContent(), /"revision": 1/);
  await cert.locator('[data-act="sign"]').click();
  await page.waitForFunction(() => document.querySelector('[data-cert-demo] [data-check]').textContent === 'валиден сертификат');
  assert.match(await cert.locator('[data-key]').textContent(), /^[0-9a-f]{64}$/);
  assert.equal((await cert.locator('[data-signature]').textContent()).length, 88, 'an Ed25519 signature is 64 bytes, 88 characters in base64');
  await cert.locator('[data-act="tamper"]').click();
  await page.waitForFunction(() => document.querySelector('[data-cert-demo] [data-check]').textContent.startsWith('невалиден'));
  assert.match(await cert.locator('[data-text]').textContent(), /99/);
  await cert.locator('[data-act="restore"]').click();
  await page.waitForFunction(() => document.querySelector('[data-cert-demo] [data-check]').textContent === 'валиден сертификат');

  // ---------- themes and leaving ----------
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => document.documentElement.setAttribute('data-theme', value), theme);
    const [text, backdrop] = await page.locator('.gp-section .step-body > p').first().evaluate(paragraph => [getComputedStyle(paragraph).color, getComputedStyle(document.body).backgroundColor]);
    assert.notEqual(text, backdrop, `${theme} theme`);
  }
  // The bars, the chips and the cards of the strip use flat colours of the site, no gradients.
  const gradients = await page.evaluate(() => [...document.querySelectorAll('.wd-bar-fill, .gv-chip, .wd-strip-item, .wd-part, .wd-part-number')].filter(element => getComputedStyle(element).backgroundImage !== 'none').length);
  assert.equal(gradients, 0, 'no gradient colours in the controls');
  await page.goto('http://localhost:3000/#/blog');
  await page.locator('#cardWorldLots').waitFor();
  await page.locator('#cardWorldLots').click();
  await page.locator('.wg-stage').waitFor();
  await page.waitForFunction(() => document.querySelector('[data-wg-title]').textContent === 'Зона 1');
  assert.deepEqual(errors, []);
  console.log('PASS: card, header picture of the usual size, three viewers (dioramas one by one, cells, dioramas on the globe) with the controls of the project, 3D gallery (no captions, no dots, white arrows, zoom), one window of the site with only a close button, moving strip of the 21 artifacts, drop cycle, bridges, signed certificate, themes, no gradients, no page errors.');
} finally {
  await browser.close();
}
