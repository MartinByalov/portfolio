// Live Animated Visualizations for Batch 14 (6 Core FMI 1st-3rd Year University Lessons)
import { PALETTE } from '../visual-engine.js';

export function getFmiBatch14Animation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Cross & Scalar Triple Product, Volume & Skew Lines
  if (lessonId === 'cross-product-triple-product-and-skew-lines') {
    return {
      title: bg ? 'Векторно произведение и обем на паралелепипеда между кръстосани прави' : 'Cross product normal and parallelepiped volume between skew lines',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Двете кръстосани прави ℓ₁ и ℓ₂ лежат в успоредни равнини на разстояние d.' : 'Skew lines ℓ₁ and ℓ₂ lie in parallel planes separated by d.' },
        { start: 0.5, label: bg ? 'Векторът n = v₁ × v₂ остава перпендикулярен на двете равнини и дава d = V / ‖n‖.' : 'Normal n = v₁ × v₂ stays orthogonal to both planes, giving d = V / ‖n‖.' },
      ],
      draw(d, t) {
        const ang = 0.5 + 0.5 * Math.sin(t * Math.PI * 2);
        const h = 1.2 + 1.6 * ang;
        const proj = (x, y, z) => ({ x: 250 + x * 64 - y * 36, y: 242 + x * 16 + y * 20 - z * 34 });

        const O = proj(0, 0, 0);
        const V1 = proj(2.4, 0, 0);
        const V2 = proj(0.7, 2.0, 0);
        const V12 = proj(3.1, 2.0, 0);
        const tO = proj(0.4, 0.4, h);
        const tV1 = proj(2.8, 0.4, h);
        const tV2 = proj(1.1, 2.4, h);
        const tV12 = proj(3.5, 2.4, h);
        const foot = proj(0.4, 0.4, 0);
        const nTip = proj(0, 0, 2.4);

        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(O.x, O.y);
        d.ctx.lineTo(V1.x, V1.y);
        d.ctx.lineTo(V12.x, V12.y);
        d.ctx.lineTo(V2.x, V2.y);
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(13,118,110,0.14)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();

        d.ctx.beginPath();
        d.ctx.moveTo(tO.x, tO.y);
        d.ctx.lineTo(tV1.x, tV1.y);
        d.ctx.lineTo(tV12.x, tV12.y);
        d.ctx.lineTo(tV2.x, tV2.y);
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(224,109,56,0.14)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        d.ctx.restore();

        d.line(O.x, O.y, tO.x, tO.y, { color: '#9da2b3', width: 1.4, dash: [4, 3] });
        d.line(V1.x, V1.y, tV1.x, tV1.y, { color: '#9da2b3', width: 1.4, dash: [4, 3] });
        d.line(V2.x, V2.y, tV2.x, tV2.y, { color: '#9da2b3', width: 1.4, dash: [4, 3] });
        d.line(V12.x, V12.y, tV12.x, tV12.y, { color: '#9da2b3', width: 1.4, dash: [4, 3] });

        d.line(O.x - 40, O.y - 10, V1.x + 56, V1.y + 14, { color: PALETTE.inkDark, width: 3 });
        d.line(tO.x + 18, tO.y - 12, tV2.x - 24, tV2.y + 16, { color: PALETTE.copper, width: 3 });
        d.line(foot.x, foot.y, tO.x, tO.y, { color: PALETTE.blue, width: 3 });
        d.line(O.x, O.y, nTip.x, nTip.y, { color: PALETTE.teal, width: 2.8 });
        d.dot(nTip.x, nTip.y, 5, PALETTE.teal, '#ffffff', 1.6);
        d.dot(tO.x, tO.y, 5, PALETTE.blue, '#ffffff', 1.6);

        const vol = (4.8 * h).toFixed(2);
        d.text('n = v₁ × v₂', nTip.x - 48, nTip.y - 8, { size: 12, color: PALETTE.teal, mono: true });
        d.badge(`V = ${vol}   |   d = V / ‖v₁×v₂‖ = ${h.toFixed(2)}`, 360, 308, {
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

  // 2. Linear Operators, Kernel, Image & Change of Basis
  if (lessonId === 'linear-operators-kernel-image-and-change-of-basis') {
    return {
      title: bg ? 'Линеен оператор: трансформация на решетката и запазване на ранг + дефект' : 'Linear operator morphing the plane while preserving rank + nullity',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Операторът A деформира единичната решетка и запазва линейността.' : 'Operator A deforms the unit grid linearly across the plane.' },
        { start: 0.5, label: bg ? 'Смяната на базиса A′ = P⁻¹AP запазва детерминантата и следата.' : 'Change of basis A′ = P⁻¹AP preserves determinant and trace.' },
      ],
      draw(d, t) {
        const s = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const a11 = 1 + 1.0 * s;
        const a12 = 0 + 0.9 * s;
        const a21 = 0 + 0.7 * s;
        const a22 = 1 + 0.6 * s;
        const cx = 360;
        const cy = 172;
        const sc = 42;
        const toPt = (x, y) => ({ x: cx + (a11 * x + a12 * y) * sc, y: cy - (a21 * x + a22 * y) * sc });

        for (let k = -2; k <= 2; k++) {
          const p1 = toPt(k, -2);
          const p2 = toPt(k, 2);
          const q1 = toPt(-2, k);
          const q2 = toPt(2, k);
          d.line(p1.x, p1.y, p2.x, p2.y, { color: '#d8dde8', width: 1.4 });
          d.line(q1.x, q1.y, q2.x, q2.y, { color: '#d8dde8', width: 1.4 });
        }

        const p0 = toPt(0, 0);
        const pe1 = toPt(1, 0);
        const pe2 = toPt(0, 1);
        const p11 = toPt(1, 1);
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(p0.x, p0.y);
        d.ctx.lineTo(pe1.x, pe1.y);
        d.ctx.lineTo(p11.x, p11.y);
        d.ctx.lineTo(pe2.x, pe2.y);
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(224,109,56,0.22)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.2;
        d.ctx.stroke();
        d.ctx.restore();

        d.line(p0.x, p0.y, pe1.x, pe1.y, { color: PALETTE.teal, width: 3 });
        d.line(p0.x, p0.y, pe2.x, pe2.y, { color: PALETTE.blue, width: 3 });
        d.dot(pe1.x, pe1.y, 5, PALETTE.teal, '#ffffff', 1.6);
        d.dot(pe2.x, pe2.y, 5, PALETTE.blue, '#ffffff', 1.6);

        const det = (a11 * a22 - a12 * a21).toFixed(2);
        const tr = (a11 + a22).toFixed(2);
        d.badge(`det A = ${det}  |  tr A = ${tr}  |  dim ker + dim im = 2`, 360, 308, {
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

  // 3. Power Series, Radius & Uniform Convergence
  if (lessonId === 'power-series-radius-and-uniform-convergence') {
    return {
      title: bg ? 'Частични суми S_N(x) = Σ xⁿ прилепват към 1/(1−x) вътре в (−1, 1)' : 'Partial sums S_N(x) = Σ xⁿ lock onto 1/(1−x) inside (−1, 1)',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'С увеличаване на N полиномът S_N(x) прилепва равномерно на [−r, r].' : 'As N grows, polynomial S_N(x) converges uniformly on [−r, r].' },
        { start: 0.5, label: bg ? 'При |x| ≥ R = 1 частичните суми се откъсват и редът е разходящ.' : 'For |x| ≥ R = 1, the partial sums blow up and diverge.' },
      ],
      draw(d, t) {
        const N = 1 + Math.floor(t * 10);
        const mapX = (x) => 360 + x * 165;
        const mapY = (y) => 206 - Math.max(-2.2, Math.min(3.6, y)) * 42;

        d.ctx.save();
        d.ctx.fillStyle = 'rgba(13,118,110,0.09)';
        d.ctx.fillRect(mapX(-1), 40, mapX(1) - mapX(-1), 226);
        d.ctx.restore();

        d.line(mapX(-1), 40, mapX(-1), 266, { color: PALETTE.teal, width: 1.8, dash: [5, 4] });
        d.line(mapX(1), 40, mapX(1), 266, { color: PALETTE.teal, width: 1.8, dash: [5, 4] });
        d.line(90, mapY(0), 630, mapY(0), { color: '#9da2b3', width: 1.4 });
        d.line(360, 40, 360, 266, { color: '#9da2b3', width: 1.4 });

        // Exact 1/(1-x) on (-1, 0.78)
        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const x = -0.98 + (i / 90) * 1.72;
          const y = 1 / (1 - x);
          if (i === 0) d.ctx.moveTo(mapX(x), mapY(y));
          else d.ctx.lineTo(mapX(x), mapY(y));
        }
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.5;
        d.ctx.stroke();

        // Partial sum S_N(x)
        d.ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 120; i++) {
          const x = -1.35 + (i / 120) * 2.5;
          let sum = 0;
          for (let k = 0; k <= N; k++) sum += Math.pow(x, k);
          if (Math.abs(sum) > 4.2) continue;
          if (!started) {
            d.ctx.moveTo(mapX(x), mapY(sum));
            started = true;
          } else {
            d.ctx.lineTo(mapX(x), mapY(sum));
          }
        }
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();
        d.ctx.restore();

        d.text('−R = −1', mapX(-1) - 24, 56, { size: 11.5, color: PALETTE.teal, mono: true });
        d.text('+R = +1', mapX(1) + 26, 56, { size: 11.5, color: PALETTE.teal, mono: true });
        d.badge(`N = ${N}   |   S_N(x) = Σ₀ᴺ xⁿ  →  1/(1−x)  (|x| < 1)`, 360, 308, {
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

  // 4. Jacobian & Implicit Function Theorem
  if (lessonId === 'jacobian-and-implicit-function-theorem') {
    return {
      title: bg ? 'Неявна крива F(x,y) = 0, градиент ∇F и допирателна −Fₓ/Fᵧ' : 'Implicit curve F(x,y) = 0, gradient ∇F, and tangent −Fₓ/Fᵧ',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При Fᵧ ≠ 0 допирателната е наклонена и кривата е локална функция y = φ(x).' : 'Where Fᵧ ≠ 0 the tangent is non-vertical and y = φ(x) exists locally.' },
        { start: 0.5, label: bg ? 'При Fᵧ = 0 допирателната става вертикална и клоновете се разклоняват.' : 'At Fᵧ = 0 the tangent turns vertical and branches meet.' },
      ],
      draw(d, t) {
        const cx = 360;
        const cy = 166;
        const R = 96;
        const ang = t * Math.PI * 2;
        const x0 = Math.cos(ang);
        const y0 = Math.sin(ang);
        const px = cx + x0 * R;
        const py = cy - y0 * R;
        const isVert = Math.abs(y0) < 0.14;

        d.line(180, cy, 540, cy, { color: '#cfd3df', width: 1.3 });
        d.line(cx, 44, cx, 286, { color: '#cfd3df', width: 1.3 });
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
        d.ctx.fillStyle = '#f7f8fa';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.5;
        d.ctx.stroke();
        d.ctx.restore();

        // Tangent direction (-y0, x0) in math coords -> screen (-y0, -x0)
        const tx = -y0;
        const ty = -x0;
        d.line(px - tx * 74, py - ty * 74, px + tx * 74, py + ty * 74, {
          color: isVert ? PALETTE.copper : PALETTE.teal,
          width: 2.8,
          dash: isVert ? [6, 4] : null,
        });
        // Gradient (x0, y0) -> screen (x0, -y0)
        d.line(px, py, px + x0 * 52, py - y0 * 52, { color: PALETTE.blue, width: 2.6 });
        d.dot(px + x0 * 52, py - y0 * 52, 4.5, PALETTE.blue, '#ffffff', 1.4);
        d.dot(px, py, 6, isVert ? PALETTE.copper : PALETTE.teal, '#ffffff', 2);

        const slopeStr = isVert ? '∞ (Fᵧ ≈ 0)' : (-x0 / y0).toFixed(2);
        d.badge(`∇F = (${(2 * x0).toFixed(2)}, ${(2 * y0).toFixed(2)})  |  φ'(x) = −Fₓ/Fᵧ = ${slopeStr}`, 360, 308, {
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

  // 5. Second-Order Linear ODEs & Harmonic Oscillations
  if (lessonId === 'second-order-linear-odes-and-characteristic-equation') {
    return {
      title: bg ? 'Затихващ хармоничен осцилатор: преход от трептене към критично затихване' : 'Damped harmonic oscillator transitioning through critical damping',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При малко затихване p < 2ω₀ (Δ < 0) системата трепти със затихваща амплитуда.' : 'For low damping p < 2ω₀ (Δ < 0), the solution oscillates while decaying.' },
        { start: 0.5, label: bg ? 'При p ≥ 2ω₀ (Δ ≥ 0) трептенията изчезват и спадът става апериодичен.' : 'For p ≥ 2ω₀ (Δ ≥ 0), oscillations vanish into smooth exponential decay.' },
      ],
      draw(d, t) {
        const p = 0.2 + 4.8 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const q = 4;
        const disc = p * p - 4 * q;
        d.line(80, 168, 640, 168, { color: '#9da2b3', width: 1.5 });
        d.line(80, 48, 80, 274, { color: '#9da2b3', width: 1.5 });

        const evalY = (tau) => {
          if (Math.abs(disc) < 0.08) {
            const r = -p / 2;
            return (1 - r * tau) * Math.exp(r * tau);
          }
          if (disc > 0) {
            const s = Math.sqrt(disc);
            const r1 = (-p + s) / 2;
            const r2 = (-p - s) / 2;
            return (-r2 / (r1 - r2)) * Math.exp(r1 * tau) + (r1 / (r1 - r2)) * Math.exp(r2 * tau);
          }
          const a = -p / 2;
          const b = Math.sqrt(-disc) / 2;
          return Math.exp(a * tau) * (Math.cos(b * tau) - (a / b) * Math.sin(b * tau));
        };

        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= 110; i++) {
          const tau = (i / 110) * 7.5;
          const x = 80 + (tau / 7.5) * 560;
          const y = 168 - evalY(tau) * 94;
          if (i === 0) d.ctx.moveTo(x, y);
          else d.ctx.lineTo(x, y);
        }
        d.ctx.strokeStyle = disc < -0.08 ? PALETTE.copper : disc > 0.08 ? PALETTE.teal : PALETTE.blue;
        d.ctx.lineWidth = 3;
        d.ctx.stroke();
        d.ctx.restore();

        const regime = disc < -0.08 ? (bg ? 'Затихващо (Δ < 0)' : 'Underdamped (Δ < 0)') : disc > 0.08 ? (bg ? 'Апериодично (Δ > 0)' : 'Overdamped (Δ > 0)') : bg ? 'Критично (Δ = 0)' : 'Critical (Δ = 0)';
        d.badge(`y″ + ${p.toFixed(1)}y′ + 4y = 0   |   ${regime}`, 360, 308, {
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

  // 6. Equivalence Relations, Partial Orders & Hasse Diagrams
  if (lessonId === 'equivalence-relations-partial-orders-and-hasse-diagrams') {
    return {
      title: bg ? 'Диаграма на Хасе на решетката (D₁₂, |): покриващи ребра, inf и sup' : 'Hasse diagram of divisor lattice (D₁₂, |): covering edges, inf & sup',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Ребрата свързват само директни покрития a ⋖ b (умножение с просто число).' : 'Edges connect only direct covers a ⋖ b (multiplication by a prime).' },
        { start: 0.5, label: bg ? 'Всяка двойка делители има точни граници inf = НОД и sup = НОК.' : 'Every pair of divisors has exact bounds inf = gcd and sup = lcm.' },
      ],
      draw(d, t) {
        const nodes = {
          1: { x: 360, y: 254 },
          2: { x: 266, y: 194 },
          3: { x: 454, y: 194 },
          4: { x: 212, y: 124 },
          6: { x: 390, y: 124 },
          12: { x: 332, y: 58 },
        };
        const edges = [
          [1, 2],
          [1, 3],
          [2, 4],
          [2, 6],
          [3, 6],
          [4, 12],
          [6, 12],
        ];
        const phase2 = t >= 0.5;
        const pairA = phase2 ? 4 : 2;
        const pairB = phase2 ? 6 : 3;
        const infV = phase2 ? 2 : 1;
        const supV = phase2 ? 12 : 6;

        for (const [u, v] of edges) {
          d.line(nodes[u].x, nodes[u].y, nodes[v].x, nodes[v].y, { color: '#9da2b3', width: 2.2 });
        }

        for (const [valStr, pt] of Object.entries(nodes)) {
          const v = Number(valStr);
          const isAB = v === pairA || v === pairB;
          const isInf = v === infV;
          const isSup = v === supV;
          const fill = isAB ? '#fef3ec' : isInf ? '#eaf7f5' : isSup ? '#eff6ff' : '#ffffff';
          const stroke = isAB ? PALETTE.copper : isInf ? PALETTE.teal : isSup ? PALETTE.blue : PALETTE.inkDark;
          d.dot(pt.x, pt.y, 18, fill, stroke, isAB || isInf || isSup ? 2.8 : 1.8);
          d.text(String(v), pt.x, pt.y + 4, { size: 13, color: stroke, mono: true });
        }

        d.badge(`(D₁₂, |):  inf(${pairA}, ${pairB}) = ${infV},   sup(${pairA}, ${pairB}) = ${supV}`, 360, 308, {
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

  return null;
}
