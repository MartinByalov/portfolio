import React from 'react';
import { SceneDefinition, WordAlignment, AnimationEvent } from '../../types/lesson';
import { Terminal, Clock, Activity, Volume2, Type, Zap, ArrowRight, Eye } from 'lucide-react';

interface InspectorProps {
  scene: SceneDefinition;
  globalTime: number;
  sceneLocalTime: number;
  currentClipIndex: number;
  currentClipLocalTime: number;
  activeWord: WordAlignment | null;
  activeEvent: AnimationEvent | null;
  nextEvent: AnimationEvent | null;
}

function formatMillisecondTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
}

export const Inspector: React.FC<InspectorProps> = ({
  scene,
  globalTime,
  sceneLocalTime,
  currentClipIndex,
  currentClipLocalTime,
  activeWord,
  activeEvent,
  nextEvent
}) => {
  const currentAudioClip = scene.audio[currentClipIndex] || scene.audio[0];

  const getPhaseDescription = (t: number): { number: number; name: string } => {
    if (t < 2.0) return { number: 1, name: 'Triangle Construction (Black)' };
    if (t < 3.5) return { number: 2, name: 'Centroid G Mystery (Red)' };
    if (t < 5.5) return { number: 3, name: 'Median from A (Blue)' };
    if (t < 7.5) return { number: 4, name: 'Concurrent Medians (Green)' };
    if (t < 10.5) return { number: 5, name: 'Physical Intuition (Balance)' };
    if (t < 14.0) return { number: 6, name: 'The 2:1 Segment Ratio (Blue)' };
    if (t < 17.0) return { number: 7, name: 'Morphing Geometry' };
    return { number: 8, name: 'Final Frame & Question' };
  };

  const currentPhase = getPhaseDescription(sceneLocalTime);

  return (
    <aside className="w-80 bg-white border-l border-slate-200 flex flex-col shrink-0 select-none overflow-hidden">
      {/* Inspector Header */}
      <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-[#f4f7f6]">
        <div className="flex items-center gap-2 text-[#111111]">
          <Terminal className="w-4 h-4 text-[#f17a3e]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
            Инспектор
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#f17a3e] animate-pulse" />
          <span className="text-[10px] font-mono text-[#111111] font-medium bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200">
            На живо
          </span>
        </div>
      </div>

      {/* Inspector Sections */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs font-mono custom-scrollbar bg-[#f4f7f6]/50">
        {/* Section 1: Active Phase */}
        <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
          <div className="flex items-center justify-between text-slate-500 font-sans text-[11px] font-semibold uppercase">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#f17a3e]" />
              <span>Текуща фаза</span>
            </div>
            <span className="text-[10px] bg-slate-100 text-[#111111] px-1.5 py-0.5 rounded border border-slate-200 font-mono font-medium">
              Фаза {currentPhase.number}/8
            </span>
          </div>
          <div className="text-sm font-bold text-[#111111] font-sans truncate">
            {currentPhase.name}
          </div>
          <div className="text-[11px] text-slate-500 font-sans truncate">
            {scene.title}
          </div>
        </div>

        {/* Section 2: Timing Clocks */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-3 rounded-xl bg-white border border-slate-200">
            <div className="flex items-center gap-1 text-slate-500 text-[10px] font-sans font-semibold uppercase">
              <Clock className="w-3 h-3 text-slate-500" />
              <span>Общо време</span>
            </div>
            <div className="text-sm font-bold text-[#111111] mt-1 tabular-nums font-mono">
              {formatMillisecondTime(globalTime)}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white border border-slate-200">
            <div className="flex items-center gap-1 text-slate-500 text-[10px] font-sans font-semibold uppercase">
              <Clock className="w-3 h-3 text-[#f17a3e]" />
              <span>Сцена</span>
            </div>
            <div className="text-sm font-bold text-[#f17a3e] mt-1 tabular-nums font-mono">
              {formatMillisecondTime(sceneLocalTime)}
            </div>
          </div>
        </div>

        {/* Section 3: Color Key Mapping */}
        <div className="p-3 rounded-lg bg-white border border-zinc-200 space-y-1.5">
          <div className="text-[10px] text-zinc-500 font-sans font-semibold uppercase">
            Color Semantics
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] font-sans">
            <div className="flex items-center gap-1.5 text-zinc-800">
              <span className="w-2.5 h-2.5 rounded-full bg-[#18181b]" />
              <span>Contour & Vertices</span>
            </div>
            <div className="flex items-center gap-1.5 text-blue-700 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]" />
              <span>Median A & 2:1</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a]" />
              <span>Medians B & C</span>
            </div>
            <div className="flex items-center gap-1.5 text-red-600 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-[#dc2626]" />
              <span>Centroid G</span>
            </div>
          </div>
        </div>

        {/* Section 4: Audio Clip Tracking & Asset Path */}
        <div className="p-3 rounded-lg bg-white border border-zinc-200 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-zinc-700 font-sans font-bold uppercase">
            <div className="flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-zinc-600" />
              <span>Audio & Timing Asset</span>
            </div>
            <span className="text-[10px] text-zinc-700 font-mono bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">
              {currentClipIndex + 1}/{scene.audio.length}
            </span>
          </div>
          <div className="text-xs font-semibold text-zinc-900 truncate font-mono">
            {currentAudioClip?.title || `slide-${scene.sceneNumber}.mp3`}
          </div>
          <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
            <span>Clip: {formatMillisecondTime(currentClipLocalTime)}</span>
            <span>Duration: {currentAudioClip?.duration?.toFixed(1) || 0}s</span>
          </div>
          {/* Active Audio & JSON directory indicator */}
          <div className="pt-1.5 border-t border-zinc-100 text-[10px] text-zinc-500 font-sans space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 font-medium">Папка:</span>
              <span className="font-mono bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded text-[9.5px]">
                {scene.id?.startsWith('l2-') ? 'src/audio/lesson-2/' : 'src/audio/lesson-1/'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 font-medium">JSON файл:</span>
              <span className="font-mono text-zinc-700 text-[9.5px]">
                slide-{scene.sceneNumber}.json
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 font-medium">Синхронизирани думи:</span>
              <span className="font-semibold text-emerald-700">
                {currentAudioClip?.words?.length || 0} думи
              </span>
            </div>
          </div>
        </div>

        {/* Section 5: Spoken Word Alignment */}
        <div className="p-3 rounded-lg bg-white border border-zinc-200 space-y-1.5">
          <div className="flex items-center gap-1.5 text-zinc-700 font-sans text-[11px] font-bold uppercase">
            <Type className="w-3.5 h-3.5 text-zinc-600" />
            <span>Spoken Word Alignment</span>
          </div>
          {activeWord ? (
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900 font-sans px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200">
                "{activeWord.word}"
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">
                {activeWord.start.toFixed(2)}s – {activeWord.end.toFixed(2)}s
              </span>
            </div>
          ) : (
            <div className="text-xs text-zinc-400 italic font-sans">
              (Pause / Natural speech cadence)
            </div>
          )}
        </div>

        {/* Section 6: Current Animation Event */}
        <div className="p-3 rounded-lg bg-white border border-zinc-200 space-y-2">
          <div className="flex items-center gap-1.5 text-zinc-700 font-sans text-[11px] font-bold uppercase">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Current Animation Event</span>
          </div>

          {activeEvent ? (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-800 border border-zinc-200">
                  {activeEvent.action}
                </span>
                <ArrowRight className="w-3 h-3 text-zinc-400" />
                <span className="text-zinc-700 font-mono">{activeEvent.target}</span>
              </div>
              {activeEvent.description && (
                <div className="text-[11px] text-zinc-600 font-sans mt-0.5">
                  {activeEvent.description}
                </div>
              )}
              <div className="text-[10px] text-zinc-400 font-mono">
                Trigger: {activeEvent.time.toFixed(2)}s (Duration: {activeEvent.duration || 0.4}s)
              </div>
            </div>
          ) : (
            <div className="text-xs text-zinc-400 italic font-sans">
              (Idle / Continuous movement)
            </div>
          )}
        </div>

        {/* Section 7: Next Event */}
        <div className="p-3 rounded-lg bg-white border border-zinc-200 space-y-1.5">
          <div className="flex items-center gap-1.5 text-zinc-700 font-sans text-[11px] font-bold uppercase">
            <Eye className="w-3.5 h-3.5 text-zinc-500" />
            <span>Next Scheduled Event</span>
          </div>

          {nextEvent ? (
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-700 font-bold font-mono">
                @{nextEvent.time.toFixed(2)}s (+{(nextEvent.time - sceneLocalTime).toFixed(1)}s)
              </div>
              <div className="text-xs text-zinc-700">
                <span className="font-semibold text-zinc-900">{nextEvent.action}</span> → {nextEvent.target}
              </div>
              {nextEvent.description && (
                <div className="text-[11px] text-zinc-500 font-sans truncate">
                  {nextEvent.description}
                </div>
              )}
            </div>
          ) : (
            <div className="text-xs text-zinc-400 italic font-sans">
              All trailer scene events completed
            </div>
          )}
        </div>
      </div>

      {/* Inspector Footer */}
      <div className="p-3 border-t border-zinc-200 text-[11px] text-zinc-500 flex items-center justify-between bg-white">
        <span>Coords / Output Pixels</span>
        <span className="font-mono text-zinc-800 font-medium">1920 × 1080</span>
      </div>
    </aside>
  );
};
