import React from 'react';
import { SceneDefinition, CustomSlideContent } from '../../types/lesson';
import { Sliders, Upload, Trash2, Clock, RotateCcw } from 'lucide-react';

interface CustomSlideEditorProps {
  scene: SceneDefinition;
  onUpdateScene: (updated: SceneDefinition) => void;
}

const ACCENT_PRESETS = ['#f17a3e', '#1d1b31', '#3498db', '#059669', '#dc2626', '#7c3aed'];

export const CustomSlideEditor: React.FC<CustomSlideEditorProps> = ({ scene, onUpdateScene }) => {
  const content: CustomSlideContent = scene.customContent || {
    heading: scene.title,
    subheading: scene.subtitle || '',
    body: '',
    theme: 'light',
    accentColor: '#f17a3e'
  };

  const duration = scene.audio[0]?.duration ?? 5;

  const updateContent = (patch: Partial<CustomSlideContent>) => {
    const nextContent = { ...content, ...patch };
    onUpdateScene({
      ...scene,
      title: nextContent.heading || scene.title,
      subtitle: nextContent.subheading || '',
      customContent: nextContent
    });
  };

  const updateDuration = (nextSeconds: number) => {
    const clamped = Math.max(1, Math.min(120, Number.isFinite(nextSeconds) ? nextSeconds : 5));
    const firstClip = scene.audio[0] || {
      id: `${scene.id}-audio`,
      title: `Slide ${scene.sceneNumber}`,
      duration: clamped,
      spokenText: ''
    };
    onUpdateScene({
      ...scene,
      audio: [{ ...firstClip, duration: clamped }, ...scene.audio.slice(1)]
    });
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type.startsWith('video/')) {
      const objectUrl = URL.createObjectURL(file);
      updateContent({ mediaUrl: objectUrl, mediaType: 'video' });
      return;
    }

    if (file.type.startsWith('image/')) {
      if (file.size <= 4 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            updateContent({ mediaUrl: reader.result, mediaType: 'image' });
          }
        };
        reader.readAsDataURL(file);
      } else {
        const objectUrl = URL.createObjectURL(file);
        updateContent({ mediaUrl: objectUrl, mediaType: 'image' });
      }
    }
  };

  return (
    <aside className="w-80 bg-white border-l border-slate-200 flex flex-col shrink-0 select-none overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 flex items-center gap-2 bg-[#f4f7f6]">
        <Sliders className="w-4 h-4 text-[#f17a3e]" />
        <span className="text-xs font-bold uppercase tracking-wider text-[#1d1b31]">
          Редактор · Слайд {scene.sceneNumber}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs custom-scrollbar">
        <div className="space-y-1.5">
          <label className="block font-semibold text-[#1d1b31]">Тема на слайда</label>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'light', label: 'Светла' },
                { id: 'dark', label: 'Тъмна' },
                { id: 'blue', label: 'Синя' }
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => updateContent({ theme: t.id })}
                className={`py-1.5 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  content.theme === t.id
                    ? 'bg-[#1d1b31] text-white border-[#1d1b31]'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block font-semibold text-[#1d1b31]">Акцентен цвят</label>
          <div className="flex items-center gap-2">
            {ACCENT_PRESETS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => updateContent({ accentColor: color })}
                className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                  content.accentColor === color ? 'ring-2 ring-offset-2 ring-[#1d1b31] scale-110' : ''
                }`}
                style={{ backgroundColor: color }}
                aria-label={`Цвят ${color}`}
              />
            ))}
          </div>
        </div>

        {content.elementOffsets && Object.keys(content.elementOffsets).length > 0 && (
          <button
            type="button"
            onClick={() => updateContent({ elementOffsets: undefined })}
            className="w-full py-1.5 rounded-lg border border-slate-200 bg-[#f4f7f6] hover:border-[#f17a3e] text-[#1d1b31] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#f17a3e]" />
            <span>Нулирай подредбата</span>
          </button>
        )}

        <div className="space-y-1">
          <label className="block font-semibold text-[#1d1b31]">Заглавие</label>
          <input
            type="text"
            value={content.heading}
            onChange={(e) => updateContent({ heading: e.target.value })}
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:border-[#f17a3e] focus:outline-none text-[#1d1b31] font-medium"
            placeholder="Заглавие на слайда"
          />
        </div>

        <div className="space-y-1">
          <label className="block font-semibold text-[#1d1b31]">Подзаглавие</label>
          <input
            type="text"
            value={content.subheading || ''}
            onChange={(e) => updateContent({ subheading: e.target.value })}
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:border-[#f17a3e] focus:outline-none text-[#1d1b31]"
            placeholder="Кратко описание"
          />
        </div>

        <div className="space-y-1">
          <label className="block font-semibold text-[#1d1b31]">Текст / Точки</label>
          <textarea
            rows={3}
            value={content.body || ''}
            onChange={(e) => updateContent({ body: e.target.value })}
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:border-[#f17a3e] focus:outline-none text-[#1d1b31] leading-relaxed resize-y"
            placeholder="Въведете текст или списък с точки..."
          />
        </div>

        <div className="space-y-1">
          <label className="flex items-center gap-1.5 font-semibold text-[#1d1b31]">
            <Clock className="w-3.5 h-3.5 text-[#f17a3e]" />
            <span>Продължителност (сек)</span>
          </label>
          <input
            type="number"
            min={1}
            max={120}
            value={duration}
            onChange={(e) => updateDuration(parseFloat(e.target.value))}
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:border-[#f17a3e] focus:outline-none text-[#1d1b31] font-mono"
          />
        </div>

        <div className="space-y-1.5 pt-2 border-t border-slate-200">
          <label className="block font-semibold text-[#1d1b31]">Медия</label>
          <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-dashed border-slate-300 hover:border-[#f17a3e] hover:bg-orange-50/40 text-[#1d1b31] font-semibold cursor-pointer transition-colors">
            <Upload className="w-4 h-4 text-[#f17a3e]" />
            <span>Качи изображение / видео</span>
            <input
              type="file"
              accept="image/*,video/mp4,video/webm"
              onChange={handleMediaUpload}
              className="hidden"
            />
          </label>
          {content.mediaUrl && (
            <button
              type="button"
              onClick={() => updateContent({ mediaUrl: undefined, mediaType: undefined })}
              className="w-full py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Премахни медията</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
