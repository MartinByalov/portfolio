import { AudioEngine } from '../audio/AudioEngine';
import { LessonData } from '../types/lesson';
import { convertWebMToMp4Compatible } from './mp4Converter';
import { prepareSlideSnapshot, serializeSlide, slideImageUrl } from './slideSnapshot';
import { VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_FPS } from './videoSettings';

export interface RecorderProgress {
  globalTime: number;
  totalDuration: number;
  currentSceneIndex: number;
  fps: number;
  actualFps?: number;
  averageFrameMs?: number;
  status: 'preparing' | 'recording' | 'processing' | 'converting' | 'done' | 'error';
  conversionPercent?: number;
  downloadedFormat?: 'mp4';
  downloadedFileName?: string;
  errorMessage?: string;
  notice?: string;
}

export class VideoRecorder {
  private lesson: LessonData;
  private engine: AudioEngine;
  private isRecording: boolean = false;
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private animationId: number | null = null;
  private onProgressCb: ((progress: RecorderProgress) => void) | null = null;
  private mimeTypeUsed: string = 'video/mp4';
  private readonly frameRate = VIDEO_FPS;
  private canvasStream: MediaStream | null = null;
  private cancelled = false;
  private restorePlayback: (() => void) | null = null;
  private frameCount = 0;
  private frameCost = 0;
  private imageCache = new Map<string, HTMLImageElement>();

  constructor(lesson: LessonData, engine: AudioEngine) {
    this.lesson = lesson;
    this.engine = engine;
  }

  public setOnProgress(cb: (progress: RecorderProgress) => void) {
    this.onProgressCb = cb;
  }

  private notifyProgress(progress: RecorderProgress) {
    if (this.onProgressCb) {
      this.onProgressCb(progress);
    }
  }

  /**
   * Starts a 1920x1080, 30 FPS recording with synchronized audio.
   * @param fromStart If true, starts from 00:00 (Slide 1), otherwise from current time.
   */
  public async startRecording(
    fromStart: boolean = true
  ): Promise<void> {
    if (this.isRecording) return;
    this.isRecording = true;
    this.recordedChunks = [];
    this.cancelled = false;
    this.frameCount = 0;
    this.frameCost = 0;

    try {
    this.engine.pause();
    const rate = this.engine.getPlaybackRate();
    const autoPlay = this.engine.getAutoPlay();
    const muted = this.engine.isMute();
    const volume = this.engine.getVolume();
    this.restorePlayback = () => {
      this.engine.setPlaybackRate(rate);
      this.engine.setAutoPlay(autoPlay);
      this.engine.setVolume(volume);
      if (this.engine.isMute() !== muted) this.engine.toggleMute();
    };
    this.engine.setPlaybackRate(1);
    this.engine.setAutoPlay(true);
    this.engine.setVolume(1);
    if (muted) this.engine.toggleMute();

    this.notifyProgress({
      globalTime: 0,
      totalDuration: this.engine.getTotalDuration(),
      currentSceneIndex: 0,
      fps: this.frameRate,
      status: 'preparing'
    });

    if (fromStart) {
      this.engine.seek(0);
    }

    // Create a 1920x1080 canvas for the selected frame rate.
    this.canvas = document.createElement('canvas');
    this.canvas.width = VIDEO_WIDTH;
    this.canvas.height = VIDEO_HEIGHT;
    this.ctx = this.canvas.getContext('2d', { alpha: false, desynchronized: true });

    if (this.ctx) {
      this.ctx.fillStyle = '#ffffff';
      this.ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
    }

    // Capture the selected frame rate from the canvas.
    const canvasStream = this.canvas.captureStream(this.frameRate);
    this.canvasStream = canvasStream;

    // Capture audio stream from AudioEngine
    const audioStream = await this.engine.getAudioMediaStream();
    if (this.cancelled) return;
    if (!audioStream?.getAudioTracks().some((track) => track.readyState === 'live')) {
      throw new Error('Не е налична аудиописта за запис.');
    }
    await prepareSlideSnapshot();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    if (this.cancelled) return;
    await this.drawFrame();
    if (this.cancelled) return;

    // Combine video track and audio track
    const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
    if (audioStream && audioStream.getAudioTracks().length > 0) {
      tracks.push(audioStream.getAudioTracks()[0]);
    }

    const combinedStream = new MediaStream(tracks);

    // WebM is only an intermediate recording when native MP4 is unavailable.
    const candidateTypes = [
      'video/mp4;codecs=avc1.42002a,mp4a.40.2',
      'video/mp4;codecs=avc1,mp4a.40.2',
      'video/mp4;codecs=avc1',
      'video/mp4;codecs=h264',
      'video/mp4',
      // Transcode WebM into MP4 before offering a download.
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9,opus',
      'video/webm'
    ];

    if (typeof MediaRecorder === 'undefined') throw new Error('Браузърът не поддържа видео запис.');
    this.mediaRecorder = null;
    for (const mimeType of candidateTypes) {
      if (!MediaRecorder.isTypeSupported(mimeType)) continue;
      for (const options of [
        { mimeType, videoBitsPerSecond: 16_000_000, audioBitsPerSecond: 192_000, videoKeyFrameIntervalDuration: 1000 },
        { mimeType, videoBitsPerSecond: 16_000_000, audioBitsPerSecond: 192_000 }
      ]) {
        try {
          const recorder = new MediaRecorder(combinedStream, options);
          // A supported MIME type can still fail at start for this resolution.
          recorder.start(500);
          this.mediaRecorder = recorder;
          this.mimeTypeUsed = recorder.mimeType || mimeType;
          break;
        } catch (error) {
          console.warn(`Cannot start recording with ${mimeType}:`, error);
        }
      }
      if (this.mediaRecorder) break;
    }
    if (!this.mediaRecorder) throw new Error('Не може да се стартира видео запис с поддържаните кодеци.');

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        this.recordedChunks.push(e.data);
      }
    };

