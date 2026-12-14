// Inline visual diagrams synchronized with specific Worked Examples and Exercise Solutions
// across foundational geometry and algebra lessons. Every number, angle, and label matches
// the exact text of the corresponding example or solution.
import { formatSvgPrimes } from './format-math.js';

function miniSvg(ariaLabel, body, w = 420, h = 152) {
  return formatSvgPrimes(
    `<svg class="mm-sol-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${ariaLabel}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" rx="8" fill="#ffffff" />${body}</svg>`
  );
}

/**
 * Returns an SVG visual paired with a specific worked example (0-based index),
 * or null if that lesson/example does not require a bespoke diagram.
 */
export function renderExampleVisual(lessonId, index, lang) {
  const isBg = lang !== 'en';

  // 1. lines-and-angles
  if (lessonId === 'lines-and-angles') {
    if (index === 0) {
      return {
        title: isBg ? 'Триъгълник с ъгли 55°, 75° и 50°' : 'Triangle with angles 55°, 75°, and 50°',
        svg: miniSvg(
          '55°, 75°, 50°',
          `
          <polygon points="48,132 238,132 162,28" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" stroke-linejoin="round" />
          <path d="M 80 132 A 32 32 0 0 0 68 106" fill="none" stroke="#1c1e2a" stroke-width="2" />
          <text x="84" y="122" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">55°</text>
          <path d="M 218 104 A 34 34 0 0 0 204 132" fill="none" stroke="#2563eb" stroke-width="2" />
          <text x="194" y="122" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">75°</text>
          <path d="M 146 50 A 28 28 0 0 0 177 50" fill="none" stroke="#e06d38" stroke-width="2.4" />
          <text x="162" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">50°</text>
          <rect x="266" y="42" width="136" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="334" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">180° − (55° + 75°)</text>
          <text x="334" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">= 50°</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Равностранен триъгълник: 3 × 60° = 180°' : 'Equilateral triangle: 3 × 60° = 180°',
        svg: miniSvg(
          '60°, 60°, 60°',
          `
          <polygon points="74,132 214,132 144,24" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" stroke-linejoin="round" />
          <text x="104" y="122" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">60°</text>
          <text x="184" y="122" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">60°</text>
          <text x="144" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">60°</text>
          <rect x="256" y="42" width="146" height="68" rx="9" fill="#1c1e2a" />
          <text x="329" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#cfd3df">180° : 3</text>
          <text x="329" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">= 60°</text>
        `
        ),
      };
    }
  }

  // 2. pythagorean-theorem
  if (lessonId === 'pythagorean-theorem') {
    if (index === 0) {
      return {
        title: isBg ? 'Правоъгълен триъгълник 3-4-5' : '3-4-5 right triangle',
        svg: miniSvg(
          '3-4-5',
          `
          <polygon points="62,126 206,126 62,32" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" />
          <rect x="62" y="114" width="12" height="12" fill="none" stroke="#1c1e2a" stroke-width="1.5" />
          <line x1="62" y1="32" x2="206" y2="126" stroke="#e06d38" stroke-width="2.8" />
          <text x="48" y="84" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">a = 3</text>
          <text x="134" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">b = 4</text>
          <text x="148" y="72" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">c = 5</text>
          <rect x="248" y="42" width="154" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="325" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">√(3² + 4²) = √25</text>
          <text x="325" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">c = 5</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Правоъгълен триъгълник 5-12-13' : '5-12-13 right triangle',
        svg: miniSvg(
          '5-12-13',
          `
          <polygon points="62,126 226,126 62,56" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" />
          <rect x="62" y="114" width="12" height="12" fill="none" stroke="#1c1e2a" stroke-width="1.5" />
          <line x1="62" y1="126" x2="226" y2="126" stroke="#e06d38" stroke-width="2.8" />
          <text x="48" y="96" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a = 5</text>
          <text x="144" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">b = 12</text>
          <text x="154" y="82" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">c = 13</text>
          <rect x="252" y="42" width="150" height="68" rx="9" fill="#1c1e2a" />
          <text x="327" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#cfd3df">√(13² − 5²) = √144</text>
          <text x="327" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">b = 12</text>
        `
        ),
      };
    }
  }

  // 3. congruent-triangles
  if (lessonId === 'congruent-triangles') {
    if (index === 0) {
      return {
        title: isBg ? 'Еднакви триъгълници SAS: 6 см, 8 см, 50°' : 'Congruent SAS triangles: 6 cm, 8 cm, 50°',
        svg: miniSvg(
          'SAS 6, 8, 50°',
          `
          <polygon points="32,126 160,126 88,36" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <text x="96" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">8</text>
          <text x="50" y="76" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">6</text>
          <text x="64" y="118" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">50°</text>
          <text x="196" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#e06d38">≅</text>
          <polygon points="232,126 360,126 288,36" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
          <text x="296" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">8</text>
          <text x="250" y="76" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">6</text>
          <text x="264" y="118" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">50°</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Неравенство на триъгълника: 4 + 5 < 10' : 'Triangle inequality fails: 4 + 5 < 10',
        svg: miniSvg(
          '4 + 5 < 10',
          `
          <line x1="48" y1="108" x2="348" y2="108" stroke="#1c1e2a" stroke-width="3" stroke-linecap="round" />
          <text x="198" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">c = 10</text>
          <line x1="48" y1="108" x2="156" y2="62" stroke="#e06d38" stroke-width="2.6" stroke-linecap="round" />
          <text x="94" y="76" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">a = 4</text>
          <line x1="348" y1="108" x2="212" y2="62" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" />
          <text x="290" y="76" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">b = 5</text>
          <line x1="160" y1="62" x2="208" y2="62" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 3" />
          <text x="184" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#dc2626">4 + 5 = 9 &lt; 10</text>
        `
        ),
      };
    }
  }

  // 4. thales-theorem-and-midsegment
  if (lessonId === 'thales-theorem-and-midsegment') {
    if (index === 0) {
      return {
        title: isBg ? 'Талес: OA=4, AB=6, OA′=5 → A′B′=7.5' : 'Thales: OA=4, AB=6, OA′=5 → A′B′=7.5',
        svg: miniSvg(
          'OA=4, AB=6, OA′=5',
          `
          <line x1="36" y1="82" x2="248" y2="28" stroke="#1c1e2a" stroke-width="2" />
          <line x1="36" y1="82" x2="248" y2="132" stroke="#1c1e2a" stroke-width="2" />
          <line x1="122" y1="60" x2="122" y2="103" stroke="#2563eb" stroke-width="2.4" />
          <line x1="224" y1="34" x2="224" y2="126" stroke="#e06d38" stroke-width="2.4" />
          <text x="80" y="60" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">4</text>
          <text x="172" y="38" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">6</text>
          <text x="80" y="114" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">5</text>
          <text x="172" y="132" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">7.5</text>
          <rect x="266" y="42" width="138" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="335" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">4 / 6 = 5 / A′B′</text>
          <text x="335" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">A′B′ = 7.5</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Трапец с основи 14 и 6, средна отсечка 10' : 'Trapezoid with bases 14 & 6, midsegment 10',
        svg: miniSvg(
          'a=14, b=6, m=10',
          `
          <polygon points="44,126 236,126 196,34 84,34" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="64" y1="80" x2="216" y2="80" stroke="#e06d38" stroke-width="2.6" />
          <text x="140" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">b = 6</text>
          <text x="140" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">m = 10</text>
          <text x="140" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a = 14</text>
          <rect x="262" y="42" width="142" height="68" rx="9" fill="#1c1e2a" />
          <text x="333" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">m = (14 + 6)/2 = 10</text>
          <text x="333" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">S = 10 · 5 = 50</text>
        `
        ),
      };
    }
  }

  // 5. circle-angles-and-tangents
  if (lessonId === 'circle-angles-and-tangents') {
    if (index === 0) {
      return {
        title: isBg ? 'Централен 130° и вписан 65°' : 'Central 130° and inscribed 65°',
        svg: miniSvg(
          '130° -> 65°',
          `
          <circle cx="126" cy="76" r="56" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="126" y1="76" x2="76" y2="101" stroke="#e06d38" stroke-width="2" />
          <line x1="126" y1="76" x2="176" y2="101" stroke="#e06d38" stroke-width="2" />
          <line x1="126" y1="20" x2="76" y2="101" stroke="#2563eb" stroke-width="2" />
          <line x1="126" y1="20" x2="176" y2="101" stroke="#2563eb" stroke-width="2" />
          <text x="126" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">130°</text>
          <text x="126" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">65°</text>
          <rect x="228" y="42" width="174" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="315" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">∠ACB = ½ ∠AOB</text>
          <text x="315" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">130° / 2 = 65°</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Допирателна PT = 12 при R = 5, OP = 13' : 'Tangent PT = 12 for R = 5, OP = 13',
        svg: miniSvg(
          'R=5, OP=13, PT=12',
          `
          <circle cx="96" cy="78" r="46" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="96" y1="78" x2="112" y2="35" stroke="#2563eb" stroke-width="2.2" />
          <line x1="112" y1="35" x2="236" y2="78" stroke="#e06d38" stroke-width="2.6" />
          <line x1="96" y1="78" x2="236" y2="78" stroke="#1c1e2a" stroke-width="2" />
          <circle cx="96" cy="78" r="3.5" fill="#1c1e2a" />
          <circle cx="112" cy="35" r="3.5" fill="#e06d38" />
          <circle cx="236" cy="78" r="3.5" fill="#1c1e2a" />
          <text x="94" y="54" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">5</text>
          <text x="180" y="48" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">PT=12</text>
          <text x="166" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">OP = 13</text>
          <rect x="262" y="42" width="142" height="68" rx="9" fill="#1c1e2a" />
          <text x="333" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">√(13² − 5²)</text>
          <text x="333" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">PT = 12</text>
        `
        ),
      };
    }
  }

  // 6. quadrilaterals
  if (lessonId === 'quadrilaterals') {
    if (index === 0) {
      return {
        title: isBg ? 'Успоредник a=8, h=3.5, 50° и 130°' : 'Parallelogram a=8, h=3.5, 50° & 130°',
        svg: miniSvg(
          'Parallelogram 8 x 3.5',
          `
          <polygon points="46,124 202,124 238,40 82,40" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="82" y1="40" x2="82" y2="124" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
          <text x="124" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a = 8</text>
          <text x="90" y="88" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">3.5</text>
          <text x="64" y="116" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">50°</text>
          <text x="100" y="56" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">130°</text>
          <rect x="262" y="42" width="142" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="333" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">S = 8 · 3.5</text>
          <text x="333" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">S = 28 cm²</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Ромб с диагонали 10 и 24 → страна 13' : 'Rhombus with diagonals 10 & 24 → side 13',
        svg: miniSvg(
          'Rhombus d1=10, d2=24',
          `
          <polygon points="134,24 226,76 134,128 42,76" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="134" y1="24" x2="134" y2="128" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
          <line x1="42" y1="76" x2="226" y2="76" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
          <text x="144" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">5</text>
          <text x="180" y="70" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">12</text>
          <text x="190" y="46" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">13</text>
          <rect x="256" y="42" width="148" height="68" rx="9" fill="#1c1e2a" />
          <text x="330" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">√(5² + 12²) = 13</text>
          <text x="330" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">S = 120 cm²</text>
        `
        ),
      };
    }
  }

  // 7. similar-triangles
  if (lessonId === 'similar-triangles' && index === 1) {
    return {
      title: isBg ? 'Дърво и пръчка по сенките: 2 / 1.5 = H / 9' : 'Tree & pole shadows: 2 / 1.5 = H / 9',
      svg: miniSvg(
        'Shadow proportion H=12m',
        `
        <line x1="28" y1="128" x2="262" y2="128" stroke="#626778" stroke-width="1.6" />
        <line x1="68" y1="128" x2="68" y2="96" stroke="#2563eb" stroke-width="3" />
        <line x1="68" y1="96" x2="96" y2="128" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 2" />
        <text x="58" y="114" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">2m</text>
        <text x="82" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#2563eb">1.5m</text>
        <line x1="160" y1="128" x2="160" y2="28" stroke="#0d766e" stroke-width="4" />
        <line x1="160" y1="28" x2="246" y2="128" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="150" y="76" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">H=12m</text>
        <text x="203" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#1c1e2a">9m</text>
        <rect x="274" y="42" width="132" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="340" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">H / 9 = 2 / 1.5</text>
        <text x="340" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">H = 12 m</text>
      `
      ),
    };
  }

  // 8. coordinate-plane
  if (lessonId === 'coordinate-plane' && index === 0) {
    return {
      title: isBg ? 'Разстояние A(1, 2) до B(4, 6) = 5' : 'Distance from A(1, 2) to B(4, 6) = 5',
      svg: miniSvg(
        'A(1,2) to B(4,6)',
        `
        <line x1="40" y1="128" x2="240" y2="128" stroke="#9aa0b2" stroke-width="1.4" />
        <line x1="56" y1="138" x2="56" y2="18" stroke="#9aa0b2" stroke-width="1.4" />
        <polygon points="88,104 196,104 196,32" fill="#fef3ec" stroke="#1c1e2a" stroke-width="1.8" />
        <line x1="88" y1="104" x2="196" y2="32" stroke="#e06d38" stroke-width="2.8" />
        <circle cx="88" cy="104" r="4" fill="#1c1e2a" />
        <circle cx="196" cy="32" r="4" fill="#1c1e2a" />
        <text x="84" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">A(1,2)</text>
        <text x="200" y="24" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">B(4,6)</text>
        <text x="142" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">Δx=3</text>
        <text x="204" y="72" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">Δy=4</text>
        <rect x="262" y="42" width="142" height="68" rx="9" fill="#1c1e2a" />
        <text x="333" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">√(3² + 4²)</text>
        <text x="333" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#ffffff">d = 5</text>
      `
      ),
    };
  }

  // 10. isosceles-triangle-and-triangle-inequality
  if (lessonId === 'isosceles-triangle-and-triangle-inequality') {
    if (index === 0) {
      return {
        title: isBg ? 'Равнобедрен триъгълник: 44°, 68°, 68° и външен ъгъл 136°' : 'Isosceles triangle: 44°, 68°, 68° & exterior 136°',
        svg: miniSvg(
          'Isosceles 44 68 68 and ext 136',
          `
          <polygon points="56,126 184,126 120,34" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="120" y1="34" x2="176" y2="10" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
          <text x="120" y="60" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">44°</text>
          <text x="80" y="118" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">68°</text>
          <text x="160" y="118" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">68°</text>
          <text x="162" y="36" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">136°</text>
          <rect x="226" y="40" width="176" height="72" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="314" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">(180° − 44°) / 2 = 68°</text>
          <text x="314" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">68° + 68° = 136°</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Интервал за третата страна: 3 < c < 13' : 'Valid third-side range: 3 < c < 13',
        svg: miniSvg(
          'Third side range 3 < c < 13',
          `
          <line x1="34" y1="78" x2="236" y2="78" stroke="#626778" stroke-width="2" />
          <line x1="76" y1="78" x2="204" y2="78" stroke="#e06d38" stroke-width="4.5" />
          <circle cx="76" cy="78" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
          <circle cx="204" cy="78" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
          <text x="76" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">3</text>
          <text x="204" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">13</text>
          <text x="140" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">3 &lt; c &lt; 13</text>
          <rect x="252" y="40" width="150" height="72" rx="9" fill="#1c1e2a" />
          <text x="327" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">|8 − 5| &lt; c &lt; 8 + 5</text>
          <text x="327" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#86e3d3">5 + 8 = 13 &gt; 12 ✓</text>
        `
        ),
      };
    }
  }

  // 11. inscribed-and-circumscribed-circles
  if (lessonId === 'inscribed-and-circumscribed-circles' && index === 0) {
    return {
      title: isBg ? 'Правоъгълен 6-8-10: R = 5 и r = 2' : 'Right 6-8-10 triangle: R = 5 and r = 2',
      svg: miniSvg(
        'Right 6-8-10 R=5 r=2',
        `
        <circle cx="116" cy="76" r="58" fill="#f7f8fa" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
        <polygon points="74,116 158,116 74,36" fill="#ffffff" fill-opacity="0.8" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="98" cy="92" r="24" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="116" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">a=8</text>
        <text x="64" y="80" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">b=6</text>
        <text x="128" y="68" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">c=10</text>
        <rect x="214" y="38" width="188" height="76" rx="9" fill="#1c1e2a" />
        <text x="308" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#93c5fd">R = 10 / 2 = 5</text>
        <text x="308" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#f3a683">r = 24 / 12 = 2</text>
      `
      ),
    };
  }

  // 12. algebraic-expressions-and-monomials
  if (lessonId === 'algebraic-expressions-and-monomials' && index === 1) {
    return {
      title: isBg ? 'Плочки на (2x − 3)(x + 4) → 2x² + 5x − 12' : 'Area tiles of (2x − 3)(x + 4) → 2x² + 5x − 12',
      svg: miniSvg(
        'Tiles (2x-3)(x+4)',
        `
        <rect x="44" y="32" width="84" height="44" fill="#1c1e2a" />
        <rect x="128" y="32" width="84" height="44" fill="#edf3ff" stroke="#2563eb" stroke-width="1.6" />
        <rect x="44" y="76" width="84" height="44" fill="#e8f6f4" stroke="#0d766e" stroke-width="1.6" />
        <rect x="128" y="76" width="84" height="44" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="86" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">2x²</text>
        <text x="170" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">+8x</text>
        <text x="86" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">−3x</text>
        <text x="170" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">−12</text>
        <rect x="234" y="38" width="168" height="76" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="318" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">2x² + 5x − 12 − 2x²</text>
        <text x="318" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">= 5x − 12</text>
      `
      ),
    };
  }

  // 13. linear-inequalities-and-intervals
  if (lessonId === 'linear-inequalities-and-intervals' && index === 1) {
    return {
      title: isBg ? 'Сечение на (2, +∞) и (−∞, 6] → (2, 6]' : 'Intersection of (2, +∞) and (−∞, 6] → (2, 6]',
      svg: miniSvg(
        'Interval intersection (2, 6]',
        `
        <line x1="28" y1="78" x2="246" y2="78" stroke="#626778" stroke-width="2" />
        <line x1="94" y1="62" x2="236" y2="62" stroke="#2563eb" stroke-width="2.5" />
        <line x1="36" y1="94" x2="188" y2="94" stroke="#0d766e" stroke-width="2.5" />
        <line x1="94" y1="78" x2="188" y2="78" stroke="#e06d38" stroke-width="5" />
        <circle cx="94" cy="78" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="188" cy="78" r="5" fill="#e06d38" />
        <text x="94" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">2</text>
        <text x="188" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">6</text>
        <rect x="260" y="38" width="144" height="76" rx="9" fill="#1c1e2a" />
        <text x="332" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">x &gt; 2  ∩  x ≤ 6</text>
        <text x="332" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#86e3d3">x ∈ (2, 6]</text>
      `
      ),
    };
  }

  // 14. vietas-formulas-and-quadratic-factoring
  if (lessonId === 'vietas-formulas-and-quadratic-factoring' && index === 1) {
    return {
      title: isBg ? 'Виет за x² − 5x + 2 = 0: x₁² + x₂² = 21' : 'Vieta for x² − 5x + 2 = 0: x₁² + x₂² = 21',
      svg: miniSvg(
        'Vieta S=5 P=2',
        `
        <rect x="24" y="32" width="166" height="86" rx="9" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="107" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">S = x₁ + x₂ = 5</text>
        <text x="107" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#0d766e">P = x₁ · x₂ = 2</text>
        <rect x="208" y="32" width="196" height="86" rx="9" fill="#1c1e2a" />
        <text x="306" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">x₁² + x₂² = 5² − 4 = 21</text>
        <text x="306" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">1/x₁ + 1/x₂ = 5/2 = 2.5</text>
      `
      ),
    };
  }

  // 15. nonlinear-and-quadratic-systems
  if (lessonId === 'nonlinear-and-quadratic-systems' && index === 0) {
    return {
      title: isBg ? 'Права y = x + 2 и парабола y = x² → (−1, 1) и (2, 4)' : 'Line y = x + 2 & parabola y = x² → (−1, 1) & (2, 4)',
      svg: miniSvg(
        'Line and parabola intersections',
        `
        <line x1="28" y1="122" x2="212" y2="122" stroke="#9aa0b2" stroke-width="1.3" />
        <line x1="112" y1="138" x2="112" y2="18" stroke="#9aa0b2" stroke-width="1.3" />
        <path d="M 52 24 Q 112 220 172 24" fill="none" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="44" y1="130" x2="188" y2="28" stroke="#2563eb" stroke-width="2.2" />
        <circle cx="84" cy="102" r="4.8" fill="#e06d38" />
        <circle cx="162" cy="46" r="4.8" fill="#e06d38" />
        <text x="64" y="96" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">(−1,1)</text>
        <text x="170" y="44" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">(2,4)</text>
        <rect x="228" y="38" width="176" height="76" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="316" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">x² − x − 2 = 0</text>
        <text x="316" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">(−1, 1),  (2, 4)</text>
      `
      ),
    };
  }

  // 16. integer-operations-and-sign-rules
  if (lessonId === 'integer-operations-and-sign-rules' && index === 2) {
    return {
      title: isBg ? 'Разлика между (−4)² = +16 и −4² = −16' : 'Difference between (−4)² = +16 and −4² = −16',
      svg: miniSvg(
        'Sign of powers comparison',
        `
        <rect x="24" y="34" width="176" height="84" rx="9" fill="#e8f6f4" stroke="#0d766e" />
        <text x="112" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#0d766e">(−4)² = (−4)·(−4)</text>
        <text x="112" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="800" fill="#0d766e">= +16</text>
        <rect x="220" y="34" width="176" height="84" rx="9" fill="#fef3ec" stroke="#e06d38" />
        <text x="308" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">−4² = −(4 · 4)</text>
        <text x="308" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="800" fill="#c45624">= −16</text>
      `
      ),
    };
  }

  // 17. fraction-operations-and-word-problems
  if (lessonId === 'fraction-operations-and-word-problems' && index === 0) {
    return {
      title: isBg ? 'Общ знаменател НОК(6, 8) = 24: 5/6 + 3/8 = 29/24' : 'LCD LCM(6, 8) = 24: 5/6 + 3/8 = 29/24',
      svg: miniSvg(
        'Common denominator 24',
        `
        <rect x="24" y="30" width="166" height="90" rx="9" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="107" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">5/6 = 20/24</text>
        <text x="107" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#0d766e">3/8 = 9/24</text>
        <rect x="208" y="30" width="196" height="90" rx="9" fill="#1c1e2a" />
        <text x="306" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" fill="#cfd3df">(20 + 9) / 24</text>
        <text x="306" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#f3a683">= 29/24 = 1 5/24</text>
      `
      ),
    };
  }

  // 18. trapezoids-and-special-quadrilaterals
  if (lessonId === 'trapezoids-and-special-quadrilaterals' && index === 0) {
    return {
      title: isBg ? 'Равнобедрен трапец: AH = 3, h = 4, S = 52 cm²' : 'Isosceles trapezoid: AH = 3, h = 4, S = 52 cm²',
      svg: miniSvg(
        'Isosceles trapezoid height via Pythagoras',
        `
        <polygon points="36,124 216,124 180,38 72,38" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2" />
        <line x1="72" y1="38" x2="72" y2="124" stroke="#e06d38" stroke-width="2" stroke-dasharray="4 3" />
        <text x="126" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">b = 10</text>
        <text x="44" y="78" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">5</text>
        <text x="82" y="88" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">h=4</text>
        <text x="54" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">3</text>
        <rect x="236" y="34" width="168" height="82" rx="9" fill="#1c1e2a" />
        <text x="320" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">h = √(5² − 3²) = 4</text>
        <text x="320" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">S = 13 · 4 = 52</text>
      `
      ),
    };
  }

  // 19. metric-relations-in-circle-and-power-of-a-point
  if (lessonId === 'metric-relations-in-circle-and-power-of-a-point' && index === 1) {
    return {
      title: isBg ? 'Допирателна PT = 6 и секуща PA = 4 → PB = 9, AB = 5' : 'Tangent PT = 6 & secant PA = 4 → PB = 9, AB = 5',
      svg: miniSvg(
        'Tangent secant 6 squared = 4 times 9',
        `
        <circle cx="152" cy="76" r="50" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <line x1="28" y1="104" x2="128" y2="32" stroke="#e06d38" stroke-width="2.4" />
        <line x1="28" y1="104" x2="200" y2="62" stroke="#2563eb" stroke-width="2.2" />
        <circle cx="28" cy="104" r="4" fill="#1c1e2a" />
        <circle cx="128" cy="32" r="4" fill="#e06d38" />
        <circle cx="104" cy="86" r="4" fill="#2563eb" />
        <circle cx="200" cy="62" r="4" fill="#2563eb" />
        <text x="72" y="56" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">6</text>
        <text x="66" y="106" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">4</text>
        <text x="150" y="92" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">AB = 5</text>
        <rect x="224" y="34" width="180" height="82" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="314" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">6² = 4 · PB ⇒ PB = 9</text>
        <text x="314" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">AB = 9 − 4 = 5</text>
      `
      ),
    };
  }

  // 20. unit-circle-radians-and-reduction-formulas
  if (lessonId === 'unit-circle-radians-and-reduction-formulas' && index === 0) {
    return {
      title: isBg ? '150° = 180° − 30° във II квадрант: (−√3/2, 1/2)' : '150° = 180° − 30° in QII: (−√3/2, 1/2)',
      svg: miniSvg(
        'Unit circle 150 degrees',
        `
        <line x1="40" y1="86" x2="200" y2="86" stroke="#9aa0b2" stroke-width="1.3" />
        <line x1="120" y1="20" x2="120" y2="142" stroke="#9aa0b2" stroke-width="1.3" />
        <circle cx="120" cy="86" r="54" fill="none" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="120" y1="86" x2="73" y2="59" stroke="#e06d38" stroke-width="2.5" />
        <circle cx="73" cy="59" r="4.5" fill="#e06d38" />
        <text x="72" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">150°</text>
        <rect x="220" y="34" width="184" height="82" rx="9" fill="#1c1e2a" />
        <text x="312" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">sin 150° = +1/2</text>
        <text x="312" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">cos 150° = −√3/2</text>
      `
      ),
    };
  }

  // 21. biquadratic-and-substitution-equations
  if (lessonId === 'biquadratic-and-substitution-equations' && index === 0) {
    return {
      title: isBg ? 'x⁴ − 13x² + 36 = 0 → t = 4, 9 → x ∈ {−3, −2, 2, 3}' : 'x⁴ − 13x² + 36 = 0 → t = 4, 9 → x ∈ {−3, −2, 2, 3}',
      svg: miniSvg(
        'Biquadratic four symmetric roots',
        `
        <line x1="28" y1="88" x2="212" y2="88" stroke="#626778" stroke-width="1.5" />
        ${[-3, -2, 2, 3]
          .map(
            (r) =>
              `<circle cx="${(120 + r * 26).toFixed(1)}" cy="88" r="4.8" fill="#e06d38" />
               <text x="${(120 + r * 26).toFixed(1)}" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${r}</text>`
          )
          .join('')}
        <text x="120" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">t₁ = 4,  t₂ = 9</text>
        <rect x="228" y="34" width="176" height="82" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="316" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">x² = 4  or  x² = 9</text>
        <text x="316" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">{−3, −2, 2, 3}</text>
      `
      ),
    };
  }

  // 22. decimal-operations-and-place-value-shifts
  if (lessonId === 'decimal-operations-and-place-value-shifts' && index === 1) {
    return {
      title: isBg ? '2.4 · 0.35: 1 + 2 = 3 знака след запетаята → 0.84' : '2.4 · 0.35: 1 + 2 = 3 decimal places → 0.84',
      svg: miniSvg(
        'Decimal multiplication 2.4 times 0.35',
        `
        <rect x="24" y="26" width="182" height="98" rx="9" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="115" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">24 · 35 = 840</text>
        <text x="115" y="90" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#2563eb">${isBg ? '1 + 2 = 3 знака отдясно' : '1 + 2 = 3 digits from right'}</text>
        <rect x="224" y="34" width="180" height="82" rx="9" fill="#1c1e2a" />
        <text x="314" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#cfd3df">840 → 0.840</text>
        <text x="314" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#86e3d3">= 0.84</text>
      `
      ),
    };
  }

  // 23. integer-and-fractional-exponents
  if (lessonId === 'integer-and-fractional-exponents' && index === 1) {
    return {
      title: isBg ? '16⁻³/⁴ = 1 / (⁴√16)³ = 1 / 2³ = 1/8' : '16⁻³/⁴ = 1 / (⁴√16)³ = 1 / 2³ = 1/8',
      svg: miniSvg(
        'Fractional negative exponent 16 to -3/4',
        `
        <rect x="20" y="34" width="114" height="82" rx="9" fill="#eef4ff" stroke="#bfdbfe" />
        <text x="77" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">16⁻³/⁴</text>
        <text x="77" y="94" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#626778">${isBg ? 'обърни дробта' : 'flip reciprocal'}</text>
        <text x="148" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#1c1e2a">→</text>
        <rect x="164" y="34" width="116" height="82" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="222" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1 / (⁴√16)³</text>
        <text x="222" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">⁴√16 = 2</text>
        <text x="294" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#1c1e2a">→</text>
        <rect x="310" y="34" width="96" height="82" rx="9" fill="#1c1e2a" />
        <text x="358" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#86e3d3">1 / 8</text>
      `
      ),
    };
  }

  // 24. angle-bisector-theorem-and-triangle-ratios
  if (lessonId === 'angle-bisector-theorem-and-triangle-ratios' && index === 0) {
    return {
      title: isBg ? 'a = 6, b = 9, c = 10 → AD = 6, DB = 4' : 'a = 6, b = 9, c = 10 → AD = 6, DB = 4',
      svg: miniSvg(
        'Angle bisector split 6 and 4',
        `
        <polygon points="32,124 202,124 128,30" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <line x1="128" y1="30" x2="134" y2="124" stroke="#e06d38" stroke-width="2.5" />
        <text x="72" y="72" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">b = 9</text>
        <text x="170" y="72" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">a = 6</text>
        <text x="82" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">AD = 6</text>
        <text x="168" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">DB = 4</text>
        <rect x="224" y="34" width="180" height="82" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="314" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">AD / DB = 9 / 6 = 3 / 2</text>
        <text x="314" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">3x + 2x = 10 ⇒ 6 &amp; 4</text>
      `
      ),
    };
  }

  // 25. prisms-pyramids-and-solids-of-revolution
  if (lessonId === 'prisms-pyramids-and-solids-of-revolution' && index === 0) {
    return {
      title: isBg ? 'Конус r = 3, h = 4 → l = 5, S = 15π, S₁ = 24π' : 'Cone r = 3, h = 4 → l = 5, S = 15π, S₁ = 24π',
      svg: miniSvg(
        'Cone surface area 3-4-5',
        `
        <polygon points="108,24 58,120 158,120" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2" />
        <ellipse cx="108" cy="120" rx="50" ry="11" fill="#eef4ff" stroke="#1c1e2a" stroke-width="1.6" />
        <line x1="108" y1="24" x2="108" y2="120" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="98" y="78" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">4</text>
        <text x="132" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">3</text>
        <text x="144" y="74" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">l = 5</text>
        <rect x="204" y="34" width="200" height="82" rx="9" fill="#1c1e2a" />
        <text x="304" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">S = π·3·5 = 15π</text>
        <text x="304" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">S₁ = 15π + 9π = 24π</text>
      `
      ),
    };
  }

  // 26. parametric-linear-and-quadratic-equations
  if (lessonId === 'parametric-linear-and-quadratic-equations' && index === 1) {
    return {
      title: isBg ? 'mx² − 4x + 1 = 0 има 1 корен при m = 0 (линейно) и m = 4 (D = 0)' : 'mx² − 4x + 1 = 0 has 1 root at m = 0 (linear) and m = 4 (D = 0)',
      svg: miniSvg(
        'Parametric quadratic critical m=0 and m=4',
        `
        <line x1="28" y1="84" x2="210" y2="84" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="82" cy="84" r="5.5" fill="#e06d38" />
        <circle cx="164" cy="84" r="5.5" fill="#2563eb" />
        <text x="82" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">m = 0</text>
        <text x="82" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">x = 1/4</text>
        <text x="164" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">m = 4</text>
        <text x="164" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">D = 0</text>
        <rect x="226" y="34" width="178" height="82" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="315" y="64" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${isBg ? 'Точно 1 корен:' : 'Exactly 1 root:'}</text>
        <text x="315" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">m ∈ {0, 4}</text>
      `
      ),
    };
  }

  // 27. descriptive-statistics-charts-and-averages
  if (lessonId === 'descriptive-statistics-charts-and-averages' && index === 1) {
    return {
      title: isBg ? 'Екстремна стойност: x̄ скача от 1200 на 2200, но Me остава 1200' : 'Outlier impact: mean jumps from 1200 to 2200 while median stays 1200',
      svg: miniSvg(
        'Outlier shifts mean but not median',
        `
        <rect x="28" y="100" width="22" height="24" rx="3" fill="#2563eb" />
        <rect x="58" y="96" width="22" height="28" rx="3" fill="#2563eb" />
        <rect x="88" y="92" width="22" height="32" rx="3" fill="#0d766e" />
        <rect x="118" y="88" width="22" height="36" rx="3" fill="#2563eb" />
        <rect x="148" y="28" width="22" height="96" rx="3" fill="#e06d38" />
        <line x1="20" y1="124" x2="184" y2="124" stroke="#626778" stroke-width="1.4" />
        <text x="99" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">Me = 1200</text>
        <rect x="200" y="34" width="204" height="82" rx="9" fill="#1c1e2a" />
        <text x="302" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">x̄: 1200 → 2200</text>
        <text x="302" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">Me = 1200 (const)</text>
      `
      ),
    };
  }

  return null;
}

/**
 * Returns an SVG visual paired with a specific exercise solution (0-based index),
 * revealed inside <details> right alongside the solution explanation.
 */
export function renderExerciseSolutionVisual(lessonId, index, lang) {
  const isBg = lang !== 'en';

  // 1. lines-and-angles
  if (lessonId === 'lines-and-angles') {
    if (index === 0) {
      return {
        title: isBg ? 'Правоъгълен триъгълник: 34° + 56° = 90°' : 'Right triangle: 34° + 56° = 90°',
        svg: miniSvg(
          'Right triangle 34° and 56°',
          `
          <polygon points="58,128 216,128 58,34" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <rect x="58" y="116" width="12" height="12" fill="none" stroke="#1c1e2a" stroke-width="1.5" />
          <path d="M 184 128 A 32 32 0 0 1 189 112" fill="none" stroke="#2563eb" stroke-width="2.2" />
          <text x="176" y="120" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">34°</text>
          <path d="M 58 64 A 30 30 0 0 0 84 49" fill="none" stroke="#e06d38" stroke-width="2.4" />
          <text x="76" y="72" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">56°</text>
          <rect x="248" y="42" width="154" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="325" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">90° − 34°</text>
          <text x="325" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">= 56°</text>
        `
        ),
      };
    }
    if (index === 1) {
      const pts = [0, 1, 2, 3, 4, 5].map((i) => {
        const a = (-150 + i * 60) * (Math.PI / 180);
        return [124 + 54 * Math.cos(a), 76 + 54 * Math.sin(a)];
      });
      const poly = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
      return {
        title: isBg ? 'Шестоъгълник разделен на 4 триъгълника = 720°' : 'Hexagon split into 4 triangles = 720°',
        svg: miniSvg(
          'Hexagon 4 triangles = 720°',
          `
          <polygon points="${poly}" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[2][0]}" y2="${pts[2][1]}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
          <line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[3][0]}" y2="${pts[3][1]}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
          <line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[4][0]}" y2="${pts[4][1]}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
          <circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="4" fill="#e06d38" />
          <rect x="226" y="42" width="176" height="68" rx="9" fill="#1c1e2a" />
          <text x="314" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">(6 − 2) · 180° = 4 · 180°</text>
          <text x="314" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">= 720°</text>
        `
        ),
      };
    }
  }

  // 2. congruent-triangles
  if (lessonId === 'congruent-triangles') {
    if (index === 0) {
      return {
        title: isBg ? 'Равнобедрен триъгълник: 40°, 70°, 70°' : 'Isosceles triangle: 40°, 70°, 70°',
        svg: miniSvg(
          'Isosceles 40, 70, 70',
          `
          <polygon points="68,128 192,128 130,24" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <text x="130" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">40°</text>
          <text x="92" y="118" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">70°</text>
          <text x="168" y="118" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">70°</text>
          <rect x="234" y="42" width="168" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="318" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">(180° − 40°) / 2</text>
          <text x="318" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#c45624">∠A = ∠B = 70°</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Пресичащи се в средата O отсечки: △AOC ≅ △BOD' : 'Bisecting segments at O: △AOC ≅ △BOD',
        svg: miniSvg(
          'Bowtie SAS congruence',
          `
          <polygon points="48,40 136,78 48,116" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
          <polygon points="224,40 136,78 224,116" fill="#edf3ff" stroke="#2563eb" stroke-width="2" />
          <circle cx="136" cy="78" r="4" fill="#1c1e2a" />
          <text x="136" y="64" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">O</text>
          <text x="38" y="42" text-anchor="end" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">A</text>
          <text x="38" y="120" text-anchor="end" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">C</text>
          <text x="234" y="42" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">D</text>
          <text x="234" y="120" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">B</text>
          <rect x="256" y="42" width="148" height="68" rx="9" fill="#1c1e2a" />
          <text x="330" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#cfd3df">△AOC ≅ △BOD (SAS)</text>
          <text x="330" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">AC = BD</text>
        `
        ),
      };
    }
  }

  // 3. pythagorean-theorem
  if (lessonId === 'pythagorean-theorem') {
    if (index === 0) {
      return {
        title: isBg ? 'Катети 6 и 8 → хипотенуза 10' : 'Legs 6 & 8 → hypotenuse 10',
        svg: miniSvg(
          '6-8-10 right triangle',
          `
          <polygon points="56,126 206,126 56,34" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <rect x="56" y="114" width="12" height="12" fill="none" stroke="#1c1e2a" stroke-width="1.5" />
          <line x1="56" y1="34" x2="206" y2="126" stroke="#e06d38" stroke-width="2.8" />
          <text x="44" y="84" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">6</text>
          <text x="131" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">8</text>
          <text x="148" y="72" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">c = 10</text>
          <rect x="244" y="42" width="158" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="323" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">√(6² + 8²) = √100</text>
          <text x="323" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">c = 10</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Проверка 5² + 6² = 61 ≠ 64 = 8²' : 'Check 5² + 6² = 61 ≠ 64 = 8²',
        svg: miniSvg(
          '5-6-8 not right',
          `
          <polygon points="48,126 218,126 112,42" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <text x="72" y="78" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">5</text>
          <text x="174" y="78" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">6</text>
          <text x="133" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#dc2626">8</text>
          <rect x="244" y="42" width="158" height="68" rx="9" fill="#1c1e2a" />
          <text x="323" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">5² + 6² = 61 ≠ 64</text>
          <text x="323" y="94" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#f3c4ab">${isBg ? 'Не е правоъгълен' : 'Not right-angled'}</text>
        `
        ),
      };
    }
  }

  // 4. thales-theorem-and-midsegment
  if (lessonId === 'thales-theorem-and-midsegment') {
    if (index === 0) {
      return {
        title: isBg ? 'Триъгълник от средните отсечки: P = 2 × 18 = 36' : 'Medial triangle: P = 2 × 18 = 36',
        svg: miniSvg(
          'Medial triangle P=36',
          `
          <polygon points="52,132 212,132 132,24" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <polygon points="92,78 172,78 132,132" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
          <text x="132" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">P₁=18</text>
          <rect x="242" y="42" width="160" height="68" rx="9" fill="#1c1e2a" />
          <text x="322" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">P = 2 · P₁</text>
          <text x="322" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#ffffff">P = 36 cm</text>
        `
        ),
      };
    }
    if (index === 1) {
      return {
        title: isBg ? 'Трапец със средна отсечка 12 → основи 10 и 14' : 'Trapezoid midsegment 12 → bases 10 & 14',
        svg: miniSvg(
          'Trapezoid b=10, a=14',
          `
          <polygon points="48,126 226,126 196,34 78,34" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <line x1="63" y1="80" x2="211" y2="80" stroke="#e06d38" stroke-width="2.5" />
          <text x="137" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">b = 10</text>
          <text x="137" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">m = 12</text>
          <text x="137" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a = 14</text>
          <rect x="250" y="42" width="152" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
          <text x="326" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">(b + b + 4)/2 = 12</text>
          <text x="326" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">b = 10, a = 14</text>
        `
        ),
      };
    }
  }

  // 5. circle-angles-and-tangents
  if (lessonId === 'circle-angles-and-tangents' && index === 1) {
    return {
      title: isBg ? 'Пресичащи се хорди: 6 × 4 = 3 × PD → PD = 8' : 'Intersecting chords: 6 × 4 = 3 × PD → PD = 8',
      svg: miniSvg(
        'Intersecting chords PD=8',
        `
        <circle cx="122" cy="76" r="56" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <line x1="72" y1="52" x2="174" y2="96" stroke="#2563eb" stroke-width="2.2" />
        <line x1="92" y1="124" x2="156" y2="32" stroke="#e06d38" stroke-width="2.2" />
        <circle cx="127" cy="76" r="4" fill="#1c1e2a" />
        <text x="98" y="60" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">6</text>
        <text x="150" y="84" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">4</text>
        <text x="108" y="108" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">3</text>
        <text x="144" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">8</text>
        <rect x="224" y="42" width="178" height="68" rx="9" fill="#1c1e2a" />
        <text x="313" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">6 · 4 = 3 · PD</text>
        <text x="313" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#ffffff">PD = 8 cm</text>
      `
      ),
    };
  }

  // 6. triangle-centers-and-lines
  if (lessonId === 'triangle-centers-and-lines' && index === 0) {
    return {
      title: isBg ? 'Медиана 15 см разделена 2 : 1 → 10 см и 5 см' : 'Median 15 cm split 2 : 1 → 10 cm & 5 cm',
      svg: miniSvg(
        'Median 15cm -> 10cm + 5cm',
        `
        <line x1="44" y1="78" x2="244" y2="78" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="44" y1="78" x2="177" y2="78" stroke="#e06d38" stroke-width="4" />
        <line x1="177" y1="78" x2="244" y2="78" stroke="#2563eb" stroke-width="4" />
        <circle cx="44" cy="78" r="4.5" fill="#1c1e2a" /><text x="44" y="102" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#171821">A</text>
        <circle cx="177" cy="78" r="5" fill="#e06d38" /><text x="177" y="102" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#c45624">G</text>
        <circle cx="244" cy="78" r="4.5" fill="#2563eb" /><text x="244" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">Mₐ</text>
        <text x="110" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">10 cm (2x)</text>
        <text x="210" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">5 cm (x)</text>
        <rect x="272" y="42" width="132" height="68" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="338" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">AG : GMₐ = 2 : 1</text>
        <text x="338" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">10 cm,  5 cm</text>
      `
      ),
    };
  }

  // 7. isosceles-triangle-and-triangle-inequality
  if (lessonId === 'isosceles-triangle-and-triangle-inequality' && index === 0) {
    return {
      title: isBg ? 'Бедра 9, основа 4 (9 + 4 > 9), P = 22 см' : 'Legs 9, base 4 (9 + 4 > 9), P = 22 cm',
      svg: miniSvg(
        'Isosceles 9-9-4 perimeter 22',
        `
        <polygon points="88,126 156,126 122,26" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <text x="92" y="78" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">9</text>
        <text x="152" y="78" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">9</text>
        <text x="122" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">4</text>
        <rect x="204" y="38" width="198" height="76" rx="9" fill="#1c1e2a" />
        <text x="303" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#f3a683">4 + 4 &lt; 9 ✗   |   9 + 4 &gt; 9 ✓</text>
        <text x="303" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">P = 9 + 9 + 4 = 22 cm</text>
      `
      ),
    };
  }

  // 8. inscribed-and-circumscribed-circles
  if (lessonId === 'inscribed-and-circumscribed-circles' && index === 0) {
    return {
      title: isBg ? 'Описан 5-9-11-7: S = p·r = 16·3 = 48' : 'Tangential 5-9-11-7: S = p·r = 16·3 = 48',
      svg: miniSvg(
        'Pitot quad 5-9-11-7',
        `
        <polygon points="58,124 186,124 166,34 86,34" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="124" cy="79" r="44" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="122" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">11</text>
        <text x="126" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">5</text>
        <text x="184" y="82" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">9</text>
        <text x="64" y="82" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">d=7</text>
        <rect x="220" y="38" width="182" height="76" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="311" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">5 + 11 = 9 + d ⇒ d = 7</text>
        <text x="311" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">S = 16 · 3 = 48 cm²</text>
      `
      ),
    };
  }

  // 9. linear-inequalities-and-intervals
  if (lessonId === 'linear-inequalities-and-intervals' && index === 0) {
    return {
      title: isBg ? 'Лъч (−5, +∞): най-малко цяло решение −4' : 'Ray (−5, +∞): smallest integer solution −4',
      svg: miniSvg(
        'Ray x > -5',
        `
        <line x1="30" y1="78" x2="232" y2="78" stroke="#626778" stroke-width="2" />
        <line x1="94" y1="78" x2="226" y2="78" stroke="#e06d38" stroke-width="4.5" />
        <circle cx="94" cy="78" r="5.5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="136" cy="78" r="4.5" fill="#0d766e" />
        <text x="94" y="104" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">−5</text>
        <text x="136" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">−4 ✓</text>
        <rect x="248" y="38" width="156" height="76" rx="9" fill="#1c1e2a" />
        <text x="326" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">−2x &lt; 10 ⇒ x &gt; −5</text>
        <text x="326" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">min ℤ = −4</text>
      `
      ),
    };
  }

  // 13. trapezoids-and-special-quadrilaterals — Exercise 2 (Rhombus 5-12-13)
  if (lessonId === 'trapezoids-and-special-quadrilaterals' && index === 1) {
    return {
      title: isBg ? 'Ромб със страна 13 и диагонали 10 и 24 → S = 120' : 'Rhombus of side 13 and diagonals 10 & 24 → S = 120',
      svg: miniSvg(
        'Rhombus diagonals 10 and 24',
        `
        <polygon points="118,22 204,76 118,130 32,76" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <line x1="118" y1="22" x2="118" y2="130" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="32" y1="76" x2="204" y2="76" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="166" y="46" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">13</text>
        <text x="128" y="54" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">5</text>
        <text x="160" y="92" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">12</text>
        <rect x="228" y="34" width="176" height="82" rx="9" fill="#1c1e2a" />
        <text x="316" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">d₂ = 2·12 = 24</text>
        <text x="316" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">S = 10·24/2 = 120</text>
      `
      ),
    };
  }

  // 14. metric-relations-in-circle-and-power-of-a-point — Exercise 2 (Interior chord R=13, d=5)
  if (lessonId === 'metric-relations-in-circle-and-power-of-a-point' && index === 1) {
    return {
      title: isBg ? 'Вътрешна точка: PA · PB = 13² − 5² = 144 → PB = 18' : 'Interior point: PA · PB = 13² − 5² = 144 → PB = 18',
      svg: miniSvg(
        'Interior chord power of point 144',
        `
        <circle cx="116" cy="76" r="52" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <line x1="70" y1="100" x2="162" y2="52" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="116" cy="76" r="3.5" fill="#1c1e2a" />
        <circle cx="102" cy="83" r="4.5" fill="#2563eb" />
        <text x="80" y="84" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">8</text>
        <text x="136" y="56" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">18</text>
        <rect x="200" y="34" width="204" height="82" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="302" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">13² − 5² = 144 = 8 · PB</text>
        <text x="302" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">PB = 18 cm</text>
      `
      ),
    };
  }

  // 15. unit-circle-radians-and-reduction-formulas — Exercise 2 (7π/6 = 210° in QIII)
  if (lessonId === 'unit-circle-radians-and-reduction-formulas' && index === 1) {
    return {
      title: isBg ? '7π/6 = 210° в III квадрант: sin = −1/2, cos = −√3/2' : '7π/6 = 210° in QIII: sin = −1/2, cos = −√3/2',
      svg: miniSvg(
        'Unit circle 210 degrees QIII',
        `
        <line x1="40" y1="76" x2="196" y2="76" stroke="#9aa0b2" stroke-width="1.3" />
        <line x1="118" y1="18" x2="118" y2="136" stroke="#9aa0b2" stroke-width="1.3" />
        <circle cx="118" cy="76" r="52" fill="none" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="118" y1="76" x2="73" y2="102" stroke="#2563eb" stroke-width="2.5" />
        <circle cx="73" cy="102" r="4.5" fill="#2563eb" />
        <text x="64" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">210°</text>
        <rect x="216" y="34" width="188" height="82" rx="9" fill="#1c1e2a" />
        <text x="310" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#93c5fd">sin 210° = −1/2</text>
        <text x="310" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">cos 210° = −√3/2</text>
      `
      ),
    };
  }

  // 16. angle-bisector-theorem-and-triangle-ratios — Exercise 1 (a=8, b=12, c=15 -> AD=9, DB=6)
  if (lessonId === 'angle-bisector-theorem-and-triangle-ratios' && index === 0) {
    return {
      title: isBg ? 'AD = 9, DB = 6 и l = √(8·12 − 9·6) = √42' : 'AD = 9, DB = 6 and l = √(8·12 − 9·6) = √42',
      svg: miniSvg(
        'Angle bisector 8-12-15',
        `
        <polygon points="30,124 202,124 128,28" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
        <line x1="128" y1="28" x2="134" y2="124" stroke="#e06d38" stroke-width="2.5" />
        <text x="72" y="70" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">12</text>
        <text x="172" y="70" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">8</text>
        <text x="82" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">9</text>
        <text x="168" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">6</text>
        <rect x="220" y="34" width="184" height="82" rx="9" fill="#1c1e2a" />
        <text x="312" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#cfd3df">l² = 8·12 − 9·6 = 42</text>
        <text x="312" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">CD = √42</text>
      `
      ),
    };
  }

  // 17. prisms-pyramids-and-solids-of-revolution — Exercise 1 (Cone r=6, h=8 -> l=10, φ=216°)
  if (lessonId === 'prisms-pyramids-and-solids-of-revolution' && index === 0) {
    return {
      title: isBg ? 'Конус r = 6, h = 8 → l = 10, S = 60π, φ = 216°' : 'Cone r = 6, h = 8 → l = 10, S = 60π, φ = 216°',
      svg: miniSvg(
        'Cone 6-8-10 sector 216 degrees',
        `
        <path d="M 114 78 L 166 78 A 52 52 0 1 1 72 47 Z" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
        <text x="114" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">φ = 216°</text>
        <rect x="200" y="34" width="204" height="82" rx="9" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="302" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#626778">l = √(6² + 8²) = 10</text>
        <text x="302" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">S = 60π cm²</text>
      `
      ),
    };
  }

  // 18. descriptive-statistics-charts-and-averages — Exercise 2 (target average 5.40)
  if (lessonId === 'descriptive-statistics-charts-and-averages' && index === 1) {
    return {
      title: isBg ? '4 · 5.25 = 21, цел 5 · 5.40 = 27 → 5-та оценка = 6' : '4 · 5.25 = 21, target 5 · 5.40 = 27 → 5th score = 6',
      svg: miniSvg(
        'Target mean 5.40 requires score 6',
        `
        <rect x="24" y="34" width="176" height="82" rx="9" fill="#eef4ff" stroke="#bfdbfe" />
        <text x="112" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">4 · 5.25 = 21</text>
        <text x="112" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">5 · 5.40 = 27</text>
        <rect x="218" y="34" width="186" height="82" rx="9" fill="#1c1e2a" />
        <text x="311" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#cfd3df">x₅ = 27 − 21</text>
        <text x="311" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#86e3d3">x₅ = 6</text>
      `
      ),
    };
  }

  return null;
}
