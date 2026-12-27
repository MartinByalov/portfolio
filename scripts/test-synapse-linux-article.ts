import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { test } from 'node:test';
import { renderSynapseLinuxArticle } from '../dist/layout/synapse-linux-article.js';
import { SYNAPSE_ART_URI } from '../dist/layout/synapse-linux-art.js';
import { renderOtherPage } from '../dist/layout/other.js';
import {
  ISA_FLAGS, isaLevel, imageRuns, CPU_PRESETS, initialCow, cowSnapshot, cowEdit, cowRestore, cowUsed, cowIfCopies, diskLayout,
  initialSnapState, runCommand, setInotify, rollbackTo, bootChain, repoCheck
} from '../dist/layout/synapse-linux-demos.js';

const html = renderSynapseLinuxArticle();
const prose = (markup: string) => markup.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<code>[\s\S]*?<\/code>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;|&#\d+;/g, ' ');

test('the page is a blog post with six numbered steps, a summary and six header items', () => {
  const steps = [...html.matchAll(/<span class="sh-badge bg-(blue|orange|purple|green|red|cyan)">Стъпка (\d+)<\/span>/g)];
  assert.deepEqual(steps.map(match => Number(match[2])), [1, 2, 3, 4, 5, 6]);
  assert.match(html, /class="tut-section gp-section tut-summary"/);
  assert.equal((html.match(/class="tut-header-pill"/g) || []).length, 6);
});

test('ids are unique and every header link points to a section', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  for (const [, anchor] of html.matchAll(/href="#(sl-[^"]+)"/g)) assert.ok(ids.includes(anchor), anchor);
});

test('the six demos are in the page, each once', () => {
  for (const key of ['flags', 'cow', 'disk', 'snap', 'boot', 'repo']) {
    assert.equal((html.match(new RegExp(`data-sl="${key}"`, 'g')) || []).length, 1, key);
  }
});

test('writing style: short hyphens and no semicolons in the text', () => {
  const text = prose(html);
  assert.doesNotMatch(text, /[—–]/, 'no long dashes');
  assert.doesNotMatch(text, /;/, 'no semicolons');
});

