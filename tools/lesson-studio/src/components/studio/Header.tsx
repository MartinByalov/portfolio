import { Tv, Home, Pencil, Video } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface HeaderProps {
  lessonTitle: string;
  onBackToHome: () => void;
  onRenameLesson: (nextTitle: string) => void;
  onEnterPresentation: () => void;
  onRecordVideo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lessonTitle,
  onBackToHome,
  onRenameLesson,
  onEnterPresentation,
  onRecordVideo
}) => {
  const [draftTitle, setDraftTitle] = useState(lessonTitle);

  useEffect(() => {
    setDraftTitle(lessonTitle);
  }, [lessonTitle]);

  const commitTitle = () => {
    const clean = draftTitle.trim();
    if (clean && clean !== lessonTitle) {
      onRenameLesson(clean);
    } else {
      setDraftTitle(lessonTitle);
    }
  };

  return (
    <header className="h-[58px] bg-[#1d1b31] text-white border-b border-white/10 pr-5 flex items-center justify-between select-none shrink-0 z-20 shadow-sm">
      {/* Left: Width matched to SceneNavigator (w-64 = 256px) so right edge aligns with Slides column */}
      <div className="w-64 shrink-0 h-full pl-3 pr-2.5 border-r border-white/15 flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onBackToHome}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#f17a3e] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          title="Към всички видеа"
          aria-label="Към всички видеа"
        >
          <Home className="w-4 h-4" />
        </button>

        <div className="h-4 w-px bg-white/15 shrink-0" />

        <div className="relative flex items-center min-w-0 flex-1 group">
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                commitTitle();
                e.currentTarget.blur();
              } else if (e.key === 'Escape') {
                setDraftTitle(lessonTitle);
                e.currentTarget.blur();
              }
            }}
            aria-label="Име на видеото"
            title="Натиснете за преименуване на видеото"
            className="w-full px-2 py-1 pr-6 rounded-lg bg-transparent hover:bg-white/10 focus:bg-white/15 border border-transparent focus:border-[#f17a3e] focus:outline-none text-sm font-bold text-white truncate transition-colors"
          />
          <Pencil className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#f17a3e] pointer-events-none absolute right-1.5 transition-colors" />
        </div>
      </div>

      {/* Right: Primary Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onRecordVideo}
          className="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
          title="Запис и експорт в MP4 (1920 × 1080, 30 FPS) със звук"
        >
          <Video className="w-3.5 h-3.5 fill-white" />
          <span>Запис</span>
        </button>

        <button
          type="button"
          onClick={onEnterPresentation}
          className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#f17a3e] hover:bg-[#e06a2e] rounded-lg shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Tv className="w-3.5 h-3.5 text-white" />
          <span>Презентация</span>
        </button>
      </div>
    </header>
  );
};
