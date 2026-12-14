// Pure helpers, HTML renderers, and interactive lab binders for Completeness Batch 2
// Covers: RSA/Euler totient, Dynamic Programming coin change, Quotient groups, Permutation cycles,
// Polynomial quotient rings, and Continued fractions.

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

function lcmInt(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcdInt(a, b);
}

function modPow(base, exp, mod) {
  let result = 1n;
  let b = ((BigInt(base) % BigInt(mod)) + BigInt(mod)) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return Number(result);
}

function modInverse(a, m) {
  let oldR = a;
  let r = m;
  let oldS = 1;
  let s = 0;
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  if (oldR !== 1) return null;
  return ((oldS % m) + m) % m;
}

// ============================================================================
// 1. Euler Totient & RSA Public-Key Lab (euler-totient-and-rsa)
// ============================================================================

export function computeRsaDemo(pIn, qIn, eIn, mIn) {
  const p = Math.max(3, Math.round(Number(pIn) || 5));
  const q = Math.max(3, Math.round(Number(qIn) || 11));
  const n = p * q;
  const phi = (p - 1) * (q - 1);
  let e = Math.max(3, Math.round(Number(eIn) || 3));
  while (e < phi && gcdInt(e, phi) !== 1) e += 2;
  const d = modInverse(e, phi);
  const m = Math.max(1, Math.min(n - 1, Math.round(Number(mIn) || 9)));
  if (d === null || p === q) {
    return { p, q, n, phi, e, d: null, m, cipher: null, decrypted: null, roundTripOk: false, valid: false };
  }
  const cipher = modPow(m, e, n);
  const decrypted = modPow(cipher, d, n);
  return {
    p,
    q,
    n,
    phi,
    e,
    d,
    m,
    cipher,
    decrypted,
    roundTripOk: decrypted === m,
    valid: true,
  };
}

// ============================================================================
// 2. Dynamic Programming vs Greedy Coin Change (dynamic-programming-and-divide-and-conquer)
// ============================================================================

export function computeDpCoinChange(targetIn, coinsIn) {
  const target = Math.max(1, Math.min(24, Math.round(Number(targetIn) || 6)));
  const rawCoins = Array.isArray(coinsIn) && coinsIn.length > 0 ? coinsIn : [1, 3, 4];
  const coins = [...new Set(rawCoins.map((c) => Math.max(1, Math.round(Number(c) || 1))))].sort((a, b) => a - b);
  if (!coins.includes(1)) coins.unshift(1);

  const dp = new Array(target + 1).fill(Infinity);
  const choice = new Array(target + 1).fill(0);
  dp[0] = 0;
  for (let x = 1; x <= target; x++) {
    for (const c of coins) {
      if (c <= x && dp[x - c] + 1 < dp[x]) {
        dp[x] = dp[x - c] + 1;
        choice[x] = c;
      }
    }
  }
  const dpCoins = [];
  let rem = target;
  while (rem > 0 && choice[rem] > 0) {
    dpCoins.push(choice[rem]);
    rem -= choice[rem];
  }

  const greedyCoins = [];
  let gRem = target;
  const desc = [...coins].sort((a, b) => b - a);
  while (gRem > 0) {
    const picked = desc.find((c) => c <= gRem) || 1;
    greedyCoins.push(picked);
    gRem -= picked;
  }

  return {
    target,
    coins,
    dp,
    dpCount: dp[target],
    dpCoins,
    greedyCount: greedyCoins.length,
    greedyCoins,
    dpBeatsGreedy: dp[target] < greedyCoins.length,
  };
}

// ============================================================================
// 3. Quotient Group Z_n / kZ_n Explorer (normal-subgroups-and-quotient-groups)
// ============================================================================

export function computeQuotientGroup(nIn, kIn) {
  const n = Math.max(4, Math.min(18, Math.round(Number(nIn) || 12)));
  let k = Math.max(2, Math.min(n, Math.round(Number(kIn) || 4)));
  if (n % k !== 0) {
    // Pick nearest proper divisor of n
    let best = 2;
    for (let d = 2; d <= n; d++) {
      if (n % d === 0 && Math.abs(d - k) < Math.abs(best - k)) best = d;
    }
    k = best;
  }
  const subgroupSize = n / k;
  const cosets = [];
  for (let r = 0; r < k; r++) {
    const elems = [];
    for (let x = r; x < n; x += k) elems.push(x);
    cosets.push(elems);
  }
  const table = [];
  for (let i = 0; i < k; i++) {
    const row = [];
    for (let j = 0; j < k; j++) row.push((i + j) % k);
    table.push(row);
  }
  return { n, k, subgroupSize, quotientOrder: k, cosets, table };
}

// ============================================================================
// 4. Permutation Cycle Decomposition & Parity (cyclic-and-permutation-groups)
// ============================================================================

export function computePermutationCycles(permIn) {
  const fallback = [2, 3, 1, 5, 4];
  const perm =
    Array.isArray(permIn) &&
    permIn.length >= 2 &&
    permIn.every((v) => Number.isInteger(v) && v >= 1 && v <= permIn.length) &&
    new Set(permIn).size === permIn.length
      ? [...permIn]
      : fallback;
  const n = perm.length;
  const visited = new Array(n + 1).fill(false);
  const cycles = [];
  for (let start = 1; start <= n; start++) {
    if (visited[start]) continue;
    const cycle = [];
    let cur = start;
    while (!visited[cur]) {
      visited[cur] = true;
      cycle.push(cur);
      cur = perm[cur - 1];
    }
    cycles.push(cycle);
  }
  const nonTrivialCycles = cycles.filter((c) => c.length > 1);
  const order = cycles.reduce((acc, c) => lcmInt(acc, c.length), 1);
  const transpositionCount = cycles.reduce((acc, c) => acc + (c.length - 1), 0);
  const parity = transpositionCount % 2 === 0 ? 'even' : 'odd';
  const sign = parity === 'even' ? 1 : -1;
  const notation =
    nonTrivialCycles.length === 0
      ? 'e'
      : nonTrivialCycles.map((c) => `(${c.join(' ')})`).join('');

  return {
    n,
    perm,
    cycles,
    nonTrivialCycles,
    order,
    transpositionCount,
    parity,
    sign,
    notation,
  };
}

