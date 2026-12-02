export const MODEL = 'onnx-community/whisper-base_timestamped';
export const SAMPLE_RATE = 16000;
export const MAX_BYTES = 50 * 1024 * 1024;
export const MAX_DURATION = 15 * 60;

export function outputFilename(name) {
  return `${name.replace(/\.[^.]+$/, '') || 'transcript'}.json`;
}

export function validateFile(file) {
  if (!file || file.size === 0) throw new Error('Изберете непразен аудиофайл.');
  if (file.size > MAX_BYTES) throw new Error('Файлът надвишава ограничението от 50 MB.');
}

// Keep usable model timings; represent unknown timings as null, never guesses.
export function toTranscript(result, duration, language) {
  if (!Number.isFinite(duration) || duration <= 0) throw new Error('Невалидна продължителност.');
  if (typeof result?.text !== 'string' || !Array.isArray(result.chunks)) {
    throw new Error('Моделът не върна времеви маркери.');
  }
  let previousStart = 0;
  const words = result.chunks.filter(chunk => chunk.text?.trim()).map(chunk => {
    const punctuated = chunk.text.trim();
    const timestamp = Array.isArray(chunk.timestamp) ? chunk.timestamp : [];
    let [start, end] = timestamp.map(value =>
      Number.isFinite(value) && value >= 0 && value <= duration + 0.1 ? Math.min(value, duration) : null);
    start ??= null;
    end ??= null;
    if (start !== null && start < previousStart) {
      start = null;
      end = null;
    } else if (start !== null && end !== null && end < start) {
      end = null;
    }
    if (start !== null) previousStart = start;
    return {
      word: punctuated.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '') || punctuated,
      start,
      end,
      confidence: null,
      punctuated_word: punctuated,
    };
  });
  if (result.text.trim() && words.length === 0) throw new Error('Липсват маркери за разпознатия текст.');
  return {
    transcript: result.text.trim(), duration, words,
    metadata: { model: MODEL, language, confidence: null },
  };
}