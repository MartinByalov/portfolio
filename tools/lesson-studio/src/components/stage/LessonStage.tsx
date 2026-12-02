import React from 'react';
import { VIDEO_WIDTH, VIDEO_HEIGHT } from '../../utils/videoSettings';
import { SceneDefinition } from '../../types/lesson';
import { CustomSlide } from '../slides/CustomSlide';

interface LessonStageProps {
  scene: SceneDefinition;
  sceneLocalTime: number;
  className?: string;
  isPresentation?: boolean;
  isCoordMode?: boolean;
  isThumbnail?: boolean;
  onUpdateScene?: (updated: SceneDefinition) => void;
}

export const LessonStage: React.FC<LessonStageProps> = ({
  scene,
  sceneLocalTime,
  className = '',
  isPresentation = false,
  isCoordMode = false,
  isThumbnail = false,
  onUpdateScene
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [mouseCoord, setMouseCoord] = React.useState<{ x: number; y: number } | null>(null);
  const [copiedCoord, setCopiedCoord] = React.useState<string | null>(null);
  const [copyFailed, setCopyFailed] = React.useState(false);
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  // Report output pixels, independently of the slide's internal design viewBox.
  const getSvgCoordinates = (e: React.MouseEvent<HTMLDivElement>): { x: number; y: number } | null => {
    if (!containerRef.current) return null;
    const svg = containerRef.current.querySelector('svg');
    if (svg && svg.getScreenCTM) {
      const ctm = svg.getScreenCTM();
      if (ctm) {
        const pt = svg.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const transformed = pt.matrixTransform(ctm.inverse());
        const viewBox = svg.viewBox.baseVal;
        const x = Math.max(0, Math.min(VIDEO_WIDTH, Math.round((transformed.x - viewBox.x) * VIDEO_WIDTH / viewBox.width)));
        const y = Math.max(0, Math.min(VIDEO_HEIGHT, Math.round((transformed.y - viewBox.y) * VIDEO_HEIGHT / viewBox.height)));
        return { x, y };
      }
    }
    // Fallback if no SVG found yet
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const x = Math.round((relX / rect.width) * VIDEO_WIDTH);
    const y = Math.round((relY / rect.height) * VIDEO_HEIGHT);
    return { x, y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isCoordMode) return;
    const coords = getSvgCoordinates(e);
    if (coords) {
      setMouseCoord(coords);
    }
  };

  const handleMouseLeave = () => {
    setMouseCoord(null);
  };

  const handleClick = async (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isCoordMode || e.button !== 0) return;
    const coords = getSvgCoordinates(e);
    if (!coords) return;
    const textToCopy = `x: ${coords.x}, y: ${coords.y}`;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    setCopiedCoord(null);
    setCopyFailed(false);
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        copied = true;
      }
    } catch {
      // Permissions or an embedded/insecure context can block Clipboard API.
    }
    if (!copied) {
      const previousFocus = document.activeElement;
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      textarea.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none';
      document.body.appendChild(textarea);
      try {
        textarea.focus();
        textarea.select();
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        textarea.remove();
        if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
      }
    }
    setCopiedCoord(copied ? textToCopy : null);
    setCopyFailed(!copied);
    copyTimer.current = setTimeout(() => {
      setCopiedCoord(null);
      setCopyFailed(false);
    }, 1800);
  };
  // Render custom slide content (all studio lessons use CustomSlide unless custom scenes are added in code)
  const renderSlideContent = () => (
    <CustomSlide
      scene={scene}
      sceneLocalTime={sceneLocalTime}
      editable={!isThumbnail && !isPresentation && !isCoordMode && Boolean(onUpdateScene)}
      onUpdateOffsets={(elementOffsets) => {
        if (!onUpdateScene || !scene.customContent) return;
        onUpdateScene({
          ...scene,
          customContent: {
            ...scene.customContent,
            elementOffsets
          }
        });
      }}
    />
  );

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}
      style={isThumbnail ? undefined : { containerType: 'size' }}
    >
      {/* 16:9 Fixed Viewport Canvas Container (1920x1080 Native, zero letterbox/pillarbox bars inside stage) */}
      <div
        id={isThumbnail ? undefined : 'stage'}
        ref={containerRef}
        onMouseMove={isThumbnail ? undefined : handleMouseMove}
        onMouseLeave={isThumbnail ? undefined : handleMouseLeave}
        onClick={isThumbnail ? undefined : handleClick}
        style={
          isThumbnail
            ? undefined
            : {
                width: 'min(100cqw, calc(100cqh * 16 / 9))',
                height: 'min(100cqh, calc(100cqw * 9 / 16))'
              }
        }
        className={`relative max-w-[1920px] max-h-[1080px] aspect-[16/9] flex items-center justify-center overflow-hidden ${
          isThumbnail ? 'w-full h-full bg-white pointer-events-none select-none' : 'rounded-2xl shadow-2xl'
        } ${!isThumbnail && isCoordMode ? 'cursor-crosshair select-none' : ''}`}
      >
        {renderSlideContent()}

        {/* Scene Transition Overlay (skipped at t=0 and for custom slides so chosen themes show immediately) */}
        {!isThumbnail && !scene.customContent && scene.transitionIn === 'crossfade' && sceneLocalTime > 0 && sceneLocalTime < 0.35 && (
          <div
            className="absolute inset-0 bg-white pointer-events-none transition-opacity duration-300 rounded-2xl"
            style={{ opacity: Math.max(0, 1 - sceneLocalTime / 0.35) }}
          />
        )}

        {/* Coordinate Mode Interactive Overlay */}
        {!isThumbnail && isCoordMode && (
          <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden rounded-3xl border-2 border-blue-500/60 shadow-[inset_0_0_20px_rgba(0,82,255,0.1)]">
            {/* Top-Right Sticky HUD */}
            <div className="absolute top-4 right-5 pointer-events-auto bg-slate-900/90 backdrop-blur-md text-white border border-slate-700/80 rounded-xl px-3.5 py-2 shadow-2xl flex items-center gap-3 text-xs font-mono select-none">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="font-bold text-blue-400">COORDS ({VIDEO_WIDTH}×{VIDEO_HEIGHT})</span>
              </div>
              <div className="h-3 w-px bg-slate-700" />
              {mouseCoord ? (
                <div className="font-bold text-white tracking-wide">
                  X: <span className="text-emerald-400">{mouseCoord.x}</span>, Y:{' '}
                  <span className="text-emerald-400">{mouseCoord.y}</span>
                </div>
              ) : (
                <span className="text-slate-400 text-[11px] font-sans">Движи мишката над слайда</span>
              )}
              {copiedCoord ? (
                <span className="bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[11px] font-sans animate-bounce">
                  Копирано!
                </span>
              ) : copyFailed ? (
                <span role="alert" className="text-red-300 text-[11px]">Копирането е блокирано от браузъра.</span>
              ) : (
                <span className="text-slate-400 text-[10px] font-sans hidden sm:inline">
                  (Клик за копиране)
                </span>
              )}
            </div>

            {/* Crosshair and copied coordinates use the Full HD output pixel space. */}
            {mouseCoord && (
              <svg
                data-coordinate-overlay="true"
                viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {/* Vertical Line */}
                <line
                  x1={mouseCoord.x}
                  y1={0}
                  x2={mouseCoord.x}
                  y2={VIDEO_HEIGHT}
                  stroke="#0052ff"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                  opacity="0.85"
                />
                {/* Horizontal Line */}
                <line
                  x1={0}
                  y1={mouseCoord.y}
                  x2={VIDEO_WIDTH}
                  y2={mouseCoord.y}
                  stroke="#0052ff"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                  opacity="0.85"
                />

                {/* Crosshair Target Dot */}
                <circle
                  cx={mouseCoord.x}
                  cy={mouseCoord.y}
                  r="5"
                  fill="#0052ff"
                  stroke="#ffffff"
                  strokeWidth="2"
                />

                {/* Floating Coordinate Tooltip */}
                <g
                  transform={`translate(${Math.max(85, Math.min(VIDEO_WIDTH - 85, mouseCoord.x))}, ${
                    mouseCoord.y > 60 ? mouseCoord.y - 18 : mouseCoord.y + 36
                  })`}
                >
                  <rect
                    x="-68"
                    y="-16"
                    width="136"
                    height="28"
                    rx="6"
                    fill="#090e24"
                    fillOpacity="0.95"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="13"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    X: {mouseCoord.x}, Y: {mouseCoord.y}
                  </text>
                </g>
              </svg>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
