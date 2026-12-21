// Live Animated Visualizations for Combinatorics & Probability (all 10 lessons)
import {
  PALETTE,
  clamp01,
  lerp,
  easeInOutCubic,
  easeOutCubic,
  easeOutBack,
  phaseProgress,
} from '../visual-engine.js';

export function getCombinatoricsAnimation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Counting & Pigeonhole Principles
  if (lessonId === 'counting-and-pigeonhole-principles') {
    return {
      title: bg ? 'Принцип на Дирихле: 5 елемента в 4 класа неизбежно дават съвпадение' : 'Pigeonhole principle: 5 items into 4 classes force a collision',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Първите 4 елемента могат да заемат по един различен клас.' : 'The first 4 elements can each enter a distinct class.' },
        { start: 0.62, label: bg ? 'За 5-тия елемент няма празен клас: той неизбежно попада при вече зает!' : 'The 5th element has no empty class left: a collision is guaranteed!' },
      ],
      draw(d, t) {
        const classes = 4;
        const bw = 128, bh = 112, gap = 24;
        const sx = 360 - (classes * bw + (classes - 1) * gap) / 2;
        const by = 152;
        const p = phaseProgress(t, 0.04, 0.88);
        const collision = p > 0.78;

        for (let c = 0; c < classes; c++) {
          const x = sx + c * (bw + gap);
          const isHit = c === 1 && collision;
          d.box(x, by, bw, bh, {
            fill: isHit ? PALETTE.copperSoft : PALETTE.surface,
            stroke: isHit ? PALETTE.copper : PALETTE.gridStrong,
            lineWidth: isHit ? 2.4 : 1.4,
            r: 12,
          });
          d.text(`${bg ? 'Клас' : 'Class'} ${c + 1}`, x + bw / 2, by + bh + 18, { size: 12, color: isHit ? PALETTE.copperDark : PALETTE.muted });
        }

        const targets = [
          { c: 0, ox: 0, oy: 0 },
          { c: 1, ox: -22, oy: 0 },
          { c: 2, ox: 0, oy: 0 },
          { c: 3, ox: 0, oy: 0 },
          { c: 1, ox: 22, oy: 0 },
        ];

        targets.forEach((item, idx) => {
          const itemP = easeInOutCubic(clamp01(p * 5.2 - idx));
          const startX = 180 + idx * 90;
          const startY = 66;
          const endX = sx + item.c * (bw + gap) + bw / 2 + item.ox;
          const endY = by + bh / 2 + item.oy;
          const x = lerp(startX, endX, itemP);
          const y = lerp(startY, endY, itemP) - Math.sin(itemP * Math.PI) * 28;
          d.dot(x, y, 16, idx === 4 ? PALETTE.copper : PALETTE.inkDark, '#ffffff', 2);
          d.text(idx + 1, x, y + 0.5, { size: 13, color: '#ffffff', mono: true });
        });

        d.badge(collision ? 'N = 5 > k = 4  ⇒  ⌈5/4⌉ = 2 в един клас!' : 'N = 5,  k = 4', 360, 310, {
          bg: collision ? PALETTE.copper : PALETTE.inkDark,
          border: 'transparent',
          color: '#ffffff',
          mono: true,
          size: 13,
          h: 28,
        });
      },
    };
  }

  // 2. Permutations, Combinations & Pascal's Triangle
  if (lessonId === 'permutations-and-combinations') {
    return {
      title: bg ? 'Триъгълник на Паскал: всяко число е сбор от двете над него' : 'Pascal’s triangle: each entry sums the two directly above it',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Редовете растат надолу чрез правилото C(n, k) = C(n−1, k−1) + C(n−1, k).' : 'Rows grow downward via Pascal’s rule C(n, k) = C(n−1, k−1) + C(n−1, k).' },
        { start: 0.55, label: bg ? 'Всеки път от върха надолу избира наляво или надясно: сборът на ред n е 2ⁿ.' : 'Every path from the apex steps left or right: row n sums to 2ⁿ.' },
      ],
      draw(d, t) {
        const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]];
        const p = phaseProgress(t, 0.04, 0.92);
        const visibleRows = Math.min(rows.length, Math.floor(p * (rows.length + 0.6)) + 1);
        const activeRow = visibleRows - 1;
        const cx = 360, topY = 48, rowH = 44, colW = 62;

        const pos = (r, k) => ({ x: cx + (k - r / 2) * colW, y: topY + r * rowH });

        for (let r = 0; r < visibleRows; r++) {
          for (let k = 0; k <= r; k++) {
            const pt = pos(r, k);
            if (r > 0) {
              const isFocus = r === activeRow && k === Math.floor(r / 2);
              if (k > 0) {
                const pL = pos(r - 1, k - 1);
                d.line(pL.x, pL.y + 14, pt.x, pt.y - 14, { color: isFocus ? PALETTE.copper : PALETTE.gridStrong, width: isFocus ? 2.4 : 1.3 });
              }
              if (k < r) {
                const pR = pos(r - 1, k);
                d.line(pR.x, pR.y + 14, pt.x, pt.y - 14, { color: isFocus ? PALETTE.copper : PALETTE.gridStrong, width: isFocus ? 2.4 : 1.3 });
              }
            }
          }
        }

        for (let r = 0; r < visibleRows; r++) {
          for (let k = 0; k <= r; k++) {
            const pt = pos(r, k);
            const isFocus = r === activeRow && k === Math.floor(r / 2) && r >= 2;
            d.dot(pt.x, pt.y, 17, isFocus ? PALETTE.copper : r === activeRow ? PALETTE.teal : PALETTE.surface, isFocus || r === activeRow ? '#ffffff' : PALETTE.gridStrong, 1.8);
            d.text(rows[r][k], pt.x, pt.y + 0.5, { size: 12.5, weight: '700', color: isFocus || r === activeRow ? '#ffffff' : PALETTE.ink, mono: true });
          }
          d.text(`2^${r} = ${1 << r}`, 610, topY + r * rowH, { size: 11.5, color: r === activeRow ? PALETTE.copperDark : PALETTE.muted, mono: true });
        }

        if (activeRow >= 2) {
          const k = Math.floor(activeRow / 2);
          const a = rows[activeRow - 1][k - 1];
          const b = rows[activeRow - 1][k];
          d.badge(`C(${activeRow},${k}) = ${a} + ${b} = ${a + b}`, 360, 312, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13, h: 28 });
        }
      },
    };
  }

  // 3. Binomial Theorem (Branching Choices (a+b)^3 -> 1, 3, 3, 1)
  if (lessonId === 'binomial-theorem') {
    return {
      title: bg ? 'Нютонов бином: всички 8 пътя в (a + b)³ се групират в 1, 3, 3, 1' : 'Binomial theorem: all 8 paths of (a + b)³ group into 1, 3, 3, 1',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'От всеки множител (a + b) избираме или a (наляво), или b (надясно).' : 'From each factor (a + b) we pick either a (left) or b (right).' },
        { start: 0.55, label: bg ? 'Пътищата с еднакъв брой b-та се събират в коефициентите 1, 3, 3, 1.' : 'Paths with the same count of b’s combine into coefficients 1, 3, 3, 1.' },
      ],
      draw(d, t) {
        const p = phaseProgress(t, 0.04, 0.9);
        const terms = [
          { lbl: 'a³', count: 1, col: PALETTE.inkDark },
          { lbl: 'a²b', count: 3, col: PALETTE.teal },
          { lbl: 'ab²', count: 3, col: PALETTE.copper },
          { lbl: 'b³', count: 1, col: PALETTE.cobalt },
        ];

        // 8 paths sorted by number of b's: 000 ->0, 001/010/100 ->1, 011/101/110 ->2, 111 ->3
        const paths = [
          { bits: 'aaa', bucket: 0 },
          { bits: 'aab', bucket: 1 }, { bits: 'aba', bucket: 1 }, { bits: 'baa', bucket: 1 },
          { bits: 'abb', bucket: 2 }, { bits: 'bab', bucket: 2 }, { bits: 'bba', bucket: 2 },
          { bits: 'bbb', bucket: 3 },
        ];

        const baseY = 266;
        const bx = [138, 286, 434, 582];
        const bucketFill = [0, 0, 0, 0];

        paths.forEach((item, i) => {
          const ip = easeInOutCubic(clamp01(p * 8.5 - i * 0.8));
          const sx = 86 + i * 78;
          const sy = 64;
          const slot = bucketFill[item.bucket]++;
          const tx = bx[item.bucket];
          const ty = baseY - 26 - slot * 42;
          const x = lerp(sx, tx, ip);
          const y = lerp(sy, ty, ip);
          d.box(x - 32, y - 16, 64, 32, {
            fill: ip > 0.7 ? terms[item.bucket].col : PALETTE.surface,
            stroke: terms[item.bucket].col,
            lineWidth: 1.6,
            r: 7,
          });
          d.text(item.bits, x, y, { size: 12.5, weight: '700', color: ip > 0.7 ? '#ffffff' : PALETTE.ink, mono: true });
        });

        terms.forEach((tm, idx) => {
          d.line(bx[idx] - 46, baseY, bx[idx] + 46, baseY, { color: PALETTE.inkDark, width: 2 });
          d.text(`${tm.count}·${tm.lbl}`, bx[idx], baseY + 20, { size: 13.5, weight: '700', color: tm.col, mono: true });
        });

        d.badge('(a + b)³ = 1a³ + 3a²b + 3ab² + 1b³', 360, 314, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13, h: 26 });
      },
    };
  }

  // 4. Inclusion-Exclusion & Derangements
  if (lessonId === 'inclusion-exclusion-and-derangements') {
    return {
      title: bg ? 'Включване и изключване: +|A|+|B|+|C|  −  двойни  +  тройно сечение' : 'Inclusion-exclusion: +singles − pairs + triple intersection',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Стъпка 1 (+): събираме |A| + |B| + |C| — припокриванията са броени по 2 и 3 пъти.' : 'Step 1 (+): add |A| + |B| + |C| — overlaps are counted 2× and 3×.' },
        { start: 0.36, label: bg ? 'Стъпка 2 (−): изваждаме двойните сечения — центърът остава преброен 0 пъти!' : 'Step 2 (−): subtract pairwise overlaps — the center drops to 0×!' },
        { start: 0.70, label: bg ? 'Стъпка 3 (+): добавяме |A ∩ B ∩ C| и всяка област е преброена точно 1 път.' : 'Step 3 (+): add back |A ∩ B ∩ C| so every region is counted exactly 1×.' },
      ],
      draw(d, t) {
        const stage = t < 0.35 ? 1 : t < 0.69 ? 2 : 3;
        const cA = { x: 306, y: 146 };
        const cB = { x: 414, y: 146 };
        const cC = { x: 360, y: 222 };
        const R = 82;

        const circles = [
          { c: cA, col: 'rgba(13,118,110,0.16)', stroke: PALETTE.teal, lbl: 'A', lx: 248, ly: 112 },
          { c: cB, col: 'rgba(37,99,235,0.14)', stroke: PALETTE.cobalt, lbl: 'B', lx: 472, ly: 112 },
          { c: cC, col: 'rgba(224,109,56,0.15)', stroke: PALETTE.copper, lbl: 'C', lx: 360, ly: 280 },
        ];
        circles.forEach((ci) => {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.arc(ci.c.x, ci.c.y, R, 0, Math.PI * 2);
          d.ctx.fillStyle = ci.col;
          d.ctx.fill();
          d.ctx.strokeStyle = ci.stroke;
          d.ctx.lineWidth = 2.2;
          d.ctx.stroke();
          d.ctx.restore();
          d.text(ci.lbl, ci.lx, ci.ly, { size: 14, weight: '700', color: ci.stroke, mono: true });
        });

        // Multiplicity numbers in each region!
        const single = '1×';
        const pair = stage === 1 ? '2×' : '1×';
        const center = stage === 1 ? '3×' : stage === 2 ? '0×' : '1×';

        d.text(single, 272, 146, { size: 13, color: PALETTE.ink, mono: true });
        d.text(single, 448, 146, { size: 13, color: PALETTE.ink, mono: true });
        d.text(single, 360, 256, { size: 13, color: PALETTE.ink, mono: true });

        const pairCol = stage === 1 ? PALETTE.copperDark : PALETTE.teal;
        d.text(pair, 360, 126, { size: 14, weight: '700', color: pairCol, mono: true });
        d.text(pair, 316, 198, { size: 14, weight: '700', color: pairCol, mono: true });
        d.text(pair, 404, 198, { size: 14, weight: '700', color: pairCol, mono: true });

        d.dot(360, 174, 18, stage === 3 ? PALETTE.teal : PALETTE.copper, '#ffffff', 2);
        d.text(center, 360, 175, { size: 13.5, weight: '700', color: '#ffffff', mono: true });

        const eq = stage === 1 ? '+ |A| + |B| + |C|' : stage === 2 ? '+ |A|+|B|+|C| − |A∩B| − |B∩C| − |A∩C|' : '|A∪B∪C| = Σ|Aᵢ| − Σ|Aᵢ∩Aⱼ| + |A∩B∩C|  (всички = 1×)';
        d.badge(eq, 360, 36, { bg: stage === 3 ? PALETTE.teal : PALETTE.inkDark, border: 'transparent', color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 5. Recurrence Relations & Fibonacci Spiral
  if (lessonId === 'recurrence-relations-and-generating-functions') {
    return {
      title: bg ? 'Числа на Фибоначи: квадрати 1, 1, 2, 3, 5, 8 и златната спирала' : 'Fibonacci squares 1, 1, 2, 3, 5, 8 and the golden spiral',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Всеки нов квадрат има страна, равна на сбора от предишните два: Fₙ = Fₙ₋₁ + Fₙ₋₂.' : 'Each new square has side equal to the sum of the prior two: Fₙ = Fₙ₋₁ + Fₙ₋₂.' },
        { start: 0.55, label: bg ? 'Четвърт-дъгите във всеки квадрат се сливат в златната спирала с отношение φ ≈ 1.618.' : 'Quarter-arcs through each square join into the golden spiral of ratio φ ≈ 1.618.' },
      ],
      draw(d, t) {
        const u = 26;
        // Exact tiling coordinates in grid units (origin at 340, 186): total width 13 (5+8), height 8
        const ox = 192;
        const oy = 68;
        const squares = [
          { x: 3, y: 5, s: 1, lbl: '1', cx: 4, cy: 5, a0: Math.PI / 2, a1: Math.PI },
          { x: 4, y: 5, s: 1, lbl: '1', cx: 4, cy: 6, a0: 0, a1: Math.PI / 2 },
          { x: 3, y: 6, s: 2, lbl: '2', cx: 3, cy: 6, a0: 0, a1: Math.PI / 2 }, // wait let's do clean standard 13x8 layout!
        ];
        // Clean standard 13x8 Fibonacci rectangle:
        // Total W = 13, H = 8.
        // Sq 8: x=5..13, y=0..8 (arc center at (5,8) from -pi/2 to 0)
        // Sq 5: x=0..5, y=0..5 (arc center at (5,5) from pi to 1.5pi)
        // Sq 3: x=0..3, y=5..8 (arc center at (3,5) from pi/2 to pi)
        // Sq 2: x=3..5, y=6..8 (arc center at (3,6) from 0 to pi/2)
        // Sq 1b: x=4..5, y=5..6 (arc center at (4,6) from -pi/2 to 0)
        // Sq 1a: x=3..4, y=5..6 (arc center at (4,5) from pi to 1.5pi)
        const tiles = [
          { x: 3, y: 5, s: 1, cx: 4, cy: 5, a0: Math.PI, a1: 1.5 * Math.PI, col: PALETTE.tealSoft, st: PALETTE.teal },
          { x: 4, y: 5, s: 1, cx: 4, cy: 6, a0: -Math.PI / 2, a1: 0, col: PALETTE.copperSoft, st: PALETTE.copper },
          { x: 3, y: 6, s: 2, cx: 3, cy: 6, a0: 0, a1: Math.PI / 2, col: '#eef4ff', st: PALETTE.cobalt },
          { x: 0, y: 5, s: 3, cx: 3, cy: 5, a0: Math.PI / 2, a1: Math.PI, col: PALETTE.tealSoft, st: PALETTE.teal },
          { x: 0, y: 0, s: 5, cx: 5, cy: 5, a0: Math.PI, a1: 1.5 * Math.PI, col: PALETTE.copperSoft, st: PALETTE.copper },
          { x: 5, y: 0, s: 8, cx: 5, cy: 8, a0: -Math.PI / 2, a1: 0, col: PALETTE.surface, st: PALETTE.inkDark },
        ];

        const p = phaseProgress(t, 0.04, 0.9);
        const stepF = p * tiles.length;

        tiles.forEach((sq, idx) => {
          const local = easeOutCubic(clamp01(stepF - idx));
          if (local <= 0.01) return;
          const px = ox + sq.x * u;
          const py = oy + sq.y * u;
          const ps = sq.s * u;
          d.ctx.save();
          d.ctx.globalAlpha = local;
          d.box(px, py, ps, ps, { fill: sq.col, stroke: sq.st, lineWidth: 1.8, r: 2 });
          if (sq.s >= 2) d.text(sq.s, px + ps / 2, py + ps / 2, { size: 12 + sq.s, weight: '700', color: sq.st, mono: true });
          // Quarter-circle spiral arc
          d.ctx.beginPath();
          d.ctx.arc(ox + sq.cx * u, oy + sq.cy * u, ps, sq.a0, lerp(sq.a0, sq.a1, local), false);
          d.ctx.strokeStyle = PALETTE.copper;
          d.ctx.lineWidth = 3;
          d.ctx.stroke();
          d.ctx.restore();
        });

        const curIdx = Math.min(tiles.length - 1, Math.floor(stepF));
        const fibs = [1, 1, 2, 3, 5, 8];
        const ratio = curIdx >= 1 ? (fibs[curIdx] / fibs[curIdx - 1]).toFixed(3) : '1.000';
        d.badge(`F = [1, 1, 2, 3, 5, 8]   |   Fₙ / Fₙ₋₁ = ${ratio} → φ ≈ 1.618`, 360, 306, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 6. Classical Probability (6x6 Two-Dice Sample Space Sweep)
  if (lessonId === 'classical-probability') {
    return {
      title: bg ? 'Пространство от 36 равновероятни изхода при хвърляне на два зара' : 'Sample space of 36 equally likely two-dice outcomes',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Всяка от 36-те клетки (d₁, d₂) има вероятност точно 1/36.' : 'Each of the 36 cells (d₁, d₂) has exact probability 1/36.' },
        { start: 0.45, label: bg ? 'Диагоналите събират равните суми: сборът 7 има най-много клетки (6/36 = 1/6).' : 'Diagonals group equal sums: sum 7 owns the longest diagonal (6/36 = 1/6).' },
      ],
      draw(d, t) {
        const targetSum = 2 + Math.floor((t * 11) % 11);
        const gx = 90, gy = 48, cell = 38;
        let fav = 0;

        for (let r = 1; r <= 6; r++) {
          d.text(r, gx - 16, gy + (r - 0.5) * cell, { size: 12, color: PALETTE.muted, mono: true });
          d.text(r, gx + (r - 0.5) * cell, gy - 14, { size: 12, color: PALETTE.muted, mono: true });
          for (let c = 1; c <= 6; c++) {
            const sum = r + c;
            const hit = sum === targetSum;
            if (hit) fav++;
            d.box(gx + (c - 1) * cell + 2, gy + (r - 1) * cell + 2, cell - 4, cell - 4, {
              fill: hit ? PALETTE.copper : PALETTE.surface,
              stroke: hit ? PALETTE.copperDark : PALETTE.gridStrong,
              r: 6,
            });
            d.text(sum, gx + (c - 0.5) * cell, gy + (r - 0.5) * cell, { size: 12.5, weight: hit ? '700' : '500', color: hit ? '#ffffff' : PALETTE.ink, mono: true });
          }
        }

        // Right: live distribution bars for sums 2..12
        const bx = 376, by = 266;
        d.line(bx - 10, by, 678, by, { color: PALETTE.inkDark, width: 1.6 });
        for (let s = 2; s <= 12; s++) {
          const ways = 6 - Math.abs(7 - s);
          const h = ways * 28;
          const x = bx + (s - 2) * 27;
          const active = s === targetSum;
          d.box(x, by - h, 20, h, { fill: active ? PALETTE.copper : PALETTE.tealSoft, stroke: active ? PALETTE.copperDark : PALETTE.teal, r: 4 });
          d.text(s, x + 10, by + 16, { size: 11, weight: active ? '700' : '500', color: active ? PALETTE.copperDark : PALETTE.muted, mono: true });
        }

        d.badge(`P(S = ${targetSum}) = ${fav} / 36 = ${(fav / 36 * 100).toFixed(1)}%`, 526, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 30 });
      },
    };
  }

  // 7. Conditional Probability and Bayes (Area Zoom Update!)
  if (lessonId === 'conditional-probability-and-bayes') {
    return {
      title: bg ? 'Теорема на Бейс: новото доказателство E стеснява пространството' : 'Bayes’ theorem: evidence E restricts the probability square',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Целият квадрат е разделен на хипотеза H (20%) и ¬H (80%).' : 'The unit square splits into prior hypothesis H (20%) and ¬H (80%).' },
        { start: 0.36, label: bg ? 'Оцветяваме случаите, в които тестът е положителен (събитие E).' : 'Highlight the subregions where the test returns positive (event E).' },
        { start: 0.72, label: bg ? 'Ограничаваме се само до E: апостериорната вероятност P(H|E) скача от 20% на 64%.' : 'Zoom strictly into E: posterior probability P(H|E) jumps from 20% to 64%!' },
      ],
      draw(d, t) {
        const pEv = easeInOutCubic(phaseProgress(t, 0.25, 0.55));
        const pZoom = easeInOutCubic(phaseProgress(t, 0.62, 0.92));

        const sx = 96, sy = 56, W = 320, H = 200;
        const splitX = sx + W * 0.2; // P(H) = 0.20, P(~H) = 0.80
        // P(E|H) = 0.90 -> 0.18; P(E|~H) = 0.125 -> 0.10; total P(E) = 0.28; P(H|E) = 0.18/0.28 = 64.3%
        const h1 = H * 0.9;
        const h2 = H * 0.125;

        // Background non-E regions fade out during zoom
        d.ctx.save();
        d.ctx.globalAlpha = 1 - pZoom * 0.82;
        d.box(sx, sy, W * 0.2, H, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 4 });
        d.box(splitX, sy, W * 0.8, H, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 4 });
        d.ctx.restore();

        // Event E rectangles
        if (pEv > 0.02) {
          d.box(sx, sy + H - h1 * pEv, W * 0.2, h1 * pEv, { fill: PALETTE.teal, stroke: '#ffffff', lineWidth: 1.5, r: 4 });
          d.box(splitX, sy + H - h2 * pEv, W * 0.8, h2 * pEv, { fill: PALETTE.copper, stroke: '#ffffff', lineWidth: 1.5, r: 4 });
        }

        d.text('H (20%)', sx + W * 0.1, sy - 14, { size: 11.5, color: PALETTE.teal, mono: true });
        d.text('¬H (80%)', splitX + W * 0.4, sy - 14, { size: 11.5, color: PALETTE.muted, mono: true });

        // Right side: Posterior bar expanding dynamically
        d.box(456, 56, 224, 200, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Вероятност за H' : 'Probability of H', 568, 82, { size: 13, color: PALETTE.ink });
        const curProb = lerp(0.20, 0.643, pZoom);
        const barW = 180;
        d.box(478, 134, barW, 34, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, r: 7 });
        d.box(478, 134, barW * curProb, 34, { fill: PALETTE.teal, stroke: null, r: 7 });
        d.text(`${(curProb * 100).toFixed(1)}%`, 568, 198, { size: 22, weight: '700', color: PALETTE.teal, mono: true });
        d.text(pZoom > 0.6 ? 'P(H | E)' : 'P(H)', 568, 226, { size: 12.5, color: PALETTE.muted, mono: true });

        d.badge('P(H|E) = P(E|H)·P(H) / P(E) = 0.18 / 0.28 ≈ 64.3%', 360, 304, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 8. Random Variables & Binomial Distribution (Live Animated Galton Board!)
  if (lessonId === 'random-variables-and-binomial-distribution') {
    return {
      title: bg ? 'Дъска на Галтон: случайните отскачания изграждат биномното разпределение' : 'Galton board: random peg bounces build the binomial distribution',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Всяко топче отскача наляво или надясно при 6 реда пирончета (p = 0.5).' : 'Each ball bounces left or right across 6 rows of pegs (p = 0.5).' },
        { start: 0.55, label: bg ? 'Най-много пътища водят към средата: стълбовете следват C(6, k)/2⁶.' : 'Most paths converge toward the center: bins follow C(6, k)/2⁶.' },
      ],
      draw(d, t) {
        const rows = 6;
        const cx = 360, topY = 44, dx = 42, dy = 26;
        // Draw pegs
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c <= r; c++) {
            const x = cx + (c - r / 2) * dx;
            const y = topY + r * dy;
            d.dot(x, y, 3.5, PALETTE.inkDark, null, 0);
          }
        }

        // Deterministic pseudo-random paths for 24 balls cascading smoothly
        const bins = new Array(rows + 1).fill(0);
        const totalBalls = 28;
        const baseY = 304;
        const step = t * (totalBalls + 4);

        for (let i = 0; i < totalBalls; i++) {
          // Deterministic bits from hash of i so it converges accurately to binomial(6, 0.5)
          let rightCount = 0;
          const dirs = [];
          for (let r = 0; r < rows; r++) {
            const bit = ((i * 37 + r * 17 + (i >> 2) * 13) % 11) >= 5 ? 1 : 0;
            dirs.push(bit);
            rightCount += bit;
          }
          const age = step - i;
          if (age < 0) continue;
          if (age >= rows) {
            bins[rightCount]++;
          } else {
            const r = Math.floor(age);
            const f = age - r;
            let rightsSoFar = 0;
            for (let k = 0; k < r; k++) rightsSoFar += dirs[k];
            const x0 = cx + (rightsSoFar - r / 2) * dx;
            const x1 = cx + (rightsSoFar + dirs[r] - (r + 1) / 2) * dx;
            const bx = lerp(x0, x1, f);
            const by = topY + (r + f) * dy - Math.sin(f * Math.PI) * 7;
            d.dot(bx, by, 5.5, PALETTE.copper, '#ffffff', 1.5);
          }
        }

        // Draw accumulated binomial histogram bins
        const theo = [1, 6, 15, 20, 15, 6, 1];
        d.line(cx - 3.6 * dx, baseY, cx + 3.6 * dx, baseY, { color: PALETTE.inkDark, width: 1.6 });
        for (let k = 0; k <= rows; k++) {
          const x = cx + (k - rows / 2) * dx;
          const h = Math.min(82, bins[k] * 8.5);
          const th = (theo[k] / 20) * 76;
          d.box(x - 14, baseY - th, 28, th, { fill: 'transparent', stroke: PALETTE.tealBorder, lineWidth: 1.2, r: 4 });
          if (h > 0) d.box(x - 12, baseY - h, 24, h, { fill: PALETTE.teal, stroke: null, r: 4 });
          d.text(k, x, baseY + 14, { size: 11, color: PALETTE.muted, mono: true });
        }
        d.badge('X ~ Binomial(6, 0.5)', 596, 48, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12, h: 28 });
      },
    };
  }

  // 9. Normal Distribution & Central Limit Theorem (Box -> Triangle -> Bell Morph!)
  if (lessonId === 'normal-distribution-and-central-limit') {
    return {
      title: bg ? 'Централна гранична теорема: сумата от равномерни променливи става камбана' : 'Central Limit Theorem: summing uniform variables morphs into a bell curve',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'n = 1: една равномерна величина има напълно плосък правоъгълен профил.' : 'n = 1: a single uniform variable has a completely flat box density.' },
        { start: 0.35, label: bg ? 'n = 2: средното на две величини образува остър триъгълник.' : 'n = 2: the average of two uniforms forms a sharp triangle.' },
        { start: 0.68, label: bg ? 'При нарастване на n кривата се изглажда и съвпада с нормалната камбана на Гаус.' : 'As n increases, the density smooths right onto the Gaussian bell curve.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 30, w: 608, h: 278 }, [-3.4, 3.4], [0, 0.52], { stepX: 1, stepY: 0.1 });
        const gauss = (x) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
        const uniform = (x) => (Math.abs(x) <= Math.sqrt(3) ? 1 / (2 * Math.sqrt(3)) : 0);
        const tri = (x) => {
          const lim = Math.sqrt(6);
          return Math.abs(x) <= lim ? (1 - Math.abs(x) / lim) / lim : 0;
        };

        // Faint target Gaussian overlay
        d.plotFn(plane, gauss, { color: PALETTE.teal, width: 2, dash: [6, 4] });

        let curFn, nLabel;
        if (t < 0.33) {
          const p = easeInOutCubic(phaseProgress(t, 0.08, 0.32));
          curFn = (x) => lerp(uniform(x), tri(x), p);
          nLabel = p < 0.5 ? 'n = 1' : 'n = 2';
        } else if (t < 0.66) {
          const p = easeInOutCubic(phaseProgress(t, 0.35, 0.65));
          curFn = (x) => lerp(tri(x), gauss(x), p * 0.72);
          nLabel = p < 0.5 ? 'n = 3' : 'n = 6';
        } else {
          const p = easeInOutCubic(phaseProgress(t, 0.66, 0.92));
          curFn = (x) => lerp(lerp(tri(x), gauss(x), 0.72), gauss(x), p);
          nLabel = p > 0.6 ? 'n = 30  ≈  𝒩(0, 1)' : 'n = 12';
        }

        // Filled curve
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(plane.toX(-3.4), plane.toY(0));
        for (let i = 0; i <= 140; i++) {
          const x = -3.4 + (i / 140) * 6.8;
          d.ctx.lineTo(plane.toX(x), plane.toY(curFn(x)));
        }
        d.ctx.lineTo(plane.toX(3.4), plane.toY(0));
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(224, 109, 56, 0.18)';
        d.ctx.fill();
        d.ctx.restore();

        d.plotFn(plane, curFn, { color: PALETTE.copper, width: 3 });
        d.badge(nLabel, 534, 56, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 30 });
      },
    };
  }

  // 10. Law of Large Numbers & Statistics (Running Mean Convergence!)
  if (lessonId === 'law-of-large-numbers-and-statistics') {
    return {
      title: bg ? 'Закон за големите числа: емпиричната средна се успокоява около μ = 0.5' : 'Law of large numbers: running average settles toward μ = 0.5',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При малко опити (n < 20) средната стойност подскача силно нагоре и надолу.' : 'For small n (< 20), the sample mean swings wildly above and below 0.5.' },
        { start: 0.5, label: bg ? 'При стотици опити кривата влиза трайно в стесняващия се коридор на Чебишов.' : 'As n grows into the hundreds, the trajectory locks inside Chebyshev’s narrowing funnel.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 28, w: 608, h: 280 }, [0, 200], [0, 1], { stepX: 40, stepY: 0.25, labelX: 'n', labelY: 'x̄' });
        // True mean line y = 0.5
        d.line(58, plane.toY(0.5), 662, plane.toY(0.5), { color: PALETTE.teal, width: 2, dash: [6, 4] });
        // Chebyshev funnel 0.5 +- 1/(2*sqrt(n))
        d.plotFn(plane, (n) => (n >= 4 ? Math.min(1, 0.5 + 0.7 / Math.sqrt(n)) : NaN), { color: PALETTE.tealBorder, width: 1.5 });
        d.plotFn(plane, (n) => (n >= 4 ? Math.max(0, 0.5 - 0.7 / Math.sqrt(n)) : NaN), { color: PALETTE.tealBorder, width: 1.5 });

        // Deterministic pseudo-random coin flips
        const maxN = Math.max(2, Math.floor(phaseProgress(t, 0.02, 0.94) * 200));
        let heads = 0;
        let lastMean = 0.5;
        d.ctx.save();
        d.ctx.beginPath();
        for (let n = 1; n <= maxN; n++) {
          const flip = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
          const bit = (flip - Math.floor(flip)) >= 0.5 ? 1 : 0;
          heads += bit;
          lastMean = heads / n;
          const px = plane.toX(n);
          const py = plane.toY(lastMean);
          if (n === 1) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        }
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();
        d.ctx.restore();

        d.dot(plane.toX(maxN), plane.toY(lastMean), 6.5, PALETTE.copper, '#ffffff', 2);
        d.badge(`n = ${maxN}   |   x̄ₙ = ${lastMean.toFixed(3)}   →   μ = 0.500`, 472, 54, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 11. Catalan Numbers and Dyck Paths
  if (lessonId === 'catalan-numbers-and-dyck-paths') {
    return {
      title: bg ? 'Пътища на Дик и принцип на отражението на Андре' : 'Dyck lattice paths and André’s reflection principle',
      durationMs: 9500,
      phases: [
        { start: 0, label: bg ? 'Валиден път на Дик (зелен): никога не се изкачва над диагонала y = x.' : 'Valid Dyck path (teal): never climbs above the diagonal y = x.' },
        { start: 0.34, label: bg ? 'Невалиден път (меден): пресича забранената права y = x + 1 в точка P.' : 'Invalid path (copper): crosses the forbidden line y = x + 1 at point P.' },
        { start: 0.64, label: bg ? 'Отражение на Андре: опашката след P се отразява в уникален път до (n−1, n+1).' : 'André’s reflection: the tail after P flips into a unique path to (n−1, n+1).' },
      ],
      draw(d, t) {
        const ox = 72;
        const oy = 292;
        const cell = 60;
        const gx = (x) => ox + x * cell;
        const gy = (y) => oy - y * cell;

        // 3x4 grid
        d.box(38, 24, 304, 294, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, lineWidth: 1.2, r: 10 });
        for (let i = 0; i <= 3; i++) {
          d.line(gx(i), gy(0), gx(i), gy(4), { color: PALETTE.gridStrong, width: 1.1 });
        }
        for (let j = 0; j <= 4; j++) {
          d.line(gx(0), gy(j), gx(3), gy(j), { color: PALETTE.gridStrong, width: 1.1 });
        }
        // Diagonal y = x and forbidden y = x + 1
        d.line(gx(0), gy(0), gx(3), gy(3), { color: PALETTE.muted, width: 1.8, dash: [5, 4] });
        d.line(gx(0), gy(1), gx(3), gy(4), { color: PALETTE.copper, width: 2, dash: [4, 3] });
        d.text('y = x', gx(3) + 26, gy(3) + 4, { size: 11, weight: '700', color: PALETTE.muted, mono: true });
        d.text('y = x+1', gx(3) + 32, gy(4) + 6, { size: 11, weight: '700', color: PALETTE.copperDark, mono: true });

        const drawTrace = (pts, frac, color, width = 3.4, dash = null) => {
          const totalSegs = pts.length - 1;
          const pos = clamp01(frac) * totalSegs;
          const full = Math.floor(pos);
          const rem = pos - full;
          d.ctx.save();
          if (dash) d.ctx.setLineDash(dash);
          d.ctx.beginPath();
          d.ctx.moveTo(gx(pts[0].x), gy(pts[0].y));
          for (let i = 1; i <= full && i < pts.length; i++) {
            d.ctx.lineTo(gx(pts[i].x), gy(pts[i].y));
          }
          let tipX = gx(pts[Math.min(full, pts.length - 1)].x);
          let tipY = gy(pts[Math.min(full, pts.length - 1)].y);
          if (full < totalSegs && rem > 0) {
            tipX = lerp(gx(pts[full].x), gx(pts[full + 1].x), rem);
            tipY = lerp(gy(pts[full].y), gy(pts[full + 1].y), rem);
            d.ctx.lineTo(tipX, tipY);
          }
          d.ctx.strokeStyle = color;
          d.ctx.lineWidth = width;
          d.ctx.lineJoin = 'round';
          d.ctx.lineCap = 'round';
          d.ctx.stroke();
          d.ctx.restore();
          d.dot(tipX, tipY, 5.5, color, '#ffffff', 2);
        };

        const validPts = [
          { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 },
          { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 3 },
        ];
        const badPrefix = [
          { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 },
        ];
        const badTail = [
          { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 3, y: 3 },
        ];
        const refTail = [
          { x: 1, y: 2 }, { x: 1, y: 3 }, { x: 1, y: 4 }, { x: 2, y: 4 },
        ];

        if (t < 0.34) {
          const p = phaseProgress(t, 0.02, 0.30);
          drawTrace(validPts, p, PALETTE.teal, 3.8);
        } else if (t < 0.64) {
          const p = phaseProgress(t, 0.36, 0.60);
          const fullBad = [...badPrefix, ...badTail.slice(1)];
          drawTrace(fullBad, p, PALETTE.copper, 3.6);
          if (p >= 0.48) {
            d.dot(gx(1), gy(2), 7, PALETTE.copper, '#ffffff', 2.2);
            d.text('P(1,2)', gx(1) - 24, gy(2) - 10, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
          }
        } else {
          const p = easeInOutCubic(phaseProgress(t, 0.67, 0.94));
          // Prefix solid ink
          drawTrace(badPrefix, 1, PALETTE.inkDark, 3.4);
          // Original bad tail faded copper
          drawTrace(badTail, 1, 'rgba(224,109,56,0.38)', 2.4, [4, 3]);
          // Morphed reflected tail smoothly flipping across y = x + 1
          const morphed = badTail.map((pt, i) => ({
            x: lerp(pt.x, refTail[i].x, p),
            y: lerp(pt.y, refTail[i].y, p),
          }));
          drawTrace(morphed, 1, PALETTE.cobalt, 3.6);
          d.dot(gx(1), gy(2), 7, PALETTE.copper, '#ffffff', 2.2);
          d.text('P', gx(1) - 14, gy(2) - 8, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });
          if (p > 0.7) {
            d.text('(2, 4)', gx(2) + 26, gy(4) + 4, { size: 11, weight: '800', color: PALETTE.cobalt, mono: true });
          }
        }

        d.dot(gx(0), gy(0), 5, PALETTE.inkDark);
        d.dot(gx(3), gy(3), 5, PALETTE.inkDark);

        // Right summary cards
        d.box(384, 24, 306, 294, { fill: '#f7f8fa', stroke: PALETTE.gridStrong, lineWidth: 1.2, r: 10 });
        d.text(bg ? 'Числа на Каталан (n = 3)' : 'Catalan Numbers (n = 3)', 537, 52, { size: 13.5, weight: '800', color: PALETTE.inkDark });
        d.box(404, 72, 266, 56, { fill: '#ffffff', stroke: PALETTE.teal, lineWidth: 1.6, r: 8 });
        d.text(bg ? 'Валидни пътища на Дик' : 'Valid Dyck paths', 537, 92, { size: 11, weight: '700', color: PALETTE.teal });
        d.text('(()())  ↔  C₃ = 5', 537, 114, { size: 13.5, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(404, 144, 266, 56, { fill: '#ffffff', stroke: PALETTE.copper, lineWidth: 1.6, r: 8 });
        d.text(bg ? 'Невалидни (докосват y = x + 1)' : 'Invalid (hit y = x + 1)', 537, 164, { size: 11, weight: '700', color: PALETTE.copperDark });
        d.text('C(6, 2) = 15  ↔  (2, 4)', 537, 186, { size: 13.5, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(404, 218, 266, 80, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, lineWidth: 1.2, r: 9 });
        d.text('Cₙ = C(2n, n) − C(2n, n−1)', 537, 246, { size: 12.5, weight: '800', color: '#ffffff', mono: true });
        d.text('C₃ = 20 − 15 = 5', 537, 274, { size: 14, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // 12. Markov Chains and Stationary Distributions
  if (lessonId === 'markov-chains-and-stationary-distributions') {
    return {
      title: bg ? 'Верига на Марков: пренос на вероятностна маса към стационарното π' : 'Markov chain: probability flow converging to stationary π',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Започваме със 100% вероятност в състояние A: v₀ = (1, 0).' : 'Start with 100% probability mass in state A: v₀ = (1, 0).' },
        { start: 0.35, label: bg ? 'На всяка стъпка потоците p = 0.30 и q = 0.50 прехвърлят вероятност между A и B.' : 'Each step, transition flows p = 0.30 and q = 0.50 transfer mass between A and B.' },
        { start: 0.72, label: bg ? 'Веригата достига равновесие π = (0.625, 0.375), където π_A·p = π_B·q.' : 'The chain settles at equilibrium π = (0.625, 0.375), where π_A·p = π_B·q.' },
      ],
      draw(d, t) {
        const p = 0.3;
        const q = 0.5;
        const piA = q / (p + q); // 0.625
        const maxSteps = 10;
        const stepFloat = phaseProgress(t, 0.03, 0.92) * maxSteps;
        const stepIdx = Math.floor(stepFloat);

        // Compute exact trajectory up to maxSteps
        const hist = [1.0];
        for (let k = 0; k < maxSteps; k++) {
          const a = hist[k];
          hist.push(a * (1 - p) + (1 - a) * q);
        }
        const curA = lerp(hist[stepIdx], hist[Math.min(maxSteps, stepIdx + 1)], stepFloat - stepIdx);
        const curB = 1 - curA;

        // Left: 2-state Markov graph with pulsing probability mass circles
        d.box(24, 24, 306, 292, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, lineWidth: 1.2, r: 10 });
        d.text(bg ? 'Преходи между A и B' : 'Transitions between A and B', 177, 48, { size: 12.5, weight: '800', color: PALETTE.inkDark });

        // Curved arrows
        d.curveArrow(116, 146, 177, 94, 238, 146, { color: PALETTE.copper, width: 2.5, head: 8 });
        d.text('p = 0.30', 177, 102, { size: 11.5, weight: '700', color: PALETTE.copperDark, mono: true });
        d.curveArrow(238, 188, 177, 240, 116, 188, { color: PALETTE.teal, width: 2.5, head: 8 });
        d.text('q = 0.50', 177, 234, { size: 11.5, weight: '700', color: PALETTE.teal, mono: true });

        // Animated flow packets along arcs
        const flowT = (t * 4) % 1;
        const topX = (1 - flowT) * (1 - flowT) * 116 + 2 * (1 - flowT) * flowT * 177 + flowT * flowT * 238;
        const topY = (1 - flowT) * (1 - flowT) * 146 + 2 * (1 - flowT) * flowT * 94 + flowT * flowT * 146;
        d.dot(topX, topY, 5.5, PALETTE.copper, '#ffffff', 1.8);

        const botX = (1 - flowT) * (1 - flowT) * 238 + 2 * (1 - flowT) * flowT * 177 + flowT * flowT * 116;
        const botY = (1 - flowT) * (1 - flowT) * 188 + 2 * (1 - flowT) * flowT * 240 + flowT * flowT * 188;
        d.dot(botX, botY, 5.5, PALETTE.teal, '#ffffff', 1.8);

        // State circles scaled slightly by probability mass
        const rA = 26 + curA * 18;
        const rB = 26 + curB * 18;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(96, 167, rA, 0, Math.PI * 2);
        d.ctx.fillStyle = PALETTE.inkDark;
        d.ctx.fill();
        d.ctx.beginPath();
        d.ctx.arc(258, 167, rB, 0, Math.PI * 2);
        d.ctx.fillStyle = PALETTE.tealSoft;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();
        d.ctx.restore();

        d.text('A', 96, 158, { size: 15, weight: '800', color: '#ffffff', mono: true });
        d.text(`${(curA * 100).toFixed(1)}%`, 96, 177, { size: 11, weight: '700', color: '#86e3d3', mono: true });
        d.text('B', 258, 158, { size: 15, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`${(curB * 100).toFixed(1)}%`, 258, 177, { size: 11, weight: '700', color: PALETTE.teal, mono: true });

        d.badge(`t = ${stepIdx}   |   v = (${curA.toFixed(3)}, ${curB.toFixed(3)})`, 177, 290, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 11, h: 26 });

        // Right: Convergence trajectory plot
        const plane = d.gridPlane({ x: 348, y: 24, w: 348, h: 292 }, [0, 10], [0, 1], { stepX: 2, stepY: 0.25, labelX: 't', labelY: 'P' });
        d.line(plane.toX(0), plane.toY(piA), plane.toX(10), plane.toY(piA), { color: PALETTE.teal, width: 2, dash: [6, 4] });
        d.text('π_A = 0.625', plane.toX(8.1), plane.toY(piA) - 11, { size: 11, weight: '800', color: PALETTE.teal, mono: true });

        d.ctx.save();
        d.ctx.beginPath();
        for (let k = 0; k <= stepIdx; k++) {
          const px = plane.toX(k);
          const py = plane.toY(hist[k]);
          if (k === 0) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        }
        d.ctx.lineTo(plane.toX(stepFloat), plane.toY(curA));
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 3;
        d.ctx.stroke();
        d.ctx.restore();

        for (let k = 0; k <= stepIdx; k++) {
          d.dot(plane.toX(k), plane.toY(hist[k]), 4, PALETTE.copper, '#ffffff', 1.4);
        }
        d.dot(plane.toX(stepFloat), plane.toY(curA), 6.5, PALETTE.copper, '#ffffff', 2);
      },
    };
  }

  // 13. Poisson Distribution & Rare Events (Bin(n, λ/n) morphing into Pois(λ))
  if (lessonId === 'poisson-distribution-and-rare-events') {
    return {
      title: bg ? 'Сходимост на биномното Bin(n, λ/n) към поасоновото разпределение Pois(λ = 3)' : 'Binomial Bin(n, λ/n) converging to Poisson Pois(λ = 3)',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'При малко n биномните стълбове (медно) се различават осезаемо от Pois(3) (тюркоазено).' : 'At small n, Binomial bars (copper) visibly differ from the Poisson(3) target (teal).' },
        { start: 0.55, label: bg ? 'Докато n нараства при фиксирано np = 3, стълбовете прилепват точно към (λᵏ/k!)e⁻λ!' : 'As n grows with np = 3 fixed, the bars lock directly onto (λᵏ/k!)e⁻λ!' },
      ],
      draw(d, t) {
        const prog = easeInOutCubic(phaseProgress(t, 0.06, 0.88));
        const lambda = 3;
        const n = Math.round(lerp(6, 120, prog * prog));
        const p = lambda / n;
        const kMax = 10;

        // Compute Poisson & Binomial PMFs
        const pois = [];
        const bin = [];
        let pk = Math.exp(-lambda);
        let bk = Math.pow(1 - p, n);
        let maxDiff = 0;
        for (let k = 0; k <= kMax; k++) {
          if (k > 0) {
            pk = (pk * lambda) / k;
            bk = k > n ? 0 : bk * ((n - k + 1) / k) * (p / (1 - p));
          }
          pois.push(pk);
          bin.push(bk);
          maxDiff = Math.max(maxDiff, Math.abs(pk - bk));
        }

        d.box(24, 24, 672, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        const baseY = 264;
        const chartH = 180;
        const maxY = 0.28;
        const startX = 62;
        const stepX = 56;

        d.line(44, baseY, 674, baseY, { color: PALETTE.inkDark, width: 1.8 });

        // Draw Binomial bars (copper) + Poisson markers/envelope (teal)
        const poisPts = [];
        for (let k = 0; k <= kMax; k++) {
          const x = startX + k * stepX;
          const hBin = (bin[k] / maxY) * chartH;
          const hPois = (pois[k] / maxY) * chartH;
          d.ctx.save();
          d.ctx.fillStyle = 'rgba(224,109,56,0.34)';
          d.ctx.strokeStyle = PALETTE.copper;
          d.ctx.lineWidth = 1.6;
          d.ctx.fillRect(x - 16, baseY - hBin, 32, hBin);
          d.ctx.strokeRect(x - 16, baseY - hBin, 32, hBin);
          d.ctx.restore();

          poisPts.push([x, baseY - hPois]);
          d.text(String(k), x, baseY + 18, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });
        }

        // Smooth Poisson curve & teal dots
        d.ctx.save();
        d.ctx.beginPath();
        poisPts.forEach(([px, py], i) => (i === 0 ? d.ctx.moveTo(px, py) : d.ctx.lineTo(px, py)));
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2.8;
        d.ctx.stroke();
        d.ctx.restore();

        poisPts.forEach(([px, py]) => {
          d.dot(px, py, 5, PALETTE.teal, '#ffffff', 1.8);
        });

        // Top HUD badges
        d.badge(`n = ${n}   |   p = λ/n = ${p.toFixed(3)}`, 190, 54, {
          bg: PALETTE.copperSoft,
          border: PALETTE.copper,
          color: PALETTE.copperDark,
          mono: true,
          size: 12,
          h: 28,
        });
        d.badge(`max |Bin − Pois| = ${maxDiff.toFixed(4)}`, 518, 54, {
          bg: maxDiff < 0.01 ? PALETTE.inkDark : PALETTE.tealSoft,
          border: maxDiff < 0.01 ? PALETTE.inkDark : PALETTE.teal,
          color: maxDiff < 0.01 ? '#86e3d3' : PALETTE.teal,
          mono: true,
          size: 12,
          h: 28,
        });
        d.text(bg ? 'Брой редки събития k (λ = 3)' : 'Number of rare events k (λ = 3)', 360, 298, { size: 11.5, weight: '600', color: PALETTE.muted });
      },
    };
  }

  if (lessonId === 'ramsey-theory-and-pigeonhole-graphs') {
    return {
      title: bg
        ? 'Неизбежният едноцветен триъгълник в K₆: доказателство на R(3, 3) = 6'
        : 'Unavoidable monochromatic triangle in K₆: proving R(3, 3) = 6',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'От връх v излизат 5 ребра: по Дирихле поне 3 (към a, b, c) са оранжеви.'
            : 'Vertex v has 5 incident edges: by Pigeonhole at least 3 (to a, b, c) are orange.',
        },
        {
          start: 0.4,
          label: bg
            ? 'Триъгълникът abc неизбежно затваря оранжев △vab или синьозелен △abc.'
            : 'Triangle abc inevitably closes either an orange △vab or a teal △abc.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const cx = 196;
        const cy = 176;
        const R = 104;
        const labels = ['v', 'a', 'b', 'c', 'd', 'e'];
        const pts = labels.map((_, i) => {
          const ang = -Math.PI + (i * 2 * Math.PI) / 6;
          return { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
        });

        d.box(24, 24, 344, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text('K₆  (R(3, 3) = 6)', 196, 46, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        // Draw faint background edges of K6
        for (let i = 0; i < 6; i++) {
          for (let j = i + 1; j < 6; j++) {
            d.line(pts[i].x, pts[i].y, pts[j].x, pts[j].y, { color: '#e6e9f0', width: 1.2 });
          }
        }

        // Spokes from v (0): 3 orange to a(1), b(2), c(3); 2 teal to d(4), e(5)
        const spokeProg = easeInOutCubic(clamp01(t / 0.35));
        const spokes = [
          { to: 1, col: PALETTE.copper },
          { to: 2, col: PALETTE.copper },
          { to: 3, col: PALETTE.copper },
          { to: 4, col: PALETTE.teal },
          { to: 5, col: PALETTE.teal },
        ];
        spokes.forEach((s) => {
          const ex = lerp(pts[0].x, pts[s.to].x, spokeProg);
          const ey = lerp(pts[0].y, pts[s.to].y, spokeProg);
          d.line(pts[0].x, pts[0].y, ex, ey, { color: s.col, width: 3 });
        });

        // Phase 2 (t in [0.35, 0.68]): Case 1 -> edge ab is orange => orange △vab!
        // Phase 3 (t in [0.68, 1.0]): Case 2 -> ab, bc, ca all teal => teal △abc!
        const isCase1 = t >= 0.35 && t < 0.68;
        const isCase2 = t >= 0.68;

        if (isCase1) {
          ctx.save();
          ctx.fillStyle = 'rgba(224, 109, 56, 0.22)';
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          ctx.lineTo(pts[1].x, pts[1].y);
          ctx.lineTo(pts[2].x, pts[2].y);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          d.line(pts[1].x, pts[1].y, pts[2].x, pts[2].y, { color: PALETTE.copper, width: 3.6 });
          d.line(pts[2].x, pts[2].y, pts[3].x, pts[3].y, { color: PALETTE.teal, width: 2.2, dash: [5, 3] });
          d.line(pts[1].x, pts[1].y, pts[3].x, pts[3].y, { color: PALETTE.teal, width: 2.2, dash: [5, 3] });
        } else if (isCase2) {
          ctx.save();
          ctx.fillStyle = 'rgba(45, 122, 110, 0.22)';
          ctx.beginPath();
          ctx.moveTo(pts[1].x, pts[1].y);
          ctx.lineTo(pts[2].x, pts[2].y);
          ctx.lineTo(pts[3].x, pts[3].y);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          d.line(pts[1].x, pts[1].y, pts[2].x, pts[2].y, { color: PALETTE.teal, width: 3.6 });
          d.line(pts[2].x, pts[2].y, pts[3].x, pts[3].y, { color: PALETTE.teal, width: 3.6 });
          d.line(pts[1].x, pts[1].y, pts[3].x, pts[3].y, { color: PALETTE.teal, width: 3.6 });
        }

        // Vertices
        pts.forEach((p, idx) => {
          const fill = idx === 0 ? PALETTE.inkDark : (idx <= 3 ? PALETTE.copper : PALETTE.teal);
          d.dot(p.x, p.y, 14, fill, '#ffffff', 2);
          d.text(labels[idx], p.x, p.y, { size: 12, weight: '800', color: '#ffffff', mono: true });
        });

        // Right panel: status cards
        d.box(388, 24, 308, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Стъпки на доказателството' : 'Proof breakdown', 542, 52, { size: 13, weight: '800', color: PALETTE.inkDark });

        d.box(408, 72, 268, 52, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.4, r: 8 });
        d.text(bg ? 'От v: ⌈5 / 2⌉ = 3 оранжеви лъча' : 'From v: ⌈5 / 2⌉ = 3 orange edges', 542, 98, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(408, 138, 268, 56, {
          fill: isCase1 ? PALETTE.copperSoft : '#f5f6fa',
          stroke: isCase1 ? PALETTE.copper : PALETTE.gridStrong,
          lineWidth: isCase1 ? 2 : 1.2,
          r: 8,
        });
        d.text(bg ? 'Случай 1: ab оранжево ⇒ △vab!' : 'Case 1: ab orange ⇒ △vab!', 542, 166, {
          size: 12,
          weight: '800',
          color: isCase1 ? PALETTE.copperDark : PALETTE.muted,
          mono: true,
        });

        d.box(408, 206, 268, 56, {
          fill: isCase2 ? PALETTE.tealSoft : '#f5f6fa',
          stroke: isCase2 ? PALETTE.teal : PALETTE.gridStrong,
          lineWidth: isCase2 ? 2 : 1.2,
          r: 8,
        });
        d.text(bg ? 'Случай 2: ab,bc,ca сини ⇒ △abc!' : 'Case 2: ab,bc,ca teal ⇒ △abc!', 542, 234, {
          size: 12,
          weight: '800',
          color: isCase2 ? PALETTE.teal : PALETTE.muted,
          mono: true,
        });

        d.box(408, 272, 268, 32, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 7 });
        d.text(bg ? 'Едноцветен триъгълник е НЕИЗБЕЖЕН' : 'Monochromatic triangle INEVITABLE', 542, 288, { size: 11, weight: '700', color: '#86e3d3' });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 11. Descriptive Statistics, Charts & Averages — Mean vs Median Outlier Pull
  // -------------------------------------------------------------------------
  if (lessonId === 'descriptive-statistics-charts-and-averages') {
    return {
      title: bg
        ? 'Средно аритметично x̄ срещу устойчива медиана Me при изхвърчаща стойност'
        : 'Arithmetic mean x̄ versus robust median Me under an outlier',
      durationMs: 9000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При близки данни (4, 5, 5, 6, 7) средното x̄ и медианата Me = 5 почти съвпадат.'
            : 'For balanced data (4, 5, 5, 6, 7), the mean x̄ and median Me = 5 nearly coincide.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Когато x₅ нарасне до 30, средното x̄ скача до 10, докато медианата остава Me = 5.'
            : 'When x₅ grows to 30, the mean x̄ jumps to 10 while the median remains Me = 5.',
        },
      ],
      draw(d, t) {
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const x5 = lerp(7, 30, wave);
        const vals = [4, 5, 5, 6, x5];
        const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
        const median = 5;
        const range = x5 - 4;

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Влияние на изхвърчаща стойност върху x̄ и Me' : 'Outlier Effect on Mean x̄ vs Median Me', 239, 46, {
          size: 13,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const baseY = 278;
        const maxH = 192;
        const maxV = 32;
        const yOf = (v) => baseY - (v / maxV) * maxH;

        // Horizontal grid lines
        [5, 10, 15, 20, 25, 30].forEach((gv) => {
          const gy = yOf(gv);
          d.line(62, gy, 434, gy, { color: PALETTE.grid, width: 1 });
          d.text(String(gv), 46, gy + 1, { size: 10, weight: '700', color: PALETTE.muted, mono: true });
        });
        d.line(62, baseY, 434, baseY, { color: PALETTE.inkDark, width: 1.8 });

        // Bars
        vals.forEach((v, idx) => {
          const bx = 82 + idx * 68;
          const bh = (v / maxV) * maxH;
          const by = baseY - bh;
          const isOut = idx === 4 && x5 > 12;
          d.box(bx, by, 44, bh, {
            fill: isOut ? 'rgba(224,109,56,0.78)' : 'rgba(37,99,235,0.68)',
            stroke: isOut ? PALETTE.copperDark : PALETTE.cobalt,
            lineWidth: 1.5,
            r: 5,
          });
          d.text(v.toFixed(idx === 4 ? 1 : 0), bx + 22, by - 10, {
            size: 11.5,
            weight: '800',
            color: isOut ? PALETTE.copperDark : PALETTE.inkDark,
            mono: true,
          });
          d.text(`x${idx + 1}`, bx + 22, baseY + 16, { size: 11, weight: '700', color: PALETTE.muted, mono: true });
        });

        // Median line (solid teal) & Mean line (dashed copper)
        const medY = yOf(median);
        const meanY = yOf(mean);
        d.line(62, medY, 434, medY, { color: PALETTE.teal, width: 2.6 });
        d.line(62, meanY, 434, meanY, { color: PALETTE.copper, width: 2.6, dash: [7, 5] });

        d.text(`Me = 5`, 400, medY - 10, { size: 11, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`x̄ = ${mean.toFixed(1)}`, 396, meanY - 10, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });

        // Right summary panel
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Мерки на центъра' : 'Measures of Center', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`x̄ = ${mean.toFixed(2)}`, 584, 92, { size: 15, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(bg ? 'Чувствително към x₅' : 'Pulled by x₅', 584, 115, { size: 11.5, weight: '700', color: PALETTE.inkDark });

        d.box(488, 144, 192, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(`Me = ${median.toFixed(1)}   Mo = 5`, 584, 168, { size: 13, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? 'Устойчива медиана' : 'Robust median', 584, 192, { size: 11.5, weight: '700', color: PALETTE.inkDark });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(`R = max − min = ${range.toFixed(1)}`, 584, 248, { size: 12.5, weight: '800', color: '#f3a683', mono: true });
        d.text('Σ(xᵢ − x̄) = 0', 584, 276, { size: 13.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 12. Probability Trees & Independent Events — Urn With vs Without Replacement
  // -------------------------------------------------------------------------
  if (lessonId === 'probability-trees-and-independent-events') {
    return {
      title: bg
        ? 'Вероятностно дърво: 4 червени и 6 сини топки — без връщане срещу с връщане'
        : 'Probability tree: 4 red and 6 blue balls — without vs with replacement',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Без връщане вторият клон зависи от първия (знаменателят пада от 10 на 9).'
            : 'Without replacement, stage 2 depends on stage 1 (denominator drops from 10 to 9).',
        },
        {
          start: 0.5,
          label: bg
            ? 'С връщане опитите са независими: вероятностите 4/10 и 6/10 остават непроменени.'
            : 'With replacement, draws are independent: weights 4/10 and 6/10 stay unchanged.',
        },
      ],
      draw(d, t) {
        const withRepl = t >= 0.5;
        const localT = withRepl ? (t - 0.5) * 2 : t * 2;
        const pulse = clamp01(localT * 1.4);

        const d2 = withRepl ? 10 : 9;
        const rAfterR = withRepl ? 4 : 3;
        const bAfterB = withRepl ? 6 : 5;
        const pRR = (4 / 10) * (rAfterR / d2);
        const pRB = (4 / 10) * (6 / d2);
        const pBR = (6 / 10) * (4 / d2);
        const pBB = (6 / 10) * (bAfterB / d2);
        const pDiff = pRB + pBR;

        const R = bg ? 'Ч' : 'R';
        const B = bg ? 'С' : 'B';

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(
          withRepl
            ? bg
              ? 'С връщане (независими събития)'
              : 'With Replacement (Independent)'
            : bg
              ? 'Без връщане (зависими събития)'
              : 'Without Replacement (Dependent)',
          239,
          46,
          { size: 13.5, weight: '800', color: withRepl ? PALETTE.teal : PALETTE.copperDark }
        );

        const root = { x: 60, y: 178 };
        const mR = { x: 186, y: 114 };
        const mB = { x: 186, y: 242 };
        const leaves = [
          { x: 334, y: 80, lbl: `${R}${R}`, p: pRR, w: `${rAfterR}/${d2}`, col: PALETTE.copper, from: mR },
          { x: 334, y: 146, lbl: `${R}${B}`, p: pRB, w: `6/${d2}`, col: PALETTE.teal, from: mR },
          { x: 334, y: 210, lbl: `${B}${R}`, p: pBR, w: `4/${d2}`, col: PALETTE.teal, from: mB },
          { x: 334, y: 276, lbl: `${B}${B}`, p: pBB, w: `${bAfterB}/${d2}`, col: PALETTE.cobalt, from: mB },
        ];

        // Stage 1 branches
        d.line(root.x, root.y, mR.x, mR.y, { color: PALETTE.copper, width: 3 });
        d.line(root.x, root.y, mB.x, mB.y, { color: PALETTE.cobalt, width: 3 });
        d.text('4/10', 112, 130, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('6/10', 112, 228, { size: 11.5, weight: '800', color: PALETTE.cobalt, mono: true });

        // Stage 2 branches
        leaves.forEach((lf) => {
          const ex = lerp(lf.from.x, lf.x, pulse);
          const ey = lerp(lf.from.y, lf.y, pulse);
          d.line(lf.from.x, lf.from.y, ex, ey, { color: lf.col, width: 2.5 });
          d.text(lf.w, (lf.from.x + lf.x) / 2, (lf.from.y + lf.y) / 2 - 10, { size: 11, weight: '700', color: lf.col, mono: true });
          if (pulse > 0.8) {
            d.dot(lf.x, lf.y, 5, lf.col, '#ffffff', 1.6);
            d.text(`${lf.lbl}: ${(lf.p * 100).toFixed(1)}%`, lf.x + 56, lf.y + 1, { size: 11.5, weight: '800', color: lf.col });
          }
        });

        d.dot(root.x, root.y, 6, PALETTE.inkDark, '#ffffff', 1.8);
        d.dot(mR.x, mR.y, 13, PALETTE.copper, '#ffffff', 2);
        d.text(R, mR.x, mR.y + 1, { size: 11.5, weight: '800', color: '#ffffff' });
        d.dot(mB.x, mB.y, 13, PALETTE.cobalt, '#ffffff', 2);
        d.text(B, mB.x, mB.y + 1, { size: 11.5, weight: '800', color: '#ffffff' });

        // Right card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Правила на дървото' : 'Tree Rules', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(bg ? 'Различни цветове' : 'Different colors', 584, 90, { size: 11.5, weight: '700', color: PALETTE.teal });
        d.text(`${(pDiff * 100).toFixed(1)}%`, 584, 115, { size: 16, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 144, 192, 64, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(bg ? `Поне 1 ${R} = 1 − P(${B}${B})` : `At least 1 ${R} = 1 − P(${B}${B})`, 584, 166, { size: 11, weight: '700', color: PALETTE.copperDark });
        d.text(`${((1 - pBB) * 100).toFixed(1)}%`, 584, 192, { size: 16, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'По клон: умножавай (×)' : 'Along path: multiply (×)', 584, 248, { size: 11, weight: '700', color: '#f3a683' });
        d.text(bg ? 'Между клони: събирай (+)' : 'Across paths: add (+)', 584, 274, { size: 11, weight: '700', color: '#86e3d3' });
      },
    };
  }

  return null;
}
