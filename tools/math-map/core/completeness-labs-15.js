// Pure math helpers and interactive lab renderers/binders for Batch 15
// (6 core FMI 1st-3rd year university lessons: Cramer & Kronecker-Capelli, Quadric Surfaces,
//  Triple Integrals & Coordinates, Surface Integrals / Divergence & Stokes,
//  Linear Diophantine & Mobius Inversion, Covariance / Correlation & Linear Regression)
import { formatSvgPrimes } from './format-math.js';

function clampNum(v, lo, hi, def) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : def;
}

function round3(x) {
  const v = Math.round(x * 1000) / 1000;
  return Object.is(v, -0) ? 0 : v;
}

function extendedGcd(aIn, bIn) {
  let oldR = Math.abs(Math.trunc(aIn));
  let r = Math.abs(Math.trunc(bIn));
  let oldS = 1;
  let s = 0;
  let oldT = 0;
  let t = 1;
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
    [oldT, t] = [t, oldT - q * t];
  }
  const u = aIn < 0 ? -oldS : oldS;
  const v = bIn < 0 ? -oldT : oldT;
  return { g: oldR || 1, u, v };
}

function mobiusValue(n) {
  if (n === 1) return 1;
  let x = n;
  let primes = 0;
  let d = 2;
  while (d * d <= x) {
    if (x % d === 0) {
      x /= d;
      if (x % d === 0) return 0;
      primes++;
    }
    d += d === 2 ? 1 : 2;
  }
  if (x > 1) primes++;
  return primes % 2 === 0 ? 1 : -1;
}

function eulerPhi(n) {
  let result = n;
  let x = n;
  let d = 2;
  while (d * d <= x) {
    if (x % d === 0) {
      while (x % d === 0) x /= d;
      result -= Math.floor(result / d);
    }
    d += d === 2 ? 1 : 2;
  }
  if (x > 1) result -= Math.floor(result / x);
  return result;
}

// 1. Cramer's Rule & Kronecker-Capelli Lab
// System: x + 2y = 3,  2x + k*y = b2
export function computeKroneckerCapelliLab(kIn, b2In) {
  const k = Math.round(clampNum(kIn, -2, 8, 1));
  const b2 = Math.round(clampNum(b2In, -2, 12, 6));
  const det = k - 4;
  const detX = 3 * k - 2 * b2;
  const detY = b2 - 6;

  if (det !== 0) {
    return {
      k,
      b2,
      det,
      detX,
      detY,
      rankA: 2,
      rankAug: 2,
      freeParams: 0,
      status: 'unique',
      x: round3(detX / det),
      y: round3(detY / det),
    };
  }
  if (b2 === 6) {
    return {
      k,
      b2,
      det: 0,
      detX: 0,
      detY: 0,
      rankA: 1,
      rankAug: 1,
      freeParams: 1,
      status: 'infinite',
      x: null,
      y: null,
    };
  }
  return {
    k,
    b2,
    det: 0,
    detX,
    detY,
    rankA: 1,
    rankAug: 2,
    freeParams: 0,
    status: 'inconsistent',
    x: null,
    y: null,
  };
}

// 2. Quadric Surfaces & Horizontal Cross-Sections Lab
export function computeQuadricSurfacesLab(kindIn, sliceZIn) {
  const allowed = ['ellipsoid', 'hyperboloid1', 'hyperboloid2', 'elliptic_paraboloid', 'hyperbolic_paraboloid'];
  const kind = allowed.includes(kindIn) ? kindIn : 'hyperboloid1';
  const sliceZ = Math.round(clampNum(sliceZIn, -2, 2, 0.75) * 4) / 4;

  let sectionType = 'ellipse';
  let rx = 0;
  let ry = 0;
  let ruled = false;

  if (kind === 'ellipsoid') {
    // x^2/4 + y^2/2.25 + z^2/4 = 1
    const rhs = 1 - (sliceZ * sliceZ) / 4;
    if (rhs > 1e-6) {
      sectionType = 'ellipse';
      rx = round3(2 * Math.sqrt(rhs));
      ry = round3(1.5 * Math.sqrt(rhs));
    } else if (Math.abs(rhs) <= 1e-6) {
      sectionType = 'point';
    } else {
      sectionType = 'empty';
    }
  } else if (kind === 'hyperboloid1') {
    // x^2/1.44 + y^2/1.44 - z^2/2.25 = 1
    ruled = true;
    const rhs = 1 + (sliceZ * sliceZ) / 2.25;
    sectionType = 'ellipse';
    rx = round3(1.2 * Math.sqrt(rhs));
    ry = round3(1.2 * Math.sqrt(rhs));
  } else if (kind === 'hyperboloid2') {
    // -x^2/1.44 - y^2/1.44 + z^2/1 = 1
    const rhs = sliceZ * sliceZ - 1;
    if (rhs > 1e-6) {
      sectionType = 'ellipse';
      rx = round3(1.2 * Math.sqrt(rhs));
      ry = round3(1.2 * Math.sqrt(rhs));
    } else if (Math.abs(rhs) <= 1e-6) {
      sectionType = 'point';
    } else {
      sectionType = 'empty';
    }
  } else if (kind === 'elliptic_paraboloid') {
    // z = x^2/2 + y^2/2
    if (sliceZ > 1e-6) {
      sectionType = 'ellipse';
      rx = round3(Math.sqrt(2 * sliceZ));
      ry = round3(Math.sqrt(2 * sliceZ));
    } else if (Math.abs(sliceZ) <= 1e-6) {
      sectionType = 'point';
    } else {
      sectionType = 'empty';
    }
  } else {
    // hyperbolic_paraboloid: z = x^2/2 - y^2/2
    ruled = true;
    if (Math.abs(sliceZ) <= 1e-6) {
      sectionType = 'lines';
    } else if (sliceZ > 0) {
      sectionType = 'hyperbola_x';
      rx = round3(Math.sqrt(2 * sliceZ));
      ry = rx;
    } else {
      sectionType = 'hyperbola_y';
      rx = round3(Math.sqrt(-2 * sliceZ));
      ry = rx;
    }
  }

  return { kind, sliceZ, sectionType, rx, ry, ruled };
}

// 3. Triple Integrals: Cylindrical & Spherical Coordinates Lab
export function computeTripleIntegralCoordsLab(solidIn, radiusRIn, heightHIn) {
  const allowed = ['cylinder', 'cone', 'sphere'];
  const solid = allowed.includes(solidIn) ? solidIn : 'cylinder';
  const R = Math.round(clampNum(radiusRIn, 1, 4, 2) * 2) / 2;
  const H = Math.round(clampNum(heightHIn, 1, 5, 3) * 2) / 2;

  let coordSystem = 'cylindrical';
  let coeffPi = R * R * H;
  let jacobianSample = round3(R / 2);

  if (solid === 'cone') {
    coordSystem = 'cylindrical';
    coeffPi = (R * R * H) / 3;
    jacobianSample = round3(R / 2);
  } else if (solid === 'sphere') {
    coordSystem = 'spherical';
    coeffPi = (4 * R * R * R) / 3;
    const rho = R / 2;
    jacobianSample = round3(rho * rho * Math.sin(Math.PI / 3));
  }

  const volume = round3(coeffPi * Math.PI);
  return { solid, coordSystem, R, H, coeffPi: round3(coeffPi), volume, jacobianSample };
}

// 4. Surface Integrals, Flux, Divergence & Stokes Lab
export function computeFluxDivergenceLab(fieldIn, radiusRIn) {
  const allowed = ['radial', 'anisotropic', 'rotational'];
  const field = allowed.includes(fieldIn) ? fieldIn : 'radial';
  const R = Math.round(clampNum(radiusRIn, 1, 3, 2) * 2) / 2;

  const sphereVolCoeffPiRaw = (4 * R * R * R) / 3;
  const sphereVolCoeffPi = round3(sphereVolCoeffPiRaw);
  let divVal = 3;
  let curlZ = 0;

  if (field === 'anisotropic') {
    divVal = 2;
    curlZ = 0;
  } else if (field === 'rotational') {
    divVal = 0;
    curlZ = 2;
  }

  const fluxCoeffPiRaw = divVal * sphereVolCoeffPiRaw;
  const fluxCoeffPi = round3(fluxCoeffPiRaw);
  const fluxVal = round3(fluxCoeffPiRaw * Math.PI);
  const circulationCoeffPiRaw = curlZ * R * R;
  const circulationCoeffPi = round3(circulationCoeffPiRaw);
  const circulationVal = round3(circulationCoeffPiRaw * Math.PI);

  return {
    field,
    R,
    divVal,
    curlZ,
    sphereVolCoeffPi,
    fluxCoeffPi,
    fluxVal,
    circulationCoeffPi,
    circulationVal,
  };
}

