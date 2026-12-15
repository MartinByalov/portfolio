import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { renderWorldArticle } from '../dist/layout/world-article.js';
import { renderOtherPage } from '../dist/layout/other.js';
import { SCENERY } from '../dist/layout/world-scenery.js';
import { SPAWN_INTERVALS, LOOT_WINDOW_SECONDS, BRIDGE_RULES, findBridges, applyDiminishingDelta, canonicalizeState } from '../dist/layout/world-demos.js';

const html = renderWorldArticle();
const SECTIONS = ['Сферичният 3D свят с Three.js, H3 геодезична мрежа и CSS 3D', 'Компилиране на Three.js диорами в двоични пакети за изпълнение', 'Геодезична дискретизация на планетата с H3 на резолюция 2', 'Обратна азимутна проекция и зашиване на шевовете върху глобуса', '3D изложбена галерия с CSS Perspective и контейнерни единици (cqw)', 'Синхронни събития и криптографска верификация с Cloudflare и WebCrypto', 'Скрито разписание и синхронизация в реално време с Durable Objects', 'Каноничен регистър в Google Drive и двуслоен кеш в Cloudflare KV', 'Семантичен резолвер за сливане и Ed25519 сертификати в WebCrypto', 'От сферична геометрия до криптографски проверимо състояние'];
const CDN = 'https://it-media-assets.pages.dev/';
// The media of the blog is in the local folder that is uploaded to Cloudflare.
const mediaFile = (file: string) => new URL(file.replace(CDN, ''), 'file:///D:/Programming/it-media-assets/');

const prose = (markup: string) => markup.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;|&#\d+;/g, ' ');
const NAMES = /Terra|The Void|\bVoid\b|Showroom|Mellowfin|Stonktrooper|Nerdeep|Elyrion|Nivara|Skeldeth|Vaernyr|Thalon|Iskaor|Othis|Vaernen|Vaerna/i;
const readJson = async (file: string) => JSON.parse(await fs.readFile(mediaFile(file), 'utf8'));

// Width and height of a WebP file.
function webpSize(data: Buffer) {
  assert.equal(data.toString('latin1', 0, 4), 'RIFF');
  assert.equal(data.toString('latin1', 8, 12), 'WEBP');
  const kind = data.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
  if (kind === 'VP8 ') return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
  const bits = data.readUInt32LE(21);
  return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
}
const sizeOf = async (file: string) => webpSize(await fs.readFile(mediaFile(file)));

