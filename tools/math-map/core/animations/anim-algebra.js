// Live Animated Visualizations for Algebra (all 16 lessons: Elementary Algebra + Linear Algebra)
import {
  PALETTE,
  clamp01,
  lerp,
  easeInOutCubic,
  easeOutCubic,
  phaseProgress,
} from '../visual-engine.js';

export function getAlgebraAnimation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Linear Equations (Balance Scale Solving 2x + 3 = 11)
  if (lessonId === 'linear-equations') {
    return {
      title: bg ? 'Везна на равенството: решаване на 2x + 3 = 11 стъпка по стъпка' : 'Equality balance scale: solving 2x + 3 = 11 step by step',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Двете блюда са в равновесие: 2x + 3 = 11.' : 'Both pans sit in balance: 2x + 3 = 11.' },
        { start: 0.34, label: bg ? 'Премахваме по 3 единици от двете страни едновременно: 2x = 8.' : 'Remove 3 units from both pans simultaneously: 2x = 8.' },
        { start: 0.72, label: bg ? 'Делим двете страни на 2 и намираме точното решение x = 4.' : 'Divide both sides by 2 to isolate the exact solution x = 4.' },
      ],
      draw(d, t) {
        const pSub = easeInOutCubic(phaseProgress(t, 0.25, 0.56));
        const pDiv = easeInOutCubic(phaseProgress(t, 0.64, 0.9));

        // Fulcrum & beam
        const cx = 360, cy = 228;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(cx, cy); d.ctx.lineTo(cx - 24, cy + 44); d.ctx.lineTo(cx + 24, cy + 44); d.ctx.closePath();
        d.ctx.fillStyle = PALETTE.inkDark;
        d.ctx.fill();
        d.ctx.restore();
        d.line(156, cy, 564, cy, { color: PALETTE.inkDark, width: 4 });
        d.box(106, cy - 8, 174, 12, { fill: PALETTE.muted, stroke: null, r: 4 });
        d.box(440, cy - 8, 174, 12, { fill: PALETTE.muted, stroke: null, r: 4 });

        // Left pan: 2 x-boxes + 3 unit coins
        const x1Alpha = 1;
        const x2Alpha = 1 - pDiv;
        d.box(126, cy - 60, 48, 50, { fill: PALETTE.teal, stroke: '#ffffff', lineWidth: 1.5, r: 8 });
        d.text('x', 150, cy - 35, { size: 18, weight: '700', color: '#ffffff', mono: true });
        if (x2Alpha > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = x2Alpha;
          d.box(182, cy - 60 - pDiv * 34, 48, 50, { fill: PALETTE.teal, stroke: '#ffffff', lineWidth: 1.5, r: 8 });
          d.text('x', 206, cy - 35 - pDiv * 34, { size: 18, weight: '700', color: '#ffffff', mono: true });
          d.ctx.restore();
        }
        // 3 removed weights on left
        if (pSub < 0.96) {
          d.ctx.save();
          d.ctx.globalAlpha = 1 - pSub;
          for (let i = 0; i < 3; i++) {
            d.dot(248, cy - 18 - i * 19 - pSub * 42, 8, PALETTE.copper, '#ffffff', 1.5);
          }
          d.ctx.restore();
        }

        // Right pan: 8 remaining weights + 3 removed weights
        for (let i = 0; i < 8; i++) {
          const isSecondHalf = i >= 4;
          const alpha = isSecondHalf ? 1 - pDiv : 1;
          if (alpha < 0.05) continue;
          d.ctx.save();
          d.ctx.globalAlpha = alpha;
          const col = i % 4;
          const row = Math.floor(i / 4);
          d.dot(468 + col * 24, cy - 20 - row * 24 - (isSecondHalf ? pDiv * 36 : 0), 9, PALETTE.inkDark, '#ffffff', 1.5);
          d.ctx.restore();
        }
        if (pSub < 0.96) {
          d.ctx.save();
          d.ctx.globalAlpha = 1 - pSub;
          for (let i = 0; i < 3; i++) {
            d.dot(578, cy - 18 - i * 19 - pSub * 42, 8, PALETTE.copper, '#ffffff', 1.5);
          }
          d.ctx.restore();
        }

        const eq = pDiv > 0.7 ? 'x = 4' : pSub > 0.7 ? '2x = 8' : '2x + 3 = 11';
        d.badge(eq, 360, 48, { bg: pDiv > 0.7 ? PALETTE.teal : PALETTE.inkDark, border: pDiv > 0.7 ? PALETTE.teal : PALETTE.inkDark, color: '#ffffff', mono: true, size: 16, h: 34 });
      },
    };
  }

  // 2. Polynomials and Identities ((a + b)^2 = a^2 + 2ab + b^2 Dissection!)
  if (lessonId === 'polynomials-and-identities') {
    return {
      title: bg ? 'Геометрично разгъване на (a + b)² = a² + 2ab + b²' : 'Geometric dissection of (a + b)² = a² + 2ab + b²',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Квадрат със страна (a + b) има площ (a + b)².' : 'A square of side (a + b) has total area (a + b)².' },
        { start: 0.35, label: bg ? 'Отделяме четирите части: квадрат a², два правоъгълника ab и квадрат b².' : 'Separate the four pieces: square a², two ab rectangles, and square b².' },
        { start: 0.72, label: bg ? 'Без двете части ab бихме изгубили средния член 2ab.' : 'Without the two ab strips we would miss the middle term 2ab.' },
      ],
      draw(d, t) {
        const a = 126;
        const b = 68;
        const gap = 22 * easeInOutCubic(Math.sin(phaseProgress(t, 0.12, 0.92) * Math.PI));
        const ox = 360 - (a + b + gap) / 2;
        const oy = 68 - gap / 4;

        // a^2
        d.box(ox, oy, a, a, { fill: PALETTE.inkDark, stroke: '#ffffff', lineWidth: 2, r: 6 });
        d.text('a²', ox + a / 2, oy + a / 2, { size: 18, color: '#ffffff', mono: true });
        // ab (right)
        d.box(ox + a + gap, oy, b, a, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 2, r: 6 });
        d.text('ab', ox + a + gap + b / 2, oy + a / 2, { size: 15, color: PALETTE.copperDark, mono: true });
        // ab (bottom)
        d.box(ox, oy + a + gap, a, b, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 2, r: 6 });
        d.text('ab', ox + a / 2, oy + a + gap + b / 2, { size: 15, color: PALETTE.copperDark, mono: true });
        // b^2
        d.box(ox + a + gap, oy + a + gap, b, b, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 2, r: 6 });
        d.text('b²', ox + a + gap + b / 2, oy + a + gap + b / 2, { size: 15, color: PALETTE.teal, mono: true });

        d.text('a', ox + a / 2, oy - 14, { size: 13, color: PALETTE.ink, mono: true });
        d.text('b', ox + a + gap + b / 2, oy - 14, { size: 13, color: PALETTE.teal, mono: true });
        d.badge('(a + b)² = a² + 2ab + b²', 360, 306, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 14, h: 30 });
      },
    };
  }

  // 3. Quadratic Equations (Parabola Sweeping Through D > 0, D = 0, D < 0!)
  if (lessonId === 'quadratic-equations') {
    return {
      title: bg ? 'Параболата и дискриминантата Δ: 2 корена → 1 корен → 0 реални корена' : 'Parabola & discriminant Δ: 2 roots → 1 double root → 0 real roots',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При Δ > 0 параболата пресича оста Ox в два различни реални корена x₁ и x₂.' : 'When Δ > 0 the parabola crosses the x-axis at two distinct roots x₁ and x₂.' },
        { start: 0.45, label: bg ? 'При Δ = 0 върхът докосва оста Ox точно в един двоен корен.' : 'At Δ = 0 the vertex kisses the x-axis at a single repeated root.' },
        { start: 0.72, label: bg ? 'При Δ < 0 цялата парабола се издига над оста Ox и няма реални корени.' : 'When Δ < 0 the parabola lifts above the x-axis with no real roots.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3, 5], [-2.5, 4.5], { stepX: 1, stepY: 1 });
        // y = (x - 1)^2 + k = x^2 - 2x + (1 + k), D = 4 - 4(1 + k) = -4k
        const k = lerp(-1.8, 1.5, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const disc = -4 * k;

        d.plotFn(plane, (x) => (x - 1) * (x - 1) + k, { color: PALETTE.inkDark, width: 3 });
        // Vertex
        d.dot(plane.toX(1), plane.toY(k), 6, PALETTE.teal, '#ffffff', 2);

        if (disc > 0.06) {
          const s = Math.sqrt(disc) / 2;
          d.dot(plane.toX(1 - s), plane.toY(0), 7.5, PALETTE.copper, '#ffffff', 2);
          d.dot(plane.toX(1 + s), plane.toY(0), 7.5, PALETTE.copper, '#ffffff', 2);
        } else if (Math.abs(disc) <= 0.06) {
          d.dot(plane.toX(1), plane.toY(0), 8.5, PALETTE.teal, '#ffffff', 2);
        }

        const label = disc > 0.06 ? (bg ? '2 реални корена' : '2 real roots') : Math.abs(disc) <= 0.06 ? (bg ? '1 двоен корен' : '1 double root') : (bg ? '0 реални корена' : '0 real roots');
        d.badge(`Δ = ${disc.toFixed(1)}   |   ${label}`, 506, 52, {
          bg: disc > 0.06 ? PALETTE.copper : Math.abs(disc) <= 0.06 ? PALETTE.teal : PALETTE.inkDark,
          border: 'transparent',
          color: '#ffffff',
          mono: true,
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 4. Polynomial Roots, Bezout & Horner
  if (lessonId === 'polynomial-roots-bezout-and-horner') {
    return {
      title: bg ? 'Теорема на Безу: остатъкът P(r) става 0 точно при корен r' : 'Bezout’s theorem: remainder P(r) hits 0 right at root r',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Плъзгаме пробното число r по оста и изчисляваме P(r) чрез схемата на Хорнер.' : 'Slide trial value r along the axis while evaluating P(r) via Horner’s method.' },
        { start: 0.5, label: bg ? 'Когато r премине през корен (r = 2), остатъкът пада до 0 и (x − 2) дели P(x).' : 'When r hits a root (r = 2), remainder drops to 0 and (x − 2) divides P(x).' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 46, y: 26, w: 390, h: 284 }, [-1.5, 3.8], [-4.5, 4.5], { stepX: 1, stepY: 1 });
        // P(x) = x^3 - 3x^2 + 4 = (x+1)(x-2)^2 ? Let's use (x-2)(x^2-1) = x^3 - 2x^2 - x + 2
        const P = (x) => x * x * x - 2 * x * x - x + 2;
        d.plotFn(plane, P, { color: PALETTE.inkDark, width: 2.8 });
        [-1, 1, 2].forEach((rt) => d.dot(plane.toX(rt), plane.toY(0), 5, PALETTE.teal, '#ffffff', 1.5));

        const r = lerp(-1.2, 2.6, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const val = P(r);
        const isRoot = Math.abs(val) < 0.16;
        d.line(plane.toX(r), plane.toY(0), plane.toX(r), plane.toY(val), { color: isRoot ? PALETTE.teal : PALETTE.copper, width: 2.4 });
        d.dot(plane.toX(r), plane.toY(val), 7.5, isRoot ? PALETTE.teal : PALETTE.copper, '#ffffff', 2);

        // Right side: live Horner strip for [1, -2, -1, 2]
        d.box(454, 42, 232, 250, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Схема на Хорнер' : 'Horner cascade', 570, 68, { size: 13, color: PALETTE.ink });
        const b3 = 1;
        const b2 = b3 * r - 2;
        const b1 = b2 * r - 1;
        const rem = b1 * r + 2;
        const rows = [
          [`c₃ = 1`, `b₃ = ${b3.toFixed(1)}`],
          [`c₂ = −2`, `b₂ = ${b2.toFixed(2)}`],
          [`c₁ = −1`, `b₁ = ${b1.toFixed(2)}`],
          [`c₀ = +2`, `P(r) = ${rem.toFixed(2)}`],
        ];
        rows.forEach((rw, idx) => {
          const y = 108 + idx * 42;
          d.box(470, y - 15, 200, 32, { fill: idx === 3 ? (isRoot ? PALETTE.tealSoft : PALETTE.copperSoft) : '#ffffff', stroke: idx === 3 ? (isRoot ? PALETTE.teal : PALETTE.copper) : PALETTE.gridStrong, r: 7 });
          d.text(rw[0], 484, y + 1, { size: 11.5, color: PALETTE.muted, align: 'left', mono: true });
          d.text(rw[1], 658, y + 1, { size: 12, weight: '700', color: idx === 3 ? (isRoot ? PALETTE.teal : PALETTE.copperDark) : PALETTE.ink, align: 'right', mono: true });
        });
      },
    };
  }

  // 5. Algebraic Inequalities (Method of Intervals Sign Scanner)
  if (lessonId === 'algebraic-inequalities') {
    return {
      title: bg ? 'Метод на интервалите: смяна на знака на (x + 2)(x − 1)(x − 3)' : 'Method of intervals: sign flips of (x + 2)(x − 1)(x − 3)',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Корените −2, 1 и 3 разделят числовата ос на четири интервала.' : 'Roots −2, 1, and 3 partition the number line into four intervals.' },
        { start: 0.45, label: bg ? 'При преминаване през всеки прост корен знакът на произведението се обръща.' : 'Crossing each simple root flips the sign of the product.' },
        { start: 0.78, label: bg ? 'Положителните интервали (−2, 1) ∪ (3, +∞) образуват решението.' : 'The positive intervals (−2, 1) ∪ (3, +∞) form the solution set.' },
      ],
      draw(d, t) {
        const nl = d.numberLine(58, 662, 194, -4, 5, { step: 1 });
        const roots = [-2, 1, 3];
        const xVal = lerp(-3.6, 4.6, phaseProgress(t, 0.04, 0.94));
        const val = (xVal + 2) * (xVal - 1) * (xVal - 3);
        const pos = val > 0;

        // Shade positive intervals progressively as scanner passes
        const intervals = [
          { a: -4, b: -2, sign: '-' },
          { a: -2, b: 1, sign: '+' },
          { a: 1, b: 3, sign: '-' },
          { a: 3, b: 5, sign: '+' },
        ];
        intervals.forEach((iv) => {
          if (xVal <= iv.a) return;
          const endX = Math.min(xVal, iv.b);
          const x1 = nl.toX(iv.a), x2 = nl.toX(endX);
          d.box(x1, 166, Math.max(0, x2 - x1), 22, {
            fill: iv.sign === '+' ? PALETTE.tealSoft : PALETTE.copperSoft,
            stroke: iv.sign === '+' ? PALETTE.teal : PALETTE.copper,
            lineWidth: 1.5,
            r: 4,
          });
          if (endX > (iv.a + iv.b) / 2) {
            d.text(iv.sign, nl.toX((iv.a + iv.b) / 2), 146, { size: 17, weight: '700', color: iv.sign === '+' ? PALETTE.teal : PALETTE.copperDark, mono: true });
          }
        });

        roots.forEach((r) => d.dot(nl.toX(r), 194, 6.5, '#ffffff', PALETTE.inkDark, 2.4));
        const sx = nl.toX(xVal);
        d.line(sx, 86, sx, 224, { color: pos ? PALETTE.teal : PALETTE.copper, width: 2.2 });
        d.dot(sx, 194, 7.5, pos ? PALETTE.teal : PALETTE.copper, '#ffffff', 2);

        d.badge(`x = ${xVal.toFixed(1)}   ⇒   P(x) = ${val.toFixed(1)} (${pos ? '> 0 ✓' : '< 0'})`, 360, 48, {
          bg: pos ? PALETTE.teal : PALETTE.inkDark,
          border: pos ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 13.5,
          h: 30,
        });
      },
    };
  }

  // 6. Systems of Linear Equations (Unique -> Parallel -> Coincident)
  if (lessonId === 'systems-of-linear-equations') {
    return {
      title: bg ? 'Три случая на система от две прави: 1 решение, 0 решения, ∞ решения' : 'Three cases of a 2×2 linear system: unique, parallel, coincident',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Различни наклони: правите се пресичат в единствена точка (x, y).' : 'Distinct slopes: the two lines meet at one unique point (x, y).' },
        { start: 0.42, label: bg ? 'Еднакви наклони, различни b: правите са успоредни — няма решение.' : 'Equal slopes, different intercepts: parallel lines — no solution.' },
        { start: 0.72, label: bg ? 'Еднакви наклони и еднакво b: правите съвпадат — безкрайно много решения.' : 'Equal slopes and intercepts: lines coincide — infinitely many solutions.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-4, 4], [-3, 4], { stepX: 1, stepY: 1 });
        // Fixed line 1: y = 0.7x + 1
        d.plotFn(plane, (x) => 0.7 * x + 1, { color: PALETTE.inkDark, width: 2.8 });

        let m2, b2, status;
        if (t < 0.38) {
          const p = easeInOutCubic(phaseProgress(t, 0, 0.36));
          m2 = lerp(-1.1, 0.7, p);
          b2 = lerp(2.0, -0.8, p);
          status = p < 0.85 ? (bg ? '1 единствено решение' : '1 unique solution') : (bg ? 'Успоредни: 0 решения' : 'Parallel: 0 solutions');
        } else if (t < 0.68) {
          m2 = 0.7;
          b2 = -0.8;
          status = bg ? 'Успоредни: 0 решения' : 'Parallel: 0 solutions';
        } else {
          const p = easeInOutCubic(phaseProgress(t, 0.68, 0.88));
          m2 = 0.7;
          b2 = lerp(-0.8, 1.0, p);
          status = p > 0.85 ? (bg ? 'Съвпадащи: ∞ решения' : 'Coincident: ∞ solutions') : (bg ? 'Приближаване към съвпадение...' : 'Approaching coincidence...');
        }

        d.plotFn(plane, (x) => m2 * x + b2, { color: PALETTE.copper, width: 3, dash: Math.abs(m2 - 0.7) < 0.02 && Math.abs(b2 - 1) < 0.05 ? [8, 6] : null });

        if (Math.abs(m2 - 0.7) > 0.08) {
          const ix = (b2 - 1) / (0.7 - m2);
          const iy = 0.7 * ix + 1;
          if (ix > -3.8 && ix < 3.8 && iy > -2.8 && iy < 3.8) {
            d.dot(plane.toX(ix), plane.toY(iy), 8, PALETTE.teal, '#ffffff', 2.2);
          }
        }
        d.badge(status, 514, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', size: 12.5, h: 28 });
      },
    };
  }

  // 7. Rational and Radical Equations (Extraneous Root Revealed)
  if (lessonId === 'rational-and-radical-equations') {
    return {
      title: bg ? 'Откъде идва чуждият корен при повдигане на квадрат: √(x + 2) = x' : 'Where extraneous roots come from when squaring: √(x + 2) = x',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Кривата y = √(x + 2) пресича правата y = x само веднъж при x = 2.' : 'Curve y = √(x + 2) meets line y = x only once at x = 2.' },
        { start: 0.45, label: bg ? 'Повдигането на квадрат добавя долния клон −√(x + 2), който създава чуждия корен x = −1.' : 'Squaring adds the shadow branch −√(x + 2), creating the extraneous root x = −1.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-2.8, 4.5], [-2.5, 3.5], { stepX: 1, stepY: 1 });
        const pShadow = easeInOutCubic(phaseProgress(t, 0.35, 0.75));

        d.plotFn(plane, (x) => x, { color: PALETTE.inkDark, width: 2.4 });
        d.plotFn(plane, (x) => (x >= -2 ? Math.sqrt(x + 2) : NaN), { color: PALETTE.teal, width: 3 });

        if (pShadow > 0.02) {
          d.plotFn(plane, (x) => (x >= -2 ? -Math.sqrt(x + 2) : NaN), {
            color: PALETTE.copper,
            width: 2.6,
            dash: [6, 4],
            alpha: pShadow,
          });
          if (pShadow > 0.65) {
            d.dot(plane.toX(-1), plane.toY(-1), 7.5, PALETTE.copper, '#ffffff', 2);
            d.text(bg ? 'чужд корен x = −1' : 'extraneous x = −1', plane.toX(-1) + 64, plane.toY(-1) + 18, { size: 12, color: PALETTE.copperDark });
          }
        }
        d.dot(plane.toX(2), plane.toY(2), 7.5, PALETTE.teal, '#ffffff', 2);
        d.text(bg ? 'истински корен x = 2' : 'true root x = 2', plane.toX(2) + 74, plane.toY(2) - 14, { size: 12, color: PALETTE.teal });
      },
    };
  }

  // 8. Sequences and Progressions (Arithmetic vs Geometric Race)
  if (lessonId === 'sequences-and-progressions') {
    return {
      title: bg ? 'Аритметична (+d) срещу геометрична (×q) прогресия' : 'Arithmetic (+d) vs Geometric (×q) progression race',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Аритметичната прогресия расте с еднаква стъпка (+3) по права линия.' : 'Arithmetic progression climbs by a steady step (+3) along a straight line.' },
        { start: 0.5, label: bg ? 'Геометричната прогресия се умножава по q = 1.6 и изпреварва стремглаво.' : 'Geometric progression multiplies by q = 1.6 and surges upward.' },
      ],
      draw(d, t) {
        const nMax = 7;
        const p = phaseProgress(t, 0.04, 0.9);
        const baseY = 276;
        d.line(62, baseY, 666, baseY, { color: PALETTE.inkDark, width: 1.6 });

        for (let n = 0; n < nMax; n++) {
          const grow = easeOutCubic(clamp01(p * nMax - n));
          const arith = (2 + 3 * n) * 9 * grow;
          const geom = (2 * Math.pow(1.62, n)) * 5.2 * grow;
          const x = 98 + n * 84;
          d.box(x - 22, baseY - arith, 20, arith, { fill: PALETTE.teal, stroke: null, r: 4 });
          d.box(x + 2, baseY - Math.min(220, geom), 20, Math.min(220, geom), { fill: PALETTE.copper, stroke: null, r: 4 });
          d.text(`n=${n + 1}`, x, baseY + 18, { size: 11.5, color: PALETTE.muted, mono: true });
        }
        d.badge('aₙ = 2 + 3(n−1)', 210, 38, { bg: PALETTE.tealSoft, border: PALETTE.tealBorder, color: PALETTE.teal, mono: true, size: 12.5 });
        d.badge('bₙ = 2 · (1.62)ⁿ⁻¹', 506, 38, { bg: PALETTE.copperSoft, border: PALETTE.copperBorder, color: PALETTE.copperDark, mono: true, size: 12.5 });
      },
    };
  }

  // 9. Exponential and Logarithmic Equations
  if (lessonId === 'exponential-and-logarithmic-equations') {
    return {
      title: bg ? 'Решаване на 2ˣ = k чрез пресичане и логаритъм x = log₂(k)' : 'Solving 2ˣ = k by horizontal level intersection x = log₂(k)',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'За всяко положително k > 0 правата y = k пресича 2ˣ точно веднъж.' : 'For every positive k > 0, line y = k crosses 2ˣ exactly once.' },
        { start: 0.5, label: bg ? 'Спускането надолу до оста Ox дава единственото решение x = log₂(k).' : 'Dropping straight down to the x-axis reveals the unique root x = log₂(k).' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-1.5, 4.2], [-0.5, 10], { stepX: 1, stepY: 2 });
        d.plotFn(plane, (x) => Math.pow(2, x), { color: PALETTE.inkDark, width: 3 });

        const k = 1.2 + 7.4 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const xSol = Math.log2(k);
        const kx = plane.toX(xSol), ky = plane.toY(k);

        d.line(58, ky, kx, ky, { color: PALETTE.copper, width: 2.2, dash: [5, 4] });
        d.line(kx, ky, kx, plane.toY(0), { color: PALETTE.teal, width: 2.4, dash: [5, 4] });
        d.dot(kx, ky, 7.5, PALETTE.copper, '#ffffff', 2);
        d.dot(kx, plane.toY(0), 6.5, PALETTE.teal, '#ffffff', 2);

        d.badge(`2ˣ = ${k.toFixed(1)}   ⇒   x = log₂(${k.toFixed(1)}) = ${xSol.toFixed(2)}`, 270, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 10. Complex Numbers (Multiplication = Rotation + Scaling + Euler's Circle)
  if (lessonId === 'complex-numbers') {
    return {
      title: bg ? 'Умножение в комплексната равнина = завъртане + мащабиране' : 'Complex multiplication = rotation + scaling',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Умножаването по i завърта вектора z на точно 90° обратно на часовника.' : 'Multiplying by i rotates vector z by exactly 90° counterclockwise.' },
        { start: 0.45, label: bg ? 'Формулата на Ойлер e^(iθ) обикаля единичната окръжност.' : 'Euler’s formula e^(iθ) sweeps smoothly around the unit circle.' },
        { start: 0.78, label: bg ? 'При θ = π достигаме e^(iπ) = −1 (тъждеството на Ойлер).' : 'At θ = π we arrive at e^(iπ) = −1 (Euler’s identity).' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 86, y: 24, w: 548, h: 288 }, [-2.4, 2.4], [-1.6, 1.6], { stepX: 1, stepY: 1, labelX: 'Re', labelY: 'Im' });
        const O = [plane.toX(0), plane.toY(0)];
        const rx = plane.toX(1) - O[0];
        const ry = O[1] - plane.toY(1);

        // Unit circle
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.ellipse(O[0], O[1], rx, ry, 0, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 1.8;
        d.ctx.stroke();
        d.ctx.restore();

        const theta = lerp(0, Math.PI * 2, t);
        const cx = Math.cos(theta), sy = Math.sin(theta);
        const P = [plane.toX(cx), plane.toY(sy)];
        // Scaled z * (1.5 e^{i theta})
        const Z = [plane.toX(1.45 * cx), plane.toY(1.45 * sy)];

        d.arrow(O[0], O[1], plane.toX(1), O[1], { color: PALETTE.mutedLight, width: 1.8 });
        d.arrow(O[0], O[1], Z[0], Z[1], { color: PALETTE.teal, width: 2.2, dash: [4, 4] });
        d.arrow(O[0], O[1], P[0], P[1], { color: PALETTE.copper, width: 3.2 });
        d.dot(P[0], P[1], 7, PALETTE.copper, '#ffffff', 2);

        const nearPi = Math.abs(theta - Math.PI) < 0.25;
        d.badge(nearPi ? 'e^(iπ) = −1  ⇒  e^(iπ) + 1 = 0' : `e^(iθ) = ${cx.toFixed(2)} ${sy >= 0 ? '+' : '−'} ${Math.abs(sy).toFixed(2)}i`, 360, 48, {
          bg: nearPi ? PALETTE.teal : PALETTE.inkDark,
          border: nearPi ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 13,
          h: 28,
        });
      },
    };
  }

  // 11. Vector Spaces and Linear Independence (2D Span Collapsing to 1D Line!)
  if (lessonId === 'vector-spaces-and-linear-independence') {
    return {
      title: bg ? 'Линейна обвивка (Span): два независими вектора покриват цялата равнина' : 'Linear span: two independent vectors fill the whole plane',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Когато v₁ и v₂ не са колинеарни, c₁v₁ + c₂v₂ достига всяка точка в ℝ².' : 'When v₁ and v₂ are independent, c₁v₁ + c₂v₂ reaches every point in ℝ².' },
        { start: 0.45, label: bg ? 'Завъртаме v₂ докато легне върху правата на v₁ — решетката се сплесква!' : 'Rotate v₂ until it aligns with v₁ — the whole grid collapses flat!' },
        { start: 0.78, label: bg ? 'При линейна зависимост обвивката се свива до една-единствена права (dim = 1).' : 'When linearly dependent, the span shrinks to a single 1D line (dim = 1).' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-4, 4], [-2.5, 2.5], { stepX: 1, stepY: 1 });
        const v1 = { x: 1.5, y: 0.5 };
        const pCollapse = easeInOutCubic(Math.sin(t * Math.PI));
        const ang2 = lerp(1.35, Math.atan2(v1.y, v1.x), pCollapse);
        const v2 = { x: 1.4 * Math.cos(ang2), y: 1.4 * Math.sin(ang2) };

        // Draw dynamic span lattice c1*v1 + c2*v2
        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(56, 26, 608, 284, 10);
        d.ctx.clip();
        for (let k = -3; k <= 3; k++) {
          const pA = [plane.toX(k * v1.x - 3 * v2.x), plane.toY(k * v1.y - 3 * v2.y)];
          const pB = [plane.toX(k * v1.x + 3 * v2.x), plane.toY(k * v1.y + 3 * v2.y)];
          d.line(pA[0], pA[1], pB[0], pB[1], { color: PALETTE.teal, width: 1.1, alpha: 0.35 });
          const qA = [plane.toX(-3 * v1.x + k * v2.x), plane.toY(-3 * v1.y + k * v2.y)];
          const qB = [plane.toX(3 * v1.x + k * v2.x), plane.toY(3 * v1.y + k * v2.y)];
          d.line(qA[0], qA[1], qB[0], qB[1], { color: PALETTE.copper, width: 1.1, alpha: 0.35 });
        }
        d.ctx.restore();

        const O = [plane.toX(0), plane.toY(0)];
        d.arrow(O[0], O[1], plane.toX(v1.x), plane.toY(v1.y), { color: PALETTE.teal, width: 3.2 });
        d.arrow(O[0], O[1], plane.toX(v2.x), plane.toY(v2.y), { color: PALETTE.copper, width: 3.2 });

        const dep = pCollapse > 0.9;
        d.badge(dep ? (bg ? 'Зависими → dim(Span) = 1 (права)' : 'Dependent → dim(Span) = 1 (line)') : (bg ? 'Независими → dim(Span) = 2 (равнина)' : 'Independent → dim(Span) = 2 (plane)'), 496, 52, {
          bg: dep ? PALETTE.copper : PALETTE.inkDark,
          border: dep ? PALETTE.copper : PALETTE.inkDark,
          color: '#ffffff',
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 12. Determinants and Inverses (2x2 Matrix Grid & Area Warp!)
  if (lessonId === 'determinants-and-inverses') {
    return {
      title: bg ? 'Детерминантата като коефициент на площ и ориентация на единичния квадрат' : 'Determinant as signed area scale of the unit square',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Матрицата A разтяга единичния квадрат (лице 1) в успоредник с лице |det A|.' : 'Matrix A transforms the unit square (area 1) into a parallelogram of area |det A|.' },
        { start: 0.48, label: bg ? 'Когато det A = 0, площта се сплесква до 0 — матрицата няма обратна!' : 'When det A = 0, area collapses to 0 — the matrix has no inverse!' },
        { start: 0.74, label: bg ? 'При det A < 0 ориентацията на пространството се обръща огледално.' : 'When det A < 0, the orientation of space flips like a mirror.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3, 4], [-2, 3], { stepX: 1, stepY: 1 });
        // Interpolate matrix from [[1,0],[0,1]] -> [[2,0.8],[0.3,1.3]] -> [[1.6,1.6],[0.8,0.8]] (det=0) -> [[1.4,0.6],[1.2,-0.8]] (det<0)
        const s = t * 3;
        const mats = [
          [1, 0, 0, 1],
          [2.0, 0.7, 0.3, 1.4],
          [1.6, 1.4, 0.8, 0.7],
          [1.4, 0.5, 1.2, -0.7],
        ];
        const idx = Math.min(2, Math.floor(s));
        const f = easeInOutCubic(s - idx);
        const m = mats[idx].map((v, i) => lerp(v, mats[idx + 1][i], f));
        const [a, b, c, dM] = m;
        const det = a * dM - b * c;

        const O = [plane.toX(0), plane.toY(0)];
        const E1 = [plane.toX(a), plane.toY(c)];
        const E2 = [plane.toX(b), plane.toY(dM)];
        const SUM = [plane.toX(a + b), plane.toY(c + dM)];

        // Shaded transformed unit square
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(O[0], O[1]); d.ctx.lineTo(E1[0], E1[1]); d.ctx.lineTo(SUM[0], SUM[1]); d.ctx.lineTo(E2[0], E2[1]); d.ctx.closePath();
        d.ctx.fillStyle = det < -0.05 ? 'rgba(224,109,56,0.28)' : 'rgba(13,118,110,0.24)';
        d.ctx.fill();
        d.ctx.strokeStyle = det < -0.05 ? PALETTE.copper : PALETTE.teal;
        d.ctx.lineWidth = 2.2;
        d.ctx.stroke();
        d.ctx.restore();

        d.arrow(O[0], O[1], E1[0], E1[1], { color: PALETTE.teal, width: 3 });
        d.arrow(O[0], O[1], E2[0], E2[1], { color: PALETTE.copper, width: 3 });

        const sing = Math.abs(det) < 0.12;
        d.badge(`det(A) = ${det.toFixed(2)} ${sing ? '(необратима!)' : det < 0 ? '(обърната)' : ''}`, 496, 52, {
          bg: sing ? PALETTE.copper : det < 0 ? PALETTE.copperDark : PALETTE.inkDark,
          border: 'transparent',
          color: '#ffffff',
          mono: true,
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 12b. Matrix Multiplication as composition (shear B first, then rotation A)
  if (lessonId === 'matrix-multiplication-and-linear-transformations') {
    return {
      title: bg ? 'Произведението AB е първо B, после A' : 'The product AB means B first, then A',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Начална фигура и двата базисни вектора e₁ и e₂.' : 'The starting shape and the two basis vectors e₁ and e₂.' },
        { start: 0.28, label: bg ? 'Първо действа B (срязване): стълбовете на B са новите e₁ и e₂.' : 'B acts first (a shear): the columns of B are the new e₁ and e₂.' },
        { start: 0.62, label: bg ? 'После действа A (завъртане на 90°). Крайният резултат е AB.' : 'Then A acts (a 90° rotation). The final result is AB.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3, 4], [-2, 3], { stepX: 1, stepY: 1 });
        const p1 = easeInOutCubic(phaseProgress(t, 0.28, 0.55));
        const p2 = easeInOutCubic(phaseProgress(t, 0.62, 0.9));

        // B = shear [[1,1],[0,1]], A = rotation [[0,-1],[1,0]], both blended from the identity
        const M1 = [1, lerp(0, 1, p1), 0, 1];
        const M2 = [lerp(1, 0, p2), lerp(0, -1, p2), lerp(0, 1, p2), lerp(1, 0, p2)];
        const M = [
          M2[0] * M1[0] + M2[1] * M1[2],
          M2[0] * M1[1] + M2[1] * M1[3],
          M2[2] * M1[0] + M2[3] * M1[2],
          M2[2] * M1[1] + M2[3] * M1[3],
        ];
        const k = 1.3;
        const shape = [[0, 0], [0.7, 0], [0.7, 0.3], [0.3, 0.3], [0.3, 1], [0, 1]].map(([x, y]) => [
          k * (M[0] * x + M[1] * y),
          k * (M[2] * x + M[3] * y),
        ]);

        d.ctx.save();
        d.ctx.beginPath();
        shape.forEach(([x, y], i) => {
          const px = plane.toX(x);
          const py = plane.toY(y);
          if (i === 0) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        });
        d.ctx.closePath();
        d.ctx.fillStyle = p2 > 0.5 ? 'rgba(13,118,110,0.26)' : 'rgba(224,109,56,0.26)';
        d.ctx.fill();
        d.ctx.strokeStyle = p2 > 0.5 ? PALETTE.teal : PALETTE.copper;
        d.ctx.lineWidth = 2.2;
        d.ctx.stroke();
        d.ctx.restore();

        const O = [plane.toX(0), plane.toY(0)];
        d.arrow(O[0], O[1], plane.toX(k * M[0]), plane.toY(k * M[2]), { color: PALETTE.teal, width: 3 });
        d.arrow(O[0], O[1], plane.toX(k * M[1]), plane.toY(k * M[3]), { color: PALETTE.copper, width: 3 });

        d.badge(p2 > 0.5 ? 'AB = A · B' : p1 > 0.5 ? 'B' : 'I', 496, 52, {
          bg: PALETTE.inkDark,
          border: 'transparent',
          color: '#ffffff',
          mono: true,
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 13. Matrix Rank (Gaussian Row Elimination Live Animation)
  if (lessonId === 'matrix-rank') {
    return {
      title: bg ? 'Гаусово елиминиране: зависимият ред се нулира и разкрива rank(A) = 2' : 'Gaussian elimination: dependent row zeroes out revealing rank(A) = 2',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Началната 3×3 матрица има три реда, но R₂ = 2·R₁ е скрито зависим.' : 'The 3×3 matrix has 3 rows, but R₂ = 2·R₁ is linearly dependent.' },
        { start: 0.35, label: bg ? 'Изваждаме 2·R₁ от R₂ и R₁ от R₃: зависимият ред се превръща в нули.' : 'Subtract 2·R₁ from R₂ and R₁ from R₃: the dependent row zeroes out.' },
        { start: 0.72, label: bg ? 'Остават точно 2 водещи елемента (пивота) в стъпаловидната форма: rank = 2.' : 'Exactly 2 nonzero pivots remain in echelon form: rank = 2.' },
      ],
      draw(d, t) {
        const p1 = easeInOutCubic(phaseProgress(t, 0.25, 0.55));
        const p2 = easeInOutCubic(phaseProgress(t, 0.62, 0.88));

        const rows = [
          [1, 2, 3],
          [lerp(2, 0, p1), lerp(4, 0, p1), lerp(6, 0, p1)],
          [lerp(1, 0, p1), lerp(1, -1, p1), lerp(1, -2, p1)],
        ];
        const yOrder = [0, lerp(1, 2, p2), lerp(2, 1, p2)];

        const bx = 210, by = 78, cw = 96, ch = 56;
        d.line(bx - 16, by - 8, bx - 16, by + 3 * ch + 6, { color: PALETTE.inkDark, width: 2.8 });
        d.line(bx + 3 * cw + 16, by - 8, bx + 3 * cw + 16, by + 3 * ch + 6, { color: PALETTE.inkDark, width: 2.8 });

        rows.forEach((row, r) => {
          const y = by + yOrder[r] * ch;
          const isZero = r === 1 && p1 > 0.85;
          row.forEach((val, c) => {
            const x = bx + c * cw;
            const isPivot = (r === 0 && c === 0) || (r === 2 && c === 1 && p1 > 0.85);
            d.box(x + 6, y + 6, cw - 12, ch - 12, {
              fill: isPivot ? PALETTE.copperSoft : isZero ? '#eef0f5' : '#ffffff',
              stroke: isPivot ? PALETTE.copper : PALETTE.gridStrong,
              lineWidth: isPivot ? 2 : 1.2,
              r: 8,
            });
            d.text(Math.abs(val) < 0.05 ? '0' : val.toFixed(Math.abs(val - Math.round(val)) < 0.05 ? 0 : 1), x + cw / 2, y + ch / 2, {
              size: 17,
              weight: isPivot ? '700' : '600',
              color: isPivot ? PALETTE.copperDark : isZero ? PALETTE.mutedLight : PALETTE.ink,
              mono: true,
            });
          });
        });

        d.badge(p2 > 0.7 ? '2 пивота  ⇒  rank(A) = 2' : p1 > 0.7 ? 'R₂ → [0, 0, 0]' : 'R₂ = 2 · R₁', 360, 294, {
          bg: p2 > 0.7 ? PALETTE.teal : PALETTE.inkDark,
          border: p2 > 0.7 ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 14,
          h: 32,
        });
      },
    };
  }

  // 14. Eigenvalues and Eigenvectors (Spinning Test Vector Aligning with A*v!)
  if (lessonId === 'eigenvalues-and-eigenvectors') {
    return {
      title: bg ? 'Търсене на собствени посоки: кога Av лежи точно върху правата на v?' : 'Sweeping for eigen-directions: when does Av align with v?',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'За повечето вектори v образът Av се отклонява под ъгъл.' : 'For most vectors v, the transformed vector Av swings off-axis.' },
        { start: 0.4, label: bg ? 'В собствените посоки Av остава точно върху правата на v, само разтегнат λ пъти!' : 'Along eigen-directions, Av locks onto v’s line, only stretched by λ!' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3.8, 3.8], [-2.5, 2.5], { stepX: 1, stepY: 1 });
        // Symmetric matrix A = [[2, 1], [1, 2]] -> eigenvectors (1,1) with lambda=3 and (-1,1) with lambda=1
        const theta = t * Math.PI * 2;
        const vx = Math.cos(theta), vy = Math.sin(theta);
        const avx = 2 * vx + 1 * vy;
        const avy = 1 * vx + 2 * vy;

        const O = [plane.toX(0), plane.toY(0)];
        // Faint eigen-lines y = x and y = -x
        d.line(plane.toX(-2.5), plane.toY(-2.5), plane.toX(2.5), plane.toY(2.5), { color: PALETTE.tealBorder, width: 1.6, dash: [5, 5] });
        d.line(plane.toX(-2.5), plane.toY(2.5), plane.toX(2.5), plane.toY(-2.5), { color: PALETTE.tealBorder, width: 1.6, dash: [5, 5] });

        const cross = Math.abs(vx * avy - vy * avx);
        const aligned = cross < 0.18;
        const lam = vx * avx + vy * avy;

        d.arrow(O[0], O[1], plane.toX(avx * 0.72), plane.toY(avy * 0.72), { color: aligned ? PALETTE.teal : PALETTE.copper, width: aligned ? 4 : 3 });
        d.arrow(O[0], O[1], plane.toX(vx * 0.72), plane.toY(vy * 0.72), { color: PALETTE.inkDark, width: 3 });

        d.text('v', plane.toX(vx * 0.9), plane.toY(vy * 0.9), { size: 13, weight: '700', color: PALETTE.inkDark, mono: true });
        d.text('Av', plane.toX(avx * 0.8), plane.toY(avy * 0.8), { size: 13, weight: '700', color: aligned ? PALETTE.teal : PALETTE.copperDark, mono: true });

        d.badge(aligned ? `Собствен вектор!  Av = ${Math.round(lam)}v` : 'Av ∦ v', 506, 52, {
          bg: aligned ? PALETTE.teal : PALETTE.inkDark,
          border: aligned ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 13,
          h: 28,
        });
      },
    };
  }

  // 15. Orthogonality and Gram-Schmidt (Perpendicular Shadow Subtraction)
  if (lessonId === 'orthogonality-and-gram-schmidt') {
    return {
      title: bg ? 'Процес на Грам-Шмид: изваждане на проекцията до прав ъгъл 90°' : 'Gram-Schmidt process: subtracting the projection to reach 90°',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Започваме с два наклонени вектора v₁ и v₂.' : 'Start with two slanted vectors v₁ and v₂.' },
        { start: 0.35, label: bg ? 'Спускаме проекцията proj(v₂) върху v₁ и я изваждаме от v₂.' : 'Drop projection proj(v₂) onto v₁ and subtract it from v₂.' },
        { start: 0.72, label: bg ? 'Новият вектор u₂ = v₂ − proj(v₂) стои строго под 90° спрямо u₁.' : 'The resulting vector u₂ = v₂ − proj(v₂) stands strictly at 90° to u₁.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-1, 5], [-1, 3.5], { stepX: 1, stepY: 1 });
        const pProj = easeInOutCubic(phaseProgress(t, 0.2, 0.5));
        const pSub = easeInOutCubic(phaseProgress(t, 0.52, 0.84));

        const O = [plane.toX(0), plane.toY(0)];
        const u1 = [plane.toX(3.5), plane.toY(0)];
        const v2 = [plane.toX(2.2), plane.toY(2.4)];
        const projEnd = [plane.toX(2.2 * pProj), plane.toY(0)];
        const curTip = [plane.toX(lerp(2.2, 0, pSub)), plane.toY(2.4)];

        // Ghost original v2
        d.arrow(O[0], O[1], v2[0], v2[1], { color: PALETTE.gridStrong, width: 2, dash: [4, 4] });
        if (pProj > 0.05) {
          d.line(v2[0], v2[1], plane.toX(2.2), plane.toY(0), { color: PALETTE.cobalt, width: 1.6, dash: [4, 4], alpha: pProj });
          d.arrow(O[0], O[1], projEnd[0], projEnd[1], { color: PALETTE.cobalt, width: 3.4 });
        }

        d.arrow(O[0], O[1], u1[0], u1[1], { color: PALETTE.inkDark, width: 3.2 });
        d.arrow(O[0], O[1], curTip[0], curTip[1], { color: pSub > 0.9 ? PALETTE.teal : PALETTE.copper, width: 3.4 });

        if (pSub > 0.9) {
          d.box(O[0], O[1] - 18, 18, 18, { fill: 'transparent', stroke: PALETTE.teal, lineWidth: 2, r: 0 });
        }

        d.text('u₁', u1[0] + 12, u1[1] + 4, { size: 13, weight: '700', color: PALETTE.inkDark, mono: true });
        d.text(pSub > 0.85 ? 'u₂ (⊥ u₁)' : 'v₂', curTip[0] + 24, curTip[1] - 8, { size: 13, weight: '700', color: pSub > 0.85 ? PALETTE.teal : PALETTE.copperDark, mono: true });
        d.badge(pSub > 0.85 ? 'u₁ · u₂ = 0  (90°)' : 'u₂ = v₂ − proj_{u₁}(v₂)', 504, 52, { bg: pSub > 0.85 ? PALETTE.teal : PALETTE.inkDark, border: 'transparent', color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 16. Quadratic Forms and Sylvester (Contour Morph: Ellipse -> Saddle)
  if (lessonId === 'quadratic-forms-and-sylvester') {
    return {
      title: bg ? 'Линии на ниво на Q(x, y) = x² + λ₂y²: елипса (λ₂ > 0) → седло (λ₂ < 0)' : 'Level contours of Q(x, y) = x² + λ₂y²: ellipse → saddle',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При λ₁ > 0 и λ₂ > 0 (положително определена) контурите са затворени елипси.' : 'When λ₁ > 0 and λ₂ > 0 (positive definite), contours are closed ellipses.' },
        { start: 0.45, label: bg ? 'При λ₂ = 0 формата се изражда в успоредни прави.' : 'At λ₂ = 0 the form degenerates into parallel lines.' },
        { start: 0.72, label: bg ? 'При λ₂ < 0 (неопределена) се появяват хиперболични седлови контури.' : 'When λ₂ < 0 (indefinite), hyperbolic saddle contours emerge.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3.5, 3.5], [-2.2, 2.2], { stepX: 1, stepY: 1 });
        const lam2 = lerp(1.6, -1.2, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const O = [plane.toX(0), plane.toY(0)];
        const sx = plane.toX(1) - O[0];
        const sy = O[1] - plane.toY(1);

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(56, 26, 608, 284, 10);
        d.ctx.clip();

        if (lam2 > 0.08) {
          for (const c of [0.5, 1.4, 2.6, 4.2]) {
            const rx = Math.sqrt(c) * sx;
            const ry = Math.sqrt(c / lam2) * sy;
            d.ctx.beginPath();
            d.ctx.ellipse(O[0], O[1], rx, ry, 0, 0, Math.PI * 2);
            d.ctx.strokeStyle = PALETTE.teal;
            d.ctx.lineWidth = 2;
            d.ctx.stroke();
          }
        } else if (lam2 < -0.08) {
          const k = Math.sqrt(-lam2);
          for (const c of [0.5, 1.4, 2.6]) {
            d.plotFn(plane, (x) => (x * x >= c ? Math.sqrt((x * x - c) / -lam2) : NaN), { color: PALETTE.copper, width: 2 });
            d.plotFn(plane, (x) => (x * x >= c ? -Math.sqrt((x * x - c) / -lam2) : NaN), { color: PALETTE.copper, width: 2 });
            d.plotFn(plane, (x) => Math.sqrt((x * x + c) / -lam2), { color: PALETTE.cobalt, width: 1.8 });
            d.plotFn(plane, (x) => -Math.sqrt((x * x + c) / -lam2), { color: PALETTE.cobalt, width: 1.8 });
          }
          d.plotFn(plane, (x) => x / k, { color: PALETTE.mutedLight, width: 1.4, dash: [4, 4] });
          d.plotFn(plane, (x) => -x / k, { color: PALETTE.mutedLight, width: 1.4, dash: [4, 4] });
        } else {
          for (const x0 of [-1.8, -1, 1, 1.8]) {
            d.line(plane.toX(x0), 26, plane.toX(x0), 310, { color: PALETTE.amber, width: 2.2 });
          }
        }
        d.ctx.restore();

        const kind = lam2 > 0.08 ? (bg ? 'Положително определена' : 'Positive definite') : lam2 < -0.08 ? (bg ? 'Неопределена (седло)' : 'Indefinite (saddle)') : (bg ? 'Полуопределена' : 'Semidefinite');
        d.badge(`λ₁ = 1.0, λ₂ = ${lam2.toFixed(2)}  |  ${kind}`, 478, 52, {
          bg: lam2 > 0.08 ? PALETTE.teal : lam2 < -0.08 ? PALETTE.copper : PALETTE.inkDark,
          border: 'transparent',
          color: '#ffffff',
          mono: true,
          size: 12,
          h: 28,
        });
      },
    };
  }

  // 17. Singular Value Decomposition (SVD)
  if (lessonId === 'svd-and-low-rank-approximation') {
    return {
      title: bg ? 'Сингулярно разлагане A = U Σ Vᵀ: завъртане, разтягане, завъртане' : 'Singular Value Decomposition A = U Σ Vᵀ: rotate, stretch, rotate',
      durationMs: 9500,
      phases: [
        { start: 0, label: bg ? 'Стъпка 1 (Vᵀ): ортогонално завъртаме единичната окръжност, докато v₁ и v₂ съвпаднат с осите.' : 'Step 1 (Vᵀ): orthogonally rotate the unit circle so v₁ and v₂ align with the axes.' },
        { start: 0.28, label: bg ? 'Стъпка 2 (Σ): разтягаме по осите със сингулярните стойности σ₁ = 2.3 и σ₂ = 0.7.' : 'Step 2 (Σ): stretch along the axes by singular values σ₁ = 2.3 and σ₂ = 0.7.' },
        { start: 0.56, label: bg ? 'Стъпка 3 (U): завъртаме елипсата в крайната посока u₁, u₂ на образа Ax.' : 'Step 3 (U): rotate the ellipse into its final image directions u₁, u₂.' },
        { start: 0.80, label: bg ? 'Екарт-Янг: изпускането на малката ос σ₂ дава оптималната апроксимация от ранг 1.' : 'Eckart-Young: dropping the minor axis σ₂ yields the optimal rank-1 approximation.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 30, y: 26, w: 430, h: 288 }, [-2.8, 2.8], [-2.0, 2.0], { stepX: 1, stepY: 1 });
        const p1 = easeInOutCubic(phaseProgress(t, 0.03, 0.25));
        const p2 = easeInOutCubic(phaseProgress(t, 0.30, 0.53));
        const p3 = easeInOutCubic(phaseProgress(t, 0.58, 0.77));
        const p4 = easeInOutCubic(phaseProgress(t, 0.82, 0.96));

        const preAngle = lerp(0.55, 0, p1);
        const sx = lerp(1.0, 2.25, p2);
        const sy = lerp(1.0, 0.68, p2) * lerp(1.0, 0.04, p4);
        const postAngle = lerp(0, 0.48, p3);

        const transform = (x, y) => {
          // Apply pre-rotation, scale, then post-rotation
          const c0 = Math.cos(-preAngle);
          const s0 = Math.sin(-preAngle);
          const x1 = (x * c0 - y * s0) * sx;
          const y1 = (x * s0 + y * c0) * sy;
          const c1 = Math.cos(postAngle);
          const s1 = Math.sin(postAngle);
          return { x: x1 * c1 - y1 * s1, y: x1 * s1 + y1 * c1 };
        };

        // Ghost unit circle
        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const th = (i / 64) * Math.PI * 2;
          const gx = plane.toX(Math.cos(th));
          const gy = plane.toY(Math.sin(th));
          if (i === 0) d.ctx.moveTo(gx, gy);
          else d.ctx.lineTo(gx, gy);
        }
        d.ctx.closePath();
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 1.4;
        d.ctx.setLineDash([4, 4]);
        d.ctx.stroke();
        d.ctx.restore();

        // Active morphed ellipse
        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
          const th = (i / 72) * Math.PI * 2;
          const pt = transform(Math.cos(th), Math.sin(th));
          const ex = plane.toX(pt.x);
          const ey = plane.toY(pt.y);
          if (i === 0) d.ctx.moveTo(ex, ey);
          else d.ctx.lineTo(ex, ey);
        }
        d.ctx.closePath();
        d.ctx.fillStyle = p4 > 0.1 ? 'rgba(45,122,110,0.14)' : 'rgba(224,109,56,0.14)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();

        // Principal singular vectors
        const e1 = transform(Math.cos(preAngle), Math.sin(preAngle));
        const e2 = transform(-Math.sin(preAngle), Math.cos(preAngle));
        const ox = plane.toX(0);
        const oy = plane.toY(0);
        d.arrow(ox, oy, plane.toX(e1.x), plane.toY(e1.y), { color: PALETTE.copper, width: 3.2, head: 8 });
        d.arrow(ox, oy, plane.toX(e2.x), plane.toY(e2.y), { color: PALETTE.teal, width: 2.6, head: 7 });
        d.text(p2 > 0.3 ? 'σ₁ u₁' : 'v₁', plane.toX(e1.x) + 12, plane.toY(e1.y) - 8, { size: 11.5, weight: '700', color: PALETTE.copperDark, mono: true });
        if (p4 < 0.7) {
          d.text(p2 > 0.3 ? 'σ₂ u₂' : 'v₂', plane.toX(e2.x) - 10, plane.toY(e2.y) - 12, { size: 11.5, weight: '700', color: PALETTE.teal, mono: true });
        }

        // Right-side stage indicator panel
        const stages = [
          { tag: '1. Vᵀ', desc: bg ? 'Завъртане на входа' : 'Input rotation', active: t < 0.28 },
          { tag: '2. Σ', desc: 'σ₁ = 2.25,  σ₂ = 0.68', active: t >= 0.28 && t < 0.56 },
          { tag: '3. U', desc: bg ? 'Завъртане на изхода' : 'Output rotation', active: t >= 0.56 && t < 0.80 },
          { tag: '4. A₁', desc: bg ? 'Ранг 1: грешка = σ₂' : 'Rank 1: error = σ₂', active: t >= 0.80 },
        ];
        d.box(476, 26, 214, 288, { fill: '#f7f8fa', stroke: PALETTE.gridStrong, lineWidth: 1.2, r: 10 });
        d.text('A = U · Σ · Vᵀ', 583, 50, { size: 13.5, weight: '800', color: PALETTE.inkDark, mono: true });
        stages.forEach((st, idx) => {
          const syBox = 72 + idx * 57;
          d.box(490, syBox, 186, 46, {
            fill: st.active ? PALETTE.inkDark : '#ffffff',
            stroke: st.active ? PALETTE.copper : PALETTE.gridStrong,
            lineWidth: st.active ? 2 : 1.1,
            r: 8,
          });
          d.text(st.tag, 504, syBox + 17, { align: 'left', size: 12, weight: '800', color: st.active ? '#f3a683' : PALETTE.inkDark, mono: true });
          d.text(st.desc, 504, syBox + 34, { align: 'left', size: 10.5, weight: '600', color: st.active ? '#ffffff' : PALETTE.muted });
        });
      },
    };
  }

  // 18. Least Squares & Orthogonal Projection (Shrinking residual squares & r ⊥ Col(A))
  if (lessonId === 'least-squares-and-orthogonal-projection') {
    return {
      title: bg ? 'Най-малки квадрати: въртене на правата към минимума на Σ rᵢ² и проекция r ⊥ Col(A)' : 'Least squares: rotating line to minimize Σ rᵢ² and orthogonal projection r ⊥ Col(A)',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Кандидат-правата се завърта и квадратите на остатъците rᵢ² се свиват.' : 'The candidate line rotates while the squared residual boxes rᵢ² shrink.' },
        { start: 0.62, label: bg ? 'В оптимума AᵀA x̂ = Aᵀb остатъкът r е перпендикулярен на Col(A) и RSS е минимално!' : 'At AᵀA x̂ = Aᵀb, the residual r is orthogonal to Col(A) and RSS hits its minimum!' },
      ],
      draw(d, t) {
        const settle = easeInOutCubic(phaseProgress(t, 0.08, 0.72));
        const pts = [
          { x: 1, y: 1.5 },
          { x: 2, y: 2.9 },
          { x: 3, y: 3.1 },
          { x: 4, y: 4.9 },
        ];
        // Optimal line for these 4 points: meanX=2.5, meanY=3.1, sxx=5, sxy=5.2 -> c1=1.04, c0=0.50
        const optC1 = 1.04;
        const optC0 = 0.5;
        const curC1 = lerp(0.18, optC1, settle);
        const curC0 = lerp(2.65, optC0, settle);

        // Left: Scatter plot with live squared residual boxes
        const plane = d.gridPlane({ x: 26, y: 26, w: 382, h: 288 }, [0, 5], [0, 6], { stepX: 1, stepY: 1, labelX: 'x', labelY: 'y' });
        const y0 = curC0;
        const y5 = curC0 + curC1 * 5;
        const isOpt = settle > 0.94;

        let rss = 0;
        pts.forEach((p) => {
          const yhat = curC0 + curC1 * p.x;
          const r = p.y - yhat;
          rss += r * r;
          const px = plane.toX(p.x);
          const py = plane.toY(p.y);
          const hy = plane.toY(yhat);
          const side = Math.abs(py - hy);
          const topY = Math.min(py, hy);
          d.ctx.save();
          d.ctx.fillStyle = isOpt ? 'rgba(45,122,110,0.18)' : 'rgba(224,109,56,0.22)';
          d.ctx.strokeStyle = isOpt ? PALETTE.teal : PALETTE.copper;
          d.ctx.lineWidth = 1.4;
          d.ctx.fillRect(px, topY, Math.min(side, 70), side);
          d.ctx.strokeRect(px, topY, Math.min(side, 70), side);
          d.ctx.restore();
          d.line(px, py, px, hy, { color: isOpt ? PALETTE.teal : PALETTE.copper, width: 2.2, dash: [4, 2] });
          d.dot(px, py, 5.5, PALETTE.inkDark, '#ffffff', 1.8);
          d.dot(px, hy, 4, PALETTE.teal, '#ffffff', 1.2);
        });

        d.line(plane.toX(0), plane.toY(y0), plane.toX(5), plane.toY(y5), {
          color: isOpt ? PALETTE.teal : PALETTE.copper,
          width: 3,
        });

        // Right: Orthogonal projection geometry + live RSS meter
        d.box(426, 26, 270, 288, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Ортогонална проекция' : 'Orthogonal projection', 561, 50, { size: 12.5, weight: '800', color: PALETTE.inkDark });

        // Col(A) plane trapezoid
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(452, 188);
        d.ctx.lineTo(506, 144);
        d.ctx.lineTo(670, 144);
        d.ctx.lineTo(616, 188);
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(45,122,110,0.12)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 1.8;
        d.ctx.stroke();
        d.ctx.restore();
        d.text('Col(A)', 634, 174, { size: 10.5, weight: '700', color: PALETTE.teal, mono: true });

        // Vector b, moving candidate Ay -> optimal p=Ax_hat
        const ox = 492;
        const oy = 172;
        const bx = 576;
        const by = 80;
        const candX = lerp(522, bx, settle);
        const candY = lerp(164, oy, settle);
        d.arrow(ox, oy, bx, by, { color: PALETTE.inkDark, width: 2.4, head: 8 });
        d.arrow(ox, oy, candX, candY, { color: PALETTE.teal, width: 2.4, head: 8 });
        d.line(candX, candY, bx, by, { color: isOpt ? PALETTE.teal : PALETTE.copper, width: 2.4, dash: [5, 3] });
        if (isOpt) {
          d.ctx.strokeStyle = PALETTE.teal;
          d.ctx.lineWidth = 1.6;
          d.ctx.strokeRect(bx - 12, oy - 12, 12, 12);
        }
        d.text('b', bx + 12, by, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('r', (candX + bx) / 2 + 12, (candY + by) / 2, { size: 12, weight: '800', color: isOpt ? PALETTE.teal : PALETTE.copperDark, mono: true });

        // Live RSS readout box
        d.box(444, 208, 234, 90, { fill: isOpt ? PALETTE.inkDark : PALETTE.copperSoft, stroke: isOpt ? PALETTE.inkDark : PALETTE.copper, r: 9 });
        d.text(`RSS = Σ rᵢ² = ${rss.toFixed(2)}`, 561, 236, { size: 14, weight: '800', color: isOpt ? '#86e3d3' : PALETTE.copperDark, mono: true });
        d.text(isOpt ? 'r ⊥ Col(A)  ⇒  AᵀA x̂ = Aᵀb' : (bg ? 'Свиване към проекцията...' : 'Shrinking to projection...'), 561, 266, {
          size: 11.5,
          weight: '700',
          color: isOpt ? '#f3a683' : PALETTE.inkDark,
          mono: isOpt,
        });
      },
    };
  }

  // 19. Word Problems and Mathematical Modeling (Meeting Motion + Two Pipes Rate)
  if (lessonId === 'word-problems-and-modeling') {
    return {
      title: bg
        ? 'Два класически модела: насрещно движение и съвместна работа на две тръби'
        : 'Two classic models: meeting motion and two pipes filling a tank together',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Ляво: две коли тръгват на 270 km една срещу друга и се срещат при t = 3 h (150 + 120 km).'
            : 'Left: two cars 270 km apart drive toward each other and meet at t = 3 h (150 + 120 km).',
        },
        {
          start: 0.5,
          label: bg
            ? 'Дясно: скоростите на двете тръби се събират (1/6 + 1/3 = 1/2 на час) и басейнът е пълен за 2 h.'
            : 'Right: pipe rates add (1/6 + 1/3 = 1/2 per hour), filling the tank completely in 2 h.',
        },
      ],
      draw(d, t) {
        const prog = easeInOutCubic(phaseProgress(t, 0.06, 0.86));

        // Left panel: Meeting motion (S = 270, v1 = 50, v2 = 40, t* = 3)
        d.box(24, 22, 328, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Модел 1: Движение (среща)' : 'Model 1: Meeting motion', 188, 46, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text('v₁ = 50 km/h   |   v₂ = 40 km/h', 188, 68, { size: 11, weight: '700', color: PALETTE.muted, mono: true });

        const roadX0 = 52;
        const roadX1 = 324;
        const roadW = roadX1 - roadX0;
        const roadY = 148;
        const curTimeM = prog * 3;
        const x1 = roadX0 + ((50 * curTimeM) / 270) * roadW;
        const x2 = roadX1 - ((40 * curTimeM) / 270) * roadW;
        const meetX = roadX0 + (150 / 270) * roadW;

        d.line(roadX0, roadY, roadX1, roadY, { color: '#d5dae4', width: 8 });
        d.line(roadX0, roadY, x1, roadY, { color: PALETTE.teal, width: 8 });
        d.line(x2, roadY, roadX1, roadY, { color: PALETTE.copper, width: 8 });
        d.line(meetX, roadY - 24, meetX, roadY + 24, { color: PALETTE.inkDark, width: 1.5, dash: [4, 3] });

        d.dot(x1, roadY, 8, PALETTE.teal, '#ffffff', 2);
        d.dot(x2, roadY, 8, PALETTE.copper, '#ffffff', 2);
        d.text('A', roadX0, roadY + 26, { size: 11.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text('B', roadX1, roadY + 26, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`${(50 * curTimeM).toFixed(0)} km`, (roadX0 + x1) / 2, roadY - 18, { size: 11, weight: '700', color: PALETTE.teal, mono: true });
        d.text(`${(40 * curTimeM).toFixed(0)} km`, (x2 + roadX1) / 2, roadY - 18, { size: 11, weight: '700', color: PALETTE.copperDark, mono: true });

        d.box(44, 206, 288, 94, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(`t = ${curTimeM.toFixed(2)} h`, 188, 232, { size: 15, weight: '800', color: '#ffffff', mono: true });
        d.text('50t + 40t = 270  ⇒  t = 3 h', 188, 258, { size: 12, weight: '800', color: '#86e3d3', mono: true });
        d.text(
          prog > 0.96 ? (bg ? 'Среща при 150 km от A!' : 'Meeting at 150 km from A!') : (bg ? 'Сближаване: 90 km/h' : 'Closing speed: 90 km/h'),
          188,
          282,
          { size: 11, weight: '600', color: '#f3a683' }
        );

        // Right panel: Two pipes filling a tank (T1 = 6h, T2 = 3h -> t* = 2h)
        d.box(368, 22, 328, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Модел 2: Съвместна работа' : 'Model 2: Combined work', 532, 46, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text('r₁ = 1/6   |   r₂ = 1/3   (1/h)', 532, 68, { size: 11, weight: '700', color: PALETTE.muted, mono: true });

        const curTimeW = prog * 2;
        const share1 = curTimeW / 6;
        const share2 = curTimeW / 3;
        const tankX = 456;
        const tankY = 92;
        const tankW = 152;
        const tankH = 102;
        const h1 = share1 * tankH;
        const h2 = share2 * tankH;

        d.box(tankX, tankY, tankW, tankH, { fill: PALETTE.surface, stroke: PALETTE.inkDark, lineWidth: 2, r: 8 });
        if (h1 > 1) {
          d.box(tankX + 2, tankY + tankH - h1 - 2, tankW - 4, h1, { fill: 'rgba(45,122,110,0.82)', stroke: null, r: 5 });
        }
        if (h2 > 1) {
          d.box(tankX + 2, tankY + tankH - h1 - h2 - 2, tankW - 4, h2, { fill: 'rgba(224,109,56,0.82)', stroke: null, r: 5 });
        }
        d.text(`${Math.round((share1 + share2) * 100)}%`, 532, tankY + tankH / 2, {
          size: 18,
          weight: '800',
          color: share1 + share2 > 0.55 ? '#ffffff' : PALETTE.inkDark,
          mono: true,
        });
        d.text(bg ? 'Тръба 1' : 'Pipe 1', 416, tankY + tankH - 18, { size: 10.5, weight: '700', color: PALETTE.teal });
        d.text(bg ? 'Тръба 2' : 'Pipe 2', 648, tankY + 34, { size: 10.5, weight: '700', color: PALETTE.copperDark });

        d.box(388, 206, 288, 94, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(`t = ${curTimeW.toFixed(2)} h`, 532, 232, { size: 15, weight: '800', color: '#ffffff', mono: true });
        d.text('(1/6 + 1/3)t = 1  ⇒  t = 2 h', 532, 258, { size: 12, weight: '800', color: '#86e3d3', mono: true });
        d.text(
          `${bg ? 'Дял' : 'Share'}: ${Math.round(share1 * 100)}% + ${Math.round(share2 * 100)}% = ${Math.round((share1 + share2) * 100)}%`,
          532,
          282,
          { size: 11, weight: '600', color: '#f3a683', mono: true }
        );
      },
    };
  }

  // 19. Factoring Polynomials & Algebraic Fractions (Live cancellation + probe gliding over hole at x=3)
  if (lessonId === 'factoring-and-rational-expressions') {
    return {
      title: bg
        ? 'Съкращаване на (x²−9)/(x²−5x+6) и поведение при дупката x = 3 и полюса x = 2'
        : 'Reducing (x²−9)/(x²−5x+6) and probing the hole at x = 3 vs. pole at x = 2',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Разлагаме числителя (x+3)(x−3) и знаменателя (x−2)(x−3), записваме ДМ: x ≠ 2, 3.'
            : 'Factor numerator (x+3)(x−3) and denominator (x−2)(x−3), recording Domain: x ≠ 2, 3.',
        },
        {
          start: 0.45,
          label: bg
            ? 'Точката се плъзга по (x+3)/(x−2) и прескача отстранимата дупка (3, 6), където оригиналът е 0/0.'
            : 'The probe glides along (x+3)/(x−2) and hops over the removable hole (3, 6) where the original is 0/0.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const pCancel = easeInOutCubic(clamp01(t / 0.35));
        const probeX = lerp(2.35, 4.9, (t * 1.15) % 1);
        const probeY = (probeX + 3) / (probeX - 2);
        const nearHole = Math.abs(probeX - 3) < 0.16;

        // Left: Graph of y = (x+3)/(x-2) on x in [0, 5.5], y in [-4, 12]
        d.box(22, 22, 392, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        const gx0 = 56;
        const gx1 = 392;
        const gyTop = 52;
        const gyBot = 294;
        const xToPx = (x) => gx0 + (x / 5.5) * (gx1 - gx0);
        const yToPx = (y) => gyBot - ((y + 4) / 16) * (gyBot - gyTop);

        d.text(bg ? 'Графика с асимптота x=2 и дупка (3, 6)' : 'Graph with asymptote x=2 & hole (3, 6)', 218, 40, {
          size: 12.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        // Axes
        d.line(gx0, yToPx(0), gx1, yToPx(0), { color: '#9da2b3', width: 1.2 });
        d.line(xToPx(0), gyTop, xToPx(0), gyBot, { color: '#9da2b3', width: 1.2 });

        // Vertical asymptote x = 2
        d.line(xToPx(2), gyTop, xToPx(2), gyBot, { color: PALETTE.cobalt, width: 1.8, dash: [5, 4] });
        d.text('x = 2', xToPx(2) - 22, gyTop + 14, { size: 11, weight: '800', color: PALETTE.cobalt, mono: true });

        // Left branch (0..1.55) and Right branch (2.4..5.4)
        const drawBranch = (xStart, xEnd) => {
          ctx.save();
          ctx.beginPath();
          let started = false;
          for (let i = 0; i <= 70; i++) {
            const x = lerp(xStart, xEnd, i / 70);
            const y = (x + 3) / (x - 2);
            if (y < -4 || y > 12) continue;
            const px = xToPx(x);
            const py = yToPx(y);
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.strokeStyle = PALETTE.teal;
          ctx.lineWidth = 2.6;
          ctx.stroke();
          ctx.restore();
        };
        drawBranch(0, 1.48);
        drawBranch(2.42, 5.4);

        // Removable hole at (3, 6)
        const hx = xToPx(3);
        const hy = yToPx(6);
        d.dot(hx, hy, 7.5, '#ffffff', PALETTE.copper, 2.8);
        d.text('(3, 6)', hx + 26, hy - 10, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });

        // Moving probe
        if (probeY >= -4 && probeY <= 12) {
          const px = xToPx(probeX);
          const py = yToPx(probeY);
          d.dot(px, py, 5.5, nearHole ? PALETTE.copper : PALETTE.inkDark, '#ffffff', 1.8);
        }

        // Right algebraic panel
        d.box(430, 22, 268, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Стъпки на разлагане' : 'Factoring Steps', 564, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(448, 66, 232, 64, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text('(x + 3)(x − 3)', 564, 88, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });
        d.line(486, 98, 642, 98, { color: PALETTE.inkDark, width: 1.5 });
        d.text('(x − 2)(x − 3)', 564, 114, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        if (pCancel > 0.2) {
          d.line(568, 92, 622, 76, { color: PALETTE.copper, width: 2.4 });
          d.line(568, 120, 622, 104, { color: PALETTE.copper, width: 2.4 });
        }

        d.box(448, 144, 232, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text('= (x + 3) / (x − 2)', 564, 168, { size: 13.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? 'ДМ: x ≠ 2,  x ≠ 3' : 'Domain: x ≠ 2,  x ≠ 3', 564, 192, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(448, 222, 232, 78, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(`x = ${probeX.toFixed(2)}`, 564, 246, { size: 13, weight: '800', color: '#ffffff', mono: true });
        d.text(
          nearHole ? (bg ? '0 / 0 — ДУПКА (извън ДМ!)' : '0 / 0 — HOLE (excluded!)') : `y = ${probeY.toFixed(2)}`,
          564,
          274,
          { size: 12.5, weight: '800', color: nearHole ? '#f3a683' : '#86e3d3', mono: true }
        );
      },
    };
  }

  // 20. Linear Functions & Graphs (Pivoting slope a around (0, b) + live Δx=1, Δy=a triangle)
  if (lessonId === 'linear-functions-and-graphs') {
    return {
      title: bg
        ? 'Завъртане на правата y = ax + 2 около отреза (0, 2): наклон a и нула x₀ = −b/a'
        : 'Pivoting y = ax + 2 around (0, 2): live slope a and gliding zero x₀ = −b/a',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При a > 0 правата расте нагоре надясно и нулата x₀ = −2/a е отрицателна.'
            : 'When a > 0 the line rises to the right and its zero x₀ = −2/a is negative.',
        },
        {
          start: 0.5,
          label: bg
            ? 'При a = 0 правата е хоризонтална, а при a < 0 намалява и пресича Ox в положителната полуос.'
            : 'At a = 0 the line turns horizontal, and for a < 0 it falls with a positive x-intercept.',
        },
      ],
      draw(d, t) {
        const a = 2.0 * Math.cos(t * Math.PI * 2);
        const b = 2.0;
        const isZero = Math.abs(a) < 0.14;
        const x0 = isZero ? null : -b / a;

        // Left: Coordinate plane
        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-5.2, 5.2], [-3.5, 4.5], { stepX: 1, stepY: 1, labelX: 'x', labelY: 'y' });
        const xMin = -5.2;
        const xMax = 5.2;

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        // Line y = ax + b
        d.line(plane.toX(xMin), plane.toY(a * xMin + b), plane.toX(xMax), plane.toY(a * xMax + b), {
          color: a > 0.14 ? PALETTE.teal : a < -0.14 ? PALETTE.copper : PALETTE.cobalt,
          width: 3.2,
        });

        // Slope triangle at x=0 -> x=1
        const p0x = plane.toX(0);
        const p0y = plane.toY(b);
        const p1x = plane.toX(1);
        const p1y = plane.toY(a + b);
        d.line(p0x, p0y, p1x, p0y, { color: PALETTE.cobalt, width: 2, dash: [4, 2] });
        d.line(p1x, p0y, p1x, p1y, { color: PALETTE.cobalt, width: 2.2 });
        d.text('Δx=1', (p0x + p1x) / 2, p0y + (a >= 0 ? 14 : -10), { size: 10.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`a=${a.toFixed(1)}`, p1x + 26, (p0y + p1y) / 2, { size: 11, weight: '800', color: PALETTE.cobalt, mono: true });

        // y-intercept pivot (0, 2)
        d.dot(p0x, p0y, 6.5, PALETTE.inkDark, '#ffffff', 2);

        // x-intercept if inside view
        if (x0 !== null && Math.abs(x0) <= 5.0) {
          d.dot(plane.toX(x0), plane.toY(0), 6, PALETTE.copper, '#ffffff', 2);
          d.text(`x₀=${x0.toFixed(1)}`, plane.toX(x0), plane.toY(0) + 18, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
        }
        d.ctx.restore();

        // Right telemetry card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text('f(x) = a·x + 2', 580, 48, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        const stateColor = a > 0.14 ? PALETTE.teal : a < -0.14 ? PALETTE.copperDark : PALETTE.cobalt;
        const stateBg = a > 0.14 ? PALETTE.tealSoft : a < -0.14 ? PALETTE.copperSoft : '#e6edf8';
        const stateTxt = a > 0.14 ? (bg ? 'Растяща (a > 0) ↗' : 'Increasing (a > 0) ↗') : a < -0.14 ? (bg ? 'Намаляваща (a < 0) ↘' : 'Decreasing (a < 0) ↘') : (bg ? 'Постоянна (a = 0) →' : 'Constant (a = 0) →');

        d.box(480, 68, 200, 54, { fill: stateBg, stroke: stateColor, lineWidth: 1.5, r: 8 });
        d.text(stateTxt, 580, 95, { size: 12.5, weight: '800', color: stateColor });

        d.box(480, 136, 200, 68, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`a = ${a.toFixed(2)}`, 580, 159, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`b = +2.00  →  (0, 2)`, 580, 185, { size: 12, weight: '700', color: PALETTE.muted, mono: true });

        d.box(480, 218, 200, 80, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Нула x₀ = −b / a' : 'Zero x₀ = −b / a', 580, 242, { size: 11, weight: '700', color: '#cfd3df' });
        d.text(x0 !== null ? `x₀ = ${x0.toFixed(2)}` : (bg ? 'няма нула' : 'no zero'), 580, 271, { size: 15, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // 21. Quadratic Functions & Parabolas (Vertical shift crossing D>0 -> D=0 -> D<0 + mirror points)
  if (lessonId === 'quadratic-functions-and-parabolas') {
    return {
      title: bg
        ? 'Парабола y = (x − 1)² + y₀: връх, ос на симетрия и преход D > 0 → D = 0 → D < 0'
        : 'Parabola y = (x − 1)² + y₀: vertex, symmetry axis & D > 0 → D = 0 → D < 0',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Когато върхът е под оста Ox (y₀ < 0), D > 0 и параболата има две симетрични нули x₁, x₂.'
            : 'When the vertex lies below the x-axis (y₀ < 0), D > 0 and two symmetric zeros appear.',
        },
        {
          start: 0.5,
          label: bg
            ? 'При y₀ = 0 параболата се допира в една точка (D = 0), а при y₀ > 0 лежи изцяло над Ox (D < 0).'
            : 'At y₀ = 0 the vertex touches the x-axis (D = 0); for y₀ > 0 the parabola floats above Ox (D < 0).',
        },
      ],
      draw(d, t) {
        const y0 = lerp(-3.0, 2.2, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const x0 = 1.0;
        const D = -4 * y0; // since f(x) = (x - 1)^2 + y0 = x^2 - 2x + (1 + y0), D = 4 - 4(1 + y0) = -4*y0
        const mirrorT = 1.35;

        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-3.5, 5.5], [-4.0, 5.0], { stepX: 1, stepY: 1, labelX: 'x', labelY: 'y' });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        // Axis of symmetry x = 1
        d.line(plane.toX(x0), 22, plane.toX(x0), 318, { color: PALETTE.cobalt, width: 1.8, dash: [5, 4] });

        // Parabola curve
        d.plotFn(plane, (x) => (x - x0) * (x - x0) + y0, { color: PALETTE.copper, width: 3.2 });

        // Symmetric mirror points (x0 - t, y) and (x0 + t, y)
        const ym = mirrorT * mirrorT + y0;
        d.line(plane.toX(x0 - mirrorT), plane.toY(ym), plane.toX(x0 + mirrorT), plane.toY(ym), {
          color: PALETTE.teal,
          width: 1.8,
          dash: [4, 3],
        });
        d.dot(plane.toX(x0 - mirrorT), plane.toY(ym), 5, PALETTE.teal, '#ffffff', 1.6);
        d.dot(plane.toX(x0 + mirrorT), plane.toY(ym), 5, PALETTE.teal, '#ffffff', 1.6);

        // Real roots if D >= 0
        if (D > 0.08) {
          const r = Math.sqrt(-y0);
          d.dot(plane.toX(x0 - r), plane.toY(0), 6, PALETTE.teal, '#ffffff', 2);
          d.dot(plane.toX(x0 + r), plane.toY(0), 6, PALETTE.teal, '#ffffff', 2);
        }

        // Vertex dot
        d.dot(plane.toX(x0), plane.toY(y0), 6.5, PALETTE.copperDark, '#ffffff', 2);
        d.text(`V(1, ${y0.toFixed(1)})`, plane.toX(x0) + 42, plane.toY(y0) + 14, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.ctx.restore();

        // Right telemetry card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Върхов вид' : 'Vertex Form', 580, 46, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 64, 200, 56, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`(x − 1)² ${y0 >= 0 ? '+' : '−'} ${Math.abs(y0).toFixed(2)}`, 580, 92, { size: 13.5, weight: '800', color: PALETTE.copperDark, mono: true });

        const rootState =
          D > 0.15
            ? bg ? 'D > 0 → 2 реални нули' : 'D > 0 → 2 real zeros'
            : D < -0.15
              ? bg ? 'D < 0 → 0 нули (над Ox)' : 'D < 0 → 0 zeros (above Ox)'
              : bg ? 'D ≈ 0 → 1 допирна нула' : 'D ≈ 0 → 1 tangent zero';
        const rootColor = D > 0.15 ? PALETTE.teal : D < -0.15 ? PALETTE.cobalt : PALETTE.copperDark;
        const rootBg = D > 0.15 ? PALETTE.tealSoft : D < -0.15 ? '#e6edf8' : PALETTE.copperSoft;

        d.box(480, 134, 200, 68, { fill: rootBg, stroke: rootColor, lineWidth: 1.5, r: 8 });
        d.text(`D = ${D.toFixed(2)}`, 580, 158, { size: 14, weight: '800', color: rootColor, mono: true });
        d.text(rootState, 580, 183, { size: 11, weight: '700', color: rootColor });

        d.box(480, 216, 200, 82, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Симетрия: x = 1' : 'Symmetry: x = 1', 580, 240, { size: 12, weight: '700', color: '#cfd3df', mono: true });
        d.text(`y_min = ${y0.toFixed(2)}`, 580, 266, { size: 15, weight: '800', color: '#86e3d3', mono: true });
        d.text('f(1−t) = f(1+t)', 580, 286, { size: 11, weight: '700', color: '#f3a683', mono: true });
      },
    };
  }

  // 22. Algebraic Expressions & Monomials (Morphing area tiles for (x + b)(x + d))
  if (lessonId === 'algebraic-expressions-and-monomials') {
    return {
      title: bg
        ? 'Динамични плочки за (x + 2)(x + 3) = x² + 5x + 6 при промяна на променливата x'
        : 'Morphing area tiles for (x + 2)(x + 3) = x² + 5x + 6 as variable x grows',
      durationMs: 9000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато променливата x расте, плочката x² расте квадратично, а двете подобни ленти 3x и 2x се събират в 5x.'
            : 'As variable x grows, the x² square grows quadratically while like strips 3x and 2x merge into 5x.',
        },
        {
          start: 0.55,
          label: bg
            ? 'Сборът на четирите плочки x² + 3x + 2x + 6 винаги съвпада точно с произведението (x + 2)(x + 3).'
            : 'The sum of all four tiles x² + 3x + 2x + 6 always equals the product (x + 2)(x + 3) identically.',
        },
      ],
      draw(d, t) {
        const xVal = lerp(1.5, 5.2, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const b = 2;
        const c = 3;
        const pxPerUnit = 32;
        const xPx = xVal * pxPerUnit;
        const bPx = b * pxPerUnit;
        const cPx = c * pxPerUnit;
        const ox = 64;
        const oy = 56;

        d.box(22, 22, 424, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        // 4 tiles
        d.box(ox, oy, xPx, xPx, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 4 });
        d.box(ox + xPx, oy, cPx, xPx, { fill: '#e6edf8', stroke: PALETTE.cobalt, lineWidth: 1.8, r: 4 });
        d.box(ox, oy + xPx, xPx, bPx, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.8, r: 4 });
        d.box(ox + xPx, oy + xPx, cPx, bPx, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.8, r: 4 });

        d.text(`x² = ${(xVal * xVal).toFixed(1)}`, ox + xPx / 2, oy + xPx / 2 + 4, { size: 12, weight: '800', color: '#ffffff', mono: true });
        d.text(`3x`, ox + xPx + cPx / 2, oy + xPx / 2 + 4, { size: 12, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`2x`, ox + xPx / 2, oy + xPx + bPx / 2 + 4, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`6`, ox + xPx + cPx / 2, oy + xPx + bPx / 2 + 4, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        d.text(`x = ${xVal.toFixed(1)}`, ox + xPx / 2, oy - 12, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });
        d.text('+3', ox + xPx + cPx / 2, oy - 12, { size: 11.5, weight: '700', color: PALETTE.cobalt, mono: true });
        d.text('+2', ox - 18, oy + xPx + bPx / 2 + 4, { size: 11.5, weight: '700', color: PALETTE.teal, mono: true });

        const lhs = (xVal + b) * (xVal + c);
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text('(x + 2)(x + 3)', 580, 48, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        d.box(480, 68, 200, 60, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`x = ${xVal.toFixed(2)}`, 580, 91, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`(${(xVal + 2).toFixed(1)})·(${(xVal + 3).toFixed(1)}) = ${lhs.toFixed(1)}`, 580, 114, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });

        d.box(480, 142, 200, 66, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.4, r: 8 });
        d.text(bg ? 'Подобни членове' : 'Like terms', 580, 165, { size: 11.5, weight: '700', color: PALETTE.teal });
        d.text(`3x + 2x = 5x = ${(5 * xVal).toFixed(1)}`, 580, 190, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });

        d.box(480, 222, 200, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('x² + 5x + 6', 580, 250, { size: 14, weight: '800', color: '#86e3d3', mono: true });
        d.text(`= ${lhs.toFixed(1)}  ✓`, 580, 278, { size: 14, weight: '800', color: '#f3a683', mono: true });
      },
    };
  }

  // 23. Linear Inequalities & Intervals (Number-line scaling & mirror flip as multiplier k crosses 0)
  if (lessonId === 'linear-inequalities-and-intervals') {
    return {
      title: bg
        ? 'Умножаване на u = 1.5 < v = 3.5 с k ∈ [−2, +2]: обръщане на знака при k < 0'
        : 'Multiplying u = 1.5 < v = 3.5 by k ∈ [−2, +2]: sign flip as k crosses 0',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато множителят k > 0, точката k·u остава вляво от k·v (знакът < се запазва).'
            : 'While multiplier k > 0, point k·u stays left of k·v (the < direction is preserved).',
        },
        {
          start: 0.5,
          label: bg
            ? 'Щом k премине през 0 в отрицателната област (k < 0), точките се разменят и k·u > k·v!'
            : 'Once k crosses 0 into negative values (k < 0), the two points swap sides and k·u > k·v!',
        },
      ],
      draw(d, t) {
        const k = 2.0 * Math.cos(t * Math.PI * 2);
        const u = 1.5;
        const v = 3.5;
        const ku = k * u;
        const kv = k * v;
        const neg = k < -0.08;
        const zero = Math.abs(k) <= 0.08;

        const toX = (val) => 238 + val * 24;
        d.box(22, 22, 424, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        // Top reference axis
        d.text(bg ? 'Изходни точки: u = 1.5 < v = 3.5' : 'Original points: u = 1.5 < v = 3.5', 234, 58, { size: 12, weight: '800', color: PALETTE.muted });
        d.line(48, 96, 426, 96, { color: PALETTE.inkDark, width: 2 });
        d.line(238, 88, 238, 104, { color: PALETTE.muted, width: 1.5 });
        d.text('0', 238, 120, { size: 11, color: PALETTE.muted, mono: true });
        d.dot(toX(u), 96, 6, PALETTE.cobalt, '#ffffff', 1.8);
        d.dot(toX(v), 96, 6, PALETTE.copper, '#ffffff', 1.8);
        d.text('u', toX(u), 80, { size: 12, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text('v', toX(v), 80, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        // Connecting rays showing crossing at k < 0
        d.line(toX(u), 104, toX(ku), 218, { color: PALETTE.cobalt, width: 1.6, dash: [4, 3] });
        d.line(toX(v), 104, toX(kv), 218, { color: PALETTE.copper, width: 1.6, dash: [4, 3] });

        // Bottom transformed axis
        d.line(48, 226, 426, 226, { color: PALETTE.inkDark, width: 2.2 });
        d.line(238, 218, 238, 234, { color: PALETTE.muted, width: 1.5 });
        d.text('0', 238, 250, { size: 11, color: PALETTE.muted, mono: true });
        // Shaded segment between ku and kv
        d.line(toX(ku), 226, toX(kv), 226, { color: neg ? PALETTE.copper : PALETTE.teal, width: 5 });
        d.dot(toX(ku), 226, 7, PALETTE.cobalt, '#ffffff', 2);
        d.dot(toX(kv), 226, 7, PALETTE.copper, '#ffffff', 2);
        d.text(`k·u=${ku.toFixed(1)}`, toX(ku), 268, { size: 11, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`k·v=${kv.toFixed(1)}`, toX(kv), 206, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });

        // Right telemetry card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Обръщане на знака' : 'Inequality Sign Flip', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 70, 200, 58, { fill: neg ? PALETTE.copperSoft : PALETTE.tealSoft, stroke: neg ? PALETTE.copper : PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(`k = ${k.toFixed(2)}`, 580, 99, { size: 16, weight: '800', color: neg ? PALETTE.copperDark : PALETTE.teal, mono: true });

        d.box(480, 144, 200, 62, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`k·u = ${ku.toFixed(2)}`, 580, 168, { size: 12.5, weight: '700', color: PALETTE.cobalt, mono: true });
        d.text(`k·v = ${kv.toFixed(2)}`, 580, 192, { size: 12.5, weight: '700', color: PALETTE.copperDark, mono: true });

        d.box(480, 222, 200, 76, { fill: neg ? PALETTE.copperDark : PALETTE.inkDark, stroke: neg ? PALETTE.copperDark : PALETTE.inkDark, r: 9 });
        d.text(zero ? 'k·u = k·v = 0' : neg ? 'k·u  >  k·v !' : 'k·u  <  k·v', 580, 252, { size: 15, weight: '800', color: '#ffffff', mono: true });
        d.text(neg ? (bg ? 'Знакът се обърна!' : 'Sign flipped!') : (bg ? 'Знакът се запазва' : 'Sign preserved'), 580, 278, { size: 11.5, weight: '700', color: '#86e3d3' });
      },
    };
  }

  // 24. Vieta's Formulas & Quadratic Factoring (Sliding roots x1, x2 updating b = -S and c = P live)
  if (lessonId === 'vietas-formulas-and-quadratic-factoring') {
    return {
      title: bg
        ? 'Движещи се корени x₁, x₂ и мигновено обновяване на Виет: x² − Sx + P = 0'
        : 'Gliding roots x₁, x₂ driving Vieta’s coefficients x² − Sx + P = 0 live',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато корените x₁ и x₂ се местят по оста Ox, коефициентът b = −(x₁ + x₂) и отрезът c = x₁·x₂ следват формулите на Виет.'
            : 'As roots x₁ and x₂ glide along the x-axis, linear term b = −(x₁ + x₂) and y-intercept c = x₁·x₂ obey Vieta live.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Когато корените са с различни знаци, отрезът c = x₁·x₂ е отрицателен; при еднакви знаци c > 0.'
            : 'Opposite-sign roots force a negative y-intercept c = x₁·x₂ < 0; same-sign roots force c > 0.',
        },
      ],
      draw(d, t) {
        const x1 = lerp(-2.5, 1.0, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const x2 = lerp(3.5, 2.5, 0.5 - 0.5 * Math.sin(t * Math.PI * 2));
        const S = x1 + x2;
        const P = x1 * x2;
        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-4.5, 5.5], [-5.5, 6.5], { stepX: 1, stepY: 1, labelX: 'x', labelY: 'y' });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        d.line(plane.toX(S / 2), 22, plane.toX(S / 2), 318, { color: PALETTE.cobalt, width: 1.6, dash: [4, 3] });
        d.plotFn(plane, (x) => (x - x1) * (x - x2), { color: PALETTE.inkDark, width: 3 });

        // y-intercept c = x1 * x2
        d.dot(plane.toX(0), plane.toY(P), 5.5, PALETTE.teal, '#ffffff', 1.8);
        d.text(`c=${P.toFixed(1)}`, plane.toX(0) + 26, plane.toY(P) + 4, { size: 11, weight: '800', color: PALETTE.teal, mono: true });

        // Roots x1, x2
        d.dot(plane.toX(x1), plane.toY(0), 6.5, PALETTE.copper, '#ffffff', 2);
        d.dot(plane.toX(x2), plane.toY(0), 6.5, PALETTE.copper, '#ffffff', 2);
        d.text(`x₁=${x1.toFixed(1)}`, plane.toX(x1), plane.toY(0) + 18, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`x₂=${x2.toFixed(1)}`, plane.toX(x2), plane.toY(0) - 12, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
        d.ctx.restore();

        // Right card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Формули на Виет' : 'Vieta’s Formulas', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`S = x₁ + x₂ = ${S.toFixed(2)}`, 580, 91, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`b = −S = ${(-S).toFixed(2)}`, 580, 115, { size: 12.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(480, 142, 200, 62, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(`P = x₁ · x₂ = ${P.toFixed(2)}`, 580, 165, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`c = P = ${P.toFixed(2)}`, 580, 189, { size: 12.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(480, 218, 200, 80, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('(x − x₁)(x − x₂)', 580, 246, { size: 12.5, weight: '800', color: '#86e3d3', mono: true });
        d.text(`x₁²+x₂² = ${(S * S - 2 * P).toFixed(1)}`, 580, 276, { size: 13.5, weight: '800', color: '#f3a683', mono: true });
      },
    };
  }

  // 25. Nonlinear & Quadratic Systems (Sweeping line y = x + n across parabola y = x^2 showing 2 -> 1 -> 0 solutions)
  if (lessonId === 'nonlinear-and-quadratic-systems') {
    return {
      title: bg
        ? 'Пресичане на права y = x + n с парабола y = x²: от 2 точки през допирателна до 0 точки'
        : 'Sweeping line y = x + n across parabola y = x²: 2 points → tangency → 0 points',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Когато правата е високо (n > −0.25), D > 0 и системата има две пресечни точки.'
            : 'When the line sits above the tangency threshold (n > −0.25), D > 0 yields two intersection points.',
        },
        {
          start: 0.55,
          label: bg
            ? 'При n = −0.25 дискриминантата D = 0 (допирателна), а по-надолу правата и параболата не се срещат.'
            : 'At n = −0.25, D = 0 gives exact tangency, and below it the curves no longer meet.',
        },
      ],
      draw(d, t) {
        const n = lerp(2.5, -1.6, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const D = 1 + 4 * n; // x^2 - x - n = 0 => D = 1 + 4n
        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-3.5, 4.0], [-2.5, 5.5], { stepX: 1, stepY: 1, labelX: 'x', labelY: 'y' });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        d.plotFn(plane, (x) => x * x, { color: PALETTE.inkDark, width: 3 });
        d.plotFn(plane, (x) => x + n, { color: PALETTE.cobalt, width: 2.8 });

        if (D > 0.08) {
          const sq = Math.sqrt(D);
          const x1 = (1 - sq) / 2;
          const x2 = (1 + sq) / 2;
          d.dot(plane.toX(x1), plane.toY(x1 * x1), 6.5, PALETTE.copper, '#ffffff', 2);
          d.dot(plane.toX(x2), plane.toY(x2 * x2), 6.5, PALETTE.copper, '#ffffff', 2);
        } else if (Math.abs(D) <= 0.08) {
          d.dot(plane.toX(0.5), plane.toY(0.25), 7, PALETTE.teal, '#ffffff', 2);
        }
        d.ctx.restore();

        const stateColor = D > 0.08 ? PALETTE.copperDark : Math.abs(D) <= 0.08 ? PALETTE.teal : PALETTE.cobalt;
        const stateBg = D > 0.08 ? PALETTE.copperSoft : Math.abs(D) <= 0.08 ? PALETTE.tealSoft : '#e6edf8';
        const stateLabel =
          D > 0.08
            ? bg ? '2 пресечни точки' : '2 intersection points'
            : Math.abs(D) <= 0.08
              ? bg ? 'ДОПИРАТЕЛНА (1 т.)' : 'TANGENT (1 point)'
              : bg ? '0 реални решения' : '0 real solutions';

        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Система 2-ра степен' : 'Quadratic System', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 62, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text('y = x²', 580, 90, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`y = x ${n >= 0 ? '+' : '−'} ${Math.abs(n).toFixed(2)}`, 580, 114, { size: 13, weight: '800', color: PALETTE.cobalt, mono: true });

        d.box(480, 144, 200, 64, { fill: stateBg, stroke: stateColor, lineWidth: 1.5, r: 8 });
        d.text(`D = 1 + 4n = ${D.toFixed(2)}`, 580, 169, { size: 13, weight: '800', color: stateColor, mono: true });
        d.text(stateLabel, 580, 194, { size: 11.5, weight: '800', color: stateColor });

        d.box(480, 222, 200, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('x² − x − n = 0', 580, 250, { size: 13.5, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Допиране при n = −0.25' : 'Tangent at n = −0.25', 580, 276, { size: 11, weight: '700', color: '#f3a683' });
      },
    };
  }

  // 26. Biquadratic & Substitution Equations (Sweeping W-quartic y = x^4 - 5x^2 + c showing 4 -> 3 -> 2 -> 0 real roots)
  if (lessonId === 'biquadratic-and-substitution-equations') {
    return {
      title: bg
        ? 'Биквадратна крива y = x⁴ − 5x² + c и филтърът t = x² ≥ 0: от 4 до 0 реални корена'
        : 'Biquadratic quartic y = x⁴ − 5x² + c and the t = x² ≥ 0 filter: 4 → 3 → 2 → 0 real roots',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При c = 4 и двата корена t₁ = 1, t₂ = 4 са положителни → получаваме 4 симетрични корена ±1, ±2.'
            : 'At c = 4, both t₁ = 1 and t₂ = 4 are positive → yielding 4 symmetric roots ±1, ±2.',
        },
        {
          start: 0.5,
          label: bg
            ? 'При c < 0 единият корен t₁ < 0 отпада (2 корена), а при c > 6.25 кривата е над оста x (0 корена).'
            : 'For c < 0, one root t₁ < 0 is filtered out (2 roots); above c = 6.25 no real roots remain.',
        },
      ],
      draw(d, t) {
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const c = lerp(-3.0, 7.6, wave);
        const D = 25 - 4 * c; // t^2 - 5t + c = 0
        const validT = [];
        if (D >= 0) {
          const sq = Math.sqrt(D);
          const t1 = (5 - sq) / 2;
          const t2 = (5 + sq) / 2;
          if (t1 >= -0.02) validT.push(Math.max(0, t1));
          if (t2 >= -0.02 && Math.abs(t2 - t1) > 0.04) validT.push(Math.max(0, t2));
        }
        const roots = [];
        validT.forEach((tv) => {
          if (tv < 0.02) roots.push(0);
          else {
            const r = Math.sqrt(tv);
            roots.push(-r, r);
          }
        });

        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-3.2, 3.2], [-6.5, 9.0], {
          stepX: 1,
          stepY: 2,
          labelX: 'x',
          labelY: 'y',
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        d.plotFn(plane, (x) => x ** 4 - 5 * x * x + c, { color: PALETTE.inkDark, width: 3 });
        roots.forEach((xr) => {
          d.dot(plane.toX(xr), plane.toY(0), 6.2, PALETTE.copper, '#ffffff', 2);
        });
        d.ctx.restore();

        // Right telemetry card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Полагане t = x² ≥ 0' : 'Substitution t = x² ≥ 0', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 62, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`x⁴ − 5x² ${c >= 0 ? '+' : '−'} ${Math.abs(c).toFixed(1)} = 0`, 580, 91, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`D_t = 25 − 4c = ${D.toFixed(1)}`, 580, 115, { size: 12, weight: '700', color: PALETTE.cobalt, mono: true });

        const countColor = roots.length >= 3 ? PALETTE.teal : roots.length > 0 ? PALETTE.copperDark : PALETTE.cobalt;
        const countBg = roots.length >= 3 ? PALETTE.tealSoft : roots.length > 0 ? PALETTE.copperSoft : '#e6edf8';
        d.box(480, 144, 200, 64, { fill: countBg, stroke: countColor, lineWidth: 1.5, r: 8 });
        d.text(bg ? `${roots.length} реални корена` : `${roots.length} real roots`, 580, 170, {
          size: 14,
          weight: '800',
          color: countColor,
        });
        d.text(
          roots.length ? roots.map((v) => v.toFixed(1)).join(', ') : '∅',
          580,
          194,
          { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true }
        );

        d.box(480, 222, 200, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('t < 0  ⇒  ∅', 580, 249, { size: 13.5, weight: '800', color: '#f3a683', mono: true });
        d.text('t > 0  ⇒  x = ±√t', 580, 276, { size: 13, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 21. Parametric Linear & Quadratic Equations — Sweeping Parameter m
  // -------------------------------------------------------------------------
  if (lessonId === 'parametric-linear-and-quadratic-equations') {
    return {
      title: bg
        ? 'Параметрично уравнение mx² − 4x + 1 = 0 при изменение на m'
        : 'Parametric equation mx² − 4x + 1 = 0 as parameter m varies',
      durationMs: 10000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При m = 0 параболата се изражда в права −4x + 1 = 0 с единствен корен x = 1/4.'
            : 'At m = 0 the parabola collapses into the line −4x + 1 = 0 with a single root x = 1/4.',
        },
        {
          start: 0.5,
          label: bg
            ? 'При m = 4 дискриминантата D = 16 − 4m се нулира (допиране), а при m > 4 няма реални корени.'
            : 'At m = 4 the discriminant D = 16 − 4m vanishes (tangency), and for m > 4 no real roots exist.',
        },
      ],
      draw(d, t) {
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const m = lerp(-1.8, 5.8, wave);
        const isLinear = Math.abs(m) < 0.14;
        const mEff = isLinear ? 0 : m;
        const D = 16 - 4 * mEff;
        const roots = [];
        if (isLinear) {
          roots.push(0.25);
        } else if (D > 0.02) {
          const sq = Math.sqrt(D);
          roots.push((4 - sq) / (2 * mEff), (4 + sq) / (2 * mEff));
        } else if (Math.abs(D) <= 0.02) {
          roots.push(0.5);
        }

        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-2.0, 4.0], [-4.5, 5.5], {
          stepX: 1,
          stepY: 1,
          labelX: 'x',
          labelY: 'y',
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        d.plotFn(plane, (x) => mEff * x * x - 4 * x + 1, {
          color: isLinear ? PALETTE.teal : PALETTE.cobalt,
          width: 3,
        });
        roots.forEach((xr) => {
          if (xr >= -2.0 && xr <= 4.0) {
            d.dot(plane.toX(xr), plane.toY(0), 6.5, PALETTE.copper, '#ffffff', 2);
          }
        });
        // Fixed pivot point (0, 1)
        d.dot(plane.toX(0), plane.toY(1), 5, PALETTE.inkDark, '#ffffff', 1.6);
        d.ctx.restore();

        // Right panel
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Параметър m ∈ ℝ' : 'Parameter m ∈ ℝ', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 62, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`${mEff.toFixed(1)}x² − 4x + 1 = 0`, 580, 91, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(isLinear ? 'm = 0  ⇒  −4x + 1 = 0' : `D = 16 − 4m = ${D.toFixed(1)}`, 580, 115, {
          size: 11.5,
          weight: '700',
          color: isLinear ? PALETTE.teal : PALETTE.cobalt,
          mono: true,
        });

        const regime = isLinear
          ? { lbl: bg ? 'Линейно (1 корен)' : 'Linear (1 root)', col: PALETTE.teal, bgC: PALETTE.tealSoft }
          : D < -0.02
            ? { lbl: bg ? 'Няма реални (0)' : 'No real roots (0)', col: PALETTE.cobalt, bgC: '#e6edf8' }
            : Math.abs(D) <= 0.02
              ? { lbl: bg ? 'Двукратен (1)' : 'Double root (1)', col: PALETTE.copperDark, bgC: PALETTE.copperSoft }
              : { lbl: bg ? 'Два корена (2)' : 'Two roots (2)', col: PALETTE.copperDark, bgC: PALETTE.copperSoft };

        d.box(480, 144, 200, 64, { fill: regime.bgC, stroke: regime.col, lineWidth: 1.5, r: 8 });
        d.text(regime.lbl, 580, 170, { size: 13.5, weight: '800', color: regime.col });
        d.text(
          roots.length ? roots.map((v) => v.toFixed(2)).join(', ') : '∅',
          580,
          194,
          { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true }
        );

        d.box(480, 222, 200, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Критични стойности' : 'Critical thresholds', 580, 248, { size: 11, weight: '700', color: '#cfd3df' });
        d.text('m = 0   |   m = 4', 580, 276, { size: 13.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 28. Absolute Value Equations & Inequalities — Horizontal Cut y = r across |x − 2|
  // -------------------------------------------------------------------------
  if (lessonId === 'absolute-value-equations-and-inequalities') {
    return {
      title: bg
        ? 'Сечение на y = |x − 2| с хоризонталата y = r: 0, 1 или 2 решения и интервали'
        : 'Horizontal cut y = r across y = |x − 2|: 0, 1, or 2 roots and intervals',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При r > 0 правата y = r пресича V-графиката в две симетрични точки 2 − r и 2 + r.'
            : 'For r > 0, the line y = r cuts the V-graph at two symmetric points 2 − r and 2 + r.',
        },
        {
          start: 0.55,
          label: bg
            ? 'Когато r падне под нулата (r < 0), сечение няма: |x − 2| ≥ 0 за всяко реално x.'
            : 'When r drops below zero (r < 0), there is no intersection: |x − 2| ≥ 0 for all x.',
        },
      ],
      draw(d, t) {
        const wave = Math.cos(t * Math.PI * 2);
        const rVal = lerp(-1.2, 3.2, 0.5 + 0.5 * wave);
        const a = 2;

        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-2.5, 6.5], [-2.0, 4.5], {
          stepX: 1,
          stepY: 1,
          labelX: 'x',
          labelY: 'y',
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        // Highlight inner interval [a-r, a+r] on x-axis when r > 0
        if (rVal > 0.04) {
          d.line(plane.toX(a - rVal), plane.toY(0), plane.toX(a + rVal), plane.toY(0), {
            color: PALETTE.teal,
            width: 5.5,
          });
        }

        // V-curve y = |x - 2|
        d.plotFn(plane, (x) => Math.abs(x - a), { color: PALETTE.inkDark, width: 3 });

        // Horizontal sweep line y = r
        d.line(plane.toX(-2.5), plane.toY(rVal), plane.toX(6.5), plane.toY(rVal), {
          color: rVal < 0 ? PALETTE.copper : PALETTE.cobalt,
          width: 2.2,
          dash: [6, 4],
        });

        if (rVal > 0.05) {
          const xL = a - rVal;
          const xR = a + rVal;
          d.line(plane.toX(xL), plane.toY(rVal), plane.toX(xL), plane.toY(0), { color: PALETTE.teal, width: 1.5, dash: [3, 3] });
          d.line(plane.toX(xR), plane.toY(rVal), plane.toX(xR), plane.toY(0), { color: PALETTE.teal, width: 1.5, dash: [3, 3] });
          d.dot(plane.toX(xL), plane.toY(rVal), 6, PALETTE.copper, '#ffffff', 2);
          d.dot(plane.toX(xR), plane.toY(rVal), 6, PALETTE.copper, '#ffffff', 2);
        } else if (Math.abs(rVal) <= 0.05) {
          d.dot(plane.toX(a), plane.toY(0), 6.5, PALETTE.copper, '#ffffff', 2);
        }
        d.ctx.restore();

        // Right summary card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Модул като разстояние' : 'Absolute Value Distance', 580, 48, { size: 13, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 62, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`|x − 2|  vs  r = ${rVal.toFixed(2)}`, 580, 92, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(
          rVal > 0.05 ? `[${(a - rVal).toFixed(1)}, ${(a + rVal).toFixed(1)}]` : rVal < -0.05 ? '∅' : 'x = 2',
          580,
          115,
          { size: 12.5, weight: '800', color: rVal < -0.05 ? PALETTE.copperDark : PALETTE.teal, mono: true }
        );

        const stateLbl =
          rVal < -0.05
            ? bg
              ? 'r < 0 → няма решения'
              : 'r < 0 → no solutions'
            : Math.abs(rVal) <= 0.05
              ? bg
                ? 'r = 0 → само върхът'
                : 'r = 0 → vertex only'
              : bg
                ? 'r > 0 → 2 симетрични точки'
                : 'r > 0 → 2 symmetric roots';
        d.box(480, 144, 200, 64, {
          fill: rVal < -0.05 ? PALETTE.copperSoft : PALETTE.tealSoft,
          stroke: rVal < -0.05 ? PALETTE.copper : PALETTE.teal,
          lineWidth: 1.5,
          r: 8,
        });
        d.text(stateLbl, 580, 176, { size: 12, weight: '800', color: rVal < -0.05 ? PALETTE.copperDark : PALETTE.teal });

        d.box(480, 222, 200, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('|x − a| ≤ r  ⇔  [a−r, a+r]', 580, 249, { size: 11.5, weight: '800', color: '#86e3d3', mono: true });
        d.text('|x − a| ≥ r  ⇔  външни лъчи', 580, 275, { size: 11.5, weight: '700', color: '#f3a683' });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 29. Exponential & Logarithmic Functions & Inequalities — Base a Flip
  // -------------------------------------------------------------------------
  if (lessonId === 'exponential-and-logarithmic-functions-and-inequalities') {
    return {
      title: bg
        ? 'Смяна на основата a > 1 и 0 < a < 1: огледални криви и обръщане на знака'
        : 'Base a > 1 vs 0 < a < 1: mirror curves and inequality sign flip',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При a > 1 кривите y = aˣ и y = logₐ(x) растат: знакът на неравенството се запазва.'
            : 'For a > 1, both y = aˣ and y = logₐ(x) increase: the inequality sign stays fixed.',
        },
        {
          start: 0.5,
          label: bg
            ? 'При 0 < a < 1 двете функции намаляват: премахването на основата обръща знака!'
            : 'For 0 < a < 1, both curves decrease: dropping the base flips the inequality sign!',
        },
      ],
      draw(d, t) {
        const second = t >= 0.5;
        const localT = second ? (t - 0.5) * 2 : t * 2;
        const a = second ? lerp(0.5, 0.35, 0.5 - 0.5 * Math.cos(localT * Math.PI * 2)) : lerp(2.0, 2.8, 0.5 - 0.5 * Math.cos(localT * Math.PI * 2));
        const inc = a > 1;

        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-2.8, 5.2], [-2.8, 5.2], {
          stepX: 1,
          stepY: 1,
          labelX: 'x',
          labelY: 'y',
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        // Mirror line y = x
        d.line(plane.toX(-3), plane.toY(-3), plane.toX(6), plane.toY(6), { color: '#cbd5e1', width: 1.5, dash: [5, 4] });
        d.plotFn(plane, (x) => Math.pow(a, x), { color: PALETTE.copper, width: 3 });
        d.plotFn(plane, (x) => (x > 0.04 ? Math.log(x) / Math.log(a) : NaN), { color: PALETTE.teal, width: 3 });

        d.dot(plane.toX(0), plane.toY(1), 5.5, PALETTE.copper, '#ffffff', 1.8);
        d.dot(plane.toX(1), plane.toY(0), 5.5, PALETTE.teal, '#ffffff', 1.8);
        d.ctx.restore();

        // Right card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Монотонност по a' : 'Base Monotonicity', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 62, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`a = ${a.toFixed(2)}`, 580, 91, { size: 15, weight: '800', color: inc ? PALETTE.teal : PALETTE.copperDark, mono: true });
        d.text(inc ? (bg ? 'Растяща (a > 1)' : 'Increasing (a > 1)') : bg ? 'Намаляваща (0 < a < 1)' : 'Decreasing (0 < a < 1)', 580, 115, {
          size: 11.5,
          weight: '700',
          color: PALETTE.inkDark,
        });

        d.box(480, 144, 200, 64, {
          fill: inc ? PALETTE.tealSoft : PALETTE.copperSoft,
          stroke: inc ? PALETTE.teal : PALETTE.copper,
          lineWidth: 1.5,
          r: 8,
        });
        d.text('a^u > a^v', 580, 166, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(inc ? '⇔  u > v  ✓' : '⇔  u < v  !', 580, 192, {
          size: 13.5,
          weight: '800',
          color: inc ? PALETTE.teal : PALETTE.copperDark,
          mono: true,
        });

        d.box(480, 222, 200, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'ДМ при логаритъм:' : 'Log domain rule:', 580, 248, { size: 11.5, weight: '700', color: '#cfd3df' });
        d.text('f(x) > 0', 580, 276, { size: 14.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  return null;
}