// 5. Linear Diophantine Equations & Mobius Inversion Lab
export function computeDiophantineMobiusLab(aIn, bIn, cIn, nIn) {
  const a = Math.round(clampNum(aIn, 2, 24, 15));
  const b = Math.round(clampNum(bIn, 2, 24, 10));
  const c = Math.round(clampNum(cIn, 1, 40, 25));
  const n = Math.round(clampNum(nIn, 1, 30, 12));

  const { g, u, v } = extendedGcd(a, b);
  const solvable = c % g === 0;
  const mult = solvable ? c / g : 0;
  const x0 = solvable ? u * mult : null;
  const y0 = solvable ? v * mult : null;
  const stepX = b / g;
  const stepY = -a / g;

  const sampleSolutions = [];
  if (solvable) {
    for (let t = -2; t <= 2; t++) {
      sampleSolutions.push({ t, x: x0 + t * stepX, y: y0 + t * stepY });
    }
  }

  const divisors = [];
  for (let d = 1; d <= n; d++) {
    if (n % d === 0) {
      divisors.push({ d, mu: mobiusValue(d), phi: eulerPhi(d) });
    }
  }
  const tau = divisors.length;
  const sigma = divisors.reduce((acc, item) => acc + item.d, 0);
  const muSum = divisors.reduce((acc, item) => acc + item.mu, 0);
  const phiSum = divisors.reduce((acc, item) => acc + item.phi, 0);
  const muN = mobiusValue(n);
  const phiN = eulerPhi(n);

  return {
    a,
    b,
    c,
    g,
    solvable,
    x0,
    y0,
    stepX,
    stepY,
    sampleSolutions,
    n,
    divisors,
    tau,
    sigma,
    muN,
    phiN,
    muSum,
    phiSum,
  };
}

// 6. Covariance, Pearson Correlation & Linear Regression Lab
export function computeCorrelationRegressionLab(datasetIn, noiseIn) {
  const allowed = ['strong_pos', 'neg_trend', 'parabola_zero'];
  const dataset = allowed.includes(datasetIn) ? datasetIn : 'strong_pos';
  const noise = Math.round(clampNum(noiseIn, 0, 2.5, 0.5) * 2) / 2;

  const signs = [1, -1, 1, -1, 1, -1, 0];
  let rawPoints;
  if (dataset === 'strong_pos') {
    rawPoints = [
      { x: 1, y: 1.5 },
      { x: 2, y: 2.3 },
      { x: 3, y: 3.1 },
      { x: 4, y: 3.9 },
      { x: 5, y: 4.7 },
      { x: 6, y: 5.5 },
      { x: 7, y: 6.3 },
    ];
  } else if (dataset === 'neg_trend') {
    rawPoints = [
      { x: 1, y: 6.4 },
      { x: 2, y: 5.6 },
      { x: 3, y: 4.8 },
      { x: 4, y: 4.0 },
      { x: 5, y: 3.2 },
      { x: 6, y: 2.4 },
      { x: 7, y: 1.6 },
    ];
  } else {
    // Symmetric parabola around x = 4 => exact r = 0 when noise = 0
    rawPoints = [
      { x: 1, y: 6.5 },
      { x: 2, y: 4.0 },
      { x: 3, y: 2.5 },
      { x: 4, y: 2.0 },
      { x: 5, y: 2.5 },
      { x: 6, y: 4.0 },
      { x: 7, y: 6.5 },
    ];
  }

  const points = rawPoints.map((pt, idx) => ({
    x: pt.x,
    y: round3(pt.y + (dataset === 'parabola_zero' ? 0 : signs[idx] * noise)),
  }));

  const count = points.length;
  const meanX = points.reduce((s, p) => s + p.x, 0) / count;
  const meanY = points.reduce((s, p) => s + p.y, 0) / count;

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }

  const cov = sxy / (count - 1);
  const varX = sxx / (count - 1);
  const varY = syy / (count - 1);
  const r = varX > 1e-9 && varY > 1e-9 ? cov / Math.sqrt(varX * varY) : 0;
  const rSquared = r * r;
  const slope = sxx > 1e-9 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;
  const sse = points.reduce((acc, p) => {
    const err = p.y - (intercept + slope * p.x);
    return acc + err * err;
  }, 0);

  return {
    dataset,
    noise,
    points,
    meanX: round3(meanX),
    meanY: round3(meanY),
    cov: round3(cov),
    r: round3(r),
    rSquared: round3(rSquared),
    slope: round3(slope),
    intercept: round3(intercept),
    sse: round3(sse),
  };
}

