// Live Animated Visualizations for Analysis & Calculus (all 16 lessons: Functions, Differential, Integral)
import {
  PALETTE,
  clamp01,
  lerp,
  easeInOutCubic,
  phaseProgress,
} from '../visual-engine.js';

export function getAnalysisAnimation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Functions and Graphs (Live Input x -> f(x) Projection Scanner)
  if (lessonId === 'functions-and-graphs') {
    return {
      title: bg ? 'Функцията като машина: всеки вход x дава точно един изход f(x)' : 'Function mapping: every input x yields exactly one output f(x)',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Вертикалната линия пресича графиката най-много веднъж за всяко x.' : 'The vertical scanner meets the graph at most once for every x.' },
        { start: 0.5, label: bg ? 'Всяка точка (x, f(x)) свързва входа от оста Ox с резултата по оста Oy.' : 'Each point (x, f(x)) links input x on the x-axis to output f(x) on the y-axis.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3, 3.5], [-2.5, 3.5], { stepX: 1, stepY: 1 });
        const f = (x) => 0.35 * x * x * x - 0.9 * x + 0.6;
        d.plotFn(plane, f, { color: PALETTE.inkDark, width: 2.8 });

        const xVal = lerp(-2.4, 2.6, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const yVal = f(xVal);
        const px = plane.toX(xVal), py = plane.toY(yVal);
        const axX = plane.toX(0), axY = plane.toY(0);

        d.line(px, 28, px, 308, { color: PALETTE.tealBorder, width: 1.4, dash: [4, 4] });
        d.arrow(px, axY, px, py, { color: PALETTE.teal, width: 2.4 });
        d.arrow(px, py, axX, py, { color: PALETTE.copper, width: 2.4 });
        d.dot(px, axY, 5.5, PALETTE.teal, '#ffffff', 1.8);
        d.dot(px, py, 7.5, PALETTE.inkDark, '#ffffff', 2);
        d.dot(axX, py, 5.5, PALETTE.copper, '#ffffff', 1.8);

        d.badge(`x = ${xVal.toFixed(2)}  →  f(x) = ${yVal.toFixed(2)}`, 510, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13, h: 28 });
      },
    };
  }

  // 2. Limits and Continuity (Animated Epsilon-Delta Squeeze!)
  if (lessonId === 'limits-and-continuity') {
    return {
      title: bg ? 'Живо ε-δ свиване: колкото по-тесен е ε-коридорът, толкова по-близо е x до x₀' : 'Live ε-δ squeeze: narrowing ε tightens δ around x₀',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Задаваме желана точност ε около границата L = 2 (меден коридор).' : 'Choose target tolerance ε around limit L = 2 (copper band).' },
        { start: 0.48, label: bg ? 'Намираме δ-околност около x₀ = 1, в която кривата остава изцяло вътре в ε.' : 'Find a δ-neighborhood around x₀ = 1 keeping the curve strictly inside ε.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-0.5, 3.2], [0, 4.2], { stepX: 0.5, stepY: 1 });
        // f(x) = (x^2 - 1)/(x - 1) = x + 1 with removable hole at x = 1, L = 2
        const f = (x) => x + 1;
        const eps = lerp(0.95, 0.2, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const delta = eps;

        // Horizontal epsilon band
        const yTop = plane.toY(2 + eps), yBot = plane.toY(2 - eps);
        d.box(58, yTop, 604, yBot - yTop, { fill: 'rgba(224,109,56,0.13)', stroke: PALETTE.copper, lineWidth: 1.2, r: 0 });
        // Vertical delta band
        const xL = plane.toX(1 - delta), xR = plane.toX(1 + delta);
        d.box(xL, 28, xR - xL, 280, { fill: 'rgba(13,118,110,0.12)', stroke: PALETTE.teal, lineWidth: 1.2, r: 0 });

        d.plotFn(plane, f, { color: PALETTE.inkDark, width: 2.8 });
        // Removable hole at (1, 2)
        d.dot(plane.toX(1), plane.toY(2), 6.5, '#ffffff', PALETTE.copper, 2.6);

        // Two points approaching x=1 from left and right
        const xLeft = 1 - delta * 0.72;
        const xRight = 1 + delta * 0.72;
        d.dot(plane.toX(xLeft), plane.toY(f(xLeft)), 5.5, PALETTE.teal, '#ffffff', 1.8);
        d.dot(plane.toX(xRight), plane.toY(f(xRight)), 5.5, PALETTE.teal, '#ffffff', 1.8);

        d.badge(`ε = ${eps.toFixed(2)}   ⇒   δ = ${delta.toFixed(2)}   |   lim f(x) = 2`, 470, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 3. Asymptotes and Limits at Infinity
  if (lessonId === 'asymptotes-and-limits-at-infinity') {
    return {
      title: bg ? 'Асимптоти на f(x) = 2x / (x − 1): вертикална x = 1 и хоризонтална y = 2' : 'Asymptotes of f(x) = 2x / (x − 1): vertical x = 1 and horizontal y = 2',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При x → ∞ точката се притиска все по-плътно към хоризонталната асимптота y = 2.' : 'As x → ∞ the curve hugs the horizontal asymptote y = 2.' },
        { start: 0.5, label: bg ? 'При x → 1⁺ функцията излита към +∞ покрай вертикалната асимптота x = 1.' : 'As x → 1⁺ the function shoots to +∞ along vertical asymptote x = 1.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-5, 9], [-4, 8], { stepX: 2, stepY: 2 });
        const f = (x) => (Math.abs(x - 1) < 0.05 ? NaN : (2 * x) / (x - 1));

        // Asymptotes
        d.line(58, plane.toY(2), 662, plane.toY(2), { color: PALETTE.teal, width: 2, dash: [6, 5] });
        d.line(plane.toX(1), 28, plane.toX(1), 308, { color: PALETTE.copper, width: 2, dash: [6, 5] });
        d.text('y = 2', 626, plane.toY(2) - 12, { size: 12, color: PALETTE.teal, mono: true });
        d.text('x = 1', plane.toX(1) + 24, 46, { size: 12, color: PALETTE.copperDark, mono: true });

        d.plotFn(plane, f, { color: PALETTE.inkDark, width: 2.8, samples: 300 });

        const xPos = lerp(1.38, 8.6, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const yPos = f(xPos);
        d.dot(plane.toX(xPos), plane.toY(yPos), 7.5, PALETTE.copper, '#ffffff', 2);
        d.badge(`x = ${xPos.toFixed(2)}   |   f(x) = ${yPos.toFixed(2)} → 2`, 494, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 4. Infinite Series and Convergence (Geometric Square Filling to 1!)
  if (lessonId === 'infinite-series-and-convergence') {
    return {
      title: bg ? 'Сходимост на Σ (1/2)ⁿ = 1: безкрайно много парчета запълват точно 1 квадрат' : 'Convergence of Σ (1/2)ⁿ = 1: infinitely many slices fill exact area 1',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Добавяме 1/2, след това 1/4, 1/8, 1/16 — всеки член взима половината от остатъка.' : 'Add 1/2, then 1/4, 1/8, 1/16 — each term takes half of what remains.' },
        { start: 0.55, label: bg ? 'Частичните суми Sₙ = 1 − 1/2ⁿ се приближават безкрайно близо до 1.' : 'Partial sums Sₙ = 1 − 1/2ⁿ climb monotonically toward limit 1.' },
      ],
      draw(d, t) {
        const sx = 64, sy = 44, S = 236;
        d.box(sx, sy, S, S, { fill: PALETTE.surface, stroke: PALETTE.inkDark, lineWidth: 2, r: 4 });

        const pieces = [
          { x: 0, y: 0, w: 0.5, h: 1, lbl: '1/2', col: PALETTE.tealSoft, st: PALETTE.teal },
          { x: 0.5, y: 0, w: 0.5, h: 0.5, lbl: '1/4', col: PALETTE.copperSoft, st: PALETTE.copper },
          { x: 0.5, y: 0.5, w: 0.25, h: 0.5, lbl: '1/8', col: '#eef4ff', st: PALETTE.cobalt },
          { x: 0.75, y: 0.5, w: 0.25, h: 0.25, lbl: '1/16', col: PALETTE.tealSoft, st: PALETTE.teal },
          { x: 0.75, y: 0.75, w: 0.125, h: 0.25, lbl: '', col: PALETTE.copperSoft, st: PALETTE.copper },
          { x: 0.875, y: 0.75, w: 0.125, h: 0.125, lbl: '', col: '#eef4ff', st: PALETTE.cobalt },
          { x: 0.875, y: 0.875, w: 0.0625, h: 0.125, lbl: '', col: PALETTE.tealSoft, st: PALETTE.teal },
        ];
        const count = Math.min(pieces.length, Math.floor(phaseProgress(t, 0.04, 0.9) * pieces.length) + 1);
        let sum = 0;
        for (let i = 0; i < count; i++) {
          const pc = pieces[i];
          sum += Math.pow(0.5, i + 1);
          d.box(sx + pc.x * S, sy + pc.y * S, pc.w * S, pc.h * S, { fill: pc.col, stroke: pc.st, lineWidth: 1.6, r: 2 });
          if (pc.lbl) d.text(pc.lbl, sx + (pc.x + pc.w / 2) * S, sy + (pc.y + pc.h / 2) * S, { size: 13, weight: '700', color: pc.st, mono: true });
        }

        // Right: partial sum ladder approaching y = 1
        const plane = d.gridPlane({ x: 344, y: 44, w: 330, h: 236 }, [0, 8], [0, 1.15], { stepX: 1, stepY: 0.25, labelX: 'n', labelY: 'Sₙ' });
        d.line(346, plane.toY(1), 672, plane.toY(1), { color: PALETTE.copper, width: 1.8, dash: [5, 4] });
        let prev = null;
        for (let k = 1; k <= count; k++) {
          const sVal = 1 - Math.pow(0.5, k);
          const pt = [plane.toX(k), plane.toY(sVal)];
          if (prev) d.line(prev[0], prev[1], pt[0], pt[1], { color: PALETTE.teal, width: 2.4 });
          d.dot(pt[0], pt[1], 5.5, PALETTE.teal, '#ffffff', 1.8);
          prev = pt;
        }
        d.badge(`S_${count} = ${sum.toFixed(4)}  →  1`, 360, 310, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13, h: 26 });
      },
    };
  }

  // 5. Fourier Series and Harmonics (Live Rotating Epicycles Drawing a Square Wave!)
  if (lessonId === 'fourier-series-and-harmonics') {
    return {
      title: bg ? 'Въртящи се епицикли на Фурие изписват правоъгълна вълна' : 'Rotating Fourier epicycles tracing a square wave',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Четири въртящи се окръжности с нечетни честоти ω, 3ω, 5ω и 7ω се събират.' : 'Four spinning circles at odd harmonics ω, 3ω, 5ω, and 7ω add tip-to-tail.' },
        { start: 0.5, label: bg ? 'Върхът на последното рамо рисува правоъгълната вълна от чисти синусоиди!' : 'The final tip traces a crisp square wave purely out of circular motion!' },
      ],
      draw(d, t) {
        const cx0 = 158, cy0 = 172;
        const baseR = 68;
        const theta = t * Math.PI * 2;
        const harmonics = [1, 3, 5, 7];
        const cols = [PALETTE.inkDark, PALETTE.teal, PALETTE.cobalt, PALETTE.copper];

        let x = cx0, y = cy0;
        harmonics.forEach((n, idx) => {
          const r = baseR * (4 / (Math.PI * n)) * 0.72;
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.arc(x, y, r, 0, Math.PI * 2);
          d.ctx.strokeStyle = PALETTE.gridStrong;
          d.ctx.lineWidth = 1.4;
          d.ctx.stroke();
          d.ctx.restore();

          const nx = x + r * Math.cos(n * theta);
          const ny = y - r * Math.sin(n * theta);
          d.line(x, y, nx, ny, { color: cols[idx], width: 2.2 });
          d.dot(nx, ny, 3.5, cols[idx], null, 0);
          x = nx;
          y = ny;
        });

        // Wave trace panel on right
        const wx0 = 310, wx1 = 682, ww = wx1 - wx0;
        d.box(wx0 - 8, 46, ww + 16, 252, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 10 });
        d.line(wx0, cy0, wx1, cy0, { color: PALETTE.gridStrong, width: 1.3 });

        d.ctx.save();
        d.ctx.beginPath();
        const N = 160;
        for (let i = 0; i <= N; i++) {
          const ph = theta - (i / N) * Math.PI * 2;
          let wy = 0;
          for (const n of harmonics) wy += baseR * (4 / (Math.PI * n)) * 0.72 * Math.sin(n * ph);
          const px = wx0 + (i / N) * ww;
          const py = cy0 - wy;
          if (i === 0) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        }
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.8;
        d.ctx.stroke();
        d.ctx.restore();

        d.line(x, y, wx0, y, { color: PALETTE.copper, width: 1.6, dash: [4, 4] });
        d.dot(x, y, 6.5, PALETTE.copper, '#ffffff', 2);
        d.dot(wx0, y, 6.5, PALETTE.copper, '#ffffff', 2);
        d.badge('f(t) ≈ (4/π) [ sin(t) + ⅓sin(3t) + ⅕sin(5t) + ⅐sin(7t) ]', 360, 24, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12, h: 26 });
      },
    };
  }

  // 6. Derivatives (Secant Line Morphing into Tangent Line as h -> 0!)
  if (lessonId === 'derivatives') {
    return {
      title: bg ? 'Секущата се превръща в допирателна при h → 0' : 'Secant line morphing into the tangent line as h → 0',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Секущата през P(1, 1) и Q(1 + h, f(1 + h)) измерва средната скорост Δy/Δx.' : 'The secant through P(1, 1) and Q(1 + h, f(1 + h)) measures average slope Δy/Δx.' },
        { start: 0.45, label: bg ? 'Точката Q се плъзга по параболата към P и стъпката h клони към 0.' : 'Point Q glides down the parabola toward P as step h shrinks toward 0.' },
        { start: 0.78, label: bg ? 'В границата секущата съвпада с допирателната: f′(1) = 2.' : 'In the limit, the secant locks onto the tangent line: f′(1) = 2.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-0.5, 3.6], [-0.5, 9.5], { stepX: 1, stepY: 2 });
        const f = (x) => x * x;
        d.plotFn(plane, f, { color: PALETTE.inkDark, width: 2.8 });

        const x0 = 1, y0 = 1;
        const h = lerp(1.9, 0.02, easeInOutCubic(Math.sin(t * Math.PI)));
        const x1 = x0 + h, y1 = f(x1);
        const slope = (y1 - y0) / h;

        // True tangent guide at x0=1: y = 2x - 1
        d.plotFn(plane, (x) => 2 * (x - 1) + 1, { color: PALETTE.tealBorder, width: 2, dash: [5, 4] });
        // Moving secant line
        d.plotFn(plane, (x) => y0 + slope * (x - x0), { color: PALETTE.copper, width: 2.8 });

        // Triangle legs dx, dy
        d.line(plane.toX(x0), plane.toY(y0), plane.toX(x1), plane.toY(y0), { color: PALETTE.teal, width: 2 });
        d.line(plane.toX(x1), plane.toY(y0), plane.toX(x1), plane.toY(y1), { color: PALETTE.cobalt, width: 2 });

        d.dot(plane.toX(x0), plane.toY(y0), 7, PALETTE.inkDark, '#ffffff', 2);
        d.dot(plane.toX(x1), plane.toY(y1), 7, PALETTE.copper, '#ffffff', 2);

        d.badge(`h = ${h.toFixed(2)}   |   Δy / Δx = ${slope.toFixed(2)}   →   f′(1) = 2.00`, 278, 54, {
          bg: h < 0.12 ? PALETTE.teal : PALETTE.inkDark,
          border: 'transparent',
          color: '#ffffff',
          mono: true,
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 7. Differentiation Rules & Chain Rule (Coupled Rates of Change!)
  if (lessonId === 'differentiation-rules-and-chain-rule') {
    return {
      title: bg ? 'Верижно правило: скоростта dy/dx е произведение от скоростите du/dx · dy/du' : 'Chain rule: coupled rate dy/dx = (dy/du) · (du/dx)',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Промяната dx задвижва вътрешната променлива u = 2x със скорост 2×.' : 'Input dx drives inner variable u = 2x at 2× speed.' },
        { start: 0.5, label: bg ? 'На свой ред u задвижва y = u² със скорост 2u, затова общата скорост е 2u · 2 = 8x.' : 'In turn u drives y = u² at rate 2u, so total rate is 2u · 2 = 8x.' },
      ],
      draw(d, t) {
        const xVal = 0.5 + 1.5 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const uVal = 2 * xVal;
        const yVal = uVal * uVal;

        const drawGear = (cx, cy, r, ang, label, valText, col) => {
          d.ctx.save();
          d.ctx.translate(cx, cy);
          d.ctx.rotate(ang);
          d.ctx.beginPath();
          d.ctx.arc(0, 0, r, 0, Math.PI * 2);
          d.ctx.fillStyle = PALETTE.surface;
          d.ctx.fill();
          d.ctx.strokeStyle = col;
          d.ctx.lineWidth = 3;
          d.ctx.stroke();
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            d.line(Math.cos(a) * (r - 8), Math.sin(a) * (r - 8), Math.cos(a) * (r + 5), Math.sin(a) * (r + 5), { color: col, width: 3 });
          }
          d.ctx.restore();
          d.text(label, cx, cy - 10, { size: 13, weight: '700', color: col, mono: true });
          d.text(valText, cx, cy + 12, { size: 14, weight: '700', color: PALETTE.inkDark, mono: true });
        };

        drawGear(140, 166, 56, xVal * 2.2, 'x', xVal.toFixed(2), PALETTE.inkDark);
        d.arrow(212, 166, 286, 166, { color: PALETTE.teal, width: 2.6 });
        d.text('du/dx = 2', 249, 146, { size: 12, weight: '700', color: PALETTE.teal, mono: true });

        drawGear(360, 166, 62, -uVal * 2.2, 'u = 2x', uVal.toFixed(2), PALETTE.teal);
        d.arrow(436, 166, 504, 166, { color: PALETTE.copper, width: 2.6 });
        d.text(`dy/du = ${(2 * uVal).toFixed(1)}`, 470, 146, { size: 12, weight: '700', color: PALETTE.copperDark, mono: true });

        drawGear(580, 166, 66, yVal * 0.7, 'y = u²', yVal.toFixed(1), PALETTE.copper);

        d.badge(`dy/dx = (${(2 * uVal).toFixed(1)}) · 2 = ${(4 * uVal).toFixed(1)} = 8x`, 360, 296, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 30 });
      },
    };
  }

  // 8. Extrema, Concavity and Optimization (Rolling Tangent Across Max, Inflection & Min!)
  if (lessonId === 'extrema-concavity-and-optimization') {
    return {
      title: bg ? 'Допирателната обхожда f(x) = x³ − 3x: максимум, инфлексия и минимум' : 'Sliding tangent on f(x) = x³ − 3x: max, inflection, and min',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При x = −1 наклонът става 0 (f′ = 0, f″ < 0): локален максимум.' : 'At x = −1 slope hits 0 (f′ = 0, f″ < 0): local maximum.' },
        { start: 0.45, label: bg ? 'При x = 0 кривината се обръща (f″ = 0): инфлексна точка.' : 'At x = 0 concavity flips (f″ = 0): inflection point.' },
        { start: 0.74, label: bg ? 'При x = +1 наклонът отново е 0 (f′ = 0, f″ > 0): локален минимум.' : 'At x = +1 slope is 0 again (f′ = 0, f″ > 0): local minimum.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-2.4, 2.4], [-3.2, 3.2], { stepX: 1, stepY: 1 });
        const f = (x) => x * x * x - 3 * x;
        const fp = (x) => 3 * x * x - 3;
        const fpp = (x) => 6 * x;
        d.plotFn(plane, f, { color: PALETTE.inkDark, width: 2.8 });

        // Key points
        d.dot(plane.toX(-1), plane.toY(2), 5.5, PALETTE.copper, '#ffffff', 1.8);
        d.dot(plane.toX(0), plane.toY(0), 5.5, PALETTE.cobalt, '#ffffff', 1.8);
        d.dot(plane.toX(1), plane.toY(-2), 5.5, PALETTE.teal, '#ffffff', 1.8);

        const x = lerp(-1.85, 1.85, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const y = f(x);
        const m = fp(x);
        const c = fpp(x);

        // Local tangent segment
        d.plotFn(plane, (u) => y + m * (u - x), {
          xMin: x - 0.75,
          xMax: x + 0.75,
          color: Math.abs(m) < 0.28 ? PALETTE.teal : PALETTE.copper,
          width: 3,
        });
        d.dot(plane.toX(x), plane.toY(y), 8, Math.abs(m) < 0.28 ? PALETTE.teal : PALETTE.copper, '#ffffff', 2.2);

        const tag = Math.abs(x + 1) < 0.18 ? (bg ? 'Локален максимум' : 'Local max')
          : Math.abs(x - 1) < 0.18 ? (bg ? 'Локален минимум' : 'Local min')
            : Math.abs(x) < 0.18 ? (bg ? 'Инфлексна точка' : 'Inflection point')
              : m > 0 ? (bg ? 'Нараства (f′ > 0)' : 'Increasing (f′ > 0)') : (bg ? 'Намалява (f′ < 0)' : 'Decreasing (f′ < 0)');
        d.badge(`f′(${x.toFixed(1)}) = ${m.toFixed(1)},  f″ = ${c.toFixed(1)}  |  ${tag}`, 464, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12, h: 28 });
      },
    };
  }

  // 9. Mean Value Theorem and L'Hopital (Parallel Secant Lift!)
  if (lessonId === 'mean-value-theorem-and-lhopital') {
    return {
      title: bg ? 'Теорема на Лагранж: секущата се плъзга успоредно до допир в точка c' : 'Mean Value Theorem: lifting the chord parallel until it kisses point c',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Свързваме краищата A и B със секуща — нейният наклон е средната скорост.' : 'Join endpoints A and B by a chord representing average rate of change.' },
        { start: 0.45, label: bg ? 'Плъзгаме секущата успоредно нагоре, докато остане една последна точка на допир c.' : 'Lift the chord parallel upward until one last tangent point c remains.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-0.5, 4.5], [-0.5, 4.2], { stepX: 1, stepY: 1 });
        // Smooth concave arc f(x) = -0.35(x-2)^2 + 3.2 + 0.35x -> at a=0.5, b=3.8
        const f = (x) => -0.45 * (x - 2) * (x - 2) + 2.8 + 0.35 * x;
        const a = 0.4, b = 3.8;
        const m = (f(b) - f(a)) / (b - a);
        // f'(c) = -0.9(c - 2) + 0.35 = m => c = 2 + (0.35 - m)/0.9 = (a+b)/2 = 2.1
        const c = (a + b) / 2;
        const secY = (x) => f(a) + m * (x - a);
        const liftMax = f(c) - secY(c);
        const pLift = easeInOutCubic(Math.sin(t * Math.PI));

        d.plotFn(plane, f, { color: PALETTE.inkDark, width: 2.8 });
        // Base secant
        d.line(plane.toX(a), plane.toY(f(a)), plane.toX(b), plane.toY(f(b)), { color: PALETTE.teal, width: 2.4, dash: [5, 4] });
        // Lifted parallel line
        d.plotFn(plane, (x) => secY(x) + liftMax * pLift, { xMin: a - 0.2, xMax: b + 0.2, color: PALETTE.copper, width: 3 });

        d.dot(plane.toX(a), plane.toY(f(a)), 6, PALETTE.teal, '#ffffff', 2);
        d.dot(plane.toX(b), plane.toY(f(b)), 6, PALETTE.teal, '#ffffff', 2);
        if (pLift > 0.9) {
          d.dot(plane.toX(c), plane.toY(f(c)), 8, PALETTE.copper, '#ffffff', 2.2);
          d.line(plane.toX(c), plane.toY(0), plane.toX(c), plane.toY(f(c)), { color: PALETTE.copper, width: 1.6, dash: [4, 4] });
        }

        d.badge(pLift > 0.9 ? `f′(c) = ${m.toFixed(2)} = (f(b)−f(a))/(b−a)` : (bg ? 'Успоредно пренасяне на хордата...' : 'Lifting chord parallel...'), 468, 52, {
          bg: pLift > 0.9 ? PALETTE.teal : PALETTE.inkDark,
          border: 'transparent',
          color: '#ffffff',
          mono: true,
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 10. Taylor Series & Approximations (Polynomials Hugging sin(x)!)
  if (lessonId === 'taylor-series-and-approximations') {
    return {
      title: bg ? 'Полиноми на Тейлър степен 1, 3, 5, 7, 9 обгръщат sin(x)' : 'Taylor polynomials of degree 1, 3, 5, 7, 9 wrapping around sin(x)',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'P₁(x) = x е само допирателната в нулата.' : 'P₁(x) = x matches only the tangent line at the origin.' },
        { start: 0.35, label: bg ? 'Добавянето на −x³/3! и +x⁵/5! огъва полинома по първите вълни на sin(x).' : 'Adding −x³/3! and +x⁵/5! bends the polynomial onto the waves of sin(x).' },
        { start: 0.7, label: bg ? 'С всяка по-висока степен приближението обхваща все по-широк интервал.' : 'Each higher degree hugs sin(x) across a wider and wider interval.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-5.2, 5.2], [-2.2, 2.2], { stepX: 1, stepY: 1 });
        d.plotFn(plane, Math.sin, { color: PALETTE.inkDark, width: 2.8 });

        const degrees = [1, 3, 5, 7, 9];
        const idx = Math.min(degrees.length - 1, Math.floor(t * degrees.length));
        const deg = degrees[idx];

        const taylor = (x, nMax) => {
          let sum = 0;
          let term = x;
          for (let k = 0; 2 * k + 1 <= nMax; k++) {
            if (k > 0) term = (-term * x * x) / ((2 * k) * (2 * k + 1));
            sum += term;
          }
          return sum;
        };

        d.plotFn(plane, (x) => taylor(x, deg), { color: PALETTE.copper, width: 3 });
        d.dot(plane.toX(0), plane.toY(0), 6, PALETTE.teal, '#ffffff', 2);
        d.badge(`P_${deg}(x)  ≈  sin(x)`, 530, 52, { bg: PALETTE.copper, border: PALETTE.copperDark, color: '#ffffff', mono: true, size: 14, h: 30 });
      },
    };
  }

  // 11. Multivariable Calculus & Gradients (Live Gradient Ascent on Contour Map!)
  if (lessonId === 'multivariable-calculus-and-gradients') {
    return {
      title: bg ? 'Изкачване по градиента ∇f(x, y): винаги перпендикулярно на контурите' : 'Gradient ascent along ∇f(x, y): always perpendicular to contours',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Елиптичните контури са линии на еднаква височина на повърхнината f(x, y).' : 'Elliptical contours mark curves of constant elevation on surface f(x, y).' },
        { start: 0.45, label: bg ? 'Векторът на градиента ∇f сочи най-стръмното изкачване право към върха.' : 'Gradient vector ∇f points straight up the steepest path to the peak.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3.5, 3.5], [-2.2, 2.2], { stepX: 1, stepY: 1 });
        // f(x, y) = 4 - 0.5 x^2 - 1.2 y^2 -> grad = (-x, -2.4y)
        const O = [plane.toX(0), plane.toY(0)];
        const sx = plane.toX(1) - O[0], sy = O[1] - plane.toY(1);
        for (const r of [0.5, 1.0, 1.6, 2.2, 2.9]) {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.ellipse(O[0], O[1], r * sx, (r / Math.sqrt(2.4)) * sy, 0, 0, Math.PI * 2);
          d.ctx.strokeStyle = PALETTE.tealBorder;
          d.ctx.lineWidth = 1.6;
          d.ctx.stroke();
          d.ctx.restore();
        }
        d.dot(O[0], O[1], 6, PALETTE.teal, '#ffffff', 2);
        d.text('MAX', O[0], O[1] - 14, { size: 11, weight: '700', color: PALETTE.teal, mono: true });

        // Gradient ascent trajectory from (-2.6, -1.5)
        const sMax = phaseProgress(t, 0.04, 0.92) * 2.2;
        d.ctx.save();
        d.ctx.beginPath();
        let cx = -2.6, cy = -1.5;
        for (let i = 0; i <= 60; i++) {
          const s = (i / 60) * sMax;
          cx = -2.6 * Math.exp(-s);
          cy = -1.5 * Math.exp(-2.4 * s);
          const px = plane.toX(cx), py = plane.toY(cy);
          if (i === 0) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        }
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.8;
        d.ctx.stroke();
        d.ctx.restore();

        const gx = -cx, gy = -2.4 * cy;
        const gLen = Math.hypot(gx, gy) || 1;
        const px = plane.toX(cx), py = plane.toY(cy);
        d.arrow(px, py, plane.toX(cx + (gx / gLen) * 0.85), plane.toY(cy + (gy / gLen) * 0.85), { color: PALETTE.inkDark, width: 2.8 });
        d.dot(px, py, 7, PALETTE.copper, '#ffffff', 2);

        d.badge(`∇f = (${gx.toFixed(1)}, ${gy.toFixed(1)})  ⊥ контур`, 504, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 12. Definite Integrals (Riemann Sum Refinement N = 4 -> 8 -> 16 -> 48!)
  if (lessonId === 'definite-integrals') {
    return {
      title: bg ? 'Риманови суми: при N → ∞ правоъгълниците запълват точното лице под кривата' : 'Riemann sums: as N → ∞ rectangles melt into exact area under the curve',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'С N = 4 широки правоъгълника стъпаловидната грешка е видима.' : 'With N = 4 wide rectangles the staircase error is clearly visible.' },
        { start: 0.42, label: bg ? 'Удвояваме броя правоъгълници (8, 16, 32): празнините изчезват бързо.' : 'Doubling the rectangles (8, 16, 32) shrinks the jagged error rapidly.' },
        { start: 0.75, label: bg ? 'В границата сумата Σ f(xᵢ)Δx става определеният интеграл ∫ f(x) dx = 4.00.' : 'In the limit Σ f(xᵢ)Δx becomes the definite integral ∫ f(x) dx = 4.00.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-0.3, 3.4], [-0.4, 3.6], { stepX: 1, stepY: 1 });
        // f(x) = 3x - x^2 on [0, 3]? Integral_0^3 (3x - x^2) dx = 4.5. Let's use 0..3
        const f = (x) => 1.2 * x * (3 - x) * 0.9; // max at 1.5 -> 2.43, exact integral on [0,3] = 4.86
        const exact = 4.86;
        const counts = [4, 8, 16, 32, 64];
        const idx = Math.min(counts.length - 1, Math.floor(t * counts.length));
        const N = counts[idx];
        const dx = 3 / N;
        let approx = 0;

        for (let i = 0; i < N; i++) {
          const xm = (i + 0.5) * dx;
          const h = f(xm);
          approx += h * dx;
          const x1 = plane.toX(i * dx), x2 = plane.toX((i + 1) * dx);
          const yTop = plane.toY(h), y0 = plane.toY(0);
          d.box(x1, yTop, x2 - x1, y0 - yTop, {
            fill: 'rgba(13, 118, 110, 0.22)',
            stroke: N <= 32 ? PALETTE.teal : 'rgba(13, 118, 110, 0.45)',
            lineWidth: N <= 16 ? 1.4 : 0.7,
            r: 0,
          });
        }
        d.plotFn(plane, f, { color: PALETTE.inkDark, width: 3, xMin: 0, xMax: 3 });

        d.badge(`N = ${N}   |   Σ f(xᵢ)Δx = ${approx.toFixed(3)}   (точно: ${exact.toFixed(2)})`, 452, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 13. Indefinite Integrals & Fundamental Theorem of Calculus
  if (lessonId === 'indefinite-integrals-and-techniques') {
    return {
      title: bg ? 'Основна теорема на анализа: скоростта на растеж на площта F(x) е точно f(x)' : 'Fundamental Theorem of Calculus: area growth rate F′(x) equals f(x)',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Вляво плъзгащата се граница x натрупва площта F(x) = ∫₀ˣ f(t) dt.' : 'On the left, moving upper bound x sweeps area F(x) = ∫₀ˣ f(t) dt.' },
        { start: 0.5, label: bg ? 'Вдясно графиката на F(x) има наклон, равен точно на височината f(x).' : 'On the right, the slope of F(x) matches the exact height f(x).' },
      ],
      draw(d, t) {
        const xCur = lerp(0.15, 2.85, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const f = (u) => 0.8 * u;
        const F = (u) => 0.4 * u * u;

        // Left panel: f(t) shaded up to xCur
        const pL = d.gridPlane({ x: 34, y: 42, w: 312, h: 244 }, [0, 3.2], [0, 3], { stepX: 1, stepY: 1, labelX: 't', labelY: 'f(t)' });
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(pL.toX(0), pL.toY(0));
        d.ctx.lineTo(pL.toX(xCur), pL.toY(f(xCur)));
        d.ctx.lineTo(pL.toX(xCur), pL.toY(0));
        d.ctx.closePath();
        d.ctx.fillStyle = PALETTE.copperSoft;
        d.ctx.fill();
        d.ctx.restore();
        d.plotFn(pL, f, { color: PALETTE.inkDark, width: 2.6 });
        d.line(pL.toX(xCur), pL.toY(0), pL.toX(xCur), pL.toY(f(xCur)), { color: PALETTE.copper, width: 3 });
        d.dot(pL.toX(xCur), pL.toY(f(xCur)), 6, PALETTE.copper, '#ffffff', 2);

        // Right panel: F(x) with live tangent of slope f(x)
        const pR = d.gridPlane({ x: 374, y: 42, w: 312, h: 244 }, [0, 3.2], [0, 3.8], { stepX: 1, stepY: 1, labelX: 'x', labelY: 'F(x)' });
        d.plotFn(pR, F, { color: PALETTE.teal, width: 2.8, xMin: 0, xMax: xCur });
        const slope = f(xCur);
        d.plotFn(pR, (u) => F(xCur) + slope * (u - xCur), { xMin: xCur - 0.55, xMax: xCur + 0.55, color: PALETTE.copper, width: 2.6 });
        d.dot(pR.toX(xCur), pR.toY(F(xCur)), 7, PALETTE.teal, '#ffffff', 2);

        d.badge(`F(${xCur.toFixed(1)}) = ${F(xCur).toFixed(2)}   |   F′(${xCur.toFixed(1)}) = f(${xCur.toFixed(1)}) = ${slope.toFixed(2)}`, 360, 310, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 26 });
      },
    };
  }

  // 14. Applications of Integrals & Volumes of Revolution (Sweeping Disks!)
  if (lessonId === 'applications-of-integrals-and-volumes') {
    return {
      title: bg ? 'Обем на ротационно тяло: сума от тънки дискове π·[f(x)]²·dx' : 'Volume of revolution: sweeping circular disks π·[f(x)]²·dx',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Кривата y = √x се завърта около оста Ox и образува параболоид.' : 'Revolving y = √x around the x-axis creates a smooth paraboloid.' },
        { start: 0.45, label: bg ? 'Всеки вертикален срез е кръг с радиус r = f(x) и площ πr².' : 'Each vertical slice is a disk of radius r = f(x) and area πr².' },
      ],
      draw(d, t) {
        const ox = 112, cy = 172, len = 460, maxR = 96;
        d.line(68, cy, 646, cy, { color: PALETTE.gridStrong, width: 1.6 });

        // Top & bottom silhouette curves of y = sqrt(x)
        const drawCurve = (sign) => {
          d.ctx.save();
          d.ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const u = i / 100;
            const px = ox + u * len;
            const py = cy + sign * Math.sqrt(u) * maxR;
            if (i === 0) d.ctx.moveTo(px, py);
            else d.ctx.lineTo(px, py);
          }
          d.ctx.strokeStyle = PALETTE.inkDark;
          d.ctx.lineWidth = 2.4;
          d.ctx.stroke();
          d.ctx.restore();
        };
        drawCurve(-1);
        drawCurve(1);

        // Sweeping disks up to uCur
        const uCur = 0.08 + 0.88 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const nDisks = 14;
        for (let i = 1; i <= nDisks; i++) {
          const u = (i / nDisks) * uCur;
          const px = ox + u * len;
          const r = Math.sqrt(u) * maxR;
          const isLead = i === nDisks;
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.ellipse(px, cy, Math.max(4, r * 0.24), r, 0, 0, Math.PI * 2);
          d.ctx.fillStyle = isLead ? 'rgba(224,109,56,0.34)' : 'rgba(13,118,110,0.09)';
          d.ctx.fill();
          d.ctx.strokeStyle = isLead ? PALETTE.copper : PALETTE.tealBorder;
          d.ctx.lineWidth = isLead ? 2.6 : 1.1;
          d.ctx.stroke();
          d.ctx.restore();
        }
        const leadX = ox + uCur * len;
        const leadR = Math.sqrt(uCur) * maxR;
        d.line(leadX, cy, leadX, cy - leadR, { color: PALETTE.copper, width: 2.4 });
        d.text('r = f(x)', leadX + 34, cy - leadR / 2, { size: 12, weight: '700', color: PALETTE.copperDark, mono: true });

        const xVal = uCur * 4;
        const vol = Math.PI * 0.5 * xVal * xVal;
        d.badge(`V(0 → ${xVal.toFixed(1)}) = π ∫ x dx = ${vol.toFixed(2)}`, 360, 304, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13, h: 28 });
      },
    };
  }

  // 15. Improper Integrals and Convergence (1/x^2 vs 1/x Tail Race!)
  if (lessonId === 'improper-integrals-and-convergence') {
    return {
      title: bg ? 'Несобствен интеграл: опашката на 1/x² има крайна площ 1, а 1/x расте до ∞' : 'Improper integral: 1/x² has finite area 1 while 1/x grows without bound',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Плъзгаме горната граница b надясно към +∞.' : 'Slide upper bound b rightward toward +∞.' },
        { start: 0.5, label: bg ? '1/x² спада достатъчно бързо (∫ = 1 − 1/b → 1), докато ∫ (1/x) = ln(b) → ∞.' : '1/x² decays fast enough (area → 1), while ∫ (1/x) = ln(b) diverges to ∞.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [0.5, 10.5], [0, 1.3], { stepX: 2, stepY: 0.25 });
        const b = lerp(1.3, 10.2, phaseProgress(t, 0.04, 0.92));

        // Shade 1/x (copper) and 1/x^2 (teal) from 1 to b
        const shade = (fn, fill) => {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.moveTo(plane.toX(1), plane.toY(0));
          for (let i = 0; i <= 80; i++) {
            const x = 1 + (i / 80) * (b - 1);
            d.ctx.lineTo(plane.toX(x), plane.toY(fn(x)));
          }
          d.ctx.lineTo(plane.toX(b), plane.toY(0));
          d.ctx.closePath();
          d.ctx.fillStyle = fill;
          d.ctx.fill();
          d.ctx.restore();
        };

        shade((x) => 1 / x, 'rgba(224,109,56,0.16)');
        shade((x) => 1 / (x * x), 'rgba(13,118,110,0.28)');

        d.plotFn(plane, (x) => 1 / x, { xMin: 1, xMax: 10.5, color: PALETTE.copper, width: 2.6 });
        d.plotFn(plane, (x) => 1 / (x * x), { xMin: 1, xMax: 10.5, color: PALETTE.teal, width: 2.8 });
        d.line(plane.toX(b), plane.toY(0), plane.toX(b), 34, { color: PALETTE.inkDark, width: 1.8, dash: [4, 4] });

        const a1 = Math.log(b);
        const a2 = 1 - 1 / b;
        d.badge(`b = ${b.toFixed(1)}  |  ∫1/x = ${a1.toFixed(2)} (→∞)   vs   ∫1/x² = ${a2.toFixed(2)} (→1)`, 424, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12, h: 28 });
      },
    };
  }

  // 16. Ordinary Differential Equations (Live Slope Field Streamlines!)
  if (lessonId === 'ordinary-differential-equations') {
    return {
      title: bg ? 'Поле на посоките y′ = y · (1 − y / 3) и логистични траектории' : 'Slope field y′ = y · (1 − y / 3) and logistic solution curves',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Всяка малка стрелка показва локалния наклон y′ в точката (x, y).' : 'Every little tick marks the local slope y′ prescribed by the ODE.' },
        { start: 0.45, label: bg ? 'Различните начални условия y(0) сърфират по полето към равновесието y = 3.' : 'Different initial conditions y(0) surf the field toward equilibrium y = 3.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [0, 6], [0, 4.2], { stepX: 1, stepY: 1, labelX: 't', labelY: 'y' });
        const slopeFn = (y) => 0.85 * y * (1 - y / 3);

        // Draw slope field segments
        for (let gx = 0.4; gx <= 5.8; gx += 0.55) {
          for (let gy = 0.4; gy <= 3.8; gy += 0.48) {
            const m = slopeFn(gy);
            const ang = Math.atan(m * 0.6);
            const px = plane.toX(gx), py = plane.toY(gy);
            const dx = Math.cos(ang) * 9, dy = -Math.sin(ang) * 9;
            d.line(px - dx, py - dy, px + dx, py + dy, { color: PALETTE.gridStrong, width: 1.5 });
          }
        }
        // Carrying capacity y = 3
        d.line(58, plane.toY(3), 662, plane.toY(3), { color: PALETTE.teal, width: 1.8, dash: [5, 5] });

        const xMax = lerp(0.2, 5.9, phaseProgress(t, 0.04, 0.92));
        const curves = [
          { y0: 0.35, col: PALETTE.copper },
          { y0: 1.2, col: PALETTE.teal },
          { y0: 3.9, col: PALETTE.cobalt },
        ];
        curves.forEach(({ y0, col }) => {
          const sol = (x) => 3 / (1 + ((3 - y0) / y0) * Math.exp(-0.85 * x));
          d.plotFn(plane, sol, { xMin: 0, xMax, color: col, width: 2.8 });
          d.dot(plane.toX(xMax), plane.toY(sol(xMax)), 6.5, col, '#ffffff', 2);
        });

        d.badge('y′ = r · y · (1 − y / K),   K = 3', 514, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 17. Line Integrals and Green's Theorem
  if (lessonId === 'line-integrals-and-greens-theorem') {
    return {
      title: bg ? 'Теорема на Грийн: локалните вихри се сумират в обхождането по границата' : 'Green’s theorem: microscopic curls sum into the outer boundary circulation',
      durationMs: 9500,
      phases: [
        { start: 0, label: bg ? 'Всяка малка клетка в D има микроскопично въртене (ротор ∂Q/∂x − ∂P/∂y).' : 'Each small cell inside D carries microscopic rotation (curl ∂Q/∂x − ∂P/∂y).' },
        { start: 0.36, label: bg ? 'По общите вътрешни стени съседните стрелки са противоположни и се унищожават взаимно.' : 'Along shared interior edges, neighboring arrows point opposite ways and cancel out.' },
        { start: 0.68, label: bg ? 'Оцелява единствено външната граница ∂D: ∮ F·dr = ∬ rot(F) dA.' : 'Only the outer boundary ∂D survives: ∮ F·dr = ∬ rot(F) dA.' },
      ],
      draw(d, t) {
        const rx = 54;
        const ry = 46;
        const cols = 4;
        const rows = 3;
        const cw = 90;
        const ch = 82;
        const rw = cols * cw;
        const rh = rows * ch;

        const cancelP = easeInOutCubic(phaseProgress(t, 0.38, 0.66));
        const outerP = easeInOutCubic(phaseProgress(t, 0.68, 0.96));

        d.box(26, 22, 416, 296, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, lineWidth: 1.2, r: 10 });
        d.text('D = [0, 4] × [0, 3]', rx + rw / 2, 36, { size: 11.5, weight: '800', color: PALETTE.muted, mono: true });

        // Draw 4x3 cells with spinning microscopic curl rings
        const spin = t * Math.PI * 10;
        const innerAlpha = 1 - cancelP * 0.88;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = rx + c * cw;
            const y = ry + r * ch;
            d.box(x + 3, y + 3, cw - 6, ch - 6, {
              fill: `rgba(45,122,110,${(0.05 + 0.04 * (1 - cancelP)).toFixed(3)})`,
              stroke: `rgba(125,132,153,${(0.55 * innerAlpha).toFixed(3)})`,
              lineWidth: 1.2,
              r: 6,
            });
            // Spinning circular curl indicator inside each cell
            const cx = x + cw / 2;
            const cy = y + ch / 2;
            d.ctx.save();
            d.ctx.beginPath();
            d.ctx.arc(cx, cy, 17, spin, spin + Math.PI * 1.45);
            d.ctx.strokeStyle = `rgba(45,122,110,${(0.85 * (1 - outerP * 0.45)).toFixed(3)})`;
            d.ctx.lineWidth = 2.2;
            d.ctx.stroke();
            const ax = cx + Math.cos(spin + Math.PI * 1.45) * 17;
            const ay = cy + Math.sin(spin + Math.PI * 1.45) * 17;
            d.dot(ax, ay, 3.2, PALETTE.teal);
            d.ctx.restore();
          }
        }

        // Flash opposite canceling arrows along shared interior walls during phase 2
        if (t >= 0.32 && t <= 0.72) {
          const flash = Math.sin(phaseProgress(t, 0.34, 0.70) * Math.PI);
          d.ctx.save();
          d.ctx.globalAlpha = clamp01(flash);
          for (let c = 1; c < cols; c++) {
            const wx = rx + c * cw;
            for (let r = 0; r < rows; r++) {
              const wy = ry + r * ch + ch / 2;
              d.text('↑↓', wx, wy, { size: 13, weight: '800', color: PALETTE.copper, mono: true });
            }
          }
          for (let r = 1; r < rows; r++) {
            const wy = ry + r * ch;
            for (let c = 0; c < cols; c++) {
              const wx = rx + c * cw + cw / 2;
              d.text('→←', wx, wy, { size: 12, weight: '800', color: PALETTE.copper, mono: true });
            }
          }
          d.ctx.restore();
        }

        // Outer boundary ∂D highlighted strongly
        const bWidth = lerp(2.2, 4.0, Math.max(cancelP, outerP));
        const bColor = outerP > 0.05 ? PALETTE.copper : PALETTE.inkDark;
        d.ctx.save();
        d.ctx.strokeStyle = bColor;
        d.ctx.lineWidth = bWidth;
        d.ctx.strokeRect(rx, ry, rw, rh);
        d.ctx.restore();

        // Orbiting boundary tracer along ∂D counterclockwise
        const perim = 2 * (rw + rh);
        const s = ((t * 2.2) % 1) * perim;
        let px = rx;
        let py = ry + rh;
        if (s < rw) {
          px = rx + s;
          py = ry + rh;
        } else if (s < rw + rh) {
          px = rx + rw;
          py = ry + rh - (s - rw);
        } else if (s < 2 * rw + rh) {
          px = rx + rw - (s - rw - rh);
          py = ry;
        } else {
          px = rx;
          py = ry + (s - 2 * rw - rh);
        }
        d.dot(px, py, 7, PALETTE.copper, '#ffffff', 2.2);

        // Right-side formula panel
        d.box(460, 22, 234, 296, { fill: '#f7f8fa', stroke: PALETTE.gridStrong, lineWidth: 1.2, r: 10 });
        d.text(bg ? 'Теорема на Грийн' : 'Green’s Theorem', 577, 50, { size: 13.5, weight: '800', color: PALETTE.inkDark });
        d.box(478, 72, 198, 60, { fill: '#ffffff', stroke: t < 0.36 ? PALETTE.teal : PALETTE.gridStrong, lineWidth: t < 0.36 ? 2 : 1.1, r: 8 });
        d.text(bg ? '1. Микровихри в D' : '1. Micro-curls in D', 577, 93, { size: 11, weight: '700', color: PALETTE.teal });
        d.text('rot(F) = Qₓ − Pᵧ', 577, 116, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(478, 146, 198, 60, { fill: '#ffffff', stroke: t >= 0.36 && t < 0.68 ? PALETTE.copper : PALETTE.gridStrong, lineWidth: t >= 0.36 && t < 0.68 ? 2 : 1.1, r: 8 });
        d.text(bg ? '2. Вътрешни стени' : '2. Interior walls', 577, 167, { size: 11, weight: '700', color: PALETTE.copperDark });
        d.text('↑ + ↓ = 0,  ← + → = 0', 577, 190, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(478, 222, 198, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, lineWidth: 1.2, r: 9 });
        d.text(bg ? '3. Външен контур ∂D' : '3. Outer boundary ∂D', 577, 247, { size: 11, weight: '700', color: '#86e3d3' });
        d.text('∮ F·dr = ∬ rot(F) dA', 577, 274, { size: 13, weight: '800', color: '#ffffff', mono: true });
      },
    };
  }

  // 18. Lagrange Multipliers & Constrained Optimization (Sweeping level line to tangency)
  if (lessonId === 'lagrange-multipliers-and-constrained-optimization') {
    return {
      title: bg ? 'Линията на ниво f(x,y)=c се плъзга до допиране с x²+y²=R², където ∇f ∥ ∇g' : 'Level line f(x,y)=c sweeps to tangency on x²+y²=R², where ∇f ∥ ∇g',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Линията 3x + 4y = c пресича окръжността: още можем да увеличим f по кривата.' : 'Line 3x + 4y = c crosses the circle transversely: f can still increase along g = 0.' },
        { start: 0.65, label: bg ? 'В точката на допиране (3, 4) градиентите ∇f и ∇g съвпадат по посока: ∇f = λ ∇g!' : 'At tangency (3, 4), gradients ∇f and ∇g snap collinear: ∇f = λ ∇g!' },
      ],
      draw(d, t) {
        const sweep = easeInOutCubic(phaseProgress(t, 0.06, 0.78));
        const plane = d.gridPlane({ x: 26, y: 24, w: 364, h: 292 }, [-6.5, 6.5], [-6.5, 6.5], { stepX: 2, stepY: 2, labelX: 'x', labelY: 'y' });
        const R = 5;
        const ox = plane.toX(0);
        const oy = plane.toY(0);
        const rPx = plane.toX(R) - ox;

        // Constraint circle x^2 + y^2 = 25
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(ox, oy, rPx, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(28,30,42,0.04)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();
        d.ctx.restore();

        // Sweeping level line 3x + 4y = c from c = -15 up to c = 25
        const c = lerp(-15, 25, sweep);
        const isTangent = sweep > 0.94;
        const ux = 0.6;
        const uy = 0.8;
        const dist = c / 5;
        const mx = dist * ux;
        const my = dist * uy;
        const tx = -uy;
        const ty = ux;

        d.line(
          plane.toX(mx - tx * 7),
          plane.toY(my - ty * 7),
          plane.toX(mx + tx * 7),
          plane.toY(my + ty * 7),
          { color: isTangent ? PALETTE.teal : PALETTE.copper, width: 2.8 },
        );

        // Intersection / tangency point(s) on the circle
        const disc = Math.max(0, R * R - dist * dist);
        const halfChord = Math.sqrt(disc);
        const p1x = mx + tx * halfChord;
        const p1y = my + ty * halfChord;
        const p2x = mx - tx * halfChord;
        const p2y = my - ty * halfChord;

        // Draw gradients at p1
        const px1 = plane.toX(p1x);
        const py1 = plane.toY(p1y);
        d.arrow(px1, py1, plane.toX(p1x + 1.5 * ux), plane.toY(p1y + 1.5 * uy), { color: PALETTE.copper, width: 2.8, head: 9 });
        const gx = p1x / R;
        const gy = p1y / R;
        d.arrow(px1, py1, plane.toX(p1x + 2.2 * gx), plane.toY(p1y + 2.2 * gy), { color: PALETTE.teal, width: 2.8, head: 9 });

        d.dot(px1, py1, 6, isTangent ? PALETTE.teal : PALETTE.inkDark, '#ffffff', 2);
        if (halfChord > 0.2) {
          d.dot(plane.toX(p2x), plane.toY(p2y), 5, PALETTE.muted, '#ffffff', 1.5);
        }

        // Right readout card
        d.box(410, 24, 286, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Условна оптимизация' : 'Constrained optimization', 553, 52, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text('f(x,y) = 3x + 4y,   x²+y² = 25', 553, 76, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });

        d.box(430, 96, 246, 56, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.4, r: 8 });
        d.text(`c = f(x, y) = ${c.toFixed(1)}`, 553, 125, { size: 15, weight: '800', color: PALETTE.copperDark, mono: true });

        const dotNorm = gx * ux + gy * uy;
        const angleDeg = (Math.acos(Math.max(-1, Math.min(1, dotNorm))) * 180) / Math.PI;
        d.box(430, 166, 246, 56, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.4, r: 8 });
        d.text(bg ? `Ъгъл ∠(∇f, ∇g) = ${angleDeg.toFixed(0)}°` : `Angle ∠(∇f, ∇g) = ${angleDeg.toFixed(0)}°`, 553, 195, {
          size: 13,
          weight: '800',
          color: PALETTE.teal,
          mono: true,
        });

        d.box(430, 236, 246, 62, { fill: isTangent ? PALETTE.inkDark : '#f4f5f8', stroke: isTangent ? PALETTE.inkDark : PALETTE.gridStrong, r: 9 });
        d.text(isTangent ? '∇f = ½ ∇g   at (3, 4)!' : (bg ? '∇f и ∇g още не са колинеарни' : '∇f and ∇g not collinear yet'), 553, 267, {
          size: 12,
          weight: '800',
          color: isTangent ? '#86e3d3' : PALETTE.muted,
          mono: isTangent,
        });
      },
    };
  }

  if (lessonId === 'double-integrals-and-fubini-theorem') {
    return {
      title: bg
        ? 'Теорема на Фубини: сканиране на обема по x-филии и по y-филии'
        : 'Fubini’s Theorem: scanning volume via x-slices vs. y-slices',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Ред 1 (dy dx): интегрираме вертикални филии A(x) по y, после сумираме по x.'
            : 'Order 1 (dy dx): integrate vertical slices A(x) along y, then sweep along x.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Ред 2 (dx dy): интегрираме хоризонтални филии B(y) по x, получавайки същия обем 4.00.'
            : 'Order 2 (dx dy): integrate horizontal slices B(y) along x, reaching the same volume 4.00.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const phase2 = t >= 0.5;
        const u = easeInOutCubic(phase2 ? (t - 0.5) / 0.5 : t / 0.5);

        // Isometric projection for R = [0, 2] x [0, 1], f(x, y) = x + 2y (exact V = 4)
        const iso = (x, y, z) => ({
          x: 162 + x * 74 - y * 68,
          y: 256 + x * 24 + y * 34 - z * 34,
        });

        d.box(24, 24, 384, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text('z = x + 2y   on   [0, 2] × [0, 1]', 216, 46, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });

        // Base rectangle R
        const b00 = iso(0, 0, 0);
        const b20 = iso(2, 0, 0);
        const b21 = iso(2, 1, 0);
        const b01 = iso(0, 1, 0);
        ctx.save();
        ctx.fillStyle = '#f2f4f8';
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(b00.x, b00.y);
        ctx.lineTo(b20.x, b20.y);
        ctx.lineTo(b21.x, b21.y);
        ctx.lineTo(b01.x, b01.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Top surface z = x + 2y
        const t00 = iso(0, 0, 0);
        const t20 = iso(2, 0, 2);
        const t21 = iso(2, 1, 4);
        const t01 = iso(0, 1, 2);
        ctx.fillStyle = 'rgba(45, 122, 110, 0.14)';
        ctx.strokeStyle = PALETTE.teal;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(t00.x, t00.y);
        ctx.lineTo(t20.x, t20.y);
        ctx.lineTo(t21.x, t21.y);
        ctx.lineTo(t01.x, t01.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Vertical edges
        [
          [b20, t20],
          [b21, t21],
          [b01, t01],
        ].forEach(([p1, p2]) => {
          d.line(p1.x, p1.y, p2.x, p2.y, { color: '#9ca3b5', width: 1.3, dash: [3, 3] });
        });

        let accumVol = 0;
        let sliceLabel = '';
        if (!phase2) {
          // Sweep along x in [0, 2]
          const xCur = u * 2;
          accumVol = (xCur * xCur) / 2 + xCur; // integral_0^x (t + 1) dt
          sliceLabel = `A(${xCur.toFixed(2)}) = ${(xCur + 1).toFixed(2)}`;
          const p0 = iso(xCur, 0, 0);
          const p1 = iso(xCur, 1, 0);
          const p2 = iso(xCur, 1, xCur + 2);
          const p3 = iso(xCur, 0, xCur);
          ctx.fillStyle = 'rgba(224, 109, 56, 0.42)';
          ctx.strokeStyle = PALETTE.copper;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          // Sweep along y in [0, 1]
          const yCur = u * 1;
          accumVol = 2 * yCur + 2 * yCur * yCur; // integral_0^y (2 + 4s) ds
          sliceLabel = `B(${yCur.toFixed(2)}) = ${(2 + 4 * yCur).toFixed(2)}`;
          const p0 = iso(0, yCur, 0);
          const p1 = iso(2, yCur, 0);
          const p2 = iso(2, yCur, 2 + 2 * yCur);
          const p3 = iso(0, yCur, 2 * yCur);
          ctx.fillStyle = 'rgba(45, 122, 110, 0.42)';
          ctx.strokeStyle = PALETTE.teal;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();

        // Right panel: Fubini volume readout
        d.box(426, 24, 270, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(phase2 ? (bg ? 'Ред 2: ∫₀¹ (∫₀² f dx) dy' : 'Order 2: ∫₀¹ (∫₀² f dx) dy') : (bg ? 'Ред 1: ∫₀² (∫₀¹ f dy) dx' : 'Order 1: ∫₀² (∫₀¹ f dy) dx'), 561, 54, {
          size: 12.5,
          weight: '800',
          color: phase2 ? PALETTE.teal : PALETTE.copperDark,
          mono: true,
        });

        d.box(446, 76, 230, 50, {
          fill: phase2 ? PALETTE.tealSoft : PALETTE.copperSoft,
          stroke: phase2 ? PALETTE.teal : PALETTE.copper,
          lineWidth: 1.4,
          r: 8,
        });
        d.text(sliceLabel, 561, 102, { size: 13.5, weight: '800', color: phase2 ? PALETTE.teal : PALETTE.copperDark, mono: true });

        // Progress bar of accumulated volume
        d.text(bg ? 'Натрупан обем V' : 'Accumulated volume V', 561, 150, { size: 11.5, weight: '700', color: PALETTE.muted });
        d.box(446, 166, 230, 26, { fill: '#f0f2f6', stroke: PALETTE.gridStrong, r: 7 });
        const fillW = Math.max(8, (accumVol / 4) * 230);
        d.box(446, 166, fillW, 26, { fill: phase2 ? PALETTE.teal : PALETTE.copper, stroke: 'transparent', r: 7 });
        d.text(`${accumVol.toFixed(2)}  /  4.00`, 561, 212, { size: 16, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(446, 238, 230, 62, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('∫∫ dy dx = ∫∫ dx dy = 4', 561, 264, { size: 12.5, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Еднакъв обем в двата реда!' : 'Identical volume in both orders!', 561, 286, { size: 10.5, weight: '600', color: '#f3a683' });
      },
    };
  }

  return null;
}
