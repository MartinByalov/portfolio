import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { test } from 'node:test';
import { renderMellowfinArticle } from '../dist/layout/mellowfin-article.js';
import { renderStonktrooperArticle, SQUEEZE_EVENT, formatUtc } from '../dist/layout/stonktrooper-article.js';
import { renderOtherPage } from '../dist/layout/other.js';

const posts = [
  { name: 'mellowfin', route: 'mellowfin', card: 'cardMellowfin', prefix: 'mf', html: renderMellowfinArticle(), images: 10, sections: ['Защо генерираме картите с код вместо да ги чертаем на ръка?', 'Семантично описание на сцената със scene.json', 'Сегментация на пикселите и морфологични филтри със SciPy', 'Търсене на път с A*, перспективно мащабиране и автоматични тестове', 'Y-сортиране и попикселна оклузия пред и зад обектите', 'Спрайт листове и опорна точка на стъпалата (Pivot)', 'От една рисунка до проверен 2.5D двигател'] },
  { name: 'stonktrooper', route: 'stonktrooper', card: 'cardStonktrooper', prefix: 'st', html: renderStonktrooperArticle(), images: 16, sections: ['Какъв е ефектът и от какво е направен?', 'Механиките: графикът е нивото', 'Прогресията: какво играчът събира и пази', 'Сайтът: GitHub Pages и service worker', 'Cloudflare Worker: сесии и проверки', 'Google: вход, Drive и Cloud Console', 'Android: Capacitor и Play Console', 'Месечното събитие и часът на Google', 'Статичен сайт с няколко внимателни услуги'] }
];

// The media of the blog is in the local folder that is uploaded to Cloudflare.
const mediaFile = (url: string) => new URL(url.replace('https://it-media-assets.pages.dev/', ''), 'file:///D:/Programming/it-media-assets/');

function prose(markup: string) {
  return markup.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;|&#\d+;/g, ' ');
}