// ============================================================================
// 5. Polynomial Quotient Ring & Field Builder (polynomial-rings-and-factorization)
// ============================================================================

export function computePolynomialModReduce(aIn, bIn, cIn, dIn, modeIn = 'C') {
  const mode = modeIn === 'F4' ? 'F4' : 'C';
  if (mode === 'F4') {
    const a = ((Math.round(Number(aIn) || 0) % 2) + 2) % 2;
    const b = ((Math.round(Number(bIn) || 0) % 2) + 2) % 2;
    const c = ((Math.round(Number(cIn) || 0) % 2) + 2) % 2;
    const d = ((Math.round(Number(dIn) || 0) % 2) + 2) % 2;
    const p2 = (a * c) % 2;
    const p1 = (a * d + b * c) % 2;
    const p0 = (b * d) % 2;
    // Modulo x^2 + x + 1 over F_2 => x^2 = x + 1
    const r1 = (p1 + p2) % 2;
    const r0 = (p0 + p2) % 2;
    return { mode, a, b, c, d, raw: [p2, p1, p0], quotient: p2, rem: [r1, r0] };
  }
  const a = Math.max(-5, Math.min(5, Math.round(Number(aIn) || 0)));
  const b = Math.max(-5, Math.min(5, Math.round(Number(bIn) || 0)));
  const c = Math.max(-5, Math.min(5, Math.round(Number(cIn) || 0)));
  const d = Math.max(-5, Math.min(5, Math.round(Number(dIn) || 0)));
  const p2 = a * c;
  const p1 = a * d + b * c;
  const p0 = b * d;
  // Modulo x^2 + 1 over R => x^2 = -1
  const r1 = p1;
  const r0 = p0 - p2;
  return { mode, a, b, c, d, raw: [p2, p1, p0], quotient: p2, rem: [r1, r0] };
}

// ============================================================================
// 6. Continued Fractions & Convergents Explorer (continued-fractions)
// ============================================================================

export function computeContinuedFraction(numIn, denIn, maxTerms = 8) {
  const num = Math.max(0, Math.min(9999, Math.round(Number(numIn) || 43)));
  const den = Math.max(1, Math.min(9999, Math.round(Number(denIn) || 19)));
  const terms = [];
  let a = num;
  let b = den;
  while (b !== 0 && terms.length < maxTerms) {
    const q = Math.floor(a / b);
    const r = a % b;
    terms.push(q);
    a = b;
    b = r;
  }
  const exact = num / den;
  const convergents = [];
  let pPrev2 = 0;
  let pPrev1 = 1;
  let qPrev2 = 1;
  let qPrev1 = 0;
  for (let k = 0; k < terms.length; k++) {
    const ak = terms[k];
    const p = ak * pPrev1 + pPrev2;
    const q = ak * qPrev1 + qPrev2;
    const value = p / q;
    const error = Math.abs(exact - value);
    const side = error < 1e-12 ? 'exact' : value < exact ? 'below' : 'above';
    convergents.push({
      k,
      a: ak,
      p,
      q,
      value: Math.round(value * 1000000) / 1000000,
      error: Math.round(error * 1000000) / 1000000,
      side,
    });
    pPrev2 = pPrev1;
    pPrev1 = p;
    qPrev2 = qPrev1;
    qPrev1 = q;
  }
  return { num, den, exact: Math.round(exact * 1000000) / 1000000, terms, convergents };
}

// ============================================================================
// HTML Markup Renderers
// ============================================================================

