import { FFmpeg } from '@ffmpeg/ffmpeg';

const FFMPEG_CORE_URL = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm/ffmpeg-core.js';
const FFMPEG_WASM_URL = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm/ffmpeg-core.wasm';

/** Convert a WebM recording in a worker when the browser lacks WebCodecs decoders. */
export async function convertWebMWithFFmpeg(
  webm: Blob,
  onProgress?: (ratio: number) => void
): Promise<Blob> {
  const ffmpeg = new FFmpeg();
  const errors: string[] = [];
  ffmpeg.on('log', ({ type, message }) => {
    if (type === 'stderr') {
      errors.push(message);
      if (errors.length > 20) errors.shift();
    }
  });
  ffmpeg.on('progress', ({ progress }) => {
    if (Number.isFinite(progress)) onProgress?.(Math.max(0, Math.min(1, progress)));
  });

  try {
    await ffmpeg.load({
      coreURL: FFMPEG_CORE_URL,
      wasmURL: FFMPEG_WASM_URL
    });
    await ffmpeg.writeFile('recording.webm', new Uint8Array(await webm.arrayBuffer()));
    // The bundled single-thread core includes libx264 and AAC; no WebCodecs needed.
    const code = await ffmpeg.exec([
      '-i', 'recording.webm', '-map', '0:v:0', '-map', '0:a:0',
      '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '18', '-pix_fmt', 'yuv420p',
      '-force_key_frames', 'expr:gte(t,n_forced*1)',
      '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', 'recording.mp4'
    ]);
    if (code !== 0) throw new Error(`FFmpeg код ${code}: ${errors.slice(-4).join(' | ')}`);
    const data = await ffmpeg.readFile('recording.mp4');
    if (typeof data === 'string' || !data.length) throw new Error('FFmpeg не създаде MP4 файл.');
    const bytes = new Uint8Array(data.length);
    bytes.set(data);
    return new Blob([bytes], { type: 'video/mp4' });
  } finally {
    ffmpeg.terminate();
  }
}