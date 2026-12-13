import React from 'react';
import { LessonData } from '../../types/lesson';
import { getSceneDuration } from '../../data/customLessons';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  ListVideo,
  Crosshair
} from 'lucide-react';

interface PlayerControlsProps {
  lesson: LessonData;
  isPlaying: boolean;
  globalTime: number;
  totalDuration: number;
  isAutoPlay: boolean;
  isCoordMode?: boolean;
  volume: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onPreviousScene: () => void;
  onNextScene: () => void;
  onRestartScene: () => void;
  onSeek: (targetGlobalTime: number) => void;
  onToggleAutoPlay: () => void;
  onToggleCoordMode?: () => void;
  onToggleMute: () => void;
}

function formatPlayerTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  lesson,
  isPlaying,
  globalTime,
  totalDuration,
  isAutoPlay,
  isCoordMode = false,
  volume,
  isMuted,
  onTogglePlay,
  onPreviousScene,
  onNextScene,
  onRestartScene,
  onSeek,
  onToggleAutoPlay,
  onToggleCoordMode,
  onToggleMute
}) => {
  const sceneDividers = React.useMemo(() => {
    let accumulated = 0;
    const markers: { percent: number; title: string; sceneNumber: number }[] = [];
    lesson.scenes.forEach((scene, i) => {
      if (i > 0) {
        markers.push({
          percent: (accumulated / totalDuration) * 100,
          title: scene.title,
          sceneNumber: scene.sceneNumber
        });
      }
      accumulated += getSceneDuration(scene);
    });
    return markers;
  }, [lesson, totalDuration]);

  const progressPercent = totalDuration > 0 ? (globalTime / totalDuration) * 100 : 0;

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(pct * totalDuration);
  };

  return (
    <div className="bg-white border-t border-slate-200 px-6 py-3 flex flex-col gap-2 select-none shrink-0">
      {/* Top Row: Global Lesson Progress Bar */}
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs font-mono font-bold text-[#111111] w-12 text-right tabular-nums">
          {formatPlayerTime(globalTime)}
        </span>

        {/* Minimalist Seek Bar */}
        <div
          onClick={handleProgressBarClick}
          className="relative flex-1 h-2.5 bg-slate-100 rounded-full cursor-pointer group flex items-center overflow-visible border border-slate-200"
        >
          {sceneDividers.map((marker, idx) => (
            <div
              key={idx}
              style={{ left: `${marker.percent}%` }}
              className="absolute top-0 bottom-0 w-[2px] bg-slate-300 z-10 pointer-events-none"
              title={`Слайд ${marker.sceneNumber}: ${marker.title}`}
            />
          ))}

          <div
            style={{ width: `${progressPercent}%` }}
            className="h-1.5 rounded-full bg-[#f17a3e] relative z-20 transition-all duration-75"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white shadow border-2 border-[#111111] group-hover:scale-125 transition-transform" />
          </div>
        </div>

        <span className="text-xs font-mono font-medium text-slate-400 w-12 text-left tabular-nums">
          {formatPlayerTime(totalDuration)}
        </span>
      </div>

      {/* Centered Transport Controls */}
      <div className="flex items-center justify-center gap-1.5">
        {/* Restart & Auto (left of Previous) */}
        <button
          onClick={onRestartScene}
          className="w-9 h-9 rounded-lg text-slate-600 hover:text-[#111111] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors flex items-center justify-center cursor-pointer"
          title="Рестартирай слайда (R)"
          aria-label="Рестартирай слайда"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#f17a3e]" />
        </button>

        <button
          onClick={onToggleAutoPlay}
          className={`w-9 h-9 rounded-lg transition-colors flex items-center justify-center cursor-pointer border ${
            isAutoPlay
              ? 'bg-[#111111] text-[#f17a3e] border-[#111111]'
              : 'bg-slate-100 text-slate-500 border-slate-200 hover:text-[#111111]'
          }`}
          title={isAutoPlay ? 'Автоматично преминаване: Вкл.' : 'Автоматично преминаване: Изкл.'}
          aria-label="Автоматично преминаване"
          aria-pressed={isAutoPlay}
        >
          <ListVideo className="w-3.5 h-3.5" />
        </button>

        {/* Previous (borderless) */}
        <button
          onClick={onPreviousScene}
          className="w-9 h-9 rounded-lg text-slate-600 hover:text-[#111111] hover:bg-slate-100 transition-colors flex items-center justify-center cursor-pointer"
          title="Предишен слайд (лява стрелка)"
          aria-label="Предишен слайд"
        >
          <SkipBack className="w-4 h-4" />
        </button>

        {/* Centered larger borderless orange Play / Pause */}
        <button
          onClick={onTogglePlay}
          className="w-12 h-11 mx-0.5 rounded-xl bg-[#f17a3e] hover:bg-[#e06a2e] text-white border-0 flex items-center justify-center shadow-sm transition-all active:scale-95 cursor-pointer"
          title={isPlaying ? 'Пауза (Space)' : 'Пусни (Space)'}
          aria-label={isPlaying ? 'Пауза' : 'Пусни'}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-white text-white" />
          ) : (
            <Play className="w-5 h-5 fill-white text-white ml-0.5" />
          )}
        </button>

        {/* Next (borderless) */}
        <button
          onClick={onNextScene}
          className="w-9 h-9 rounded-lg text-slate-600 hover:text-[#111111] hover:bg-slate-100 transition-colors flex items-center justify-center cursor-pointer"
          title="Следващ слайд (дясна стрелка)"
          aria-label="Следващ слайд"
        >
          <SkipForward className="w-4 h-4" />
        </button>

        {/* Mute & Coordinates (right of Next) */}
        <button
          onClick={onToggleMute}
          className="w-9 h-9 rounded-lg text-slate-600 hover:text-[#111111] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors flex items-center justify-center cursor-pointer"
          title={isMuted ? 'Включи звука' : 'Заглуши звука'}
          aria-label={isMuted ? 'Включи звука' : 'Заглуши звука'}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-500" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={onToggleCoordMode}
          className={`w-9 h-9 rounded-lg transition-all flex items-center justify-center cursor-pointer border ${
            isCoordMode
              ? 'bg-[#f17a3e] text-white border-[#e06a2e] shadow-sm ring-2 ring-[#f17a3e]/30'
              : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-[#111111] hover:bg-slate-200/80'
          }`}
          title="Режим координати (X, Y) — показване на точните координати (1600×900) при движение с мишката над слайда"
          aria-label="Режим координати"
          aria-pressed={isCoordMode}
        >
          <Crosshair className={`w-3.5 h-3.5 ${isCoordMode ? 'text-white' : 'text-[#f17a3e]'}`} />
        </button>
      </div>
    </div>
  );
};
