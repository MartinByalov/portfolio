// Shared HiDPI Canvas 2D Animation Engine & Drawing Primitives for Math Map Live Visualizations
// Provides smooth 60fps requestAnimationFrame playback, scrubber, speed control, phase narration,
// IntersectionObserver auto-pause, and crisp mathematical drawing primitives.
import { formatHtmlPrimes } from './format-math.js';

export const PALETTE = {
  bg: '#ffffff',
  surface: '#f7f8fa',
  grid: '#eaedf3',
  gridStrong: '#d5dae5',
  ink: '#171821',
  inkDark: '#1c1e2a',
  muted: '#626778',
  mutedLight: '#9aa0b2',
  copper: '#e06d38',
  copperDark: '#c45624',
  copperSoft: '#fef3ec',
  copperBorder: '#f3c4ab',
  teal: '#0d766e',
  tealSoft: '#e8f6f4',
  tealBorder: '#9cd4cd',
  cobalt: '#2563eb',
  cobaltSoft: '#edf3ff',
  cobaltBorder: '#b7cffc',
  amber: '#d97706',
  amberSoft: '#fef6e7',
};

export function clamp01(v) {
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function easeInOutCubic(t) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutCubic(t) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeOutBack(t) {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function phaseProgress(t, start, end) {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
}

export function getActivePhaseIndex(t, phases) {
  if (!Array.isArray(phases) || phases.length === 0) return 0;
  const u = clamp01(t);
  for (let i = phases.length - 1; i >= 0; i--) {
    const start = typeof phases[i].start === 'number' ? phases[i].start : i / phases.length;
    if (u >= start - 1e-6) return i;
  }
  return 0;
}

// High-craft 2D math canvas drawing helpers (virtual coordinates: 720 x 340)
export const STAGE_W = 720;
export const STAGE_H = 340;

export function createDrawHelpers(ctx, W = STAGE_W, H = STAGE_H) {
  const clear = (bg = PALETTE.bg) => {
    ctx.save();
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  };

  const roundRect = (x, y, w, h, r = 8) => {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  };

  const box = (x, y, w, h, { fill = '#ffffff', stroke = PALETTE.gridStrong, lineWidth = 1.4, r = 10 } = {}) => {
    ctx.save();
    roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke && lineWidth > 0) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  };

  const measureWithPrimes = (rawStr, baseFont, primeFont) => {
    const s = String(rawStr);
    if (!/[′″]/.test(s)) {
      ctx.font = baseFont;
      return ctx.measureText(s).width;
    }
    let total = 0;
    for (const seg of s.split(/(″|′)/g)) {
      if (!seg) continue;
      if (seg === '′' || seg === '″') {
        ctx.font = primeFont;
        total += ctx.measureText(seg === '″' ? '′′' : '′').width;
      } else {
        ctx.font = baseFont;
        total += ctx.measureText(seg).width;
      }
    }
    return total;
  };

  const drawTextWithPrimes = (rawStr, x, y, baseFont, size, align, baseline) => {
    const s = String(rawStr);
    const primeFont = `400 ${Math.max(8, Math.round(size * 0.76))}px "KaTeX_Main", "STIX Two Math", serif`;
    if (!/[′″]/.test(s)) {
      ctx.font = baseFont;
      ctx.textAlign = align;
      ctx.textBaseline = baseline;
      ctx.fillText(s, x, y);
      return;
    }
    const totalW = measureWithPrimes(s, baseFont, primeFont);
    let curX = align === 'center' ? x - totalW / 2 : align === 'right' || align === 'end' ? x - totalW : x;
    ctx.textAlign = 'left';
    ctx.textBaseline = baseline;
    const primeLift = -size * 0.28;
    for (const seg of s.split(/(″|′)/g)) {
      if (!seg) continue;
      if (seg === '′' || seg === '″') {
        const glyph = seg === '″' ? '′′' : '′';
        ctx.font = primeFont;
        ctx.fillText(glyph, curX, y + primeLift);
        curX += ctx.measureText(glyph).width;
      } else {
        ctx.font = baseFont;
        ctx.fillText(seg, curX, y);
        curX += ctx.measureText(seg).width;
      }
    }
  };

  const text = (str, x, y, {
    size = 13,
    weight = '600',
    color = PALETTE.ink,
    align = 'center',
    baseline = 'middle',
    mono = false,
  } = {}) => {
    ctx.save();
    const baseFont = `${weight} ${size}px ${mono ? '"IBM Plex Mono", ui-monospace, monospace' : '"Manrope", -apple-system, sans-serif'}`;
    ctx.fillStyle = color;
    drawTextWithPrimes(str, x, y, baseFont, size, align, baseline);
    ctx.restore();
  };

  const dot = (x, y, r = 5, fill = PALETTE.copper, stroke = '#ffffff', strokeWidth = 2) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke && strokeWidth > 0) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = strokeWidth;
      ctx.stroke();
    }
    ctx.restore();
  };

  const line = (x1, y1, x2, y2, { color = PALETTE.ink, width = 2, dash = null, cap = 'round', alpha = 1 } = {}) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  };

  const arrow = (x1, y1, x2, y2, { color = PALETTE.copper, width = 2.4, head = 9, dash = null, alpha = 1 } = {}) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1) return;
    const ux = dx / len;
    const uy = dy / len;
    const endX = x2 - ux * Math.min(head * 0.65, len * 0.4);
    const endY = y2 - uy * Math.min(head * 0.65, len * 0.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.setLineDash([]);
    const angle = Math.atan2(dy, dx);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(angle - 0.42), y2 - head * Math.sin(angle - 0.42));
    ctx.lineTo(x2 - head * Math.cos(angle + 0.42), y2 - head * Math.sin(angle + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const curveArrow = (x1, y1, cx, cy, x2, y2, { color = PALETTE.copper, width = 2.2, head = 8, dash = null, alpha = 1 } = {}) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    const angle = Math.atan2(y2 - cy, x2 - cx);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(angle - 0.42), y2 - head * Math.sin(angle - 0.42));
    ctx.lineTo(x2 - head * Math.cos(angle + 0.42), y2 - head * Math.sin(angle + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const gridPlane = (rect, xRange, yRange, { stepX = 1, stepY = 1, showLabels = true, labelX = 'x', labelY = 'y' } = {}) => {
    const { x, y, w, h } = rect;
    const toX = (vx) => x + ((vx - xRange[0]) / (xRange[1] - xRange[0])) * w;
    const toY = (vy) => y + h - ((vy - yRange[0]) / (yRange[1] - yRange[0])) * h;

    ctx.save();
    box(x, y, w, h, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, lineWidth: 1.1, r: 10 });
    ctx.beginPath();
    roundRect(x, y, w, h, 10);
    ctx.clip();

    // Grid lines
    ctx.strokeStyle = PALETTE.grid;
    ctx.lineWidth = 1;
    const startX = Math.ceil(xRange[0] / stepX) * stepX;
    for (let vx = startX; vx <= xRange[1] + 1e-6; vx += stepX) {
      const px = toX(vx);
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px, y + h);
      ctx.stroke();
    }
    const startY = Math.ceil(yRange[0] / stepY) * stepY;
    for (let vy = startY; vy <= yRange[1] + 1e-6; vy += stepY) {
      const py = toY(vy);
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }

    // Axes
    const axY = toY(0);
    const axX = toX(0);
    if (axY >= y && axY <= y + h) {
      line(x + 4, axY, x + w - 4, axY, { color: '#7d8499', width: 1.5 });
      if (showLabels) {
        text(labelX, x + w - 12, axY - 12, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });
      }
    }
    if (axX >= x && axX <= x + w) {
      line(axX, y + h - 4, axX, y + 4, { color: '#7d8499', width: 1.5 });
      if (showLabels) {
        text(labelY, axX + 12, y + 14, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });
      }
    }

    if (showLabels) {
      for (let vx = startX; vx <= xRange[1] + 1e-6; vx += stepX) {
        if (Math.abs(vx) < 1e-6) continue;
        const px = toX(vx);
        if (px > x + 16 && px < x + w - 18 && axY >= y + 6 && axY <= y + h - 16) {
          text(Number.isInteger(vx) ? vx : vx.toFixed(1), px, axY + 13, {
            size: 10,
            weight: '500',
            color: PALETTE.mutedLight,
            mono: true,
          });
        }
      }
    }

    ctx.restore();
    return { toX, toY, rect, xRange, yRange };
  };

  const plotFn = (plane, fn, { color = PALETTE.inkDark, width = 2.4, samples = 200, xMin = null, xMax = null, dash = null, alpha = 1 } = {}) => {
    const { rect, toX, toY, xRange, yRange } = plane;
    const lo = xMin !== null ? xMin : xRange[0];
    const hi = xMax !== null ? xMax : xRange[1];
    ctx.save();
    ctx.beginPath();
    roundRect(rect.x, rect.y, rect.w, rect.h, 10);
    ctx.clip();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash);
    let started = false;
    let prevY = null;
    for (let i = 0; i <= samples; i++) {
      const vx = lo + (i / samples) * (hi - lo);
      const vy = fn(vx);
      if (!Number.isFinite(vy) || vy < yRange[0] - (yRange[1] - yRange[0]) * 2 || vy > yRange[1] + (yRange[1] - yRange[0]) * 2) {
        started = false;
        prevY = null;
        continue;
      }
      const px = toX(vx);
      const py = toY(vy);
      if (prevY !== null && Math.abs(py - prevY) > rect.h * 0.9) {
        started = false;
      }
      if (!started) {
        ctx.beginPath();
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
      prevY = py;
      if (i === samples || !Number.isFinite(fn(lo + ((i + 1) / samples) * (hi - lo)))) {
        ctx.stroke();
      }
    }
    ctx.stroke();
    ctx.restore();
  };

  const numberLine = (x1, x2, y, minV, maxV, { step = 1, highlightZero = true } = {}) => {
    const toX = (v) => x1 + ((v - minV) / (maxV - minV)) * (x2 - x1);
    line(x1 - 10, y, x2 + 12, y, { color: PALETTE.inkDark, width: 2 });
    arrow(x2 + 4, y, x2 + 16, y, { color: PALETTE.inkDark, width: 2, head: 7 });
    for (let v = Math.ceil(minV / step) * step; v <= maxV + 1e-6; v += step) {
      const px = toX(v);
      const isZero = Math.abs(v) < 1e-6;
      line(px, y - (isZero && highlightZero ? 8 : 5), px, y + (isZero && highlightZero ? 8 : 5), {
        color: isZero && highlightZero ? PALETTE.copper : PALETTE.muted,
        width: isZero && highlightZero ? 2.2 : 1.4,
      });
      text(Number.isInteger(v) ? v : v.toFixed(1), px, y + 20, {
        size: 11,
        weight: isZero && highlightZero ? '700' : '500',
        color: isZero && highlightZero ? PALETTE.copperDark : PALETTE.muted,
        mono: true,
      });
    }
    return { toX, y };
  };

  const badge = (str, x, y, { bg = PALETTE.copperSoft, border = PALETTE.copperBorder, color = PALETTE.copperDark, size = 12, mono = false, padX = 10, h = 26 } = {}) => {
    ctx.save();
    const baseFont = `700 ${size}px ${mono ? '"IBM Plex Mono", ui-monospace, monospace' : '"Manrope", -apple-system, sans-serif'}`;
    const primeFont = `400 ${Math.max(8, Math.round(size * 0.76))}px "KaTeX_Main", "STIX Two Math", serif`;
    const w = Math.max(40, measureWithPrimes(String(str), baseFont, primeFont) + padX * 2);
    box(x - w / 2, y - h / 2, w, h, { fill: bg, stroke: border, lineWidth: 1.2, r: 7 });
    ctx.fillStyle = color;
    drawTextWithPrimes(str, x, y + 0.5, baseFont, size, 'center', 'middle');
    ctx.restore();
  };

  return {
    W,
    H,
    ctx,
    clear,
    roundRect,
    box,
    text,
    dot,
    line,
    arrow,
    curveArrow,
    gridPlane,
    plotFn,
    numberLine,
    badge,
  };
}

