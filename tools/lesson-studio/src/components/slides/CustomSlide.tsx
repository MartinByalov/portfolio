import React, { useRef, useState } from 'react';
import { CustomSlideContent, CustomSlideElementKey, SceneDefinition } from '../../types/lesson';

interface CustomSlideProps {
  scene: SceneDefinition;
  sceneLocalTime: number;
  editable?: boolean;
  onUpdateOffsets?: (offsets: CustomSlideContent['elementOffsets']) => void;
}

export const CustomSlide: React.FC<CustomSlideProps> = ({
  scene,
  editable = false,
  onUpdateOffsets
}) => {
  const slideRootRef = useRef<HTMLDivElement>(null);
  const [draggingKey, setDraggingKey] = useState<CustomSlideElementKey | null>(null);

  const content = scene.customContent || {
    heading: scene.title,
    subheading: scene.subtitle || '',
    body: '',
    theme: 'light' as const,
    accentColor: '#f17a3e'
  };

  const offsets = content.elementOffsets || {};

  const startDrag = (key: CustomSlideElementKey) => (e: React.PointerEvent<HTMLElement>) => {
    if (!editable || !onUpdateOffsets || e.button !== 0 || !slideRootRef.current) return;
    e.preventDefault();
    e.stopPropagation();

    const rect = slideRootRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const base = offsets[key] || { x: 0, y: 0 };
    const clamp = (val: number) => Math.max(-75, Math.min(75, Math.round(val * 100) / 100));

    setDraggingKey(key);

    const onMove = (ev: PointerEvent) => {
      const nextX = clamp(base.x + ((ev.clientX - startX) / rect.width) * 100);
      const nextY = clamp(base.y + ((ev.clientY - startY) / rect.height) * 100);
      onUpdateOffsets({
        ...offsets,
        [key]: { x: nextX, y: nextY }
      });
    };

    const onUp = () => {
      setDraggingKey(null);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const elementStyle = (key: CustomSlideElementKey): React.CSSProperties | undefined => {
    const off = offsets[key];
    if (!off || (!off.x && !off.y)) return undefined;
    return { transform: `translate(${off.x}cqw, ${off.y}cqh)` };
  };

  const interactiveClass = (key: CustomSlideElementKey) =>
    editable
      ? `relative transition-shadow cursor-grab active:cursor-grabbing ${
          draggingKey === key
            ? 'z-30 outline-2 outline-dashed outline-[#f17a3e] rounded-xl'
            : 'hover:z-20 hover:outline-2 hover:outline-dashed hover:outline-[#f17a3e]/75 rounded-xl'
        }`
      : '';

  const theme = content.theme || 'light';
  const isDark = theme === 'dark';
  const isBlue = theme === 'blue';
  const accent = content.accentColor || '#f17a3e';

  // Styled after portfolio lesson presentations (materials/presentations/theme/slides.css)
  const slideBg = isDark
    ? 'bg-gradient-to-br from-[#111111] via-[#131224] to-[#0a0c14] text-slate-100 border-[#262e4a]'
    : isBlue
      ? 'bg-gradient-to-br from-[#e8f1fd] via-[#f4f7f6] to-[#dbeafe] text-[#1e293b] border-[#c4dbf7]'
      : 'bg-[#f4f7f6] text-[#1e293b] border-slate-200';

  const topbarBg = isDark
    ? 'bg-[#0a0c14] border-b border-white/10'
    : isBlue
      ? 'bg-[#1558a8]'
      : 'bg-[#0e0e0e]';

  const subClass = isDark ? 'text-slate-300' : 'text-[#475569]';
  const bodyClass = isDark ? 'text-slate-200' : 'text-[#1e293b]';
  const cardClass = isDark
    ? 'bg-[#171b2d] border-[#262e4a] shadow-lg'
    : 'bg-white border-[#e2e8f0] shadow-[0_2px_10px_rgba(0,0,0,0.06)]';
  const goalClass = isDark
    ? 'bg-[#2a1b14] border-[#6b3c23] text-[#ffbc8f]'
    : isBlue
      ? 'bg-white/90 border-[#bfdbfe] text-[#1558a8]'
      : 'bg-[#fdeadd] border-[#f6c9a8] text-[#b45309]';

  const lines = (content.body || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div
      ref={slideRootRef}
      style={{ containerType: 'size' }}
      className={`w-full h-full rounded-2xl border overflow-hidden relative flex flex-col justify-between ${slideBg}`}
    >
      {/* Lesson Presentation Top Bar (.topbar from slides.css) */}
      <div className={`h-12 lg:h-14 px-8 lg:px-12 flex items-center justify-between text-white shrink-0 ${topbarBg}`}>
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: accent }}
          />
          <span className="text-sm lg:text-base font-semibold truncate text-white/95">
            {content.heading || scene.title}
          </span>
        </div>

        <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold border border-[#5a3320] bg-[#1c120c] text-[#f17a3e] shrink-0">
          Слайд {scene.sceneNumber}
        </span>
      </div>

      {/* Main Centered Content Grid (.main from slides.css) */}
      <div
        className={`flex-1 flex items-center gap-8 lg:gap-10 px-10 lg:px-14 py-6 min-h-0 ${
          content.mediaUrl ? 'grid grid-cols-12' : 'justify-center'
        }`}
      >
        <div className={content.mediaUrl ? 'col-span-7 space-y-5' : 'max-w-4xl w-full space-y-5'}>
          <div className="space-y-3">
            <h1
              data-slide-element="heading"
              onPointerDown={startDrag('heading')}
              style={elementStyle('heading')}
              title={editable ? 'Влачи за преместване' : undefined}
              className={`text-3xl lg:text-5xl font-bold tracking-tight leading-tight ${interactiveClass('heading')}`}
            >
              {content.heading || scene.title}
            </h1>

            {content.subheading && (
              <div
                data-slide-element="subheading"
                onPointerDown={startDrag('subheading')}
                title={editable ? 'Влачи за преместване' : undefined}
                className={`rounded-xl border border-l-4 px-5 py-3 text-base lg:text-xl font-semibold leading-snug ${goalClass} ${interactiveClass('subheading')}`}
                style={{ borderLeftColor: accent, ...elementStyle('subheading') }}
              >
                {content.subheading}
              </div>
            )}
          </div>

          {lines.length > 0 && (
            <div
              data-slide-element="body"
              onPointerDown={startDrag('body')}
              title={editable ? 'Влачи за преместване' : undefined}
              className={`rounded-2xl border border-t-[5px] p-6 lg:p-7 space-y-3 ${cardClass} ${interactiveClass('body')}`}
              style={{ borderTopColor: accent, ...elementStyle('body') }}
            >
              {lines.map((line, i) => (
                <p key={i} className={`text-base lg:text-xl leading-relaxed ${bodyClass}`}>
                  {line}
                </p>
              ))}
            </div>
          )}
        </div>

        {content.mediaUrl && (
          <div
            data-slide-element="media"
            onPointerDown={startDrag('media')}
            style={elementStyle('media')}
            title={editable ? 'Влачи за преместване' : undefined}
            className={`col-span-5 h-full max-h-[540px] flex items-center justify-center rounded-2xl overflow-hidden border p-3 ${cardClass} ${interactiveClass('media')}`}
          >
            {content.mediaType === 'video' ? (
              <video
                src={content.mediaUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain rounded-xl"
              />
            ) : (
              <img
                src={content.mediaUrl}
                alt={content.heading || scene.title}
                className="w-full h-full object-contain rounded-xl"
              />
            )}
          </div>
        )}
      </div>

      <div className={`px-10 lg:px-14 pb-4 flex items-center justify-between text-xs font-medium ${subClass}`}>
        <span>Учебна презентация</span>
        <span className="font-mono opacity-75">{theme === 'dark' ? 'Тъмна тема' : theme === 'blue' ? 'Синя тема' : 'Светла тема'}</span>
      </div>
    </div>
  );
};
