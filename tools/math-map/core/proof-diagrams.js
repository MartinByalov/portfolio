// Visual proof diagrams for Math Map lessons (bilingual BG + EN, obsidian/white/copper palette)
import { renderDiscreteProofDiagram } from './discrete-diagrams.js';
import { renderDiscreteProofDiagram2 } from './discrete-diagrams-2.js';
import { renderAbstractAlgebraProofDiagram } from './algebra-diagrams.js';
import { renderCompletenessProofDiagram } from './completeness-diagrams.js';
import { renderCompleteness2ProofDiagram } from './completeness-diagrams-2.js';
import { renderCompleteness3ProofDiagram } from './completeness-diagrams-3.js';
import { renderCompleteness4ProofDiagram } from './completeness-diagrams-4.js';
import { renderCompleteness5ProofDiagram } from './completeness-diagrams-5.js';
import { renderCompleteness6ProofDiagram } from './completeness-diagrams-6.js';
import { renderCompleteness7ProofDiagram } from './completeness-diagrams-7.js';
import { renderCompleteness8ProofDiagram } from './completeness-diagrams-8.js';
import { renderCompleteness9ProofDiagram } from './completeness-diagrams-9.js';
import { renderCompleteness10ProofDiagram } from './completeness-diagrams-10.js';
import { renderCompleteness11ProofDiagram } from './completeness-diagrams-11.js';
import { renderCompleteness12ProofDiagram } from './completeness-diagrams-12.js';
import { renderCompleteness13ProofDiagram } from './completeness-diagrams-13.js';
import { renderCompleteness14ProofDiagram } from './completeness-diagrams-14.js';
import { renderCompleteness15ProofDiagram } from './completeness-diagrams-15.js';
import { formatSvgPrimes } from './format-math.js';

export function renderProofDiagram(lessonId, lang) {
  const diagram = renderProofDiagramRaw(lessonId, lang);
  if (!diagram || typeof diagram.svg !== 'string') return diagram;
  return {
    ...diagram,
    svg: formatSvgPrimes(diagram.svg),
  };
}

