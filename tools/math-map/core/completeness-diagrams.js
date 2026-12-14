// Visual proof diagrams for Geometry & Logic completeness lessons (bilingual BG + EN, obsidian/white/copper palette)

export function renderCompletenessProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'inverse-trig-and-equations') {
    const title = isBg
      ? 'Двете пресечни точки върху единичната окръжност за sin x = c'
      : 'Two unit-circle intersections for sin x = c';
    const caption = isBg
      ? String.raw`Хоризонталната права $v = c$ пресича окръжността в главната точка $\alpha = \arcsin c$ и симетричната ѝ точка $\pi - \alpha$, а периодът $2k\pi$ добавя всички пълни завъртания.`
      : String.raw`The horizontal line $v = c$ cuts the unit circle at the principal angle $\alpha = \arcsin c$ and its mirror $\pi - \alpha$, while $+2k\pi$ generates all full turns.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Unit circle intersection -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="90" y1="120" x2="290" y2="120" stroke="#cbd0dc" stroke-width="1.4" />
        <line x1="190" y1="36" x2="190" y2="198" stroke="#cbd0dc" stroke-width="1.4" />
        <circle cx="190" cy="120" r="66" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <line x1="96" y1="87" x2="284" y2="87" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />
        <line x1="190" y1="120" x2="247" y2="87" stroke="#e06d38" stroke-width="2.4" />
        <line x1="190" y1="120" x2="133" y2="87" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="247" cy="87" r="6.5" fill="#e06d38" />
        <circle cx="133" cy="87" r="6" fill="#1c1e2a" />
        <text x="276" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">α = arcsin c</text>
        <text x="104" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">π − α</text>
        <text x="190" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">v = c (|c| ≤ 1)</text>

        <!-- Right: Solution families -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">sin x = c ⇒ α + 2kπ  |  (π − α) + 2kπ</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">cos x = c ⇒ ±arccos c + 2kπ</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">tan x = c ⇒ arctan c + kπ</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Една главна стойност поражда всички решения' : 'One principal angle generates every solution'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'trigonometric-graphs-and-waves') {
    const title = isBg
      ? 'Амплитуда, период и фазово отместване на синусоидата'
      : 'Amplitude, period, and phase shift of a sinusoid';
    const caption = isBg
      ? String.raw`Параметърът $|A|$ задава височината на вълната, $T = 2\pi / B$ задава дължината на един пълен цикъл, а $a\sin(\omega x) + b\cos(\omega x)$ се свива до една вълна с амплитуда $\sqrt{a^2 + b^2}$.`
      : String.raw`The factor $|A|$ sets the wave height, $T = 2\pi / B$ sets one full cycle length, and $a\sin(\omega x) + b\cos(\omega x)$ combines into one wave of amplitude $\sqrt{a^2 + b^2}$.`;

    const pts = [];
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * 2 * Math.PI;
      const x = 58 + (i / 80) * 264;
      const y = 120 - 52 * Math.sin(t);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Five-point sine cycle -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="46" y1="120" x2="336" y2="120" stroke="#cbd0dc" stroke-width="1.5" />
        <line x1="58" y1="48" x2="322" y2="48" stroke="#1c1e2a" stroke-width="1.8" />
        <circle cx="58" cy="48" r="3.5" fill="#1c1e2a" />
        <circle cx="322" cy="48" r="3.5" fill="#1c1e2a" />
        <text x="190" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">T = 2π / B</text>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.8" />
        <line x1="124" y1="120" x2="124" y2="68" stroke="#2d7a6e" stroke-width="2" stroke-dasharray="4 3" />
        <text x="134" y="98" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">|A|</text>
        <circle cx="58" cy="120" r="4" fill="#1c1e2a" />
        <circle cx="124" cy="68" r="4.5" fill="#e06d38" />
        <circle cx="190" cy="120" r="4" fill="#1c1e2a" />
        <circle cx="256" cy="172" r="4.5" fill="#e06d38" />
        <circle cx="322" cy="120" r="4" fill="#1c1e2a" />
        <text x="190" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">0    T/4    T/2    3T/4    T</text>

        <!-- Right: Harmonic addition proof -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">B(x + 2π/B) + φ = (Bx + φ) + 2π</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">R = √(a² + b²),  cos α = a/R, sin α = b/R</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">a sin(ωx) + b cos(ωx) = R sin(ωx + α)</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Всяка комбинация с еднаква честота е чиста вълна' : 'Any same-frequency sum is one pure sinusoid'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'conic-sections') {
    const title = isBg
      ? 'Единна класификация на коничните сечения по ексцентрицитета e'
      : 'Unified conic classification by eccentricity e';
    const caption = isBg
      ? String.raw`От условието $|PF| = e \cdot \operatorname{dist}(P, \ell)$ знакът на $1 - e^2$ определя дали кривата е елипса ($e < 1$), парабола ($e = 1$) или хипербола ($e > 1$).`
      : String.raw`From $|PF| = e \cdot \operatorname{dist}(P, \ell)$, the sign of $1 - e^2$ determines whether the curve is an ellipse ($e < 1$), parabola ($e = 1$), or hyperbola ($e > 1$).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Focus-directrix geometry -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="94" y1="36" x2="94" y2="192" stroke="#1c1e2a" stroke-width="2" stroke-dasharray="5 3" />
        <text x="82" y="54" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">ℓ</text>
        <path d="M 294 42 Q 124 114 294 186" fill="none" stroke="#e06d38" stroke-width="2.6" />
        <circle cx="222" cy="114" r="5.5" fill="#1c1e2a" />
        <text x="228" y="132" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">F</text>
        <circle cx="196" cy="76" r="5.5" fill="#e06d38" />
        <text x="196" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P(x, y)</text>
        <line x1="94" y1="76" x2="196" y2="76" stroke="#2d7a6e" stroke-width="2" />
        <line x1="196" y1="76" x2="222" y2="114" stroke="#e06d38" stroke-width="2" />
        <text x="145" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">d(P, ℓ)</text>
        <text x="230" y="96" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">|PF|</text>

        <!-- Right: Eccentricity table -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">0 &lt; e &lt; 1 : x²/a² + y²/b² = 1 (${isBg ? 'елипса' : 'ellipse'})</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">e = 1 : y² = 4px (${isBg ? 'парабола' : 'parabola'})</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">e &gt; 1 : x²/a² − y²/b² = 1 (${isBg ? 'хипербола' : 'hyperbola'})</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Знакът на 1 − e² разделя всички конични сечения' : 'The sign of 1 − e² separates every conic section'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'analytic-geometry-3d') {
    const title = isBg
      ? 'Проекция на вектора QP₀ върху нормалния вектор n'
      : 'Orthogonal projection of QP₀ onto plane normal n';
    const caption = isBg
      ? String.raw`Разстоянието $d$ от $P_0$ до равнината $\Pi$ е дължината на проекцията на $\overrightarrow{QP_0}$ върху нормалата $\vec{n} = (A, B, C)$, което дава $d = |Ax_0 + By_0 + Cz_0 + D| / \|\vec{n}\|$.`
      : String.raw`The distance $d$ from $P_0$ to plane $\Pi$ equals the length of projecting $\overrightarrow{QP_0}$ onto normal $\vec{n} = (A, B, C)$, yielding $d = |Ax_0 + By_0 + Cz_0 + D| / \|\vec{n}\|$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: 3D Plane + Q + H + P0 -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="56,174 134,126 326,126 248,174" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <text x="86" y="166" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Π</text>
        <circle cx="142" cy="152" r="5" fill="#1c1e2a" />
        <text x="128" y="168" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">Q</text>
        <circle cx="244" cy="152" r="5" fill="#1c1e2a" />
        <text x="256" y="168" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">H</text>
        <circle cx="244" cy="58" r="6" fill="#e06d38" />
        <text x="256" y="56" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P₀</text>
        <line x1="142" y1="152" x2="244" y2="58" stroke="#1c1e2a" stroke-width="2" />
        <line x1="244" y1="152" x2="244" y2="58" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
        <rect x="234" y="142" width="10" height="10" fill="none" stroke="#e06d38" stroke-width="1.5" />
        <line x1="142" y1="152" x2="142" y2="82" stroke="#2d7a6e" stroke-width="2.2" />
        <polygon points="142,74 137,86 147,86" fill="#2d7a6e" />
        <text x="130" y="96" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">n</text>
        <text x="258" y="110" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">d</text>

        <!-- Right: Projection proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Q ∈ Π ⇒ D = −(Ax₁ + By₁ + Cz₁)</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">n · QP₀ = Ax₀ + By₀ + Cz₀ + D</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">d = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²)</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Дължината на ортогоналната проекция върху n' : 'Length of orthogonal projection onto normal n'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'proof-techniques-contradiction') {
    const title = isBg
      ? 'Три логически равностойни пътя към доказателството на P ⇒ Q'
      : 'Three logically equivalent paths to prove P ⇒ Q';
    const caption = isBg
      ? String.raw`Трите метода изключват единствения забранен ред $P = 1, Q = 0$: директно ($P \Rightarrow Q$), обратно с отрицания ($\neg Q \Rightarrow \neg P$) или чрез абсурд ($P \land \neg Q \Rightarrow \bot$).`
      : String.raw`All three strategies rule out the single forbidden case $P = 1, Q = 0$: directly ($P \Rightarrow Q$), via contrapositive ($\neg Q \Rightarrow \neg P$), or by contradiction ($P \land \neg Q \Rightarrow \bot$).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Three paths diagram -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="44" y="34" width="292" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="190" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Пряко:' : 'Direct:'}   P ──▶ Q</text>
        <rect x="44" y="88" width="292" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="190" y="113" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'Контрапозиция:' : 'Contrapositive:'}   ¬Q ──▶ ¬P</text>
        <rect x="44" y="142" width="292" height="46" rx="8" fill="#1c1e2a" />
        <text x="190" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${isBg ? 'Противоречие:' : 'Contradiction:'}   P ∧ ¬Q ──▶ ⊥</text>

        <!-- Right: Truth-table equivalence -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">(P ⇒ Q) ≡ (¬P ∨ Q)</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(¬Q ⇒ ¬P) ≡ ¬(P ∧ ¬Q) ≡ (¬P ∨ Q)</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">(P ⇒ Q) ≢ (Q ⇒ P)</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Внимание: обратното Q ⇒ P не е еквивалентно' : 'Warning: converse Q ⇒ P is not equivalent'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'countability-and-cantor-diagonal') {
    const title = isBg
      ? 'Диагоналната конструкция на Кантор за редица d извън всеки списък'
      : 'Cantor diagonal construction producing sequence d outside every list';
    const caption = isBg
      ? String.raw`Обръщането на всеки диагонален бит $d_k = 1 - s_{k,k}$ гарантира $d \ne s_k$ на позиция $k$, затова никой изброим списък не може да обхване всички реални числа.`
      : String.raw`Flipping every diagonal bit $d_k = 1 - s_{k,k}$ guarantees $d \ne s_k$ at index $k$, so no countable list can ever contain all real numbers.`;

    const grid = [
      [0, 1, 0, 1],
      [1, 1, 0, 0],
      [0, 0, 1, 1],
      [1, 0, 1, 0],
    ];
    let rowsSvg = '';
    for (let r = 0; r < 4; r++) {
      const y = 40 + r * 32;
      rowsSvg += `<text x="72" y="${y + 18}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">s${r + 1}:</text>`;
      for (let c = 0; c < 4; c++) {
        const x = 86 + c * 42;
        const isD = r === c;
        rowsSvg += `<rect x="${x}" y="${y}" width="34" height="24" rx="5" fill="${isD ? '#fef3ec' : '#ffffff'}" stroke="${isD ? '#e06d38' : '#e3e6ed'}" stroke-width="${isD ? '2' : '1'}" />`;
        rowsSvg += `<text x="${x + 17}" y="${y + 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${isD ? '#c45624' : '#1c1e2a'}">${grid[r][c]}</text>`;
      }
      rowsSvg += `<text x="276" y="${y + 16}" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">…</text>`;
    }
    const anti = [1, 0, 0, 1];
    let antiSvg = `<text x="72" y="191" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">d:</text>`;
    for (let c = 0; c < 4; c++) {
      const x = 86 + c * 42;
      antiSvg += `<rect x="${x}" y="173" width="34" height="24" rx="5" fill="#1c1e2a" />`;
      antiSvg += `<text x="${x + 17}" y="189" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">${anti[c]}</text>`;
    }
    antiSvg += `<text x="266" y="189" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">∉ list</text>`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Diagonal flip matrix -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        ${rowsSvg}
        ${antiSvg}

        <!-- Right: Contradiction proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">dₖ = 1 − sₖ,ₖ   (∀ k ∈ ℕ)</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">d = sₘ ⇒ dₘ = sₘ,ₘ (⊥)</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">ℵ₀ = |ℕ| = |ℚ|  &lt;  |ℝ| = 2^ℵ₀</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Реалните числа са строго по-голяма безкрайност' : 'The real numbers form a strictly larger infinity'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  return null;
}
