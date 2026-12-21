// True sequential step-by-step SVG proof constructions for all 15 Euclidean Geometry lessons.
// Every step draws ONLY the objects constructed up to that step, highlighting newly added
// constructions in copper (#e06d38) with smooth entrance animation (.mm-step-new) while
// keeping previously established geometry in calm obsidian ink (#1c1e2a).

const W = 740;
const H = 228;

function wrapSvg(ariaLabel, body, height = H) {
  return `<svg class="mm-proof-svg" viewBox="0 0 ${W} ${height}" role="img" aria-label="${ariaLabel}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${W}" height="${height}" rx="10" fill="#ffffff" />${body}</svg>`;
}

function stepBadge(x, y, w, lines, isNew, dark = false) {
  const cls = isNew ? ' class="mm-step-new"' : '';
  const fill = dark ? '#1c1e2a' : isNew ? '#fef3ec' : '#f7f8fa';
  const stroke = dark ? '#1c1e2a' : isNew ? '#e06d38' : '#e3e6ed';
  const h = lines.length === 1 ? 38 : lines.length === 2 ? 56 : 74;
  const textSvg = lines
    .map((ln, idx) => {
      const ty = y + (lines.length === 1 ? 24 : lines.length === 2 ? 23 + idx * 20 : 22 + idx * 19);
      const color = dark
        ? idx === 0 && lines.length > 1
          ? '#cfd3df'
          : '#ffffff'
        : isNew
          ? '#c45624'
          : idx === 0 && lines.length > 1
            ? '#626778'
            : '#1c1e2a';
      const size = ln.size || (idx === 0 && lines.length > 1 ? 11.5 : 13.5);
      const font = ln.sans ? 'Manrope, sans-serif' : 'IBM Plex Mono, monospace';
      const weight = ln.weight || '700';
      return `<text x="${x + w / 2}" y="${ty}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}">${ln.text}</text>`;
    })
    .join('');
  return `<g${cls}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${isNew ? 1.8 : 1.2}" />${textSvg}</g>`;
}

