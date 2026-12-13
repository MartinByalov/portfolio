/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  getSceneDuration,
  loadCustomLessons,
  saveCustomLessons,
  createNewCustomLesson,
  createBlankCustomScene,
  duplicateLessonAsCustom
} from './data/customLessons';

const EMPTY_LESSON: LessonData = {
  id: '',
  title: '',
  subject: '',
  totalDuration: 0,
  scenes: [],
  isCustom: true
};
import { AudioEngine, TimeUpdatePayload } from './audio/AudioEngine';
import { Header } from './components/studio/Header';
import { SceneNavigator } from './components/studio/SceneNavigator';
import { LessonStage } from './components/stage/LessonStage';
import { Inspector } from './components/studio/Inspector';
import { CustomSlideEditor } from './components/studio/CustomSlideEditor';
import { ProjectsHome } from './components/studio/ProjectsHome';
import { CreateVideoModal } from './components/studio/CreateVideoModal';
import { Timeline } from './components/studio/Timeline';
import { PlayerControls } from './components/player/PlayerControls';
import { PresentationView } from './components/player/PresentationView';
import { RecordingModal } from './components/studio/RecordingModal';
import { LessonData, SceneDefinition, WordAlignment, AnimationEvent } from './types/lesson';

function parseRoute(): { view: 'home' | 'studio'; lessonId?: string } {
  if (typeof window === 'undefined') return { view: 'home' };
  const hash = window.location.hash.replace(/^#/, '');
  const hashMatch = hash.match(/^\/?workspace(?:\/([^/]+))?\/?$/);
  if (hashMatch) {
    return {
      view: 'studio',
      lessonId: hashMatch[1] ? decodeURIComponent(hashMatch[1]) : undefined
    };
  }
  const pathMatch = window.location.pathname.match(/^\/workspace(?:\/([^/]+))?\/?$/);
  if (pathMatch) {
    return {
      view: 'studio',
      lessonId: pathMatch[1] ? decodeURIComponent(pathMatch[1]) : undefined
    };
  }
  return { view: 'home' };
}

function resolvePlatformMode(): string {
  try {
    const q = new URLSearchParams(window.location.search).get('mode');
    if (q === 'portfolio' || q === 'learning') {
      sessionStorage.setItem('platform-mode', q);
      return q;
    }
    const stored = sessionStorage.getItem('platform-mode');
    if (stored === 'portfolio' || stored === 'learning') return stored;
  } catch {}
  return 'learning';
}

export default function App() {
  const [isPortfolioAuthorized] = useState<boolean>(() => {
    try {
      return import.meta.env.DEV || (typeof window !== 'undefined' && sessionStorage.getItem('portfolio-unlocked') === '1');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isPortfolioAuthorized && typeof window !== 'undefined') {
      window.location.replace('../../index.html#/about');
    }
  }, [isPortfolioAuthorized]);

  const [customLessons, setCustomLessons] = useState<LessonData[]>(() => loadCustomLessons());
  const [hiddenLessonIds, setHiddenLessonIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('lesson-studio:hidden-lessons');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [titleOverrides, setTitleOverrides] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('lesson-studio:title-overrides');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [sceneOrderOverrides, setSceneOrderOverrides] = useState<Record<string, string[]>>(() => {
    try {
      const raw = localStorage.getItem('lesson-studio:scene-order');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const initialRoute = useMemo(() => parseRoute(), []);
  const [currentLessonId, setCurrentLessonId] = useState<string>(
    initialRoute.lessonId || ''
  );
  const [activeView, setActiveView] = useState<'home' | 'studio'>(initialRoute.view);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const allLessons = useMemo(
    () =>
      [...customLessons]
        .filter((l) => !hiddenLessonIds.includes(l.id))
        .map((l) => {
          const order = sceneOrderOverrides[l.id];
          let scenes = l.scenes;
          if (!l.isCustom && Array.isArray(order) && order.length > 0) {
            const byId = new Map(l.scenes.map((sc) => [sc.id, sc]));
            const ordered = order.map((id) => byId.get(id)).filter((x): x is SceneDefinition => Boolean(x));
            const remaining = l.scenes.filter((sc) => !order.includes(sc.id));
            scenes = [...ordered, ...remaining];
          }
          return {
            ...l,
            title: titleOverrides[l.id] || l.title,
            scenes
          };
        }),
    [customLessons, hiddenLessonIds, titleOverrides, sceneOrderOverrides]
  );

  const lesson = useMemo(() => {
    return allLessons.find((l) => l.id === currentLessonId) || allLessons[0] || EMPTY_LESSON;
  }, [allLessons, currentLessonId]);

  useEffect(() => {
    saveCustomLessons(customLessons);
  }, [customLessons]);

  useEffect(() => {
    try {
      localStorage.setItem('lesson-studio:title-overrides', JSON.stringify(titleOverrides));
    } catch {}
  }, [titleOverrides]);

  useEffect(() => {
    try {
      localStorage.setItem('lesson-studio:scene-order', JSON.stringify(sceneOrderOverrides));
    } catch {}
  }, [sceneOrderOverrides]);

  useEffect(() => {
    try {
      localStorage.setItem('lesson-studio:hidden-lessons', JSON.stringify(hiddenLessonIds));
    } catch {}
  }, [hiddenLessonIds]);

  // Browser Back / Forward URL sync (#/ <-> #/workspace/:lessonId)
  useEffect(() => {
    const handleRouteSync = () => {
      const next = parseRoute();
      if (next.view === 'studio') {
        if (next.lessonId) setCurrentLessonId(next.lessonId);
        setActiveView('studio');
      } else {
        setActiveView('home');
        setIsPlaying(false);
        setMode('studio');
      }
    };
    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);
    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, []);

  const audioEngine = useMemo(() => new AudioEngine(lesson), [lesson.id]);

  useEffect(() => {
    audioEngine.setLesson(lesson);
  }, [audioEngine, lesson]);

  // Playback & Timing state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [volume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [globalTime, setGlobalTime] = useState(0);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [sceneLocalTime, setSceneLocalTime] = useState(0);
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const [currentClipLocalTime, setCurrentClipLocalTime] = useState(0);
  const [activeWord, setActiveWord] = useState<WordAlignment | null>(null);
  const [activeEvent, setActiveEvent] = useState<AnimationEvent | null>(null);
  const [nextEvent, setNextEvent] = useState<AnimationEvent | null>(null);

  // App mode & Export
  const [mode, setMode] = useState<'studio' | 'presentation'>('studio');
  const [isRecordingModalOpen, setIsRecordingModalOpen] = useState(false);
  const [isCoordMode, setIsCoordMode] = useState(false);

  // Subscribe to Audio Engine Master Clock
  useEffect(() => {
    const unsubTime = audioEngine.onTimeUpdate((payload: TimeUpdatePayload) => {
      setGlobalTime(payload.globalTime);
      setCurrentSceneIndex(payload.currentSceneIndex);
      setSceneLocalTime(payload.currentSceneLocalTime);
      setCurrentClipIndex(payload.currentClipIndex);
      setCurrentClipLocalTime(payload.currentClipLocalTime);
      setActiveWord(payload.activeWord);
      setActiveEvent(payload.activeEvent);
      setNextEvent(payload.nextEvent);
      setIsPlaying(payload.isPlaying);
    });

    const unsubScene = audioEngine.onSceneChange((sceneIdx, localT) => {
      setCurrentSceneIndex(sceneIdx);
      setSceneLocalTime(localT);
    });

    return () => {
      unsubTime();
      unsubScene();
      audioEngine.destroy();
    };
  }, [audioEngine]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeView !== 'studio') return;
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          audioEngine.togglePlay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          audioEngine.nextScene();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          audioEngine.previousScene();
          break;
        case 'Home':
          e.preventDefault();
          audioEngine.seek(0);
          break;
        case 'KeyR':
          e.preventDefault();
          audioEngine.restartScene();
          break;
        case 'KeyF':
          e.preventDefault();
          setMode((prev) => (prev === 'studio' ? 'presentation' : 'studio'));
          break;
        case 'Escape':
          e.preventDefault();
          if (mode === 'presentation') {
            setMode('studio');
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [audioEngine, mode, activeView]);

  const safeSceneIndex = Math.min(currentSceneIndex, Math.max(0, lesson.scenes.length - 1));
  const currentScene = lesson.scenes[safeSceneIndex] || lesson.scenes[0];
  const totalDuration = audioEngine.getTotalDuration();

  // Handlers
  const handleTogglePlay = () => audioEngine.togglePlay();
  const handlePreviousScene = () => audioEngine.previousScene();
  const handleNextScene = () => audioEngine.nextScene();
  const handleRestartScene = () => audioEngine.restartScene();
  const handleSeek = (time: number) => audioEngine.seek(time);
  const handleSelectScene = (idx: number) => audioEngine.seekSceneLocal(idx, 0);

  const handleToggleAutoPlay = () => {
    const nextAuto = !isAutoPlay;
    setIsAutoPlay(nextAuto);
    audioEngine.setAutoPlay(nextAuto);
  };

  const handleChangePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    audioEngine.setPlaybackRate(rate);
  };

  const handleToggleMute = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleOpenLesson = (id: string) => {
    audioEngine.pause();
    setCurrentLessonId(id);
    setGlobalTime(0);
    setCurrentSceneIndex(0);
    setSceneLocalTime(0);
    setIsPlaying(false);
    setMode('studio');
    setActiveView('studio');
    const targetHash = `#/workspace/${encodeURIComponent(id)}`;
    if (typeof window !== 'undefined' && window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  };

  const handleBackToHome = () => {
    audioEngine.pause();
    setIsPlaying(false);
    setMode('studio');
    setActiveView('home');
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.pushState({ view: 'home' }, '', `${window.location.pathname}${window.location.search}`);
    }
  };

  const handleCreateVideo = (opts: {
    title: string;
    subject: string;
    template: 'blank' | 'three-slides';
    accentColor: string;
  }) => {
    const created = createNewCustomLesson(opts);
    setCustomLessons((prev) => [created, ...prev]);
    setIsCreateModalOpen(false);
    handleOpenLesson(created.id);
  };

  const handleDuplicateLesson = (source: LessonData) => {
    const copy = duplicateLessonAsCustom(source);
    setCustomLessons((prev) => [copy, ...prev]);
    handleOpenLesson(copy.id);
  };

  const handleRenameLesson = (lessonId: string, nextTitle: string) => {
    const clean = nextTitle.trim();
    if (!clean) return;
    setCustomLessons((prev) => prev.map((l) => (l.id === lessonId ? { ...l, title: clean } : l)));
    setTitleOverrides((prev) => ({ ...prev, [lessonId]: clean }));
  };

  const handleDeleteLesson = (lessonId: string) => {
    setCustomLessons((prev) => prev.filter((l) => l.id !== lessonId));
    setHiddenLessonIds((prev) => (prev.includes(lessonId) ? prev : [...prev, lessonId]));
    if (currentLessonId === lessonId) {
      const next = allLessons.find((l) => l.id !== lessonId);
      if (next) setCurrentLessonId(next.id);
    }
  };

  const updateCurrentCustomLesson = (updater: (l: LessonData) => LessonData) => {
    setCustomLessons((prev) =>
      prev.map((l) => {
        if (l.id !== lesson.id) return l;
        const next = updater(l);
        const nextTotal = next.scenes.reduce((acc, sc) => acc + getSceneDuration(sc), 0);
        return { ...next, totalDuration: nextTotal };
      })
    );
  };

  const handleUpdateCustomScene = (updatedScene: SceneDefinition) => {
    updateCurrentCustomLesson((l) => ({
      ...l,
      scenes: l.scenes.map((sc, idx) => (idx === safeSceneIndex ? updatedScene : sc))
    }));
  };

  const handleAddCustomScene = () => {
    updateCurrentCustomLesson((l) => {
      const nextNum = l.scenes.length + 1;
      const newScene = createBlankCustomScene(nextNum, l.accentColor || '#f17a3e');
      return { ...l, scenes: [...l.scenes, newScene] };
    });
    setCurrentSceneIndex(lesson.scenes.length);
  };

  const handleDeleteCustomScene = (sceneIdx: number) => {
    if (lesson.scenes.length <= 1) return;
    updateCurrentCustomLesson((l) => {
      const filtered = l.scenes
        .filter((_, idx) => idx !== sceneIdx)
        .map((sc, idx) => ({ ...sc, sceneNumber: idx + 1 }));
      return { ...l, scenes: filtered };
    });
    setCurrentSceneIndex(Math.max(0, sceneIdx - 1));
  };

  const handleReorderScenes = (fromIndex: number, toIndex: number) => {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= lesson.scenes.length ||
      toIndex >= lesson.scenes.length
    ) {
      return;
    }
    audioEngine.pause();
    const reorderedIds = lesson.scenes.map((sc) => sc.id);
    const [movedId] = reorderedIds.splice(fromIndex, 1);
    reorderedIds.splice(toIndex, 0, movedId);

    if (lesson.isCustom) {
      updateCurrentCustomLesson((l) => {
        const next = [...l.scenes];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return {
          ...l,
          scenes: next.map((sc, idx) => ({ ...sc, sceneNumber: idx + 1 }))
        };
      });
    } else {
      setSceneOrderOverrides((prev) => ({ ...prev, [lesson.id]: reorderedIds }));
    }

    let nextActive = safeSceneIndex;
    if (safeSceneIndex === fromIndex) {
      nextActive = toIndex;
    } else if (fromIndex < safeSceneIndex && toIndex >= safeSceneIndex) {
      nextActive = safeSceneIndex - 1;
    } else if (fromIndex > safeSceneIndex && toIndex <= safeSceneIndex) {
      nextActive = safeSceneIndex + 1;
    }
    setCurrentSceneIndex(nextActive);
    setSceneLocalTime(0);
  };

  if (!isPortfolioAuthorized) return null;

  return (
    <>
      {activeView === 'home' || !currentScene ? (
        <ProjectsHome
          lessons={allLessons}
          onOpenLesson={handleOpenLesson}
          onCreateNew={() => setIsCreateModalOpen(true)}
          onDuplicateLesson={handleDuplicateLesson}
          onDeleteLesson={handleDeleteLesson}
        />
      ) : (
        <div className="w-screen h-screen flex flex-col bg-[#f4f7f6] text-[#111111] overflow-hidden font-sans">
          {mode === 'presentation' ? (
            <PresentationView
              lesson={lesson}
              currentScene={currentScene}
              currentSceneIndex={safeSceneIndex}
              globalTime={globalTime}
              totalDuration={totalDuration}
              sceneLocalTime={sceneLocalTime}
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              onPreviousScene={handlePreviousScene}
              onNextScene={handleNextScene}
              onRestartScene={handleRestartScene}
              onSeek={handleSeek}
              onExitPresentation={() => setMode('studio')}
            />
          ) : (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              <Header
                lessonTitle={lesson.title}
                onBackToHome={handleBackToHome}
                onRenameLesson={(nextTitle) => handleRenameLesson(lesson.id, nextTitle)}
                onEnterPresentation={() => setMode('presentation')}
                onRecordVideo={() => setIsRecordingModalOpen(true)}
              />

              <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                <div className="flex-1 flex min-h-0 overflow-hidden">
                  <SceneNavigator
                    lesson={lesson}
                    currentSceneIndex={safeSceneIndex}
                    onSelectScene={handleSelectScene}
                    onAddScene={lesson.isCustom ? handleAddCustomScene : undefined}
                    onDeleteScene={lesson.isCustom ? handleDeleteCustomScene : undefined}
                    onReorderScenes={handleReorderScenes}
                  />

                  <main className="flex-1 bg-[#edf2f7]/80 p-3 lg:p-5 flex items-center justify-center min-w-0 min-h-0 overflow-hidden">
                    <div className="w-full max-w-6xl h-full flex items-center justify-center">
                      <LessonStage
                        scene={currentScene}
                        sceneLocalTime={sceneLocalTime}
                        isCoordMode={isCoordMode}
                        onUpdateScene={lesson.isCustom ? handleUpdateCustomScene : undefined}
                      />
                    </div>
                  </main>

                  {lesson.isCustom ? (
                    <CustomSlideEditor
                      scene={currentScene}
                      onUpdateScene={handleUpdateCustomScene}
                    />
                  ) : (
                    <Inspector
                      scene={currentScene}
                      globalTime={globalTime}
                      sceneLocalTime={sceneLocalTime}
                      currentClipIndex={currentClipIndex}
                      currentClipLocalTime={currentClipLocalTime}
                      activeWord={activeWord}
                      activeEvent={activeEvent}
                      nextEvent={nextEvent}
                    />
                  )}
                </div>

                <Timeline
                  lesson={lesson}
                  globalTime={globalTime}
                  totalDuration={totalDuration}
                  currentSceneIndex={safeSceneIndex}
                  playbackRate={playbackRate}
                  onSeek={handleSeek}
                  onChangePlaybackRate={handleChangePlaybackRate}
                />

                <PlayerControls
                  lesson={lesson}
                  isPlaying={isPlaying}
                  globalTime={globalTime}
                  totalDuration={totalDuration}
                  isAutoPlay={isAutoPlay}
                  isCoordMode={isCoordMode}
                  volume={volume}
                  isMuted={isMuted}
                  onTogglePlay={handleTogglePlay}
                  onPreviousScene={handlePreviousScene}
                  onNextScene={handleNextScene}
                  onRestartScene={handleRestartScene}
                  onSeek={handleSeek}
                  onToggleAutoPlay={handleToggleAutoPlay}
                  onToggleCoordMode={() => setIsCoordMode((prev) => !prev)}
                  onToggleMute={handleToggleMute}
                />
              </div>
            </div>
          )}

          <RecordingModal
            lesson={lesson}
            engine={audioEngine}
            isOpen={isRecordingModalOpen}
            onClose={() => setIsRecordingModalOpen(false)}
            currentSceneIndex={safeSceneIndex}
          />
        </div>
      )}

      <CreateVideoModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateVideo}
      />
    </>
  );
}