function renderProofDiagramRaw(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'matrix-rank') {
    const title = isBg
      ? 'Схема на стъпаловидната форма U и независимостта на редовете'
      : 'Row echelon form U and linear independence of nonzero rows';
    const caption = isBg
      ? String.raw`Водещите елементи $p_1$, $p_2$, $p_3$ стоят в строго нарастващи стълбове $j_1 < j_2 < j_3$, а под стъпалото стоят само нули.`
      : String.raw`Leading pivots $p_1$, $p_2$, $p_3$ lie in strictly increasing columns $j_1 < j_2 < j_3$, with only zeros below the staircase.`;

    const lblCol = (k) => (isBg ? `стълб j${k}` : `col j${k}`);
    const lblZeroRow = isBg ? 'нулев ред' : 'zero row';
    const lblCascade = isBg ? 'Последователно нулиране:' : 'Cascading elimination:';
    const lblResult = isBg ? 'Следователно редовете са независими' : 'Therefore the rows are independent';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 248" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="248" rx="10" fill="#ffffff" />

        <!-- Column headers -->
        <text x="116" y="28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#c45624">j₁</text>
        <text x="200" y="28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#c45624">j₂</text>
        <text x="284" y="28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#c45624">j₃</text>
        <text x="158" y="28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#8b90a0">&lt;</text>
        <text x="242" y="28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#8b90a0">&lt;</text>

        <!-- Row labels -->
        <text x="46" y="72" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171821">u₁</text>
        <text x="46" y="116" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171821">u₂</text>
        <text x="46" y="160" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171821">u₃</text>
        <text x="46" y="204" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" fill="#8b90a0">0</text>

        <!-- Matrix frame brackets -->
        <path d="M 74 42 L 62 42 L 62 224 L 74 224" fill="none" stroke="#1c1e2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 390 42 L 402 42 L 402 224 L 390 224" fill="none" stroke="#1c1e2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Softly shaded zero region below staircase -->
        <path d="M 74 90 L 160 90 L 160 134 L 244 134 L 244 178 L 388 178 L 388 218 L 74 218 Z" fill="#f5f6f8" />

        <!-- Staircase step line -->
        <path d="M 74 90 L 160 90 L 160 134 L 244 134 L 244 178 L 388 178" fill="none" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 4" />

        <!-- Row 1 cells -->
        <rect x="82" y="48" width="68" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="116" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">p₁ ≠ 0</text>
        <text x="200" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#626778">∗</text>
        <text x="284" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#626778">∗</text>
        <text x="352" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#626778">∗</text>

        <!-- Row 2 cells -->
        <text x="116" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#8b90a0">0</text>
        <rect x="166" y="92" width="68" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="200" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">p₂ ≠ 0</text>
        <text x="284" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#626778">∗</text>
        <text x="352" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#626778">∗</text>

        <!-- Row 3 cells -->
        <text x="116" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#8b90a0">0</text>
        <text x="200" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#8b90a0">0</text>
        <rect x="250" y="136" width="68" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="284" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">p₃ ≠ 0</text>
        <text x="352" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#626778">∗</text>

        <!-- Row 4 zero row -->
        <text x="116" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#9da2b3">0</text>
        <text x="200" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#9da2b3">0</text>
        <text x="284" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#9da2b3">0</text>
        <text x="352" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#9da2b3">0</text>
        <text x="232" y="238" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#626778">U (${lblZeroRow})</text>

        <!-- Right side elimination panel -->
        <rect x="434" y="40" width="282" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
        <text x="454" y="66" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblCascade}</text>

        <rect x="452" y="80" width="246" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="464" y="100" font-family="Manrope, sans-serif" font-size="12" fill="#626778">${lblCol(1)}:</text>
        <text x="530" y="100" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">α₁·p₁ = 0  ⇒  α₁ = 0</text>

        <rect x="452" y="120" width="246" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="464" y="140" font-family="Manrope, sans-serif" font-size="12" fill="#626778">${lblCol(2)}:</text>
        <text x="530" y="140" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">α₂·p₂ = 0  ⇒  α₂ = 0</text>

        <rect x="452" y="160" width="246" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="464" y="180" font-family="Manrope, sans-serif" font-size="12" fill="#626778">${lblCol(3)}:</text>
        <text x="530" y="180" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">α₃·p₃ = 0  ⇒  α₃ = 0</text>

        <text x="575" y="212" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#c45624">${lblResult}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'counting') {
    const title = isBg
      ? 'Свързване на две съответствия едно към едно: h = g ∘ f'
      : 'Combining two one-to-one matchings: h = g ∘ f';
    const caption = isBg
      ? String.raw`Всяка стрелка $f$ от $A$ към $B$ продължава с точно една стрелка $g$ към $C$ и образува пряка връзка $h(a) = g(f(a))$.`
      : String.raw`Every arrow $f$ from $A$ to $B$ continues with one exact arrow $g$ to $C$, forming the direct match $h(a) = g(f(a))$.`;

    const setALabel = isBg ? 'Множество A' : 'Set A';
    const setBLabel = isBg ? 'Множество B' : 'Set B';
    const setCLabel = isBg ? 'Множество C' : 'Set C';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1c1e2a" />
          </marker>
          <marker id="mm-arr-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Top composition arc h = g o f -->
        <path d="M 135 52 C 250 10, 490 10, 605 52" fill="none" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#mm-arr-copper)" />
        <rect x="292" y="10" width="156" height="26" rx="13" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="370" y="27" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">h(a) = g(f(a))</text>

        <!-- Set A -->
        <rect x="78" y="58" width="114" height="148" rx="22" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="135" y="80" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${setALabel}</text>
        <circle cx="135" cy="108" r="13" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.4" />
        <text x="135" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">a₁</text>
        <circle cx="135" cy="144" r="13" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.4" />
        <text x="135" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">a₂</text>
        <circle cx="135" cy="180" r="13" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.4" />
        <text x="135" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">a₃</text>

        <!-- Set B -->
        <rect x="313" y="58" width="114" height="148" rx="22" fill="#f7f8fa" stroke="#c5cad6" stroke-width="1.5" />
        <text x="370" y="80" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${setBLabel}</text>
        <circle cx="370" cy="108" r="13" fill="#ffffff" stroke="#626778" stroke-width="1.4" />
        <text x="370" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">b₁</text>
        <circle cx="370" cy="144" r="13" fill="#ffffff" stroke="#626778" stroke-width="1.4" />
        <text x="370" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">b₂</text>
        <circle cx="370" cy="180" r="13" fill="#ffffff" stroke="#626778" stroke-width="1.4" />
        <text x="370" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">b₃</text>

        <!-- Set C -->
        <rect x="548" y="58" width="114" height="148" rx="22" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="605" y="80" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${setCLabel}</text>
        <circle cx="605" cy="108" r="13" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="605" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">c₁</text>
        <circle cx="605" cy="144" r="13" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="605" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">c₂</text>
        <circle cx="605" cy="180" r="13" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="605" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">c₃</text>

        <!-- Arrows f: A -> B -->
        <text x="252" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">f</text>
        <line x1="154" y1="108" x2="350" y2="108" stroke="#1c1e2a" stroke-width="1.7" marker-end="url(#mm-arr-dark)" />
        <line x1="154" y1="144" x2="350" y2="144" stroke="#1c1e2a" stroke-width="1.7" marker-end="url(#mm-arr-dark)" />
        <line x1="154" y1="180" x2="350" y2="180" stroke="#1c1e2a" stroke-width="1.7" marker-end="url(#mm-arr-dark)" />

        <!-- Arrows g: B -> C -->
        <text x="488" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">g</text>
        <line x1="389" y1="108" x2="585" y2="108" stroke="#1c1e2a" stroke-width="1.7" marker-end="url(#mm-arr-dark)" />
        <line x1="389" y1="144" x2="585" y2="144" stroke="#1c1e2a" stroke-width="1.7" marker-end="url(#mm-arr-dark)" />
        <line x1="389" y1="180" x2="585" y2="180" stroke="#1c1e2a" stroke-width="1.7" marker-end="url(#mm-arr-dark)" />
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'zero-and-place-value') {
    const title = isBg
      ? 'Последователно делене с остатък на 10 и позиционно разлагане'
      : 'Successive division by 10 and base-10 positional expansion';
    const caption = isBg
      ? String.raw`Всяко делене на $10$ отделя по една цифра отдясно наляво, а нулата бележи празна позиция с тегло $10^1$.`
      : String.raw`Each division by $10$ separates one digit from right to left, while zero marks an empty place with weight $10^1$.`;

    const lblStep1 = isBg ? 'Делене на 10' : 'Divide by 10';
    const lblH = isBg ? 'Стотици' : 'Hundreds';
    const lblT = isBg ? 'Десетици' : 'Tens';
    const lblO = isBg ? 'Единици' : 'Ones';
    const lblRem = isBg ? 'остатък' : 'remainder';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 218" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-pv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#626778" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="218" rx="10" fill="#ffffff" />

        <!-- Top flow: n -> q1 + c -> a + b -->
        <rect x="36" y="24" width="124" height="52" rx="10" fill="#1c1e2a" />
        <text x="98" y="47" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">n = 205</text>
        <text x="98" y="65" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#b4b9c8">a·10² + b·10 + c</text>

        <line x1="168" y1="50" x2="232" y2="50" stroke="#626778" stroke-width="1.6" marker-end="url(#mm-pv-arr)" />
        <text x="200" y="41" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="#626778">${lblStep1}</text>

        <rect x="240" y="24" width="212" height="52" rx="10" fill="#f7f8fa" stroke="#c5cad6" stroke-width="1.4" />
        <text x="346" y="47" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">205 = 10 · 20 + 5</text>
        <text x="346" y="65" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#626778">q₁ = 20,  c = 5 (${lblRem})</text>

        <line x1="460" y1="50" x2="524" y2="50" stroke="#626778" stroke-width="1.6" marker-end="url(#mm-pv-arr)" />
        <text x="492" y="41" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="#626778">${lblStep1}</text>

        <rect x="532" y="24" width="172" height="52" rx="10" fill="#f7f8fa" stroke="#c5cad6" stroke-width="1.4" />
        <text x="618" y="47" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">20 = 10 · 2 + 0</text>
        <text x="618" y="65" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#c45624">a = 2,  b = 0</text>

        <!-- Bottom positional cards -->
        <rect x="64" y="106" width="184" height="88" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.4" />
        <text x="156" y="128" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${lblH} (10² = 100)</text>
        <text x="156" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#1c1e2a">a = 2</text>
        <text x="156" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">2 · 10² = 200</text>

        <text x="264" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#8b90a0">+</text>

        <rect x="278" y="106" width="184" height="88" rx="12" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="370" y="128" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${lblT} (10¹ = 10)</text>
        <text x="370" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#c45624">b = 0</text>
        <text x="370" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#c45624">0 · 10¹ = 0</text>

        <text x="478" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#8b90a0">+</text>

        <rect x="492" y="106" width="184" height="88" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.4" />
        <text x="584" y="128" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${lblO} (10⁰ = 1)</text>
        <text x="584" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#1c1e2a">c = 5</text>
        <text x="584" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">5 · 10⁰ = 5</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'peano-axioms') {
    const title = isBg
      ? 'Веригата на математическата индукция от 0 нататък'
      : 'Chain of mathematical induction starting from 0';
    const caption = isBg
      ? String.raw`Щом $0 \in M$ и всяко $n \in M$ води до $S(n) \in M$, веригата покрива всички естествени числа $\mathbb{N}$.`
      : String.raw`Once $0 \in M$ and every $n \in M$ leads to $S(n) \in M$, the chain covers all natural numbers $\mathbb{N}$.`;

    const lblBase = isBg ? 'База: 0 ∈ M' : 'Base: 0 ∈ M';
    const lblStep = isBg ? 'Преход: n ∈ M ⇒ S(n) ∈ M' : 'Step: n ∈ M ⇒ S(n) ∈ M';
    const lblNoLoop = isBg ? 'Аксиома 3: никой не сочи към 0' : 'Axiom 3: nothing points to 0';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 194" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-p-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="194" rx="10" fill="#ffffff" />

        <!-- Badges -->
        <rect x="44" y="20" width="114" height="26" rx="8" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="101" y="37" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${lblBase}</text>

        <rect x="416" y="20" width="234" height="26" rx="8" fill="#f7f8fa" stroke="#c5cad6" />
        <text x="533" y="37" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">${lblStep}</text>

        <!-- Nodes 0, 1, 2, ..., n, S(n) -->
        <circle cx="88" cy="106" r="26" fill="#1c1e2a" />
        <text x="88" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#ffffff">0</text>

        <path d="M 116 96 C 136 74, 168 74, 188 94" fill="none" stroke="#e06d38" stroke-width="2" marker-end="url(#mm-p-arr)" />
        <text x="152" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">S</text>

        <circle cx="216" cy="106" r="26" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="216" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#171821">1</text>
        <text x="216" y="119" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">S(0)</text>

        <path d="M 244 96 C 264 74, 296 74, 316 94" fill="none" stroke="#e06d38" stroke-width="2" marker-end="url(#mm-p-arr)" />
        <text x="280" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">S</text>

        <circle cx="344" cy="106" r="26" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="344" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#171821">2</text>
        <text x="344" y="119" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">S(1)</text>

        <text x="412" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#8b90a0">…</text>

        <circle cx="480" cy="106" r="26" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="480" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#171821">n</text>

        <path d="M 508 96 C 534 72, 576 72, 600 94" fill="none" stroke="#e06d38" stroke-width="2.2" marker-end="url(#mm-p-arr)" />
        <text x="554" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">S(n)</text>

        <circle cx="634" cy="106" r="28" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="634" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">S(n)</text>

        <!-- Bottom annotation -->
        <text x="44" y="162" text-anchor="start" font-family="Manrope, sans-serif" font-size="11.5" fill="#626778">${lblNoLoop}</text>
        <text x="556" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">M = N</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'divisibility') {
    const title = isBg
      ? 'Геометрично представяне на сбора a + b = d · (k + m)'
      : 'Geometric tiling of the sum a + b = d · (k + m)';
    const caption = isBg
      ? String.raw`Отсечката $a$ се покрива точно от $k$ равни дяла с дължина $d$, а $b$ от $m$ дяла. Заедно те образуват точно $k + m$ равни дяла без остатък.`
      : String.raw`Segment $a$ is made of $k$ equal parts of length $d$, and $b$ of $m$ parts. Joined end to end, they form exactly $k + m$ equal parts with no remainder.`;

    const lblSum = isBg ? 'a + b = d · (k + m)   (без остатък)' : 'a + b = d · (k + m)   (no remainder)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 198" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="198" rx="10" fill="#ffffff" />

        <!-- Bracket for a = d*k (3 blocks) -->
        <text x="206" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">a = d · k</text>
        <path d="M 62 52 L 62 44 L 350 44 L 350 52" fill="none" stroke="#1c1e2a" stroke-width="1.5" />

        <!-- Bracket for b = d*m (2 blocks) -->
        <text x="466" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">b = d · m</text>
        <path d="M 366 52 L 366 44 L 566 44 L 566 52" fill="none" stroke="#e06d38" stroke-width="1.5" />

        <!-- Blocks for a (k = 3 blocks) -->
        <rect x="62" y="60" width="90" height="46" rx="8" fill="#1c1e2a" />
        <text x="107" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">d</text>

        <rect x="160" y="60" width="90" height="46" rx="8" fill="#1c1e2a" />
        <text x="205" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">d</text>

        <rect x="258" y="60" width="90" height="46" rx="8" fill="#1c1e2a" />
        <text x="303" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">d</text>

        <!-- Plus divider -->
        <text x="357" y="89" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#626778">+</text>

        <!-- Blocks for b (m = 2 blocks) -->
        <rect x="366" y="60" width="96" height="46" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="414" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">d</text>

        <rect x="470" y="60" width="96" height="46" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="518" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">d</text>

        <!-- Right-side summary badge -->
        <rect x="590" y="60" width="112" height="46" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="646" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">d | (a + b)</text>

        <!-- Combined bottom brace -->
        <path d="M 62 122 L 62 134 L 566 134 L 566 122" fill="none" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="314" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">${lblSum}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'addition-and-multiplication') {
    const title = isBg
      ? 'Разделяне на правоъгълник a · (b + c) = a · b + a · c'
      : 'Rectangle splitting for a · (b + c) = a · b + a · c';
    const caption = isBg
      ? String.raw`Правоъгълникът с височина $a$ и ширина $b + c$ се разделя без припокриване на две части с размери $a \times b$ и $a \times c$.`
      : String.raw`The rectangle of height $a$ and width $b + c$ splits cleanly into two non-overlapping parts of sizes $a \times b$ and $a \times c$.`;

    const lblRows = isBg ? 'a реда' : 'a rows';
    const lblTotal = isBg ? 'Общо: a · (b + c) = a · b + a · c' : 'Total: a · (b + c) = a · b + a · c';

    const leftTiles = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        leftTiles.push(
          `<rect x="${124 + c * 46}" y="${60 + r * 38}" width="38" height="30" rx="6" fill="#1c1e2a" />`
        );
      }
    }
    const rightTiles = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        rightTiles.push(
          `<rect x="${332 + c * 46}" y="${60 + r * 38}" width="38" height="30" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />`
        );
      }
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Height bracket a -->
        <path d="M 110 60 L 100 60 L 100 166 L 110 166" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="88" y="118" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">${lblRows}</text>

        <!-- Width brackets b and c -->
        <text x="212" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">b</text>
        <path d="M 124 50 L 124 42 L 300 42 L 300 50" fill="none" stroke="#1c1e2a" stroke-width="1.5" />

        <text x="374" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">c</text>
        <path d="M 332 50 L 332 42 L 416 42 L 416 50" fill="none" stroke="#e06d38" stroke-width="1.5" />

        <!-- Left a x b tiles -->
        ${leftTiles.join('')}

        <!-- Dashed cut line -->
        <line x1="316" y1="54" x2="316" y2="174" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 4" />

        <!-- Right a x c tiles -->
        ${rightTiles.join('')}

        <!-- Bottom brace -->
        <path d="M 124 180 L 124 190 L 416 190 L 416 180" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="270" y="212" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171821">${lblTotal}</text>

        <!-- Right summary card -->
        <rect x="454" y="54" width="248" height="122" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
        <rect x="472" y="72" width="16" height="16" rx="4" fill="#1c1e2a" />
        <text x="498" y="85" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171821">a · b = 3 · 4 = 12</text>

        <rect x="472" y="104" width="16" height="16" rx="4" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="498" y="117" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#c45624">a · c = 3 · 2 = 6</text>

        <line x1="472" y1="136" x2="684" y2="136" stroke="#d5dae4" stroke-width="1.2" />
        <text x="472" y="159" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171821">3 · (4 + 2) = 12 + 6 = 18</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'fractions') {
    const title = isBg
      ? 'Еднаква част от цялото и общ знаменател'
      : 'Equal portions of the whole and common denominators';
    const caption = isBg
      ? String.raw`Разделянето на всеки дял на $k$ равни поддяла променя записа от $\frac{a}{b}$ на $\frac{a \cdot k}{b \cdot k}$, без да променя оцветената част. Общият знаменател $b \cdot d$ свежда равенството до $a \cdot d = b \cdot c$.`
      : String.raw`Splitting each piece into $k$ equal sub-pieces rewrites $\frac{a}{b}$ as $\frac{a \cdot k}{b \cdot k}$ without changing the shaded length. Using the common denominator $b \cdot d$ reduces equality to $a \cdot d = b \cdot c$.`;

    const lblSplit = isBg ? 'Всеки дял × 2' : 'Each piece × 2';
    const lblSame = isBg ? 'Равна дължина' : 'Identical length';
    const lblCross = isBg ? 'На кръст:' : 'Cross check:';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 220" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="220" rx="10" fill="#ffffff" />

        <!-- Top bar: 2/3 -->
        <text x="58" y="64" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#1c1e2a">2/3</text>
        <rect x="76" y="36" width="124" height="44" rx="7" fill="#1c1e2a" />
        <rect x="204" y="36" width="124" height="44" rx="7" fill="#1c1e2a" />
        <rect x="332" y="36" width="124" height="44" rx="7" fill="#f5f6f8" stroke="#c5cad6" stroke-width="1.4" />
        <text x="138" y="63" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#ffffff">1/3</text>
        <text x="266" y="63" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#ffffff">1/3</text>
        <text x="394" y="63" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#8b90a0">1/3</text>

        <!-- Dashed cut guides -->
        <line x1="138" y1="84" x2="138" y2="122" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="266" y1="84" x2="266" y2="122" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="394" y1="84" x2="394" y2="122" stroke="#c5cad6" stroke-width="1.4" stroke-dasharray="4 3" />
        <rect x="210" y="94" width="112" height="22" rx="6" fill="#ffffff" stroke="#f3c4ab" stroke-width="1.2" />
        <text x="266" y="109" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblSplit}</text>

        <!-- Bottom bar: 4/6 -->
        <text x="58" y="156" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#c45624">4/6</text>
        <rect x="76" y="128" width="60" height="44" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="1.7" />
        <rect x="140" y="128" width="60" height="44" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="1.7" />
        <rect x="204" y="128" width="60" height="44" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="1.7" />
        <rect x="268" y="128" width="60" height="44" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="1.7" />
        <rect x="332" y="128" width="60" height="44" rx="6" fill="#f5f6f8" stroke="#c5cad6" stroke-width="1.4" />
        <rect x="396" y="128" width="60" height="44" rx="6" fill="#f5f6f8" stroke="#c5cad6" stroke-width="1.4" />

        <text x="106" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#c45624">1/6</text>
        <text x="170" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#c45624">1/6</text>
        <text x="234" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#c45624">1/6</text>
        <text x="298" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#c45624">1/6</text>

        <!-- Vertical alignment brace showing equal shaded length -->
        <path d="M 76 184 L 76 194 L 328 194 L 328 184" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="202" y="211" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblSame}: 2/3 = 4/6</text>

        <!-- Right summary card -->
        <rect x="488" y="36" width="220" height="148" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
        <text x="508" y="64" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblCross}</text>
        <rect x="506" y="78" width="184" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="598" y="101" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a/b = c/d</text>
        <text x="598" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">⇕</text>
        <rect x="506" y="140" width="184" height="34" rx="8" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="598" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">a · d = b · c</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'lines-and-angles') {
    const title = isBg
      ? 'Доказателство чрез успоредна права p ∥ AB през върха C'
      : 'Proof via the parallel line p ∥ AB through vertex C';
    const caption = isBg
      ? String.raw`Правата $p \parallel AB$ пренася ъглите $\alpha$ и $\beta$ като кръстни ъгли $\alpha'$ и $\beta'$ при върха $C$, където заедно с $\gamma$ образуват изправения ъгъл $180^\circ$.`
      : String.raw`The line $p \parallel AB$ carries $\alpha$ and $\beta$ as alternate interior angles $\alpha'$ and $\beta'$ at vertex $C$, where together with $\gamma$ they form the straight angle $180^\circ$.`;

    const lblPar = isBg
      ? 'p <tspan class="mm-sym-par">∥</tspan> AB  (успоредна)'
      : 'p <tspan class="mm-sym-par">∥</tspan> AB  (parallel)';
    const lblAlt = isBg ? 'Кръстни ъгли:' : 'Alternate angles:';
    const lblStraight = isBg ? 'Изправен ъгъл при C:' : 'Straight angle at C:';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />

        <!-- Parallel line p through C(224, 58) -->
        <line x1="60" y1="58" x2="412" y2="58" stroke="#e06d38" stroke-width="2" stroke-dasharray="6 4" />
        <text x="64" y="44" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#c45624">${lblPar}</text>

        <!-- Triangle ABC: A(104, 198) bottom-left, B(384, 198) bottom-right, C(224, 58) top -->
        <polygon points="104,198 384,198 224,58" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />

        <!-- Angle arcs at C along line p -->
        <!-- alpha' (left of CA) -->
        <path d="M 184 58 A 40 40 0 0 0 198 88" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <text x="171" y="80" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#1c1e2a">α′</text>

        <!-- gamma (inside triangle at C) -->
        <path d="M 200 86 A 36 36 0 0 0 250 82" fill="none" stroke="#626778" stroke-width="2.2" />
        <text x="224" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#171821">γ</text>

        <!-- beta' (right of CB) -->
        <path d="M 254 84 A 40 40 0 0 0 264 58" fill="none" stroke="#e06d38" stroke-width="2.4" />
        <text x="274" y="80" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#c45624">β′</text>

        <!-- Angle alpha at A -->
        <path d="M 142 198 A 38 38 0 0 0 129 169" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <text x="148" y="186" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#1c1e2a">α</text>

        <!-- Angle beta at B -->
        <path d="M 353 171 A 40 40 0 0 0 344 198" fill="none" stroke="#e06d38" stroke-width="2.4" />
        <text x="331" y="186" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#c45624">β</text>

        <!-- Vertex labels: A left, B right, C top -->
        <circle cx="224" cy="58" r="4" fill="#1c1e2a" />
        <text x="224" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" fill="#171821">C</text>
        <circle cx="104" cy="198" r="4" fill="#1c1e2a" />
        <text x="90" y="212" text-anchor="end" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" fill="#171821">A</text>
        <circle cx="384" cy="198" r="4" fill="#1c1e2a" />
        <text x="398" y="212" text-anchor="start" font-family="Manrope, sans-serif" font-size="13.5" font-weight="800" fill="#171821">B</text>

        <!-- Right summary card -->
        <rect x="444" y="34" width="266" height="172" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
        <text x="464" y="62" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblAlt}</text>
        <rect x="464" y="74" width="106" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="517" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#1c1e2a">α′ = α</text>
        <rect x="582" y="74" width="108" height="32" rx="7" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="636" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#c45624">β′ = β</text>

        <text x="464" y="134" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblStraight}</text>
        <rect x="464" y="146" width="226" height="42" rx="8" fill="#1c1e2a" />
        <text x="577" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="600" fill="#ffffff">α + β + γ = 180°</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'pythagorean-theorem') {
    const title = isBg
      ? 'Доказателство на Питагоровата теорема чрез преподреждане в квадрат (a + b)²'
      : 'Dissection proof of the Pythagorean theorem inside a square of side (a + b)';
    const caption = isBg
      ? String.raw`И двата големи квадрата имат страна $a + b$ и съдържат по $4$ еднакви правоъгълни триъгълника. Когато ги премахнем, остава точно $c^2 = a^2 + b^2$.`
      : String.raw`Both large squares have side $a + b$ and hold the same $4$ right triangles. Removing those four triangles leaves $c^2 = a^2 + b^2$.`;

    const lblLeft = isBg ? '4 триъгълника + c²' : '4 triangles + c²';
    const lblRight = isBg ? '4 триъгълника + a² + b²' : '4 triangles + a² + b²';

    // Square size = 160 (a = 64, b = 96)
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 246" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="246" rx="10" fill="#ffffff" />

        <!-- LEFT SQUARE: origin (88, 38), size 160, a=64, b=96 -->
        <rect x="88" y="38" width="160" height="160" fill="#f0f2f6" stroke="#1c1e2a" stroke-width="2" />
        <!-- 4 corner triangles leaving tilted c^2 -->
        <!-- Inner tilted square vertices: (88+64, 38)=(152,38), (248, 38+64)=(248,102), (248-64, 198)=(184,198), (88, 198-64)=(88,134) -->
        <polygon points="152,38 248,102 184,198 88,134" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" stroke-linejoin="round" />
        <text x="168" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#c45624">c²</text>
        <!-- Edge labels left square -->
        <text x="120" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a</text>
        <text x="200" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">b</text>
        <text x="76" y="88" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">b</text>
        <text x="76" y="170" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a</text>
        <text x="168" y="224" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblLeft}</text>

        <!-- Equals sign -->
        <text x="312" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#1c1e2a">=</text>

        <!-- RIGHT SQUARE: origin (376, 38), size 160, a=64, b=96 -->
        <rect x="376" y="38" width="160" height="160" fill="#f0f2f6" stroke="#1c1e2a" stroke-width="2" />
        <!-- Top-left a^2 (64x64) -->
        <rect x="376" y="38" width="64" height="64" fill="#1c1e2a" />
        <text x="408" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">a²</text>
        <!-- Bottom-right b^2 (96x96) -->
        <rect x="440" y="102" width="96" height="96" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
        <text x="488" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="17" font-weight="700" fill="#c45624">b²</text>
        <!-- Diagonals splitting the two a x b rectangles into 4 identical triangles -->
        <line x1="440" y1="38" x2="536" y2="102" stroke="#9aa0b0" stroke-width="1.5" stroke-dasharray="4 3" />
        <line x1="376" y1="102" x2="440" y2="198" stroke="#9aa0b0" stroke-width="1.5" stroke-dasharray="4 3" />
        <!-- Edge labels right square -->
        <text x="408" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a</text>
        <text x="488" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">b</text>
        <text x="456" y="224" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblRight}</text>

        <!-- Final conclusion badge -->
        <rect x="572" y="76" width="138" height="84" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
        <text x="641" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">− 2ab</text>
        <text x="641" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">a² + b² = c²</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'primes-and-factorization') {
    const title = isBg
      ? 'Конструкцията на Евклид N = p₁ · p₂ · … · pₖ + 1'
      : 'Euclid’s construction N = p₁ · p₂ · … · pₖ + 1';
    const caption = isBg
      ? String.raw`При деление на кое да е просто число $p_i$ от списъка, числото $N$ винаги оставя остатък $1$. Затова простият делител $q$ на $N$ е ново просто число извън списъка.`
      : String.raw`Dividing $N$ by any prime $p_i$ in the list always leaves remainder $1$. Therefore any prime divisor $q$ of $N$ must be a brand-new prime outside the list.`;

    const lblProduct = isBg ? 'Дели се на всяко p₁, p₂, …, pₖ' : 'Divisible by every p₁, p₂, …, pₖ';
    const lblRem = isBg ? 'остатък 1' : 'rem 1';
    const lblConclusion = isBg ? 'q | N  ⇒  q ∉ {p₁, …, pₖ}' : 'q | N  ⇒  q ∉ {p₁, …, pₖ}';
    const lblNew = isBg ? 'Нов прост делител извън списъка' : 'New prime divisor outside the list';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 208" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-prime-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="208" rx="10" fill="#ffffff" />

        <!-- Top brace for N -->
        <text x="252" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#171821">N = p₁ · p₂ · … · pₖ + 1</text>
        <path d="M 42 52 L 42 44 L 462 44 L 462 52" fill="none" stroke="#1c1e2a" stroke-width="1.6" />

        <!-- Main product block -->
        <rect x="42" y="60" width="326" height="58" rx="10" fill="#1c1e2a" />
        <text x="205" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#ffffff">p₁ · p₂ · … · pₖ</text>
        <text x="205" y="106" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#b7bccb">${lblProduct}</text>

        <!-- Plus sign -->
        <text x="384" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="17" font-weight="700" fill="#626778">+</text>

        <!-- +1 remainder block -->
        <rect x="400" y="60" width="62" height="58" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="431" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#c45624">1</text>
        <text x="431" y="106" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${lblRem}</text>

        <!-- Arrow to conclusion -->
        <line x1="472" y1="89" x2="510" y2="89" stroke="#e06d38" stroke-width="2" marker-end="url(#mm-prime-arr)" />

        <!-- Conclusion box -->
        <rect x="520" y="52" width="190" height="74" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
        <text x="615" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">pᵢ ∤ N</text>
        <text x="615" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#171821">${lblConclusion}</text>

        <!-- Bottom note -->
        <rect x="136" y="144" width="468" height="38" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="370" y="168" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#c45624">${lblNew}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'negative-numbers') {
    const title = isBg
      ? 'Симетрия спрямо нулата и доказателство на (−a)·(−b) = a·b'
      : 'Symmetry across zero and proof of (−a)·(−b) = a·b';
    const caption = isBg
      ? String.raw`Числовата ос отразява противоположните числа около $0$, а разпределителният закон върху $(-a)(b + (-b)) = 0$ доказва $(-a) \cdot (-b) = a \cdot b$.`
      : String.raw`The number line reflects opposites across $0$, while expanding $(-a)(b + (-b)) = 0$ proves $(-a) \cdot (-b) = a \cdot b$.`;

    const lblMirror = isBg ? 'Двойно отражение през 0' : 'Double reflection across 0';
    const lblStep1 = isBg ? '1) a·b + (−a)·b = 0' : '1) a·b + (−a)·b = 0';
    const lblStep2 = isBg ? '2) (−a)·(b + (−b)) = 0' : '2) (−a)·(b + (−b)) = 0';
    const lblStep3 = isBg ? '3) (−a)·b + (−a)·(−b) = 0' : '3) (−a)·b + (−a)·(−b) = 0';
    const lblRes = isBg ? 'Следователно (−a)·(−b) = a·b' : 'Therefore (−a)·(−b) = a·b';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-neg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left panel: symmetric number line -->
        <text x="206" y="34" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblMirror}</text>

        <!-- Reflection arcs -->
        <path d="M 314 110 C 280 54, 132 54, 98 110" fill="none" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#mm-neg-arr)" />
        <text x="206" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">× (−1)</text>

        <path d="M 98 148 C 132 198, 280 198, 314 148" fill="none" stroke="#1c1e2a" stroke-width="2" marker-end="url(#mm-neg-arr)" />
        <text x="206" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">× (−1)  ⇒  +a·b</text>

        <!-- Axis line -->
        <line x1="42" y1="128" x2="370" y2="128" stroke="#1c1e2a" stroke-width="2" />
        <line x1="206" y1="118" x2="206" y2="138" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="206" cy="128" r="5" fill="#1c1e2a" />
        <text x="206" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#171821">0</text>

        <!-- Point -a -->
        <circle cx="98" cy="128" r="14" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="98" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">−a</text>

        <!-- Point +a -->
        <circle cx="314" cy="128" r="14" fill="#1c1e2a" />
        <text x="314" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">+a</text>

        <!-- Right panel: algebraic proof box -->
        <rect x="404" y="28" width="308" height="174" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />

        <rect x="422" y="44" width="272" height="30" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="558" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">${lblStep1}</text>

        <rect x="422" y="82" width="272" height="30" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="558" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">${lblStep2}</text>

        <rect x="422" y="120" width="272" height="30" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="558" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">${lblStep3}</text>

        <rect x="422" y="158" width="272" height="32" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="558" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">${lblRes}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'decimals-and-percentages') {
    const title = isBg
      ? 'Цикълът на остатъците при 1/7 = 0.(142857)'
      : 'Remainder cycle in the division 1/7 = 0.(142857)';
    const caption = isBg
      ? String.raw`При деление на $7$ има само $6$ ненулеви остатъка ($1, 2, 3, 4, 5, 6$). Щом остатъкът $1$ се повтори, цифрите $142857$ започват да се повтарят безкрайно.`
      : String.raw`Dividing by $7$ allows only $6$ nonzero remainders ($1, 2, 3, 4, 5, 6$). Once remainder $1$ reappears, the digits $142857$ lock into an endless loop.`;

    const lblHeader = isBg ? '1 / 7 = 0.142857142857…   (остатъци от 1 до 6)' : '1 / 7 = 0.142857142857…   (remainders from 1 to 6)';
    const lblLoop = isBg ? 'Остатъкът 1 се повтаря ⇒ цикълът се затваря' : 'Remainder 1 repeats ⇒ the cycle closes';
    const lblRem = isBg ? 'ост.' : 'rem';

    const steps = [
      { rem: 1, digit: 1, x: 76 },
      { rem: 3, digit: 4, x: 186 },
      { rem: 2, digit: 2, x: 296 },
      { rem: 6, digit: 8, x: 406 },
      { rem: 4, digit: 5, x: 516 },
      { rem: 5, digit: 7, x: 626 },
    ];

    const boxes = steps
      .map((s, idx) => {
        const isFirst = idx === 0;
        const fill = isFirst ? '#1c1e2a' : '#fef3ec';
        const stroke = isFirst ? '#1c1e2a' : '#e06d38';
        const numCol = isFirst ? '#ffffff' : '#c45624';
        const subCol = isFirst ? '#cfd3df' : '#626778';
        const arrow =
          idx < steps.length - 1
            ? `<line x1="${s.x + 38}" y1="92" x2="${s.x + 68}" y2="92" stroke="#626778" stroke-width="1.6" marker-end="url(#mm-dec-arr)" />`
            : '';
        return `
          <rect x="${s.x - 36}" y="58" width="72" height="68" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />
          <text x="${s.x}" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="${numCol}">${s.digit}</text>
          <text x="${s.x}" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="${subCol}">${lblRem} ${s.rem}</text>
          ${arrow}
        `;
      })
      .join('');

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 210" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-dec-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#626778" />
          </marker>
          <marker id="mm-dec-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="210" rx="10" fill="#ffffff" />

        <text x="370" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">${lblHeader}</text>

        ${boxes}

        <!-- Return loop from last box back to first -->
        <path d="M 626 128 L 626 160 L 76 160 L 76 132" fill="none" stroke="#e06d38" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#mm-dec-loop)" />
        <rect x="206" y="146" width="328" height="28" rx="8" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="370" y="165" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${lblLoop}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'irrational-numbers') {
    const title = isBg
      ? 'Единичен квадрат с диагонал √2 и доказателство чрез противоречие'
      : 'Unit square with diagonal √2 and parity contradiction proof';
    const caption = isBg
      ? String.raw`Диагоналът на квадрат със страна $1$ има дължина $\sqrt{2}$. Ако $\sqrt{2} = \frac{p}{q}$ в несъкратим вид, равенството $p^2 = 2q^2$ принуждава и $p$, и $q$ да са четни, което е невъзможно.`
      : String.raw`A unit square has diagonal $\sqrt{2}$. Assuming a reduced fraction $\sqrt{2} = \frac{p}{q}$ yields $p^2 = 2q^2$, forcing both $p$ and $q$ to be even, an impossible contradiction.`;

    const lblAssume = isBg ? 'Допускаме: √2 = p/q,  НОД(p, q) = 1' : 'Assume: √2 = p/q,  gcd(p, q) = 1';
    const lblEvenP = isBg ? 'p² = 2q²  ⇒  2 | p  (p = 2k)' : 'p² = 2q²  ⇒  2 | p  (p = 2k)';
    const lblEvenQ = isBg ? '4k² = 2q² ⇒ q² = 2k² ⇒ 2 | q' : '4k² = 2q² ⇒ q² = 2k² ⇒ 2 | q';
    const lblContra = isBg ? 'Противоречие: 2 дели и p, и q  ⇒  √2 ∉ Q' : 'Contradiction: 2 divides p & q  ⇒  √2 ∉ Q';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Left side: Unit square with diagonal sqrt(2) -->
        <rect x="78" y="42" width="144" height="144" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" />
        <!-- Right angle marker -->
        <path d="M 78 172 L 92 172 L 92 186" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
        <!-- Diagonal -->
        <line x1="78" y1="186" x2="222" y2="42" stroke="#e06d38" stroke-width="2.6" />
        <rect x="118" y="96" width="66" height="28" rx="7" fill="#fef3ec" stroke="#e06d38" stroke-width="1.4" />
        <text x="151" y="115" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">√2</text>

        <!-- Side labels -->
        <text x="150" y="206" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">1</text>
        <text x="64" y="119" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">1</text>
        <text x="150" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">1² + 1² = (√2)²</text>

        <!-- Right side: contradiction cascade -->
        <rect x="278" y="26" width="424" height="178" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />

        <rect x="298" y="42" width="384" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="490" y="63" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">${lblAssume}</text>

        <rect x="298" y="82" width="384" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="490" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">${lblEvenP}</text>

        <rect x="298" y="122" width="384" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="490" y="143" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#171821">${lblEvenQ}</text>

        <rect x="298" y="162" width="384" height="32" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="490" y="183" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">${lblContra}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'powers-and-roots') {
    const title = isBg
      ? 'Обединяване на множители и стълбица на степените'
      : 'Factor grouping and the downward power ladder';
    const caption = isBg
      ? String.raw`Умножението $a^m \cdot a^n$ събира броя на множителите в $a^{m+n}$, а всяко намаляване на показателя с $1$ дели стойността на $a$ и води до $a^0 = 1$ и $a^{-1} = \frac{1}{a}$.`
      : String.raw`Multiplying $a^m \cdot a^n$ combines the factor counts into $a^{m+n}$, while stepping the exponent down by $1$ divides by $a$, forcing $a^0 = 1$ and $a^{-1} = \frac{1}{a}$.`;

    const lblTop = isBg ? 'm множителя + n множителя = m + n множителя' : 'm factors + n factors = m + n factors';
    const lblBot = isBg ? 'Всяка стъпка надясно дели на a:' : 'Every step to the right divides by a:';

    const ladder = [
      { exp: 'a³', val: 'a·a·a', x: 108, kind: 'norm' },
      { exp: 'a²', val: 'a·a', x: 238, kind: 'norm' },
      { exp: 'a¹', val: 'a', x: 368, kind: 'norm' },
      { exp: 'a⁰', val: '1', x: 498, kind: 'zero' },
      { exp: 'a⁻¹', val: '1/a', x: 628, kind: 'neg' },
    ];

    const ladderHtml = ladder
      .map((item, idx) => {
        const fill = item.kind === 'zero' ? '#1c1e2a' : item.kind === 'neg' ? '#fef3ec' : '#f7f8fa';
        const stroke = item.kind === 'zero' ? '#1c1e2a' : item.kind === 'neg' ? '#e06d38' : '#c5cad6';
        const expCol = item.kind === 'zero' ? '#ffffff' : item.kind === 'neg' ? '#c45624' : '#171821';
        const valCol = item.kind === 'zero' ? '#cfd3df' : item.kind === 'neg' ? '#c45624' : '#626778';
        const arrow =
          idx < ladder.length - 1
            ? `
              <line x1="${item.x + 44}" y1="176" x2="${item.x + 84}" y2="176" stroke="#e06d38" stroke-width="1.8" marker-end="url(#mm-pow-arr)" />
              <text x="${item.x + 64}" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">: a</text>
            `
            : '';
        return `
          <rect x="${item.x - 42}" y="148" width="84" height="56" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />
          <text x="${item.x}" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="${expCol}">${item.exp}</text>
          <text x="${item.x}" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="${valCol}">${item.val}</text>
          ${arrow}
        `;
      })
      .join('');

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-pow-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Top row: a^m * a^n = a^(m+n) -->
        <text x="370" y="28" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${lblTop}</text>

        <rect x="66" y="42" width="186" height="44" rx="9" fill="#1c1e2a" />
        <text x="159" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">aᵐ = a · a · … · a</text>

        <text x="272" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#626778">·</text>

        <rect x="292" y="42" width="186" height="44" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="385" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">aⁿ = a · a · … · a</text>

        <text x="502" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#171821">=</text>

        <rect x="526" y="42" width="148" height="44" rx="9" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="600" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#171821">aᵐ⁺ⁿ</text>

        <!-- Divider -->
        <line x1="66" y1="106" x2="674" y2="106" stroke="#e3e6ed" stroke-width="1.2" />

        <!-- Bottom row: downward ladder -->
        <text x="370" y="132" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblBot}</text>
        ${ladderHtml}
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'euclidean-algorithm') {
    const title = isBg
      ? 'Геометрично измерване с квадрати и запазване на общите делители'
      : 'Geometric square tiling and invariance of common divisors';
    const caption = isBg
      ? String.raw`От правоъгълника $252 \times 105$ изрязваме два квадрата $105 \times 105$, от остатъка $105 \times 42$ изрязваме два квадрата $42 \times 42$, а остатъкът $42 \times 21$ се покрива точно от два квадрата $21 \times 21$.`
      : String.raw`From a $252 \times 105$ rectangle we cut two $105 \times 105$ squares, from the $105 \times 42$ strip two $42 \times 42$ squares, and the $42 \times 21$ strip tiles evenly with two $21 \times 21$ squares.`;

    const lblChain = isBg ? 'Верига на Евклид:' : 'Euclidean chain:';
    const lblRes = isBg ? 'Последен ненулев остатък: НОД = 21' : 'Last nonzero remainder: gcd = 21';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Left geometric rectangle 252 x 105 (scaled by 1.333: 336 x 140) at (54, 46) -->
        <rect x="54" y="46" width="336" height="140" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />

        <!-- Two 105x105 squares (140x140 each) -->
        <rect x="54" y="46" width="140" height="140" fill="#f0f2f6" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="124" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">105 × 105</text>

        <rect x="194" y="46" width="140" height="140" fill="#f0f2f6" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="264" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">105 × 105</text>

        <!-- Remaining strip 42 x 105 (56 x 140): two 42x42 squares (56x56) + two 21x21 squares (28x28) -->
        <rect x="334" y="46" width="56" height="56" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="362" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">42²</text>

        <rect x="334" y="102" width="56" height="56" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="362" y="135" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">42²</text>

        <!-- Bottom two 21x21 squares (28x28 each) in obsidian -->
        <rect x="334" y="158" width="28" height="28" fill="#1c1e2a" stroke="#ffffff" stroke-width="1" />
        <text x="348" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">21</text>

        <rect x="362" y="158" width="28" height="28" fill="#1c1e2a" stroke="#ffffff" stroke-width="1" />
        <text x="376" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">21</text>

        <!-- Dimension labels -->
        <text x="222" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">a = 252 = 105·2 + 42</text>
        <text x="42" y="120" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">105</text>

        <!-- Right side step cascade -->
        <rect x="424" y="28" width="288" height="174" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />
        <text x="444" y="52" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblChain}</text>

        <rect x="442" y="62" width="252" height="28" rx="6" fill="#ffffff" stroke="#e3e6ed" />
        <text x="568" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">252 = 105 · 2 + 42</text>

        <rect x="442" y="96" width="252" height="28" rx="6" fill="#ffffff" stroke="#e3e6ed" />
        <text x="568" y="115" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">105 = 42 · 2 + 21</text>

        <rect x="442" y="130" width="252" height="28" rx="6" fill="#ffffff" stroke="#e3e6ed" />
        <text x="568" y="149" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#171821">42 = 21 · 2 + 0</text>

        <rect x="442" y="164" width="252" height="28" rx="7" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="568" y="183" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${lblRes}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'logarithms') {
    const title = isBg
      ? 'Съответствие между умножение на степени и събиране на логаритми'
      : 'Correspondence between multiplying powers and adding logarithms';
    const caption = isBg
      ? String.raw`Горният ред умножава числата $x = a^m$ и $y = a^n$ до $x \cdot y = a^{m+n}$, а долният ред събира техните логаритми $m + n = \log_a(x \cdot y)$.`
      : String.raw`The top row multiplies $x = a^m$ and $y = a^n$ into $x \cdot y = a^{m+n}$, while the bottom row adds their logarithms $m + n = \log_a(x \cdot y)$.`;

    const lblTop = isBg ? 'Свят на числата (умножение)' : 'World of numbers (multiplication)';
    const lblBot = isBg ? 'Свят на показателите (събиране)' : 'World of exponents (addition)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-log-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <text x="370" y="26" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblTop}</text>

        <!-- Top row: x = a^m  *  y = a^n  =  x*y = a^(m+n) -->
        <rect x="64" y="38" width="164" height="48" rx="10" fill="#1c1e2a" />
        <text x="146" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">x = aᵐ</text>

        <text x="256" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#1c1e2a">·</text>

        <rect x="284" y="38" width="164" height="48" rx="10" fill="#1c1e2a" />
        <text x="366" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">y = aⁿ</text>

        <text x="478" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="19" font-weight="700" fill="#1c1e2a">=</text>

        <rect x="506" y="38" width="170" height="48" rx="10" fill="#1c1e2a" />
        <text x="591" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">x · y = aᵐ⁺ⁿ</text>

        <!-- Vertical log_a arrows -->
        <line x1="146" y1="92" x2="146" y2="132" stroke="#e06d38" stroke-width="2" marker-end="url(#mm-log-arr)" />
        <text x="160" y="116" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">logₐ</text>

        <line x1="366" y1="92" x2="366" y2="132" stroke="#e06d38" stroke-width="2" marker-end="url(#mm-log-arr)" />
        <text x="380" y="116" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">logₐ</text>

        <line x1="591" y1="92" x2="591" y2="132" stroke="#e06d38" stroke-width="2" marker-end="url(#mm-log-arr)" />
        <text x="605" y="116" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">logₐ</text>

        <!-- Bottom row: m = log_a(x)  +  n = log_a(y)  =  m+n = log_a(x*y) -->
        <rect x="64" y="140" width="164" height="50" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="146" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">m = logₐ(x)</text>

        <text x="256" y="171" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="19" font-weight="700" fill="#c45624">+</text>

        <rect x="284" y="140" width="164" height="50" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="366" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">n = logₐ(y)</text>

        <text x="478" y="171" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="19" font-weight="700" fill="#c45624">=</text>

        <rect x="506" y="140" width="170" height="50" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="591" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">logₐ(x·y) = m + n</text>

        <text x="370" y="212" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${lblBot}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'area-and-circle') {
    const title = isBg
      ? 'Разгъване на кръга в сектори и теоремата на Архимед S = πr²'
      : 'Unfolding circle sectors and Archimedes’ theorem S = πr²';
    const caption = isBg
      ? String.raw`Разделяме кръга с радиус $r$ и обиколка $C = 2\pi r$ на сектори и ги подреждаме един до друг: получената фигура има основа $\frac{C}{2} = \pi r$ и височина $r$, откъдето $S = \pi r^2$.`
      : String.raw`Slicing a disk of radius $r$ and circumference $C = 2\pi r$ into sectors and interlocking them forms a figure of base $\frac{C}{2} = \pi r$ and height $r$, yielding $S = \pi r^2$.`;

    const lblCircle = isBg ? 'Кръг с обиколка C = 2πr' : 'Circle of circumference C = 2πr';
    const lblRect = isBg ? 'Пренаредени сектори: основа πr, височина r' : 'Interlocked sectors: base πr, height r';

    // 8 interlocked wedges inside [318..574] x [64..154] (width 256 = 8*32, height 90)
    const wedges = [];
    for (let i = 0; i < 4; i++) {
      const x0 = 318 + i * 64;
      // Upward-pointing wedge (dark)
      wedges.push(
        `<polygon points="${x0},154 ${x0 + 32},154 ${x0 + 16},64" fill="#1c1e2a" stroke="#ffffff" stroke-width="1" />`
      );
      // Downward-pointing wedge (copper)
      wedges.push(
        `<polygon points="${x0 + 16},64 ${x0 + 48},64 ${x0 + 32},154" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />`
      );
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-area-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />

        <!-- Left: Circle at (136, 110), r = 64 -->
        <circle cx="136" cy="110" r="64" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2" />
        <!-- 8 sector lines -->
        <line x1="72" y1="110" x2="200" y2="110" stroke="#e06d38" stroke-width="1.3" />
        <line x1="136" y1="46" x2="136" y2="174" stroke="#e06d38" stroke-width="1.3" />
        <line x1="91" y1="65" x2="181" y2="155" stroke="#e06d38" stroke-width="1.3" />
        <line x1="91" y1="155" x2="181" y2="65" stroke="#e06d38" stroke-width="1.3" />
        <!-- Radius highlight -->
        <line x1="136" y1="110" x2="200" y2="110" stroke="#1c1e2a" stroke-width="2.6" />
        <circle cx="136" cy="110" r="3.5" fill="#1c1e2a" />
        <text x="168" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">r</text>
        <text x="136" y="204" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblCircle}</text>

        <!-- Arrow to rearranged sectors -->
        <line x1="224" y1="110" x2="274" y2="110" stroke="#e06d38" stroke-width="2" marker-end="url(#mm-area-arr)" />

        <!-- Middle-right: Interlocked wedges -->
        <rect x="316" y="64" width="242" height="90" fill="none" stroke="#9ba0b0" stroke-width="1.3" stroke-dasharray="4 3" />
        ${wedges.join('')}

        <!-- Height r and base pi*r labels -->
        <text x="304" y="114" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">r</text>
        <path d="M 318 164 L 318 172 L 542 172 L 542 164" fill="none" stroke="#1c1e2a" stroke-width="1.5" />
        <text x="430" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">C / 2 = π · r</text>
        <text x="436" y="208" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#626778">${lblRect}</text>

        <!-- Right conclusion badge -->
        <rect x="588" y="72" width="124" height="74" rx="12" fill="#1c1e2a" />
        <text x="650" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#cfd3df">S = (πr) · r</text>
        <text x="650" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#ffffff">S = πr²</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'linear-equations') {
    const title = isBg
      ? 'Двете равносилни стъпки на Ал-Хорезми за a·x + b = c'
      : 'Al-Khwarizmi’s two balancing steps for a·x + b = c';
    const caption = isBg
      ? String.raw`Първо изваждаме $b$ и от двете блюда на везната ($a \cdot x = c - b$), а след това делим двете страни на ненулевия коефициент $a$ и получаваме $x = \frac{c - b}{a}$.`
      : String.raw`First subtract $b$ from both pans of the scale ($a \cdot x = c - b$), then divide both sides by the nonzero coefficient $a$ to isolate $x = \frac{c - b}{a}$.`;

    const lblScale = isBg ? 'Везна в равновесие' : 'Balanced equation scale';
    const lblOp1 = isBg ? 'Стъпка 1: изваждаме b от двете страни (−b)' : 'Step 1: subtract b from both sides (−b)';
    const lblOp2 = isBg ? 'Стъпка 2: делим двете страни на a ≠ 0 (: a)' : 'Step 2: divide both sides by a ≠ 0 (: a)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Balanced scale visual -->
        <text x="168" y="34" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${lblScale}</text>

        <!-- Scale beam and fulcrum -->
        <line x1="56" y1="126" x2="280" y2="126" stroke="#1c1e2a" stroke-width="3" stroke-linecap="round" />
        <polygon points="168,128 150,174 186,174" fill="#1c1e2a" />
        <line x1="126" y1="174" x2="210" y2="174" stroke="#1c1e2a" stroke-width="2.4" stroke-linecap="round" />
        <text x="168" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#c45624">=</text>

        <!-- Left pan: a*x + b -->
        <rect x="48" y="76" width="102" height="42" rx="9" fill="#1c1e2a" />
        <text x="99" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">a·x + b</text>

        <!-- Right pan: c -->
        <rect x="186" y="76" width="102" height="42" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="237" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">c</text>

        <!-- Right: 3-stage equivalence flow -->
        <rect x="328" y="24" width="380" height="180" rx="12" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.2" />

        <rect x="350" y="38" width="336" height="32" rx="7" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.4" />
        <text x="518" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">a · x + b = c</text>

        <text x="518" y="86" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">⇕   ${lblOp1}</text>

        <rect x="350" y="96" width="336" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="518" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#171821">a · x = c − b</text>

        <text x="518" y="144" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">⇕   ${lblOp2}</text>

        <rect x="350" y="154" width="336" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="518" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">x = (c − b) / a</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'similar-triangles') {
    const title = isBg
      ? 'Подобни триъгълници: успоредна права DE ∥ AB и мащабиране с k'
      : 'Similar triangles: parallel cut DE ∥ AB and scaling by k';
    const caption = isBg
      ? String.raw`Успоредната права $DE \parallel AB$ запазва всички ъгли и създава подобен триъгълник $\triangle CDE \sim \triangle CAB$: страните се умножават по $k$, а лицето по $k^2$.`
      : String.raw`The parallel cut $DE \parallel AB$ preserves all angles and yields $\triangle CDE \sim \triangle CAB$: side lengths scale by $k$, while area scales by $k^2$.`;

    const lblPar = isBg
      ? 'DE <tspan class="mm-sym-par">∥</tspan> AB (равни ъгли)'
      : 'DE <tspan class="mm-sym-par">∥</tspan> AB (equal angles)';
    const lblSide = isBg ? 'Страни и височина × k' : 'Sides & altitude × k';
    const lblArea = isBg ? 'Лице × k²' : 'Area × k²';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Left: Triangle ABC (A bottom-left, B bottom-right, C top) with parallel line DE ∥ AB -->
        <polygon points="62,188 274,188 168,34" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" stroke-linejoin="round" />
        <polygon points="115,111 221,111 168,34" fill="#fef3ec" stroke="#e06d38" stroke-width="2" stroke-linejoin="round" />

        <!-- Angle markers -->
        <path d="M 115 111 L 128 111 A 13 13 0 0 0 122 100 Z" fill="#e06d38" fill-opacity="0.35" />
        <path d="M 62 188 L 77 188 A 15 15 0 0 0 70 175 Z" fill="#1c1e2a" fill-opacity="0.22" />

        <text x="168" y="24" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">C</text>
        <text x="102" y="114" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">D</text>
        <text x="234" y="114" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">E</text>
        <text x="50" y="194" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">A</text>
        <text x="286" y="194" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">B</text>
        <text x="168" y="212" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${lblPar}</text>

        <!-- Right: Scaling summary cards -->
        <rect x="340" y="28" width="364" height="54" rx="10" fill="#1c1e2a" />
        <text x="522" y="51" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">△CDE ~ △CAB</text>
        <text x="522" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#cfd3df">CD / CA = CE / CB = DE / AB = k</text>

        <rect x="340" y="96" width="174" height="86" rx="10" fill="#f7f8fa" stroke="#e3e6ed" stroke-width="1.4" />
        <text x="427" y="122" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblSide}</text>
        <text x="427" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">a′ = k · a</text>
        <text x="427" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">h′ = k · h</text>

        <rect x="530" y="96" width="174" height="86" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="617" y="122" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblArea}</text>
        <text x="617" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">S′ = (k·a)(k·h)/2</text>
        <text x="617" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">S′ = k² · S</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'coordinate-plane') {
    const title = isBg
      ? 'Разстояние между точки A(x₁, y₁) и B(x₂, y₂) по Питагоровата теорема'
      : 'Distance between points A(x₁, y₁) and B(x₂, y₂) via the Pythagorean theorem';
    const caption = isBg
      ? String.raw`Точката $C(x_2, y_1)$ образува правоъгълен триъгълник $\triangle ACB$ с катети $|x_2 - x_1|$ и $|y_2 - y_1|$, чиято хипотенуза е разстоянието $d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`
      : String.raw`Helper point $C(x_2, y_1)$ forms right triangle $\triangle ACB$ with legs $|x_2 - x_1|$ and $|y_2 - y_1|$, whose hypotenuse is $d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`;

    const lblFormula = isBg ? 'Формула за разстояние' : 'Distance formula';
    const lblMid = isBg ? 'Среда на отсечката' : 'Midpoint of segment';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />

        <!-- Coordinate axes on left with crisp arrowheads -->
        <line x1="38" y1="194" x2="352" y2="194" stroke="#626778" stroke-width="1.5" />
        <polygon points="357,194 348,190 348,198" fill="#626778" />
        <line x1="54" y1="210" x2="54" y2="28" stroke="#626778" stroke-width="1.5" />
        <polygon points="54,23 50,32 58,32" fill="#626778" />
        <text x="352" y="184" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">x</text>
        <text x="64" y="34" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">y</text>
        <text x="44" y="209" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">O</text>

        <!-- Dashed projections -->
        <line x1="138" y1="158" x2="138" y2="194" stroke="#cfd3df" stroke-width="1.2" stroke-dasharray="3 3" />
        <line x1="298" y1="62" x2="298" y2="194" stroke="#cfd3df" stroke-width="1.2" stroke-dasharray="3 3" />
        <line x1="54" y1="158" x2="138" y2="158" stroke="#cfd3df" stroke-width="1.2" stroke-dasharray="3 3" />
        <line x1="54" y1="62" x2="298" y2="62" stroke="#cfd3df" stroke-width="1.2" stroke-dasharray="3 3" />

        <!-- Right triangle ACB -->
        <polygon points="138,158 298,158 298,62" fill="#fef3ec" fill-opacity="0.7" />
        <line x1="138" y1="158" x2="298" y2="158" stroke="#1c1e2a" stroke-width="2" />
        <line x1="298" y1="158" x2="298" y2="62" stroke="#1c1e2a" stroke-width="2" />
        <line x1="138" y1="158" x2="298" y2="62" stroke="#e06d38" stroke-width="3" />
        <rect x="284" y="144" width="14" height="14" fill="none" stroke="#1c1e2a" stroke-width="1.4" />

        <!-- Points A, B, C, M -->
        <circle cx="138" cy="158" r="4.5" fill="#1c1e2a" />
        <circle cx="298" cy="62" r="4.5" fill="#1c1e2a" />
        <circle cx="298" cy="158" r="3.5" fill="#626778" />
        <circle cx="218" cy="110" r="4" fill="#e06d38" />

        <text x="130" y="147" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A(x₁, y₁)</text>
        <text x="294" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">B(x₂, y₂)</text>
        <text x="306" y="168" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">C(x₂, y₁)</text>
        <text x="218" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">|x₂ − x₁|</text>
        <text x="308" y="114" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">|y₂ − y₁|</text>
        <text x="200" y="98" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">d</text>

        <!-- Right: Key formulas -->
        <rect x="394" y="34" width="310" height="78" rx="11" fill="#1c1e2a" />
        <text x="549" y="58" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#cfd3df">${lblFormula}</text>
        <text x="549" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">d = √((x₂ − x₁)² + (y₂ − y₁)²)</text>

        <rect x="394" y="128" width="310" height="72" rx="11" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="549" y="152" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblMid}</text>
        <text x="549" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">M = ((x₁ + x₂)/2, (y₁ + y₂)/2)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'quadratic-equations') {
    const title = isBg
      ? 'Допълване до точен квадрат и трите случая на дискриминантата D'
      : 'Completing the square and the three discriminant cases';
    const caption = isBg
      ? String.raw`Вляво допълваме $x^2 + bx$ с квадратчето $(b/2)^2$ до точния квадрат $(x + b/2)^2$. Вдясно знакът на $D = b^2 - 4ac$ определя колко пъти параболата пресича оста $Ox$.`
      : String.raw`On the left, adding the corner square $(b/2)^2$ completes $x^2 + bx$ into $(x + b/2)^2$. On the right, the sign of $D = b^2 - 4ac$ counts the parabola’s $x$-intercepts.`;

    const lblSquare = isBg ? 'Допълване до квадрат' : 'Completing the square';
    const lblTwo = isBg ? 'D > 0: 2 корена' : 'D > 0: 2 roots';
    const lblOne = isBg ? 'D = 0: 1 корен' : 'D = 0: 1 root';
    const lblZero = isBg ? 'D < 0: 0 реални' : 'D < 0: 0 real';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />

        <!-- Left: Geometric completing the square -->
        <text x="150" y="24" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblSquare}</text>

        <!-- x^2 block -->
        <rect x="74" y="40" width="96" height="96" fill="#1c1e2a" rx="4" />
        <text x="122" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">x²</text>

        <!-- (b/2)*x right block -->
        <rect x="174" y="40" width="46" height="96" fill="#e8ebf2" stroke="#1c1e2a" stroke-width="1.3" rx="4" />
        <text x="197" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">(b/2)x</text>

        <!-- (b/2)*x bottom block -->
        <rect x="74" y="140" width="96" height="46" fill="#e8ebf2" stroke="#1c1e2a" stroke-width="1.3" rx="4" />
        <text x="122" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">(b/2)x</text>

        <!-- (b/2)^2 corner block (copper highlight) -->
        <rect x="174" y="140" width="46" height="46" fill="#fef3ec" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 2" rx="4" />
        <text x="197" y="167" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">(b/2)²</text>

        <text x="147" y="210" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">(x + b/2)² = x² + bx + (b/2)²</text>

        <!-- Right: 3 parabola panels for D > 0, D = 0, D < 0 -->
        <!-- Panel 1: D > 0 -->
        <rect x="290" y="34" width="132" height="162" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="306" y1="128" x2="406" y2="128" stroke="#9ba0b0" stroke-width="1.4" />
        <path d="M 314 64 Q 356 206 398 64" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <circle cx="337" cy="128" r="4.2" fill="#e06d38" />
        <circle cx="375" cy="128" r="4.2" fill="#e06d38" />
        <text x="356" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#171821">${lblTwo}</text>

        <!-- Panel 2: D = 0 -->
        <rect x="438" y="34" width="132" height="162" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.4" />
        <line x1="454" y1="128" x2="554" y2="128" stroke="#9ba0b0" stroke-width="1.4" />
        <path d="M 462 56 Q 504 200 546 56" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <circle cx="504" cy="128" r="4.2" fill="#e06d38" />
        <text x="504" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblOne}</text>

        <!-- Panel 3: D < 0 -->
        <rect x="586" y="34" width="132" height="162" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="602" y1="128" x2="702" y2="128" stroke="#9ba0b0" stroke-width="1.4" />
        <path d="M 610 46 Q 652 154 694 46" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <text x="652" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblZero}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'systems-of-linear-equations') {
    const title = isBg
      ? 'Геометричен смисъл на система от две линейни уравнения'
      : 'Geometric meaning of a 2×2 system of linear equations';
    const caption = isBg
      ? String.raw`Всяко линейно уравнение задава права линия в равнината. Трите взаимни положения на две прави отговарят на единствено решение ($\Delta \neq 0$), липса на решение (успоредни) или безброй решения (съвпадащи).`
      : String.raw`Each linear equation defines a straight line. The three positions of two lines correspond to a unique intersection ($\Delta \neq 0$), no solution (parallel), or infinitely many solutions (coinciding).`;

    const lblUnique = isBg ? 'Δ ≠ 0: 1 решение' : 'Δ ≠ 0: 1 solution';
    const lblPar = isBg ? 'Δ = 0: успоредни (0)' : 'Δ = 0: parallel (0)';
    const lblSame = isBg ? 'Δ = 0: съвпадат (∞)' : 'Δ = 0: coincide (∞)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Case 1: Intersecting lines -->
        <rect x="26" y="24" width="214" height="178" rx="11" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <line x1="56" y1="150" x2="210" y2="56" stroke="#1c1e2a" stroke-width="2.5" stroke-linecap="round" />
        <line x1="56" y1="68" x2="210" y2="146" stroke="#e06d38" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="131" cy="105" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
        <rect x="97" y="122" width="68" height="21" rx="6" fill="#ffffff" stroke="#f3c4ab" stroke-width="1.1" />
        <text x="131" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(x₀, y₀)</text>
        <text x="133" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${lblUnique}</text>

        <!-- Case 2: Parallel lines -->
        <rect x="263" y="24" width="214" height="178" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="294" y1="126" x2="446" y2="56" stroke="#1c1e2a" stroke-width="2.5" stroke-linecap="round" />
        <line x1="294" y1="160" x2="446" y2="90" stroke="#e06d38" stroke-width="2.5" stroke-linecap="round" />
        <text x="370" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblPar}</text>

        <!-- Case 3: Coinciding lines -->
        <rect x="500" y="24" width="214" height="178" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="530" y1="146" x2="684" y2="62" stroke="#1c1e2a" stroke-width="6" stroke-linecap="round" stroke-opacity="0.22" />
        <line x1="530" y1="146" x2="684" y2="62" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="7 5" stroke-linecap="round" />
        <text x="607" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${lblSame}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'line-equation') {
    const title = isBg
      ? 'Уравнение на права y = k·x + n: наклон k и отрез n'
      : 'Line equation y = k·x + n: slope k and y-intercept n';
    const caption = isBg
      ? String.raw`Всяка стъпка от $1$ единица надясно променя височината с $k$, а свободният член $n$ задава пресечната точка $(0, n)$ с оста $Oy$.`
      : String.raw`Every $1$-unit step right changes height by slope $k$, while the intercept $n$ fixes the point $(0, n)$ where the line meets $Oy$.`;

    const lblRise = isBg ? 'Стъпка +1 → промяна k' : 'Step +1 → rise k';
    const lblPar = isBg ? 'Успоредни: k₁ = k₂' : 'Parallel: k₁ = k₂';
    const lblPerp = isBg ? 'Перпендикулярни: k₁·k₂ = −1' : 'Perpendicular: k₁·k₂ = −1';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Left: Coordinate plane with line y = kx + n -->
        <line x1="48" y1="168" x2="366" y2="168" stroke="#9ba0b0" stroke-width="1.5" />
        <line x1="126" y1="204" x2="126" y2="24" stroke="#9ba0b0" stroke-width="1.5" />
        <text x="362" y="160" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">x</text>
        <text x="134" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">y</text>

        <!-- Main line passing through (126, 128) and (316, 48) -->
        <line x1="66" y1="153" x2="346" y2="36" stroke="#1c1e2a" stroke-width="2.8" stroke-linecap="round" />

        <!-- Slope triangle -->
        <polygon points="184,104 264,104 264,70" fill="#fef3ec" />
        <line x1="184" y1="104" x2="264" y2="104" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
        <line x1="264" y1="104" x2="264" y2="70" stroke="#e06d38" stroke-width="2" />
        <text x="224" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δx = 1</text>
        <text x="274" y="92" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δy = k</text>

        <!-- Intercept point (0, n) -->
        <circle cx="126" cy="128" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
        <text x="116" y="124" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(0, n)</text>
        <text x="210" y="210" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblRise}</text>

        <!-- Right: Summary cards -->
        <rect x="404" y="28" width="302" height="58" rx="10" fill="#1c1e2a" />
        <text x="555" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">y = k · x + n</text>

        <rect x="404" y="100" width="302" height="44" rx="9" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="555" y="127" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblPar}</text>

        <rect x="404" y="156" width="302" height="44" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="555" y="183" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${lblPerp}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'sine-and-cosine') {
    const title = isBg
      ? 'Тригонометрични отношения и основното тъждество sin²α + cos²α = 1'
      : 'Trigonometric ratios and the identity sin²α + cos²α = 1';
    const caption = isBg
      ? String.raw`Разделянето на Питагоровата теорема $a^2 + b^2 = c^2$ на $c^2$ веднага дава $(\frac{a}{c})^2 + (\frac{b}{c})^2 = 1$, тоест $\sin^2 \alpha + \cos^2 \alpha = 1$.`
      : String.raw`Dividing the Pythagorean theorem $a^2 + b^2 = c^2$ by $c^2$ directly gives $(\frac{a}{c})^2 + (\frac{b}{c})^2 = 1$, namely $\sin^2 \alpha + \cos^2 \alpha = 1$.`;

    const lblOpp = isBg ? 'срещулежащ (a)' : 'opposite (a)';
    const lblAdj = isBg ? 'прилежащ (b)' : 'adjacent (b)';
    const lblHyp = isBg ? 'хипотенуза (c)' : 'hypotenuse (c)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Left: Right triangle -->
        <polygon points="74,180 302,180 302,52" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="302" y1="52" x2="302" y2="180" stroke="#e06d38" stroke-width="3" />
        <rect x="286" y="164" width="16" height="16" fill="none" stroke="#1c1e2a" stroke-width="1.5" />
        <path d="M 74 180 L 114 180 A 40 40 0 0 0 109 160 Z" fill="#e06d38" fill-opacity="0.35" />
        <text x="122" y="172" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">α</text>

        <text x="188" y="200" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#171821">${lblAdj}</text>
        <text x="314" y="120" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblOpp}</text>
        <text x="166" y="102" text-anchor="end" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#171821">${lblHyp}</text>

        <!-- Right: Ratios + Identity -->
        <rect x="424" y="26" width="286" height="104" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="567" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">sin α = a / c</text>
        <text x="567" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">cos α = b / c</text>
        <text x="567" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#626778">tan α = a / b = sin α / cos α</text>

        <rect x="424" y="144" width="286" height="58" rx="10" fill="#1c1e2a" />
        <text x="567" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">(a/c)² + (b/c)² = c²/c²</text>
        <text x="567" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#ffffff">sin²α + cos²α = 1</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'permutations-and-combinations') {
    const title = isBg
      ? 'Триъгълникът на Паскал и правилото за събиране C(n, k) = C(n−1, k−1) + C(n−1, k)'
      : 'Pascal’s triangle and the addition rule C(n, k) = C(n−1, k−1) + C(n−1, k)';
    const caption = isBg
      ? String.raw`Всяко число в триъгълника на Паскал е сбор от двете числа точно над него: например $\binom{4}{1} + \binom{4}{2} = 4 + 6 = 10 = \binom{5}{2}$.`
      : String.raw`Each entry in Pascal’s triangle equals the sum of the two entries directly above it, such as $\binom{4}{1} + \binom{4}{2} = 4 + 6 = 10 = \binom{5}{2}$.`;

    const rows = [
      [1],
      [1, 1],
      [1, 2, 1],
      [1, 3, 3, 1],
      [1, 4, 6, 4, 1],
      [1, 5, 10, 10, 5, 1],
    ];
    const cells = [];
    rows.forEach((row, r) => {
      const y = 30 + r * 33;
      row.forEach((val, c) => {
        const x = 204 + (c - r / 2) * 48;
        const isParent = r === 4 && (c === 1 || c === 2);
        const isTarget = r === 5 && c === 2;
        const fill = isTarget ? '#e06d38' : isParent ? '#1c1e2a' : '#f7f8fa';
        const stroke = isTarget ? '#c45624' : isParent ? '#1c1e2a' : '#e3e6ed';
        const txt = isTarget || isParent ? '#ffffff' : '#171821';
        cells.push(
          `<rect x="${x - 18}" y="${y - 13}" width="36" height="26" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.3" />` +
            `<text x="${x}" y="${y + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${txt}">${val}</text>`
        );
      });
    });

    const lblRule = isBg ? 'Правило на Паскал' : 'Pascal’s rule';
    const lblSplit = isBg ? 'избори с даден елемент + избори без него' : 'choices with a given item + without it';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <!-- Connector lines from 4 and 6 down to 10 -->
        <line x1="156" y1="162" x2="180" y2="195" stroke="#c45624" stroke-width="1.8" stroke-dasharray="3 2" />
        <line x1="204" y1="162" x2="180" y2="195" stroke="#c45624" stroke-width="1.8" stroke-dasharray="3 2" />
        ${cells.join('')}

        <!-- Right explanation panel -->
        <rect x="382" y="28" width="334" height="170" rx="12" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="549" y="56" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#c45624">${lblRule}</text>
        <text x="549" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">C(4, 1) + C(4, 2) = C(5, 2)</text>
        <text x="549" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#c45624">4 + 6 = 10</text>
        <text x="549" y="150" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#626778">${lblSplit}</text>
        <text x="549" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">C(n, k) = C(n−1, k−1) + C(n−1, k)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'classical-probability') {
    const title = isBg
      ? 'Диаграма на Вен за правилото за събиране P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'
      : 'Venn diagram for the addition rule P(A ∪ B) = P(A) + P(B) − P(A ∩ B)';
    const caption = isBg
      ? String.raw`Когато събираме $|A| + |B|$, общата част $A \cap B$ се преброява два пъти, затова я изваждаме веднъж: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`
      : String.raw`Adding $|A| + |B|$ counts the overlap $A \cap B$ twice, so subtracting it once yields $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`;

    const lblOmega = isBg ? 'Пространство Ω' : 'Sample space Ω';
    const lblTwice = isBg ? 'Обща част A ∩ B (броена 2 пъти)' : 'Overlap A ∩ B (counted twice)';
    const lblComp = isBg ? 'Противоположно: P(Ā) = 1 − P(A)' : 'Complement: P(Ā) = 1 − P(A)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Sample space box -->
        <rect x="28" y="22" width="330" height="182" rx="12" fill="#f7f8fa" stroke="#cfd3df" stroke-width="1.5" />
        <text x="44" y="44" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblOmega}</text>

        <!-- Circles A and B -->
        <circle cx="154" cy="116" r="58" fill="#1c1e2a" fill-opacity="0.14" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="226" cy="116" r="58" fill="#e06d38" fill-opacity="0.22" stroke="#e06d38" stroke-width="2" />

        <text x="126" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#1c1e2a">A</text>
        <text x="254" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">B</text>
        <text x="190" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">A∩B</text>
        <text x="193" y="192" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#c45624">${lblTwice}</text>

        <!-- Right formulas -->
        <rect x="386" y="28" width="324" height="86" rx="11" fill="#1c1e2a" />
        <text x="548" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" fill="#cfd3df">|A ∪ B| = |A| + |B| − |A ∩ B|</text>
        <text x="548" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</text>

        <rect x="386" y="130" width="324" height="68" rx="11" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="548" y="158" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${lblComp}</text>
        <text x="548" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">0 ≤ P(A) ≤ 1</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'functions-and-graphs') {
    const title = isBg
      ? 'Парабола y = a(x − xᵥ)² + yᵥ: връх и ос на симетрия'
      : 'Parabola y = a(x − xᵥ)² + yᵥ: vertex and axis of symmetry';
    const caption = isBg
      ? String.raw`Отделянето на точен квадрат пренаписва $a x^2 + b x + c$ като $a(x - x_v)^2 + y_v$, показвайки веднага върха $V(x_v, y_v)$ и оста на симетрия $x = x_v$.`
      : String.raw`Completing the square rewrites $a x^2 + b x + c$ as $a(x - x_v)^2 + y_v$, immediately revealing the vertex $V(x_v, y_v)$ and axis of symmetry $x = x_v$.`;

    const subV = '<tspan baseline-shift="sub" font-size="76%">v</tspan>';
    const lblSym = isBg ? `ос x = x${subV}` : `axis x = x${subV}`;
    const lblVertex = isBg ? `Връх V(x${subV}, y${subV})` : `Vertex V(x${subV}, y${subV})`;
    const lblForm = isBg ? 'Каноничен вид на параболата' : 'Vertex form of a parabola';
    const lblMin = isBg ? 'a > 0: минимум в V' : 'a > 0: minimum at V';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Coordinate axes with crisp arrowheads -->
        <line x1="48" y1="146" x2="360" y2="146" stroke="#626778" stroke-width="1.5" />
        <polygon points="366,146 357,142 357,150" fill="#626778" />
        <line x1="118" y1="204" x2="118" y2="26" stroke="#626778" stroke-width="1.5" />
        <polygon points="118,20 114,29 122,29" fill="#626778" />
        <text x="364" y="138" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x</text>
        <text x="126" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>

        <!-- Axis of symmetry x = 220 -->
        <line x1="220" y1="26" x2="220" y2="196" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="5 4" />
        <text x="228" y="38" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblSym}</text>

        <!-- Parabola curve passing smoothly through vertex (220, 174) -->
        <path d="M 110 38 Q 220 310 330 38" fill="none" stroke="#1c1e2a" stroke-width="2.8" stroke-linecap="round" />

        <!-- Symmetric points -->
        <line x1="164" y1="116" x2="276" y2="116" stroke="#cfd3df" stroke-width="1.4" stroke-dasharray="3 3" />
        <circle cx="164" cy="116" r="4" fill="#1c1e2a" />
        <circle cx="276" cy="116" r="4" fill="#1c1e2a" />

        <!-- Vertex dot -->
        <circle cx="220" cy="174" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
        <text x="220" y="212" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblVertex}</text>

        <!-- Right formula cards -->
        <rect x="400" y="26" width="310" height="72" rx="11" fill="#1c1e2a" />
        <text x="555" y="52" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#cfd3df">${lblForm}</text>
        <text x="555" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#ffffff">f(x) = a(x − x${subV})² + y${subV}</text>

        <rect x="400" y="112" width="310" height="88" rx="11" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="555" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">x${subV} = −b / (2a)</text>
        <text x="555" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">y${subV} = f(x${subV})</text>
        <text x="555" y="188" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblMin}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'limits-and-continuity') {
    const title = isBg
      ? 'Отстранима дупка при x = a и двустранно приближаване към границата 2a'
      : 'Removable hole at x = a and two-sided approach to the limit 2a';
    const caption = isBg
      ? String.raw`Функцията $\frac{x^2 - a^2}{x - a}$ съвпада с правата $y = x + a$ навсякъде освен в празната точка $(a, 2a)$, към която клонят стойностите и отляво, и отдясно.`
      : String.raw`The function $\frac{x^2 - a^2}{x - a}$ coincides with $y = x + a$ everywhere except the open hole $(a, 2a)$, approached identically from both sides.`;

    const lblLeft = isBg ? 'отляво x → a⁻' : 'from left x → a⁻';
    const lblRight = isBg ? 'отдясно x → a⁺' : 'from right x → a⁺';
    const lblHole = isBg ? 'празна точка (a, 2a)' : 'open hole (a, 2a)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-lim-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Axes -->
        <line x1="48" y1="184" x2="366" y2="184" stroke="#9ba0b0" stroke-width="1.4" />
        <line x1="90" y1="204" x2="90" y2="24" stroke="#9ba0b0" stroke-width="1.4" />

        <!-- Guides to (220, 96) -->
        <line x1="220" y1="96" x2="220" y2="184" stroke="#cfd3df" stroke-width="1.5" stroke-dasharray="4 3" />
        <line x1="90" y1="96" x2="220" y2="96" stroke="#cfd3df" stroke-width="1.5" stroke-dasharray="4 3" />

        <!-- Line y = x + a with open hole at (220, 96) -->
        <line x1="110" y1="166" x2="213" y2="100" stroke="#1c1e2a" stroke-width="2.6" stroke-linecap="round" />
        <line x1="227" y1="92" x2="336" y2="28" stroke="#1c1e2a" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="220" cy="96" r="6.5" fill="#ffffff" stroke="#e06d38" stroke-width="2.5" />

        <!-- Left & right approach arrows along x-axis -->
        <line x1="146" y1="184" x2="206" y2="184" stroke="#e06d38" stroke-width="2.2" marker-end="url(#mm-lim-arr)" />
        <line x1="294" y1="184" x2="234" y2="184" stroke="#e06d38" stroke-width="2.2" marker-end="url(#mm-lim-arr)" />

        <text x="220" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">a</text>
        <text x="80" y="100" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">2a</text>
        <text x="150" y="216" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${lblLeft}</text>
        <text x="292" y="216" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${lblRight}</text>
        <text x="236" y="114" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#c45624">${lblHole}</text>

        <!-- Right algebra panel -->
        <rect x="400" y="26" width="310" height="174" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="418" y="42" width="274" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#171821">(x² − a²) / (x − a) = (x−a)(x+a)/(x−a)</text>

        <rect x="418" y="90" width="274" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="113" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">= x + a    (x ≠ a)</text>

        <rect x="418" y="138" width="274" height="44" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="555" y="165" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">lim (x → a) = a + a = 2a</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'derivatives') {
    const title = isBg
      ? 'Секуща през P(x, x²) и Q(x+h, (x+h)²) преминава в допирателна при h → 0'
      : 'Secant through P(x, x²) and Q(x+h, (x+h)²) pivots into the tangent as h → 0';
    const caption = isBg
      ? String.raw`Когато стъпката $h$ намалява към $0$, точката $Q$ се плъзга по кривата към $P$, синята секуща с наклон $2x + h$ се завърта и съвпада с оранжевата допирателна с наклон $2x$.`
      : String.raw`As step $h$ shrinks toward $0$, point $Q$ slides along the curve toward $P$, and the blue secant of slope $2x + h$ pivots into the copper tangent of slope $2x$.`;

    const lblSec = isBg ? 'секуща (наклон 2x + h)' : 'secant (slope 2x + h)';
    const lblTan = isBg ? 'допирателна (наклон 2x)' : 'tangent (slope 2x)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />

        <!-- Axes with crisp arrowheads and x, y labels -->
        <line x1="44" y1="194" x2="364" y2="194" stroke="#626778" stroke-width="1.5" />
        <polygon points="370,194 361,190 361,198" fill="#626778" />
        <line x1="72" y1="212" x2="72" y2="22" stroke="#626778" stroke-width="1.5" />
        <polygon points="72,16 68,25 76,25" fill="#626778" />
        <text x="366" y="210" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">x</text>
        <text x="58" y="26" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">y</text>

        <!-- Legend box with real line swatches -->
        <rect x="86" y="22" width="176" height="46" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="96" y1="37" x2="120" y2="37" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="5 3" />
        <text x="128" y="41" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">${lblSec}</text>
        <line x1="96" y1="55" x2="120" y2="55" stroke="#d95d24" stroke-width="2.6" />
        <text x="128" y="59" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#c45624">${lblTan}</text>

        <!-- Exact parabola y = x^2: x_px = 72 + 80*x, y_px = 194 - 22*x^2 -->
        <!-- P at x=1.2 => (168, 162.3), Q at x=2.6 => (280, 45.3) -->
        <path d="M 72 194 Q 192 194 312 18" fill="none" stroke="#1c1e2a" stroke-width="2.6" stroke-linecap="round" />
        <text x="320" y="34" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">y = x²</text>

        <!-- Secant line (dashed royal blue) through P(168, 162) and Q(274, 70) -->
        <line x1="128" y1="197" x2="314" y2="36" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6 4" />

        <!-- Tangent line (solid copper) at P(168, 162) with smaller slope -->
        <line x1="100" y1="193" x2="344" y2="83" stroke="#d95d24" stroke-width="2.5" />

        <!-- Step triangle dx = h and vertical rise -->
        <line x1="168" y1="162" x2="274" y2="162" stroke="#626778" stroke-width="1.4" stroke-dasharray="3 3" />
        <line x1="274" y1="162" x2="274" y2="70" stroke="#626778" stroke-width="1.4" stroke-dasharray="3 3" />
        <text x="221" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#4f566b">h</text>
        <text x="282" y="132" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#4f566b">Δy</text>

        <!-- Points P and Q -->
        <circle cx="168" cy="162" r="5.5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.8" />
        <circle cx="274" cy="70" r="5.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.8" />

        <!-- Clear non-overlapping point labels -->
        <rect x="88" y="138" width="68" height="22" rx="5" fill="#ffffff" fill-opacity="0.92" />
        <text x="152" y="153" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">P(x, x²)</text>

        <rect x="284" y="57" width="66" height="22" rx="5" fill="#ffffff" fill-opacity="0.92" />
        <text x="289" y="72" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1d4ed8">Q(x + h)</text>

        <!-- Right proof steps with real stacked fraction bars -->
        <rect x="396" y="22" width="320" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />

        <!-- Step 1: stacked fraction ((x+h)^2 - x^2) / h = (2xh + h^2) / h -->
        <rect x="412" y="34" width="288" height="58" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="488" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171821">(x + h)² − x²</text>
        <line x1="434" y1="62" x2="542" y2="62" stroke="#171821" stroke-width="1.3" />
        <text x="488" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171821">h</text>

        <text x="560" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#626778">=</text>

        <text x="630" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#1d4ed8">2xh + h²</text>
        <line x1="582" y1="62" x2="678" y2="62" stroke="#1d4ed8" stroke-width="1.3" />
        <text x="630" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#1d4ed8">h</text>

        <!-- Step 2: = 2x + h -->
        <rect x="412" y="102" width="288" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#1c1e2a">=  2x + h</text>

        <!-- Step 3: limit h -> 0 -->
        <rect x="412" y="150" width="288" height="48" rx="9" fill="#1c1e2a" />
        <text x="556" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15.5" font-weight="700" fill="#ffffff">h → 0   ⇒   (x²)′ = 2x</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'definite-integrals') {
    const title = isBg
      ? 'Риманови правоъгълници и Основната теорема на анализа'
      : 'Riemann rectangles and the Fundamental Theorem of Calculus';
    const caption = isBg
      ? String.raw`С увеличаването на броя на тесните правоъгълници сумата им се приближава към точното лице под кривата, което се пресмята директно чрез $F(b) - F(a)$.`
      : String.raw`As the narrow rectangles multiply, their combined area converges to the exact region under the curve, evaluated directly via $F(b) - F(a)$.`;

    const lblFtc = isBg ? 'Формула на Нютон и Лайбниц' : 'Newton-Leibniz formula';
    const lblStrip = isBg ? 'ширина Δx' : 'width Δx';

    const rects = [
      { x: 96, h: 16 },
      { x: 132, h: 30 },
      { x: 168, h: 48 },
      { x: 204, h: 72 },
      { x: 240, h: 100 },
      { x: 276, h: 132 },
    ]
      .map(
        (r) =>
          `<rect x="${r.x}" y="${184 - r.h}" width="36" height="${r.h}" fill="#fef3ec" stroke="#e06d38" stroke-width="1.4" />`
      )
      .join('');

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Riemann rectangles under parabola -->
        ${rects}

        <!-- Crisp arrowed axes -->
        <line x1="56" y1="184" x2="356" y2="184" stroke="#626778" stroke-width="1.5" />
        <polygon points="362,184 353,180 353,188" fill="#626778" />
        <line x1="76" y1="202" x2="76" y2="26" stroke="#626778" stroke-width="1.5" />
        <polygon points="76,20 72,29 80,29" fill="#626778" />
        <text x="360" y="176" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x</text>
        <text x="64" y="30" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>

        <!-- Curve y = x^2 -->
        <path d="M 76 184 Q 204 180 320 34" fill="none" stroke="#1c1e2a" stroke-width="2.8" stroke-linecap="round" />

        <text x="96" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">a</text>
        <text x="312" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">b</text>
        <text x="204" y="216" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#c45624">${lblStrip}</text>

        <!-- Right FTC box -->
        <rect x="398" y="26" width="312" height="82" rx="11" fill="#1c1e2a" />
        <text x="554" y="54" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#cfd3df">${lblFtc}</text>
        <text x="554" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#ffffff">∫ₐᵇ f(x) dx = F(b) − F(a)</text>

        <rect x="398" y="122" width="312" height="78" rx="11" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="554" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">F′(x) = f(x)  ⇒  A′(x) = f(x)</text>
        <text x="554" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">∫₀ᵇ x² dx = b³ / 3</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'order-of-operations') {
    const title = isBg
      ? 'Дърво на пресмятането: приоритет срещу скоби'
      : 'Evaluation trees: default priority vs parentheses';
    const caption = isBg
      ? String.raw`Без скоби умножението се изпълнява първо и дава $a + b \cdot c$, докато скобите умножават целия сбор и добавят точно разликата $a \cdot (c - 1)$.`
      : String.raw`Without parentheses multiplication binds first to give $a + b \cdot c$, while parentheses scale the entire sum and add the exact gap $a \cdot (c - 1)$.`;

    const lblNoParen = isBg ? 'Без скоби: първо ×' : 'No parentheses: × first';
    const lblWithParen = isBg ? 'Със скоби: първо +' : 'With parentheses: + first';
    const lblStep1 = isBg ? 'Стъпка 1' : 'Step 1';
    const lblStep2 = isBg ? 'Стъпка 2' : 'Step 2';
    const lblGap = isBg ? 'Точна разлика:' : 'Exact difference:';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />

        <!-- Left card: a + b * c -->
        <rect x="26" y="18" width="328" height="148" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${lblNoParen}</text>
        <rect x="74" y="54" width="232" height="32" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="190" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#171821">2 + (3 · 4)</text>
        <text x="48" y="114" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${lblStep1}</text>
        <rect x="108" y="96" width="222" height="26" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="219" y="113" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">3 · 4 = 12</text>
        <text x="48" y="148" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${lblStep2}</text>
        <rect x="108" y="130" width="222" height="26" rx="7" fill="#1c1e2a" />
        <text x="219" y="147" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">2 + 12 = 14</text>

        <!-- Right card: (a + b) * c -->
        <rect x="386" y="18" width="328" height="148" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="550" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${lblWithParen}</text>
        <rect x="434" y="54" width="232" height="32" rx="8" fill="#ffffff" stroke="#e06d38" />
        <text x="550" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">(2 + 3) · 4</text>
        <text x="408" y="114" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${lblStep1}</text>
        <rect x="468" y="96" width="222" height="26" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="579" y="113" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">2 + 3 = 5</text>
        <text x="408" y="148" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${lblStep2}</text>
        <rect x="468" y="130" width="222" height="26" rx="7" fill="#e06d38" />
        <text x="579" y="147" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">5 · 4 = 20</text>

        <!-- Bottom exact gap bar -->
        <rect x="26" y="178" width="688" height="38" rx="10" fill="#1c1e2a" />
        <text x="370" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">${lblGap}  (a + b)·c − (a + b·c) = a·(c − 1)  ⇒  20 − 14 = 2·(4 − 1) = 6</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'absolute-value') {
    const title = isBg
      ? 'Модул като разстояние и неравенство на триъгълника'
      : 'Absolute value as distance and the triangle inequality';
    const caption = isBg
      ? String.raw`Модулът $|x|$ измерва разстоянието до нулата без знак. Когато $a$ и $b$ са с противоположни знаци, част от стъпките се взаимно съкращават и $|a + b| < |a| + |b|$.`
      : String.raw`The absolute value $|x|$ measures unsigned distance from zero. When $a$ and $b$ have opposite signs, their steps partially cancel so $|a + b| < |a| + |b|$.`;

    const lblDist = isBg ? 'Разстояние |a − b| = 7' : 'Distance |a − b| = 7';
    const lblSame = isBg ? 'Еднакви знаци: равенство' : 'Same signs: equality';
    const lblOpp = isBg ? 'Различни знаци: съкращаване' : 'Opposite signs: cancellation';

    const ticks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]
      .map((n) => {
        const x = 210 + n * 28;
        return `
          <line x1="${x}" y1="126" x2="${x}" y2="138" stroke="${n === 0 ? '#1c1e2a' : '#9ba0b0'}" stroke-width="${n === 0 ? 2.2 : 1.3}" />
          <text x="${x}" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="${n === 0 ? 700 : 600}" fill="${n === 0 ? '#171821' : '#626778'}">${n}</text>
        `;
      })
      .join('');

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Number line on left -->
        <rect x="24" y="20" width="372" height="186" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="48" y1="132" x2="372" y2="132" stroke="#1c1e2a" stroke-width="2" />
        ${ticks}

        <!-- Highlight distance between -4 and +3 -->
        <line x1="98" y1="88" x2="294" y2="88" stroke="#e06d38" stroke-width="2.6" />
        <line x1="98" y1="82" x2="98" y2="124" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 3" />
        <line x1="294" y1="82" x2="294" y2="124" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 3" />
        <rect x="116" y="54" width="160" height="26" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="196" y="71" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblDist}</text>

        <circle cx="98" cy="132" r="5.5" fill="#1c1e2a" />
        <circle cx="294" cy="132" r="5.5" fill="#e06d38" />
        <text x="98" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a = −4  (|a|=4)</text>
        <text x="294" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">b = 3  (|b|=3)</text>

        <!-- Right triangle inequality cases -->
        <rect x="414" y="20" width="302" height="58" rx="10" fill="#1c1e2a" />
        <text x="565" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">|a + b| ≤ |a| + |b|</text>
        <text x="565" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">(|a + b|)² = a² + 2ab + b² ≤ (|a| + |b|)²</text>

        <rect x="414" y="90" width="302" height="52" rx="10" fill="#ffffff" stroke="#e3e6ed" />
        <text x="565" y="110" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#626778">${lblSame}</text>
        <text x="565" y="131" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">|3 + 4| = 7 = |3| + |4|</text>

        <rect x="414" y="154" width="302" height="52" rx="10" fill="#fef3ec" stroke="#e06d38" />
        <text x="565" y="174" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#c45624">${lblOpp}</text>
        <text x="565" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">|−4 + 3| = 1 &lt; 4 + 3 = 7</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'ratios-and-proportions') {
    const title = isBg
      ? 'Основно свойство на пропорцията: умножение на кръст'
      : 'Fundamental property of proportions: cross multiplication';
    const caption = isBg
      ? String.raw`Равенството на две отношения $\frac{a}{b} = \frac{c}{d}$ означава, че правоъгълниците $a \times d$ и $b \times c$ имат еднакво лице, тоест $a \cdot d = b \cdot c$.`
      : String.raw`Equal ratios $\frac{a}{b} = \frac{c}{d}$ mean that scaling both parts by the same factor $k$ preserves equality of cross-products: $a \cdot d = b \cdot c$.`;

    const lblScale = isBg ? 'Мащаб ×k' : 'Scale ×k';
    const lblCross = isBg ? 'Крайни × крайни = средни × средни' : 'Extremes product = means product';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left ratio cards with cross diagonals -->
        <rect x="26" y="22" width="336" height="182" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />

        <!-- Fraction a/b -->
        <rect x="64" y="42" width="74" height="46" rx="9" fill="#1c1e2a" />
        <text x="101" y="71" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">a</text>
        <line x1="60" y1="104" x2="142" y2="104" stroke="#1c1e2a" stroke-width="2.4" />
        <rect x="64" y="118" width="74" height="46" rx="9" fill="#ffffff" stroke="#e06d38" stroke-width="2" />
        <text x="101" y="147" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#c45624">b</text>

        <!-- Cross connectors -->
        <line x1="140" y1="74" x2="246" y2="132" stroke="#1c1e2a" stroke-width="2" stroke-dasharray="4 3" />
        <line x1="140" y1="132" x2="246" y2="74" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />

        <!-- Equals sign with clean halo -->
        <circle cx="194" cy="104" r="15" fill="#f7f8fa" />
        <text x="194" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#1c1e2a">=</text>

        <!-- Fraction c/d -->
        <rect x="248" y="42" width="74" height="46" rx="9" fill="#ffffff" stroke="#e06d38" stroke-width="2" />
        <text x="285" y="71" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#c45624">c</text>
        <line x1="244" y1="104" x2="326" y2="104" stroke="#1c1e2a" stroke-width="2.4" />
        <rect x="248" y="118" width="74" height="46" rx="9" fill="#1c1e2a" />
        <text x="285" y="147" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">d</text>

        <text x="194" y="188" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblScale}:  c = k·a,  d = k·b</text>

        <!-- Right proof steps -->
        <rect x="386" y="22" width="328" height="182" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="406" y="38" width="288" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="550" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">(a / b) · (b · d) = (c / d) · (b · d)</text>

        <rect x="406" y="88" width="288" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="550" y="106" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${lblCross}</text>
        <text x="550" y="125" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">a · d = b · c</text>

        <rect x="406" y="144" width="288" height="44" rx="9" fill="#1c1e2a" />
        <text x="550" y="171" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">x = (b · c) / a</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'scientific-notation') {
    const title = isBg
      ? 'Структура на стандартния запис и нормализация'
      : 'Anatomy of scientific notation and normalization';
    const caption = isBg
      ? String.raw`Всяко положително число се разделя на значеща част $1 \le a < 10$ и порядък $10^n$. При умножение значещите части се умножават, а показателите се събират.`
      : String.raw`Every positive number separates cleanly into a significand $1 \le a < 10$ and a scale factor $10^n$. Multiplying combines significands and adds exponents.`;

    const lblSig = isBg ? 'Значеща част (1 ≤ a < 10)' : 'Significand (1 ≤ a < 10)';
    const lblOrd = isBg ? 'Порядък (цяло n)' : 'Order (integer n)';
    const lblNorm = isBg ? 'Нормализация при a·b ≥ 10' : 'Normalization when a·b ≥ 10';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Top left anatomy box -->
        <rect x="26" y="20" width="332" height="122" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="52" y="42" width="112" height="50" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="108" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#c45624">1.5</text>
        <text x="190" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#1c1e2a">·</text>
        <rect x="212" y="42" width="122" height="50" rx="10" fill="#1c1e2a" />
        <text x="273" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#ffffff">10¹¹</text>

        <text x="108" y="114" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${lblSig}</text>
        <text x="273" y="114" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#1c1e2a">${lblOrd}</text>

        <!-- Right multiplication & normalization -->
        <rect x="380" y="20" width="334" height="122" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="298" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="547" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">(3·10⁸) · (5·10²) = 15 · 10¹⁰</text>

        <rect x="398" y="82" width="298" height="46" rx="9" fill="#1c1e2a" />
        <text x="547" y="100" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${lblNorm}</text>
        <text x="547" y="119" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">15·10¹⁰ = (1.5·10¹)·10¹⁰ = 1.5·10¹¹</text>

        <!-- Bottom logarithmic scale bar -->
        <rect x="26" y="156" width="688" height="52" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="68" y1="180" x2="672" y2="180" stroke="#9ba0b0" stroke-width="2" />
        <circle cx="96" cy="180" r="4.5" fill="#1c1e2a" />
        <text x="96" y="199" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">${isBg ? '10⁻¹⁰ (атом)' : '10⁻¹⁰ (atom)'}</text>
        <circle cx="246" cy="180" r="4.5" fill="#1c1e2a" />
        <text x="246" y="199" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">${isBg ? '10⁰ (1 м)' : '10⁰ (1 m)'}</text>
        <circle cx="430" cy="180" r="4.5" fill="#1c1e2a" />
        <text x="430" y="199" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">${isBg ? '10⁷ (Земя)' : '10⁷ (Earth)'}</text>
        <circle cx="614" cy="180" r="5.5" fill="#e06d38" />
        <text x="614" y="199" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${isBg ? '10¹¹ (Слънце)' : '10¹¹ (Sun)'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'division-with-remainder') {
    const title = isBg
      ? 'Разлагане на делимото на равни групи и остатък'
      : 'Splitting a dividend into equal groups plus remainder';
    const caption = isBg
      ? String.raw`Всяко число $a$ се подрежда в $q$ пълни групи от по $b$ единици и един остатък $r < b$, а единствеността следва от $|r_2 - r_1| < b$.`
      : String.raw`Every dividend $a$ packs into $q$ full groups of size $b$ plus a single remainder $r < b$, and uniqueness follows from $|r_2 - r_1| < b$.`;

    const lblGroups = isBg ? '3 пълни групи по 5' : '3 full groups of 5';
    const lblRem = isBg ? 'остатък r = 2 < 5' : 'remainder r = 2 < 5';
    const lblUniq = isBg ? 'Единственост на q и r' : 'Uniqueness of q and r';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left grouping panel: 17 = 5*3 + 2 -->
        <rect x="26" y="20" width="356" height="186" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="204" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#171821">17 = 5 · 3 + 2</text>

        <rect x="44" y="66" width="84" height="44" rx="8" fill="#1c1e2a" />
        <text x="86" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">5</text>

        <rect x="136" y="66" width="84" height="44" rx="8" fill="#1c1e2a" />
        <text x="178" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">5</text>

        <rect x="228" y="66" width="84" height="44" rx="8" fill="#1c1e2a" />
        <text x="270" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">5</text>

        <rect x="320" y="66" width="44" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="342" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">+2</text>

        <!-- Bracket under 3 groups -->
        <line x1="46" y1="124" x2="310" y2="124" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="178" y="144" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${lblGroups}</text>
        <text x="296" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblRem}</text>
        <line x1="342" y1="114" x2="342" y2="164" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 3" />

        <!-- Right proof steps -->
        <rect x="400" y="20" width="314" height="186" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="557" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblUniq}</text>

        <rect x="418" y="56" width="278" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">b·(q₁ − q₂) = r₂ − r₁</text>

        <rect x="418" y="102" width="278" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="125" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">0 ≤ |r₂ − r₁| &lt; b  ⇒  r₂ − r₁ = 0</text>

        <rect x="418" y="148" width="278" height="42" rx="9" fill="#1c1e2a" />
        <text x="557" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">r₁ = r₂   и   q₁ = q₂</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'modular-arithmetic') {
    const title = isBg
      ? 'Часовник по модул 12 и правила за сравнения'
      : 'Modulo 12 clock circle and congruence rules';
    const caption = isBg
      ? String.raw`Числата с еднакъв остатък попадат в една и съща точка върху окръжността, затова можем да ги заместваме свободно при събиране и умножение.`
      : String.raw`Numbers sharing a remainder land on the same clock position, allowing seamless substitution under addition and multiplication.`;

    const lblClock = isBg ? '9 + 5 ≡ 2 (mod 12)' : '9 + 5 ≡ 2 (mod 12)';
    const lblCompat = isBg ? 'Съвместимост с + и ·' : 'Compatibility with + and ·';

    const cx = 196;
    const cy = 104;
    const rad = 60;
    const nums = [];
    for (let k = 0; k < 12; k++) {
      const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 12;
      const x = cx + Math.cos(ang) * rad;
      const y = cy + Math.sin(ang) * rad;
      const isStart = k === 9;
      const isEnd = k === 2;
      const fill = isEnd ? '#e06d38' : isStart ? '#1c1e2a' : '#ffffff';
      const stroke = isEnd ? '#e06d38' : isStart ? '#1c1e2a' : '#cfd3df';
      const txtFill = isEnd || isStart ? '#ffffff' : '#171821';
      nums.push(
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="${fill}" stroke="${stroke}" stroke-width="1.5" />` +
          `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${txtFill}">${k}</text>`
      );
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Left clock diagram -->
        <rect x="26" y="18" width="340" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="#d5d9e3" stroke-width="2" />
        <!-- Arc from 9 clockwise to 2 -->
        <path d="M 136 104 A 60 60 0 0 1 248.0 74.0" fill="none" stroke="#e06d38" stroke-width="3" stroke-dasharray="5 3" />
        ${nums.join('')}
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">+5</text>
        <text x="${cx}" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${lblClock}</text>

        <!-- Right proof steps -->
        <rect x="386" y="18" width="328" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="550" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblCompat}</text>

        <rect x="404" y="54" width="292" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="550" y="77" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">a = b + m·k,   c = d + m·l</text>

        <rect x="404" y="102" width="292" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="550" y="127" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">a + c ≡ b + d  (mod m)</text>

        <rect x="404" y="154" width="292" height="42" rx="9" fill="#1c1e2a" />
        <text x="550" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">a · c ≡ b · d  (mod m)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'percentages-and-means') {
    const title = isBg
      ? 'Проста срещу сложна лихва и неравенството на Бернули'
      : 'Simple vs compound growth and Bernoulli’s inequality';
    const caption = isBg
      ? String.raw`Простата лихва расте по права линия $1 + nr$, докато сложната се огъва нагоре по кривата $(1 + r)^n$, защото натрупаната лихва сама носи нова лихва.`
      : String.raw`Simple interest grows along the straight line $1 + nr$, while compound interest curves upward along $(1 + r)^n$ as earned interest generates more interest.`;

    const lblComp = isBg ? 'Сложна (1 + r)ⁿ' : 'Compound (1 + r)ⁿ';
    const lblSimp = isBg ? 'Проста 1 + nr' : 'Simple 1 + nr';
    const lblBonus1 = isBg ? 'лихва върху' : 'interest on';
    const lblBonus2 = isBg ? 'лихва' : 'interest';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left growth chart -->
        <rect x="26" y="20" width="350" height="186" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="60" y1="176" x2="352" y2="176" stroke="#9ba0b0" stroke-width="1.5" />
        <line x1="60" y1="184" x2="60" y2="38" stroke="#9ba0b0" stroke-width="1.5" />

        <!-- Shaded gap between compound curve and simple line -->
        <path d="M 60 156 Q 210 132 336 46 L 336 108 Z" fill="#fef3ec" />
        <!-- Simple linear line -->
        <line x1="60" y1="156" x2="336" y2="108" stroke="#1c1e2a" stroke-width="2.2" stroke-dasharray="5 4" />
        <!-- Compound curve -->
        <path d="M 60 156 Q 210 132 336 46" fill="none" stroke="#e06d38" stroke-width="2.8" stroke-linecap="round" />

        <text x="196" y="54" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#c45624">${lblComp}</text>
        <text x="242" y="138" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${lblSimp}</text>
        <text x="330" y="88" text-anchor="end" font-family="Manrope, sans-serif" font-size="9.5" font-weight="700" fill="#c45624">${lblBonus1}</text>
        <text x="330" y="100" text-anchor="end" font-family="Manrope, sans-serif" font-size="9.5" font-weight="700" fill="#c45624">${lblBonus2}</text>

        <!-- Right Bernoulli proof steps -->
        <rect x="396" y="20" width="318" height="186" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="414" y="36" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="60" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">(1 + r)² = 1 + 2r + r² &gt; 1 + 2r</text>

        <rect x="414" y="88" width="282" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(1+kr)(1+r) = 1 + (k+1)r + kr²</text>

        <rect x="414" y="146" width="282" height="44" rx="9" fill="#1c1e2a" />
        <text x="555" y="173" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">(1 + r)ⁿ &gt; 1 + n·r  (n ≥ 2)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'number-inequalities') {
    const title = isBg
      ? 'Геометричен и алгебричен смисъл на неравенството AM ≥ GM'
      : 'Geometric and algebraic proof of the AM-GM inequality';
    const caption = isBg
      ? String.raw`В полуокръжност с диаметър $a + b$ радиусът е средното аритметично $\frac{a+b}{2}$, а височината в точката на разделяне е средното геометрично $\sqrt{a \cdot b}$.`
      : String.raw`In a semicircle of diameter $a + b$, the radius equals the arithmetic mean $\frac{a+b}{2}$ while the altitude at the split point equals the geometric mean $\sqrt{a \cdot b}$.`;

    const lblRadius = isBg ? 'Радиус AM = (a+b)/2' : 'Radius AM = (a+b)/2';
    const lblAlt = isBg ? 'GM = √(ab)' : 'GM = √(ab)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left Thales semicircle: center (200, 174), radius 124 -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <path d="M 76 174 A 124 124 0 0 1 324 174" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" />
        <!-- Diameter split into a (left, 180px) and b (right, 68px) -> split at x = 256 -->
        <line x1="76" y1="174" x2="256" y2="174" stroke="#1c1e2a" stroke-width="3" />
        <line x1="256" y1="174" x2="324" y2="174" stroke="#e06d38" stroke-width="3" />

        <!-- Altitude GM at x = 256: dx = 56, h = sqrt(124^2 - 56^2) = 110.6 -> y = 63.4 -->
        <line x1="256" y1="174" x2="256" y2="63.4" stroke="#e06d38" stroke-width="2.8" />
        <!-- Radius AM from center (200,174) to top (200,50) -->
        <line x1="200" y1="174" x2="200" y2="50" stroke="#1c1e2a" stroke-width="2" stroke-dasharray="4 3" />

        <circle cx="200" cy="174" r="4" fill="#1c1e2a" />
        <circle cx="256" cy="174" r="4.5" fill="#e06d38" />
        <circle cx="256" cy="63.4" r="4.5" fill="#e06d38" />

        <text x="142" y="114" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Радиус' : 'Radius'}</text>
        <text x="142" y="129" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">AM = (a+b)/2</text>
        <text x="296" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${lblAlt}</text>
        <text x="166" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a</text>
        <text x="290" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">b</text>

        <!-- Right algebraic proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">(√a − √b)² ≥ 0</text>

        <rect x="416" y="82" width="280" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">a − 2√(ab) + b ≥ 0</text>

        <rect x="416" y="130" width="280" height="60" rx="9" fill="#1c1e2a" />
        <text x="556" y="155" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">(a + b) / 2 ≥ √(a · b)</text>
        <text x="556" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">AM = GM  ⇔  a = b</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'congruent-triangles') {
    const title = isBg
      ? 'Доказателство за равнобедрения триъгълник по I признак (СУС)'
      : 'SAS congruence proof for an isosceles triangle';
    const caption = isBg
      ? String.raw`Ъглополовящата $CD$ разделя равнобедрения $\triangle ABC$ на два еднакви триъгълника $\triangle ACD \cong \triangle BCD$, откъдето $\angle A = \angle B$, $AD = BD$ и $CD \perp AB$.`
      : String.raw`The angle bisector $CD$ splits isosceles $\triangle ABC$ into two congruent triangles $\triangle ACD \cong \triangle BCD$, yielding $\angle A = \angle B$, $AD = BD$, and $CD \perp AB$.`;

    const lblBisector = isBg ? 'обща страна CD' : 'shared side CD';
    const lblSas = isBg ? '△ACD ≅ △BCD (I признак)' : '△ACD ≅ △BCD (SAS)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left isosceles triangle diagram -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="196,42 86,184 306,184" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
        <polygon points="196,42 196,184 306,184" fill="#fef3ec" opacity="0.65" />
        <line x1="196" y1="42" x2="196" y2="184" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
        <!-- Right angle marker at D -->
        <polyline points="196,170 210,170 210,184" fill="none" stroke="#e06d38" stroke-width="1.8" />
        <!-- Equal leg tick marks on CA and CB -->
        <line x1="133" y1="108" x2="147" y2="118" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="259" y1="108" x2="245" y2="118" stroke="#1c1e2a" stroke-width="2.2" />
        <!-- Equal base half ticks AD = BD -->
        <line x1="138" y1="178" x2="138" y2="190" stroke="#c45624" stroke-width="2" />
        <line x1="144" y1="178" x2="144" y2="190" stroke="#c45624" stroke-width="2" />
        <line x1="248" y1="178" x2="248" y2="190" stroke="#c45624" stroke-width="2" />
        <line x1="254" y1="178" x2="254" y2="190" stroke="#c45624" stroke-width="2" />
        <!-- Base angle arcs -->
        <path d="M 108 184 A 22 22 0 0 0 99 167" fill="none" stroke="#e06d38" stroke-width="2" />
        <path d="M 284 184 A 22 22 0 0 1 293 167" fill="none" stroke="#e06d38" stroke-width="2" />

        <text x="196" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">C</text>
        <text x="72" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">A</text>
        <text x="320" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">B</text>
        <text x="196" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">D</text>
        <rect x="144" y="126" width="104" height="22" rx="6" fill="#ffffff" stroke="#f3c4ab" stroke-width="1.2" />
        <text x="196" y="140" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${lblBisector}</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">CA = CB,  CD = CD,  ∠ACD = ∠BCD</text>

        <rect x="416" y="86" width="280" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">${lblSas}</text>

        <rect x="416" y="136" width="280" height="56" rx="9" fill="#1c1e2a" />
        <text x="556" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">∠A = ∠B,   AD = BD</text>
        <text x="556" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#cfd3df">∠ADC = ∠BDC = 90° (CD ⊥ AB)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'quadrilaterals') {
    const title = isBg
      ? 'Разрязване на успоредник по диагонала на два еднакви триъгълника'
      : 'Splitting a parallelogram along a diagonal into two congruent triangles';
    const caption = isBg
      ? String.raw`Диагоналът $AC$ образува равни кръстни ъгли при успоредните страни и доказва $\triangle ABC \cong \triangle CDA$, а пресечната точка $O$ разполовява и двата диагонала.`
      : String.raw`Diagonal $AC$ forms equal alternate interior angles between parallel sides, proving $\triangle ABC \cong \triangle CDA$ and showing intersection $O$ bisects both diagonals.`;

    const lblAsa = isBg ? '△ABC ≅ △CDA (II признак)' : '△ABC ≅ △CDA (ASA)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left parallelogram diagram -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="74,174 260,174 322,56 136,56" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
        <polygon points="74,174 260,174 322,56" fill="#fef3ec" opacity="0.6" />
        <!-- Diagonals AC and BD -->
        <line x1="74" y1="174" x2="322" y2="56" stroke="#e06d38" stroke-width="2.5" />
        <line x1="260" y1="174" x2="136" y2="56" stroke="#626778" stroke-width="1.8" stroke-dasharray="5 3" />
        <circle cx="198" cy="115" r="4.5" fill="#e06d38" />

        <text x="64" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">A</text>
        <text x="272" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">B</text>
        <text x="334" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">C</text>
        <text x="124" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">D</text>
        <text x="198" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">O</text>
        <text x="166" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#626778">AB <tspan class="mm-sym-par">∥</tspan> CD,   AD <tspan class="mm-sym-par">∥</tspan> BC</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">∠BAC = ∠DCA,   ∠BCA = ∠DAC</text>

        <rect x="416" y="86" width="280" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">${lblAsa}</text>

        <rect x="416" y="136" width="280" height="56" rx="9" fill="#1c1e2a" />
        <text x="556" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">AB = CD,   AD = BC</text>
        <text x="556" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#cfd3df">OA = OC,   OB = OD</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'circle-equation') {
    const title = isBg
      ? 'Извеждане на уравнението на окръжност чрез Питагоровата теорема'
      : 'Deriving the circle equation from the Pythagorean theorem';
    const caption = isBg
      ? String.raw`Всяка точка $M(x, y)$ от окръжността образува с центъра $O(a, b)$ правоъгълен триъгълник с катети $|x - a|$, $|y - b|$ и хипотенуза $R$.`
      : String.raw`Every point $M(x, y)$ on the circle forms a right triangle with center $O(a, b)$ having legs $|x - a|$, $|y - b|$ and hypotenuse $R$.`;

    const lblPos = isBg ? 'd < R вътре · d = R на · d > R вън' : 'd < R inside · d = R on · d > R out';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left coordinate circle diagram -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Circle interior fill first so axes & projections stay crisp -->
        <circle cx="204" cy="112" r="62" fill="#ffffff" />
        <!-- Coordinate axes with crisp arrowheads -->
        <line x1="56" y1="184" x2="352" y2="184" stroke="#626778" stroke-width="1.5" />
        <polygon points="356,184 347,180 347,188" fill="#626778" />
        <line x1="78" y1="196" x2="78" y2="32" stroke="#626778" stroke-width="1.5" />
        <polygon points="78,27 74,36 82,36" fill="#626778" />
        <text x="362" y="188" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x</text>
        <text x="66" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>
        <text x="65" y="197" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">O</text>

        <!-- Dashed projections of center (a, b) to axes -->
        <line x1="204" y1="112" x2="204" y2="184" stroke="#b8bece" stroke-width="1.2" stroke-dasharray="3 3" />
        <line x1="78" y1="112" x2="204" y2="112" stroke="#b8bece" stroke-width="1.2" stroke-dasharray="3 3" />
        <text x="204" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">a</text>
        <text x="68" y="116" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">b</text>

        <!-- Right triangle from O(204, 112) to M(254, 75) -->
        <polygon points="204,112 254,112 254,75" fill="#fef3ec" />
        <circle cx="204" cy="112" r="62" fill="none" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="204" y1="112" x2="254" y2="112" stroke="#1c1e2a" stroke-width="2" />
        <line x1="254" y1="112" x2="254" y2="75" stroke="#1c1e2a" stroke-width="2" />
        <line x1="204" y1="112" x2="254" y2="75" stroke="#e06d38" stroke-width="2.8" />
        <polyline points="244,112 244,102 254,102" fill="none" stroke="#626778" stroke-width="1.4" />

        <circle cx="204" cy="112" r="4" fill="#1c1e2a" />
        <circle cx="254" cy="75" r="4.5" fill="#e06d38" />

        <text x="194" y="106" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">C(a, b)</text>
        <text x="266" y="70" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">M(x, y)</text>
        <text x="223" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">R</text>
        <text x="229" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">|x−a|</text>
        <text x="282" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">|y−b|</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">|OM| = √((x − a)² + (y − b)²) = R</text>

        <rect x="416" y="84" width="280" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">(x − a)² + (y − b)² = R²</text>

        <rect x="416" y="140" width="280" height="52" rx="9" fill="#1c1e2a" />
        <text x="556" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">x² + y² + Dx + Ey + F = 0</text>
        <text x="556" y="181" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${lblPos}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'law-of-cosines-and-sines') {
    const title = isBg
      ? 'Координатно доказателство на косинусовата и синусовата теорема'
      : 'Coordinate proof of the Law of Cosines and Law of Sines';
    const caption = isBg
      ? String.raw`Поставяме $A(0, 0)$, $B(c, 0)$ и $C(b\cos\alpha,\, b\sin\alpha)$. Разстоянието $|BC| = a$ дава косинусовата теорема, а лицето $2S = bc\sin\alpha = ab\sin\gamma$ води до синусовата теорема.`
      : String.raw`Placing $A(0, 0)$, $B(c, 0)$, and $C(b\cos\alpha,\, b\sin\alpha)$, distance $|BC| = a$ yields the Law of Cosines while area $2S = bc\sin\alpha = ab\sin\gamma$ yields the Law of Sines.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left coordinate triangle: A bottom-left, B bottom-right, C top -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Triangle A(74, 174), B(304, 174), C(154, 62) -->
        <polygon points="74,174 304,174 154,62" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="154" y1="62" x2="304" y2="174" stroke="#e06d38" stroke-width="2.8" />
        <!-- Altitude h = b sin α -->
        <line x1="154" y1="62" x2="154" y2="174" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
        <polyline points="154,162 166,162 166,174" fill="none" stroke="#e06d38" stroke-width="1.5" />
        <!-- Angle arc alpha at A -->
        <path d="M 102 174 A 28 28 0 0 0 96 157" fill="none" stroke="#1c1e2a" stroke-width="1.8" />

        <text x="62" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A</text>
        <text x="312" y="180" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">B(c,0)</text>
        <text x="154" y="47" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">C(b cos α, b sin α)</text>
        <text x="112" y="168" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">α</text>
        <text x="102" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">b</text>
        <text x="242" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">a</text>
        <text x="163" y="128" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">b sin α</text>
        <text x="114" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">b cos α</text>
        <text x="230" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">c − b cos α</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.8" font-weight="700" fill="#171821">a² = (c − b cos α)² + (b sin α)²</text>

        <rect x="416" y="84" width="280" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">c² = a² + b² − 2ab cos γ</text>

        <rect x="416" y="140" width="280" height="52" rx="9" fill="#1c1e2a" />
        <text x="556" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.8" font-weight="700" fill="#ffffff">a / sin α = b / sin β = c / sin γ = 2R</text>
        <text x="556" y="181" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">S = (1/2) a b sin γ</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'circle-angles-and-tangents') {
    const title = isBg
      ? 'Доказателство на теоремата за вписания ъгъл (β = α / 2)'
      : 'Proof of the inscribed angle theorem (β = α / 2)';
    const caption = isBg
      ? String.raw`В равнобедрения триъгълник $\triangle AOC$ ($OA = OC = R$) двата ъгъла при основата са равни на $\beta$, а централният $\angle AOB$ е външен ъгъл, затова $\angle AOB = 2\beta$.`
      : String.raw`In isosceles $\triangle AOC$ ($OA = OC = R$), both base angles equal $\beta$, and central angle $\angle AOB$ is the exterior angle, giving $\angle AOB = 2\beta$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left circle inscribed angle diagram: center O(200, 114), R=76 -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <circle cx="200" cy="114" r="76" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" />
        <!-- Diameter CB horizontal: C(124, 114), B(276, 114), A at -60deg: (238, 48.2) -->
        <polygon points="124,114 200,114 238,48.2" fill="#fef3ec" opacity="0.8" />
        <!-- Highlight arc AB -->
        <path d="M 238 48.2 A 76 76 0 0 1 276 114" fill="none" stroke="#e06d38" stroke-width="3.2" />
        <line x1="124" y1="114" x2="276" y2="114" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="124" y1="114" x2="238" y2="48.2" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="200" y1="114" x2="238" y2="48.2" stroke="#e06d38" stroke-width="2.4" />
        <!-- Central angle arc 2beta -->
        <path d="M 224 114 A 24 24 0 0 0 212 93.2" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <!-- Inscribed angle arc beta -->
        <path d="M 150 114 A 26 26 0 0 0 146.5 101" fill="none" stroke="#1c1e2a" stroke-width="2" />

        <circle cx="200" cy="114" r="4" fill="#1c1e2a" />
        <circle cx="124" cy="114" r="4" fill="#1c1e2a" />
        <circle cx="276" cy="114" r="4" fill="#1c1e2a" />
        <circle cx="238" cy="48.2" r="4.5" fill="#e06d38" />

        <text x="110" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">C</text>
        <text x="290" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">B</text>
        <text x="246" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">A</text>
        <text x="200" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">O</text>
        <text x="162" y="106" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">β</text>
        <text x="226" y="103" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">2β</text>
        <text x="164" y="130" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">R</text>
        <text x="210" y="76" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">R</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">OA = OC = R  ⇒  ∠OAC = ∠OCA = β</text>

        <rect x="416" y="84" width="280" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">∠AOB = β + β = 2β</text>

        <rect x="416" y="136" width="280" height="56" rx="9" fill="#1c1e2a" />
        <text x="556" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">∠ACB = (1/2) ∠AOB</text>
        <text x="556" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">∠AOB = 180°  ⇒  ∠ACB = 90°</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'solid-geometry-and-volumes') {
    const title = isBg
      ? 'Принцип на Кавалиери и теорема на Архимед (1 : 2 : 3)'
      : 'Cavalieri’s principle and Archimedes’ 1 : 2 : 3 volume theorem';
    const caption = isBg
      ? String.raw`На всяка височина $y$ кръговото сечение на полукълбото $\pi(r^2 - y^2)$ има точно същото лице като пръстена в цилиндъра без конуса, откъдето $V_{\text{сфера}} = \frac{4}{3}\pi r^3$.`
      : String.raw`At every height $y$, the hemisphere’s circular slice $\pi(r^2 - y^2)$ matches the ring left in the carved cylinder, giving $V_{\text{sphere}} = \frac{4}{3}\pi r^3$.`;

    const lblCone = isBg ? 'Конус (1)' : 'Cone (1)';
    const lblSphere = isBg ? 'Кълбо (2)' : 'Sphere (2)';
    const lblCyl = isBg ? 'Цилиндър (3)' : 'Cylinder (3)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left 3 solids side-by-side: height h = 2r = 104, r = 52 -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />

        <!-- Cone -->
        <polygon points="88,58 50,162 126,162" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" stroke-linejoin="round" />
        <ellipse cx="88" cy="162" rx="38" ry="10" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="88" y="192" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#1c1e2a">${lblCone}</text>

        <!-- Sphere -->
        <circle cx="202" cy="110" r="52" fill="#fef3ec" stroke="#e06d38" stroke-width="2.4" />
        <ellipse cx="202" cy="110" rx="52" ry="14" fill="none" stroke="#e06d38" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="202" y="192" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${lblSphere}</text>

        <!-- Cylinder -->
        <rect x="278" y="58" width="76" height="104" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <ellipse cx="316" cy="58" rx="38" ry="10" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.8" />
        <ellipse cx="316" cy="162" rx="38" ry="10" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="316" y="192" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#1c1e2a">${lblCyl}</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">S(y) = π(r² − y²) = πr² − πy²</text>

        <rect x="416" y="84" width="280" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">V = (4/3)πr³,   S = 4πr²</text>

        <rect x="416" y="136" width="280" height="56" rx="9" fill="#1c1e2a" />
        <text x="556" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">(2/3)πr³ : (4/3)πr³ : 2πr³</text>
        <text x="556" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#cfd3df">1  :  2  :  3</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'vectors-in-the-plane') {
    const title = isBg
      ? 'Извеждане на скаларното произведение чрез косинусовата теорема'
      : 'Deriving the dot product formula via the Law of Cosines';
    const caption = isBg
      ? String.raw`Векторите $\vec{u}$, $\vec{v}$ и разликата $\vec{u} - \vec{v}$ образуват триъгълник: сравняването на $|\vec{u} - \vec{v}|^2$ по координати и по косинусовата теорема дава $x_1 x_2 + y_1 y_2 = |\vec{u}||\vec{v}|\cos\theta$.`
      : String.raw`Vectors $\vec{u}$, $\vec{v}$, and $\vec{u} - \vec{v}$ form a triangle: matching $|\vec{u} - \vec{v}|^2$ in coordinates against the Law of Cosines yields $x_1 x_2 + y_1 y_2 = |\vec{u}||\vec{v}|\cos\theta$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left vector triangle -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Origin O(86, 176), u -> (290, 146), v -> (184, 58) -->
        <polygon points="86,176 290,146 184,58" fill="#fef3ec" opacity="0.65" />
        <!-- Coordinate axes with crisp arrowheads -->
        <line x1="56" y1="176" x2="348" y2="176" stroke="#626778" stroke-width="1.5" />
        <polygon points="353,176 344,172 344,180" fill="#626778" />
        <line x1="86" y1="196" x2="86" y2="34" stroke="#626778" stroke-width="1.5" />
        <polygon points="86,29 82,38 90,38" fill="#626778" />
        <text x="360" y="180" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x</text>
        <text x="74" y="37" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>

        <line x1="86" y1="176" x2="283" y2="147" stroke="#1c1e2a" stroke-width="2.6" />
        <polygon points="291,146 280,143 282,152" fill="#1c1e2a" />
        <line x1="86" y1="176" x2="179" y2="64" stroke="#1c1e2a" stroke-width="2.6" />
        <polygon points="184,58 174,63 181,69" fill="#1c1e2a" />
        <line x1="184" y1="58" x2="290" y2="146" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
        <!-- Angle arc theta -->
        <path d="M 122 170 A 36 36 0 0 0 109 148" fill="none" stroke="#e06d38" stroke-width="2.2" />

        <circle cx="86" cy="176" r="3.8" fill="#1c1e2a" />

        <text x="72" y="191" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">O</text>
        <text x="128" y="156" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">θ</text>
        <text x="206" y="170" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">u = (x₁, y₁)</text>
        <text x="194" y="56" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">v = (x₂, y₂)</text>
        <text x="254" y="92" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">u − v</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">|u − v|² = |u|² + |v|² − 2|u||v|cos θ</text>

        <rect x="416" y="84" width="280" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">u · v = x₁x₂ + y₁y₂ = |u||v|cos θ</text>

        <rect x="416" y="136" width="280" height="56" rx="9" fill="#1c1e2a" />
        <text x="556" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">u ⊥ v  ⇔  x₁x₂ + y₁y₂ = 0</text>
        <text x="556" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">cos θ = (u · v) / (|u| · |v|)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'trigonometric-identities') {
    const title = isBg
      ? 'Доказателство на cos(α − β) и sin(α + β) на единичната окръжност'
      : 'Unit-circle proof of cos(α − β) and sin(α + β)';
    const caption = isBg
      ? String.raw`Единичните вектори $\vec{u} = (\cos\alpha, \sin\alpha)$ и $\vec{v} = (\cos\beta, \sin\beta)$ сключват ъгъл $\alpha - \beta$, затова скаларното им произведение дава директно $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`
      : String.raw`Unit vectors $\vec{u} = (\cos\alpha, \sin\alpha)$ and $\vec{v} = (\cos\beta, \sin\beta)$ span angle $\alpha - \beta$, so their dot product immediately yields $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left unit circle: center (174, 118), R = 68 -->
        <rect x="26" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Translucent disk fill first so full continuous axes pass cleanly through the origin -->
        <circle cx="174" cy="118" r="68" fill="#ffffff" />
        <!-- Translucent angle sector between beta=24deg and alpha=72deg -->
        <path d="M 174 118 L 236.1 90.3 A 68 68 0 0 0 195.0 53.3 Z" fill="#fef3ec" />
        <!-- Continuous Cartesian coordinate axes with arrowheads, ticks, and x / y / O labels -->
        <line x1="76" y1="118" x2="278" y2="118" stroke="#626778" stroke-width="1.5" />
        <polygon points="284,118 275,114 275,122" fill="#626778" />
        <line x1="174" y1="198" x2="174" y2="34" stroke="#626778" stroke-width="1.5" />
        <polygon points="174,28 170,37 178,37" fill="#626778" />
        <text x="290" y="122" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x</text>
        <text x="163" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>
        <text x="161" y="132" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">O</text>
        <!-- Unit tick marks & labels (1, -1) -->
        <line x1="242" y1="114" x2="242" y2="122" stroke="#626778" stroke-width="1.3" />
        <text x="249" y="133" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">1</text>
        <line x1="106" y1="114" x2="106" y2="122" stroke="#626778" stroke-width="1.3" />
        <text x="90" y="133" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">−1</text>
        <line x1="170" y1="50" x2="178" y2="50" stroke="#626778" stroke-width="1.3" />
        <text x="162" y="45" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">1</text>
        <!-- Unit circle rim drawn cleanly over axes -->
        <circle cx="174" cy="118" r="68" fill="none" stroke="#1c1e2a" stroke-width="2" />

        <!-- Angle arc alpha - beta -->
        <path d="M 201.4 105.8 A 30 30 0 0 0 183.3 89.5" fill="none" stroke="#e06d38" stroke-width="1.8" />
        <!-- Unit vector v (beta=24deg -> 236.1, 90.3) and u (alpha=72deg -> 195.0, 53.3) with arrowheads -->
        <line x1="174" y1="118" x2="230.2" y2="92.9" stroke="#1c1e2a" stroke-width="2.4" />
        <polygon points="236.1,90.3 226.4,90.1 229.8,97.5" fill="#1c1e2a" />
        <line x1="174" y1="118" x2="192.9" y2="59.6" stroke="#e06d38" stroke-width="2.5" />
        <polygon points="195.0,53.3 188.2,60.5 196.1,63.0" fill="#e06d38" />
        <circle cx="174" cy="118" r="3.5" fill="#1c1e2a" />

        <text x="246" y="88" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">v(cos β, sin β)</text>
        <text x="204" y="45" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">u(cos α, sin α)</text>
        <text x="209" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">α−β</text>
        <text x="122" y="160" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">R = 1</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="316" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="280" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">cos(α − β) = cos α cos β + sin α sin β</text>

        <rect x="416" y="84" width="280" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">sin(α + β) = sin α cos β + cos α sin β</text>

        <rect x="416" y="136" width="280" height="56" rx="9" fill="#1c1e2a" />
        <text x="556" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">sin 2α = 2 sin α cos α</text>
        <text x="556" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#cfd3df">cos 2α = cos²α − sin²α</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'polynomials-and-identities') {
    const title = isBg
      ? 'Геометрично доказателство на (a + b)² и a² − b²'
      : 'Geometric proof of (a + b)² and a² − b²';
    const caption = isBg
      ? String.raw`Вляво квадрат със страна $a + b$ се разпада точно на $a^2 + 2ab + b^2$. Вдясно изрязването на квадрат $b^2$ от $a^2$ образува правоъгълник със страни $a + b$ и $a - b$.`
      : String.raw`Left: a square of side $a + b$ splits cleanly into $a^2 + 2ab + b^2$. Right: removing $b^2$ from $a^2$ rearranges into a rectangle of sides $a + b$ and $a - b$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left panel: (a+b)^2 -->
        <rect x="24" y="18" width="334" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="191" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">(a + b)² = a² + 2ab + b²</text>
        <!-- Square at (116, 54), size 136 = 94 (a) + 42 (b) -->
        <rect x="116" y="54" width="94" height="94" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <rect x="210" y="54" width="42" height="94" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <rect x="116" y="148" width="94" height="42" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <rect x="210" y="148" width="42" height="42" fill="#1c1e2a" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="163" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">a²</text>
        <text x="231" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">ab</text>
        <text x="163" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">ab</text>
        <text x="231" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">b²</text>
        <text x="104" y="104" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">a</text>
        <text x="104" y="173" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">b</text>

        <!-- Right panel: a^2 - b^2 = (a-b)(a+b) -->
        <rect x="382" y="18" width="334" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="549" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">a² − b² = (a − b)(a + b)</text>
        <!-- Rearranged rectangle width a+b = 190 (130+60), height a-b = 70 -->
        <rect x="444" y="76" width="130" height="70" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <rect x="574" y="76" width="60" height="70" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="509" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">a(a − b)</text>
        <text x="604" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">b(a−b)</text>
        <text x="539" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a + b</text>
        <text x="434" y="115" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">a−b</text>
        <rect x="444" y="162" width="190" height="30" rx="7" fill="#1c1e2a" />
        <text x="539" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">S = (a − b)(a + b)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'algebraic-inequalities') {
    const title = isBg
      ? 'Знаци на квадратния тричлен a(x − x₁)(x − x₂) по интервали'
      : 'Sign chart of a quadratic a(x − x₁)(x − x₂) across intervals';
    const caption = isBg
      ? String.raw`При $a > 0$ параболата пресича оста $Ox$ в корените $x_1$ и $x_2$: над оста (знак $+$) е в крайните интервали, а под оста (знак $-$) е между корените.`
      : String.raw`For $a > 0$, the parabola crosses the $x$-axis at roots $x_1$ and $x_2$: it stays above ($+$) outside the roots and dips below ($-$) between them.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left parabola + number line -->
        <rect x="24" y="18" width="368" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Ox axis at y=126 -->
        <line x1="48" y1="126" x2="368" y2="126" stroke="#1c1e2a" stroke-width="1.8" />
        <!-- Highlighted outer rays in orange -->
        <line x1="52" y1="126" x2="148" y2="126" stroke="#e06d38" stroke-width="4.5" />
        <line x1="268" y1="126" x2="364" y2="126" stroke="#e06d38" stroke-width="4.5" />
        <!-- Parabola curve crossing at x=148 and x=268, vertex at (208, 174) -->
        <path d="M 102 36 Q 208 290 314 36" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <circle cx="148" cy="126" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="268" cy="126" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
        <text x="148" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x₁</text>
        <text x="268" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x₂</text>
        <text x="92" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">+</text>
        <text x="208" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#626778">−</text>
        <text x="324" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">+</text>

        <!-- Right sign-table summary -->
        <rect x="410" y="18" width="306" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="428" y="34" width="270" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="563" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">f(x) = a(x − x₁)(x − x₂)</text>
        <rect x="428" y="82" width="270" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="563" y="101" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">x &lt; x₁: (−)(−) = +</text>
        <text x="563" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">x &gt; x₂: (+)(+) = +</text>
        <rect x="428" y="138" width="270" height="54" rx="9" fill="#1c1e2a" />
        <text x="563" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">x₁ &lt; x &lt; x₂: (+)(−) = −</text>
        <text x="563" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">(+)   |   (−)   |   (+)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'sequences-and-progressions') {
    const title = isBg
      ? 'Сдвояване на Гаус и телескопично съкращаване на прогресии'
      : 'Gauss pairing and telescoping cancellation of progressions';
    const caption = isBg
      ? String.raw`Вляво обръщането на аритметичната сума образува $n$ еднакви двойки със сбор $a_1 + a_n$. Вдясно умножението по $q$ и изваждането унищожават всички вътрешни членове.`
      : String.raw`Left: reversing an arithmetic sum produces $n$ identical pairs of $a_1 + a_n$. Right: multiplying by $q$ and subtracting cancels every middle term.`;

    const lblArith = isBg ? 'Аритметична прогресия (Гаус)' : 'Arithmetic progression (Gauss)';
    const lblGeo = isBg ? 'Геометрична прогресия' : 'Geometric progression';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left panel: Gauss pairing -->
        <rect x="24" y="18" width="334" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="191" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblArith}</text>
        <rect x="44" y="56" width="294" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="191" y="77" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Sₙ =  a₁  + (a₁+d) + … +  aₙ</text>
        <rect x="44" y="96" width="294" height="32" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="191" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Sₙ =  aₙ  + (aₙ−d) + … +  a₁</text>
        <rect x="44" y="142" width="294" height="50" rx="9" fill="#1c1e2a" />
        <text x="191" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">2Sₙ = n · (a₁ + aₙ)</text>
        <text x="191" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#cfd3df">Sₙ = n · (a₁ + aₙ) / 2</text>

        <!-- Right panel: Geometric telescoping -->
        <rect x="382" y="18" width="334" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="549" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${lblGeo}</text>
        <rect x="402" y="56" width="294" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="549" y="77" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a"> qSₙ =   a₁q + … + a₁qⁿ⁻¹ + a₁qⁿ</text>
        <rect x="402" y="96" width="294" height="32" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="549" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">− Sₙ = a₁ + a₁q + … + a₁qⁿ⁻¹</text>
        <rect x="402" y="142" width="294" height="50" rx="9" fill="#1c1e2a" />
        <text x="549" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">(q − 1)Sₙ = a₁(qⁿ − 1)</text>
        <text x="549" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#cfd3df">Sₙ = a₁(qⁿ − 1) / (q − 1)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'determinants-and-inverses') {
    const title = isBg
      ? 'Детерминанта 2×2 като лице на успоредник и обратна матрица'
      : '2×2 Determinant as parallelogram area and matrix inverse';
    const caption = isBg
      ? String.raw`Стълбовете $(a, c)$ и $(b, d)$ преобразуват единичния квадрат в успоредник с ориентирано лице $ad - bc = \det(A)$. Когато това лице е ненулево, съществува обратната матрица $A^{-1}$.`
      : String.raw`Columns $(a, c)$ and $(b, d)$ map the unit square onto a parallelogram of signed area $ad - bc = \det(A)$. Whenever this area is nonzero, the inverse $A^{-1}$ exists.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left geometric transformation -->
        <rect x="24" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="68" y1="176" x2="348" y2="176" stroke="#b8bece" stroke-width="1.4" />
        <line x1="88" y1="194" x2="88" y2="34" stroke="#b8bece" stroke-width="1.4" />
        <!-- Unit square dashed -->
        <rect x="88" y="128" width="48" height="48" fill="#ffffff" stroke="#8d93a5" stroke-width="1.6" stroke-dasharray="4 3" />
        <!-- Transformed parallelogram: (88,176) -> (232,148) -> (284,66) -> (140,94) -->
        <polygon points="88,176 232,148 284,66 140,94" fill="#fef3ec" fill-opacity="0.85" stroke="#e06d38" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="88" y1="176" x2="232" y2="148" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="88" y1="176" x2="140" y2="94" stroke="#4f566b" stroke-width="2.4" />
        <circle cx="88" cy="176" r="3.8" fill="#1c1e2a" />
        <text x="190" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">S = |ad − bc|</text>
        <text x="242" y="156" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">(a, c)</text>
        <text x="132" y="86" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">(b, d)</text>

        <!-- Right algebraic proof steps -->
        <rect x="394" y="18" width="322" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="34" width="286" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">det(A) = a·d − b·c</text>
        <rect x="412" y="84" width="286" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">A · adj(A) = det(A) · I₂</text>
        <rect x="412" y="136" width="286" height="56" rx="9" fill="#1c1e2a" />
        <text x="555" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">det(A) ≠ 0  ⇔  ∃ A⁻¹</text>
        <text x="555" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">A⁻¹ = adj(A) / det(A)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'rational-and-radical-equations') {
    const title = isBg
      ? 'Еквивалентен преход при √f(x) = g(x) и произход на излишните корени'
      : 'Exact equivalence for √f(x) = g(x) and origin of extraneous roots';
    const caption = isBg
      ? String.raw`Повдигането на квадрат слива горния клон $y = +\sqrt{x + 3}$ с долния $y = -\sqrt{x + 3}$. Правата $y = x + 1$ пресича горния клон при истинския корен $x = 1$ и долния при излишния $x = -2$.`
      : String.raw`Squaring merges the upper branch $y = +\sqrt{x + 3}$ with the lower branch $y = -\sqrt{x + 3}$. The line $y = x + 1$ hits the upper branch at the valid root $x = 1$ and the lower branch at the extraneous root $x = -2$.`;
    const lblTrue = isBg ? 'Истински корен (1, 2)' : 'Valid root (1, 2)';
    const lblExt = isBg ? 'Излишен (−2, −1)' : 'Extraneous (−2, −1)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left graph panel -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="48" y1="126" x2="356" y2="126" stroke="#b8bece" stroke-width="1.4" />
        <line x1="210" y1="30" x2="210" y2="196" stroke="#b8bece" stroke-width="1.4" />
        <!-- Upper branch y = +sqrt(x+3): x=-3 at 90, x=0 at 210, x=2 at 290; scale x:40px, y:30px -->
        <path d="M 90 126 Q 116 86, 170 76 T 310 58" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
        <!-- Lower dashed branch y = -sqrt(x+3) -->
        <path d="M 90 126 Q 116 166, 170 176 T 310 194" fill="none" stroke="#8d93a5" stroke-width="2" stroke-dasharray="5 4" />
        <!-- Line y = x + 1: (-3,-2)->(90,186), (2,3)->(290,36) -->
        <line x1="88" y1="188" x2="292" y2="35" stroke="#e06d38" stroke-width="2.2" />
        <!-- Valid intersection (1, 2) -> (250, 66) -->
        <circle cx="250" cy="66" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
        <rect x="108" y="30" width="142" height="20" rx="5" fill="#ffffff" stroke="#f3c4ab" stroke-width="1.1" />
        <text x="179" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.2" font-weight="700" fill="#c45624">${lblTrue}</text>
        <!-- Extraneous intersection (-2, -1) -> (130, 156) -->
        <circle cx="130" cy="156" r="5.5" fill="#ffffff" stroke="#8d93a5" stroke-width="2.2" />
        <rect x="142" y="150" width="118" height="20" rx="5" fill="#ffffff" stroke="#d5dae4" stroke-width="1.1" />
        <text x="201" y="164" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.2" font-weight="700" fill="#626778">${lblExt}</text>
        <text x="296" y="76" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">+√(x+3)</text>
        <text x="290" y="186" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#8d93a5">−√(x+3)</text>

        <!-- Right equivalence panel -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">√f(x) = g(x)</text>
        <rect x="416" y="84" width="282" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="104" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">⇔  g(x) ≥ 0  ∧  f(x) = g(x)²</text>
        <text x="557" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#626778">${isBg ? 'f(x) = g(x)² ≥ 0 (автом.)' : 'f(x) = g(x)² ≥ 0 (auto)'}</text>
        <rect x="416" y="140" width="282" height="52" rx="9" fill="#1c1e2a" />
        <text x="557" y="163" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">g(x) ≥ 0 ⇒ |g(x)| = g(x)</text>
        <text x="557" y="181" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">g(x) &lt; 0 ⇒ −√f(x) = g(x)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'exponential-and-logarithmic-equations') {
    const title = isBg
      ? 'Монотонност и взаимна обратимост на y = aˣ и y = logₐ(x)'
      : 'Monotonicity and exact inverse symmetry of y = aˣ and y = logₐ(x)';
    const caption = isBg
      ? String.raw`Графиките на $y = a^x$ и $y = \log_a x$ са симетрични спрямо правата $y = x$. Тъй като $y = a^x > 0$ е строго монотонна, всяка хоризонтална права $y = b > 0$ я пресича в точно една точка $x = \log_a b$.`
      : String.raw`The curves $y = a^x$ and $y = \log_a x$ mirror each other across $y = x$. Because $y = a^x > 0$ is strictly monotonic, every horizontal line $y = b > 0$ intersects it at the unique point $x = \log_a b$.`;
    const lblNoSol = isBg ? 'b ≤ 0: няма решение' : 'b ≤ 0: no real root';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left inverse graphs panel -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="48" y1="158" x2="356" y2="158" stroke="#b8bece" stroke-width="1.4" />
        <line x1="146" y1="30" x2="146" y2="196" stroke="#b8bece" stroke-width="1.4" />
        <!-- y = x diagonal -->
        <line x1="112" y1="192" x2="274" y2="30" stroke="#cfd3df" stroke-width="1.5" stroke-dasharray="5 4" />
        <!-- y = 2^x curve -->
        <path d="M 56 154 C 102 152, 134 146, 146 136 C 170 116, 198 86, 224 34" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
        <!-- y = log_2(x) curve -->
        <path d="M 150 194 C 156 172, 168 158, 184 144 C 216 118, 270 98, 344 84" fill="none" stroke="#4f566b" stroke-width="2.2" />
        <!-- Horizontal line y = b -->
        <line x1="56" y1="74" x2="344" y2="74" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="204" y1="74" x2="204" y2="158" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 3" />
        <circle cx="204" cy="74" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
        <text x="64" y="68" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">y = b &gt; 0</text>
        <text x="204" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">x = logₐ(b)</text>
        <text x="208" y="44" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y = aˣ</text>
        <text x="292" y="106" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">y = logₐ(x)</text>
        <text x="278" y="190" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="600" fill="#8d93a5">${lblNoSol}</text>

        <!-- Right algebraic steps -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">aᵘ = aᵛ  ⇔  u = v</text>
        <rect x="416" y="84" width="282" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">aˣ = b (b &gt; 0)  ⇔  x = logₐ(b)</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">logₐ f(x) = logₐ g(x)</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">⇔  f(x) = g(x)  ∧  f(x) &gt; 0</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'complex-numbers') {
    const title = isBg
      ? 'Комплексна равнина, спрегнато число и мултипликативност на модула'
      : 'Argand plane, complex conjugate, and multiplicative modulus';
    const caption = isBg
      ? String.raw`Точката $z = a + bi$ има разстояние $|z| = \sqrt{a^2 + b^2}$ до началото и симетрично спрегнато $\bar{z} = a - bi$ спрямо реалната ос. При умножение модулите се умножават, а ъглите се събират.`
      : String.raw`The point $z = a + bi$ lies at distance $|z| = \sqrt{a^2 + b^2}$ from the origin with mirror conjugate $\bar{z} = a - bi$ across the real axis. Multiplication multiplies lengths and adds angles.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left Argand plane -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="56" y1="114" x2="352" y2="114" stroke="#b8bece" stroke-width="1.5" />
        <line x1="138" y1="30" x2="138" y2="196" stroke="#b8bece" stroke-width="1.5" />
        <text x="342" y="106" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">Re</text>
        <text x="148" y="42" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">Im</text>
        <!-- Dashed projections -->
        <line x1="266" y1="54" x2="266" y2="174" stroke="#cfd3df" stroke-width="1.4" stroke-dasharray="4 3" />
        <!-- Vector z = a + bi -->
        <line x1="138" y1="114" x2="266" y2="54" stroke="#e06d38" stroke-width="2.6" />
        <circle cx="266" cy="54" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
        <!-- Conjugate z_bar = a - bi -->
        <line x1="138" y1="114" x2="266" y2="174" stroke="#4f566b" stroke-width="2" stroke-dasharray="5 4" />
        <circle cx="266" cy="174" r="4.5" fill="#4f566b" />
        <!-- Angle arc -->
        <path d="M 176 114 A 38 38 0 0 0 172 98" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="184" y="106" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">φ</text>
        <text x="276" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">z = a + bi</text>
        <text x="276" y="178" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#4f566b">z̄ = a − bi</text>
        <text x="196" y="76" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">|z|</text>

        <!-- Right identity panel -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">i² = −1  ⇒  z · z̄ = a² + b² = |z|²</text>
        <rect x="416" y="84" width="282" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">|z · w| = |z| · |w|</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">arg(z · w) = arg(z) + arg(w)</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? '× i  =  +90° завъртане' : '× i  =  +90° rotation'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'eigenvalues-and-eigenvectors') {
    const title = isBg
      ? 'Инвариантни собствени прави и характеристично уравнение'
      : 'Invariant eigenlines and the characteristic equation';
    const caption = isBg
      ? String.raw`Матрицата $A$ завърта обикновените вектори, но оставя собствените вектори $\vec{v}_1, \vec{v}_2$ върху техните прави, като ги разтяга с $\lambda_1$ и $\lambda_2$: корените на $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.`
      : String.raw`Matrix $A$ rotates ordinary vectors, yet keeps eigenvectors $\vec{v}_1, \vec{v}_2$ along their invariant lines, scaling them by $\lambda_1, \lambda_2$: the roots of $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left invariant eigenlines -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="48" y1="114" x2="356" y2="114" stroke="#cfd3df" stroke-width="1.3" />
        <line x1="202" y1="30" x2="202" y2="196" stroke="#cfd3df" stroke-width="1.3" />
        <!-- Eigenline 1 (45 deg) -->
        <line x1="114" y1="202" x2="290" y2="26" stroke="#f0c8b4" stroke-width="2" stroke-dasharray="5 4" />
        <!-- Eigenline 2 (-45 deg) -->
        <line x1="114" y1="26" x2="290" y2="202" stroke="#cfd3df" stroke-width="2" stroke-dasharray="5 4" />
        <!-- Scaled Av_1 -->
        <line x1="202" y1="114" x2="278" y2="38" stroke="#e06d38" stroke-width="2.6" />
        <circle cx="278" cy="38" r="4.5" fill="#e06d38" />
        <!-- Base v_1 -->
        <line x1="202" y1="114" x2="234" y2="82" stroke="#1c1e2a" stroke-width="3" />
        <circle cx="234" cy="82" r="4" fill="#1c1e2a" />
        <!-- v_2 and Av_2 -->
        <line x1="202" y1="114" x2="162" y2="74" stroke="#4f566b" stroke-width="2.6" />
        <circle cx="162" cy="74" r="4" fill="#4f566b" />
        <circle cx="202" cy="114" r="3.5" fill="#1c1e2a" />
        <text x="242" y="92" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">v₁</text>
        <text x="284" y="42" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">Av₁ = λ₁v₁</text>
        <rect x="44" y="64" width="84" height="20" rx="5" fill="#ffffff" stroke="#d5dae4" stroke-width="1.1" />
        <text x="86" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">Av₂ = λ₂v₂</text>

        <!-- Right algebraic derivation -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">Av = λv  ⇔  (A − λI)v = 0</text>
        <rect x="416" y="84" width="282" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">det(A − λI) = 0</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">λ² − tr(A)·λ + det(A) = 0</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">λ₁ + λ₂ = a + d,  λ₁·λ₂ = ad − bc</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'counting-and-pigeonhole-principles') {
    const title = isBg
      ? 'Доказателство на принципа на Дирихле чрез допускане на противното'
      : 'Proof of the pigeonhole principle by contradiction';
    const caption = isBg
      ? String.raw`Ако всяка от $k$-те групи съдържа най-много $m - 1$ елемента (където $m = \lceil N/k \rceil$), общият брой елементи е най-много $k(m - 1) < N$: противоречие.`
      : String.raw`If every one of the $k$ groups contains at most $m - 1$ elements (where $m = \lceil N/k \rceil$), the total count is at most $k(m - 1) < N$: a contradiction.`;
    const lblBox = isBg ? 'Група' : 'Group';
    const lblMax = isBg ? 'макс. m−1' : 'max m−1';
    const lblFinal = isBg ? '⇒ ∃ група с ≥ ⌈N / k⌉ елемента' : '⇒ ∃ group with ≥ ⌈N / k⌉ elements';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left groups panel: N = 10 elements partitioned into k = 3 groups => ceil(10/3) = 4 -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="202" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">N = 10, k = 3 ⇒ ⌈10 / 3⌉ = 4</text>
        <!-- Group 1 (4 elements - highlighted) -->
        <rect x="44" y="58" width="96" height="114" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <circle cx="74" cy="146" r="10" fill="#e06d38" />
        <circle cx="110" cy="146" r="10" fill="#e06d38" />
        <circle cx="74" cy="116" r="10" fill="#e06d38" />
        <circle cx="110" cy="116" r="10" fill="#e06d38" />
        <text x="92" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">4 ≥ ⌈N/k⌉</text>
        <text x="92" y="190" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#171821">${lblBox} 1</text>

        <!-- Group 2 (3 elements) -->
        <rect x="154" y="58" width="96" height="114" rx="10" fill="#ffffff" stroke="#cfd3df" stroke-width="1.6" />
        <circle cx="184" cy="146" r="10" fill="#1c1e2a" />
        <circle cx="220" cy="146" r="10" fill="#1c1e2a" />
        <circle cx="202" cy="116" r="10" fill="#1c1e2a" />
        <text x="202" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#626778">${lblMax} = 3</text>
        <text x="202" y="190" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#626778">${lblBox} 2</text>

        <!-- Group 3 (3 elements) -->
        <rect x="264" y="58" width="96" height="114" rx="10" fill="#ffffff" stroke="#cfd3df" stroke-width="1.6" />
        <circle cx="294" cy="146" r="10" fill="#1c1e2a" />
        <circle cx="330" cy="146" r="10" fill="#1c1e2a" />
        <circle cx="312" cy="116" r="10" fill="#1c1e2a" />
        <text x="312" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#626778">${lblMax} = 3</text>
        <text x="312" y="190" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#626778">${lblBox} 3</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">∀i: cᵢ ≤ m − 1 ⇒ N ≤ k(m − 1)</text>
        <rect x="416" y="84" width="282" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">m = ⌈N/k⌉ ⇒ k(m − 1) &lt; N</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">N ≤ k(m − 1) &lt; N  (⊥)</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${lblFinal}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'binomial-theorem') {
    const title = isBg
      ? 'Комбинаторно доказателство на Нютоновия бином (a + b)ⁿ'
      : 'Combinatorial proof of the Binomial Theorem (a + b)ⁿ';
    const caption = isBg
      ? String.raw`В произведението на $n$ скоби $(a + b)$ всяка скоба дава $a$ или $b$. Едночленът $a^{n-k}b^k$ се получава по точно $\binom{n}{k}$ начина: броя избори на $k$ скоби за $b$.`
      : String.raw`In the $n$-fold product $(a + b)\cdots(a + b)$, each factor supplies $a$ or $b$. The term $a^{n-k}b^k$ arises in exactly $\binom{n}{k}$ ways: the choices of $k$ factors supplying $b$.`;
    const lblChoose = isBg ? 'Избор на b от k скоби:' : 'Pick b from k factors:';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left factor choice diagram for (a+b)^3 -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="202" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#171821">${lblChoose} (a + b)³</text>
        <!-- Three bracket boxes -->
        <rect x="48" y="56" width="84" height="34" rx="8" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="90" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">( a + b )</text>
        <rect x="160" y="56" width="84" height="34" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="202" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">( a + b )</text>
        <rect x="272" y="56" width="84" height="34" rx="8" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="314" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">( a + b )</text>
        <!-- Row breakdown -->
        <rect x="48" y="106" width="308" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
        <text x="202" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">k=0: aaa → C(3,0) = 1 · a³</text>
        <rect x="48" y="134" width="308" height="22" rx="6" fill="#fef3ec" stroke="#e06d38" />
        <text x="202" y="149" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">k=1: baa, aba, aab → C(3,1) = 3 · a²b</text>
        <rect x="48" y="162" width="308" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
        <text x="202" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">k=2,3: C(3,2)ab² + C(3,3)b³ = 3ab² + b³</text>

        <!-- Right algebraic summary -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">${isBg ? '2ⁿ сурови произведения → n + 1 члена' : '2ⁿ raw products → n + 1 terms'}</text>
        <rect x="416" y="84" width="282" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">(a + b)ⁿ = Σ C(n, k) aⁿ⁻ᵏ bᵏ</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">a=1, b=1 ⇒ Σ C(n, k) = 2ⁿ</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">a=1, b=−1 ⇒ Σ (−1)ᵏ C(n, k) = 0</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'conditional-probability-and-bayes') {
    const title = isBg
      ? 'Дърво на вероятностите и теорема на Бейс'
      : 'Probability tree and Bayes’ theorem';
    const caption = isBg
      ? String.raw`Съвместното събитие $H \cap E$ се пресмята по два пътя: $P(H \mid E)P(E) = P(E \mid H)P(H)$. Деленето на пълната вероятност $P(E)$ дава обновената вероятност $P(H \mid E)$.`
      : String.raw`The joint event $H \cap E$ decomposes in two ways: $P(H \mid E)P(E) = P(E \mid H)P(H)$. Dividing by total probability $P(E)$ yields the posterior $P(H \mid E)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left probability tree -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Root node -->
        <circle cx="56" cy="114" r="6" fill="#1c1e2a" />
        <!-- Branch to H -->
        <line x1="62" y1="110" x2="152" y2="68" stroke="#e06d38" stroke-width="2.4" />
        <text x="98" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">P(H)</text>
        <rect x="152" y="54" width="36" height="28" rx="7" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="170" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">H</text>
        <!-- Branch to not-H -->
        <line x1="62" y1="118" x2="152" y2="160" stroke="#4f566b" stroke-width="2" />
        <text x="98" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">P(H̄)</text>
        <rect x="152" y="146" width="36" height="28" rx="7" fill="#ffffff" stroke="#8d93a5" stroke-width="1.6" />
        <text x="170" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#4f566b">H̄</text>

        <!-- Sub-branches to E -->
        <line x1="188" y1="64" x2="274" y2="48" stroke="#e06d38" stroke-width="2.4" />
        <text x="230" y="47" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">P(E|H)</text>
        <rect x="274" y="34" width="90" height="28" rx="7" fill="#e06d38" />
        <text x="319" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">H ∩ E</text>

        <line x1="188" y1="74" x2="274" y2="96" stroke="#cfd3df" stroke-width="1.6" stroke-dasharray="4 3" />
        <text x="319" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#8d93a5">H ∩ Ē</text>

        <line x1="188" y1="154" x2="274" y2="136" stroke="#4f566b" stroke-width="2" />
        <text x="230" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#4f566b">P(E|H̄)</text>
        <rect x="274" y="122" width="90" height="28" rx="7" fill="#1c1e2a" />
        <text x="319" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">H̄ ∩ E</text>

        <line x1="188" y1="166" x2="274" y2="184" stroke="#cfd3df" stroke-width="1.6" stroke-dasharray="4 3" />
        <text x="319" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#8d93a5">H̄ ∩ Ē</text>

        <!-- Right algebraic formula -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">P(H∩E) = P(H|E)P(E) = P(E|H)P(H)</text>
        <rect x="416" y="84" width="282" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">P(H|E) = P(E|H)P(H) / P(E)</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">P(E) = P(E|H)P(H) + P(E|H̄)P(H̄)</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">A ⊥ B  ⇔  P(A∩B) = P(A)·P(B)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'random-variables-and-binomial-distribution') {
    const title = isBg
      ? 'Биномно разпределение B(n, p), очакване и дисперсия'
      : 'Binomial distribution B(n, p), expectation, and variance';
    const caption = isBg
      ? String.raw`Разлагането на $X = I_1 + \dots + I_n$ като сбор от $n$ независими индикатора на Бернули дава незабавно $E[X] = np$ и $\operatorname{Var}(X) = np(1 - p)$.`
      : String.raw`Decomposing $X = I_1 + \dots + I_n$ as a sum of $n$ independent Bernoulli indicators immediately yields $E[X] = np$ and $\operatorname{Var}(X) = np(1 - p)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left binomial bell histogram for B(6, 0.5) -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="48" y1="176" x2="356" y2="176" stroke="#b8bece" stroke-width="1.5" />
        <!-- Bars for k=0..6: probs 1,6,15,20,15,6,1 / 64, max height 116px -->
        <rect x="64" y="170" width="30" height="6" rx="3" fill="#cfd3df" />
        <rect x="104" y="141" width="30" height="35" rx="3" fill="#8d93a5" />
        <rect x="144" y="89" width="30" height="87" rx="3" fill="#4f566b" />
        <rect x="184" y="60" width="30" height="116" rx="3" fill="#e06d38" />
        <rect x="224" y="89" width="30" height="87" rx="3" fill="#4f566b" />
        <rect x="264" y="141" width="30" height="35" rx="3" fill="#8d93a5" />
        <rect x="304" y="170" width="30" height="6" rx="3" fill="#cfd3df" />
        <!-- Mean dashed line -->
        <line x1="199" y1="36" x2="199" y2="176" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="4 3" />
        <text x="199" y="32" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">E[X] = np = 3</text>
        <text x="79" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">0</text>
        <text x="119" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">1</text>
        <text x="159" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">2</text>
        <text x="199" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">3</text>
        <text x="239" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">4</text>
        <text x="279" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">5</text>
        <text x="319" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">6</text>

        <!-- Right formulas -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">P(X=k) = C(n,k) · pᵏ · (1−p)ⁿ⁻ᵏ</text>
        <rect x="416" y="84" width="282" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">X = I₁ + … + Iₙ ⇒ E[X] = n·p</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">Var(X) = n·p·(1 − p)</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">Σ P(X=k) = (p + 1 − p)ⁿ = 1</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'asymptotes-and-limits-at-infinity') {
    const title = isBg
      ? 'Хоризонтална и вертикална асимптота на (ax + b)/(cx + d)'
      : 'Horizontal and vertical asymptotes of (ax + b)/(cx + d)';
    const caption = isBg
      ? String.raw`Разделянето на числителя и знаменателя на $x$ показва границата $y = \frac{a}{c}$ в безкрайността, а нулата на знаменателя $x = -\frac{d}{c}$ определя вертикалната асимптота.`
      : String.raw`Dividing numerator and denominator by $x$ reveals the horizontal asymptote $y = \frac{a}{c}$ at infinity, while the zero of the denominator $x = -\frac{d}{c}$ sets the vertical asymptote.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left coordinate plot of f(x) = (2x+1)/(x-1) -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Crisp arrowed axes -->
        <line x1="42" y1="134" x2="358" y2="134" stroke="#626778" stroke-width="1.4" />
        <polygon points="364,134 355,130.5 355,137.5" fill="#626778" />
        <line x1="176" y1="196" x2="176" y2="34" stroke="#626778" stroke-width="1.4" />
        <polygon points="176,28 172.5,37 179.5,37" fill="#626778" />
        <text x="366" y="148" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">x</text>
        <text x="166" y="38" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y</text>
        <!-- Horizontal asymptote y = 2 (at y=94) -->
        <line x1="42" y1="94" x2="362" y2="94" stroke="#4f566b" stroke-width="1.6" stroke-dasharray="5 4" />
        <text x="356" y="86" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">y = a/c</text>
        <!-- Vertical asymptote x = 1 (at x=212) -->
        <line x1="212" y1="30" x2="212" y2="196" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 4" />
        <text x="218" y="42" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">x = −d/c</text>
        <!-- Hyperbola branches -->
        <path d="M 46 102 Q 152 108 184 128 Q 201 146 205 192" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <path d="M 219 34 Q 224 74 242 84 Q 278 90 358 91" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <text x="116" y="124" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#626778">x → −∞</text>
        <text x="312" y="114" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#626778">x → +∞</text>

        <!-- Right algebraic proof cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.3" font-weight="700" fill="#171821">(ax + b)/(cx + d) = (a + b/x)/(c + d/x)</text>
        <rect x="416" y="86" width="282" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.3" font-weight="700" fill="#c45624">x → ±∞ :  b/x → 0, d/x → 0  ⇒  y = a/c</text>
        <rect x="416" y="138" width="282" height="54" rx="9" fill="#1c1e2a" />
        <text x="557" y="161" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">cx + d = 0, ad − bc ≠ 0 ⇒ |f(x)| → ∞</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">f(a)·f(b) &lt; 0 ⇒ ∃c ∈ (a,b) : f(c) = 0</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'differentiation-rules-and-chain-rule') {
    const title = isBg
      ? 'Геометрично доказателство на правилото за произведение (u · v)′'
      : 'Geometric proof of the product rule (u · v)′';
    const caption = isBg
      ? String.raw`При нарастване на страните на правоъгълник с $\Delta u$ и $\Delta v$ площта му нараства с двете ленти $v\,\Delta u + u\,\Delta v$, а ъгловото квадратче $\Delta u\,\Delta v$ изчезва при $h \to 0$.`
      : String.raw`When a rectangle’s sides grow by $\Delta u$ and $\Delta v$, its area increases by two strips $v\,\Delta u + u\,\Delta v$, while the corner $\Delta u\,\Delta v$ vanishes as $h \to 0$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left geometric rectangle area growth -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Main u*v rectangle -->
        <rect x="68" y="68" width="184" height="112" rx="4" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="160" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#171821">u · v</text>
        <!-- Top strip u * dv -->
        <rect x="68" y="38" width="184" height="30" rx="3" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="160" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">u · Δv</text>
        <!-- Right strip du * v -->
        <rect x="252" y="68" width="44" height="112" rx="3" fill="#e8ebf3" stroke="#4f566b" stroke-width="1.6" />
        <text x="274" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">v·Δu</text>
        <!-- Corner du * dv -->
        <rect x="252" y="38" width="44" height="30" rx="3" fill="#1c1e2a" />
        <text x="274" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">ΔuΔv</text>
        <!-- Dimension labels -->
        <text x="160" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">u(x)</text>
        <text x="274" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">Δu</text>
        <text x="54" y="128" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">v(x)</text>
        <text x="54" y="57" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">Δv</text>
        <text x="332" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">→ 0</text>

        <!-- Right rule summary cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">(u · v)′ = u′·v + u·v′</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">(u / v)′ = (u′·v − u·v′) / v²</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">(f(g(x)))′ = f′(g(x)) · g′(x)</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">dy/dx = (dy/du) · (du/dx)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'extrema-concavity-and-optimization') {
    const title = isBg
      ? 'Теорема на Ферма: знакът на f′(x) и f″(x) определя формата'
      : 'Fermat’s theorem: signs of f′(x) and f″(x) determine curve shape';
    const caption = isBg
      ? String.raw`В локален максимум наклонът преминава от $+$ към $-$ (хоризонтална допирателна $f'(x_0) = 0$ и купол $f'' < 0$), а в локален минимум от $-$ към $+$ (чаша $f'' > 0$).`
      : String.raw`At a local maximum the slope switches from $+$ to $-$ (flat tangent $f'(x_0) = 0$, dome $f'' < 0$); at a local minimum it switches from $-$ to $+$ (cup $f'' > 0$).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left cubic wave showing max, inflection, min -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Cubic curve -->
        <path d="M 52 178 C 88 40, 148 40, 202 114 C 256 188, 316 188, 352 50" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
        <!-- Horizontal tangent at local max (120, 68) -->
        <line x1="84" y1="68" x2="156" y2="68" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
        <circle cx="120" cy="68" r="5.5" fill="#e06d38" />
        <text x="120" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">max: f′=0, f″&lt;0</text>
        <!-- Inflection point (202, 114) -->
        <circle cx="202" cy="114" r="5" fill="#1c1e2a" />
        <text x="202" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">f″=0</text>
        <!-- Horizontal tangent at local min (284, 160) -->
        <line x1="248" y1="160" x2="320" y2="160" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
        <circle cx="284" cy="160" r="5.5" fill="#e06d38" />
        <text x="284" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">min: f′=0, f″&gt;0</text>
        <!-- Slope sign markers -->
        <text x="72" y="128" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">f′&gt;0</text>
        <text x="166" y="138" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">f′&lt;0</text>
        <text x="330" y="126" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">f′&gt;0</text>

        <!-- Right Fermat proof summary -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">h → 0⁺ : (f(x₀+h)−f(x₀))/h ≤ 0</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">h → 0⁻ : (f(x₀+h)−f(x₀))/h ≥ 0</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">0 ≤ f′(x₀) ≤ 0  ⇒  f′(x₀) = 0</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.8" font-weight="600" fill="#cfd3df">f″ &gt; 0: ∪ (min)   |   f″ &lt; 0: ∩ (max)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'indefinite-integrals-and-techniques') {
    const title = isBg
      ? 'Семейство примитивни F(x) + C и интегриране по части'
      : 'Family of antiderivatives F(x) + C and integration by parts';
    const caption = isBg
      ? String.raw`Всички примитивни $F(x) + C$ имат еднакъв наклон $f(x)$ във всяка вертикална линия, а интегрирането по части обръща правилото за произведение $(uv)' = u'v + uv'$.`
      : String.raw`All antiderivatives $F(x) + C$ share the exact same slope $f(x)$ along every vertical line, while integration by parts reverses the product rule $(uv)' = u'v + uv'$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left stacked parallel curves F(x) + C -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Vertical guide line x = x0 -->
        <line x1="230" y1="32" x2="230" y2="194" stroke="#b8bece" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="230" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">x₀</text>
        <!-- Shifted curves -->
        <path d="M 56 178 Q 160 158 342 82" fill="none" stroke="#9aa1b4" stroke-width="2" />
        <path d="M 56 144 Q 160 124 342 48" fill="none" stroke="#e06d38" stroke-width="2.8" />
        <path d="M 56 110 Q 160 90 342 14" fill="none" stroke="#9aa1b4" stroke-width="2" />
        <!-- Parallel tangent markers at x=230 -->
        <circle cx="230" cy="134" r="4" fill="#4f566b" />
        <circle cx="230" cy="100" r="4.8" fill="#e06d38" />
        <circle cx="230" cy="66" r="4" fill="#4f566b" />
        <text x="352" y="84" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#626778">F+C₁</text>
        <text x="352" y="50" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">F+C₂</text>
        <text x="352" y="34" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#626778">F+C₃</text>
        <text x="52" y="42" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">F′(x₀) = f(x₀)</text>

        <!-- Right integration rules -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">∫ f(g(x))·g′(x) dx = ∫ f(u) du</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">∫ u dv = u·v − ∫ v du</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">∫ (1/x) dx = ln|x| + C</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'infinite-series-and-convergence') {
    const title = isBg
      ? 'Доказателство на Орем: групиране на хармоничния ред в блокове ≥ 1/2'
      : 'Oresme’s grouping proof: harmonic series blocks each exceed 1/2';
    const caption = isBg
      ? String.raw`Групирането по степени на $2$ показва, че всеки блок от $2^{k-1}$ дроби има сума поне $\frac{1}{2}$, следователно $S_{2^m} \ge 1 + \frac{m}{2} \to +\infty$.`
      : String.raw`Grouping by powers of $2$ guarantees that every block of $2^{k-1}$ fractions sums to at least $\frac{1}{2}$, forcing $S_{2^m} \ge 1 + \frac{m}{2} \to +\infty$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left grouping blocks -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Block 1: 1 -->
        <rect x="42" y="34" width="320" height="32" rx="7" fill="#ffffff" stroke="#cfd3df" />
        <text x="58" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">1 + 1/2</text>
        <text x="346" y="54" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">= 1.5</text>
        <!-- Block 2: 1/3 + 1/4 -->
        <rect x="42" y="76" width="320" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="58" y="97" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">(1/3 + 1/4)</text>
        <text x="346" y="97" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">&gt; 2·(1/4) = 1/2</text>
        <!-- Block 3: 1/5..1/8 -->
        <rect x="42" y="120" width="320" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="58" y="141" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">(1/5 + 1/6 + 1/7 + 1/8)</text>
        <text x="346" y="141" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">&gt; 4·(1/8) = 1/2</text>
        <!-- Block k -->
        <rect x="42" y="164" width="320" height="32" rx="7" fill="#1c1e2a" />
        <text x="202" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">${isBg ? '2ᵏ⁻¹ члена ≥ 2ᵏ⁻¹ · (1/2ᵏ) = 1/2' : '2ᵏ⁻¹ terms ≥ 2ᵏ⁻¹ · (1/2ᵏ) = 1/2'}</text>

        <!-- Right convergence summary -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">S(2ᵐ) ≥ 1 + m/2 → +∞</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'Σ 1/nᵖ е сходящ ⇔ p &gt; 1' : 'Σ 1/nᵖ converges ⇔ p &gt; 1'}</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">Σ qⁿ = 1/(1 − q)   (|q| &lt; 1)</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'L = lim |aₙ₊₁/aₙ| &lt; 1 ⇒ сход.' : 'L = lim |aₙ₊₁/aₙ| &lt; 1 ⇒ conv.'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'mean-value-theorem-and-lhopital') {
    const title = isBg
      ? 'Геометричен смисъл на теоремата на Лагранж: допирателна ∥ секуща'
      : 'Geometry of Lagrange’s Mean Value Theorem: tangent ∥ secant';
    const caption = isBg
      ? String.raw`Помощната функция $h(x) = f(x) - s(x)$ измерва отклонението от секущата. В точката $c$ на най-голямо отклонение $h'(c) = 0$, тоест допирателната е успоредна на секущата.`
      : String.raw`The vertical gap $h(x) = f(x) - s(x)$ vanishes at both endpoints. At its peak $c$, $h'(c) = 0$, making the tangent line parallel to the secant line.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left curve with parallel secant and tangent -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Curve f(x) arching above secant -->
        <path d="M 64 166 Q 178 46 336 62" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
        <!-- Secant line from (64,166) to (336,62): slope = -104/272 = -0.382 -->
        <line x1="64" y1="166" x2="336" y2="62" stroke="#4f566b" stroke-width="1.8" stroke-dasharray="5 4" />
        <!-- Parallel tangent at midpoint t=0.5 -> point on Quad Bezier: x=0.25*64+0.5*178+0.25*336=189, y=0.25*166+0.5*46+0.25*62=80 -->
        <line x1="109" y1="110.6" x2="269" y2="49.4" stroke="#e06d38" stroke-width="2.2" />
        <!-- Vertical gap h(c) from (189,80) down to secant (189,118.2) -->
        <line x1="189" y1="80" x2="189" y2="118.2" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 2" />
        <rect x="195" y="89" width="34" height="17" rx="4" fill="#ffffff" stroke="#f3c4ab" stroke-width="1" />
        <text x="212" y="101" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.8" font-weight="700" fill="#c45624">h(c)</text>
        <!-- Endpoints and c -->
        <circle cx="64" cy="166" r="4.5" fill="#1c1e2a" />
        <circle cx="336" cy="62" r="4.5" fill="#1c1e2a" />
        <circle cx="189" cy="80" r="5.5" fill="#e06d38" />
        <text x="64" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">a</text>
        <text x="189" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">c</text>
        <text x="336" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">b</text>
        <text x="172" y="54" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">f′(c) = m</text>
        <text x="278" y="114" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#4f566b">${isBg ? 'секуща m' : 'secant m'}</text>

        <!-- Right theorem formulas -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">h(x) = f(x) − f(a) − m(x − a)</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">h(a)=h(b)=0 ⇒ f′(c) = (f(b)−f(a))/(b−a)</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">0/0 or ∞/∞ : lim f/g = lim f′/g′</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'f′(x) = 0 навсякъде ⇒ f(x) = C' : 'f′(x) = 0 everywhere ⇒ f(x) = C'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'taylor-series-and-approximations') {
    const title = isBg
      ? 'Полиноми на Тейлър T₁, T₃, T₅ около sin(x)'
      : 'Taylor polynomials T₁, T₃, T₅ hugging sin(x)';
    const caption = isBg
      ? String.raw`С увеличаване на степента полиномите $T_1(x) = x$, $T_3(x) = x - \frac{x^3}{6}$ и $T_5(x)$ съвпадат с $\sin x$ в все по-широк интервал около $x = 0$.`
      : String.raw`As the degree rises, $T_1(x) = x$, $T_3(x) = x - \frac{x^3}{6}$, and $T_5(x)$ wrap around $\sin x$ over an ever wider neighborhood of $x = 0$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left sin(x) vs T1 and T3 -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="42" y1="113" x2="362" y2="113" stroke="#cfd3df" stroke-width="1.3" />
        <line x1="202" y1="28" x2="202" y2="198" stroke="#cfd3df" stroke-width="1.3" />
        <!-- T1(x) = x line -->
        <line x1="126" y1="189" x2="278" y2="37" stroke="#9aa1b4" stroke-width="1.6" stroke-dasharray="4 3" />
        <text x="284" y="42" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">T₁(x)=x</text>
        <!-- True sin(x) wave -->
        <path d="M 52 132 C 92 178, 134 178, 202 113 C 270 48, 312 48, 352 94" fill="none" stroke="#1c1e2a" stroke-width="2.5" />
        <!-- T3(x) copper curve peeling off outside -->
        <path d="M 88 188 C 122 162, 160 144, 202 113 C 244 82, 282 64, 316 38" fill="none" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="6 3" />
        <circle cx="202" cy="113" r="4.5" fill="#e06d38" />
        <text x="354" y="108" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">sin x</text>
        <text x="78" y="196" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">T₃(x)</text>

        <!-- Right Taylor coefficient formula cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">P⁽ᵏ⁾(0) = k! · cₖ = f⁽ᵏ⁾(0)</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">Tₙ(x) = Σ f⁽ᵏ⁾(0)/k! · xᵏ</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">eˣ = 1 + x + x²/2! + x³/3! + …</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#cfd3df">e<tspan baseline-shift="super" font-size="74%">iπ</tspan> + 1 = 0</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'applications-of-integrals-and-volumes') {
    const title = isBg
      ? 'Метод на дисковете: обем на конус чрез интегриране на кръгови сечения'
      : 'Disk method: cone volume by integrating circular cross-sections';
    const caption = isBg
      ? String.raw`На разстояние $x$ от върха на конуса сечението е диск с радиус $r(x) = \frac{R}{h}x$ и обем $\pi r(x)^2\,dx$. Интегрирането от $0$ до $h$ дава $V = \frac{1}{3}\pi R^2 h$.`
      : String.raw`At distance $x$ from the apex, each circular slice has radius $r(x) = \frac{R}{h}x$ and volume $\pi r(x)^2\,dx$. Integrating from $0$ to $h$ yields $V = \frac{1}{3}\pi R^2 h$.`;

    const washerSub = isBg ? 'пръстен' : 'washer';
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left cone with highlighted slice disk -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Axis of revolution -->
        <line x1="48" y1="113" x2="356" y2="113" stroke="#b8bece" stroke-width="1.3" stroke-dasharray="4 3" />
        <!-- Cone outline from apex (72,113) to base x=316, y=45..181 -->
        <polygon points="72,113 316,45 316,181" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <ellipse cx="316" cy="113" rx="18" ry="68" fill="#eef0f6" stroke="#1c1e2a" stroke-width="1.8" />
        <!-- Highlighted slice at x=212 (r = 39) -->
        <rect x="206" y="74" width="16" height="78" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <ellipse cx="222" cy="113" rx="10" ry="39" fill="#fad6c2" stroke="#e06d38" stroke-width="1.8" />
        <line x1="222" y1="113" x2="222" y2="74" stroke="#c45624" stroke-width="2" />
        <text x="236" y="96" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">r(x)</text>
        <text x="214" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">dx</text>
        <text x="72" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#4f566b">0</text>
        <text x="316" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">h</text>
        <text x="344" y="80" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">R</text>

        <!-- Right formulas -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">A(x) = π·[f(x)]² = π·(R²/h²)·x²</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">V = π ∫₀ʰ (R/h)²x² dx = ⅓πR²h</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">S = ∫ₐᵇ |f(x) − g(x)| dx</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">V<tspan baseline-shift="sub" font-size="72%">${washerSub}</tspan> = π ∫ₐᵇ (R(x)² − r(x)²) dx</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'inclusion-exclusion-and-derangements') {
    const title = isBg
      ? 'Принцип на включване и изключване: всеки елемент в обединението се брои точно веднъж'
      : 'Inclusion-Exclusion: every union element nets to a count of exactly 1';
    const caption = isBg
      ? String.raw`Ако елемент принадлежи на $r$ множества, редуващият се сбор $\binom{r}{1} - \binom{r}{2} + \dots + (-1)^{r-1}\binom{r}{r} = 1 - (1-1)^r = 1$ гарантира нулево двойно преброяване.`
      : String.raw`For any element in $r$ sets, the alternating sum $\binom{r}{1} - \binom{r}{2} + \dots + (-1)^{r-1}\binom{r}{r} = 1 - (1-1)^r = 1$ guarantees zero double counting.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left 3-circle Venn diagram -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <circle cx="164" cy="96" r="54" fill="#e06d38" fill-opacity="0.12" stroke="#1c1e2a" stroke-width="1.8" />
        <circle cx="240" cy="96" r="54" fill="#4f566b" fill-opacity="0.10" stroke="#1c1e2a" stroke-width="1.8" />
        <circle cx="202" cy="148" r="54" fill="#e06d38" fill-opacity="0.14" stroke="#e06d38" stroke-width="2" />
        <!-- Region weight badges -->
        <text x="136" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A (+1)</text>
        <text x="268" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">B (+1)</text>
        <text x="202" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">C (+1)</text>
        <text x="202" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">−1</text>
        <text x="167" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">−1</text>
        <text x="237" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">−1</text>
        <circle cx="202" cy="116" r="14" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="202" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">+1</text>

        <!-- Right formula cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">|A∪B∪C| = Σ|Aᵢ| − Σ|Aᵢ∩Aⱼ| + |A∩B∩C|</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">C(r,1) − C(r,2) + … = 1 − (1−1)ʳ = 1</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">Dₙ = n! · Σ (−1)ᵏ / k!</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">Dₙ / n! → 1/e ≈ 36.79%</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'recurrence-relations-and-generating-functions') {
    const title = isBg
      ? 'Пораждаща функция G(x) на Фибоначи и формула на Бине'
      : 'Fibonacci generating function G(x) and Binet’s closed form';
    const caption = isBg
      ? String.raw`Умножението по $1 - x - x^2$ унищожава всички членове на пораждащата функция за $n \ge 2$ и води до $G(x) = \frac{x}{1 - x - x^2}$, откъдето следва формулата на Бине.`
      : String.raw`Multiplying by $1 - x - x^2$ cancels every coefficient for $n \ge 2$, collapsing $G(x)$ to $\frac{x}{1 - x - x^2}$ and yielding Binet’s closed form.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left alignment of G(x), -xG(x), -x^2G(x) -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="42" y="34" width="320" height="32" rx="7" fill="#ffffff" stroke="#cfd3df" />
        <text x="56" y="54" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">   G(x) =  0 + 1x + 1x² + 2x³ + 3x⁴ + …</text>
        <rect x="42" y="74" width="320" height="32" rx="7" fill="#ffffff" stroke="#cfd3df" />
        <text x="56" y="94" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b"> −xG(x) =      0x − 1x² − 1x³ − 2x⁴ − …</text>
        <rect x="42" y="114" width="320" height="32" rx="7" fill="#ffffff" stroke="#cfd3df" />
        <text x="56" y="134" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">−x²G(x) =           0x² − 1x³ − 1x⁴ − …</text>
        <rect x="42" y="158" width="320" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="202" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(1 − x − x²)·G(x) = x + 0 + 0 + …</text>

        <!-- Right closed-form cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">G(x) = x / [(1 − φx)(1 − ψx)]</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">Fₙ = (φⁿ − ψⁿ) / √5</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">φ = (1 + √5)/2 ≈ 1.61803</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">lim Fₙ₊₁ / Fₙ = φ</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'normal-distribution-and-central-limit') {
    const title = isBg
      ? 'Стандартна нормална крива N(0, 1) и правило 68 - 95 - 99.7'
      : 'Standard normal curve N(0, 1) and the 68 - 95 - 99.7 rule';
    const caption = isBg
      ? String.raw`Стандартизацията $Z = \frac{X - \mu}{\sigma}$ превръща всяка нормална крива в $\mathcal{N}(0, 1)$, където $68.3\%$ от площта лежи в $[-1, 1]$ и $95.4\%$ в $[-2, 2]$.`
      : String.raw`Standardization $Z = \frac{X - \mu}{\sigma}$ maps every Gaussian bell curve onto $\mathcal{N}(0, 1)$, holding $68.3\%$ of its area inside $[-1, 1]$ and $95.4\%$ inside $[-2, 2]$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left Gaussian bell curve with 1-sigma shaded -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Shaded [-1, 1] region from x=152 to x=252 -->
        <path d="M 152 178 L 152 98 C 172 64, 188 46, 202 46 C 216 46, 232 64, 252 98 L 252 178 Z" fill="#fef3ec" />
        <!-- Axis -->
        <line x1="42" y1="178" x2="362" y2="178" stroke="#9aa1b4" stroke-width="1.4" />
        <!-- Mean and +/-1sigma dashed verticals -->
        <line x1="202" y1="42" x2="202" y2="178" stroke="#9aa1b4" stroke-width="1.2" stroke-dasharray="4 3" />
        <line x1="152" y1="98" x2="152" y2="178" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 2" />
        <line x1="252" y1="98" x2="252" y2="178" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 2" />
        <!-- Bell curve path -->
        <path d="M 48 177 C 96 176, 126 150, 152 98 C 172 64, 188 46, 202 46 C 216 46, 232 64, 252 98 C 278 150, 308 176, 356 177" fill="none" stroke="#1c1e2a" stroke-width="2.5" />
        <rect x="174" y="123" width="56" height="22" rx="6" fill="#ffffff" stroke="#f3c4ab" stroke-width="1.2" />
        <text x="202" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">68.3%</text>
        <text x="102" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">−2σ</text>
        <text x="152" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">−σ</text>
        <text x="202" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">μ</text>
        <text x="252" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">+σ</text>
        <text x="302" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">+2σ</text>

        <!-- Right formulas -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">Z = (X − μ) / σ  ∼  N(0, 1)</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P(a ≤ X ≤ b) = Φ(z₂) − Φ(z₁)</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">CLT: (X̄ₙ − μ) / (σ/√n) → N(0, 1)</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">68.3% (±1σ) | 95.4% (±2σ) | 99.7% (±3σ)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'law-of-large-numbers-and-statistics') {
    const title = isBg
      ? 'Стесняващ се коридор на Чебишов и закон за големите числа'
      : 'Narrowing Chebyshev corridor and the Law of Large Numbers';
    const caption = isBg
      ? String.raw`С нарастване на броя опити $n$, дисперсията на средната $\frac{\sigma^2}{n}$ клони към $0$, притискайки емпиричната честота в тесен коридор около истинското очакване $\mu$.`
      : String.raw`As sample size $n$ grows, the sample-mean variance $\frac{\sigma^2}{n}$ shrinks to $0$, funneling empirical averages inside an ever tighter corridor around $\mu$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left funnel corridor and sample path -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Chebyshev corridor funnel -->
        <path d="M 62 42 Q 160 76 356 98 L 356 128 Q 160 150 62 184 Z" fill="#fef3ec" stroke="#e06d38" stroke-width="1.4" stroke-dasharray="4 3" />
        <!-- True mean line -->
        <line x1="48" y1="113" x2="362" y2="113" stroke="#9aa1b4" stroke-width="1.4" stroke-dasharray="5 3" />
        <!-- Empirical running mean path converging to 113 -->
        <polyline points="62,68 92,146 122,92 152,129 182,101 212,120 242,107 272,117 302,110 332,115 356,112" fill="none" stroke="#1c1e2a" stroke-width="2.3" />
        <circle cx="356" cy="112" r="4.5" fill="#e06d38" />
        <text x="58" y="34" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">μ ± kσ/√n</text>
        <text x="356" y="88" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#4f566b">X̄ₙ → μ</text>
        <text x="62" y="198" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">n = 1</text>
        <text x="356" y="198" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1c1e2a">n → ∞</text>

        <!-- Right proof summary -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">Markov: P(Y ≥ t) ≤ E(Y) / t</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Chebyshev: P(|X−μ| ≥ kσ) ≤ 1 / k²</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">P(|X̄ₙ − μ| ≥ ε) ≤ σ² / (n·ε²) → 0</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">Var(X̄ₙ) = σ² / n</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'polynomial-roots-bezout-and-horner') {
    const title = isBg
      ? 'Теорема на Безу и таблица на Хорнер'
      : 'Bézout’s remainder theorem and Horner’s synthetic table';
    const caption = isBg
      ? String.raw`Схемата на Хорнер последователно умножава по $c$ и събира с коефициента $a_k$, пресмятайки едновременно частното $Q(x)$ и остатъка $R = P(c)$.`
      : String.raw`Horner’s table repeatedly multiplies by $c$ and adds $a_k$, producing both the quotient $Q(x)$ and the remainder $R = P(c)$ in one pass.`;

    const lblQuot = isBg ? 'частно Q(x) = x² − 5x + 6' : 'quotient Q(x) = x² − 5x + 6';
    const lblRoot = isBg ? 'R = P(1) = 0 (корен)' : 'R = P(1) = 0 (root)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Horner table for x^3 - 6x^2 + 11x - 6 at c = 1 -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="202" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">P(x) = x³ − 6x² + 11x − 6   |   c = 1</text>

        <!-- Vertical divider after c -->
        <line x1="94" y1="54" x2="94" y2="162" stroke="#1c1e2a" stroke-width="1.8" />
        <!-- Horizontal sum bar -->
        <line x1="42" y1="126" x2="362" y2="126" stroke="#1c1e2a" stroke-width="1.8" />

        <!-- c pill -->
        <rect x="44" y="64" width="38" height="26" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="63" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">1</text>

        <!-- Row 1: coefficients -->
        <text x="132" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">1</text>
        <text x="198" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">−6</text>
        <text x="264" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">11</text>
        <text x="330" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">−6</text>

        <!-- Row 2: c * b_(k+1) -->
        <text x="132" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#9aa1b4">↓</text>
        <text x="198" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#c45624">+1</text>
        <text x="264" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#c45624">−5</text>
        <text x="330" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="600" fill="#c45624">+6</text>

        <!-- Row 3: quotient & remainder -->
        <text x="132" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">1</text>
        <text x="198" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">−5</text>
        <text x="264" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">6</text>
        <rect x="306" y="133" width="48" height="26" rx="6" fill="#1c1e2a" />
        <text x="330" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">0</text>

        <text x="196" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#4f566b">${lblQuot}</text>
        <text x="330" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">R = 0</text>

        <!-- Right: Algebraic proof cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">P(x) = (x − c) · Q(x) + R</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">x = c  ⇒  P(c) = 0 · Q(c) + R = R</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">bₖ = aₖ + c · bₖ₊₁</text>
        <text x="557" y="179" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${lblRoot}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'vector-spaces-and-linear-independence') {
    const title = isBg
      ? 'Базис в ℝ², единствени координати и линейна независимост'
      : 'Basis in ℝ², unique coordinates, and linear independence';
    const caption = isBg
      ? String.raw`Два неколинеарни вектора $\vec{v}_1, \vec{v}_2$ пораждат наклонена координатна мрежа с единствено разлагане $\vec{w} = \alpha\vec{v}_1 + \beta\vec{v}_2$ точно при $\det([\vec{v}_1\,\vec{v}_2]) \neq 0$.`
      : String.raw`Two non-collinear vectors $\vec{v}_1, \vec{v}_2$ generate a skewed coordinate grid giving unique coordinates $\vec{w} = \alpha\vec{v}_1 + \beta\vec{v}_2$ precisely when $\det([\vec{v}_1\,\vec{v}_2]) \neq 0$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-vs-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1c1e2a" />
          </marker>
          <marker id="mm-vs-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Skewed basis parallelogram grid -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Skewed grid lines -->
        <line x1="84" y1="176" x2="294" y2="146" stroke="#dfe3ec" stroke-width="1.2" />
        <line x1="112" y1="128" x2="322" y2="98" stroke="#dfe3ec" stroke-width="1.2" />
        <line x1="140" y1="80" x2="350" y2="50" stroke="#dfe3ec" stroke-width="1.2" />
        <line x1="84" y1="176" x2="140" y2="80" stroke="#dfe3ec" stroke-width="1.2" />
        <line x1="154" y1="166" x2="210" y2="70" stroke="#dfe3ec" stroke-width="1.2" />
        <line x1="224" y1="156" x2="280" y2="60" stroke="#dfe3ec" stroke-width="1.2" />

        <!-- Shaded basis parallelogram -->
        <polygon points="84,176 224,156 252,108 112,128" fill="#fef3ec" stroke="#e06d38" stroke-width="1.2" stroke-dasharray="4 3" />

        <!-- Basis vectors v1 and v2 -->
        <line x1="84" y1="176" x2="154" y2="166" stroke="#1c1e2a" stroke-width="2.6" marker-end="url(#mm-vs-dark)" />
        <line x1="84" y1="176" x2="112" y2="128" stroke="#1c1e2a" stroke-width="2.6" marker-end="url(#mm-vs-dark)" />
        <!-- Combined vector w = 2v1 + v2 -->
        <line x1="84" y1="176" x2="252" y2="108" stroke="#e06d38" stroke-width="2.8" marker-end="url(#mm-vs-copper)" />
        <circle cx="84" cy="176" r="3.5" fill="#1c1e2a" />

        <text x="130" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">v₁</text>
        <text x="72" y="148" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">v₂</text>
        <rect x="260" y="88" width="98" height="21" rx="6" fill="#ffffff" stroke="#f3c4ab" stroke-width="1.1" />
        <text x="309" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">w = 2v₁ + v₂</text>
        <text x="190" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#626778">2v₁</text>

        <!-- Right: Theorem summary cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">Σ αᵢvᵢ = Σ βᵢvᵢ ⇒ Σ (αᵢ−βᵢ)vᵢ = 0</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'αᵢ = βᵢ  (единствени координати)' : 'αᵢ = βᵢ   (unique coordinates)'}</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">det([v₁ v₂]) ≠ 0 ⇔ Basis of ℝ²</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">dim(U + W) = dim U + dim W − dim(U∩W)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'orthogonality-and-gram-schmidt') {
    const title = isBg
      ? 'Ортогонална проекция и стъпка на Грам-Шмид u₂ = v₂ − proj(v₂)'
      : 'Orthogonal projection and Gram-Schmidt step u₂ = v₂ − proj(v₂)';
    const caption = isBg
      ? String.raw`Изваждането на проекцията $\operatorname{proj}_{\vec{u}_1}(\vec{v}_2)$ премахва успоредната компонента на $\vec{v}_2$ и оставя строго перпендикулярния вектор $\vec{u}_2 \perp \vec{u}_1$.`
      : String.raw`Subtracting $\operatorname{proj}_{\vec{u}_1}(\vec{v}_2)$ strips out the component of $\vec{v}_2$ parallel to $\vec{u}_1$, leaving the strictly perpendicular residual $\vec{u}_2 \perp \vec{u}_1$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="mm-gs-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1c1e2a" />
          </marker>
          <marker id="mm-gs-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
          </marker>
          <marker id="mm-gs-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#2563eb" />
          </marker>
        </defs>
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Geometric orthogonal projection & Gram-Schmidt -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Origin at (96, 174), u1 horizontal to (324, 174) -->
        <!-- Projection shading -->
        <polygon points="96,174 226,174 226,64" fill="#eff6ff" />
        <!-- Right angle marker at (226, 174) and origin (96, 174) -->
        <path d="M 214 174 L 214 162 L 226 162" fill="none" stroke="#2563eb" stroke-width="1.5" />
        <path d="M 96 162 L 108 162 L 108 174" fill="none" stroke="#1c1e2a" stroke-width="1.5" />

        <!-- Projection dashed drop from v2 tip to u1 -->
        <line x1="226" y1="64" x2="226" y2="174" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3" />
        <!-- Top horizontal dashed shift from v2 to u2 -->
        <line x1="226" y1="64" x2="96" y2="64" stroke="#9aa1b4" stroke-width="1.4" stroke-dasharray="4 3" />

        <!-- Vectors -->
        <line x1="96" y1="174" x2="320" y2="174" stroke="#1c1e2a" stroke-width="2.6" marker-end="url(#mm-gs-dark)" />
        <line x1="96" y1="174" x2="224" y2="66" stroke="#2563eb" stroke-width="2.4" marker-end="url(#mm-gs-muted)" />
        <line x1="96" y1="174" x2="96" y2="66" stroke="#e06d38" stroke-width="2.8" marker-end="url(#mm-gs-copper)" />
        <circle cx="96" cy="174" r="3.5" fill="#1c1e2a" />

        <!-- Labels -->
        <text x="314" y="194" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">u₁ = v₁</text>
        <text x="164" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1d4ed8">proj(v₂)</text>
        <text x="234" y="58" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1d4ed8">v₂</text>
        <text x="84" y="114" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">u₂</text>
        <text x="236" y="124" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">u₂ ⊥ u₁</text>

        <!-- Right: Formulas -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">u₂ = v₂ − (⟨v₂, u₁⟩ / ⟨u₁, u₁⟩) · u₁</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">⟨u₂, u₁⟩ = ⟨v₂, u₁⟩ − ⟨v₂, u₁⟩ = 0</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">eₖ = uₖ / ‖uₖ‖   ⇒   QᵀQ = I</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">w = ⟨w, e₁⟩e₁ + ⟨w, e₂⟩e₂</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'quadratic-forms-and-sylvester') {
    const title = isBg
      ? 'Класификация на квадратични форми и критерий на Силвестър'
      : 'Classification of quadratic forms and Sylvester’s criterion';
    const caption = isBg
      ? String.raw`При $\Delta_1 = a > 0$ и $\Delta_2 = ac - b^2 > 0$ квадратите по Лагранж са строго положителни (елипси), а при $\Delta_2 < 0$ знаците са противоположни (хиперболично седло).`
      : String.raw`When $\Delta_1 = a > 0$ and $\Delta_2 = ac - b^2 > 0$, Lagrange’s squares are strictly positive (ellipses), whereas $\Delta_2 < 0$ gives opposite signs (a hyperbolic saddle).`;

    const lblEll = isBg ? 'Δ₁ > 0, Δ₂ > 0 (елипси)' : 'Δ₁ > 0, Δ₂ > 0 (ellipses)';
    const lblHyp = isBg ? 'Δ₂ < 0 (седло)' : 'Δ₂ < 0 (saddle)';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left panel split: ellipse vs hyperbola contours with continuous arrowed axes -->
        <rect x="24" y="18" width="172" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <ellipse cx="110" cy="106" rx="50" ry="30" transform="rotate(-28 110 106)" fill="#fef3ec" fill-opacity="0.72" />
        <line x1="38" y1="106" x2="178" y2="106" stroke="#626778" stroke-width="1.4" />
        <polygon points="183,106 175,102.5 175,109.5" fill="#626778" />
        <line x1="110" y1="172" x2="110" y2="38" stroke="#626778" stroke-width="1.4" />
        <polygon points="110,33 106.5,41 113.5,41" fill="#626778" />
        <text x="184" y="118" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">x</text>
        <text x="99" y="41" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">y</text>
        <ellipse cx="110" cy="106" rx="50" ry="30" transform="rotate(-28 110 106)" fill="none" stroke="#e06d38" stroke-width="2" />
        <ellipse cx="110" cy="106" rx="28" ry="16" transform="rotate(-28 110 106)" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
        <circle cx="110" cy="106" r="3" fill="#1c1e2a" />
        <text x="110" y="196" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#c45624">${lblEll}</text>

        <rect x="208" y="18" width="172" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="222" y1="106" x2="362" y2="106" stroke="#626778" stroke-width="1.4" />
        <polygon points="367,106 359,102.5 359,109.5" fill="#626778" />
        <line x1="294" y1="172" x2="294" y2="38" stroke="#626778" stroke-width="1.4" />
        <polygon points="294,33 290.5,41 297.5,41" fill="#626778" />
        <text x="368" y="118" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">x</text>
        <text x="283" y="41" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">y</text>
        <!-- Asymptotes -->
        <line x1="242" y1="54" x2="346" y2="158" stroke="#9aa1b4" stroke-width="1.2" stroke-dasharray="4 3" />
        <line x1="346" y1="54" x2="242" y2="158" stroke="#9aa1b4" stroke-width="1.2" stroke-dasharray="4 3" />
        <!-- Hyperbola branches -->
        <path d="M 346 70 Q 312 106 346 142" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <path d="M 242 70 Q 276 106 242 142" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <path d="M 258 54 Q 294 88 330 54" fill="none" stroke="#1c1e2a" stroke-width="2" />
        <path d="M 258 158 Q 294 124 330 158" fill="none" stroke="#1c1e2a" stroke-width="2" />
        <text x="294" y="196" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${lblHyp}</text>

        <!-- Right: Lagrange + Sylvester cards -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">q = a(x + by/a)² + (Δ₂ / a)·y²</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δ₁ = a &gt; 0  ∧  Δ₂ = ac − b² &gt; 0</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">q(x) = λ₁y₁² + λ₂y₂²</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Инерция на Силвестър: (n₊, n₋)' : 'Sylvester inertia: (n₊, n₋) invariant'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'improper-integrals-and-convergence') {
    const title = isBg
      ? 'Сходимост на несобствения p-интеграл ∫₁^∞ dx/xᵖ при p > 1 и p ≤ 1'
      : 'Convergence of the improper p-integral ∫₁^∞ dx/xᵖ for p > 1 vs p ≤ 1';
    const caption = isBg
      ? String.raw`Кривата $y = 1/x^2$ (оранжево) спада достатъчно бързо, за да затвори крайно лице $1$, докато опашката на $y = 1/x$ (тъмно) расте логаритмично към $+\infty$.`
      : String.raw`The curve $y = 1/x^2$ (copper) decays fast enough to trap finite area $1$, whereas the tail of $y = 1/x$ (dark) diverges logarithmically toward $+\infty$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Shaded finite area under 1/x^2 from x=1 (112) to x=6 (344) -->
        <path d="M 112 182 L 112 58 C 148 134 210 166 344 178 L 344 182 Z" fill="#fef3ec" />
        <!-- Crisp arrowed axes -->
        <line x1="56" y1="182" x2="358" y2="182" stroke="#626778" stroke-width="1.5" />
        <polygon points="364,182 355,178 355,186" fill="#626778" />
        <line x1="72" y1="196" x2="72" y2="34" stroke="#626778" stroke-width="1.5" />
        <polygon points="72,28 68,37 76,37" fill="#626778" />
        <text x="366" y="176" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">x</text>
        <text x="58" y="37" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y</text>
        <line x1="112" y1="58" x2="112" y2="186" stroke="#9aa1b4" stroke-width="1.2" stroke-dasharray="3 3" />
        <text x="112" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">1</text>
        <text x="336" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">b → ∞</text>
        <!-- Curves 1/x (dark) and 1/x^2 (copper) -->
        <path d="M 112 58 C 154 102 224 134 344 156" fill="none" stroke="#1c1e2a" stroke-width="2.2" />
        <path d="M 112 58 C 148 134 210 166 344 178" fill="none" stroke="#e06d38" stroke-width="2.6" />
        <circle cx="112" cy="58" r="4" fill="#e06d38" />
        <text x="256" y="128" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">1/x → ∞</text>
        <text x="202" y="168" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">1/x² (S = 1)</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">∫₁ᵇ x⁻ᵖ dx = (1 − b¹⁻ᵖ) / (p − 1)</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.8" font-weight="700" fill="#c45624">p &gt; 1: b¹⁻ᵖ → 0  ⇒  I = 1 / (p − 1)</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">p = 1: ∫₁ᵇ (1/x) dx = ln b → +∞</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'p ≤ 1 разходящ  ·  p &gt; 1 сходящ' : 'p ≤ 1 diverges  ·  p &gt; 1 converges'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'ordinary-differential-equations') {
    const title = isBg
      ? 'Поле от направления и интегрални криви на y′ = ky'
      : 'Direction slope field and integral curves of y′ = ky';
    const caption = isBg
      ? String.raw`Във всяка точка $(t, y)$ уравнението задава точния наклон на допирателната. Разделянето на променливите води до единствена интегрална крива през началното условие $y(0) = y_0$.`
      : String.raw`At every point $(t, y)$, the ODE prescribes the tangent slope. Separating variables selects the unique integral curve passing through the initial condition $y(0) = y_0$.`;

    const segs = [];
    for (let ix = 0; ix < 6; ix++) {
      for (let iy = 0; iy < 4; iy++) {
        const px = 92 + ix * 44;
        const py = 166 - iy * 34;
        const yNorm = (176 - py) / 90;
        const slope = 0.65 * yNorm;
        const ang = Math.atan(slope);
        const dx = 9 * Math.cos(ang);
        const dy = 9 * Math.sin(ang);
        segs.push(
          `<line x1="${(px - dx).toFixed(1)}" y1="${(py + dy).toFixed(1)}" x2="${(px + dx).toFixed(1)}" y2="${(py - dy).toFixed(1)}" stroke="#9aa1b4" stroke-width="1.5" stroke-linecap="round" />`
        );
      }
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Crisp arrowed axes (t, y) -->
        <line x1="56" y1="182" x2="358" y2="182" stroke="#626778" stroke-width="1.5" />
        <polygon points="364,182 355,178 355,186" fill="#626778" />
        <line x1="72" y1="196" x2="72" y2="34" stroke="#626778" stroke-width="1.5" />
        <polygon points="72,28 68,37 76,37" fill="#626778" />
        <text x="366" y="176" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">t</text>
        <text x="58" y="37" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y</text>
        ${segs.join('')}
        <!-- Integral curve passing through y0 -->
        <path d="M 72 154 C 150 144 228 118 332 48" fill="none" stroke="#e06d38" stroke-width="2.8" />
        <path d="M 72 168 C 165 162 248 148 340 108" fill="none" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="4 3" />
        <circle cx="72" cy="154" r="4.5" fill="#e06d38" />
        <text x="84" y="150" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">(0, y₀)</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">dy / dt = k · y  ⇒  dy / y = k dt</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">ln |y| = kt + C</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">y(t) = y₀ · e<tspan baseline-shift="super" font-size="72%">kt</tspan></text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Единствена крива при y(0) = y₀' : 'Unique curve fixed by y(0) = y₀'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'multivariable-calculus-and-gradients') {
    const title = isBg
      ? 'Градиентът ∇f е перпендикулярен на линиите на ниво и сочи най-стръмното изкачване'
      : 'The gradient ∇f is perpendicular to level curves and points along steepest ascent';
    const caption = isBg
      ? String.raw`Производната по посока $D_{\vec{u}} f = \nabla f \cdot \vec{u} = \|\nabla f\|\cos\theta$ достига своя максимум при $\theta = 0$ (по посока на $\nabla f$) и е нула по допирателната към линията на ниво.`
      : String.raw`The directional derivative $D_{\vec{u}} f = \nabla f \cdot \vec{u} = \|\nabla f\|\cos\theta$ peaks at $\theta = 0$ (along $\nabla f$) and vanishes along the tangent to the level curve.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Level contour ellipses fill -->
        <ellipse cx="192" cy="116" rx="96" ry="62" fill="#ffffff" />
        <ellipse cx="192" cy="116" rx="64" ry="42" fill="#fef3ec" fill-opacity="0.7" />
        <!-- Crisp arrowed axes -->
        <line x1="60" y1="116" x2="346" y2="116" stroke="#626778" stroke-width="1.4" />
        <polygon points="352,116 343,112.5 343,119.5" fill="#626778" />
        <line x1="192" y1="196" x2="192" y2="34" stroke="#626778" stroke-width="1.4" />
        <polygon points="192,28 188.5,37 195.5,37" fill="#626778" />
        <text x="358" y="120" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">x</text>
        <text x="180" y="36" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y</text>
        <!-- Contour rims -->
        <ellipse cx="192" cy="116" rx="96" ry="62" fill="none" stroke="#9aa1b4" stroke-width="1.6" />
        <ellipse cx="192" cy="116" rx="64" ry="42" fill="none" stroke="#1c1e2a" stroke-width="1.8" />
        <ellipse cx="192" cy="116" rx="32" ry="21" fill="none" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="3 3" />
        <!-- Point P on middle ellipse at (238, 86), tangent line & perpendicular gradient -->
        <line x1="205" y1="64" x2="271" y2="108" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="238" y1="86" x2="270" y2="48" stroke="#e06d38" stroke-width="2.8" />
        <polygon points="274,43 265,47 271,53" fill="#e06d38" />
        <circle cx="238" cy="86" r="4.5" fill="#e06d38" />
        <text x="278" y="49" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">∇f</text>
        <text x="276" y="108" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">f = c</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">∇f = ( ∂f/∂x , ∂f/∂y )</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">D<tspan baseline-shift="sub" font-size="72%">u</tspan> f = ∇f · u = ‖∇f‖ cos θ</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">max D<tspan baseline-shift="sub" font-size="72%">u</tspan> f = ‖∇f‖   (θ = 0)</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">Clairaut: ∂²f/∂x∂y = ∂²f/∂y∂x</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'fourier-series-and-harmonics') {
    const title = isBg
      ? 'Ортогонална проекция на периодична вълна върху синусови хармоници'
      : 'Orthogonal projection of a periodic wave onto sine harmonics';
    const caption = isBg
      ? String.raw`Добавянето на нечетни хармоници $\frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \dots\right)$ приближава правоъгълната вълна чрез ортогоналността на тригонометричния базис.`
      : String.raw`Summing odd harmonics $\frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \dots\right)$ reconstructs the square wave via orthogonality of the trigonometric basis.`;

    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const t = -Math.PI + (2 * Math.PI * i) / 120;
      let val = 0;
      for (const k of [1, 3, 5, 7]) val += (4 / (Math.PI * k)) * Math.sin(k * t);
      const sx = 64 + ((t + Math.PI) / (2 * Math.PI)) * 284;
      const sy = 114 - val * 52;
      pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Crisp arrowed axes -->
        <line x1="48" y1="114" x2="358" y2="114" stroke="#626778" stroke-width="1.4" />
        <polygon points="364,114 355,110.5 355,117.5" fill="#626778" />
        <line x1="206" y1="194" x2="206" y2="34" stroke="#626778" stroke-width="1.4" />
        <polygon points="206,28 202.5,37 209.5,37" fill="#626778" />
        <text x="366" y="108" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">x</text>
        <text x="194" y="36" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y</text>
        <!-- Target square wave (dashed) -->
        <polyline points="64,166 206,166 206,62 348,62" fill="none" stroke="#9aa1b4" stroke-width="1.7" stroke-dasharray="4 3" />
        <!-- Fourier partial sum N=7 -->
        <polyline points="${pts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.5" />
        <text x="68" y="106" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">−π</text>
        <text x="336" y="128" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">π</text>

        <!-- Right proof steps -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">∫<tspan baseline-shift="sub" font-size="68%">−π</tspan><tspan baseline-shift="super" font-size="68%">π</tspan> sin(nx) sin(mx) dx = π · δₙₘ</text>
        <rect x="416" y="84" width="282" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">bₙ = (1/π) ∫<tspan baseline-shift="sub" font-size="68%">−π</tspan><tspan baseline-shift="super" font-size="68%">π</tspan> f(x) sin(nx) dx</text>
        <rect x="416" y="134" width="282" height="58" rx="9" fill="#1c1e2a" />
        <text x="557" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">f(x) = a₀/2 + Σ (aₙcos nx + bₙsin nx)</text>
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Парсевал: енергия = Σ амплитуди²' : 'Parseval: energy = Σ amplitudes²'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  return (
    renderDiscreteProofDiagram(lessonId, lang) ||
    renderDiscreteProofDiagram2(lessonId, lang) ||
    renderAbstractAlgebraProofDiagram(lessonId, lang) ||
    renderCompletenessProofDiagram(lessonId, lang) ||
    renderCompleteness2ProofDiagram(lessonId, lang) ||
    renderCompleteness3ProofDiagram(lessonId, lang) ||
    renderCompleteness4ProofDiagram(lessonId, lang) ||
    renderCompleteness5ProofDiagram(lessonId, lang) ||
    renderCompleteness6ProofDiagram(lessonId, lang) ||
    renderCompleteness7ProofDiagram(lessonId, lang) ||
    renderCompleteness8ProofDiagram(lessonId, lang) ||
    renderCompleteness9ProofDiagram(lessonId, lang) ||
    renderCompleteness10ProofDiagram(lessonId, lang) ||
    renderCompleteness11ProofDiagram(lessonId, lang) ||
    renderCompleteness12ProofDiagram(lessonId, lang) ||
    renderCompleteness13ProofDiagram(lessonId, lang) ||
    renderCompleteness14ProofDiagram(lessonId, lang) ||
    renderCompleteness15ProofDiagram(lessonId, lang)
  );
}
