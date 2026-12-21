// Live Animated Visualizations for Arithmetic (all 22 lessons: Natural, Integers, Rational, Real)
import {
  PALETTE,
  clamp01,
  lerp,
  easeInOutCubic,
  easeOutCubic,
  easeOutBack,
  phaseProgress,
} from '../visual-engine.js';

export function getArithmeticAnimation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Counting & One-to-One Correspondence
  if (lessonId === 'counting') {
    return {
      title: bg ? 'Съответствие едно към едно: камъчета и резки' : 'One-to-one correspondence: pebbles and notches',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Всяко камъче се свързва с точно една резка върху костта.' : 'Each pebble pairs with exactly one notch on the bone.' },
        { start: 0.55, label: bg ? 'При 5-тия елемент диагонална черта събира първата пълна петица.' : 'On the 5th item a diagonal slash bundles the first group of five.' },
        { start: 0.78, label: bg ? 'Двете множества са равномощни: |A| = |B| = 7.' : 'Both sets have the same size: |A| = |B| = 7.' },
      ],
      draw(d, t) {
        const total = 7;
        d.box(44, 48, 270, 224, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.box(406, 48, 270, 224, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Множество A (камъчета)' : 'Set A (pebbles)', 179, 72, { size: 13, color: PALETTE.ink });
        d.text(bg ? 'Множество B (резки)' : 'Set B (notches)', 541, 72, { size: 13, color: PALETTE.ink });

        const shown = Math.min(total, Math.floor(t * (total + 2.2)));
        const frac = (t * (total + 2.2)) - shown;

        const pebblePos = (i) => {
          const col = i < 5 ? i : i - 5;
          const row = i < 5 ? 0 : 1;
          return { x: 86 + col * 46, y: 142 + row * 72 };
        };
        const notchPos = (i) => {
          const base = i < 5 ? { x: 468, y: 142 } : { x: 590, y: 142 };
          const idx = i < 5 ? i : i - 5;
          return { x: base.x + Math.min(idx, 3) * 20, y: base.y };
        };

        for (let i = 0; i < total; i++) {
          const p = pebblePos(i);
          const active = i < shown;
          const arriving = i === shown && shown < total;
          const k = active ? 1 : arriving ? easeOutBack(clamp01(frac * 1.4)) : 0;

          // Ghost slot
          d.dot(p.x, p.y, 13, '#eef1f6', '#d8dde8', 1.2);
          if (k > 0.01) {
            d.dot(p.x, p.y, 13 * k, i < 5 ? PALETTE.inkDark : PALETTE.teal, '#ffffff', 2);
            d.text(i + 1, p.x, p.y + 0.5, { size: 11, color: '#ffffff', mono: true });
          }

          // Pairing arc traveling across
          if (arriving && frac > 0.15) {
            const np = notchPos(i);
            const prog = easeInOutCubic((frac - 0.15) / 0.75);
            const mx = (p.x + np.x) / 2;
            const my = Math.min(p.y, np.y) - 52;
            const curX = (1 - prog) * (1 - prog) * p.x + 2 * (1 - prog) * prog * mx + prog * prog * np.x;
            const curY = (1 - prog) * (1 - prog) * p.y + 2 * (1 - prog) * prog * my + prog * prog * np.y;
            d.curveArrow(p.x + 14, p.y - 4, mx, my, np.x - 6, np.y - 4, { color: PALETTE.copper, width: 1.8, dash: [4, 4], alpha: 0.75 });
            d.dot(curX, curY, 5.5, PALETTE.copper, '#ffffff', 1.8);
          }

          // Draw notches
          if (active || (arriving && frac > 0.7)) {
            const np = notchPos(i);
            if (i === 4) {
              d.line(456, 166, 540, 118, { color: PALETTE.copper, width: 3.4 });
            } else {
              d.line(np.x, np.y - 26, np.x, np.y + 26, { color: i < 5 ? PALETTE.inkDark : PALETTE.teal, width: 3.2 });
            }
          }
        }

        const countNow = Math.min(total, shown + (frac > 0.72 && shown < total ? 1 : 0));
        d.badge(`|A| = |B| = ${countNow}`, 360, 304, {
          bg: countNow === total ? PALETTE.inkDark : PALETTE.copperSoft,
          border: countNow === total ? PALETTE.inkDark : PALETTE.copperBorder,
          color: countNow === total ? '#ffffff' : PALETTE.copperDark,
          mono: true,
          size: 13,
        });
      },
    };
  }

  // 2. Addition and Multiplication (Commutative Rectangle Rotation)
  if (lessonId === 'addition-and-multiplication') {
    return {
      title: bg ? 'Умножението като правоъгълна решетка и завъртане на 90°' : 'Multiplication as a rectangular grid rotated by 90°',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? '4 реда по 3 точки се събират: 3 + 3 + 3 + 3 = 12.' : '4 rows of 3 dots add up: 3 + 3 + 3 + 3 = 12.' },
        { start: 0.35, label: bg ? 'Завъртаме цялата решетка на 90° без да добавяме или махаме точки.' : 'Rotate the entire grid by 90° without adding or removing a single dot.' },
        { start: 0.7, label: bg ? 'Получаваме 3 реда по 4 точки: 4 · 3 = 3 · 4 = 12.' : 'We get 3 rows of 4 dots: 4 · 3 = 3 · 4 = 12.' },
      ],
      draw(d, t) {
        const cx = 360;
        const cy = 166;
        const step = 42;
        const pIntro = phaseProgress(t, 0, 0.28);
        const pRot = easeInOutCubic(phaseProgress(t, 0.36, 0.72));
        const angle = pRot * (Math.PI / 2);

        const rows = 4;
        const cols = 3;
        const w = (cols - 1) * step;
        const h = (rows - 1) * step;

        d.ctx.save();
        d.ctx.translate(cx, cy);
        d.ctx.rotate(angle);
        d.box(-w / 2 - 26, -h / 2 - 26, w + 52, h + 52, {
          fill: PALETTE.surface,
          stroke: pRot > 0.5 ? PALETTE.tealBorder : PALETTE.copperBorder,
          lineWidth: 1.8,
          r: 14,
        });
        for (let r = 0; r < rows; r++) {
          const appear = easeOutBack(clamp01((pIntro * rows) - r * 0.65));
          if (appear <= 0.01) continue;
          for (let c = 0; c < cols; c++) {
            const x = -w / 2 + c * step;
            const y = -h / 2 + r * step;
            d.dot(x, y, 10 * Math.min(1, appear), r % 2 === 0 ? PALETTE.copper : PALETTE.teal, '#ffffff', 2);
          }
        }
        d.ctx.restore();

        // Dimension labels
        if (pRot < 0.45) {
          d.text(bg ? '4 реда' : '4 rows', cx - 115, cy, { size: 13, color: PALETTE.copperDark });
          d.text(bg ? '3 в ред' : '3 per row', cx, cy - 108, { size: 13, color: PALETTE.ink });
          d.badge('3 + 3 + 3 + 3 = 4 × 3 = 12', cx, 306, { mono: true, size: 13 });
        } else if (pRot < 0.85) {
          d.text(`${Math.round(pRot * 90)}°`, cx + 146, cy - 78, { size: 15, weight: '700', color: PALETTE.copperDark, mono: true });
          d.badge(bg ? 'Броят точки остава точно 12' : 'Total dots stays exactly 12', cx, 306, { bg: PALETTE.surface, border: PALETTE.gridStrong, color: PALETTE.ink });
        } else {
          d.text(bg ? '3 реда' : '3 rows', cx - 135, cy, { size: 13, color: PALETTE.teal });
          d.text(bg ? '4 в ред' : '4 per row', cx, cy - 90, { size: 13, color: PALETTE.ink });
          d.badge('4 + 4 + 4 = 3 × 4 = 12', cx, 306, { bg: PALETTE.tealSoft, border: PALETTE.tealBorder, color: PALETTE.teal, mono: true, size: 13 });
        }
      },
    };
  }

  // 3. Order of Operations
  if (lessonId === 'order-of-operations') {
    return {
      title: bg ? 'Приоритет на действията: 2 + 3 × 4 срещу (2 + 3) × 4' : 'Order of operations: 2 + 3 × 4 vs (2 + 3) × 4',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Вляво умножението 3 × 4 има предимство пред събирането.' : 'On the left, multiplication 3 × 4 takes priority over addition.' },
        { start: 0.38, label: bg ? 'Вдясно скобите (2 + 3) налагат събирането да се извърши първо.' : 'On the right, parentheses (2 + 3) force addition to happen first.' },
        { start: 0.72, label: bg ? 'Еднакви числа и знаци, но различен ред дава 14 срещу 20.' : 'Same digits and signs, but different order yields 14 vs 20.' },
      ],
      draw(d, t) {
        const p1 = easeInOutCubic(phaseProgress(t, 0.1, 0.45));
        const p2 = easeInOutCubic(phaseProgress(t, 0.5, 0.82));

        // Left lane: 2 + 3 * 4
        d.box(34, 34, 312, 272, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Без скоби' : 'Without parentheses', 190, 58, { size: 13, color: PALETTE.muted });
        d.badge('2  +  3 × 4', 190, 96, { bg: '#ffffff', border: PALETTE.gridStrong, color: PALETTE.ink, mono: true, size: 15, h: 34 });

        if (p1 > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = p1;
          d.arrow(212, 115, 212, 152, { color: PALETTE.copper, width: 2.2 });
          d.badge('3 × 4 = 12', 212, 170, { bg: PALETTE.copperSoft, border: PALETTE.copper, color: PALETTE.copperDark, mono: true, size: 13 });
          d.ctx.restore();
        }
        if (p2 > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = p2;
          d.arrow(190, 188, 190, 226, { color: PALETTE.inkDark, width: 2.2 });
          d.badge('2 + 12 = 14', 190, 254, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 15, h: 34 });
          d.ctx.restore();
        }

        // Right lane: (2 + 3) * 4
        d.box(374, 34, 312, 272, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Със скоби' : 'With parentheses', 530, 58, { size: 13, color: PALETTE.muted });
        d.badge('(2 + 3)  ×  4', 530, 96, { bg: '#ffffff', border: PALETTE.gridStrong, color: PALETTE.ink, mono: true, size: 15, h: 34 });

        if (p1 > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = p1;
          d.arrow(500, 115, 500, 152, { color: PALETTE.teal, width: 2.2 });
          d.badge('2 + 3 = 5', 500, 170, { bg: PALETTE.tealSoft, border: PALETTE.teal, color: PALETTE.teal, mono: true, size: 13 });
          d.ctx.restore();
        }
        if (p2 > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = p2;
          d.arrow(530, 188, 530, 226, { color: PALETTE.teal, width: 2.2 });
          d.badge('5 × 4 = 20', 530, 254, { bg: PALETTE.teal, border: PALETTE.teal, color: '#ffffff', mono: true, size: 15, h: 34 });
          d.ctx.restore();
        }
      },
    };
  }

  // 4. Division with Remainder
  if (lessonId === 'division-with-remainder') {
    return {
      title: bg ? 'Деление с остатък: 17 = 5 · 3 + 2' : 'Division with remainder: 17 = 5 · 3 + 2',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Имаме 17 елемента, които разпределяме в равни групи по 5.' : 'We have 17 tiles sorted into equal groups of 5.' },
        { start: 0.45, label: bg ? 'Образуват се 3 пълни групи (3 × 5 = 15).' : '3 full groups lock into place (3 × 5 = 15).' },
        { start: 0.72, label: bg ? 'Остават 2 елемента, които не стигат за 4-та група: 0 ≤ r < 5.' : '2 tiles remain, too few for a 4th group: 0 ≤ r < 5.' },
      ],
      draw(d, t) {
        const total = 17;
        const divisor = 5;
        const pFill = phaseProgress(t, 0.05, 0.78);
        const placed = Math.floor(pFill * total);
        const remFrac = (pFill * total) - placed;

        for (let g = 0; g < 3; g++) {
          const gy = 54 + g * 62;
          d.box(64, gy, 324, 48, { fill: PALETTE.surface, stroke: placed >= (g + 1) * 5 ? PALETTE.teal : PALETTE.gridStrong, r: 10 });
          d.text(`${bg ? 'Група' : 'Group'} ${g + 1}`, 34, gy + 24, { size: 11, color: PALETTE.muted, align: 'left' });
        }
        d.box(448, 54, 218, 172, { fill: PALETTE.copperSoft, stroke: PALETTE.copperBorder, r: 12 });
        d.text(bg ? 'Остатък r < 5' : 'Remainder r < 5', 557, 80, { size: 13, color: PALETTE.copperDark });

        for (let i = 0; i < total; i++) {
          const isRem = i >= 15;
          const g = Math.floor(i / divisor);
          const col = i % divisor;
          const tx = isRem ? 516 + (i - 15) * 82 : 102 + col * 62;
          const ty = isRem ? 148 : 78 + g * 62;
          const sx = 360;
          const sy = 24;

          let prog = 0;
          if (i < placed) prog = 1;
          else if (i === placed && placed < total) prog = easeOutCubic(remFrac);
          if (prog <= 0.01) continue;

          const x = lerp(sx, tx, prog);
          const y = lerp(sy, ty, prog);
          d.box(x - 20, y - 16, 40, 32, {
            fill: isRem ? PALETTE.copper : PALETTE.inkDark,
            stroke: '#ffffff',
            lineWidth: 1.5,
            r: 7,
          });
          d.text(i + 1, x, y, { size: 12, color: '#ffffff', mono: true });
        }

        const qNow = Math.min(3, Math.floor(placed / 5));
        const rNow = Math.max(0, placed - 15);
        d.badge(`17 = 5 × ${qNow} + ${rNow}`, 360, 290, {
          bg: placed >= 17 ? PALETTE.inkDark : PALETTE.surface,
          border: placed >= 17 ? PALETTE.inkDark : PALETTE.gridStrong,
          color: placed >= 17 ? '#ffffff' : PALETTE.ink,
          mono: true,
          size: 14,
          h: 32,
        });
      },
    };
  }

  // 5. Zero and Place Value (Base-10 Carry Animation)
  if (lessonId === 'zero-and-place-value') {
    return {
      title: bg ? 'Позиционна система: пренос по 10 и ролята на нулата' : 'Place value: carry by 10 and the role of zero',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'При 10 единици те се обединяват в 1 десетица и се пренасят наляво.' : 'Ten ones bundle into 1 ten and carry one column to the left.' },
        { start: 0.45, label: bg ? 'В числото 205 десетиците са празни: нулата пази позицията.' : 'In 205 the tens column is empty: zero holds the place.' },
        { start: 0.74, label: bg ? 'Без нулата 205 би се сляло в 25: 2·100 + 0·10 + 5·1 = 205.' : 'Without zero, 205 would collapse to 25: 2·100 + 0·10 + 5·1 = 205.' },
      ],
      draw(d, t) {
        const cols = [
          { x: 140, lbl: bg ? 'Стотици (×100)' : 'Hundreds (×100)', digit: 2 },
          { x: 360, lbl: bg ? 'Десетици (×10)' : 'Tens (×10)', digit: 0 },
          { x: 580, lbl: bg ? 'Единици (×1)' : 'Ones (×1)', digit: 5 },
        ];
        const pCarry = phaseProgress(t, 0, 0.42);
        const pZero = phaseProgress(t, 0.42, 1);

        if (pCarry < 1) {
          // Animated 9 -> 10 carry from ones to tens
          cols.forEach((c, idx) => {
            d.box(c.x - 86, 40, 172, 210, { fill: PALETTE.surface, stroke: idx === 1 && pCarry > 0.65 ? PALETTE.copper : PALETTE.gridStrong, r: 12 });
            d.text(c.lbl, c.x, 62, { size: 12, color: PALETTE.muted });
          });
          const move = easeInOutCubic(phaseProgress(pCarry, 0.45, 0.92));
          for (let i = 0; i < 10; i++) {
            const ox = 524 + (i % 5) * 28;
            const oy = 118 + Math.floor(i / 5) * 34;
            const tx = 360;
            const ty = 148;
            const x = lerp(ox, tx, move);
            const y = lerp(oy, ty, move);
            d.dot(x, y, lerp(8, 5, move), PALETTE.copper, '#ffffff', 1.5);
          }
          if (move > 0.7) {
            d.box(344, 102, 32, 92, { fill: PALETTE.teal, stroke: '#ffffff', r: 6 });
            d.text('10', 360, 148, { size: 12, color: '#ffffff', mono: true });
          }
          d.badge(move > 0.7 ? '10 × 1  →  1 × 10 + 0 × 1 = 10' : '9 + 1 = 10', 360, 292, { mono: true, size: 13 });
        } else {
          // 205 showcase with glowing zero holder
          const pulse = 0.5 + 0.5 * Math.sin(pZero * Math.PI * 4);
          cols.forEach((c, idx) => {
            const isZero = idx === 1;
            d.box(c.x - 86, 40, 172, 210, {
              fill: isZero ? PALETTE.copperSoft : PALETTE.surface,
              stroke: isZero ? PALETTE.copper : PALETTE.gridStrong,
              lineWidth: isZero ? 1.5 + pulse : 1.3,
              r: 12,
            });
            d.text(c.lbl, c.x, 62, { size: 12, color: isZero ? PALETTE.copperDark : PALETTE.muted });
            d.text(c.digit, c.x, 120, { size: 42, weight: '700', color: isZero ? PALETTE.copperDark : PALETTE.inkDark, mono: true });
            if (idx === 0) {
              d.box(c.x - 52, 168, 44, 44, { fill: PALETTE.inkDark, stroke: '#ffffff', r: 6 });
              d.box(c.x + 8, 168, 44, 44, { fill: PALETTE.inkDark, stroke: '#ffffff', r: 6 });
            } else if (idx === 1) {
              d.text(bg ? 'пази мястото' : 'holds place', c.x, 188, { size: 12, color: PALETTE.copperDark });
            } else {
              for (let k = 0; k < 5; k++) d.dot(c.x - 48 + k * 24, 190, 7, PALETTE.teal, '#ffffff', 1.5);
            }
          });
          d.badge('205 = 2 × 100 + 0 × 10 + 5 × 1', 360, 292, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 32 });
        }
      },
    };
  }

  // 6. Peano Axioms
  if (lessonId === 'peano-axioms') {
    return {
      title: bg ? 'Аксиоми на Пеано: безкрайна верига на наследника S(n)' : 'Peano axioms: endless chain of successor S(n)',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Започваме от единствен начален елемент 0.' : 'Start from a single initial element 0.' },
        { start: 0.25, label: bg ? 'Всяка стъпка S(n) създава следващо естествено число без повторение.' : 'Each step S(n) creates the next natural number with no cycles.' },
        { start: 0.72, label: bg ? 'Индуктивната вълна гарантира, че веригата достига всяко число n.' : 'The induction wave guarantees the chain reaches every number n.' },
      ],
      draw(d, t) {
        const count = 7;
        const p = phaseProgress(t, 0.05, 0.85);
        const activeCount = Math.min(count, Math.floor(p * count) + 1);
        const frac = (p * count) - Math.floor(p * count);
        const startX = 76;
        const gap = 94;
        const y = 176;

        for (let i = 0; i < count; i++) {
          const x = startX + i * gap;
          const lit = i < activeCount;
          if (i > 0 && i < activeCount) {
            const px = startX + (i - 1) * gap;
            const drawFrac = i === activeCount - 1 ? easeInOutCubic(frac) : 1;
            const mx = (px + x) / 2;
            const my = y - 58;
            d.curveArrow(px + 20, y - 16, mx, my, x - 20, y - 16, {
              color: i === activeCount - 1 ? PALETTE.copper : PALETTE.teal,
              width: 2.3,
              alpha: 0.3 + 0.7 * drawFrac,
            });
            d.text(`S(${i - 1})`, mx, my + 8, { size: 11.5, color: PALETTE.copperDark, mono: true });
          }
          d.dot(x, y, lit ? 22 : 18, lit ? (i === 0 ? PALETTE.inkDark : PALETTE.teal) : PALETTE.surface, lit ? '#ffffff' : PALETTE.gridStrong, 2);
          d.text(i, x, y + 1, { size: 15, weight: '700', color: lit ? '#ffffff' : PALETTE.mutedLight, mono: true });
        }
        d.text('··· → ∞', 676, y, { size: 15, color: PALETTE.muted, mono: true });
        const curN = Math.min(count - 1, activeCount - 1);
        const expr = 'S('.repeat(curN) + '0' + ')'.repeat(curN);
        d.badge(`${curN} = ${expr}`, 360, 286, { bg: PALETTE.copperSoft, border: PALETTE.copperBorder, color: PALETTE.copperDark, mono: true, size: 13.5, h: 32 });
      },
    };
  }

  // 7. Negative Numbers & Number Line
  if (lessonId === 'negative-numbers') {
    return {
      title: bg ? 'Движение по числовата ос: (+4) + (−7) = −3' : 'Motion on the number line: (+4) + (−7) = −3',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'От 0 се придвижваме 4 стъпки надясно до +4.' : 'From 0 we walk 4 units right to +4.' },
        { start: 0.38, label: bg ? 'Изваждането на 7 ни връща 7 стъпки наляво, преминавайки през 0.' : 'Subtracting 7 moves 7 units left, crossing past 0.' },
        { start: 0.74, label: bg ? 'Спираме в −3: противоположните числа +3 и −3 са огледални спрямо 0.' : 'We land at −3: opposite numbers +3 and −3 mirror across 0.' },
      ],
      draw(d, t) {
        const nl = d.numberLine(54, 654, 198, -6, 6, { step: 1 });
        const p1 = easeInOutCubic(phaseProgress(t, 0.04, 0.36));
        const p2 = easeInOutCubic(phaseProgress(t, 0.42, 0.74));
        const pMirror = easeOutCubic(phaseProgress(t, 0.76, 0.96));

        const x0 = nl.toX(0);
        const x4 = nl.toX(4);
        const xm3 = nl.toX(-3);
        const x3 = nl.toX(3);

        // First jump: 0 -> +4
        const cur1 = lerp(x0, x4, p1);
        d.curveArrow(x0, 192, (x0 + cur1) / 2, 126, cur1, 190, { color: PALETTE.teal, width: 2.6 });
        if (p1 > 0.25) d.text('+4', (x0 + x4) / 2, 134, { size: 13, weight: '700', color: PALETTE.teal, mono: true });

        // Second jump: +4 -> -3
        if (p2 > 0.01) {
          const cur2 = lerp(x4, xm3, p2);
          d.curveArrow(x4, 188, (x4 + cur2) / 2, 82, cur2, 188, { color: PALETTE.copper, width: 2.8 });
          if (p2 > 0.25) d.text('−7', (x4 + xm3) / 2, 102, { size: 13, weight: '700', color: PALETTE.copperDark, mono: true });
          d.dot(cur2, 198, 7.5, PALETTE.copper, '#ffffff', 2.2);
        } else {
          d.dot(cur1, 198, 7.5, PALETTE.teal, '#ffffff', 2.2);
        }

        // Mirror arc between -3 and +3
        if (pMirror > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = pMirror;
          d.line(xm3, 244, x3, 244, { color: PALETTE.cobalt, width: 1.8, dash: [4, 4] });
          d.dot(x3, 198, 6, PALETTE.cobalt, '#ffffff', 1.8);
          d.text(bg ? 'Огледална двойка: −3 и +3' : 'Mirror pair: −3 and +3', x0, 260, { size: 12, color: PALETTE.cobalt });
          d.ctx.restore();
        }

        const val = p2 > 0 ? lerp(4, -3, p2) : lerp(0, 4, p1);
        d.badge(`(+4) + (−7) = ${val.toFixed(1).replace('.0', '')}`, 360, 48, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 14, h: 32 });
      },
    };
  }

  // 8. Absolute Value
  if (lessonId === 'absolute-value') {
    return {
      title: bg ? 'Абсолютната стойност |x − 2| като разстояние по оста' : 'Absolute value |x − 2| as distance on the line',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Разстоянието |x − 2| винаги е неотрицателно, независимо от посоката.' : 'Distance |x − 2| is always non-negative regardless of direction.' },
        { start: 0.45, label: bg ? 'Точката x = 5 и точката x = −1 са на равно разстояние 3 от центъра 2.' : 'Both x = 5 and x = −1 sit at equal distance 3 from center 2.' },
        { start: 0.78, label: bg ? 'Уравнението |x − 2| = 3 има точно две решения: −1 и 5.' : 'The equation |x − 2| = 3 has exactly two solutions: −1 and 5.' },
      ],
      draw(d, t) {
        const nl = d.numberLine(54, 654, 196, -4, 8, { step: 1 });
        const xVal = 2 + 3.5 * Math.sin(t * Math.PI * 2);
        const dist = Math.abs(xVal - 2);
        const cx = nl.toX(2);
        const px = nl.toX(xVal);

        // Distance caliper bar
        d.box(Math.min(cx, px), 156, Math.abs(px - cx), 24, {
          fill: PALETTE.copperSoft,
          stroke: PALETTE.copper,
          lineWidth: 1.8,
          r: 6,
        });
        d.line(cx, 138, cx, 206, { color: PALETTE.inkDark, width: 2, dash: [4, 4] });
        d.dot(cx, 196, 6.5, PALETTE.inkDark, '#ffffff', 2);
        d.dot(px, 196, 8, PALETTE.copper, '#ffffff', 2.2);

        // Highlight solutions -1 and 5
        for (const sol of [-1, 5]) {
          const sx = nl.toX(sol);
          const near = Math.abs(xVal - sol) < 0.55;
          d.dot(sx, 196, near ? 9 : 5, PALETTE.teal, '#ffffff', 2);
          d.text(`x = ${sol}`, sx, 246, { size: 12, weight: near ? '700' : '500', color: PALETTE.teal, mono: true });
        }

        d.text(`|x − 2| = ${dist.toFixed(2)}`, (cx + px) / 2, 140, { size: 13, weight: '700', color: PALETTE.copperDark, mono: true });
        d.badge(`x = ${xVal.toFixed(2)}   ⇒   |x − 2| = ${dist.toFixed(2)} ≥ 0`, 360, 56, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 14, h: 32 });
      },
    };
  }

  // 9. Divisibility
  if (lessonId === 'divisibility') {
    return {
      title: bg ? 'Точна делимост (6 | 24) срещу остатък (5 ∤ 24)' : 'Exact divisibility (6 | 24) vs remainder (5 ∤ 24)',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Стъпка 6 покрива точно 24 с 4 равни скока без остатък.' : 'Step size 6 hits 24 in exactly 4 equal hops with zero remainder.' },
        { start: 0.5, label: bg ? 'Стъпка 5 спира на 20 и остава празнина от 4 единици до 24.' : 'Step size 5 lands at 20, leaving a 4-unit gap short of 24.' },
      ],
      draw(d, t) {
        const nl1 = d.numberLine(60, 648, 128, 0, 24, { step: 4, highlightZero: false });
        const nl2 = d.numberLine(60, 648, 250, 0, 24, { step: 4, highlightZero: false });

        d.text(bg ? '6 | 24  (4 скока по 6)' : '6 | 24  (4 hops of 6)', 155, 42, { size: 13, color: PALETTE.teal, mono: true });
        d.text(bg ? '5 ∤ 24  (4 скока по 5 + остатък 4)' : '5 ∤ 24  (4 hops of 5 + rem 4)', 186, 174, { size: 13, color: PALETTE.copperDark, mono: true });

        const pA = phaseProgress(t, 0.04, 0.48);
        for (let i = 0; i < 4; i++) {
          const hp = easeInOutCubic(clamp01(pA * 4 - i));
          if (hp <= 0.01) continue;
          const x1 = nl1.toX(i * 6);
          const x2 = nl1.toX((i + 1) * 6);
          const cx = lerp(x1, x2, hp);
          d.curveArrow(x1, 122, (x1 + cx) / 2, 74, cx, 122, { color: PALETTE.teal, width: 2.4 });
        }
        if (pA > 0.95) d.dot(nl1.toX(24), 128, 7.5, PALETTE.teal, '#ffffff', 2);

        const pB = phaseProgress(t, 0.48, 0.94);
        for (let i = 0; i < 4; i++) {
          const hp = easeInOutCubic(clamp01(pB * 4.5 - i));
          if (hp <= 0.01) continue;
          const x1 = nl2.toX(i * 5);
          const x2 = nl2.toX((i + 1) * 5);
          const cx = lerp(x1, x2, hp);
          d.curveArrow(x1, 244, (x1 + cx) / 2, 198, cx, 244, { color: PALETTE.copper, width: 2.4 });
        }
        if (pB > 0.85) {
          const gx1 = nl2.toX(20);
          const gx2 = nl2.toX(24);
          d.box(gx1, 232, gx2 - gx1, 16, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, r: 4 });
          d.text('r = 4', (gx1 + gx2) / 2, 222, { size: 11.5, color: PALETTE.copperDark, mono: true });
        }
      },
    };
  }

  // 10. Primes and Factorization
  if (lessonId === 'primes-and-factorization') {
    return {
      title: bg ? 'Дърво на разлагане на 60 и отсяване на простите числа' : 'Factor tree of 60 and Sieve of Eratosthenes',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Разлагаме 60 последователно: 60 = 6 · 10 = (2 · 3) · (2 · 5).' : 'Factor 60 step-by-step: 60 = 6 · 10 = (2 · 3) · (2 · 5).' },
        { start: 0.5, label: bg ? 'Всички листа са прости числа: 60 = 2² · 3 · 5 е единствено разлагане.' : 'Every leaf is prime: 60 = 2² · 3 · 5 is unique.' },
        { start: 0.72, label: bg ? 'Решетото на Ератостен задрасква кратните и оставя само простите.' : 'The Sieve of Eratosthenes crosses out multiples, leaving only primes.' },
      ],
      draw(d, t) {
        // Left: animated factor tree
        d.box(28, 30, 316, 280, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Дърво на простите множители' : 'Prime factor tree', 186, 52, { size: 12.5, color: PALETTE.muted });

        const pL1 = easeOutCubic(phaseProgress(t, 0.05, 0.25));
        const pL2 = easeOutCubic(phaseProgress(t, 0.28, 0.52));

        const nodes = [
          { x: 186, y: 92, v: '60', prime: false, p: 1 },
          { x: 118, y: 162, v: '6', prime: false, p: pL1 },
          { x: 254, y: 162, v: '10', prime: false, p: pL1 },
          { x: 82, y: 236, v: '2', prime: true, p: pL2 },
          { x: 154, y: 236, v: '3', prime: true, p: pL2 },
          { x: 218, y: 236, v: '2', prime: true, p: pL2 },
          { x: 290, y: 236, v: '5', prime: true, p: pL2 },
        ];
        const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
        edges.forEach(([a, b]) => {
          const nb = nodes[b];
          if (nb.p <= 0.01) return;
          d.line(nodes[a].x, nodes[a].y, lerp(nodes[a].x, nb.x, nb.p), lerp(nodes[a].y, nb.y, nb.p), {
            color: PALETTE.mutedLight,
            width: 2,
          });
        });
        nodes.forEach((n) => {
          if (n.p <= 0.01) return;
          d.dot(n.x, n.y, 18 * n.p, n.prime ? PALETTE.copper : PALETTE.inkDark, '#ffffff', 2);
          d.text(n.v, n.x, n.y + 0.5, { size: 13, color: '#ffffff', mono: true });
        });
        if (pL2 > 0.8) {
          d.badge('60 = 2² · 3 · 5', 186, 286, { bg: PALETTE.copperSoft, border: PALETTE.copper, color: PALETTE.copperDark, mono: true, size: 12.5 });
        }

        // Right: live mini sieve 2..25
        d.box(366, 30, 326, 280, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Решето на Ератостен (2..25)' : 'Sieve of Eratosthenes (2..25)', 529, 52, { size: 12.5, color: PALETTE.muted });
        const sieveP = phaseProgress(t, 0.35, 0.95);
        const stage = sieveP < 0.33 ? 2 : sieveP < 0.66 ? 3 : 5;
        const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23]);

        for (let n = 2; n <= 25; n++) {
          const idx = n - 2;
          const col = idx % 6;
          const row = Math.floor(idx / 6);
          const x = 392 + col * 48;
          const y = 86 + row * 48;
          const crossed =
            (sieveP > 0.08 && n > 2 && n % 2 === 0) ||
            (sieveP > 0.4 && n > 3 && n % 3 === 0) ||
            (sieveP > 0.72 && n > 5 && n % 5 === 0);
          const isCurrentPrime = n === stage && sieveP > 0.02;
          const isFinalPrime = sieveP > 0.85 && primes.has(n);
          d.box(x, y, 38, 36, {
            fill: isCurrentPrime ? PALETTE.copper : isFinalPrime ? PALETTE.teal : crossed ? '#edf0f5' : '#ffffff',
            stroke: isCurrentPrime ? PALETTE.copperDark : isFinalPrime ? PALETTE.teal : PALETTE.gridStrong,
            r: 7,
          });
          d.text(n, x + 19, y + 18, {
            size: 12.5,
            color: isCurrentPrime || isFinalPrime ? '#ffffff' : crossed ? PALETTE.mutedLight : PALETTE.ink,
            mono: true,
          });
          if (crossed) {
            d.line(x + 7, y + 29, x + 31, y + 7, { color: PALETTE.copper, width: 1.5, alpha: 0.7 });
          }
        }
      },
    };
  }

  // 11. Euclidean Algorithm (Geometric Rectangle Tiling!)
  if (lessonId === 'euclidean-algorithm') {
    return {
      title: bg ? 'Геометричен алгоритъм на Евклид: нарязване на 48 × 18 на квадрати' : 'Geometric Euclidean algorithm: tiling 48 × 18 into squares',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Отрязваме два квадрата 18 × 18 от правоъгълника 48 × 18 (остава 12 × 18).' : 'Slice two 18 × 18 squares from the 48 × 18 rectangle (leaving 12 × 18).' },
        { start: 0.42, label: bg ? 'От остатъка 12 × 18 отрязваме един квадрат 12 × 12 (остава 12 × 6).' : 'From the remaining 12 × 18 slice one 12 × 12 square (leaving 12 × 6).' },
        { start: 0.72, label: bg ? 'Два квадрата 6 × 6 запълват остатъка точно: gcd(48, 18) = 6.' : 'Two 6 × 6 squares fill the remainder cleanly: gcd(48, 18) = 6.' },
      ],
      draw(d, t) {
        const scale = 11.2;
        const ox = 90;
        const oy = 68;
        const totalW = 48 * scale;
        const totalH = 18 * scale;

        d.box(ox, oy, totalW, totalH, { fill: PALETTE.surface, stroke: PALETTE.inkDark, lineWidth: 2, r: 4 });

        const squares = [
          { x: 0, y: 0, s: 18, fill: '#eef4ff', stroke: PALETTE.cobalt, start: 0.05, end: 0.22, lbl: '18×18' },
          { x: 18, y: 0, s: 18, fill: '#eef4ff', stroke: PALETTE.cobalt, start: 0.22, end: 0.38, lbl: '18×18' },
          { x: 36, y: 0, s: 12, fill: PALETTE.tealSoft, stroke: PALETTE.teal, start: 0.44, end: 0.64, lbl: '12×12' },
          { x: 36, y: 12, s: 6, fill: PALETTE.copperSoft, stroke: PALETTE.copper, start: 0.70, end: 0.82, lbl: '6×6' },
          { x: 42, y: 12, s: 6, fill: PALETTE.copperSoft, stroke: PALETTE.copper, start: 0.82, end: 0.94, lbl: '6×6' },
        ];

        squares.forEach((sq) => {
          const p = easeOutCubic(phaseProgress(t, sq.start, sq.end));
          if (p <= 0.01) return;
          const x = ox + sq.x * scale;
          const y = oy + sq.y * scale;
          const size = sq.s * scale;
          d.ctx.save();
          d.ctx.globalAlpha = p;
          d.box(x, y, size * p, size * p, { fill: sq.fill, stroke: sq.stroke, lineWidth: 2, r: 2 });
          if (p > 0.7) {
            d.text(sq.lbl, x + size / 2, y + size / 2, {
              size: sq.s >= 12 ? 13 : 11,
              weight: '700',
              color: sq.stroke,
              mono: true,
            });
          }
          d.ctx.restore();
        });

        d.text('48', ox + totalW / 2, oy - 16, { size: 13, color: PALETTE.ink, mono: true });
        d.text('18', ox - 20, oy + totalH / 2, { size: 13, color: PALETTE.ink, mono: true });
        d.badge('48 = 2·18 + 12  →  18 = 1·12 + 6  →  12 = 2·6 + 0  ⇒  gcd = 6', 360, 304, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 12,
          h: 30,
        });
      },
    };
  }

  // 12. Modular Arithmetic (Clock Wrap-Around)
  if (lessonId === 'modular-arithmetic') {
    return {
      title: bg ? 'Часовникова аритметика: навиване по модул 12' : 'Clock arithmetic: wrapping modulo 12',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Стрелката обхожда циферблата с 12 остатъка {0, 1, ..., 11}.' : 'The hand sweeps the clock with 12 residues {0, 1, ..., 11}.' },
        { start: 0.45, label: bg ? 'След 12 стъпки се връщаме в 0, затова 17 каца точно върху 5.' : 'After 12 steps we wrap back to 0, so 17 lands right on 5.' },
        { start: 0.78, label: bg ? '5, 17 и 29 са в един и същи клас на остатъци по модул 12.' : '5, 17, and 29 share the exact same residue class modulo 12.' },
      ],
      draw(d, t) {
        const cx = 230;
        const cy = 172;
        const R = 112;
        const totalSteps = 17;
        const curStep = easeInOutCubic(phaseProgress(t, 0.04, 0.85)) * totalSteps;
        const curInt = Math.round(curStep);
        const modVal = curInt % 12;

        // Clock ring
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
        d.ctx.fillStyle = PALETTE.surface;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        d.ctx.restore();

        // Spiral trail
        d.ctx.save();
        d.ctx.beginPath();
        const samples = 120;
        for (let i = 0; i <= samples; i++) {
          const s = (i / samples) * curStep;
          const a = -Math.PI / 2 + (s / 12) * Math.PI * 2;
          const r = R - 32 + (s / 17) * 18;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (i === 0) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        }
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();

        // 12 ticks
        for (let k = 0; k < 12; k++) {
          const a = -Math.PI / 2 + (k / 12) * Math.PI * 2;
          const tx = cx + Math.cos(a) * (R - 12);
          const ty = cy + Math.sin(a) * (R - 12);
          const isHit = k === modVal;
          if (isHit) d.dot(tx, ty, 14, PALETTE.copper, '#ffffff', 2);
          d.text(k, tx, ty + 0.5, { size: 12, weight: isHit ? '700' : '600', color: isHit ? '#ffffff' : PALETTE.ink, mono: true });
        }

        // Hand
        const handA = -Math.PI / 2 + (curStep / 12) * Math.PI * 2;
        d.arrow(cx, cy, cx + Math.cos(handA) * (R - 30), cy + Math.sin(handA) * (R - 30), { color: PALETTE.inkDark, width: 3, head: 9 });
        d.dot(cx, cy, 5, PALETTE.inkDark, '#ffffff', 1.5);

        // Right panel readout
        d.box(396, 62, 286, 218, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Текуща стъпка' : 'Current step', 539, 92, { size: 12.5, color: PALETTE.muted });
        d.text(`${curInt} mod 12 = ${modVal}`, 539, 134, { size: 22, weight: '700', color: PALETTE.copperDark, mono: true });
        d.text(`${bg ? 'Пълни обороти' : 'Full turns'}: ${Math.floor(curInt / 12)}`, 539, 174, { size: 13, color: PALETTE.ink });
        d.badge('17 ≡ 5 (mod 12)', 539, 232, {
          bg: curInt >= 17 ? PALETTE.inkDark : '#ffffff',
          border: curInt >= 17 ? PALETTE.inkDark : PALETTE.gridStrong,
          color: curInt >= 17 ? '#ffffff' : PALETTE.muted,
          mono: true,
          size: 13.5,
          h: 32,
        });
      },
    };
  }

  // 13. Fractions (Partitioning & Common Denominator Addition)
  if (lessonId === 'fractions') {
    return {
      title: bg ? 'Общ знаменател: 1/2 + 1/3 = 3/6 + 2/6 = 5/6' : 'Common denominator: 1/2 + 1/3 = 3/6 + 2/6 = 5/6',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Двете дроби 1/2 и 1/3 имат различен размер на парчетата.' : 'The two fractions 1/2 and 1/3 have differently sized pieces.' },
        { start: 0.35, label: bg ? 'Разделяме двете ленти на по 6 равни части: 1/2 = 3/6 и 1/3 = 2/6.' : 'Subdivide both bars into 6 equal sixths: 1/2 = 3/6 and 1/3 = 2/6.' },
        { start: 0.7, label: bg ? 'Вече еднаквите шестотини се плъзгат в една обща лента: 5/6.' : 'Now equal sixths slide together into one combined bar: 5/6.' },
      ],
      draw(d, t) {
        const pSplit = easeInOutCubic(phaseProgress(t, 0.25, 0.55));
        const pMerge = easeInOutCubic(phaseProgress(t, 0.62, 0.92));

        const bx = 110;
        const bw = 498;
        const bh = 44;
        const y1 = lerp(74, 152, pMerge);
        const y2 = lerp(152, 152, pMerge);

        // Bar 1: 1/2 = 3/6
        d.box(bx, y1, bw, bh, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.box(bx, y1, bw / 2, bh, { fill: PALETTE.teal, stroke: '#ffffff', lineWidth: 1.5, r: 8 });
        if (pMerge < 0.5) d.text('1/2', 64, y1 + 22, { size: 15, weight: '700', color: PALETTE.teal, mono: true });

        // Bar 2: 1/3 = 2/6 (slides right to sit next to 3/6!)
        const x2Start = lerp(bx, bx + bw / 2, pMerge);
        if (pMerge < 0.85) {
          d.ctx.save();
          d.ctx.globalAlpha = 1 - pMerge;
          d.box(bx, 206, bw, bh, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
          d.text('1/3', 64, 228, { size: 15, weight: '700', color: PALETTE.copperDark, mono: true });
          d.ctx.restore();
        }
        const y2Cur = lerp(206, y1, pMerge);
        d.box(x2Start, y2Cur, bw / 3, bh, { fill: PALETTE.copper, stroke: '#ffffff', lineWidth: 1.5, r: 8 });

        // Subdivision ticks into 6ths
        if (pSplit > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = pSplit;
          for (let k = 1; k < 6; k++) {
            const tx = bx + (k * bw) / 6;
            d.line(tx, y1, tx, y1 + bh, { color: '#ffffff', width: 2 });
            if (pMerge < 0.5) d.line(tx, 206, tx, 206 + bh, { color: k < 2 ? '#ffffff' : PALETTE.gridStrong, width: 2 });
          }
          d.ctx.restore();
        }

        const eq = pMerge > 0.7 ? '3/6 + 2/6 = 5/6' : pSplit > 0.5 ? '1/2 = 3/6,   1/3 = 2/6' : '1/2  +  1/3  =  ?';
        d.badge(eq, 360, 294, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 14, h: 32 });
      },
    };
  }

  // 14. Decimals and Percentages (Base-10 Zoom into 1/3 = 0.333...)
  if (lessonId === 'decimals-and-percentages') {
    return {
      title: bg ? 'Десетично увеличение: 1/3 = 0.333... върху числовата ос' : 'Base-10 zoom: locating 1/3 = 0.333... on the number line',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Делим [0, 1] на 10 десети: 1/3 попада между 0.3 и 0.4.' : 'Split [0, 1] into 10 tenths: 1/3 falls between 0.3 and 0.4.' },
        { start: 0.4, label: bg ? 'Увеличаваме [0.3, 0.4] на 10 стотни: 1/3 попада между 0.33 и 0.34.' : 'Magnify [0.3, 0.4] into hundredths: 1/3 falls between 0.33 and 0.34.' },
        { start: 0.74, label: bg ? 'Всяко ново десетично ниво повтаря остатъка 1: получаваме период 0.(3).' : 'Every zoom repeats remainder 1, creating the repeating decimal 0.(3).' },
      ],
      draw(d, t) {
        const p2 = easeOutCubic(phaseProgress(t, 0.35, 0.6));
        const p3 = easeOutCubic(phaseProgress(t, 0.68, 0.92));

        const drawZoomLevel = (y, lo, hi, lblLo, lblHi, alpha, highlightIdx) => {
          if (alpha <= 0.01) return;
          d.ctx.save();
          d.ctx.globalAlpha = alpha;
          const x1 = 76;
          const x2 = 644;
          const w = x2 - x1;
          d.line(x1, y, x2, y, { color: PALETTE.inkDark, width: 2 });
          const hx1 = x1 + (highlightIdx / 10) * w;
          const hx2 = x1 + ((highlightIdx + 1) / 10) * w;
          d.box(hx1, y - 9, hx2 - hx1, 18, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, r: 4 });
          for (let i = 0; i <= 10; i++) {
            const px = x1 + (i / 10) * w;
            d.line(px, y - 6, px, y + 6, { color: PALETTE.muted, width: 1.4 });
          }
          const targetX = x1 + ((1 / 3 - lo) / (hi - lo)) * w;
          d.dot(targetX, y, 5.5, PALETTE.copper, '#ffffff', 1.6);
          d.text(lblLo, x1, y + 20, { size: 11, color: PALETTE.muted, mono: true });
          d.text(lblHi, x2, y + 20, { size: 11, color: PALETTE.muted, mono: true });
          d.ctx.restore();
          return { hx1, hx2, x1, x2, y };
        };

        const l1 = drawZoomLevel(76, 0, 1, '0', '1', 1, 3);
        if (p2 > 0.05) {
          d.line(l1.hx1, l1.y + 9, 76, 166 - 9, { color: PALETTE.copperBorder, width: 1.3, dash: [4, 4], alpha: p2 });
          d.line(l1.hx2, l1.y + 9, 644, 166 - 9, { color: PALETTE.copperBorder, width: 1.3, dash: [4, 4], alpha: p2 });
        }
        const l2 = drawZoomLevel(166, 0.3, 0.4, '0.3', '0.4', p2, 3);
        if (p3 > 0.05 && l2) {
          d.line(l2.hx1, l2.y + 9, 76, 256 - 9, { color: PALETTE.copperBorder, width: 1.3, dash: [4, 4], alpha: p3 });
          d.line(l2.hx2, l2.y + 9, 644, 256 - 9, { color: PALETTE.copperBorder, width: 1.3, dash: [4, 4], alpha: p3 });
        }
        drawZoomLevel(256, 0.33, 0.34, '0.33', '0.34', p3, 3);
        d.badge(p3 > 0.5 ? '1/3 = 0.333... = 0.(3) ≈ 33.3%' : p2 > 0.5 ? '0.33 < 1/3 < 0.34' : '0.3 < 1/3 < 0.4', 360, 310, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 13,
          h: 28,
        });
      },
    };
  }

  // 15. Ratios and Proportions
  if (lessonId === 'ratios-and-proportions') {
    return {
      title: bg ? 'Пропорционално мащабиране при постоянно отношение a : b = 3 : 2' : 'Proportional scaling with constant ratio a : b = 3 : 2',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Умножаваме двете величини с един и същ коефициент k.' : 'Multiply both quantities by the same scale factor k.' },
        { start: 0.5, label: bg ? 'Правоъгълникът расте и се свива, но формата и наклонът остават неизменни.' : 'The rectangle grows and shrinks while its shape and diagonal slope stay locked.' },
      ],
      draw(d, t) {
        const k = 1 + 0.9 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const a = 3 * k;
        const b = 2 * k;

        // Left: scaling rectangle along diagonal ray
        const ox = 84;
        const oy = 266;
        const pxScale = 44;
        d.line(ox, oy, ox + 300, oy - 200, { color: PALETTE.copper, width: 1.8, dash: [5, 4] });
        d.box(ox, oy - b * pxScale, a * pxScale, b * pxScale, {
          fill: PALETTE.tealSoft,
          stroke: PALETTE.teal,
          lineWidth: 2.2,
          r: 4,
        });
        d.dot(ox + a * pxScale, oy - b * pxScale, 6, PALETTE.copper, '#ffffff', 2);
        d.text(`a = ${a.toFixed(1)}`, ox + (a * pxScale) / 2, oy + 18, { size: 12.5, color: PALETTE.ink, mono: true });
        d.text(`b = ${b.toFixed(1)}`, ox - 28, oy - (b * pxScale) / 2, { size: 12.5, color: PALETTE.ink, mono: true });

        // Right: paired ratio bars
        d.box(410, 56, 272, 224, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(`k = ${k.toFixed(2)}×`, 546, 86, { size: 16, weight: '700', color: PALETTE.copperDark, mono: true });
        d.box(436, 118, a * 34, 28, { fill: PALETTE.inkDark, stroke: null, r: 6 });
        d.box(436, 162, b * 34, 28, { fill: PALETTE.teal, stroke: null, r: 6 });
        d.text(`a = ${a.toFixed(2)}`, 444, 132, { size: 11.5, color: '#ffffff', align: 'left', mono: true });
        d.text(`b = ${b.toFixed(2)}`, 444, 176, { size: 11.5, color: '#ffffff', align: 'left', mono: true });
        d.badge('a / b = 1.50  (const)', 546, 236, { bg: PALETTE.copperSoft, border: PALETTE.copper, color: PALETTE.copperDark, mono: true, size: 13 });
      },
    };
  }

  // 16. Percentages and Means (Compound Growth & Fulcrum Balance)
  if (lessonId === 'percentages-and-means') {
    return {
      title: bg ? 'Проста срещу сложна лихва (100 лв. при 20% годишно)' : 'Simple vs compound interest (100 at 20% per year)',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Простата лихва добавя една и съща сума (+20) всяка година.' : 'Simple interest adds the exact same fixed amount (+20) every year.' },
        { start: 0.5, label: bg ? 'Сложната лихва начислява процент и върху натрупаната лихва: 100·(1.2)ⁿ.' : 'Compound interest earns interest on prior interest: 100·(1.2)ⁿ.' },
        { start: 0.8, label: bg ? 'С времето разликата между линейния и експоненциалния ръст се ускорява.' : 'Over time the gap between linear and exponential growth accelerates.' },
      ],
      draw(d, t) {
        const years = 6;
        const p = easeInOutCubic(phaseProgress(t, 0.05, 0.88));
        const activeYears = p * years;
        const baseY = 276;
        const maxVal = 310;
        const barScale = 200 / maxVal;

        d.line(68, baseY, 660, baseY, { color: PALETTE.inkDark, width: 1.6 });
        for (let n = 0; n <= years; n++) {
          const x = 96 + n * 86;
          const growth = clamp01(activeYears - n + 1);
          const simple = 100 * (1 + 0.2 * n) * growth;
          const compound = 100 * Math.pow(1.2, n) * growth;

          d.box(x - 24, baseY - simple * barScale, 22, simple * barScale, { fill: PALETTE.teal, stroke: null, r: 4 });
          d.box(x + 2, baseY - compound * barScale, 22, compound * barScale, { fill: PALETTE.copper, stroke: null, r: 4 });
          d.text(`n=${n}`, x, baseY + 16, { size: 11.5, color: PALETTE.muted, mono: true });
          if (growth > 0.85) {
            d.text(Math.round(compound), x + 13, baseY - compound * barScale - 10, { size: 10.5, color: PALETTE.copperDark, mono: true });
          }
        }
        d.badge(bg ? 'Проста: 100 + 20n' : 'Simple: 100 + 20n', 216, 36, { bg: PALETTE.tealSoft, border: PALETTE.tealBorder, color: PALETTE.teal, size: 12 });
        d.badge(bg ? 'Сложна: 100 · (1.2)ⁿ' : 'Compound: 100 · (1.2)ⁿ', 494, 36, { bg: PALETTE.copperSoft, border: PALETTE.copperBorder, color: PALETTE.copperDark, size: 12 });
      },
    };
  }

  // 17. Continued Fractions (Alternating Convergent Trap)
  if (lessonId === 'continued-fractions') {
    return {
      title: bg ? 'Подходящите дроби обграждат x отляво и отдясно' : 'Convergents trap x alternately from below and above',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Четната подходяща дроб p₀/q₀ = 2/1 приближава x = 43/19 отдолу.' : 'Even convergent p₀/q₀ = 2/1 approaches x = 43/19 from below.' },
        { start: 0.35, label: bg ? 'Нечетната p₁/q₁ = 7/3 прескача отгоре, стеснявайки интервала.' : 'Odd convergent p₁/q₁ = 7/3 leaps above, tightening the bracket.' },
        { start: 0.68, label: bg ? 'p₂/q₂ = 9/4 и p₃/q₃ = 43/19 заключват стойността с точност < 1/(qₖqₖ₊₁).' : 'p₂/q₂ = 9/4 and p₃/q₃ = 43/19 lock onto x within 1/(qₖqₖ₊₁).' },
      ],
      draw(d, t) {
        const nl = d.numberLine(68, 652, 206, 1.9, 2.42, { step: 0.1, highlightZero: false });
        const target = 43 / 19;
        const tx = nl.toX(target);
        d.line(tx, 74, tx, 224, { color: PALETTE.inkDark, width: 1.8, dash: [5, 4] });
        d.text('x = 43/19 ≈ 2.263', tx, 56, { size: 13, weight: '700', color: PALETTE.inkDark, mono: true });

        const convs = [
          { v: 2, lbl: '2/1', color: PALETTE.teal, start: 0.05 },
          { v: 7 / 3, lbl: '7/3', color: PALETTE.copper, start: 0.30 },
          { v: 9 / 4, lbl: '9/4', color: PALETTE.teal, start: 0.56 },
          { v: 43 / 19, lbl: '43/19', color: PALETTE.inkDark, start: 0.80 },
        ];

        for (let i = 0; i < convs.length; i++) {
          const c = convs[i];
          const p = easeOutCubic(phaseProgress(t, c.start, c.start + 0.18));
          if (p <= 0.01) continue;
          const x = nl.toX(c.v);
          if (i > 0) {
            const px = nl.toX(convs[i - 1].v);
            const curX = lerp(px, x, p);
            const above = i % 2 === 1;
            d.curveArrow(px, above ? 198 : 214, (px + curX) / 2, above ? 110 + i * 16 : 272 - i * 10, curX, above ? 198 : 214, {
              color: c.color,
              width: 2.4,
            });
          }
          d.dot(x, 206, 7 * p, c.color, '#ffffff', 2);
          d.text(c.lbl, x, i % 2 === 0 ? 248 : 176, { size: 12, weight: '700', color: c.color, mono: true });
        }
        d.badge('[2, 3, 1, 4] = 43/19', 360, 300, { bg: PALETTE.copperSoft, border: PALETTE.copperBorder, color: PALETTE.copperDark, mono: true, size: 13 });
      },
    };
  }

  // 18. Irrational Numbers (Compass Swing of sqrt(2))
  if (lessonId === 'irrational-numbers') {
    return {
      title: bg ? 'Геометрично построяване на √2 с пергел върху числовата ос' : 'Compass swing of √2 onto the number line',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Единичният квадрат със страна 1 има диагонал с дължина √2.' : 'The unit square of side 1 has diagonal length √2.' },
        { start: 0.36, label: bg ? 'Завъртаме диагонала с пергел надолу до числовата ос.' : 'Swing the diagonal downward with a compass onto the number line.' },
        { start: 0.74, label: bg ? '√2 ≈ 1.4142... е точна точка по оста, но не може да се запише като дроб p/q.' : '√2 ≈ 1.4142... is an exact point on the line, yet never equals any fraction p/q.' },
      ],
      draw(d, t) {
        const nl = d.numberLine(110, 620, 244, 0, 2, { step: 0.5 });
        const u = nl.toX(1) - nl.toX(0);
        const ox = nl.toX(0);
        const oy = 244;

        // Unit square
        d.box(ox, oy - u, u, u, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 2, r: 2 });
        d.text('1', ox + u / 2, oy - u - 14, { size: 13, color: PALETTE.teal, mono: true });
        d.text('1', ox - 16, oy - u / 2, { size: 13, color: PALETTE.teal, mono: true });

        // Diagonal
        const diagLen = u * Math.SQRT2;
        d.line(ox, oy, ox + u, oy - u, { color: PALETTE.inkDark, width: 2.2, dash: [4, 4] });

        const pSwing = easeInOutCubic(phaseProgress(t, 0.25, 0.78));
        const angle = lerp(-Math.PI / 4, 0, pSwing);
        const tipX = ox + Math.cos(angle) * diagLen;
        const tipY = oy + Math.sin(angle) * diagLen;

        // Compass arc
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(ox, oy, diagLen, -Math.PI / 4, angle, false);
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.4;
        d.ctx.setLineDash([5, 4]);
        d.ctx.stroke();
        d.ctx.restore();

        // Moving radius
        d.line(ox, oy, tipX, tipY, { color: PALETTE.copper, width: 3 });
        d.dot(tipX, tipY, 7, PALETTE.copper, '#ffffff', 2);
        d.text('√2', (ox + tipX) / 2 + 12, (oy + tipY) / 2 - 14, { size: 14, weight: '700', color: PALETTE.copperDark, mono: true });

        if (pSwing > 0.9) {
          d.badge('√2 ≈ 1.41421356... ∉ ℚ', 360, 44, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 30 });
        }
      },
    };
  }

  // 19. Powers and Roots
  if (lessonId === 'powers-and-roots') {
    return {
      title: bg ? 'Удвояване при степенуване 2ⁿ и обратното действие √x' : 'Doubling in powers 2ⁿ and the inverse root √x',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Всяка стъпка нагоре в степента удвоява височината: 1, 2, 4, 8, 16, 32.' : 'Each exponent step doubles the height: 1, 2, 4, 8, 16, 32.' },
        { start: 0.55, label: bg ? 'Коренуването е обратното движение: от площ a² намираме страната a.' : 'Taking a root reverses the step: from area a² we recover side a.' },
      ],
      draw(d, t) {
        // Left: doubling powers 2^0..2^5
        const baseY = 270;
        const pBars = phaseProgress(t, 0.04, 0.65);
        d.line(48, baseY, 390, baseY, { color: PALETTE.inkDark, width: 1.6 });
        for (let k = 0; k <= 5; k++) {
          const val = Math.pow(2, k);
          const grow = easeOutCubic(clamp01(pBars * 6 - k));
          const h = (val / 32) * 204 * grow;
          const x = 64 + k * 54;
          d.box(x, baseY - h, 36, h, { fill: k === 5 ? PALETTE.copper : PALETTE.inkDark, stroke: null, r: 5 });
          d.text(`2^${k}`, x + 18, baseY + 18, { size: 11.5, color: PALETTE.muted, mono: true });
          if (grow > 0.8) d.text(val, x + 18, baseY - h - 11, { size: 11.5, weight: '700', color: k === 5 ? PALETTE.copperDark : PALETTE.ink, mono: true });
        }

        // Right: morphing square side <-> area
        d.box(426, 42, 260, 250, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        const side = 2 + 3 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const px = side * 26;
        const sx = 556 - px / 2;
        const sy = 166 - px / 2;
        d.box(sx, sy, px, px, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 2.2, r: 6 });
        d.text(`a² = ${(side * side).toFixed(1)}`, 556, 166, { size: 13.5, weight: '700', color: PALETTE.teal, mono: true });
        d.text(`a = ${side.toFixed(1)}`, 556, sy + px + 18, { size: 12.5, color: PALETTE.ink, mono: true });
        d.text(bg ? 'Степен ↔ Корен' : 'Power ↔ Root', 556, 66, { size: 13, color: PALETTE.muted });
      },
    };
  }

  // 20. Scientific Notation
  if (lessonId === 'scientific-notation') {
    return {
      title: bg ? 'Плъзгане на десетичната запетая към 3.844 × 10⁸' : 'Gliding the decimal point to 3.844 × 10⁸',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Разстоянието Земя-Луна е 384 400 000 метра.' : 'Earth-to-Moon distance is 384,400,000 meters.' },
        { start: 0.25, label: bg ? 'Преместваме десетичната точка 8 позиции наляво и увеличаваме степента на 10.' : 'Slide the decimal point 8 places left while ticking up the power of 10.' },
        { start: 0.78, label: bg ? 'Получаваме стандартния запис 3.844 × 10⁸ (мантиса между 1 и 10).' : 'We obtain scientific notation 3.844 × 10⁸ (mantissa between 1 and 10).' },
      ],
      draw(d, t) {
        const digits = ['3', '8', '4', '4', '0', '0', '0', '0', '0'];
        const p = easeInOutCubic(phaseProgress(t, 0.14, 0.8));
        const shifts = p * 8;
        const k = Math.round(shifts);
        const startX = 122;
        const step = 58;
        const y = 148;

        digits.forEach((ch, idx) => {
          const x = startX + idx * step;
          const fadeZero = idx >= 4 && shifts > (8 - idx) ? 0.35 : 1;
          d.box(x - 22, y - 28, 44, 56, { fill: idx === 0 ? PALETTE.tealSoft : PALETTE.surface, stroke: idx === 0 ? PALETTE.teal : PALETTE.gridStrong, r: 8 });
          d.ctx.save();
          d.ctx.globalAlpha = fadeZero;
          d.text(ch, x, y + 2, { size: 24, weight: '700', color: PALETTE.inkDark, mono: true });
          d.ctx.restore();
        });

        // Sliding decimal point
        const dotX = startX + 8.5 * step - shifts * step;
        d.dot(dotX, y + 28, 7.5, PALETTE.copper, '#ffffff', 2);
        for (let hop = 0; hop < k; hop++) {
          const hx1 = startX + (8.5 - hop) * step;
          const hx2 = startX + (7.5 - hop) * step;
          d.curveArrow(hx1, y + 40, (hx1 + hx2) / 2, y + 66, hx2, y + 40, { color: PALETTE.copper, width: 1.8, head: 6 });
        }

        d.badge(`× 10^${k}`, 360, 266, { bg: PALETTE.copperSoft, border: PALETTE.copper, color: PALETTE.copperDark, mono: true, size: 16, h: 34 });
        if (k === 8) {
          d.badge('384 400 000 = 3.844 × 10⁸', 360, 56, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 14, h: 32 });
        }
      },
    };
  }

  // 21. Logarithms (Mirror Reflection y = 2^x <-> y = log2 x)
  if (lessonId === 'logarithms') {
    return {
      title: bg ? 'Огледална симетрия между y = 2ˣ и y = log₂(x) спрямо y = x' : 'Mirror symmetry between y = 2ˣ and y = log₂(x) across y = x',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Показателната функция y = 2ˣ превръща входа a в резултат 2ᵃ.' : 'The exponential curve y = 2ˣ sends input a to output 2ᵃ.' },
        { start: 0.42, label: bg ? 'Отразяваме точката (a, 2ᵃ) огледално спрямо правата y = x.' : 'Reflect the point (a, 2ᵃ) across the diagonal line y = x.' },
        { start: 0.72, label: bg ? 'Обратната точка (2ᵃ, a) лежи точно върху логаритъма y = log₂(x).' : 'The mirrored point (2ᵃ, a) lies right on the logarithm y = log₂(x).' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 80, y: 24, w: 560, h: 288 }, [-1.5, 6.5], [-1.5, 6.5], { stepX: 1, stepY: 1 });
        d.plotFn(plane, (x) => x, { color: PALETTE.mutedLight, width: 1.5, dash: [5, 5] });
        d.plotFn(plane, (x) => Math.pow(2, x), { color: PALETTE.inkDark, width: 2.6 });
        d.plotFn(plane, (x) => (x > 0.02 ? Math.log2(x) : NaN), { color: PALETTE.teal, width: 2.6 });

        const a = 0.2 + 2.3 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const b = Math.pow(2, a);
        const p1x = plane.toX(a);
        const p1y = plane.toY(b);
        const p2x = plane.toX(b);
        const p2y = plane.toY(a);

        d.line(p1x, p1y, p2x, p2y, { color: PALETTE.copper, width: 1.8, dash: [4, 4] });
        d.dot(p1x, p1y, 6.5, PALETTE.inkDark, '#ffffff', 2);
        d.dot(p2x, p2y, 6.5, PALETTE.teal, '#ffffff', 2);

        d.text(`(${a.toFixed(1)}, ${b.toFixed(1)})`, p1x - 42, p1y - 12, { size: 11.5, color: PALETTE.inkDark, mono: true });
        d.text(`(${b.toFixed(1)}, ${a.toFixed(1)})`, p2x + 42, p2y + 14, { size: 11.5, color: PALETTE.teal, mono: true });
        d.text('y = 2ˣ', plane.toX(2.4), plane.toY(5.8), { size: 12, color: PALETTE.inkDark, mono: true });
        d.text('y = log₂(x)', plane.toX(5.4), plane.toY(2.8), { size: 12, color: PALETTE.teal, mono: true });
      },
    };
  }

  // 22. Number Inequalities (AM-GM Semicircle Proof!)
  if (lessonId === 'number-inequalities') {
    return {
      title: bg ? 'Полукръгово доказателство на AM ≥ GM: радиусът винаги е ≥ височината' : 'Semicircle proof of AM ≥ GM: radius always dominates altitude',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Диаметърът е разделен на две отсечки a и b, а радиусът е AM = (a + b)/2.' : 'The diameter splits into segments a and b; the radius is AM = (a + b)/2.' },
        { start: 0.45, label: bg ? 'Вертикалната височина в точката на разделяне има дължина точно GM = √(ab).' : 'The vertical altitude at the split point has exact length GM = √(ab).' },
        { start: 0.78, label: bg ? 'Равенство AM = GM настъпва единствено в центъра при a = b.' : 'Equality AM = GM holds only at the center when a = b.' },
      ],
      draw(d, t) {
        const cx = 360;
        const cy = 248;
        const R = 180;
        const ratio = 0.14 + 0.72 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const a = ratio * 10;
        const b = (1 - ratio) * 10;
        const splitX = cx - R + ratio * 2 * R;
        const dx = splitX - cx;
        const h = Math.sqrt(Math.max(0, R * R - dx * dx));

        // Semicircle
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, Math.PI, 0, false);
        d.ctx.closePath();
        d.ctx.fillStyle = PALETTE.surface;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.2;
        d.ctx.stroke();
        d.ctx.restore();

        // Diameter segments a and b
        d.line(cx - R, cy, splitX, cy, { color: PALETTE.teal, width: 4 });
        d.line(splitX, cy, cx + R, cy, { color: PALETTE.cobalt, width: 4 });

        // Radius = AM
        d.line(cx, cy, splitX, cy - h, { color: PALETTE.inkDark, width: 2.2, dash: [5, 4] });
        // Altitude = GM
        d.line(splitX, cy, splitX, cy - h, { color: PALETTE.copper, width: 3.4 });
        d.dot(splitX, cy - h, 6.5, PALETTE.copper, '#ffffff', 2);
        d.dot(cx, cy, 5, PALETTE.inkDark, '#ffffff', 1.5);

        const am = (a + b) / 2;
        const gm = Math.sqrt(a * b);
        d.text(`a = ${a.toFixed(1)}`, (cx - R + splitX) / 2, cy + 20, { size: 12, color: PALETTE.teal, mono: true });
        d.text(`b = ${b.toFixed(1)}`, (splitX + cx + R) / 2, cy + 20, { size: 12, color: PALETTE.cobalt, mono: true });
        d.text(`√(ab) = ${gm.toFixed(2)}`, splitX + (splitX > cx ? -58 : 58), cy - h / 2, { size: 12.5, weight: '700', color: PALETTE.copperDark, mono: true });
        d.badge(`AM = ${am.toFixed(2)}  ${Math.abs(am - gm) < 0.05 ? '=' : '>'}  GM = ${gm.toFixed(2)}`, 360, 38, {
          bg: Math.abs(am - gm) < 0.05 ? PALETTE.teal : PALETTE.inkDark,
          border: Math.abs(am - gm) < 0.05 ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 13.5,
          h: 30,
        });
      },
    };
  }

  if (lessonId === 'completeness-and-supremum') {
    return {
      title: bg
        ? 'Вложени интервали, свиващи се към √2 = sup{q ∈ ℚ : q² < 2}'
        : 'Nested intervals pinching onto √2 = sup{q ∈ ℚ : q² < 2}',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Започваме от [1, 2] и разполовяваме интервала на всяка стъпка.'
            : 'Start with [1, 2] and bisect the interval at every step.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Интервалите [aₙ, bₙ] свиват с дължина 2⁻ⁿ → 0 около точната граница √2.'
            : 'Nested intervals [aₙ, bₙ] shrink with length 2⁻ⁿ → 0 onto √2.',
        },
      ],
      draw(d, t) {
        const steps = [
          [1.0, 2.0],
          [1.0, 1.5],
          [1.25, 1.5],
          [1.375, 1.5],
          [1.375, 1.4375],
          [1.40625, 1.4375],
        ];
        const x0 = 56;
        const x1 = 414;
        const toX = (v) => x0 + ((v - 0.9) / 1.2) * (x1 - x0);
        const sqrt2X = toX(Math.SQRT2);

        // Left panel: nested interval ladder
        d.box(24, 24, 412, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Разполовяване около √2 ≈ 1.4142' : 'Bisection pinching onto √2 ≈ 1.4142', 230, 48, {
          size: 13,
          weight: '800',
          color: PALETTE.inkDark,
        });

        // Vertical dashed line at sqrt(2)
        const ctx = d.ctx;
        ctx.save();
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(sqrt2X, 66);
        ctx.lineTo(sqrt2X, 286);
        ctx.stroke();
        ctx.restore();
        d.text('√2 = sup A', sqrt2X, 300, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });

        const activeFloat = clamp01(t / 0.85) * steps.length;
        const curIdx = Math.min(steps.length - 1, Math.floor(activeFloat));

        steps.forEach(([a, b], idx) => {
          const prog = clamp01(activeFloat - idx);
          if (prog <= 0) return;
          const y = 84 + idx * 36;
          const ax = toX(a);
          const bx = toX(b);
          const mid = (ax + bx) / 2;
          const curA = lerp(mid, ax, easeInOutCubic(prog));
          const curB = lerp(mid, bx, easeInOutCubic(prog));
          const isCur = idx === curIdx;

          d.line(curA, y, curB, y, { color: isCur ? PALETTE.copper : PALETTE.teal, width: isCur ? 6 : 4 });
          d.dot(curA, y, 4.5, PALETTE.teal, '#ffffff', 1.5);
          d.dot(curB, y, 4.5, PALETTE.inkDark, '#ffffff', 1.5);
          d.text(`n=${idx + 1}`, 42, y, { size: 10.5, weight: '700', color: PALETTE.muted, mono: true });
        });

        // Right panel: current interval details
        const [ca, cb] = steps[curIdx];
        const len = cb - ca;
        d.box(454, 24, 242, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Текущ интервал' : 'Current interval', 575, 52, { size: 13, weight: '800', color: PALETTE.inkDark });

        d.box(472, 72, 206, 54, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.4, r: 8 });
        d.text(`[${ca.toFixed(4)}, ${cb.toFixed(4)}]`, 575, 100, { size: 13.5, weight: '800', color: PALETTE.teal, mono: true });

        d.box(472, 140, 206, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.4, r: 8 });
        d.text(bg ? 'Дължина bₙ − aₙ' : 'Length bₙ − aₙ', 575, 160, { size: 11.5, weight: '700', color: PALETTE.copperDark });
        d.text(`2⁻${curIdx} = ${len.toFixed(4)}`, 575, 184, { size: 15, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(472, 218, 206, 80, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('aₙ ≤ √2 ≤ bₙ', 575, 246, { size: 14, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Единствена обща точка' : 'Unique common point', 575, 274, { size: 11, weight: '600', color: '#f3a683' });
      },
    };
  }

  // 24. Number Bases and Binary (Animated 8-bit place-value accumulator)
  if (lessonId === 'number-bases-and-binary') {
    return {
      title: bg
        ? 'Двоични тегла 2⁷..2⁰ и групиране по 4 бита към шестнадесетичен запис'
        : 'Binary place weights 2⁷..2⁰ and 4-bit grouping into hexadecimal',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Числото 42₁₀ се сглобява от включените тегла 32 + 8 + 2 = 0010 1010₂ = 2A₁₆.'
            : '42₁₀ builds from active weights 32 + 8 + 2 = 0010 1010₂ = 2A₁₆.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Превключваме към 173₁₀ = 128 + 32 + 8 + 4 + 1 = 1010 1101₂ = AD₁₆.'
            : 'Switch to 173₁₀ = 128 + 32 + 8 + 4 + 1 = 1010 1101₂ = AD₁₆.',
        },
      ],
      draw(d, t) {
        const secondHalf = t >= 0.5;
        const localT = secondHalf ? (t - 0.5) * 2 : t * 2;
        const target = secondHalf ? 173 : 42;
        const weights = [128, 64, 32, 16, 8, 4, 2, 1];
        const scanFloat = clamp01(localT / 0.72) * 8;

        d.box(24, 22, 672, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(
          bg
            ? `Сглобяване на ${target}₁₀ чрез 8 бита (основа 2 → основа 16)`
            : `Assembling ${target}₁₀ with 8 bits (base 2 → base 16)`,
          360,
          44,
          { size: 13.5, weight: '800', color: PALETTE.inkDark }
        );

        let runningSum = 0;
        const cardW = 68;
        const gap = 10;
        const startX = 48;

        // Nibble grouping brackets
        d.box(startX - 6, 62, cardW * 4 + gap * 3 + 12, 134, {
          fill: 'rgba(224,109,56,0.06)',
          stroke: PALETTE.copperBorder,
          lineWidth: 1.4,
          r: 10,
        });
        d.box(startX + 4 * (cardW + gap) - 6, 62, cardW * 4 + gap * 3 + 12, 134, {
          fill: 'rgba(45,122,110,0.06)',
          stroke: PALETTE.tealBorder,
          lineWidth: 1.4,
          r: 10,
        });

        weights.forEach((w, idx) => {
          const revealed = scanFloat > idx;
          const bit = (target & w) ? 1 : 0;
          const active = revealed && bit === 1;
          if (active) runningSum += w;

          const x = startX + idx * (cardW + gap) + (idx >= 4 ? 8 : 0);
          const y = 74;
          const isHi = idx < 4;
          const pulse = revealed && scanFloat < idx + 1 ? 1 - Math.abs((scanFloat - idx) * 2 - 1) : 0;

          const fill = active ? (isHi ? PALETTE.copper : PALETTE.teal) : PALETTE.surface;
          const stroke = active ? fill : (pulse > 0.1 ? PALETTE.inkDark : PALETTE.gridStrong);
          d.box(x, y - pulse * 5, cardW, 92, { fill, stroke, lineWidth: pulse > 0.1 ? 2.2 : 1.5, r: 9 });

          d.text(`2^${7 - idx}`, x + cardW / 2, y + 18 - pulse * 5, {
            size: 11,
            weight: '700',
            color: active ? 'rgba(255,255,255,0.88)' : PALETTE.muted,
            mono: true,
          });
          d.text(revealed ? String(bit) : '·', x + cardW / 2, y + 48 - pulse * 5, {
            size: 26,
            weight: '800',
            color: active ? '#ffffff' : PALETTE.inkDark,
            mono: true,
          });
          d.text(String(w), x + cardW / 2, y + 76 - pulse * 5, {
            size: 11.5,
            weight: '700',
            color: active ? '#ffffff' : PALETTE.muted,
            mono: true,
          });
        });

        // Hex nibble labels
        const hiHex = ((target >> 4) & 15).toString(16).toUpperCase();
        const loHex = (target & 15).toString(16).toUpperCase();
        d.text(
          `${bg ? 'Старша 4-ка' : 'High nibble'} → ${hiHex}₁₆`,
          startX + 150,
          184,
          { size: 11.5, weight: '700', color: PALETTE.copperDark, mono: true }
        );
        d.text(
          `${bg ? 'Младша 4-ка' : 'Low nibble'} → ${loHex}₁₆`,
          startX + 468,
          184,
          { size: 11.5, weight: '700', color: PALETTE.teal, mono: true }
        );

        // Progress bar for accumulated decimal sum
        const barX = 48;
        const barY = 214;
        const barW = 624;
        d.box(barX, barY, barW, 24, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        const frac = target > 0 ? runningSum / target : 1;
        if (frac > 0.01) {
          d.box(barX, barY, Math.max(18, barW * frac), 24, { fill: PALETTE.teal, stroke: null, r: 8 });
        }
        d.text(
          `${bg ? 'Натрупана сума' : 'Running sum'}: ${runningSum} / ${target}`,
          barX + barW / 2,
          barY + 12,
          { size: 12, weight: '800', color: frac > 0.52 ? '#ffffff' : PALETTE.inkDark, mono: true }
        );

        const binStr = target.toString(2).padStart(8, '0');
        d.box(48, 252, 624, 50, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(
          `${target}₁₀  =  ${binStr.slice(0, 4)} ${binStr.slice(4)}₂  =  ${target.toString(8)}₈  =  ${hiHex}${loHex}₁₆`,
          360,
          277,
          { size: 14.5, weight: '800', color: '#86e3d3', mono: true }
        );
      },
    };
  }

  // 25. Rounding and Estimation (Midpoint threshold snap + live error ceiling)
  if (lessonId === 'rounding-and-estimation') {
    return {
      title: bg
        ? 'Прагът на закръгляне 248.5 и абсолютната грешка |x − x̃| ≤ 0.5'
        : 'Rounding threshold 248.5 and absolute error bound |x − x̃| ≤ 0.5',
      durationMs: 8800,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато x < 248.5, по-близкото цяло число е 248 (закръгляне с недостиг).'
            : 'While x < 248.5, the nearest integer is 248 (rounding down).',
        },
        {
          start: 0.48,
          label: bg
            ? 'При преминаване на средата 248.5 числото прескача към 249, а грешката отново намалява.'
            : 'Crossing the midpoint 248.5 snaps the value to 249 and the error shrinks again.',
        },
      ],
      draw(d, t) {
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const xVal = 248.02 + 0.96 * wave;
        const roundUp = xVal >= 248.5;
        const rounded = roundUp ? 249 : 248;
        const absErr = Math.abs(xVal - rounded);

        d.box(24, 22, 672, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(
          bg ? 'Закръгляне до цяло число (стъпка h = 1)' : 'Rounding to nearest integer (step h = 1)',
          360,
          44,
          { size: 13.5, weight: '800', color: PALETTE.inkDark }
        );

        const lx = 90;
        const rx = 630;
        const midX = (lx + rx) / 2;
        const axisY = 148;
        const px = lx + (xVal - 248) * (rx - lx);
        const targetX = roundUp ? rx : lx;

        // Shaded rounding zones
        d.box(lx, axisY - 34, midX - lx, 68, {
          fill: roundUp ? 'rgba(45,122,110,0.05)' : 'rgba(45,122,110,0.16)',
          stroke: 'none',
          r: 6,
        });
        d.box(midX, axisY - 34, rx - midX, 68, {
          fill: roundUp ? 'rgba(224,109,56,0.16)' : 'rgba(224,109,56,0.05)',
          stroke: 'none',
          r: 6,
        });

        // Axis & midpoint wall
        d.line(lx - 20, axisY, rx + 20, axisY, { color: PALETTE.inkDark, width: 2.2 });
        d.line(midX, axisY - 52, midX, axisY + 46, { color: PALETTE.copper, width: 2, dash: [5, 4] });
        d.text('248.50', midX, axisY - 64, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        // Endpoints
        d.dot(lx, axisY, 7, roundUp ? PALETTE.muted : PALETTE.teal, '#ffffff', 2);
        d.dot(rx, axisY, 7, roundUp ? PALETTE.copper : PALETTE.muted, '#ffffff', 2);
        d.text('248', lx, axisY + 28, { size: 14, weight: '800', color: roundUp ? PALETTE.muted : PALETTE.teal, mono: true });
        d.text('249', rx, axisY + 28, { size: 14, weight: '800', color: roundUp ? PALETTE.copperDark : PALETTE.muted, mono: true });

        // Elastic snap arrow from x to rounded target
        const snapColor = roundUp ? PALETTE.copper : PALETTE.teal;
        d.curveArrow(px, axisY - 12, (px + targetX) / 2, axisY - 58, targetX, axisY - 12, {
          color: snapColor,
          width: 2.6,
          head: 8,
        });
        d.dot(px, axisY, 8.5, PALETTE.inkDark, '#ffffff', 2.4);
        d.text(`x = ${xVal.toFixed(2)}`, px, axisY + 52, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });

        // Bottom error meter panel
        d.box(56, 224, 608, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(
          `${xVal.toFixed(2)}  →  ${rounded}   |   |x − x̃| = ${absErr.toFixed(2)} ≤ 0.50`,
          360,
          248,
          { size: 14, weight: '800', color: roundUp ? '#f3a683' : '#86e3d3', mono: true }
        );
        const meterX = 110;
        const meterW = 500;
        d.box(meterX, 268, meterW, 14, { fill: '#2c3042', stroke: null, r: 5 });
        d.box(meterX, 268, Math.max(8, (absErr / 0.5) * meterW), 14, {
          fill: roundUp ? PALETTE.copper : PALETTE.teal,
          stroke: null,
          r: 5,
        });
        d.text('0', meterX - 16, 275, { size: 10.5, color: '#c7cbd8', mono: true });
        d.text('0.50', meterX + meterW + 24, 275, { size: 10.5, color: '#f3a683', mono: true });
      },
    };
  }

  // 26. Mixed Numbers and Fraction Comparison (Common denominator bars + Mediant sandwich)
  if (lessonId === 'mixed-numbers-and-fraction-comparison') {
    return {
      title: bg
        ? 'Привеждане към общ знаменател (3/4 срещу 5/6) и медиантата 8/10 между тях'
        : 'Common denominator (3/4 vs 5/6) and the mediant 8/10 sandwiched between them',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Дробите 3/4 и 5/6 се разбиват на дванадесетини: 9/12 < 10/12 с разлика точно 1/12.'
            : 'Subdividing 3/4 and 5/6 into twelfths reveals 9/12 < 10/12 with gap exactly 1/12.',
        },
        {
          start: 0.52,
          label: bg
            ? 'Медиантата (3+5)/(4+6) = 8/10 = 4/5 пада строго между 3/4 и 5/6 върху числовата ос.'
            : 'The mediant (3+5)/(4+6) = 8/10 = 4/5 lands strictly between 3/4 and 5/6 on the line.',
        },
      ],
      draw(d, t) {
        const pSub = easeInOutCubic(phaseProgress(t, 0.06, 0.44));
        const pMed = easeInOutCubic(phaseProgress(t, 0.52, 0.88));

        d.box(24, 20, 672, 300, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(
          bg ? 'Сравняване чрез общ знаменател 12 и плътност на дробите' : 'Common denominator 12 and density of fractions',
          360,
          42,
          { size: 13, weight: '800', color: PALETTE.inkDark }
        );

        const bx = 112;
        const bw = 480;
        const bh = 32;

        // Bar 1: 3/4 = 9/12
        const y1 = 64;
        d.text('3/4', 72, y1 + 16, { size: 14, weight: '800', color: PALETTE.teal, mono: true });
        d.box(bx, y1, bw, bh, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 6 });
        d.box(bx, y1, bw * 0.75, bh, { fill: 'rgba(45,122,110,0.82)', stroke: PALETTE.teal, r: 6 });
        for (let k = 1; k < 4; k++) {
          d.line(bx + (bw * k) / 4, y1, bx + (bw * k) / 4, y1 + bh, { color: '#ffffff', width: 2 });
        }
        if (pSub > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = pSub;
          for (let k = 1; k < 12; k++) {
            if (k % 3 === 0) continue;
            d.line(bx + (bw * k) / 12, y1 + 2, bx + (bw * k) / 12, y1 + bh - 2, { color: '#ffffff', width: 1.2, dash: [3, 2] });
          }
          d.ctx.restore();
        }
        d.text(pSub > 0.5 ? '= 9/12' : '0.750', 636, y1 + 16, { size: 13, weight: '800', color: PALETTE.teal, mono: true });

        // Bar 2: 5/6 = 10/12
        const y2 = 112;
        d.text('5/6', 72, y2 + 16, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        d.box(bx, y2, bw, bh, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 6 });
        d.box(bx, y2, (bw * 5) / 6, bh, { fill: 'rgba(28,30,42,0.86)', stroke: PALETTE.inkDark, r: 6 });
        // Difference highlight 1/12
        if (pSub > 0.2) {
          d.box(bx + bw * 0.75, y2, bw / 12, bh, { fill: PALETTE.copper, stroke: '#ffffff', lineWidth: 1.2, r: 4 });
        }
        for (let k = 1; k < 6; k++) {
          d.line(bx + (bw * k) / 6, y2, bx + (bw * k) / 6, y2 + bh, { color: '#ffffff', width: 2 });
        }
        if (pSub > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = pSub;
          for (let k = 1; k < 12; k++) {
            if (k % 2 === 0) continue;
            d.line(bx + (bw * k) / 12, y2 + 2, bx + (bw * k) / 12, y2 + bh - 2, { color: '#ffffff', width: 1.2, dash: [3, 2] });
          }
          d.ctx.restore();
        }
        d.text(pSub > 0.5 ? '= 10/12' : '0.833', 636, y2 + 16, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        // Bottom zoomed number line [0.70, 0.88] with animated mediant drop
        const nlX0 = 96;
        const nlX1 = 624;
        const nlY = 236;
        const toX = (v) => nlX0 + ((v - 0.7) / 0.18) * (nlX1 - nlX0);
        d.line(nlX0, nlY, nlX1, nlY, { color: PALETTE.inkDark, width: 2.2 });

        const xA = toX(0.75);
        const xB = toX(5 / 6);
        const xM = toX(0.8);
        const xM2 = toX(13 / 16);

        d.line(xA, nlY, xB, nlY, { color: PALETTE.teal, width: 5 });
        d.dot(xA, nlY, 7, PALETTE.teal, '#ffffff', 2);
        d.dot(xB, nlY, 7, PALETTE.inkDark, '#ffffff', 2);
        d.text('3/4 = 0.75', xA, nlY + 26, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text('5/6 ≈ 0.833', xB, nlY + 26, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });

        if (pMed > 0.02) {
          const dropY = lerp(176, nlY, pMed);
          d.line(xM, 176, xM, dropY, { color: PALETTE.copper, width: 1.8, dash: [4, 3] });
          d.dot(xM, dropY, 7.5, PALETTE.copper, '#ffffff', 2);
          d.text(
            `${bg ? 'Медианта' : 'Mediant'} 8/10 = 4/5`,
            xM,
            166,
            { size: 12, weight: '800', color: PALETTE.copperDark, mono: true }
          );
        }
        if (pMed > 0.75) {
          d.dot(xM2, nlY, 5.5, PALETTE.cobalt, '#ffffff', 1.6);
          d.text('13/16', xM2, nlY - 18, { size: 11, weight: '700', color: PALETTE.cobalt, mono: true });
        }

        d.badge('3/4 < 4/5 < 13/16 < 5/6', 360, 294, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#86e3d3',
          mono: true,
          size: 13,
          h: 28,
        });
      },
    };
  }

  // 27. Units and Metric Conversions (Animated 1D -> 2D -> 3D scaling k, k^2, k^3)
  if (lessonId === 'units-and-metric-conversions') {
    return {
      title: bg
        ? 'Метрично мащабиране: как 1D (×k) преминава в лице (×k²) и обем (×k³)'
        : 'Metric scaling: how 1D (×k) expands into area (×k²) and volume (×k³)',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Линейна отсечка 1 m се дели на k = 10 дециметра; квадратът 1 m² съдържа 10² = 100 dm².'
            : 'A 1 m segment splits into k = 10 dm; the 1 m² square holds 10² = 100 dm².',
        },
        {
          start: 0.5,
          label: bg
            ? 'Кубът 1 m³ се изгражда от 10 слоя по 100 dm³ = 1000 литра (k³).'
            : 'The 1 m³ cube stacks 10 layers of 100 dm³ = 1000 liters (k³).',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const p2D = clamp01(t / 0.45);
        const p3D = clamp01((t - 0.48) / 0.45);

        d.box(22, 22, 424, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        if (t < 0.5) {
          // 1D -> 2D growing grid (5x5 visual proxy for 10x10)
          const N = 5;
          const cell = 38;
          const gx = 139;
          const gy = 72;
          const rowsShown = Math.max(1, Math.ceil(easeInOutCubic(p2D) * N));
          d.text(
            bg ? '1D → 2D: квадратът расте като k × k = k²' : '1D → 2D: area grows as k × k = k²',
            234,
            46,
            { size: 13, weight: '800', color: PALETTE.inkDark }
          );

          for (let r = 0; r < rowsShown; r++) {
            for (let c = 0; c < N; c++) {
              const x = gx + c * cell;
              const y = gy + r * cell;
              const isFirst = r === 0 && c === 0;
              d.box(x, y, cell - 2, cell - 2, {
                fill: isFirst ? PALETTE.copper : PALETTE.tealSoft,
                stroke: isFirst ? PALETTE.copperDark : PALETTE.teal,
                lineWidth: 1.3,
                r: 4,
              });
            }
          }
          d.text(`1 m = 10 dm`, 234, gy + N * cell + 24, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });
        } else {
          // 3D cube layers stacking
          const layers = Math.max(1, Math.ceil(easeInOutCubic(p3D) * 5));
          d.text(
            bg ? '2D → 3D: слоевете кубчета дават k³ = 1000 L' : '2D → 3D: stacking layers yields k³ = 1000 L',
            234,
            46,
            { size: 13, weight: '800', color: PALETTE.inkDark }
          );
          const cx = 234;
          const baseY = 258;
          const dx = 84;
          const dy = 34;
          const lh = 26;
          for (let l = 0; l < layers; l++) {
            const yTop = baseY - (l + 1) * lh;
            const colFill = l === layers - 1 ? PALETTE.copperSoft : PALETTE.tealSoft;
            const colStroke = l === layers - 1 ? PALETTE.copper : PALETTE.teal;
            ctx.save();
            // Left face
            ctx.beginPath();
            ctx.moveTo(cx - dx, yTop);
            ctx.lineTo(cx, yTop + dy);
            ctx.lineTo(cx, yTop + dy + lh);
            ctx.lineTo(cx - dx, yTop + lh);
            ctx.closePath();
            ctx.fillStyle = colFill;
            ctx.strokeStyle = colStroke;
            ctx.lineWidth = 1.6;
            ctx.fill();
            ctx.stroke();
            // Right face
            ctx.beginPath();
            ctx.moveTo(cx + dx, yTop);
            ctx.lineTo(cx, yTop + dy);
            ctx.lineTo(cx, yTop + dy + lh);
            ctx.lineTo(cx + dx, yTop + lh);
            ctx.closePath();
            ctx.fillStyle = l === layers - 1 ? 'rgba(224,109,56,0.22)' : 'rgba(43,92,168,0.14)';
            ctx.strokeStyle = colStroke;
            ctx.fill();
            ctx.stroke();
            // Top face
            ctx.beginPath();
            ctx.moveTo(cx, yTop - dy);
            ctx.lineTo(cx + dx, yTop);
            ctx.lineTo(cx, yTop + dy);
            ctx.lineTo(cx - dx, yTop);
            ctx.closePath();
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = colStroke;
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
        }

        // Right telemetry card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Степени на прехода' : 'Scaling Powers', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 46, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text('1 m = 10 dm = 100 cm', 580, 92, { size: 12, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(480, 126, 200, 48, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: t < 0.5 ? 2 : 1.2, r: 8 });
        d.text('1 m² = 100² = 10 000 cm²', 580, 150, { size: 11.5, weight: '800', color: PALETTE.teal, mono: true });

        d.box(480, 186, 200, 48, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: t >= 0.5 ? 2 : 1.2, r: 8 });
        d.text('1 m³ = 10³ = 1 000 L', 580, 210, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(480, 246, 200, 54, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('1 m/s = 3.6 km/h', 580, 268, { size: 13, weight: '800', color: '#86e3d3', mono: true });
        d.text('90 km/h = 25 m/s', 580, 288, { size: 11.5, weight: '700', color: '#f3a683', mono: true });
      },
    };
  }

  // 28. LCM, GCD & Divisibility Rules (Animated Venn factor placement + 9/11 digit test)
  if (lessonId === 'lcm-and-divisibility-rules') {
    return {
      title: bg
        ? 'Диаграма на Вен за НОД и НОК (24 и 36) и признак за делимост на 9 и 11'
        : 'Prime-factor Venn diagram for GCD & LCM (24 & 36) and 9/11 digit tests',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Общите прости множители 2, 2, 3 влизат в сечението (НОД = 12), а всички заедно дават НОК = 72.'
            : 'Shared primes 2, 2, 3 move into the overlap (GCD = 12); all chips together give LCM = 72.',
        },
        {
          start: 0.54,
          label: bg
            ? 'Проверка: НОД · НОК = 12 · 72 = 864 = 24 · 36, а за 396: S = 18 (9∣396), A = 0 (11∣396).'
            : 'Check: GCD · LCM = 12 · 72 = 864 = 24 · 36; for 396: S = 18 (9∣396), A = 0 (11∣396).',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const pSlide = easeInOutCubic(clamp01(t / 0.45));
        const pVerify = easeInOutCubic(clamp01((t - 0.54) / 0.35));

        d.box(22, 22, 412, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Прости множители на 24 и 36' : 'Prime factors of 24 & 36', 228, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        // Two Venn circles
        ctx.save();
        ctx.beginPath();
        ctx.arc(176, 174, 86, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(224,109,56,0.12)';
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(280, 174, 86, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(45,122,110,0.12)';
        ctx.strokeStyle = PALETTE.teal;
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        d.text('24 = 2³·3', 132, 74, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('36 = 2²·3²', 324, 74, { size: 12, weight: '800', color: PALETTE.teal, mono: true });

        // Moving prime chips
        const chips = [
          { lbl: '2', sx: 88, sy: 174, ex: 132, ey: 174, fill: PALETTE.copperSoft, stroke: PALETTE.copper, ink: PALETTE.copperDark },
          { lbl: '2', sx: 126, sy: 136, ex: 228, ey: 136, fill: PALETTE.inkDark, stroke: PALETTE.inkDark, ink: '#ffffff' },
          { lbl: '2', sx: 126, sy: 174, ex: 228, ey: 174, fill: PALETTE.inkDark, stroke: PALETTE.inkDark, ink: '#ffffff' },
          { lbl: '3', sx: 330, sy: 212, ex: 228, ey: 212, fill: PALETTE.inkDark, stroke: PALETTE.inkDark, ink: '#ffffff' },
          { lbl: '3', sx: 368, sy: 174, ex: 324, ey: 174, fill: PALETTE.tealSoft, stroke: PALETTE.teal, ink: PALETTE.teal },
        ];
        chips.forEach((ch) => {
          const x = lerp(ch.sx, ch.ex, pSlide);
          const y = lerp(ch.sy, ch.ey, pSlide);
          d.dot(x, y, 16, ch.fill, ch.stroke, 1.8);
          d.text(ch.lbl, x, y + 1, { size: 13, weight: '800', color: ch.ink, mono: true });
        });

        d.text(bg ? 'НОД = 2·2·3 = 12' : 'GCD = 2·2·3 = 12', 228, 286, {
          size: 13,
          weight: '800',
          color: PALETTE.inkDark,
          mono: true,
        });

        // Right card: GCD*LCM and Divisibility 396
        d.box(450, 22, 248, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Теорема и признаци' : 'Theorem & Tests', 574, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(468, 68, 212, 68, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(bg ? 'НОД = 12   |   НОК = 72' : 'GCD = 12   |   LCM = 72', 574, 92, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text('12 × 72 = 864 = 24 × 36', 574, 118, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(468, 150, 212, 74, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.4, r: 8 });
        d.text(bg ? 'Признаци за 396:' : 'Tests for 396:', 574, 170, { size: 12, weight: '800', color: PALETTE.copperDark });
        d.text('S = 3+9+6 = 18  ⇒ 9∣396', 574, 192, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });
        d.text('A = 6−9+3 = 0   ⇒ 11∣396', 574, 212, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });

        ctx.save();
        ctx.globalAlpha = 0.35 + 0.65 * pVerify;
        d.box(468, 238, 212, 62, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('min + max = α + β', 574, 261, { size: 13, weight: '800', color: '#86e3d3', mono: true });
        d.text('396 = 4 × 9 × 11 ✓', 574, 285, { size: 12, weight: '700', color: '#f3a683', mono: true });
        ctx.restore();
      },
    };
  }

  // 29. Square Roots & Rationalization (Animated √72 = 6√2 extraction + conjugate cancellation)
  if (lessonId === 'square-roots-and-rationalization') {
    return {
      title: bg
        ? 'Изнасяне на квадратен множител (√72 = 6√2) и рационализиране със спрегнат израз'
        : 'Extracting a square factor (√72 = 6√2) and conjugate rationalization',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'В √72 отделяме най-големия квадрат 36 = 6² и го изнасяме пред корена: √72 = 6√2.'
            : 'Inside √72, separate the largest square 36 = 6² and extract it outside: √72 = 6√2.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Умножаването на (√5 − √2) по спрегнатия (√5 + √2) унищожава ±√10 и оставя 5 − 2 = 3.'
            : 'Multiplying (√5 − √2) by its conjugate (√5 + √2) cancels ±√10, leaving 5 − 2 = 3.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        d.box(22, 22, 676, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        if (t < 0.5) {
          const p = easeInOutCubic(clamp01(t / 0.42));
          d.text(bg ? 'Фаза 1: Изнасяне на квадратен множител от √72' : 'Phase 1: Extracting the square factor from √72', 360, 48, {
            size: 14,
            weight: '800',
            color: PALETTE.inkDark,
          });

          // Radical box splitting into 6^2 and 2
          const sqX = lerp(230, 128, p);
          const remX = lerp(370, 446, p);
          d.box(sqX, 86, 152, 118, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 2, r: 11 });
          d.text(p < 0.5 ? '√36' : '6', sqX + 76, 138, { size: 30, weight: '800', color: PALETTE.copperDark, mono: true });
          d.text('36 = 6²', sqX + 76, 178, { size: 12.5, weight: '700', color: PALETTE.muted, mono: true });

          d.text('·', (sqX + 152 + remX) / 2, 146, { size: 28, weight: '800', color: PALETTE.inkDark });

          d.box(remX, 86, 152, 118, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 2, r: 11 });
          d.text('√2', remX + 76, 138, { size: 30, weight: '800', color: PALETTE.teal, mono: true });
          d.text(bg ? 'остава под корен' : 'stays under root', remX + 76, 178, { size: 11.5, weight: '700', color: PALETTE.muted });

          d.box(140, 232, 440, 62, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 10 });
          d.text('√72 = √(36 · 2) = √36 · √2 = 6√2 ≈ 8.4853', 360, 264, {
            size: 14.5,
            weight: '800',
            color: '#86e3d3',
            mono: true,
          });
        } else {
          const p = easeInOutCubic(clamp01((t - 0.5) / 0.42));
          d.text(bg ? 'Фаза 2: Рационализиране на 6 / (√5 − √2) със спрегнат израз' : 'Phase 2: Rationalizing 6 / (√5 − √2) with its conjugate', 360, 48, {
            size: 14,
            weight: '800',
            color: PALETTE.inkDark,
          });

          // 4 expanded terms of (sqrt(5)-sqrt(2))(sqrt(5)+sqrt(2)) = 5 + sqrt(10) - sqrt(10) - 2
          const terms = [
            { txt: '(√5)² = 5', x: 116, col: PALETTE.teal, bg: PALETTE.tealSoft, vanish: false },
            { txt: '+ √10', x: 278, col: PALETTE.copperDark, bg: PALETTE.copperSoft, vanish: true },
            { txt: '− √10', x: 440, col: PALETTE.copperDark, bg: PALETTE.copperSoft, vanish: true },
            { txt: '− (√2)² = −2', x: 602, col: PALETTE.cobalt, bg: '#e6edf8', vanish: false },
          ];
          terms.forEach((tm) => {
            ctx.save();
            const alpha = tm.vanish ? 1 - p * 0.82 : 1;
            ctx.globalAlpha = alpha;
            d.box(tm.x - 68, 92, 136, 62, { fill: tm.bg, stroke: tm.col, lineWidth: 1.8, r: 9 });
            d.text(tm.txt, tm.x, 124, { size: 14, weight: '800', color: tm.col, mono: true });
            if (tm.vanish && p > 0.3) {
              d.line(tm.x - 52, 142, tm.x + 52, 104, { color: PALETTE.copper, width: 2.6 });
            }
            ctx.restore();
          });

          d.text(
            p > 0.5 ? (bg ? '+√10 и −√10 се унищожават → остава 5 − 2 = 3!' : '+√10 and −√10 cancel → leaving 5 − 2 = 3!') : '(√5 − √2)(√5 + √2)',
            360,
            188,
            { size: 13, weight: '800', color: PALETTE.copperDark }
          );

          d.box(122, 224, 476, 68, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 10 });
          d.text('6 / (√5 − √2) = 6(√5 + √2) / 3 = 2(√5 + √2)', 360, 258, {
            size: 14.5,
            weight: '800',
            color: '#86e3d3',
            mono: true,
          });
        }
      },
    };
  }

  // 28. Direct & Inverse Proportionality (Split-screen y=2x slope vs y=12/x constant area)
  if (lessonId === 'direct-and-inverse-proportionality') {
    return {
      title: bg
        ? 'Пряка (y/x = 2) срещу обратна пропорционалност (x·y = 12, закон на Бойл)'
        : 'Direct (y/x = 2) vs. inverse proportionality (x·y = 12, Boyle’s law)',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Ляво: при y = 2x удвояването на x удвоява y, а частното y/x остава точно 2.'
            : 'Left: on y = 2x doubling x doubles y, keeping the ratio y/x locked at 2.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Дясно: при y = 12/x правоъгълникът под хиперболата мени формата си, но лицето му е винаги 12.'
            : 'Right: on y = 12/x the rectangle reshapes continuously while its area stays locked at 12.',
        },
      ],
      draw(d, t) {
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const xVal = lerp(1.2, 6.0, wave);

        // Left panel: Direct y = 2x
        d.box(20, 22, 326, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Пряка: y = 2x' : 'Direct: y = 2x', 183, 46, { size: 13.5, weight: '800', color: PALETTE.copperDark });
        const lOx = 56;
        const lOy = 232;
        const lW = 260;
        const lH = 160;
        const lSx = (x) => lOx + (x / 6.8) * lW;
        const lSy = (y) => lOy - (y / 13.6) * lH;

        d.line(lOx, lOy, lOx + lW, lOy, { color: PALETTE.inkDark, width: 1.5 });
        d.line(lOx, lOy, lOx, lOy - lH, { color: PALETTE.inkDark, width: 1.5 });
        d.line(lOx, lOy, lSx(6.5), lSy(13), { color: PALETTE.copper, width: 2.8 });

        const yDirect = 2 * xVal;
        const lpx = lSx(xVal);
        const lpy = lSy(yDirect);
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(lOx, lOy);
        d.ctx.lineTo(lpx, lOy);
        d.ctx.lineTo(lpx, lpy);
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(224,109,56,0.16)';
        d.ctx.fill();
        d.ctx.restore();
        d.line(lpx, lOy, lpx, lpy, { color: PALETTE.copper, width: 1.8, dash: [4, 3] });
        d.dot(lpx, lpy, 6, PALETTE.copper, '#ffffff', 2);

        d.box(40, 250, 286, 52, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, r: 8 });
        d.text(`x = ${xVal.toFixed(1)},  y = ${yDirect.toFixed(1)}`, 183, 269, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`y / x = ${(yDirect / xVal).toFixed(2)} = const`, 183, 289, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        // Right panel: Inverse y = 12/x
        d.box(366, 22, 334, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Обратна: y = 12 / x (Бойл)' : 'Inverse: y = 12 / x (Boyle)', 533, 46, { size: 13.5, weight: '800', color: PALETTE.teal });
        const rOx = 404;
        const rOy = 232;
        const rW = 266;
        const rH = 160;
        const rSx = (x) => rOx + (x / 6.8) * rW;
        const rSy = (y) => rOy - (y / 12.5) * rH;

        d.line(rOx, rOy, rOx + rW, rOy, { color: PALETTE.inkDark, width: 1.5 });
        d.line(rOx, rOy, rOx, rOy - rH, { color: PALETTE.inkDark, width: 1.5 });

        const yInv = 12 / xVal;
        const rpx = rSx(xVal);
        const rpy = rSy(yInv);
        d.box(rOx, rpy, rpx - rOx, rOy - rpy, { fill: 'rgba(45,122,110,0.18)', stroke: PALETTE.teal, lineWidth: 1.8, r: 2 });
        d.text('S = 12', (rOx + rpx) / 2, (rpy + rOy) / 2, { size: 12, weight: '800', color: PALETTE.teal, mono: true });

        // Hyperbola curve
        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= 70; i++) {
          const vx = lerp(1.0, 6.6, i / 70);
          const vy = 12 / vx;
          const cx = rSx(vx);
          const cy = rSy(vy);
          if (i === 0) d.ctx.moveTo(cx, cy);
          else d.ctx.lineTo(cx, cy);
        }
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2.8;
        d.ctx.stroke();
        d.ctx.restore();
        d.dot(rpx, rpy, 6, PALETTE.teal, '#ffffff', 2);

        d.box(386, 250, 294, 52, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 8 });
        d.text(`x = ${xVal.toFixed(1)},  y = ${yInv.toFixed(2)}`, 533, 269, { size: 12.5, weight: '800', color: '#ffffff', mono: true });
        d.text(`x · y = ${(xVal * yInv).toFixed(2)} = const`, 533, 289, { size: 12, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // 29. Simple & Compound Interest (12-year race: linear S_n vs exponential C_n + bonus layer)
  if (lessonId === 'simple-and-compound-interest') {
    return {
      title: bg
        ? 'Надпревара за 12 години: проста лихва Sₙ срещу сложна Cₙ при 15% годишно'
        : '12-year capital race: simple Sₙ vs. compound Cₙ at 15% per year',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Първите 2 години разликата е малка, защото лихвата върху лихвата едва започва да се трупа.'
            : 'In the first 2 years the gap is tiny as interest-on-interest is just starting to build.',
        },
        {
          start: 0.48,
          label: bg
            ? 'След удвояването (≈ 72/15 ≈ 4.8 г.) сложната лихва се ускорява лавинообразно над простата.'
            : 'Past the Rule-of-72 doubling point (≈ 4.8 yrs), compound interest pulls rapidly ahead.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const maxYears = 12;
        const r = 0.15;
        const P = 1000;
        const curN = lerp(0.5, maxYears, easeInOutCubic(phaseProgress(t, 0.04, 0.90)));
        const curSimple = P * (1 + r * curN);
        const curComp = P * Math.pow(1 + r, curN);
        const bonus = curComp - curSimple;

        // Left: Live growth curves
        d.box(22, 22, 418, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Капитал P = 1000 при p = 15%' : 'Capital P = 1000 at p = 15%', 231, 44, { size: 13, weight: '800', color: PALETTE.inkDark });

        const ox = 56;
        const oy = 278;
        const pw = 362;
        const ph = 204;
        const yMax = 5600;
        const sx = (n) => ox + (n / maxYears) * pw;
        const sy = (v) => oy - (v / yMax) * ph;

        d.line(ox, oy, ox + pw, oy, { color: PALETTE.inkDark, width: 1.5 });
        d.line(ox, oy, ox, oy - ph, { color: PALETTE.inkDark, width: 1.5 });

        // Doubling line 2P = 2000
        d.line(ox, sy(2000), ox + pw, sy(2000), { color: PALETTE.cobalt, width: 1.2, dash: [4, 3] });
        d.text('2P', ox - 16, sy(2000) + 4, { size: 10.5, weight: '700', color: PALETTE.cobalt, mono: true });

        // Shaded bonus wedge up to curN
        const steps = 40;
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const yr = (curN * i) / steps;
          const px = sx(yr);
          const py = sy(P * Math.pow(1 + r, yr));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        for (let i = steps; i >= 0; i--) {
          const yr = (curN * i) / steps;
          ctx.lineTo(sx(yr), sy(P * (1 + r * yr)));
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(224,109,56,0.22)';
        ctx.fill();
        ctx.restore();

        // Simple line up to curN
        d.line(sx(0), sy(P), sx(curN), sy(curSimple), { color: PALETTE.teal, width: 2.6, dash: [6, 4] });

        // Compound curve up to curN
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const yr = (curN * i) / steps;
          const px = sx(yr);
          const py = sy(P * Math.pow(1 + r, yr));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 3.2;
        ctx.stroke();
        ctx.restore();

        d.dot(sx(curN), sy(curSimple), 5.5, PALETTE.teal, '#ffffff', 1.8);
        d.dot(sx(curN), sy(curComp), 6.2, PALETTE.copper, '#ffffff', 2);
        d.text(`n = ${curN.toFixed(1)}`, sx(curN), oy + 18, { size: 11.5, weight: '800', color: PALETTE.inkDark, mono: true });

        // Right telemetry card
        d.box(456, 22, 242, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? `Година n = ${curN.toFixed(1)}` : `Year n = ${curN.toFixed(1)}`, 577, 48, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(474, 68, 206, 58, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(bg ? 'Сложна Cₙ = P(1+r)ⁿ' : 'Compound Cₙ = P(1+r)ⁿ', 577, 88, { size: 11, weight: '700', color: PALETTE.copperDark });
        d.text(`${curComp.toFixed(0)}`, 577, 111, { size: 17, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(474, 138, 206, 58, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(bg ? 'Проста Sₙ = P(1+rn)' : 'Simple Sₙ = P(1+rn)', 577, 158, { size: 11, weight: '700', color: PALETTE.teal });
        d.text(`${curSimple.toFixed(0)}`, 577, 181, { size: 17, weight: '800', color: PALETTE.teal, mono: true });

        d.box(474, 210, 206, 88, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Лихва върху лихвата' : 'Interest-on-interest', 577, 232, { size: 11, weight: '700', color: '#cfd3df' });
        d.text(`+${bonus.toFixed(0)}`, 577, 258, { size: 18, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Правило 72: 72/15 ≈ 4.8 г.' : 'Rule of 72: 72/15 ≈ 4.8 yr', 577, 282, { size: 10.5, weight: '700', color: '#f3a683', mono: true });
      },
    };
  }

  // 30. Integer Operations & Sign Rules (Double reflection across 0: (-1)*(-1) = +1 + power sign trap)
  if (lessonId === 'integer-operations-and-sign-rules') {
    return {
      title: bg
        ? 'Двойно отражение през 0: защо (−3)·(−2) = +6 и разликата (−2)⁴ ≠ −2⁴'
        : 'Double reflection across 0: why (−3)·(−2) = +6 and (−2)⁴ ≠ −2⁴',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Умножението с (−1) завърта числото на 180° през нулата: от +3 отиваме в −3.'
            : 'Multiplying by (−1) rotates a number 180° across zero: +3 flips to −3.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Второ умножение с (−2) отразява още веднъж на 180° и мащабира: (−3)·(−2) = +6.'
            : 'Multiplying by (−2) flips 180° a second time and scales by 2: (−3)·(−2) = +6.',
        },
      ],
      draw(d, t) {
        const p1 = easeInOutCubic(phaseProgress(t, 0.04, 0.44));
        const p2 = easeInOutCubic(phaseProgress(t, 0.52, 0.92));

        d.box(22, 22, 430, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Числовата ос и правилото на знаците' : 'Number Line & Sign Rotation', 237, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const cx = 237;
        const cy = 196;
        const unit = 27;
        const toX = (v) => cx + v * unit;

        // Number line
        d.line(42, cy, 432, cy, { color: PALETTE.inkDark, width: 2.2 });
        for (let k = -6; k <= 6; k += 2) {
          const x = toX(k);
          d.line(x, cy - 6, x, cy + 6, { color: PALETTE.inkDark, width: 1.5 });
          d.text(String(k), x, cy + 20, { size: 11, weight: '700', color: PALETTE.muted, mono: true });
        }

        // First 180° arc: +3 -> -3
        const ang1 = p1 * Math.PI;
        const r1 = 3 * unit;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, r1, 0, -ang1, true);
        d.ctx.strokeStyle = PALETTE.cobalt;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();
        d.ctx.restore();

        const x1 = cx + r1 * Math.cos(ang1);
        const y1 = cy - r1 * Math.sin(ang1);
        if (t < 0.5) {
          d.dot(x1, y1, 7, PALETTE.cobalt, '#ffffff', 2);
          d.text('·(−1)', cx, cy - r1 - 12, { size: 12, weight: '800', color: PALETTE.cobalt, mono: true });
        } else {
          // Second 180° arc + scale: -3 -> +6
          const ang2 = Math.PI + p2 * Math.PI;
          const r2 = lerp(3 * unit, 6 * unit, p2);
          d.ctx.save();
          d.ctx.beginPath();
          for (let i = 0; i <= 40; i++) {
            const u = (i / 40) * p2;
            const a = Math.PI + u * Math.PI;
            const rr = lerp(3 * unit, 6 * unit, u);
            const px = cx + rr * Math.cos(a);
            const py = cy + rr * Math.sin(a) * 0.55;
            if (i === 0) d.ctx.moveTo(px, py);
            else d.ctx.lineTo(px, py);
          }
          d.ctx.strokeStyle = PALETTE.copper;
          d.ctx.lineWidth = 3;
          d.ctx.stroke();
          d.ctx.restore();

          const x2 = cx + r2 * Math.cos(ang2);
          const y2 = cy + r2 * Math.sin(ang2) * 0.55;
          d.dot(x2, y2, 7.5, PALETTE.copper, '#ffffff', 2);
          d.text('·(−2) → +6', cx + 44, cy + 72, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
        }

        d.dot(cx, cy, 4.5, PALETTE.inkDark);
        d.dot(toX(3), cy, 5, PALETTE.cobalt);
        d.dot(toX(-3), cy, 5, PALETTE.teal);
        if (p2 > 0.85) d.dot(toX(6), cy, 6, PALETTE.copper, '#ffffff', 1.8);

        // Right card
        d.box(468, 22, 230, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Правило и капан' : 'Rule & Sign Trap', 583, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(486, 68, 194, 60, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text('(−) · (−) = (+)', 583, 91, { size: 14, weight: '800', color: PALETTE.teal, mono: true });
        d.text('(−3) · (−2) = +6', 583, 114, { size: 12.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(486, 142, 194, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text('(−2)⁴ = +16', 583, 166, { size: 14, weight: '800', color: PALETTE.teal, mono: true });
        d.text('−2⁴ = −16', 583, 190, { size: 14, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(486, 218, 194, 80, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('a − (−b) = a + b', 583, 248, { size: 13.5, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? '2 × 180° = 360° (+)' : '2 × 180° = 360° (+)', 583, 276, { size: 11.5, weight: '700', color: '#f3a683', mono: true });
      },
    };
  }

  // 31. Fraction Operations & Word Problems (Animated LCD split 2/3 + 3/4 -> 8/12 + 9/12 = 17/12)
  if (lessonId === 'fraction-operations-and-word-problems') {
    return {
      title: bg
        ? 'Привеждане към общ знаменател 12: 2/3 + 3/4 = 8/12 + 9/12 = 17/12 = 1 5/12'
        : 'Common denominator 12: 2/3 + 3/4 = 8/12 + 9/12 = 17/12 = 1 5/12',
      durationMs: 9400,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Третите и четвъртите се нарязват на дванадесетини (НОК(3,4) = 12): 8/12 и 9/12.'
            : 'Thirds and fourths refine into twelfths (lcm(3,4) = 12): 8/12 and 9/12.',
        },
        {
          start: 0.52,
          label: bg
            ? 'Събираме 8 + 9 = 17 дванадесетини и отделяме едно цяло: 12/12 + 5/12 = 1 5/12.'
            : 'Adding 8 + 9 = 17 twelfths fills one whole plus 5/12: 17/12 = 1 5/12.',
        },
      ],
      draw(d, t) {
        const pSplit = easeInOutCubic(phaseProgress(t, 0.06, 0.44));
        const pMerge = easeInOutCubic(phaseProgress(t, 0.52, 0.90));

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Събиране на дроби с общ знаменател' : 'Adding Fractions via LCD = 12', 239, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const bx = 78;
        const bw = 312;
        const bh = 36;
        const cell = bw / 12;

        // Bar 1: 2/3 = 8/12
        const y1 = 76;
        d.text('2/3', 48, y1 + 19, { size: 13, weight: '800', color: PALETTE.cobalt, mono: true });
        d.box(bx, y1, bw, bh, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 6 });
        d.box(bx, y1, cell * 8, bh, { fill: 'rgba(37,99,235,0.28)', stroke: PALETTE.cobalt, lineWidth: 1.8, r: 6 });
        for (let k = 1; k < 3; k++) {
          d.line(bx + (bw * k) / 3, y1, bx + (bw * k) / 3, y1 + bh, { color: '#ffffff', width: 2.2 });
        }
        if (pSplit > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = pSplit;
          for (let k = 1; k < 12; k++) {
            if (k % 4 === 0) continue;
            d.line(bx + k * cell, y1 + 2, bx + k * cell, y1 + bh - 2, { color: PALETTE.cobalt, width: 1.1, dash: [3, 2] });
          }
          d.ctx.restore();
        }
        d.text(pSplit > 0.5 ? '= 8/12' : '', 420, y1 + 19, { size: 12, weight: '800', color: PALETTE.cobalt, mono: true });

        // Bar 2: 3/4 = 9/12
        const y2 = 136;
        d.text('3/4', 48, y2 + 19, { size: 13, weight: '800', color: PALETTE.teal, mono: true });
        d.box(bx, y2, bw, bh, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 6 });
        d.box(bx, y2, cell * 9, bh, { fill: 'rgba(15,118,110,0.28)', stroke: PALETTE.teal, lineWidth: 1.8, r: 6 });
        for (let k = 1; k < 4; k++) {
          d.line(bx + (bw * k) / 4, y2, bx + (bw * k) / 4, y2 + bh, { color: '#ffffff', width: 2.2 });
        }
        if (pSplit > 0.05) {
          d.ctx.save();
          d.ctx.globalAlpha = pSplit;
          for (let k = 1; k < 12; k++) {
            if (k % 3 === 0) continue;
            d.line(bx + k * cell, y2 + 2, bx + k * cell, y2 + bh - 2, { color: PALETTE.teal, width: 1.1, dash: [3, 2] });
          }
          d.ctx.restore();
        }
        d.text(pSplit > 0.5 ? '= 9/12' : '', 420, y2 + 19, { size: 12, weight: '800', color: PALETTE.teal, mono: true });

        // Combined bar: 1 whole (12/12) + 5/12
        const y3 = 204;
        const y4 = 252;
        const filled = Math.round(lerp(8, 17, pMerge));
        d.text('1', 48, y3 + 18, { size: 13, weight: '800', color: PALETTE.copperDark, mono: true });
        d.box(bx, y3, bw, 32, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 6 });
        const row1Fill = Math.min(12, filled);
        d.box(bx, y3, cell * Math.min(8, row1Fill), 32, { fill: 'rgba(37,99,235,0.34)', stroke: PALETTE.cobalt, lineWidth: 1.4, r: 5 });
        if (row1Fill > 8) {
          d.box(bx + cell * 8, y3, cell * (row1Fill - 8), 32, { fill: 'rgba(15,118,110,0.34)', stroke: PALETTE.teal, lineWidth: 1.4, r: 4 });
        }

        d.text('+5/12', 48, y4 + 18, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.box(bx, y4, bw, 32, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 6 });
        if (filled > 12) {
          d.box(bx, y4, cell * (filled - 12), 32, { fill: 'rgba(224,109,56,0.36)', stroke: PALETTE.copper, lineWidth: 1.8, r: 5 });
        }

        // Right summary card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Резултат & Деление' : 'Sum & Reciprocal', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text('8/12 + 9/12 = 17/12', 584, 91, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('= 1 5/12', 584, 114, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 144, 192, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text('3/4 : 9/8 = 3/4 · 8/9', 584, 168, { size: 11.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text('= 2/3', 584, 192, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Общ знаменател' : 'Common denom.', 584, 248, { size: 11.5, weight: '700', color: '#cfd3df' });
        d.text('LCM(3, 4) = 12', 584, 276, { size: 13.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 28. Decimal Operations & Place-Value Shifts — Sliding Decimal Grid
  // -------------------------------------------------------------------------
  if (lessonId === 'decimal-operations-and-place-value-shifts') {
    return {
      title: bg
        ? 'Позиционно изместване по разреди: 4.5 ÷ 0.15 = 450 ÷ 15 = 30'
        : 'Place-value shift across decimal columns: 4.5 ÷ 0.15 = 450 ÷ 15 = 30',
      durationMs: 9000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Умножаваме делимото и делителя по 100, за да преместим цифрите с два разреда наляво.'
            : 'Multiply both dividend and divisor by 100, shifting all digits two columns left.',
        },
        {
          start: 0.52,
          label: bg
            ? 'Делителят става цялото число 15, а частното остава непроменено: 450 ÷ 15 = 30.'
            : 'The divisor becomes the whole number 15 while the quotient stays invariant: 450 ÷ 15 = 30.',
        },
      ],
      draw(d, t) {
        const pShift = easeInOutCubic(phaseProgress(t, 0.14, 0.52));
        const pHold = phaseProgress(t, 0.52, 0.88);
        const shiftCols = lerp(0, 2, pShift);

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Позиционно изместване: 4.5 ÷ 0.15' : 'Place-Value Shift: 4.5 ÷ 0.15', 239, 48, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const cols = ['100', '10', '1', '0.1', '0.01'];
        const colW = 68;
        const startX = 68;
        const dotX = startX + 3 * colW;

        cols.forEach((lbl, idx) => {
          const x = startX + idx * colW;
          const isFrac = idx >= 3;
          d.box(x + 4, 66, colW - 8, 26, {
            fill: isFrac ? PALETTE.copperSoft : '#eef2ff',
            stroke: isFrac ? PALETTE.copper : PALETTE.cobalt,
            lineWidth: 1.2,
            r: 6,
          });
          d.text(lbl, x + colW / 2, 79, {
            size: 11.5,
            weight: '800',
            color: isFrac ? PALETTE.copperDark : PALETTE.cobalt,
            mono: true,
          });
          d.line(x, 96, x, 274, { color: PALETTE.grid, width: 1 });
        });
        d.line(startX + 5 * colW, 96, startX + 5 * colW, 274, { color: PALETTE.grid, width: 1 });
        // Fixed decimal point wall
        d.line(dotX, 62, dotX, 278, { color: PALETTE.copper, width: 2.6, dash: [5, 4] });
        d.dot(dotX, 282, 4.5, PALETTE.copper, '#ffffff', 1.5);
        d.text(bg ? 'запетая' : 'decimal', dotX, 300, { size: 10.5, weight: '700', color: PALETTE.copperDark });

        // Row 1: Dividend 4.5 -> 450 (digits '4' from col 2 -> 0, '5' from col 3 -> 1, trailing '0' at col 2)
        const r1Y = 128;
        d.text(bg ? 'Делимо' : 'Divid.', 44, r1Y + 20, { size: 10.5, weight: '700', color: PALETTE.cobalt });
        const drawDigit = (ch, colPos, y, fill, stroke, textCol) => {
          const cx = startX + colPos * colW + colW / 2;
          d.box(cx - 21, y, 42, 40, { fill, stroke, lineWidth: 1.8, r: 8 });
          d.text(ch, cx, y + 21, { size: 19, weight: '800', color: textCol, mono: true });
        };
        drawDigit('4', 2 - shiftCols, r1Y, '#e6edf8', PALETTE.cobalt, PALETTE.inkDark);
        drawDigit('5', 3 - shiftCols, r1Y, '#e6edf8', PALETTE.cobalt, PALETTE.inkDark);
        if (shiftCols > 1.35) {
          d.ctx.save();
          d.ctx.globalAlpha = clamp01((shiftCols - 1.35) / 0.55);
          drawDigit('0', 2, r1Y, '#e6edf8', PALETTE.cobalt, PALETTE.cobalt);
          d.ctx.restore();
        }

        // Row 2: Divisor 0.15 -> 15 (digits '1' from col 3 -> 1, '5' from col 4 -> 2)
        const r2Y = 204;
        d.text(bg ? 'Делител' : 'Divis.', 44, r2Y + 20, { size: 10.5, weight: '700', color: PALETTE.teal });
        drawDigit('1', 3 - shiftCols, r2Y, PALETTE.tealSoft, PALETTE.teal, PALETTE.inkDark);
        drawDigit('5', 4 - shiftCols, r2Y, PALETTE.tealSoft, PALETTE.teal, PALETTE.inkDark);

        // Right summary card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Правила за запетаята' : 'Decimal Shift Rules', 584, 48, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        d.box(488, 68, 192, 66, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(pShift < 0.5 ? '4.5 ÷ 0.15' : '450 ÷ 15 = 30', 584, 93, {
          size: 14,
          weight: '800',
          color: PALETTE.copperDark,
          mono: true,
        });
        d.text(bg ? '× 100 на двете числа' : '× 100 to both terms', 584, 117, {
          size: 11.5,
          weight: '700',
          color: PALETTE.inkDark,
        });

        d.box(488, 148, 192, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text('2.4 × 0.15 = 0.36', 584, 172, { size: 13, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? '1 + 2 = 3 знака след зап.' : '1 + 2 = 3 decimal places', 584, 195, {
          size: 11,
          weight: '700',
          color: PALETTE.inkDark,
        });

        d.box(488, 226, 192, 72, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Частното не се променя' : 'Quotient stays invariant', 584, 250, {
          size: 11,
          weight: '700',
          color: '#cfd3df',
        });
        d.text(pHold > 0 ? '4.5 / 0.15 = 30' : `× 10^${shiftCols.toFixed(1)}`, 584, 277, {
          size: 13.5,
          weight: '800',
          color: '#86e3d3',
          mono: true,
        });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 29. Integer & Fractional Exponents — Smooth Exponential Bridge
  // -------------------------------------------------------------------------
  if (lessonId === 'integer-and-fractional-exponents') {
    return {
      title: bg
        ? 'Мост между отрицателни и дробни степени по кривата y = 2ˣ'
        : 'Continuous bridge from negative to fractional exponents along y = 2ˣ',
      durationMs: 9000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При отрицателен показател 2^(−n) = 1/2ⁿ остава положително и се доближава до нулата.'
            : 'For negative exponents, 2^(−n) = 1/2ⁿ stays positive and approaches zero.',
        },
        {
          start: 0.5,
          label: bg
            ? 'При x = 0 получаваме 2⁰ = 1, а при дробни показатели като 1/2 кривата минава през √2.'
            : 'At x = 0 we get 2⁰ = 1, and at fractional exponents like 1/2 the curve passes through √2.',
        },
      ],
      draw(d, t) {
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const xVal = lerp(-2.0, 2.5, wave);
        const yVal = Math.pow(2, xVal);

        const plane = d.gridPlane({ x: 24, y: 22, w: 428, h: 296 }, [-2.4, 2.8], [-0.6, 6.2], {
          stepX: 1,
          stepY: 1,
          labelX: 'x',
          labelY: '2ˣ',
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 428, 296, 10);
        d.ctx.clip();

        // Asymptote y = 0 note
        d.plotFn(plane, (x) => Math.pow(2, x), { color: PALETTE.cobalt, width: 3 });

        // Key rational points along y = 2^x
        const landmarks = [
          { x: -2, lbl: '1/4' },
          { x: -1, lbl: '1/2' },
          { x: 0, lbl: '1' },
          { x: 0.5, lbl: '√2' },
          { x: 1, lbl: '2' },
          { x: 2, lbl: '4' },
        ];
        landmarks.forEach((pt) => {
          const px = plane.toX(pt.x);
          const py = plane.toY(Math.pow(2, pt.x));
          d.dot(px, py, 4.2, PALETTE.teal, '#ffffff', 1.5);
          d.text(pt.lbl, px, py - 13, { size: 10, weight: '700', color: PALETTE.inkDark, mono: true });
        });

        // Active tracer
        const ax = plane.toX(xVal);
        const ay = plane.toY(yVal);
        d.line(ax, plane.toY(0), ax, ay, { color: PALETTE.copper, width: 1.8, dash: [4, 3] });
        d.line(plane.toX(0), ay, ax, ay, { color: PALETTE.copper, width: 1.8, dash: [4, 3] });
        d.dot(ax, ay, 7, PALETTE.copper, '#ffffff', 2.2);
        d.ctx.restore();

        // Right summary card
        d.box(468, 22, 230, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Мост между степени и корени' : 'Power-to-Root Bridge', 583, 48, {
          size: 13,
          weight: '800',
          color: PALETTE.inkDark,
        });

        d.box(486, 68, 194, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`x = ${xVal.toFixed(2)}`, 583, 91, { size: 13.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`2^x = ${yVal.toFixed(2)} > 0`, 583, 115, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(486, 144, 194, 64, { fill: '#e6edf8', stroke: PALETTE.cobalt, lineWidth: 1.5, r: 8 });
        d.text('a^(-n) = 1 / a^n', 583, 168, { size: 12.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text('a^(m/n) = ⁿ√(aᵐ)', 583, 192, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });

        d.box(486, 222, 194, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        const regionLbl =
          xVal < -0.08
            ? bg
              ? 'Отрицателен → реципрочна'
              : 'Negative → reciprocal'
            : Math.abs(xVal) <= 0.08
              ? bg
                ? 'Нулев показател → 1'
                : 'Zero exponent → 1'
              : bg
                ? 'Положителен → растеж'
                : 'Positive → growth';
        d.text(regionLbl, 583, 249, { size: 11.5, weight: '700', color: '#f3a683' });
        d.text('8^(2/3) = (∛8)² = 4', 583, 276, { size: 12.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 28. Repeating Decimals & Rational Conversions — Remainder Cycle of 1/7
  // -------------------------------------------------------------------------
  if (lessonId === 'repeating-decimals-and-rational-conversions') {
    return {
      title: bg
        ? 'Цикълът на остатъците при 1/7 = 0.(142857): 1 → 3 → 2 → 6 → 4 → 5 → 1'
        : 'Remainder cycle of 1/7 = 0.(142857): 1 → 3 → 2 → 6 → 4 → 5 → 1',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Всеки ненулев остатък при деление на 7 е между 1 и 6 и поражда следващата цифра.'
            : 'Each nonzero remainder modulo 7 lies in 1..6 and generates the next decimal digit.',
        },
        {
          start: 0.55,
          label: bg
            ? 'След 6 стъпки остатъкът се връща на 1 и блокът 142857 се повтаря до безкрайност.'
            : 'After 6 steps the remainder returns to 1, locking the block 142857 forever.',
        },
      ],
      draw(d, t) {
        const rems = [1, 3, 2, 6, 4, 5];
        const digits = [1, 4, 2, 8, 5, 7];
        const stepFloat = (t * 6) % 6;
        const activeIdx = Math.floor(stepFloat);

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Орбита на остатъците при 1 ÷ 7' : 'Remainder Orbit of 1 ÷ 7', 239, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const cx = 239;
        const cy = 178;
        const R = 96;
        const nodes = rems.map((val, i) => {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
          return { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang), rem: val, dig: digits[i] };
        });

        // Cycle edges
        for (let i = 0; i < 6; i++) {
          const a = nodes[i];
          const b = nodes[(i + 1) % 6];
          const isCur = i === activeIdx;
          d.line(a.x, a.y, b.x, b.y, {
            color: isCur ? PALETTE.copper : '#cbd5e1',
            width: isCur ? 3.2 : 1.8,
          });
        }

        // Travelling spark
        const frac = stepFloat - activeIdx;
        const fromN = nodes[activeIdx];
        const toN = nodes[(activeIdx + 1) % 6];
        const sx = lerp(fromN.x, toN.x, easeInOutCubic(frac));
        const sy = lerp(fromN.y, toN.y, easeInOutCubic(frac));
        d.dot(sx, sy, 6.5, PALETTE.copper, '#ffffff', 2);

        // Remainder nodes
        nodes.forEach((n, i) => {
          const isCur = i === activeIdx;
          d.dot(n.x, n.y, isCur ? 20 : 17, isCur ? PALETTE.copper : PALETTE.inkDark, '#ffffff', 2);
          d.text(String(n.rem), n.x, n.y + 1, { size: 13.5, weight: '800', color: '#ffffff', mono: true });
        });

        // Center division readout
        const curRem = rems[activeIdx];
        const curDig = digits[activeIdx];
        const nextRem = (curRem * 10) % 7;
        d.text(`${curRem * 10} ÷ 7 = ${curDig}`, cx, cy - 8, { size: 13, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? `остатък ${nextRem}` : `rem ${nextRem}`, cx, cy + 14, { size: 11.5, weight: '700', color: PALETTE.copperDark });

        // Right summary panel
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Периодичен запис' : 'Repeating Decimal', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        const prefix = digits.slice(0, activeIdx + 1).join('');
        d.text(`0.${prefix}...`, 584, 92, { size: 14.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`1/7 = 0.(142857)`, 584, 115, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(488, 144, 192, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(bg ? 'Обратно към дроб:' : 'Back to fraction:', 584, 166, { size: 11.5, weight: '700', color: PALETTE.teal });
        d.text('142857 / 999999 = 1/7', 584, 190, { size: 11, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Най-много q − 1 = 6' : 'At most q − 1 = 6', 584, 248, { size: 11.5, weight: '700', color: '#cfd3df' });
        d.text(bg ? 'различни остатъка' : 'distinct remainders', 584, 274, { size: 12, weight: '800', color: '#86e3d3' });
      },
    };
  }

  return null;
}
