import { MODEL } from './transcript.js';

let transcriber;
let running = false;

self.onmessage = async ({ data }) => {
  if (running || data.type !== 'transcribe') return;
  running = true;
  try {
    if (!transcriber) {
      self.postMessage({ type: 'status', text: 'Зареждане на библиотеката и модела…' });
      const { pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js');
      env.allowLocalModels = false;
      // One WASM thread also works on static hosts without COOP/COEP headers.
      env.backends.onnx.wasm.numThreads = 1;
      transcriber = await pipeline('automatic-speech-recognition', MODEL, {
        device: 'wasm',
        dtype: { encoder_model: 'fp32', decoder_model_merged: 'q8' },
        progress_callback: event => {
          if (event.status === 'progress') {
            self.postMessage({ type: 'progress', file: event.file, progress: event.progress });
          }
        },
      });
    }
    self.postMessage({ type: 'status', text: 'Разпознаване на речта… Това може да отнеме няколко минути.' });
    const result = await transcriber(data.audio, {
      language: data.language,
      task: 'transcribe',
      return_timestamps: 'word',
      chunk_length_s: 20,
      stride_length_s: 3,
      do_sample: false,
    });
    self.postMessage({ type: 'complete', result });
  } catch (error) {
    self.postMessage({ type: 'error', message: error?.message || String(error) });
  } finally {
    running = false;
  }
};