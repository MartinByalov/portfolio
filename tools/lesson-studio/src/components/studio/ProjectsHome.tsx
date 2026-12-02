import React, { useState } from 'react';
import { LessonData } from '../../types/lesson';
import { getSceneDuration } from '../../data/customLessons';
import { LessonStage } from '../stage/LessonStage';
import { Clapperboard, Plus, Play, Copy, Trash2, Clock, Layers, AlertTriangle, X } from 'lucide-react';

interface ProjectsHomeProps {
  lessons: LessonData[];
  onOpenLesson: (lessonId: string) => void;
  onCreateNew: () => void;
  onDuplicateLesson: (lesson: LessonData) => void;
  onDeleteLesson: (lessonId: string) => void;
}

function formatTotalDuration(lesson: LessonData): string {
  const totalSec = lesson.scenes.reduce((acc, sc) => acc + getSceneDuration(sc), 0);
  const m = Math.floor(totalSec / 60);
  const s = Math.floor(totalSec % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const ProjectsHome: React.FC<ProjectsHomeProps> = ({
  lessons,
  onOpenLesson,
  onCreateNew,
  onDuplicateLesson,
  onDeleteLesson
}) => {
  const [pendingDelete, setPendingDelete] = useState<LessonData | null>(null);
  const [deleteConfirmedCheck, setDeleteConfirmedCheck] = useState(false);

  const openDeleteModal = (item: LessonData) => {
    setPendingDelete(item);
    setDeleteConfirmedCheck(false);
  };

  const closeDeleteModal = () => {
    setPendingDelete(null);
    setDeleteConfirmedCheck(false);
  };

  const confirmFinalDelete = () => {
    if (!pendingDelete || !deleteConfirmedCheck) return;
    onDeleteLesson(pendingDelete.id);
    closeDeleteModal();
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-[#f0f0f0] text-[#1d1b31] overflow-hidden font-sans">
      {/* Studio Top Bar styled like main-header */}
      <header className="h-[60px] bg-[#1d1b31] text-white border-b border-white/10 px-6 flex items-center justify-between shrink-0 select-none shadow-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#f17a3e] flex items-center justify-center text-white shadow-xs shrink-0">
            <Clapperboard className="w-4 h-4" />
          </div>
          <span className="text-base font-bold tracking-tight text-white truncate">Студио</span>
        </div>
      </header>

      {/* Main Workspace Gallery */}
      <main className="flex-1 overflow-y-auto px-6 lg:px-10 py-7 custom-scrollbar">
        <div className="max-w-7xl mx-auto space-y-5">
          {/* Clean Studio Section Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#1d1b31] tracking-tight">Проекти</h1>
              <p className="text-xs text-slate-500">Налични видеа ({lessons.length})</p>
            </div>
          </div>

          {/* 16:9 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Quick Create Card */}
            <button
              type="button"
              onClick={onCreateNew}
              className="group rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#f17a3e] bg-white hover:bg-orange-50/40 transition-all flex flex-col items-center justify-center p-8 min-h-[250px] cursor-pointer text-center gap-3 shadow-xs"
            >
              <div className="w-12 h-12 rounded-xl bg-[#f4f7f6] text-[#1d1b31] group-hover:bg-[#f17a3e] group-hover:text-white flex items-center justify-center transition-colors">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#1d1b31]">Създай ново видео</div>
                <div className="text-xs text-slate-500 mt-0.5">1920 × 1080</div>
              </div>
            </button>

            {/* Project Cards with Live First-Slide 16:9 Preview */}
            {lessons.map((item) => {
              const firstScene = item.scenes[0];
              const previewTime = item.isCustom
                ? 1
                : Math.min(6.5, getSceneDuration(firstScene) * 0.6);
              const durationLabel = formatTotalDuration(item);

              return (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl border border-[#edf2f7] hover:border-[#f17a3e] shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col"
                >
                  {/* Real First Slide 16:9 Preview */}
                  <button
                    type="button"
                    onClick={() => onOpenLesson(item.id)}
                    className="relative aspect-[16/9] w-full bg-white border-b border-slate-100 overflow-hidden cursor-pointer text-left"
                  >
                    <div className="w-full h-full pointer-events-none">
                      {firstScene && (
                        <LessonStage
                          scene={firstScene}
                          sceneLocalTime={previewTime}
                          isThumbnail
                        />
                      )}
                    </div>

                    {/* Subtle Duration Pill */}
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#1d1b31]/90 text-white shadow-2xs flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5 text-[#f17a3e]" />
                      {durationLabel}
                    </span>

                    {/* Clean Hover Action Pill */}
                    <div className="absolute inset-0 bg-[#1d1b31]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-4 py-2 rounded-xl bg-[#1d1b31] text-white font-bold text-xs flex items-center gap-1.5 shadow-md border border-[#f17a3e]/40">
                        <Play className="w-3 h-3 fill-[#f17a3e] text-[#f17a3e]" />
                        Отвори в студиото
                      </span>
                    </div>
                  </button>

                  {/* Card Footer */}
                  <div className="px-4 py-3 flex items-center justify-between gap-2 bg-white">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1d1b31] truncate">{item.title}</span>
                        {item.isCustom && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-orange-50 text-[#f17a3e] border border-orange-200 shrink-0">
                            Персонализирано
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5 min-w-0">
                        <Layers className="w-3 h-3 text-[#f17a3e] shrink-0" />
                        <span className="whitespace-nowrap shrink-0">
                          {item.scenes.length === 1 ? '1 слайд' : `${item.scenes.length} слайда`}
                        </span>
                        <span className="shrink-0">·</span>
                        <span className="truncate">{item.subject}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onDuplicateLesson(item)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-[#1d1b31] hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Дублирай като нов проект"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openDeleteModal(item)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Изтрий проекта"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Single-Step Delete Confirmation Modal */}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 bg-[#1d1b31]/70 backdrop-blur-xs flex items-center justify-center p-4 select-none">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-red-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h2 className="text-sm font-bold text-[#1d1b31]">Изтриване на видео</h2>
              </div>
              <button
                type="button"
                onClick={closeDeleteModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700">
              <p className="text-sm text-slate-800 leading-relaxed">
                Сигурни ли сте, че искате да изтриете <strong className="text-[#1d1b31]">„{pendingDelete.title}“</strong> ({pendingDelete.scenes.length} {pendingDelete.scenes.length === 1 ? 'слайд' : 'слайда'})?
              </p>
              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-red-200 bg-red-50/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={deleteConfirmedCheck}
                  onChange={(e) => setDeleteConfirmedCheck(e.target.checked)}
                  className="mt-0.5 cursor-pointer accent-[#f17a3e]"
                />
                <span className="text-xs font-medium text-slate-800">
                  Потвърждавам, че искам да изтрия <strong>„{pendingDelete.title}“</strong>.
                </span>
              </label>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={closeDeleteModal}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-200/70 cursor-pointer"
              >
                Отказ
              </button>
              <button
                type="button"
                disabled={!deleteConfirmedCheck}
                onClick={confirmFinalDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-bold cursor-pointer"
              >
                Изтрий
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
