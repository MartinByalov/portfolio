// Live Animated Visualizations for Geometry & Trigonometry (all 19 lessons: Euclidean, Analytic, Trigonometry)
import {
  PALETTE,
  clamp01,
  lerp,
  easeInOutCubic,
  easeOutCubic,
  phaseProgress,
} from '../visual-engine.js';

export function getGeometryAnimation(lessonId, lang) {
  const bg = lang !== 'en';

  // 1. Lines and Angles
  if (lessonId === 'lines-and-angles') {
    return {
      title: bg ? 'Успоредни прави и секуща: съответни и кръстни ъгли' : 'Parallel lines and a transversal: corresponding and alternate angles',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Секущата се завърта свободно, променяйки острите и тъпите ъгли.' : 'The transversal rotates smoothly, shifting acute and obtuse angles.' },
        { start: 0.45, label: bg ? 'Съответните и вътрешно-кръстните ъгли (медни) винаги остават равни.' : 'Corresponding and alternate interior angles (copper) stay strictly equal.' },
        { start: 0.78, label: bg ? 'Съседните ъгли α и β винаги дават точно 180°.' : 'Adjacent angles α and β always sum to exactly 180°.' },
      ],
      draw(d, t) {
        const y1 = 110;
        const y2 = 224;
        d.line(70, y1, 650, y1, { color: PALETTE.inkDark, width: 2.6 });
        d.line(70, y2, 650, y2, { color: PALETTE.inkDark, width: 2.6 });
        d.text('a', 82, y1 - 14, { size: 13, color: PALETTE.ink, mono: true });
        d.text('b', 82, y2 - 14, { size: 13, color: PALETTE.ink, mono: true });
        d.text('a ∥ b', 618, (y1 + y2) / 2, { size: 13, color: PALETTE.muted, mono: true });

        const deg = 40 + 95 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const rad = (deg * Math.PI) / 180;
        const cx = 360;
        const cy = (y1 + y2) / 2;
        const dx = Math.cos(rad) * 210;
        const dy = Math.sin(rad) * 210;
        d.line(cx - dx, cy + dy, cx + dx, cy - dy, { color: PALETTE.copper, width: 2.8 });

        const ix1 = cx + (cy - y1) / Math.tan(rad);
        const ix2 = cx + (cy - y2) / Math.tan(rad);

        // Angle arcs
        const drawArc = (x, y, a1, a2, col, r = 28) => {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.moveTo(x, y);
          d.ctx.arc(x, y, r, a1, a2, false);
          d.ctx.closePath();
          d.ctx.fillStyle = col;
          d.ctx.globalAlpha = 0.25;
          d.ctx.fill();
          d.ctx.beginPath();
          d.ctx.arc(x, y, r, a1, a2, false);
          d.ctx.strokeStyle = col;
          d.ctx.lineWidth = 2.2;
          d.ctx.globalAlpha = 1;
          d.ctx.stroke();
          d.ctx.restore();
        };

        drawArc(ix1, y1, -rad, 0, PALETTE.copper, 30);
        drawArc(ix2, y2, -rad, 0, PALETTE.copper, 30);
        drawArc(ix1, y1, Math.PI - rad, Math.PI, PALETTE.copper, 28);
        drawArc(ix2, y2, -Math.PI, -rad, PALETTE.teal, 26);

        d.dot(ix1, y1, 5, PALETTE.inkDark, '#ffffff', 1.6);
        d.dot(ix2, y2, 5, PALETTE.inkDark, '#ffffff', 1.6);

        const aRound = Math.round(deg);
        const bRound = 180 - aRound;
        d.badge(`α = ${aRound}°,   β = ${bRound}°,   α + β = 180°`, 360, 302, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 30 });
      },
    };
  }

  // 2. Congruent Triangles (Rigid Motion Overlay)
  if (lessonId === 'congruent-triangles') {
    return {
      title: bg ? 'Твърдо движение: триъгълник A′B′C′ се налага точно върху ABC' : 'Rigid motion: triangle A′B′C′ glides onto ABC',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Два триъгълника имат две равни страни и равен ъгъл между тях (СУС).' : 'Two triangles share two equal sides and the included angle (SAS).' },
        { start: 0.3, label: bg ? 'Пренасяме и завъртаме втория триъгълник без да го разтягаме.' : 'Translate and rotate the second triangle without stretching.' },
        { start: 0.72, label: bg ? 'Върховете и третата страна съвпадат напълно: △ABC ≅ △A′B′C′.' : 'All vertices and the third side lock together: △ABC ≅ △A′B′C′.' },
      ],
      draw(d, t) {
        const pMove = easeInOutCubic(phaseProgress(t, 0.2, 0.76));
        const base = [
          { x: 140, y: 248 },
          { x: 310, y: 248 },
          { x: 204, y: 108 },
        ];

        const drawTri = (pts, fill, stroke, alpha = 1) => {
          d.ctx.save();
          d.ctx.globalAlpha = alpha;
          d.ctx.beginPath();
          d.ctx.moveTo(pts[0].x, pts[0].y);
          d.ctx.lineTo(pts[1].x, pts[1].y);
          d.ctx.lineTo(pts[2].x, pts[2].y);
          d.ctx.closePath();
          d.ctx.fillStyle = fill;
          d.ctx.fill();
          d.ctx.strokeStyle = stroke;
          d.ctx.lineWidth = 2.6;
          d.ctx.stroke();
          d.ctx.restore();
        };

        // Fixed target triangle ABC
        drawTri(base, PALETTE.tealSoft, PALETTE.teal, 0.85);
        d.text('A', base[0].x - 14, base[0].y + 12, { size: 13, color: PALETTE.teal, mono: true });
        d.text('B', base[1].x + 14, base[1].y + 12, { size: 13, color: PALETTE.teal, mono: true });
        d.text('C', base[2].x, base[2].y - 16, { size: 13, color: PALETTE.teal, mono: true });

        // Moving triangle A'B'C'
        const cx0 = 218;
        const cy0 = 201;
        const offX = lerp(290, 0, pMove);
        const offY = lerp(-18, 0, pMove);
        const ang = lerp(0.55, 0, pMove);
        const moved = base.map((pt) => {
          const rx = pt.x - cx0;
          const ry = pt.y - cy0;
          return {
            x: cx0 + rx * Math.cos(ang) - ry * Math.sin(ang) + offX,
            y: cy0 + rx * Math.sin(ang) + ry * Math.cos(ang) + offY,
          };
        });

        drawTri(moved, PALETTE.copperSoft, PALETTE.copper, 0.65);
        if (pMove < 0.85) {
          d.text("A'", moved[0].x - 14, moved[0].y + 12, { size: 12.5, color: PALETTE.copperDark, mono: true });
          d.text("B'", moved[1].x + 14, moved[1].y + 12, { size: 12.5, color: PALETTE.copperDark, mono: true });
          d.text("C'", moved[2].x, moved[2].y - 16, { size: 12.5, color: PALETTE.copperDark, mono: true });
        }

        d.badge(pMove > 0.92 ? '△ABC ≅ △A′B′C′  (100% съвпадение)' : (bg ? 'Завъртане и транслация...' : 'Rotating and translating...'), 360, 304, {
          bg: pMove > 0.92 ? PALETTE.teal : PALETTE.inkDark,
          border: pMove > 0.92 ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          size: 13,
          h: 30,
        });
      },
    };
  }

  // 3. Pythagorean Theorem (Animated 4-Triangle Rearrangement Proof!)
  if (lessonId === 'pythagorean-theorem') {
    return {
      title: bg ? 'Живо пренареждане: площта c² се превръща точно в a² + b²' : 'Live rearrangement: area c² morphs into exact a² + b²',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'В квадрат със страна (a + b) четири еднакви триъгълника оставят свободно лице c².' : 'Inside an (a + b) square, 4 identical triangles leave an open c² square.' },
        { start: 0.34, label: bg ? 'Плъзгаме два от триъгълниците без да променяме площта им.' : 'Slide the triangles cleanly without changing their area.' },
        { start: 0.72, label: bg ? 'Свободната площ вече е точно два квадрата a² и b²: a² + b² = c².' : 'The remaining open space is now exactly a² and b²: a² + b² = c².' },
      ],
      draw(d, t) {
        const a = 78;
        const b = 136;
        const S = a + b; // 214
        const ox = 253;
        const oy = 46;
        const p = easeInOutCubic(phaseProgress(t, 0.25, 0.72));

        // Outer square (a + b)^2
        d.box(ox, oy, S, S, { fill: '#ffffff', stroke: PALETTE.inkDark, lineWidth: 2.4, r: 2 });

        // Background open-area highlight
        if (p < 0.2) {
          d.ctx.save();
          d.ctx.globalAlpha = 1 - p * 5;
          d.ctx.beginPath();
          d.ctx.moveTo(ox + a, oy);
          d.ctx.lineTo(ox + S, oy + a);
          d.ctx.lineTo(ox + b, oy + S);
          d.ctx.lineTo(ox, oy + b);
          d.ctx.closePath();
          d.ctx.fillStyle = PALETTE.copperSoft;
          d.ctx.fill();
          d.text('c²', ox + S / 2, oy + S / 2, { size: 22, weight: '700', color: PALETTE.copperDark, mono: true });
          d.ctx.restore();
        }
        if (p > 0.78) {
          const aAlpha = (p - 0.78) / 0.22;
          d.ctx.save();
          d.ctx.globalAlpha = aAlpha;
          d.box(ox, oy, a, a, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.6, r: 2 });
          d.box(ox + a, oy + a, b, b, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.6, r: 2 });
          d.text('a²', ox + a / 2, oy + a / 2, { size: 18, weight: '700', color: PALETTE.copperDark, mono: true });
          d.text('b²', ox + a + b / 2, oy + a + b / 2, { size: 20, weight: '700', color: PALETTE.copperDark, mono: true });
          d.ctx.restore();
        }

        const drawPoly = (pts, fill, stroke) => {
          d.ctx.save();
          d.ctx.beginPath();
          pts.forEach((pt, idx) => (idx === 0 ? d.ctx.moveTo(pt[0], pt[1]) : d.ctx.lineTo(pt[0], pt[1])));
          d.ctx.closePath();
          d.ctx.fillStyle = fill;
          d.ctx.fill();
          d.ctx.strokeStyle = stroke;
          d.ctx.lineWidth = 1.8;
          d.ctx.stroke();
          d.ctx.restore();
        };

        // 4 identical right triangles (legs a, b) sliding from c^2 config to a^2 + b^2 config:
        // T1 (top-left): stays -> shifts right by +b? Wait: in final config:
        // Rect 1 (top-right, size b x a): [ox+a, oy] to [ox+S, oy+a] -> two triangles
        // Rect 2 (bottom-left, size a x b): [ox, oy+a] to [ox+a, oy+S] -> two triangles
        const lerpPts = (p0, p1) => p0.map((pt, i) => [lerp(pt[0], p1[0], p), lerp(pt[1], p1[1], p)]);

        // T1: starts top-left (0,0)-(a,0)-(0,b), slides down by a to (0,a)-(a,a)-(0,S)
        const t1 = lerpPts(
          [[ox, oy], [ox + a, oy], [ox, oy + b]],
          [[ox, oy + a], [ox + a, oy + a], [ox, oy + S]]
        );
        // T2: starts top-right (a,0)-(S,0)-(S,a), stays!
        const t2 = [[ox + a, oy], [ox + S, oy], [ox + S, oy + a]];
        // T3: starts bottom-right (S,a)-(S,S)-(b,S), slides up-left by (-b, -a) -> (a,0)-(a,a)-(S,a)
        const t3 = lerpPts(
          [[ox + S, oy + a], [ox + S, oy + S], [ox + b, oy + S]],
          [[ox + a, oy], [ox + a, oy + a], [ox + S, oy + a]]
        );
        // T4: starts bottom-left (0,b)-(0,S)-(b,S)? Wait: bottom-left triangle is (0,b)-(b,S)-(0,S), rotated: legs horizontal b, vertical a -> slides right?
        // Actually exact c^2 four triangles:
        // T1 (top-left): (0,0), (a,0), (0,b) -> legs hor=a, ver=b. Moves down by +a: (0,a),(a,a),(0,S)
        // T2 (top-right): (a,0), (S,0), (S,a) -> legs hor=b, ver=a. Stays!
        // T3 (bottom-right): (S,a), (S,S), (b,S) -> legs hor=a, ver=b. Moves left by -b: (0,a),(0,S)... wait (b,S)-b=(0,S), (S,a)-b=(a,a), (S,S)-b=(a,S)! YES!
        // T4 (bottom-left): (0,b), (b,S), (0,S) -> legs hor=b, ver=a. Moves up-right by (+a, -b): (a,0), (S,a), (a,a)! YES!
        const t3Exact = lerpPts(
          [[ox + S, oy + a], [ox + S, oy + S], [ox + b, oy + S]],
          [[ox + a, oy + a], [ox + a, oy + S], [ox, oy + S]]
        );
        const t4Exact = lerpPts(
          [[ox, oy + b], [ox + b, oy + S], [ox, oy + S]],
          [[ox + a, oy], [ox + S, oy + a], [ox + a, oy + a]]
        );

        drawPoly(t1, PALETTE.tealSoft, PALETTE.teal);
        drawPoly(t2, '#e6eefc', PALETTE.cobalt);
        drawPoly(t3Exact, PALETTE.tealSoft, PALETTE.teal);
        drawPoly(t4Exact, '#e6eefc', PALETTE.cobalt);

        d.text('a', ox + a / 2, oy - 14, { size: 12.5, color: PALETTE.ink, mono: true });
        d.text('b', ox + a + b / 2, oy - 14, { size: 12.5, color: PALETTE.ink, mono: true });
        d.badge(p > 0.78 ? 'a² + b² = c²' : p < 0.2 ? 'S = c² + 4·(ab/2)' : (bg ? 'Преместване без промяна на площта...' : 'Sliding triangles with constant area...'), 360, 304, {
          bg: PALETTE.inkDark,
          border: PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 13.5,
          h: 30,
        });
      },
    };
  }

  // 4. Quadrilaterals (Parallelogram Shear -> Rectangle)
  if (lessonId === 'quadrilaterals') {
    return {
      title: bg ? 'Отрязване и плъзгане: успоредникът има лице точно b · h' : 'Cut and slide: the parallelogram has exact area b · h',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Спускаме височината h и отделяме десния правоъгълен триъгълник.' : 'Drop altitude h to slice off the right-hand triangle.' },
        { start: 0.35, label: bg ? 'Плъзгаме отрязания триъгълник хоризонтално до левия наклонен ръб.' : 'Slide the sliced triangle horizontally to the left slanted edge.' },
        { start: 0.74, label: bg ? 'Получаваме правоъгълник с основа b и височина h: S = b · h.' : 'It snaps into a rectangle of base b and height h: A = b · h.' },
      ],
      draw(d, t) {
        const p = easeInOutCubic(phaseProgress(t, 0.24, 0.78));
        const bx = 210;
        const by = 248;
        const b = 260;
        const h = 152;
        const shear = 76;

        // Main trapezoid body (fixed)
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(bx, by);
        d.ctx.lineTo(bx + b, by);
        d.ctx.lineTo(bx + b, by - h);
        d.ctx.lineTo(bx + shear, by - h);
        d.ctx.closePath();
        d.ctx.fillStyle = PALETTE.tealSoft;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2.2;
        d.ctx.stroke();
        d.ctx.restore();

        // Sliding triangle: starts on right (bx+b, by)-(bx+b+shear, by-h)-(bx+b, by-h) -> slides left by -b
        const dx = -p * b;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(bx + b + dx, by);
        d.ctx.lineTo(bx + b + shear + dx, by - h);
        d.ctx.lineTo(bx + b + dx, by - h);
        d.ctx.closePath();
        d.ctx.fillStyle = PALETTE.copperSoft;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();

        // Altitude line
        d.line(bx + b, by, bx + b, by - h, { color: PALETTE.inkDark, width: 1.8, dash: [4, 4] });
        d.text('h', bx + b + 14, by - h / 2, { size: 13.5, color: PALETTE.inkDark, mono: true });
        d.text('b', bx + b / 2, by + 20, { size: 13.5, color: PALETTE.inkDark, mono: true });

        d.badge(p > 0.9 ? 'S = b · h  (правоъгълник)' : 'S = b · h', 360, 304, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 30 });
      },
    };
  }

  // 5. Area and Circle (Archimedes Wedges Unrolling into pi*r x r!)
  if (lessonId === 'area-and-circle') {
    return {
      title: bg ? 'Разгъване на кръга на сектори: πr × r = πr²' : 'Unrolling circle sectors into a πr × r rectangle',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Разделяме кръга на 16 равни сектора (8 медни и 8 тюркоазени).' : 'Slice the circle into 16 equal wedges (8 copper and 8 teal).' },
        { start: 0.35, label: bg ? 'Разгъваме и сплитаме секторите един срещу друг.' : 'Unroll and interlock the alternating sectors tip-to-base.' },
        { start: 0.72, label: bg ? 'Получаваме фигура с основа πr и височина r: лицето е πr².' : 'They form a near-rectangle of base πr and height r: area = πr².' },
      ],
      draw(d, t) {
        const n = 16;
        const R = 82;
        const p = easeInOutCubic(phaseProgress(t, 0.25, 0.76));
        const dAng = (Math.PI * 2) / n;
        const chordW = 2 * R * Math.sin(dAng / 2);

        const cx0 = 180;
        const cy0 = 166;
        const rowX = 330;
        const rowY = 166;

        for (let i = 0; i < n; i++) {
          const isTop = i < n / 2;
          const idx = isTop ? i : i - n / 2;
          const startA = i * dAng;
          const midA = startA + dAng / 2;

          // Target position in interlocked row
          const targetAngle = isTop ? Math.PI / 2 : -Math.PI / 2;
          const tx = rowX + idx * chordW + (isTop ? 0 : chordW / 2);
          const ty = isTop ? rowY - R / 2 : rowY + R / 2;

          const curX = lerp(cx0, tx, p);
          const curY = lerp(cy0, ty, p);
          const curRot = lerp(midA, targetAngle, p);

          d.ctx.save();
          d.ctx.translate(curX, curY);
          d.ctx.rotate(curRot);
          d.ctx.beginPath();
          d.ctx.moveTo(0, 0);
          d.ctx.arc(0, 0, R, -dAng / 2, dAng / 2);
          d.ctx.closePath();
          d.ctx.fillStyle = isTop ? PALETTE.copperSoft : PALETTE.tealSoft;
          d.ctx.fill();
          d.ctx.strokeStyle = isTop ? PALETTE.copper : PALETTE.teal;
          d.ctx.lineWidth = 1.4;
          d.ctx.stroke();
          d.ctx.restore();
        }

        if (p > 0.78) {
          const al = (p - 0.78) / 0.22;
          d.ctx.save();
          d.ctx.globalAlpha = al;
          d.text('≈ π · r', rowX + 4 * chordW, rowY - R / 2 - 20, { size: 13.5, weight: '700', color: PALETTE.copperDark, mono: true });
          d.text('r', rowX + 8.6 * chordW + 14, rowY, { size: 13.5, weight: '700', color: PALETTE.inkDark, mono: true });
          d.ctx.restore();
        }

        d.badge('S = (π · r) · r = πr²', 360, 304, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 14, h: 30 });
      },
    };
  }

  // 6. Circle Angles and Tangents (Inscribed Angle Invariance)
  if (lessonId === 'circle-angles-and-tangents') {
    return {
      title: bg ? 'Вписаният ъгъл ∠APB остава точно половината от централния ∠AOB' : 'Inscribed angle ∠APB stays locked at half of central angle ∠AOB',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Дъгата AB определя централен ъгъл ∠AOB = 100°.' : 'Arc AB fixes the central angle ∠AOB = 100°.' },
        { start: 0.35, label: bg ? 'Точката P се движи свободно по голямата дъга, но ∠APB остава точно 50°.' : 'Point P glides along the major arc while ∠APB stays locked at 50°.' },
        { start: 0.75, label: bg ? 'Допирателната в точка P винаги е перпендикулярна на радиуса OP.' : 'The tangent at P always meets radius OP at 90°.' },
      ],
      draw(d, t) {
        const cx = 360;
        const cy = 168;
        const R = 114;
        const aA = 0.62;
        const aB = Math.PI - 0.62;
        const A = { x: cx + Math.cos(aA) * R, y: cy + Math.sin(aA) * R };
        const B = { x: cx + Math.cos(aB) * R, y: cy + Math.sin(aB) * R };

        const pAng = lerp(-Math.PI * 0.84, -Math.PI * 0.16, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const P = { x: cx + Math.cos(pAng) * R, y: cy + Math.sin(pAng) * R };

        // Circle
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
        d.ctx.fillStyle = PALETTE.surface;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        // Highlighted arc AB
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, aA, aB, false);
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 4;
        d.ctx.stroke();
        d.ctx.restore();

        // Central angle lines
        d.line(cx, cy, A.x, A.y, { color: PALETTE.teal, width: 2 });
        d.line(cx, cy, B.x, B.y, { color: PALETTE.teal, width: 2 });
        // Inscribed angle chords
        d.line(P.x, P.y, A.x, A.y, { color: PALETTE.copper, width: 2.5 });
        d.line(P.x, P.y, B.x, B.y, { color: PALETTE.copper, width: 2.5 });
        // Tangent at P
        const tx = -Math.sin(pAng) * 72;
        const ty = Math.cos(pAng) * 72;
        d.line(P.x - tx, P.y - ty, P.x + tx, P.y + ty, { color: PALETTE.cobalt, width: 1.8, dash: [5, 4] });
        d.line(cx, cy, P.x, P.y, { color: PALETTE.cobalt, width: 1.4, dash: [3, 4] });

        d.dot(cx, cy, 4.5, PALETTE.inkDark, '#ffffff', 1.5);
        d.dot(A.x, A.y, 5.5, PALETTE.inkDark, '#ffffff', 1.6);
        d.dot(B.x, B.y, 5.5, PALETTE.inkDark, '#ffffff', 1.6);
        d.dot(P.x, P.y, 7.5, PALETTE.copper, '#ffffff', 2.2);

        d.text('O', cx - 14, cy - 8, { size: 12, color: PALETTE.inkDark, mono: true });
        d.text('A', A.x + 14, A.y + 10, { size: 12.5, color: PALETTE.inkDark, mono: true });
        d.text('B', B.x - 14, B.y + 10, { size: 12.5, color: PALETTE.inkDark, mono: true });
        d.text('P', P.x + Math.cos(pAng) * 18, P.y + Math.sin(pAng) * 18, { size: 13, weight: '700', color: PALETTE.copperDark, mono: true });

        const centralDeg = Math.round(((aB - aA) * 180) / Math.PI);
        d.badge(`∠AOB = ${centralDeg}°   ⇒   ∠APB = ${(centralDeg / 2).toFixed(0)}° (постоянен)`, 360, 308, {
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

  // 7. Similar Triangles (Homothety Dilation Rays)
  if (lessonId === 'similar-triangles') {
    return {
      title: bg ? 'Хомотетия: страните растат k пъти, а лицето — k² пъти' : 'Homothety dilation: sides scale by k, area scales by k²',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Върховете се плъзгат по лъчи от центъра O с коефициент k.' : 'Vertices glide along rays from center O by scale factor k.' },
        { start: 0.5, label: bg ? 'Всички ъгли остават равни, а при k = 2 лицето става точно 4 пъти по-голямо.' : 'All angles remain equal, and at k = 2 the area becomes 4× larger.' },
      ],
      draw(d, t) {
        const O = { x: 84, y: 266 };
        const base = [
          { x: 110, y: -18 },
          { x: 210, y: -18 },
          { x: 146, y: -96 },
        ];
        const k = 1 + 1.35 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));

        // Projection rays
        base.forEach((v) => {
          d.line(O.x, O.y, O.x + v.x * 2.65, O.y + v.y * 2.65, { color: PALETTE.gridStrong, width: 1.5, dash: [5, 4] });
        });

        const drawScaled = (scale, fill, stroke) => {
          d.ctx.save();
          d.ctx.beginPath();
          base.forEach((v, i) => {
            const x = O.x + v.x * scale;
            const y = O.y + v.y * scale;
            if (i === 0) d.ctx.moveTo(x, y);
            else d.ctx.lineTo(x, y);
          });
          d.ctx.closePath();
          d.ctx.fillStyle = fill;
          d.ctx.fill();
          d.ctx.strokeStyle = stroke;
          d.ctx.lineWidth = 2.4;
          d.ctx.stroke();
          d.ctx.restore();
        };

        drawScaled(k, PALETTE.copperSoft, PALETTE.copper);
        drawScaled(1, PALETTE.tealSoft, PALETTE.teal);
        d.dot(O.x, O.y, 6, PALETTE.inkDark, '#ffffff', 2);
        d.text('O', O.x - 14, O.y + 12, { size: 13, color: PALETTE.inkDark, mono: true });

        d.badge(`k = ${k.toFixed(2)}   |   S′ / S = k² = ${(k * k).toFixed(2)}`, 480, 48, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13, h: 30 });
      },
    };
  }

  // 8. Solid Geometry and Volumes (Sweeping Cross-Section Slicer!)
  if (lessonId === 'solid-geometry-and-volumes') {
    return {
      title: bg ? 'Принцип на Кавалиери: сечения на цилиндър и конус по височината z' : 'Cavalieri cross-section sweep: cylinder vs cone along height z',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Хоризонталната равнина се издига от основата z = 0 до върха z = h.' : 'A horizontal plane sweeps from base z = 0 to apex z = h.' },
        { start: 0.45, label: bg ? 'При цилиндъра сечението е постоянно πr², а при конуса намалява квадратично.' : 'Cylinder cross-sections stay constant πr² while the cone shrinks quadratically.' },
        { start: 0.78, label: bg ? 'Интегрирането на сеченията дава V_конус = (1/3) · V_цилиндър.' : 'Accumulating the slices yields V_cone = (1/3) · V_cylinder.' },
      ],
      draw(d, t) {
        const z = 0.5 - 0.5 * Math.cos(t * Math.PI * 2); // 0..1
        const topY = 74;
        const botY = 248;
        const curY = lerp(botY, topY, z);
        const rx = 74;
        const ry = 22;

        // Left: Cylinder
        const cx1 = 200;
        d.line(cx1 - rx, topY, cx1 - rx, botY, { color: PALETTE.inkDark, width: 2 });
        d.line(cx1 + rx, topY, cx1 + rx, botY, { color: PALETTE.inkDark, width: 2 });
        const ellipse = (cx, cy, a, b, fill, stroke, lw = 1.8) => {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.ellipse(cx, cy, Math.max(1, a), Math.max(1, b), 0, 0, Math.PI * 2);
          if (fill) { d.ctx.fillStyle = fill; d.ctx.fill(); }
          if (stroke) { d.ctx.strokeStyle = stroke; d.ctx.lineWidth = lw; d.ctx.stroke(); }
          d.ctx.restore();
        };
        ellipse(cx1, botY, rx, ry, PALETTE.surface, PALETTE.inkDark, 1.8);
        ellipse(cx1, topY, rx, ry, 'rgba(255,255,255,0.4)', PALETTE.inkDark, 1.8);
        ellipse(cx1, curY, rx, ry, 'rgba(13,118,110,0.28)', PALETTE.teal, 2.4);
        d.text(bg ? 'Цилиндър: V = πr²h' : 'Cylinder: V = πr²h', cx1, 294, { size: 12.5, color: PALETTE.teal, mono: true });

        // Right: Cone
        const cx2 = 510;
        d.line(cx2, topY, cx2 - rx, botY, { color: PALETTE.inkDark, width: 2 });
        d.line(cx2, topY, cx2 + rx, botY, { color: PALETTE.inkDark, width: 2 });
        ellipse(cx2, botY, rx, ry, PALETTE.surface, PALETTE.inkDark, 1.8);
        const coneR = rx * (1 - z);
        const coneRy = ry * (1 - z);
        ellipse(cx2, curY, coneR, coneRy, 'rgba(224,109,56,0.32)', PALETTE.copper, 2.4);
        d.text(bg ? 'Конус: V = ⅓ πr²h' : 'Cone: V = ⅓ πr²h', cx2, 294, { size: 12.5, color: PALETTE.copperDark, mono: true });

        // Sweeping plane dashed line
        d.line(70, curY, 650, curY, { color: PALETTE.copper, width: 1.4, dash: [5, 5], alpha: 0.7 });
        d.badge(`z / h = ${z.toFixed(2)}   |   r_cone / r = ${(1 - z).toFixed(2)}`, 360, 34, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 9. Coordinate Plane & Distance
  if (lessonId === 'coordinate-plane') {
    return {
      title: bg ? 'Живо разстояние в координатната равнина: d = √(Δx² + Δy²)' : 'Live Cartesian distance: d = √(Δx² + Δy²)',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Точката B се движи, а проекциите Δx и Δy образуват правоъгълен триъгълник.' : 'Point B moves while projections Δx and Δy form a live right triangle.' },
        { start: 0.5, label: bg ? 'Дължината на отсечката AB се изчислява директно по Питагоровата теорема.' : 'Segment length AB follows directly from the Pythagorean theorem.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-1, 8], [-1, 5], { stepX: 1, stepY: 1 });
        const A = { x: 1, y: 1 };
        const ang = t * Math.PI * 2;
        const B = { x: 4.5 + 2.2 * Math.cos(ang), y: 2.6 + 1.5 * Math.sin(ang) };

        const ax = plane.toX(A.x), ay = plane.toY(A.y);
        const bx = plane.toX(B.x), by = plane.toY(B.y);
        const cx = bx, cy = ay;

        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(ax, ay); d.ctx.lineTo(cx, cy); d.ctx.lineTo(bx, by); d.ctx.closePath();
        d.ctx.fillStyle = PALETTE.copperSoft;
        d.ctx.fill();
        d.ctx.restore();

        d.line(ax, ay, cx, cy, { color: PALETTE.teal, width: 2.4, dash: [5, 4] });
        d.line(cx, cy, bx, by, { color: PALETTE.cobalt, width: 2.4, dash: [5, 4] });
        d.line(ax, ay, bx, by, { color: PALETTE.copper, width: 3.2 });

        d.dot(ax, ay, 6, PALETTE.inkDark, '#ffffff', 2);
        d.dot(bx, by, 7.5, PALETTE.copper, '#ffffff', 2);
        const dx = B.x - A.x;
        const dy = B.y - A.y;
        const dist = Math.hypot(dx, dy);

        d.text(`Δx = ${dx.toFixed(1)}`, (ax + cx) / 2, cy + 16, { size: 12, color: PALETTE.teal, mono: true });
        d.text(`Δy = ${dy.toFixed(1)}`, cx + 34, (cy + by) / 2, { size: 12, color: PALETTE.cobalt, mono: true });
        d.badge(`d = √(${dx.toFixed(1)}² + ${dy.toFixed(1)}²) = ${dist.toFixed(2)}`, 494, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 10. Line Equation (Pivoting Slope m & Shifting Intercept b)
  if (lessonId === 'line-equation') {
    return {
      title: bg ? 'Уравнение на права y = mx + b: ротация по наклон m и изместване по b' : 'Line y = mx + b: pivoting slope m and shifting intercept b',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Промяната на наклона m завърта правата около пресечната точка (0, b).' : 'Changing slope m pivots the line around its y-intercept (0, b).' },
        { start: 0.55, label: bg ? 'Промяната на свободния член b плъзга правата успоредно нагоре и надолу.' : 'Changing intercept b translates the line parallel up and down.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-4, 4], [-3, 4], { stepX: 1, stepY: 1 });
        const m = t < 0.55 ? lerp(-1.5, 2, 0.5 - 0.5 * Math.cos(phaseProgress(t, 0, 0.55) * Math.PI * 2)) : 1;
        const b = t < 0.55 ? 0.5 : lerp(-1.5, 2.2, 0.5 - 0.5 * Math.cos(phaseProgress(t, 0.55, 1) * Math.PI * 2));

        d.plotFn(plane, (x) => m * x + b, { color: PALETTE.copper, width: 3 });

        // Rise / run triangle from x = 0 to x = 1
        const x0 = plane.toX(0), y0 = plane.toY(b);
        const x1 = plane.toX(1), y1 = plane.toY(m + b);
        d.line(x0, y0, x1, y0, { color: PALETTE.teal, width: 2.2 });
        d.line(x1, y0, x1, y1, { color: PALETTE.cobalt, width: 2.2 });
        d.dot(x0, y0, 6.5, PALETTE.inkDark, '#ffffff', 2);
        d.text('Δx = 1', (x0 + x1) / 2, y0 + 14, { size: 11, color: PALETTE.teal, mono: true });
        d.text(`m = ${m.toFixed(1)}`, x1 + 32, (y0 + y1) / 2, { size: 11.5, color: PALETTE.cobalt, mono: true });

        d.badge(`y = ${m.toFixed(1)}x ${b >= 0 ? '+' : '−'} ${Math.abs(b).toFixed(1)}`, 510, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 30 });
      },
    };
  }

  // 11. Circle Equation (Rotating Radius Tracing (x-h)^2 + (y-k)^2 = r^2)
  if (lessonId === 'circle-equation') {
    return {
      title: bg ? 'Окръжността като траектория на постоянен радиус r' : 'Circle equation traced by a constant radius r',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Точката P(x, y) обикаля центъра C(1, 0.5) на постоянно разстояние r = 2.5.' : 'Point P(x, y) orbits center C(1, 0.5) at constant distance r = 2.5.' },
        { start: 0.5, label: bg ? 'Във всеки момент (x − h)² + (y − k)² остава точно равно на r² = 6.25.' : 'At every instant (x − h)² + (y − k)² equals exactly r² = 6.25.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3.5, 5.5], [-2.8, 3.8], { stepX: 1, stepY: 1 });
        const h = 1, k = 0.5, r = 2.5;
        const ang = t * Math.PI * 2;
        const px = h + r * Math.cos(ang);
        const py = k + r * Math.sin(ang);

        const cx = plane.toX(h), cy = plane.toY(k);
        const sx = plane.toX(px), sy = plane.toY(py);
        const rxPx = plane.toX(h + r) - cx;
        const ryPx = cy - plane.toY(k + r);

        // Ghost circle
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.ellipse(cx, cy, rxPx, ryPx, 0, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 1.8;
        d.ctx.stroke();
        // Traced arc
        d.ctx.beginPath();
        d.ctx.ellipse(cx, cy, rxPx, ryPx, 0, 0, -ang, true);
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 2.8;
        d.ctx.stroke();
        d.ctx.restore();

        // Moving Pythagorean triangle
        d.line(cx, cy, sx, cy, { color: PALETTE.teal, width: 2.2, dash: [4, 4] });
        d.line(sx, cy, sx, sy, { color: PALETTE.cobalt, width: 2.2, dash: [4, 4] });
        d.line(cx, cy, sx, sy, { color: PALETTE.inkDark, width: 2.6 });
        d.dot(cx, cy, 5.5, PALETTE.inkDark, '#ffffff', 2);
        d.dot(sx, sy, 7.5, PALETTE.copper, '#ffffff', 2);

        d.badge(`(x−1)² + (y−0.5)² = ${(Math.pow(px - h, 2) + Math.pow(py - k, 2)).toFixed(2)} = r²`, 470, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 12. Vectors in the Plane (Parallelogram Addition + Dot Product Projection)
  if (lessonId === 'vectors-in-the-plane') {
    return {
      title: bg ? 'Събиране на вектори и ортогонална проекция (скаларно произведение)' : 'Vector addition and orthogonal projection (dot product)',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Докато векторът v се върти, сумата u + v следва диагонала на успоредника.' : 'As vector v rotates, sum u + v traces the parallelogram diagonal.' },
        { start: 0.48, label: bg ? 'При 90° сянката на v върху u изчезва: u · v = 0 (перпендикулярност).' : 'At 90° the shadow of v onto u vanishes: u · v = 0 (perpendicular).' },
        { start: 0.78, label: bg ? 'При тъп ъгъл проекцията обръща посоката си и u · v става отрицателно.' : 'Past 90° the projection flips sign and u · v becomes negative.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 26, w: 608, h: 284 }, [-3, 6], [-2.5, 4], { stepX: 1, stepY: 1 });
        const u = { x: 3.2, y: 0 };
        const ang = lerp(0.25, Math.PI * 1.15, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const v = { x: 2.4 * Math.cos(ang), y: 2.4 * Math.sin(ang) };
        const sum = { x: u.x + v.x, y: u.y + v.y };
        const dotVal = u.x * v.x + u.y * v.y;
        const projX = dotVal / (u.x * u.x) * u.x;

        const O = [plane.toX(0), plane.toY(0)];
        const U = [plane.toX(u.x), plane.toY(u.y)];
        const V = [plane.toX(v.x), plane.toY(v.y)];
        const S = [plane.toX(sum.x), plane.toY(sum.y)];
        const P = [plane.toX(projX), plane.toY(0)];

        // Parallelogram
        d.line(U[0], U[1], S[0], S[1], { color: PALETTE.gridStrong, width: 1.5, dash: [4, 4] });
        d.line(V[0], V[1], S[0], S[1], { color: PALETTE.gridStrong, width: 1.5, dash: [4, 4] });
        // Projection shadow
        d.line(V[0], V[1], P[0], P[1], { color: PALETTE.cobalt, width: 1.6, dash: [4, 4] });
        d.line(O[0], O[1], P[0], P[1], { color: PALETTE.cobalt, width: 5, alpha: 0.45 });

        d.arrow(O[0], O[1], U[0], U[1], { color: PALETTE.inkDark, width: 3 });
        d.arrow(O[0], O[1], V[0], V[1], { color: PALETTE.teal, width: 3 });
        d.arrow(O[0], O[1], S[0], S[1], { color: PALETTE.copper, width: 3 });

        d.text('u', U[0] + 10, U[1] + 14, { size: 13, weight: '700', color: PALETTE.inkDark, mono: true });
        d.text('v', V[0] - 12, V[1] - 12, { size: 13, weight: '700', color: PALETTE.teal, mono: true });
        d.text('u + v', S[0] + 22, S[1] - 8, { size: 12.5, weight: '700', color: PALETTE.copperDark, mono: true });

        const perp = Math.abs(dotVal) < 0.35;
        d.badge(`u · v = ${dotVal.toFixed(2)} ${perp ? '(⊥ 90°)' : ''}`, 512, 52, {
          bg: perp ? PALETTE.teal : PALETTE.inkDark,
          border: perp ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 13,
          h: 28,
        });
      },
    };
  }

  // 13. Conic Sections (Taut-String Ellipse Construction!)
  if (lessonId === 'conic-sections') {
    return {
      title: bg ? 'Фокусно свойство на елипсата: PF₁ + PF₂ = 2a (опъната нишка)' : 'Ellipse focal property: taut string PF₁ + PF₂ = 2a',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'Два фокуса F₁ и F₂ държат краищата на нишка с постоянна дължина 2a.' : 'Two foci F₁ and F₂ anchor a string of constant length 2a.' },
        { start: 0.5, label: bg ? 'Докато точката P се движи, единият участък се скъсява, а другият расте с точно толкова.' : 'As P glides around, one string segment shortens while the other lengthens equally.' },
      ],
      draw(d, t) {
        const cx = 360, cy = 172;
        const a = 210, b = 114;
        const c = Math.sqrt(a * a - b * b);
        const F1 = { x: cx - c, y: cy };
        const F2 = { x: cx + c, y: cy };
        const ang = t * Math.PI * 2;
        const P = { x: cx + a * Math.cos(ang), y: cy + b * Math.sin(ang) };

        // Full ellipse guide
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
        d.ctx.fillStyle = PALETTE.surface;
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        // Traced ellipse progress
        d.ctx.beginPath();
        d.ctx.ellipse(cx, cy, a, b, 0, 0, ang, false);
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.8;
        d.ctx.stroke();
        d.ctx.restore();

        // Taut focal string
        d.line(F1.x, F1.y, P.x, P.y, { color: PALETTE.copper, width: 2.8 });
        d.line(F2.x, F2.y, P.x, P.y, { color: PALETTE.teal, width: 2.8 });
        d.dot(F1.x, F1.y, 6, PALETTE.inkDark, '#ffffff', 2);
        d.dot(F2.x, F2.y, 6, PALETTE.inkDark, '#ffffff', 2);
        d.dot(P.x, P.y, 7.5, PALETTE.copper, '#ffffff', 2);
        d.text('F₁', F1.x, F1.y + 18, { size: 12.5, color: PALETTE.inkDark, mono: true });
        d.text('F₂', F2.x, F2.y + 18, { size: 12.5, color: PALETTE.inkDark, mono: true });

        const d1 = Math.hypot(P.x - F1.x, P.y - F1.y) / 42;
        const d2 = Math.hypot(P.x - F2.x, P.y - F2.y) / 42;
        d.badge(`PF₁ (${d1.toFixed(2)}) + PF₂ (${d2.toFixed(2)}) = ${(d1 + d2).toFixed(2)} = 2a`, 360, 34, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13, h: 28 });
      },
    };
  }

  // 14. Analytic Geometry 3D (Rotating Plane, Normal Vector & Piercing Line)
  if (lessonId === 'analytic-geometry-3d') {
    return {
      title: bg ? 'Равнина в пространството, нормален вектор n и пресичаща права' : '3D plane, normal vector n, and piercing line',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Нормалният вектор n стои строго перпендикулярен на всяка права в равнината.' : 'Normal vector n stands perpendicular to every vector inside the plane.' },
        { start: 0.5, label: bg ? 'Пространствената права пробива равнината в единствената точка P₀.' : 'The 3D line pierces the plane at the unique intersection point P₀.' },
      ],
      draw(d, t) {
        const yaw = -0.6 + 0.7 * Math.sin(t * Math.PI * 2);
        const pitch = 0.48;
        const proj = (x, y, z) => {
          const rx = x * Math.cos(yaw) - y * Math.sin(yaw);
          const ry = x * Math.sin(yaw) + y * Math.cos(yaw);
          const py = ry * Math.sin(pitch) - z * Math.cos(pitch);
          return { x: 360 + rx * 68, y: 186 + py * 68 };
        };

        // 3D axes
        const O = proj(0, 0, 0);
        const X = proj(2.4, 0, 0);
        const Y = proj(0, 2.4, 0);
        const Z = proj(0, 0, 2.2);
        d.arrow(O.x, O.y, X.x, X.y, { color: PALETTE.mutedLight, width: 1.6, head: 6 });
        d.arrow(O.x, O.y, Y.x, Y.y, { color: PALETTE.mutedLight, width: 1.6, head: 6 });
        d.arrow(O.x, O.y, Z.x, Z.y, { color: PALETTE.mutedLight, width: 1.6, head: 6 });
        d.text('x', X.x + 10, X.y, { size: 12, color: PALETTE.muted, mono: true });
        d.text('y', Y.x + 10, Y.y, { size: 12, color: PALETTE.muted, mono: true });
        d.text('z', Z.x, Z.y - 12, { size: 12, color: PALETTE.muted, mono: true });

        // Lower half of piercing line (behind plane)
        const L1 = proj(-1.4, -0.7, -1.3);
        const P0 = proj(0.2, 0.2, 0.2);
        const L2 = proj(1.8, 1.1, 1.7);
        d.line(L1.x, L1.y, P0.x, P0.y, { color: PALETTE.cobalt, width: 2.2, dash: [4, 4] });

        // Tilted plane patch
        const corners = [proj(-1.8, -1.6, 0.2), proj(1.8, -1.6, 0.2), proj(1.8, 1.6, 0.2), proj(-1.8, 1.6, 0.2)];
        d.ctx.save();
        d.ctx.beginPath();
        corners.forEach((pt, i) => (i === 0 ? d.ctx.moveTo(pt.x, pt.y) : d.ctx.lineTo(pt.x, pt.y)));
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(13, 118, 110, 0.16)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        d.ctx.restore();

        // Normal vector & upper half of piercing line
        const Ntip = proj(0.2, 0.2, 1.85);
        d.arrow(P0.x, P0.y, Ntip.x, Ntip.y, { color: PALETTE.copper, width: 3 });
        d.line(P0.x, P0.y, L2.x, L2.y, { color: PALETTE.cobalt, width: 2.8 });
        d.dot(P0.x, P0.y, 7, PALETTE.copper, '#ffffff', 2);

        d.text('n (⊥)', Ntip.x + 22, Ntip.y, { size: 12.5, weight: '700', color: PALETTE.copperDark, mono: true });
        d.text('P₀', P0.x - 16, P0.y + 14, { size: 12.5, weight: '700', color: PALETTE.inkDark, mono: true });
        d.badge('n · (r − r₀) = 0', 360, 306, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 13.5, h: 28 });
      },
    };
  }

  // 15. Sine and Cosine (Iconic Unit-Circle-to-Wave Unroller!)
  if (lessonId === 'sine-and-cosine') {
    return {
      title: bg ? 'Единичната окръжност развива живата синусоида sin(θ)' : 'The unit circle unrolls the live sine wave sin(θ)',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Докато точката обикаля единичната окръжност, вертикалата y е точно sin(θ).' : 'As the point orbits the unit circle, vertical height y is exact sin(θ).' },
        { start: 0.5, label: bg ? 'Хоризонталната проекция x е cos(θ), изоставаща с точно π/2.' : 'Horizontal projection x is cos(θ), shifted by exactly π/2.' },
      ],
      draw(d, t) {
        const cx = 148, cy = 172, R = 92;
        const theta = t * Math.PI * 2;
        const px = cx + R * Math.cos(theta);
        const py = cy - R * Math.sin(theta);

        // Unit circle
        d.line(cx - R - 18, cy, cx + R + 18, cy, { color: PALETTE.gridStrong, width: 1.4 });
        d.line(cx, cy - R - 18, cx, cy + R + 18, { color: PALETTE.gridStrong, width: 1.4 });
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        d.ctx.restore();

        // cos and sin legs
        d.line(cx, cy, px, cy, { color: PALETTE.teal, width: 3 });
        d.line(px, cy, px, py, { color: PALETTE.copper, width: 3.2 });
        d.line(cx, cy, px, py, { color: PALETTE.inkDark, width: 2.2 });

        // Wave panel on right
        const wx0 = 296, wx1 = 682, ww = wx1 - wx0;
        d.box(wx0 - 8, 52, ww + 16, 240, { fill: '#fbfcfe', stroke: PALETTE.gridStrong, r: 10 });
        d.line(wx0, cy, wx1, cy, { color: PALETTE.gridStrong, width: 1.4 });

        // Full ghost sine wave
        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * Math.PI * 2;
          const x = wx0 + (i / 120) * ww;
          const y = cy - Math.sin(a) * R;
          if (i === 0) d.ctx.moveTo(x, y);
          else d.ctx.lineTo(x, y);
        }
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 1.6;
        d.ctx.stroke();

        // Active traced sine wave up to theta
        d.ctx.beginPath();
        const steps = Math.max(2, Math.round(t * 120));
        for (let i = 0; i <= steps; i++) {
          const a = (i / 120) * Math.PI * 2;
          const x = wx0 + (i / 120) * ww;
          const y = cy - Math.sin(a) * R;
          if (i === 0) d.ctx.moveTo(x, y);
          else d.ctx.lineTo(x, y);
        }
        d.ctx.strokeStyle = PALETTE.copper;
        d.ctx.lineWidth = 3;
        d.ctx.stroke();
        d.ctx.restore();

        const waveX = wx0 + t * ww;
        d.line(px, py, waveX, py, { color: PALETTE.copper, width: 1.5, dash: [4, 4] });
        d.dot(px, py, 7, PALETTE.copper, '#ffffff', 2);
        d.dot(waveX, py, 7, PALETTE.copper, '#ffffff', 2);

        d.badge(`θ = ${Math.round((theta * 180) / Math.PI)}°   |   sin(θ) = ${Math.sin(theta).toFixed(2)}   |   cos(θ) = ${Math.cos(theta).toFixed(2)}`, 360, 28, {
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

  // 16. Law of Cosines and Sines (Hinged Angle Sweeping Through 90 deg!)
  if (lessonId === 'law-of-cosines-and-sines') {
    return {
      title: bg ? 'Косинусова теорема: промяна на ъгъл γ през 90° (Питагор)' : 'Law of Cosines: sweeping angle γ through 90° (Pythagoras)',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'При остър ъгъл γ < 90° косинусът е положителен, затова c² < a² + b².' : 'For acute γ < 90°, cos(γ) > 0 so c² < a² + b².' },
        { start: 0.45, label: bg ? 'Точно при γ = 90° косинусът е 0 и остава Питагоровата теорема c² = a² + b².' : 'Right at γ = 90°, cos(γ) = 0 and Pythagoras c² = a² + b² emerges.' },
        { start: 0.72, label: bg ? 'При тъп ъгъл γ > 90° косинусът е отрицателен, затова c² > a² + b².' : 'For obtuse γ > 90°, cos(γ) < 0 so c² > a² + b².' },
      ],
      draw(d, t) {
        const deg = 35 + 105 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const rad = (deg * Math.PI) / 180;
        const scale = 32;
        const a = 5, b = 4;
        const C = { x: 280, y: 242 };
        const B = { x: C.x + a * scale, y: C.y };
        const A = { x: C.x + b * scale * Math.cos(rad), y: C.y - b * scale * Math.sin(rad) };
        const cLen = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad));
        const isRight = Math.abs(deg - 90) < 3.5;

        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(C.x, C.y); d.ctx.lineTo(B.x, B.y); d.ctx.lineTo(A.x, A.y); d.ctx.closePath();
        d.ctx.fillStyle = isRight ? PALETTE.tealSoft : PALETTE.copperSoft;
        d.ctx.fill();
        d.ctx.restore();

        d.line(C.x, C.y, B.x, B.y, { color: PALETTE.inkDark, width: 2.8 });
        d.line(C.x, C.y, A.x, A.y, { color: PALETTE.inkDark, width: 2.8 });
        d.line(A.x, A.y, B.x, B.y, { color: isRight ? PALETTE.teal : PALETTE.copper, width: 3.4 });

        d.dot(C.x, C.y, 5.5, PALETTE.inkDark, '#ffffff', 1.8);
        d.dot(B.x, B.y, 5.5, PALETTE.inkDark, '#ffffff', 1.8);
        d.dot(A.x, A.y, 7, PALETTE.copper, '#ffffff', 2);

        d.text(`a = ${a}`, (C.x + B.x) / 2, C.y + 18, { size: 12.5, color: PALETTE.inkDark, mono: true });
        d.text(`b = ${b}`, (C.x + A.x) / 2 - 22, (C.y + A.y) / 2, { size: 12.5, color: PALETTE.inkDark, mono: true });
        d.text(`c = ${cLen.toFixed(2)}`, (A.x + B.x) / 2 + 26, (A.y + B.y) / 2 - 12, { size: 13.5, weight: '700', color: isRight ? PALETTE.teal : PALETTE.copperDark, mono: true });

        d.badge(`γ = ${Math.round(deg)}°   |   c² = ${a * a} + ${b * b} − 2·${a}·${b}·cos(${Math.round(deg)}°) = ${(cLen * cLen).toFixed(1)}`, 360, 40, {
          bg: isRight ? PALETTE.teal : PALETTE.inkDark,
          border: isRight ? PALETTE.teal : PALETTE.inkDark,
          color: '#ffffff',
          mono: true,
          size: 12.5,
          h: 30,
        });
      },
    };
  }

  // 17. Trigonometric Identities (sin^2 + cos^2 = 1 Live Energy Balance)
  if (lessonId === 'trigonometric-identities') {
    return {
      title: bg ? 'Основно тъждество: sin²(θ) + cos²(θ) = 1 за всеки ъгъл θ' : 'Pythagorean identity: sin²(θ) + cos²(θ) = 1 for every angle θ',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Докато θ се мени, sin²(θ) и cos²(θ) преливат стойност едно в друго.' : 'As θ rotates, sin²(θ) and cos²(θ) trade height back and forth.' },
        { start: 0.5, label: bg ? 'Сборът на двата стълба винаги остава заключен точно на височина 1.' : 'Their stacked bar height remains locked at exactly 1.' },
      ],
      draw(d, t) {
        const theta = t * Math.PI * 2;
        const s = Math.sin(theta);
        const c = Math.cos(theta);
        const s2 = s * s;
        const c2 = c * c;

        // Left: unit circle
        const cx = 190, cy = 176, R = 96;
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(cx, cy, R, 0, Math.PI * 2);
        d.ctx.strokeStyle = PALETTE.gridStrong;
        d.ctx.lineWidth = 2;
        d.ctx.stroke();
        d.ctx.restore();
        const px = cx + R * c, py = cy - R * s;
        d.line(cx, cy, px, cy, { color: PALETTE.teal, width: 3.2 });
        d.line(px, cy, px, py, { color: PALETTE.copper, width: 3.2 });
        d.line(cx, cy, px, py, { color: PALETTE.inkDark, width: 2.2 });
        d.dot(px, py, 7, PALETTE.copper, '#ffffff', 2);

        // Right: stacked bar always = 1
        const bx = 400, by = 270, bh = 180;
        d.line(bx - 24, by - bh, bx + 250, by - bh, { color: PALETTE.inkDark, width: 1.6, dash: [5, 4] });
        d.text('1.00', bx + 266, by - bh, { size: 12, weight: '700', color: PALETTE.inkDark, mono: true });
        d.line(bx - 24, by, bx + 250, by, { color: PALETTE.inkDark, width: 1.6 });

        d.box(bx, by - s2 * bh, 54, s2 * bh, { fill: PALETTE.copper, stroke: null, r: 5 });
        d.box(bx + 76, by - c2 * bh, 54, c2 * bh, { fill: PALETTE.teal, stroke: null, r: 5 });
        // Stacked sum bar
        d.box(bx + 164, by - s2 * bh, 64, s2 * bh, { fill: PALETTE.copper, stroke: '#ffffff', lineWidth: 1, r: 4 });
        d.box(bx + 164, by - bh, 64, c2 * bh, { fill: PALETTE.teal, stroke: '#ffffff', lineWidth: 1, r: 4 });

        d.text('sin²θ', bx + 27, by + 18, { size: 12, color: PALETTE.copperDark, mono: true });
        d.text('cos²θ', bx + 103, by + 18, { size: 12, color: PALETTE.teal, mono: true });
        d.text('sin²+cos²', bx + 196, by + 18, { size: 12, weight: '700', color: PALETTE.inkDark, mono: true });

        d.badge(`${s2.toFixed(2)} + ${c2.toFixed(2)} = 1.00`, 360, 34, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 14, h: 28 });
      },
    };
  }

  // 18. Inverse Trig and Equations
  if (lessonId === 'inverse-trig-and-equations') {
    return {
      title: bg ? 'Хоризонталната права y = k пресича sin(x) безкрайно много пъти' : 'Horizontal line y = k cuts sin(x) infinitely many times',
      durationMs: 8500,
      phases: [
        { start: 0, label: bg ? 'В главния интервал [−π/2, π/2] съществува единствено решение x₀ = arcsin(k).' : 'Inside the principal interval [−π/2, π/2] there is one unique root x₀ = arcsin(k).' },
        { start: 0.5, label: bg ? 'Всички останали решения идват от симетрията π − x₀ и периода 2π.' : 'All other solutions come from symmetry π − x₀ and period 2π.' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 56, y: 28, w: 608, h: 280 }, [-4.2, 7.2], [-1.5, 1.5], { stepX: 1, stepY: 0.5 });
        // Principal branch highlight [-pi/2, pi/2]
        const px1 = plane.toX(-Math.PI / 2);
        const px2 = plane.toX(Math.PI / 2);
        d.box(px1, 30, px2 - px1, 276, { fill: 'rgba(13, 118, 110, 0.08)', stroke: PALETTE.tealBorder, lineWidth: 1, r: 0 });
        d.text('[−π/2, π/2]', (px1 + px2) / 2, 46, { size: 11, color: PALETTE.teal, mono: true });

        d.plotFn(plane, Math.sin, { color: PALETTE.inkDark, width: 2.6 });

        const k = 0.85 * Math.sin(t * Math.PI * 2);
        const ky = plane.toY(k);
        d.line(58, ky, 662, ky, { color: PALETTE.copper, width: 2, dash: [5, 4] });

        const x0 = Math.asin(k);
        const roots = [x0, Math.PI - x0, x0 + 2 * Math.PI, -Math.PI - x0];
        roots.forEach((r, idx) => {
          if (r < -4.1 || r > 7.1) return;
          const rx = plane.toX(r);
          d.dot(rx, ky, idx === 0 ? 7.5 : 5.5, idx === 0 ? PALETTE.teal : PALETTE.copper, '#ffffff', 2);
        });

        d.badge(`k = ${k.toFixed(2)}   ⇒   arcsin(k) = ${x0.toFixed(2)} rad`, 506, 286, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 19. Trigonometric Graphs and Waves (Traveling Harmonic Wave + Spring Oscillator)
  if (lessonId === 'trigonometric-graphs-and-waves') {
    return {
      title: bg ? 'Хармонична вълна y = A · sin(ωx − φ) и вертикален осцилатор' : 'Traveling harmonic wave y = A · sin(ωx − φ) and oscillator',
      durationMs: 8000,
      phases: [
        { start: 0, label: bg ? 'Амплитудата A определя височината на гребените, а фазата φ движи вълната.' : 'Amplitude A controls crest height while phase φ drives wave travel.' },
        { start: 0.5, label: bg ? 'Честотата ω сгъстява или разрежда трептенията в единица време.' : 'Frequency ω compresses or stretches oscillations per unit length.' },
      ],
      draw(d, t) {
        const A = 0.75 + 0.45 * Math.sin(t * Math.PI * 2);
        const omega = 1.6 + 0.7 * Math.sin(t * Math.PI * 2);
        const phase = t * Math.PI * 6;
        const plane = d.gridPlane({ x: 146, y: 30, w: 528, h: 274 }, [0, 8], [-1.5, 1.5], { stepX: 1, stepY: 0.5 });

        d.plotFn(plane, (x) => A * Math.sin(omega * x - phase), { color: PALETTE.copper, width: 3 });

        // Coupled spring-mass oscillator on the left
        const y0 = A * Math.sin(-phase);
        const massY = plane.toY(y0);
        const mx = 84;
        d.line(mx, 38, mx, massY - 12, { color: PALETTE.muted, width: 2, dash: [3, 3] });
        d.box(mx - 18, massY - 12, 36, 24, { fill: PALETTE.teal, stroke: '#ffffff', lineWidth: 2, r: 6 });
        d.line(mx + 18, massY, plane.toX(0), massY, { color: PALETTE.teal, width: 1.8, dash: [4, 4] });
        d.dot(plane.toX(0), massY, 6.5, PALETTE.copper, '#ffffff', 2);

        d.badge(`A = ${A.toFixed(2)},  ω = ${omega.toFixed(2)}`, 558, 52, { bg: PALETTE.inkDark, border: PALETTE.inkDark, color: '#ffffff', mono: true, size: 12.5, h: 28 });
      },
    };
  }

  // 20. Geometric Transformations and Isometries
  if (lessonId === 'geometric-transformations-and-isometries') {
    return {
      title: bg ? 'Изометрии и хомотетия: какво се запазва и какво се променя' : 'Isometries and homothety: what stays invariant and what scales',
      durationMs: 10000,
      phases: [
        { start: 0, label: bg ? 'Транслацията пренася фигурата по вектор v без да променя дължини, ъгли или ориентация.' : 'Translation shifts every point by vector v, preserving lengths, angles, and orientation.' },
        { start: 0.25, label: bg ? 'Ротацията завърта триъгълника около O на 90° като пряка изометрия.' : 'Rotation turns the triangle around O by 90° as a direct isometry.' },
        { start: 0.50, label: bg ? 'Осевата симетрия запазва дължините и лицето, но обръща ориентацията на върховете.' : 'Reflection preserves lengths and area, while reversing vertex orientation.' },
        { start: 0.75, label: bg ? 'Хомотетията с коефициент k умножава дължините по |k|, а лицето по k².' : 'Homothety with factor k multiplies lengths by |k| and area by k².' },
      ],
      draw(d, t) {
        const plane = d.gridPlane({ x: 34, y: 26, w: 652, h: 288 }, [-5.2, 5.2], [-2.8, 3.2], { stepX: 1, stepY: 1 });
        const base = [
          { x: 0.7, y: 0.5, lbl: 'A' },
          { x: 2.5, y: 0.5, lbl: 'B' },
          { x: 1.2, y: 2.0, lbl: 'C' },
        ];

        const drawPoly = (pts, fill, stroke, width = 2.4, dash = null) => {
          d.ctx.save();
          if (dash) d.ctx.setLineDash(dash);
          d.ctx.beginPath();
          pts.forEach((p, i) => {
            const sx = plane.toX(p.x);
            const sy = plane.toY(p.y);
            if (i === 0) d.ctx.moveTo(sx, sy);
            else d.ctx.lineTo(sx, sy);
          });
          d.ctx.closePath();
          d.ctx.fillStyle = fill;
          d.ctx.fill();
          d.ctx.strokeStyle = stroke;
          d.ctx.lineWidth = width;
          d.ctx.stroke();
          d.ctx.restore();
        };

        // Always draw base reference triangle
        drawPoly(base, 'rgba(28,30,42,0.08)', PALETTE.inkDark, 1.8, [4, 3]);
        base.forEach((p) => {
          d.dot(plane.toX(p.x), plane.toY(p.y), 3.6, PALETTE.inkDark);
        });

        let cur = base;
        let badgeTxt = '';
        let badgeColor = PALETTE.teal;

        if (t < 0.25) {
          const p = easeInOutCubic(phaseProgress(t, 0.02, 0.21));
          const dx = 2.0 * p;
          const dy = 0.65 * p;
          cur = base.map((v) => ({ x: v.x + dx, y: v.y + dy, lbl: `${v.lbl}'` }));
          d.arrow(plane.toX(base[0].x), plane.toY(base[0].y), plane.toX(cur[0].x), plane.toY(cur[0].y), { color: PALETTE.teal, width: 2.2, head: 7 });
          badgeTxt = bg ? 'Транслация T_v  |  d′ = d,  S′ = S' : 'Translation T_v  |  d′ = d,  S′ = S';
        } else if (t < 0.50) {
          const p = easeInOutCubic(phaseProgress(t, 0.27, 0.46));
          const ang = (Math.PI / 2) * p;
          const c = Math.cos(ang);
          const s = Math.sin(ang);
          cur = base.map((v) => ({ x: v.x * c - v.y * s, y: v.x * s + v.y * c, lbl: `${v.lbl}'` }));
          // Arc for vertex B
          d.ctx.save();
          d.ctx.beginPath();
          const ox = plane.toX(0);
          const oy = plane.toY(0);
          const r = Math.hypot(plane.toX(base[1].x) - ox, plane.toY(base[1].y) - oy);
          const startA = Math.atan2(plane.toY(base[1].y) - oy, plane.toX(base[1].x) - ox);
          d.ctx.arc(ox, oy, r, startA, startA - ang, true);
          d.ctx.strokeStyle = PALETTE.cobalt;
          d.ctx.lineWidth = 1.8;
          d.ctx.setLineDash([4, 3]);
          d.ctx.stroke();
          d.ctx.restore();
          badgeTxt = bg ? `Ротация R_${Math.round(p * 90)}°  |  d′ = d,  S′ = S` : `Rotation R_${Math.round(p * 90)}°  |  d′ = d,  S′ = S`;
          badgeColor = PALETTE.cobalt;
        } else if (t < 0.75) {
          const p = easeInOutCubic(phaseProgress(t, 0.52, 0.71));
          cur = base.map((v) => ({ x: lerp(v.x, -v.x, p), y: v.y, lbl: `${v.lbl}'` }));
          // Mirror line Oy
          d.line(plane.toX(0), 30, plane.toX(0), 308, { color: PALETTE.copper, width: 2.6, dash: [6, 4] });
          base.forEach((v, idx) => {
            d.line(plane.toX(v.x), plane.toY(v.y), plane.toX(cur[idx].x), plane.toY(cur[idx].y), { color: PALETTE.copperBorder, width: 1.4, dash: [3, 3] });
          });
          badgeTxt = bg ? 'Осева симетрия S_Oy  |  d′ = d, обратна ориентация' : 'Reflection S_Oy  |  d′ = d, reverses orientation';
          badgeColor = PALETTE.copper;
        } else {
          const p = easeInOutCubic(phaseProgress(t, 0.77, 0.96));
          const k = lerp(1.0, 1.5, p);
          cur = base.map((v) => ({ x: v.x * k, y: v.y * k, lbl: `${v.lbl}'` }));
          cur.forEach((v) => {
            d.line(plane.toX(0), plane.toY(0), plane.toX(v.x), plane.toY(v.y), { color: PALETTE.mutedLight, width: 1.4, dash: [4, 3] });
          });
          badgeTxt = bg ? `Хомотетия k = ${k.toFixed(2)}  |  S′ = ${(k * k).toFixed(2)}·S` : `Homothety k = ${k.toFixed(2)}  |  S′ = ${(k * k).toFixed(2)}·S`;
          badgeColor = PALETTE.inkDark;
        }

        drawPoly(cur, 'rgba(224,109,56,0.18)', PALETTE.copper, 2.8);
        cur.forEach((v) => {
          d.dot(plane.toX(v.x), plane.toY(v.y), 4.8, PALETTE.copper, '#ffffff', 1.8);
          d.text(v.lbl, plane.toX(v.x) + 10, plane.toY(v.y) - 9, { size: 11, weight: '700', color: PALETTE.copperDark, mono: true });
        });

        d.badge(badgeTxt, 510, 48, { bg: badgeColor, border: 'transparent', color: '#ffffff', mono: true, size: 11.5, h: 28 });
      },
    };
  }

  // 21. Polar Coordinates & Parametric Curves (Sweeping polar ray & infinitesimal wedges)
  if (lessonId === 'polar-coordinates-and-parametric-curves') {
    return {
      title: bg ? 'Полярно изчертаване на роза r = 2.6 cos(3θ) и сектори ½ r² Δθ' : 'Polar sweep of rose r = 2.6 cos(3θ) and sector wedges ½ r² Δθ',
      durationMs: 9000,
      phases: [
        { start: 0, label: bg ? 'Лъчът (r, θ) обикаля полюса и изчертава трите листа за θ ∈ [0, π].' : 'The ray (r, θ) sweeps around the pole, tracing all 3 petals over θ ∈ [0, π].' },
        { start: 0.55, label: bg ? 'Всеки тънък сектор има лице ½ r(θ)² Δθ, а сборът им дава точното полярно лице.' : 'Each thin wedge contributes ½ r(θ)² Δθ, summing to the exact polar area.' },
      ],
      draw(d, t) {
        const sweep = easeInOutCubic(phaseProgress(t, 0.04, 0.92));
        const thetaMax = Math.PI;
        const curTheta = sweep * thetaMax;
        const a = 2.6;
        const k = 3;

        const cx = 205;
        const cy = 172;
        const scale = 46;

        d.box(24, 24, 362, 294, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        [1, 2, 2.6].forEach((rad) => {
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.arc(cx, cy, rad * scale, 0, Math.PI * 2);
          d.ctx.strokeStyle = PALETTE.grid;
          d.ctx.lineWidth = 1.2;
          d.ctx.stroke();
          d.ctx.restore();
        });
        d.line(cx - 138, cy, cx + 138, cy, { color: PALETTE.gridStrong, width: 1.3 });
        d.line(cx, cy - 134, cx, cy + 134, { color: PALETTE.gridStrong, width: 1.3 });

        // Ghost full rose
        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const th = (i / 180) * thetaMax;
          const r = a * Math.cos(k * th);
          const px = cx + r * Math.cos(th) * scale;
          const py = cy - r * Math.sin(th) * scale;
          if (i === 0) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        }
        d.ctx.strokeStyle = 'rgba(28,30,42,0.16)';
        d.ctx.lineWidth = 1.6;
        d.ctx.setLineDash([4, 4]);
        d.ctx.stroke();
        d.ctx.restore();

        // Swept sector wedges & accumulated area
        const nWedges = 48;
        const dth = thetaMax / nWedges;
        let accumArea = 0;
        for (let i = 0; i < nWedges; i++) {
          const t0 = i * dth;
          const t1 = (i + 1) * dth;
          if (t0 >= curTheta) break;
          const tEnd = Math.min(t1, curTheta);
          const mid = (t0 + tEnd) / 2;
          const rm = a * Math.cos(k * mid);
          accumArea += 0.5 * rm * rm * (tEnd - t0);

          const r0 = a * Math.cos(k * t0);
          const r1 = a * Math.cos(k * tEnd);
          const isLatest = tEnd >= curTheta - dth * 0.6;
          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.moveTo(cx, cy);
          d.ctx.lineTo(cx + r0 * Math.cos(t0) * scale, cy - r0 * Math.sin(t0) * scale);
          d.ctx.lineTo(cx + r1 * Math.cos(tEnd) * scale, cy - r1 * Math.sin(tEnd) * scale);
          d.ctx.closePath();
          d.ctx.fillStyle = isLatest ? 'rgba(224,109,56,0.42)' : 'rgba(45,122,110,0.20)';
          d.ctx.fill();
          d.ctx.strokeStyle = isLatest ? PALETTE.copper : 'rgba(45,122,110,0.45)';
          d.ctx.lineWidth = isLatest ? 1.6 : 0.8;
          d.ctx.stroke();
          d.ctx.restore();
        }

        // Drawn curve up to curTheta
        const steps = Math.max(2, Math.round(sweep * 180));
        d.ctx.save();
        d.ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const th = (i / 180) * thetaMax;
          const r = a * Math.cos(k * th);
          const px = cx + r * Math.cos(th) * scale;
          const py = cy - r * Math.sin(th) * scale;
          if (i === 0) d.ctx.moveTo(px, py);
          else d.ctx.lineTo(px, py);
        }
        d.ctx.strokeStyle = PALETTE.teal;
        d.ctx.lineWidth = 2.8;
        d.ctx.stroke();
        d.ctx.restore();

        // Active radius ray
        const curR = a * Math.cos(k * curTheta);
        const tipX = cx + curR * Math.cos(curTheta) * scale;
        const tipY = cy - curR * Math.sin(curTheta) * scale;
        d.line(cx, cy, tipX, tipY, { color: PALETTE.copper, width: 2.6 });
        d.dot(cx, cy, 4.5, PALETTE.inkDark, '#ffffff', 1.5);
        d.dot(tipX, tipY, 6.2, PALETTE.copper, '#ffffff', 2);

        // Right info panel
        d.box(406, 24, 290, 294, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Полярна роза r = 2.6 cos(3θ)' : 'Polar rose r = 2.6 cos(3θ)', 551, 52, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.box(426, 70, 250, 54, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.4, r: 8 });
        d.text(`θ = ${(curTheta * 180 / Math.PI).toFixed(0)}°   |   r(θ) = ${curR.toFixed(2)}`, 551, 98, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });

        d.box(426, 138, 250, 74, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.4, r: 8 });
        d.text(bg ? 'Натрупано лице A(θ)' : 'Accumulated area A(θ)', 551, 160, { size: 11.5, weight: '700', color: PALETTE.copperDark });
        const totalExact = (Math.PI * a * a) / 4;
        d.text(`${accumArea.toFixed(2)}  /  ${totalExact.toFixed(2)}`, 551, 188, { size: 16, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(426, 228, 250, 72, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('A = ½ ∫₀^π r(θ)² dθ = ¼ π a²', 551, 255, { size: 12.5, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Нечетно k = 3 → точно 3 листа' : 'Odd k = 3 → exactly 3 petals', 551, 281, { size: 11, weight: '600', color: '#f3a683' });
      },
    };
  }

  if (lessonId === 'hyperbolic-functions-and-catenary') {
    return {
      title: bg
        ? 'Движение на (cosh t, sinh t) по X² − Y² = 1 и провисване на верижна линия'
        : 'Point (cosh t, sinh t) gliding on X² − Y² = 1 & hanging catenary',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Точката (cosh t, sinh t) се плъзга по хиперболата и замита сектор с площ t/2.'
            : 'The point (cosh t, sinh t) glides along the hyperbola sweeping sector area t/2.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Верижната линия y = a·cosh(x/a) се извива над параболата при по-големи |x|.'
            : 'The catenary y = a·cosh(x/a) rises steeper than a parabola as |x| grows.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const param = lerp(-1.35, 1.35, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const ch = Math.cosh(param);
        const sh = Math.sinh(param);

        // Left panel: Unit hyperbola
        d.box(24, 24, 336, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text('X² − Y² = 1', 192, 46, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });
        const ox = 88;
        const oy = 172;
        const sc = 46;

        // Axes & asymptotes
        d.line(42, oy, 344, oy, { color: PALETTE.gridStrong, width: 1.4 });
        d.line(ox, 66, ox, 278, { color: PALETTE.gridStrong, width: 1.4 });
        ctx.save();
        ctx.strokeStyle = '#d5dae4';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + 104, oy - 104);
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + 104, oy + 104);
        ctx.stroke();
        ctx.restore();

        // Shaded sector
        ctx.save();
        ctx.fillStyle = 'rgba(224, 109, 56, 0.22)';
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + sc, oy);
        for (let i = 1; i <= 24; i++) {
          const u = (param * i) / 24;
          ctx.lineTo(ox + Math.cosh(u) * sc, oy - Math.sinh(u) * sc);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Hyperbola curve
        ctx.save();
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const u = lerp(-1.42, 1.42, i / 60);
          const hx = ox + Math.cosh(u) * sc;
          const hy = oy - Math.sinh(u) * sc;
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.stroke();
        ctx.restore();

        const px = ox + ch * sc;
        const py = oy - sh * sc;
        d.line(ox, oy, px, py, { color: PALETTE.copper, width: 2.2 });
        d.line(px, oy, px, py, { color: PALETTE.teal, width: 1.8, dash: [4, 3] });
        d.dot(px, py, 6, PALETTE.copper, '#ffffff', 2);
        d.text(`cosh=${ch.toFixed(2)}  sinh=${sh.toFixed(2)}`, 192, 299, { size: 11.5, weight: '700', color: PALETTE.teal, mono: true });

        // Right panel: Hanging catenary vs parabola
        d.box(378, 24, 318, 292, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Верижна линия y = a cosh(x/a)' : 'Catenary y = a cosh(x/a)', 537, 48, { size: 13, weight: '800', color: PALETTE.inkDark });
        const cx0 = 537;
        const cy0 = 228;
        const a = 1.1;

        // Parabola comparison (dashed teal)
        ctx.save();
        ctx.strokeStyle = PALETTE.teal;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const u = lerp(-1.8, 1.8, i / 50);
          const yp = a + (u * u) / (2 * a);
          const sx = cx0 + u * 68;
          const sy = cy0 - yp * 38;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.restore();

        // Catenary curve (solid copper)
        ctx.save();
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const u = lerp(-1.8, 1.8, i / 50);
          const yc = a * Math.cosh(u / a);
          const sx = cx0 + u * 68;
          const sy = cy0 - yc * 38;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.restore();

        const beadX = cx0 + param * 68;
        const beadY = cy0 - a * Math.cosh(param / a) * 38;
        d.dot(beadX, beadY, 6.5, PALETTE.inkDark, '#ffffff', 2);

        d.box(402, 244, 270, 56, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('cosh²t − sinh²t = 1.000', 537, 266, { size: 13, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Оранжево: верижна линия | Синьо: парабола' : 'Orange: catenary | Teal: parabola', 537, 288, { size: 10.5, weight: '600', color: '#f3a683' });
      },
    };
  }

  // 23. Triangle Centers and Remarkable Lines (Live Euler Line H-G-O as apex C glides)
  if (lessonId === 'triangle-centers-and-lines') {
    return {
      title: bg
        ? 'Медицентър G, център O, ортоцентър H и правата на Ойлер при движение на върха C'
        : 'Centroid G, circumcenter O, orthocenter H and the Euler line as vertex C glides',
      durationMs: 10000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При остроъгълен триъгълник O и H стоят вътре, а G винаги дели OH в отношение 1:2.'
            : 'In an acute triangle O and H stay inside, while G always splits OH in ratio 1:2.',
        },
        {
          start: 0.45,
          label: bg
            ? 'При тъпоъгълен триъгълник O и H излизат навън, но H, G и O остават на една права.'
            : 'In an obtuse triangle O and H move outside, yet H, G, and O remain strictly collinear.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const cxWorld = 0.25 + 2.65 * Math.sin(t * Math.PI * 2);
        const A = { x: -2.4, y: -1.1 };
        const B = { x: 2.4, y: -1.1 };
        const C = { x: cxWorld, y: 1.85 };

        // World to canvas inside left panel
        const ox = 226;
        const oy = 186;
        const sc = 44;
        const toP = (p) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

        // Compute G, O, H, I
        const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
        const D = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
        const a2 = A.x * A.x + A.y * A.y;
        const b2 = B.x * B.x + B.y * B.y;
        const c2 = C.x * C.x + C.y * C.y;
        const O = {
          x: (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / D,
          y: (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / D,
        };
        const H = { x: 3 * G.x - 2 * O.x, y: 3 * G.y - 2 * O.y };
        const aLen = Math.hypot(B.x - C.x, B.y - C.y);
        const bLen = Math.hypot(A.x - C.x, A.y - C.y);
        const cLen = Math.hypot(A.x - B.x, A.y - B.y);
        const per = aLen + bLen + cLen;
        const I = {
          x: (aLen * A.x + bLen * B.x + cLen * C.x) / per,
          y: (aLen * A.y + bLen * B.y + cLen * C.y) / per,
        };
        const R = Math.hypot(A.x - O.x, A.y - O.y);
        const area = 0.5 * Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y));
        const rIn = (2 * area) / per;

        const maxSide2 = Math.max(aLen * aLen, bLen * bLen, cLen * cLen);
        const sumOther2 = aLen * aLen + bLen * bLen + cLen * cLen - maxSide2;
        const isObtuse = maxSide2 > sumOther2 + 0.15;
        const isRight = Math.abs(maxSide2 - sumOther2) <= 0.15;

        // Left canvas clipped panel
        d.box(24, 22, 424, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        ctx.save();
        ctx.beginPath();
        ctx.rect(26, 24, 420, 292);
        ctx.clip();

        const pA = toP(A);
        const pB = toP(B);
        const pC = toP(C);
        const pG = toP(G);
        const pO = toP(O);
        const pH = toP(H);
        const pI = toP(I);

        // Circumcircle & incircle
        ctx.beginPath();
        ctx.arc(pO.x, pO.y, R * sc, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(45,122,110,0.35)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(pI.x, pI.y, rIn * sc, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(28,30,42,0.35)';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Triangle fill & outline
        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.lineTo(pC.x, pC.y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(45,122,110,0.08)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Medians faint
        d.line(pC.x, pC.y, (pA.x + pB.x) / 2, (pA.y + pB.y) / 2, { color: '#cbd0dc', width: 1.3 });
        d.line(pA.x, pA.y, (pB.x + pC.x) / 2, (pB.y + pC.y) / 2, { color: '#cbd0dc', width: 1.3 });
        d.line(pB.x, pB.y, (pA.x + pC.x) / 2, (pA.y + pC.y) / 2, { color: '#cbd0dc', width: 1.3 });

        // Euler line H - G - O
        d.line(pO.x, pO.y, pH.x, pH.y, { color: PALETTE.copper, width: 2.8 });

        // Dots & labels
        d.dot(pA.x, pA.y, 4.5, PALETTE.inkDark);
        d.dot(pB.x, pB.y, 4.5, PALETTE.inkDark);
        d.dot(pC.x, pC.y, 5.5, PALETTE.copper, '#ffffff', 1.8);
        d.text('A', pA.x - 12, pA.y + 12, { size: 11.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('B', pB.x + 12, pB.y + 12, { size: 11.5, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('C', pC.x, pC.y - 14, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });

        d.dot(pO.x, pO.y, 5.5, PALETTE.teal, '#ffffff', 1.8);
        d.dot(pG.x, pG.y, 5.5, PALETTE.copper, '#ffffff', 1.8);
        d.dot(pH.x, pH.y, 5.5, PALETTE.cobalt, '#ffffff', 1.8);
        d.dot(pI.x, pI.y, 4.2, PALETTE.inkDark, '#ffffff', 1.4);

        d.text('O', pO.x - 13, pO.y - 9, { size: 11, weight: '800', color: PALETTE.teal, mono: true });
        d.text('G', pG.x + 12, pG.y - 8, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('H', pH.x + 13, pH.y + 11, { size: 11, weight: '800', color: PALETTE.cobalt, mono: true });
        ctx.restore();

        // Right telemetry card
        const dGO = Math.hypot(G.x - O.x, G.y - O.y);
        const dHG = Math.hypot(H.x - G.x, H.y - G.y);
        d.box(464, 22, 232, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Права на Ойлер' : 'Euler Line', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        const typeTxt = isRight
          ? (bg ? 'Правоъгълен' : 'Right triangle')
          : isObtuse
            ? (bg ? 'Тъпоъгълен (O, H вън)' : 'Obtuse (O, H outside)')
            : (bg ? 'Остроъгълен (вътре)' : 'Acute (all inside)');
        d.box(482, 68, 196, 44, {
          fill: isObtuse ? PALETTE.copperSoft : PALETTE.tealSoft,
          stroke: isObtuse ? PALETTE.copper : PALETTE.teal,
          lineWidth: 1.4,
          r: 8,
        });
        d.text(typeTxt, 580, 90, {
          size: 12,
          weight: '800',
          color: isObtuse ? PALETTE.copperDark : PALETTE.teal,
        });

        d.box(482, 126, 196, 78, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`GO = ${dGO.toFixed(2)}`, 580, 148, { size: 12.5, weight: '700', color: PALETTE.teal, mono: true });
        d.text(`HG = ${dHG.toFixed(2)}`, 580, 170, { size: 12.5, weight: '700', color: PALETTE.cobalt, mono: true });
        d.text(dGO > 0.03 ? 'HG / GO = 2.00' : 'O = G = H', 580, 192, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(482, 220, 196, 80, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('H — G — O', 580, 248, { size: 15, weight: '800', color: '#f3a683', mono: true });
        d.text('HG = 2 · GO', 580, 276, { size: 13.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // 24. Polygons and Regular Polygons (Morphing n = 3..12 with fan triangulation & area limit)
  if (lessonId === 'polygons-and-regular-polygons') {
    return {
      title: bg
        ? 'Правилен n-ъгълник: (n−2) триъгълника и приближаване към кръга при n → ∞'
        : 'Regular n-gon: (n−2) fan triangles and area approaching the circle as n → ∞',
      durationMs: 10000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Всеки изпъкнал n-ъгълник се триангулира от един връх на точно (n − 2) триъгълника.'
            : 'Every convex n-gon triangulates from one vertex into exactly (n − 2) triangles.',
        },
        {
          start: 0.52,
          label: bg
            ? 'С нарастването на n апотемата r → R и лицето на многоъгълника клони към πR².'
            : 'As n grows, the apothem r → R and the polygon area approaches the circle area πR².',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const seq = [3, 4, 5, 6, 8, 12];
        const idx = Math.min(seq.length - 1, Math.floor(t * seq.length));
        const n = seq[idx];
        const local = (t * seq.length) - idx;
        const revealTri = clamp01(local / 0.65);

        const cx = 216;
        const cy = 172;
        const R = 112;

        d.box(24, 22, 386, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        // Circumcircle
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.strokeStyle = PALETTE.gridStrong;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.restore();

        const verts = [];
        for (let k = 0; k < n; k++) {
          const ang = -Math.PI / 2 + (2 * Math.PI * k) / n;
          verts.push({ x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) });
        }

        // Fan triangles from vertex 0
        const triCount = n - 2;
        const shownTris = Math.max(1, Math.ceil(revealTri * triCount));
        for (let k = 0; k < shownTris; k++) {
          const v1 = verts[k + 1];
          const v2 = verts[k + 2];
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(verts[0].x, verts[0].y);
          ctx.lineTo(v1.x, v1.y);
          ctx.lineTo(v2.x, v2.y);
          ctx.closePath();
          ctx.fillStyle = k % 2 === 0 ? 'rgba(45,122,110,0.16)' : 'rgba(224,109,56,0.15)';
          ctx.fill();
          ctx.restore();
        }

        // Diagonals from V0
        for (let k = 2; k <= n - 2; k++) {
          d.line(verts[0].x, verts[0].y, verts[k].x, verts[k].y, { color: PALETTE.copper, width: 1.8, dash: [5, 3] });
        }

        // Polygon border
        ctx.save();
        ctx.beginPath();
        verts.forEach((v, i) => {
          if (i === 0) ctx.moveTo(v.x, v.y);
          else ctx.lineTo(v.x, v.y);
        });
        ctx.closePath();
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.restore();

        // Apothem
        const mid01 = { x: (verts[0].x + verts[1].x) / 2, y: (verts[0].y + verts[1].y) / 2 };
        d.line(cx, cy, mid01.x, mid01.y, { color: PALETTE.teal, width: 2.2 });
        d.dot(cx, cy, 4, PALETTE.inkDark);

        verts.forEach((v, i) => {
          d.dot(v.x, v.y, i === 0 ? 5.5 : 4, i === 0 ? PALETTE.copper : PALETTE.inkDark, '#ffffff', 1.5);
        });

        // Right info card
        const sumDeg = (n - 2) * 180;
        const intDeg = sumDeg / n;
        const diags = (n * (n - 3)) / 2;
        const areaRatio = ((0.5 * n * Math.sin((2 * Math.PI) / n)) / Math.PI) * 100;

        d.box(426, 22, 270, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? `Правилен ${n}-ъгълник` : `Regular ${n}-gon`, 561, 48, { size: 14, weight: '800', color: PALETTE.inkDark });

        d.box(444, 68, 234, 62, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.4, r: 8 });
        d.text(`${n - 2} × 180° = ${sumDeg}°`, 561, 90, { size: 14, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`α = ${intDeg.toFixed(1)}°   |   d = ${diags}`, 561, 114, { size: 12, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(444, 144, 234, 68, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(bg ? 'Площ спрямо кръга πR²' : 'Area vs circle πR²', 561, 164, { size: 11.5, weight: '700', color: PALETTE.muted });
        d.box(462, 178, 198, 16, { fill: '#e6e9f0', stroke: null, r: 5 });
        d.box(462, 178, (198 * areaRatio) / 100, 16, { fill: PALETTE.copper, stroke: null, r: 5 });
        d.text(`${areaRatio.toFixed(1)}%`, 561, 203, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(444, 226, 234, 74, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('S = ½ · P · r', 561, 252, { size: 14, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Външни ъгли: винаги 360°' : 'Exterior sum: always 360°', 561, 279, { size: 11, weight: '600', color: '#f3a683' });
      },
    };
  }

  // 25. Right Triangle Metric Relations (Vertex C gliding on Thales semicircle, live h_c^2 = a_1 * b_1)
  if (lessonId === 'right-triangle-metric-relations') {
    return {
      title: bg
        ? 'Полуокръжност на Талес: h_c² = a₁·b₁, a² = c·a₁, b² = c·b₁ при плъзгане на върха C'
        : 'Thales semicircle: h_c² = a₁·b₁, a² = c·a₁, b² = c·b₁ as vertex C glides',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато C се движи по полуокръжността, ∠ACB остава 90°, а h_c е средно геометрично на a₁ и b₁.'
            : 'As C glides along the semicircle, ∠ACB stays 90° and h_c equals the geometric mean of a₁ and b₁.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Максимумът на h_c = c/2 се достига при равнобедрения 45°–45°–90° триъгълник (a₁ = b₁).'
            : 'The maximum h_c = c/2 occurs at the 45°–45°–90° isosceles right triangle (a₁ = b₁).',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const theta = lerp(Math.PI * 0.2, Math.PI * 0.8, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const ax = 54;
        const bx = 398;
        const baseY = 258;
        const R = (bx - ax) / 2;
        const mx = (ax + bx) / 2;

        const cx = mx - R * Math.cos(theta);
        const cy = baseY - R * Math.sin(theta);

        // Numeric coordinates normalized to c = 10
        const b1 = Number((5 * (1 - Math.cos(theta))).toFixed(2));
        const a1 = Number((10 - b1).toFixed(2));
        const hc = Math.sqrt(a1 * b1);
        const a = Math.sqrt(10 * a1);
        const b = Math.sqrt(10 * b1);

        d.box(22, 22, 412, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        // Semicircle
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, baseY, R, Math.PI, 0);
        ctx.fillStyle = 'rgba(45,122,110,0.05)';
        ctx.strokeStyle = PALETTE.gridStrong;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Two similar sub-triangles
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(ax, baseY);
        ctx.lineTo(cx, baseY);
        ctx.lineTo(cx, cy);
        ctx.closePath();
        ctx.fillStyle = 'rgba(224,109,56,0.14)';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx, baseY);
        ctx.lineTo(bx, baseY);
        ctx.lineTo(cx, cy);
        ctx.closePath();
        ctx.fillStyle = 'rgba(45,122,110,0.15)';
        ctx.fill();
        ctx.restore();

        // Edges, altitude, median
        d.line(ax, baseY, cx, cy, { color: PALETTE.copperDark, width: 2.8 });
        d.line(bx, baseY, cx, cy, { color: PALETTE.teal, width: 2.8 });
        d.line(ax, baseY, bx, baseY, { color: PALETTE.inkDark, width: 2.6 });
        d.line(cx, baseY, cx, cy, { color: PALETTE.cobalt, width: 2.8 });
        d.line(mx, baseY, cx, cy, { color: PALETTE.muted, width: 1.5, dash: [4, 3] });

        d.dot(ax, baseY, 4.5, PALETTE.inkDark);
        d.dot(bx, baseY, 4.5, PALETTE.inkDark);
        d.dot(cx, baseY, 4.5, PALETTE.cobalt);
        d.dot(cx, cy, 6, PALETTE.copper, '#ffffff', 1.8);

        d.text('A', ax - 10, baseY + 18, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('B', bx + 10, baseY + 18, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('C (90°)', cx, cy - 16, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`b₁=${b1.toFixed(1)}`, (ax + cx) / 2, baseY + 18, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`a₁=${a1.toFixed(1)}`, (cx + bx) / 2, baseY + 18, { size: 11, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`h=${hc.toFixed(2)}`, cx + 30, (baseY + cy) / 2, { size: 11.5, weight: '800', color: PALETTE.cobalt, mono: true });

        // Right telemetry card
        d.box(450, 22, 248, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Евклид VI.8 (c = 10)' : 'Euclid VI.8 (c = 10)', 574, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(468, 68, 212, 56, { fill: '#eef3fc', stroke: PALETTE.cobalt, lineWidth: 1.5, r: 8 });
        d.text(`h_c² = ${(hc * hc).toFixed(2)}`, 574, 88, { size: 13, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`a₁·b₁ = ${(a1 * b1).toFixed(2)} ✓`, 574, 110, { size: 12, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(468, 138, 212, 74, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`a = √(10·a₁) = ${a.toFixed(2)}`, 574, 160, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`b = √(10·b₁) = ${b.toFixed(2)}`, 574, 182, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`m_c = c/2 = 5.00`, 574, 202, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });

        d.box(468, 226, 212, 74, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(`a² + b² = ${(a * a + b * b).toFixed(1)} = c²`, 574, 252, { size: 12.5, weight: '800', color: '#86e3d3', mono: true });
        d.text(`a·b = c·h_c = ${(a * b).toFixed(1)}`, 574, 278, { size: 12, weight: '700', color: '#f3a683', mono: true });
      },
    };
  }

  // 26. Heron's Formula & Triangle Area (Morphing classic triangles with live incircle r and Heron factors)
  if (lessonId === 'heron-formula-and-triangle-area') {
    return {
      title: bg
        ? 'Формула на Херон: S = √(p(p−a)(p−b)(p−c)) и вписана окръжност S = p·r'
        : 'Heron’s formula: S = √(p(p−a)(p−b)(p−c)) and incircle area S = p·r',
      durationMs: 10000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Хероновият триъгълник 13–14–15 има цели страни, полупериметър p = 21, лице S = 84 и r = 4.'
            : 'Heronian triangle 13–14–15 has integer sides, semiperimeter p = 21, area S = 84, and r = 4.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Плавен преход към равнобедрен (5–5–6) и равностранен (10–10–10): S = p·r остава точно.'
            : 'Smooth morph to isosceles (5–5–6) and equilateral (10–10–10): S = p·r remains exact.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const shapes = [
          [13, 14, 15],
          [10, 10, 12],
          [12, 12, 12],
          [13, 14, 15],
        ];
        const seg = t * 3;
        const idx = Math.min(2, Math.floor(seg));
        const u = easeInOutCubic(seg - idx);
        const a = lerp(shapes[idx][0], shapes[idx + 1][0], u);
        const b = lerp(shapes[idx][1], shapes[idx + 1][1], u);
        const c = lerp(shapes[idx][2], shapes[idx + 1][2], u);

        const p = (a + b + c) / 2;
        const S = Math.sqrt(Math.max(0.001, p * (p - a) * (p - b) * (p - c)));
        const r = S / p;
        const R = (a * b * c) / (4 * S);
        const cxM = (b * b + c * c - a * a) / (2 * c);
        const cyM = Math.sqrt(Math.max(0.01, b * b - cxM * cxM));
        const ixM = (b * c + c * cxM) / (a + b + c);
        const iyM = (c * cyM) / (a + b + c);

        const scale = 17.5;
        const offX = 228 - (c / 2) * scale;
        const baseY = 266;
        const tx = (x) => offX + x * scale;
        const ty = (y) => baseY - y * scale;

        d.box(22, 22, 412, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        // Triangle
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(tx(0), ty(0));
        ctx.lineTo(tx(c), ty(0));
        ctx.lineTo(tx(cxM), ty(cyM));
        ctx.closePath();
        ctx.fillStyle = 'rgba(45,122,110,0.11)';
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 2.6;
        ctx.fill();
        ctx.stroke();

        // Incircle
        ctx.beginPath();
        ctx.arc(tx(ixM), ty(iyM), r * scale, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(224,109,56,0.18)';
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Altitude & inradius segment
        d.line(tx(cxM), ty(cyM), tx(cxM), baseY, { color: PALETTE.cobalt, width: 1.8, dash: [4, 3] });
        d.line(tx(ixM), ty(iyM), tx(ixM), baseY, { color: PALETTE.copperDark, width: 2 });
        d.dot(tx(ixM), ty(iyM), 4, PALETTE.copperDark);

        d.text(`c = ${c.toFixed(1)}`, tx(c / 2), baseY + 20, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`b = ${b.toFixed(1)}`, tx(cxM / 2) - 24, ty(cyM / 2), { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`a = ${a.toFixed(1)}`, tx((c + cxM) / 2) + 26, ty(cyM / 2), { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`r=${r.toFixed(2)}`, tx(ixM) + 24, ty(iyM / 2), { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });

        // Right telemetry panel
        d.box(450, 22, 248, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Формула на Херон' : 'Heron’s Formula', 574, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(468, 68, 212, 68, { fill: PALETTE.surface, stroke: PALETTE.gridStrong, r: 8 });
        d.text(`p = (a+b+c)/2 = ${p.toFixed(1)}`, 574, 90, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text(`(${(p - a).toFixed(1)})·(${(p - b).toFixed(1)})·(${(p - c).toFixed(1)})`, 574, 114, { size: 11.5, weight: '700', color: PALETTE.muted, mono: true });

        d.box(468, 148, 212, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(`S = ${S.toFixed(2)}`, 574, 174, { size: 17, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`p · r = ${(p * r).toFixed(2)} ✓`, 574, 198, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(468, 226, 212, 74, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(`r = S/p = ${r.toFixed(2)}`, 574, 252, { size: 13, weight: '800', color: '#f3a683', mono: true });
        d.text(`R = abc/4S = ${R.toFixed(2)}`, 574, 278, { size: 12.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // 27. Compass & Straightedge Constructions (Animated compass arcs sweeping out bisector rhombus APBQ)
  if (lessonId === 'compass-and-straightedge-constructions') {
    return {
      title: bg
        ? 'Построяване на симетрала с пергел: две дъги с радиус R → ромб APBQ → 90°'
        : 'Compass perpendicular bisector: equal arcs of radius R → rhombus APBQ → 90°',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Пергелът чертае дъга k(A, R), после със същия радиус дъга k(B, R).'
            : 'The compass sweeps arc k(A, R), then with identical radius sweeps k(B, R).',
        },
        {
          start: 0.56,
          label: bg
            ? 'Пресечните точки P и Q затварят ромб APBQ и правата PQ разполовява AB под 90°.'
            : 'Intersections P and Q close rhombus APBQ so line PQ bisects AB at exactly 90°.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const pArcA = easeInOutCubic(phaseProgress(t, 0.05, 0.34));
        const pArcB = easeInOutCubic(phaseProgress(t, 0.36, 0.64));
        const pLine = easeInOutCubic(phaseProgress(t, 0.68, 0.90));

        d.box(22, 22, 418, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        const ax = 136;
        const bx = 326;
        const cy = 170;
        const mx = (ax + bx) / 2;
        const R = 128;
        const half = (bx - ax) / 2;
        const h = Math.sqrt(R * R - half * half);
        const py = cy - h;
        const qy = cy + h;

        // Base segment AB
        d.line(ax, cy, bx, cy, { color: PALETTE.inkDark, width: 2.8 });
        d.dot(ax, cy, 5, PALETTE.inkDark);
        d.dot(bx, cy, 5, PALETTE.inkDark);
        d.text('A', ax - 16, cy + 5, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('B', bx + 16, cy + 5, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        // Arc from A: angle from -1.05 to +1.05 rad
        if (pArcA > 0.01) {
          const aStart = -1.05;
          const aEnd = lerp(aStart, 1.05, pArcA);
          ctx.save();
          ctx.beginPath();
          ctx.arc(ax, cy, R, aStart, aEnd);
          ctx.strokeStyle = PALETTE.copper;
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 4]);
          ctx.stroke();
          ctx.restore();
          if (pArcA < 0.99) {
            const tx = ax + R * Math.cos(aEnd);
            const ty = cy + R * Math.sin(aEnd);
            d.line(ax, cy, tx, ty, { color: PALETTE.copper, width: 1.8 });
            d.dot(tx, ty, 5.5, PALETTE.copper, '#ffffff', 1.8);
          }
        }

        // Arc from B: angle from pi-1.05 to pi+1.05 rad
        if (pArcB > 0.01) {
          const bStart = Math.PI - 1.05;
          const bEnd = lerp(bStart, Math.PI + 1.05, pArcB);
          ctx.save();
          ctx.beginPath();
          ctx.arc(bx, cy, R, bStart, bEnd);
          ctx.strokeStyle = PALETTE.teal;
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 4]);
          ctx.stroke();
          ctx.restore();
          if (pArcB < 0.99) {
            const tx = bx + R * Math.cos(bEnd);
            const ty = cy + R * Math.sin(bEnd);
            d.line(bx, cy, tx, ty, { color: PALETTE.teal, width: 1.8 });
            d.dot(tx, ty, 5.5, PALETTE.teal, '#ffffff', 1.8);
          }
        }

        // Intersections P & Q
        if (pArcB > 0.72) {
          d.dot(mx, py, 5.5, PALETTE.copperDark, '#ffffff', 1.8);
          d.dot(mx, qy, 5.5, PALETTE.copperDark, '#ffffff', 1.8);
          d.text('P', mx + 14, py - 4, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
          d.text('Q', mx + 14, qy + 12, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
        }

        // Rhombus + bisector PQ
        if (pLine > 0.02) {
          ctx.save();
          ctx.globalAlpha = pLine;
          ctx.beginPath();
          ctx.moveTo(ax, cy);
          ctx.lineTo(mx, py);
          ctx.lineTo(bx, cy);
          ctx.lineTo(mx, qy);
          ctx.closePath();
          ctx.fillStyle = 'rgba(43,92,168,0.10)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(43,92,168,0.45)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();

          const yTop = lerp(cy, py - 22, pLine);
          const yBot = lerp(cy, qy + 22, pLine);
          d.line(mx, yTop, mx, yBot, { color: PALETTE.cobalt, width: 2.8 });
          if (pLine > 0.7) {
            d.box(mx, cy - 13, 13, 13, { fill: 'transparent', stroke: PALETTE.cobalt, lineWidth: 1.8, r: 0 });
            d.dot(mx, cy, 4.5, PALETTE.cobalt);
            d.text('M', mx - 14, cy + 16, { size: 11.5, weight: '800', color: PALETTE.cobalt, mono: true });
          }
        }

        // Right step panel
        d.box(456, 22, 242, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Стъпки с пергел' : 'Compass Proof', 577, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        const stepIdx = t < 0.35 ? 1 : t < 0.66 ? 2 : 3;
        const cards = [
          { n: 1, txt: 'k(A, R),  R > AB/2', col: PALETTE.copper, soft: PALETTE.copperSoft },
          { n: 2, txt: 'k(B, R) ∩ k(A, R) = {P, Q}', col: PALETTE.teal, soft: PALETTE.tealSoft },
          { n: 3, txt: '△APQ ≅ △BPQ (SSS)', col: PALETTE.cobalt, soft: '#e6edf8' },
        ];
        cards.forEach((c, idx) => {
          const y = 70 + idx * 54;
          const active = stepIdx >= c.n;
          d.box(474, y, 206, 42, { fill: active ? c.soft : PALETTE.surface, stroke: active ? c.col : PALETTE.gridStrong, lineWidth: active ? 1.6 : 1.1, r: 8 });
          d.text(c.txt, 577, y + 21, { size: 11.5, weight: '800', color: active ? c.col : PALETTE.muted, mono: true });
        });

        d.box(474, 236, 206, 62, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('PQ ⊥ AB  (90°)', 577, 258, { size: 13.5, weight: '800', color: '#86e3d3', mono: true });
        d.text('AM = MB', 577, 281, { size: 12.5, weight: '700', color: '#f3a683', mono: true });
      },
    };
  }

  // 28. Thales's Theorem & Midsegment (Gliding parallel AA' ∥ BB' preserving OA/AB = OA'/A'B')
  if (lessonId === 'thales-theorem-and-midsegment') {
    return {
      title: bg
        ? 'Плъзгане на успоредната права AA′ ∥ BB′ и инвариантното отношение OA/AB = OA′/A′B′'
        : 'Sliding parallel AA′ ∥ BB′ preserving the exact Thales ratio OA/AB = OA′/A′B′',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато AA′ се плъзга успоредно на BB′, двете рамена се разделят в абсолютно същото отношение.'
            : 'As AA′ slides parallel to BB′, both rays are divided in the exact same proportion.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Точно по средата (k = 0.5) отсечката AA′ става средна отсечка на △OBB′ с дължина BB′/2!'
            : 'Right at the midpoint (k = 0.5), AA′ becomes the midsegment of △OBB′ with length BB′/2!',
        },
      ],
      draw(d, t) {
        const frac = lerp(0.26, 0.78, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const isMid = Math.abs(frac - 0.5) < 0.04;

        // Left geometry stage
        d.box(22, 22, 422, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        const ox = 56;
        const oy = 172;
        const bx = 408;
        const by = 56;
        const bpx = 408;
        const bpy = 282;
        const ax = lerp(ox, bx, frac);
        const ay = lerp(oy, by, frac);
        const apx = lerp(ox, bpx, frac);
        const apy = lerp(oy, bpy, frac);

        // Filled inner triangle OAA'
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(ox, oy);
        d.ctx.lineTo(ax, ay);
        d.ctx.lineTo(apx, apy);
        d.ctx.closePath();
        d.ctx.fillStyle = isMid ? 'rgba(45,122,110,0.18)' : 'rgba(224,109,56,0.13)';
        d.ctx.fill();
        d.ctx.restore();

        // Rays
        d.line(ox, oy, bx + 16, by - 5, { color: PALETTE.inkDark, width: 2.2 });
        d.line(ox, oy, bpx + 16, bpy + 5, { color: PALETTE.inkDark, width: 2.2 });
        // Parallel lines
        d.line(bx, by - 12, bpx, bpy + 12, { color: PALETTE.teal, width: 3 });
        d.line(ax, ay - 14, apx, apy + 14, { color: isMid ? PALETTE.teal : PALETTE.copper, width: 3 });

        d.dot(ox, oy, 5, PALETTE.inkDark);
        d.dot(ax, ay, 5.5, PALETTE.copper, '#ffffff', 1.8);
        d.dot(apx, apy, 5.5, PALETTE.copper, '#ffffff', 1.8);
        d.dot(bx, by, 5, PALETTE.teal, '#ffffff', 1.5);
        d.dot(bpx, bpy, 5, PALETTE.teal, '#ffffff', 1.5);

        d.text('O', ox - 16, oy + 4, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('A', ax - 10, ay - 16, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('A′', apx - 10, apy + 22, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('B', bx + 14, by, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text('B′', bpx + 14, bpy, { size: 12, weight: '800', color: PALETTE.teal, mono: true });

        // Numeric lengths normalized to OB = 10, OB' = 12
        const oa = 10 * frac;
        const ab = 10 * (1 - frac);
        const oap = 12 * frac;
        const abp = 12 * (1 - frac);
        const ratio = oa / ab;

        // Right telemetry card
        d.box(460, 22, 238, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Теорема на Талес' : 'Thales Theorem', 579, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(478, 68, 202, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`OA / AB = ${oa.toFixed(1)} / ${ab.toFixed(1)}`, 579, 89, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`= ${ratio.toFixed(2)}`, 579, 113, { size: 15, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(478, 142, 202, 62, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(`OA′ / A′B′ = ${oap.toFixed(1)} / ${abp.toFixed(1)}`, 579, 163, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`= ${(oap / abp).toFixed(2)} ✓`, 579, 187, { size: 15, weight: '800', color: PALETTE.teal, mono: true });

        d.box(478, 218, 202, 80, { fill: isMid ? PALETTE.teal : PALETTE.inkDark, stroke: isMid ? PALETTE.teal : PALETTE.inkDark, r: 9 });
        d.text(
          isMid ? (bg ? 'СРЕДНА ОТСЕЧКА!' : 'MIDSEGMENT!') : `AA′ / BB′ = ${frac.toFixed(2)}`,
          579,
          246,
          { size: 13.5, weight: '800', color: '#ffffff', mono: !isMid }
        );
        d.text(
          isMid ? 'AA′ = BB′ / 2' : 'OA / OB = OA′ / OB′',
          579,
          275,
          { size: 12.5, weight: '800', color: '#86e3d3', mono: true }
        );
      },
    };
  }

  // 29. Isosceles Triangle & Triangle Inequality (Hinged rods closing into a triangle only when a + b > c)
  if (lessonId === 'isosceles-triangle-and-triangle-inequality') {
    return {
      title: bg
        ? 'Шарнирни отсечки a + b > c и симетрия на равнобедрения триъгълник'
        : 'Hinged rods a + b > c and isosceles symmetry',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Когато a + b > c, двете бедра се издигат над основата и сключват триъгълник с равни ъгли при основата.'
            : 'When a + b > c, the two legs lift above the base and form an isosceles triangle with equal base angles.',
        },
        {
          start: 0.55,
          label: bg
            ? 'Когато основата c нарасне до a + b, триъгълникът се сплесква в отсечка, а при c > a + b върхът не може да се затвори.'
            : 'As base c reaches a + b, the triangle flattens into a segment, and for c > a + b the rods can no longer meet.',
        },
      ],
      draw(d, t) {
        const leg = 5.0; // a = b = 5
        const base = lerp(3.2, 11.4, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const valid = 2 * leg > base + 0.08;
        const scale = 28;
        const cx = 236;
        const baseY = 248;
        const halfBasePx = (base / 2) * scale;
        const ax = cx - halfBasePx;
        const bx = cx + halfBasePx;

        d.box(22, 22, 428, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.line(ax, baseY, bx, baseY, { color: PALETTE.inkDark, width: 3.4 });

        let baseAngleDeg = 0;
        let apexAngleDeg = 180;
        if (valid) {
          const h = Math.sqrt(Math.max(0, leg * leg - (base / 2) * (base / 2)));
          const cy = baseY - h * scale;
          baseAngleDeg = (Math.acos((base / 2) / leg) * 180) / Math.PI;
          apexAngleDeg = 180 - 2 * baseAngleDeg;

          d.ctx.save();
          d.ctx.beginPath();
          d.ctx.moveTo(ax, baseY);
          d.ctx.lineTo(bx, baseY);
          d.ctx.lineTo(cx, cy);
          d.ctx.closePath();
          d.ctx.fillStyle = 'rgba(224,109,56,0.14)';
          d.ctx.fill();
          d.ctx.restore();

          // Altitude / symmetry axis
          d.line(cx, cy, cx, baseY, { color: PALETTE.teal, width: 1.8, dash: [4, 3] });
          d.line(ax, baseY, cx, cy, { color: PALETTE.copper, width: 3 });
          d.line(bx, baseY, cx, cy, { color: PALETTE.copper, width: 3 });
          d.dot(cx, cy, 5.5, PALETTE.copperDark, '#ffffff', 1.8);
          d.text('C', cx, cy - 16, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
          d.text(`${baseAngleDeg.toFixed(0)}°`, ax + 26, baseY - 12, { size: 11, weight: '700', color: PALETTE.cobalt, mono: true });
          d.text(`${baseAngleDeg.toFixed(0)}°`, bx - 26, baseY - 12, { size: 11, weight: '700', color: PALETTE.cobalt, mono: true });
        } else {
          // Broken rods reaching toward each other
          const legPx = leg * scale;
          d.line(ax, baseY, ax + legPx * 0.96, baseY - legPx * 0.24, { color: PALETTE.copper, width: 3 });
          d.line(bx, baseY, bx - legPx * 0.96, baseY - legPx * 0.24, { color: PALETTE.copper, width: 3 });
          d.dot(ax + legPx * 0.96, baseY - legPx * 0.24, 4.5, PALETTE.copperDark);
          d.dot(bx - legPx * 0.96, baseY - legPx * 0.24, 4.5, PALETTE.copperDark);
          d.text(bg ? 'Не се достигат!' : 'Gap: cannot close!', cx, 162, { size: 13, weight: '800', color: PALETTE.copperDark });
        }

        d.dot(ax, baseY, 5, PALETTE.inkDark);
        d.dot(bx, baseY, 5, PALETTE.inkDark);
        d.text(`c = ${base.toFixed(1)}`, cx, baseY + 22, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });

        // Right telemetry card
        d.box(466, 22, 232, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Равнобедрен & a+b>c' : 'Isosceles & a+b>c', 582, 48, { size: 13, weight: '800', color: PALETTE.inkDark });

        d.box(484, 68, 196, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`a = b = 5.0`, 582, 91, { size: 13, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`a + b = 10.0  vs  c = ${base.toFixed(1)}`, 582, 114, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(484, 144, 196, 64, { fill: valid ? PALETTE.tealSoft : '#fee2e2', stroke: valid ? PALETTE.teal : '#dc2626', lineWidth: 1.5, r: 8 });
        d.text(valid ? 'a + b > c  ✓' : 'a + b ≤ c  ✗', 582, 170, { size: 14, weight: '800', color: valid ? PALETTE.teal : '#b91c1c', mono: true });
        d.text(
          valid ? `∠A = ∠B = ${baseAngleDeg.toFixed(0)}°` : bg ? 'Няма триъгълник' : 'No triangle',
          582,
          194,
          { size: 11.5, weight: '700', color: valid ? PALETTE.teal : '#b91c1c', mono: valid }
        );

        d.box(484, 222, 196, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(valid ? `∠C = ${apexAngleDeg.toFixed(0)}°` : '0 < c < 10', 582, 252, { size: 14, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'h_c = m_c = l_c' : 'altitude = median', 582, 278, { size: 11.5, weight: '700', color: '#f3a683', mono: bg });
      },
    };
  }

  // 30. Inscribed & Circumscribed Circles (Moving vertex on circumcircle showing live R, r and Euler ratio R >= 2r)
  if (lessonId === 'inscribed-and-circumscribed-circles') {
    return {
      title: bg
        ? 'Описана (R) и вписана (r) окръжност: динамика на r = S/p и R ≥ 2r'
        : 'Circumcircle (R) & Incircle (r): live r = S/p and Euler’s R ≥ 2r',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато върхът C се плъзга по описаната окръжност (R = const), вписаната окръжност r = S/p диша с триъгълника.'
            : 'As vertex C glides along the fixed circumcircle (R = const), the incircle r = S/p breathes with the triangle.',
        },
        {
          start: 0.5,
          label: bg
            ? 'При равностранен триъгълник I съвпада с O и вписаният радиус достига максимума си r = R / 2.'
            : 'At the equilateral configuration, I meets O and the inradius reaches its peak r = R / 2.',
        },
      ],
      draw(d, t) {
        const ox = 236;
        const oy = 172;
        const Rpx = 104;
        const angA = (210 * Math.PI) / 180;
        const angB = (-30 * Math.PI) / 180;
        const angC = (-90 + 52 * Math.sin(t * Math.PI * 2)) * (Math.PI / 180);

        const A = { x: ox + Rpx * Math.cos(angA), y: oy - Rpx * Math.sin(angA) };
        const B = { x: ox + Rpx * Math.cos(angB), y: oy - Rpx * Math.sin(angB) };
        const C = { x: ox + Rpx * Math.cos(angC), y: oy - Rpx * Math.sin(angC) };

        const dist = (P, Q) => Math.hypot(P.x - Q.x, P.y - Q.y);
        const a = dist(B, C);
        const b = dist(A, C);
        const c = dist(A, B);
        const perim = a + b + c;
        const p = perim / 2;
        const area = Math.sqrt(Math.max(0, p * (p - a) * (p - b) * (p - c)));
        const rPx = area / p;
        const Ix = (a * A.x + b * B.x + c * C.x) / perim;
        const Iy = (a * A.y + b * B.y + c * C.y) / perim;

        const Rval = 6.0;
        const rVal = (rPx / Rpx) * Rval;
        const isEqui = Math.abs(Rval / rVal - 2) < 0.04;

        d.box(22, 22, 428, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });

        // Circumcircle
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(ox, oy, Rpx, 0, Math.PI * 2);
        d.ctx.fillStyle = 'rgba(43,92,168,0.06)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.cobalt;
        d.ctx.lineWidth = 2.2;
        d.ctx.stroke();
        d.ctx.restore();

        // Triangle
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.moveTo(A.x, A.y);
        d.ctx.lineTo(B.x, B.y);
        d.ctx.lineTo(C.x, C.y);
        d.ctx.closePath();
        d.ctx.fillStyle = 'rgba(255,255,255,0.85)';
        d.ctx.fill();
        d.ctx.strokeStyle = PALETTE.inkDark;
        d.ctx.lineWidth = 2.4;
        d.ctx.stroke();
        d.ctx.restore();

        // Incircle
        d.ctx.save();
        d.ctx.beginPath();
        d.ctx.arc(Ix, Iy, rPx, 0, Math.PI * 2);
        d.ctx.fillStyle = isEqui ? 'rgba(45,122,110,0.22)' : 'rgba(224,109,56,0.18)';
        d.ctx.fill();
        d.ctx.strokeStyle = isEqui ? PALETTE.teal : PALETTE.copper;
        d.ctx.lineWidth = 2.5;
        d.ctx.stroke();
        d.ctx.restore();

        // Centers O & I
        d.line(ox, oy, Ix, Iy, { color: PALETTE.teal, width: 1.6, dash: [3, 2] });
        d.dot(ox, oy, 4.5, PALETTE.cobalt, '#ffffff', 1.4);
        d.dot(Ix, Iy, 4.5, PALETTE.copper, '#ffffff', 1.4);
        d.dot(A.x, A.y, 4.5, PALETTE.inkDark);
        d.dot(B.x, B.y, 4.5, PALETTE.inkDark);
        d.dot(C.x, C.y, 6, PALETTE.copperDark, '#ffffff', 2);

        d.text('O', ox - 12, oy - 8, { size: 11.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text('I', Ix + 12, Iy + 4, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });

        // Right telemetry card
        d.box(466, 22, 232, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Описана & Вписана' : 'Circum & Incircle', 582, 48, { size: 13, weight: '800', color: PALETTE.inkDark });

        d.box(484, 68, 196, 58, { fill: '#e6edf8', stroke: PALETTE.cobalt, lineWidth: 1.5, r: 8 });
        d.text(`R = ${Rval.toFixed(2)}  (const)`, 582, 97, { size: 13.5, weight: '800', color: PALETTE.cobalt, mono: true });

        d.box(484, 140, 196, 64, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`r = S / p = ${rVal.toFixed(2)}`, 582, 166, { size: 14, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`R / r = ${(Rval / rVal).toFixed(2)} ≥ 2`, 582, 190, { size: 12, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(484, 218, 196, 80, { fill: isEqui ? PALETTE.teal : PALETTE.inkDark, stroke: isEqui ? PALETTE.teal : PALETTE.inkDark, r: 9 });
        d.text(isEqui ? (bg ? 'РАВНОСТРАНЕН!' : 'EQUILATERAL!') : 'OI² = R(R − 2r)', 582, 248, { size: 13, weight: '800', color: '#ffffff', mono: !isEqui });
        d.text(isEqui ? 'O ≡ I,  R = 2r' : 'S = p·r = abc / 4R', 582, 276, { size: 12, weight: '700', color: '#86e3d3', mono: true });
      },
    };
  }

  // 31. Trapezoids & Special Quadrilaterals (Animated midsegment & cut-and-flip into rectangle S = m*h)
  if (lessonId === 'trapezoids-and-special-quadrilaterals') {
    return {
      title: bg
        ? 'Средна основа m = (a+b)/2 и превръщане на трапец в равнолицев правоъгълник S = m·h'
        : 'Midsegment m = (a+b)/2 and transforming a trapezoid into a rectangle of area S = m·h',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Средната основа MN свързва средите на бедрата и е равна на полусбора (a + b) / 2.'
            : 'Midsegment MN joins the leg midpoints and has exact length (a + b) / 2.',
        },
        {
          start: 0.48,
          label: bg
            ? 'Двете долни ъглови триъгълничета се завъртат на 180° около M и N и запълват правоъгълник m × h!'
            : 'The two lower corner triangles rotate 180° about M and N to complete an exact m × h rectangle!',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const pFlip = easeInOutCubic(phaseProgress(t, 0.48, 0.90));

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Равнолицево преобразуване: S = m · h' : 'Area Transformation: S = m · h', 239, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const cx = 239;
        const yBot = 248;
        const yTop = 108;
        const yMid = (yBot + yTop) / 2;
        const halfA = 148;
        const halfB = 72;
        const halfM = (halfA + halfB) / 2; // 110

        const xA = cx - halfA;
        const xB = cx + halfA;
        const xD = cx - halfB;
        const xC = cx + halfB;
        const xM = cx - halfM;
        const xN = cx + halfM;

        // Central rectangle ghost
        d.box(xM, yTop, halfM * 2, yBot - yTop, {
          fill: 'rgba(45,122,110,0.08)',
          stroke: PALETTE.teal,
          lineWidth: 1.4,
          r: 2,
        });

        // Fixed central hexagonal core of trapezoid (always stays)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xM, yBot);
        ctx.lineTo(xN, yBot);
        ctx.lineTo(xN, yMid);
        ctx.lineTo(xC, yTop);
        ctx.lineTo(xD, yTop);
        ctx.lineTo(xM, yMid);
        ctx.closePath();
        ctx.fillStyle = 'rgba(37,99,235,0.12)';
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Rotating corner triangles about M and N (0 -> PI)
        const ang = pFlip * Math.PI;
        const drawRotTri = (px, py, pts, fill, stroke) => {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(ang);
          ctx.beginPath();
          pts.forEach(([x, y], idx) => {
            const rx = x - px;
            const ry = y - py;
            if (idx === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          });
          ctx.closePath();
          ctx.fillStyle = fill;
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        };

        drawRotTri(xM, yMid, [[xA, yBot], [xM, yBot], [xM, yMid]], 'rgba(224,109,56,0.28)', PALETTE.copper);
        drawRotTri(xN, yMid, [[xN, yBot], [xB, yBot], [xN, yMid]], 'rgba(224,109,56,0.28)', PALETTE.copper);

        // Midsegment MN
        d.line(xM, yMid, xN, yMid, { color: PALETTE.copper, width: 2.8 });
        d.dot(xM, yMid, 5.5, PALETTE.copperDark, '#ffffff', 1.8);
        d.dot(xN, yMid, 5.5, PALETTE.copperDark, '#ffffff', 1.8);
        d.text('M', xM - 16, yMid + 4, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('N', xN + 16, yMid + 4, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('m = (a+b)/2', cx, yMid - 12, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('b', cx, yTop - 12, { size: 12, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text('a', cx, yBot + 20, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });

        // Right telemetry card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Трапец & Ромб' : 'Trapezoid & Rhombus', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text('m = (a + b) / 2', 584, 92, { size: 13, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('S = m · h', 584, 115, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 144, 192, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(bg ? 'Проекция на бедро' : 'Leg projection', 584, 166, { size: 11.5, weight: '700', color: PALETTE.teal });
        d.text('AH = (a − b) / 2', 584, 192, { size: 13, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Ромб: d₁ ⊥ d₂' : 'Rhombus: d₁ ⊥ d₂', 584, 248, { size: 12.5, weight: '800', color: '#86e3d3' });
        d.text('S = d₁ · d₂ / 2', 584, 276, { size: 13.5, weight: '800', color: '#f3a683', mono: true });
      },
    };
  }

  // 32. Metric Relations in Circle & Power of a Point (Rotating secant sweeping into tangent with invariant PA·PB = PT²)
  if (lessonId === 'metric-relations-in-circle-and-power-of-a-point') {
    return {
      title: bg
        ? 'Степен на точка: секущата се завърта към допирателната, а PA · PB = PT² остава постоянно'
        : 'Power of a point: secant sweeps toward the tangent while PA · PB = PT² stays constant',
      durationMs: 9600,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Докато секущата PAB се върти около P, отсечките PA и PB се менят, но PA · PB = d² − R² не мърда.'
            : 'As secant PAB rotates around P, PA and PB vary continuously while PA · PB = d² − R² never changes.',
        },
        {
          start: 0.55,
          label: bg
            ? 'В граничното положение A и B се сливат в допирната точка T: PA · PB → PT² = 144.'
            : 'In the limiting position, A and B merge into tangent point T: PA · PB → PT² = 144.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const R = 5;
        const dVal = 13;
        const power = dVal * dVal - R * R; // 144
        const maxAng = Math.asin(R / dVal);
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const ang = lerp(-maxAng * 0.82, maxAng * 0.995, wave);

        const ox = 166;
        const oy = 172;
        const scale = 19.5;
        const rPx = R * scale;
        const px = ox + dVal * scale;
        const py = oy;

        const hPerp = dVal * Math.sin(ang);
        const halfChord = Math.sqrt(Math.max(0, R * R - hPerp * hPerp));
        const proj = dVal * Math.cos(ang);
        const pa = Math.max(0, proj - halfChord);
        const pb = proj + halfChord;

        const ux = -Math.cos(ang);
        const uy = -Math.sin(ang);
        const ax = px + ux * pa * scale;
        const ay = py + uy * pa * scale;
        const bx = px + ux * pb * scale;
        const by = py + uy * pb * scale;

        // Tangent point T (top)
        const alpha = Math.acos(R / dVal);
        const tx = ox + rPx * Math.cos(alpha);
        const ty = oy - rPx * Math.sin(alpha);

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Инвариант PA · PB = PT² = d² − R²' : 'Invariant PA · PB = PT² = d² − R²', 239, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        // Circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(ox, oy, rPx, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(37,99,235,0.06)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();

        // Tangent PT & radius OT
        d.line(px, py, tx, ty, { color: PALETTE.copper, width: 2.2, dash: [5, 3] });
        d.line(ox, oy, tx, ty, { color: PALETTE.gridStrong, width: 1.6 });

        // Active rotating secant PAB
        d.line(px, py, bx, by, { color: PALETTE.cobalt, width: 2.8 });
        d.dot(ox, oy, 4, PALETTE.inkDark);
        d.dot(tx, ty, 5, PALETTE.copper, '#ffffff', 1.6);
        d.dot(ax, ay, 5.5, PALETTE.cobalt, '#ffffff', 1.6);
        d.dot(bx, by, 5.5, PALETTE.teal, '#ffffff', 1.6);
        d.dot(px, py, 6.5, PALETTE.copperDark, '#ffffff', 2);

        d.text('O', ox - 12, oy + 14, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('T', tx, ty - 14, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('P', px + 12, py + 4, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text('A', ax + 6, ay + 16, { size: 11.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text('B', bx - 12, by + 4, { size: 11.5, weight: '800', color: PALETTE.teal, mono: true });

        // Right telemetry card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Степен на точка' : 'Power of Point P', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: '#e6edf8', stroke: PALETTE.cobalt, lineWidth: 1.5, r: 8 });
        d.text(`PA = ${pa.toFixed(2)}`, 584, 91, { size: 13, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`PB = ${pb.toFixed(2)}`, 584, 114, { size: 13, weight: '800', color: PALETTE.teal, mono: true });

        d.box(488, 144, 192, 64, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`PT = 12.00  (PT² = 144)`, 584, 168, { size: 11.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`PA · PB = ${(pa * pb).toFixed(1)}`, 584, 193, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(`d² − R² = 13² − 5²`, 584, 248, { size: 12, weight: '700', color: '#cfd3df', mono: true });
        d.text(`= ${power} (const)`, 584, 276, { size: 14.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // 33. Unit Circle, Radians & Reduction Formulas (Rotating radius with live cos, sin, radian & quadrant signs)
  if (lessonId === 'unit-circle-radians-and-reduction-formulas') {
    return {
      title: bg
        ? 'Единична окръжност: радиан, координати (cos α, sin α) и знаци по квадранти'
        : 'Unit circle: radian arc, coordinates (cos α, sin α) and quadrant signs',
      durationMs: 10000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Точката M(cos α, sin α) обикаля окръжността с радиус 1: проекциите по x и y дават cos и sin.'
            : 'Point M(cos α, sin α) orbits the radius-1 circle: its x and y projections are cos α and sin α.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Преминаването през II, III и IV квадрант сменя знаците на cos и sin по формулите за привеждане.'
            : 'Crossing quadrants II, III, and IV flips the signs of cos and sin according to reduction formulas.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const deg = (t * 360) % 360;
        const rad = (deg * Math.PI) / 180;
        const cosV = Math.cos(rad);
        const sinV = Math.sin(rad);
        const quad = deg < 90 ? 'I' : deg < 180 ? 'II' : deg < 270 ? 'III' : 'IV';

        const cx = 228;
        const cy = 176;
        const rPx = 104;
        const px = cx + rPx * cosV;
        const py = cy - rPx * sinV;

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Единична окръжност (R = 1)' : 'Unit Circle (R = 1)', 228, 44, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        // Axes
        d.line(94, cy, 362, cy, { color: PALETTE.gridStrong, width: 1.6 });
        d.line(cx, 56, cx, 298, { color: PALETTE.gridStrong, width: 1.6 });

        // Circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
        ctx.strokeStyle = PALETTE.inkDark;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Swept radian arc
        ctx.beginPath();
        ctx.arc(cx, cy, rPx, 0, -rad, true);
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();

        // Projections cos (x) and sin (y)
        d.line(cx, cy, px, cy, { color: PALETTE.cobalt, width: 3 });
        d.line(px, cy, px, py, { color: PALETTE.copper, width: 3 });
        d.line(cx, cy, px, py, { color: PALETTE.inkDark, width: 2.4 });
        d.dot(px, py, 6.5, PALETTE.copper, '#ffffff', 2);

        d.text('I (+,+)', cx + 114, cy - 86, { size: 11, weight: '700', color: quad === 'I' ? PALETTE.teal : PALETTE.muted, mono: true });
        d.text('II (−,+)', cx - 118, cy - 86, { size: 11, weight: '700', color: quad === 'II' ? PALETTE.teal : PALETTE.muted, mono: true });
        d.text('III (−,−)', cx - 118, cy + 92, { size: 11, weight: '700', color: quad === 'III' ? PALETTE.teal : PALETTE.muted, mono: true });
        d.text('IV (+,−)', cx + 114, cy + 92, { size: 11, weight: '700', color: quad === 'IV' ? PALETTE.teal : PALETTE.muted, mono: true });

        // Right telemetry card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? `Квадрант ${quad}` : `Quadrant ${quad}`, 584, 48, { size: 14, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 60, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`α = ${deg.toFixed(0)}°`, 584, 91, { size: 14, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`${rad.toFixed(2)} rad (${(deg / 180).toFixed(2)}π)`, 584, 114, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(488, 142, 192, 64, { fill: '#e6edf8', stroke: PALETTE.cobalt, lineWidth: 1.5, r: 8 });
        d.text(`cos α = ${cosV.toFixed(2)}`, 584, 166, { size: 13.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`sin α = ${sinV.toFixed(2)}`, 584, 191, { size: 13.5, weight: '800', color: PALETTE.copperDark, mono: true });

        d.box(488, 220, 192, 78, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('cos²α + sin²α = 1', 584, 248, { size: 13, weight: '800', color: '#86e3d3', mono: true });
        d.text(`π rad = 180°`, 584, 276, { size: 12.5, weight: '700', color: '#f3a683', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 29. Angle Bisector Theorem & Triangle Ratios — Live Bisector Tracking
  // -------------------------------------------------------------------------
  if (lessonId === 'angle-bisector-theorem-and-triangle-ratios') {
    return {
      title: bg
        ? 'Теорема за ъглополовящата: AD / DB = AC / BC при движение на върха C'
        : 'Angle Bisector Theorem: AD / DB = AC / BC as vertex C moves',
      durationMs: 9000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При движение на върха C ъглополовящата CD поддържа два равни ъгъла γ/2 и премества точката D.'
            : 'As vertex C sweeps, angle bisector CD preserves equal angles γ/2 and shifts point D.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Отношението на отсечките m/n остава равно на b/a, а дължината е CD = √(ab − mn).'
            : 'The segment ratio m/n always equals b/a, and the bisector length is CD = √(ab − mn).',
        },
      ],
      draw(d, t) {
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const Ax = 74, Ay = 264;
        const Bx = 406, By = 264;
        const Cx = lerp(150, 336, wave);
        const Cy = 84;

        const bLen = Math.hypot(Cx - Ax, Cy - Ay); // AC
        const aLen = Math.hypot(Cx - Bx, Cy - By); // BC
        const cLen = Bx - Ax; // AB
        const ratio = bLen / aLen;
        const mPx = (bLen * cLen) / (aLen + bLen); // AD
        const Dx = Ax + mPx;
        const Dy = Ay;

        // Scaled school units (c = 10)
        const sc = 10 / cLen;
        const aU = aLen * sc;
        const bU = bLen * sc;
        const mU = mPx * sc;
        const nU = (cLen - mPx) * sc;
        const lcU = Math.sqrt(Math.max(0, aU * bU - mU * nU));

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Теорема за ъглополовящата' : 'Angle Bisector Theorem', 239, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const ctx = d.ctx;
        ctx.save();
        ctx.fillStyle = 'rgba(37, 99, 235, 0.06)';
        ctx.beginPath();
        ctx.moveTo(Ax, Ay);
        ctx.lineTo(Bx, By);
        ctx.lineTo(Cx, Cy);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Colored base segments AD (cobalt) and DB (teal)
        d.line(Ax, Ay, Dx, Dy, { color: PALETTE.cobalt, width: 4 });
        d.line(Dx, Dy, Bx, By, { color: PALETTE.teal, width: 4 });
        d.line(Ax, Ay, Cx, Cy, { color: PALETTE.cobalt, width: 2.6 });
        d.line(Bx, By, Cx, Cy, { color: PALETTE.teal, width: 2.6 });
        d.line(Cx, Cy, Dx, Dy, { color: PALETTE.copper, width: 3 });

        // Equal angle arcs at C
        const angCA = Math.atan2(Ay - Cy, Ax - Cx);
        const angCD = Math.atan2(Dy - Cy, Dx - Cx);
        const angCB = Math.atan2(By - Cy, Bx - Cx);
        ctx.save();
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(Cx, Cy, 28, angCB, angCD);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(Cx, Cy, 34, angCD, angCA);
        ctx.stroke();
        ctx.restore();

        d.dot(Ax, Ay, 5, PALETTE.inkDark, '#ffffff', 1.8);
        d.dot(Bx, By, 5, PALETTE.inkDark, '#ffffff', 1.8);
        d.dot(Cx, Cy, 6, PALETTE.inkDark, '#ffffff', 2);
        d.dot(Dx, Dy, 6, PALETTE.copper, '#ffffff', 2);

        d.text('A', Ax - 14, Ay + 6, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text('B', Bx + 14, By + 6, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text('C', Cx, Cy - 15, { size: 13, weight: '800', color: PALETTE.inkDark });
        d.text('D', Dx, Dy + 18, { size: 12.5, weight: '800', color: PALETTE.copperDark });
        d.text(`b = ${bU.toFixed(1)}`, (Ax + Cx) / 2 - 28, (Ay + Cy) / 2 - 6, { size: 11.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`a = ${aU.toFixed(1)}`, (Bx + Cx) / 2 + 28, (By + Cy) / 2 - 6, { size: 11.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`m=${mU.toFixed(1)}`, (Ax + Dx) / 2, Ay + 34, { size: 11, weight: '700', color: PALETTE.cobalt, mono: true });
        d.text(`n=${nU.toFixed(1)}`, (Dx + Bx) / 2, Ay + 34, { size: 11, weight: '700', color: PALETTE.teal, mono: true });

        // Right summary panel
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Инвариантно отношение' : 'Invariant Ratio', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 64, { fill: '#e6edf8', stroke: PALETTE.cobalt, lineWidth: 1.5, r: 8 });
        d.text(`b / a = ${ratio.toFixed(2)}`, 584, 92, { size: 13.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text(`m / n = ${(mU / nU).toFixed(2)}`, 584, 116, { size: 13.5, weight: '800', color: PALETTE.teal, mono: true });

        d.box(488, 146, 192, 60, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text('CD = √(ab − mn)', 584, 169, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`CD ≈ ${lcU.toFixed(2)}`, 584, 192, { size: 14, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(488, 220, 192, 78, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('AD / DB = AC / BC', 584, 248, { size: 13, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'Винаги равно при CD' : 'Always holds for CD', 584, 276, { size: 11.5, weight: '700', color: '#f3a683' });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 30. Prisms, Pyramids & Solids of Revolution — 360° Revolving Cone & Net
  // -------------------------------------------------------------------------
  if (lessonId === 'prisms-pyramids-and-solids-of-revolution') {
    return {
      title: bg
        ? 'Ротационен конус (r = 3, h = 4, l = 5): повърхнина S₁ = 24π и обем V = 12π'
        : 'Cone of revolution (r = 3, h = 4, l = 5): surface area S₁ = 24π and volume V = 12π',
      durationMs: 9000,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Правоъгълният триъгълник с катети r = 3 и h = 4 се завърта около оста на височината h.'
            : 'The right triangle with legs r = 3 and h = 4 revolves around the height axis h.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Хипотенузата l = 5 описва околната повърхнина S = πrl = 15π, а обемът е (1/3)πr²h = 12π.'
            : 'Hypotenuse l = 5 sweeps the lateral surface S = πrl = 15π, enclosing volume (1/3)πr²h = 12π.',
        },
      ],
      draw(d, t) {
        const ctx = d.ctx;
        const pRev = easeInOutCubic(phaseProgress(t, 0.05, 0.78));
        const sweep = pRev * Math.PI * 2;

        const cx = 232;
        const baseY = 248;
        const apexY = 82;
        const rx = 102;
        const ry = 30;

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Ротация на триъгълник (r = 3, h = 4, l = 5)' : 'Revolving Triangle (r = 3, h = 4, l = 5)', 239, 46, {
          size: 13,
          weight: '800',
          color: PALETTE.inkDark,
        });

        // Swept translucent cone envelope
        ctx.save();
        ctx.fillStyle = `rgba(37, 99, 235, ${(0.05 + 0.1 * pRev).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(cx, apexY);
        const steps = Math.max(2, Math.round(48 * pRev));
        for (let i = 0; i <= steps; i++) {
          const a = (i / 48) * Math.PI * 2;
          ctx.lineTo(cx + rx * Math.cos(a), baseY + ry * Math.sin(a));
        }
        ctx.closePath();
        ctx.fill();

        // Swept base ellipse arc
        ctx.strokeStyle = PALETTE.cobalt;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const a = (i / 48) * Math.PI * 2;
          const x = cx + rx * Math.cos(a);
          const y = baseY + ry * Math.sin(a);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Left & right silhouette generators once swept past
        if (sweep > Math.PI * 0.95) {
          d.line(cx, apexY, cx - rx, baseY, { color: PALETTE.inkDark, width: 2 });
        }
        d.line(cx, apexY, cx + rx, baseY, { color: PALETTE.inkDark, width: 2 });

        // Active rotating right triangle
        const tipX = cx + rx * Math.cos(sweep);
        const tipY = baseY + ry * Math.sin(sweep);
        ctx.fillStyle = 'rgba(224, 109, 56, 0.28)';
        ctx.beginPath();
        ctx.moveTo(cx, apexY);
        ctx.lineTo(cx, baseY);
        ctx.lineTo(tipX, tipY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Axis h, radius r, generator l
        d.line(cx, apexY - 16, cx, baseY + 34, { color: PALETTE.muted, width: 1.5, dash: [4, 4] });
        d.line(cx, apexY, cx, baseY, { color: PALETTE.teal, width: 2.8 });
        d.line(cx, baseY, tipX, tipY, { color: PALETTE.cobalt, width: 2.8 });
        d.line(cx, apexY, tipX, tipY, { color: PALETTE.copper, width: 3 });
        d.dot(cx, apexY, 5, PALETTE.inkDark, '#ffffff', 1.8);
        d.dot(cx, baseY, 4.5, PALETTE.teal, '#ffffff', 1.5);
        d.dot(tipX, tipY, 5.5, PALETTE.copper, '#ffffff', 1.8);

        d.text('h = 4', cx - 26, (apexY + baseY) / 2, { size: 12, weight: '800', color: PALETTE.teal, mono: true });
        d.text('r = 3', (cx + tipX) / 2, tipY + 18, { size: 11.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text('l = 5', (cx + tipX) / 2 + 16, (apexY + tipY) / 2 - 6, { size: 12, weight: '800', color: PALETTE.copperDark, mono: true });

        // Right summary card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Повърхнина и обем' : 'Area & Volume', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text('l = √(r² + h²) = 5', 584, 92, { size: 12.5, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(`φ = 360°·(3/5) = 216°`, 584, 115, { size: 11.5, weight: '700', color: PALETTE.inkDark, mono: true });

        d.box(488, 144, 192, 64, { fill: '#e6edf8', stroke: PALETTE.cobalt, lineWidth: 1.5, r: 8 });
        d.text('S₁ = πr(r + l) = 24π', 584, 168, { size: 12.5, weight: '800', color: PALETTE.cobalt, mono: true });
        d.text('V = (1/3)πr²h = 12π', 584, 192, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Ъгъл на завъртане' : 'Revolution sweep', 584, 248, { size: 11.5, weight: '700', color: '#cfd3df' });
        d.text(`${Math.round(pRev * 360)}° / 360°`, 584, 276, { size: 14, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 34. Homothety & Area/Volume Scaling — Center O Scaling k ∈ [−1.5, 2.0]
  // -------------------------------------------------------------------------
  if (lessonId === 'homothety-and-area-volume-scaling') {
    return {
      title: bg
        ? 'Хомотетия H(O, k): мащабиране на дължини (|k|), лица (k²) и обеми (|k|³)'
        : 'Homothety H(O, k): scaling lengths (|k|), areas (k²), and volumes (|k|³)',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'При k > 0 образът лежи от същата страна на центъра O, а страните остават успоредни.'
            : 'For k > 0 the image lies on the same side of center O with parallel corresponding sides.',
        },
        {
          start: 0.55,
          label: bg
            ? 'При k < 0 фигурата се преобръща през O, а лицето и обемът се мащабират с k² и |k|³.'
            : 'For k < 0 the shape inverts through O while area scales by k² and volume by |k|³.',
        },
      ],
      draw(d, t) {
        const k = lerp(2.0, -1.5, 0.5 - 0.5 * Math.cos(t * Math.PI * 2));
        const absK = Math.abs(k);
        const ox = 200;
        const oy = 176;
        const baseTri = [
          { x: 34, y: -32 },
          { x: 76, y: 10 },
          { x: 32, y: 34 },
        ];

        d.box(22, 22, 434, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Централна хомотетия от център O' : 'Central Homothety from Center O', 239, 46, {
          size: 13.5,
          weight: '800',
          color: PALETTE.inkDark,
        });

        const ctx = d.ctx;
        ctx.save();
        ctx.beginPath();
        ctx.rect(24, 56, 430, 260);
        ctx.clip();

        const orig = baseTri.map((p) => ({ x: ox + p.x, y: oy + p.y }));
        const img = baseTri.map((p) => ({ x: ox + p.x * k, y: oy + p.y * k }));

        // Rays through O
        orig.forEach((p, i) => {
          d.line(ox, oy, p.x, p.y, { color: '#94a3b8', width: 1.3, dash: [4, 3] });
          d.line(ox, oy, img[i].x, img[i].y, { color: '#cbd5e1', width: 1.3, dash: [4, 3] });
        });

        // Scaled triangle
        ctx.beginPath();
        ctx.moveTo(img[0].x, img[0].y);
        ctx.lineTo(img[1].x, img[1].y);
        ctx.lineTo(img[2].x, img[2].y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(224,109,56,0.22)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.copper;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Base triangle
        ctx.beginPath();
        ctx.moveTo(orig[0].x, orig[0].y);
        ctx.lineTo(orig[1].x, orig[1].y);
        ctx.lineTo(orig[2].x, orig[2].y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(37,99,235,0.2)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.cobalt;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        d.dot(ox, oy, 5.5, PALETTE.inkDark, '#ffffff', 1.8);
        d.text('O', ox - 14, oy - 10, { size: 12, weight: '800', color: PALETTE.inkDark, mono: true });
        ctx.restore();

        // Right summary card
        d.box(470, 22, 228, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Закон 1D / 2D / 3D' : '1D / 2D / 3D Law', 584, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(488, 68, 192, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`k = ${k.toFixed(2)}`, 584, 92, { size: 15, weight: '800', color: PALETTE.copperDark, mono: true });
        d.text(k < 0 ? (bg ? 'Обърнат образ (k < 0)' : 'Inverted (k < 0)') : bg ? 'Прав образ (k > 0)' : 'Direct (k > 0)', 584, 115, {
          size: 11.5,
          weight: '700',
          color: PALETTE.inkDark,
        });

        d.box(488, 144, 192, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text(`S' / S = k² = ${(absK * absK).toFixed(2)}`, 584, 168, { size: 12.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text(`V' / V = |k|³ = ${(absK * absK * absK).toFixed(2)}`, 584, 192, { size: 12.5, weight: '800', color: PALETTE.cobalt, mono: true });

        d.box(488, 222, 192, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text(bg ? 'Закон квадрат-куб' : 'Square-Cube Law', 584, 248, { size: 11.5, weight: '700', color: '#cfd3df' });
        d.text('L ~ |k|, S ~ k², V ~ |k|³', 584, 275, { size: 11.5, weight: '800', color: '#86e3d3', mono: true });
      },
    };
  }

  // -------------------------------------------------------------------------
  // 35. Distance from Point to Line & Coordinate Triangles — Sliding Q -> H
  // -------------------------------------------------------------------------
  if (lessonId === 'distance-point-to-line-and-coordinate-triangles') {
    return {
      title: bg
        ? 'Най-късото разстояние до права l: 3x − 4y − 2 = 0 се достига в петата H'
        : 'Shortest distance to line l: 3x − 4y − 2 = 0 is achieved at perpendicular foot H',
      durationMs: 9200,
      phases: [
        {
          start: 0,
          label: bg
            ? 'Подвижната точка Q се плъзга по правата l и отсечката P₀Q мени дължината си.'
            : 'Moving point Q slides along line l while segment P₀Q changes length.',
        },
        {
          start: 0.5,
          label: bg
            ? 'Единственият минимум е перпендикулярът P₀H с дължина d = |Ax₀+By₀+C|/√(A²+B²) = 2.'
            : 'The unique minimum is the perpendicular P₀H of length d = |Ax₀+By₀+C|/√(A²+B²) = 2.',
        },
      ],
      draw(d, t) {
        // Line 3x - 4y - 2 = 0, P0 = (4, 5), signedVal = 12 - 20 - 2 = -10, norm = 5, d = 2
        // Foot H = (4 - 3*(-10/25), 5 - (-4)*(-10/25)) = (5.2, 3.4)
        const P0 = { x: 4, y: 5 };
        const H = { x: 5.2, y: 3.4 };
        const ux = 0.8;
        const uy = 0.6;
        const s = 3.2 * Math.cos(t * Math.PI * 2);
        const Q = { x: H.x + s * ux, y: H.y + s * uy };
        const distQ = Math.hypot(Q.x - P0.x, Q.y - P0.y);
        const atMin = Math.abs(s) < 0.25;

        const plane = d.gridPlane({ x: 24, y: 22, w: 422, h: 296 }, [-1, 8], [-1, 7], {
          stepX: 1,
          stepY: 1,
          labelX: 'x',
          labelY: 'y',
        });

        d.ctx.save();
        d.ctx.beginPath();
        d.roundRect(24, 22, 422, 296, 10);
        d.ctx.clip();

        // Line l
        d.line(plane.toX(-2), plane.toY((-6 - 2) / 4), plane.toX(9), plane.toY((27 - 2) / 4), {
          color: PALETTE.cobalt,
          width: 2.8,
        });
        // Perpendicular P0-H
        d.line(plane.toX(P0.x), plane.toY(P0.y), plane.toX(H.x), plane.toY(H.y), {
          color: PALETTE.teal,
          width: 2.4,
          dash: [5, 3],
        });
        // Active segment P0-Q
        d.line(plane.toX(P0.x), plane.toY(P0.y), plane.toX(Q.x), plane.toY(Q.y), {
          color: atMin ? PALETTE.teal : PALETTE.copper,
          width: 3,
        });

        d.dot(plane.toX(H.x), plane.toY(H.y), 5, PALETTE.teal, '#ffffff', 1.8);
        d.dot(plane.toX(Q.x), plane.toY(Q.y), 6, PALETTE.copper, '#ffffff', 1.8);
        d.dot(plane.toX(P0.x), plane.toY(P0.y), 6.5, PALETTE.inkDark, '#ffffff', 2);

        d.text('P₀(4,5)', plane.toX(P0.x) - 34, plane.toY(P0.y) - 10, { size: 11, weight: '800', color: PALETTE.inkDark, mono: true });
        d.text('H', plane.toX(H.x) + 12, plane.toY(H.y) + 12, { size: 11, weight: '800', color: PALETTE.teal, mono: true });
        d.text('Q', plane.toX(Q.x) + 12, plane.toY(Q.y) - 10, { size: 11, weight: '800', color: PALETTE.copperDark, mono: true });
        d.ctx.restore();

        // Right card
        d.box(462, 22, 236, 296, { fill: '#ffffff', stroke: PALETTE.gridStrong, r: 12 });
        d.text(bg ? 'Формула на Хесе' : 'Hesse Distance', 580, 48, { size: 13.5, weight: '800', color: PALETTE.inkDark });

        d.box(480, 68, 200, 62, { fill: PALETTE.copperSoft, stroke: PALETTE.copper, lineWidth: 1.5, r: 8 });
        d.text(`|P₀Q| = ${distQ.toFixed(2)}`, 580, 92, { size: 15, weight: '800', color: atMin ? PALETTE.teal : PALETTE.copperDark, mono: true });
        d.text(atMin ? (bg ? 'Минимум при Q = H!' : 'Minimum at Q = H!') : bg ? 'Хипотенуза > d' : 'Hypotenuse > d', 580, 115, {
          size: 11.5,
          weight: '700',
          color: PALETTE.inkDark,
        });

        d.box(480, 144, 200, 64, { fill: PALETTE.tealSoft, stroke: PALETTE.teal, lineWidth: 1.5, r: 8 });
        d.text('d = |3·4 − 4·5 − 2| / 5', 580, 168, { size: 11.5, weight: '800', color: PALETTE.teal, mono: true });
        d.text('d = 10 / 5 = 2.00', 580, 192, { size: 13.5, weight: '800', color: PALETTE.inkDark, mono: true });

        d.box(480, 222, 200, 76, { fill: PALETTE.inkDark, stroke: PALETTE.inkDark, r: 9 });
        d.text('H = (5.2, 3.4)', 580, 248, { size: 13, weight: '800', color: '#86e3d3', mono: true });
        d.text(bg ? 'P₀H ⊥ l (прав ъгъл)' : 'P₀H ⊥ l (right angle)', 580, 275, { size: 11.5, weight: '700', color: '#f3a683' });
      },
    };
  }

  return null;
}
