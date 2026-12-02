import { LessonData, SceneDefinition, WordAlignment, AnimationEvent } from '../types/lesson';
import { getSceneDuration } from '../data/customLessons';

export interface TimeUpdatePayload {
  globalTime: number;
  totalDuration: number;
  currentSceneIndex: number;
  currentSceneLocalTime: number;
  currentClipIndex: number;
  currentClipLocalTime: number;
  activeWord: WordAlignment | null;
  activeEvent: AnimationEvent | null;
  nextEvent: AnimationEvent | null;
  isPlaying: boolean;
}

export type TimeUpdateCallback = (payload: TimeUpdatePayload) => void;
export type SceneChangeCallback = (sceneIndex: number, localTime: number) => void;
export type EndOfLessonCallback = () => void;

export class AudioEngine {
  private lesson: LessonData;
  private isPlaying: boolean = false;
  private isAutoPlay: boolean = true;
  private playbackRate: number = 1.0;
  private globalTime: number = 0;
  private totalDuration: number = 0;
  private animationFrameId: number | null = null;
  private lastRafTimestamp: number | null = null;
  private volume: number = 0.9;
  private isMuted: boolean = false;

  // Real HTML5 Audio Element for MP3 playback
  private audioElement: HTMLAudioElement | null = null;
  private currentLoadedClipSrc: string | null = null;
  private audioContext: AudioContext | null = null;
  private mediaSourceNode: MediaElementAudioSourceNode | null = null;
  private mediaStreamDest: MediaStreamAudioDestinationNode | null = null;

  // Listeners
  private timeListeners: Set<TimeUpdateCallback> = new Set();
  private sceneChangeListeners: Set<SceneChangeCallback> = new Set();
  private endListeners: Set<EndOfLessonCallback> = new Set();

  constructor(lesson: LessonData) {
    this.lesson = lesson;
    this.recomputeTotalDuration();
    this.initAudioElement();
  }

  private initAudioElement() {
    if (typeof window === 'undefined') return;
    if (!this.audioElement) {
      this.audioElement = new Audio();
      this.audioElement.preload = 'auto';
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
      this.audioElement.playbackRate = this.playbackRate;

      this.audioElement.addEventListener('ended', () => {
        this.handleAudioClipEnded();
      });

      this.audioElement.addEventListener('error', () => {
        // If audioElement has no src or was cleared on reset, ignore
        if (!this.audioElement?.src || this.audioElement.src === window.location.href) {
          return;
        }
        const mediaError = this.audioElement.error;
        // Code 1 is MEDIA_ERR_ABORTED which happens during seeking or scene changing
        if (mediaError && mediaError.code === 1) {
          return;
        }
        console.warn('Audio playback error (fallback to animation clock):', {
          code: mediaError?.code,
          message: mediaError?.message,
          src: this.audioElement.src
        });
      });
    }
  }

  public setLesson(lesson: LessonData) {
    this.lesson = lesson;
    this.recomputeTotalDuration();
    if (this.globalTime > this.totalDuration) {
      this.seek(0);
    }
  }

  private recomputeTotalDuration() {
    this.totalDuration = this.lesson.scenes.reduce(
      (acc, sc) => acc + getSceneDuration(sc),
      0
    );
  }

  public getTotalDuration(): number {
    return this.totalDuration;
  }