export function renderCompleteness2InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'rsa-totient-lab') {
    const lblPair = isBg ? 'Прости числа (p, q):' : 'Prime pair (p, q):';
    const lblMsg = isBg ? 'Съобщение m =' : 'Message m =';
    return `
      <div class="mm-lab" data-lab="rsa-totient-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblPair)}
            <select id="mm-rsa-pair">
              <option value="5,11,3" selected>p = 5, q = 11 (n = 55, e = 3)</option>
              <option value="3,11,7">p = 3, q = 11 (n = 33, e = 7)</option>
              <option value="7,11,7">p = 7, q = 11 (n = 77, e = 7)</option>
              <option value="5,13,5">p = 5, q = 13 (n = 65, e = 5)</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblMsg)}
            <input type="number" id="mm-rsa-m" value="9" min="2" max="50" step="1" />
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(isBg ? 'Примери:' : 'Presets:')}">
            <span class="mm-div-presets-label">${escapeHtml(isBg ? 'Примери:' : 'Presets:')}</span>
            <button type="button" class="mm-preset-btn" data-rsa="5,11,3,9">m = 9 (n = 55)</button>
            <button type="button" class="mm-preset-btn" data-rsa="3,11,7,4">m = 4 (n = 33)</button>
            <button type="button" class="mm-preset-btn" data-rsa="7,11,7,18">m = 18 (n = 77)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-rsa-formula"></div>
          <div class="mm-peano-note" id="mm-rsa-note"></div>
          <div class="mm-geo-stage" id="mm-rsa-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'dp-coins-lab') {
    const lblSum = isBg ? 'Целева сума S =' : 'Target sum S =';
    const lblSet = isBg ? 'Монети:' : 'Coin system:';
    return `
      <div class="mm-lab" data-lab="dp-coins-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblSet)}
            <select id="mm-dp-coins">
              <option value="1,3,4" selected>{1, 3, 4}</option>
              <option value="1,4,5">{1, 4, 5}</option>
              <option value="1,2,5">{1, 2, 5}</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblSum)}
            <input type="number" id="mm-dp-target" value="6" min="1" max="15" step="1" />
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(isBg ? 'Примери:' : 'Presets:')}">
            <span class="mm-div-presets-label">${escapeHtml(isBg ? 'Примери:' : 'Presets:')}</span>
            <button type="button" class="mm-preset-btn" data-dp="1,3,4|6">${escapeHtml(isBg ? 'S = 6 (ДП побеждава)' : 'S = 6 (DP wins)')}</button>
            <button type="button" class="mm-preset-btn" data-dp="1,4,5|8">${escapeHtml(isBg ? 'S = 8 (4+4 vs 5+1+1+1)' : 'S = 8 (4+4 vs 5+1+1+1)')}</button>
            <button type="button" class="mm-preset-btn" data-dp="1,2,5|11">${escapeHtml(isBg ? 'S = 11 (равни)' : 'S = 11 (tie)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-dp-formula"></div>
          <div class="mm-peano-note" id="mm-dp-note"></div>
          <div class="mm-geo-stage" id="mm-dp-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quotient-group-lab') {
    const lblPreset = isBg ? 'Факторгрупа ℤₙ / kℤₙ:' : 'Quotient ℤₙ / kℤₙ:';
    return `
      <div class="mm-lab" data-lab="quotient-group-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblPreset)}
            <select id="mm-qg-select">
              <option value="12,4" selected>ℤ₁₂ / {0, 4, 8} ≅ ℤ₄</option>
              <option value="12,3">ℤ₁₂ / {0, 3, 6, 9} ≅ ℤ₃</option>
              <option value="10,5">ℤ₁₀ / {0, 5} ≅ ℤ₅</option>
              <option value="8,2">ℤ₈ / {0, 2, 4, 6} ≅ ℤ₂</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(isBg ? 'Бърз избор:' : 'Quick pick:')}">
            <span class="mm-div-presets-label">${escapeHtml(isBg ? 'Бърз избор:' : 'Quick pick:')}</span>
            <button type="button" class="mm-preset-btn" data-qg="12,4">ℤ₁₂ / 4ℤ₁₂</button>
            <button type="button" class="mm-preset-btn" data-qg="12,3">ℤ₁₂ / 3ℤ₁₂</button>
            <button type="button" class="mm-preset-btn" data-qg="10,5">ℤ₁₀ / 5ℤ₁₀</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-qg-formula"></div>
          <div class="mm-peano-note" id="mm-qg-note"></div>
          <div class="mm-geo-stage" id="mm-qg-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'permutation-cycles-lab') {
    const lblPresets = isBg ? 'Пермутации в S₅:' : 'Permutations in S₅:';
    const lblSwap = isBg ? 'Размени позиции:' : 'Swap two slots:';
    return `
      <div class="mm-lab" data-lab="permutation-cycles-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-perm="2,3,1,5,4">(1 2 3)(4 5)</button>
            <button type="button" class="mm-preset-btn" data-perm="2,3,4,5,1">(1 2 3 4 5)</button>
            <button type="button" class="mm-preset-btn" data-perm="2,1,4,3,5">(1 2)(3 4)</button>
            <button type="button" class="mm-preset-btn" data-perm="1,2,3,4,5">${escapeHtml(isBg ? 'Тъждество e' : 'Identity e')}</button>
          </div>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblSwap)}">
            <span class="mm-div-presets-label">${escapeHtml(lblSwap)}</span>
            <button type="button" class="mm-preset-btn" data-pswap="0,1">1 ↔ 2</button>
            <button type="button" class="mm-preset-btn" data-pswap="1,2">2 ↔ 3</button>
            <button type="button" class="mm-preset-btn" data-pswap="2,3">3 ↔ 4</button>
            <button type="button" class="mm-preset-btn" data-pswap="3,4">4 ↔ 5</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-perm-formula"></div>
          <div class="mm-peano-note" id="mm-perm-note"></div>
          <div class="mm-geo-stage" id="mm-perm-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'poly-mod-lab') {
    const lblMode = isBg ? 'Факторполе:' : 'Quotient field:';
    return `
      <div class="mm-lab" data-lab="poly-mod-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblMode)}
            <select id="mm-pm-mode">
              <option value="C" selected>ℝ[x] / (x² + 1) ≅ ℂ</option>
              <option value="F4">𝔽₂[x] / (x² + x + 1) ≅ 𝔽₄</option>
            </select>
          </label>
          <label class="mm-field">a = <input type="number" id="mm-pm-a" value="2" min="-4" max="4" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-pm-b" value="3" min="-4" max="4" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-pm-c" value="1" min="-4" max="4" step="1" /></label>
          <label class="mm-field">d = <input type="number" id="mm-pm-d" value="-1" min="-4" max="4" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(isBg ? 'Примери:' : 'Presets:')}">
            <span class="mm-div-presets-label">${escapeHtml(isBg ? 'Примери:' : 'Presets:')}</span>
            <button type="button" class="mm-preset-btn" data-pm="C,2,3,1,-1">(2x+3)(x−1) mod x²+1</button>
            <button type="button" class="mm-preset-btn" data-pm="C,1,0,1,0">x · x = −1 (i²)</button>
            <button type="button" class="mm-preset-btn" data-pm="F4,1,0,1,1">α(α+1) = 1 (𝔽₄)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pm-formula"></div>
          <div class="mm-peano-note" id="mm-pm-note"></div>
          <div class="mm-geo-stage" id="mm-pm-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'continued-fraction-lab') {
    const lblNum = isBg ? 'Числител m =' : 'Numerator m =';
    const lblDen = isBg ? 'Знаменател n =' : 'Denominator n =';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="continued-fraction-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblNum)}
            <input type="number" id="mm-cf-num" value="43" min="1" max="999" step="1" />
          </label>
          <label class="mm-field">${escapeHtml(lblDen)}
            <input type="number" id="mm-cf-den" value="19" min="1" max="999" step="1" />
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cf="43,19">43 / 19</button>
            <button type="button" class="mm-preset-btn" data-cf="355,113">π ≈ 355 / 113</button>
            <button type="button" class="mm-preset-btn" data-cf="99,70">√2 ≈ 99 / 70</button>
            <button type="button" class="mm-preset-btn" data-cf="89,55">φ ≈ 89 / 55</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cf-formula"></div>
          <div class="mm-peano-note" id="mm-cf-note"></div>
          <div class="mm-geo-stage" id="mm-cf-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders
// ============================================================================

function fmtLinPoly(coeffX, coeffC, varSym = 'x') {
  if (coeffX === 0 && coeffC === 0) return '0';
  const parts = [];
  if (coeffX !== 0) {
    if (coeffX === 1) parts.push(varSym);
    else if (coeffX === -1) parts.push(`-${varSym}`);
    else parts.push(`${coeffX}${varSym}`);
  }
  if (coeffC !== 0) {
    if (parts.length === 0) parts.push(String(coeffC));
    else parts.push(coeffC > 0 ? `+ ${coeffC}` : `- ${Math.abs(coeffC)}`);
  }
  return parts.join(' ');
}

export function bindCompleteness2InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  // 1. RSA & Euler Totient Lab
  if (type === 'rsa-totient-lab') {
    const pairEl = document.getElementById('mm-rsa-pair');
    const mEl = document.getElementById('mm-rsa-m');
    const formulaEl = document.getElementById('mm-rsa-formula');
    const noteEl = document.getElementById('mm-rsa-note');
    const svgWrap = document.getElementById('mm-rsa-svg-wrap');

    const update = () => {
      const [p, q, e] = (pairEl?.value || '5,11,3').split(',').map(Number);
      const res = computeRsaDemo(p, q, e, mEl?.value);
      if (mEl && Number(mEl.value) >= res.n) mEl.value = String(res.m);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$n = ${res.p}\cdot ${res.q} = ${res.n},\quad \varphi(${res.n}) = ${res.phi},\quad e = ${res.e},\quad d = ${res.d} \quad (${res.e}\cdot ${res.d} \equiv 1 \pmod{${res.phi}})$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Шифроваме **$m = ${res.m}$** с публичния ключ $(${res.n}, ${res.e})$ до **$c = ${res.m}^{${res.e}} \bmod ${res.n} = ${res.cipher}$**, а тайният ключ $d = ${res.d}$ дешифрова **$c^{${res.d}} \bmod ${res.n} = ${res.decrypted}$** и възстановява точно оригинала.`
            : String.raw`Encrypting **$m = ${res.m}$** with public key $(${res.n}, ${res.e})$ produces **$c = ${res.m}^{${res.e}} \bmod ${res.n} = ${res.cipher}$**, and private key $d = ${res.d}$ decrypts **$c^{${res.d}} \bmod ${res.n} = ${res.decrypted}$**, recovering the exact message.`,
        );
      }
      if (svgWrap) {
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 200" role="img" aria-label="${isBg ? 'Цикъл на RSA шифроване и дешифроване' : 'RSA encryption and decryption cycle'}">
            <rect x="0" y="0" width="680" height="200" rx="10" fill="#ffffff" />
            <!-- Plaintext box -->
            <rect x="26" y="54" width="154" height="92" rx="12" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
            <text x="103" y="82" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${isBg ? 'Съобщение' : 'Plaintext'}</text>
            <text x="103" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#1c1e2a">m = ${res.m}</text>
            <text x="103" y="135" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">0 &lt; m &lt; ${res.n}</text>

            <!-- Arrow encrypt -->
            <line x1="184" y1="100" x2="254" y2="100" stroke="#e06d38" stroke-width="2.4" />
            <polygon points="262,100 250,94 250,106" fill="#e06d38" />
            <text x="221" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">m^${res.e} mod ${res.n}</text>
            <text x="221" y="120" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#c45624">${isBg ? 'публичен e' : 'public e'}</text>

            <!-- Ciphertext box -->
            <rect x="264" y="54" width="154" height="92" rx="12" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
            <text x="341" y="82" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'Шифротекст' : 'Ciphertext'}</text>
            <text x="341" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#c45624">c = ${res.cipher}</text>
            <text x="341" y="135" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#8b4524">${isBg ? 'видим в мрежата' : 'sent publicly'}</text>

            <!-- Arrow decrypt -->
            <line x1="422" y1="100" x2="492" y2="100" stroke="#2d7a6e" stroke-width="2.4" />
            <polygon points="500,100 488,94 488,106" fill="#2d7a6e" />
            <text x="459" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">c^${res.d} mod ${res.n}</text>
            <text x="459" y="120" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#2d7a6e">${isBg ? 'таен d' : 'private d'}</text>

            <!-- Recovered box -->
            <rect x="502" y="54" width="152" height="92" rx="12" fill="#1c1e2a" />
            <text x="578" y="82" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#cfd3df">${isBg ? 'Дешифрирано' : 'Recovered'}</text>
            <text x="578" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#ffffff">m = ${res.decrypted}</text>
            <text x="578" y="135" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#86e3d3">${res.roundTripOk ? (isBg ? 'точно съвпадение' : 'exact match') : '—'}</text>

            <!-- Footer keys bar -->
            <text x="340" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">p = ${res.p}, q = ${res.q}  ⇒  n = ${res.n},  φ(n) = (${res.p}−1)(${res.q}−1) = ${res.phi},  ed = ${res.e * res.d} ≡ 1 (mod ${res.phi})</text>
          </svg>
        `;
      }
    };

    pairEl?.addEventListener('change', update);
    mEl?.addEventListener('input', update);
    document.querySelectorAll('[data-rsa]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, q, e, m] = btn.getAttribute('data-rsa').split(',');
        if (pairEl) pairEl.value = `${p},${q},${e}`;
        if (mEl) mEl.value = m;
        update();
      });
    });
    update();
    return;
  }

  // 2. DP vs Greedy Coin Change Lab
  if (type === 'dp-coins-lab') {
    const coinsEl = document.getElementById('mm-dp-coins');
    const targetEl = document.getElementById('mm-dp-target');
    const formulaEl = document.getElementById('mm-dp-formula');
    const noteEl = document.getElementById('mm-dp-note');
    const svgWrap = document.getElementById('mm-dp-svg-wrap');

    const update = () => {
      const coins = (coinsEl?.value || '1,3,4').split(',').map(Number);
      const res = computeDpCoinChange(targetEl?.value, coins);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\mathrm{dp}[${res.target}] = ${res.dpCount}\ (${res.dpCoins.join('+')}),\qquad \text{Greedy} = ${res.greedyCount}\ (${res.greedyCoins.join('+')})$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          res.dpBeatsGreedy
            ? isBg
              ? String.raw`За сумата **$S = ${res.target}$** динамичното програмиране намира по-добро решение с **$${res.dpCount}$** монети ($${res.dpCoins.join(' + ')}$), докато алчният подход използва **$${res.greedyCount}$** монети ($${res.greedyCoins.join(' + ')}$).`
              : String.raw`For **$S = ${res.target}$**, dynamic programming finds an optimal solution using **$${res.dpCount}$** coins ($${res.dpCoins.join(' + ')}$), whereas the greedy strategy needs **$${res.greedyCount}$** coins ($${res.greedyCoins.join(' + ')}$).`
            : isBg
              ? String.raw`За **$S = ${res.target}$** и двата подхода постигат минимума от **$${res.dpCount}$** монети ($${res.dpCoins.join(' + ')}$).`
              : String.raw`For **$S = ${res.target}$**, both strategies match the optimum of **$${res.dpCount}$** coins ($${res.dpCoins.join(' + ')}$).`,
        );
      }
      if (svgWrap) {
        const count = res.target + 1;
        const cellW = Math.min(48, Math.floor(620 / count));
        const totalW = count * cellW;
        const startX = Math.floor((680 - totalW) / 2);
        let cells = '';
        for (let i = 0; i <= res.target; i++) {
          const x = startX + i * cellW;
          const isTarget = i === res.target;
          cells += `
            <rect x="${x}" y="38" width="${cellW - 4}" height="28" rx="5" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="${x + (cellW - 4) / 2}" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">${i}</text>
            <rect x="${x}" y="70" width="${cellW - 4}" height="36" rx="6" fill="${isTarget ? '#e06d38' : '#ffffff'}" stroke="${isTarget ? '#c45624' : '#1c1e2a'}" stroke-width="${isTarget ? '2' : '1.4'}" />
            <text x="${x + (cellW - 4) / 2}" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${isTarget ? '#ffffff' : '#1c1e2a'}">${res.dp[i]}</text>
          `;
        }
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 202" role="img" aria-label="${isBg ? 'Таблица на динамичното програмиране за монети' : 'Dynamic programming coin change table'}">
            <rect x="0" y="0" width="680" height="202" rx="10" fill="#ffffff" />
            <text x="340" y="24" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Таблица dp[x] (минимален брой монети за всяка подсума x)' : 'DP table dp[x] (minimum coins for every sub-sum x)'}</text>
            ${cells}
            <!-- Comparison cards -->
            <rect x="34" y="124" width="294" height="58" rx="10" fill="#1c1e2a" />
            <text x="181" y="147" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#86e3d3">${isBg ? 'Динамично програмиране (оптимално)' : 'Dynamic Programming (optimal)'}</text>
            <text x="181" y="169" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">${res.dpCount} ${isBg ? 'монети' : 'coins'}: ${res.dpCoins.join(' + ')}</text>

            <rect x="352" y="124" width="294" height="58" rx="10" fill="${res.dpBeatsGreedy ? '#fef3ec' : '#f7f8fa'}" stroke="${res.dpBeatsGreedy ? '#e06d38' : '#cbd0dc'}" stroke-width="1.6" />
            <text x="499" y="147" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="${res.dpBeatsGreedy ? '#c45624' : '#626778'}">${isBg ? 'Алчен алгоритъм (Greedy)' : 'Greedy Algorithm'}</text>
            <text x="499" y="169" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${res.dpBeatsGreedy ? '#c45624' : '#1c1e2a'}">${res.greedyCount} ${isBg ? 'монети' : 'coins'}: ${res.greedyCoins.join(' + ')}</text>
          </svg>
        `;
      }
    };

    coinsEl?.addEventListener('change', update);
    targetEl?.addEventListener('input', update);
    document.querySelectorAll('[data-dp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cStr, tStr] = btn.getAttribute('data-dp').split('|');
        if (coinsEl) coinsEl.value = cStr;
        if (targetEl) targetEl.value = tStr;
        update();
      });
    });
    update();
    return;
  }

  // 3. Quotient Group Z_n / kZ_n Lab
  if (type === 'quotient-group-lab') {
    const selEl = document.getElementById('mm-qg-select');
    const formulaEl = document.getElementById('mm-qg-formula');
    const noteEl = document.getElementById('mm-qg-note');
    const svgWrap = document.getElementById('mm-qg-svg-wrap');

    const update = () => {
      const [n, k] = (selEl?.value || '12,4').split(',').map(Number);
      const res = computeQuotientGroup(n, k);
      const nList = res.cosets[0].join(', ');
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$N = \{${nList}\} \trianglelefteq \mathbb{Z}_{${res.n}},\qquad |\mathbb{Z}_{${res.n}} / N| = \frac{${res.n}}{${res.subgroupSize}} = ${res.k},\qquad \mathbb{Z}_{${res.n}} / N \cong \mathbb{Z}_{${res.k}}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Групата $\mathbb{Z}_{${res.n}}$ се разбива на **$${res.k}$** непресичащи се съседни класа по **$${res.subgroupSize}$** елемента. Събирането на кои да е два представителя от $a + N$ и $b + N$ винаги попада в класа **$(a + b) \bmod ${res.k} + N$**.`
            : String.raw`The group $\mathbb{Z}_{${res.n}}$ splits into **$${res.k}$** disjoint cosets of size **$${res.subgroupSize}$**. Adding any representative of $a + N$ to any representative of $b + N$ always lands in **$(a + b) \bmod ${res.k} + N$**.`,
        );
      }
      if (svgWrap) {
        // Left: Coset blocks; Right: Quotient Cayley table
        const rowH = Math.min(34, Math.floor(156 / res.k));
        let cosetSvg = `<text x="172" y="28" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Съседни класове на N' : 'Cosets of N'}</text>`;
        res.cosets.forEach((elems, idx) => {
          const y = 38 + idx * (rowH + 4);
          const isZero = idx === 0;
          cosetSvg += `
            <rect x="26" y="${y}" width="292" height="${rowH}" rx="7" fill="${isZero ? '#1c1e2a' : idx % 2 === 1 ? '#fef3ec' : '#f7f8fa'}" stroke="${isZero ? '#1c1e2a' : idx % 2 === 1 ? '#e06d38' : '#d6dae4'}" />
            <text x="42" y="${y + rowH / 2 + 4}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${isZero ? '#ffffff' : idx % 2 === 1 ? '#c45624' : '#1c1e2a'}">${idx} + N = { ${elems.join(', ')} }</text>
          `;
        });

        const cellS = Math.min(34, Math.floor(164 / (res.k + 1)));
        const tableW = (res.k + 1) * cellS;
        const tx0 = Math.floor(506 - tableW / 2);
        const ty0 = 38;
        let tableSvg = `<text x="506" y="28" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? `Таблица на ℤ_${res.n} / N` : `Cayley table of ℤ_${res.n} / N`}</text>`;
        tableSvg += `<rect x="${tx0}" y="${ty0}" width="${cellS - 2}" height="${cellS - 2}" rx="5" fill="#1c1e2a" /><text x="${tx0 + (cellS - 2) / 2}" y="${ty0 + cellS / 2 + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">+</text>`;
        for (let i = 0; i < res.k; i++) {
          const hx = tx0 + (i + 1) * cellS;
          const hy = ty0 + (i + 1) * cellS;
          tableSvg += `<rect x="${hx}" y="${ty0}" width="${cellS - 2}" height="${cellS - 2}" rx="5" fill="#f7f8fa" stroke="#cbd0dc" /><text x="${hx + (cellS - 2) / 2}" y="${ty0 + cellS / 2 + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${i}̄</text>`;
          tableSvg += `<rect x="${tx0}" y="${hy}" width="${cellS - 2}" height="${cellS - 2}" rx="5" fill="#f7f8fa" stroke="#cbd0dc" /><text x="${tx0 + (cellS - 2) / 2}" y="${hy + cellS / 2 + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${i}̄</text>`;
          for (let j = 0; j < res.k; j++) {
            const cx = tx0 + (j + 1) * cellS;
            const val = res.table[i][j];
            const isId = val === 0;
            tableSvg += `<rect x="${cx}" y="${hy}" width="${cellS - 2}" height="${cellS - 2}" rx="5" fill="${isId ? '#fef3ec' : '#ffffff'}" stroke="${isId ? '#e06d38' : '#e3e6ed'}" /><text x="${cx + (cellS - 2) / 2}" y="${hy + cellS / 2 + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${isId ? '#c45624' : '#1c1e2a'}">${val}</text>`;
          }
        }

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 226" role="img" aria-label="${isBg ? 'Съседни класове и таблица на факторгрупата' : 'Cosets and Cayley table of the quotient group'}">
            <rect x="0" y="0" width="680" height="226" rx="10" fill="#ffffff" />
            ${cosetSvg}
            ${tableSvg}
          </svg>
        `;
      }
    };

    selEl?.addEventListener('change', update);
    document.querySelectorAll('[data-qg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (selEl) selEl.value = btn.getAttribute('data-qg');
        update();
      });
    });
    update();
    return;
  }

  // 4. Permutation Cycle Decomposition Lab
  if (type === 'permutation-cycles-lab') {
    const formulaEl = document.getElementById('mm-perm-formula');
    const noteEl = document.getElementById('mm-perm-note');
    const svgWrap = document.getElementById('mm-perm-svg-wrap');
    let currentPerm = [2, 3, 1, 5, 4];

    const update = () => {
      const res = computePermutationCycles(currentPerm);
      const lengths = res.cycles.map((c) => c.length).join(', ');
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\sigma = ${res.notation},\qquad \operatorname{ord}(\sigma) = \operatorname{lcm}(${lengths}) = ${res.order},\qquad \operatorname{sgn}(\sigma) = ${res.sign > 0 ? '+1' : '-1'}$$`,
        );
      }
      if (noteEl) {
        const parityWord =
          res.parity === 'even'
            ? isBg
              ? 'четна (лежи в $A_5$)'
              : 'even (belongs to $A_5$)'
            : isBg
              ? 'нечетна (извън $A_5$)'
              : 'odd (outside $A_5$)';
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Разлагане на **$[${res.perm.join(', ')}]$**: има **$${res.cycles.length}$** непресичащи се орбити, разлага се на **$${res.transpositionCount}$** транспозиции, затова $\sigma$ е **${parityWord}** с ред **$${res.order}$**.`
            : String.raw`Permutation **$[${res.perm.join(', ')}]$** splits into **$${res.cycles.length}$** disjoint orbits, requires **$${res.transpositionCount}$** transpositions, and is therefore **${parityWord}** with order **$${res.order}$**.`,
        );
      }
      if (svgWrap) {
        const palette = ['#e06d38', '#2d7a6e', '#1c1e2a', '#6a5acd', '#b45309'];
        const colorByElem = {};
        res.cycles.forEach((cyc, idx) => {
          const col = palette[idx % palette.length];
          cyc.forEach((el) => {
            colorByElem[el] = col;
          });
        });

        // Two-line mapping + directed arrows
        const xs = [110, 225, 340, 455, 570];
        let mapSvg = '';
        for (let i = 0; i < 5; i++) {
          const src = i + 1;
          const dst = res.perm[i];
          const col = colorByElem[src];
          const x1 = xs[i];
          const x2 = xs[dst - 1];
          mapSvg += `<line x1="${x1}" y1="68" x2="${x2}" y2="128" stroke="${col}" stroke-width="2.4" stroke-opacity="0.88" />`;
          mapSvg += `<circle cx="${x2}" cy="128" r="3.5" fill="${col}" />`;
        }
        for (let i = 0; i < 5; i++) {
          const num = i + 1;
          const col = colorByElem[num];
          const x = xs[i];
          mapSvg += `
            <circle cx="${x}" cy="52" r="17" fill="#ffffff" stroke="${col}" stroke-width="2.4" />
            <text x="${x}" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${col}">${num}</text>
            <circle cx="${x}" cy="146" r="17" fill="${col}" />
            <text x="${x}" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">${num}</text>
          `;
        }
        const badgeText =
          res.parity === 'even'
            ? isBg
              ? `Четна пермутация (∈ A₅)  |  Ред = ${res.order}`
              : `Even permutation (∈ A₅)  |  Order = ${res.order}`
            : isBg
              ? `Нечетна пермутация (∉ A₅)  |  Ред = ${res.order}`
              : `Odd permutation (∉ A₅)  |  Order = ${res.order}`;

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 212" role="img" aria-label="${isBg ? 'Диаграма на пермутация и нейните цикли' : 'Permutation mapping and disjoint cycles diagram'}">
            <rect x="0" y="0" width="680" height="212" rx="10" fill="#ffffff" />
            <text x="340" y="22" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">${isBg ? 'Един цвят = един непресичащ се цикъл' : 'Each color = one disjoint cycle'}</text>
            ${mapSvg}
            <rect x="150" y="174" width="380" height="28" rx="8" fill="${res.parity === 'even' ? '#1c1e2a' : '#fef3ec'}" stroke="${res.parity === 'even' ? '#1c1e2a' : '#e06d38'}" />
            <text x="340" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${res.parity === 'even' ? '#ffffff' : '#c45624'}">${badgeText}</text>
          </svg>
        `;
      }
    };

    document.querySelectorAll('[data-perm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentPerm = btn.getAttribute('data-perm').split(',').map(Number);
        update();
      });
    });
    document.querySelectorAll('[data-pswap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [i, j] = btn.getAttribute('data-pswap').split(',').map(Number);
        const next = [...currentPerm];
        [next[i], next[j]] = [next[j], next[i]];
        currentPerm = next;
        update();
      });
    });
    update();
    return;
  }

  // 5. Polynomial Quotient Ring & Field Builder Lab
  if (type === 'poly-mod-lab') {
    const modeEl = document.getElementById('mm-pm-mode');
    const aEl = document.getElementById('mm-pm-a');
    const bEl = document.getElementById('mm-pm-b');
    const cEl = document.getElementById('mm-pm-c');
    const dEl = document.getElementById('mm-pm-d');
    const formulaEl = document.getElementById('mm-pm-formula');
    const noteEl = document.getElementById('mm-pm-note');
    const svgWrap = document.getElementById('mm-pm-svg-wrap');

    const update = () => {
      const mode = modeEl?.value || 'C';
      const res = computePolynomialModReduce(aEl?.value, bEl?.value, cEl?.value, dEl?.value, mode);
      const varSym = mode === 'F4' ? '\\alpha' : 'x';
      const p1Str = fmtLinPoly(res.a, res.b, varSym);
      const p2Str = fmtLinPoly(res.c, res.d, varSym);
      const remStr = fmtLinPoly(res.rem[0], res.rem[1], varSym);
      const modStr = mode === 'F4' ? '\\alpha^2 + \\alpha + 1' : 'x^2 + 1';

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$(${p1Str})(${p2Str}) \equiv ${remStr} \pmod{${modStr}}$$`,
        );
      }
      if (noteEl) {
        if (mode === 'C') {
          const z1 = fmtLinPoly(res.a, res.b, 'i');
          const z2 = fmtLinPoly(res.c, res.d, 'i');
          const zRes = fmtLinPoly(res.rem[0], res.rem[1], 'i');
          noteEl.innerHTML = renderLabNote(
            isBg
              ? String.raw`Обикновеното произведение е $${res.raw[0]}x^2 + (${res.raw[1]})x + (${res.raw[2]})$. Заместваме **$x^2 \equiv -1$** и получаваме **$ ${remStr} $**, което съвпада точно с комплексния продукт $(${z1})(${z2}) = ${zRes}$.`
              : String.raw`The raw product is $${res.raw[0]}x^2 + (${res.raw[1]})x + (${res.raw[2]})$. Replacing **$x^2 \equiv -1$** yields **$ ${remStr} $**, matching the complex product $(${z1})(${z2}) = ${zRes}$ identically.`,
          );
        } else {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? String.raw`В полето **$\mathbb{F}_4 = \mathbb{F}_2[x]/(x^2+x+1)$** коефициентите се редуцират по модул $2$, а **$\alpha^2 = \alpha + 1$**, затова остатъкът е **$ ${remStr} $**.`
              : String.raw`Inside the finite field **$\mathbb{F}_4 = \mathbb{F}_2[x]/(x^2+x+1)$**, coefficients reduce mod $2$ and **$\alpha^2 = \alpha + 1$**, giving remainder **$ ${remStr} $**.`,
          );
        }
      }
      if (svgWrap) {
        const rawTxt = `${res.raw[0]}x² ${res.raw[1] >= 0 ? '+' : '−'} ${Math.abs(res.raw[1])}x ${res.raw[2] >= 0 ? '+' : '−'} ${Math.abs(res.raw[2])}`;
        const remTxt = fmtLinPoly(res.rem[0], res.rem[1], mode === 'F4' ? 'α' : 'x');
        const ruleTxt = mode === 'F4' ? 'α² ≡ α + 1 (mod 2)' : 'x² ≡ −1 (mod x² + 1)';
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 184" role="img" aria-label="${isBg ? 'Редукция на полиноми по модул неразложим полином' : 'Polynomial multiplication modulo an irreducible polynomial'}">
            <rect x="0" y="0" width="680" height="184" rx="10" fill="#ffffff" />
            <!-- Step 1 -->
            <rect x="24" y="42" width="186" height="96" rx="10" fill="#f7f8fa" stroke="#cbd0dc" stroke-width="1.6" />
            <text x="117" y="68" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#626778">${isBg ? '1. Обикновен продукт' : '1. Raw product'}</text>
            <text x="117" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">${rawTxt}</text>
            <text x="117" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">deg ≤ 2</text>

            <line x1="214" y1="90" x2="246" y2="90" stroke="#e06d38" stroke-width="2.4" />
            <polygon points="254,90 242,84 242,96" fill="#e06d38" />

            <!-- Step 2 -->
            <rect x="256" y="42" width="176" height="96" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
            <text x="344" y="68" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#c45624">${isBg ? '2. Правило за редукция' : '2. Reduction rule'}</text>
            <text x="344" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">${ruleTxt}</text>
            <text x="344" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#8b4524">q = ${res.quotient}</text>

            <line x1="436" y1="90" x2="468" y2="90" stroke="#1c1e2a" stroke-width="2.4" />
            <polygon points="476,90 464,84 464,96" fill="#1c1e2a" />

            <!-- Step 3 -->
            <rect x="478" y="42" width="178" height="96" rx="10" fill="#1c1e2a" />
            <text x="567" y="68" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#86e3d3">${isBg ? '3. Елемент в полето' : '3. Field element'}</text>
            <text x="567" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#ffffff">${remTxt}</text>
            <text x="567" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#cfd3df">${mode === 'F4' ? '∈ 𝔽₄' : '∈ ℂ ≅ ℝ[x]/(x²+1)'}</text>
          </svg>
        `;
      }
    };

    modeEl?.addEventListener('change', update);
    [aEl, bEl, cEl, dEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-pm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, a, b, c, d] = btn.getAttribute('data-pm').split(',');
        if (modeEl) modeEl.value = m;
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (dEl) dEl.value = d;
        update();
      });
    });
    update();
    return;
  }

  // 6. Continued Fractions & Convergents Lab
  if (type === 'continued-fraction-lab') {
    const numEl = document.getElementById('mm-cf-num');
    const denEl = document.getElementById('mm-cf-den');
    const formulaEl = document.getElementById('mm-cf-formula');
    const noteEl = document.getElementById('mm-cf-note');
    const svgWrap = document.getElementById('mm-cf-svg-wrap');

    const update = () => {
      const res = computeContinuedFraction(numEl?.value, denEl?.value, 8);
      const cfTex =
        res.terms.length > 1
          ? `[${res.terms[0]}, ${res.terms.slice(1).join(', ')}]`
          : `[${res.terms[0]}]`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\frac{${res.num}}{${res.den}} = ${cfTex} \approx ${res.exact}$$`,
        );
      }
      if (noteEl) {
        const convList = res.convergents.map((c) => `\\frac{${c.p}}{${c.q}}`).join(',\\ ');
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Подходящите дроби са $${convList}$: четните стъпки приближават отдолу (тъмно), а нечетните отгоре (медно), свивайки интервала около точната стойност.`
            : String.raw`Convergents $${convList}$: even steps approach from below (obsidian) and odd steps descend from above (copper), tightening around the exact value.`,
        );
      }
      if (svgWrap) {
        const list = res.convergents.slice(0, 6);
        const cardW = Math.min(102, Math.floor(624 / Math.max(1, list.length)));
        const startX = Math.floor((680 - list.length * cardW) / 2);
        let cards = '';
        list.forEach((c, idx) => {
          const x = startX + idx * cardW;
          const isExact = c.side === 'exact';
          const isAbove = c.side === 'above';
          const fill = isExact ? '#1c1e2a' : isAbove ? '#fef3ec' : '#f7f8fa';
          const stroke = isExact ? '#1c1e2a' : isAbove ? '#e06d38' : '#2d7a6e';
          const fg = isExact ? '#ffffff' : isAbove ? '#c45624' : '#1c1e2a';
          const tag = isExact
            ? isBg
              ? 'точно'
              : 'exact'
            : isAbove
              ? isBg
                ? 'отгоре'
                : 'above'
              : isBg
                ? 'отдолу'
                : 'below';
          cards += `
            <rect x="${x + 3}" y="38" width="${cardW - 6}" height="104" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.8" />
            <text x="${x + cardW / 2}" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${isExact ? '#86e3d3' : '#626778'}">a${c.k} = ${c.a}</text>
            <text x="${x + cardW / 2}" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${fg}">${c.p}/${c.q}</text>
            <text x="${x + cardW / 2}" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="${isExact ? '#cfd3df' : '#626778'}">${c.value.toFixed(4)}</text>
            <text x="${x + cardW / 2}" y="130" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="700" fill="${isExact ? '#86e3d3' : isAbove ? '#c45624' : '#2d7a6e'}">${tag}</text>
          `;
        });
        const lastPrev = list.length >= 2 ? list[list.length - 2] : null;
        const lastCur = list[list.length - 1];
        const detCheck = lastPrev
          ? `p${lastCur.k}·q${lastPrev.k} − p${lastPrev.k}·q${lastCur.k} = ${lastCur.p * lastPrev.q - lastPrev.p * lastCur.q}`
          : `p₀/q₀ = ${lastCur.p}/${lastCur.q}`;

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 186" role="img" aria-label="${isBg ? 'Редица от подходящи дроби' : 'Sequence of continued fraction convergents'}">
            <rect x="0" y="0" width="680" height="186" rx="10" fill="#ffffff" />
            <text x="340" y="24" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Подходящи дроби pₖ / qₖ по стъпки' : 'Convergents pₖ / qₖ step by step'}</text>
            ${cards}
            <text x="340" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">${detCheck}</text>
          </svg>
        `;
      }
    };

    [numEl, denEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, d] = btn.getAttribute('data-cf').split(',');
        if (numEl) numEl.value = n;
        if (denEl) denEl.value = d;
        update();
      });
    });
    update();
    return;
  }
}
