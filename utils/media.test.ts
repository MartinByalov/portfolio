// Unit tests for Cloudflare Pages direct media resolution
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveMediaUrl,
  getMediaCandidates,
  advanceMediaFallback,
  isVideoMediaPath,
  resolveLessonMedia
} from '../dist/utils/media.js';
import { resolveGlossaryImageUrl, resolveGlossaryRawUrl } from '../dist/utils/glossaryMedia.js';

test('resolves images, glossary illustrations, audio, and video directly from Cloudflare Pages', () => {
  assert.deepEqual(getMediaCandidates('it-8/it-8-3-1/license-types.webp'), [
    'https://it-media-assets.pages.dev/it-8/it-8-3-1/license-types.webp'
  ]);
  assert.equal(resolveMediaUrl('it-8/it-8-3-1/smartApp.png'), 'https://it-media-assets.pages.dev/it-8/it-8-3-1/smartApp.png');
  assert.equal(resolveGlossaryImageUrl('5G'), 'https://it-media-assets.pages.dev/glossary/5g.webp');
  assert.equal(resolveGlossaryRawUrl('5G'), 'https://it-media-assets.pages.dev/glossary/5g.webp');
  assert.equal(resolveMediaUrl('portfolio/profile.webp'), 'https://it-media-assets.pages.dev/portfolio/profile.webp');
  assert.equal(isVideoMediaPath('it-8/it-8-3-1/demo.mp4'), true);
  assert.deepEqual(getMediaCandidates('it-8/it-8-3-1/demo.mp4'), [
    'https://it-media-assets.pages.dev/it-8/it-8-3-1/demo.mp4'
  ]);
  assert.equal(resolveMediaUrl('about/background_sound.mp3'), 'https://it-media-assets.pages.dev/about/background_sound.mp3');
});

test('rewrites inline HTML img tags in lesson content to Cloudflare Pages', () => {
  const lesson = resolveLessonMedia({
    content: '<img src="it-8/it-8-2-5/photo.png">'
  });
  assert.equal(lesson.content, '<img src="https://it-media-assets.pages.dev/it-8/it-8-2-5/photo.png">');
});

test('resolves media kept in a folder for the course with a folder for each lesson', () => {
  for (const file of ['it-8/it-8-1/a.webp', 'it-11-data/it-11-data-1/a.webp', 'inf-12-db/inf-12-db-4/a.webp', 'python/python-8-3/a.webp']) {
    assert.equal(resolveMediaUrl(file), `https://it-media-assets.pages.dev/${file}`);
    assert.equal(resolveLessonMedia({ content: `<img src="${file}">` }).content, `<img src="https://it-media-assets.pages.dev/${file}">`);
  }
});

test('resolves lesson images from Cloudflare Pages', () => {
  const resolvedLesson = resolveLessonMedia({ image: 'it-8/it-8-3-4/preview.png' });
  assert.equal(resolvedLesson.image, 'https://it-media-assets.pages.dev/it-8/it-8-3-4/preview.png');
});

test('walks to the local fallback when the Cloudflare file fails', () => {
  let loadCalls = 0;
  const audio = {
    tagName: 'AUDIO',
    src: 'https://it-media-assets.pages.dev/about/background_sound.mp3',
    dataset: { mediaSrc: 'about/background_sound.mp3', fallbackLocal: 'audio/background_sound.mp3' } as { [name: string]: string | undefined },
    getAttribute(k: string) { return k === 'src' ? this.src : null; },
    load() { loadCalls += 1; }
  };
  assert.equal(advanceMediaFallback(audio), true);
  assert.equal(audio.src, 'audio/background_sound.mp3');
  assert.equal(advanceMediaFallback(audio), false);
  assert.equal(loadCalls, 1);
});
