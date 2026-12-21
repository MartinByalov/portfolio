// Live Animated Visualizations for Batch 15 (6 Core FMI 1st-3rd Year University Lessons)
import { PALETTE } from '../visual-engine.js';

export function getFmiBatch15Animation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Cramer's Rule & Kronecker-Capelli Theorem
  if (lessonId === 'cramers-rule-and-kronecker-capelli-theorem') {
    return {
      title: bg ? 'Преминаване между единствено решение, безкрайно много и несъвместимост' : 'Transition between unique, infinite, and inconsistent linear systems',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'При Δ ≠ 0 двете прави се пресичат в единствена точка (x, y) = (Δₓ/Δ, Δᵧ/Δ).' : 'When Δ ≠ 0, the two lines intersect at a unique point (Δₓ/Δ, Δᵧ/Δ).' },
        { start: 0.55, label: bg ? 'При Δ → 0 правите стават успоредни (несъвместимост) или съвпадат (ранг 1).' : 'As Δ → 0, the lines become parallel (inconsistent) or coincide (rank 1).' },
      ],
      draw(d, t) {
        const cx = 360;
        const cy = 166;
        d.line(80, cy, 640, cy, { color: '#d5dae5', width: 1.4 });
        d.line(cx, 32, cx, 286, { color: '#d5dae5', width: 1.4 });

        // Fixed line 1: x + 2y = 3 -> slope -0.5
        const sx = (x) => cx + x * 46;
        const sy = (y) => cy - y * 46;
        d.line(sx(-5.5), sy((3 + 5.5) / 2), sx(5.5), sy((3 - 5.5) / 2), { color: PALETTE.inkDark, width: 2.8 });

        // Rotating line 2: 2x + k*y = b2 where k oscillates through 4
        const k = 1.5 + 3.0 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const b2 = 6 + 1.6 * Math.sin(t * Math.PI * 2);
        const det = k - 4;
        const y2 = (x) => (b2 - 2 * x) / k;
        d.line(sx(-5.5), sy(y2(-5.5)), sx(5.5), sy(y2(5.5)), { color: PALETTE.copper, width: 2.8 });

        let label;
        if (Math.abs(det) > 0.28) {
          const ix = (3 * k - 2 * b2) / det;
          const iy = (b2 - 6) / det;
          if (Math.abs(ix) < 5.5 && Math.abs(iy) < 2.8) {
            d.dot(sx(ix), sy(iy), 7, PALETTE.teal, '#ffffff', 2);
          }
          label = `Δ = ${det.toFixed(2)} ≠ 0   |   rank(A) = rank(A|b) = 2`;
        } else {
          label = bg ? 'Δ ≈ 0   |   Успоредни / съвпадащи прави (ранг 1)' : 'Δ ≈ 0   |   Parallel / coinciding lines (rank 1)';
        }

        d.badge(label, 360, 310, {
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

  // 2. Quadric Surfaces & Canonical Equations
  if (lessonId === 'quadric-surfaces-and-canonical-equations') {
    return {
      title: bg ? 'Хоризонтални сечения на еднополов хиперболоид с праволинейни образуващи' : 'Horizontal slices of a doubly ruled one-sheet hyperboloid',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Хоризонталната равнина z = z₀ сече хиперболоида в елипси с минимално гърло при z = 0.' : 'Horizontal plane z = z₀ slices the hyperboloid in ellipses with minimum throat at z = 0.' },
        { start: 0.5, label: bg ? 'Завъртането на наклонена права генерира цялата повърхнина от две семейства прави.' : 'Revolving a skewed line sweeps out the entire surface via two families of rulings.' },
      ],
      draw(d, t) {
        const cx = 240;
        const cy = 160;
        const zSlice = 1.6 * Math.sin(t * Math.PI * 2);
        const ryAt = (z) => 42 * Math.sqrt(1 + (z * z) / 1.8);

        // Draw ruling lines around the hyperboloid
        const nLines = 18;
        const spin = t * Math.PI * 2;
        for (let i = 0; i < nLines; i++) {
          const a1 = (i / nLines) * Math.PI * 2 + spin * 0.25;
          const a2 = a1 + 1.15;
          const rTop = ryAt(1.8);
          const x1 = cx + rTop * Math.cos(a1);
          const y1 = cy - 92 + rTop * 0.22 * Math.sin(a1);
          const x2 = cx + rTop * Math.cos(a2);
          const y2 = cy + 92 + rTop * 0.22 * Math.sin(a2);
          d.line(x1, y1, x2, y2, { color: 'rgba(13,118,110,0.45)', width: 1.5 });
        }

        // Animated horizontal cut ellipse
        const cutR = ryAt(zSlice);
        const cutY = cy - zSlice * 50;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.ellipse(cx, cutY, cutR, cutR * 0.24, 0, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(224,109,56,0.22)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();

        // Right panel: true-scale 2D cross-section circle/ellipse
        const rx2 = 530;
        const ry2 = 160;
        d.line(rx2 - 96, ry2, rx2 + 96, ry2, { color: '#d5dae5', width: 1.2 });
        d.line(rx2, ry2 - 96, rx2, ry2 + 96, { color: '#d5dae5', width: 1.2 });
        d.ctx.beginPath();
        d.ctx.ellipse(rx2, ry2, cutR * 0.85, cutR * 0.68, 0, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(224,109,56,0.16)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();
        d.ctx.restore();

        d.text(bg ? 'Сечение (x, y)' : 'Cross-section (x, y)', rx2, 46, { align: 'center', size: 12.5, color: PALETTE.inkDark, bold: true });
        d.badge(`z = ${zSlice.toFixed(2)}   |   x²/a² + y²/b² = 1 + z²/c²`, 360, 308, {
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

  // 3. Triple Integrals: Cylindrical & Spherical Coordinates
  if (lessonId === 'triple-integrals-cylindrical-and-spherical-coordinates') {
    return {
      title: bg ? 'Сферичен елемент на обема dV = ρ² sinφ dρ dφ dθ' : 'Spherical volume element dV = ρ² sinφ dρ dφ dθ',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'С увеличаване на φ от полюса към екватора радиусът на паралела r = ρ sinφ расте.' : 'As φ moves from pole toward equator, parallel circle radius r = ρ sinφ grows.' },
        { start: 0.5, label: bg ? 'Обема на клетката dV е пропорционален на ρ² sinφ, затова около полюсите е най-малък.' : 'Cell volume dV scales as ρ² sinφ, shrinking near the poles and peaking at the equator.' },
      ],
      draw(d, t) {
        const cx = 250;
        const cy = 166;
        const R = 104;
        const phi = 0.22 + (Math.PI - 0.44) * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        d.ctx.save();
        // Outer sphere
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(13,118,110,0.08)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();

        // Latitude ring at angle phi
        const latY = cy - R * cosPhi;
        const latR = R * sinPhi;
        d.ctx.beginPath();
        d.ctx.ellipse(cx, latY, latR, latR * 0.28, 0, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(224,109,56,0.16)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();

        // z axis and radius rho
        d.line(cx, cy + R + 12, cx, cy - R - 18, { color: '#9da2b3', width: 1.4 });
        const px = cx + latR;
        const py = latY;
        d.line(cx, cy, px, py, { color: PALETTE.inkDark, width: 2.4 });
        d.line(cx, latY, px, py, { color: PALETTE.blue, width: 2.2, dash: [4, 3] });
        d.dot(px, py, 6, PALETTE.copper, '#ffffff', 1.8);

        // Right Jacobian bar
        const barH = 140 * sinPhi;
        d.ctx.fillStyle = '#f1f5f9';
        d.ctx.fillRect(460, 82, 160, 148);
        d.ctx.fillStyle = PALETTE.copper;
        d.ctx.fillRect(512, 226 - barH, 56, barH);
        d.text('sin φ', 540, 68, { align: 'center', size: 13, color: PALETTE.inkDark, mono: true, bold: true });
        d.text(sinPhi.toFixed(2), 540, 248, { align: 'center', size: 13, color: PALETTE.copper, mono: true, bold: true });

        d.badge(`φ = ${Math.round((phi * 180) / Math.PI)}°   |   r = ρ sinφ   |   J = ρ² sinφ`, 360, 308, {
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

  // 4. Surface Integrals, Divergence & Stokes' Theorems
  if (lessonId === 'surface-integrals-stokes-and-divergence-theorems') {
    return {
      title: bg ? 'Поток през затворена повърхнина (Гаус-Остроградски) и вихрова циркулация (Стокс)' : 'Closed-surface flux (Divergence Theorem) and vortex circulation (Stokes’ Theorem)',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Вляво: изтичащ поток от източник (div F > 0) през границата на сферата.' : 'Left: outward flux from a source (div F > 0) across the sphere boundary.' },
        { start: 0.5, label: bg ? 'Вдясно: вихрово поле (rot F ≠ 0) генерира ненулева циркулация по граничния контур.' : 'Right: swirling field (curl F ≠ 0) drives nonzero circulation around the boundary curve.' },
      ],
      draw(d, t) {
        const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 2);
        // Left: Divergence sphere
        const lx = 195;
        const cy = 158;
        const rad = 64;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(lx, cy, rad, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(13,118,110,0.12)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();

        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4;
          const len = 18 + 14 * pulse;
          const x1 = lx + rad * Math.cos(ang);
          const y1 = cy + rad * Math.sin(ang);
          const x2 = lx + (rad + len) * Math.cos(ang);
          const y2 = cy + (rad + len) * Math.sin(ang);
          d.line(x1, y1, x2, y2, { color: PALETTE.copper, width: 2.5 });
          d.dot(x2, y2, 3.5, PALETTE.copper, PALETTE.copper, 1);
        }

        // Right: Stokes disk with swirling arrows
        const rx = 525;
        d.ctx.beginPath();
        d.ctx.arc(rx, cy, rad, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(224,109,56,0.12)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.6;
        d.ctx.stroke();
        d.ctx.restore();

        const spin = t * Math.PI * 2;
        for (let k = 0; k < 6; k++) {
          const ang = (k * Math.PI) / 3 + spin;
          const px = rx + rad * Math.cos(ang);
          const py = cy + rad * Math.sin(ang);
          const tx = -Math.sin(ang) * 20;
          const ty = Math.cos(ang) * 20;
          d.line(px, py, px + tx, py + ty, { color: PALETTE.blue, width: 2.4 });
          d.dot(px + tx, py + ty, 3.5, PALETTE.blue, PALETTE.blue, 1);
        }

        d.text(bg ? 'Гаус-Остроградски: Φ = ∭ div F dV' : 'Divergence: Φ = ∭ div F dV', lx, 44, { align: 'center', size: 12.5, color: PALETTE.teal, bold: true });
        d.text(bg ? 'Стокс: ∮ F·dr = ∬ rot F·dS' : 'Stokes: ∮ F·dr = ∬ curl F·dS', rx, 44, { align: 'center', size: 12.5, color: PALETTE.copper, bold: true });

        d.badge(bg ? 'Вътрешните клетки се съкращават → остава само границата ∂Ω' : 'Interior cells cancel → only the boundary ∂Ω remains', 360, 308, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          size: 12.5,
          h: 28,
        });
      },
    };
  }

  // 5. Linear Diophantine Equations & Mobius Inversion
  if (lessonId === 'linear-diophantine-equations-and-mobius-inversion') {
    return {
      title: bg ? 'Целочислена решетка ℤ² и периодична стъпка (+b/d, −a/d) по правата ax + by = c' : 'Integer lattice ℤ² and periodic step (+b/d, −a/d) along ax + by = c',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Всяко целочислено решение се получава от (x₀, y₀) с фиксирана векторна стъпка.' : 'Every integer solution steps away from (x₀, y₀) by a fixed lattice vector.' },
        { start: 0.5, label: bg ? 'Обръщането на Мьобиус превръща суми по делителите обратно в изходната функция.' : 'Möbius inversion recovers an arithmetic function from its divisor sums.' },
      ],
      draw(d, t) {
        // Draw clean integer lattice grid
        const ox = 110;
        const oy = 250;
        const step = 36;
        for (let i = 0; i <= 14; i++) {
          for (let j = 0; j <= 5; j++) {
            d.dot(ox + i * step, oy - j * step, 2.5, '#cbd5e1', '#cbd5e1', 0);
          }
        }
        // Line 3x + 2y = 19 -> passes through (1,8)? Use 2x + 3y = 14 -> (1,4), (4,2), (7,0)
        // Better: x_grid in [0..14], y_grid in [0..5]: points (2,5), (5,3), (8,1) => 2x + 3y = 19
        const gx = (x) => ox + x * step;
        const gy = (y) => oy - y * step;
        d.line(gx(0.5), gy(6), gx(10.5), gy(-0.67), { color: PALETTE.teal, width: 2.4 });

        const sols = [
          { x: 2, y: 5 },
          { x: 5, y: 3 },
          { x: 8, y: 1 },
        ];
        sols.forEach((p, idx) => {
          d.dot(gx(p.x), gy(p.y), 7, idx === 1 ? PALETTE.copper : PALETTE.inkDark, '#ffffff', 2);
        });

        // Moving dot gliding along the lattice step
        const u = (t * 2) % 2;
        const seg = u < 1 ? 0 : 1;
        const frac = u < 1 ? u : u - 1;
        const pA = sols[seg];
        const pB = sols[seg + 1];
        const mx = gx(pA.x + (pB.x - pA.x) * frac);
        const my = gy(pA.y + (pB.y - pA.y) * frac);
        d.dot(mx, my, 5.5, PALETTE.blue, '#ffffff', 1.5);

        d.text('2x + 3y = 19', 490, 68, { size: 14, color: PALETTE.teal, mono: true, bold: true });
        d.text('(+3, −2)', gx(6.7), gy(3.2), { size: 12, color: PALETTE.blue, mono: true, bold: true });
        d.badge('x = x₀ + (b/d)t,  y = y₀ − (a/d)t   |   Σ_{d|n} μ(d) = [n=1]', 360, 308, {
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

  // 6. Covariance, Pearson Correlation & Linear Regression
  if (lessonId === 'covariance-correlation-and-linear-regression') {
    return {
      title: bg ? 'Метод на най-малките квадрати: минимизиране на вертикалните остатъци Σ eᵢ²' : 'Ordinary least squares: minimizing squared vertical residuals Σ eᵢ²',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Регресионната права минава точно през центъра (x̄, ȳ) на облака от точки.' : 'The regression line pivots through the data centroid (x̄, ȳ).' },
        { start: 0.5, label: bg ? 'Оптималният наклон b = s_xy / s_x² минимизира общата площ на квадратите на остатъците.' : 'Optimal slope b = s_xy / s_x² minimizes the total squared residual area.' },
      ],
      draw(d, t) {
        const pts = [
          { x: 1, y: 1.6 },
          { x: 2, y: 2.8 },
          { x: 3, y: 2.9 },
          { x: 4, y: 4.3 },
          { x: 5, y: 4.6 },
          { x: 6, y: 5.9 },
        ];
        const meanX = 3.5;
        const meanY = 3.683;
        const optSlope = 0.803;
        const slope = optSlope + 0.55 * Math.sin(t * Math.PI * 2);
        const intercept = meanY - slope * meanX;

        const sx = (x) => 110 + x * 78;
        const sy = (y) => 268 - y * 34;

        d.line(120, 268, 620, 268, { color: '#cbd5e1', width: 1.5 });
        d.line(120, 44, 120, 268, { color: '#cbd5e1', width: 1.5 });

        let sse = 0;
        for (const p of pts) {
          const yhat = intercept + slope * p.x;
          const err = p.y - yhat;
          sse += err * err;
          const px = sx(p.x);
          const py = sy(p.y);
          const pyh = sy(yhat);
          const h = Math.abs(py - pyh);
          d.ctx.fillStyle = 'rgba(224,109,56,0.16)';
          d.ctx.fillRect(px, Math.min(py, pyh), Math.min(34, h), h);
          d.line(px, py, px, pyh, { color: PALETTE.copper, width: 1.8 });
        }

        // Line through centroid
        d.line(sx(0.6), sy(intercept + slope * 0.6), sx(6.4), sy(intercept + slope * 6.4), { color: PALETTE.teal, width: 2.8 });
        for (const p of pts) {
          d.dot(sx(p.x), sy(p.y), 5.5, PALETTE.inkDark, '#ffffff', 1.6);
        }
        d.dot(sx(meanX), sy(meanY), 6.5, PALETTE.blue, '#ffffff', 2);

        const isNearOpt = Math.abs(slope - optSlope) < 0.08;
        d.badge(`b = ${slope.toFixed(2)}   |   SSE = Σ eᵢ² = ${sse.toFixed(2)}${isNearOpt ? '  ★ min' : ''}`, 360, 308, {
          bg: isNearOpt ? PALETTE.teal : PALETTE.inkDark,
          border: isNearOpt ? PALETTE.teal : PALETTE.inkDark,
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
