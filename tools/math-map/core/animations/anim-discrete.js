// Live Animated Visualizations for Discrete Mathematics & Logic (all 16 lessons)
import {
  PALETTE,
  clamp01,
  lerp,
  easeInOutCubic,
  easeOutCubic,
  phaseProgress,
} from '../visual-engine.js';

export function getDiscreteAnimation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Propositional Logic and De Morgan's Laws (Animated Dual Logic Circuits)
  if (lessonId === 'propositional-logic-and-de-morgan') {
    return {
      title: bg ? 'Закон на Де Морган: ¬(P ∧ Q) ≡ (¬P) ∨ (¬Q)' : "De Morgan's Law: ¬(P ∧ Q) ≡ (¬P) ∨ (¬Q)",
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Пускаме всички 4 двойки (P, Q) през двете логически вериги.' : 'Feed all 4 input pairs (P, Q) through both logic circuits.' },
        { start: 0.5, label: bg ? 'За всяка комбинация изходите на ¬(P ∧ Q) и (¬P) ∨ (¬Q) съвпадат точно.' : 'For every input pair, ¬(P ∧ Q) and (¬P) ∨ (¬Q) emit identical truth values.' },
      ],
      draw(d, t) {
        const cases = [
          [1, 1],
          [1, 0],
          [0, 1],
          [0, 0],
        ];
        const idx = Math.min(3, Math.floor(t * 4));
        const local = (t * 4) % 1;
        const [P, Q] = cases[idx];
        const andVal = P && Q ? 1 : 0;
        const leftOut = andVal ? 0 : 1;
        const notP = P ? 0 : 1;
        const notQ = Q ? 0 : 1;
        const rightOut = notP || notQ ? 1 : 0;

        const wireColor = (v) => (v ? PALETTE.teal : PALETTE.copper);
        const pulse = easeInOutCubic(local);

        // Left circuit card: ¬(P ∧ Q)
        d.box(24, 24, 326, 232, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 10 });
        d.text('¬(P ∧ Q)', 187, 46, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        // Inputs P, Q
        d.box(42, 86, 52, 32, { fill: P ? PALETTE.tealSoft : PALETTE.copperSoft, stroke: wireColor(P), r: 7 });
        d.text(`P=${P}`, 68, 102, { size: 12, weight: '700', color: wireColor(P), mono: true });
        d.box(42, 162, 52, 32, { fill: Q ? PALETTE.tealSoft : PALETTE.copperSoft, stroke: wireColor(Q), r: 7 });
        d.text(`Q=${Q}`, 68, 178, { size: 12, weight: '700', color: wireColor(Q), mono: true });

        // Wires to AND gate
        d.line(94, 102, 146, 128, { color: wireColor(P), width: 2.4 });
        d.line(94, 178, 146, 152, { color: wireColor(Q), width: 2.4 });

        // AND gate box
        d.box(146, 114, 64, 52, { fill: '#ffffff', stroke: PALETTE.inkDark, lineWidth: 1.8, r: 8 });
        d.text('AND', 178, 134, { size: 11.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`∧ → ${andVal}`, 178, 152, { size: 11, weight: '700', color: wireColor(andVal), mono: true });

        // NOT gate + output
        d.line(210, 140, 236, 140, { color: wireColor(andVal), width: 2.4 });
        d.dot(244, 140, 10, '#ffffff', PALETTE.inkDark, 2);
        d.text('¬', 244, 140, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.arrow(254, 140, 282, 140, { color: wireColor(leftOut), width: 2.6, head: 7 });
        d.box(284, 120, 48, 40, { fill: leftOut ? PALETTE.tealSoft : PALETTE.copperSoft, stroke: wireColor(leftOut), lineWidth: 2, r: 8 });
        d.text(String(leftOut), 308, 140, { size: 16, weight: '800', color: wireColor(leftOut), mono: true });

        // Traveling pulses on left circuit
        if (pulse < 0.5) {
          const u = pulse * 2;
          d.dot(lerp(94, 146, u), lerp(102, 128, u), 4.5, wireColor(P), '#ffffff', 1.5);
          d.dot(lerp(94, 146, u), lerp(178, 152, u), 4.5, wireColor(Q), '#ffffff', 1.5);
        } else {
          const u = (pulse - 0.5) * 2;
          d.dot(lerp(210, 282, u), 140, 4.8, wireColor(leftOut), '#ffffff', 1.5);
        }

        // Right circuit card: (¬P) ∨ (¬Q)
        d.box(370, 24, 326, 232, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 10 });
        d.text('(¬P) ∨ (¬Q)', 533, 46, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(386, 86, 48, 32, { fill: P ? PALETTE.tealSoft : PALETTE.copperSoft, stroke: wireColor(P), r: 7 });
        d.text(`P=${P}`, 410, 102, { size: 11.5, weight: '700', color: wireColor(P), mono: true });
        d.box(386, 162, 48, 32, { fill: Q ? PALETTE.tealSoft : PALETTE.copperSoft, stroke: wireColor(Q), r: 7 });
        d.text(`Q=${Q}`, 410, 178, { size: 11.5, weight: '700', color: wireColor(Q), mono: true });

        // Two NOT bubbles
        d.line(434, 102, 464, 102, { color: wireColor(P), width: 2.2 });
        d.dot(474, 102, 11, '#ffffff', PALETTE.inkDark, 1.8);
        d.text('¬', 474, 102, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.line(485, 102, 536, 128, { color: wireColor(notP), width: 2.4 });

        d.line(434, 178, 464, 178, { color: wireColor(Q), width: 2.2 });
        d.dot(474, 178, 11, '#ffffff', PALETTE.inkDark, 1.8);
        d.text('¬', 474, 178, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.line(485, 178, 536, 152, { color: wireColor(notQ), width: 2.4 });

        // OR gate
        d.box(536, 114, 64, 52, { fill: '#ffffff', stroke: PALETTE.inkDark, lineWidth: 1.8, r: 8 });
        d.text('OR', 568, 134, { size: 11.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`∨ → ${rightOut}`, 568, 152, { size: 11, weight: '700', color: wireColor(rightOut), mono: true });

        d.arrow(600, 140, 628, 140, { color: wireColor(rightOut), width: 2.6, head: 7 });
        d.box(630, 120, 48, 40, { fill: rightOut ? PALETTE.tealSoft : PALETTE.copperSoft, stroke: wireColor(rightOut), lineWidth: 2, r: 8 });
        d.text(String(rightOut), 654, 140, { size: 16, weight: '800', color: wireColor(rightOut), mono: true });

        if (pulse < 0.5) {
          const u = pulse * 2;
          d.dot(lerp(485, 536, u), lerp(102, 128, u), 4.5, wireColor(notP), '#ffffff', 1.5);
          d.dot(lerp(485, 536, u), lerp(178, 152, u), 4.5, wireColor(notQ), '#ffffff', 1.5);
        } else {
          const u = (pulse - 0.5) * 2;
          d.dot(lerp(600, 628, u), 140, 4.8, wireColor(rightOut), '#ffffff', 1.5);
        }

        // Synchronized truth strip at bottom
        d.box(24, 270, 672, 48, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 10 });
        cases.forEach(([pv, qv], i) => {
          const out = !(pv && qv) ? 1 : 0;
          const cx = 112 + i * 165;
          const active = i === idx;
          d.box(cx - 72, 278, 144, 32, {
            fill: active ? PALETTE.inkDark : PALETTE.surface,
            stroke: active ? PALETTE.inkDark : PALETTE.grid,
            r: 7,
          });
          d.text(`(${pv},${qv}) → ${out} = ${out}`, cx, 294, {
            size: 11.5,
            weight: '700',
            color: active ? '#ffffff' : PALETTE.muted,
            mono: true,
          });
        });
      },
    };
  }

  // 2. Sets, Relations, and Functions (Injective / Surjective / Bijective Live Arrows)
  if (lessonId === 'sets-relations-and-functions') {
    return {
      title: bg ? 'Инекция, сюрекция и биекция между две множества' : 'Injection, Surjection, and Bijection between two sets',
      durationMs: 9600,
      phases: [
        { start: 0, label: bg ? 'Инекция: различните елементи от A отиват в различни елементи от B.' : 'Injection: distinct inputs in A always map to distinct outputs in B.' },
        { start: 0.34, label: bg ? 'Сюрекция: всеки елемент от B има поне един прообраз в A.' : 'Surjection: every target element in B is covered by at least one arrow.' },
        { start: 0.67, label: bg ? 'Биекция: точно 1-към-1 съответствие — съществува обратна функция f⁻¹.' : 'Bijection: exact 1-to-1 pairing — the inverse function f⁻¹ exists.' },
      ],
      draw(d, t) {
        const mode = t < 0.34 ? 0 : t < 0.67 ? 1 : 2;
        const local = mode === 0 ? phaseProgress(t, 0, 0.34) : mode === 1 ? phaseProgress(t, 0.34, 0.67) : phaseProgress(t, 0.67, 1);

        const configs = [
          {
            name: bg ? 'Инекция (1-към-1)' : 'Injective (One-to-one)',
            left: ['1', '2', '3'],
            right: ['a', 'b', 'c', 'd'],
            edges: [[0, 0], [1, 2], [2, 3]],
            accent: PALETTE.cobalt,
            soft: PALETTE.cobaltSoft,
            note: bg ? 'Няма сблъсък в B (елементът b е свободен)' : 'No collisions in B (element b stays unused)',
          },
          {
            name: bg ? 'Сюрекция (върху B)' : 'Surjective (Onto B)',
            left: ['1', '2', '3', '4'],
            right: ['a', 'b', 'c'],
            edges: [[0, 0], [1, 1], [2, 1], [3, 2]],
            accent: PALETTE.copper,
            soft: PALETTE.copperSoft,
            note: bg ? 'Целият образ B е покрит (2 и 3 сочат към b)' : 'All of B is covered (both 2 and 3 hit b)',
          },
          {
            name: bg ? 'Биекция (обратима)' : 'Bijective (Invertible)',
            left: ['1', '2', '3'],
            right: ['a', 'b', 'c'],
            edges: [[0, 1], [1, 2], [2, 0]],
            accent: PALETTE.teal,
            soft: PALETTE.tealSoft,
            note: bg ? 'Всяка стрелка се обръща еднозначно (f⁻¹)' : 'Every arrow reverses uniquely into f⁻¹',
          },
        ];

        const cfg = configs[mode];
        d.badge(cfg.name, 360, 34, { bg: cfg.soft, border: cfg.accent, color: cfg.accent, size: 13.5, h: 30 });

        // Left oval A & Right oval B
        d.box(122, 66, 130, 214, { fill: '#fbfcfe', stroke: PALETTE.inkDark, lineWidth: 1.8, r: 58 });
        d.text('A', 187, 86, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        d.box(468, 66, 130, 214, { fill: '#fbfcfe', stroke: cfg.accent, lineWidth: 1.8, r: 58 });
        d.text('B', 533, 86, { size: 14, weight: '800', color: cfg.accent, mono: true });

        const posY = (count, i) => 122 + (i * 124) / Math.max(1, count - 1);
        const leftPts = cfg.left.map((lbl, i) => ({ lbl, x: 187, y: posY(cfg.left.length, i) }));
        const rightPts = cfg.right.map((lbl, i) => ({ lbl, x: 533, y: posY(cfg.right.length, i) }));

        // Draw animated arrows
        cfg.edges.forEach(([u, v], idx) => {
          const p = easeOutCubic(clamp01((local - idx * 0.14) / 0.35));
          const x1 = leftPts[u].x + 22, y1 = leftPts[u].y;
          const x2 = rightPts[v].x - 22, y2 = rightPts[v].y;
          const ex = lerp(x1, x2, p);
          const ey = lerp(y1, y2, p);
          if (p > 0.02) {
            d.arrow(x1, y1, ex, ey, { color: cfg.accent, width: 2.5, head: 8 });
          }
          // Inverse arrows in Bijection mode
          if (mode === 2 && local > 0.55) {
            const invP = easeInOutCubic((local - 0.55) / 0.38);
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2 + 22;
            d.curveArrow(x2, y2 + 5, mx, my, lerp(x2, x1, invP), lerp(y2 + 5, y1 + 5, invP), {
              color: PALETTE.copper,
              width: 1.8,
              head: 7,
              dash: [4, 3],
              alpha: 0.85 * invP,
            });
          }
        });

        // Draw nodes on top
        leftPts.forEach((pt) => {
          d.dot(pt.x, pt.y, 16, '#ffffff', PALETTE.inkDark, 2);
          d.text(pt.lbl, pt.x, pt.y + 0.5, { size: 13, weight: '700', color: PALETTE.inkDark, mono: true });
        });
        const hitSet = new Set(cfg.edges.map(([, v]) => v));
        rightPts.forEach((pt, i) => {
          const hit = hitSet.has(i);
          d.dot(pt.x, pt.y, 16, hit ? cfg.soft : '#f3f4f7', hit ? cfg.accent : PALETTE.mutedLight, 2);
          d.text(pt.lbl, pt.x, pt.y + 0.5, { size: 13, weight: '700', color: hit ? cfg.accent : PALETTE.mutedLight, mono: true });
        });

        d.text(cfg.note, 360, 310, { size: 12.5, weight: '600', color: PALETTE.muted });
      },
    };
  }

  // 3. Mathematical Induction (Falling Domino Chain Reaction + Sum of Odd Numbers = n^2)
  if (lessonId === 'mathematical-induction') {
    return {
      title: bg ? 'Математическа индукция: база P(1) и верижна стъпка P(k) ⇒ P(k+1)' : 'Mathematical Induction: base P(1) and chain step P(k) ⇒ P(k+1)',
      durationMs: 8800,
      phases: [
        { start: 0, label: bg ? '1. База: проверяваме P(1) и бутаме първото домино.' : '1. Base case: verify P(1) and tip the very first domino.' },
        { start: 0.25, label: bg ? '2. Индуктивна стъпка: всяко падащо домино P(k) гарантирано бута P(k+1).' : '2. Inductive step: every falling domino P(k) reliably tips P(k+1).' },
        { start: 0.72, label: bg ? 'Всички естествени числа n получават свойството 1 + 3 + ... + (2n−1) = n².' : 'Every natural number n inherits the identity 1 + 3 + ... + (2n−1) = n².' },
      ],
      draw(d, t) {
        const count = 7;
        const baseY = 236;
        d.line(42, baseY, 456, baseY, { color: PALETTE.inkDark, width: 2.2 });

        // Force arrow pushing domino 1
        const pushP = easeOutCubic(phaseProgress(t, 0, 0.16));
        if (pushP > 0 && t < 0.35) {
          d.arrow(26, 152, lerp(36, 72, pushP), 152, { color: PALETTE.copper, width: 3, head: 9 });
          d.text(bg ? 'База' : 'Base', 48, 134, { size: 11, weight: '700', color: PALETTE.copperDark });
        }

        let fallenCount = 0;
        for (let i = 0; i < count; i++) {
          const x = 86 + i * 54;
          const startFall = 0.12 + i * 0.105;
          const fallP = easeInOutCubic(clamp01((t - startFall) / 0.18));
          if (fallP > 0.35) fallenCount = i + 1;
          const maxAngle = i === count - 1 ? 1.05 : 0.86;
          const ang = fallP * maxAngle;

          d.ctx.save();
          d.ctx.translate(x, baseY);
          d.ctx.rotate(ang);
          const col = fallP > 0.1 ? (i === 0 ? PALETTE.copper : PALETTE.teal) : PALETTE.inkDark;
          const fill = fallP > 0.1 ? (i === 0 ? PALETTE.copperSoft : PALETTE.tealSoft) : '#ffffff';
          d.box(-11, -86, 22, 86, { fill, stroke: col, lineWidth: 2, r: 5 });
          d.text(`P(${i + 1})`, 0, -44, { size: 9.5, weight: '800', color: col, mono: true });
          d.ctx.restore();
        }

        // Right panel: live geometric proof of 1 + 3 + ... + (2n-1) = n^2 matching fallen dominoes!
        d.box(482, 34, 214, 272, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 10 });
        const n = Math.max(1, Math.min(5, fallenCount));
        d.text(`n = ${n}`, 589, 58, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        const cell = 28;
        const ox = 589 - (5 * cell) / 2;
        const oy = 82;
        const layerColors = [PALETTE.copper, PALETTE.teal, PALETTE.cobalt, PALETTE.amber, PALETTE.inkDark];

        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            const layer = Math.max(r, c);
            const col = layerColors[layer % layerColors.length];
            d.box(ox + c * cell + 1.5, oy + r * cell + 1.5, cell - 3, cell - 3, {
              fill: layer === n - 1 ? col : `${col}30`,
              stroke: col,
              lineWidth: 1.3,
              r: 4,
            });
          }
        }

        const oddTerms = Array.from({ length: n }, (_, k) => 2 * k + 1).join('+');
        d.text(`${oddTerms} = ${n}² = ${n * n}`, 589, 252, { size: 12.5, weight: '700', color: PALETTE.teal, mono: true });
        d.text(bg ? 'Стъпка: + (2k + 1) L-слой' : 'Step: + (2k + 1) L-layer', 589, 280, { size: 11, weight: '600', color: PALETTE.muted });

        d.badge(bg ? 'P(1) ∧ ∀k (P(k) ⇒ P(k+1))  ⇒  ∀n P(n)' : 'P(1) ∧ ∀k (P(k) ⇒ P(k+1))  ⇒  ∀n P(n)', 250, 290, {
          bg: PALETTE.tealSoft,
          border: PALETTE.tealBorder,
          color: PALETTE.teal,
          mono: true,
          size: 11.5,
          h: 28,
        });
      },
    };
  }

  // 4. Proof by Contradiction (Assumption -> Deduction Chain -> Collision Wall -> Conclusion)
  if (lessonId === 'proof-techniques-contradiction') {
    return {
      title: bg ? 'Доказателство от противното: защо √2 е ирационално' : 'Proof by Contradiction: why √2 cannot be rational',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Допускаме противното: √2 = p/q в несъкратим вид (gcd(p, q) = 1).' : 'Assume the opposite: √2 = p/q in lowest terms (gcd(p, q) = 1).' },
        { start: 0.35, label: bg ? 'Логическите следствия показват, че и p, и q трябва да са четни!' : 'Strict algebra forces both p and q to be even!' },
        { start: 0.7, label: bg ? 'Сблъсък с допускането! Значи изходното твърдение √2 ∉ ℚ е доказано.' : 'Contradiction! Therefore the assumption fails and √2 ∉ ℚ is proved.' },
      ],
      draw(d, t) {
        const steps = [
          { x: 40, y: 74, w: 146, title: bg ? 'Допускане ¬T' : 'Assume ¬T', sub: '√2 = p/q, gcd=1' },
          { x: 222, y: 74, w: 132, title: 'p² = 2q²', sub: bg ? 'p е четно (2k)' : 'p is even (2k)' },
          { x: 390, y: 74, w: 132, title: '2k² = q²', sub: bg ? 'q е четно (2m)' : 'q is even (2m)' },
          { x: 558, y: 74, w: 128, title: '2 | gcd(p,q)', sub: bg ? 'ПРОТИВОРЕЧИЕ!' : 'CONTRADICTION!' },
        ];

        const pChain = phaseProgress(t, 0, 0.65);
        steps.forEach((st, i) => {
          const active = pChain >= i * 0.25;
          const isClash = i === 3;
          const fill = !active ? PALETTE.surface : isClash ? PALETTE.copperSoft : '#ffffff';
          const stroke = !active ? PALETTE.gridStrong : isClash ? PALETTE.copper : PALETTE.inkDark;
          d.box(st.x, st.y, st.w, 72, { fill, stroke, lineWidth: active ? 2 : 1.2, r: 10 });
          d.text(st.title, st.x + st.w / 2, st.y + 26, { size: 12.5, weight: '800', color: isClash && active ? PALETTE.copperDark : PALETTE.inkDark, mono: i > 0 && i < 3 });
          d.text(st.sub, st.x + st.w / 2, st.y + 50, { size: 11, weight: '600', color: isClash && active ? PALETTE.copperDark : PALETTE.muted });

          if (i < 3) {
            const segP = easeOutCubic(clamp01((pChain - i * 0.25) / 0.22));
            if (segP > 0.02) {
              const x1 = st.x + st.w + 4;
              const x2 = steps[i + 1].x - 4;
              d.arrow(x1, st.y + 36, lerp(x1, x2, segP), st.y + 36, { color: i === 2 ? PALETTE.copper : PALETTE.inkDark, width: 2.3, head: 8 });
            }
          }
        });

        // Bounce-back arc from Contradiction to Conclusion
        const bounceP = easeInOutCubic(phaseProgress(t, 0.68, 0.94));
        if (bounceP > 0.02) {
          // Cross out assumption box
          d.line(48, 82, 178, 138, { color: PALETTE.copper, width: 2.4, alpha: bounceP });
          d.line(178, 82, 48, 138, { color: PALETTE.copper, width: 2.4, alpha: bounceP });

          const endX = lerp(622, 360, bounceP);
          const endY = lerp(152, 224, bounceP);
          d.curveArrow(622, 152, 540, 222, endX, endY, { color: PALETTE.teal, width: 2.8, head: 9 });

          if (bounceP > 0.45) {
            const alpha = clamp01((bounceP - 0.45) / 0.45);
            d.ctx.save();
            d.ctx.globalAlpha = alpha;
            d.box(164, 218, 392, 76, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 2.2, r: 12 });
            d.text(bg ? 'Следователно допускането е невярно ⇒ √2 ∉ ℚ' : 'Therefore the assumption is false ⇒ √2 ∉ ℚ', 360, 248, {
              size: 14,
              weight: '800',
              color: PALETTE.teal,
            });
            d.text('((¬T) ⇒ ⊥)  ≡  T', 360, 274, { size: 12.5, weight: '700', color: PALETTE.inkDark, mono: true });
            d.ctx.restore();
          }
        }
      },
    };
  }

  // 5. Countability and Cantor's Diagonal Argument (Live Diagonal Bit-Flipper)
  if (lessonId === 'countability-and-cantor-diagonal') {
    return {
      title: bg ? 'Диагоналният метод на Кантор: построяване на пропуснато реално число' : "Cantor's Diagonal Argument: constructing a missing real number",
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Да допуснем, че сме изброили всички безкрайни двоични редици s₁, s₂, ...' : 'Suppose we listed every infinite binary sequence s₁, s₂, ...' },
        { start: 0.25, label: bg ? 'Стъпваме по главния диагонал и обръщаме всеки бит: 0 ↔ 1.' : 'Walk down the main diagonal and flip every single diagonal bit: 0 ↔ 1.' },
        { start: 0.82, label: bg ? 'Новата редица s* се различава от всяко sₙ поне на n-та позиция ⇒ ℝ е неизброимо!' : 'The new sequence s* differs from every sₙ at position n ⇒ ℝ is uncountable!' },
      ],
      draw(d, t) {
        const rows = [
          [0, 1, 0, 1, 1, 0],
          [1, 1, 0, 0, 1, 0],
          [0, 0, 1, 1, 0, 1],
          [1, 0, 1, 0, 1, 1],
          [0, 1, 1, 1, 0, 0],
          [1, 0, 0, 1, 1, 1],
        ];
        const scanP = phaseProgress(t, 0.14, 0.84);
        const revealed = Math.min(6, Math.floor(scanP * 6.4));
        const ox = 152, oy = 32, cw = 44, ch = 34;

        // Draw table rows
        rows.forEach((row, r) => {
          d.text(`s${r + 1} = 0.`, ox - 38, oy + r * ch + ch / 2, { size: 12.5, weight: '700', color: PALETTE.muted, mono: true });
          row.forEach((bit, c) => {
            const isDiag = r === c;
            const activeDiag = isDiag && r < revealed;
            const x = ox + c * cw;
            const y = oy + r * ch;
            d.box(x + 2, y + 2, cw - 4, ch - 4, {
              fill: activeDiag ? PALETTE.copperSoft : '#fbfcfe',
              stroke: activeDiag ? PALETTE.copper : PALETTE.grid,
              lineWidth: activeDiag ? 2 : 1,
              r: 6,
            });
            d.text(String(bit), x + cw / 2, y + ch / 2 + 0.5, {
              size: 13.5,
              weight: activeDiag ? '800' : '600',
              color: activeDiag ? PALETTE.copperDark : PALETTE.inkDark,
              mono: true,
            });
          });
          d.text('...', ox + 6 * cw + 18, oy + r * ch + ch / 2, { size: 13, weight: '600', color: PALETTE.mutedLight, mono: true });
        });

        // Right-side flip indicator + bottom constructed sequence s*
        d.box(464, 52, 224, 152, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 10 });
        d.text(bg ? 'Правило на обръщане' : 'Diagonal Flip Rule', 576, 76, { size: 12.5, weight: '700', color: PALETTE.inkDark });
        d.text('dₙ = 1 − sₙ,ₙ', 576, 102, { size: 14, weight: '800', color: PALETTE.copperDark, mono: true });
        if (revealed > 0) {
          const cur = Math.min(5, revealed - 1);
          const orig = rows[cur][cur];
          const flipped = 1 - orig;
          d.badge(`s${cur + 1},${cur + 1} = ${orig}  ↦  ${flipped}`, 576, 144, {
            bg: PALETTE.tealSoft,
            border: PALETTE.teal,
            color: PALETTE.teal,
            mono: true,
            size: 13,
            h: 32,
          });
          d.text(bg ? `Различава се от s${cur + 1}!` : `Guaranteed ≠ s${cur + 1}!`, 576, 182, { size: 11.5, weight: '700', color: PALETTE.teal });
        }

        // Constructed anti-diagonal row s*
        const sy = 258;
        d.text('s* = 0.', ox - 38, sy + 18, { size: 13, weight: '800', color: PALETTE.teal, mono: true });
        for (let c = 0; c < 6; c++) {
          const show = c < revealed;
          const x = ox + c * cw;
          const flipped = 1 - rows[c][c];
          d.box(x + 2, sy, cw - 4, 36, {
            fill: show ? PALETTE.tealSoft : PALETTE.surface,
            stroke: show ? PALETTE.teal : PALETTE.gridStrong,
            lineWidth: show ? 2 : 1,
            r: 7,
          });
          d.text(show ? String(flipped) : '?', x + cw / 2, sy + 18.5, {
            size: 14,
            weight: '800',
            color: show ? PALETTE.teal : PALETTE.mutedLight,
            mono: true,
          });
          if (show) {
            d.line(x + cw / 2, oy + c * ch + ch, x + cw / 2, sy - 2, { color: PALETTE.tealBorder, width: 1.4, dash: [3, 3] });
          }
        }
        d.text('...', ox + 6 * cw + 18, sy + 18, { size: 13, weight: '700', color: PALETTE.teal, mono: true });
        if (revealed === 6) {
          d.badge(bg ? 's* ∉ списъка ⇒ |ℝ| > |ℕ|' : 's* not in list ⇒ |ℝ| > |ℕ|', 576, 276, {
            bg: PALETTE.inkDark,
            border: PALETTE.inkDark,
            color: '#ffffff',
            mono: true,
            size: 12,
            h: 30,
          });
        }
      },
    };
  }

  // 6. Graphs and the Handshaking Lemma (Edge-to-Degree Energy Pulses)
  if (lessonId === 'graphs-and-handshaking-lemma') {
    return {
      title: bg ? 'Лема за ръкостисканията: всяко ребро добавя +2 към сбора на степените' : 'Handshaking Lemma: every edge contributes +2 to the degree sum',
      durationMs: 8800,
      phases: [
        { start: 0, label: bg ? 'Добавяме ребрата едно по едно между върховете на графа.' : 'Add edges one by one between the vertices of the graph.' },
        { start: 0.5, label: bg ? 'Всяко ребро изпраща по +1 към двата си края ⇒ ∑ deg(v) = 2|E|.' : 'Each edge sends +1 to both endpoints ⇒ ∑ deg(v) = 2|E|.' },
      ],
      draw(d, t) {
        const verts = [
          { id: 'A', x: 140, y: 92 },
          { id: 'B', x: 318, y: 74 },
          { id: 'C', x: 400, y: 186 },
          { id: 'D', x: 264, y: 274 },
          { id: 'E', x: 112, y: 222 },
        ];
        const edges = [
          [0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 4],
        ];
        const progressCount = t * edges.length;
        const activeCount = Math.min(edges.length, Math.floor(progressCount) + 1);
        const deg = [0, 0, 0, 0, 0];

        edges.forEach(([u, v], i) => {
          const p = clamp01(progressCount - i);
          if (p <= 0) {
            d.line(verts[u].x, verts[u].y, verts[v].x, verts[v].y, { color: PALETTE.grid, width: 1.5, dash: [4, 4] });
            return;
          }
          const isCurrent = i === activeCount - 1 && p < 1;
          d.line(verts[u].x, verts[u].y, verts[v].x, verts[v].y, {
            color: isCurrent ? PALETTE.copper : PALETTE.teal,
            width: isCurrent ? 3.2 : 2.2,
          });
          if (p >= 0.5) {
            deg[u]++;
            deg[v]++;
          }
          if (isCurrent) {
            const mx = (verts[u].x + verts[v].x) / 2;
            const my = (verts[u].y + verts[v].y) / 2;
            const q = easeOutCubic(p);
            d.dot(lerp(mx, verts[u].x, q), lerp(my, verts[u].y, q), 5.5, PALETTE.copper, '#ffffff', 1.5);
            d.dot(lerp(mx, verts[v].x, q), lerp(my, verts[v].y, q), 5.5, PALETTE.copper, '#ffffff', 1.5);
          }
        });

        verts.forEach((v, i) => {
          const isOdd = deg[i] % 2 === 1;
          d.dot(v.x, v.y, 20, isOdd ? PALETTE.copperSoft : PALETTE.tealSoft, isOdd ? PALETTE.copper : PALETTE.teal, 2.2);
          d.text(v.id, v.x, v.y - 5, { size: 12, weight: '800', color: PALETTE.inkDark });
          d.text(`d=${deg[i]}`, v.x, v.y + 9, { size: 10, weight: '700', color: isOdd ? PALETTE.copperDark : PALETTE.teal, mono: true });
        });

        const eDone = edges.filter((_, i) => clamp01(progressCount - i) >= 0.5).length;
        const sumDeg = deg.reduce((a, b) => a + b, 0);
        const oddCount = deg.filter((x) => x % 2 === 1).length;

        d.box(468, 56, 224, 224, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Жив баланс' : 'Live Degree Sum', 580, 84, { size: 13.5, weight: '800', color: PALETTE.inkDark });
        d.text(`|E| = ${eDone}`, 580, 120, { size: 15, weight: '700', color: PALETTE.copperDark, mono: true });
        d.text(`∑ deg(v) = ${deg.join('+')}`, 580, 152, { size: 12.5, weight: '700', color: PALETTE.muted, mono: true });
        d.badge(`∑ deg(v) = ${sumDeg} = 2 · ${eDone}`, 580, 192, {
          bg: PALETTE.tealSoft,
          border: PALETTE.teal,
          color: PALETTE.teal,
          mono: true,
          size: 13,
          h: 32,
        });
        d.text(bg ? `Нечетни върхове: ${oddCount} (винаги четно!)` : `Odd-degree vertices: ${oddCount} (always even!)`, 580, 242, {
          size: 11.5,
          weight: '700',
          color: PALETTE.inkDark,
        });
      },
    };
  }

  // 7. Trees and Spanning Trees (Kruskal MST Edge Builder with Cycle Rejection)
  if (lessonId === 'trees-and-spanning-trees') {
    return {
      title: bg ? 'Покриващо дърво (Крускал): n−1 ребра без нито един цикъл' : "Spanning Tree (Kruskal's algorithm): n−1 edges, zero cycles",
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Подреждаме ребрата по тегло и приемаме всяко, което не затваря цикъл.' : 'Inspect edges in ascending weight order and accept those forming no cycle.' },
        { start: 0.55, label: bg ? 'Реброто, което би създало цикъл, се отхвърля; финалът има точно n − 1 = 5 ребра.' : 'Cycle-forming edges are rejected; the finished spanning tree has n − 1 = 5 edges.' },
      ],
      draw(d, t) {
        const verts = [
          { id: 'A', x: 96, y: 102 },
          { id: 'B', x: 248, y: 74 },
          { id: 'C', x: 146, y: 248 },
          { id: 'D', x: 356, y: 126 },
          { id: 'E', x: 298, y: 258 },
          { id: 'F', x: 438, y: 222 },
        ];
        // Sorted by weight: accept 1, 2, 3, 4(AB), reject 5(BC cycle!), accept 4(DF)
        const steps = [
          { u: 1, v: 4, w: 1, accept: true },
          { u: 0, v: 2, w: 2, accept: true },
          { u: 1, v: 3, w: 3, accept: true },
          { u: 0, v: 1, w: 4, accept: true },
          { u: 1, v: 2, w: 5, accept: false }, // forms cycle A-B-C!
          { u: 3, v: 5, w: 4, accept: true },
        ];
        const extraEdges = [[2, 4, 6], [3, 4, 7], [4, 5, 8]];

        // Base dim network
        extraEdges.forEach(([u, v, w]) => {
          d.line(verts[u].x, verts[u].y, verts[v].x, verts[v].y, { color: PALETTE.grid, width: 1.5 });
          d.text(String(w), (verts[u].x + verts[v].x) / 2, (verts[u].y + verts[v].y) / 2 - 8, { size: 10, color: PALETTE.mutedLight, mono: true });
        });

        const curStep = Math.floor(t * steps.length);
        let acceptedCount = 0;
        let totalW = 0;

        steps.forEach((e, idx) => {
          const p = clamp01(t * steps.length - idx);
          const a = verts[e.u], b = verts[e.v];
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          if (p <= 0) {
            d.line(a.x, a.y, b.x, b.y, { color: PALETTE.gridStrong, width: 1.5, dash: [4, 4] });
            d.text(String(e.w), mx, my - 9, { size: 10.5, color: PALETTE.mutedLight, mono: true });
            return;
          }
          if (e.accept) {
            acceptedCount++;
            totalW += e.w;
            d.line(a.x, a.y, lerp(a.x, b.x, easeOutCubic(p)), lerp(a.y, b.y, easeOutCubic(p)), { color: PALETTE.teal, width: 3.4 });
            d.box(mx - 11, my - 11, 22, 22, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, r: 6 });
            d.text(String(e.w), mx, my + 0.5, { size: 11, weight: '800', color: PALETTE.teal, mono: true });
          } else {
            // Flash cycle rejection
            d.line(a.x, a.y, b.x, b.y, { color: PALETTE.copper, width: 2.5, dash: [6, 4], alpha: idx === curStep ? 1 : 0.4 });
            d.box(mx - 13, my - 11, 26, 22, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, r: 6 });
            d.text('×', mx, my + 0.5, { size: 13, weight: '800', color: PALETTE.copperDark });
          }
        });

        verts.forEach((v) => {
          d.dot(v.x, v.y, 17, '#ffffff', PALETTE.inkDark, 2.2);
          d.text(v.id, v.x, v.y + 0.5, { size: 12.5, weight: '800', color: PALETTE.inkDark });
        });

        // Summary panel
        d.box(486, 48, 206, 240, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Покриващо дърво' : 'Spanning Tree', 589, 76, { size: 13.5, weight: '800', color: PALETTE.inkDark });
        d.text(`n = 6`, 589, 108, { size: 13, weight: '700', color: PALETTE.muted, mono: true });
        d.badge(`${bg ? 'Ребра' : 'Edges'}: ${acceptedCount} / 5`, 589, 146, {
          bg: PALETTE.tealSoft,
          border: PALETTE.teal,
          color: PALETTE.teal,
          mono: true,
          size: 13,
          h: 30,
        });
        d.text(`${bg ? 'Общо тегло' : 'Total weight'}: ${totalW}`, 589, 188, { size: 13, weight: '700', color: PALETTE.inkDark, mono: true });
        d.text(curStep === 4 ? (bg ? 'BC прави цикъл → отхвърлено!' : 'BC closes a cycle → rejected!') : (bg ? 'Свързано и без цикли' : 'Connected & acyclic'), 589, 232, {
          size: 11.5,
          weight: '700',
          color: curStep === 4 ? PALETTE.copperDark : PALETTE.teal,
        });
      },
    };
  }

  // 8. Planar Graphs and Euler's Formula (V - E + F = 2 Invariant Builder)
  if (lessonId === 'planar-graphs-and-euler-formula') {
    return {
      title: bg ? 'Формула на Ойлер за планарни графи: V − E + F = 2 остава константа' : "Euler's Planar Formula: V − E + F = 2 stays invariant at every step",
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Добавянето на нов връх с ребро увеличава V и E с по 1 → разликата не се променя.' : 'Adding a new vertex with an edge increases V and E by 1 → V − E + F stays 2.' },
        { start: 0.5, label: bg ? 'Затварянето на цикъл увеличава E и броя на стените F с по 1 → пак V − E + F = 2!' : 'Closing a cycle increases E and face count F by 1 → still V − E + F = 2!' },
      ],
      draw(d, t) {
        const pts = [
          { x: 165, y: 170 }, // 0
          { x: 270, y: 80 },  // 1
          { x: 375, y: 170 }, // 2
          { x: 270, y: 260 }, // 3
        ];
        // Stages:
        // 0: V=1, E=0, F=1
        // 1: V=2, E=1, F=1 (0-1)
        // 2: V=3, E=2, F=1 (1-2)
        // 3: V=4, E=3, F=1 (2-3)
        // 4: V=4, E=4, F=2 (close 3-0 -> inner diamond face!)
        // 5: V=4, E=5, F=3 (diagonal 1-3 splits into 2 triangular faces!)
        const stage = Math.min(5, Math.floor(t * 6));
        const V = Math.min(4, stage + 1);
        const allEdges = [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]];
        const E = stage;
        const F = stage < 4 ? 1 : stage === 4 ? 2 : 3;

        // Outer face frame
        d.box(42, 34, 412, 272, { fill: '#f9fbfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Външна стена F₀' : 'Outer face F₀', 110, 56, { size: 11, weight: '600', color: PALETTE.muted });

        // Filled inner faces
        if (stage === 4) {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.moveTo(pts[0].x, pts[0].y);
          d.ctx.lineTo(pts[1].x, pts[1].y);
          d.ctx.lineTo(pts[2].x, pts[2].y);
          d.ctx.lineTo(pts[3].x, pts[3].y);
          d.ctx.closePath();
          d.ctx.fillStyle = PALETTE.tealSoft;
          d.ctx.fill();
          d.ctx.restore();
          d.text('F₁', 270, 170, { size: 15, weight: '800', color: PALETTE.teal });
        } else if (stage >= 5) {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.moveTo(pts[0].x, pts[0].y);
          d.ctx.lineTo(pts[1].x, pts[1].y);
          d.ctx.lineTo(pts[3].x, pts[3].y);
          d.ctx.closePath();
          d.ctx.fillStyle = PALETTE.tealSoft;
          d.ctx.fill();
          d.ctx.beginPath();
          d.ctx.moveTo(pts[2].x, pts[2].y);
          d.ctx.lineTo(pts[1].x, pts[1].y);
          d.ctx.lineTo(pts[3].x, pts[3].y);
          d.ctx.closePath();
          d.ctx.fillStyle = PALETTE.copperSoft;
          d.ctx.fill();
          d.ctx.restore();
          d.text('F₁', 230, 170, { size: 14, weight: '800', color: PALETTE.teal });
          d.text('F₂', 310, 170, { size: 14, weight: '800', color: PALETTE.copperDark });
        }

        // Edges
        for (let i = 0; i < E; i++) {
          const [u, v] = allEdges[i];
          const isNew = i === E - 1;
          d.line(pts[u].x, pts[u].y, pts[v].x, pts[v].y, {
            color: isNew ? PALETTE.copper : PALETTE.inkDark,
            width: isNew ? 3.2 : 2.4,
          });
        }

        // Vertices
        for (let i = 0; i < V; i++) {
          d.dot(pts[i].x, pts[i].y, 13, '#ffffff', PALETTE.inkDark, 2.4);
          d.text(`v${i + 1}`, pts[i].x, pts[i].y + 0.5, { size: 10.5, weight: '800', color: PALETTE.inkDark, mono: true });
        }

        // Live Euler invariant board
        d.box(478, 34, 214, 272, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Инвариант на Ойлер' : 'Euler Invariant', 585, 64, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        const rows = [
          { lbl: bg ? 'Върхове V' : 'Vertices V', val: V, col: PALETTE.inkDark },
          { lbl: bg ? 'Ребра E' : 'Edges E', val: E, col: PALETTE.copperDark },
          { lbl: bg ? 'Стени F' : 'Faces F', val: F, col: PALETTE.teal },
        ];
        rows.forEach((r, idx) => {
          const y = 104 + idx * 38;
          d.box(500, y - 14, 170, 30, { fill: '#ffffff', stroke: PALETTE.grid, r: 7 });
          d.text(r.lbl, 514, y + 1, { size: 12, weight: '600', color: PALETTE.muted, align: 'left' });
          d.text(String(r.val), 656, y + 1, { size: 14, weight: '800', color: r.col, align: 'right', mono: true });
        });

        d.badge(`${V} − ${E} + ${F} = 2`, 585, 244, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 15,
          h: 36,
        });
        d.text(stage < 4 ? (bg ? '+1 връх, +1 ребро' : '+1 vertex, +1 edge') : (bg ? '+1 ребро, +1 стена' : '+1 edge, +1 face'), 585, 282, {
          size: 11.5,
          weight: '700',
          color: PALETTE.teal,
        });
      },
    };
  }

  // 9. Graph Coloring and Chromatic Number (Wheel Graph W5 Minimal 4-Coloring)
  if (lessonId === 'graph-coloring-and-chromatic-number') {
    return {
      title: bg ? 'Оцветяване на граф: съседните върхове никога нямат един и същи цвят' : 'Graph Coloring: adjacent vertices never share the same color',
      durationMs: 8800,
      phases: [
        { start: 0, label: bg ? 'Оцветяваме външния 5-цикъл: нечетният цикъл изисква минимум 3 цвята.' : 'Color the outer 5-cycle: an odd cycle always needs at least 3 colors.' },
        { start: 0.62, label: bg ? 'Централният връх е съседен на всички 5 → нужен е 4-ти цвят (χ = 4).' : 'The center hub touches all 5 outer vertices → a 4th color is required (χ = 4).' },
      ],
      draw(d, t) {
        const cx = 248, cy = 172, R = 110;
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
          pts.push({ x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang), id: `v${i + 1}` });
        }
        pts.push({ x: cx, y: cy, id: 'c' });

        const edges = [
          [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
          [5, 0], [5, 1], [5, 2], [5, 3], [5, 4],
        ];
        const palette = [PALETTE.copper, PALETTE.teal, PALETTE.cobalt, PALETTE.amber];
        const assign = [0, 1, 0, 1, 2, 3]; // valid 4-coloring of W5
        const coloredCount = Math.min(6, Math.floor(t * 7));

        edges.forEach(([u, v]) => {
          d.line(pts[u].x, pts[u].y, pts[v].x, pts[v].y, { color: PALETTE.gridStrong, width: 2.2 });
        });

        pts.forEach((pt, i) => {
          const colored = i < coloredCount;
          const col = colored ? palette[assign[i]] : '#ffffff';
          const stroke = colored ? col : PALETTE.inkDark;
          d.dot(pt.x, pt.y, i === 5 ? 21 : 19, col, stroke, 2.2);
          d.text(pt.id, pt.x, pt.y + 0.5, { size: 12, weight: '800', color: colored ? '#ffffff' : PALETTE.inkDark, mono: true });
        });

        // Right panel showing palette slots used
        d.box(446, 44, 244, 252, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Хроматично число χ(W₅)' : 'Chromatic Number χ(W₅)', 568, 72, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        const usedColors = new Set(assign.slice(0, coloredCount));
        const names = bg ? ['Цвят 1 (мед)', 'Цвят 2 (тюркоаз)', 'Цвят 3 (синьо)', 'Цвят 4 (кехлибар)'] : ['Color 1 (copper)', 'Color 2 (teal)', 'Color 3 (cobalt)', 'Color 4 (amber)'];
        palette.forEach((c, idx) => {
          const y = 108 + idx * 34;
          const active = usedColors.has(idx);
          d.dot(476, y, 8, active ? c : PALETTE.grid, active ? c : PALETTE.mutedLight, 1.5);
          d.text(names[idx], 496, y + 0.5, { size: 12, weight: active ? '700' : '500', color: active ? PALETTE.inkDark : PALETTE.mutedLight, align: 'left' });
        });

        d.badge(`χ(W₅) = ${Math.max(1, usedColors.size)}${coloredCount === 6 ? ' (min)' : ''}`, 568, 258, {
          bg: coloredCount === 6 ? PALETTE.tealSoft : PALETTE.surface,
          border: coloredCount === 6 ? PALETTE.teal : PALETTE.gridStrong,
          color: coloredCount === 6 ? PALETTE.teal : PALETTE.inkDark,
          mono: true,
          size: 13.5,
          h: 32,
        });
      },
    };
  }

  // 10. Bipartite Graphs and Matchings (Augmenting Path Flip to Perfect Matching)
  if (lessonId === 'bipartite-graphs-and-matchings') {
    return {
      title: bg ? 'Двуделен граф: увеличаващ път вдига съчетанието от 3 на 4' : 'Bipartite Matching: an augmenting path grows matching size from 3 to 4',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Текущо съчетание (тюркоаз): 3 двойки, върховете u₄ и v₄ са свободни.' : 'Initial matching (teal): 3 pairs, while u₄ and v₄ remain unmatched.' },
        { start: 0.35, label: bg ? 'Откриваме редуващ се увеличаващ път u₄ → v₃ → u₃ → v₄.' : 'Discover an alternating augmenting path u₄ → v₃ → u₃ → v₄.' },
        { start: 0.72, label: bg ? 'Обръщаме ребрата по пътя → постигаме пълно съчетание с размер 4!' : 'Flip edges along the path → achieve a perfect matching of size 4!' },
      ],
      draw(d, t) {
        const left = [0, 1, 2, 3].map((i) => ({ id: `u${i + 1}`, x: 186, y: 74 + i * 66 }));
        const right = [0, 1, 2, 3].map((i) => ({ id: `v${i + 1}`, x: 432, y: 74 + i * 66 }));

        // All graph edges
        const allEdges = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 2]];
        allEdges.forEach(([u, v]) => {
          d.line(left[u].x, left[u].y, right[v].x, right[v].y, { color: PALETTE.gridStrong, width: 1.6 });
        });

        const flipped = t >= 0.72;
        const showPath = t >= 0.34 && t < 0.72;

        // Matching edges
        const matchEdges = flipped
          ? [[0, 0], [1, 1], [2, 3], [3, 2]]
          : [[0, 0], [1, 1], [2, 2]];

        matchEdges.forEach(([u, v]) => {
          d.line(left[u].x, left[u].y, right[v].x, right[v].y, { color: PALETTE.teal, width: 3.8 });
        });

        // Augmenting path highlight: u4(3) -> v3(2) -> u3(2) -> v4(3)
        if (showPath) {
          const p = easeInOutCubic(phaseProgress(t, 0.34, 0.68));
          const pathPts = [left[3], right[2], left[2], right[3]];
          for (let i = 0; i < 3; i++) {
            const segP = clamp01(p * 3 - i);
            if (segP > 0) {
              d.arrow(
                pathPts[i].x,
                pathPts[i].y,
                lerp(pathPts[i].x, pathPts[i + 1].x, segP),
                lerp(pathPts[i].y, pathPts[i + 1].y, segP),
                { color: PALETTE.copper, width: 3.2, head: 9, dash: i === 1 ? [6, 4] : null }
              );
            }
          }
        }

        // Draw partitions
        d.text('U', 186, 36, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('V', 432, 36, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        left.forEach((n, i) => {
          const free = !flipped && i === 3;
          d.dot(n.x, n.y, 17, free ? PALETTE.copperSoft : PALETTE.tealSoft, free ? PALETTE.copper : PALETTE.teal, 2.2);
          d.text(n.id, n.x, n.y + 0.5, { size: 12, weight: '800', color: free ? PALETTE.copperDark : PALETTE.teal, mono: true });
        });
        right.forEach((n, i) => {
          const free = !flipped && i === 3;
          d.dot(n.x, n.y, 17, free ? PALETTE.copperSoft : PALETTE.tealSoft, free ? PALETTE.copper : PALETTE.teal, 2.2);
          d.text(n.id, n.x, n.y + 0.5, { size: 12, weight: '800', color: free ? PALETTE.copperDark : PALETTE.teal, mono: true });
        });

        // Status panel
        d.box(496, 62, 198, 206, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Теорема на Хол' : "Hall's Condition", 595, 92, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text('|N(S)| ≥ |S|', 595, 120, { size: 13.5, weight: '700', color: PALETTE.teal, mono: true });
        d.badge(`|M| = ${flipped ? 4 : 3} / 4`, 595, 166, {
          bg: flipped ? PALETTE.tealSoft : PALETTE.copperSoft,
          border: flipped ? PALETTE.teal : PALETTE.copper,
          color: flipped ? PALETTE.teal : PALETTE.copperDark,
          mono: true,
          size: 15,
          h: 34,
        });
        d.text(flipped ? (bg ? 'Пълно съчетание!' : 'Perfect matching!') : (bg ? 'Увеличаваме |M|...' : 'Augmenting |M|...'), 595, 224, {
          size: 12,
          weight: '700',
          color: flipped ? PALETTE.teal : PALETTE.copperDark,
        });
      },
    };
  }

  // 11. Shortest Paths and Dijkstra's Algorithm (Priority Wave + Edge Relaxation)
  if (lessonId === 'shortest-paths-and-dijkstra') {
    return {
      title: bg ? 'Алгоритъм на Дейкстра: най-кратък път от A до F' : "Dijkstra's Algorithm: shortest path wave from A to F",
      durationMs: 9600,
      phases: [
        { start: 0, label: bg ? 'Започваме от A (d = 0) и фиксираме най-близкия непосетен връх на всяка стъпка.' : 'Start at A (d = 0) and settle the closest unvisited vertex at each step.' },
        { start: 0.45, label: bg ? 'Релаксацията намира по-кратък маршрут A → C → B (3 < 4) и обновява разстоянието.' : 'Relaxation finds a shorter route A → C → B (3 < 4) and improves the label.' },
        { start: 0.8, label: bg ? 'Оптимален път: A → C → B → D → E → F с общо тегло 13.' : 'Optimal shortest path: A → C → B → D → E → F with total cost 13.' },
      ],
      draw(d, t) {
        const nodes = [
          { id: 'A', x: 78, y: 170 },
          { id: 'B', x: 204, y: 84 },
          { id: 'C', x: 204, y: 256 },
          { id: 'D', x: 350, y: 84 },
          { id: 'E', x: 350, y: 256 },
          { id: 'F', x: 472, y: 170 },
        ];
        const edges = [
          [0, 1, 4], [0, 2, 2], [2, 1, 1], [1, 3, 5], [2, 4, 10], [3, 4, 2], [3, 5, 6], [4, 5, 3],
        ];
        // Snapshots at step 0..6
        const states = [
          { settled: [0], dist: ['0', '4', '2', '∞', '∞', '∞'] },
          { settled: [0, 2], dist: ['0', '3', '2', '∞', '12', '∞'] },
          { settled: [0, 2, 1], dist: ['0', '3', '2', '8', '12', '∞'] },
          { settled: [0, 2, 1, 3], dist: ['0', '3', '2', '8', '10', '14'] },
          { settled: [0, 2, 1, 3, 4], dist: ['0', '3', '2', '8', '10', '13'] },
          { settled: [0, 2, 1, 3, 4, 5], dist: ['0', '3', '2', '8', '10', '13'] },
        ];
        const step = Math.min(5, Math.floor(t * 6));
        const st = states[step];
        const settledSet = new Set(st.settled);
        const optPathEdges = new Set(['0-2', '2-1', '1-3', '3-4', '4-5']);

        edges.forEach(([u, v, w]) => {
          const key = `${u}-${v}`;
          const isFinal = step === 5 && optPathEdges.has(key);
          const mx = (nodes[u].x + nodes[v].x) / 2;
          const my = (nodes[u].y + nodes[v].y) / 2;
          d.line(nodes[u].x, nodes[u].y, nodes[v].x, nodes[v].y, {
            color: isFinal ? PALETTE.teal : PALETTE.gridStrong,
            width: isFinal ? 4 : 2,
          });
          d.box(mx - 12, my - 10, 24, 20, { fill: '#ffffff', stroke: isFinal ? PALETTE.teal : PALETTE.grid, r: 5 });
          d.text(String(w), mx, my + 0.5, { size: 10.5, weight: '700', color: isFinal ? PALETTE.teal : PALETTE.muted, mono: true });
        });

        // Animated pulse ring on newly settled node
        const newest = st.settled[st.settled.length - 1];
        const pulse = (t * 6) % 1;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(nodes[newest].x, nodes[newest].y, 22 + pulse * 18, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2;
        d.ctx.globalAlpha = 1 - pulse;
        d.ctx.stroke();
        d.ctx.restore();

        nodes.forEach((n, i) => {
          const isSet = settledSet.has(i);
          d.dot(n.x, n.y, 21, isSet ? PALETTE.tealSoft : '#ffffff', isSet ? PALETTE.teal : PALETTE.inkDark, 2.3);
          d.text(n.id, n.x, n.y - 5, { size: 12, weight: '800', color: PALETTE.inkDark });
          d.text(st.dist[i], n.x, n.y + 9, { size: 10.5, weight: '700', color: isSet ? PALETTE.teal : PALETTE.copperDark, mono: true });
        });

        d.box(518, 44, 176, 250, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Фиксирани' : 'Settled Set', 606, 72, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text(st.settled.map((i) => nodes[i].id).join(' → '), 606, 102, { size: 12, weight: '700', color: PALETTE.teal, mono: true });
        d.text(bg ? 'Текуща цел d(F):' : 'Current d(F):', 606, 148, { size: 12, weight: '600', color: PALETTE.muted });
        d.badge(st.dist[5], 606, 184, {
          bg: step === 5 ? PALETTE.tealSoft : PALETTE.copperSoft,
          border: step === 5 ? PALETTE.teal : PALETTE.copper,
          color: step === 5 ? PALETTE.teal : PALETTE.copperDark,
          mono: true,
          size: 16,
          h: 34,
        });
        d.text(step === 5 ? 'A→C→B→D→E→F' : bg ? 'Релаксация...' : 'Relaxing...', 606, 238, {
          size: 11.5,
          weight: '700',
          color: step === 5 ? PALETTE.teal : PALETTE.muted,
          mono: step === 5,
        });
      },
    };
  }

  // 12. Chinese Remainder Theorem (Dual Synchronized Modular Clocks)
  if (lessonId === 'chinese-remainder-theorem') {
    return {
      title: bg ? 'Китайска теорема за остатъците: два синхронизирани модулни часовника' : 'Chinese Remainder Theorem: two synchronized modular clocks',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Докато x расте, стрелките се въртят с периоди 3 и 5 (gcd(3, 5) = 1).' : 'As x increases, the hands rotate with coprime periods 3 and 5.' },
        { start: 0.52, label: bg ? 'При x = 8 двете стрелки едновременно уцелват 2 (mod 3) и 3 (mod 5)!' : 'At x = 8 both hands hit 2 (mod 3) and 3 (mod 5) simultaneously!' },
      ],
      draw(d, t) {
        // Sweep x smoothly from 0 to 14, pausing briefly around x = 8!
        const xFloat = t < 0.5 ? lerp(0, 8, easeInOutCubic(t / 0.5)) : t < 0.72 ? 8 : lerp(8, 14.8, (t - 0.72) / 0.28);
        const xInt = Math.round(xFloat) % 15;
        const matched = xInt === 8;

        const drawClock = (cx, cy, R, mod, target, title) => {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
          d.ctx.fillStyle = matched ? PALETTE.tealSoft : '#fbfcfe';
          d.ctx.fill();
          d.ctx.strokeStyle = matched ? PALETTE.teal : PALETTE.gridStrong;
          d.ctx.lineWidth = matched ? 2.6 : 1.8;
          d.ctx.stroke();
          d.ctx.restore();

          for (let k = 0; k < mod; k++) {
            const ang = -Math.PI / 2 + (k * Math.PI * 2) / mod;
            const px = cx + (R - 22) * Math.cos(ang);
            const py = cy + (R - 22) * Math.sin(ang);
            const isTgt = k === target;
            if (isTgt) {
              d.dot(px, py, 14, PALETTE.copperSoft, PALETTE.copper, 2);
            }
            d.text(String(k), px, py + 0.5, { size: 13, weight: '800', color: isTgt ? PALETTE.copperDark : PALETTE.inkDark, mono: true });
          }

          const handAng = -Math.PI / 2 + ((xFloat % mod) * Math.PI * 2) / mod;
          d.arrow(cx, cy, cx + (R - 42) * Math.cos(handAng), cy + (R - 42) * Math.sin(handAng), {
            color: matched ? PALETTE.teal : PALETTE.inkDark,
            width: 3.4,
            head: 9,
          });
          d.dot(cx, cy, 5, PALETTE.inkDark, '#ffffff', 1.5);
          d.text(title, cx, cy + R + 22, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });
        };

        drawClock(186, 148, 92, 3, 2, 'x ≡ 2 (mod 3)');
        drawClock(534, 148, 92, 5, 3, 'x ≡ 3 (mod 5)');

        // Center live counter
        d.box(306, 94, 108, 106, { fill: matched ? PALETTE.tealSoft : '#ffffff', stroke: matched ? PALETTE.teal : PALETTE.inkDark, lineWidth: 2, r: 12 });
        d.text('x =', 360, 118, { size: 12, weight: '700', color: PALETTE.muted, mono: true });
        d.text(String(xInt), 360, 152, { size: 28, weight: '800', color: matched ? PALETTE.teal : PALETTE.inkDark, mono: true });
        d.text(matched ? (bg ? 'СЪВПАДЕНИЕ!' : 'EXACT HIT!') : 'mod 15', 360, 184, { size: 10.5, weight: '800', color: matched ? PALETTE.teal : PALETTE.muted, mono: !matched });

        d.badge(bg ? 'Единствено решение: x ≡ 8 (mod 3·5 = 15)' : 'Unique solution: x ≡ 8 (mod 3·5 = 15)', 360, 306, {
          bg: matched ? PALETTE.tealSoft : PALETTE.surface,
          border: matched ? PALETTE.teal : PALETTE.gridStrong,
          color: matched ? PALETTE.teal : PALETTE.inkDark,
          mono: true,
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 13. Fermat's Little Theorem (Modular Star Polygon of 3^k mod 7)
  if (lessonId === 'fermats-little-theorem') {
    return {
      title: bg ? 'Малка теорема на Ферма: цикълът на степените 3ᵏ mod 7 се връща в 1' : "Fermat's Little Theorem: powers 3ᵏ mod 7 return to 1 at step p − 1",
      durationMs: 8800,
      phases: [
        { start: 0, label: bg ? 'Умножаваме последователно по 3 (mod 7): 1 → 3 → 2 → 6 → 4 → 5.' : 'Multiply repeatedly by 3 (mod 7): 1 → 3 → 2 → 6 → 4 → 5.' },
        { start: 0.72, label: bg ? 'На стъпка p − 1 = 6 звездата винаги се затваря точно в 1: 3⁶ ≡ 1 (mod 7)!' : 'At step p − 1 = 6 the star closes back onto 1: 3⁶ ≡ 1 (mod 7)!' },
      ],
      draw(d, t) {
        const cx = 224, cy = 172, R = 116;
        const p = 7;
        const pts = Array.from({ length: p }, (_, k) => {
          const ang = -Math.PI / 2 + (k * Math.PI * 2) / p;
          return { k, x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 1.6;
        d.ctx.stroke();
        d.ctx.restore();

        const seq = [1, 3, 2, 6, 4, 5, 1]; // 3^0 .. 3^6 mod 7
        const stepsFloat = t * 6.5;

        for (let i = 0; i < 6; i++) {
          const segP = easeOutCubic(clamp01(stepsFloat - i));
          if (segP <= 0) continue;
          const a = pts[seq[i]];
          const b = pts[seq[i + 1]];
          const isLast = i === 5;
          d.arrow(a.x, a.y, lerp(a.x, b.x, segP), lerp(a.y, b.y, segP), {
            color: isLast ? PALETTE.teal : PALETTE.copper,
            width: isLast ? 3.2 : 2.3,
            head: 8,
          });
        }

        pts.forEach((pt) => {
          const isZero = pt.k === 0;
          const isOne = pt.k === 1;
          d.dot(pt.x, pt.y, 16, isOne ? PALETTE.tealSoft : isZero ? PALETTE.surface : '#ffffff', isOne ? PALETTE.teal : isZero ? PALETTE.mutedLight : PALETTE.inkDark, 2);
          d.text(String(pt.k), pt.x, pt.y + 0.5, { size: 13, weight: '800', color: isOne ? PALETTE.teal : isZero ? PALETTE.mutedLight : PALETTE.inkDark, mono: true });
        });

        // Right-hand power table
        d.box(406, 36, 286, 270, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text('p = 7,  a = 3', 549, 64, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });
        for (let k = 1; k <= 6; k++) {
          const done = stepsFloat >= k - 0.1;
          const y = 96 + (k - 1) * 28;
          d.text(`3^${k} ≡ ${seq[k]} (mod 7)`, 549, y, {
            size: 13,
            weight: k === 6 ? '800' : '600',
            color: !done ? PALETTE.mutedLight : k === 6 ? PALETTE.teal : PALETTE.inkDark,
            mono: true,
          });
        }
        d.badge('a^(p−1) ≡ 1 (mod p)', 549, 276, {
          bg: stepsFloat >= 5.8 ? PALETTE.tealSoft : PALETTE.surface,
          border: stepsFloat >= 5.8 ? PALETTE.teal : PALETTE.gridStrong,
          color: stepsFloat >= 5.8 ? PALETTE.teal : PALETTE.muted,
          mono: true,
          size: 13,
          h: 30,
        });
      },
    };
  }

  // 14. Algorithmic Complexity and Binary Search (Live Halving + O(log n) vs O(n))
  if (lessonId === 'algorithmic-complexity-and-binary-search') {
    return {
      title: bg ? 'Двоично търсене: всяко сравнение отрязва половината масив O(log₂ n)' : 'Binary Search: every comparison eliminates half the array O(log₂ n)',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Търсим 23 в сортиран масив: проверяваме средата и отхвърляме лявата половина.' : 'Search for 23 in a sorted array: check the midpoint and discard the left half.' },
        { start: 0.45, label: bg ? 'Интервалът [L, R] се свива наполовина на всяка стъпка.' : 'The search interval [L, R] halves at every single step.' },
        { start: 0.78, label: bg ? 'Намерено за само 3 стъпки! Логаритмичният растеж O(log n) бие линейния O(n).' : 'Found in just 3 steps! Logarithmic O(log n) dramatically beats linear O(n).' },
      ],
      draw(d, t) {
        const arr = [2, 5, 8, 12, 16, 19, 23, 27, 31, 35, 39, 44, 48, 52, 57, 61];
        const steps = [
          { L: 0, R: 15, M: 7 },  // 27 > 23 -> go left
          { L: 0, R: 6, M: 3 },   // 12 < 23 -> go right
          { L: 4, R: 6, M: 5 },   // 19 < 23 -> go right
          { L: 6, R: 6, M: 6 },   // 23 == 23 FOUND!
        ];
        const sIdx = Math.min(3, Math.floor(t * 4.2));
        const st = steps[sIdx];
        const found = sIdx === 3;

        d.text(bg ? 'Търсим: 23' : 'Target: 23', 100, 34, { size: 13.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`${bg ? 'Стъпка' : 'Step'} ${sIdx + 1}  |  [L=${st.L}, R=${st.R}]  →  mid=${st.M}`, 446, 34, { size: 12.5, weight: '700', color: PALETTE.inkDark, mono: true });

        // Array cells
        const cw = 40, startX = 40, cy = 62;
        arr.forEach((v, i) => {
          const inRange = i >= st.L && i <= st.R;
          const isMid = i === st.M;
          const x = startX + i * cw;
          d.box(x + 2, cy, cw - 4, 42, {
            fill: isMid ? (found ? PALETTE.tealSoft : PALETTE.copperSoft) : inRange ? '#ffffff' : PALETTE.surface,
            stroke: isMid ? (found ? PALETTE.teal : PALETTE.copper) : inRange ? PALETTE.inkDark : PALETTE.grid,
            lineWidth: isMid ? 2.4 : inRange ? 1.4 : 1,
            r: 6,
          });
          d.text(String(v), x + cw / 2, cy + 21.5, {
            size: 12,
            weight: isMid ? '800' : '600',
            color: isMid ? (found ? PALETTE.teal : PALETTE.copperDark) : inRange ? PALETTE.inkDark : PALETTE.mutedLight,
            mono: true,
          });
        });

        // Bottom: O(n) vs O(log n) growth chart
        const plane = d.gridPlane({ x: 58, y: 132, w: 604, h: 176 }, [0, 32], [0, 32], { stepX: 8, stepY: 8, labelX: 'n', labelY: 'ops' });
        const revealX = lerp(2, 32, easeOutCubic(clamp01(t * 1.15)));
        d.plotFn(plane, (x) => x, { color: PALETTE.copper, width: 2.4, xMin: 1, xMax: revealX });
        d.plotFn(plane, (x) => Math.log2(Math.max(1, x)), { color: PALETTE.teal, width: 3, xMin: 1, xMax: revealX });

        d.badge('O(n)', plane.toX(25), plane.toY(27), { bg: PALETTE.copperSoft, border: PALETTE.copper, color: PALETTE.copperDark, mono: true, size: 11.5, h: 24 });
        d.badge('O(log₂ n)', plane.toX(25), plane.toY(8), { bg: PALETTE.tealSoft, border: PALETTE.teal, color: PALETTE.teal, mono: true, size: 11.5, h: 24 });
      },
    };
  }

  // 15. Euler's Totient and RSA Cryptography (Public Lock -> Open Channel -> Private Key)
  if (lessonId === 'euler-totient-and-rsa') {
    return {
      title: bg ? 'RSA криптография: публично заключване e и частно отключване d (mod n)' : 'RSA Cryptography: public encryption e and private decryption d (mod n)',
      durationMs: 9600,
      phases: [
        { start: 0, label: bg ? 'Алиса шифрира m = 9 с публичния ключ (e = 3, n = 55): c = 9³ mod 55 = 14.' : 'Alice encrypts m = 9 with public key (e = 3, n = 55): c = 9³ mod 55 = 14.' },
        { start: 0.36, label: bg ? 'Шифротекстът c = 14 пътува по открита мрежа — без p и q никой не намира d.' : 'Ciphertext c = 14 crosses the public channel — without p and q, d stays hidden.' },
        { start: 0.68, label: bg ? 'Боб използва φ(55) = 40 и d = 27: 14²⁷ mod 55 = 9 — съобщението е възстановено!' : 'Bob uses φ(55) = 40 and d = 27: 14²⁷ mod 55 = 9 — original message restored!' },
      ],
      draw(d, t) {
        // Alice card
        d.box(26, 46, 174, 210, { fill: '#fbfcfe', stroke: PALETTE.inkDark, lineWidth: 1.8, r: 12 });
        d.text(bg ? 'Алиса (Подател)' : 'Alice (Sender)', 113, 72, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.badge('m = 9', 113, 112, { bg: PALETTE.tealSoft, border: PALETTE.teal, color: PALETTE.teal, mono: true, size: 14, h: 30 });
        d.text(bg ? 'Публичен ключ' : 'Public key', 113, 152, { size: 11, weight: '700', color: PALETTE.muted });
        d.text('e = 3, n = 55', 113, 172, { size: 12, weight: '700', color: PALETTE.copperDark, mono: true });
        d.text('c = 9³ mod 55 = 14', 113, 218, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });

        // Bob card
        d.box(520, 46, 174, 210, { fill: '#fbfcfe', stroke: PALETTE.teal, lineWidth: 1.8, r: 12 });
        d.text(bg ? 'Боб (Получател)' : 'Bob (Receiver)', 607, 72, { size: 13, weight: '800', color: PALETTE.teal });
        d.text('p = 5, q = 11', 607, 102, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });
        d.text('φ(55) = 4·10 = 40', 607, 124, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });
        d.text(bg ? 'Частен ключ d = 27' : 'Private key d = 27', 607, 154, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        const decoded = t >= 0.72;
        d.badge(decoded ? '14²⁷ ≡ 9 (mod 55)' : 'c = ?', 607, 206, {
          bg: decoded ? PALETTE.tealSoft : PALETTE.surface,
          border: decoded ? PALETTE.teal : PALETTE.gridStrong,
          color: decoded ? PALETTE.teal : PALETTE.muted,
          mono: true,
          size: 12,
          h: 32,
        });

        // Open channel line
        d.line(204, 150, 516, 150, { color: PALETTE.gridStrong, width: 2.2, dash: [6, 5] });
        d.text(bg ? 'Открит канал (слушател вижда само c = 14)' : 'Public channel (eavesdropper sees only c = 14)', 360, 120, { size: 11, weight: '600', color: PALETTE.muted });

        // Moving encrypted packet
        const travelP = easeInOutCubic(phaseProgress(t, 0.25, 0.7));
        if (t >= 0.2) {
          const px = lerp(246, 474, travelP);
          d.box(px - 36, 132, 72, 36, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 2, r: 8 });
          d.text('c = 14', px, 150.5, { size: 13, weight: '800', color: PALETTE.copperDark, mono: true });
        }

        // Bottom Euler identity
        d.badge('e · d = 3 · 27 = 81 ≡ 1 (mod φ(55)=40)   ⇒   (mᵉ)ᵈ ≡ m (mod n)', 360, 296, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 11.5,
          h: 30,
        });
      },
    };
  }

  // 16. Dynamic Programming and Divide-and-Conquer (Recursion Tree vs Memoization Table)
  if (lessonId === 'dynamic-programming-and-divide-and-conquer') {
    return {
      title: bg ? 'Динамично програмиране: таблица O(n) вместо повтаряща се рекурсия O(2ⁿ)' : 'Dynamic Programming: O(n) table instead of redundant O(2ⁿ) recursion',
      durationMs: 9200,
      phases: [
        { start: 0, label: bg ? 'Наивната рекурсия пресмята F(2) и F(3) многократно — експоненциален взрив.' : 'Naive recursion recomputes F(2) and F(3) over and over — exponential blow-up.' },
        { start: 0.45, label: bg ? 'Динамичното програмиране пази всяка подзадача веднъж и строи dp[i] = dp[i−1] + dp[i−2].' : 'Dynamic programming stores each subproblem once: dp[i] = dp[i−1] + dp[i−2].' },
      ],
      draw(d, t) {
        // Left card: Redundant recursion tree
        d.box(22, 24, 310, 292, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Наивна рекурсия O(2ⁿ)' : 'Naive Recursion O(2ⁿ)', 177, 48, { size: 13, weight: '800', color: PALETTE.copperDark });

        const treeNodes = [
          { lbl: 'F(5)', x: 177, y: 86, dup: false },
          { lbl: 'F(4)', x: 112, y: 142, dup: false },
          { lbl: 'F(3)', x: 244, y: 142, dup: true },
          { lbl: 'F(3)', x: 76, y: 202, dup: true },
          { lbl: 'F(2)', x: 146, y: 202, dup: true },
          { lbl: 'F(2)', x: 214, y: 202, dup: true },
          { lbl: 'F(1)', x: 276, y: 202, dup: false },
        ];
        const treeEdges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
        treeEdges.forEach(([u, v]) => {
          d.line(treeNodes[u].x, treeNodes[u].y, treeNodes[v].x, treeNodes[v].y, { color: PALETTE.gridStrong, width: 1.8 });
        });
        const flash = 0.5 + 0.5 * Math.sin(t * Math.PI * 6);
        treeNodes.forEach((n) => {
          d.dot(n.x, n.y, 19, n.dup ? PALETTE.copperSoft : '#ffffff', n.dup ? PALETTE.copper : PALETTE.inkDark, n.dup ? 1.8 + flash : 1.6);
          d.text(n.lbl, n.x, n.y + 0.5, { size: 10.5, weight: '800', color: n.dup ? PALETTE.copperDark : PALETTE.inkDark, mono: true });
        });
        d.text(bg ? 'F(3) и F(2) се смятат повторно!' : 'F(3) & F(2) recomputed repeatedly!', 177, 266, { size: 11.5, weight: '700', color: PALETTE.copperDark });

        // Right card: Bottom-up DP Table O(n)
        d.box(352, 24, 346, 292, { fill: '#fbfcfe', stroke: PALETTE.teal, lineWidth: 1.8, r: 12 });
        d.text(bg ? 'ДП таблица (Мемоизация) O(n)' : 'DP Table (Bottom-Up) O(n)', 525, 48, { size: 13, weight: '800', color: PALETTE.teal });

        const fib = [0, 1, 1, 2, 3, 5, 8];
        const fillStep = Math.min(6, Math.floor(phaseProgress(t, 0.1, 0.92) * 7));
        const cw = 44, ox = 372, cy = 148;

        for (let i = 0; i < fib.length; i++) {
          const x = ox + i * cw;
          const filled = i <= fillStep;
          const isCur = i === fillStep;
          d.text(`i=${i}`, x + cw / 2, cy - 16, { size: 10, weight: '600', color: PALETTE.muted, mono: true });
          d.box(x + 2, cy, cw - 4, 46, {
            fill: isCur ? PALETTE.tealSoft : filled ? '#ffffff' : PALETTE.surface,
            stroke: isCur ? PALETTE.teal : filled ? PALETTE.tealBorder : PALETTE.grid,
            lineWidth: isCur ? 2.4 : 1.4,
            r: 7,
          });
          d.text(filled ? String(fib[i]) : '·', x + cw / 2, cy + 23.5, {
            size: 14,
            weight: '800',
            color: isCur ? PALETTE.teal : filled ? PALETTE.inkDark : PALETTE.mutedLight,
            mono: true,
          });
        }

        // Transition arcs from i-2 and i-1 into current i
        if (fillStep >= 2) {
          const x2 = ox + (fillStep - 2) * cw + cw / 2;
          const x1 = ox + (fillStep - 1) * cw + cw / 2;
          const xi = ox + fillStep * cw + cw / 2;
          d.curveArrow(x2, cy + 48, (x2 + xi) / 2, cy + 92, xi - 4, cy + 50, { color: PALETTE.teal, width: 2, head: 7 });
          d.curveArrow(x1, cy + 48, (x1 + xi) / 2, cy + 74, xi + 4, cy + 50, { color: PALETTE.cobalt, width: 2, head: 7 });
          d.badge(`dp[${fillStep}] = ${fib[fillStep - 2]} + ${fib[fillStep - 1]} = ${fib[fillStep]}`, 525, 272, {
            bg: PALETTE.tealSoft,
            border: PALETTE.teal,
            color: PALETTE.teal,
            mono: true,
            size: 12.5,
            h: 30,
          });
        } else {
          d.text(bg ? 'Базови стойности: dp[0]=0, dp[1]=1' : 'Base cases: dp[0]=0, dp[1]=1', 525, 272, { size: 12, weight: '700', color: PALETTE.muted, mono: true });
        }
      },
    };
  }

  // 17. Eulerian and Hamiltonian Paths
  if (lessonId === 'eulerian-and-hamiltonian-paths') {
    return {
      title: bg ? 'Ойлеров път (всяко ребро веднъж) срещу Хамилтонов цикъл (всеки връх веднъж)' : 'Eulerian trail (every edge once) vs Hamiltonian cycle (every vertex once)',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Ляво: ойлеровият път минава по всички 8 ребра точно по веднъж (върхове се повтарят).' : 'Left: the Eulerian trail traverses all 8 edges once each (vertices may repeat).' },
        { start: 0.50, label: bg ? 'Дясно: хамилтоновият цикъл посещава всички 5 върха по веднъж и пропуска 3 диагонални ребра.' : 'Right: the Hamiltonian cycle visits all 5 vertices once and skips 3 interior edges.' },
      ],
      draw(d, t) {
        // Same 5-vertex House / Open Envelope graph in both panels
        const makeNodes = (cx) => [
          { lbl: 'A', x: cx - 78, y: 146, deg: 4 },
          { lbl: 'B', x: cx + 78, y: 146, deg: 4 },
          { lbl: 'C', x: cx + 78, y: 256, deg: 3 },
          { lbl: 'D', x: cx - 78, y: 256, deg: 3 },
          { lbl: 'R', x: cx, y: 78, deg: 2 },
        ];
        const allEdges = [
          [0, 4], [1, 4], [0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3],
        ];
        // Valid 8-edge Eulerian trail starting at odd vertex D(3) and ending at odd vertex C(2)
        const eulerSeq = [3, 0, 4, 1, 0, 2, 1, 3, 2];
        // Valid 5-vertex Hamiltonian cycle visiting every vertex once
        const hamSeq = [4, 0, 3, 2, 1, 4];

        const drawPanel = (panelX, titleTxt, seq, activeColor, mode) => {
          d.box(panelX, 22, 326, 296, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, lineWidth: 1.2, r: 10 });
          const cx = panelX + 163;
          d.text(titleTxt, cx, 46, { size: 12.5, weight: '800', color: PALETTE.inkDark });
          const nodes = makeNodes(cx);

          // Draw base dimmed graph
          allEdges.forEach(([u, v]) => {
            d.line(nodes[u].x, nodes[u].y, nodes[v].x, nodes[v].y, { color: PALETTE.gridStrong, width: 2.2 });
          });

          const totalSteps = seq.length - 1;
          const pos = phaseProgress(t, 0.04, 0.90) * totalSteps;
          const full = Math.floor(pos);
          const rem = pos - full;

          // Draw traversed edges
          const visitedNodes = new Set([seq[0]]);
          for (let i = 0; i < full && i < totalSteps; i++) {
            const a = nodes[seq[i]];
            const b = nodes[seq[i + 1]];
            d.line(a.x, a.y, b.x, b.y, { color: activeColor, width: 4 });
            visitedNodes.add(seq[i + 1]);
          }
          let tx = nodes[seq[Math.min(full, seq.length - 1)]].x;
          let ty = nodes[seq[Math.min(full, seq.length - 1)]].y;
          if (full < totalSteps && rem > 0) {
            const a = nodes[seq[full]];
            const b = nodes[seq[full + 1]];
            tx = lerp(a.x, b.x, rem);
            ty = lerp(a.y, b.y, rem);
            d.line(a.x, a.y, tx, ty, { color: activeColor, width: 4 });
          }

          // Nodes
          nodes.forEach((n, idx) => {
            const visited = visitedNodes.has(idx);
            const isOdd = n.deg % 2 === 1;
            const fill = visited ? activeColor : '#ffffff';
            const stroke = mode === 'euler' && isOdd ? PALETTE.copper : activeColor;
            d.dot(n.x, n.y, 16, fill, stroke, 2.2);
            d.text(n.lbl, n.x, n.y, { size: 12, weight: '800', color: visited ? '#ffffff' : PALETTE.inkDark, mono: true });
          });

          // Moving tracer dot
          d.dot(tx, ty, 6.5, PALETTE.inkDark, '#ffffff', 2);

          const countTxt =
            mode === 'euler'
              ? (bg ? `Ребра: ${Math.min(full, 8)} / 8 (всички)` : `Edges: ${Math.min(full, 8)} / 8 (all)`)
              : (bg ? `Върхове: ${visitedNodes.size} / 5 (ребра: ${Math.min(full, 5)}/8)` : `Vertices: ${visitedNodes.size} / 5 (edges: ${Math.min(full, 5)}/8)`);
          d.badge(countTxt, cx, 294, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 11, h: 26 });
        };

        drawPanel(24, bg ? 'Ойлеров път (8 ребра)' : 'Eulerian trail (8 edges)', eulerSeq, PALETTE.copper, 'euler');
        drawPanel(370, bg ? 'Хамилтонов цикъл (5 върха)' : 'Hamiltonian cycle (5 vertices)', hamSeq, PALETTE.teal, 'hamilton');
      },
    };
  }

  // 18. Shannon Entropy & Huffman Coding (Bottom-up greedy merges)
  if (lessonId === 'shannon-entropy-and-huffman-coding') {
    return {
      title: bg ? 'Алгоритъм на Хъфман: последователно сливане на двете най-малки вероятности' : 'Huffman’s algorithm: greedily merging the two smallest probabilities',
      durationMs: 9400,
      phases: [
        { start: 0, label: bg ? 'Стъпка 1: сливаме най-редките символи D(10%) и C(15%) във възел 25%.' : 'Step 1: merge the two rarest symbols D(10%) and C(15%) into node 25%.' },
        { start: 0.36, label: bg ? 'Стъпка 2: сливаме 25% с B(25%) в 50%, а накрая с A(50%) до корена 100%.' : 'Step 2: merge 25% with B(25%) into 50%, then with A(50%) into root 100%.' },
        { start: 0.72, label: bg ? 'Ребрата получават битове 0/1: средната дължина L = 1.75 b е близо до H = 1.74 b!' : 'Edges receive bits 0/1: average length L = 1.75 b sits right above H = 1.74 b!' },
      ],
      draw(d, t) {
        const s1 = easeInOutCubic(phaseProgress(t, 0.08, 0.32));
        const s2 = easeInOutCubic(phaseProgress(t, 0.38, 0.62));
        const s3 = easeInOutCubic(phaseProgress(t, 0.66, 0.88));

        d.box(22, 22, 412, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Сглобяване на дървото на Хъфман' : 'Building the Huffman tree', 228, 44, { size: 12.5, weight: '800', color: PALETTE.inkDark });

        // Leaf positions
        const A = { x: 86, y: 124, lbl: 'A', p: '50%' };
        const B = { x: 184, y: 184, lbl: 'B', p: '25%' };
        const C = { x: 274, y: 256, lbl: 'C', p: '15%' };
        const D = { x: 374, y: 256, lbl: 'D', p: '10%' };
        const N1 = { x: 324, y: 184, lbl: '25%' };
        const N2 = { x: 254, y: 124, lbl: '50%' };
        const ROOT = { x: 170, y: 74, lbl: '100%' };

        const drawEdge = (u, v, prog, bit) => {
          if (prog <= 0.02) return;
          const ex = lerp(u.x, v.x, prog);
          const ey = lerp(u.y, v.y, prog);
          d.line(u.x, u.y, ex, ey, { color: PALETTE.inkDark, width: 2.2 });
          if (prog > 0.85) {
            const mx = (u.x + v.x) / 2;
            const my = (u.y + v.y) / 2;
            d.dot(mx, my, 10, '#ffffff', bit === '0' ? PALETTE.teal : PALETTE.copper, 1.8);
            d.text(bit, mx, my + 0.5, { size: 11, weight: '800', color: bit === '0' ? PALETTE.teal : PALETTE.copperDark, mono: true });
          }
        };

        // Edges appear stage by stage
        drawEdge(N1, C, s1, '0');
        drawEdge(N1, D, s1, '1');
        drawEdge(N2, B, s2, '0');
        drawEdge(N2, N1, s2, '1');
        drawEdge(ROOT, A, s3, '0');
        drawEdge(ROOT, N2, s3, '1');

        // Leaves always visible
        [A, B, C, D].forEach((leaf) => {
          d.dot(leaf.x, leaf.y, 22, PALETTE.tealSoft, PALETTE.teal, 2.2);
          d.text(leaf.lbl, leaf.x, leaf.y - 5, { size: 12.5, weight: '800', color: PALETTE.inkDark, mono: true });
          d.text(leaf.p, leaf.x, leaf.y + 9, { size: 10, weight: '700', color: PALETTE.teal, mono: true });
        });

        // Merged internal nodes
        if (s1 > 0.1) {
          d.dot(N1.x, N1.y, 18 * s1, PALETTE.copperSoft, PALETTE.copper, 2);
          if (s1 > 0.6) d.text(N1.lbl, N1.x, N1.y + 0.5, { size: 10.5, weight: '800', color: PALETTE.copperDark, mono: true });
        }
        if (s2 > 0.1) {
          d.dot(N2.x, N2.y, 18 * s2, PALETTE.copperSoft, PALETTE.copper, 2);
          if (s2 > 0.6) d.text(N2.lbl, N2.x, N2.y + 0.5, { size: 10.5, weight: '800', color: PALETTE.copperDark, mono: true });
        }
        if (s3 > 0.1) {
          d.dot(ROOT.x, ROOT.y, 19 * s3, PALETTE.inkDark, PALETTE.inkDark, 2);
          if (s3 > 0.6) d.text(ROOT.lbl, ROOT.x, ROOT.y + 0.5, { size: 10, weight: '800', color: '#86e3d3', mono: true });
        }

        // Right code table & Shannon comparison
        d.box(452, 22, 246, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Получен префиксен код' : 'Resulting prefix code', 575, 48, { size: 12.5, weight: '800', color: PALETTE.inkDark });

        const rows = [
          { sym: 'A (50%)', code: '0', active: s3 > 0.8 },
          { sym: 'B (25%)', code: '10', active: s3 > 0.8 },
          { sym: 'C (15%)', code: '110', active: s3 > 0.8 },
          { sym: 'D (10%)', code: '111', active: s3 > 0.8 },
        ];
        rows.forEach((r, idx) => {
          const y = 78 + idx * 36;
          d.box(468, y - 14, 214, 28, { fill: r.active ? PALETTE.copperSoft : '#f5f6fa', stroke: r.active ? PALETTE.copper : PALETTE.gridStrong, r: 6 });
          d.text(r.sym, 482, y, { align: 'left', size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });
          d.text(r.active ? r.code : '...', 666, y, { align: 'right', size: 12, weight: '800', color: r.active ? PALETTE.copperDark : PALETTE.muted, mono: true });
        });

        d.box(468, 226, 214, 74, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('H(X) = 1.743 b', 575, 250, { size: 12.5, weight: '800', color: '#86e3d3', mono: true });
        d.text('L_Huff = 1.750 b  (< 2.00)', 575, 276, { size: 12, weight: '800', color: '#f3a683', mono: true });
      },
    };
  }

  if (lessonId === 'predicate-logic-and-quantifiers') {
    return {
      title: bg
        ? 'Сканиране на таблицата Q(x, y) ≡ (x = y): ∀x ∃y (редове) срещу ∃y ∀x (стълбове)'
        : 'Scanning Q(x, y) ≡ (x = y): ∀x ∃y (rows) vs. ∃y ∀x (columns)',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Сканираме ред по ред: във всеки ред x намираме T (y = x) ⇒ ∀x ∃y е ВЯРНО.'
            : 'Scan row by row: every row x has a T (y = x) ⇒ ∀x ∃y is TRUE.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Сканираме стълб по стълб: всеки стълб y съдържа F ⇒ ∃y ∀x е НЕВЯРНО.'
            : 'Scan column by column: every column y hits an F ⇒ ∃y ∀x is FALSE.',
        },
      ],
      draw(d, t) {
        const phase2 = t >= 0.5;
        const local = phase2 ? (t - 0.5) / 0.5 : t / 0.5;
        const activeIdx = Math.min(3, Math.floor(local * 4));

        // Left: 4x4 grid Q(x, y) = (x === y)
        d.box(24, 24, 340, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text('Q(x, y)  ≡  (x = y)', 194, 48, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        const gx = 92;
        const gy = 86;
        const cell = 52;

        // Column headers
        for (let c = 0; c < 4; c++) {
          d.text(`y=${c + 1}`, gx + c * cell + cell / 2, gy - 14, { size: 11, weight: '700', color: PALETTE.muted, mono: true });
        }
        // Row headers
        for (let r = 0; r < 4; r++) {
          d.text(`x=${r + 1}`, gx - 24, gy + r * cell + cell / 2, { size: 11, weight: '700', color: PALETTE.muted, mono: true });
        }

        // Scanner band highlight
        if (!phase2) {
          d.box(gx - 4, gy + activeIdx * cell - 4, 4 * cell + 8, cell + 8, {
            fill: 'rgba(45, 122, 110, 0.14)',
            stroke: PALETTE.teal,
            lineWidth: 2,
            r: 8,
          });
        } else {
          d.box(gx + activeIdx * cell - 4, gy - 4, cell + 8, 4 * cell + 8, {
            fill: 'rgba(224, 109, 56, 0.14)',
            stroke: PALETTE.copper,
            lineWidth: 2,
            r: 8,
          });
        }

        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const isTrue = r === c;
            const cx = gx + c * cell + 4;
            const cy = gy + r * cell + 4;
            d.box(cx, cy, cell - 8, cell - 8, {
              fill: isTrue ? PALETTE.teal : '#f4f6f9',
              stroke: isTrue ? PALETTE.teal : PALETTE.gridStrong,
              r: 7,
            });
            d.text(isTrue ? 'T' : 'F', cx + (cell - 8) / 2, cy + (cell - 8) / 2, {
              size: 14,
              weight: '800',
              color: isTrue ? '#ffffff' : PALETTE.muted,
              mono: true,
            });
          }
        }

        // Right panel: live quantifier verdicts
        d.box(384, 24, 312, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Сравнение на кванторите' : 'Quantifier comparison', 540, 52, { size: 13, weight: '800', color: PALETTE.inkDark });

        d.box(404, 74, 272, 76, {
          fill: !phase2 ? PALETTE.tealSoft : '#f5f6fa',
          stroke: !phase2 ? PALETTE.teal : PALETTE.gridStrong,
          lineWidth: !phase2 ? 2 : 1.2,
          r: 9,
        });
        d.text('∀x ∃y Q(x, y)', 540, 98, { size: 14, weight: '800', color: PALETTE.teal, mono: true });
        d.text(bg ? `Ред x=${activeIdx + 1}: намерено T (y=${activeIdx + 1}) ✓` : `Row x=${activeIdx + 1}: found T (y=${activeIdx + 1}) ✓`, 540, 126, {
          size: 11.5,
          weight: '700',
          color: PALETTE.inkDark,
          mono: true,
        });

        d.box(404, 164, 272, 76, {
          fill: phase2 ? PALETTE.copperSoft : '#f5f6fa',
          stroke: phase2 ? PALETTE.copper : PALETTE.gridStrong,
          lineWidth: phase2 ? 2 : 1.2,
          r: 9,
        });
        d.text('∃y ∀x Q(x, y)', 540, 188, { size: 14, weight: '800', color: PALETTE.copperDark, mono: true });
        const failRow = activeIdx === 0 ? 2 : 1;
        d.text(bg ? `Стълб y=${activeIdx + 1}: F при x=${failRow} ✕` : `Col y=${activeIdx + 1}: F at x=${failRow} ✕`, 540, 216, {
          size: 11.5,
          weight: '700',
          color: PALETTE.inkDark,
          mono: true,
        });

        d.box(404, 254, 272, 46, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Редът на ∀ и ∃ ПРОМЕНЯ истинността!' : 'Order of ∀ and ∃ CHANGES truth!', 540, 277, {
          size: 11.5,
          weight: '800',
          color: '#f3a683',
        });
      },
    };
  }

  return null;
}
