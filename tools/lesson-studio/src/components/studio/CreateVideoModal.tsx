import React, { useState } from 'react';
import { X, Film } from 'lucide-react';

interface CreateVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (opts: {
    title: string;
    subject: string;
    template: 'blank' | 'three-slides';
    accentColor: string;
  }) => void;
}

const COLOR_OPTIONS = ['#f17a3e', '#111111', '#3498db', '#059669', '#dc2626', '#7c3aed'];

export const CreateVideoModal: React.FC<CreateVideoModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Информационни технологии');
  const [template, setTemplate] = useState<'blank' | 'three-slides'>('three-slides');
  const [accentColor, setAccentColor] = useState('#f17a3e');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      title: title.trim() || 'Ново видео',
      subject: subject.trim() || 'Информационни технологии',
      template,
      accentColor
    });
    setTitle('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#111111]/70 backdrop-blur-xs flex items-center justify-center p-4 select-none">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#111111] text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#f17a3e] text-white flex items-center justify-center">
              <Film className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-white">Създай ново видео</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/15 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="block font-semibold text-[#111111]">Заглавие на видеото</label>
            <input
              type="text"
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Напр. Инсталиране на Windows Update"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#f17a3e] focus:outline-none text-sm text-[#111111] font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-semibold text-[#111111]">Предмет / Категория</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:border-[#f17a3e] focus:outline-none text-sm text-[#111111]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-semibold text-[#111111]">Начален шаблон</label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTemplate('blank')}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                  template === 'blank'
                    ? 'border-[#f17a3e] bg-orange-50/70 text-[#111111] ring-1 ring-[#f17a3e]'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="font-bold">Празен проект</div>
                <div className="text-[11px] text-slate-500 mt-0.5">1 слайд · 5 сек</div>
              </button>
              <button
                type="button"
                onClick={() => setTemplate('three-slides')}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                  template === 'three-slides'
                    ? 'border-[#f17a3e] bg-orange-50/70 text-[#111111] ring-1 ring-[#f17a3e]'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="font-bold">Урок (3 слайда)</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Въведение, концепция, обобщение</div>
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block font-semibold text-[#111111]">Акцентен цвят</label>
            <div className="flex items-center gap-2.5">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setAccentColor(color)}
                  className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                    accentColor === color ? 'ring-2 ring-offset-2 ring-[#111111] scale-110' : ''
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Цвят ${color}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-200/70 cursor-pointer"
          >
            Отказ
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#f17a3e] hover:bg-[#e06a2e] text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            Създай видео
          </button>
        </div>
      </form>
    </div>
  );
};
