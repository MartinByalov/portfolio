import React, { useState, useEffect, useRef } from 'react';
import { SceneDefinition, LessonData } from '../../types/lesson';
import { LessonStage } from '../stage/LessonStage';
import { exportLessonToPDF } from '../../utils/pdfExport';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Maximize2,
  Minimize2,
  Download,
  Loader2,
  X
} from 'lucide-react';

interface PresentationViewProps {
  lesson: LessonData;
  currentScene: SceneDefinition;
  currentSceneIndex: number;
  globalTime: number;
  totalDuration: number;
  sceneLocalTime: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPreviousScene: () => void;
  onNextScene: () => void;
  onRestartScene: () => void;
  onSeek: (targetGlobalTime: number) => void;
  onExitPresentation: () => void;
}

export const PresentationView: React.FC<PresentationViewProps> = ({
  lesson,
  currentScene,
  globalTime,
  totalDuration,
  sceneLocalTime,
  isPlaying,
  onTogglePlay,
  onPreviousScene,
  onNextScene,
  onRestartScene,
  onSeek,
  onExitPresentation
}) => {
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfError(null);
    try {
      await exportLessonToPDF(lesson);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Грешка при изтегляне на PDF.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Monitor browser fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleBrowserFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen not permitted or cancelled
    }
  };

  // Auto-hide controls after 2.5 seconds of inactivity while playing
  useEffect(() => {
    const handleMouseMove = () => {
      setControlsVisible(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      if (isPlaying) {
        timeoutRef.current = window.setTimeout(() => {
          setControlsVisible(false);
        }, 2500);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [isPlaying]);

  // If paused, keep controls visible
  useEffect(() => {
    if (!isPlaying) {
      setControlsVisible(true);
    }
  }, [isPlaying]);

  const progressPercent = totalDuration > 0 ? (globalTime / totalDuration) * 100 : 0;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(pct * totalDuration);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#060913] flex items-center justify-center select-none overflow-hidden p-0">
      {/* Centered 16:9 Max 1920x1080p Resolution Stage */}
      <div className="w-full h-full max-w-[1920px] max-h-[1080px] aspect-[16/9] relative flex items-center justify-center shadow-2xl">
        <LessonStage
          scene={currentScene}
          sceneLocalTime={sceneLocalTime}
          isPresentation={true}
        />
      </div>

      {/* Floating Minimal Presentation Controls Bar */}
      <div
        className={`fixed bottom-6 inset-x-0 mx-auto max-w-3xl px-6 py-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-300 ${
          controlsVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {/* Seek Bar */}
        <div
          onClick={handleSeek}
          className="relative w-full h-2.5 bg-slate-100 rounded-full cursor-pointer mb-3 flex items-center group border border-slate-200"
        >
          <div
            style={{ width: `${progressPercent}%` }}
            className="h-full rounded-full bg-[#f17a3e] relative transition-all"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-white shadow-md border-2 border-[#1d1b31] group-hover:scale-125 transition-transform" />
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onPreviousScene}
              className="p-2 rounded-lg text-slate-600 hover:text-[#1d1b31] hover:bg-slate-100 transition-colors cursor-pointer"
              title="Предишен слайд (лява стрелка)"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              onClick={onTogglePlay}
              className="p-2.5 rounded-xl bg-[#1d1b31] hover:bg-[#2a2747] text-white font-semibold transition-all active:scale-95 cursor-pointer shadow-md"
              title="Пусни / Пауза (Space)"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-[#f17a3e] text-[#f17a3e]" /> : <Play className="w-4 h-4 fill-[#f17a3e] text-[#f17a3e] ml-0.5" />}
            </button>

            <button
              onClick={onNextScene}
              className="p-2 rounded-lg text-slate-600 hover:text-[#1d1b31] hover:bg-slate-100 transition-colors cursor-pointer"
              title="Следващ слайд (дясна стрелка)"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            <button
              onClick={onRestartScene}
              className="p-2 rounded-lg text-slate-500 hover:text-[#1d1b31] hover:bg-slate-100 transition-colors cursor-pointer"
              title="Рестартирай сцената (R)"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* PDF Download, Fullscreen & Exit Button */}
          <div className="flex items-center gap-3">
            {pdfError && (
              <span className="text-xs text-red-600 font-medium max-w-[220px] truncate" title={pdfError}>
                {pdfError}
              </span>
            )}

            <button
              type="button"
              onClick={() => void handleExportPdf()}
              disabled={isExportingPdf}
              className="p-2 rounded-lg text-slate-600 hover:text-[#1d1b31] hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-wait"
              title="Изтегли PDF"
              aria-label="Изтегли PDF"
            >
              {isExportingPdf ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            </button>

            <button
              onClick={toggleBrowserFullscreen}
              className="p-2 rounded-lg text-slate-600 hover:text-[#1d1b31] hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
              title={isFullscreen ? 'Изход от цял екран' : 'Цял екран (1080p 16:9)'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onExitPresentation}
              className="px-3.5 py-1.5 rounded-lg bg-[#1d1b31] hover:bg-[#2a2747] text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Изход от презентацията (Esc)"
            >
              <X className="w-4 h-4 text-[#f17a3e]" />
              <span>Изход</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
