export type ActionType =
  | 'reveal'
  | 'hide'
  | 'fadeIn'
  | 'fadeOut'
  | 'draw'
  | 'erase'
  | 'move'
  | 'rotate'
  | 'tilt'
  | 'highlight'
  | 'unhighlight'
  | 'transform'
  | 'setText'
  | 'focus'
  | 'clear'
  | 'transition';

export type TransitionType = 'continuity' | 'crossfade' | 'chapter' | 'cut';

export interface AnimationEvent {
  id: string;
  time: number; // scene-relative time in seconds
  action: ActionType;
  target: string; // semantic target ID e.g. 'triangle', 'median-a', 'support', 'centroid-g'
  value?: any; // target values or transforms (e.g. { x, y }, text, color, angle)
  duration?: number; // duration in seconds for smooth interpolation (0 for instant)
  easing?: 'linear' | 'easeOut' | 'easeInOut' | 'spring';
  description?: string; // readable description for debugging & inspector
}

export interface WordAlignment {
  word: string;
  start: number; // scene-relative time in seconds
  end: number;
  audioClipId?: string;
}

export interface AudioClip {
  id: string;
  title: string;
  src?: string; // optional remote/local mp3 URL
  duration: number; // duration in seconds
  spokenText: string; // transcript for Web Audio / speech / alignment
  words?: WordAlignment[];
}

export type CustomSlideElementKey = 'heading' | 'subheading' | 'body' | 'media';

export interface CustomSlideContent {
  heading: string;
  subheading?: string;
  body?: string;
  theme: 'light' | 'dark' | 'blue';
  accentColor: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  elementOffsets?: Partial<Record<CustomSlideElementKey, { x: number; y: number }>>;
}

export interface SceneDefinition {
  id: string;
  sceneNumber: number;
  title: string;
  subtitle?: string;
  endHoldDuration?: number; // Silent, static breathing room after the narration.
  audio: AudioClip[]; // One or more audio files per scene!
  transitionIn: TransitionType;
  transitionOut: TransitionType;
  initialState: Record<string, any>;
  events: AnimationEvent[];
  // Metadata for custom visual themes or chapter cards
  isChapterCard?: boolean;
  chapterNumber?: string;
  topicBadge?: string;
  customContent?: CustomSlideContent;
}

export interface LessonData {
  id: string;
  title: string;
  subject: string;
  totalDuration: number; // computed or explicit
  scenes: SceneDefinition[];
  isCustom?: boolean;
  createdAt?: string;
  accentColor?: string;
}

export interface PlaybackState {
  isPlaying: boolean;
  isAutoPlay: boolean;
  playbackRate: number;
  globalTime: number; // master lesson time (seconds)
  totalDuration: number;
  currentSceneIndex: number;
  currentSceneLocalTime: number;
  currentClipIndex: number;
  currentClipLocalTime: number;
  activeWord: WordAlignment | null;
  activeEvent: AnimationEvent | null;
  nextEvent: AnimationEvent | null;
  mode: 'studio' | 'presentation';
  isFullscreen: boolean;
  isMuted: boolean;
  volume: number;
}
