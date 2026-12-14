// Live Animated Visualizations for Abstract Algebra (all 9 lessons: Groups & Symmetry, Rings & Fields)
import {
  PALETTE,
  clamp01,
  lerp,
  easeInOutCubic,
  easeOutCubic,
  phaseProgress,
} from '../visual-engine.js';

export function getAbstractAlgebraAnimation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Groups and Symmetry (Dihedral Group D4: Non-Commutativity s∘r ≠ r∘s on a Square)
  if (lessonId === 'groups-and-symmetry') {
    return {
      title: bg ? 'Група на симетриите D₄: завъртане r и отражение s не комутират (s∘r ≠ r∘s)' : 'Symmetry Group D₄: rotation r and reflection s do not commute (s∘r ≠ r∘s)',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Ляво: първо въртим квадрата на 90° (r), после отразяваме хоризонтално (s).' : 'Left: first rotate the square by 90° (r), then reflect horizontally (s).' },
        { start: 0.5, label: bg ? 'Дясно: обратният ред r∘s поставя върховете различно → групата D₄ е некомутативна!' : 'Right: the reverse order r∘s places corners differently → D₄ is non-abelian!' },
      ],
      draw(d, t) {
        const p1 = easeInOutCubic(phaseProgress(t, 0.08, 0.44));
        const p2 = easeInOutCubic(phaseProgress(t, 0.52, 0.88));
        const cornerCols = [PALETTE.copper, PALETTE.teal, PALETTE.cobalt, PALETTE.amber];

        const drawSquare = (cx, cy, size, rotAngle, flipScaleX, label) => {
          const half = size / 2;
          const pts = [
            [-half, -half],
            [half, -half],
            [half, half],
            [-half, half],
          ].map(([x, y]) => {
            const rx = x * Math.cos(rotAngle) - y * Math.sin(rotAngle);
            const ry = x * Math.sin(rotAngle) + y * Math.cos(rotAngle);
            return [cx + rx * flipScaleX, cy + ry];
          });

          // Axis of reflection
          d.line(cx, cy - half - 22, cx, cy + half + 22, { color: PALETTE.gridStrong, width: 1.5, dash: [5, 4] });

          d.ctx.save();
          d.ctx.beginPath();
          pts.forEach(([px, py], i) => (i === 0 ? d.ctx.moveTo(px, py) : d.ctx.lineTo(px, py)));
          d.ctx.closePath();
          d.ctx.fillStyle = '#fbfcfe';
          d.ctx.fill();
          d.ctx.strokeStyle = PALETTE.inkDark;
          d.ctx.lineWidth = 2.4;
          d.ctx.stroke();
          d.ctx.restore();

          pts.forEach(([px, py], i) => {
            d.dot(px, py, 14, cornerCols[i], '#ffffff', 2);
            d.text(String(i + 1), px, py + 0.5, { size: 11.5, weight: '800', color: '#ffffff', mono: true });
          });

          d.text(label, cx, cy + half + 40, { size: 13.5, weight: '800', color: PALETTE.inkDark, mono: true });
        };

        // Left: s(r(x)) -> rotate first (p1), then flip horizontally (p2)
        d.box(34, 24, 304, 256, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Ред 1: първо r, после s' : 'Order 1: r then s', 186, 48, { size: 12.5, weight: '700', color: PALETTE.muted });
        drawSquare(186, 150, 108, p1 * (Math.PI / 2), lerp(1, -1, p2), 's ∘ r');

        // Right: r(s(x)) -> flip first (p1), then rotate (p2)
        // Compute directly: apply flip first then rotate!
        d.box(382, 24, 304, 256, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Ред 2: първо s, после r' : 'Order 2: s then r', 534, 48, { size: 12.5, weight: '700', color: PALETTE.muted });
        const half = 54;
        const flipR = lerp(1, -1, p1);
        const rotR = p2 * (Math.PI / 2);
        const ptsR = [
          [-half, -half],
          [half, -half],
          [half, half],
          [-half, half],
        ].map(([x, y]) => {
          const fx = x * flipR;
          const fy = y;
          const rx = fx * Math.cos(rotR) - fy * Math.sin(rotR);
          const ry = fx * Math.sin(rotR) + fy * Math.cos(rotR);
          return [534 + rx, 150 + ry];
        });
        d.line(534, 150 - half - 22, 534, 150 + half + 22, { color: PALETTE.gridStrong, width: 1.5, dash: [5, 4] });
        d.ctx.save();
        d.ctx.beginPath();
        ptsR.forEach(([px, py], i) => (i === 0 ? d.ctx.moveTo(px, py) : d.ctx.lineTo(px, py)));
        d.ctx.closePath();
        d.ctx.fillStyle = '#fbfcfe';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();
        ptsR.forEach(([px, py], i) => {
          d.dot(px, py, 14, cornerCols[i], '#ffffff', 2);
          d.text(String(i + 1), px, py + 0.5, { size: 11.5, weight: '800', color: '#ffffff', mono: true });
        });
        d.text('r ∘ s', 534, 150 + half + 40, { size: 13.5, weight: '800', color: PALETTE.inkDark, mono: true });

        d.badge(p2 > 0.85 ? 's ∘ r  ≠  r ∘ s' : bg ? 'Прилагаме симетрии...' : 'Applying symmetries...', 360, 306, {
          bg: p2 > 0.85 ? PALETTE.copperSoft : PALETTE.surface,
          border: p2 > 0.85 ? PALETTE.copper : PALETTE.gridStrong,
          color: p2 > 0.85 ? PALETTE.copperDark : PALETTE.inkDark,
          mono: true,
          size: 13.5,
          h: 30,
        });
      },
    };
  }

  // 2. Subgroups and Lagrange's Theorem (Coset Partition Tiling of Z_12)
  if (lessonId === 'subgroups-and-lagrange-theorem') {
    return {
      title: bg ? 'Теорема на Лагранж: съседните класове разбиват ℤ₁₂ на равни блокове' : "Lagrange's Theorem: cosets partition ℤ₁₂ into equal-sized blocks",
      durationMs: 8800,
      phases: [
        { start: 0, label: bg ? 'Взимаме групата G = ℤ₁₂ (12 елемента) и подгрупата H = {0, 4, 8} с ред 3.' : 'Take group G = ℤ₁₂ (12 elements) and subgroup H = {0, 4, 8} of order 3.' },
        { start: 0.42, label: bg ? 'Всеки съседен клас a + H има точно |H| = 3 елемента и те не се застъпват.' : 'Every coset a + H has exact size |H| = 3 and is completely disjoint.' },
        { start: 0.78, label: bg ? '4 равни блока по 3 елемента ⇒ |H| дели |G| (3 · 4 = 12)!' : '4 equal blocks of 3 elements ⇒ |H| divides |G| (3 · 4 = 12)!' },
      ],
      draw(d, t) {
        const morph = easeInOutCubic(phaseProgress(t, 0.25, 0.72));
        const cosetColors = [PALETTE.teal, PALETTE.copper, PALETTE.cobalt, PALETTE.amber];
        const cosetSoft = [PALETTE.tealSoft, PALETTE.copperSoft, PALETTE.cobaltSoft, PALETTE.amberSoft];
        const cosetLabels = ['H = {0,4,8}', '1+H = {1,5,9}', '2+H = {2,6,10}', '3+H = {3,7,11}'];

        // Draw target coset frames when morphing
        if (morph > 0.15) {
          d.ctx.save();
          d.ctx.globalAlpha = clamp01((morph - 0.15) / 0.5);
          for (let c = 0; c < 4; c++) {
            const bx = 56 + c * 158;
            d.box(bx, 74, 138, 178, { fill: cosetSoft[c], stroke: cosetColors[c], lineWidth: 1.6, r: 12 });
            d.text(cosetLabels[c], bx + 69, 98, { size: 11, weight: '800', color: cosetColors[c], mono: true });
          }
          d.ctx.restore();
        }

        // 12 elements smoothly move from a single circle into 4 coset columns of size 3!
        for (let k = 0; k < 12; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI * 2) / 12;
          const sx = 360 + 114 * Math.cos(ang);
          const sy = 158 + 104 * Math.sin(ang);

          const c = k % 4;
          const row = Math.floor(k / 4);
          const tx = 56 + c * 158 + 69;
          const ty = 132 + row * 46;

          const x = lerp(sx, tx, morph);
          const y = lerp(sy, ty, morph);

          d.dot(x, y, 17, '#ffffff', cosetColors[c], 2.4);
          d.text(String(k), x, y + 0.5, { size: 13, weight: '800', color: cosetColors[c], mono: true });
        }

        d.badge('|G| = [G : H] · |H|   ⇒   12 = 4 · 3', 360, 294, {
          bg: morph > 0.8 ? PALETTE.inkDark : PALETTE.surface,
          border: morph > 0.8 ? PALETTE.inkDark : PALETTE.gridStrong,
          color: morph > 0.8 ? '#ffffff' : PALETTE.inkDark,
          mono: true,
          size: 13,
          h: 32,
        });
      },
    };
  }

  // 3. Homomorphisms and Isomorphisms (Commuting Diagram + Kernel Collapse)
  if (lessonId === 'homomorphisms-and-isomorphisms') {
    return {
      title: bg ? 'Хомоморфизъм φ(a + b) = φ(a) + φ(b): двата пътя водят до един и същи резултат' : 'Homomorphism φ(a + b) = φ(a) + φ(b): both paths land on the exact same element',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Горен път: първо събираме 2 + 5 = 7 в ℤ₁₂, после прилагаме φ(x) = 2x mod 6 → 2.' : 'Top path: first add 2 + 5 = 7 in ℤ₁₂, then apply φ(x) = 2x mod 6 → 2.' },
        { start: 0.48, label: bg ? 'Долен път: първо пращаме 2 → 4 и 5 → 4 в ℤ₆, после събираме 4 + 4 ≡ 2 (mod 6)!' : 'Bottom path: first map 2 → 4 and 5 → 4 in ℤ₆, then add 4 + 4 ≡ 2 (mod 6)!' },
      ],
      draw(d, t) {
        const pTop = easeInOutCubic(phaseProgress(t, 0.06, 0.46));
        const pBot = easeInOutCubic(phaseProgress(t, 0.5, 0.9));

        // Four stations of the commuting square
        d.box(46, 46, 178, 66, { fill: '#fbfcfe', stroke: PALETTE.inkDark, lineWidth: 1.8, r: 10 });
        d.text('a = 2, b = 5 ∈ ℤ₁₂', 135, 79, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(496, 46, 178, 66, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.8, r: 10 });
        d.text('a + b = 7 ∈ ℤ₁₂', 585, 79, { size: 13, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(46, 206, 178, 66, { fill: PALETTE.cobaltSoft, stroke: PALETTE.cobalt, lineWidth: 1.8, r: 10 });
        d.text('φ(2)=4, φ(5)=4 ∈ ℤ₆', 135, 239, { size: 12.5, weight: '800', color: PALETTE.cobalt, mono: true });

        d.box(496, 206, 178, 66, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 2.2, r: 10 });
        d.text('2 ∈ ℤ₆', 585, 239, { size: 15, weight: '800', color: PALETTE.teal, mono: true });

        // Arrows
        d.arrow(228, 79, 490, 79, { color: PALETTE.copper, width: 2.4, head: 9 });
        d.text(bg ? 'събиране в ℤ₁₂' : 'add in ℤ₁₂', 360, 62, { size: 11.5, weight: '700', color: PALETTE.copperDark });

        d.arrow(585, 116, 585, 200, { color: PALETTE.copper, width: 2.4, head: 9 });
        d.text('φ(x)=2x mod 6', 642, 158, { size: 11, weight: '700', color: PALETTE.copperDark, mono: true });

        d.arrow(135, 116, 135, 200, { color: PALETTE.cobalt, width: 2.4, head: 9 });
        d.text('φ(a), φ(b)', 82, 158, { size: 11.5, weight: '700', color: PALETTE.cobalt, mono: true });

        d.arrow(228, 239, 490, 239, { color: PALETTE.cobalt, width: 2.4, head: 9 });
        d.text(bg ? 'събиране в ℤ₆: 4 + 4 ≡ 2' : 'add in ℤ₆: 4 + 4 ≡ 2', 360, 222, { size: 11.5, weight: '700', color: PALETTE.cobalt });

        // Traveling dots along both paths
        if (pTop > 0 && pTop < 1) {
          const x = pTop < 0.5 ? lerp(228, 490, pTop * 2) : 585;
          const y = pTop < 0.5 ? 79 : lerp(116, 200, (pTop - 0.5) * 2);
          d.dot(x, y, 7, PALETTE.copper, '#ffffff', 2);
        }
        if (pBot > 0 && pBot < 1) {
          const x = pBot < 0.5 ? 135 : lerp(228, 490, (pBot - 0.5) * 2);
          const y = pBot < 0.5 ? lerp(116, 200, pBot * 2) : 239;
          d.dot(x, y, 7, PALETTE.cobalt, '#ffffff', 2);
        }

        // Kernel info badge
        d.badge('ker(φ) = {0, 3, 6, 9}  |  |ℤ₁₂ / ker(φ)| = 12/4 = 3 = |Im(φ)|', 360, 306, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 11.5,
          h: 28,
        });
      },
    };
  }

  // 4. Normal Subgroups and Quotient Groups (Cosets Collapsing into Super-Elements)
  if (lessonId === 'normal-subgroups-and-quotient-groups') {
    return {
      title: bg ? 'Факторгрупа ℤ₁₂ / N: всеки съседен клас се свива в един нов елемент' : 'Quotient Group ℤ₁₂ / N: each coset collapses into a single super-element',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Изходна група ℤ₁₂ с нормална подгрупа N = {0, 4, 8}.' : 'Original group ℤ₁₂ with normal subgroup N = {0, 4, 8}.' },
        { start: 0.38, label: bg ? 'Елементите от един и същи клас се слепват в 4 супер-елемента [0], [1], [2], [3].' : 'Elements in the same coset merge into 4 super-nodes [0], [1], [2], [3].' },
        { start: 0.75, label: bg ? 'Във факторгрупата ℤ₁₂/N ≅ ℤ₄ важи [2] + [3] = [1] независимо от представителя!' : 'In the quotient group ℤ₁₂/N ≅ ℤ₄, [2] + [3] = [1] regardless of representative!' },
      ],
      draw(d, t) {
        const collapse = easeInOutCubic(phaseProgress(t, 0.25, 0.7));
        const cols = [PALETTE.teal, PALETTE.copper, PALETTE.cobalt, PALETTE.amber];
        const cx = 240, cy = 166;
        const targets = [
          { x: cx, y: cy - 84, lbl: '[0]' },
          { x: cx + 92, y: cy, lbl: '[1]' },
          { x: cx, y: cy + 84, lbl: '[2]' },
          { x: cx - 92, y: cy, lbl: '[3]' },
        ];

        // Quotient cycle arrows once collapsed
        if (collapse > 0.6) {
          const a = clamp01((collapse - 0.6) / 0.35);
          for (let i = 0; i < 4; i++) {
            const u = targets[i], v = targets[(i + 1) % 4];
            d.arrow(lerp(u.x, v.x, 0.26), lerp(u.y, v.y, 0.26), lerp(u.x, v.x, 0.74), lerp(u.y, v.y, 0.74), {
              color: PALETTE.inkDark,
              width: 2.2,
              head: 8,
              alpha: a,
            });
          }
        }

        // 12 individual elements collapsing into the 4 super-nodes
        for (let k = 0; k < 12; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI * 2) / 12;
          const sx = cx + 114 * Math.cos(ang);
          const sy = cy + 114 * Math.sin(ang);
          const c = k % 4;
          const x = lerp(sx, targets[c].x, collapse);
          const y = lerp(sy, targets[c].y, collapse);
          d.dot(x, y, lerp(15, 24, collapse), '#ffffff', cols[c], 2.2);
          if (collapse < 0.75) {
            d.text(String(k), x, y + 0.5, { size: 11.5, weight: '800', color: cols[c], mono: true });
          }
        }

        if (collapse >= 0.75) {
          targets.forEach((tg, c) => {
            d.dot(tg.x, tg.y, 24, '#ffffff', cols[c], 2.8);
            d.text(tg.lbl, tg.x, tg.y + 0.5, { size: 14, weight: '800', color: cols[c], mono: true });
          });
        }

        // Right-side explanation card
        d.box(428, 48, 260, 238, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text('ℤ₁₂ / {0, 4, 8}  ≅  ℤ₄', 558, 78, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('[0] = {0, 4, 8}', 558, 114, { size: 12, weight: '700', color: PALETTE.teal, mono: true });
        d.text('[1] = {1, 5, 9}', 558, 138, { size: 12, weight: '700', color: PALETTE.copperDark, mono: true });
        d.text('[2] = {2, 6, 10}', 558, 162, { size: 12, weight: '700', color: PALETTE.cobalt, mono: true });
        d.text('[3] = {3, 7, 11}', 558, 186, { size: 12, weight: '700', color: PALETTE.amber, mono: true });

        d.badge('[2] + [3] = [5] = [1]', 558, 242, {
          bg: PALETTE.tealSoft,
          border: PALETTE.teal,
          color: PALETTE.teal,
          mono: true,
          size: 13,
          h: 32,
        });
      },
    };
  }

  // 5. Cyclic and Permutation Groups (Disjoint Cycle Orbits of σ = (1 2 3)(4 5))
  if (lessonId === 'cyclic-and-permutation-groups') {
    return {
      title: bg ? 'Пермутация σ = (1 2 3)(4 5): разлагане на независими цикли и ред lcm(3,2) = 6' : 'Permutation σ = (1 2 3)(4 5): disjoint cycle orbits with order lcm(3,2) = 6',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Елементите {1, 2, 3} се въртят в 3-цикъл, а {4, 5} се разменят в 2-цикъл.' : 'Elements {1, 2, 3} orbit in a 3-cycle while {4, 5} swap in a 2-cycle.' },
        { start: 0.55, label: bg ? 'Двата цикъла се връщат едновременно в началния ред на стъпка lcm(3, 2) = 6!' : 'Both orbits align back at the identity simultaneously on step lcm(3, 2) = 6!' },
      ],
      draw(d, t) {
        const stepFloat = t * 6;
        const stepInt = Math.floor(stepFloat);
        const frac = easeInOutCubic(stepFloat - stepInt);

        // Orbit 1: 3-cycle triangle on the left
        const c1x = 200, c1y = 158, r1 = 82;
        const triSlots = [0, 1, 2].map((i) => {
          const ang = -Math.PI / 2 + (i * Math.PI * 2) / 3;
          return { x: c1x + r1 * Math.cos(ang), y: c1y + r1 * Math.sin(ang) };
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(c1x, c1y, r1, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.tealBorder;
        d.ctx.lineWidth = 2;
        d.ctx.setLineDash([5, 4]);
        d.ctx.stroke();
        d.ctx.restore();
        d.text('(1 2 3)', c1x, c1y, { size: 15, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? 'дължина 3' : 'length 3', c1x, c1y + 22, { size: 11, weight: '600', color: PALETTE.muted });

        [1, 2, 3].forEach((val, idx) => {
          const curSlot = (idx + stepInt) % 3;
          const nextSlot = (curSlot + 1) % 3;
          const ang0 = -Math.PI / 2 + (curSlot * Math.PI * 2) / 3;
          const ang = ang0 + (frac * Math.PI * 2) / 3;
          const px = c1x + r1 * Math.cos(ang);
          const py = c1y + r1 * Math.sin(ang);
          d.dot(px, py, 19, PALETTE.tealSoft, PALETTE.teal, 2.4);
          d.text(String(val), px, py + 0.5, { size: 14, weight: '800', color: PALETTE.teal, mono: true });
        });

        // Orbit 2: 2-cycle on the right
        const c2x = 496, c2y = 158, r2 = 68;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(c2x, c2y, r2, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.copperBorder;
        d.ctx.lineWidth = 2;
        d.ctx.setLineDash([5, 4]);
        d.ctx.stroke();
        d.ctx.restore();
        d.text('(4 5)', c2x, c2y, { size: 15, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(bg ? 'дължина 2' : 'length 2', c2x, c2y + 22, { size: 11, weight: '600', color: PALETTE.muted });

        [4, 5].forEach((val, idx) => {
          const curSlot = (idx + stepInt) % 2;
          const ang0 = curSlot * Math.PI;
          const ang = ang0 + frac * Math.PI;
          const px = c2x + r2 * Math.cos(ang);
          const py = c2y + r2 * Math.sin(ang);
          d.dot(px, py, 19, PALETTE.copperSoft, PALETTE.copper, 2.4);
          d.text(String(val), px, py + 0.5, { size: 14, weight: '800', color: PALETTE.copperDark, mono: true });
        });

        // Step counter bar
        const kDisp = Math.min(6, Math.round(stepFloat));
        const isId = kDisp === 0 || kDisp === 6;
        d.badge(`σ^${kDisp}${isId ? ' = id' : ''}   |   ord(σ) = lcm(3, 2) = 6`, 360, 298, {
          bg: isId ? PALETTE.tealSoft : PALETTE.inkDark,
          border: isId ? PALETTE.teal : PALETTE.inkDark,
          color: isId ? PALETTE.teal : '#ffffff',
          mono: true,
          size: 13,
          h: 30,
        });
      },
    };
  }

  // 6. Rings and Ideals (Ideal Absorption Magnet in Z_12)
  if (lessonId === 'rings-and-ideals') {
    return {
      title: bg ? 'Идеал в пръстен (I = 3ℤ₁₂): умножението с произволен елемент r поглъща резултата в I' : 'Ring Ideal (I = 3ℤ₁₂): multiplying by any ring element r pulls the product into I',
      durationMs: 8800,
      phases: [
        { start: 0, label: bg ? 'Идеалът I = {0, 3, 6, 9} е подгрупа по събиране вътре в пръстена ℤ₁₂.' : 'Ideal I = {0, 3, 6, 9} is an additive subgroup inside the ring ℤ₁₂.' },
        { start: 0.45, label: bg ? 'Умножаваме произволен елемент r ∈ ℤ₁₂ по a ∈ I — произведението винаги се засмуква в I!' : 'Multiply any ring element r ∈ ℤ₁₂ by a ∈ I — the product is always absorbed into I!' },
      ],
      draw(d, t) {
        const cx = 248, cy = 170;
        const outerR = 122, innerR = 62;
        const idealSet = new Set([0, 3, 6, 9]);

        // Outer ring Z_12
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, outerR + 22, 0, Math.PI * 2);
        d.ctx.fillStyle = '#fbfcfe';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 1.6;
        d.ctx.stroke();

        // Inner ideal core I = 3Z_12
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, innerR + 20, 0, Math.PI * 2);
        d.ctx.fillStyle = PALETTE.tealSoft;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2.2;
        d.ctx.stroke();
        d.ctx.restore();
        d.text('I = 3ℤ₁₂', cx, cy, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });

        const posOf = (k) => {
          const ang = -Math.PI / 2 + (k * Math.PI * 2) / 12;
          const R = idealSet.has(k) ? innerR : outerR;
          return { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
        };

        // Animated absorption examples: (r, a) -> (r*a) mod 12
        const demos = [
          { r: 5, a: 3, p: 3 },
          { r: 7, a: 6, p: 6 },
          { r: 2, a: 9, p: 6 },
          { r: 11, a: 3, p: 9 },
        ];
        const dIdx = Math.min(3, Math.floor(t * 4));
        const local = easeInOutCubic((t * 4) % 1);
        const cur = demos[dIdx];
        const pR = posOf(cur.r);
        const pA = posOf(cur.a);
        const pProd = posOf(cur.p);

        // Draw animated absorption arrow from r into product inside I
        d.curveArrow(pR.x, pR.y, cx, cy, lerp(pR.x, pProd.x, local), lerp(pR.y, pProd.y, local), {
          color: PALETTE.copper,
          width: 2.8,
          head: 9,
        });

        for (let k = 0; k < 12; k++) {
          const pt = posOf(k);
          const inI = idealSet.has(k);
          const isR = k === cur.r;
          const isProd = k === cur.p && local > 0.7;
          d.dot(
            pt.x,
            pt.y,
            isR || isProd ? 16 : 13,
            isR ? PALETTE.copperSoft : inI ? '#ffffff' : '#ffffff',
            isR ? PALETTE.copper : isProd ? PALETTE.teal : inI ? PALETTE.teal : PALETTE.mutedLight,
            isR || isProd ? 2.6 : 1.6
          );
          d.text(String(k), pt.x, pt.y + 0.5, {
            size: 11.5,
            weight: '800',
            color: isR ? PALETTE.copperDark : inI ? PALETTE.teal : PALETTE.muted,
            mono: true,
          });
        }

        // Right explanation box
        d.box(436, 54, 256, 232, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Поглъщане в идеал' : 'Ideal Absorption', 564, 84, { size: 13.5, weight: '800', color: PALETTE.inkDark });
        d.text(`r = ${cur.r} ∈ ℤ₁₂`, 564, 122, { size: 13, weight: '700', color: PALETTE.copperDark, mono: true });
        d.text(`a = ${cur.a} ∈ I`, 564, 148, { size: 13, weight: '700', color: PALETTE.teal, mono: true });
        d.badge(`${cur.r} · ${cur.a} ≡ ${cur.p} (mod 12) ∈ I`, 564, 198, {
          bg: PALETTE.tealSoft,
          border: PALETTE.teal,
          color: PALETTE.teal,
          mono: true,
          size: 12.5,
          h: 32,
        });
        d.text('∀r ∈ R, ∀a ∈ I  ⇒  r·a ∈ I', 564, 252, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });
      },
    };
  }

  // 7. Fields and Finite Fields (F_7 Universal Inverse Chords vs Z_6 Zero Divisors)
  if (lessonId === 'fields-and-finite-fields') {
    return {
      title: bg ? 'Поле 𝔽₇ срещу пръстен ℤ₆: всеки ненулев елемент в 𝔽₇ има обратен' : 'Field 𝔽₇ vs Ring ℤ₆: every nonzero element in 𝔽₇ has a multiplicative inverse',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'В ℤ₆ (съставно число) 2 · 3 ≡ 0 — делителите на нулата чупят делението.' : 'In ℤ₆ (composite), 2 · 3 ≡ 0 — zero divisors break division.' },
        { start: 0.45, label: bg ? 'В 𝔽₇ (просто p = 7) всеки елемент 1..6 си има точен партньор a · a⁻¹ ≡ 1!' : 'In 𝔽₇ (prime p = 7), every element 1..6 pairs with its unique inverse a · a⁻¹ ≡ 1!' },
      ],
      draw(d, t) {
        // Left: Z_6 with zero-divisor collision
        d.box(24, 26, 316, 286, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'ℤ₆ (НЕ е поле)' : 'ℤ₆ (NOT a field)', 182, 52, { size: 14, weight: '800', color: PALETTE.copperDark });
        const cx1 = 182, cy1 = 166, R = 78;
        const p6 = Array.from({ length: 6 }, (_, k) => {
          const ang = -Math.PI / 2 + (k * Math.PI * 2) / 6;
          return { k, x: cx1 + R * Math.cos(ang), y: cy1 + R * Math.sin(ang) };
        });
        const clashP = easeInOutCubic(phaseProgress(t, 0.08, 0.42));
        if (clashP > 0) {
          d.arrow(p6[2].x, p6[2].y, lerp(p6[2].x, p6[0].x, clashP), lerp(p6[2].y, p6[0].y, clashP), { color: PALETTE.copper, width: 2.6, head: 8 });
          d.arrow(p6[3].x, p6[3].y, lerp(p6[3].x, p6[0].x, clashP), lerp(p6[3].y, p6[0].y, clashP), { color: PALETTE.copper, width: 2.6, head: 8 });
        }
        p6.forEach((pt) => {
          const bad = pt.k === 2 || pt.k === 3 || pt.k === 0;
          d.dot(pt.x, pt.y, 16, bad ? PALETTE.copperSoft : '#ffffff', bad ? PALETTE.copper : PALETTE.mutedLight, 2);
          d.text(String(pt.k), pt.x, pt.y + 0.5, { size: 13, weight: '800', color: bad ? PALETTE.copperDark : PALETTE.muted, mono: true });
        });
        d.badge('2 · 3 ≡ 0 (mod 6)  ×', 182, 284, { bg: PALETTE.copperSoft, border: PALETTE.copper, color: PALETTE.copperDark, mono: true, size: 12, h: 28 });

        // Right: F_7 with inverse chords
        d.box(366, 26, 330, 286, { fill: '#fbfcfe', stroke: PALETTE.teal, lineWidth: 1.8, r: 12 });
        d.text(bg ? '𝔽₇ (Крайно поле, p = 7)' : '𝔽₇ (Finite Field, p = 7)', 531, 52, { size: 14, weight: '800', color: PALETTE.teal });
        const cx2 = 531, cy2 = 166;
        const p7 = Array.from({ length: 6 }, (_, i) => {
          const k = i + 1;
          const ang = -Math.PI / 2 + (i * Math.PI * 2) / 6;
          return { k, x: cx2 + R * Math.cos(ang), y: cy2 + R * Math.sin(ang) };
        });

        // Inverse pairs in F_7*: (2,4), (3,5), and self-inverses 1, 6
        const invP = easeInOutCubic(phaseProgress(t, 0.42, 0.88));
        if (invP > 0) {
          d.line(p7[1].x, p7[1].y, lerp(p7[1].x, p7[3].x, invP), lerp(p7[1].y, p7[3].y, invP), { color: PALETTE.teal, width: 3.2 });
          d.line(p7[2].x, p7[2].y, lerp(p7[2].x, p7[4].x, invP), lerp(p7[2].y, p7[4].y, invP), { color: PALETTE.cobalt, width: 3.2 });
        }

        p7.forEach((pt) => {
          const selfInv = pt.k === 1 || pt.k === 6;
          d.dot(pt.x, pt.y, 16, selfInv ? PALETTE.amberSoft : PALETTE.tealSoft, selfInv ? PALETTE.amber : PALETTE.teal, 2.2);
          d.text(String(pt.k), pt.x, pt.y + 0.5, { size: 13, weight: '800', color: selfInv ? PALETTE.amber : PALETTE.teal, mono: true });
        });
        d.badge('2·4 ≡ 1,  3·5 ≡ 1,  6·6 ≡ 1 (mod 7)', 531, 284, { bg: PALETTE.tealSoft, border: PALETTE.teal, color: PALETTE.teal, mono: true, size: 11.5, h: 28 });
      },
    };
  }

  // 8. Galois Theory and Solvability by Radicals (Root Symmetries in C + Solvability Tower)
  if (lessonId === 'galois-theory-and-solvability') {
    return {
      title: bg ? 'Теория на Галоа: симетрии на корените и бариерата на групата A₅' : 'Galois Theory: root symmetries and the unbreakable A₅ barrier',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Корените на x⁴ − 2 = 0 в ℂ се пермутират чрез симетрии (група D₄), запазващи ℚ.' : 'Roots of x⁴ − 2 = 0 in ℂ permute via symmetries (group D₄) fixing ℚ.' },
        { start: 0.5, label: bg ? 'S₄ се разлага до {e} (решимо с радикали), но за степен 5 групата A₅ е проста!' : 'S₄ breaks down to {e} (solvable by radicals), while degree 5 hits simple group A₅!' },
      ],
      draw(d, t) {
        // Left: Complex plane roots of x^4 - 2 = 0 rotating smoothly
        d.box(24, 28, 304, 282, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text('x⁴ − 2 = 0  (ℂ)', 176, 52, { size: 13.5, weight: '800', color: PALETTE.inkDark, mono: true });
        const cx = 176, cy = 170, R = 82;
        d.line(cx - 104, cy, cx + 104, cy, { color: PALETTE.gridStrong, width: 1.4 });
        d.line(cx, cy - 96, cx, cy + 96, { color: PALETTE.gridStrong, width: 1.4 });

        const rot = easeInOutCubic(phaseProgress(t, 0.1, 0.55)) * (Math.PI / 2);
        const rootCols = [PALETTE.copper, PALETTE.teal, PALETTE.cobalt, PALETTE.amber];
        const rootLbls = ['α', 'iα', '−α', '−iα'];
        const rPts = [0, 1, 2, 3].map((k) => {
          const ang = k * (Math.PI / 2) + rot;
          return { x: cx + R * Math.cos(ang), y: cy - R * Math.sin(ang), lbl: rootLbls[k], col: rootCols[k] };
        });

        // Connect square of roots
        d.ctx.save();
        d.ctx.beginPath();
        rPts.forEach((p, i) => (i === 0 ? d.ctx.moveTo(p.x, p.y) : d.ctx.lineTo(p.x, p.y)));
        d.ctx.closePath();
        d.ctx.strokeStyle = PALETTE.tealBorder;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        d.ctx.restore();

        rPts.forEach((p) => {
          d.dot(p.x, p.y, 15, p.col, '#ffffff', 2);
          d.text(p.lbl, p.x, p.y + 0.5, { size: 10.5, weight: '800', color: '#ffffff', mono: true });
        });
        d.text('Gal(ℚ(⁴√2, i)/ℚ) ≅ D₄', 176, 290, { size: 11.5, weight: '700', color: PALETTE.teal, mono: true });

        // Right: Solvable tower S4 vs Unsolvable wall S5
        d.box(350, 28, 344, 282, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Степен ≤ 4 срещу Степен 5' : 'Degree ≤ 4 vs Degree 5', 522, 52, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        // S4 tower (teal steps down to {e})
        const s4 = ['S₄ (24)', 'A₄ (12)', 'V₄ (4)', '{e} (1)'];
        const stepP = phaseProgress(t, 0.35, 0.92);
        s4.forEach((lbl, i) => {
          const y = 88 + i * 50;
          const active = stepP >= i * 0.25;
          d.box(376, y, 126, 32, { fill: active ? PALETTE.tealSoft : '#ffffff', stroke: active ? PALETTE.teal : PALETTE.grid, r: 7 });
          d.text(lbl, 439, y + 16.5, { size: 12, weight: '800', color: active ? PALETTE.teal : PALETTE.muted, mono: true });
          if (i < 3) {
            d.arrow(439, y + 32, 439, y + 48, { color: active ? PALETTE.teal : PALETTE.gridStrong, width: 2, head: 6 });
          }
        });
        d.text(bg ? 'Решимо!' : 'Solvable!', 439, 286, { size: 12, weight: '800', color: PALETTE.teal });

        // S5 tower (stops at simple group A5!)
        const s5 = ['S₅ (120)', 'A₅ (60)'];
        s5.forEach((lbl, i) => {
          const y = 88 + i * 50;
          const active = stepP >= i * 0.25;
          d.box(542, y, 126, 32, { fill: active ? PALETTE.copperSoft : '#ffffff', stroke: active ? PALETTE.copper : PALETTE.grid, r: 7 });
          d.text(lbl, 605, y + 16.5, { size: 12, weight: '800', color: active ? PALETTE.copperDark : PALETTE.muted, mono: true });
          if (i === 0) {
            d.arrow(605, y + 32, 605, y + 48, { color: PALETTE.copper, width: 2, head: 6 });
          }
        });
        // Solid barrier below A5
        d.line(544, 186, 666, 186, { color: PALETTE.copper, width: 4 });
        d.text(bg ? 'A₅ е проста!' : 'A₅ is simple!', 605, 210, { size: 12, weight: '800', color: PALETTE.copperDark });
        d.text(bg ? 'Няма обща формула' : 'No radical formula', 605, 232, { size: 11, weight: '600', color: PALETTE.muted });
        d.text(bg ? 'Неразложимо' : 'Unsolvable', 605, 286, { size: 12, weight: '800', color: PALETTE.copperDark });
      },
    };
  }

  // 9. Polynomial Rings and Factorization (Kronecker Folding: R[x]/(x^2+1) ≅ C)
  if (lessonId === 'polynomial-rings-and-factorization') {
    return {
      title: bg ? 'Конструкция на Кронекер: сгъване по x² + 1 = 0 ражда полето ℂ' : 'Kronecker Folding: reducing modulo x² + 1 = 0 constructs the field ℂ',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Взимаме полинома p(x) = 2x² + 3x + 1 в пръстена ℝ[x].' : 'Start with polynomial p(x) = 2x² + 3x + 1 in the ring ℝ[x].' },
        { start: 0.36, label: bg ? 'Правилото x² ≡ −1 сгъва квадратния член 2x² в −2 и го добавя към свободния член!' : 'The rule x² ≡ −1 folds 2x² into −2 and merges it into the constant term!' },
        { start: 0.72, label: bg ? 'Остатъкът 3x − 1 отговаря точно на комплексното число −1 + 3i ∈ ℂ.' : 'The remainder 3x − 1 corresponds directly to the complex number −1 + 3i ∈ ℂ.' },
      ],
      draw(d, t) {
        const foldP = easeInOutCubic(phaseProgress(t, 0.3, 0.72));

        // Left: Polynomial terms folding
        d.box(24, 34, 398, 270, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text('ℝ[x] / (x² + 1)', 223, 62, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        // Constant slot (+1 -> -1)
        const cVal = Math.round(lerp(1, -1, foldP));
        d.box(294, 114, 96, 56, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 2, r: 10 });
        d.text(cVal >= 0 ? `+${cVal}` : `${cVal}`, 342, 142, { size: 18, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? 'свободен (Re)' : 'constant (Re)', 342, 186, { size: 10.5, weight: '600', color: PALETTE.muted });

        // Linear slot (+3x)
        d.box(174, 114, 96, 56, { fill: PALETTE.cobaltSoft, stroke: PALETTE.cobalt, lineWidth: 2, r: 10 });
        d.text('+3x', 222, 142, { size: 18, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(bg ? 'линеен (Im)' : 'linear (Im)', 222, 186, { size: 10.5, weight: '600', color: PALETTE.muted });

        // Quadratic term 2x² sliding & transforming into -2 into constant slot!
        const qx = lerp(102, 342, foldP);
        const qy = 142 - Math.sin(foldP * Math.PI) * 58;
        if (foldP < 0.96) {
          d.ctx.save();
          d.ctx.globalAlpha = 1 - foldP * 0.7;
          d.box(qx - 46, qy - 28, 92, 56, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 2, r: 10 });
          d.text(foldP < 0.45 ? '2x²' : '−2', qx, qy, { size: 17, weight: '800', color: PALETTE.copperDark, mono: true });
          d.ctx.restore();
        }

        d.badge(foldP > 0.7 ? '2x² + 3x + 1  ≡  −1 + 3x  (mod x²+1)' : 'x² ≡ −1', 223, 252, {
          bg: foldP > 0.7 ? PALETTE.inkDark : PALETTE.copperSoft,
          border: foldP > 0.7 ? PALETTE.inkDark : PALETTE.copper,
          color: foldP > 0.7 ? '#ffffff' : PALETTE.copperDark,
          mono: true,
          size: 12,
          h: 32,
        });

        // Right: Complex plane landing at (-1, 3)
        const plane = d.gridPlane({ x: 444, y: 34, w: 250, h: 270 }, [-3, 3], [-1, 4], { stepX: 1, stepY: 1, labelX: 'Re', labelY: 'Im' });
        const px = plane.toX(lerp(1, -1, foldP));
        const py = plane.toY(3);
        d.arrow(plane.toX(0), plane.toY(0), px, py, { color: PALETTE.teal, width: 2.8, head: 9 });
        d.dot(px, py, 7, PALETTE.teal, '#ffffff', 2);
        d.badge(foldP > 0.7 ? '−1 + 3i' : 'x ↦ i', px + 36, py - 18, {
          bg: PALETTE.tealSoft,
          border: PALETTE.teal,
          color: PALETTE.teal,
          mono: true,
          size: 12,
          h: 24,
        });
      },
    };
  }

  // 10. Group Actions & Burnside's Lemma (Rotating 6-bead necklace through C6)
  if (lessonId === 'group-actions-and-burnside-lemma') {
    return {
      title: bg ? 'Действие на C₆ върху гердан и преброяване на неподвижните оцветявания' : 'Action of C₆ on a necklace and counting fixed colorings',
      durationMs: 9600,
      phases: [
        { start: 0, label: bg ? 'Въртим 6-мънистния гердан на 0°, 60°, 120°, 180°, 240°, 300° под групата C₆.' : 'Rotate the 6-bead necklace by 0°, 60°, 120°, 180°, 240°, 300° under C₆.' },
        { start: 0.5, label: bg ? 'Редуващият се гердан остава неподвижен при r = 0, 2, 4 — средният брой Fix(g) дава 14 гердана!' : 'The alternating necklace stays fixed at r = 0, 2, 4 — averaging |Fix(g)| yields 14 necklaces!' },
      ],
      draw(d, t) {
        // 6 discrete rotation steps with smooth interpolation
        const stepFloat = t * 6;
        const stepIdx = Math.min(5, Math.floor(stepFloat));
        const local = easeInOutCubic(clamp01((stepFloat - stepIdx) * 1.45));
        const angle = ((stepIdx + local) * 2 * Math.PI) / 6;
        const settled = (stepFloat - stepIdx) > 0.58;
        const shownR = settled ? (stepIdx + 1) % 6 : stepIdx;

        // Alternating 2-color necklace: teal, copper, teal, copper, teal, copper
        const colors = [PALETTE.teal, PALETTE.copper, PALETTE.teal, PALETTE.copper, PALETTE.teal, PALETTE.copper];
        const isFixed = shownR % 2 === 0;

        // Left: Rotating necklace
        d.box(24, 24, 326, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? `Ротация r = ${shownR} (${shownR * 60}°)` : `Rotation r = ${shownR} (${shownR * 60}°)`, 187, 50, {
          size: 13,
          weight: '800',
          color: PALETTE.inkDark,
          mono: true,
        });

        const cx = 187;
        const cy = 166;
        const rad = 74;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();

        for (let i = 0; i < 6; i++) {
          const theta = -Math.PI / 2 + (i * 2 * Math.PI) / 6 + angle;
          const bx = cx + rad * Math.cos(theta);
          const by = cy + rad * Math.sin(theta);
          d.dot(bx, by, 17, colors[i], '#ffffff', 2.4);
          d.text(String(i + 1), bx, by + 0.5, { size: 11, weight: '800', color: '#ffffff', mono: true });
        }

        d.badge(isFixed ? (bg ? 'СЪВПАДА (неподвижен ✓)' : 'MATCHES (fixed ✓)') : (bg ? 'РАЗЛИЧЕН (не е в Fix)' : 'CHANGED (not fixed)'), cx, 282, {
          bg: isFixed ? PALETTE.tealSoft : PALETTE.copperSoft,
          border: isFixed ? PALETTE.teal : PALETTE.copper,
          color: isFixed ? PALETTE.teal : PALETTE.copperDark,
          size: 11.5,
          h: 28,
        });

        // Right: Burnside table for C6, k = 2
        d.box(370, 24, 326, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Лема на Бърнсайд за n = 6, k = 2' : 'Burnside’s lemma for n = 6, k = 2', 533, 48, { size: 12.5, weight: '800', color: PALETTE.inkDark });

        const rows = [
          { r: 0, gcd: 6, fix: 64 },
          { r: 1, gcd: 1, fix: 2 },
          { r: 2, gcd: 2, fix: 4 },
          { r: 3, gcd: 3, fix: 8 },
          { r: 4, gcd: 2, fix: 4 },
          { r: 5, gcd: 1, fix: 2 },
        ];
        rows.forEach((row, idx) => {
          const y = 78 + idx * 28;
          const active = row.r === shownR;
          d.box(388, y - 12, 290, 24, {
            fill: active ? PALETTE.copperSoft : '#f7f8fa',
            stroke: active ? PALETTE.copper : 'transparent',
            r: 5,
          });
          d.text(`r=${row.r}`, 402, y, { align: 'left', size: 11, weight: active ? '800' : '600', color: active ? PALETTE.copperDark : PALETTE.inkDark, mono: true });
          d.text(`gcd(6,${row.r})=${row.gcd}`, 492, y, { size: 11, weight: '600', color: PALETTE.muted, mono: true });
          d.text(`|Fix| = 2^${row.gcd} = ${row.fix}`, 664, y, { align: 'right', size: 11, weight: '800', color: active ? PALETTE.copperDark : PALETTE.teal, mono: true });
        });

        d.box(388, 250, 290, 50, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('(64 + 2 + 4 + 8 + 4 + 2) / 6  =  14', 533, 275, { size: 13, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  if (lessonId === 'gaussian-integers-and-ufd') {
    return {
      title: bg
        ? 'Разлагане на 5 = (2 + i)(2 − i) и евклидово закръгляне в решетката ℤ[i]'
        : 'Factoring 5 = (2 + i)(2 − i) and Euclidean rounding in ℤ[i]',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'В ℤ[i] векторът (2 + i) с норма 5, умножен по (2 − i), каца точно на 5 + 0i.'
            : 'In ℤ[i], multiplying (2 + i) (norm 5) by (2 − i) rotates and scales directly onto 5 + 0i.',
        },
        {
          start: 0.52,
          label: bg
            ? 'Евклидовото деление закръгля частното α/β до най-близкия възел q с N(r) ≤ ½ N(β).'
            : 'Euclidean division rounds α/β to the nearest lattice point q with N(r) ≤ ½ N(β).',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const phase2 = t >= 0.52;
        const u = easeInOutCubic(phase2 ? (t - 0.52) / 0.48 : t / 0.52);

        // Left: Gaussian lattice ℤ[i]
        d.box(24, 24, 344, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        if (!phase2) {
          d.text('5 = (2 + i)(2 − i)   in ℤ[i]', 196, 46, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });
          const ox = 104;
          const oy = 186;
          const step = 38;

          d.line(44, oy, 348, oy, { color: PALETTE.gridStrong, width: 1.5 });
          d.line(ox, 68, ox, 294, { color: PALETTE.gridStrong, width: 1.5 });

          for (let gx = -1; gx <= 6; gx++) {
            for (let gy = -2; gy <= 3; gy++) {
              d.dot(ox + gx * step, oy - gy * step, 2.5, '#cbd0dc', null, 0);
            }
          }

          // Animate multiplying (2 + i) by (2 - i): angle goes from atan2(1,2) -> 0, radius goes from sqrt(5) -> 5
          const a0 = Math.atan2(1, 2);
          const r0 = Math.sqrt(5);
          const curA = lerp(a0, 0, u);
          const curR = lerp(r0, 5, u);
          const vx = ox + curR * Math.cos(curA) * step;
          const vy = oy - curR * Math.sin(curA) * step;

          // Norm circles
          ctx.save();
          ctx.strokeStyle = 'rgba(45, 122, 110, 0.35)';
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(ox, oy, r0 * step, -Math.PI / 2, Math.PI / 2);
          ctx.stroke();
          ctx.restore();

          // Static factors 2+i and 2-i
          const p1x = ox + 2 * step;
          const p1y = oy - 1 * step;
          const p2x = ox + 2 * step;
          const p2y = oy + 1 * step;
          d.line(ox, oy, p1x, p1y, { color: PALETTE.teal, width: 2.2 });
          d.dot(p1x, p1y, 5, PALETTE.teal, '#ffffff', 1.5);
          d.text('2 + i', p1x + 18, p1y - 10, { size: 11, weight: '800', color: PALETTE.teal, mono: true });

          d.line(ox, oy, p2x, p2y, { color: PALETTE.teal, width: 1.8, dash: [4, 3] });
          d.dot(p2x, p2y, 4.5, PALETTE.teal, '#ffffff', 1.5);
          d.text('2 − i', p2x + 18, p2y + 12, { size: 11, weight: '800', color: PALETTE.teal, mono: true });

          // Moving product vector
          d.line(ox, oy, vx, vy, { color: PALETTE.copper, width: 3 });
          d.dot(vx, vy, 6, PALETTE.copper, '#ffffff', 2);
          if (u > 0.85) {
            d.text('5 = (2+i)(2−i)', ox + 5 * step - 18, oy - 18, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
          }
        } else {
          d.text(bg ? 'Закръгляне в единичен квадрат' : 'Nearest-corner rounding', 196, 46, { size: 12.5, weight: '800', color: PALETTE.inkDark });
          const sx = 122;
          const sy = 96;
          const sz = 148;
          d.box(sx, sy, sz, sz, { fill: '#f7f8fa', stroke: PALETTE.inkDark, lineWidth: 2, r: 4 });
          d.line(sx + sz / 2, sy, sx + sz / 2, sy + sz, { color: '#cbd0dc', width: 1.4, dash: [4, 3] });
          d.line(sx, sy + sz / 2, sx + sz, sy + sz / 2, { color: '#cbd0dc', width: 1.4, dash: [4, 3] });

          // Orbiting complex quotient inside the unit square
          const ang = u * Math.PI * 2;
          const qx = sx + sz / 2 + Math.cos(ang) * 44;
          const qy = sy + sz / 2 + Math.sin(ang) * 44;
          const nearX = qx < sx + sz / 2 ? sx : sx + sz;
          const nearY = qy < sy + sz / 2 ? sy : sy + sz;

          d.line(nearX, nearY, qx, qy, { color: PALETTE.copper, width: 2.6 });
          [
            [sx, sy],
            [sx + sz, sy],
            [sx, sy + sz],
            [sx + sz, sy + sz],
          ].forEach(([cx, cy]) => {
            const isNear = cx === nearX && cy === nearY;
            d.dot(cx, cy, isNear ? 7 : 4.5, isNear ? PALETTE.teal : PALETTE.inkDark, '#ffffff', 1.6);
          });
          d.dot(qx, qy, 6, PALETTE.copper, '#ffffff', 2);
          d.text('α/β', qx + 14, qy - 10, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });
          d.text(bg ? 'Най-близък възел q: d² ≤ 1/2' : 'Nearest corner q: d² ≤ 1/2', 196, 286, { size: 11.5, weight: '700', color: PALETTE.teal, mono: true });
        }

        // Right panel: norm & UFD cards
        d.box(388, 24, 308, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Свойства на ℤ[i]' : 'Properties of ℤ[i]', 542, 52, { size: 13, weight: '800', color: PALETTE.inkDark });

        d.box(408, 72, 268, 60, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.4, r: 8 });
        d.text('N(2 + i) · N(2 − i) = 5 · 5 = 25', 542, 94, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? 'p ≡ 1 (mod 4) се разлага!' : 'p ≡ 1 (mod 4) splits!', 542, 118, { size: 11, weight: '700', color: PALETTE.inkDark });

        d.box(408, 146, 268, 60, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.4, r: 8 });
        d.text('N(r) ≤ ½ N(β) < N(β)', 542, 168, { size: 13, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(bg ? 'Евклидово деление с остатък' : 'Euclidean division with remainder', 542, 192, { size: 11, weight: '700', color: PALETTE.inkDark });

        d.box(408, 222, 268, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('Euclidean ⇒ PID ⇒ UFD', 542, 250, { size: 13, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Единствено разлагане в ℤ[i]' : 'Unique prime factorization in ℤ[i]', 542, 276, { size: 11, weight: '600', color: '#f3a683' });
      },
    };
  }

  return null;
}
