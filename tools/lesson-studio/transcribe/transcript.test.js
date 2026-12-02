import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { MODEL, MAX_BYTES, outputFilename, validateFile, toTranscript } from './transcript.js';

test('output filename preserves basename', () => {
  assert.equal(outputFilename('slide_9.mp3'), 'slide_9.json');
  assert.equal(outputFilename('lesson.part.2.wav'), 'lesson.part.2.json');
  assert.equal(outputFilename('audio'), 'audio.json');
  assert.equal(outputFilename('запис.mp3'), 'запис.json');
  assert.equal(outputFilename(''), 'transcript.json');
});

test('file size validation', () => {
  assert.throws(() => validateFile(undefined));
  assert.throws(() => validateFile({ size: 0 }));
  assert.throws(() => validateFile({ size: MAX_BYTES + 1 }));
  assert.doesNotThrow(() => validateFile({ size: MAX_BYTES }));
});

test('normalizes words without fabricating confidence or timings', () => {
  const result = toTranscript({ text: " Hello, let's! Здравей.", chunks: [
    { text: ' Hello,', timestamp: [0.08, 0.5] },
    { text: " let's!", timestamp: [0.5, 1] },
    { text: ' Здравей.', timestamp: [1.2, 2] },
  ] }, 3, 'bg');
  assert.deepEqual(result.words.map(w => w.word), ['hello', "let's", 'здравей']);
  assert.equal(result.words[0].punctuated_word, 'Hello,');
  assert.equal(result.words[0].start, 0.08);
  assert.equal(result.duration, 3);
  assert.equal(result.words[0].confidence, null);
  assert.deepEqual(result.metadata, { model: MODEL, language: 'bg', confidence: null });
});

test('preserves speech and marks invalid timestamps as unknown without inventing alignment', () => {
  for (const [timestamp, expected] of [
    [[null, 1], [null, 1]], [[0, null], [0, null]], [[-1, 1], [null, 1]],
    [[2, 1], [2, null]], [[0, 4], [0, null]], [[NaN, 1], [null, 1]],
    [undefined, [null, null]], ['invalid', [null, null]], [[], [null, null]],
    [[Infinity, 1], [null, 1]],
  ]) {
    const actual = toTranscript({ text: 'a', chunks: [{ text: 'a', timestamp }] }, 3, 'en');
    assert.equal(actual.transcript, 'a');
    assert.deepEqual([actual.words[0].start, actual.words[0].end], expected);
    assert.deepEqual(JSON.parse(JSON.stringify(actual)).words, actual.words);
  }
  const actual = toTranscript({ text: 'a b c', chunks: [
    { text: 'a', timestamp: [1, 2] }, { text: 'b', timestamp: [0.5, 1] },
    { text: 'c', timestamp: [2, 3] },
  ] }, 3, 'en');
  assert.deepEqual(actual.words.map(word => [word.start, word.end]), [[1, 2], [null, null], [2, 3]]);
});

test('handles empty speech and rejects missing markers', () => {
  assert.deepEqual(toTranscript({ text: '', chunks: [] }, 1, 'en').words, []);
  assert.throws(() => toTranscript({ text: 'speech', chunks: [] }, 1, 'en'));
  assert.throws(() => toTranscript({ text: 'speech' }, 1, 'en'));
  assert.throws(() => toTranscript({ text: '', chunks: [] }, 0, 'en'));
});

test('allows timestamp rounding at the audio boundary', () => {
  const result = toTranscript({ text: 'a', chunks: [{ text: 'a', timestamp: [0, 1.02] }] }, 1.01, 'en');
  assert.equal(result.words[0].end, 1.01);
});

test('matches supplied JSON keys and preserves every sample timestamp', async () => {
  const fixture = JSON.parse(await readFile(new URL('./slide_9_json.json', import.meta.url), 'utf8'));
  const duration = fixture.words.at(-1).end;
  const actual = toTranscript({ text: fixture.transcript, chunks: fixture.words.map(word => ({
    text: word.punctuated_word, timestamp: [word.start, word.end],
  })) }, duration, 'en');
  assert.deepEqual(Object.keys(actual), Object.keys(fixture));
  assert.deepEqual(Object.keys(actual.words[0]), Object.keys(fixture.words[0]));
  assert.deepEqual(Object.keys(actual.metadata), Object.keys(fixture.metadata));
  assert.equal(actual.words.length, fixture.words.length);
  actual.words.forEach((word, i) => {
    assert.equal(word.start, fixture.words[i].start);
    assert.equal(word.end, fixture.words[i].end);
  });
});