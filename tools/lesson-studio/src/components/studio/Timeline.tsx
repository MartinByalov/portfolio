import React, { useRef, useMemo } from 'react';
import { LessonData } from '../../types/lesson';
import { getSceneDuration } from '../../data/customLessons';
import { Volume2, Gauge } from 'lucide-react';

interface TimelineProps {
  lesson: LessonData;
  globalTime: number;
  totalDuration: number;
  currentSceneIndex: number;
  playbackRate: number;
  onSeek: (targetGlobalTime: number) => void;
  onChangePlaybackRate: (rate: number) => void;
}

function formatTimelineTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const Timeline: React.FC<TimelineProps> = ({
  lesson,
  globalTime,
  totalDuration,
  currentSceneIndex,
  playbackRate,
  onSeek,
  onChangePlaybackRate
}) => {
  const trackContentRef = useRef<HTMLDivElement>(null);

  const sceneIntervals = useMemo(() => {
    let accumulated = 0;
    return lesson.scenes.map((scene, idx) => {
      const duration = getSceneDuration(scene);
      const start = accumulated;
      const end = accumulated + duration;
      accumulated = end;
      return { scene, idx, start, end, duration };
    });
  }, [lesson]);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackContentRef.current || totalDuration <= 0) return;
    const rect = trackContentRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(percentage * totalDuration);
  };

  const playheadPercent = totalDuration > 0 ? (globalTime / totalDuration) * 100 : 0;

  return (
    <div className="bg-white border-t border-slate-200 flex flex-col select-none relative shrink-0">
      {/* Compact Header with Timecode and Speed control on the right */}
      <div className="px-5 py-1.5 bg-[#f4f7f6] border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
        <span className="font-semibold text-[#1d1b31] font-sans">Времева линия</span>
        <div className="flex items-center gap-3">
          <div className="font-mono text-xs font-bold text-slate-700">
            <span className="text-white bg-[#1d1b31] px-2 py-0.5 rounded">{formatTimelineTime(globalTime)}</span>
            <span className="mx-1 text-slate-400">/</span>
            <span>{formatTimelineTime(totalDuration)}</span>
          </div>

          <div
            data-speed-bar
            className="h-8 flex items-center bg-white rounded-lg px-1 gap-0.5 text-xs font-mono border border-slate-200"
          >
            <Gauge className="w-3.5 h-3.5 mx-1.5 text-slate-500" />
            {[0.75, 1.0, 1.25, 1.5].map((rate) => (
              <button
                key={rate}
                onClick={() => onChangePlaybackRate(rate)}
                className={`h-6 px-2 rounded transition-colors flex items-center justify-center cursor-pointer ${
                  playbackRate === rate
                    ? 'bg-[#1d1b31] text-white font-bold'
                    : 'text-slate-600 hover:text-[#1d1b31]'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Full-Width 2-Track Workspace (Scenes + Audio) */}
      <div className="relative h-22 bg-slate-50/60 overflow-hidden cursor-pointer select-none">
        <div
          ref={trackContentRef}
          onClick={handleTimelineClick}
          className="relative h-full w-full"
        >
          <div className="absolute inset-0 grid grid-rows-2 divide-y divide-slate-200/60 pointer-events-none opacity-50">
            <div className="h-full" />
            <div className="h-full" />
          </div>

          {/* TRACK 1: SCENES */}
          <div className="absolute top-1.5 left-0 right-0 h-9 flex items-center px-1">
            {sceneIntervals.map(({ scene, idx, start, duration }) => {
              const leftPct = totalDuration > 0 ? (start / totalDuration) * 100 : 0;
              const widthPct = totalDuration > 0 ? (duration / totalDuration) * 100 : 100;
              const isActive = idx === currentSceneIndex;

              return (
                <div
                  key={scene.id}
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSeek(start);
                  }}
                  className={`absolute h-8 rounded-lg flex items-center justify-between px-2 text-xs font-sans font-bold truncate transition-colors border cursor-pointer ${
                    isActive
                      ? 'bg-[#1d1b31] text-white border-[#1d1b31] shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-[#f17a3e]/60 hover:bg-orange-50/40'
                  }`}
                  title={`Слайд ${scene.sceneNumber}: ${scene.title}`}
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <span className={`font-mono text-[10px] px-1 rounded ${isActive ? 'bg-[#f17a3e] text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {scene.sceneNumber.toString().padStart(2, '0')}
                    </span>
                    <span className="truncate">{scene.title}</span>
                  </div>
                  <span className={`text-[10px] font-mono shrink-0 ml-1.5 ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>
                    {duration.toFixed(1)}s
                  </span>
                </div>
              );
            })}
          </div>

          {/* TRACK 2: AUDIO CLIPS */}
          <div className="absolute top-12 left-0 right-0 h-8 flex items-center px-1">
            {sceneIntervals.map(({ scene, start: scStart }) => {
              let clipAcc = scStart;
              return scene.audio.map((clip) => {
                const clipStart = clipAcc;
                clipAcc += clip.duration;

                const leftPct = totalDuration > 0 ? (clipStart / totalDuration) * 100 : 0;
                const widthPct = totalDuration > 0 ? (clip.duration / totalDuration) * 100 : 100;

                return (
                  <div
                    key={clip.id}
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    className="absolute h-6 rounded bg-white border border-slate-200 flex items-center px-2 text-[10px] font-mono text-slate-700 truncate hover:border-[#f17a3e]/50 transition-colors font-medium"
                    title={`${clip.title} (${clip.duration.toFixed(1)}s)`}
                  >
                    <Volume2 className="w-3 h-3 shrink-0 mr-1 text-[#f17a3e]" />
                    <span className="truncate">{clip.title}</span>
                  </div>
                );
              });
            })}
          </div>

          {/* MASTER PLAYHEAD */}
          <div
            style={{ left: `${playheadPercent}%` }}
            className="absolute top-0 bottom-0 w-[2px] bg-[#f17a3e] pointer-events-none z-30"
          >
            <div className="w-2.5 h-2.5 bg-[#f17a3e] rotate-45 -translate-x-[4px] -translate-y-1 rounded-2xs shadow-xs" />
          </div>
        </div>
      </div>
    </div>
  );
};