export function renderCompleteness15InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';
  const lblPresets = isBg ? 'Примери:' : 'Presets:';

  if (type === 'kronecker-capelli-lab') {
    return `
      <div class="mm-lab" data-interactive="kronecker-capelli-lab" data-lab="kronecker-capelli-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Коефициент k (2x + ky = b₂):' : 'Coefficient k (2x + ky = b₂):')}
            <input type="range" id="lab-kc-k" min="-2" max="8" step="1" value="1" />
            <strong id="lab-kc-k-val">1</strong>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Свободен член b₂:' : 'Constant b₂:')}
            <input type="range" id="lab-kc-b2" min="-2" max="12" step="1" value="6" />
            <strong id="lab-kc-b2-val">6</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-kc-preset="1,6">${escapeHtml(isBg ? 'Единствено (k=1, b₂=6)' : 'Unique (k=1, b₂=6)')}</button>
            <button type="button" class="mm-preset-btn" data-kc-preset="4,6">${escapeHtml(isBg ? 'Безкрайно много (k=4, b₂=6)' : 'Infinite (k=4, b₂=6)')}</button>
            <button type="button" class="mm-preset-btn" data-kc-preset="4,10">${escapeHtml(isBg ? 'Несъвместима (k=4, b₂=10)' : 'Inconsistent (k=4, b₂=10)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-kc-formula"></div>
          <div class="mm-peano-note" id="lab-kc-note"></div>
          <div class="mm-geo-stage" id="lab-kc-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quadric-surfaces-lab') {
    return `
      <div class="mm-lab" data-interactive="quadric-surfaces-lab" data-lab="quadric-surfaces-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Повърхнина:' : 'Surface:')}
            <select id="lab-qs-kind">
              <option value="hyperboloid1">${escapeHtml(isBg ? 'Еднополов хиперболоид' : 'One-sheet hyperboloid')}</option>
              <option value="ellipsoid">${escapeHtml(isBg ? 'Елипсоид' : 'Ellipsoid')}</option>
              <option value="hyperboloid2">${escapeHtml(isBg ? 'Двуполов хиперболоид' : 'Two-sheet hyperboloid')}</option>
              <option value="elliptic_paraboloid">${escapeHtml(isBg ? 'Елиптичен параболоид' : 'Elliptic paraboloid')}</option>
              <option value="hyperbolic_paraboloid">${escapeHtml(isBg ? 'Хиперболичен параболоид (седло)' : 'Hyperbolic paraboloid (saddle)')}</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Сечение z = z₀:' : 'Slice plane z = z₀:')}
            <input type="range" id="lab-qs-z" min="-2" max="2" step="0.25" value="0.75" />
            <strong id="lab-qs-z-val">0.75</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-qs-preset="ellipsoid,1">${escapeHtml(isBg ? 'Елипсоид (z=1)' : 'Ellipsoid (z=1)')}</button>
            <button type="button" class="mm-preset-btn" data-qs-preset="hyperboloid1,0">${escapeHtml(isBg ? 'Гърло (z=0)' : 'Throat (z=0)')}</button>
            <button type="button" class="mm-preset-btn" data-qs-preset="hyperboloid2,0.5">${escapeHtml(isBg ? 'Двуполов (празно)' : 'Two-sheet (empty)')}</button>
            <button type="button" class="mm-preset-btn" data-qs-preset="hyperbolic_paraboloid,0">${escapeHtml(isBg ? 'Седло (две прави)' : 'Saddle (two lines)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-qs-formula"></div>
          <div class="mm-peano-note" id="lab-qs-note"></div>
          <div class="mm-geo-stage" id="lab-qs-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'triple-integral-coords-lab') {
    return `
      <div class="mm-lab" data-interactive="triple-integral-coords-lab" data-lab="triple-integral-coords-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Област Ω:' : 'Solid Ω:')}
            <select id="lab-ti-solid">
              <option value="cylinder">${escapeHtml(isBg ? 'Цилиндър (цилиндрични)' : 'Cylinder (cylindrical)')}</option>
              <option value="cone">${escapeHtml(isBg ? 'Конус (цилиндрични)' : 'Cone (cylindrical)')}</option>
              <option value="sphere">${escapeHtml(isBg ? 'Кълбо (сферични)' : 'Ball (spherical)')}</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Радиус R:' : 'Radius R:')}
            <input type="range" id="lab-ti-r" min="1" max="4" step="0.5" value="2" />
            <strong id="lab-ti-r-val">2.0</strong>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Височина H:' : 'Height H:')}
            <input type="range" id="lab-ti-h" min="1" max="5" step="0.5" value="3" />
            <strong id="lab-ti-h-val">3.0</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ti-preset="cylinder,2,3">${escapeHtml(isBg ? 'Цилиндър (2, 3)' : 'Cylinder (2, 3)')}</button>
            <button type="button" class="mm-preset-btn" data-ti-preset="cone,3,4">${escapeHtml(isBg ? 'Конус (3, 4)' : 'Cone (3, 4)')}</button>
            <button type="button" class="mm-preset-btn" data-ti-preset="sphere,3,3">${escapeHtml(isBg ? 'Кълбо (R=3)' : 'Ball (R=3)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-ti-formula"></div>
          <div class="mm-peano-note" id="lab-ti-note"></div>
          <div class="mm-geo-stage" id="lab-ti-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'flux-divergence-lab') {
    return `
      <div class="mm-lab" data-interactive="flux-divergence-lab" data-lab="flux-divergence-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Векторно поле F:' : 'Vector field F:')}
            <select id="lab-fd-field">
              <option value="radial">F = (x, y, z)  (div = 3)</option>
              <option value="anisotropic">F = (2x, y, −z)  (div = 2)</option>
              <option value="rotational">F = (−y, x, 0)  (div = 0, curl = 2k)</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Радиус на сферата R:' : 'Sphere radius R:')}
            <input type="range" id="lab-fd-r" min="1" max="3" step="0.5" value="2" />
            <strong id="lab-fd-r-val">2.0</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-fd-preset="radial,2">${escapeHtml(isBg ? 'Радиално (R=2)' : 'Radial (R=2)')}</button>
            <button type="button" class="mm-preset-btn" data-fd-preset="anisotropic,1.5">${escapeHtml(isBg ? 'Източник (div=2)' : 'Source (div=2)')}</button>
            <button type="button" class="mm-preset-btn" data-fd-preset="rotational,2">${escapeHtml(isBg ? 'Вихрово (Стокс)' : 'Swirl (Stokes)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-fd-formula"></div>
          <div class="mm-peano-note" id="lab-fd-note"></div>
          <div class="mm-geo-stage" id="lab-fd-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'diophantine-mobius-lab') {
    return `
      <div class="mm-lab" data-interactive="diophantine-mobius-lab" data-lab="diophantine-mobius-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            a:
            <input type="range" id="lab-dm-a" min="2" max="20" step="1" value="15" />
            <strong id="lab-dm-a-val">15</strong>
          </label>
          <label class="mm-field">
            b:
            <input type="range" id="lab-dm-b" min="2" max="20" step="1" value="10" />
            <strong id="lab-dm-b-val">10</strong>
          </label>
          <label class="mm-field">
            c:
            <input type="range" id="lab-dm-c" min="1" max="35" step="1" value="25" />
            <strong id="lab-dm-c-val">25</strong>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Число n за μ(n):' : 'Integer n for μ(n):')}
            <input type="range" id="lab-dm-n" min="1" max="30" step="1" value="12" />
            <strong id="lab-dm-n-val">12</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-dm-preset="15,10,25,12">${escapeHtml(isBg ? '15x+10y=25 (n=12)' : '15x+10y=25 (n=12)')}</button>
            <button type="button" class="mm-preset-btn" data-dm-preset="14,21,10,18">${escapeHtml(isBg ? 'Няма решение (7∤10)' : 'Unsolvable (7∤10)')}</button>
            <button type="button" class="mm-preset-btn" data-dm-preset="7,5,1,30">${escapeHtml(isBg ? 'Безу (7,5) и n=30' : 'Bézout (7,5) & n=30')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-dm-formula"></div>
          <div class="mm-peano-note" id="lab-dm-note"></div>
          <div class="mm-geo-stage" id="lab-dm-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'correlation-regression-lab') {
    return `
      <div class="mm-lab" data-interactive="correlation-regression-lab" data-lab="correlation-regression-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Облак точки:' : 'Scatter dataset:')}
            <select id="lab-cr-ds">
              <option value="strong_pos">${escapeHtml(isBg ? 'Положителен линеен тренд' : 'Positive linear trend')}</option>
              <option value="neg_trend">${escapeHtml(isBg ? 'Отрицателен линеен тренд' : 'Negative linear trend')}</option>
              <option value="parabola_zero">${escapeHtml(isBg ? 'Симетрична парабола (r = 0)' : 'Symmetric parabola (r = 0)')}</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Разсейване (шум):' : 'Scatter noise:')}
            <input type="range" id="lab-cr-noise" min="0" max="2.5" step="0.5" value="0.5" />
            <strong id="lab-cr-noise-val">0.5</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cr-preset="strong_pos,0.5">${escapeHtml(isBg ? 'Силна (r > 0.9)' : 'Strong (r > 0.9)')}</button>
            <button type="button" class="mm-preset-btn" data-cr-preset="neg_trend,1">${escapeHtml(isBg ? 'Отрицателна (r < 0)' : 'Negative (r < 0)')}</button>
            <button type="button" class="mm-preset-btn" data-cr-preset="parabola_zero,0">${escapeHtml(isBg ? 'Парабола (r = 0!)' : 'Parabola (r = 0!)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-cr-formula"></div>
          <div class="mm-peano-note" id="lab-cr-note"></div>
          <div class="mm-geo-stage" id="lab-cr-svg"></div>
        </div>
      </div>
    `;
  }

  return '';
}

export function bindCompleteness15InteractiveLab(type, lang, renderMath, renderLabNote) {
  const isBg = lang !== 'en';

  // 1. Cramer & Kronecker-Capelli Lab
  if (type === 'kronecker-capelli-lab') {
    const kEl = document.getElementById('lab-kc-k');
    const b2El = document.getElementById('lab-kc-b2');
    const kVal = document.getElementById('lab-kc-k-val');
    const b2Val = document.getElementById('lab-kc-b2-val');
    const formulaEl = document.getElementById('lab-kc-formula');
    const noteEl = document.getElementById('lab-kc-note');
    const svgEl = document.getElementById('lab-kc-svg');

    const update = () => {
      const res = computeKroneckerCapelliLab(kEl?.value, b2El?.value);
      if (kVal) kVal.textContent = String(res.k);
      if (b2Val) b2Val.textContent = String(res.b2);

      if (formulaEl) {
        const solPart =
          res.status === 'unique'
            ? String.raw`x = \frac{${res.detX}}{${res.det}} = ${res.x.toFixed(2)},\quad y = \frac{${res.detY}}{${res.det}} = ${res.y.toFixed(2)}`
            : res.status === 'infinite'
              ? String.raw`\Delta = 0,\quad \operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b}) = 1 < 2`
              : String.raw`\Delta = 0,\quad \operatorname{rank}(A) = 1 < 2 = \operatorname{rank}(A \mid \vec{b})`;
        formulaEl.innerHTML = renderMath(
          String.raw`$$\Delta = ${res.det},\quad \Delta_x = ${res.detX},\quad \Delta_y = ${res.detY} \implies ${solPart}$$`
        );
      }

      if (noteEl) {
        const msg =
          res.status === 'unique'
            ? isBg
              ? `Определена система: $\\operatorname{rank}(A) = \\operatorname{rank}(A \\mid \\vec{b}) = 2 = n$. Двете прави се пресичат в една точка $(${res.x.toFixed(2)},\\ ${res.y.toFixed(2)})$.`
              : `Uniquely determined: $\\operatorname{rank}(A) = \\operatorname{rank}(A \\mid \\vec{b}) = 2 = n$. The two lines meet at one point $(${res.x.toFixed(2)},\\ ${res.y.toFixed(2)})$.`
            : res.status === 'infinite'
              ? isBg
                ? 'Неопределена система: второто уравнение е $2$ пъти първото ($2x + 4y = 6$). Правите съвпадат и има $n - r = 1$ свободен параметър.'
                : 'Underdetermined system: row 2 is twice row 1 ($2x + 4y = 6$). The lines coincide with $n - r = 1$ free parameter.'
              : isBg
                ? `Несъвместима система: $\\operatorname{rank}(A) = 1 < 2 = \\operatorname{rank}(A \\mid \\vec{b})$. Правите са строго успоредни и нямат обща точка ($0 = ${res.b2 - 6} \\neq 0$).`
                : `Inconsistent system: $\\operatorname{rank}(A) = 1 < 2 = \\operatorname{rank}(A \\mid \\vec{b})$. The lines are strictly parallel with no intersection ($0 = ${res.b2 - 6} \\neq 0$).`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgEl) {
        // Coordinate plane x in [-4, 6], y in [-3, 4] inside [18..244] x [20..186]
        const sx = (x) => 112 + x * 21;
        const sy = (y) => 118 - y * 21;
        // Line 1: x + 2y = 3 => y = (3 - x)/2
        const l1x1 = -4;
        const l1y1 = (3 - l1x1) / 2;
        const l1x2 = 6;
        const l1y2 = (3 - l1x2) / 2;

        // Line 2: 2x + k*y = b2
        let l2Svg = '';
        if (res.k === 0) {
          const xConst = res.b2 / 2;
          const px = Math.max(22, Math.min(238, sx(xConst)));
          l2Svg = `<line x1="${px.toFixed(1)}" y1="24" x2="${px.toFixed(1)}" y2="184" stroke="#e06d38" stroke-width="2.5" />`;
        } else {
          const pts = [];
          for (const xv of [-4, 6]) {
            const yv = (res.b2 - 2 * xv) / res.k;
            pts.push([xv, yv]);
          }
          // Clip line segment smoothly to box [-4,6]x[-3.2,4.4]
          const yAt = (xv) => (res.b2 - 2 * xv) / res.k;
          const xAt = (yv) => (res.b2 - res.k * yv) / 2;
          const cands = [];
          for (const xv of [-4, 6]) {
            const yv = yAt(xv);
            if (yv >= -3.1 && yv <= 4.3) cands.push([xv, yv]);
          }
          for (const yv of [-3.1, 4.3]) {
            const xv = xAt(yv);
            if (xv > -4 && xv < 6) cands.push([xv, yv]);
          }
          if (cands.length >= 2) {
            const [p1, p2] = cands;
            const dash = res.status === 'infinite' ? ' stroke-dasharray="6 4"' : '';
            l2Svg = `<line x1="${sx(p1[0]).toFixed(1)}" y1="${sy(p1[1]).toFixed(1)}" x2="${sx(p2[0]).toFixed(1)}" y2="${sy(p2[1]).toFixed(1)}" stroke="#e06d38" stroke-width="2.6"${dash} />`;
          }
        }

        const interSvg =
          res.status === 'unique' && res.x >= -4 && res.x <= 6 && res.y >= -3.1 && res.y <= 4.3
            ? `<circle cx="${sx(res.x).toFixed(1)}" cy="${sy(res.y).toFixed(1)}" r="5.5" fill="#0d766e" stroke="#ffffff" stroke-width="1.8" />`
            : '';

        const badgeColor = res.status === 'unique' ? '#0d766e' : res.status === 'infinite' ? '#2563eb' : '#dc2626';
        const statusText =
          res.status === 'unique'
            ? isBg
              ? 'Единствено решение'
              : 'Unique solution'
            : res.status === 'infinite'
              ? isBg
                ? '∞ решения (1 парам.)'
                : '∞ solutions (1 param)'
              : isBg
                ? 'Няма решение'
                : 'No solution';

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <rect x="14" y="16" width="234" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="24" y1="118" x2="238" y2="118" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="112" y1="24" x2="112" y2="182" stroke="#cfd3df" stroke-width="1.2" />
            <text x="234" y="113" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">x</text>
            <text x="118" y="34" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">y</text>
            <line x1="${sx(l1x1).toFixed(1)}" y1="${sy(l1y1).toFixed(1)}" x2="${sx(l1x2).toFixed(1)}" y2="${sy(l1y2).toFixed(1)}" stroke="#1c1e2a" stroke-width="2.4" />
            ${l2Svg}
            ${interSvg}
            <text x="24" y="34" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">ℓ₁: x+2y=3</text>
            <text x="24" y="48" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">ℓ₂: 2x+${res.k}y=${res.b2}</text>

            <rect x="260" y="16" width="146" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="333" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Кронекер-Капели' : 'Rouché-Capelli'}</text>
            <rect x="272" y="48" width="122" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
            <text x="333" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">rank(A) = ${res.rankA}</text>
            <rect x="272" y="88" width="122" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
            <text x="333" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${badgeColor}">rank(A|b) = ${res.rankAug}</text>
            <rect x="272" y="132" width="122" height="44" rx="8" fill="${badgeColor}" />
            <text x="333" y="151" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">${statusText}</text>
            <text x="333" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#ffffff">Δ = ${res.det}</text>
          </svg>
        `);
      }
    };

    [kEl, b2El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-kc-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, b2] = (btn.getAttribute('data-kc-preset') || '1,6').split(',');
        if (kEl) kEl.value = k;
        if (b2El) b2El.value = b2;
        update();
      });
    });
    update();
    return;
  }

  // 2. Quadric Surfaces Lab
  if (type === 'quadric-surfaces-lab') {
    const kindEl = document.getElementById('lab-qs-kind');
    const zEl = document.getElementById('lab-qs-z');
    const zVal = document.getElementById('lab-qs-z-val');
    const formulaEl = document.getElementById('lab-qs-formula');
    const noteEl = document.getElementById('lab-qs-note');
    const svgEl = document.getElementById('lab-qs-svg');

    const eqMap = {
      ellipsoid: String.raw`\frac{x^2}{4} + \frac{y^2}{2.25} + \frac{z^2}{4} = 1`,
      hyperboloid1: String.raw`\frac{x^2}{1.44} + \frac{y^2}{1.44} - \frac{z^2}{2.25} = 1`,
      hyperboloid2: String.raw`-\frac{x^2}{1.44} - \frac{y^2}{1.44} + z^2 = 1`,
      elliptic_paraboloid: String.raw`z = \frac{x^2}{2} + \frac{y^2}{2}`,
      hyperbolic_paraboloid: String.raw`z = \frac{x^2}{2} - \frac{y^2}{2}`,
    };

    const update = () => {
      const res = computeQuadricSurfacesLab(kindEl?.value, zEl?.value);
      if (zVal) zVal.textContent = res.sliceZ.toFixed(2);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$${eqMap[res.kind]},\qquad z = ${res.sliceZ.toFixed(2)}$$`
        );
      }

      if (noteEl) {
        const secDesc =
          res.sectionType === 'ellipse'
            ? isBg
              ? `Хоризонталното сечение $z = ${res.sliceZ.toFixed(2)}$ е **елипса** с полуоси $r_x = ${res.rx.toFixed(2)}$ и $r_y = ${res.ry.toFixed(2)}$.`
              : `Horizontal slice $z = ${res.sliceZ.toFixed(2)}$ is an **ellipse** with semi-axes $r_x = ${res.rx.toFixed(2)}$ and $r_y = ${res.ry.toFixed(2)}$.`
            : res.sectionType === 'point'
              ? isBg
                ? `Равнината $z = ${res.sliceZ.toFixed(2)}$ се допира в **една точка** (връх на повърхнината).`
                : `Plane $z = ${res.sliceZ.toFixed(2)}$ touches at a **single vertex point**.`
              : res.sectionType === 'empty'
                ? isBg
                  ? `Сечението $z = ${res.sliceZ.toFixed(2)}$ е **празно множество** (равната не пресича повърхнината).`
                  : `Slice $z = ${res.sliceZ.toFixed(2)}$ is **empty** (plane misses the surface).`
                : res.sectionType === 'lines'
                  ? isBg
                    ? 'При $z = 0$ седлото се пресича в **две прави** $y = x$ и $y = -x$ (праволинейни образуващи!).'
                    : 'At $z = 0$, the saddle meets the plane in **two straight lines** $y = x$ and $y = -x$ (ruling lines!).'
                  : isBg
                    ? `Сечението $z = ${res.sliceZ.toFixed(2)}$ е **хипербола** с върхове по оста $${res.sectionType === 'hyperbola_x' ? 'Ox' : 'Oy'}$.`
                    : `Slice $z = ${res.sliceZ.toFixed(2)}$ is a **hyperbola** opening along the $${res.sectionType === 'hyperbola_x' ? 'x' : 'y'}$-axis.`;
        const ruledTag = res.ruled
          ? isBg
            ? ' Праволинейна повърхнина.'
            : ' Doubly ruled surface.'
          : '';
        noteEl.innerHTML = renderLabNote(secDesc + ruledTag);
      }

      if (svgEl) {
        // Left panel: profile x-z in [16..202] x [16..189], safely below title at y=31
        const pz = (z) => 114 - z * 28;
        const cutY = pz(res.sliceZ);
        let profileSvg = '';
        if (res.kind === 'ellipsoid') {
          profileSvg = `<ellipse cx="109" cy="114" rx="58" ry="56" fill="#eaf7f5" stroke="#0d766e" stroke-width="2.2" />`;
        } else if (res.kind === 'hyperboloid1') {
          profileSvg = `
            <path d="M 64 54 Q 84 114 64 174" fill="none" stroke="#0d766e" stroke-width="2.4" />
            <path d="M 154 54 Q 134 114 154 174" fill="none" stroke="#0d766e" stroke-width="2.4" />
            <ellipse cx="109" cy="54" rx="45" ry="7" fill="none" stroke="#0d766e" stroke-width="1.4" />
            <ellipse cx="109" cy="174" rx="45" ry="7" fill="none" stroke="#0d766e" stroke-width="1.4" />
            <line x1="70" y1="56" x2="148" y2="172" stroke="#9da2b3" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="148" y1="56" x2="70" y2="172" stroke="#9da2b3" stroke-width="1.2" stroke-dasharray="3 3" />
          `;
        } else if (res.kind === 'hyperboloid2') {
          profileSvg = `
            <path d="M 66 54 Q 109 98 152 54" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="2.4" />
            <path d="M 66 174 Q 109 130 152 174" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="2.4" />
            <ellipse cx="109" cy="54" rx="43" ry="6" fill="none" stroke="#0d766e" stroke-width="1.3" />
            <ellipse cx="109" cy="174" rx="43" ry="6" fill="none" stroke="#0d766e" stroke-width="1.3" />
          `;
        } else if (res.kind === 'elliptic_paraboloid') {
          profileSvg = `
            <path d="M 56 54 Q 109 172 162 54" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="2.4" />
            <ellipse cx="109" cy="54" rx="53" ry="7" fill="none" stroke="#0d766e" stroke-width="1.3" />
          `;
        } else {
          profileSvg = `
            <path d="M 52 64 Q 109 160 166 64" fill="none" stroke="#0d766e" stroke-width="2.4" />
            <path d="M 68 168 Q 109 58 150 168" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3" />
          `;
        }

        // Right panel: horizontal xy slice in [216..404] x [16..189] (center 310, 112)
        let sliceSvg = '';
        const cx = 310;
        const cy = 112;
        const scale = 28;
        if (res.sectionType === 'ellipse') {
          const rxPx = Math.min(76, Math.max(4, res.rx * scale));
          const ryPx = Math.min(58, Math.max(4, res.ry * scale));
          sliceSvg = `<ellipse cx="${cx}" cy="${cy}" rx="${rxPx.toFixed(1)}" ry="${ryPx.toFixed(1)}" fill="rgba(224,109,56,0.14)" stroke="#e06d38" stroke-width="2.5" />`;
        } else if (res.sectionType === 'point') {
          sliceSvg = `<circle cx="${cx}" cy="${cy}" r="5" fill="#e06d38" />`;
        } else if (res.sectionType === 'empty') {
          sliceSvg = `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#dc2626">∅</text>`;
        } else if (res.sectionType === 'lines') {
          sliceSvg = `
            <line x1="${cx - 56}" y1="${cy - 56}" x2="${cx + 56}" y2="${cy + 56}" stroke="#e06d38" stroke-width="2.5" />
            <line x1="${cx - 56}" y1="${cy + 56}" x2="${cx + 56}" y2="${cy - 56}" stroke="#e06d38" stroke-width="2.5" />
          `;
        } else if (res.sectionType === 'hyperbola_x') {
          const a = Math.min(40, Math.max(12, res.rx * 22));
          sliceSvg = `
            <path d="M ${(cx + a + 28).toFixed(1)} ${cy - 48} Q ${(cx + a - 6).toFixed(1)} ${cy} ${(cx + a + 28).toFixed(1)} ${cy + 48}" fill="none" stroke="#e06d38" stroke-width="2.5" />
            <path d="M ${(cx - a - 28).toFixed(1)} ${cy - 48} Q ${(cx - a + 6).toFixed(1)} ${cy} ${(cx - a - 28).toFixed(1)} ${cy + 48}" fill="none" stroke="#e06d38" stroke-width="2.5" />
          `;
        } else {
          const a = Math.min(34, Math.max(12, res.ry * 20));
          sliceSvg = `
            <path d="M ${cx - 54} ${(cy - a - 20).toFixed(1)} Q ${cx} ${(cy - a + 6).toFixed(1)} ${cx + 54} ${(cy - a - 20).toFixed(1)}" fill="none" stroke="#e06d38" stroke-width="2.5" />
            <path d="M ${cx - 54} ${(cy + a + 20).toFixed(1)} Q ${cx} ${(cy + a - 6).toFixed(1)} ${cx + 54} ${(cy + a + 20).toFixed(1)}" fill="none" stroke="#e06d38" stroke-width="2.5" />
          `;
        }

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <rect x="14" y="16" width="190" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="109" y="31" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Профил (x, z)' : 'Profile (x, z)'}</text>
            <line x1="109" y1="44" x2="109" y2="182" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="28" y1="114" x2="190" y2="114" stroke="#cfd3df" stroke-width="1.2" />
            ${profileSvg}
            <line x1="24" y1="${cutY.toFixed(1)}" x2="194" y2="${cutY.toFixed(1)}" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
            <text x="28" y="${Math.max(46, cutY - 5).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">z=${res.sliceZ.toFixed(2)}</text>

            <rect x="216" y="16" width="190" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="311" y="31" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${isBg ? 'Сечение в (x, y)' : 'Horizontal slice (x, y)'}</text>
            <line x1="230" y1="108" x2="392" y2="108" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="310" y1="40" x2="310" y2="178" stroke="#cfd3df" stroke-width="1.2" />
            ${sliceSvg}
          </svg>
        `);
      }
    };

    kindEl?.addEventListener('change', update);
    zEl?.addEventListener('input', update);
    document.querySelectorAll('[data-qs-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [kind, z] = (btn.getAttribute('data-qs-preset') || 'hyperboloid1,0').split(',');
        if (kindEl) kindEl.value = kind;
        if (zEl) zEl.value = z;
        update();
      });
    });
    update();
    return;
  }

  // 3. Triple Integrals Lab
  if (type === 'triple-integral-coords-lab') {
    const solidEl = document.getElementById('lab-ti-solid');
    const rEl = document.getElementById('lab-ti-r');
    const hEl = document.getElementById('lab-ti-h');
    const rVal = document.getElementById('lab-ti-r-val');
    const hVal = document.getElementById('lab-ti-h-val');
    const formulaEl = document.getElementById('lab-ti-formula');
    const noteEl = document.getElementById('lab-ti-note');
    const svgEl = document.getElementById('lab-ti-svg');

    const update = () => {
      const res = computeTripleIntegralCoordsLab(solidEl?.value, rEl?.value, hEl?.value);
      if (rVal) rVal.textContent = res.R.toFixed(1);
      if (hVal) hVal.textContent = res.H.toFixed(1);

      if (formulaEl) {
        const latex =
          res.solid === 'cylinder'
            ? String.raw`$$V = \int_0^{2\pi}\!\!\int_0^{${res.R}}\!\!\int_0^{${res.H}} r\,dz\,dr\,d\theta = ${res.coeffPi}\pi \approx ${res.volume}$$`
            : res.solid === 'cone'
              ? String.raw`$$V = \int_0^{2\pi}\!\!\int_0^{${res.R}}\!\!\int_{\frac{H}{R}r}^{${res.H}} r\,dz\,dr\,d\theta = \frac{1}{3}\pi R^2 H = ${res.coeffPi}\pi \approx ${res.volume}$$`
              : String.raw`$$V = \int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^{${res.R}} \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta = \frac{4}{3}\pi R^3 = ${res.coeffPi}\pi \approx ${res.volume}$$`;
        formulaEl.innerHTML = renderMath(latex);
      }

      if (noteEl) {
        const msg =
          res.coordSystem === 'cylindrical'
            ? isBg
              ? `Цилиндричен якобиан $dV = r\\,dr\\,d\\theta\\,dz$: в средната точка $r = ${(res.R / 2).toFixed(2)}$ мащабният коефициент е $J = ${res.jacobianSample}$.`
              : `Cylindrical Jacobian $dV = r\\,dr\\,d\\theta\\,dz$: at mid-radius $r = ${(res.R / 2).toFixed(2)}$, the volume factor is $J = ${res.jacobianSample}$.`
            : isBg
              ? `Сферичен якобиан $dV = \\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$: при $\\rho = R/2$ и $\\varphi = 60^\\circ$ имаме $J = ${res.jacobianSample}$.`
              : `Spherical Jacobian $dV = \\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$: at $\\rho = R/2$ and $\\varphi = 60^\\circ$, $J = ${res.jacobianSample}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgEl) {
        const rx = 22 + res.R * 11;
        const hh = 26 + res.H * 15;
        let solidSvg = '';
        if (res.solid === 'cylinder') {
          const topY = Math.max(46, 152 - hh);
          solidSvg = `
            <rect x="${(110 - rx).toFixed(1)}" y="${topY.toFixed(1)}" width="${(2 * rx).toFixed(1)}" height="${(152 - topY).toFixed(1)}" fill="rgba(13,118,110,0.12)" stroke="none" />
            <line x1="${(110 - rx).toFixed(1)}" y1="${topY.toFixed(1)}" x2="${(110 - rx).toFixed(1)}" y2="152" stroke="#0d766e" stroke-width="2.2" />
            <line x1="${(110 + rx).toFixed(1)}" y1="${topY.toFixed(1)}" x2="${(110 + rx).toFixed(1)}" y2="152" stroke="#0d766e" stroke-width="2.2" />
            <ellipse cx="110" cy="${topY.toFixed(1)}" rx="${rx.toFixed(1)}" ry="12" fill="#eaf7f5" stroke="#0d766e" stroke-width="2.2" />
            <ellipse cx="110" cy="152" rx="${rx.toFixed(1)}" ry="12" fill="none" stroke="#0d766e" stroke-width="2" />
            <rect x="${(110 + rx * 0.35).toFixed(1)}" y="${((topY + 152) / 2 - 12).toFixed(1)}" width="16" height="18" rx="2" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
          `;
        } else if (res.solid === 'cone') {
          const topY = Math.max(46, 158 - hh);
          solidSvg = `
            <polygon points="110,158 ${(110 - rx).toFixed(1)},${topY.toFixed(1)} ${(110 + rx).toFixed(1)},${topY.toFixed(1)}" fill="rgba(13,118,110,0.14)" stroke="#0d766e" stroke-width="2.2" />
            <ellipse cx="110" cy="${topY.toFixed(1)}" rx="${rx.toFixed(1)}" ry="12" fill="#eaf7f5" stroke="#0d766e" stroke-width="2.2" />
            <rect x="${(110 + rx * 0.25).toFixed(1)}" y="${((topY + 158) / 2 - 14).toFixed(1)}" width="14" height="14" rx="2" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
          `;
        } else {
          const radPx = 22 + res.R * 11;
          solidSvg = `
            <circle cx="110" cy="108" r="${radPx.toFixed(1)}" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="2.2" />
            <ellipse cx="110" cy="108" rx="${radPx.toFixed(1)}" ry="${(radPx * 0.32).toFixed(1)}" fill="none" stroke="#0d766e" stroke-width="1.4" stroke-dasharray="4 3" />
            <line x1="110" y1="108" x2="${(110 + radPx * 0.72).toFixed(1)}" y2="${(108 - radPx * 0.55).toFixed(1)}" stroke="#e06d38" stroke-width="2.2" />
            <circle cx="${(110 + radPx * 0.72).toFixed(1)}" cy="${(108 - radPx * 0.55).toFixed(1)}" r="4.5" fill="#e06d38" />
          `;
        }

        const jacText = res.coordSystem === 'cylindrical' ? 'dV = r · dr dθ dz' : 'dV = ρ²sinφ · dρ dφ dθ';
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <rect x="14" y="16" width="194" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="110" y1="26" x2="110" y2="180" stroke="#cfd3df" stroke-width="1.2" />
            <text x="116" y="34" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">z</text>
            ${solidSvg}

            <rect x="220" y="16" width="186" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="313" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Якобиан и обем' : 'Jacobian & Volume'}</text>
            <rect x="232" y="48" width="162" height="34" rx="7" fill="#fef3ec" stroke="#f3c4ab" />
            <text x="313" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${jacText}</text>
            <rect x="232" y="90" width="162" height="34" rx="7" fill="#ffffff" stroke="#e3e6ed" />
            <text x="313" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">V = ${res.coeffPi}π</text>
            <rect x="232" y="132" width="162" height="44" rx="8" fill="#1c1e2a" />
            <text x="313" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">V ≈ ${res.volume}</text>
            <text x="313" y="169" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#86e3d3">R=${res.R}, H=${res.H}</text>
          </svg>
        `);
      }
    };

    solidEl?.addEventListener('change', update);
    [rEl, hEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-ti-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [s, r, h] = (btn.getAttribute('data-ti-preset') || 'cylinder,2,3').split(',');
        if (solidEl) solidEl.value = s;
        if (rEl) rEl.value = r;
        if (hEl) hEl.value = h;
        update();
      });
    });
    update();
    return;
  }

  // 4. Surface Integrals, Flux, Divergence & Stokes Lab
  if (type === 'flux-divergence-lab') {
    const fieldEl = document.getElementById('lab-fd-field');
    const rEl = document.getElementById('lab-fd-r');
    const rVal = document.getElementById('lab-fd-r-val');
    const formulaEl = document.getElementById('lab-fd-formula');
    const noteEl = document.getElementById('lab-fd-note');
    const svgEl = document.getElementById('lab-fd-svg');

    const update = () => {
      const res = computeFluxDivergenceLab(fieldEl?.value, rEl?.value);
      if (rVal) rVal.textContent = res.R.toFixed(1);

      if (formulaEl) {
        const latex =
          res.field === 'rotational'
            ? String.raw`$$\Phi = \iiint_B 0\,dV = 0,\qquad \oint_{\partial D} \vec{F}\cdot d\vec{r} = \iint_D (\operatorname{rot}\vec{F})_z\,dS = ${res.circulationCoeffPi}\pi \approx ${res.circulationVal}$$`
            : String.raw`$$\Phi = \iint_{\partial B} \vec{F}\cdot d\vec{S} = \iiint_B ${res.divVal}\,dV = ${res.fluxCoeffPi}\pi \approx ${res.fluxVal}$$`;
        formulaEl.innerHTML = renderMath(latex);
      }

      if (noteEl) {
        const msg =
          res.field === 'rotational'
            ? isBg
              ? `Бездивергентно поле ($\\operatorname{div}\\vec{F} = 0$): нетният поток през затворената сфера е $0$, но по теоремата на Стокс циркулацията по екватора е $2\\pi R^2 = ${res.circulationCoeffPi}\\pi$.`
              : `Divergence-free swirl ($\\operatorname{div}\\vec{F} = 0$): net flux through the closed sphere is $0$, while Stokes’ theorem gives equatorial circulation $2\\pi R^2 = ${res.circulationCoeffPi}\\pi$.`
            : isBg
              ? `По Гаус-Остроградски потокът през сферата с радиус $R = ${res.R}$ е точно $\\operatorname{div}\\vec{F} \\cdot \\operatorname{Vol}(B_R) = ${res.divVal} \\cdot ${res.sphereVolCoeffPi}\\pi = ${res.fluxCoeffPi}\\pi$.`
              : `By the Divergence Theorem, total flux across the sphere of radius $R = ${res.R}$ equals $\\operatorname{div}\\vec{F} \\cdot \\operatorname{Vol}(B_R) = ${res.divVal} \\cdot ${res.sphereVolCoeffPi}\\pi = ${res.fluxCoeffPi}\\pi$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgEl) {
        const radPx = 28 + res.R * 15;
        const cx = 112;
        const cy = 106;
        const arrows = [];
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4;
          const x1 = cx + radPx * Math.cos(ang);
          const y1 = cy + radPx * Math.sin(ang);
          let dx;
          let dy;
          if (res.field === 'radial') {
            dx = 18 * Math.cos(ang);
            dy = 18 * Math.sin(ang);
          } else if (res.field === 'anisotropic') {
            dx = 22 * Math.cos(ang);
            dy = 10 * Math.sin(ang);
          } else {
            dx = -18 * Math.sin(ang);
            dy = 18 * Math.cos(ang);
          }
          const x2 = x1 + dx;
          const y2 = y1 + dy;
          arrows.push(
            `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#e06d38" stroke-width="2.2" />` +
              `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.8" fill="#e06d38" />`
          );
        }

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <rect x="14" y="16" width="196" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <circle cx="${cx}" cy="${cy}" r="${radPx.toFixed(1)}" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="2.2" />
            <ellipse cx="${cx}" cy="${cy}" rx="${radPx.toFixed(1)}" ry="${(radPx * 0.28).toFixed(1)}" fill="none" stroke="#0d766e" stroke-width="1.3" stroke-dasharray="4 3" />
            ${arrows.join('')}
            <text x="${cx}" y="32" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">S: x²+y²+z²=${(res.R * res.R).toFixed(2)}</text>

            <rect x="222" y="16" width="184" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="314" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Поток и циркулация' : 'Flux & Circulation'}</text>
            <rect x="234" y="48" width="160" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
            <text x="314" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">div F = ${res.divVal},  curl_z = ${res.curlZ}</text>
            <rect x="234" y="88" width="160" height="34" rx="7" fill="#fef3ec" stroke="#f3c4ab" />
            <text x="314" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Φ = ${res.fluxCoeffPi}π</text>
            <rect x="234" y="130" width="160" height="46" rx="8" fill="#1c1e2a" />
            <text x="314" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">∮ F·dr = ${res.circulationCoeffPi}π</text>
            <text x="314" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#86e3d3">Vol(B) = ${res.sphereVolCoeffPi}π</text>
          </svg>
        `);
      }
    };

    fieldEl?.addEventListener('change', update);
    rEl?.addEventListener('input', update);
    document.querySelectorAll('[data-fd-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [f, r] = (btn.getAttribute('data-fd-preset') || 'radial,2').split(',');
        if (fieldEl) fieldEl.value = f;
        if (rEl) rEl.value = r;
        update();
      });
    });
    update();
    return;
  }

  // 5. Linear Diophantine & Mobius Inversion Lab
  if (type === 'diophantine-mobius-lab') {
    const aEl = document.getElementById('lab-dm-a');
    const bEl = document.getElementById('lab-dm-b');
    const cEl = document.getElementById('lab-dm-c');
    const nEl = document.getElementById('lab-dm-n');
    const aVal = document.getElementById('lab-dm-a-val');
    const bVal = document.getElementById('lab-dm-b-val');
    const cVal = document.getElementById('lab-dm-c-val');
    const nVal = document.getElementById('lab-dm-n-val');
    const formulaEl = document.getElementById('lab-dm-formula');
    const noteEl = document.getElementById('lab-dm-note');
    const svgEl = document.getElementById('lab-dm-svg');

    const update = () => {
      const res = computeDiophantineMobiusLab(aEl?.value, bEl?.value, cEl?.value, nEl?.value);
      if (aVal) aVal.textContent = String(res.a);
      if (bVal) bVal.textContent = String(res.b);
      if (cVal) cVal.textContent = String(res.c);
      if (nVal) nVal.textContent = String(res.n);

      if (formulaEl) {
        const dioLatex = res.solvable
          ? String.raw`x = ${res.x0} + ${res.stepX}t,\quad y = ${res.y0} ${res.stepY < 0 ? '-' : '+'} ${Math.abs(res.stepY)}t`
          : String.raw`\gcd(${res.a}, ${res.b}) = ${res.g} \nmid ${res.c} \implies \text{${isBg ? 'няма цели решения' : 'no integer solutions'}}`;
        formulaEl.innerHTML = renderMath(
          String.raw`$$${res.a}x + ${res.b}y = ${res.c} \implies ${dioLatex}$$`
        );
      }

      if (noteEl) {
        const msg = isBg
          ? `За $n = ${res.n}$: $\\tau(${res.n}) = ${res.tau}$, $\\sigma(${res.n}) = ${res.sigma}$, $\\varphi(${res.n}) = ${res.phiN}$, $\\mu(${res.n}) = ${res.muN}$, като $\\sum_{d\\mid ${res.n}} \\mu(d) = ${res.muSum}$ и $\\sum_{d\\mid ${res.n}} \\varphi(d) = ${res.phiSum}$.`
          : `For $n = ${res.n}$: $\\tau(${res.n}) = ${res.tau}$, $\\sigma(${res.n}) = ${res.sigma}$, $\\varphi(${res.n}) = ${res.phiN}$, $\\mu(${res.n}) = ${res.muN}$, verifying $\\sum_{d\\mid ${res.n}} \\mu(d) = ${res.muSum}$ and $\\sum_{d\\mid ${res.n}} \\varphi(d) = ${res.phiSum}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgEl) {
        // Left panel: Diophantine solutions card; Right panel: Divisors + Mobius chips
        const solRows = res.solvable
          ? res.sampleSolutions
              .slice(1, 4)
              .map(
                (s, i) =>
                  `<rect x="24" y="${78 + i * 32}" width="174" height="26" rx="6" fill="${s.t === 0 ? '#fef3ec' : '#ffffff'}" stroke="${s.t === 0 ? '#e06d38' : '#e3e6ed'}" />` +
                  `<text x="111" y="${95 + i * 32}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${s.t === 0 ? '#c45624' : '#1c1e2a'}">t=${s.t}: (${s.x}, ${s.y})</text>`
              )
              .join('')
          : `<rect x="24" y="88" width="174" height="62" rx="8" fill="#fef2f2" stroke="#fca5a5" />
             <text x="111" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#dc2626">gcd(${res.a},${res.b}) = ${res.g} ∤ ${res.c}</text>
             <text x="111" y="135" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#991b1b">${isBg ? 'Правата не минава през ℤ²' : 'Line misses ℤ² lattice'}</text>`;

        const divChips = res.divisors
          .slice(0, 8)
          .map((item, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = 232 + col * 84;
            const y = 52 + row * 28;
            const fill = item.mu === 1 ? '#eaf7f5' : item.mu === -1 ? '#fef3ec' : '#f1f5f9';
            const color = item.mu === 1 ? '#0d766e' : item.mu === -1 ? '#c45624' : '#64748b';
            return `<rect x="${x}" y="${y}" width="78" height="22" rx="6" fill="${fill}" stroke="#e3e6ed" />
              <text x="${x + 39}" y="${y + 15}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${color}">d=${item.d}: μ=${item.mu}</text>`;
          })
          .join('');

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <rect x="14" y="16" width="194" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="111" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Целочислени решения' : 'Integer Solutions'}</text>
            <text x="111" y="60" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">gcd(${res.a}, ${res.b}) = ${res.g}</text>
            ${solRows}

            <rect x="220" y="16" width="186" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="313" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">n = ${res.n}: Σ μ(d) = ${res.muSum}</text>
            ${divChips}
            <rect x="232" y="164" width="162" height="20" rx="5" fill="#1c1e2a" />
            <text x="313" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#86e3d3">Σ φ(d) = ${res.phiSum} = n</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, cEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-dm-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, n] = (btn.getAttribute('data-dm-preset') || '15,10,25,12').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
    return;
  }

  // 6. Covariance, Correlation & Linear Regression Lab
  if (type === 'correlation-regression-lab') {
    const dsEl = document.getElementById('lab-cr-ds');
    const noiseEl = document.getElementById('lab-cr-noise');
    const noiseVal = document.getElementById('lab-cr-noise-val');
    const formulaEl = document.getElementById('lab-cr-formula');
    const noteEl = document.getElementById('lab-cr-note');
    const svgEl = document.getElementById('lab-cr-svg');

    const update = () => {
      const res = computeCorrelationRegressionLab(dsEl?.value, noiseEl?.value);
      if (noiseVal) noiseVal.textContent = res.noise.toFixed(1);

      if (formulaEl) {
        const sign = res.slope >= 0 ? '+' : '-';
        formulaEl.innerHTML = renderMath(
          String.raw`$$\hat{y} = ${res.intercept.toFixed(2)} ${sign} ${Math.abs(res.slope).toFixed(2)}x,\qquad r = ${res.r.toFixed(3)},\qquad R^2 = ${res.rSquared.toFixed(3)}$$`
        );
      }

      if (noteEl) {
        const msg =
          res.dataset === 'parabola_zero'
            ? isBg
              ? `Забележи: $r = 0$ и $\\operatorname{Cov}(X,Y) = 0$, въпреки че $Y$ зависи точно квадратично от $X$! Корелацията мери само **линейна** връзка.`
              : `Notice: $r = 0$ and $\\operatorname{Cov}(X,Y) = 0$, even though $Y$ is an exact quadratic function of $X$! Pearson’s $r$ measures only **linear** association.`
            : isBg
              ? `Ковариация $s_{xy} = ${res.cov.toFixed(2)}$, център $(\\bar{x}, \\bar{y}) = (${res.meanX.toFixed(1)},\\ ${res.meanY.toFixed(2)})$. Регресионната права обяснява $${(res.rSquared * 100).toFixed(1)}\\%$ от дисперсията на $Y$.`
              : `Sample covariance $s_{xy} = ${res.cov.toFixed(2)}$, centroid $(\\bar{x}, \\bar{y}) = (${res.meanX.toFixed(1)},\\ ${res.meanY.toFixed(2)})$. The OLS line explains $${(res.rSquared * 100).toFixed(1)}\\%$ of the variance in $Y$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgEl) {
        // Plot area [34..258] x [28..176], x in [0, 8], y in [0, 8]
        const sx = (x) => 36 + (x / 8) * 218;
        const sy = (y) => 176 - (Math.max(0, Math.min(8, y)) / 8) * 144;

        const y0 = res.intercept + res.slope * 0.5;
        const y1 = res.intercept + res.slope * 7.5;
        const residSvg = res.points
          .map((p) => {
            const yhat = res.intercept + res.slope * p.x;
            return `<line x1="${sx(p.x).toFixed(1)}" y1="${sy(p.y).toFixed(1)}" x2="${sx(p.x).toFixed(1)}" y2="${sy(yhat).toFixed(1)}" stroke="#9da2b3" stroke-width="1.4" stroke-dasharray="3 2" />`;
          })
          .join('');
        const dotsSvg = res.points
          .map(
            (p) =>
              `<circle cx="${sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="4.5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.2" />`
          )
          .join('');

        // Correlation gauge bar on right panel: r in [-1, 1] -> x in [284..394]
        const gaugeMid = 339;
        const gaugeTip = gaugeMid + res.r * 52;
        const gaugeX = Math.min(gaugeMid, gaugeTip);
        const gaugeW = Math.abs(gaugeTip - gaugeMid);
        const gaugeColor = res.r >= 0.2 ? '#0d766e' : res.r <= -0.2 ? '#e06d38' : '#64748b';

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <rect x="14" y="16" width="250" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="36" y1="176" x2="254" y2="176" stroke="#9da2b3" stroke-width="1.3" />
            <line x1="36" y1="30" x2="36" y2="176" stroke="#9da2b3" stroke-width="1.3" />
            ${residSvg}
            <line x1="${sx(0.5).toFixed(1)}" y1="${sy(y0).toFixed(1)}" x2="${sx(7.5).toFixed(1)}" y2="${sy(y1).toFixed(1)}" stroke="#e06d38" stroke-width="2.5" />
            ${dotsSvg}
            <circle cx="${sx(res.meanX).toFixed(1)}" cy="${sy(res.meanY).toFixed(1)}" r="5" fill="#0d766e" stroke="#ffffff" stroke-width="1.6" />

            <rect x="274" y="16" width="132" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="340" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Корелация r' : 'Correlation r'}</text>
            <rect x="287" y="52" width="104" height="14" rx="7" fill="#e2e8f0" />
            <rect x="${gaugeX.toFixed(1)}" y="52" width="${Math.max(2, gaugeW).toFixed(1)}" height="14" rx="7" fill="${gaugeColor}" />
            <line x1="${gaugeMid}" y1="48" x2="${gaugeMid}" y2="70" stroke="#1c1e2a" stroke-width="1.4" />
            <text x="287" y="82" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">−1</text>
            <text x="339" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">0</text>
            <text x="391" y="82" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">+1</text>

            <rect x="286" y="94" width="108" height="32" rx="7" fill="#ffffff" stroke="#e3e6ed" />
            <text x="340" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${gaugeColor}">r = ${res.r.toFixed(2)}</text>
            <rect x="286" y="134" width="108" height="42" rx="8" fill="#1c1e2a" />
            <text x="340" y="153" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">R² = ${(res.rSquared * 100).toFixed(0)}%</text>
            <text x="340" y="169" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#86e3d3">SSE = ${res.sse.toFixed(2)}</text>
          </svg>
        `);
      }
    };

    dsEl?.addEventListener('change', update);
    noiseEl?.addEventListener('input', update);
    document.querySelectorAll('[data-cr-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [ds, n] = (btn.getAttribute('data-cr-preset') || 'strong_pos,0.5').split(',');
        if (dsEl) dsEl.value = ds;
        if (noiseEl) noiseEl.value = n;
        update();
      });
    });
    update();
  }
}