test('route, catalogue card and internal anchors', () => {
  assert.equal(renderOtherPage('world-and-lots'), html);
  const catalogue = renderOtherPage();
  assert.match(catalogue, /href="#\/blog\/world-and-lots"/);
  assert.match(catalogue, /id="cardWorldLots"/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  for (const [, anchor] of html.matchAll(/href="#(wd-[^"]+)"/g)) assert.ok(ids.includes(anchor), anchor);
});

test('two parts, seven numbered steps and the summary last', () => {
  assert.equal((html.match(/class="wd-part wd-part-(world|void)"/g) || []).length, 2);
  const positions = SECTIONS.map(title => html.indexOf(`<h2>${title}</h2>`));
  assert.ok(positions.every(position => position > -1), 'every section exists');
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.match(html, /class="tut-section gp-section tut-summary"/);
  const secondPart = html.indexOf('wd-part-void');
  assert.ok(html.indexOf('wd-part-world') < html.indexOf('id="wd-dioramas"') && html.indexOf('id="wd-gallery"') < secondPart && secondPart < html.indexOf('id="wd-warp"'), 'four steps in the first part and three in the second');
  const steps = [...html.matchAll(/<span class="sh-badge bg-(blue|orange|purple|green)">Стъпка (\d+)<\/span>/g)];
  assert.deepEqual(steps.map(match => Number(match[2])), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(steps.map(match => match[1]), steps.map((_, index) => ['blue', 'orange', 'purple', 'green'][index % 4]));
  assert.ok((html.match(/<div class="callout c-(blue|orange|purple|green)">/g) || []).length >= 10, 'a callout in every step');
  assert.equal((html.match(/class="tut-header-pill"/g) || []).length, 7, 'seven items in the header');
});

test('writing style: short hyphens, no semicolons, no names of the projects and the word globe', () => {
  const text = prose(html);
  assert.doesNotMatch(text, /[—–]/, 'no long dashes');
  assert.doesNotMatch(text, /;/, 'no semicolons in prose');
  assert.doesNotMatch(text, NAMES, 'no names in the text');
  assert.doesNotMatch(html, /кълб/i, 'the word is "глобус"');
  assert.match(text, /глобус/);
  assert.doesNotMatch(html.match(/<header[\s\S]*?<\/header>/)![0].replace(/(src|class)="[^"]*"/g, ''), NAMES, 'header');
  for (const [, alt] of html.matchAll(/alt="([^"]*)"/g)) assert.doesNotMatch(alt, NAMES, alt);
  const card = renderOtherPage().match(/id="cardWorldLots"[\s\S]*?<\/a>/)![0].replace(/(href|class|id)="[^"]*"/g, '');
  assert.doesNotMatch(card, NAMES, 'the card');
  assert.doesNotMatch(card, /кълб/i);
});

test('no explanations of how to use a viewer, a gallery or a demo, and no captions of the rooms', () => {
  for (const sentence of ['Използвай стрелките', 'Картините на десетте зони', 'за десетте зони има 78', 'Демото е същата схема', 'Плъзни, за да видиш']) assert.ok(!html.toLowerCase().includes(sentence.toLowerCase()), sentence);
  // Only the hint as a sentence of its own: "движението на мишката накланя камерата" explains the code.
  assert.ok(!html.includes('Мишката накланя'), 'Мишката накланя');
  assert.doesNotMatch(html, /wg-caption|wg-bar|хибридна, суша и море|клетки · \d+ картини/);
  // The viewers and the gallery stand without a heading of their own.
  for (const marker of ['data-globe-viewer', 'data-room-gallery']) {
    let from = 0;
    for (let index = html.indexOf(marker, from); index > -1; index = html.indexOf(marker, from)) {
      const before = html.slice(Math.max(0, index - 260), index);
      assert.match(before, /<div class="step-block"><div class="step-body">/, marker);
      assert.doesNotMatch(before, /step-head/, marker);
      from = index + marker.length;
    }
  }
  assert.doesNotMatch(html, /wg-dot|data-go=/, 'no dots under the gallery');
});

test('the story has three viewers in order: the dioramas, the globe of cells, the dioramas on the globe', () => {
  const modes = [...html.matchAll(/data-globe-viewer data-mode="(\w+)"/g)].map(match => match[1]);
  assert.deepEqual(modes, ['dioramas', 'cells', 'globe']);
  const at = (text: string) => html.indexOf(text);
  const viewer = (mode: string) => at(`data-mode="${mode}"`);
  // Narrative flow introduces dioramas, hexagonal cell globe, and final stitched globe dioramas in order
  assert.ok(at('id="wd-dioramas"') < viewer('dioramas') && viewer('dioramas') < at('От изходен процедурен код до готов runtime пакет'));
  assert.ok(at('196 зони</h3>') < viewer('cells') && viewer('cells') < at('id="wd-globe"'));
  assert.ok(at('Договори за границите и топологично зашиване на шевовете') < viewer('globe') && viewer('globe') < at('id="wd-gallery"'));
  const chips = (mode: string) => (html.slice(viewer(mode)).split('data-globe-viewer')[0].match(/class="gv-chip" data-zone=/g) || []).length;
  assert.deepEqual([chips('dioramas'), chips('cells'), chips('globe')], [10, 0, 11]);
  assert.match(html.slice(viewer('cells')).split('data-globe-viewer')[0], /data-layer="grid"/);
});

test('the code excerpts have unique copy targets and the technologies are named', () => {
  const targets = [...html.matchAll(/data-target="([^"]+)"/g)].map(match => match[1]);
  assert.equal(targets.length, (html.match(/<pre class="code-body"/g) || []).length);
  assert.equal(new Set(targets).size, targets.length);
  assert.ok(targets.length >= 12, 'twelve or more excerpts');
  const text = prose(html);
  for (const name of ['H3', 'Three.js', 'Durable Object', 'WebSocket', 'Google Drive', 'KV', 'Ed25519', 'WebCrypto', 'CSS 3D', 'perspective']) assert.ok(text.includes(name) || html.includes(name), name);
  assert.match(html, /5 882/);
  assert.match(html, /196 зони/);
});

test('the globe viewer: its data, the packages of the ten zones and Three.js r165', async () => {
  const data = await readJson('blog/globe/runtime/cells.json');
  assert.equal(data.cells.length, 5882);
  assert.equal(data.zoneCount, 196);
  assert.equal(data.focus.length, 10);
  assert.deepEqual(Object.values<number>(data.realized).sort((a: number, b: number) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  // A cell is [zone, r, g, b, lat, lon, ...boundary]. Twelve cells are pentagons.
  assert.equal(data.cells.filter((cell: any) => cell.length === 6 + 10).length, 12, 'twelve pentagons');
  assert.ok(data.cells.every((cell: any) => cell.length === 6 + 10 || cell.length === 6 + 12));
  assert.ok(data.cells.every((cell: any) => cell[0] >= 0 && cell[0] < 196));
  for (const item of data.focus) {
    const folder = `blog/globe/runtime/world-data/runtime/globe/${item.id.toLowerCase()}/`;
    let bytes = 0;
    for (const name of ['manifest.json', 'runtime.json', 'runtime.bin', 'animation.json', 'animation.bin']) {
      const file = mediaFile(`${folder}${name}`);
      assert.ok(existsSync(file), `${item.id}/${name}`);
      bytes += (await fs.stat(file)).size;
    }
    assert.equal(bytes, item.bytes);
    const manifest = await readJson(`${folder}manifest.json`);
    assert.equal(Number(manifest.threeVersion), 165);
    assert.equal(manifest.mode, 'globe');
    assert.deepEqual(manifest.bounds.center.map((value: any) => Math.round(value * 100) / 100), item.center);
  }
  const three = readFileSync(new URL('../experiences/blog/globe/three/three.module.js', import.meta.url), 'utf8');
  assert.match(three, /const REVISION = '165'/);
  const loader = readFileSync(new URL('../experiences/blog/globe/scripts/runtime/globe-zone-loader.js', import.meta.url), 'utf8');
  assert.match(loader, /from '\.\.\/\.\.\/three\/three\.module\.js'/);
  assert.match(readFileSync(new URL('../experiences/blog/globe/three/TrackballControls.js', import.meta.url), 'utf8'), /from '\.\/three\.module\.js'/);
  for (const chip of [...html.matchAll(/data-zone="(\d+)"/g)]) assert.ok(Number(chip[1]) <= 10);
  assert.equal((html.match(/class="gv-chip" data-zone=/g) || []).length, 10 + 11, 'ten zones in the first viewer, ten and the globe in the last');
  const navigation = readFileSync(new URL('../experiences/blog/globe/scripts/focus-navigation.js', import.meta.url), 'utf8');
  assert.match(navigation, /from '\.\.\/three\/three\.module\.js'/);
  assert.match(navigation, /controls\.mouseButtons\.LEFT=THREE\.MOUSE\.ROTATE/, 'the navigation of the project');
});

test('the gallery has ten rooms, small and large pictures that exist with the sizes written in the page', async () => {
  assert.equal(SCENERY.length, 10);
  assert.equal(SCENERY.flat().length, 78);
  assert.equal((html.match(/<div class="wg-room" data-room=/g) || []).length, 10);
  const images = [...html.matchAll(/<img class="wg-img" data-no-lightbox="true" data-src="(https:\/\/it-media-assets\.pages\.dev\/blog\/globe\/scenery\/[^"]+)" data-large="([^"]+)" width="(\d+)" height="(\d+)"/g)];
  assert.equal(images.length, 78, 'no picture is loaded before its room is near');
  for (const [, file, large, width, height] of images) {
    assert.deepEqual(await sizeOf(file), [Number(width), Number(height)], file);
    const [largeWidth, largeHeight] = await sizeOf(large);
    assert.equal(largeWidth, 1600, large);
    assert.ok(Math.abs(largeWidth / largeHeight - Number(width) / Number(height)) < 0.01, 'the same shape');
  }
  for (const room of html.split('<div class="wg-room" data-room=').slice(1)) {
    const back = (room.match(/wg-side-back">([\s\S]*?)<\/div>/)![1].match(/<img /g) || []).length;
    assert.equal(back, 2, 'two pictures on the back wall');
  }
  assert.doesNotMatch(html, /wg-dots/);
  assert.match(html, /class="wg-arrow wg-arrow-prev"/);
  assert.match(html, /class="wg-arrow wg-arrow-next"/);
  assert.equal((html.match(/class="wg-zoom-btn"/g) || []).length, 2);
  // A picture in full size opens in the lightbox of the site, so the pages has no window of its own and the site does not open a second one.
  assert.doesNotMatch(html, /<dialog|class="zb/);
  assert.equal((html.match(/data-no-lightbox="true" data-src=/g) || []).length, 78);
  assert.deepEqual(await sizeOf('blog/globe/cover.webp'), [960, 426]);
  assert.deepEqual(await sizeOf('blog/globe/cover-square.webp'), [480, 480]);
  assert.match(html, /<header class="tut-header tut-header-split theme-world">[\s\S]*?<img class="tut-header-avatar-large gp-header-image" src="https:\/\/it-media-assets\.pages\.dev\/blog\/globe\/cover-square\.webp"/);
});

test('the real artifacts of the archive: pictures, list and no pixel set', async () => {
  const vault = await readJson('blog/void/vault.json');
  assert.equal(vault.items.length, 21);
  // The picture with a long random name in the project is numbered after the last one.
  assert.deepEqual(vault.items.map((item: any) => item.id).sort(), Array.from({ length: 21 }, (_, index) => `VA-${String(index + 1).padStart(6, '0')}`));
  assert.ok(vault.items.every((item: any) => item.file === item.id.toLowerCase()), 'files are named after the number');
  for (const item of vault.items) {
    assert.deepEqual(await sizeOf(`blog/void/vault/${item.file}-s.webp`), [320, 320]);
    assert.deepEqual(await sizeOf(`blog/void/vault/${item.file}-l.webp`), [1254, 1254]);
  }
  assert.ok(!existsSync(mediaFile('blog/void/artifacts.json')), 'the old pixel artifacts are gone');
  assert.doesNotMatch(html, /24 × 24|24×24|пиксел артефакт/);
});

test('the rules of the demos are the rules of the project', async () => {
  assert.equal(LOOT_WINDOW_SECONDS, 60);
  assert.deepEqual(Object.keys(SPAWN_INTERVALS), ['COMMON', 'UNCOMMON', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHIC', 'DIVINE']);
  assert.ok(Object.values(SPAWN_INTERVALS).every(([min, max], index, all) => min < max && (index === 0 || min >= all[index - 1][0])), 'rarer is slower');
  assert.equal(BRIDGE_RULES.length, 8);
  // When the sources of the project are next to this one, the numbers are compared with them.
  const worker = new URL('../../the-void/worker.js', import.meta.url);
  if (existsSync(worker)) {
    const text = readFileSync(worker, 'utf8');
    for (const [name, [min, max]] of Object.entries(SPAWN_INTERVALS)) {
      const match = new RegExp(`${name}: \\{ min: (\\d+) \\* 60 \\* 1000, max: (\\d+) \\* 60 \\* 1000 \\}`).exec(text);
      assert.deepEqual([Number(match![1]), Number(match![2])], [min, max], name);
    }
    assert.match(text, /LOOT_WINDOW_MS = 60 \* 1000/);
  }
  const resolver = new URL('../../the-void/server/fusion/resolver.mjs', import.meta.url);
  if (existsSync(resolver)) {
    const text = readFileSync(resolver, 'utf8');
    const found = [...text.matchAll(/relation: "([A-Z_]+)", strength: ([0-9.]+)/g)].map(match => [match[1], Number(match[2])]);
    assert.deepEqual(BRIDGE_RULES.map(rule => [rule.relation, rule.strength]), found);
  }
});

test('the bridges between two creatures and the certificate rules', async () => {
  const machine = { chassis: 'CATHODE RAY TUBE', taxon: 'X', anatomy: ['PHOSPHOR_SCREEN'], traits: ['ELECTRONIC'] };
  const animal = { chassis: 'Y', taxon: 'OCTOPOD / CEPHALOPOD', anatomy: ['TENTACLES'], traits: ['AQUATIC'] };
  assert.deepEqual(findBridges(machine, animal).map(bridge => bridge.relation), ['OPTICAL_TRANSPOSITION']);
  assert.deepEqual(findBridges(animal, machine).map(bridge => bridge.relation), ['OPTICAL_TRANSPOSITION'], 'the order does not matter');
  const plain = { chassis: 'A', taxon: 'B', anatomy: ['ROOT'], traits: [] };
  assert.equal(findBridges(plain, { ...plain, anatomy: ['LEAF'], chassis: 'C', taxon: 'D' })[0].relation, 'WEAK_VOID_RESONANCE');
  assert.equal(findBridges(plain, { ...plain, chassis: 'C' })[0].relation, 'HOMOLOGOUS_TRAIT');

  const { characters } = await readJson('blog/void/characters.json');
  assert.equal(characters.length, 50);
  let withRule = 0;
  for (let i = 0; i < characters.length; i++) for (let j = i + 1; j < characters.length; j++) if (findBridges(characters[i], characters[j]).some(bridge => bridge.rule)) withRule++;
  assert.ok(withRule >= 5, `pairs with a rule: ${withRule}`);

  // A stat grows slower near the cap and never past it.
  assert.equal(applyDiminishingDelta(0, 8), 8);
  assert.equal(applyDiminishingDelta(50, 8), 55);
  assert.equal(applyDiminishingDelta(95, 8), 98);
  assert.equal(applyDiminishingDelta(99, 8), 100);
  assert.equal(applyDiminishingDelta(10, -20), 0);
  const growth = [0, 25, 50, 75, 90].map(value => applyDiminishingDelta(value, 8) - value);
  assert.deepEqual(growth, [8, 7, 5, 4, 3]);

  const certificate = await readJson('blog/void/certificate.json');
  assert.ok(!('signature' in certificate), 'the signature of the project is not published');
  assert.ok(certificate.instanceId && certificate.revision >= 1 && Array.isArray(certificate.provenance));
  const text = canonicalizeState({ b: 1, a: { z: 1, y: 2 }, signature: 'x' });
  assert.equal(text, '{"a":{"z":1,"y":2},"b":1}', 'the top level is sorted and the signature is left out');
});
