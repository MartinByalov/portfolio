import React, { useState } from 'react';
import { LessonData } from '../../types/lesson';
import { getSceneDuration } from '../../data/customLessons';
import { Layers, Music, ChevronRight, Plus, Trash2, GripVertical } from 'lucide-react';

interface SceneNavigatorProps {
  lesson: LessonData;
  currentSceneIndex: number;
  onSelectScene: (sceneIndex: number) => void;
  onAddScene?: () => void;
  onDeleteScene?: (sceneIndex: number) => void;
  onReorderScenes?: (fromIndex: number, toIndex: number) => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const SceneNavigator: React.FC<SceneNavigatorProps> = ({
  lesson,
  currentSceneIndex,
  onSelectScene,
  onAddScene,
  onDeleteScene,
  onReorderScenes
}) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 select-none">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-[#f4f7f6]">
        <div className="flex items-center gap-2 text-[#111111]">
          <Layers className="w-4 h-4 text-[#f17a3e]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
            Слайдове ({lesson.scenes.length})
          </span>
        </div>
        {lesson.isCustom && onAddScene && (
          <button
            type="button"
            onClick={onAddScene}
            className="w-7 h-7 rounded-md bg-[#f17a3e] hover:bg-[#e06a2e] text-white flex items-center justify-center cursor-pointer transition-colors"
            title="Добави нов слайд"
            aria-label="Добави нов слайд"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Scene list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {lesson.scenes.map((scene, idx) => {
          const isActive = idx === currentSceneIndex;
          const isDragged = draggedIndex === idx;
          const isDropTarget = dragOverIndex === idx && draggedIndex !== null && draggedIndex !== idx;
          const duration = getSceneDuration(scene);
          const audioCount = scene.audio.length;

          return (
            <div
              key={scene.id}
              draggable={Boolean(onReorderScenes)}
              onDragStart={(e) => {
                if (!onReorderScenes) return;
                setDraggedIndex(idx);
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', String(idx));
              }}
              onDragOver={(e) => {
                if (!onReorderScenes || draggedIndex === null) return;
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                if (dragOverIndex !== idx) setDragOverIndex(idx);
              }}
              onDrop={(e) => {
                if (!onReorderScenes) return;
                e.preventDefault();
                const from = draggedIndex ?? Number(e.dataTransfer.getData('text/plain'));
                if (Number.isInteger(from) && from !== idx) {
                  onReorderScenes(from, idx);
                }
                setDraggedIndex(null);
                setDragOverIndex(null);
              }}
              onDragEnd={() => {
                setDraggedIndex(null);
                setDragOverIndex(null);
              }}
              onClick={() => onSelectScene(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectScene(idx);
                }
              }}
              className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-2 group ${
                onReorderScenes ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
              } ${
                isDragged ? 'opacity-45' : ''
              } ${
                isDropTarget ? 'ring-2 ring-[#f17a3e] bg-orange-50' : ''
              } ${
                isActive
                  ? 'bg-orange-50/75 border border-[#f17a3e]/60 text-[#111111] shadow-2xs font-semibold'
                  : 'hover:bg-slate-50 border border-transparent text-slate-600 hover:text-[#111111]'
              }`}
            >
              {onReorderScenes && (
                <GripVertical className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-500 shrink-0 mt-1" />
              )}
              {/* Scene Number */}
              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[11px] font-bold shrink-0 mt-0.5 ${
                  isActive
                    ? 'bg-[#f17a3e] text-white'
                    : 'bg-slate-100 text-slate-500 group-hover:bg-[#111111] group-hover:text-white'
                }`}
              >
                {(idx + 1).toString().padStart(2, '0')}
              </div>

              {/* Title & Metadata */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4
                    className={`text-xs truncate ${
                      isActive ? 'text-[#111111] font-bold' : 'text-slate-700 group-hover:text-[#111111]'
                    }`}
                  >
                    {scene.title}
                  </h4>
                  {lesson.isCustom && onDeleteScene && lesson.scenes.length > 1 ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteScene(idx);
                      }}
                      className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Изтрий слайда"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  ) : (
                    <ChevronRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                        isActive ? 'text-[#f17a3e] translate-x-0.5' : 'text-slate-400 opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  )}
                </div>

                {scene.subtitle && (
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {scene.subtitle}
                  </p>
                )}

                {/* Badges: Duration & Audio files count */}
                <div className="flex items-center gap-2 mt-1.5 text-[10px] font-mono text-slate-500">
                  <span className="font-semibold text-[#111111]">{formatTime(duration)}</span>
                  {!lesson.isCustom && (
                    <>
                      <span>·</span>
                      <span className="flex items-center gap-1 text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                        <Music className="w-2.5 h-2.5 text-[#f17a3e]" />
                        {audioCount} аудио
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