// Width and height of a PNG or WebP file.
function imageSize(data: Buffer) {
  if (data.toString('latin1', 1, 4) === 'PNG') return [data.readUInt32BE(16), data.readUInt32BE(20)];
  if (data[0] === 0xff && data[1] === 0xd8) { // JPEG: the first start-of-frame marker holds the size
    let offset = 2;
    while (offset < data.length) {
      const marker = data[offset + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [data.readUInt16BE(offset + 7), data.readUInt16BE(offset + 5)];
      offset += 2 + data.readUInt16BE(offset + 2);
    }
    throw new Error('No JPEG frame header');
  }
  assert.equal(data.toString('latin1', 0, 4), 'RIFF');
  assert.equal(data.toString('latin1', 8, 12), 'WEBP');
  const kind = data.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
  if (kind === 'VP8 ') return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
  const bits = data.readUInt32LE(21);
  return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
}

for (const post of posts) {
  test(`${post.name}: route, catalogue card and internal anchors`, () => {
    assert.equal(renderOtherPage(post.route), post.html);
    const catalogue = renderOtherPage();
    assert.match(catalogue, new RegExp(`href="#/blog/${post.route}"`));
    assert.match(catalogue, new RegExp(`id="${post.card}"`));
    const ids = [...post.html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const [, anchor] of post.html.matchAll(new RegExp(`href="#(${post.prefix}-[^"]+)"`, 'g'))) assert.ok(ids.includes(anchor), anchor);
  });

  test(`${post.name}: sections come in the expected order and the summary is last`, () => {
    const positions = post.sections.map(title => post.html.indexOf(`<h2>${title}</h2>`));
    assert.ok(positions.every(position => position > -1), 'every section exists');
    assert.deepEqual([...positions].sort((a, b) => a - b), positions);
    assert.match(post.html, /class="tut-section gp-section tut-summary"/);
  });

  test(`${post.name}: writing style, short hyphens and no semicolons`, () => {
    const text = prose(post.html);
    assert.doesNotMatch(text, /[—–]/, 'no long dashes');
    assert.doesNotMatch(text, /;/, 'no semicolons in prose');
  });

  test(`${post.name}: pictures exist and match the sizes written in the page`, async () => {
    const images = [...post.html.matchAll(/<img src="(https:\/\/it-media-assets\.pages\.dev\/blog\/[^"]+)" width="(\d+)" height="(\d+)"/g)];
    assert.equal(images.length, post.images);
    for (const [, file, width, height] of images) {
      const data = await fs.readFile(mediaFile(file));
      assert.deepEqual(imageSize(data), [Number(width), Number(height)], file);
    }
    // The moving copy of the fox frames is hidden from screen readers, so its alt is empty on purpose.
    const readable = post.html.replace(/<div class="gp-fox-live" aria-hidden="true">[\s\S]*?<\/div>/, '');
    for (const image of readable.match(/<img [^>]*>/g)!) assert.match(image, /alt="[^"]{10,}"/);
    for (const [, figure] of post.html.matchAll(/<figure[^>]*>([\s\S]*?)<\/figure>/g)) {
      // A single picture has a caption, a gallery of named small pictures does not need one.
      if (!/class="gp-(gallery|tiles)"/.test(figure)) assert.match(figure, /<figcaption>[^<]{10,}/);
    }
  });
}

test('mellowfin: the layer switch has a button and a picture for each layer', () => {
  const html = posts[0].html;
  assert.equal((html.match(/class="gp-layer-input"/g) || []).length, 2);
  assert.equal((html.match(/class="gp-layer-button"/g) || []).length, 2);
  assert.match(html, /mellowfin\/island-walk\.webp/);
  assert.match(html, /<ul class="gp-legend">/);
});

test('mellowfin: the numbers of the post agree with each other', () => {
  const text = prose(posts[0].html);
  assert.equal((text.match(/102/g) || []).length >= 3, true, 'the 102 test points are named in text, caption and summary');
  assert.match(text, /77 031/);
  assert.match(text, /1 152 467/);
});

test('stonktrooper: the technologies are named and shown as diagrams', () => {
  const html = posts[1].html;
  const text = prose(html);
  for (const name of ['GitHub Pages', 'Cloudflare Worker', 'Google Cloud Console', 'Google Play Console', 'Google Drive', 'Capacitor', 'OAuth', 'D1', 'KV']) assert.match(text, new RegExp(name), name);
  assert.match(html, /class="gp-arch"/);
  assert.equal((html.match(/<div class="gp-box /g) || []).length, 6, 'client, Google, Worker, D1, KV and Drive');
  assert.equal((html.match(/<ul class="ilist /g) || []).length, 3, 'the deploy steps, the sign-in steps and the event steps');
  assert.match(html, /<table class="gp-compare">/);
  assert.equal((html.match(/class="ov-card"><div class="icon">(🦘|💼|🍌|🐋|🚀|🖨️|🗑️|🔔)/g) || []).length, 8, 'eight mechanics');
});

test('stonktrooper: the post shows material from the three projects, not only text', () => {
  const html = posts[1].html;
  assert.equal((html.match(/class="gp-shot"/g) || []).length, 3, 'three screens of the store listing');
  assert.equal((html.match(/class="gp-tile"/g) || []).length, 12, 'eight achievements and four items');
  assert.doesNotMatch(html, /store-key-art|store-chase/, 'the big store pictures are replaced by the trailer');
  assert.match(html, /<video controls preload="none"[^>]*poster="https:\/\/it-media-assets\.pages\.dev\/blog\/stonktrooper\/trailer-poster\.webp"[\s\S]*?<source src="https:\/\/it-media-assets\.pages\.dev\/blog\/stonktrooper\/trailer\.mp4"/);
  assert.doesNotMatch(html, /gp-timeline|id="st-limits"|Какво още не е уточнено|Началната групова цел/);
  assert.match(html, /heads\.webp/);
  assert.ok((html.match(/<img /g) || []).length >= 16);
});

test('stonktrooper: the event dates are computed from the settings of the workflow', () => {
  assert.equal(SQUEEZE_EVENT.threshold, 100);
  assert.equal(formatUtc(SQUEEZE_EVENT.startsAt), '1 ноември 2026, 07:00 UTC');
  assert.equal(formatUtc(SQUEEZE_EVENT.endsAt), '1 декември 2026, 07:00 UTC');
  assert.equal((SQUEEZE_EVENT.endsAt - SQUEEZE_EVENT.startsAt) / 86400000, 30);
});

test('both posts show the picture of their blog card in the header', () => {
  assert.match(posts[0].html, /<header class="tut-header tut-header-split theme-mellowfin">[\s\S]*?blog\/mellowfin\/island\.webp/);
  assert.match(posts[1].html, /<header class="tut-header tut-header-split theme-stonktrooper">[\s\S]*?blog\/stonktrooper\/desktop-home-page\.webp/);
});

// The structure of the lesson about the NFT generator: a step badge, blocks with a subheading, numbered lists and callouts.
for (const post of posts) {
  test(`${post.name}: the structure of the other lessons and no name of the game in the text`, () => {
    const steps = [...post.html.matchAll(/<span class="sh-badge bg-(blue|orange|purple|green)">Стъпка (\d+)<\/span>/g)];
    assert.deepEqual(steps.map(match => Number(match[2])), post.sections.slice(0, -1).map((_, index) => index + 1), 'numbered steps');
    assert.deepEqual(steps.map(match => match[1]), steps.map((_, index) => ['blue', 'orange', 'purple', 'green'][index % 4]), 'the colours of the lesson');
    assert.ok((post.html.match(/<div class="step-head"><h3>[^<]{6,}<\/h3><\/div>/g) || []).length >= post.sections.length - 1, 'every step has a block with a subheading');
    assert.ok((post.html.match(/<div class="callout c-(blue|orange|purple|green)">/g) || []).length >= 3, 'callouts of the lesson');
    assert.doesNotMatch(post.html, /callout-highlight-box|class="gp-list"|class="gp-flow"/, 'no old list and callout styles');
    assert.doesNotMatch(post.html, /<div class="sh">(?:(?!<\/div>).)*<span class="line">/, 'the line of the header is a div as in the other lessons');
    const text = prose(post.html).replace(/<code>.*?<\/code>/g, ' ');
    assert.doesNotMatch(post.html.match(/<header[\s\S]*?<\/header>/)![0].replace(/(src|class)="[^"]*"/g, ''), /Mellowfin|Stonktrooper/i, 'header');
    assert.doesNotMatch(text, /Mellowfin|Stonktrooper/i, 'text');
    for (const [, alt] of post.html.matchAll(/alt="([^"]*)"/g)) assert.doesNotMatch(alt, /Mellowfin|Stonktrooper/i, alt);
  });
}

test('the catalogue and the page titles describe the posts without the names of the games', async () => {
  const catalogue = renderOtherPage();
  for (const id of ['cardMellowfin', 'cardStonktrooper']) {
    const card = catalogue.match(new RegExp(`id="${id}"[\\s\\S]*?</a>`))![0];
    assert.doesNotMatch(card.replace(/href="[^"]*"|class="[^"]*"|id="[^"]*"/g, ''), /Mellowfin|Stonktrooper/i, id);
  }
  const app = await fs.readFile(new URL('../app.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(app.match(/sub === 'mellowfin'[\s\S]*?\n      \} else/)![0].replace("sub === 'mellowfin'", ''), /Mellowfin/);
  assert.doesNotMatch(app.match(/sub === 'stonktrooper'[\s\S]*?\n      \} else/)![0].replace("sub === 'stonktrooper'", ''), /Stonktrooper/);
});
