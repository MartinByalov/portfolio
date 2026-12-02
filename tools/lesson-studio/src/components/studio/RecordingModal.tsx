import React, { useState, useEffect } from 'react';
import { LessonData } from '../../types/lesson';
import { AudioEngine } from '../../audio/AudioEngine';
import { VideoRecorder, RecorderProgress } from '../../utils/videoRecorder';
import { VIDEO_FPS } from '../../utils/videoSettings';
import {
  Video,
  Square,
  CheckCircle2,
  AlertCircle,
  X,
  Film,
  Loader2
} from 'lucide-react';

interface RecordingModalProps {
  lesson: LessonData;
  engine: AudioEngine;
  isOpen: boolean;
  onClose: () => void;
  currentSceneIndex: number;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const RecordingModal: React.FC<RecordingModalProps> = ({
  lesson,
  engine,
  isOpen,
  onClose,
  currentSceneIndex
}) => {
  const [recorder, setRecorder] = useState<VideoRecorder | null>(null);
  const [progress, setProgress] = useState<RecorderProgress>({
    globalTime: 0,
    totalDuration: engine.getTotalDuration(),
    currentSceneIndex: 0,
    fps: VIDEO_FPS,
    status: 'preparing'
  });
  const frameRate = VIDEO_FPS;
  const [isRecordingStarted, setIsRecordingStarted] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const copyError = async () => {
    if (!progress.errorMessage) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(progress.errorMessage);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = progress.errorMessage;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        try {
          textarea.select();
          if (!document.execCommand('copy')) throw new Error('Copy unavailable');
        } finally {
          textarea.remove();
        }
      }
      setCopyFailed(false);
    } catch {
      setCopyFailed(true);
    }
  };

  useEffect(() => {
    if (isOpen) {
      const rec = new VideoRecorder(lesson, engine);
      rec.setOnProgress((p) => {
        setProgress(p);
      });
      setRecorder(rec);
      setIsRecordingStarted(false);
      setCopyFailed(false);
      setProgress({
        globalTime: 0,
        totalDuration: engine.getTotalDuration(),
        currentSceneIndex,
        fps: frameRate,
        status: 'preparing'
      });
    } else {
      if (recorder) {
        recorder.cancelRecording();
      }
      setIsRecordingStarted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStart = async () => {
    if (!recorder) return;
    setIsRecordingStarted(true);
    await recorder.startRecording(true);
  };

  const handleStopAndSave = () => {
    if (!recorder) return;
    recorder.stopRecording();
  };

  const handleCancel = () => {
    if (recorder) {
      recorder.cancelRecording();
    }
    onClose();
  };

  const percent =
    progress.totalDuration > 0
      ? Math.min(100, Math.round((progress.globalTime / progress.totalDuration) * 100))
      : 0;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#1d1b31] text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#f17a3e] flex items-center justify-center text-white shadow-sm">
              <Video className="w-4 h-4 fill-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">Запис</h2>
            </div>
          </div>

          {!isRecordingStarted && (
            <button
              onClick={handleCancel}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-5">
          {!isRecordingStarted ? (
            /* Setup State */
            <>
              {/* Tech Specs Pill */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Резолюция
                  </span>
                  <span className="text-sm font-bold text-slate-900 mt-0.5">1920 × 1080p</span>
                  <span className="text-[10px] text-slate-400">16:9 Full HD</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Честота
                  </span>
                  <span className="text-sm font-bold text-blue-600 mt-0.5">{frameRate} FPS</span>
                  <span className="text-[10px] text-slate-400">Плавно движение</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Аудио
                  </span>
                  <span className="text-sm font-bold text-emerald-600 mt-0.5">Master Voice</span>
                  <span className="text-[10px] text-slate-400">Синхронизиран глас</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-orange-200 bg-orange-50/60 flex flex-col gap-1">
                <span className="text-sm font-bold text-slate-900">Целият урок — всички {lesson.scenes.length} слайда</span>
                <span className="text-xs text-slate-500 font-mono">От началото · {formatDuration(engine.getTotalDuration())}</span>
              </div>
            </>
          ) : progress.status === 'converting' ? (
            /* MP4 Multiplexing / Converting State */
            <div className="py-6 flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center text-[#f17a3e] animate-pulse">
                <Loader2 className="w-7 h-7 animate-spin" />
              </div>
              <div className="flex flex-col gap-1 max-w-sm">
                <h3 className="text-base font-bold text-slate-900">
                  Финализиране на MP4 файл...
                </h3>
                <p className="text-xs text-slate-500">
                  Конвертиране на {frameRate} FPS видео и звук в MP4
                </p>
              </div>

              {/* Progress bar */}
              <div className="w-full max-w-xs flex flex-col gap-1.5">
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    style={{ width: `${progress.conversionPercent ?? 0}%` }}
                    className="h-full bg-[#f17a3e] transition-all duration-300"
                  />
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {progress.conversionPercent ?? 0}% завършено
                </span>
              </div>
            </div>
          ) : progress.status === 'done' ? (
            /* Success State */
            <div className="py-6 flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-1">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Записът завърши успешно!</h3>
              <p className="text-sm text-slate-600 max-w-sm">
                Видеото с настройка {progress.fps} FPS и синхронизиран звук бе запазено като:
              </p>
              <div className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-800 flex items-center gap-2">
                <Film className="w-3.5 h-3.5 text-blue-600" />
                 <span>{progress.downloadedFileName}</span>
              </div>

              {progress.notice && (
                <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 text-left max-w-md">
                  {progress.notice}
                </div>
              )}
            </div>
          ) : progress.status === 'error' ? (
            /* Error State */
            <div className="py-6 flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-red-600 mb-1">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Грешка при записа</h3>
              <p className="text-sm text-slate-600 whitespace-pre-wrap break-words max-h-48 overflow-y-auto select-text text-left w-full rounded-lg border border-red-100 bg-red-50 p-3">
                {progress.errorMessage || 'Възникна неочакван проблем при генерирането на видеото.'}
              </p>
              {progress.errorMessage && (
                <button
                  type="button"
                  onClick={() => void copyError()}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Копирай грешката
                </button>
              )}
              {copyFailed && <p className="text-xs text-red-700">Копирането не е достъпно. Маркирайте текста по-горе и го копирайте ръчно.</p>}
            </div>
          ) : (
            /* Active Recording Progress State */
            <div className="flex flex-col gap-4 py-2">
              {/* Live Status Bar */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900 text-white shadow-sm">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-mono font-bold tracking-widest text-red-400">
                    REC
                  </span>
                   <span className="text-xs font-mono text-slate-300">| {progress.actualFps ?? '—'} / {progress.fps} FPS</span>
                  <span className="text-xs font-mono text-slate-400">| 1080p</span>
                  <span className="text-xs font-mono text-blue-400">
                     | MP4
                  </span>
                </div>
                <div className="text-sm font-mono font-bold text-white tabular-nums">
                  {formatDuration(progress.globalTime)} / {formatDuration(progress.totalDuration)}
                </div>
              </div>

              {/* Progress Slider */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-600">
                  <span>
                    Слайд {progress.currentSceneIndex + 1} от {lesson.scenes.length}
                  </span>
                  <span className="font-mono font-bold text-[#f17a3e]">{percent}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    style={{ width: `${percent}%` }}
                    className="h-full bg-[#f17a3e] transition-all duration-300"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                <span className="text-slate-500">В момента върви:</span>
                <span className="font-bold text-slate-800 truncate max-w-[300px]">
                  {lesson.scenes[progress.currentSceneIndex]?.title}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
          {!isRecordingStarted ? (
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-200/80 rounded-xl transition-colors cursor-pointer"
              >
                Отказ
              </button>
              <button
                type="button"
                onClick={handleStart}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                <span>Стартирай</span>
              </button>
            </>
          ) : progress.status === 'converting' ? (
            <div className="w-full flex items-center justify-center text-xs text-slate-500">
              <span>Моля, изчакайте финализирането на MP4 файла...</span>
            </div>
          ) : progress.status === 'done' || progress.status === 'error' ? (
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Затвори
            </button>
          ) : (
            <div className="w-full flex items-center justify-between">
              <span className="text-xs text-slate-500 italic">
                Записът ще спре автоматично при край на презентацията
              </span>
              <button
                type="button"
                onClick={handleStopAndSave}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-white" />
                <span>Спри и запази</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