export function renderEuclideanStepDiagram(lessonId, stepIdx, lang) {
  const isBg = lang !== 'en';
  const s = stepIdx; // 0, 1, 2, 3 (or 99 for full completed)

  // 1. LINES AND ANGLES — Triangle angle sum via parallel line p ∥ AB through C
  if (lessonId === 'lines-and-angles') {
    const title = isBg
      ? 'Последователно доказателство: α + β + γ = 180°'
      : 'Step-by-step proof: α + β + γ = 180°';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Изходният триъгълник $\triangle ABC$ с вътрешните му ъгли $\alpha$, $\beta$ и $\gamma$.`
          : String.raw`Step 1: The starting triangle $\triangle ABC$ with its interior angles $\alpha$, $\beta$, and $\gamma$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: През върха $C$ прекарваме единствената права $p$, успоредна на основата $AB$.`
            : String.raw`Step 2: Draw the unique line $p$ through vertex $C$ parallel to the base $AB$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Страните $AC$ и $BC$ пресичат $p \parallel AB$ и пренасят кръстните ъгли $\alpha' = \alpha$ и $\beta' = \beta$.`
              : String.raw`Step 3: Sides $AC$ and $BC$ cross $p \parallel AB$, giving alternate interior angles $\alpha' = \alpha$ and $\beta' = \beta$.`
            : isBg
              ? String.raw`Стъпка 4: Трите ъгъла $\alpha'$, $\gamma$ и $\beta'$ при $C$ образуват изправения ъгъл $180^\circ$, откъдето $\alpha + \beta + \gamma = 180^\circ$.`
              : String.raw`Step 4: Together $\alpha'$, $\gamma$, and $\beta'$ form the $180^\circ$ straight angle at $C$, yielding $\alpha + \beta + \gamma = 180^\circ$.`;

    const cTri = s === 0 ? '#e06d38' : '#1c1e2a';
    const cPar = s === 1 ? '#e06d38' : '#d97742';
    const body = `
      <!-- Step 1: Triangle ABC & interior angles -->
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <polygon points="104,196 384,196 224,58" fill="#f7f8fa" stroke="${cTri}" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M 142 196 A 38 38 0 0 0 129 167" fill="none" stroke="${s === 0 || s === 2 ? '#1c1e2a' : '#626778'}" stroke-width="2.4" />
        <text x="148" y="184" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">α</text>
        <path d="M 353 169 A 40 40 0 0 0 344 196" fill="none" stroke="${s === 0 || s === 2 ? '#e06d38' : '#c45624'}" stroke-width="2.4" />
        <text x="331" y="184" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">β</text>
        <path d="M 200 86 A 36 36 0 0 0 250 82" fill="none" stroke="${s === 0 || s === 3 ? '#2563eb' : '#626778'}" stroke-width="2.3" />
        <text x="224" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#171821">γ</text>
        <circle cx="224" cy="58" r="4" fill="#1c1e2a" />
        <text x="224" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" fill="#171821">C</text>
        <circle cx="104" cy="196" r="4" fill="#1c1e2a" />
        <text x="90" y="210" text-anchor="end" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" fill="#171821">A</text>
        <circle cx="384" cy="196" r="4" fill="#1c1e2a" />
        <text x="398" y="210" text-anchor="start" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" fill="#171821">B</text>
      </g>

      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="56" y1="58" x2="412" y2="58" stroke="${cPar}" stroke-width="${s === 1 ? 3 : 2}" stroke-dasharray="7 4" />
              <text x="60" y="44" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">p <tspan class="mm-sym-par">∥</tspan> AB</text>
              ${
                s === 1
                  ? `<path d="M 250 196 L 260 191 M 250 196 L 260 201 M 310 58 L 320 53 M 310 58 L 320 63" fill="none" stroke="#e06d38" stroke-width="2" stroke-linecap="round" />`
                  : ''
              }
            </g>`
          : ''
      }

      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              ${
                s === 2
                  ? `<line x1="104" y1="196" x2="224" y2="58" stroke="#1c1e2a" stroke-width="3.2" />
                     <line x1="384" y1="196" x2="224" y2="58" stroke="#e06d38" stroke-width="3.2" />`
                  : ''
              }
              <path d="M 184 58 A 40 40 0 0 0 198 88" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
              <text x="171" y="80" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">α′</text>
              <path d="M 254 84 A 40 40 0 0 0 264 58" fill="none" stroke="#e06d38" stroke-width="2.6" />
              <text x="274" y="80" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">β′</text>
            </g>`
          : ''
      }

      ${
        s >= 3
          ? `<g class="mm-step-new">
              <path d="M 170 58 A 54 54 0 0 0 278 58" fill="#fef3ec" fill-opacity="0.45" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="4 3" />
              <text x="224" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">180°</text>
            </g>`
          : ''
      }

      <!-- Right progressive deduction panel -->
      <rect x="444" y="20" width="268" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
      ${stepBadge(460, 32, 236, [{ text: '∠A = α,  ∠B = β,  ∠C = γ', size: 12.5 }], s === 0)}
      ${
        s >= 1
          ? stepBadge(460, 78, 236, [{ text: 'C ∈ p,   p ∥ AB', size: 12.5 }], s === 1)
          : `<text x="578" y="102" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#9aa0b2">${isBg ? 'Следва: права p ∥ AB през C' : 'Next: line p ∥ AB through C'}</text>`
      }
      ${
        s >= 2
          ? stepBadge(460, 124, 236, [{ text: 'α′ = α,   β′ = β', size: 13 }], s === 2)
          : ''
      }
      ${
        s >= 3
          ? stepBadge(460, 168, 236, [{ text: 'α + β + γ = 180°', size: 13.5 }], true, true)
          : ''
      }
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 2. CONGRUENT TRIANGLES — SAS superposition proof
  if (lessonId === 'congruent-triangles') {
    const title = isBg
      ? 'Налагане на два триъгълника по Първия признак (SAS)'
      : 'Superposition proof of SAS triangle congruence';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Двата триъгълника имат равни страни $AB = A'B'$, $AC = A'C'$ и заключен ъгъл $\angle A = \angle A'$.`
          : String.raw`Step 1: Both triangles share equal sides $AB = A'B'$, $AC = A'C'$, and included angle $\angle A = \angle A'$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Пренасяме $\triangle A'B'C'$ така, че $A'$ да съвпадне с $A$, а страната $A'B'$ да легне точно върху $AB$.`
            : String.raw`Step 2: Move $\triangle A'B'C'$ so $A'$ coincides with $A$ and segment $A'B'$ lands exactly on $AB$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Понеже $\angle A' = \angle A$ и $A'C' = AC$, лъчът $A'C'$ съвпада с $AC$ и точката $C'$ попада точно в $C$.`
              : String.raw`Step 3: Since $\angle A' = \angle A$ and $A'C' = AC$, ray $A'C'$ matches $AC$ and $C'$ lands on $C$.`
            : isBg
              ? String.raw`Стъпка 4: Двете точки $B$ и $C$ определят единствена отсечка, затова $B'C'$ съвпада с $BC$ и $\triangle ABC \cong \triangle A'B'C'$.`
              : String.raw`Step 4: Two points $B, C$ determine one segment, so $B'C'$ coincides with $BC$ and $\triangle ABC \cong \triangle A'B'C'$.`;

    const body = `
      <!-- Fixed triangle ABC -->
      <polygon points="74,186 244,186 134,58" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M 106 186 A 32 32 0 0 0 95 161" fill="none" stroke="#e06d38" stroke-width="2.4" />
      <text x="64" y="196" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="254" y="196" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
      <text x="134" y="46" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>

      ${
        s === 0
          ? `<g class="mm-step-new">
              <polygon points="292,186 462,186 352,58" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" stroke-linejoin="round" />
              <path d="M 324 186 A 32 32 0 0 0 313 161" fill="none" stroke="#e06d38" stroke-width="2.4" />
              <text x="282" y="196" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">A′</text>
              <text x="470" y="196" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">B′</text>
              <text x="352" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">C′</text>
              <line x1="154" y1="181" x2="154" y2="191" stroke="#1c1e2a" stroke-width="2" />
              <line x1="372" y1="181" x2="372" y2="191" stroke="#e06d38" stroke-width="2" />
            </g>`
          : s === 1
            ? `<g class="mm-step-new">
                <line x1="74" y1="186" x2="244" y2="186" stroke="#e06d38" stroke-width="4.5" stroke-linecap="round" />
                <polygon points="74,186 244,186 184,72" fill="#fef3ec" fill-opacity="0.55" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 4" />
                <circle cx="74" cy="186" r="5.5" fill="#e06d38" />
                <circle cx="244" cy="186" r="5.5" fill="#e06d38" />
                <text x="159" y="206" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">A′ = A,  B′ = B</text>
              </g>`
            : s === 2
              ? `<g class="mm-step-new">
                  <line x1="74" y1="186" x2="244" y2="186" stroke="#1c1e2a" stroke-width="3" />
                  <line x1="74" y1="186" x2="134" y2="58" stroke="#e06d38" stroke-width="4.5" stroke-linecap="round" />
                  <path d="M 110 186 A 36 36 0 0 0 97 156" fill="#fef3ec" stroke="#e06d38" stroke-width="2.6" />
                  <circle cx="134" cy="58" r="6" fill="#e06d38" />
                  <text x="172" y="54" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">C′ = C</text>
                </g>`
              : `<g class="mm-step-new">
                  <polygon points="74,186 244,186 134,58" fill="#fef3ec" stroke="#e06d38" stroke-width="3.2" stroke-linejoin="round" />
                  <circle cx="74" cy="186" r="4.5" fill="#1c1e2a" />
                  <circle cx="244" cy="186" r="4.5" fill="#1c1e2a" />
                  <circle cx="134" cy="58" r="4.5" fill="#1c1e2a" />
                  <text x="210" y="114" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">B′C′ = BC</text>
                </g>`
      }

      <rect x="492" y="24" width="222" height="180" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
      ${stepBadge(506, 36, 194, [{ text: 'AB=A′B′, AC=A′C′', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(506, 80, 194, [{ text: 'A′ → A,  B′ → B', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(506, 124, 194, [{ text: '∠A′ = ∠A ⇒ C′ → C', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(506, 166, 194, [{ text: '△ABC ≅ △A′B′C′', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 3. COMPASS AND STRAIGHTEDGE CONSTRUCTIONS
  if (lessonId === 'compass-and-straightedge-constructions') {
    const title = isBg
      ? 'Доказателство на симетрала и ъглополовяща с пергел и линийка'
      : 'Compass-and-straightedge proof of perpendicular bisector & angle bisector';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Две окръжности с равен радиус $R$ от $A$ и $B$ се пресичат в $P$ и $Q$ $\implies \triangle APQ \cong \triangle BPQ$ (ССС).`
          : String.raw`Step 1: Equal circles of radius $R$ from $A$ and $B$ meet at $P, Q \implies \triangle APQ \cong \triangle BPQ$ (SSS).`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: От $\triangle APM \cong \triangle BPM$ (СУС) следва $AM = MB$ и $PM \perp AB$ — точната симетрала.`
            : String.raw`Step 2: $\triangle APM \cong \triangle BPM$ (SAS) proves $AM = MB$ and $PM \perp AB$ — the exact perpendicular bisector.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: За ъглополовящата отсичаме $OM = ON = r$ и пресичаме две равни дъги с радиус $\rho$ в точка $K$.`
              : String.raw`Step 3: For the angle bisector mark $OM = ON = r$ and intersect two equal arcs of radius $\rho$ at $K$.`
            : isBg
              ? String.raw`Стъпка 4: По ССС $\triangle OMK \cong \triangle ONK$, следователно $\angle MOK = \angle NOK$ и лъчът $OK$ разполовява ъгъла.`
              : String.raw`Step 4: By SSS $\triangle OMK \cong \triangle ONK$, so $\angle MOK = \angle NOK$ and ray $OK$ bisects the angle.`;

    const body =
      s <= 1
        ? `
          <!-- Perpendicular bisector construction -->
          <circle cx="150" cy="116" r="96" fill="none" stroke="#d5dae5" stroke-width="1.4" stroke-dasharray="4 3" />
          <circle cx="270" cy="116" r="96" fill="none" stroke="#d5dae5" stroke-width="1.4" stroke-dasharray="4 3" />
          <line x1="150" y1="116" x2="270" y2="116" stroke="#1c1e2a" stroke-width="2.4" />
          <g${s === 0 ? ' class="mm-step-new"' : ''}>
            <polygon points="150,116 210,41 210,191" fill="#fef3ec" fill-opacity="0.65" stroke="${s === 0 ? '#e06d38' : '#626778'}" stroke-width="1.8" />
            <polygon points="270,116 210,41 210,191" fill="#edf3ff" fill-opacity="0.55" stroke="${s === 0 ? '#2563eb' : '#626778'}" stroke-width="1.8" />
          </g>
          ${
            s === 1
              ? `<g class="mm-step-new">
                  <line x1="210" y1="26" x2="210" y2="206" stroke="#e06d38" stroke-width="3" />
                  <rect x="210" y="104" width="12" height="12" fill="none" stroke="#e06d38" stroke-width="1.8" />
                  <circle cx="210" cy="116" r="4.5" fill="#e06d38" />
                  <text x="224" y="132" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">M</text>
                </g>`
              : ''
          }
          <circle cx="150" cy="116" r="4" fill="#1c1e2a" /><text x="136" y="120" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
          <circle cx="270" cy="116" r="4" fill="#1c1e2a" /><text x="284" y="120" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
          <circle cx="210" cy="41" r="4" fill="#e06d38" /><text x="210" y="30" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#c45624">P</text>
          <circle cx="210" cy="191" r="4" fill="#e06d38" /><text x="210" y="210" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#c45624">Q</text>

          <rect x="430" y="36" width="280" height="156" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
          ${stepBadge(448, 52, 244, [{ text: 'AP = BP = AQ = BQ = R', size: 12 }, { text: '△APQ ≅ △BPQ (SSS)', size: 12 }], s === 0)}
          ${s >= 1 ? stepBadge(448, 120, 244, [{ text: 'AM = MB,   PQ ⊥ AB', size: 12.5 }], true, true) : ''}
        `
        : `
          <!-- Angle bisector construction -->
          <line x1="88" y1="176" x2="356" y2="176" stroke="#1c1e2a" stroke-width="2.2" />
          <line x1="88" y1="176" x2="306" y2="42" stroke="#1c1e2a" stroke-width="2.2" />
          <path d="M 196 176 A 108 108 0 0 0 180 119" fill="none" stroke="#626778" stroke-width="1.6" stroke-dasharray="4 3" />
          <g${s === 2 ? ' class="mm-step-new"' : ''}>
            <circle cx="196" cy="176" r="4.5" fill="#e06d38" />
            <circle cx="180" cy="119" r="4.5" fill="#e06d38" />
            <line x1="196" y1="176" x2="296" y2="112" stroke="${s === 2 ? '#e06d38' : '#626778'}" stroke-width="2" stroke-dasharray="5 3" />
            <line x1="180" y1="119" x2="296" y2="112" stroke="${s === 2 ? '#e06d38' : '#626778'}" stroke-width="2" stroke-dasharray="5 3" />
            <circle cx="296" cy="112" r="5" fill="#e06d38" />
            <text x="196" y="196" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">N</text>
            <text x="166" y="114" text-anchor="end" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">M</text>
            <text x="310" y="116" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">K</text>
          </g>
          ${
            s >= 3
              ? `<g class="mm-step-new">
                  <line x1="88" y1="176" x2="348" y2="96" stroke="#e06d38" stroke-width="3" />
                  <path d="M 142 176 A 54 54 0 0 0 139 160" fill="none" stroke="#e06d38" stroke-width="2.4" />
                  <path d="M 139 160 A 54 54 0 0 0 134 148" fill="none" stroke="#2563eb" stroke-width="2.4" />
                </g>`
              : ''
          }
          <circle cx="88" cy="176" r="4" fill="#1c1e2a" /><text x="74" y="182" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">O</text>

          <rect x="430" y="36" width="280" height="156" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
          ${stepBadge(448, 52, 244, [{ text: 'OM = ON = r,  MK = NK = ρ', size: 12 }], s === 2)}
          ${s >= 3 ? stepBadge(448, 114, 244, [{ text: '△OMK ≅ △ONK', size: 12 }, { text: '∠MOK = ∠NOK', size: 13 }], true, true) : ''}
        `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 4. PYTHAGOREAN THEOREM — Dissection inside square (a + b)²
  if (lessonId === 'pythagorean-theorem') {
    const title = isBg
      ? 'Доказателство на Питагор в квадрат (a + b)²'
      : 'Pythagorean dissection inside square (a + b)²';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Построяваме голям квадрат $(a + b)^2$ и поставяме $4$ еднакви правоъгълни триъгълника в ъглите му.`
          : String.raw`Step 1: Build square $(a + b)^2$ and place $4$ congruent right triangles in its corners.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Понеже $\alpha + \beta = 90^\circ$, ъглите между хипотенузите са прави ($90^\circ$) — в средата има квадрат $c^2$.`
            : String.raw`Step 2: Since $\alpha + \beta = 90^\circ$, every corner between hypotenuses is $90^\circ$, forming inner square $c^2$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Цялото лице е $(a + b)^2 = c^2 + 4 \cdot \frac{ab}{2} = c^2 + 2ab$.`
              : String.raw`Step 3: Total area equals $(a + b)^2 = c^2 + 4 \cdot \frac{ab}{2} = c^2 + 2ab$.`
            : isBg
              ? String.raw`Стъпка 4: Пренареждаме същите $4$ триъгълника до квадратите $a^2$ и $b^2$, премахваме $2ab$ и получаваме $a^2 + b^2 = c^2$.`
              : String.raw`Step 4: Rearrange the same $4$ triangles to expose $a^2$ and $b^2$; removing $2ab$ leaves $a^2 + b^2 = c^2$.`;

    const body = `
      <!-- Left square (a+b)^2 at (82, 34), size 156, a=62, b=94 -->
      <rect x="82" y="34" width="156" height="156" fill="#edf0f5" stroke="#1c1e2a" stroke-width="2" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <polygon points="82,34 144,34 82,128" fill="#d9dfe9" stroke="#626778" stroke-width="1.2" />
        <polygon points="144,34 238,34 238,96" fill="#d9dfe9" stroke="#626778" stroke-width="1.2" />
        <polygon points="238,96 238,190 176,190" fill="#d9dfe9" stroke="#626778" stroke-width="1.2" />
        <polygon points="176,190 82,190 82,128" fill="#d9dfe9" stroke="#626778" stroke-width="1.2" />
        <text x="113" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a</text>
        <text x="191" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">b</text>
        <text x="70" y="84" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">b</text>
        <text x="70" y="164" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a</text>
      </g>

      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <polygon points="144,34 238,96 176,190 82,128" fill="#fef3ec" stroke="#e06d38" stroke-width="2.6" stroke-linejoin="round" />
              <text x="160" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#c45624">c²</text>
              ${s === 1 ? `<text x="148" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">90°</text>` : ''}
            </g>`
          : ''
      }

      ${
        s <= 2
          ? `<rect x="316" y="34" width="388" height="156" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
             ${stepBadge(338, 48, 344, [{ text: isBg ? '4 правоъгълни триъгълника в квадрат (a + b)²' : '4 right triangles inside square (a + b)²', size: 12, sans: true }], s === 0)}
             ${s >= 1 ? stepBadge(338, 94, 344, [{ text: '180° − (α + β) = 90°  ⇒  c²', size: 12.5 }], s === 1) : ''}
             ${s >= 2 ? stepBadge(338, 140, 344, [{ text: '(a + b)² = c² + 4·(ab/2) = c² + 2ab', size: 12.5 }], true, true) : ''}`
          : `<g class="mm-step-new">
              <text x="290" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#1c1e2a">=</text>
              <rect x="342" y="34" width="156" height="156" fill="#edf0f5" stroke="#1c1e2a" stroke-width="2" />
              <rect x="342" y="34" width="62" height="62" fill="#1c1e2a" />
              <text x="373" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">a²</text>
              <rect x="404" y="96" width="94" height="94" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
              <text x="451" y="149" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="17" font-weight="700" fill="#c45624">b²</text>
              <line x1="404" y1="34" x2="498" y2="96" stroke="#9aa0b0" stroke-width="1.5" stroke-dasharray="4 3" />
              <line x1="342" y1="96" x2="404" y2="190" stroke="#9aa0b0" stroke-width="1.5" stroke-dasharray="4 3" />
              ${stepBadge(536, 70, 174, [{ text: '− 2ab', size: 12 }, { text: 'a² + b² = c²', size: 15 }], true, true)}
            </g>`
      }
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 5. RIGHT TRIANGLE METRIC RELATIONS
  if (lessonId === 'right-triangle-metric-relations') {
    const title = isBg
      ? 'Метрични зависимости чрез височината CD в правоъгълен триъгълник'
      : 'Metric relations via altitude CD in a right triangle';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Височината $CD \perp AB$ разделя $\triangle ABC$ на два подобни триъгълника със същите остри ъгли $\alpha$ и $\beta$.`
          : String.raw`Step 1: Altitude $CD \perp AB$ splits $\triangle ABC$ into two similar triangles sharing acute angles $\alpha$ and $\beta$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: От $\triangle ACD \sim \triangle CBD$ следва теоремата за височината $h^2 = a_1 \cdot b_1$.`
            : String.raw`Step 2: From $\triangle ACD \sim \triangle CBD$ follows the altitude theorem $h^2 = a_1 \cdot b_1$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: От подобието на малките триъгълници с големия $\triangle ABC$ получаваме $b^2 = c \cdot b_1$ и $a^2 = c \cdot a_1$.`
              : String.raw`Step 3: Comparing each sub-triangle to $\triangle ABC$ yields $b^2 = c \cdot b_1$ and $a^2 = c \cdot a_1$.`
            : isBg
              ? String.raw`Стъпка 4: Двойното пресмятане на лицето $S = \frac{ab}{2} = \frac{ch}{2}$ дава $a \cdot b = c \cdot h$.`
              : String.raw`Step 4: Computing area two ways $S = \frac{ab}{2} = \frac{ch}{2}$ yields $a \cdot b = c \cdot h$.`;

    const body = `
      <!-- Right triangle A(68,186), B(378,186), C(172,56), D(172,186) -->
      ${
        s === 1
          ? `<polygon points="68,186 172,186 172,56" fill="#fef3ec" class="mm-step-new" />
             <polygon points="172,186 378,186 172,56" fill="#edf3ff" class="mm-step-new" />`
          : s === 2
            ? `<polygon points="68,186 378,186 172,56" fill="#f7f8fa" />
               <polygon points="68,186 172,186 172,56" fill="#fef3ec" class="mm-step-new" />`
            : `<polygon points="68,186 378,186 172,56" fill="#f7f8fa" />`
      }
      <polygon points="68,186 378,186 172,56" fill="none" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
      <line x1="172" y1="56" x2="172" y2="186" stroke="#e06d38" stroke-width="${s <= 1 ? 2.8 : 2}" stroke-dasharray="${s === 0 ? '6 3' : 'none'}" />
      <rect x="172" y="174" width="12" height="12" fill="none" stroke="#e06d38" stroke-width="1.6" />
      <text x="58" y="196" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="388" y="196" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
      <text x="172" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
      <text x="172" y="204" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#c45624">D</text>
      <text x="108" y="114" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">b</text>
      <text x="286" y="114" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">a</text>
      <text x="184" y="128" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">h</text>
      <text x="120" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">b₁</text>
      <text x="275" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">a₁</text>
      ${s === 0 ? `<text x="102" y="178" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">α</text><text x="336" y="178" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">β</text>` : ''}

      <rect x="430" y="22" width="282" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(446, 34, 250, [{ text: '△ACD ~ △CBD ~ △ABC', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(446, 78, 250, [{ text: 'h² = a₁ · b₁', size: 13.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(446, 122, 250, [{ text: 'a² = c · a₁,   b² = c · b₁', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(446, 166, 250, [{ text: 'a · b = c · h', size: 13.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 6. TRIANGLE CENTERS AND LINES — Medians 2:1 & Euler line
  if (lessonId === 'triangle-centers-and-lines') {
    const title = isBg
      ? 'Медицентър G (2 : 1) и права на Ойлер'
      : 'Centroid G (2 : 1) and the Euler line';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Прекарваме двете медиани $AM_a$ и $BM_b$, които се пресичат в $G$, и свързваме средите $M_a M_b$.`
          : String.raw`Step 1: Draw two medians $AM_a$ and $BM_b$ meeting at $G$, and join midpoints $M_a M_b$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Средната отсечка $M_a M_b \parallel AB$ е половината от $AB$, затова $\triangle AGB \sim \triangle M_a G M_b$ с коефициент $2 : 1$.`
            : String.raw`Step 2: Midsegment $M_a M_b \parallel AB$ is half of $AB$, so $\triangle AGB \sim \triangle M_a G M_b$ in ratio $2 : 1$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Третата медиана $CM_c$ дели $AM_a$ в същото отношение $2 : 1$, затова минава през същата точка $G$.`
              : String.raw`Step 3: The third median $CM_c$ divides $AM_a$ in the same $2 : 1$ ratio, so it passes through $G$.`
            : isBg
              ? String.raw`Стъпка 4: Хомотетията с център $G$ и коефициент $-\frac{1}{2}$ подрежда $H, G, O$ върху правата на Ойлер с $HG = 2 GO$.`
              : String.raw`Step 4: Homothety centered at $G$ with factor $-\frac{1}{2}$ aligns $H, G, O$ on the Euler line with $HG = 2 GO$.`;

    // A(76,192), B(366,192), C(186,42) -> Ma(276,117), Mb(131,117), Mc(221,192), G(209.3,142)
    const body = `
      <polygon points="76,192 366,192 186,42" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" stroke-linejoin="round" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="76" y1="192" x2="276" y2="117" stroke="${s === 0 ? '#e06d38' : '#2563eb'}" stroke-width="2" />
        <line x1="366" y1="192" x2="131" y2="117" stroke="${s === 0 ? '#e06d38' : '#2563eb'}" stroke-width="2" />
        <line x1="131" y1="117" x2="276" y2="117" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" />
      </g>
      ${
        s === 1
          ? `<g class="mm-step-new">
              <polygon points="76,192 366,192 209,142" fill="#fef3ec" fill-opacity="0.7" stroke="#e06d38" stroke-width="2" />
              <polygon points="131,117 276,117 209,142" fill="#edf3ff" fill-opacity="0.75" stroke="#2563eb" stroke-width="2" />
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="186" y1="42" x2="221" y2="192" stroke="${s === 2 ? '#e06d38' : '#2563eb'}" stroke-width="2.2" />
              <circle cx="221" cy="192" r="3.5" fill="#2563eb" />
              <text x="221" y="209" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">M_c</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="176" y1="108" x2="238" y2="176" stroke="#e06d38" stroke-width="2.8" />
              <circle cx="186" cy="119" r="4.5" fill="#1c1e2a" />
              <text x="174" y="114" text-anchor="end" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">H</text>
              <circle cx="221" cy="157" r="4.5" fill="#0d766e" />
              <text x="234" y="164" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#0d766e">O</text>
            </g>`
          : ''
      }
      <circle cx="209" cy="142" r="5" fill="#e06d38" />
      <text x="221" y="138" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">G</text>
      <text x="64" y="198" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="378" y="198" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
      <text x="186" y="32" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
      <text x="288" y="116" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">Mₐ</text>
      <text x="120" y="116" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">M_b</text>

      <rect x="430" y="22" width="282" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(446, 34, 250, [{ text: 'MₐM_b ∥ AB,  MₐM_b = ½ AB', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(446, 78, 250, [{ text: 'AG : GMₐ = 2 : 1', size: 13 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(446, 122, 250, [{ text: 'AMₐ ∩ BM_b ∩ CM_c = {G}', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(446, 166, 250, [{ text: isBg ? 'H, G, O колинеарни · HG = 2·GO' : 'H, G, O collinear · HG = 2·GO', size: 11.5, sans: true }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 7. QUADRILATERALS — Parallelogram proof via diagonals AC & BD
  if (lessonId === 'quadrilaterals') {
    const title = isBg
      ? 'Доказателство на свойствата на успоредника чрез диагоналите'
      : 'Proof of parallelogram properties via diagonals';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Прекарваме диагонала $AC$, който разделя успоредника $ABCD$ на $\triangle ABC$ и $\triangle CDA$.`
          : String.raw`Step 1: Draw diagonal $AC$, splitting parallelogram $ABCD$ into $\triangle ABC$ and $\triangle CDA$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: От $AB \parallel CD$ и $AD \parallel BC$ кръстните ъгли при диагонала $AC$ са равни ($\angle 1 = \angle 2$, $\angle 3 = \angle 4$).`
            : String.raw`Step 2: Since $AB \parallel CD$ and $AD \parallel BC$, alternate interior angles along $AC$ are equal.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По Втория признак (УСУ) $\triangle ABC \cong \triangle CDA \implies AB = CD$ и $BC = AD$.`
              : String.raw`Step 3: By ASA congruence $\triangle ABC \cong \triangle CDA \implies AB = CD$ and $BC = AD$.`
            : isBg
              ? String.raw`Стъпка 4: Вторият диагонал $BD$ пресича $AC$ в $O$; от $\triangle AOB \cong \triangle COD$ следва $AO = OC$ и $BO = OD$.`
              : String.raw`Step 4: Second diagonal $BD$ meets $AC$ at $O$; $\triangle AOB \cong \triangle COD$ yields $AO = OC$ and $BO = OD$.`;

    // A(80,186), B(310,186), C(374,56), D(144,56), O(227,121)
    const body = `
      <polygon points="80,186 310,186 374,56 144,56" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="80" y1="186" x2="374" y2="56" stroke="${s === 0 ? '#e06d38' : '#1c1e2a'}" stroke-width="${s === 0 ? 3 : 2}" />
      </g>
      ${
        s === 1
          ? `<g class="mm-step-new">
              <path d="M 122 186 A 42 42 0 0 0 118 169" fill="none" stroke="#e06d38" stroke-width="2.8" />
              <path d="M 332 56 A 42 42 0 0 0 336 73" fill="none" stroke="#e06d38" stroke-width="2.8" />
              <path d="M 101 144 A 46 46 0 0 1 122 167" fill="none" stroke="#2563eb" stroke-width="2.8" />
              <path d="M 353 98 A 46 46 0 0 1 332 75" fill="none" stroke="#2563eb" stroke-width="2.8" />
            </g>`
          : ''
      }
      ${
        s === 2
          ? `<g class="mm-step-new">
              <polygon points="80,186 310,186 374,56" fill="#fef3ec" fill-opacity="0.7" stroke="#e06d38" stroke-width="2.2" />
              <polygon points="80,186 374,56 144,56" fill="#edf3ff" fill-opacity="0.65" stroke="#2563eb" stroke-width="2.2" />
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="144" y1="56" x2="310" y2="186" stroke="#e06d38" stroke-width="2.6" />
              <circle cx="227" cy="121" r="5" fill="#e06d38" />
              <text x="227" y="106" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">O</text>
            </g>`
          : ''
      }
      <text x="68" y="196" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="322" y="196" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
      <text x="386" y="54" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
      <text x="132" y="54" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">D</text>

      <rect x="430" y="22" width="282" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(446, 34, 250, [{ text: isBg ? 'Диагонал AC → △ABC и △CDA' : 'Diagonal AC → △ABC & △CDA', size: 11.5, sans: true }], s === 0)}
      ${s >= 1 ? stepBadge(446, 78, 250, [{ text: '∠BAC = ∠DCA,  ∠BCA = ∠DAC', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(446, 122, 250, [{ text: '△ABC ≅ △CDA ⇒ AB=CD, BC=AD', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(446, 166, 250, [{ text: 'AO = OC,   BO = OD', size: 13 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 8. POLYGONS AND REGULAR POLYGONS — Triangulation from A1
  if (lessonId === 'polygons-and-regular-polygons') {
    const title = isBg
      ? 'Триангулация на многоъгълник и сбор на ъглите'
      : 'Polygon triangulation and angle sum proof';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: От върха $A_1$ на $n$-ъгълника прекарваме всички $n - 3$ диагонала и получаваме $n - 2$ триъгълника.`
          : String.raw`Step 1: From vertex $A_1$ draw all $n - 3$ diagonals, slicing the $n$-gon into $n - 2$ triangles.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Всеки от $n - 2$ триъгълника има сбор $180^\circ$, затова $S_n = (n - 2) \cdot 180^\circ$.`
            : String.raw`Step 2: Each of the $n - 2$ triangles contributes $180^\circ$, giving $S_n = (n - 2) \cdot 180^\circ$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: При всеки връх $\alpha_i + \beta_i = 180^\circ$, затова сборът на външните ъгли е $n\cdot 180^\circ - (n-2)\cdot 180^\circ = 360^\circ$.`
              : String.raw`Step 3: At every vertex $\alpha_i + \beta_i = 180^\circ$, so exterior angles sum to $360^\circ$.`
            : isBg
              ? String.raw`Стъпка 4: От всеки от $n$ върха излизат $n - 3$ диагонала; делим на $2$ за общо $\frac{n(n - 3)}{2}$ диагонала.`
              : String.raw`Step 4: Each of $n$ vertices sends $n - 3$ diagonals; dividing by $2$ yields $\frac{n(n - 3)}{2}$ diagonals.`;

    // Regular hexagon centered at (210, 118), R = 82
    const pts = [0, 1, 2, 3, 4, 5].map((i) => {
      const ang = (-150 + i * 60) * (Math.PI / 180);
      return [210 + 80 * Math.cos(ang), 118 + 80 * Math.sin(ang)];
    });
    const polyPts = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const p = (i) => `${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}`;

    const body = `
      <polygon points="${polyPts}" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" />
      ${
        s <= 1
          ? `<g${s === 0 ? ' class="mm-step-new"' : ''}>
              ${
                s === 1
                  ? `<polygon points="${p(0)} ${p(1)} ${p(2)}" fill="#fef3ec" fill-opacity="0.7" />
                     <polygon points="${p(0)} ${p(2)} ${p(3)}" fill="#edf3ff" fill-opacity="0.7" />
                     <polygon points="${p(0)} ${p(3)} ${p(4)}" fill="#fef3ec" fill-opacity="0.7" />
                     <polygon points="${p(0)} ${p(4)} ${p(5)}" fill="#e8f6f4" fill-opacity="0.7" />`
                  : ''
              }
              <line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[2][0]}" y2="${pts[2][1]}" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
              <line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[3][0]}" y2="${pts[3][1]}" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
              <line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[4][0]}" y2="${pts[4][1]}" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
            </g>`
          : s === 2
            ? `<g class="mm-step-new">
                ${pts
                  .map(([x, y], i) => {
                    const [nx, ny] = pts[(i + 1) % 6];
                    const dx = nx - x;
                    const dy = ny - y;
                    const ex = nx + dx * 0.42;
                    const ey = ny + dy * 0.42;
                    return `<line x1="${nx.toFixed(1)}" y1="${ny.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />`;
                  })
                  .join('')}
                <text x="210" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">Σ βᵢ = 360°</text>
              </g>`
            : `<g class="mm-step-new">
                ${pts
                  .map(([x1, y1], i) =>
                    pts
                      .map(([x2, y2], j) =>
                        j > i + 1 && !(i === 0 && j === 5)
                          ? `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#e06d38" stroke-width="1.5" stroke-opacity="0.7" />`
                          : ''
                      )
                      .join('')
                  )
                  .join('')}
              </g>`
      }
      <circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="5" fill="#e06d38" />
      <text x="${pts[0][0] - 12}" y="${pts[0][1] - 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">A₁</text>

      <rect x="418" y="22" width="294" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(434, 34, 262, [{ text: isBg ? 'n − 3 диагонала → n − 2 триъгълника' : 'n − 3 diagonals → n − 2 triangles', size: 11.5, sans: true }], s === 0)}
      ${s >= 1 ? stepBadge(434, 78, 262, [{ text: 'Sₙ = (n − 2) · 180°', size: 13 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(434, 122, 262, [{ text: 'β₁ + … + βₙ = 360°', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(434, 166, 262, [{ text: 'D = n(n − 3) / 2', size: 13 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 9. AREA AND CIRCLE — Parallelogram -> Triangle -> Circle sectors -> pi*r^2
  if (lessonId === 'area-and-circle') {
    const title = isBg
      ? 'От правоъгълник към триъгълник и кръг S = πr²'
      : 'From rectangle to triangle and disk S = πr²';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Отрязваме правоъгълния триъгълник от единия край на успоредника и го местим отдясно $\implies S = a \cdot h$.`
          : String.raw`Step 1: Slice the right triangle off one end of the parallelogram and slide it across $\implies S = a \cdot h$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Долепяме второ обърнато копие на триъгълника в успоредник $a \cdot h$, затова $S_{\triangle} = \frac{a \cdot h}{2}$.`
            : String.raw`Step 2: Attach a rotated copy of the triangle to form a parallelogram of area $a \cdot h$, so $S_{\triangle} = \frac{a \cdot h}{2}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Разрязваме кръга на $2n$ равни сектора и ги нареждаме редуващи се нагоре и надолу.`
              : String.raw`Step 3: Slice the circle into $2n$ equal wedges and interlock them alternating up and down.`
            : isBg
              ? String.raw`Стъпка 4: При $2n \to \infty$ фигурата става правоъгълник с основа $\pi r$ и височина $r$, откъдето $S = \pi r^2$.`
              : String.raw`Step 4: As $2n \to \infty$, the shape becomes a $\pi r \times r$ rectangle, yielding $S = \pi r^2$.`;

    const wedges = [];
    for (let i = 0; i < 4; i++) {
      const x0 = 264 + i * 56;
      wedges.push(`<polygon points="${x0},162 ${x0 + 28},162 ${x0 + 14},74" fill="#1c1e2a" stroke="#ffffff" stroke-width="1" />`);
      wedges.push(`<polygon points="${x0 + 14},74 ${x0 + 42},74 ${x0 + 28},162" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />`);
    }

    const body =
      s === 0
        ? `<g class="mm-step-new">
            <polygon points="88,166 138,166 138,66" fill="#fef3ec" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
            <polygon points="138,166 320,166 370,66 138,66" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
            <polygon points="320,166 370,166 370,66" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
            <line x1="138" y1="66" x2="138" y2="166" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
            <text x="254" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a</text>
            <text x="128" y="120" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">h</text>
            ${stepBadge(430, 82, 276, [{ text: isBg ? 'Успоредник → правоъгълник' : 'Parallelogram → rectangle', size: 12, sans: true }, { text: 'S = a · h', size: 15 }], true, true)}
          </g>`
        : s === 1
          ? `<g class="mm-step-new">
              <polygon points="104,168 304,168 184,64" fill="#fef3ec" stroke="#e06d38" stroke-width="2.4" />
              <polygon points="304,168 384,64 184,64" fill="#edf3ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3" />
              <line x1="184" y1="64" x2="184" y2="168" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="4 3" />
              <text x="204" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a</text>
              <text x="174" y="124" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">h</text>
              ${stepBadge(430, 82, 276, [{ text: isBg ? '2 еднакви триъгълника = a · h' : '2 congruent triangles = a · h', size: 12, sans: true }, { text: 'S = (a · h) / 2', size: 15 }], true, true)}
            </g>`
          : `
            <circle cx="122" cy="116" r="58" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2" />
            <line x1="64" y1="116" x2="180" y2="116" stroke="#e06d38" stroke-width="1.2" />
            <line x1="122" y1="58" x2="122" y2="174" stroke="#e06d38" stroke-width="1.2" />
            <line x1="81" y1="75" x2="163" y2="157" stroke="#e06d38" stroke-width="1.2" />
            <line x1="81" y1="157" x2="163" y2="75" stroke="#e06d38" stroke-width="1.2" />
            <text x="150" y="109" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">r</text>
            <g${s === 2 ? ' class="mm-step-new"' : ''}>
              ${wedges.join('')}
              <text x="380" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">C / 2 = π · r</text>
              <text x="252" y="122" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">r</text>
            </g>
            ${
              s >= 3
                ? `<g class="mm-step-new">
                    <rect x="262" y="74" width="212" height="88" fill="none" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
                    ${stepBadge(536, 78, 174, [{ text: 'S = (πr) · r', size: 12 }, { text: 'S = πr²', size: 16 }], true, true)}
                  </g>`
                : stepBadge(536, 86, 174, [{ text: '2n сектора', size: 12.5, sans: true }], true)
            }
          `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 10. HERON FORMULA AND TRIANGLE AREA
  if (lessonId === 'heron-formula-and-triangle-area') {
    const title = isBg
      ? 'Извеждане на формулата на Херон чрез височината h'
      : 'Deriving Heron’s formula via altitude h';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Спускаме височината $h$ към страната $c$, която я дели на $x$ и $c - x$, и прилагаме Питагор за двата триъгълника.`
          : String.raw`Step 1: Drop altitude $h$ to side $c$, splitting it into $x$ and $c - x$, and apply Pythagoras twice.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Изразяваме $x = \frac{b^2 + c^2 - a^2}{2c}$ и разлагаме $h^2 = b^2 - x^2 = (b - x)(b + x)$.`
            : String.raw`Step 2: Solve $x = \frac{b^2 + c^2 - a^2}{2c}$ and factor $h^2 = b^2 - x^2 = (b - x)(b + x)$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Още едно разлагане на разлика на квадрати дава четирите множителя $(a+b+c)(b+c-a)(a+c-b)(a+b-c)$.`
              : String.raw`Step 3: A second difference of squares produces the four linear factors in $a, b, c$.`
            : isBg
              ? String.raw`Стъпка 4: Въвеждаме полупериметъра $p = \frac{a+b+c}{2}$ и получаваме $S = \sqrt{p(p-a)(p-b)(p-c)}$.`
              : String.raw`Step 4: Substituting semiperimeter $p = \frac{a+b+c}{2}$ gives $S = \sqrt{p(p-a)(p-b)(p-c)}$.`;

    const body = `
      <polygon points="68,184 362,184 180,54" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="180" y1="54" x2="180" y2="184" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
        <rect x="180" y="172" width="12" height="12" fill="none" stroke="#e06d38" stroke-width="1.6" />
        <text x="116" y="112" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">b</text>
        <text x="284" y="112" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a</text>
        <text x="192" y="128" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">h</text>
        <text x="124" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">x</text>
        <text x="272" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">c − x</text>
      </g>

      <rect x="404" y="20" width="308" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(418, 32, 280, [{ text: 'h² = b² − x² = a² − (c − x)²', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(418, 76, 280, [{ text: 'h² = (b − x)(b + x)', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(418, 120, 280, [{ text: '4c²h² = (a+b+c)(b+c−a)…', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(418, 164, 280, [{ text: 'S = √(p(p−a)(p−b)(p−c))', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 11. CIRCLE ANGLES AND TANGENTS — Inscribed angle theorem
  if (lessonId === 'circle-angles-and-tangents') {
    const title = isBg
      ? 'Доказателство на теоремата за вписания ъгъл ∠ACB = ½ ∠AOB'
      : 'Proof of the inscribed angle theorem ∠ACB = ½ ∠AOB';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Основен случай — страната $CB$ е диаметър през центъра $O$, а $\angle ACB = \beta$ е вписан ъгъл.`
          : String.raw`Step 1: Base case — chord $CB$ is a diameter through center $O$ with inscribed angle $\angle ACB = \beta$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: В равнобедрения $\triangle AOC$ ($OA = OC = R$) двата ъгъла при основата са $\beta$, а външният $\angle AOB = \beta + \beta = 2\beta$.`
            : String.raw`Step 2: In isosceles $\triangle AOC$ ($OA = OC = R$), both base angles equal $\beta$, so exterior $\angle AOB = 2\beta$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Следователно $\beta = \frac{1}{2} \angle AOB$ — вписаният ъгъл е половината от централния.`
              : String.raw`Step 3: Thus $\beta = \frac{1}{2} \angle AOB$ — the inscribed angle is half the central angle.`
            : isBg
              ? String.raw`Стъпка 4: За произволен вписан ъгъл прекарваме помощния диаметър $CD$ през $O$ и събираме двете половини.`
              : String.raw`Step 4: For any inscribed angle, draw helper diameter $CD$ through $O$ and add the two halves.`;

    // Circle center O(210, 114), R = 82
    // C(128, 114), B(292, 114) [diameter], A(251, 43) [60 deg above OB]
    const body = `
      <circle cx="210" cy="114" r="82" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" />
      <circle cx="210" cy="114" r="3.8" fill="#1c1e2a" />
      <text x="208" y="132" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">O</text>
      ${
        s <= 2
          ? `
            <line x1="128" y1="114" x2="292" y2="114" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="128" y1="114" x2="251" y2="43" stroke="#1c1e2a" stroke-width="2.2" />
            <g${s === 1 ? ' class="mm-step-new"' : ''}>
              ${
                s >= 1
                  ? `<polygon points="128,114 210,114 251,43" fill="#fef3ec" fill-opacity="0.7" />
                     <line x1="210" y1="114" x2="251" y2="43" stroke="#e06d38" stroke-width="2.4" />
                     <text x="166" y="108" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">β</text>
                     <text x="234" y="66" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">β</text>
                     <path d="M 244 114 A 34 34 0 0 0 227 84" fill="none" stroke="#e06d38" stroke-width="2.6" />
                     <text x="248" y="99" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">2β</text>`
                  : `<text x="166" y="108" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#e06d38">β</text>`
              }
            </g>
            <circle cx="128" cy="114" r="4" fill="#1c1e2a" /><text x="115" y="118" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
            <circle cx="292" cy="114" r="4" fill="#1c1e2a" /><text x="305" y="118" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
            <circle cx="251" cy="43" r="4" fill="#e06d38" /><text x="260" y="34" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">A</text>
          `
          : `<g class="mm-step-new">
              <!-- General case with helper diameter CD through O -->
              <line x1="128" y1="114" x2="292" y2="114" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="6 4" />
              <line x1="128" y1="114" x2="251" y2="43" stroke="#1c1e2a" stroke-width="2.2" />
              <line x1="128" y1="114" x2="262" y2="177" stroke="#1c1e2a" stroke-width="2.2" />
              <line x1="210" y1="114" x2="251" y2="43" stroke="#2563eb" stroke-width="1.8" />
              <line x1="210" y1="114" x2="262" y2="177" stroke="#2563eb" stroke-width="1.8" />
              <text x="115" y="118" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
              <text x="305" y="118" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">D</text>
              <text x="260" y="34" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
              <text x="272" y="190" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
              <text x="172" y="106" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">β₁</text>
              <text x="172" y="130" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">β₂</text>
            </g>`
      }

      <rect x="380" y="22" width="332" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(396, 34, 300, [{ text: isBg ? 'Диаметър CB през O,  ∠ACB = β' : 'Diameter CB through O,  ∠ACB = β', size: 11.5, sans: true }], s === 0)}
      ${s >= 1 ? stepBadge(396, 78, 300, [{ text: 'OA = OC = R ⇒ ∠AOB = 2β', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(396, 122, 300, [{ text: '∠ACB = ½ ∠AOB', size: 13.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(396, 166, 300, [{ text: 'β₁ + β₂ = ½(2β₁ + 2β₂)', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 12. THALES THEOREM AND MIDSEGMENT
  if (lessonId === 'thales-theorem-and-midsegment') {
    const title = isBg
      ? 'Доказателство на теоремата на Талес и средната отсечка'
      : 'Proof of Thales’ theorem and midsegment';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Свързваме $A$ с $B'$ и $A'$ с $B$. Триъгълниците $\triangle AA'B$ и $\triangle AA'B'$ имат обща основа $AA'$ и равни височини $\implies$ равни лица.`
          : String.raw`Step 1: Join $AB'$ and $A'B$. Triangles $\triangle AA'B$ and $\triangle AA'B'$ share base $AA'$ and equal height $\implies$ equal areas.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Сравняваме $S(\triangle OAA')$ с двете равни лица и получаваме $\frac{OA}{AB} = \frac{OA'}{A'B'}$.`
            : String.raw`Step 2: Dividing $S(\triangle OAA')$ by the two equal areas yields $\frac{OA}{AB} = \frac{OA'}{A'B'}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Прибавяме $1$ към двете страни за целите лъчи $\frac{OB}{OA} = \frac{OB'}{OA'}$; при среди получаваме средната отсечка $MN = \frac{1}{2} BB'$.`
              : String.raw`Step 3: Adding $1$ gives full-ray ratio $\frac{OB}{OA} = \frac{OB'}{OA'}$; at midpoints, midsegment $MN = \frac{1}{2} BB'$.`
            : isBg
              ? String.raw`Стъпка 4: Диагоналът $AC$ дели трапеца на два триъгълника и средната отсечка е $MN = \frac{b}{2} + \frac{a}{2} = \frac{a + b}{2}$.`
              : String.raw`Step 4: Diagonal $AC$ splits the trapezoid into two triangles, giving $MN = \frac{b}{2} + \frac{a}{2} = \frac{a + b}{2}$.`;

    const body =
      s <= 2
        ? `
          <line x1="64" y1="116" x2="366" y2="38" stroke="#1c1e2a" stroke-width="2" />
          <line x1="64" y1="116" x2="366" y2="194" stroke="#1c1e2a" stroke-width="2" />
          <line x1="194" y1="82" x2="194" y2="150" stroke="#2563eb" stroke-width="2.6" />
          <line x1="336" y1="46" x2="336" y2="186" stroke="#2563eb" stroke-width="2.6" />
          <g${s === 0 ? ' class="mm-step-new"' : ''}>
            <polygon points="194,82 194,150 336,46" fill="#e06d38" fill-opacity="0.22" stroke="#e06d38" stroke-width="1.6" />
            <polygon points="194,82 194,150 336,186" fill="#0d766e" fill-opacity="0.2" stroke="#0d766e" stroke-width="1.6" />
          </g>
          ${s === 1 ? `<polygon points="64,116 194,82 194,150" fill="#edf3ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.8" class="mm-step-new" />` : ''}
          ${s === 2 ? `<line x1="194" y1="82" x2="194" y2="150" stroke="#e06d38" stroke-width="4" class="mm-step-new" />` : ''}
          <circle cx="64" cy="116" r="4" fill="#1c1e2a" /><text x="52" y="120" text-anchor="end" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">O</text>
          <text x="190" y="72" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">A</text>
          <text x="190" y="168" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">A′</text>
          <text x="346" y="48" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">B</text>
          <text x="346" y="192" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">B′</text>

          <rect x="408" y="24" width="304" height="180" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
          ${stepBadge(424, 38, 272, [{ text: 'S(△AA′B) = S(△AA′B′)', size: 12.5 }], s === 0)}
          ${s >= 1 ? stepBadge(424, 90, 272, [{ text: 'OA / AB = OA′ / A′B′', size: 13 }], s === 1) : ''}
          ${s >= 2 ? stepBadge(424, 142, 272, [{ text: 'OB / OA = OB′ / OA′', size: 12.5 }], true, true) : ''}
        `
        : `<g class="mm-step-new">
            <!-- Trapezoid midsegment proof -->
            <polygon points="74,178 366,178 308,58 134,58" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="74" y1="178" x2="308" y2="58" stroke="#626778" stroke-width="1.8" stroke-dasharray="5 4" />
            <line x1="104" y1="118" x2="191" y2="118" stroke="#0d766e" stroke-width="3.2" />
            <line x1="191" y1="118" x2="337" y2="118" stroke="#e06d38" stroke-width="3.2" />
            <circle cx="191" cy="118" r="4.5" fill="#1c1e2a" />
            <text x="221" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#0d766e">b</text>
            <text x="220" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">a</text>
            <text x="148" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">b/2</text>
            <text x="266" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">a/2</text>
            <text x="191" y="136" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="#171821">K</text>
            ${stepBadge(418, 74, 290, [{ text: 'MN = MK + KN = b/2 + a/2', size: 12 }, { text: 'MN = (a + b) / 2', size: 14.5 }], true, true)}
          </g>`;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 13. SIMILAR TRIANGLES
  if (lessonId === 'similar-triangles') {
    const title = isBg
      ? 'Подобни триъгълници: DE ∥ AB и мащабиране на лице с k²'
      : 'Similar triangles: DE ∥ AB and area scaling by k²';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Успоредната права $DE \parallel AB$ дава равни съответни ъгли $\angle CDE = \angle CAB$ и $\angle CED = \angle CBA$.`
          : String.raw`Step 1: Parallel cut $DE \parallel AB$ creates equal corresponding angles $\angle CDE = \angle CAB$ and $\angle CED = \angle CBA$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: По признака за два ъгъла $\triangle CDE \sim \triangle CAB$ и всички страни са в отношение $k$.`
            : String.raw`Step 2: By AA similarity $\triangle CDE \sim \triangle CAB$ and all sides scale by $k$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Не само страната $a' = k \cdot a$, но и височината се мащабира по същия коефициент $h' = k \cdot h$.`
              : String.raw`Step 3: Both base $a' = k \cdot a$ and altitude $h' = k \cdot h$ scale by the same ratio $k$.`
            : isBg
              ? String.raw`Стъпка 4: Заместваме в лицето: $S' = \frac{(ka)(kh)}{2} = k^2 \cdot \frac{ah}{2} = k^2 \cdot S$.`
              : String.raw`Step 4: Substituting into area gives $S' = \frac{(ka)(kh)}{2} = k^2 \cdot S$.`;

    const body = `
      <polygon points="74,188 296,188 185,36" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" stroke-linejoin="round" />
      <polygon points="129.5,112 240.5,112 185,36" fill="#fef3ec" stroke="#e06d38" stroke-width="${s <= 1 ? 2.4 : 1.8}" stroke-linejoin="round" />
      ${
        s === 0
          ? `<g class="mm-step-new">
              <path d="M 129.5 112 L 145 112 A 16 16 0 0 0 138 99 Z" fill="#e06d38" fill-opacity="0.45" />
              <path d="M 74 188 L 91 188 A 17 17 0 0 0 83 174 Z" fill="#e06d38" fill-opacity="0.45" />
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="185" y1="36" x2="185" y2="188" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3" />
              <text x="195" y="88" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">h′ = k·h</text>
              <text x="195" y="160" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">h</text>
            </g>`
          : ''
      }
      <text x="185" y="25" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
      <text x="116" y="116" text-anchor="end" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#c45624">D</text>
      <text x="252" y="116" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#c45624">E</text>
      <text x="62" y="194" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="308" y="194" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>

      <rect x="358" y="22" width="354" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(374, 34, 322, [{ text: 'DE ∥ AB ⇒ ∠D = ∠A, ∠E = ∠B', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(374, 78, 322, [{ text: '△CDE ~ △CAB  (k = DE / AB)', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(374, 122, 322, [{ text: 'a′ = k · a,   h′ = k · h', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(374, 166, 322, [{ text: 'S′ = (k·a)(k·h)/2 = k² · S', size: 13 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 14. SOLID GEOMETRY AND VOLUMES — Cavalieri hemisphere vs cylinder-minus-cone
  if (lessonId === 'solid-geometry-and-volumes') {
    const title = isBg
      ? 'Принцип на Кавалиери за обема на кълбото V = 4/3 πr³'
      : 'Cavalieri’s principle for the sphere volume V = 4/3 πr³';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Поставяме до себе си полукълбо с радиус $r$ и цилиндър с издълбан конус със същия радиус $r$ и височина $r$.`
          : String.raw`Step 1: Place a hemisphere of radius $r$ next to a cylinder minus an inverted cone of radius $r$ and height $r$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Хоризонтален разрез на височина $y$ дава в полукълбото кръг с радиус $\sqrt{r^2 - y^2}$ и лице $\pi(r^2 - y^2)$.`
            : String.raw`Step 2: A horizontal slice at height $y$ cuts the hemisphere in a disk of area $\pi(r^2 - y^2)$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: На същата височина $y$ в другото тяло остава пръстен с външен радиус $r$, вътрешен $y$ и същото лице $\pi(r^2 - y^2)$.`
              : String.raw`Step 3: At the same height $y$, the cylinder-minus-cone slice is an annulus of identical area $\pi(r^2 - y^2)$.`
            : isBg
              ? String.raw`Стъпка 4: Равни сечения на всяка височина $\implies V_{\text{кълбо}} = 2 \cdot (\pi r^3 - \frac{1}{3}\pi r^3) = \frac{4}{3}\pi r^3$.`
              : String.raw`Step 4: Equal slices at every height $\implies V_{\text{sphere}} = \frac{4}{3}\pi r^3$ and ratio $1 : 2 : 3$.`;

    const body = `
      <!-- Left: Hemisphere centered at (132, 168), r=76 -->
      <path d="M 56 168 A 76 76 0 0 1 208 168 Z" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" />
      <ellipse cx="132" cy="168" rx="76" ry="12" fill="#edf0f5" stroke="#1c1e2a" stroke-width="1.6" />
      <!-- Middle: Cylinder - Cone at [246..398], y=[92..168] -->
      <rect x="246" y="92" width="152" height="76" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
      <polygon points="246,92 398,92 322,168" fill="#ffffff" stroke="#626778" stroke-width="1.6" stroke-dasharray="4 3" />

      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="42" y1="126" x2="412" y2="126" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />
              <ellipse cx="132" cy="126" rx="63" ry="9" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
              <line x1="132" y1="168" x2="132" y2="126" stroke="#1c1e2a" stroke-width="1.8" />
              <line x1="132" y1="168" x2="195" y2="126" stroke="#2563eb" stroke-width="1.8" />
              <text x="122" y="150" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>
              <text x="172" y="154" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">r</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <rect x="246" y="121" width="34" height="10" fill="#e06d38" fill-opacity="0.7" />
              <rect x="364" y="121" width="34" height="10" fill="#e06d38" fill-opacity="0.7" />
              <text x="322" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">r² − y²</text>
            </g>`
          : ''
      }

      <rect x="434" y="22" width="280" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(448, 34, 252, [{ text: isBg ? 'Полукълбо vs Цилиндър − Конус' : 'Hemisphere vs Cylinder − Cone', size: 11.5, sans: true }], s === 0)}
      ${s >= 1 ? stepBadge(448, 78, 252, [{ text: 'S₁(y) = π(r² − y²)', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(448, 122, 252, [{ text: 'S₂(y) = πr² − πy² = S₁(y)', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(448, 166, 252, [{ text: 'V = 4/3 πr³  (1 : 2 : 3)', size: 13 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 15. GEOMETRIC TRANSFORMATIONS AND ISOMETRIES — Decomposition into <= 3 reflections
  if (lessonId === 'geometric-transformations-and-isometries') {
    const title = isBg
      ? 'Разлагане на всяка еднаквост в най-много 3 отражения'
      : 'Decomposing any isometry into at most 3 reflections';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Имаме изходния $\triangle ABC$ и образа му $\triangle A'B'C'$ при произволна еднаквост.`
          : String.raw`Step 1: Start with $\triangle ABC$ and its isometric image $\triangle A'B'C'$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Отразяваме спрямо симетралата $\ell_1$ на $AA'$ — така $A$ попада точно в $A'$.`
            : String.raw`Step 2: Reflect across the perpendicular bisector $\ell_1$ of $AA'$ so $A$ lands on $A'$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Отразяваме спрямо симетралата $\ell_2$ на $B_1 B'$ — точката $A'$ остава неподвижна, а $B_1$ попада в $B'$.`
              : String.raw`Step 3: Reflect across the bisector $\ell_2$ of $B_1 B'$; $A'$ stays fixed while $B_1$ lands on $B'$.`
            : isBg
              ? String.raw`Стъпка 4: Ако $C_2 \ne C'$, трето отражение спрямо правата $A'B'$ съвпада $C_2$ с $C'$ — най-много $3$ отражения.`
              : String.raw`Step 4: If $C_2 \ne C'$, a third reflection across line $A'B'$ maps $C_2 \to C'$ — at most $3$ reflections.`;

    const body = `
      <!-- Original triangle ABC -->
      <polygon points="74,174 156,174 102,94" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
      <text x="64" y="182" text-anchor="end" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">A</text>
      <text x="164" y="182" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">B</text>
      <text x="102" y="84" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">C</text>

      <!-- Target triangle A'B'C' -->
      <polygon points="274,166 368,144 304,76" fill="#e8f6f4" stroke="#0d766e" stroke-width="2.2" />
      <text x="262" y="176" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">A′</text>
      <text x="376" y="148" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">B′</text>
      <text x="304" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">C′</text>

      ${
        s === 1
          ? `<g class="mm-step-new">
              <line x1="176" y1="30" x2="176" y2="206" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="6 4" />
              <text x="184" y="46" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">ℓ₁</text>
              <polygon points="274,166 196,174 246,92" fill="#fef3ec" fill-opacity="0.65" stroke="#e06d38" stroke-width="2" />
              <circle cx="274" cy="166" r="5" fill="#e06d38" />
            </g>`
          : s === 2
            ? `<g class="mm-step-new">
                <line x1="274" y1="166" x2="294" y2="42" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="6 4" />
                <text x="278" y="42" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">ℓ₂</text>
                <polygon points="274,166 368,144 334,206" fill="#fef3ec" fill-opacity="0.65" stroke="#e06d38" stroke-width="2" />
                <circle cx="368" cy="144" r="5" fill="#e06d38" />
              </g>`
            : s >= 3
              ? `<g class="mm-step-new">
                  <line x1="240" y1="174" x2="394" y2="138" stroke="#e06d38" stroke-width="2.6" stroke-dasharray="6 4" />
                  <text x="382" y="130" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">ℓ₃</text>
                  <polygon points="274,166 368,144 304,76" fill="#fef3ec" fill-opacity="0.55" stroke="#e06d38" stroke-width="2.6" />
                </g>`
              : ''
      }

      <rect x="424" y="22" width="288" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(440, 34, 256, [{ text: '△ABC → △A′B′C′', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(440, 78, 256, [{ text: '1. S(ℓ₁):  A → A′', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(440, 122, 256, [{ text: isBg ? '2. S(ℓ₂): B₁ → B′ (A′ неподвижна)' : '2. S(ℓ₂): B₁ → B′ (A′ fixed)', size: 11.5, sans: true }], s === 2) : ''}
      ${s >= 3 ? stepBadge(440, 166, 256, [{ text: '3. S(A′B′):  C₂ → C′', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 16. ISOSCELES TRIANGLE & TRIANGLE INEQUALITY — Euclid I.20 progressive proof
  if (lessonId === 'isosceles-triangle-and-triangle-inequality') {
    const title = isBg
      ? 'Постъпково доказателство на неравенството на триъгълника AC + BC > AB'
      : 'Step-by-step proof of the Triangle Inequality AC + BC > AB';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Продължаваме страната $AC$ откъм $C$ до точка $D$ така, че $CD = CB$, и свързваме $D$ с $B$.`
          : String.raw`Step 1: Extend side $AC$ beyond $C$ to point $D$ with $CD = CB$, and connect $D$ to $B$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: В равнобедрения $\triangle BCD$ ($CB = CD$) ъглите при основата $BD$ са равни: $\angle CBD = \angle CDB$.`
            : String.raw`Step 2: In isosceles $\triangle BCD$ ($CB = CD$), the base angles are equal: $\angle CBD = \angle CDB$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Лъчът $BC$ дели $\angle ABD$, следователно целият ъгъл $\angle ABD > \angle CBD = \angle ADB$.`
              : String.raw`Step 3: Ray $BC$ lies inside $\angle ABD$, so the full angle $\angle ABD > \angle CBD = \angle ADB$.`
            : isBg
              ? String.raw`Стъпка 4: В $\triangle ABD$ срещу по-големия ъгъл лежи по-голяма страна: $AD > AB \implies AC + BC > AB$.`
              : String.raw`Step 4: In $\triangle ABD$, the larger angle faces the longer side: $AD > AB \implies AC + BC > AB$.`;

    // A(74,194), B(336,194), C(172,116), D(258,48)
    const body = `
      <polygon points="74,194 336,194 172,116" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="172" y1="116" x2="258" y2="48" stroke="#e06d38" stroke-width="2.6" />
        <line x1="258" y1="48" x2="336" y2="194" stroke="#1c1e2a" stroke-width="2" stroke-dasharray="5 3" />
        <circle cx="258" cy="48" r="4.5" fill="#e06d38" />
        <text x="258" y="36" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">D</text>
        <text x="195" y="72" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">CD = CB</text>
      </g>
      ${
        s === 1
          ? `<g class="mm-step-new">
              <polygon points="172,116 336,194 258,48" fill="#fef3ec" fill-opacity="0.7" stroke="#e06d38" stroke-width="2.2" />
              <path d="M 244 74 A 28 28 0 0 0 272 74" fill="none" stroke="#e06d38" stroke-width="2.6" />
              <path d="M 306 180 A 32 32 0 0 1 321 166" fill="none" stroke="#e06d38" stroke-width="2.6" />
            </g>`
          : ''
      }
      ${
        s === 2
          ? `<g class="mm-step-new">
              <path d="M 294 194 A 42 42 0 0 1 316 157" fill="none" stroke="#2563eb" stroke-width="3.2" />
              <path d="M 244 74 A 28 28 0 0 0 272 74" fill="none" stroke="#e06d38" stroke-width="2.6" />
              <text x="282" y="176" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">∠ABD</text>
              <text x="260" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">∠ADB</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="74" y1="194" x2="258" y2="48" stroke="#e06d38" stroke-width="4" />
              <line x1="74" y1="194" x2="336" y2="194" stroke="#2563eb" stroke-width="3.2" />
              <text x="122" y="114" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">AD = AC + BC</text>
            </g>`
          : ''
      }
      <circle cx="74" cy="194" r="4" fill="#1c1e2a" />
      <circle cx="336" cy="194" r="4" fill="#1c1e2a" />
      <circle cx="172" cy="116" r="4" fill="#2563eb" />
      <text x="62" y="202" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="348" y="202" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
      <text x="158" y="114" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#2563eb">C</text>

      <rect x="406" y="22" width="306" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(422, 34, 274, [{ text: 'CD = CB  ⇒  AD = AC + CB', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(422, 78, 274, [{ text: '△BCD:  ∠CBD = ∠CDB', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(422, 122, 274, [{ text: '∠ABD > ∠CBD = ∠ADB', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(422, 166, 274, [{ text: 'AD > AB  ⇒  AC + BC > AB', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 17. INSCRIBED & CIRCUMSCRIBED CIRCLES — Pitot's theorem & S = p·r
  if (lessonId === 'inscribed-and-circumscribed-circles') {
    const title = isBg
      ? 'Доказателство на теоремата на Пито a + c = b + d и формулата S = p·r'
      : 'Proof of Pitot’s theorem a + c = b + d and area formula S = p·r';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Отбелязваме допирните точки $M, N, P, Q$: от всеки връх двете допирателни отсечки са равни ($x, y, z, w$).`
          : String.raw`Step 1: Mark touchpoints $M, N, P, Q$: the two tangent segments from each vertex are equal ($x, y, z, w$).`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Всяка от четирите страни е сбор от две съседни допирателни: $a = x+y$, $b = y+z$, $c = z+w$, $d = w+x$.`
            : String.raw`Step 2: Each side splits into two adjacent tangent lengths: $a = x+y$, $b = y+z$, $c = z+w$, $d = w+x$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Събираме срещуположните страни: $a + c = x + y + z + w = b + d$ (Теорема на Пито).`
              : String.raw`Step 3: Summing opposite sides gives $a + c = x + y + z + w = b + d$ (Pitot’s theorem).`
            : isBg
              ? String.raw`Стъпка 4: Свързваме центъра $I$ с четирите върха — получаваме $4$ триъгълника с височина $r$ и общо лице $S = p \cdot r$.`
              : String.raw`Step 4: Connect incenter $I$ to all vertices — four triangles of altitude $r$ sum to area $S = p \cdot r$.`;

    const body = `
      <polygon points="78,184 322,184 282,56 122,56" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" stroke-linejoin="round" />
      <circle cx="198" cy="120" r="64" fill="#fef3ec" fill-opacity="0.45" stroke="#e06d38" stroke-width="2.2" />
      ${
        s === 0
          ? `<g class="mm-step-new">
              <circle cx="198" cy="184" r="4.5" fill="#e06d38" />
              <circle cx="198" cy="56" r="4.5" fill="#e06d38" />
              <circle cx="258" cy="100" r="4.5" fill="#e06d38" />
              <circle cx="138" cy="100" r="4.5" fill="#e06d38" />
              <text x="138" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">x</text>
              <text x="98" y="146" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">x</text>
              <text x="260" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">y</text>
              <text x="304" y="146" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">y</text>
            </g>`
          : ''
      }
      ${
        s === 1
          ? `<g class="mm-step-new">
              <text x="198" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a = x + y</text>
              <text x="198" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">c = z + w</text>
              <text x="316" y="126" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">b</text>
              <text x="86" y="126" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">d</text>
            </g>`
          : ''
      }
      ${
        s === 2
          ? `<g class="mm-step-new">
              <line x1="78" y1="184" x2="322" y2="184" stroke="#e06d38" stroke-width="4" />
              <line x1="122" y1="56" x2="282" y2="56" stroke="#e06d38" stroke-width="4" />
              <line x1="322" y1="184" x2="282" y2="56" stroke="#2563eb" stroke-width="3.6" />
              <line x1="78" y1="184" x2="122" y2="56" stroke="#2563eb" stroke-width="3.6" />
              <text x="198" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">a</text>
              <text x="198" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">c</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="198" y1="120" x2="78" y2="184" stroke="#0d766e" stroke-width="1.8" />
              <line x1="198" y1="120" x2="322" y2="184" stroke="#0d766e" stroke-width="1.8" />
              <line x1="198" y1="120" x2="282" y2="56" stroke="#0d766e" stroke-width="1.8" />
              <line x1="198" y1="120" x2="122" y2="56" stroke="#0d766e" stroke-width="1.8" />
              <line x1="198" y1="120" x2="198" y2="184" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="4 3" />
              <text x="208" y="158" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">r</text>
            </g>`
          : ''
      }
      <circle cx="198" cy="120" r="4" fill="#0d766e" />
      <text x="187" y="116" text-anchor="end" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#0d766e">I</text>
      <text x="66" y="190" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="334" y="190" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
      <text x="294" y="54" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
      <text x="110" y="54" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">D</text>

      <rect x="394" y="22" width="318" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(410, 34, 286, [{ text: 'AM=AQ=x, BM=BN=y, CN=CP=z, DP=DQ=w', size: 10 }], s === 0)}
      ${s >= 1 ? stepBadge(410, 78, 286, [{ text: 'a=x+y, b=y+z, c=z+w, d=w+x', size: 11 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(410, 122, 286, [{ text: 'a + c = x + y + z + w = b + d', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(410, 166, 286, [{ text: 'S = ½(a+b+c+d)·r = p · r', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 18. TRAPEZOIDS & SPECIAL QUADRILATERALS — Doubling trapezoid to parallelogram
  if (lessonId === 'trapezoids-and-special-quadrilaterals') {
    const title = isBg
      ? 'Постъпково доказателство на лицето на трапец S = (a + b) · h / 2'
      : 'Step-by-step proof of trapezoid area S = (a + b) · h / 2';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Разглеждаме трапец $ABCD$ с основи $AB = a$, $CD = b$ ($AB \parallel CD$) и височина $h$.`
          : String.raw`Step 1: Start with trapezoid $ABCD$ of parallel bases $AB = a$, $CD = b$, and altitude $h$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Долепяме второ еднакво копие, завъртяно на $180^\circ$ по бедрото $BC$ — площта се удвоява ($2S$).`
            : String.raw`Step 2: Attach a $180^\circ$-rotated congruent copy along leg $BC$, doubling the area to $2S$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Двата трапеца образуват успоредник с основа $a + b$ и височина $h$, чието лице е $(a + b) \cdot h$.`
              : String.raw`Step 3: Together they form a parallelogram of base $a + b$, height $h$, and area $(a + b) \cdot h$.`
            : isBg
              ? String.raw`Стъпка 4: Делим лицето на успоредника на $2$ и получаваме $S = \frac{a + b}{2} \cdot h$.`
              : String.raw`Step 4: Halving the parallelogram area gives $S = \frac{a + b}{2} \cdot h$.`;

    const body = `
      <polygon points="44,174 214,174 176,66 82,66" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
      <line x1="82" y1="66" x2="82" y2="174" stroke="#0d766e" stroke-width="2" stroke-dasharray="4 3" />
      <text x="129" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">a</text>
      <text x="129" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">b</text>
      <text x="72" y="124" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">h</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <polygon points="214,174 308,174 346,66 176,66" fill="#eef4ff" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3" />
              <text x="261" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">b</text>
              <text x="261" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">a</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="44" y1="174" x2="308" y2="174" stroke="#1c1e2a" stroke-width="3.2" />
              <line x1="82" y1="66" x2="346" y2="66" stroke="#1c1e2a" stroke-width="3.2" />
              <text x="128" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">S</text>
              <text x="262" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">S</text>
            </g>`
          : ''
      }
      <rect x="394" y="22" width="318" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(410, 34, 286, [{ text: 'AB = a,  CD = b,  h ⊥ AB', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(410, 78, 286, [{ text: isBg ? 'Копие на 180° → 2 · S' : '180° rotated copy → 2 · S', size: 12, sans: true }], s === 1) : ''}
      ${s >= 2 ? stepBadge(410, 122, 286, [{ text: '2 · S = (a + b) · h', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(410, 166, 286, [{ text: 'S = ((a + b) / 2) · h', size: 13 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 19. METRIC RELATIONS IN CIRCLE & POWER OF A POINT — PT² = PA · PB
  if (lessonId === 'metric-relations-in-circle-and-power-of-a-point') {
    const title = isBg
      ? 'Постъпково доказателство на теоремата за допирателна и секуща PT² = PA · PB'
      : 'Step-by-step proof of the Tangent-Secant Theorem PT² = PA · PB';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Построяваме помощните хорди $TA$ и $TB$, с което получаваме $\triangle PTA$ и $\triangle PBT$.`
          : String.raw`Step 1: Draw auxiliary chords $TA$ and $TB$ to form $\triangle PTA$ and $\triangle PBT$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Периферният ъгъл $\angle PTA$ и вписаният $\angle PBT$ измерват една и съща дъга $\frac{1}{2}\widehat{AT}$, затова са равни.`
            : String.raw`Step 2: Tangent-chord angle $\angle PTA$ and inscribed $\angle PBT$ both subtend arc $\widehat{AT}$, so they are equal.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По общия $\angle P$ и $\angle PTA = \angle PBT$ двата триъгълника са подобни: $\triangle PTA \sim \triangle PBT$.`
              : String.raw`Step 3: Sharing $\angle P$ with $\angle PTA = \angle PBT$ establishes $\triangle PTA \sim \triangle PBT$ (AA).`
            : isBg
              ? String.raw`Стъпка 4: От съответните страни $\frac{PT}{PB} = \frac{PA}{PT}$ получаваме $PT^2 = PA \cdot PB = d^2 - R^2$.`
              : String.raw`Step 4: Corresponding side ratios $\frac{PT}{PB} = \frac{PA}{PT}$ yield $PT^2 = PA \cdot PB = d^2 - R^2$.`;

    const body = `
      <circle cx="256" cy="114" r="74" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
      <line x1="62" y1="156" x2="218" y2="51" stroke="#e06d38" stroke-width="2.5" />
      <line x1="62" y1="156" x2="328" y2="94" stroke="#2563eb" stroke-width="2.3" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="218" y1="51" x2="183" y2="128" stroke="#0d766e" stroke-width="2" stroke-dasharray="4 3" />
        <line x1="218" y1="51" x2="328" y2="94" stroke="#0d766e" stroke-width="2" stroke-dasharray="4 3" />
      </g>
      ${
        s === 1
          ? `<g class="mm-step-new">
              <path d="M 196 66 A 26 26 0 0 0 207 75" fill="none" stroke="#e06d38" stroke-width="3" />
              <path d="M 302 100 A 28 28 0 0 1 304 84" fill="none" stroke="#e06d38" stroke-width="3" />
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <polygon points="62,156 218,51 183,128" fill="#fef3ec" fill-opacity="0.55" stroke="#e06d38" stroke-width="2.2" />
            </g>`
          : ''
      }
      <circle cx="62" cy="156" r="4.5" fill="#1c1e2a" />
      <circle cx="218" cy="51" r="4.5" fill="#e06d38" />
      <circle cx="183" cy="128" r="4.5" fill="#2563eb" />
      <circle cx="328" cy="94" r="4.5" fill="#2563eb" />
      <text x="50" y="164" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">P</text>
      <text x="218" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">T</text>
      <text x="178" y="148" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#2563eb">A</text>
      <text x="342" y="96" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#2563eb">B</text>

      <rect x="394" y="22" width="318" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(410, 34, 286, [{ text: '△PTA  &  △PBT', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(410, 78, 286, [{ text: '∠PTA = ∠PBT = ½ arc(AT)', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(410, 122, 286, [{ text: '∠P = ∠P  ⇒  △PTA ~ △PBT', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(410, 166, 286, [{ text: 'PT / PB = PA / PT ⇒ PT² = PA·PB', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 20. ANGLE BISECTOR THEOREM & MEDIAN/BISECTOR RATIOS — Euclid VI.3
  if (lessonId === 'angle-bisector-theorem-and-triangle-ratios') {
    const title = isBg
      ? 'Постъпково доказателство на свойството на ъглополовящата AD/DB = CA/CB'
      : 'Step-by-step proof of the Angle Bisector Theorem AD/DB = CA/CB';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: В $\triangle ABC$ отсечката $CD$ е ъглополовяща на $\angle C$: $\angle 1 = \angle 2 = \gamma/2$.`
          : String.raw`Step 1: In $\triangle ABC$, $CD$ bisects $\angle C$: $\angle 1 = \angle 2 = \gamma/2$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: През върха $B$ прекарваме права $BE \parallel CD$, която пресича продължението на $AC$ в точка $E$.`
            : String.raw`Step 2: Draw auxiliary line $BE \parallel CD$ meeting the extension of $AC$ at $E$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: От $CD \parallel BE$ имаме $\angle CEB = \angle 1 = \angle 2 = \angle CBE \implies \triangle CBE$ е равнобедрен с $CE = CB$.`
              : String.raw`Step 3: Since $CD \parallel BE$, $\angle CEB = \angle 1 = \angle 2 = \angle CBE$, so $\triangle CBE$ is isosceles ($CE = CB$).`
            : isBg
              ? String.raw`Стъпка 4: По теоремата на Талес в $\triangle ABE$ получаваме $\frac{AD}{DB} = \frac{AC}{CE} = \frac{AC}{CB} = \frac{b}{a}$.`
              : String.raw`Step 4: By Thales’s theorem in $\triangle ABE$, $\frac{AD}{DB} = \frac{AC}{CE} = \frac{AC}{CB} = \frac{b}{a}$.`;

    const body = `
      <polygon points="56,196 312,196 190,94" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" stroke-linejoin="round" />
      <line x1="190" y1="94" x2="212" y2="196" stroke="#e06d38" stroke-width="2.8" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <path d="M 171 110 A 24 24 0 0 0 195 117" fill="none" stroke="#e06d38" stroke-width="2.6" />
        <path d="M 195 117 A 24 24 0 0 0 212 112" fill="none" stroke="#e06d38" stroke-width="2.6" />
      </g>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="190" y1="94" x2="274" y2="24" stroke="#626778" stroke-width="1.8" stroke-dasharray="5 3" />
              <line x1="312" y1="196" x2="274" y2="24" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="6 4" />
              <circle cx="274" cy="24" r="4.5" fill="#2563eb" />
              <text x="286" y="28" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#2563eb">E</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <polygon points="190,94 312,196 274,24" fill="#eef4ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="2" />
              <text x="228" y="54" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">CE = a</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="56" y1="196" x2="212" y2="196" stroke="#e06d38" stroke-width="3.6" />
              <line x1="212" y1="196" x2="312" y2="196" stroke="#0d766e" stroke-width="3.6" />
            </g>`
          : ''
      }
      <circle cx="56" cy="196" r="4" fill="#1c1e2a" />
      <circle cx="312" cy="196" r="4" fill="#1c1e2a" />
      <circle cx="190" cy="94" r="4.5" fill="#e06d38" />
      <circle cx="212" cy="196" r="4.5" fill="#e06d38" />
      <text x="44" y="202" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
      <text x="324" y="202" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
      <text x="176" y="88" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">C</text>
      <text x="212" y="216" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">D</text>
      <text x="112" y="138" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">b</text>
      <text x="256" y="152" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">a</text>

      <rect x="380" y="22" width="332" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(396, 34, 300, [{ text: '∠ACD = ∠BCD = γ / 2', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(396, 78, 300, [{ text: 'BE ∥ CD,   E = AC ∩ BE', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(396, 122, 300, [{ text: '∠CEB = ∠CBE  ⇒  CE = CB = a', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(396, 166, 300, [{ text: 'AD / DB = AC / CE = b / a', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 21. PRISMS, PYRAMIDS & SOLIDS OF REVOLUTION — Cone net -> S = πrl
  if (lessonId === 'prisms-pyramids-and-solids-of-revolution') {
    const title = isBg
      ? 'Постъпково извеждане на околната повърхнина на конус S = πrl'
      : 'Step-by-step derivation of cone lateral surface area S = πrl';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: В осовото сечение на конуса намираме образуващата $l = \sqrt{r^2 + h^2}$ по Питагор.`
          : String.raw`Step 1: In the axial cross-section, compute slant height $l = \sqrt{r^2 + h^2}$ by Pythagoras.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Разрязваме конуса по образуващата $l$ и го разгъваме в кръгов сектор с дъга $2\pi r$.`
            : String.raw`Step 2: Cut along slant edge $l$ and unfold into a circular sector of arc length $2\pi r$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Лицето на сектора е частта $\frac{2\pi r}{2\pi l}$ от целия кръг $\pi l^2$, т.е. $S_{\text{ок}} = \pi r l$.`
              : String.raw`Step 3: Sector area is the fraction $\frac{2\pi r}{2\pi l}$ of full disk $\pi l^2$, yielding $S_{\text{lat}} = \pi r l$.`
            : isBg
              ? String.raw`Стъпка 4: Добавяме кръглата основа $\pi r^2$, за да получим пълната повърхнина $S_1 = \pi r(r + l)$.`
              : String.raw`Step 4: Adding base area $\pi r^2$ gives total surface area $S_{\text{tot}} = \pi r(r + l)$.`;

    const body = `
      <rect x="24" y="22" width="336" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${
        s === 0
          ? `<g class="mm-step-new">
              <polygon points="192,40 120,174 264,174" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2" />
              <ellipse cx="192" cy="174" rx="72" ry="14" fill="#eef4ff" stroke="#1c1e2a" stroke-width="1.6" />
              <line x1="192" y1="40" x2="192" y2="174" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 3" />
              <line x1="192" y1="174" x2="264" y2="174" stroke="#0d766e" stroke-width="2.4" />
              <line x1="192" y1="40" x2="264" y2="174" stroke="#e06d38" stroke-width="2.8" />
              <text x="180" y="114" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">h</text>
              <text x="228" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">r</text>
              <text x="242" y="106" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">l</text>
            </g>`
          : `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <path d="M 192 42 L 106 144 A 132 132 0 0 0 278 144 Z" fill="#fef3ec" stroke="#e06d38" stroke-width="2.5" />
              <text x="138" y="92" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">l</text>
              <text x="192" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">2πr</text>
              ${
                s >= 2
                  ? `<text x="192" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">S = πrl</text>`
                  : ''
              }
              ${
                s >= 3
                  ? `<g class="mm-step-new">
                      <circle cx="192" cy="184" r="18" fill="#eef4ff" stroke="#2563eb" stroke-width="2" />
                      <text x="192" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">πr²</text>
                    </g>`
                  : ''
              }
            </g>`
      }

      <rect x="380" y="22" width="332" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(396, 34, 300, [{ text: 'l = √(r² + h²)', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(396, 78, 300, [{ text: isBg ? 'Сектор: радиус l, дъга 2πr' : 'Sector: radius l, arc 2πr', size: 12, sans: true }], s === 1) : ''}
      ${s >= 2 ? stepBadge(396, 122, 300, [{ text: 'S = (2πr / 2πl) · πl² = πrl', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(396, 166, 300, [{ text: 'S₁ = πrl + πr² = πr(r + l)', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 22. HOMOTHETY & SCALING (k, k², k³)
  if (lessonId === 'homothety-and-area-volume-scaling') {
    const title = isBg
      ? 'Постъпково доказателство на хомотетията и закона k, k², k³'
      : 'Step-by-step proof of homothety and the k, k², k³ scaling law';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: От центъра $O$ построяваме образите $A'$ и $B'$ по правилото $\overrightarrow{OA'} = k\overrightarrow{OA}$, $\overrightarrow{OB'} = k\overrightarrow{OB}$.`
          : String.raw`Step 1: From center $O$, scale points $A, B$ to $A', B'$ via $\overrightarrow{OA'} = k\overrightarrow{OA}$ and $\overrightarrow{OB'} = k\overrightarrow{OB}$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Разликата дава $\overrightarrow{A'B'} = k\overrightarrow{AB}$, затова $A'B' \parallel AB$ и дължините се мащабират с $|k|$.`
            : String.raw`Step 2: Subtracting gives $\overrightarrow{A'B'} = k\overrightarrow{AB}$, proving $A'B' \parallel AB$ and length ratio $|k|$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Основата и височината се умножават по $|k|$, затова лицето расте с $k^2$: $S' = k^2 S$.`
              : String.raw`Step 3: Both base and altitude scale by $|k|$, so area scales by $k^2$: $S' = k^2 S$.`
            : isBg
              ? String.raw`Стъпка 4: В 3D основата расте с $k^2$, а височината с $|k|$, затова обемът расте с $|k|^3$: $V' = |k|^3 V$.`
              : String.raw`Step 4: In 3D, base area scales by $k^2$ and height by $|k|$, so volume scales by $|k|^3$: $V' = |k|^3 V$.`;

    const body = `
      <rect x="24" y="22" width="336" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="56" y1="176" x2="338" y2="176" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
      <line x1="56" y1="176" x2="316" y2="48" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
      <line x1="56" y1="176" x2="212" y2="44" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
      <polygon points="134,110 186,176 186,112" fill="#eef4ff" stroke="#2563eb" stroke-width="2" />
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <polygon points="212,44 316,176 316,48" fill="${s >= 2 ? '#fef3ec' : 'none'}" fill-opacity="0.55" stroke="#e06d38" stroke-width="2.4" />
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <text x="166" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">S</text>
              <text x="278" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">k²·S</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <rect x="246" y="54" width="60" height="24" rx="6" fill="#1c1e2a" />
              <text x="276" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#86e3d3">V′=|k|³V</text>
            </g>`
          : ''
      }
      <circle cx="56" cy="176" r="4.5" fill="#1c1e2a" />
      <text x="48" y="194" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">O</text>

      <rect x="380" y="22" width="332" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(396, 34, 300, [{ text: 'OA′ = k·OA,   OB′ = k·OB', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(396, 78, 300, [{ text: 'A′B′ = k·AB  ⇒  A′B′ = |k|·AB', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(396, 122, 300, [{ text: 'S′ = ½(|k|c)(|k|h) = k²·S', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(396, 166, 300, [{ text: 'V′ = α(k²B)(|k|H) = |k|³·V', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  return null;
}