  public getGlobalTime(): number {
    return this.globalTime;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getPlaybackRate(): number {
    return this.playbackRate;
  }

  public setPlaybackRate(rate: number) {
    this.playbackRate = Math.max(0.25, Math.min(3.0, rate));
    if (this.audioElement) {
      this.audioElement.playbackRate = this.playbackRate;
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audioElement) {
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.audioElement) {
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
      this.audioElement.muted = this.isMuted;
    }
    return this.isMuted;
  }

  public isMute(): boolean {
    return this.isMuted;
  }

  public setAutoPlay(auto: boolean) {
    this.isAutoPlay = auto;
  }

  public getAutoPlay(): boolean {
    return this.isAutoPlay;
  }

  public async getAudioMediaStream(): Promise<MediaStream | null> {
    if (typeof window === 'undefined') return null;
    this.initAudioElement();
    if (!this.audioElement) return null;

    try {
      if (!this.audioContext) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.audioContext = new AudioCtx();
      }
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }
      if (!this.mediaSourceNode && this.audioElement) {
        this.mediaSourceNode = this.audioContext.createMediaElementSource(this.audioElement);
        this.mediaStreamDest = this.audioContext.createMediaStreamDestination();
        this.mediaSourceNode.connect(this.audioContext.destination);
        this.mediaSourceNode.connect(this.mediaStreamDest);
      }
      return this.mediaStreamDest?.stream || null;
    } catch (err) {
      console.error('Audio stream routing failed:', err);
      throw new Error('Звукът не може да бъде включен във видеото. Опитайте отново след разрешаване на аудиото в браузъра.');
    }
  }

  public onTimeUpdate(cb: TimeUpdateCallback): () => void {
    this.timeListeners.add(cb);
    return () => this.timeListeners.delete(cb);
  }

  public onSceneChange(cb: SceneChangeCallback): () => void {
    this.sceneChangeListeners.add(cb);
    return () => this.sceneChangeListeners.delete(cb);
  }

  public onLessonEnd(cb: EndOfLessonCallback): () => void {
    this.endListeners.add(cb);
    return () => this.endListeners.delete(cb);
  }

  // Convert global lesson time to scene & audio clip hierarchy
  public resolveTime(targetGlobalTime: number): {
    sceneIndex: number;
    sceneLocalTime: number;
    clipIndex: number;
    clipLocalTime: number;
    activeWord: WordAlignment | null;
    activeEvent: AnimationEvent | null;
    nextEvent: AnimationEvent | null;
    clipSrc: string | null;
  } {
    const clampedTime = Math.max(0, Math.min(this.totalDuration, targetGlobalTime));
    let accumulatedSceneTime = 0;
    let foundSceneIndex = 0;
    let sceneLocalTime = 0;

    for (let i = 0; i < this.lesson.scenes.length; i++) {
      const scene = this.lesson.scenes[i];
      const scDuration = getSceneDuration(scene);
      if (
        clampedTime < accumulatedSceneTime + scDuration ||
        i === this.lesson.scenes.length - 1
      ) {
        foundSceneIndex = i;
        sceneLocalTime = Math.max(0, clampedTime - accumulatedSceneTime);
        break;
      }
      accumulatedSceneTime += scDuration;
    }

    const currentScene = this.lesson.scenes[foundSceneIndex];
    let clipIndex = 0;
    let clipLocalTime = sceneLocalTime;
    let accumulatedClipTime = 0;

    for (let c = 0; c < currentScene.audio.length; c++) {
      const clip = currentScene.audio[c];
      if (
        sceneLocalTime < accumulatedClipTime + clip.duration ||
        c === currentScene.audio.length - 1
      ) {
        clipIndex = c;
        clipLocalTime = Math.max(0, sceneLocalTime - accumulatedClipTime);
        break;
      }
      accumulatedClipTime += clip.duration;
    }

    // Resolve active spoken word in alignment
    let activeWord: WordAlignment | null = null;
    const activeClip = currentScene.audio[clipIndex];
    if (activeClip && activeClip.words) {
      for (const w of activeClip.words) {
        if (sceneLocalTime >= w.start && sceneLocalTime <= w.end) {
          activeWord = w;
          break;
        }
      }
    }

    // Resolve current active animation event & next upcoming event
    let activeEvent: AnimationEvent | null = null;
    let nextEvent: AnimationEvent | null = null;

    if (currentScene.events && currentScene.events.length > 0) {
      const sortedEvents = [...currentScene.events].sort((a, b) => a.time - b.time);
      for (let e = 0; e < sortedEvents.length; e++) {
        const ev = sortedEvents[e];
        const dur = ev.duration || 0.4;
        if (sceneLocalTime >= ev.time && sceneLocalTime <= ev.time + dur) {
          activeEvent = ev;
        }
        if (ev.time > sceneLocalTime && !nextEvent) {
          nextEvent = ev;
        }
      }
      if (!activeEvent) {
        const passedEvents = sortedEvents.filter((ev) => ev.time <= sceneLocalTime);
        if (passedEvents.length > 0) {
          activeEvent = passedEvents[passedEvents.length - 1];
        }
      }
    }

    const clipSrc = activeClip?.src || null;

    return {
      sceneIndex: foundSceneIndex,
      sceneLocalTime,
      clipIndex,
      clipLocalTime,
      activeWord,
      activeEvent,
      nextEvent,
      clipSrc
    };
  }

  // Synchronize the HTMLAudioElement to the current resolved track & position
  private syncAudioToCurrentTime(startPlaying: boolean = false) {
    this.initAudioElement();
    if (!this.audioElement) return;

    const resolved = this.resolveTime(this.globalTime);
    const targetSrc = resolved.clipSrc;

    // Seeking/resuming inside a silent final hold must not restart the ended clip.
    const scene = this.lesson.scenes[resolved.sceneIndex];
    const narrationDuration = scene.audio.reduce((sum, clip) => sum + clip.duration, 0);
    if (scene.endHoldDuration && resolved.sceneLocalTime >= narrationDuration) {
      this.audioElement.pause();
      return;
    }

    if (targetSrc) {
      if (this.currentLoadedClipSrc !== targetSrc) {
        this.audioElement.src = targetSrc;
        this.currentLoadedClipSrc = targetSrc;
        this.audioElement.currentTime = resolved.clipLocalTime;
      } else {
        // If drift between audio element and current time is > 0.2s, re-align
        if (Math.abs(this.audioElement.currentTime - resolved.clipLocalTime) > 0.2) {
          this.audioElement.currentTime = resolved.clipLocalTime;
        }
      }

      this.audioElement.playbackRate = this.playbackRate;
      this.audioElement.volume = this.isMuted ? 0 : this.volume;

      if (startPlaying && this.isPlaying) {
        const playPromise = this.audioElement.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.log('Audio autoplay prevented or waiting for interaction:', err);
          });
        }
      }
    } else {
      this.audioElement.pause();
    }
  }

  public play() {
    if (this.isPlaying) return;
    if (this.globalTime >= this.totalDuration) {
      this.seek(0);
    }
    this.isPlaying = true;
    this.lastRafTimestamp = null;
    this.syncAudioToCurrentTime(true);
    this.startMasterClockLoop();
    this.notifyTimeUpdate();
  }

  public pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.notifyTimeUpdate();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public seek(targetGlobalTime: number) {
    const prevSceneIndex = this.resolveTime(this.globalTime).sceneIndex;
    this.globalTime = Math.max(0, Math.min(this.totalDuration, targetGlobalTime));
    const newResolution = this.resolveTime(this.globalTime);

    this.syncAudioToCurrentTime(this.isPlaying);

    if (newResolution.sceneIndex !== prevSceneIndex) {
      this.sceneChangeListeners.forEach((cb) =>
        cb(newResolution.sceneIndex, newResolution.sceneLocalTime)
      );
    }

    this.notifyTimeUpdate();
  }

  public seekSceneLocal(sceneIndex: number, localTime: number) {
    let accumulated = 0;
    for (let i = 0; i < sceneIndex && i < this.lesson.scenes.length; i++) {
      accumulated += getSceneDuration(this.lesson.scenes[i]);
    }
    const targetGlobal = accumulated + Math.max(0, localTime);
    this.seek(targetGlobal);
  }

  public restartScene() {
    const current = this.resolveTime(this.globalTime);
    this.seekSceneLocal(current.sceneIndex, 0);
    this.play();
  }

  public previousScene() {
    const current = this.resolveTime(this.globalTime);
    if (current.sceneLocalTime > 1.5) {
      this.seekSceneLocal(current.sceneIndex, 0);
    } else if (current.sceneIndex > 0) {
      this.seekSceneLocal(current.sceneIndex - 1, 0);
    } else {
      this.seek(0);
    }
  }

  public nextScene() {
    const current = this.resolveTime(this.globalTime);
    if (current.sceneIndex < this.lesson.scenes.length - 1) {
      this.seekSceneLocal(current.sceneIndex + 1, 0);
    } else {
      this.seek(this.totalDuration);
      this.pause();
    }
  }

  private handleAudioClipEnded() {
    const current = this.resolveTime(this.globalTime);
    const scene = this.lesson.scenes[current.sceneIndex];
    if (scene) {
      const scDuration = getSceneDuration(scene);
      // If there is post-audio breathing room remaining in the scene, let RAF clock play it out
      if (current.sceneLocalTime < scDuration - 0.2) {
        return;
      }
    }

    if (this.isAutoPlay) {
      if (current.sceneIndex < this.lesson.scenes.length - 1) {
        this.nextScene();
        if (this.isPlaying) {
          this.syncAudioToCurrentTime(true);
        }
      } else {
        this.seek(this.totalDuration);
        this.pause();
        this.endListeners.forEach((cb) => cb());
      }
    } else {
      this.pause();
    }
  }

  private startMasterClockLoop() {
    const loop = (timestamp: number) => {
      if (!this.isPlaying) return;

      if (this.lastRafTimestamp !== null) {
        const deltaSeconds = (timestamp - this.lastRafTimestamp) / 1000;
        const effectiveDelta = deltaSeconds * this.playbackRate;

        const prevResolution = this.resolveTime(this.globalTime);

        // Keep master clock in tight sync with HTML5 audio playback when active
        if (
          this.audioElement &&
          !this.audioElement.paused &&
          !this.audioElement.ended &&
          this.currentLoadedClipSrc &&
          Number.isFinite(this.audioElement.currentTime) &&
          this.audioElement.currentTime > 0
        ) {
          let accumulatedClipStart = 0;
          for (let i = 0; i < prevResolution.sceneIndex; i++) {
            accumulatedClipStart += getSceneDuration(this.lesson.scenes[i]);
          }
          const currentScene = this.lesson.scenes[prevResolution.sceneIndex];
          for (let c = 0; c < prevResolution.clipIndex; c++) {
            accumulatedClipStart += currentScene.audio[c].duration;
          }
          const expectedGlobal = accumulatedClipStart + this.audioElement.currentTime;
          if (Math.abs(this.globalTime - expectedGlobal) > 0.05) {
            this.globalTime = expectedGlobal;
          } else {
            this.globalTime += effectiveDelta;
          }
        } else {
          this.globalTime += effectiveDelta;
        }

        if (this.globalTime >= this.totalDuration) {
          this.globalTime = this.totalDuration;
          this.isPlaying = false;
          if (this.audioElement) {
            this.audioElement.pause();
          }
          this.notifyTimeUpdate();
          this.endListeners.forEach((cb) => cb());
          return;
        }

        const newResolution = this.resolveTime(this.globalTime);

        // Check if clip/scene changed during playback
        if (newResolution.clipSrc !== this.currentLoadedClipSrc) {
          this.syncAudioToCurrentTime(true);
        }

        // Notify scene change if crossed boundary
        if (newResolution.sceneIndex !== prevResolution.sceneIndex) {
          this.sceneChangeListeners.forEach((cb) =>
            cb(newResolution.sceneIndex, newResolution.sceneLocalTime)
          );
        }
      }

      this.lastRafTimestamp = timestamp;
      this.notifyTimeUpdate();
      this.animationFrameId = requestAnimationFrame(loop);
    };

    this.animationFrameId = requestAnimationFrame(loop);
  }

  private notifyTimeUpdate() {
    const resolved = this.resolveTime(this.globalTime);
    const payload: TimeUpdatePayload = {
      globalTime: this.globalTime,
      totalDuration: this.totalDuration,
      currentSceneIndex: resolved.sceneIndex,
      currentSceneLocalTime: resolved.sceneLocalTime,
      currentClipIndex: resolved.clipIndex,
      currentClipLocalTime: resolved.clipLocalTime,
      activeWord: resolved.activeWord,
      activeEvent: resolved.activeEvent,
      nextEvent: resolved.nextEvent,
      isPlaying: this.isPlaying
    };

    this.timeListeners.forEach((cb) => cb(payload));
  }

  public destroy() {
    this.pause();
    this.timeListeners.clear();
    this.sceneChangeListeners.clear();
    this.endListeners.clear();
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.removeAttribute('src');
      this.audioElement.load();
      this.currentLoadedClipSrc = null;
      this.audioElement = null;
    }
  }
}
