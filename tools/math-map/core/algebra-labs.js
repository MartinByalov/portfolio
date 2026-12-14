// Pure math helpers and interactive labs for Abstract Algebra (Groups, Rings, Fields, Galois Theory)

function gcdInt(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function modPos(a, m) {
  return ((a % m) + m) % m;
}

function modPow(base, exp, mod) {
  let res = 1;
  let b = modPos(base, mod);
  let e = Math.max(0, Math.trunc(exp));
  while (e > 0) {
    if (e % 2 === 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e = Math.floor(e / 2);
  }
  return res;
}

// D3: symmetries of an equilateral triangle with vertices [1, 2, 3] at positions [top, bottom-right, bottom-left]
// perm[pos] = label currently sitting at position pos
export const D3_ELEMENTS = [
  { id: 'e', label: 'e', perm: [1, 2, 3], kind: 'rot', deg: 0 },
  { id: 'r', label: 'r', perm: [3, 1, 2], kind: 'rot', deg: 120 },
  { id: 'r2', label: 'r²', perm: [2, 3, 1], kind: 'rot', deg: 240 },
  { id: 's', label: 's', perm: [1, 3, 2], kind: 'flip', deg: 0 },
  { id: 'sr', label: 'sr', perm: [3, 2, 1], kind: 'flip', deg: 120 },
  { id: 'sr2', label: 'sr²', perm: [2, 1, 3], kind: 'flip', deg: 240 },
];

function applyD3Perm(firstPerm, secondPerm) {
  // Apply firstPerm, then secondPerm (second o first):
  // secondPerm moves slot i from where secondPerm[i]-1 was
  const out = [0, 0, 0];
  for (let i = 0; i < 3; i++) {
    out[i] = firstPerm[secondPerm[i] - 1];
  }
  return out;
}

function findD3ByPerm(perm) {
  return D3_ELEMENTS.find(
    (el) => el.perm[0] === perm[0] && el.perm[1] === perm[1] && el.perm[2] === perm[2]
  );
}

export function computeDihedralComposition(aIdIn, bIdIn) {
  const aEl = D3_ELEMENTS.find((x) => x.id === aIdIn) || D3_ELEMENTS[3]; // default s
  const bEl = D3_ELEMENTS.find((x) => x.id === bIdIn) || D3_ELEMENTS[1]; // default r

  // Composition a o b means apply b first, then a
  const abPerm = applyD3Perm(bEl.perm, aEl.perm);
  const baPerm = applyD3Perm(aEl.perm, bEl.perm);
  const ab = findD3ByPerm(abPerm) || D3_ELEMENTS[0];
  const ba = findD3ByPerm(baPerm) || D3_ELEMENTS[0];

  return {
    a: aEl,
    b: bEl,
    ab,
    ba,
    commutes: ab.id === ba.id,
    startPerm: [1, 2, 3],
    midPerm: bEl.perm,
    endPerm: ab.perm,
  };
}

export function computeCosetPartition(nIn, genIn) {
  const allowedN = [6, 8, 9, 10, 12];
  const nRaw = Math.round(Number(nIn) || 12);
  const n = allowedN.includes(nRaw) ? nRaw : 12;
  const gRaw = Math.round(Number(genIn));
  const gen = Number.isFinite(gRaw) ? modPos(gRaw, n) : 4;

  const subgroupSet = new Set();
  let cur = 0;
  while (!subgroupSet.has(cur)) {
    subgroupSet.add(cur);
    cur = (cur + gen) % n;
  }
  const subgroup = Array.from(subgroupSet).sort((x, y) => x - y);
  const orderH = subgroup.length;
  const index = n / orderH;

  const cosets = [];
  const seen = new Set();
  for (let rep = 0; rep < n; rep++) {
    if (seen.has(rep)) continue;
    const cls = subgroup.map((h) => (rep + h) % n).sort((x, y) => x - y);
    cls.forEach((v) => seen.add(v));
    cosets.push({ rep, elements: cls });
  }

  return {
    n,
    gen,
    subgroup,
    orderH,
    index,
    cosets,
    lagrangeHolds: orderH * index === n && cosets.every((c) => c.elements.length === orderH),
  };
}

export function computeGroupHomomorphism(kIn, nIn) {
  const domainOrder = 12;
  const allowedCodomains = [2, 3, 4, 6, 12];
  const nRaw = Math.round(Number(nIn) || 6);
  const codomainOrder = allowedCodomains.includes(nRaw) ? nRaw : 6;
  const kRaw = Math.round(Number(kIn));
  const k = Number.isFinite(kRaw) ? modPos(kRaw, codomainOrder) : 2;

  const mapping = [];
  const kernel = [];
  const imageSet = new Set();
  const fibers = new Map();

  for (let x = 0; x < domainOrder; x++) {
    const y = (k * x) % codomainOrder;
    mapping.push({ x, y });
    if (y === 0) kernel.push(x);
    imageSet.add(y);
    if (!fibers.has(y)) fibers.set(y, []);
    fibers.get(y).push(x);
  }

  const image = Array.from(imageSet).sort((a, b) => a - b);
  return {
    domainOrder,
    codomainOrder,
    k,
    mapping,
    kernel,
    image,
    fibers: Object.fromEntries(fibers.entries()),
    isInjective: kernel.length === 1,
    isSurjective: image.length === codomainOrder,
    firstIsoHolds: kernel.length * image.length === domainOrder,
  };
}

export function computeModularRingTable(nIn) {
  const n = Math.max(4, Math.min(9, Math.round(Number(nIn) || 6)));
  const table = [];
  for (let r = 0; r < n; r++) {
    const row = [];
    for (let c = 0; c < n; c++) {
      row.push((r * c) % n);
    }
    table.push(row);
  }

  const units = [];
  const zeroDivisors = [];
  for (let a = 1; a < n; a++) {
    if (gcdInt(a, n) === 1) {
      let inv = 1;
      for (let b = 1; b < n; b++) {
        if ((a * b) % n === 1) {
          inv = b;
          break;
        }
      }
      units.push({ val: a, inv });
    } else {
      zeroDivisors.push(a);
    }
  }

  const isField = zeroDivisors.length === 0;
  return {
    n,
    table,
    units,
    zeroDivisors,
    isIntegralDomain: isField,
    isField,
  };
}

export function computeFiniteFieldOps(pIn, aIn, bIn) {
  const allowedPrimes = [3, 5, 7, 11, 13];
  const pRaw = Math.round(Number(pIn) || 7);
  const p = allowedPrimes.includes(pRaw) ? pRaw : 7;

  const aRaw = Math.round(Number(aIn) || 3);
  const a = Math.max(1, Math.min(p - 1, modPos(aRaw, p) || 1));
  const bRaw = Math.round(Number(bIn));
  const b = Number.isFinite(bRaw) ? modPos(bRaw, p) : 5 % p;

  const inverses = [];
  for (let x = 1; x < p; x++) {
    inverses.push({ x, inv: modPow(x, p - 2, p) });
  }

  const aInv = modPow(a, p - 2, p);
  const quotient = (b * aInv) % p;
  const sum = (a + b) % p;
  const prod = (a * b) % p;

  return {
    p,
    a,
    b,
    aInv,
    quotient,
    sum,
    prod,
    inverses,
    divisionCheck: (a * quotient) % p === b,
  };
}

const GALOIS_CHAINS = {
  2: {
    degree: 2,
    groupName: 'S₂',
    groupOrder: 2,
    solvable: true,
    formulaBg: 'Квадратна формула (Древен Вавилон)',
    formulaEn: 'Quadratic formula (Ancient Babylon)',
    chain: [
      { group: 'S₂', order: 2, quotient: 'ℤ₂', qOrder: 2, abelian: true },
      { group: '{e}', order: 1, quotient: null, qOrder: null, abelian: true },
    ],
  },
  3: {
    degree: 3,
    groupName: 'S₃',
    groupOrder: 6,
    solvable: true,
    formulaBg: 'Формула на Кардано (1545)',
    formulaEn: 'Cardano’s cubic formula (1545)',
    chain: [
      { group: 'S₃', order: 6, quotient: 'ℤ₂', qOrder: 2, abelian: true },
      { group: 'A₃', order: 3, quotient: 'ℤ₃', qOrder: 3, abelian: true },
      { group: '{e}', order: 1, quotient: null, qOrder: null, abelian: true },
    ],
  },
  4: {
    degree: 4,
    groupName: 'S₄',
    groupOrder: 24,
    solvable: true,
    formulaBg: 'Формула на Ферари (1545)',
    formulaEn: 'Ferrari’s quartic formula (1545)',
    chain: [
      { group: 'S₄', order: 24, quotient: 'ℤ₂', qOrder: 2, abelian: true },
      { group: 'A₄', order: 12, quotient: 'ℤ₃', qOrder: 3, abelian: true },
      { group: 'V₄', order: 4, quotient: 'ℤ₂', qOrder: 2, abelian: true },
      { group: 'ℤ₂', order: 2, quotient: 'ℤ₂', qOrder: 2, abelian: true },
      { group: '{e}', order: 1, quotient: null, qOrder: null, abelian: true },
    ],
  },
  5: {
    degree: 5,
    groupName: 'S₅',
    groupOrder: 120,
    solvable: false,
    formulaBg: 'Няма обща формула с радикали (Абел-Руфини / Галоа)',
    formulaEn: 'No general radical formula (Abel-Ruffini / Galois)',
    chain: [
      { group: 'S₅', order: 120, quotient: 'ℤ₂', qOrder: 2, abelian: true },
      { group: 'A₅', order: 60, quotient: 'A₅ (проста)', quotientEn: 'A₅ (simple)', qOrder: 60, abelian: false },
      { group: '{e}', order: 1, quotient: null, qOrder: null, abelian: true },
    ],
  },
};

export function computeGaloisChain(degIn) {
  const d = Math.max(2, Math.min(5, Math.round(Number(degIn) || 5)));
  return GALOIS_CHAINS[d];
}

// ============================================================================
// HTML Markup Renderers
// ============================================================================

export function renderAbstractAlgebraInteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'dihedral-symmetry-lab') {
    const lblA = isBg ? 'Второ действие a:' : 'Second action a:';
    const lblB = isBg ? 'Първо действие b:' : 'First action b:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    const opts = D3_ELEMENTS.map((el) => `<option value="${el.id}">${el.label}</option>`).join('');
    return `
      <div class="mm-lab" data-lab="dihedral-symmetry-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblA)}
            <select id="mm-d3-a">${opts}</select>
          </label>
          <label class="mm-field">${escapeHtml(lblB)}
            <select id="mm-d3-b">${opts}</select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-d3="s,r">s ∘ r ≠ r ∘ s</button>
            <button type="button" class="mm-preset-btn" data-d3="r,r2">${escapeHtml(isBg ? 'r ∘ r² = e (обратни)' : 'r ∘ r² = e (inverses)')}</button>
            <button type="button" class="mm-preset-btn" data-d3="sr,s">sr ∘ s</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-d3-formula"></div>
          <div class="mm-peano-note" id="mm-d3-note"></div>
          <div class="mm-geo-stage" id="mm-d3-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'coset-lagrange-lab') {
    const lblN = isBg ? 'Група ℤₙ:' : 'Group ℤₙ:';
    const lblG = isBg ? 'Пораждащ g:' : 'Generator g:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="coset-lagrange-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblN)}
            <select id="mm-cos-n">
              <option value="6">ℤ₆</option>
              <option value="8">ℤ₈</option>
              <option value="9">ℤ₉</option>
              <option value="10">ℤ₁₀</option>
              <option value="12" selected>ℤ₁₂</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblG)} <input type="number" id="mm-cos-g" value="4" min="0" max="11" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cos="12,4">ℤ₁₂, ⟨4⟩</button>
            <button type="button" class="mm-preset-btn" data-cos="12,3">ℤ₁₂, ⟨3⟩</button>
            <button type="button" class="mm-preset-btn" data-cos="10,2">ℤ₁₀, ⟨2⟩</button>
            <button type="button" class="mm-preset-btn" data-cos="9,3">ℤ₉, ⟨3⟩</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cos-formula"></div>
          <div class="mm-peano-note" id="mm-cos-note"></div>
          <div class="mm-geo-stage" id="mm-cos-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'group-homomorphism-lab') {
    const lblN = isBg ? 'Целева група ℤₙ:' : 'Codomain ℤₙ:';
    const lblK = isBg ? 'Множител k:' : 'Multiplier k:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="group-homomorphism-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblN)}
            <select id="mm-hom-n">
              <option value="3">ℤ₃</option>
              <option value="4">ℤ₄</option>
              <option value="6" selected>ℤ₆</option>
              <option value="12">ℤ₁₂</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblK)} <input type="number" id="mm-hom-k" value="2" min="0" max="11" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-hom="2,6">2x mod 6</button>
            <button type="button" class="mm-preset-btn" data-hom="1,4">x mod 4</button>
            <button type="button" class="mm-preset-btn" data-hom="5,12">${escapeHtml(isBg ? '5x mod 12 (изоморфизъм)' : '5x mod 12 (isomorphism)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-hom-formula"></div>
          <div class="mm-peano-note" id="mm-hom-note"></div>
          <div class="mm-geo-stage" id="mm-hom-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'modular-ring-lab') {
    const lblN = isBg ? 'Пръстен ℤₙ:' : 'Ring ℤₙ:';
    const lblPresets = isBg ? 'Примери:' : 'Compare:';
    return `
      <div class="mm-lab" data-lab="modular-ring-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblN)} <input type="number" id="mm-ring-n" value="6" min="4" max="9" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ring="5">${escapeHtml(isBg ? 'ℤ₅ (поле)' : 'ℤ₅ (field)')}</button>
            <button type="button" class="mm-preset-btn" data-ring="6">${escapeHtml(isBg ? 'ℤ₆ (делители на 0)' : 'ℤ₆ (zero divisors)')}</button>
            <button type="button" class="mm-preset-btn" data-ring="7">${escapeHtml(isBg ? 'ℤ₇ (поле)' : 'ℤ₇ (field)')}</button>
            <button type="button" class="mm-preset-btn" data-ring="8">${escapeHtml(isBg ? 'ℤ₈ (делители на 0)' : 'ℤ₈ (zero divisors)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ring-formula"></div>
          <div class="mm-peano-note" id="mm-ring-note"></div>
          <div class="mm-geo-stage" id="mm-ring-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'finite-field-lab') {
    const lblP = isBg ? 'Просто поле 𝔽_p:' : 'Prime field 𝔽_p:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="finite-field-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblP)}
            <select id="mm-ff-p">
              <option value="5">𝔽₅</option>
              <option value="7" selected>𝔽₇</option>
              <option value="11">𝔽₁₁</option>
              <option value="13">𝔽₁₃</option>
            </select>
          </label>
          <label class="mm-field">b = <input type="number" id="mm-ff-b" value="5" min="0" max="12" /></label>
          <label class="mm-field">a = <input type="number" id="mm-ff-a" value="3" min="1" max="12" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ff="7,3,5">5 / 3 in 𝔽₇</button>
            <button type="button" class="mm-preset-btn" data-ff="11,5,4">4 / 5 in 𝔽₁₁</button>
            <button type="button" class="mm-preset-btn" data-ff="13,7,2">2 / 7 in 𝔽₁₃</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ff-formula"></div>
          <div class="mm-peano-note" id="mm-ff-note"></div>
          <div class="mm-geo-stage" id="mm-ff-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'root-permutation-lab') {
    const lblDeg = isBg ? 'Степен на полинома:' : 'Polynomial degree:';
    return `
      <div class="mm-lab" data-lab="root-permutation-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblDeg)}">
            <span class="mm-div-presets-label">${escapeHtml(lblDeg)}</span>
            <button type="button" class="mm-preset-btn" data-gal="2">${escapeHtml(isBg ? 'n = 2 (S₂)' : 'n = 2 (S₂)')}</button>
            <button type="button" class="mm-preset-btn" data-gal="3">${escapeHtml(isBg ? 'n = 3 (S₃)' : 'n = 3 (S₃)')}</button>
            <button type="button" class="mm-preset-btn" data-gal="4">${escapeHtml(isBg ? 'n = 4 (S₄)' : 'n = 4 (S₄)')}</button>
            <button type="button" class="mm-preset-btn" data-gal="5">${escapeHtml(isBg ? 'n = 5 (S₅)' : 'n = 5 (S₅)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-gal-formula"></div>
          <div class="mm-peano-note" id="mm-gal-note"></div>
          <div class="mm-geo-stage" id="mm-gal-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders
// ============================================================================

export function bindAbstractAlgebraInteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'dihedral-symmetry-lab') {
    const aEl = document.getElementById('mm-d3-a');
    const bEl = document.getElementById('mm-d3-b');
    const formulaEl = document.getElementById('mm-d3-formula');
    const noteEl = document.getElementById('mm-d3-note');
    const svgWrap = document.getElementById('mm-d3-svg-wrap');

    if (aEl) aEl.value = 's';
    if (bEl) bEl.value = 'r';

    const drawTriangle = (cx, cy, perm, title, accent) => {
      const pts = [
        { x: cx, y: cy - 52 },
        { x: cx + 52, y: cy + 36 },
        { x: cx - 52, y: cy + 36 },
      ];
      const vColors = { 1: '#1c1e2a', 2: '#e06d38', 3: '#2d7a6e' };
      const nodes = pts
        .map(
          (p, i) => `
          <circle cx="${p.x}" cy="${p.y}" r="14" fill="${vColors[perm[i]]}" stroke="#ffffff" stroke-width="2" />
          <text x="${p.x}" y="${p.y + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">${perm[i]}</text>
        `
        )
        .join('');
      return `
        <polygon points="${pts.map((p) => `${p.x},${p.y}`).join(' ')}" fill="${accent ? '#fef3ec' : '#f7f8fa'}" stroke="${accent ? '#e06d38' : '#1c1e2a'}" stroke-width="2.2" />
        ${nodes}
        <text x="${cx}" y="${cy + 74}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${accent ? '#c45624' : '#1c1e2a'}">${title}</text>
      `;
    };

    const update = () => {
      const data = computeDihedralComposition(aEl?.value, bEl?.value);
      const toTex = (lbl) => lbl.replace(/²/g, '^2');
      const aTex = toTex(data.a.label);
      const bTex = toTex(data.b.label);
      const abTex = toTex(data.ab.label);
      const baTex = toTex(data.ba.label);
      const cmpSym = data.commutes ? '=' : '\\ne';
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$${aTex} \circ ${bTex} = ${abTex},\qquad ${bTex} \circ ${aTex} = ${baTex} \quad (${abTex} ${cmpSym} ${baTex})$$`
        );
      }
      if (noteEl) {
        const msg = data.commutes
          ? isBg
            ? String.raw`Тези две симетрии **комутират**: редът на прилагане дава един и същи резултат **$${abTex}$**.`
            : String.raw`These two symmetries **commute**: both orders land on the exact same symmetry **$${abTex}$**.`
          : isBg
            ? String.raw`Редът има значение (**некомутативност**): първо $${bTex}$, после $${aTex}$ дава **$${abTex}$**, докато обратният ред дава **$${baTex}$**.`
            : String.raw`Order matters (**non-commutativity**): applying $${bTex}$ then $${aTex}$ gives **$${abTex}$**, while the reverse order gives **$${baTex}$**.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgWrap) {
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 206" role="img" aria-label="${isBg ? 'Композиция на симетрии в D3' : 'Composition of symmetries in D3'}">
            <rect x="0" y="0" width="680" height="206" rx="10" fill="#ffffff" />
            ${drawTriangle(116, 102, data.startPerm, isBg ? 'Начало (e)' : 'Start (e)', false)}
            <path d="M 186 102 L 258 102" stroke="#626778" stroke-width="2" marker-end="url(#mm-d3-arr)" />
            <text x="222" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${data.b.label}</text>
            ${drawTriangle(340, 102, data.midPerm, `${isBg ? 'След' : 'After'} ${data.b.label}`, false)}
            <path d="M 412 102 L 484 102" stroke="#e06d38" stroke-width="2.2" marker-end="url(#mm-d3-arr-c)" />
            <text x="448" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${data.a.label}</text>
            ${drawTriangle(564, 102, data.endPerm, `${data.a.label} ∘ ${data.b.label} = ${data.ab.label}`, true)}
            <defs>
              <marker id="mm-d3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#626778" />
              </marker>
              <marker id="mm-d3-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#e06d38" />
              </marker>
            </defs>
          </svg>
        `;
      }
    };

    aEl?.addEventListener('change', update);
    bEl?.addEventListener('change', update);
    document.querySelectorAll('[data-d3]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-d3') || 's,r').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });

    update();
    return;
  }

  if (type === 'coset-lagrange-lab') {
    const nEl = document.getElementById('mm-cos-n');
    const gEl = document.getElementById('mm-cos-g');
    const formulaEl = document.getElementById('mm-cos-formula');
    const noteEl = document.getElementById('mm-cos-note');
    const svgWrap = document.getElementById('mm-cos-svg-wrap');

    const cosetPalette = ['#1c1e2a', '#e06d38', '#2d7a6e', '#4a6491', '#8b5a2b', '#6c5ce7'];

    const update = () => {
      const data = computeCosetPartition(nEl?.value, gEl?.value);
      if (gEl) gEl.max = String(data.n - 1);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$|\mathbb{Z}_{${data.n}}| = ${data.n} = [G : H] \cdot |H| = ${data.index} \cdot ${data.orderH},\qquad H = \{${data.subgroup.join(', ')}\}$$`
        );
      }
      if (noteEl) {
        const msg = isBg
          ? String.raw`Подгрупата $H = \langle ${data.gen} \rangle$ има ред **${data.orderH}** и разделя $\mathbb{Z}_{${data.n}}$ на **${data.index}** напълно непресичащи се съседни класа с по **${data.orderH}** елемента.`
          : String.raw`The subgroup $H = \langle ${data.gen} \rangle$ has order **${data.orderH}** and partitions $\mathbb{Z}_{${data.n}}$ into **${data.index}** disjoint cosets of **${data.orderH}** elements each.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgWrap) {
        const rowH = 38;
        const topY = 26;
        const maxPerRow = data.orderH;
        const chipW = Math.min(44, Math.floor(460 / Math.max(1, maxPerRow)));
        const rows = data.cosets
          .map((coset, idx) => {
            const y = topY + idx * rowH;
            const color = cosetPalette[idx % cosetPalette.length];
            const chips = coset.elements
              .map((el, j) => {
                const x = 136 + j * (chipW + 8);
                return `
                  <rect x="${x}" y="${y}" width="${chipW}" height="28" rx="6" fill="${idx === 0 ? '#1c1e2a' : idx === 1 ? '#fef3ec' : '#f7f8fa'}" stroke="${color}" stroke-width="1.6" />
                  <text x="${x + chipW / 2}" y="${y + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${idx === 0 ? '#ffffff' : color}">${el}</text>
                `;
              })
              .join('');
            return `
              <text x="118" y="${y + 18}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${color}">${coset.rep} + H</text>
              ${chips}
            `;
          })
          .join('');

        const svgH = topY + data.cosets.length * rowH + 16;
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 ${svgH}" role="img" aria-label="${isBg ? 'Разбиване на съседни класове по Лагранж' : 'Lagrange coset partition'}">
            <rect x="0" y="0" width="680" height="${svgH}" rx="10" fill="#ffffff" />
            ${rows}
          </svg>
        `;
      }
    };

    nEl?.addEventListener('change', update);
    gEl?.addEventListener('input', update);
    document.querySelectorAll('[data-cos]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, g] = (btn.getAttribute('data-cos') || '12,4').split(',');
        if (nEl) nEl.value = n;
        if (gEl) gEl.value = g;
        update();
      });
    });

    update();
    return;
  }

  if (type === 'group-homomorphism-lab') {
    const nEl = document.getElementById('mm-hom-n');
    const kEl = document.getElementById('mm-hom-k');
    const formulaEl = document.getElementById('mm-hom-formula');
    const noteEl = document.getElementById('mm-hom-note');
    const svgWrap = document.getElementById('mm-hom-svg-wrap');

    const update = () => {
      const data = computeGroupHomomorphism(kEl?.value, nEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$|\mathbb{Z}_{12}| = 12 = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)| = ${data.kernel.length} \cdot ${data.image.length}$$`
        );
      }
      if (noteEl) {
        const isoTag =
          data.isInjective && data.isSurjective
            ? isBg
              ? String.raw` Това е **изоморфизъм** ($\ker(\varphi) = \{0\}$).`
              : String.raw` This is an **isomorphism** ($\ker(\varphi) = \{0\}$).`
            : '';
        const msg = isBg
          ? String.raw`Ядрото е $\ker(\varphi) = \{${data.kernel.join(', ')}\}$ (медните стрелки към **$0$**), а образът е $\operatorname{Im}(\varphi) = \{${data.image.join(', ')}\}$.${isoTag}`
          : String.raw`The kernel is $\ker(\varphi) = \{${data.kernel.join(', ')}\}$ (copper arrows into **$0$**), and the image is $\operatorname{Im}(\varphi) = \{${data.image.join(', ')}\}$.${isoTag}`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgWrap) {
        const subMap = { 2: '₂', 3: '₃', 4: '₄', 6: '₆', 12: '₁₂' };
        const codSub = subMap[data.codomainOrder] || String(data.codomainOrder);
        const topY = 58;
        const botY = 178;
        const domX = (i) => 56 + i * 52;
        const codSpan = data.codomainOrder > 1 ? 568 / (data.codomainOrder - 1) : 0;
        const codX = (j) => (data.codomainOrder > 1 ? 56 + j * codSpan : 340);

        const imgSet = new Set(data.image);
        const arrows = data.mapping
          .map(({ x, y }) => {
            const isKer = y === 0;
            return `<line x1="${domX(x)}" y1="${topY + 15}" x2="${codX(y)}" y2="${botY - 16}" stroke="${isKer ? '#e06d38' : '#cfd5e2'}" stroke-width="${isKer ? 2.4 : 1.4}" />`;
          })
          .join('');

        const domNodes = Array.from({ length: data.domainOrder }, (_, x) => {
          const isKer = data.mapping[x].y === 0;
          return `
            <circle cx="${domX(x)}" cy="${topY}" r="14" fill="${isKer ? '#e06d38' : '#1c1e2a'}" stroke="#ffffff" stroke-width="2" />
            <text x="${domX(x)}" y="${topY + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">${x}</text>
          `;
        }).join('');

        const codNodes = Array.from({ length: data.codomainOrder }, (_, y) => {
          const inImg = imgSet.has(y);
          const isZero = y === 0;
          const fill = isZero ? '#e06d38' : inImg ? '#1c1e2a' : '#f1f3f7';
          const txt = isZero || inImg ? '#ffffff' : '#9aa1b4';
          return `
            <circle cx="${codX(y)}" cy="${botY}" r="15" fill="${fill}" stroke="${inImg ? '#ffffff' : '#d5d9e4'}" stroke-width="2" />
            <text x="${codX(y)}" y="${botY + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${txt}">${y}</text>
          `;
        }).join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 226" role="img" aria-label="${isBg ? 'Хомоморфизъм от Z12 към Zn' : 'Homomorphism from Z12 to Zn'}">
            <rect x="0" y="0" width="680" height="226" rx="10" fill="#ffffff" />
            <text x="340" y="24" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">ℤ₁₂  (φ(x) = ${data.k}x mod ${data.codomainOrder})</text>
            ${arrows}
            ${domNodes}
            ${codNodes}
            <text x="340" y="212" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">ℤ${codSub}</text>
          </svg>
        `;
      }
    };

    nEl?.addEventListener('change', update);
    kEl?.addEventListener('input', update);
    document.querySelectorAll('[data-hom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, n] = (btn.getAttribute('data-hom') || '2,6').split(',');
        if (nEl) nEl.value = n;
        if (kEl) kEl.value = k;
        update();
      });
    });

    update();
    return;
  }

  if (type === 'modular-ring-lab') {
    const nEl = document.getElementById('mm-ring-n');
    const formulaEl = document.getElementById('mm-ring-formula');
    const noteEl = document.getElementById('mm-ring-note');
    const svgWrap = document.getElementById('mm-ring-svg-wrap');

    const update = () => {
      const data = computeModularRingTable(nEl?.value);
      const unitStr = data.units.map((u) => u.val).join(', ');
      const zdStr = data.zeroDivisors.length ? data.zeroDivisors.join(', ') : '\\varnothing';

      if (formulaEl) {
        const statusTxt = data.isField
          ? isBg
            ? '\\text{поле (няма делители на } 0)'
            : '\\text{field (no zero divisors)}'
          : isBg
            ? '\\text{делители на } 0: \\{' + zdStr + '\\}'
            : '\\text{zero divisors: } \\{' + zdStr + '\\}';
        formulaEl.innerHTML = renderMath(
          String.raw`$$\mathbb{Z}_{${data.n}}^{\times} = \{${unitStr}\},\qquad ${statusTxt}$$`
        );
      }
      if (noteEl) {
        const msg = data.isField
          ? isBg
            ? String.raw`Модулът **${data.n}** е просто число: в таблицата няма нито една нула извън нулевия ред и стълб, а всеки ред съдържа **$1$** (обратен елемент).`
            : String.raw`Modulus **${data.n}** is prime: no zeros appear inside the nonzero block, and every nonzero row hits **$1$** (an inverse).`
          : isBg
            ? String.raw`Модулът **${data.n}** е съставен: червените клетки **0** показват **делители на нулата** ($\{${data.zeroDivisors.join(', ')}\}$), докато медните клетки **1** маркират **обратимите елементи**.`
            : String.raw`Modulus **${data.n}** is composite: red **0** cells reveal **zero divisors** ($\{${data.zeroDivisors.join(', ')}\}$), while copper **1** cells highlight **units**.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgWrap) {
        const n = data.n;
        const cell = Math.min(44, Math.floor(380 / n));
        const gridW = n * cell;
        const startX = Math.round((680 - gridW) / 2) + 14;
        const startY = 38;

        let cells = '';
        for (let r = 0; r < n; r++) {
          cells += `<text x="${startX - 16}" y="${startY + r * cell + cell / 2 + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">${r}</text>`;
          cells += `<text x="${startX + r * cell + cell / 2}" y="${startY - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">${r}</text>`;
          for (let c = 0; c < n; c++) {
            const v = data.table[r][c];
            const x = startX + c * cell;
            const y = startY + r * cell;
            const isZD = r > 0 && c > 0 && v === 0;
            const isOne = v === 1;
            const isZeroBorder = r === 0 || c === 0;
            const fill = isZD ? '#fde8e8' : isOne ? '#e06d38' : isZeroBorder ? '#f5f6f9' : '#ffffff';
            const stroke = isZD ? '#c92a2a' : isOne ? '#c45624' : '#e3e6ed';
            const txtColor = isZD ? '#c92a2a' : isOne ? '#ffffff' : isZeroBorder ? '#9aa1b4' : '#1c1e2a';
            cells += `
              <rect x="${x + 2}" y="${y + 2}" width="${cell - 4}" height="${cell - 4}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isZD || isOne ? 1.8 : 1}" />
              <text x="${x + cell / 2}" y="${y + cell / 2 + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${txtColor}">${v}</text>
            `;
          }
        }
        const svgH = startY + n * cell + 18;
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 ${svgH}" role="img" aria-label="${isBg ? 'Таблица за умножение в Zn' : 'Multiplication table in Zn'}">
            <rect x="0" y="0" width="680" height="${svgH}" rx="10" fill="#ffffff" />
            <text x="${startX - 16}" y="${startY - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">·</text>
            ${cells}
          </svg>
        `;
      }
    };

    nEl?.addEventListener('input', update);
    document.querySelectorAll('[data-ring]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (nEl) nEl.value = btn.getAttribute('data-ring') || '6';
        update();
      });
    });

    update();
    return;
  }

  if (type === 'finite-field-lab') {
    const pEl = document.getElementById('mm-ff-p');
    const aEl = document.getElementById('mm-ff-a');
    const bEl = document.getElementById('mm-ff-b');
    const formulaEl = document.getElementById('mm-ff-formula');
    const noteEl = document.getElementById('mm-ff-note');
    const svgWrap = document.getElementById('mm-ff-svg-wrap');

    const update = () => {
      const data = computeFiniteFieldOps(pEl?.value, aEl?.value, bEl?.value);
      if (aEl) aEl.value = String(data.a);
      if (bEl) bEl.value = String(data.b);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\frac{${data.b}}{${data.a}} = ${data.b} \cdot ${data.a}^{-1} = ${data.b} \cdot ${data.aInv} \equiv ${data.quotient} \pmod{${data.p}}$$`
        );
      }
      if (noteEl) {
        const msg = isBg
          ? String.raw`В полето $\mathbb{F}_{${data.p}}$ обратното на **$${data.a}$** е **$${data.aInv}$** ($${data.a} \cdot ${data.aInv} \equiv 1$). Проверка на делението: **$${data.a} \cdot ${data.quotient} \equiv ${data.b} \pmod{${data.p}}$**.`
          : String.raw`In $\mathbb{F}_{${data.p}}$, the inverse of **$${data.a}$** is **$${data.aInv}$** ($${data.a} \cdot ${data.aInv} \equiv 1$). Division check: **$${data.a} \cdot ${data.quotient} \equiv ${data.b} \pmod{${data.p}}$**.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgWrap) {
        const count = data.inverses.length;
        const boxW = Math.min(54, Math.floor(600 / count));
        const gap = 6;
        const totalW = count * boxW + (count - 1) * gap;
        const startX = Math.round((680 - totalW) / 2);

        const cards = data.inverses
          .map((item, idx) => {
            const x = startX + idx * (boxW + gap);
            const isSel = item.x === data.a;
            const fill = isSel ? '#e06d38' : '#f7f8fa';
            const stroke = isSel ? '#c45624' : '#e3e6ed';
            const topTxt = isSel ? '#fef3ec' : '#626778';
            const valTxt = isSel ? '#ffffff' : '#1c1e2a';
            return `
              <rect x="${x}" y="52" width="${boxW}" height="86" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2 : 1.2}" />
              <text x="${x + boxW / 2}" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${topTxt}">x=${item.x}</text>
              <line x1="${x + 8}" y1="88" x2="${x + boxW - 8}" y2="88" stroke="${isSel ? 'rgba(255,255,255,0.35)' : '#e3e6ed'}" />
              <text x="${x + boxW / 2}" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="${valTxt}">${item.inv}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 166" role="img" aria-label="${isBg ? 'Карта на обратните елементи в Fp' : 'Inverse map in Fp'}">
            <rect x="0" y="0" width="680" height="166" rx="10" fill="#ffffff" />
            <text x="340" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? `Обратни елементи x⁻¹ в 𝔽${data.p}` : `Multiplicative inverses x⁻¹ in 𝔽${data.p}`}</text>
            ${cards}
          </svg>
        `;
      }
    };

    pEl?.addEventListener('change', update);
    aEl?.addEventListener('input', update);
    bEl?.addEventListener('input', update);
    document.querySelectorAll('[data-ff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, a, b] = (btn.getAttribute('data-ff') || '7,3,5').split(',');
        if (pEl) pEl.value = p;
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });

    update();
    return;
  }

  if (type === 'root-permutation-lab') {
    const formulaEl = document.getElementById('mm-gal-formula');
    const noteEl = document.getElementById('mm-gal-note');
    const svgWrap = document.getElementById('mm-gal-svg-wrap');

    let curDeg = 5;

    const update = () => {
      const data = computeGaloisChain(curDeg);
      if (formulaEl) {
        const chainLatex = data.chain.map((step) => step.group.replace('₂', '_2').replace('₃', '_3').replace('₄', '_4').replace('₅', '_5').replace('{e}', '\\{e\\}')).join(' \\trianglerighteq ');
        const verdict = data.solvable
          ? isBg
            ? '\\text{разрешима}'
            : '\\text{solvable}'
          : isBg
            ? '\\text{НЕРАЗРЕШИМА}'
            : '\\text{UNSOLVABLE}';
        formulaEl.innerHTML = renderMath(
          String.raw`$$|S_{${data.degree}}| = ${data.groupOrder},\qquad ${chainLatex} \implies ${verdict}$$`
        );
      }
      if (noteEl) {
        const msg = data.solvable
          ? isBg
            ? String.raw`**${data.formulaBg}**: всяка стъпка от нормалната верига има **абелева факторгрупа**, затова корените се изразяват с радикали.`
            : String.raw`**${data.formulaEn}**: every layer of the normal chain has an **abelian quotient**, so the equation is solvable by radicals.`
          : isBg
            ? String.raw`**${data.formulaBg}**: групата **$A_5$** от ред **$60$** е проста и неабелева, затова веригата не може да се разбие на абелеви стъпки.`
            : String.raw`**${data.formulaEn}**: **$A_5$** of order **$60$** is non-abelian simple, halting any further abelian decomposition.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgWrap) {
        const steps = data.chain;
        const count = steps.length;
        const boxW = 92;
        const gap = Math.min(72, Math.floor((600 - count * boxW) / Math.max(1, count - 1)));
        const totalW = count * boxW + (count - 1) * gap;
        const startX = Math.round((680 - totalW) / 2);

        let diagram = '';
        steps.forEach((st, i) => {
          const x = startX + i * (boxW + gap);
          const isBad = !st.abelian;
          const fill = isBad ? '#c92a2a' : i === 0 ? '#1c1e2a' : i === count - 1 ? '#f7f8fa' : '#ffffff';
          const stroke = isBad ? '#a61e1e' : i === 0 ? '#1c1e2a' : '#cfd5e2';
          const txt = isBad || i === 0 ? '#ffffff' : '#1c1e2a';
          const subTxt = isBad ? '#ffe3e3' : i === 0 ? '#cfd3df' : '#626778';

          diagram += `
            <rect x="${x}" y="58" width="${boxW}" height="68" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2" />
            <text x="${x + boxW / 2}" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="${txt}">${st.group}</text>
            <text x="${x + boxW / 2}" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="${subTxt}">|G| = ${st.order}</text>
          `;

          if (i < count - 1) {
            const x1 = x + boxW + 4;
            const x2 = x + boxW + gap - 4;
            const midX = (x1 + x2) / 2;
            const qLabel = !isBg && st.quotientEn ? st.quotientEn : st.quotient;
            const col = st.abelian ? '#e06d38' : '#c92a2a';
            diagram += `
              <line x1="${x1}" y1="92" x2="${x2}" y2="92" stroke="${col}" stroke-width="2.2" />
              <text x="${midX}" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${col}">${qLabel}</text>
              <text x="${midX}" y="112" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="${col}">${
                st.abelian ? (isBg ? 'абелева' : 'abelian') : isBg ? 'неабелева' : 'non-abelian'
              }</text>
            `;
          }
        });

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 176" role="img" aria-label="${isBg ? 'Нормална верига за разрешимост на Sn' : 'Normal solvability chain of Sn'}">
            <rect x="0" y="0" width="680" height="176" rx="10" fill="#ffffff" />
            <text x="340" y="30" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#626778">${
              isBg ? `Нормална верига на групата ${data.groupName} (степен n = ${data.degree})` : `Normal composition chain of ${data.groupName} (degree n = ${data.degree})`
            }</text>
            ${diagram}
          </svg>
        `;
      }
    };

    document.querySelectorAll('[data-gal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        curDeg = Number(btn.getAttribute('data-gal')) || 5;
        update();
      });
    });

    update();
    return;
  }
}