// Registry of lesson animation modules (populated by visual-registry.js)
const ANIM_PROVIDERS = [];

export function registerAnimationProvider(providerFn) {
  ANIM_PROVIDERS.push(providerFn);
}

export function getLessonAnimationSpec(lessonId, lang = 'bg') {
  for (const provider of ANIM_PROVIDERS) {
    const spec = provider(lessonId, lang);
    if (spec) return spec;
  }
  return null;
}

export function renderVisualizationMarkup(lessonId, lang, escapeHtml) {
  const spec = getLessonAnimationSpec(lessonId, lang);
  if (!spec) return '';
  const isBg = lang !== 'en';
  const pauseLbl = isBg ? 'Пауза' : 'Pause';
  const playLbl = isBg ? 'Пусни' : 'Play';
  const restartLbl = isBg ? 'Отначало' : 'Restart';
  const speedLbl = isBg ? 'Скорост' : 'Speed';
  const scrubLbl = isBg ? 'Времева линия на анимацията' : 'Animation timeline';
  const firstPhase = spec.phases?.[0]?.label || '';

  return `
    <div class="mm-viz-card" data-viz-lesson="${escapeHtml(lessonId)}" data-playing="true">
      <div class="mm-viz-head">
        <div class="mm-viz-title">${formatHtmlPrimes(escapeHtml(spec.title))}</div>
        <div class="mm-viz-phase-counter" id="mm-viz-step-indicator">1 / ${Math.max(1, spec.phases?.length || 1)}</div>
      </div>
      <div class="mm-viz-stage">
        <canvas
          class="mm-viz-canvas"
          id="mm-viz-canvas"
          width="${STAGE_W}"
          height="${STAGE_H}"
          role="img"
          aria-label="${escapeHtml(spec.title)}"
        ></canvas>
      </div>
      <div class="mm-viz-caption" id="mm-viz-caption">${formatHtmlPrimes(escapeHtml(firstPhase))}</div>
      <div class="mm-viz-controls">
        <div class="mm-viz-actions">
          <button
            type="button"
            class="mm-viz-btn mm-viz-btn-primary"
            id="mm-viz-toggle"
            data-label-play="${escapeHtml(playLbl)}"
            data-label-pause="${escapeHtml(pauseLbl)}"
            aria-label="${escapeHtml(pauseLbl)}"
          >${escapeHtml(pauseLbl)}</button>
          <button type="button" class="mm-viz-btn" id="mm-viz-restart">${escapeHtml(restartLbl)}</button>
        </div>
        <div class="mm-viz-scrub-wrap">
          <input
            type="range"
            class="mm-viz-scrubber"
            id="mm-viz-scrubber"
            min="0"
            max="1000"
            value="0"
            aria-label="${escapeHtml(scrubLbl)}"
          />
          <div class="mm-viz-ticks" aria-hidden="true">
            ${(spec.phases || [])
              .map((p, idx) => {
                const pos = Math.round(((typeof p.start === 'number' ? p.start : idx / spec.phases.length) || 0) * 100);
                return `<span class="mm-viz-tick" style="left:${pos}%"></span>`;
              })
              .join('')}
          </div>
        </div>
        <div class="mm-viz-speed" role="group" aria-label="${escapeHtml(speedLbl)}">
          <button type="button" class="mm-viz-speed-btn" data-viz-speed="0.5">0.5&times;</button>
          <button type="button" class="mm-viz-speed-btn is-active" data-viz-speed="1">1&times;</button>
          <button type="button" class="mm-viz-speed-btn" data-viz-speed="1.5">1.5&times;</button>
        </div>
      </div>
    </div>
  `;
}