    this.mediaRecorder.onstop = () => {
      this.releaseResources();
      if (!this.cancelled) void this.finishAndDownload();
    };
    this.mediaRecorder.onerror = () => this.fail(new Error('Грешка при запис на видеото.'));

    // Start frame rendering loop
    this.startRenderLoop();

    // Start presentation playback
    if (!this.engine.getIsPlaying()) {
      this.engine.play();
    }

    this.notifyProgress({
      globalTime: this.engine.getGlobalTime(),
      totalDuration: this.engine.getTotalDuration(),
      currentSceneIndex: 0,
      fps: this.frameRate,
      status: 'recording'
    });
    } catch (error) {
      this.fail(error);
    }
  }

  private async getCachedImage(href: string): Promise<HTMLImageElement> {
    const existing = this.imageCache.get(href);
    if (existing) return existing;
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Неуспешно зареждане на кадър за видеото.'));
      img.src = href;
    });
    if (typeof img.decode === 'function') {
      await img.decode().catch(() => {});
    }
    this.imageCache.set(href, img);
    return img;
  }

  private async drawFrame() {
    const started = performance.now();
    const stage = document.getElementById('stage');
    if (!stage || !this.ctx) throw new Error('Слайдът не е наличен за запис.');

    const layers = Array.from(stage.querySelectorAll('svg')).filter(
      (svg) => !svg.parentElement?.closest('svg')
    );

    // Fast path: if layer 0 contains only raster <image> elements (e.g. Win11 VM captures),
    // draw pre-decoded bitmaps directly onto the canvas instead of re-encoding 4 MB of base64 PNGs per frame.
    if (layers.length >= 2) {
      const layer0 = layers[0];
      const children0 = Array.from(layer0.children);
      const isPureImages = children0.length > 0 && children0.every((el) => el.tagName.toLowerCase() === 'image');
      if (isPureImages) {
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
        for (const el of children0) {
          const href = el.getAttribute('href') || el.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
          if (!href) continue;
          const opAttr = el.getAttribute('opacity');
          const alpha = opAttr !== null ? Math.max(0, Math.min(1, parseFloat(opAttr))) : 1;
          if (alpha <= 0) continue;
          const img = await this.getCachedImage(href);
          if (!this.isRecording && this.frameCount > 0) return;
          this.ctx.save();
          this.ctx.globalAlpha = alpha;
          this.ctx.drawImage(img, 0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
          this.ctx.restore();
        }
        // Composite overlay vector layers (cursor + ripples)
        const ns = 'http://www.w3.org/2000/svg';
        const overlaySvg = document.createElementNS(ns, 'svg');
        overlaySvg.setAttribute('xmlns', ns);
        overlaySvg.setAttribute('width', String(VIDEO_WIDTH));
        overlaySvg.setAttribute('height', String(VIDEO_HEIGHT));
        overlaySvg.setAttribute('viewBox', '0 0 1600 900');
        for (const layer of layers.slice(1)) {
          const clone = layer.cloneNode(true) as SVGSVGElement;
          clone.removeAttribute('class');
          clone.setAttribute('x', '0');
          clone.setAttribute('y', '0');
          clone.setAttribute('width', '1600');
          clone.setAttribute('height', '900');
          overlaySvg.appendChild(clone);
        }
        const overlayUrl = slideImageUrl(new XMLSerializer().serializeToString(overlaySvg));
        try {
          const overlayImg = new Image();
          await new Promise<void>((resolve, reject) => {
            overlayImg.onload = () => resolve();
            overlayImg.onerror = () => reject(new Error('Неуспешно изобразяване на слоя с курсора.'));
            overlayImg.src = overlayUrl;
          });
          if (this.isRecording) {
            this.ctx.drawImage(overlayImg, 0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
            this.frameCount++;
            this.frameCost += performance.now() - started;
          }
        } finally {
          URL.revokeObjectURL(overlayUrl);
        }
        return;
      }
    }

    const url = slideImageUrl(serializeSlide(stage));
    try {
      const image = new Image();
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error('Неуспешно изобразяване на слайда във видеото.'));
        image.src = url;
      });
      if (this.isRecording) {
        this.ctx.drawImage(image, 0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
        this.frameCount++;
        this.frameCost += performance.now() - started;
      }
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  private releaseResources() {
    this.imageCache.clear();
    this.canvasStream?.getTracks().forEach((track) => track.stop());
    this.canvasStream = null;
    this.restorePlayback?.();
    this.restorePlayback = null;
  }

  private fail(error: unknown) {
    if (this.cancelled) return;
    this.cancelRecording();
    this.notifyProgress({
      globalTime: this.engine.getGlobalTime(),
      totalDuration: this.engine.getTotalDuration(),
      currentSceneIndex: this.engine.resolveTime(this.engine.getGlobalTime()).sceneIndex,
      fps: this.frameRate,
      status: 'error',
      errorMessage: error instanceof Error ? error.message : 'Неуспешен запис на видеото.'
    });
  }

  private startRenderLoop() {
    let lastRenderTime = performance.now();
    let isDrawing = false;
    const frameInterval = 1000 / this.frameRate;
    let nextFrameTime = lastRenderTime + frameInterval;
    let measuredAt = performance.now();
    let measuredFrames = this.frameCount;
    let measuredCost = this.frameCost;

    const render = () => {
      if (!this.isRecording || !this.canvas || !this.ctx) return;

      const now = performance.now();
      const currentGlobal = this.engine.getGlobalTime();
      const totalDur = this.engine.getTotalDuration();

      // Check if lesson reached the end
      if (currentGlobal >= totalDur && this.isRecording) {
        this.stopRecording();
        return;
      }

      // Check time to notify progress
      if (now - lastRenderTime > 250) {
        lastRenderTime = now;
        const resolved = this.engine.resolveTime(currentGlobal);
        this.notifyProgress({
          globalTime: currentGlobal,
          totalDuration: totalDur,
          currentSceneIndex: resolved.sceneIndex,
          fps: this.frameRate,
          actualFps: Math.round((this.frameCount - measuredFrames) * 1000 / (now - measuredAt)),
          averageFrameMs: (this.frameCost - measuredCost) / Math.max(1, this.frameCount - measuredFrames),
          status: 'recording'
        });
        measuredAt = now;
        measuredFrames = this.frameCount;
        measuredCost = this.frameCost;
      }

      // Render Stage SVG onto the 1920x1080 canvas
      // Align to fixed frame deadlines. Measuring from the last rAF callback
      // turns 30 FPS into ~20 FPS whenever a deadline falls just after a tick.
      if (!isDrawing && now + 2 >= nextFrameTime) {
        nextFrameTime += frameInterval;
        // If rendering was slow, skip expired deadlines instead of bursting frames.
        if (nextFrameTime < now) nextFrameTime = now + frameInterval;
        isDrawing = true;
        void this.drawFrame().catch((error) => this.fail(error)).finally(() => {
          isDrawing = false;
        });
      }

      this.animationId = requestAnimationFrame(render);
    };

    this.animationId = requestAnimationFrame(render);
  }

  public stopRecording() {
    if (!this.isRecording) return;
    this.isRecording = false;

    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }

    if (this.engine.getIsPlaying()) {
      this.engine.pause();
    }

    this.notifyProgress({
      globalTime: this.engine.getGlobalTime(),
      totalDuration: this.engine.getTotalDuration(),
      currentSceneIndex: 0,
      fps: this.frameRate,
      status: 'processing'
    });

    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    } else {
      this.finishAndDownload();
    }
  }

  public cancelRecording() {
    this.cancelled = true;
    this.isRecording = false;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    if (this.engine.getIsPlaying()) {
      this.engine.pause();
    }
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch {
        // ignore
      }
    }
    this.recordedChunks = [];
    this.releaseResources();
  }

  private async finishAndDownload() {
    if (this.cancelled) return;
    if (this.recordedChunks.length === 0) {
      this.fail(new Error('Не са записани видео кадри.'));
      return;
    }
    const rawBlob = new Blob(this.recordedChunks, { type: this.mimeTypeUsed });
    const safeName = (this.lesson.id || this.lesson.title || 'lesson')
      .replace(/[^a-zA-Z0-9\u0400-\u04FF_-]+/g, '_')
      .replace(/^_+|_+$/g, '');
    const fileName = `${safeName || 'lesson'}_${this.frameRate}fps.mp4`;
    try {
      let mp4Blob: Blob;
      // Native MediaRecorder MP4 is also finalized: never download raw fragments.
      {
        this.notifyProgress({
          globalTime: this.engine.getGlobalTime(),
          totalDuration: this.engine.getTotalDuration(),
          currentSceneIndex: this.engine.resolveTime(this.engine.getGlobalTime()).sceneIndex,
          fps: this.frameRate,
          status: 'converting',
          conversionPercent: 0
        });
        mp4Blob = await convertWebMToMp4Compatible(rawBlob, (ratio) => {
          if (this.cancelled) return;
          this.notifyProgress({
            globalTime: this.engine.getGlobalTime(),
            totalDuration: this.engine.getTotalDuration(),
            currentSceneIndex: this.engine.resolveTime(this.engine.getGlobalTime()).sceneIndex,
            fps: this.frameRate,
            status: 'converting',
            conversionPercent: Math.round(ratio * 100)
          });
        });
      }
      if (this.cancelled) return;
      if (!mp4Blob.size) throw new Error('Генерираният MP4 файл е празен.');
      this.triggerDownload(mp4Blob, fileName);
      this.notifyProgress({
        globalTime: this.engine.getGlobalTime(),
        totalDuration: this.engine.getTotalDuration(),
        currentSceneIndex: this.engine.resolveTime(this.engine.getGlobalTime()).sceneIndex,
        fps: this.frameRate,
        status: 'done',
        downloadedFormat: 'mp4',
        downloadedFileName: fileName
      });
    } catch (error) {
      console.error('MP4 export failed:', error);
      this.fail(new Error(`MP4 файлът не можа да бъде създаден (запис: ${this.mimeTypeUsed}; браузър: ${navigator.userAgent}): ${error instanceof Error ? error.message : String(error)}`));
    }
  }

  private triggerDownload(blob: Blob, fileName: string) {
    if (this.cancelled) return;
    const downloadUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);
    }, 2000);
  }
}
