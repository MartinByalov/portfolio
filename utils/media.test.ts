// Unit tests for Cloudflare Pages direct media resolution and Google Drive downloadable files
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  setDriveMediaManifest,
  resolveMediaUrl,
  getMediaCandidates,
  advanceMediaFallback,
  extractDriveFileId,
  isVideoMediaPath,
  resolveLessonMedia,
  getDrivePreviewUrl,
  resolveDownloadUrl,
  resolveOptionalDriveMedia
} from './media.js';
import { resolveGlossaryImageUrl, resolveGlossaryRawUrl } from './glossaryMedia.js';

test('resolves images, glossary illustrations, audio, and video directly from Cloudflare Pages', () => {
  setDriveMediaManifest({
    baseUrl: 'https://it-media-assets.pages.dev',
    files: {}
  });

  assert.deepEqual(getMediaCandidates('it-8-3-1/license-types.webp'), [
    'https://it-media-assets.pages.dev/it-8-3-1/license-types.webp'
  ]);
  assert.equal(resolveMediaUrl('it-8-3-1/smartApp.png'), 'https://it-media-assets.pages.dev/it-8-3-1/smartApp.png');
  assert.equal(resolveGlossaryImageUrl('5G'), 'https://it-media-assets.pages.dev/glossary/5g.webp');
  assert.equal(resolveGlossaryRawUrl('5G'), 'https://it-media-assets.pages.dev/glossary/5g.webp');
  assert.equal(resolveMediaUrl('portfolio/profile.webp'), 'https://it-media-assets.pages.dev/portfolio/profile.webp');
  assert.equal(isVideoMediaPath('it-8-3-1/demo.mp4'), true);
  assert.deepEqual(getMediaCandidates('it-8-3-1/demo.mp4'), [
    'https://it-media-assets.pages.dev/it-8-3-1/demo.mp4'
  ]);
  assert.equal(
    resolveOptionalDriveMedia('blog/blender/blender-knight-card.webp', 'styles/blender-knight-card.png'),
    'https://it-media-assets.pages.dev/blog/blender/blender-knight-card.webp'
  );
  assert.equal(
    resolveOptionalDriveMedia('about/background_sound.mp3', 'audio/background_sound.mp3', { type: 'audio' }),
    'https://it-media-assets.pages.dev/about/background_sound.mp3'
  );
});

test('rewrites inline HTML img tags in lesson content to Cloudflare Pages', () => {
  setDriveMediaManifest({
    baseUrl: 'https://it-media-assets.pages.dev',
    files: {}
  });

  const lesson = resolveLessonMedia({
    content: '<img src="it-8-2-5/photo.png">'
  });
  assert.equal(lesson.content, '<img src="https://it-media-assets.pages.dev/it-8-2-5/photo.png">');
});

test('resolves downloadable archives and documents from Google Drive while keeping media on Cloudflare', () => {
  setDriveMediaManifest({
    baseUrl: 'https://it-media-assets.pages.dev',
    files: {
      'it-8-3-4/razdel3.zip': '1RaZdEl3ZipId12345'
    }
  });

  const resolvedLesson = resolveLessonMedia({
    image: 'it-8-3-4/preview.png',
    resources: [{ label: 'razdel3.zip', href: 'lessons/it-8/it-8-3-4/razdel3.zip' }]
  });

  assert.equal(resolvedLesson.image, 'https://it-media-assets.pages.dev/it-8-3-4/preview.png');
  assert.equal(
    resolvedLesson.resources[0].href,
    'https://drive.usercontent.google.com/download?id=1RaZdEl3ZipId12345&export=download&confirm=t'
  );
  assert.equal(
    resolveDownloadUrl('https://drive.google.com/file/d/1DhGblAbCdEf12345/view?usp=sharing'),
    'https://drive.usercontent.google.com/download?id=1DhGblAbCdEf12345&export=download&confirm=t'
  );
  assert.equal(getDrivePreviewUrl('1ViDeOId9876543210'), 'https://drive.google.com/file/d/1ViDeOId9876543210/preview');
});

test('extracts Drive file IDs and walks local fallback when present', () => {
  assert.equal(extractDriveFileId('gdrive:1AbCdEfGhIjKlMnOpQr'), '1AbCdEfGhIjKlMnOpQr');
  assert.equal(extractDriveFileId('https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQr/view?usp=sharing'), '1AbCdEfGhIjKlMnOpQr');
  assert.equal(extractDriveFileId('https://drive.google.com/open?id=1AbCdEfGhIjKlMnOpQr'), '1AbCdEfGhIjKlMnOpQr');

  let loadCalls = 0;
  const audio = {
    tagName: 'AUDIO',
    src: 'https://it-media-assets.pages.dev/about/background_sound.mp3',
    dataset: { mediaSrc: 'about/background_sound.mp3', fallbackLocal: 'audio/background_sound.mp3' },
    getAttribute(k: any) { return k === 'src' ? this.src : null; },
    load() { loadCalls += 1; }
  };
  assert.equal(advanceMediaFallback(audio), true);
  assert.equal(audio.src, 'audio/background_sound.mp3');
  assert.equal(advanceMediaFallback(audio), false);
  assert.equal(loadCalls, 1);
});
