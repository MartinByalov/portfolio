// Live Animated Visualizations for Batch 13 (6 Core FMI 1st-3rd Year University Lessons)
import { PALETTE, lerp, easeInOutCubic, phaseProgress } from '../visual-engine.js';

export function getFmiBatch13Animation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Menelaus & Ceva Theorems
  if (lessonId === 'menelaus-and-ceva-theorems') {
    return {
      title: bg ? 'Чева: три чевиани се срещат в O при произведение на отношенията = 1' : 'Ceva: three cevians meet at O when the cyclic ratio product equals 1',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Точката O се движи вътре в △ABC и чевианите делят трите страни.' : 'Point O glides inside △ABC as the three cevians divide the sides.' },
        { start: 0.5, label: bg ? 'Произведението (AF/FB)·(BD/DC)·(CE/EA) остава неизменно равно на 1.' : 'The product (AF/FB)·(BD/DC)·(CE/EA) remains locked at 1.' },
      ],
      draw(d, t) {
        const A = { x: 160, y: 268 };
        const B = { x: 560, y: 268 };
        const C = { x: 320, y: 54 };
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(A.x, A.y);
        d.ctx.lineTo(B.x, B.y);
        d.ctx.lineTo(C.x, C.y);
        d.ctx.closePath();
        d.ctx.fillStyle = '#f7f8fa';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();

        const ang = t * Math.PI * 2;
        const Ox = 345 + 62 * Math.cos(ang);
        const Oy = 192 + 34 * Math.sin(ang);

        const intersect = (P1, P2, Q1, Q2) => {
          const den = (P1.x - P2.x) * (Q1.y - Q2.y) - (P1.y - P2.y) * (Q1.x - Q2.x);
          const x = ((P1.x * P2.y - P1.y * P2.x) * (Q1.x - Q2.x) - (P1.x - P2.x) * (Q1.x * Q2.y - Q1.y * Q2.x)) / den;
          const y = ((P1.x * P2.y - P1.y * P2.x) * (Q1.y - Q2.y) - (P1.y - P2.y) * (Q1.x * Q2.y - Q1.y * Q2.x)) / den;
          return { x, y };
        };
        const O = { x: Ox, y: Oy };
        const D = intersect(A, O, B, C);
        const E = intersect(B, O, C, A);
        const F = intersect(C, O, A, B);

        d.line(A.x, A.y, D.x, D.y, { color: PALETTE.copper, width: 2.2 });
        d.line(B.x, B.y, E.x, E.y, { color: PALETTE.blue, width: 2.2 });
        d.line(C.x, C.y, F.x, F.y, { color: PALETTE.teal, width: 2.2 });

        d.dot(D.x, D.y, 5, PALETTE.copper, '#ffffff', 1.6);
        d.dot(E.x, E.y, 5, PALETTE.blue, '#ffffff', 1.6);
        d.dot(F.x, F.y, 5, PALETTE.teal, '#ffffff', 1.6);
        d.dot(O.x, O.y, 6.5, PALETTE.inkDark, '#ffffff', 2);

        const dist = (P, Q) => Math.hypot(P.x - Q.x, P.y - Q.y);
        const r1 = dist(A, F) / dist(F, B);
        const r2 = dist(B, D) / dist(D, C);
        const r3 = dist(C, E) / dist(E, A);

        d.text('A', A.x - 16, A.y + 8, { size: 13, color: PALETTE.inkDark });
        d.text('B', B.x + 14, B.y + 8, { size: 13, color: PALETTE.inkDark });
        d.text('C', C.x, C.y - 14, { size: 13, color: PALETTE.inkDark });
        d.badge(`${r1.toFixed(2)} · ${r2.toFixed(2)} · ${r3.toFixed(2)} = 1.00`, 360, 308, {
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

  // 2. Sequences, Bolzano-Weierstrass & Cauchy Criterion
  if (lessonId === 'sequences-bolzano-weierstrass-and-cauchy') {
    return {
      title: bg ? 'Редица на Коши и ε-коридор около границата L = 2' : 'Cauchy sequence entering the shrinking ε-band around L = 2',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Стесняваме коридора ε около границата L = 2.' : 'Narrow the ε-band around limit L = 2.' },
        { start: 0.5, label: bg ? 'Всички членове от прага N нататък попадат вътре и се сближават (Коши).' : 'All terms past threshold N enter the band and cluster together (Cauchy).' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 24, w: 608, h: 262 }, [0, 26], [0, 2.7], { stepX: 5, stepY: 0.5 });
        const eps = lerp(0.55, 0.14, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const yTop = plane.toY(2 + eps);
        const yBot = plane.toY(2 - eps);
        d.box(58, yTop, 604, yBot - yTop, { fill: 'rgba(224,109,56,0.14)', stroke: PALETTE.copper, lineWidth: 1.2, r: 0 });
        d.line(58, plane.toY(2), 662, plane.toY(2), { color: PALETTE.copper, width: 2, dash: [6, 4] });

        const N = Math.max(1, Math.floor(7 / eps - 3) + 1);
        for (let n = 1; n <= 24; n++) {
          const val = (2 * n - 1) / (n + 3);
          const col = n >= N ? PALETTE.teal : PALETTE.inkDark;
          d.dot(plane.toX(n), plane.toY(val), 4.5, col, '#ffffff', 1.4);
        }
        d.badge(`ε = ${eps.toFixed(2)}   ⇒   N = ${N}   |   lim aₙ = 2`, 360, 310, {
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

  // 3. Multivariable Extrema & Hessian
  if (lessonId === 'multivariable-extrema-and-hessian') {
    return {
      title: bg ? 'Преход по Хесиана: от локален минимум (Δ > 0) към седло (Δ < 0)' : 'Hessian transition: from local minimum (Δ > 0) to saddle (Δ < 0)',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При Δ > 0 линиите на ниво са затворени елипси около локален минимум.' : 'When Δ > 0, contours form closed ellipses around a local minimum.' },
        { start: 0.5, label: bg ? 'При Δ < 0 кривините се обръщат в противоположни знаци: седлова точка.' : 'When Δ < 0, opposite curvatures create a hyperbolic saddle.' },
      ],
      draw(d, t) {
        const A = 2;
        const C = lerp(2.5, -2.5, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const det = A * C;
        const cx = 360;
        const cy = 158;
        d.box(120, 28, 480, 250, { fill: '#f7f8fa', stroke: '#e3e6ed', lineWidth: 1.4, r: 12 });
        d.line(140, cy, 580, cy, { color: '#cfd3df', width: 1.3 });
        d.line(cx, 40, cx, 266, { color: '#cfd3df', width: 1.3 });

        if (det > 0.15) {
          for (const k of [0.55, 1.0, 1.45]) {
            const rx = 56 * k;
            const ry = Math.min(92, (56 * k) / Math.sqrt(Math.max(0.25, C / A)));
            d.ctx.save();
            d.ctx.beginPath();
            d.ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            d.ctx.strokeStyle = PALETTE.teal;
            d.ctx.lineWidth = 2.2;
            d.ctx.stroke();
            d.ctx.restore();
          }
        } else if (det < -0.15) {
          for (const sgn of [-1, 1]) {
            d.ctx.save();
            d.ctx.beginPath();
            for (let i = -30; i <= 30; i++) {
              const y = i * 3;
              const x = sgn * Math.sqrt(900 + Math.abs(C / A) * y * y);
              if (i === -30) d.ctx.moveTo(cx + x, cy + y);
              else d.ctx.lineTo(cx + x, cy + y);
            }
            d.ctx.strokeStyle = PALETTE.copper;
            d.ctx.lineWidth = 2.2;
            d.ctx.stroke();
            d.ctx.restore();
          }
        } else {
          d.line(cx - 120, cy - 34, cx + 120, cy - 34, { color: PALETTE.muted, width: 2 });
          d.line(cx - 120, cy + 34, cx + 120, cy + 34, { color: PALETTE.muted, width: 2 });
        }
        d.dot(cx, cy, 5.5, PALETTE.inkDark, '#ffffff', 1.8);

        const lbl = det > 0.15 ? (bg ? 'МИНИМУМ' : 'MINIMUM') : det < -0.15 ? (bg ? 'СЕДЛО' : 'SADDLE') : 'Δ ≈ 0';
        d.badge(`A = 2.0,  C = ${C.toFixed(2)},  Δ = ${det.toFixed(2)}  →  ${lbl}`, 360, 308, {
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

  // 4. Partial Fractions & Arc Length
  if (lessonId === 'rational-integrals-and-arc-length') {
    return {
      title: bg ? 'Вписани хорди приближават точната дължина на дъгата L = 14/3' : 'Inscribed chords converging to exact arc length L = 14/3',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Сгъстяваме начупената линия от 2 до 18 хорди върху y = (2/3)x^(3/2).' : 'Refine the polygonal chain from 2 to 18 chords on y = (2/3)x^(3/2).' },
        { start: 0.55, label: bg ? 'Сумата от питагорови хорди Lₙ достига точния интеграл L = 4.6667.' : 'The Pythagorean chord sum Lₙ converges to exact integral L = 4.6667.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 24, w: 608, h: 260 }, [0, 3.3], [0, 3.8], { stepX: 1, stepY: 1 });
        const f = (x) => (x < 0 ? 0 : (2 / 3) * Math.pow(x, 1.5));
        d.plotFn(plane, f, { color: PALETTE.muted, width: 2, dash: [5, 4] });

        const n = 2 + Math.round(16 * easeInOutCubic(phaseProgress(t, 0.05, 0.85)));
        let len = 0;
        for (let i = 0; i < n; i++) {
          const x1 = (3 * i) / n;
          const x2 = (3 * (i + 1)) / n;
          const y1 = f(x1);
          const y2 = f(x2);
          len += Math.hypot(x2 - x1, y2 - y1);
          d.line(plane.toX(x1), plane.toY(y1), plane.toX(x2), plane.toY(y2), { color: PALETTE.copper, width: 2.6 });
          d.dot(plane.toX(x1), plane.toY(y1), 4, PALETTE.inkDark, '#ffffff', 1.3);
        }
        d.dot(plane.toX(3), plane.toY(f(3)), 4.5, PALETTE.copper, '#ffffff', 1.5);

        d.badge(`n = ${n}   |   Lₙ = ${len.toFixed(4)}   →   L = 14/3 ≈ 4.6667`, 360, 308, {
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

  // 5. Wilson's Theorem & Quadratic Residues
  if (lessonId === 'wilson-theorem-and-quadratic-residues') {
    return {
      title: bg ? 'Квадратични остатъци по модул p = 11 и сдвояване на обратните' : 'Quadratic residues mod p = 11 and Wilson inverse pairing',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Повдигаме x = 1, 2, …, 10 на квадрат по модул 11.' : 'Square x = 1, 2, …, 10 modulo 11.' },
        { start: 0.5, label: bg ? 'Точно 5 остатъка са квадрати ({1, 3, 4, 5, 9}) и 5 са неостатъци.' : 'Exactly 5 residues are squares ({1, 3, 4, 5, 9}) and 5 are non-residues.' },
      ],
      draw(d, t) {
        const p = 11;
        const qr = new Set([1, 3, 4, 5, 9]);
        const activeX = 1 + Math.floor(t * 10) % 10;
        const activeSq = (activeX * activeX) % p;

        for (let r = 1; r < p; r++) {
          const x = 76 + (r - 1) * 62;
          const isQR = qr.has(r);
          const hit = r === activeSq;
          d.box(x - 24, 108, 48, 48, {
            fill: hit ? PALETTE.inkDark : isQR ? '#eaf7f5' : '#fef3ec',
            stroke: hit ? PALETTE.copper : isQR ? PALETTE.teal : PALETTE.copper,
            lineWidth: hit ? 2.6 : 1.6,
            r: 9,
          });
          d.text(String(r), x, 136, { size: 15, color: hit ? '#ffffff' : isQR ? PALETTE.teal : PALETTE.copperDark, mono: true });
          d.text(isQR ? '+1' : '−1', x, 178, { size: 11.5, color: isQR ? PALETTE.teal : PALETTE.copperDark, mono: true });
        }

        d.text(bg ? 'Символ на Льожандър (a / 11)' : 'Legendre symbol (a / 11)', 360, 62, { size: 14, color: PALETTE.inkDark });
        d.badge(`x = ${activeX}  ⇒  ${activeX}² ≡ ${activeSq} (mod 11)   |   10! ≡ −1 (mod 11)`, 360, 294, {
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

  // 6. Confidence Intervals & Hypothesis Testing
  if (lessonId === 'confidence-intervals-and-hypothesis-testing') {
    return {
      title: bg ? '95% доверителен интервал и двойственост със z-теста' : '95% confidence interval and two-sided z-test duality',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Доверителният интервал се измества с извадковото средно x̄.' : 'The confidence interval slides with the sample mean x̄.' },
        { start: 0.5, label: bg ? 'Когато μ₀ = 50 излезе извън интервала, |z| надминава 1.96 и отхвърляме H₀.' : 'Whenever μ₀ = 50 falls outside the CI, |z| exceeds 1.96 and H₀ is rejected.' },
      ],
      draw(d, t) {
        const xBar = lerp(49.2, 53.0, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const margin = 1.96;
        const lo = xBar - margin;
        const hi = xBar + margin;
        const z = (xBar - 50) / 1.0;
        const reject = Math.abs(z) > 1.96;

        const plane = d.gridPlane({ x: 56, y: 24, w: 608, h: 170 }, [-3.8, 3.8], [0, 0.45], { stepX: 1, stepY: 0.2 });
        const pdf = (u) => Math.exp(-0.5 * u * u) / Math.sqrt(2 * Math.PI);
        d.plotFn(plane, pdf, { color: PALETTE.inkDark, width: 2.5 });

        d.line(plane.toX(-1.96), 28, plane.toX(-1.96), 192, { color: PALETTE.copper, width: 1.8, dash: [5, 4] });
        d.line(plane.toX(1.96), 28, plane.toX(1.96), 192, { color: PALETTE.copper, width: 1.8, dash: [5, 4] });
        const col = reject ? PALETTE.copper : PALETTE.teal;
        d.line(plane.toX(z), 36, plane.toX(z), 192, { color: col, width: 2.8 });
        d.dot(plane.toX(z), 192, 5.5, col, '#ffffff', 1.6);

        // Lower CI bar
        const mapVal = (v) => 100 + ((v - 45) / 11) * 520;
        d.line(100, 248, 620, 248, { color: '#cfd3df', width: 2 });
        d.line(mapVal(lo), 248, mapVal(hi), 248, { color: col, width: 7 });
        d.dot(mapVal(xBar), 248, 5.5, PALETTE.inkDark, '#ffffff', 1.6);
        d.line(mapVal(50), 228, mapVal(50), 268, { color: PALETTE.blue, width: 2.4 });
        d.text('μ₀ = 50', mapVal(50), 220, { size: 12, color: PALETTE.blue, mono: true });

        const verdict = reject ? (bg ? 'ОТХВЪРЛЯ H₀' : 'REJECT H₀') : bg ? 'НЕ ОТХВЪРЛЯ H₀' : 'KEEP H₀';
        d.badge(`x̄ = ${xBar.toFixed(1)},  z = ${z.toFixed(2)},  CI = [${lo.toFixed(1)}, ${hi.toFixed(1)}]  →  ${verdict}`, 360, 308, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  return null;
}
