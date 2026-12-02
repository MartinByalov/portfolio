import { LessonData, SceneDefinition } from '../types/lesson';

const STORAGE_KEY = 'lesson-studio:custom-lessons:v1';

export function getSceneDuration(scene: SceneDefinition): number {
  return scene.audio.reduce((acc, clip) => acc + clip.duration, 0) + (scene.endHoldDuration ?? 0);
}

export function calculateLessonTotalDuration(scenes: SceneDefinition[]): number {
  return scenes.reduce((acc, scene) => acc + getSceneDuration(scene), 0);
}

export function createBlankCustomScene(
  sceneNumber: number,
  accentColor = '#2563eb',
  overrides?: { heading?: string; subheading?: string; body?: string; duration?: number }
): SceneDefinition {
  const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const duration = overrides?.duration ?? 5;
  const heading = overrides?.heading || `Slide ${sceneNumber}`;
  return {
    id: `custom-scene-${uid}`,
    sceneNumber,
    title: heading,
    subtitle: overrides?.subheading || '',
    audio: [
      {
        id: `custom-audio-${uid}`,
        title: `Slide ${sceneNumber}`,
        duration,
        spokenText: ''
      }
    ],
    transitionIn: 'crossfade',
    transitionOut: 'cut',
    initialState: {},
    events: [],
    customContent: {
      heading,
      subheading: overrides?.subheading || 'Short description or key idea',
      body: overrides?.body || '• Point 1: Edit content from the right panel\n• Point 2: Upload an image or MP4 clip',
      theme: 'light',
      accentColor
    }
  };
}

export function createNewCustomLesson(opts: {
  title: string;
  subject: string;
  template: 'blank' | 'three-slides';
  accentColor: string;
}): LessonData {
  const cleanTitle = opts.title.trim() || 'New Video';
  const cleanSubject = opts.subject.trim() || 'Information Technology';
  const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  const scenes: SceneDefinition[] =
    opts.template === 'three-slides'
      ? [
          createBlankCustomScene(1, opts.accentColor, {
            heading: cleanTitle,
            subheading: cleanSubject,
            body: 'Introduction to the topic and main learning goal.',
            duration: 5
          }),
          createBlankCustomScene(2, opts.accentColor, {
            heading: 'Key Concept',
            subheading: 'Core steps and examples',
            body: '• Step 1 of the process\n• Step 2 with demonstration\n• Key rule to remember',
            duration: 6
          }),
          createBlankCustomScene(3, opts.accentColor, {
            heading: 'Summary',
            subheading: 'What we learned today',
            body: '• Key takeaway\n• Practical application',
            duration: 5
          })
        ]
      : [
          createBlankCustomScene(1, opts.accentColor, {
            heading: cleanTitle,
            subheading: cleanSubject,
            body: 'Edit heading, text, and media from the right panel.',
            duration: 5
          })
        ];

  const totalDuration = scenes.reduce((acc, sc) => acc + getSceneDuration(sc), 0);

  return {
    id: `custom-lesson-${uid}`,
    title: cleanTitle,
    subject: cleanSubject,
    totalDuration,
    scenes,
    isCustom: true,
    createdAt: new Date().toISOString(),
    accentColor: opts.accentColor
  };
}

export function duplicateLessonAsCustom(source: LessonData): LessonData {
  const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const accentColor = source.accentColor || '#2563eb';
  const clonedScenes: SceneDefinition[] = source.scenes.map((sc, idx) => ({
    ...sc,
    id: `custom-scene-${uid}-${idx + 1}`,
    sceneNumber: idx + 1,
    audio: sc.audio.map((clip, cIdx) => ({
      ...clip,
      id: `custom-audio-${uid}-${idx + 1}-${cIdx + 1}`
    })),
    customContent: sc.customContent
      ? { ...sc.customContent }
      : {
          heading: sc.title,
          subheading: sc.subtitle || source.subject,
          body: sc.audio.map((a) => a.spokenText).filter(Boolean).join('\n\n') || 'Slide content',
          theme: 'light',
          accentColor
        }
  }));

  const totalDuration = clonedScenes.reduce((acc, sc) => acc + getSceneDuration(sc), 0);

  return {
    id: `custom-lesson-${uid}`,
    title: `${source.title} (Copy)`,
    subject: source.subject,
    totalDuration,
    scenes: clonedScenes,
    isCustom: true,
    createdAt: new Date().toISOString(),
    accentColor
  };
}

export function loadCustomLessons(): LessonData[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.id === 'string' && Array.isArray(item.scenes));
  } catch {
    return [];
  }
}

export function saveCustomLessons(lessons: LessonData[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
  } catch (err) {
    console.warn('Could not persist custom lessons to localStorage:', err);
  }
}
