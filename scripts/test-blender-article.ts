import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { test } from 'node:test';
import { blenderExamples } from '../dist/layout/blender-examples.js';
import { renderBlenderArticle } from '../dist/layout/blender-article.js';
import { renderOtherPage } from '../dist/layout/other.js';

// The media of the blog is in the local folder that is uploaded to Cloudflare.
const mediaFile = (url: string) => new URL(url.replace('https://it-media-assets.pages.dev/', ''), 'file:///D:/Programming/it-media-assets/');

test('article route, catalog and internal anchors', () => {
  const html = renderOtherPage('blender-blueprints');
  assert.equal(html, renderBlenderArticle());
  assert.match(renderOtherPage(), /#\/blog\/blender-blueprints/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, anchor] of html.matchAll(/href="#(blender-[^"]+)"/g)) assert.ok(ids.includes(anchor));
  assert.equal((html.match(/data-model="/g) || []).length, 4);
  assert.doesNotMatch(html, /stk-003\.glb/);
});

for (const model of blenderExamples) {
  test(`${model.id}: publication copy, embedded assets and measured geometry`, async () => {
    const data = await fs.readFile(mediaFile(model.url));
    assert.equal(data.length, model.bytes);
    assert.equal(data.toString('ascii', 0, 4), 'glTF');
    assert.equal(data.readUInt32LE(4), 2);
    assert.equal(data.readUInt32LE(8), data.length);
    const json = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)));
    assert.ok(json.images.every((image: any) => Number.isInteger(image.bufferView)));
    assert.ok(json.buffers.every((buffer: any) => !buffer.uri));
    let triangles = 0;
    for (const mesh of json.meshes) for (const primitive of mesh.primitives) {
      assert.equal(primitive.mode ?? 4, 4);
      triangles += json.accessors[primitive.indices ?? primitive.attributes.POSITION].count / 3;
    }
    // Measured in the models project (validation reports) for each published export.
    const expected: Record<string, number> = { 'stk-001': 17946, 'stk-002': 972, avatar: 290, knight: 1698 };
    assert.equal(triangles, expected[model.id]);
  });
}

// Text of the page without code blocks, tags and entities.
function prose(html: string) {
  return html.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;|&#\d+;/g, ' ');
}

test('writing style: short hyphens, no semicolons, full sentences', () => {
  const html = renderBlenderArticle();
  const texts = [prose(html), ...blenderExamples.flatMap(item => [item.title, item.note, item.explanation])];
  for (const text of texts) {
    assert.doesNotMatch(text, /[\u2014\u2013]/, 'no long dashes');
    assert.doesNotMatch(text, /;/, 'no semicolons in prose');
  }
});

test('structure: no view buttons or viewer heading, each model follows its presentation', () => {
  const html = renderBlenderArticle();
  assert.doesNotMatch(html, /data-view=/);
  assert.doesNotMatch(html, /GLB визуализатор/);
  assert.doesNotMatch(html, /sandbox-tab-btn/);
  const sections = html.split('<section ').slice(1);
  const where = (id: string) => sections.find(section => section.includes(`data-glb-viewer data-model="${id}"`))!.match(/id="([^"]+)"/)![1];
  assert.equal(where('stk-001'), 'blender-grass');
  assert.equal(where('stk-002'), 'blender-dirt');
  assert.equal(where('avatar'), 'blender-voxel');
  assert.equal(where('knight'), 'blender-voxel');
  // The explanation of Blender and Blender MCP comes before the first model.
  assert.ok(html.indexOf('Какво е Blender?') < html.indexOf('Какво са MCP и Blender MCP?'));
  assert.ok(html.indexOf('Какво са MCP и Blender MCP?') < html.indexOf('data-glb-viewer'));
  // A model is presented before its viewer: the grass block text comes first.
  const grass = html.slice(html.indexOf('id="blender-grass"'));
  assert.ok(grass.indexOf('Тревният блок изисква') < grass.indexOf('data-glb-viewer'));
});

test('index.html: the import map for three comes before the first module script', async () => {
  const html = await fs.readFile(new URL('../index.html', import.meta.url), 'utf8');
  const map = html.indexOf('type="importmap"');
  const firstModule = html.indexOf('type="module"');
  assert.ok(map > -1, 'import map exists');
  assert.ok(map < firstModule, 'a module script before the import map makes browsers ignore the map');
  assert.match(html, /"three":\s*"\.\/assets\/three\/build\/three\.module\.js"/);
});
