import {
  Input,
  Output,
  Conversion,
  BlobSource,
  BufferTarget,
  Mp4OutputFormat,
  ALL_FORMATS
} from 'mediabunny';

/**
 * Finalizes a WebM or native MP4 recording as a seekable H.264/AAC MP4.
 * @param webmBlob The recorded media blob (legacy parameter name)
 * @param onProgress Optional progress callback (0.0 to 1.0)
 * @returns A genuine video/mp4 Blob with standard MP4 boxes (ftyp, moov, mdat)
 */
export async function convertWebMToMp4(
  webmBlob: Blob,
  onProgress?: (progressRatio: number) => void
): Promise<Blob> {
  const input = new Input({
    source: new BlobSource(webmBlob),
    formats: ALL_FORMATS
  });

  try {
  const videoTrack = await input.getPrimaryVideoTrack();
  const audioTrack = await input.getPrimaryAudioTrack();
  if (!videoTrack || !audioTrack) {
    throw new Error('Записът няма необходимите видео- и аудиописта.');
  }
  const inputCodecs = `видео ${videoTrack.codec ?? 'неизвестен кодек'}, аудио ${audioTrack.codec ?? 'неизвестен кодек'}`;
  const failures: string[] = [];
  for (const hardwareAcceleration of ['no-preference', 'prefer-software'] as const) {
  const target = new BufferTarget();
  const output = new Output({
    format: new Mp4OutputFormat({ fastStart: 'in-memory' }),
    target
  });

  try {
  const conversion = await Conversion.init({
    input,
    output,
    showWarnings: false,
    video: { codec: 'avc', hardwareAcceleration, keyFrameInterval: 1, bitrate: 16_000_000, forceTranscode: true },
    audio: { codec: 'aac', bitrate: 192_000 }
  });

  if (!conversion.isValid || conversion.discardedTracks.length > 0) {
    const reasons = conversion.discardedTracks.map(({ track, reason }) => {
      const kind = `${track.type === 'audio' ? 'аудио' : 'видео'} (${track.codec ?? 'неизвестен кодек'})`;
      if (reason === 'no_encodable_target_codec') return `Няма достъпен енкодер за ${track.type === 'audio' ? 'AAC аудио' : 'H.264 видео'}`;
      if (reason === 'undecodable_source_codec') return `Не може да се декодира входното ${kind}`;
      return `${kind}: ${reason}`;
    });
    throw new Error(reasons.join('; ') || 'Няма писти за MP4 конвертиране.');
  }

  if (onProgress) {
    conversion.onProgress = (progress) => {
      onProgress(progress);
    };
  }

  await conversion.execute();

  if (!target.buffer) {
    throw new Error('Failed to generate MP4 file: target buffer is empty');
  }

  return new Blob([target.buffer], { type: 'video/mp4' });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!failures.includes(message)) failures.push(message);
    await output.cancel();
  }
  }
  throw new Error(`${failures.join('; ')}. Вход: ${inputCodecs}. Браузърът не успя да конвертира записа в MP4.`);
  } finally {
    input.dispose();
  }
}

/** Try WebCodecs first; fall back to a local software transcoder for Firefox. */
export async function convertWebMToMp4Compatible(
  webm: Blob,
  onProgress?: (ratio: number) => void
): Promise<Blob> {
  try {
    return await convertWebMToMp4(webm, onProgress);
  } catch (webCodecsError) {
    try {
      const { convertWebMWithFFmpeg } = await import('./ffmpegConverter');
      onProgress?.(0);
      return await convertWebMWithFFmpeg(webm, onProgress);
    } catch (softwareError) {
      throw new Error(`WebCodecs: ${webCodecsError instanceof Error ? webCodecsError.message : String(webCodecsError)}; FFmpeg: ${softwareError instanceof Error ? softwareError.message : String(softwareError)}`);
    }
  }
}