export function bindVisualizationStage(lessonId, lang) {
  const spec = getLessonAnimationSpec(lessonId, lang);
  const canvas = document.getElementById('mm-viz-canvas');
  if (!spec || !canvas) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cardEl = canvas.closest('.mm-viz-card');
  const toggleBtn = document.getElementById('mm-viz-toggle');
  const restartBtn = document.getElementById('mm-viz-restart');
  const scrubber = document.getElementById('mm-viz-scrubber');
  const captionEl = document.getElementById('mm-viz-caption');
  const stepEl = document.getElementById('mm-viz-step-indicator');
  const speedBtns = Array.from(document.querySelectorAll('[data-viz-speed]'));

  const durationMs = spec.durationMs || 8500;
  const phases = Array.isArray(spec.phases) && spec.phases.length > 0 ? spec.phases : [{ start: 0, label: spec.title }];
  const reducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let progress = reducedMotion ? 0.65 : 0;
  let playing = !reducedMotion;
  let inViewport = true;
  let speed = 1;
  let rafId = null;
  let lastTs = null;
  let lastPhaseIdx = -1;
  let destroyed = false;

  const setupDpr = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(STAGE_W * dpr);
    const targetH = Math.round(STAGE_H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const syncControls = () => {
    if (toggleBtn) {
      const lbl = playing ? toggleBtn.getAttribute('data-label-pause') : toggleBtn.getAttribute('data-label-play');
      toggleBtn.textContent = lbl || (playing ? 'Pause' : 'Play');
      toggleBtn.setAttribute('aria-label', toggleBtn.textContent);
    }
    if (cardEl) {
      cardEl.setAttribute('data-playing', playing ? 'true' : 'false');
    }
  };

  const drawFrame = () => {
    if (destroyed) return;
    setupDpr();
    const helpers = createDrawHelpers(ctx, STAGE_W, STAGE_H);
    helpers.clear(PALETTE.bg);
    try {
      spec.draw(helpers, progress, lang);
    } catch {
      helpers.text(spec.title, STAGE_W / 2, STAGE_H / 2, { size: 15, color: PALETTE.muted });
    }
    if (scrubber) {
      scrubber.value = String(Math.round(progress * 1000));
    }
    const pIdx = getActivePhaseIndex(progress, phases);
    if (pIdx !== lastPhaseIdx) {
      lastPhaseIdx = pIdx;
      if (captionEl) {
        const rawLbl = phases[pIdx]?.label || '';
        const escLbl = String(rawLbl)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
        captionEl.innerHTML = formatHtmlPrimes(escLbl);
      }
      if (stepEl) stepEl.textContent = `${pIdx + 1} / ${phases.length}`;
    }
  };

  const loop = (ts) => {
    if (destroyed) return;
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(64, Math.max(0, ts - lastTs));
    lastTs = ts;
    if (playing && inViewport) {
      progress = (progress + (dt * speed) / durationMs) % 1;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
      lastTs = null;
    }
  };

  const ensureLoop = () => {
    if (destroyed) return;
    if (playing && inViewport && rafId === null) {
      lastTs = null;
      rafId = requestAnimationFrame(loop);
    }
  };

  const onToggle = () => {
    playing = !playing;
    syncControls();
    if (playing) {
      ensureLoop();
    } else if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const onRestart = () => {
    progress = 0;
    playing = true;
    syncControls();
    drawFrame();
    ensureLoop();
  };

  const onScrub = () => {
    const val = Number.parseInt(scrubber.value, 10);
    if (Number.isFinite(val)) {
      progress = clamp01(val / 1000);
      drawFrame();
    }
  };

  toggleBtn?.addEventListener('click', onToggle);
  restartBtn?.addEventListener('click', onRestart);
  scrubber?.addEventListener('input', onScrub);

  const speedHandlers = speedBtns.map((btn) => {
    const fn = () => {
      const next = Number.parseFloat(btn.getAttribute('data-viz-speed') || '1');
      if (Number.isFinite(next) && next > 0) {
        speed = next;
        speedBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      }
    };
    btn.addEventListener('click', fn);
    return [btn, fn];
  });

  let observer = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewport = entry.isIntersecting;
        if (inViewport && playing) {
          ensureLoop();
        } else if (!inViewport && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
          lastTs = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
  }

  syncControls();
  drawFrame();
  if (playing) ensureLoop();

  return () => {
    destroyed = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
    observer?.disconnect();
    toggleBtn?.removeEventListener('click', onToggle);
    restartBtn?.removeEventListener('click', onRestart);
    scrubber?.removeEventListener('input', onScrub);
    speedHandlers.forEach(([btn, fn]) => btn.removeEventListener('click', fn));
  };
}