test('the post has no mobile or dark theme styles and uses only the colours of the palette', async () => {
  const css = await fs.readFile(new URL('../styles/synapse-linux-article.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /@media/);
  const allowed = new Set(['#111111', '#f17a3e', '#ffffff', '#059669', '#dc2626', '#0d1117', '#161b22', '#21262d', '#30363d', '#c9d1d9', '#e6edf3', '#8b949e', '#475569', '#d97706', '#2563eb']);
  const used = new Set((css.match(/#[0-9a-fA-F]{6}\b/g) || []).map(color => color.toLowerCase()));
  assert.deepEqual([...used].filter(color => !allowed.has(color)), [], 'colours outside the palette');
});

test('lists and callouts take the colour of their step, and the only icon in the demos is the reset arrow', () => {
  const colours = ['blue', 'orange', 'purple', 'green', 'red', 'cyan'];
  const sections = html.split('<section class="tut-section').slice(1, 7);
  assert.equal(sections.length, 6);
  sections.forEach((markup, index) => {
    const expected = colours[index];
    for (const [, colour] of markup.matchAll(/class="ilist (\w+)"/g)) assert.equal(colour, expected, 'list in step ' + (index + 1));
    for (const [, colour] of markup.matchAll(/class="callout c-(\w+)"/g)) assert.equal(colour, expected, 'callout in step ' + (index + 1));
  });
  const icons = (html.match(/<i class="fa-solid fa-[a-z-]+"/g) || []).filter(icon => !/fa-rotate-right/.test(icon));
  assert.deepEqual(icons, [], 'decorative icons');
  assert.equal((html.match(/class="live-sandbox-block syl-demo"/g) || []).length, 6, 'the models are the sandbox blocks of the blog');
  assert.doesNotMatch(html, /syl-flow|syl-pill/);
});

test('the post has no back button, the browser has one', () => {
  assert.doesNotMatch(html, /tutorial-back-btn|tutorial-top-bar/);
});

test('the steps follow the ten colours of the site in their order', () => {
  const badges = [...html.matchAll(/<span class="sh-badge bg-(\w+)">Стъпка/g)].map(match => match[1]);
  assert.deepEqual(badges, ['blue', 'orange', 'purple', 'green', 'red', 'cyan']);
});

test('the picture of the card and of the header is one SVG with only palette colours', () => {
  const svg = decodeURIComponent(SYNAPSE_ART_URI.split(',').slice(1).join(','));
  assert.match(svg, /^<svg[^>]+viewBox=/);
  const allowed = new Set(['#111111', '#f17a3e', '#ffffff', '#2563eb', '#d97706', '#7c3aed', '#059669', '#dc2626', '#0891b2', '#db2777', '#4f46e5', '#0f766e', '#475569']);
  const used = [...svg.matchAll(/#[0-9a-fA-F]{6}\b/g)].map(match => match[0].toLowerCase());
  assert.deepEqual([...new Set(used)].filter(color => !allowed.has(color)), [], 'colours outside the palette');
  assert.ok(html.includes(SYNAPSE_ART_URI), 'header has the picture');
  assert.ok(renderOtherPage().includes(SYNAPSE_ART_URI), 'card has the picture');
  assert.doesNotMatch(html, /syl-header-logo/);
});

test('the catalogue has the card and the route renders the post', async () => {
  const catalogue = renderOtherPage();
  assert.match(catalogue, /href="#\/blog\/synapse-linux"/);
  assert.match(catalogue, /id="cardSynapseLinux"/);
  assert.equal(renderOtherPage('synapse-linux'), html);
  const page = await fs.readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(page, /styles\/synapse-linux-article\.css/);
});

test('cpu level follows the rule of build-iso.sh', () => {
  const v2 = ISA_FLAGS.v2;
  const v3 = [...v2, ...ISA_FLAGS.v3];
  assert.equal(isaLevel([]), 'baseline');
  assert.equal(isaLevel(v2), 'v2');
  assert.equal(isaLevel(v3), 'v3');
  assert.equal(isaLevel([...v3, ...ISA_FLAGS.v4]), 'v4');
  assert.equal(isaLevel(v3.filter(flag => flag !== 'avx2')), 'v2', 'one missing flag lowers the level');
  assert.equal(isaLevel(ISA_FLAGS.v3), 'baseline', 'v3 flags without the v2 flags are not v3');
  assert.equal(imageRuns('v2', 'v3'), true);
  assert.equal(imageRuns('v3', 'v2'), false);
});

test('presets: VirtualBox over Hyper-V gets the v2 image but not v3', () => {
  const preset = CPU_PRESETS.find(item => item.id === 'hyperv')!;
  assert.equal(preset.flags.includes('avx2'), false);
  const level = isaLevel(preset.flags);
  assert.deepEqual([imageRuns('v2', level), imageRuns('v3', level)], [true, false]);
  assert.equal(imageRuns('v3', isaLevel(CPU_PRESETS.find(item => item.id === 'avx2')!.flags)), true);
});

test('copy on write: a snapshot costs nothing until blocks change', () => {
  let state = cowSnapshot(initialCow());
  assert.equal(cowUsed(state), 8);
  assert.equal(cowIfCopies(state), 16);
  state = cowEdit(state, 0);
  state = cowEdit(state, 0);
  assert.equal(cowUsed(state), 9, 'the first edit adds a block, the second one frees the first new block');
  state = cowSnapshot(state);
  state = cowEdit(state, 3);
  assert.equal(cowUsed(state), 10);
  assert.deepEqual(cowRestore(state, 0).live, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(cowRestore(state, 7), state, 'a missing snapshot changes nothing');
});

test('disk: 512 MiB, 6 GiB and the rest, never below the minimum of the installer', () => {
  const layout = diskLayout(256);
  assert.deepEqual([layout.efi, layout.recovery, layout.root], [0.5, 6, 249.5]);
  assert.ok(diskLayout(1).root >= 15);
});

test('snapshots: every transaction makes pre and post, the menu follows only with inotify', () => {
  let state = runCommand(initialSnapState(true), 'vlc');
  assert.deepEqual(state.snaps.map(snap => `${snap.id}${snap.kind}`), ['1pre', '2post']);
  assert.deepEqual(state.grub, [1, 2]);
  assert.ok(state.packages.includes('vlc') && !state.snaps[0].packages.includes('vlc'));
  state = setInotify(state, false);
  state = runCommand(state, 'kcalc');
  assert.equal(state.snaps.length, 4);
  assert.deepEqual(state.grub, [1, 2], 'the menu did not follow');
  assert.equal(rollbackTo(state, 3).packages.length, state.packages.length, 'a snapshot that is not in the menu cannot be started');
  state = setInotify(state, true);
  assert.deepEqual(state.grub, [1, 2, 3, 4]);
});

test('snapshots: a broken update is undone by the pre snapshot', () => {
  let state = runCommand(initialSnapState(true), 'vlc');
  state = runCommand(state, 'broken');
  assert.equal(state.broken, true);
  const back = rollbackTo(state, 3);
  assert.equal(back.broken, false);
  assert.ok(back.packages.includes('vlc'));
  assert.equal(rollbackTo(state, 4).broken, true, 'the post snapshot keeps the problem');
});

test('secure boot: where the chain stops', () => {
  const base = { secureBoot: true, mokEnrolled: true, kernelUpdated: false, resignHook: true };
  assert.equal(bootChain(base).booted, true);
  assert.equal(bootChain({ ...base, secureBoot: false, mokEnrolled: false, resignHook: false, kernelUpdated: true }).booted, true);
  assert.deepEqual(bootChain({ ...base, mokEnrolled: false }).stages.map(stage => stage.state), ['ok', 'ok', 'fail', 'skipped']);
  assert.deepEqual(bootChain({ ...base, kernelUpdated: true, resignHook: false }).stages.map(stage => stage.state), ['ok', 'ok', 'ok', 'fail']);
  assert.equal(bootChain({ ...base, kernelUpdated: true }).booted, true);
});

test('signed repository: Required and TrustedOnly', () => {
  const base = { signedOnBuild: true, keyTrusted: true, changedAfterSigning: false };
  assert.equal(repoCheck(base).installed, true);
  assert.deepEqual(repoCheck({ ...base, signedOnBuild: false }).steps.map(step => step.state), ['fail', 'skipped', 'skipped']);
  assert.deepEqual(repoCheck({ ...base, keyTrusted: false }).steps.map(step => step.state), ['fail', 'skipped', 'skipped']);
  assert.deepEqual(repoCheck({ ...base, changedAfterSigning: true }).steps.map(step => step.state), ['ok', 'ok', 'fail']);
  assert.equal(repoCheck({ ...base, changedAfterSigning: true }).installed, false);
});
