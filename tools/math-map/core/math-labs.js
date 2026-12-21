// Pure math helpers and interactive lab renderers/binders for early-timeline lessons
import { formatSvgPrimes } from './format-math.js';
import {
  renderDiscreteInteractiveMarkup,
  bindDiscreteInteractiveLab,
} from './discrete-labs.js';
import {
  renderDiscrete2InteractiveMarkup,
  bindDiscrete2InteractiveLab,
} from './discrete-labs-2.js';
import {
  renderAbstractAlgebraInteractiveMarkup,
  bindAbstractAlgebraInteractiveLab,
} from './algebra-labs.js';
import {
  renderCompletenessInteractiveMarkup,
  bindCompletenessInteractiveLab,
} from './completeness-labs.js';
import {
  renderCompleteness2InteractiveMarkup,
  bindCompleteness2InteractiveLab,
} from './completeness-labs-2.js';
import {
  renderCompleteness3InteractiveMarkup,
  bindCompleteness3InteractiveLab,
} from './completeness-labs-3.js';
import {
  renderCompleteness4InteractiveMarkup,
  bindCompleteness4InteractiveLab,
} from './completeness-labs-4.js';
import {
  renderCompleteness5InteractiveMarkup,
  bindCompleteness5InteractiveLab,
} from './completeness-labs-5.js';
import {
  renderCompleteness6InteractiveMarkup,
  bindCompleteness6InteractiveLab,
} from './completeness-labs-6.js';
import {
  renderCompleteness7InteractiveMarkup,
  bindCompleteness7InteractiveLab,
} from './completeness-labs-7.js';
import {
  renderCompleteness8InteractiveMarkup,
  bindCompleteness8InteractiveLab,
} from './completeness-labs-8.js';
import {
  renderCompleteness9InteractiveMarkup,
  bindCompleteness9InteractiveLab,
} from './completeness-labs-9.js';
import {
  renderCompleteness10InteractiveMarkup,
  bindCompleteness10InteractiveLab,
} from './completeness-labs-10.js';
import {
  renderCompleteness11InteractiveMarkup,
  bindCompleteness11InteractiveLab,
} from './completeness-labs-11.js';
import {
  renderCompleteness12InteractiveMarkup,
  bindCompleteness12InteractiveLab,
} from './completeness-labs-12.js';
import {
  renderCompleteness13InteractiveMarkup,
  bindCompleteness13InteractiveLab,
} from './completeness-labs-13.js';
import {
  renderCompleteness14InteractiveMarkup,
  bindCompleteness14InteractiveLab,
} from './completeness-labs-14.js';
import {
  renderCompleteness15InteractiveMarkup,
  bindCompleteness15InteractiveLab,
} from './completeness-labs-15.js';
import {
  renderMatrixProductLabMarkup,
  bindMatrixProductLab,
} from './matrix-product-lab.js';

export {
  computeTruthTable,
  computeSetOperations,
  computeInductionStep,
  computeGraphDegrees,
  computeKruskalMst,
  computePlanarEuler,
} from './discrete-labs.js';

export {
  computeCrtSystem,
  computeFermatPowers,
  computeBinarySearchTrace,
  computeGraphColoring,
  computeBipartiteMatching,
  computeDijkstraSteps,
} from './discrete-labs-2.js';

export {
  computeDihedralComposition,
  computeCosetPartition,
  computeGroupHomomorphism,
  computeModularRingTable,
  computeFiniteFieldOps,
  computeGaloisChain,
} from './algebra-labs.js';

export {
  computeTrigEquationSolutions,
  computeWaveParameters,
  computeConicSection,
  computePointPlaneDistance3D,
  computeProofEquivalence,
  computeCantorDiagonal,
} from './completeness-labs.js';

export {
  computeRsaDemo,
  computeDpCoinChange,
  computeQuotientGroup,
  computePermutationCycles,
  computePolynomialModReduce,
  computeContinuedFraction,
} from './completeness-labs-2.js';

export {
  computeIsometryTransform,
  computeSvd2x2,
  computeCatalanGrid,
  computeMarkovChain,
  computeGreenTheorem,
  computeEulerHamiltonCheck,
} from './completeness-labs-3.js';

export {
  computePolarCurve,
  computeLeastSquaresLine,
  computePoissonDist,
  computeLagrangeOpt,
  computeHuffmanEntropy,
  computeBurnsideNecklaces,
} from './completeness-labs-4.js';

export {
  computeSupremumAnalysis,
  computeHyperbolicValues,
  buildRamseyEdges,
  defaultRamseyColors,
  computeRamseyTriangles,
  computeDoubleIntegralFubini,
  buildQuantifierPreset,
  computeQuantifierMatrix,
  computeGaussianInteger,
} from './completeness-labs-5.js';

export {
  computeNumberBases,
  computeRoundingEstimation,
  computeFractionComparison,
  computeTriangleCenters,
  computeRegularPolygon,
  computeWordProblemModel,
} from './completeness-labs-6.js';

export {
  computeUnitConversion,
  computeLcmDivisibility,
  computeRadicalSimplify,
  computeRightTriangleMetrics,
  computeHeronTriangle,
  computeRationalExpression,
} from './completeness-labs-7.js';

export {
  computeProportionality,
  computeInterestGrowth,
  computeCompassConstruction,
  computeThalesMidsegment,
  computeLinearFunction,
  computeParabolaVertex,
} from './completeness-labs-8.js';

export {
  computeTriangleInequalityLab,
  computeInscribedCircumscribedLab,
  computeMonomialExpressionLab,
  computeLinearInequalityIntervalLab,
  computeVietaQuadraticLab,
  computeQuadraticSystemLab,
} from './completeness-labs-9.js';

export {
  computeIntegerSignOpsLab,
  computeFractionOpsLab,
  computeTrapezoidSpecialQuadLab,
  computePowerOfPointLab,
  computeUnitCircleLab,
  computeBiquadraticEqLab,
} from './completeness-labs-10.js';

export {
  computeDecimalOpsLab,
  computeFractionalExponentLab,
  computeAngleBisectorLab,
  computeSolidNetsLab,
  computeParametricEqLab,
  computeDescriptiveStatsLab,
} from './completeness-labs-11.js';

export {
  computeRepeatingDecimalLab,
  computeAbsEqIneqLab,
  computeExpLogIneqLab,
  computeHomothetyScalingLab,
  computePointLineAreaLab,
  computeProbTreeLab,
} from './completeness-labs-12.js';

export {
  computeMenelausCevaLab,
  computeSequenceCauchyLab,
  computeHessianLab,
  computeArcLengthLab,
  computeQuadraticResidueLab,
  computeConfidenceTestLab,
} from './completeness-labs-13.js';

export {
  computeCrossTripleSkewLab,
  computeLinearOperatorLab,
  computePowerSeriesRadiusLab,
  computeJacobianImplicitLab,
  computeSecondOrderOdeLab,
  computePosetHasseLab,
} from './completeness-labs-14.js';

export {
  computeKroneckerCapelliLab,
  computeQuadricSurfacesLab,
  computeTripleIntegralCoordsLab,
  computeFluxDivergenceLab,
  computeDiophantineMobiusLab,
  computeCorrelationRegressionLab,
} from './completeness-labs-15.js';
export { computeMatrixProductLab } from './matrix-product-lab.js';

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function primeFactorize(n) {
  let value = Math.trunc(n);
  if (value < 2) return [];
  const factors = [];
  let d = 2;
  while (d * d <= value) {
    let exp = 0;
    while (value % d === 0) {
      value /= d;
      exp++;
    }
    if (exp > 0) factors.push({ prime: d, exp });
    d += d === 2 ? 1 : 2;
  }
  if (value > 1) factors.push({ prime: value, exp: 1 });
  return factors;
}

export function formatFactorizationLatex(n) {
  const factors = primeFactorize(n);
  if (factors.length === 0) return String(n);
  return factors.map((f) => (f.exp === 1 ? `${f.prime}` : `${f.prime}^{${f.exp}}`)).join(' \\cdot ');
}

export function computeSieveStates(limit, completedPrimes) {
  const states = new Map();
  const sievePrimes = completedPrimes || [];
  for (let n = 2; n <= limit; n++) {
    states.set(n, { status: 'candidate', crossedBy: null });
  }
  for (const p of sievePrimes) {
    if (states.has(p) && states.get(p).status !== 'composite') {
      states.set(p, { status: 'prime', crossedBy: null });
    }
    for (let mult = p * p; mult <= limit; mult += p) {
      if (states.get(mult)?.status !== 'composite') {
        states.set(mult, { status: 'composite', crossedBy: p });
      }
    }
  }
  return states;
}

export function computeTriangleCoords(alphaDeg, betaDeg) {
  const aRad = (alphaDeg * Math.PI) / 180;
  const bRad = (betaDeg * Math.PI) / 180;
  const cotA = Math.cos(aRad) / Math.sin(aRad);
  const cotB = Math.cos(bRad) / Math.sin(bRad);
  const sumCot = cotA + cotB;
  // Base AB sits on y = 178 from A(86, 178) bottom-left to B(354, 178) bottom-right, apex C at top
  const ax = 86;
  const bx = 354;
  const baseY = 178;
  const baseW = bx - ax;
  let cx = ax + (baseW * cotA) / sumCot;
  let h = baseW / sumCot;
  // Scale down gently if apex gets too tall
  const maxH = 122;
  if (h > maxH) {
    const scale = maxH / h;
    const midX = (ax + bx) / 2;
    const halfW = (baseW * scale) / 2;
    const newAx = midX - halfW;
    const newBx = midX + halfW;
    cx = newAx + (baseW * scale * cotA) / sumCot;
    h = maxH;
    return {
      ax: newAx,
      ay: baseY,
      bx: newBx,
      by: baseY,
      cx,
      cy: baseY - h,
    };
  }
  return {
    ax,
    ay: baseY,
    bx,
    by: baseY,
    cx,
    cy: baseY - h,
  };
}

export function computeDecimalExpansion(num, den) {
  const a = Math.abs(Math.trunc(num));
  const b = Math.max(1, Math.abs(Math.trunc(den)));
  const intPart = String(Math.floor(a / b));
  let rem = a % b;
  const seen = new Map();
  const steps = [];

  while (rem !== 0 && !seen.has(rem) && steps.length < 32) {
    seen.set(rem, steps.length);
    const dividend = rem * 10;
    const digit = Math.floor(dividend / b);
    const nextRem = dividend % b;
    steps.push({ startRem: rem, dividend, digit, remainder: nextRem, inCycle: false });
    rem = nextRem;
  }

  let nonRepeating = '';
  let repeating = '';
  let isTerminating = rem === 0;

  if (isTerminating) {
    nonRepeating = steps.map((s) => s.digit).join('');
  } else {
    const cycleStart = seen.get(rem) ?? 0;
    for (let i = 0; i < steps.length; i++) {
      if (i < cycleStart) {
        nonRepeating += String(steps[i].digit);
      } else {
        steps[i].inCycle = true;
        repeating += String(steps[i].digit);
      }
    }
  }

  let latex = intPart;
  if (nonRepeating.length > 0 || repeating.length > 0) {
    latex += '.';
    latex += nonRepeating;
    if (repeating.length > 0) {
      latex += `\\overline{${repeating}}`;
    }
  }

  const pct = (a / b) * 100;
  const percentStr = Number.isInteger(pct) ? String(pct) : pct.toFixed(2).replace(/\.?0+$/, '');

  return {
    intPart,
    nonRepeating,
    repeating,
    isTerminating,
    steps,
    latex,
    percentStr,
  };
}

export function evaluateSqrt2Approx(p, q) {
  const num = Math.max(1, Math.trunc(p));
  const den = Math.max(1, Math.trunc(q));
  const pSq = num * num;
  const twoQSq = 2 * den * den;
  const gap = pSq - twoQSq;
  const ratio = num / den;
  const error = Math.abs(ratio - Math.SQRT2);
  return {
    p: num,
    q: den,
    pSq,
    twoQSq,
    gap,
    ratio,
    error,
    side: gap > 0 ? 'above' : 'below',
  };
}

export function computePowerLadder(base, minExp, maxExp) {
  const a = Math.max(2, Math.trunc(base));
  const rungs = [];
  for (let e = maxExp; e >= minExp; e--) {
    if (e >= 0) {
      const val = Math.pow(a, e);
      rungs.push({ exp: e, num: val, den: 1, label: String(val), latex: String(val) });
    } else {
      const den = Math.pow(a, -e);
      rungs.push({ exp: e, num: 1, den, label: `1/${den}`, latex: `\\frac{1}{${den}}` });
    }
  }
  return rungs;
}

export function computeEuclideanSteps(aInput, bInput) {
  let x = Math.max(1, Math.abs(Math.trunc(aInput)));
  let y = Math.max(1, Math.abs(Math.trunc(bInput)));
  const origA = x;
  const origB = y;
  const steps = [];
  while (y !== 0 && steps.length < 32) {
    const q = Math.floor(x / y);
    const r = x % y;
    steps.push({ a: x, b: y, q, r });
    x = y;
    y = r;
  }
  const g = x || 1;
  const lcm = (origA / g) * origB;
  return { a: origA, b: origB, gcd: g, lcm, steps };
}

export function computeArchimedesPolygon(sides, radius) {
  const n = Math.max(3, Math.min(96, Math.trunc(sides)));
  const r = Math.max(1, Number(radius) || 1);
  const piApprox = n * Math.sin(Math.PI / n);
  const polyArea = r * r * piApprox;
  const circleArea = Math.PI * r * r;
  const coveragePct = (polyArea / circleArea) * 100;
  return {
    n,
    r,
    piApprox,
    polyArea,
    circleArea,
    coveragePct,
  };
}

export function solveLinearEquation(aInput, bInput, cInput) {
  const parsedA = Number.parseInt(aInput, 10);
  const parsedB = Number.parseInt(bInput, 10);
  const parsedC = Number.parseInt(cInput, 10);
  const a = Number.isNaN(parsedA) ? 1 : parsedA;
  const b = Number.isNaN(parsedB) ? 0 : parsedB;
  const c = Number.isNaN(parsedC) ? 0 : parsedC;
  const rhs = c - b;
  if (a === 0) {
    return {
      a,
      b,
      c,
      rhs,
      status: rhs === 0 ? 'infinite' : 'none',
      num: rhs,
      den: 1,
      latex: rhs === 0 ? '\\mathbb{R}' : '\\emptyset',
      value: null,
    };
  }
  const sign = (rhs < 0 && a > 0) || (rhs > 0 && a < 0) ? -1 : 1;
  const absNum = Math.abs(rhs);
  const absDen = Math.abs(a);
  const g = gcd(absNum, absDen);
  const num = sign * (absNum / g);
  const den = absDen / g;
  const latex = den === 1 ? String(num) : `${num < 0 ? '-' : ''}\\frac{${Math.abs(num)}}{${den}}`;
  return {
    a,
    b,
    c,
    rhs,
    status: 'unique',
    num,
    den,
    latex,
    value: rhs / a,
  };
}

export function computeSimilarity(aInput, bInput, kInput) {
  const a = Math.max(1, Math.min(20, Number(aInput) || 3));
  const b = Math.max(1, Math.min(20, Number(bInput) || 4));
  const k = Math.max(0.5, Math.min(4, Number(kInput) || 2));
  const c = Math.hypot(a, b);
  const aPrime = a * k;
  const bPrime = b * k;
  const cPrime = c * k;
  const perimeter = a + b + c;
  const perimeterPrime = aPrime + bPrime + cPrime;
  const area = (a * b) / 2;
  const areaPrime = (aPrime * bPrime) / 2;
  return {
    a,
    b,
    c,
    k,
    aPrime,
    bPrime,
    cPrime,
    perimeter,
    perimeterPrime,
    area,
    areaPrime,
    areaRatio: k * k,
  };
}

export function computeCoordinateMetrics(x1Input, y1Input, x2Input, y2Input) {
  const parseNum = (v, fb) => {
    const n = Number.parseInt(v, 10);
    return Number.isNaN(n) ? fb : n;
  };
  const x1 = parseNum(x1Input, 1);
  const y1 = parseNum(y1Input, 2);
  const x2 = parseNum(x2Input, 4);
  const y2 = parseNum(y2Input, 6);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distSq = dx * dx + dy * dy;
  const dist = Math.sqrt(distSq);
  const isExactInt = Number.isInteger(dist);
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  return {
    x1,
    y1,
    x2,
    y2,
    dx,
    dy,
    distSq,
    dist,
    isExactInt,
    midX,
    midY,
  };
}

export function solveQuadraticEquation(aInput, bInput, cInput) {
  const parseNum = (v, fb) => {
    const n = Number.parseInt(v, 10);
    return Number.isNaN(n) ? fb : n;
  };
  let a = parseNum(aInput, 1);
  if (a === 0) a = 1;
  const b = parseNum(bInput, -5);
  const c = parseNum(cInput, 6);
  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  if (discriminant < 0) {
    return { a, b, c, discriminant, status: 'none', roots: [], vertexX, vertexY };
  }
  if (discriminant === 0) {
    const root = -b / (2 * a);
    return { a, b, c, discriminant, status: 'one', roots: [root], vertexX, vertexY };
  }
  const sqrtD = Math.sqrt(discriminant);
  const r1 = (-b - sqrtD) / (2 * a);
  const r2 = (-b + sqrtD) / (2 * a);
  const roots = r1 <= r2 ? [r1, r2] : [r2, r1];
  return { a, b, c, discriminant, status: 'two', roots, vertexX, vertexY };
}

export function solveLinearSystem2x2(a1In, b1In, c1In, a2In, b2In, c2In) {
  const p = (v, fb) => {
    const n = Number.parseInt(v, 10);
    return Number.isNaN(n) ? fb : n;
  };
  const a1 = p(a1In, 1);
  const b1 = p(b1In, 1);
  const c1 = p(c1In, 5);
  const a2 = p(a2In, 1);
  const b2 = p(b2In, -1);
  const c2 = p(c2In, 1);
  const det = a1 * b2 - a2 * b1;
  const detX = c1 * b2 - c2 * b1;
  const detY = a1 * c2 - a2 * c1;
  if (det !== 0) {
    return {
      a1,
      b1,
      c1,
      a2,
      b2,
      c2,
      det,
      detX,
      detY,
      status: 'unique',
      x: detX / det,
      y: detY / det,
    };
  }
  const status = detX === 0 && detY === 0 ? 'infinite' : 'none';
  return { a1, b1, c1, a2, b2, c2, det, detX, detY, status, x: null, y: null };
}

export function computeLineEquation(kInput, nInput) {
  const k = Math.max(-4, Math.min(4, Number(kInput) || 0));
  const n = Math.max(-5, Math.min(5, Number(nInput) || 0));
  const xIntercept = k !== 0 ? -n / k : null;
  const perpSlope = k !== 0 ? -1 / k : null;
  const direction = k > 0 ? 'rising' : k < 0 ? 'falling' : 'horizontal';
  return { k, n, xIntercept, perpSlope, direction };
}

export function computeTrigRatios(angleDegInput) {
  const angleDeg = Math.max(5, Math.min(85, Number(angleDegInput) || 30));
  const rad = (angleDeg * Math.PI) / 180;
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const tanVal = Math.tan(rad);
  const sumSq = sinVal * sinVal + cosVal * cosVal;
  return { angleDeg, rad, sinVal, cosVal, tanVal, sumSq };
}

export function computeCombinatorics(nInput, kInput) {
  const n = Math.max(1, Math.min(8, Number.parseInt(nInput, 10) || 5));
  const rawK = Number.parseInt(kInput, 10);
  const k = Number.isNaN(rawK) ? Math.min(2, n) : Math.max(0, Math.min(n, rawK));
  const fact = (m) => {
    let r = 1;
    for (let i = 2; i <= m; i++) r *= i;
    return r;
  };
  const factorialN = fact(n);
  const variations = factorialN / fact(n - k);
  const combinations = variations / fact(k);
  const rows = [];
  for (let r = 0; r <= n; r++) {
    const row = [];
    for (let c = 0; c <= r; c++) {
      row.push(fact(r) / (fact(c) * fact(r - c)));
    }
    rows.push(row);
  }
  return { n, k, factorialN, variations, combinations, rows };
}

export function computeTwoDiceProb(targetInput, modeInput) {
  const target = Math.max(2, Math.min(12, Number.parseInt(targetInput, 10) || 7));
  const mode = modeInput === 'ge' || modeInput === 'le' ? modeInput : 'eq';
  const grid = [];
  let favorable = 0;
  for (let d1 = 1; d1 <= 6; d1++) {
    for (let d2 = 1; d2 <= 6; d2++) {
      const sum = d1 + d2;
      const match = mode === 'eq' ? sum === target : mode === 'ge' ? sum >= target : sum <= target;
      if (match) favorable++;
      grid.push({ d1, d2, sum, match });
    }
  }
  const total = 36;
  const g = favorable > 0 ? gcd(favorable, total) : 1;
  const num = favorable / g;
  const den = favorable > 0 ? total / g : 1;
  const compFavorable = total - favorable;
  const compG = compFavorable > 0 ? gcd(compFavorable, total) : 1;
  return {
    target,
    mode,
    favorable,
    total,
    num,
    den,
    pct: (favorable / total) * 100,
    compNum: compFavorable / compG,
    compDen: compFavorable > 0 ? total / compG : 1,
    grid,
  };
}

export function computeQuadraticFunction(aInput, bInput, cInput, x0Input) {
  let a = Number(aInput);
  if (!Number.isFinite(a) || Math.abs(a) < 0.25) a = 1;
  a = Math.max(-3, Math.min(3, a));
  const b = Math.max(-6, Math.min(6, Number(bInput) || 0));
  const c = Math.max(-6, Math.min(6, Number(cInput) || 0));
  const x0 = Math.max(-4, Math.min(4, Number(x0Input) || 0));
  const vx = -b / (2 * a);
  const vy = a * vx * vx + b * vx + c;
  const y0 = a * x0 * x0 + b * x0 + c;
  const disc = b * b - 4 * a * c;
  const roots =
    disc < 0
      ? []
      : disc === 0
        ? [vx]
        : [(-b - Math.sqrt(disc)) / (2 * a), (-b + Math.sqrt(disc)) / (2 * a)].sort((u, v) => u - v);
  return { a, b, c, x0, y0, vx, vy, disc, roots, opensUp: a > 0 };
}

export function computeLimitApproach(aInput, hInput) {
  const a = Math.max(-4, Math.min(4, Number(aInput) || 2));
  const rawH = Math.abs(Number(hInput));
  const h = Number.isFinite(rawH) && rawH > 0 ? Math.max(0.001, Math.min(2, rawH)) : 0.25;
  const xLeft = a - h;
  const xRight = a + h;
  const fLeft = (xLeft * xLeft - a * a) / (xLeft - a);
  const fRight = (xRight * xRight - a * a) / (xRight - a);
  const limit = 2 * a;
  return { a, h, xLeft, xRight, fLeft, fRight, limit };
}

export function computeSecantTangent(x0Input, hInput) {
  const x0 = Math.max(-2.5, Math.min(2.5, Number(x0Input) || 1));
  const rawH = Number(hInput);
  const h = Number.isFinite(rawH) && Math.abs(rawH) >= 0.001 ? Math.max(-2, Math.min(2, rawH)) : 1;
  const y0 = x0 * x0;
  const x1 = x0 + h;
  const y1 = x1 * x1;
  const secantSlope = (y1 - y0) / h;
  const tangentSlope = 2 * x0;
  const error = Math.abs(secantSlope - tangentSlope);
  return { x0, y0, h, x1, y1, secantSlope, tangentSlope, error };
}

export function computeRiemannSquare(bInput, nInput) {
  const b = Math.max(1, Math.min(4, Number(bInput) || 3));
  const n = Math.max(2, Math.min(40, Number.parseInt(nInput, 10) || 6));
  const dx = b / n;
  const rects = [];
  let leftSum = 0;
  let midSum = 0;
  let rightSum = 0;
  for (let i = 0; i < n; i++) {
    const xl = i * dx;
    const xm = (i + 0.5) * dx;
    const xr = (i + 1) * dx;
    const hl = xl * xl;
    const hm = xm * xm;
    const hr = xr * xr;
    leftSum += hl * dx;
    midSum += hm * dx;
    rightSum += hr * dx;
    rects.push({ xl, xm, xr, hl, hm, hr });
  }
  const exact = (b * b * b) / 3;
  return { b, n, dx, leftSum, midSum, rightSum, exact, midError: Math.abs(midSum - exact), rects };
}

export function computeOrderOfOperations(aInput, bInput, cInput) {
  const a = Math.max(1, Math.min(12, Number.parseInt(aInput, 10) || 2));
  const b = Math.max(1, Math.min(12, Number.parseInt(bInput, 10) || 3));
  const c = Math.max(1, Math.min(6, Number.parseInt(cInput, 10) || 4));
  const cSq = c * c;
  const prodBC2 = b * cSq;
  const withoutParens = a + prodBC2;
  const sumAB = a + b;
  const withParens = sumAB * cSq;
  const gap = withParens - withoutParens;
  return { a, b, c, cSq, prodBC2, withoutParens, sumAB, withParens, gap };
}

export function computeAbsDistance(aInput, bInput) {
  const rawA = Number(aInput);
  const rawB = Number(bInput);
  const a = Number.isFinite(rawA) ? Math.max(-10, Math.min(10, Math.round(rawA))) : -4;
  const b = Number.isFinite(rawB) ? Math.max(-10, Math.min(10, Math.round(rawB))) : 3;
  const absA = Math.abs(a);
  const absB = Math.abs(b);
  const distance = Math.abs(a - b);
  const sum = a + b;
  const absSum = Math.abs(sum);
  const sumAbs = absA + absB;
  const isStrict = absSum < sumAbs;
  return { a, b, absA, absB, distance, sum, absSum, sumAbs, isStrict };
}

export function computeProportion(aInput, bInput, cInput) {
  const a = Math.max(1, Math.min(24, Number.parseInt(aInput, 10) || 3));
  const b = Math.max(1, Math.min(30, Number.parseInt(bInput, 10) || 5));
  const c = Math.max(1, Math.min(30, Number.parseInt(cInput, 10) || 12));
  const numRaw = b * c;
  const g = gcd(numRaw, a);
  const xNum = numRaw / g;
  const xDen = a / g;
  const x = numRaw / a;
  const scale = c / a;
  const crossProduct = numRaw;
  const xLatex = xDen === 1 ? `${xNum}` : `\\frac{${xNum}}{${xDen}}`;
  return { a, b, c, x, xNum, xDen, xLatex, scale, crossProduct };
}

export function computeScientificProduct(aInput, mInput, bInput, nInput) {
  const rawA = Number(aInput);
  const rawB = Number(bInput);
  const a = Number.isFinite(rawA) ? Math.max(1, Math.min(9.9, Math.round(rawA * 10) / 10)) : 3;
  const b = Number.isFinite(rawB) ? Math.max(1, Math.min(9.9, Math.round(rawB * 10) / 10)) : 5;
  const rawM = Number.parseInt(mInput, 10);
  const rawN = Number.parseInt(nInput, 10);
  const m = Number.isFinite(rawM) ? Math.max(-12, Math.min(12, rawM)) : 8;
  const n = Number.isFinite(rawN) ? Math.max(-12, Math.min(12, rawN)) : 2;
  const rawMantissa = Math.round(a * b * 1000) / 1000;
  const rawExp = m + n;
  const carried = rawMantissa >= 10;
  const normMantissa = carried
    ? Math.round((rawMantissa / 10) * 1000) / 1000
    : rawMantissa;
  const normExp = carried ? rawExp + 1 : rawExp;
  return { a, m, b, n, rawMantissa, rawExp, carried, normMantissa, normExp };
}

export function computeDivisionRemainder(aInput, bInput) {
  const rawA = Number.parseInt(aInput, 10);
  const a = Number.isFinite(rawA) ? Math.max(0, Math.min(60, rawA)) : 17;
  const rawB = Number.parseInt(bInput, 10);
  const b = Number.isFinite(rawB) ? Math.max(2, Math.min(12, rawB)) : 5;
  const q = Math.floor(a / b);
  const r = a - b * q;
  return { a, b, q, r, isExact: r === 0 };
}

export function computeModularOps(aInput, bInput, mInput) {
  const rawM = Number.parseInt(mInput, 10);
  const m = Number.isFinite(rawM) ? Math.max(3, Math.min(12, rawM)) : 12;
  const rawA = Number.parseInt(aInput, 10);
  const rawB = Number.parseInt(bInput, 10);
  const a = Number.isFinite(rawA) ? Math.max(0, Math.min(40, rawA)) : 9;
  const b = Number.isFinite(rawB) ? Math.max(0, Math.min(40, rawB)) : 5;
  const aMod = a % m;
  const bMod = b % m;
  const sum = a + b;
  const sumMod = sum % m;
  const prod = a * b;
  const prodMod = prod % m;
  const wraps = Math.floor(sum / m);
  return { a, b, m, aMod, bMod, sum, sumMod, prod, prodMod, wraps };
}

export function computeCompoundVsSimple(p0Input, ratePctInput, periodsInput) {
  const rawP0 = Number(p0Input);
  const p0 = Number.isFinite(rawP0) ? Math.max(100, Math.min(10000, Math.round(rawP0))) : 1000;
  const rawRate = Number(ratePctInput);
  const ratePct = Number.isFinite(rawRate) ? Math.max(1, Math.min(30, rawRate)) : 10;
  const rawN = Number.parseInt(periodsInput, 10);
  const n = Number.isFinite(rawN) ? Math.max(1, Math.min(15, rawN)) : 6;
  const r = ratePct / 100;
  const series = [];
  for (let t = 0; t <= n; t++) {
    series.push({
      t,
      simple: Math.round(p0 * (1 + t * r) * 100) / 100,
      compound: Math.round(p0 * Math.pow(1 + r, t) * 100) / 100,
    });
  }
  const last = series[series.length - 1];
  const bonus = Math.round((last.compound - last.simple) * 100) / 100;
  return { p0, ratePct, r, n, simple: last.simple, compound: last.compound, bonus, series };
}

export function computeAmGm(aInput, bInput) {
  const rawA = Number(aInput);
  const rawB = Number(bInput);
  const a = Number.isFinite(rawA) ? Math.max(1, Math.min(25, rawA)) : 4;
  const b = Number.isFinite(rawB) ? Math.max(1, Math.min(25, rawB)) : 9;
  const am = (a + b) / 2;
  const gm = Math.sqrt(a * b);
  const rms = Math.sqrt((a * a + b * b) / 2);
  const gap = Math.max(0, am - gm);
  const isEqual = Math.abs(a - b) < 1e-9;
  return { a, b, am, gm, rms, gap, isEqual };
}

export function computeTriangleCongruence(aInput, bInput, gammaInput) {
  const rawA = Number(aInput);
  const rawB = Number(bInput);
  const rawG = Number(gammaInput);
  const a = Number.isFinite(rawA) ? Math.max(2, Math.min(12, Math.round(rawA))) : 5;
  const b = Number.isFinite(rawB) ? Math.max(2, Math.min(12, Math.round(rawB))) : 7;
  const gammaDeg = Number.isFinite(rawG) ? Math.max(25, Math.min(145, Math.round(rawG))) : 60;
  const gammaRad = (gammaDeg * Math.PI) / 180;
  const c = Math.sqrt(Math.max(1e-9, a * a + b * b - 2 * a * b * Math.cos(gammaRad)));
  const cosAlpha = Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)));
  const alphaDeg = (Math.acos(cosAlpha) * 180) / Math.PI;
  const betaDeg = 180 - gammaDeg - alphaDeg;
  const perimeter = a + b + c;
  const area = 0.5 * a * b * Math.sin(gammaRad);
  return { a, b, c, gammaDeg, alphaDeg, betaDeg, perimeter, area };
}

export function computeParallelogramMetrics(aInput, bInput, angleInput) {
  const rawA = Number(aInput);
  const rawB = Number(bInput);
  const rawAng = Number(angleInput);
  const a = Number.isFinite(rawA) ? Math.max(2, Math.min(12, Math.round(rawA))) : 7;
  const b = Number.isFinite(rawB) ? Math.max(2, Math.min(12, Math.round(rawB))) : 5;
  const angleDeg = Number.isFinite(rawAng) ? Math.max(30, Math.min(150, Math.round(rawAng))) : 60;
  const rad = (angleDeg * Math.PI) / 180;
  const height = b * Math.sin(rad);
  const area = a * height;
  const perimeter = 2 * (a + b);
  const d1 = Math.sqrt(Math.max(1e-9, a * a + b * b + 2 * a * b * Math.cos(rad)));
  const d2 = Math.sqrt(Math.max(1e-9, a * a + b * b - 2 * a * b * Math.cos(rad)));
  const isRight = angleDeg === 90;
  const isEqualSides = a === b;
  const kind = isRight && isEqualSides ? 'square' : isRight ? 'rectangle' : isEqualSides ? 'rhombus' : 'parallelogram';
  return { a, b, angleDeg, suppDeg: 180 - angleDeg, height, area, perimeter, d1, d2, kind };
}

export function computeCircleRelation(cxInput, cyInput, rInput, pxInput, pyInput) {
  const parseIntClamped = (val, min, max, def) => {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  const cx = parseIntClamped(cxInput, -4, 4, 1);
  const cy = parseIntClamped(cyInput, -4, 4, -1);
  const r = parseIntClamped(rInput, 1, 5, 4);
  const px = parseIntClamped(pxInput, -6, 6, 4);
  const py = parseIntClamped(pyInput, -6, 6, 3);
  const dx = px - cx;
  const dy = py - cy;
  const distSq = dx * dx + dy * dy;
  const rSq = r * r;
  const dist = Math.sqrt(distSq);
  const position = distSq === rSq ? 'on' : distSq < rSq ? 'inside' : 'outside';
  return { cx, cy, r, px, py, dx, dy, distSq, rSq, dist, position };
}

export function computeTriangleLaw(aInput, bInput, gammaInput) {
  const rawA = Number(aInput);
  const rawB = Number(bInput);
  const rawG = Number(gammaInput);
  const a = Number.isFinite(rawA) ? Math.max(3, Math.min(12, Math.round(rawA))) : 5;
  const b = Number.isFinite(rawB) ? Math.max(3, Math.min(12, Math.round(rawB))) : 8;
  const gammaDeg = Number.isFinite(rawG) ? Math.max(25, Math.min(145, Math.round(rawG))) : 60;
  const rad = (gammaDeg * Math.PI) / 180;
  const cSq = a * a + b * b - 2 * a * b * Math.cos(rad);
  const c = Math.sqrt(Math.max(1e-9, cSq));
  const cosAlpha = Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)));
  const alphaDeg = (Math.acos(cosAlpha) * 180) / Math.PI;
  const betaDeg = 180 - gammaDeg - alphaDeg;
  const sinGamma = Math.sin(rad);
  const circumRadius = c / (2 * sinGamma);
  const area = 0.5 * a * b * sinGamma;
  const angleType = gammaDeg === 90 ? 'right' : gammaDeg < 90 ? 'acute' : 'obtuse';
  return { a, b, c, cSq, gammaDeg, alphaDeg, betaDeg, circumRadius, area, angleType };
}

export function computeCircleAngles(centralDegInput) {
  const raw = Number(centralDegInput);
  const centralDeg = Number.isFinite(raw) ? Math.max(20, Math.min(320, Math.round(raw))) : 120;
  const inscribedDeg = centralDeg / 2;
  const arcPct = (centralDeg / 360) * 100;
  const isRight = centralDeg === 180;
  return { centralDeg, inscribedDeg, arcPct, isRight };
}

export function computeArchimedesSolids(radiusInput) {
  const raw = Number(radiusInput);
  const r = Number.isFinite(raw) ? Math.max(1, Math.min(10, Math.round(raw))) : 3;
  const h = 2 * r;
  const r3 = r * r * r;
  const coneCoeff = (2 / 3) * r3;
  const sphereCoeff = (4 / 3) * r3;
  const cylCoeff = 2 * r3;
  const coneVol = coneCoeff * Math.PI;
  const sphereVol = sphereCoeff * Math.PI;
  const cylVol = cylCoeff * Math.PI;
  const sphereAreaCoeff = 4 * r * r;
  return { r, h, coneCoeff, sphereCoeff, cylCoeff, coneVol, sphereVol, cylVol, sphereAreaCoeff };
}

export function computeVectorMetrics(uxIn, uyIn, vxIn, vyIn) {
  const clampVec = (val, def) => {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(-6, Math.min(6, Math.round(n))) : def;
  };
  const ux = clampVec(uxIn, 4);
  const uy = clampVec(uyIn, 1);
  const vx = clampVec(vxIn, 2);
  const vy = clampVec(vyIn, 4);
  const sumX = ux + vx;
  const sumY = uy + vy;
  const lenU = Math.hypot(ux, uy);
  const lenV = Math.hypot(vx, vy);
  const lenSum = Math.hypot(sumX, sumY);
  const dot = ux * vx + uy * vy;
  let angleDeg = null;
  let relation = 'zero';
  if (lenU > 0 && lenV > 0) {
    const cosTheta = Math.max(-1, Math.min(1, dot / (lenU * lenV)));
    angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;
    relation = dot === 0 ? 'perp' : dot > 0 ? 'acute' : 'obtuse';
  }
  return { ux, uy, vx, vy, sumX, sumY, lenU, lenV, lenSum, dot, angleDeg, relation };
}

export function computeAngleAddition(alphaIn, betaIn) {
  const rawA = Number(alphaIn);
  const rawB = Number(betaIn);
  const alphaDeg = Number.isFinite(rawA) ? Math.max(0, Math.min(120, Math.round(rawA))) : 45;
  const betaDeg = Number.isFinite(rawB) ? Math.max(0, Math.min(120, Math.round(rawB))) : 30;
  const sumDeg = alphaDeg + betaDeg;
  const aRad = (alphaDeg * Math.PI) / 180;
  const bRad = (betaDeg * Math.PI) / 180;
  const sRad = (sumDeg * Math.PI) / 180;
  const sinSum = Math.sin(sRad);
  const cosSum = Math.cos(sRad);
  const naiveSinSum = Math.sin(aRad) + Math.sin(bRad);
  const sinGap = Math.abs(naiveSinSum - sinSum);
  const sin2Alpha = Math.sin(2 * aRad);
  const cos2Alpha = Math.cos(2 * aRad);
  return { alphaDeg, betaDeg, sumDeg, sinSum, cosSum, naiveSinSum, sinGap, sin2Alpha, cos2Alpha };
}

export function computePolyIdentities(aIn, bIn) {
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const a = Number.isFinite(rawA) ? Math.max(2, Math.min(12, Math.round(rawA))) : 6;
  const b = Number.isFinite(rawB) ? Math.max(1, Math.min(10, Math.round(rawB))) : 3;
  const aSq = a * a;
  const bSq = b * b;
  const twoAB = 2 * a * b;
  const sumSq = (a + b) * (a + b);
  const diffSq = aSq - bSq;
  const naiveSumSq = aSq + bSq;
  return { a, b, aSq, bSq, twoAB, sumSq, diffSq, naiveSumSq, aMinusB: a - b, aPlusB: a + b };
}

export function computeQuadraticInequality(r1In, r2In, opIn) {
  const clampR = (val, def) => {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(-5, Math.min(5, Math.round(n))) : def;
  };
  const r1 = clampR(r1In, -1);
  const r2 = clampR(r2In, 3);
  const lo = Math.min(r1, r2);
  const hi = Math.max(r1, r2);
  const same = lo === hi;
  const op = ['gt', 'ge', 'lt', 'le'].includes(opIn) ? opIn : 'lt';
  const b = -(lo + hi);
  const c = lo * hi;
  let region = 'inner';
  if (!same) {
    region = op === 'gt' || op === 'ge' ? 'outer' : 'inner';
  } else {
    region = op === 'gt' ? 'all-except' : op === 'ge' ? 'all' : op === 'lt' ? 'empty' : 'point';
  }
  return { lo, hi, same, b, c, op, region };
}

export function computeProgression(modeIn, a1In, stepIn, nIn) {
  const mode = modeIn === 'geo' ? 'geo' : 'arith';
  const rawA1 = Number(a1In);
  const rawStep = Number(stepIn);
  const rawN = Number(nIn);
  const a1 = Number.isFinite(rawA1) ? Math.max(1, Math.min(12, Math.round(rawA1))) : 2;
  const n = Number.isFinite(rawN) ? Math.max(2, Math.min(9, Math.round(rawN))) : 6;
  const terms = [];
  let step;
  let sum;
  let infSum = null;

  if (mode === 'arith') {
    step = Number.isFinite(rawStep) ? Math.max(-5, Math.min(8, Math.round(rawStep))) : 3;
    for (let k = 0; k < n; k++) terms.push(a1 + k * step);
    const last = terms[n - 1];
    sum = ((a1 + last) / 2) * n;
  } else {
    const allowed = [0.5, 1, 2, 3];
    step = Number.isFinite(rawStep)
      ? allowed.reduce((best, cur) => (Math.abs(cur - rawStep) < Math.abs(best - rawStep) ? cur : best), 2)
      : 2;
    for (let k = 0; k < n; k++) terms.push(a1 * Math.pow(step, k));
    sum = step === 1 ? a1 * n : (a1 * (Math.pow(step, n) - 1)) / (step - 1);
    if (Math.abs(step) < 1) infSum = a1 / (1 - step);
  }
  return { mode, a1, step, n, terms, last: terms[n - 1], sum, infSum };
}

export function computeMatrix2x2(aIn, bIn, cIn, dIn) {
  const clampM = (val, def) => {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(-4, Math.min(4, Math.round(n))) : def;
  };
  const a = clampM(aIn, 3);
  const b = clampM(bIn, 1);
  const c = clampM(cIn, 2);
  const d = clampM(dIn, 2);
  const det = a * d - b * c;
  const absDet = Math.abs(det);
  const invertible = det !== 0;
  const orientation = det > 0 ? 'preserved' : det < 0 ? 'flipped' : 'collapsed';
  const inv = invertible ? { a: d / det, b: -b / det, c: -c / det, d: a / det } : null;
  return { a, b, c, d, det, absDet, invertible, orientation, inv };
}

export function computeRadicalEq(aIn, bIn) {
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const a = Number.isFinite(rawA) ? Math.max(-2, Math.min(10, Math.round(rawA))) : 3;
  const b = Number.isFinite(rawB) ? Math.max(-4, Math.min(4, Math.round(rawB))) : 1;
  // sqrt(x + a) = x + b  =>  x^2 + (2b - 1)x + (b^2 - a) = 0
  const B = 2 * b - 1;
  const C = b * b - a;
  const disc = B * B - 4 * C;
  const candidates = [];
  if (disc > 1e-9) {
    const s = Math.sqrt(disc);
    candidates.push((-B - s) / 2, (-B + s) / 2);
  } else if (Math.abs(disc) <= 1e-9) {
    candidates.push(-B / 2);
  }
  const validRoots = [];
  const extraneousRoots = [];
  for (const x of candidates) {
    const y = x + b;
    if (y >= -1e-9) {
      validRoots.push({ x, y: Math.max(0, y) });
    } else {
      extraneousRoots.push({ x, y });
    }
  }
  return { a, b, B, C, disc, validRoots, extraneousRoots };
}

export function computeExpLogEq(baseIn, targetIn) {
  const rawBase = Number(baseIn);
  const allowedBases = [0.5, 2, 3, 4];
  const base = Number.isFinite(rawBase)
    ? allowedBases.reduce((best, cur) => (Math.abs(cur - rawBase) < Math.abs(best - rawBase) ? cur : best), 2)
    : 2;
  const rawTarget = Number(targetIn);
  const target = Number.isFinite(rawTarget) ? Math.max(-4, Math.min(16, Math.round(rawTarget * 2) / 2)) : 8;
  const hasSolution = target > 0;
  const x = hasSolution ? Math.log(target) / Math.log(base) : null;
  const isExactInt = hasSolution && Math.abs(x - Math.round(x)) < 1e-9;
  const isIncreasing = base > 1;
  return { base, target, hasSolution, x, isExactInt, isIncreasing };
}

export function computeComplexOps(aIn, bIn, cIn, dIn) {
  const clampC = (v, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-4, Math.min(4, Math.round(n))) : def;
  };
  const a = clampC(aIn, 2);
  const b = clampC(bIn, 1);
  const c = clampC(cIn, 1);
  const d = clampC(dIn, 2);
  const sum = { re: a + c, im: b + d };
  const prod = { re: a * c - b * d, im: a * d + b * c };
  const conj1 = { re: a, im: -b };
  const mod1 = Math.hypot(a, b);
  const mod2 = Math.hypot(c, d);
  const modProd = Math.hypot(prod.re, prod.im);
  const arg1Deg = (Math.atan2(b, a) * 180) / Math.PI;
  const arg2Deg = (Math.atan2(d, c) * 180) / Math.PI;
  const argProdDeg = (Math.atan2(prod.im, prod.re) * 180) / Math.PI;
  return { a, b, c, d, sum, prod, conj1, mod1, mod2, modProd, arg1Deg, arg2Deg, argProdDeg };
}

export function computeEigen2x2(aIn, bIn, cIn, dIn) {
  const clampE = (v, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-4, Math.min(4, Math.round(n))) : def;
  };
  const a = clampE(aIn, 3);
  const b = clampE(bIn, 1);
  const c = clampE(cIn, 0);
  const d = clampE(dIn, 2);
  const trace = a + d;
  const det = a * d - b * c;
  const disc = trace * trace - 4 * det;

  const findUnitVec = (lam) => {
    const r1x = a - lam;
    const r1y = b;
    const r2x = c;
    const r2y = d - lam;
    const n1 = Math.hypot(r1x, r1y);
    const n2 = Math.hypot(r2x, r2y);
    let vx = 1;
    let vy = 0;
    if (n1 >= n2 && n1 > 1e-9) {
      vx = -r1y;
      vy = r1x;
    } else if (n2 > 1e-9) {
      vx = r2y;
      vy = -r2x;
    }
    const len = Math.hypot(vx, vy) || 1;
    let ux = vx / len;
    let uy = vy / len;
    if (ux < -1e-9 || (Math.abs(ux) <= 1e-9 && uy < 0)) {
      ux = -ux;
      uy = -uy;
    }
    return { x: ux, y: uy };
  };

  if (disc > 1e-9) {
    const s = Math.sqrt(disc);
    const l1 = (trace + s) / 2;
    const l2 = (trace - s) / 2;
    return {
      a,
      b,
      c,
      d,
      trace,
      det,
      disc,
      type: 'two-real',
      lambdas: [l1, l2],
      vectors: [findUnitVec(l1), findUnitVec(l2)],
      realPart: trace / 2,
      imagPart: 0,
    };
  }
  if (Math.abs(disc) <= 1e-9) {
    const l1 = trace / 2;
    return {
      a,
      b,
      c,
      d,
      trace,
      det,
      disc: 0,
      type: 'one-real',
      lambdas: [l1],
      vectors: [findUnitVec(l1)],
      realPart: l1,
      imagPart: 0,
    };
  }
  return {
    a,
    b,
    c,
    d,
    trace,
    det,
    disc,
    type: 'complex',
    lambdas: [],
    vectors: [],
    realPart: trace / 2,
    imagPart: Math.sqrt(-disc) / 2,
  };
}

export function computePigeonhole(nIn, kIn) {
  const rawN = Number(nIn);
  const rawK = Number(kIn);
  const n = Number.isFinite(rawN) ? Math.max(1, Math.min(25, Math.round(rawN))) : 10;
  const k = Number.isFinite(rawK) ? Math.max(2, Math.min(8, Math.round(rawK))) : 4;
  const minMax = Math.ceil(n / k);
  const base = Math.floor(n / k);
  const rem = n % k;
  const counts = [];
  for (let i = 0; i < k; i++) {
    counts.push(base + (i < rem ? 1 : 0));
  }
  const guaranteedCollision = n > k;
  const worstCaseForSame = k * (minMax - 1) + 1;
  return { n, k, minMax, base, rem, counts, guaranteedCollision, worstCaseForSame };
}

export function computeBinomialExpansion(nIn, aIn, bIn) {
  const rawN = Number(nIn);
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const n = Number.isFinite(rawN) ? Math.max(1, Math.min(6, Math.round(rawN))) : 4;
  const a = Number.isFinite(rawA) ? Math.max(1, Math.min(4, Math.round(rawA))) : 1;
  const b = Number.isFinite(rawB) ? Math.max(-3, Math.min(4, Math.round(rawB))) : 2;
  const binom = (nn, kk) => {
    let res = 1;
    for (let i = 1; i <= kk; i++) res = (res * (nn - i + 1)) / i;
    return Math.round(res);
  };
  const terms = [];
  for (let k = 0; k <= n; k++) {
    const coeff = binom(n, k);
    const value = coeff * Math.pow(a, n - k) * Math.pow(b, k);
    terms.push({ k, coeff, value });
  }
  const coeffSum = Math.pow(2, n);
  const total = Math.pow(a + b, n);
  return { n, a, b, terms, coeffSum, total };
}

export function computeBayesTest(prevPctIn, sensPctIn, fprPctIn) {
  const clamp = (v, lo, hi, def) => {
    const num = Number(v);
    return Number.isFinite(num) ? Math.max(lo, Math.min(hi, num)) : def;
  };
  const prevPct = clamp(prevPctIn, 0.5, 50, 2);
  const sensPct = clamp(sensPctIn, 50, 100, 95);
  const fprPct = clamp(fprPctIn, 0.5, 30, 5);
  const pD = prevPct / 100;
  const pSens = sensPct / 100;
  const pFpr = fprPct / 100;
  const truePosProb = pD * pSens;
  const falsePosProb = (1 - pD) * pFpr;
  const pPos = truePosProb + falsePosProb;
  const posterior = pPos > 0 ? truePosProb / pPos : 0;
  const truePos1000 = truePosProb * 1000;
  const falseNeg1000 = pD * (1 - pSens) * 1000;
  const falsePos1000 = falsePosProb * 1000;
  const trueNeg1000 = (1 - pD) * (1 - pFpr) * 1000;
  return {
    prevPct,
    sensPct,
    fprPct,
    pPos,
    posterior,
    posteriorPct: posterior * 100,
    truePos1000,
    falseNeg1000,
    falsePos1000,
    trueNeg1000,
  };
}

export function computeBinomialDist(nIn, pPctIn) {
  const rawN = Number(nIn);
  const rawP = Number(pPctIn);
  const n = Number.isFinite(rawN) ? Math.max(2, Math.min(14, Math.round(rawN))) : 10;
  const pPct = Number.isFinite(rawP) ? Math.max(10, Math.min(90, Math.round(rawP / 5) * 5)) : 50;
  const p = pPct / 100;
  const binom = (nn, kk) => {
    let res = 1;
    for (let i = 1; i <= kk; i++) res = (res * (nn - i + 1)) / i;
    return Math.round(res);
  };
  const probs = [];
  let maxProb = 0;
  let modeK = 0;
  for (let k = 0; k <= n; k++) {
    const prob = binom(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    if (prob > maxProb) {
      maxProb = prob;
      modeK = k;
    }
    probs.push({ k, prob });
  }
  const mean = n * p;
  const variance = n * p * (1 - p);
  const std = Math.sqrt(variance);
  return { n, pPct, p, probs, maxProb, modeK, mean, variance, std };
}

export function computeHyperbolaAsymptotes(aIn, bIn, cIn) {
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const rawC = Number(cIn);
  const a = Number.isFinite(rawA) ? Math.max(-4, Math.min(4, Math.round(rawA))) : 2;
  const b = Number.isFinite(rawB) ? Math.max(-6, Math.min(6, Math.round(rawB))) : 1;
  const c = Number.isFinite(rawC) ? Math.max(-3, Math.min(3, Math.round(rawC))) : 1;
  const residue = a * c + b;
  const isDegenerate = residue === 0;
  const horiz = a;
  const vert = c;
  const evalAt = (x) => (a * x + b) / (x - c);
  return { a, b, c, residue, isDegenerate, horiz, vert, evalAt };
}

export function computeChainRule(aIn, bIn, nIn, x0In) {
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const rawN = Number(nIn);
  const rawX0 = Number(x0In);
  const a = Number.isFinite(rawA) ? Math.max(-3, Math.min(3, Math.round(rawA))) : 2;
  const b = Number.isFinite(rawB) ? Math.max(-4, Math.min(4, Math.round(rawB))) : 1;
  const n = Number.isFinite(rawN) ? Math.max(2, Math.min(4, Math.round(rawN))) : 3;
  const x0 = Number.isFinite(rawX0) ? Math.max(-2, Math.min(2, Math.round(rawX0))) : 1;
  const u = a * x0 + b;
  const y = Math.pow(u, n);
  const duDx = a;
  const dyDu = n * Math.pow(u, n - 1);
  const dyDx = dyDu * duDx;
  return { a, b, n, x0, u, y, duDx, dyDu, dyDx };
}

export function computeCubicAnalysis(aIn, bIn) {
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const a = Number.isFinite(rawA) ? Math.max(0, Math.min(4, Math.round(rawA * 2) / 2)) : 1;
  const b = Number.isFinite(rawB) ? Math.max(-3, Math.min(3, Math.round(rawB))) : 0;
  const hasExtrema = a > 0;
  const critX = Math.sqrt(a);
  const localMax = hasExtrema ? { x: -critX, y: b + 2 * a * critX } : null;
  const localMin = hasExtrema ? { x: critX, y: b - 2 * a * critX } : null;
  const inflection = { x: 0, y: b };
  const evalAt = (x) => x * x * x - 3 * a * x + b;
  return { a, b, hasExtrema, critX, localMax, localMin, inflection, evalAt };
}

export function computeAntiderivativeFamily(aIn, bIn, cIn) {
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const rawC = Number(cIn);
  const a = Number.isFinite(rawA) ? Math.max(-3, Math.min(3, Math.round(rawA))) : 3;
  const b = Number.isFinite(rawB) ? Math.max(-4, Math.min(4, Math.round(rawB))) : 0;
  const c = Number.isFinite(rawC) ? Math.max(-4, Math.min(4, Math.round(rawC))) : 0;
  const evalF = (x, cVal = c) => (a / 3) * x * x * x + (b / 2) * x * x + cVal;
  const slopeAt1 = a + b;
  const valueAt1 = evalF(1, c);
  return { a, b, c, slopeAt1, valueAt1, evalF };
}

export function computePSeries(pIn, nIn) {
  const rawP = Number(pIn);
  const rawN = Number(nIn);
  const p = Number.isFinite(rawP) ? Math.max(0.5, Math.min(3, Math.round(rawP * 2) / 2)) : 2;
  const n = Number.isFinite(rawN) ? Math.max(4, Math.min(30, Math.round(rawN))) : 16;
  const partialSums = [];
  let sum = 0;
  for (let k = 1; k <= n; k++) {
    sum += 1 / Math.pow(k, p);
    partialSums.push({ k, sum });
  }
  const converges = p > 1;
  const knownLimits = {
    1.5: 2.612375,
    2: (Math.PI * Math.PI) / 6,
    2.5: 1.341487,
    3: 1.202057,
  };
  const limitApprox = converges ? knownLimits[p] ?? null : null;
  return { p, n, partialSums, sum, converges, limitApprox };
}

export function computeMvtCubic(aIn, bIn) {
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const a = Number.isFinite(rawA) ? Math.max(0, Math.min(1.5, Math.round(rawA * 2) / 2)) : 0;
  const bMin = Math.min(2.5, a + 0.5);
  const b = Number.isFinite(rawB) ? Math.max(bMin, Math.min(2.5, Math.round(rawB * 2) / 2)) : Math.max(bMin, 2);
  const fa = a * a * a;
  const fb = b * b * b;
  const secantSlope = (fb - fa) / (b - a);
  const c = Math.sqrt(secantSlope / 3);
  const fc = c * c * c;
  return { a, b, fa, fb, secantSlope, c, fc };
}

export function computeTaylorApprox(fnIn, degreeIn, xEvalIn) {
  const fnName = fnIn === 'exp' ? 'exp' : 'sin';
  const rawDeg = Number(degreeIn);
  const rawX = Number(xEvalIn);
  const degree = Number.isFinite(rawDeg) ? Math.max(1, Math.min(7, Math.round(rawDeg))) : 3;
  const xEval = Number.isFinite(rawX) ? Math.max(-3, Math.min(3, Math.round(rawX * 2) / 2)) : 1.5;

  const evalPoly = (x) => {
    let total = 0;
    let fact = 1;
    for (let k = 0; k <= degree; k++) {
      if (k > 0) fact *= k;
      if (fnName === 'exp') {
        total += Math.pow(x, k) / fact;
      } else if (k % 2 === 1) {
        const sign = ((k - 1) / 2) % 2 === 0 ? 1 : -1;
        total += (sign * Math.pow(x, k)) / fact;
      }
    }
    return total;
  };

  const trueVal = fnName === 'exp' ? Math.exp(xEval) : Math.sin(xEval);
  const approxVal = evalPoly(xEval);
  const error = Math.abs(trueVal - approxVal);
  return { fnName, degree, xEval, trueVal, approxVal, error, evalPoly };
}

export function computeVolumeRevolution(shapeIn, rIn, hIn, nIn) {
  const shape = shapeIn === 'paraboloid' ? 'paraboloid' : 'cone';
  const rawR = Number(rIn);
  const rawH = Number(hIn);
  const rawN = Number(nIn);
  const r = Number.isFinite(rawR) ? Math.max(1, Math.min(5, Math.round(rawR))) : 3;
  const h = Number.isFinite(rawH) ? Math.max(2, Math.min(8, Math.round(rawH))) : 6;
  const n = Number.isFinite(rawN) ? Math.max(3, Math.min(16, Math.round(rawN))) : 8;

  const radiusAt = (x) => (shape === 'cone' ? (r / h) * x : r * Math.sqrt(x / h));
  const dx = h / n;
  let approxCoeff = 0;
  const disks = [];
  for (let i = 0; i < n; i++) {
    const xMid = (i + 0.5) * dx;
    const rad = radiusAt(xMid);
    approxCoeff += rad * rad * dx;
    disks.push({ xStart: i * dx, xMid, rad });
  }
  const exactCoeff = shape === 'cone' ? (r * r * h) / 3 : (r * r * h) / 2;
  const approxVol = Math.PI * approxCoeff;
  const exactVol = Math.PI * exactCoeff;
  const errorPct = (Math.abs(approxVol - exactVol) / exactVol) * 100;
  return { shape, r, h, n, approxCoeff, exactCoeff, approxVol, exactVol, errorPct, disks, radiusAt };
}

export function computeInclusionExclusion(nIn, aIn, bIn, cIn) {
  const rawN = Number(nIn);
  const rawA = Number(aIn);
  const rawB = Number(bIn);
  const rawC = Number(cIn);
  const N = Number.isFinite(rawN) ? Math.max(12, Math.min(300, Math.round(rawN))) : 60;
  const a = Number.isFinite(rawA) ? Math.max(2, Math.min(12, Math.round(rawA))) : 2;
  const b = Number.isFinite(rawB) ? Math.max(2, Math.min(12, Math.round(rawB))) : 3;
  const c = Number.isFinite(rawC) ? Math.max(2, Math.min(12, Math.round(rawC))) : 5;
  const lcm2 = (x, y) => (x / gcd(x, y)) * y;
  const abLcm = lcm2(a, b);
  const acLcm = lcm2(a, c);
  const bcLcm = lcm2(b, c);
  const abcLcm = lcm2(abLcm, c);

  const countA = Math.floor(N / a);
  const countB = Math.floor(N / b);
  const countC = Math.floor(N / c);
  const countAB = Math.floor(N / abLcm);
  const countAC = Math.floor(N / acLcm);
  const countBC = Math.floor(N / bcLcm);
  const countABC = Math.floor(N / abcLcm);

  const unionCount = countA + countB + countC - countAB - countAC - countBC + countABC;
  const outside = N - unionCount;
  const onlyAB = countAB - countABC;
  const onlyAC = countAC - countABC;
  const onlyBC = countBC - countABC;
  const onlyA = countA - onlyAB - onlyAC - countABC;
  const onlyB = countB - onlyAB - onlyBC - countABC;
  const onlyC = countC - onlyAC - onlyBC - countABC;
  return {
    N,
    a,
    b,
    c,
    countA,
    countB,
    countC,
    countAB,
    countAC,
    countBC,
    countABC,
    unionCount,
    outside,
    onlyA,
    onlyB,
    onlyC,
    onlyAB,
    onlyAC,
    onlyBC,
  };
}

export function computeFibonacciRecurrence(a0In, a1In, nIn) {
  const raw0 = Number(a0In);
  const raw1 = Number(a1In);
  const rawN = Number(nIn);
  const a0 = Number.isFinite(raw0) ? Math.max(0, Math.min(10, Math.round(raw0))) : 0;
  const a1 = Number.isFinite(raw1) ? Math.max(1, Math.min(10, Math.round(raw1))) : 1;
  const n = Number.isFinite(rawN) ? Math.max(5, Math.min(16, Math.round(rawN))) : 10;
  const terms = [a0, a1];
  for (let k = 2; k <= n; k++) {
    terms.push(terms[k - 1] + terms[k - 2]);
  }
  const ratios = [];
  for (let k = 2; k <= n; k++) {
    if (terms[k - 1] > 0) {
      ratios.push({ k, ratio: terms[k] / terms[k - 1] });
    }
  }
  const phi = (1 + Math.sqrt(5)) / 2;
  const lastVal = terms[n];
  const lastRatio = ratios.length > 0 ? ratios[ratios.length - 1].ratio : phi;
  const ratioError = Math.abs(lastRatio - phi);
  return { a0, a1, n, terms, ratios, phi, lastVal, lastRatio, ratioError };
}

export function computeNormalProb(z1In, z2In) {
  const raw1 = Number(z1In);
  const raw2 = Number(z2In);
  const c1 = Number.isFinite(raw1) ? Math.max(-3.5, Math.min(3.5, Math.round(raw1 * 2) / 2)) : -1;
  const c2 = Number.isFinite(raw2) ? Math.max(-3.5, Math.min(3.5, Math.round(raw2 * 2) / 2)) : 1;
  const z1 = Math.min(c1, c2);
  const z2 = Math.max(c1, c2);

  // Abramowitz & Stegun 7.1.26 erf approximation (< 1.5e-7 error)
  const erf = (x) => {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const poly =
      (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) *
      Math.exp(-ax * ax);
    return sign * (1 - poly);
  };
  const normalCdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  const pdfAt = (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);

  const phi1 = normalCdf(z1);
  const phi2 = normalCdf(z2);
  const prob = Math.max(0, phi2 - phi1);
  return {
    z1,
    z2,
    phi1,
    phi2,
    prob,
    probPct: prob * 100,
    leftTailPct: phi1 * 100,
    rightTailPct: (1 - phi2) * 100,
    pdfAt,
  };
}

export function computeChebyshevBound(pPctIn, nIn, kIn) {
  const rawP = Number(pPctIn);
  const rawN = Number(nIn);
  const rawK = Number(kIn);
  const pPct = Number.isFinite(rawP) ? Math.max(10, Math.min(90, Math.round(rawP))) : 50;
  const n = Number.isFinite(rawN) ? Math.max(20, Math.min(400, Math.round(rawN))) : 160;
  const k = Number.isFinite(rawK) ? Math.max(1.5, Math.min(4, Math.round(rawK * 2) / 2)) : 2;
  const p = pPct / 100;
  const tailBound = 1 / (k * k);
  const insideMin = 1 - tailBound;
  const se = Math.sqrt((p * (1 - p)) / n);
  const halfWidth = k * se;

  // Deterministic LCG Bernoulli sequence so tests and UI match reproducibly
  let seed = (pPct * 9301 + 49297) % 233280;
  let successes = 0;
  const runningFreqs = [];
  const stride = Math.max(1, Math.floor(n / 60));
  for (let step = 1; step <= n; step++) {
    seed = (seed * 9301 + 49297) % 233280;
    const u = seed / 233280;
    if (u < p) successes++;
    if (step === 1 || step % stride === 0 || step === n) {
      const band = k * Math.sqrt((p * (1 - p)) / step);
      runningFreqs.push({
        step,
        freq: successes / step,
        lo: Math.max(0, p - band),
        hi: Math.min(1, p + band),
      });
    }
  }
  const finalFreq = successes / n;
  const deviation = Math.abs(finalFreq - p);
  return {
    pPct,
    p,
    n,
    k,
    tailBound,
    insideMin,
    insideMinPct: insideMin * 100,
    se,
    halfWidth,
    finalFreq,
    deviation,
    runningFreqs,
  };
}

export function computeHornerDivision(bIn, dIn, eIn, cIn) {
  const rawB = Number(bIn);
  const rawD = Number(dIn);
  const rawE = Number(eIn);
  const rawC = Number(cIn);
  const b = Number.isFinite(rawB) ? Math.max(-12, Math.min(12, Math.round(rawB))) : -6;
  const d = Number.isFinite(rawD) ? Math.max(-12, Math.min(12, Math.round(rawD))) : 11;
  const e = Number.isFinite(rawE) ? Math.max(-12, Math.min(12, Math.round(rawE))) : -6;
  const c = Number.isFinite(rawC) ? Math.max(-5, Math.min(5, Math.round(rawC * 2) / 2)) : 1;

  const b3 = 1;
  const m2 = c * b3;
  const b2 = b + m2;
  const m1 = c * b2;
  const b1 = d + m1;
  const m0 = c * b1;
  const remainder = e + m0;
  const isRoot = Math.abs(remainder) < 1e-9;
  const evalAt = (x) => ((x + b) * x + d) * x + e;

  return {
    coeffs: [1, b, d, e],
    c,
    muls: [0, m2, m1, m0],
    quotient: [b3, b2, b1],
    remainder,
    isRoot,
    evalAt,
  };
}

export function computeVectorSpan(x1In, y1In, x2In, y2In, wxIn, wyIn) {
  const clamp = (v, fb) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-5, Math.min(5, Math.round(n))) : fb;
  };
  const x1 = clamp(x1In, 2);
  const y1 = clamp(y1In, 1);
  const x2 = clamp(x2In, 1);
  const y2 = clamp(y2In, 3);
  const wx = clamp(wxIn, 5);
  const wy = clamp(wyIn, 5);

  const det = x1 * y2 - x2 * y1;
  const isBasis = Math.abs(det) > 1e-9;
  const alpha = isBasis ? (wx * y2 - x2 * wy) / det : null;
  const beta = isBasis ? (x1 * wy - wx * y1) / det : null;
  const isZeroV1 = x1 === 0 && y1 === 0;
  const isZeroV2 = x2 === 0 && y2 === 0;
  const spanDim = isBasis ? 2 : isZeroV1 && isZeroV2 ? 0 : 1;

  return {
    v1: { x: x1, y: y1 },
    v2: { x: x2, y: y2 },
    w: { x: wx, y: wy },
    det,
    isBasis,
    spanDim,
    alpha,
    beta,
  };
}

export function computeGramSchmidt2D(x1In, y1In, x2In, y2In) {
  const clamp = (v, fb) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-5, Math.min(5, Math.round(n))) : fb;
  };
  const x1 = clamp(x1In, 3);
  const y1 = clamp(y1In, 1);
  const x2 = clamp(x2In, 1);
  const y2 = clamp(y2In, 3);

  const norm1Sq = x1 * x1 + y1 * y1;
  const norm1 = Math.sqrt(norm1Sq);
  const dot12 = x1 * x2 + y1 * y2;
  const projCoeff = norm1Sq > 1e-9 ? dot12 / norm1Sq : 0;
  const proj = { x: projCoeff * x1, y: projCoeff * y1 };
  const u1 = { x: x1, y: y1 };
  const u2 = { x: x2 - proj.x, y: y2 - proj.y };
  const norm2 = Math.hypot(u2.x, u2.y);
  const isIndependent = norm1 > 1e-9 && norm2 > 1e-9;
  const e1 = norm1 > 1e-9 ? { x: u1.x / norm1, y: u1.y / norm1 } : { x: 0, y: 0 };
  const e2 = isIndependent ? { x: u2.x / norm2, y: u2.y / norm2 } : { x: 0, y: 0 };
  const dotCheck = u1.x * u2.x + u1.y * u2.y;

  return {
    v1: { x: x1, y: y1 },
    v2: { x: x2, y: y2 },
    u1,
    u2,
    proj,
    projCoeff,
    norm1,
    norm2,
    e1,
    e2,
    isIndependent,
    dotCheck,
  };
}

export function computeQuadraticForm(aIn, bIn, cIn) {
  const clamp = (v, fb) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-5, Math.min(5, Math.round(n))) : fb;
  };
  const a = clamp(aIn, 2);
  const b = clamp(bIn, 1);
  const c = clamp(cIn, 2);

  const d1 = a;
  const d2 = a * c - b * b;
  const trace = a + c;
  const disc = Math.sqrt((a - c) * (a - c) + 4 * b * b);
  const lambda1 = (trace + disc) / 2;
  const lambda2 = (trace - disc) / 2;
  const angleRad = Math.abs(b) < 1e-9 && a === c ? 0 : 0.5 * Math.atan2(2 * b, a - c);
  const angleDeg = (angleRad * 180) / Math.PI;

  let kind = 'indefinite';
  if (a === 0 && b === 0 && c === 0) {
    kind = 'zero';
  } else if (d1 > 0 && d2 > 0) {
    kind = 'pos-def';
  } else if (d1 < 0 && d2 > 0) {
    kind = 'neg-def';
  } else if (d2 < 0) {
    kind = 'indefinite';
  } else if (trace > 0) {
    kind = 'pos-semi';
  } else {
    kind = 'neg-semi';
  }

  return {
    a,
    b,
    c,
    d1,
    d2,
    trace,
    lambda1,
    lambda2,
    angleRad,
    angleDeg,
    kind,
  };
}

export function computeImproperPIntegral(pIn, bIn) {
  const pRaw = Number(pIn);
  const bRaw = Number(bIn);
  const p = Number.isFinite(pRaw) ? Math.max(0.4, Math.min(3.5, Math.round(pRaw * 10) / 10)) : 2.0;
  const b = Number.isFinite(bRaw) ? Math.max(1.5, Math.min(16, Math.round(bRaw * 10) / 10)) : 6.0;
  const converges = p > 1.0001;
  const partialArea = Math.abs(p - 1) < 1e-4 ? Math.log(b) : (1 - Math.pow(b, 1 - p)) / (p - 1);
  const limitArea = converges ? 1 / (p - 1) : Infinity;
  const partialVol = Math.PI * partialArea;
  const limitVol = converges ? Math.PI * limitArea : Infinity;
  const tailArea = converges ? Math.max(0, limitArea - partialArea) : Infinity;
  const radiusAt = (x) => Math.pow(Math.max(1, x), -p / 2);

  return {
    p,
    b,
    converges,
    partialArea,
    limitArea,
    partialVol,
    limitVol,
    tailArea,
    radiusAt,
  };
}

export function computeOdeSolution(modelIn, kIn, y0In) {
  const validModels = ['exp', 'logistic', 'cooling'];
  const model = validModels.includes(modelIn) ? modelIn : 'logistic';
  const kRaw = Number(kIn);
  const y0Raw = Number(y0In);
  const k = Number.isFinite(kRaw) ? Math.max(-1.4, Math.min(1.8, Math.round(kRaw * 10) / 10)) : 0.8;
  const y0 = Number.isFinite(y0Raw) ? Math.max(0.2, Math.min(3.8, Math.round(y0Raw * 10) / 10)) : 0.6;
  const kPos = Math.max(0.2, Math.abs(k));
  const K = 4;
  const Tenv = 1;

  const slopeAt = (t, y) => {
    if (model === 'exp') return k * y;
    if (model === 'cooling') return -kPos * (y - Tenv);
    return kPos * y * (1 - y / K);
  };

  const exactAt = (t) => {
    if (model === 'exp') return y0 * Math.exp(k * t);
    if (model === 'cooling') return Tenv + (y0 - Tenv) * Math.exp(-kPos * t);
    return (K * y0) / (y0 + (K - y0) * Math.exp(-kPos * t));
  };

  const steps = 10;
  const tMax = 4;
  const h = tMax / steps;
  const eulerPts = [{ t: 0, y: y0 }];
  let curY = y0;
  for (let i = 1; i <= steps; i++) {
    const tPrev = (i - 1) * h;
    curY = curY + h * slopeAt(tPrev, curY);
    eulerPts.push({ t: i * h, y: curY });
  }

  const exactAt4 = exactAt(tMax);
  const eulerAt4 = eulerPts[eulerPts.length - 1].y;
  const eulerErr = Math.abs(exactAt4 - eulerAt4);

  return {
    model,
    k,
    kPos,
    y0,
    K,
    Tenv,
    tMax,
    h,
    slopeAt,
    exactAt,
    eulerPts,
    exactAt4,
    eulerAt4,
    eulerErr,
  };
}

export function computeSurfaceGradient(surfaceIn, x0In, y0In) {
  const validSurfaces = ['paraboloid', 'saddle', 'gaussian', 'wave'];
  const surface = validSurfaces.includes(surfaceIn) ? surfaceIn : 'paraboloid';
  const clampCoord = (v, fb) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-1.8, Math.min(1.8, Math.round(n * 10) / 10)) : fb;
  };
  const x0 = clampCoord(x0In, 0.8);
  const y0 = clampCoord(y0In, 0.6);

  const fn = (x, y) => {
    if (surface === 'saddle') return 0.5 * (x * x - y * y);
    if (surface === 'gaussian') return 2.4 * Math.exp(-0.45 * (x * x + y * y));
    if (surface === 'wave') return Math.sin(1.3 * x) * Math.cos(1.3 * y);
    return 0.5 * (x * x + y * y);
  };

  const grad = (x, y) => {
    if (surface === 'saddle') return { fx: x, fy: -y };
    if (surface === 'gaussian') {
      const val = 2.4 * Math.exp(-0.45 * (x * x + y * y));
      return { fx: -0.9 * x * val, fy: -0.9 * y * val };
    }
    if (surface === 'wave') {
      return {
        fx: 1.3 * Math.cos(1.3 * x) * Math.cos(1.3 * y),
        fy: -1.3 * Math.sin(1.3 * x) * Math.sin(1.3 * y),
      };
    }
    return { fx: x, fy: y };
  };

  const z0 = fn(x0, y0);
  const { fx, fy } = grad(x0, y0);
  const gradMag = Math.hypot(fx, fy);
  const angleDeg = (Math.atan2(fy, fx) * 180) / Math.PI;

  return {
    surface,
    x0,
    y0,
    z0,
    fx,
    fy,
    gradMag,
    angleDeg,
    fn,
    grad,
  };
}

export function computeFourierWave(waveIn, harmonicsIn) {
  const validWaves = ['square', 'sawtooth', 'triangle'];
  const wave = validWaves.includes(waveIn) ? waveIn : 'square';
  const nRaw = Number(harmonicsIn);
  const harmonics = Number.isFinite(nRaw) ? Math.max(1, Math.min(15, Math.round(nRaw))) : 5;

  const terms = [];
  if (wave === 'square') {
    for (let i = 0; i < harmonics; i++) {
      const k = 2 * i + 1;
      terms.push({ k, amp: 4 / (Math.PI * k) });
    }
  } else if (wave === 'sawtooth') {
    for (let i = 1; i <= harmonics; i++) {
      const sign = i % 2 === 1 ? 1 : -1;
      terms.push({ k: i, amp: (2 * sign) / (Math.PI * i) });
    }
  } else {
    for (let i = 0; i < harmonics; i++) {
      const k = 2 * i + 1;
      const sign = i % 2 === 0 ? 1 : -1;
      terms.push({ k, amp: (8 * sign) / (Math.PI * Math.PI * k * k) });
    }
  }

  const evalAt = (theta) => {
    let sum = 0;
    for (let i = 0; i < terms.length; i++) {
      sum += terms[i].amp * Math.sin(terms[i].k * theta);
    }
    return sum;
  };

  const targetAt = (theta) => {
    let t = ((theta + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (wave === 'square') return t >= 0 ? 1 : -1;
    if (wave === 'sawtooth') return t / Math.PI;
    // Triangle wave peaking at +1 at pi/2 and -1 at -pi/2
    if (t >= -Math.PI / 2 && t <= Math.PI / 2) return (2 * t) / Math.PI;
    return t > Math.PI / 2 ? 2 - (2 * t) / Math.PI : -2 - (2 * t) / Math.PI;
  };

  // Parseval energy fraction: sum(amp^2 / 2) / totalEnergy
  const partialEnergy = terms.reduce((acc, item) => acc + 0.5 * item.amp * item.amp, 0);
  const totalEnergy = wave === 'square' ? 1 : wave === 'sawtooth' ? 1 / 3 : 1 / 3;
  const energyPct = Math.min(100, (partialEnergy / totalEnergy) * 100);

  return {
    wave,
    harmonics,
    terms,
    evalAt,
    targetAt,
    energyPct,
  };
}

export function renderExtraInteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'distributive-grid') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="distributive-grid">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-dist-a" value="3" min="1" max="6" /></label>
          <label class="mm-field">b = <input type="number" id="mm-dist-b" value="4" min="1" max="7" /></label>
          <label class="mm-field">c = <input type="number" id="mm-dist-c" value="2" min="1" max="7" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-dist="3,4,2">3 · (4 + 2)</button>
            <button type="button" class="mm-preset-btn" data-dist="4,5,3">4 · (5 + 3)</button>
            <button type="button" class="mm-preset-btn" data-dist="5,6,4">5 · (6 + 4)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-dist-formula"></div>
          <div class="mm-peano-note" id="mm-dist-note"></div>
          <div class="mm-dist-board" id="mm-dist-board"></div>
        </div>
      </div>
    `;
  }

  if (type === 'fraction-bar') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="fraction-bar">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-frac-a" value="2" min="1" max="12" /></label>
          <label class="mm-field">b = <input type="number" id="mm-frac-b" value="3" min="2" max="12" /></label>
          <label class="mm-field">k = <input type="number" id="mm-frac-k" value="2" min="1" max="5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-frac="1,2,3">1/2 × 3</button>
            <button type="button" class="mm-preset-btn" data-frac="2,3,2">2/3 × 2</button>
            <button type="button" class="mm-preset-btn" data-frac="3,4,3">3/4 × 3</button>
            <button type="button" class="mm-preset-btn" data-frac="4,6,2">4/6 × 2</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-frac-formula"></div>
          <div class="mm-peano-note" id="mm-frac-note"></div>
          <div class="mm-frac-bars" id="mm-frac-bars"></div>
        </div>
      </div>
    `;
  }

  if (type === 'triangle-angles') {
    const lblPresets = isBg ? 'Триъгълници:' : 'Triangles:';
    const lblEqui = isBg ? 'Равностранен' : 'Equilateral';
    const lblRight = isBg ? 'Правоъгълен' : 'Right';
    const lblObtuse = isBg ? 'Тъпоъгълен' : 'Obtuse';
    return `
      <div class="mm-lab" data-lab="triangle-angles">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">&alpha; = <input type="number" id="mm-tri-b" value="55" min="20" max="130" />&deg;</label>
          <label class="mm-field">&beta; = <input type="number" id="mm-tri-g" value="65" min="20" max="130" />&deg;</label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-tri="60,60">${escapeHtml(lblEqui)}</button>
            <button type="button" class="mm-preset-btn" data-tri="30,60">${escapeHtml(lblRight)}</button>
            <button type="button" class="mm-preset-btn" data-tri="30,30">${escapeHtml(lblObtuse)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-tri-formula"></div>
          <div class="mm-peano-note" id="mm-tri-note"></div>
          <div class="mm-geo-stage" id="mm-tri-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'pythagoras-lab') {
    const lblPresets = isBg ? 'Тройки:' : 'Triples:';
    return `
      <div class="mm-lab" data-lab="pythagoras-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-pyth-a" value="3" min="1" max="15" /></label>
          <label class="mm-field">b = <input type="number" id="mm-pyth-b" value="4" min="1" max="15" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-pyth="3,4">3, 4, 5</button>
            <button type="button" class="mm-preset-btn" data-pyth="5,12">5, 12, 13</button>
            <button type="button" class="mm-preset-btn" data-pyth="6,8">6, 8, 10</button>
            <button type="button" class="mm-preset-btn" data-pyth="1,1">1, 1, &radic;2</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pyth-formula"></div>
          <div class="mm-peano-note" id="mm-pyth-note"></div>
          <div class="mm-geo-stage" id="mm-pyth-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'sieve-primes') {
    const lblPrev = isBg ? 'Назад' : 'Back';
    const lblNext = isBg ? 'Следваща стъпка' : 'Next step';
    const lblReset = isBg ? 'Отначало' : 'Reset';
    return `
      <div class="mm-lab" data-lab="sieve-primes">
        ${headerHtml}
        <div class="mm-lab-controls mm-step-controls">
          <div class="mm-btn-pair">
            <button type="button" class="mm-btn" id="mm-sieve-prev">&larr; ${escapeHtml(lblPrev)}</button>
            <button type="button" class="mm-btn" id="mm-sieve-next">${escapeHtml(lblNext)} &rarr;</button>
          </div>
          <button type="button" class="mm-btn mm-btn-reset" id="mm-sieve-reset">${escapeHtml(lblReset)}</button>
        </div>
        <div class="mm-lab-display">
          <div id="mm-sieve-status"></div>
          <div class="mm-sieve-grid" id="mm-sieve-grid" role="group" aria-label="2..50"></div>
          <div class="mm-sieve-factor-card" id="mm-sieve-factor"></div>
        </div>
      </div>
    `;
  }

  if (type === 'signed-number-line') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblAdd = isBg ? 'Събиране (a + b)' : 'Addition (a + b)';
    const lblMul = isBg ? 'Умножение (a · b)' : 'Multiplication (a · b)';
    return `
      <div class="mm-lab" data-lab="signed-number-line">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-neg-a" value="-2" min="-6" max="6" /></label>
          <label class="mm-field">b = <input type="number" id="mm-neg-b" value="-3" min="-6" max="6" /></label>
          <div class="mm-mode-group" role="group" aria-label="Operation">
            <button type="button" class="mm-mode-btn" data-neg-mode="add">${escapeHtml(lblAdd)}</button>
            <button type="button" class="mm-mode-btn is-active" data-neg-mode="mul">${escapeHtml(lblMul)}</button>
          </div>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-neg="-3,5,add">-3 + 5</button>
            <button type="button" class="mm-preset-btn" data-neg="2,-6,add">2 + (-6)</button>
            <button type="button" class="mm-preset-btn" data-neg="-2,3,mul">(-2) · 3</button>
            <button type="button" class="mm-preset-btn" data-neg="-2,-3,mul">(-2) · (-3)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-neg-formula"></div>
          <div class="mm-peano-note" id="mm-neg-note"></div>
          <div class="mm-geo-stage" id="mm-neg-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'decimal-expander') {
    const lblPresets = isBg ? 'Дроби:' : 'Fractions:';
    return `
      <div class="mm-lab" data-lab="decimal-expander">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-dec-a" value="1" min="1" max="20" /></label>
          <label class="mm-field">b = <input type="number" id="mm-dec-b" value="7" min="2" max="16" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-dec="1,4">1/4</button>
            <button type="button" class="mm-preset-btn" data-dec="1,3">1/3</button>
            <button type="button" class="mm-preset-btn" data-dec="1,7">1/7</button>
            <button type="button" class="mm-preset-btn" data-dec="5,6">5/6</button>
            <button type="button" class="mm-preset-btn" data-dec="3,8">3/8</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-dec-formula"></div>
          <div class="mm-peano-note" id="mm-dec-note"></div>
          <div class="mm-dec-chain" id="mm-dec-chain"></div>
        </div>
      </div>
    `;
  }

  if (type === 'sqrt2-approximator') {
    const lblPresets = isBg ? 'Приближения:' : 'Approximations:';
    return `
      <div class="mm-lab" data-lab="sqrt2-approximator">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">p = <input type="number" id="mm-sq2-p" value="17" min="1" max="200" /></label>
          <label class="mm-field">q = <input type="number" id="mm-sq2-q" value="12" min="1" max="150" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-sq2="3,2">3/2</button>
            <button type="button" class="mm-preset-btn" data-sq2="7,5">7/5</button>
            <button type="button" class="mm-preset-btn" data-sq2="17,12">17/12</button>
            <button type="button" class="mm-preset-btn" data-sq2="41,29">41/29</button>
            <button type="button" class="mm-preset-btn" data-sq2="99,70">99/70</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-sq2-formula"></div>
          <div class="mm-peano-note" id="mm-sq2-note"></div>
          <div class="mm-geo-stage" id="mm-sq2-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'power-ladder') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="power-ladder">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-pow-a" value="2" min="2" max="10" /></label>
          <label class="mm-field">m = <input type="number" id="mm-pow-m" value="3" min="-2" max="4" /></label>
          <label class="mm-field">n = <input type="number" id="mm-pow-n" value="-1" min="-2" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-pow="2,3,1">2³ · 2¹</button>
            <button type="button" class="mm-preset-btn" data-pow="2,3,-1">2³ · 2⁻¹</button>
            <button type="button" class="mm-preset-btn" data-pow="3,2,-2">3² · 3⁻²</button>
            <button type="button" class="mm-preset-btn" data-pow="5,2,-1">5² · 5⁻¹</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pow-formula"></div>
          <div class="mm-peano-note" id="mm-pow-note"></div>
          <div class="mm-power-ladder" id="mm-pow-ladder"></div>
        </div>
      </div>
    `;
  }

  if (type === 'euclid-gcd-lab') {
    const lblPresets = isBg ? 'Двойки:' : 'Pairs:';
    return `
      <div class="mm-lab" data-lab="euclid-gcd-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-euc-a" value="252" min="1" max="5000" /></label>
          <label class="mm-field">b = <input type="number" id="mm-euc-b" value="105" min="1" max="5000" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-euc="252,105">252, 105</button>
            <button type="button" class="mm-preset-btn" data-euc="1071,462">1071, 462</button>
            <button type="button" class="mm-preset-btn" data-euc="48,18">48, 18</button>
            <button type="button" class="mm-preset-btn" data-euc="89,55">89, 55</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-euc-formula"></div>
          <div class="mm-peano-note" id="mm-euc-note"></div>
          <div class="mm-euc-steps" id="mm-euc-steps"></div>
        </div>
      </div>
    `;
  }

  if (type === 'logarithm-scale') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="logarithm-scale">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-log-a" value="2" min="2" max="10" /></label>
          <label class="mm-field">m = <input type="number" id="mm-log-m" value="2" min="0" max="4" /></label>
          <label class="mm-field">n = <input type="number" id="mm-log-n" value="3" min="0" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-log="2,2,3">log₂(4 · 8)</button>
            <button type="button" class="mm-preset-btn" data-log="3,1,2">log₃(3 · 9)</button>
            <button type="button" class="mm-preset-btn" data-log="10,1,2">log₁₀(10 · 100)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-log-formula"></div>
          <div class="mm-peano-note" id="mm-log-note"></div>
          <div class="mm-geo-stage" id="mm-log-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'archimedes-circle-lab') {
    const lblPresets = isBg ? 'Многоъгълник:' : 'Polygon:';
    return `
      <div class="mm-lab" data-lab="archimedes-circle-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">n = <input type="number" id="mm-arch-n" value="6" min="3" max="60" /></label>
          <label class="mm-field">r = <input type="number" id="mm-arch-r" value="5" min="1" max="20" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-arch="4,5">n = 4</button>
            <button type="button" class="mm-preset-btn" data-arch="6,5">n = 6</button>
            <button type="button" class="mm-preset-btn" data-arch="12,5">n = 12</button>
            <button type="button" class="mm-preset-btn" data-arch="24,5">n = 24</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-arch-formula"></div>
          <div class="mm-peano-note" id="mm-arch-note"></div>
          <div class="mm-geo-stage" id="mm-arch-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'linear-balance-lab') {
    const lblPresets = isBg ? 'Уравнения:' : 'Equations:';
    return `
      <div class="mm-lab" data-lab="linear-balance-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-lin-a" value="3" min="-20" max="20" /></label>
          <label class="mm-field">b = <input type="number" id="mm-lin-b" value="-7" min="-50" max="50" /></label>
          <label class="mm-field">c = <input type="number" id="mm-lin-c" value="11" min="-50" max="50" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-lin="3,-7,11">3x − 7 = 11</button>
            <button type="button" class="mm-preset-btn" data-lin="4,9,1">4x + 9 = 1</button>
            <button type="button" class="mm-preset-btn" data-lin="2,3,8">2x + 3 = 8</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-lin-formula"></div>
          <div class="mm-peano-note" id="mm-lin-note"></div>
          <div class="mm-geo-stage" id="mm-lin-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'similar-triangles-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="similar-triangles-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-sim-a" value="3" min="2" max="10" /></label>
          <label class="mm-field">b = <input type="number" id="mm-sim-b" value="4" min="2" max="10" /></label>
          <label class="mm-field">k = <input type="number" id="mm-sim-k" value="2" min="0.5" max="3.5" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-sim="3,4,1.5">k = 1.5</button>
            <button type="button" class="mm-preset-btn" data-sim="3,4,2">k = 2</button>
            <button type="button" class="mm-preset-btn" data-sim="3,4,3">k = 3</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-sim-formula"></div>
          <div class="mm-peano-note" id="mm-sim-note"></div>
          <div class="mm-geo-stage" id="mm-sim-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'coordinate-distance-lab') {
    const lblPresets = isBg ? 'Точки:' : 'Points:';
    return `
      <div class="mm-lab" data-lab="coordinate-distance-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">x₁ = <input type="number" id="mm-coord-x1" value="-2" min="-6" max="6" /></label>
          <label class="mm-field">y₁ = <input type="number" id="mm-coord-y1" value="-1" min="-6" max="6" /></label>
          <label class="mm-field">x₂ = <input type="number" id="mm-coord-x2" value="4" min="-6" max="6" /></label>
          <label class="mm-field">y₂ = <input type="number" id="mm-coord-y2" value="3" min="-6" max="6" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-coord="1,1,4,5">3-4-5</button>
            <button type="button" class="mm-preset-btn" data-coord="-3,-2,3,6">6-8-10</button>
            <button type="button" class="mm-preset-btn" data-coord="-2,3,4,-1">(-2,3)→(4,-1)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-coord-formula"></div>
          <div class="mm-peano-note" id="mm-coord-note"></div>
          <div class="mm-geo-stage" id="mm-coord-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quadratic-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    return `
      <div class="mm-lab" data-lab="quadratic-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-quad-a" value="1" min="-4" max="4" /></label>
          <label class="mm-field">b = <input type="number" id="mm-quad-b" value="-3" min="-8" max="8" /></label>
          <label class="mm-field">c = <input type="number" id="mm-quad-c" value="2" min="-8" max="8" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-quad="1,-3,2">D &gt; 0</button>
            <button type="button" class="mm-preset-btn" data-quad="1,-4,4">D = 0</button>
            <button type="button" class="mm-preset-btn" data-quad="1,0,2">D &lt; 0</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-quad-formula"></div>
          <div class="mm-peano-note" id="mm-quad-note"></div>
          <div class="mm-geo-stage" id="mm-quad-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'linear-system-lab') {
    const lblPresets = isBg ? 'Системи:' : 'Systems:';
    return `
      <div class="mm-lab" data-lab="linear-system-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a₁ = <input type="number" id="mm-sys-a1" value="1" min="-6" max="6" /></label>
          <label class="mm-field">b₁ = <input type="number" id="mm-sys-b1" value="1" min="-6" max="6" /></label>
          <label class="mm-field">c₁ = <input type="number" id="mm-sys-c1" value="5" min="-12" max="12" /></label>
          <label class="mm-field">a₂ = <input type="number" id="mm-sys-a2" value="1" min="-6" max="6" /></label>
          <label class="mm-field">b₂ = <input type="number" id="mm-sys-b2" value="-1" min="-6" max="6" /></label>
          <label class="mm-field">c₂ = <input type="number" id="mm-sys-c2" value="1" min="-12" max="12" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-sys="1,1,5,1,-1,1">${isBg ? '1 решение' : '1 solution'}</button>
            <button type="button" class="mm-preset-btn" data-sys="1,2,4,2,4,10">${isBg ? 'Успоредни' : 'Parallel'}</button>
            <button type="button" class="mm-preset-btn" data-sys="1,1,3,2,2,6">${isBg ? 'Съвпадат' : 'Coincide'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-sys-formula"></div>
          <div class="mm-peano-note" id="mm-sys-note"></div>
          <div class="mm-geo-stage" id="mm-sys-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'line-slope-lab') {
    const lblPresets = isBg ? 'Прави:' : 'Lines:';
    return `
      <div class="mm-lab" data-lab="line-slope-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">k = <input type="number" id="mm-line-k" value="2" min="-4" max="4" step="0.5" /></label>
          <label class="mm-field">n = <input type="number" id="mm-line-n" value="1" min="-5" max="5" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-line="2,1">y = 2x + 1</button>
            <button type="button" class="mm-preset-btn" data-line="-1,3">y = −x + 3</button>
            <button type="button" class="mm-preset-btn" data-line="0,2">y = 2</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-line-formula"></div>
          <div class="mm-peano-note" id="mm-line-note"></div>
          <div class="mm-geo-stage" id="mm-line-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'trig-triangle-lab') {
    const lblPresets = isBg ? 'Ъгли:' : 'Angles:';
    return `
      <div class="mm-lab" data-lab="trig-triangle-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">α (°) = <input type="number" id="mm-trig-a" value="30" min="10" max="80" step="5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-trig="30">30°</button>
            <button type="button" class="mm-preset-btn" data-trig="45">45°</button>
            <button type="button" class="mm-preset-btn" data-trig="60">60°</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-trig-formula"></div>
          <div class="mm-peano-note" id="mm-trig-note"></div>
          <div class="mm-geo-stage" id="mm-trig-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'pascal-combinatorics-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="pascal-combinatorics-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">n = <input type="number" id="mm-comb-n" value="5" min="1" max="7" /></label>
          <label class="mm-field">k = <input type="number" id="mm-comb-k" value="2" min="0" max="7" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-comb="5,2">C(5, 2)</button>
            <button type="button" class="mm-preset-btn" data-comb="6,3">C(6, 3)</button>
            <button type="button" class="mm-preset-btn" data-comb="7,3">C(7, 3)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-comb-formula"></div>
          <div class="mm-peano-note" id="mm-comb-note"></div>
          <div class="mm-geo-stage" id="mm-comb-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'dice-probability-lab') {
    const lblPresets = isBg ? 'Събития:' : 'Events:';
    return `
      <div class="mm-lab" data-lab="dice-probability-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${isBg ? 'Условие' : 'Condition'}
            <select id="mm-dice-mode">
              <option value="eq">${isBg ? 'сбор =' : 'sum ='}</option>
              <option value="ge">${isBg ? 'сбор ≥' : 'sum ≥'}</option>
              <option value="le">${isBg ? 'сбор ≤' : 'sum ≤'}</option>
            </select>
          </label>
          <label class="mm-field">s = <input type="number" id="mm-dice-s" value="7" min="2" max="12" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-dice="7,eq">s = 7</button>
            <button type="button" class="mm-preset-btn" data-dice="9,ge">s ≥ 9</button>
            <button type="button" class="mm-preset-btn" data-dice="4,le">s ≤ 4</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-dice-formula"></div>
          <div class="mm-peano-note" id="mm-dice-note"></div>
          <div class="mm-geo-stage" id="mm-dice-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'function-explorer-lab') {
    const lblPresets = isBg ? 'Параболи:' : 'Parabolas:';
    return `
      <div class="mm-lab" data-lab="function-explorer-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-fn-a" value="1" min="-3" max="3" step="0.5" /></label>
          <label class="mm-field">b = <input type="number" id="mm-fn-b" value="-2" min="-6" max="6" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-fn-c" value="-1" min="-6" max="6" step="1" /></label>
          <label class="mm-field">x₀ = <input type="number" id="mm-fn-x0" value="2" min="-4" max="4" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-fn="1,-2,-1,2">x² − 2x − 1</button>
            <button type="button" class="mm-preset-btn" data-fn="-1,2,3,2">−x² + 2x + 3</button>
            <button type="button" class="mm-preset-btn" data-fn="0.5,0,-2,2">0.5x² − 2</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-fn-formula"></div>
          <div class="mm-peano-note" id="mm-fn-note"></div>
          <div class="mm-geo-stage" id="mm-fn-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'limit-approach-lab') {
    const lblPresets = isBg ? 'Стъпка h:' : 'Step h:';
    return `
      <div class="mm-lab" data-lab="limit-approach-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-lim-a" value="2" min="-3" max="4" step="1" /></label>
          <label class="mm-field">h = <input type="number" id="mm-lim-h" value="0.5" min="0.001" max="2" step="0.1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-lim-h="1">h = 1</button>
            <button type="button" class="mm-preset-btn" data-lim-h="0.2">h = 0.2</button>
            <button type="button" class="mm-preset-btn" data-lim-h="0.01">h = 0.01</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-lim-formula"></div>
          <div class="mm-peano-note" id="mm-lim-note"></div>
          <div class="mm-geo-stage" id="mm-lim-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'derivative-tangent-lab') {
    const lblPresets = isBg ? 'Стъпка h:' : 'Step h:';
    return `
      <div class="mm-lab" data-lab="derivative-tangent-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">x₀ = <input type="number" id="mm-der-x0" value="1" min="-2" max="2" step="0.5" /></label>
          <label class="mm-field">h = <input type="number" id="mm-der-h" value="1" min="0.01" max="2" step="0.1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-der-h="1.5">h = 1.5</button>
            <button type="button" class="mm-preset-btn" data-der-h="0.5">h = 0.5</button>
            <button type="button" class="mm-preset-btn" data-der-h="0.05">h = 0.05</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-der-formula"></div>
          <div class="mm-peano-note" id="mm-der-note"></div>
          <div class="mm-geo-stage" id="mm-der-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'riemann-integral-lab') {
    const lblPresets = isBg ? 'Брой N:' : 'Slices N:';
    return `
      <div class="mm-lab" data-lab="riemann-integral-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">b = <input type="number" id="mm-int-b" value="3" min="1" max="4" step="1" /></label>
          <label class="mm-field">N = <input type="number" id="mm-int-n" value="6" min="2" max="36" step="2" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-int-n="4">N = 4</button>
            <button type="button" class="mm-preset-btn" data-int-n="12">N = 12</button>
            <button type="button" class="mm-preset-btn" data-int-n="30">N = 30</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-int-formula"></div>
          <div class="mm-peano-note" id="mm-int-note"></div>
          <div class="mm-geo-stage" id="mm-int-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'order-ops-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="order-ops-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-ops-a" value="2" min="1" max="12" /></label>
          <label class="mm-field">b = <input type="number" id="mm-ops-b" value="3" min="1" max="12" /></label>
          <label class="mm-field">c = <input type="number" id="mm-ops-c" value="4" min="1" max="6" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ops="2,3,4">2, 3, 4</button>
            <button type="button" class="mm-preset-btn" data-ops="5,2,3">5, 2, 3</button>
            <button type="button" class="mm-preset-btn" data-ops="4,6,1">c = 1</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ops-formula"></div>
          <div class="mm-peano-note" id="mm-ops-note"></div>
          <div class="mm-geo-stage" id="mm-ops-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'abs-distance-lab') {
    const lblPresets = isBg ? 'Двойки:' : 'Pairs:';
    return `
      <div class="mm-lab" data-lab="abs-distance-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-abs-a" value="-4" min="-10" max="10" /></label>
          <label class="mm-field">b = <input type="number" id="mm-abs-b" value="3" min="-10" max="10" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-abs="-4,3">−4 и 3</button>
            <button type="button" class="mm-preset-btn" data-abs="2,6">2 и 6</button>
            <button type="button" class="mm-preset-btn" data-abs="-5,-2">−5 и −2</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-abs-formula"></div>
          <div class="mm-peano-note" id="mm-abs-note"></div>
          <div class="mm-geo-stage" id="mm-abs-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'proportion-solver-lab') {
    const lblPresets = isBg ? 'Пропорции:' : 'Proportions:';
    return `
      <div class="mm-lab" data-lab="proportion-solver-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-prop-a" value="3" min="1" max="24" /></label>
          <label class="mm-field">b = <input type="number" id="mm-prop-b" value="5" min="1" max="30" /></label>
          <label class="mm-field">c = <input type="number" id="mm-prop-c" value="12" min="1" max="30" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-prop="3,5,12">3/5 = 12/x</button>
            <button type="button" class="mm-preset-btn" data-prop="2,7,10">2/7 = 10/x</button>
            <button type="button" class="mm-preset-btn" data-prop="4,9,6">4/9 = 6/x</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-prop-formula"></div>
          <div class="mm-peano-note" id="mm-prop-note"></div>
          <div class="mm-geo-stage" id="mm-prop-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'scientific-notation-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="scientific-notation-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-sci-a" value="3" min="1" max="9.9" step="0.5" /></label>
          <label class="mm-field">m = <input type="number" id="mm-sci-m" value="8" min="-12" max="12" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-sci-b" value="5" min="1" max="9.9" step="0.5" /></label>
          <label class="mm-field">n = <input type="number" id="mm-sci-n" value="2" min="-12" max="12" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-sci="3,8,5,2">3·10⁸ × 5·10²</button>
            <button type="button" class="mm-preset-btn" data-sci="2,6,4,3">2·10⁶ × 4·10³</button>
            <button type="button" class="mm-preset-btn" data-sci="6,-5,5,-4">6·10⁻⁵ × 5·10⁻⁴</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-sci-formula"></div>
          <div class="mm-peano-note" id="mm-sci-note"></div>
          <div class="mm-geo-stage" id="mm-sci-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'division-remainder-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="division-remainder-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-divr-a" value="17" min="0" max="60" /></label>
          <label class="mm-field">b = <input type="number" id="mm-divr-b" value="5" min="2" max="12" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-divr="17,5">17 : 5</button>
            <button type="button" class="mm-preset-btn" data-divr="24,6">24 : 6</button>
            <button type="button" class="mm-preset-btn" data-divr="47,7">47 : 7</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-divr-formula"></div>
          <div class="mm-peano-note" id="mm-divr-note"></div>
          <div class="mm-geo-stage" id="mm-divr-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'modular-clock-lab') {
    const lblPresets = isBg ? 'Циферблати:' : 'Clocks:';
    return `
      <div class="mm-lab" data-lab="modular-clock-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">m = <input type="number" id="mm-mod-m" value="12" min="3" max="12" /></label>
          <label class="mm-field">a = <input type="number" id="mm-mod-a" value="9" min="0" max="40" /></label>
          <label class="mm-field">b = <input type="number" id="mm-mod-b" value="5" min="0" max="40" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-mod="12,9,5">mod 12 (9+5)</button>
            <button type="button" class="mm-preset-btn" data-mod="7,4,6">mod 7 (4+6)</button>
            <button type="button" class="mm-preset-btn" data-mod="10,7,8">mod 10 (7+8)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-mod-formula"></div>
          <div class="mm-peano-note" id="mm-mod-note"></div>
          <div class="mm-geo-stage" id="mm-mod-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'percent-growth-lab') {
    const lblPresets = isBg ? 'Сценарии:' : 'Scenarios:';
    return `
      <div class="mm-lab" data-lab="percent-growth-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">P₀ = <input type="number" id="mm-pct-p0" value="1000" min="100" max="10000" step="100" /></label>
          <label class="mm-field">p% = <input type="number" id="mm-pct-r" value="10" min="1" max="30" step="1" /></label>
          <label class="mm-field">n = <input type="number" id="mm-pct-n" value="6" min="1" max="15" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-pct="1000,10,6">10%, 6 г.</button>
            <button type="button" class="mm-preset-btn" data-pct="1000,15,10">15%, 10 г.</button>
            <button type="button" class="mm-preset-btn" data-pct="500,20,8">20%, 8 г.</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pct-formula"></div>
          <div class="mm-peano-note" id="mm-pct-note"></div>
          <div class="mm-geo-stage" id="mm-pct-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'am-gm-lab') {
    const lblPresets = isBg ? 'Двойки (a, b):' : 'Pairs (a, b):';
    return `
      <div class="mm-lab" data-lab="am-gm-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-amgm-a" value="4" min="1" max="25" /></label>
          <label class="mm-field">b = <input type="number" id="mm-amgm-b" value="9" min="1" max="25" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-amgm="4,9">4 и 9</button>
            <button type="button" class="mm-preset-btn" data-amgm="6,6">a = b = 6</button>
            <button type="button" class="mm-preset-btn" data-amgm="1,16">1 и 16</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-amgm-formula"></div>
          <div class="mm-peano-note" id="mm-amgm-note"></div>
          <div class="mm-geo-stage" id="mm-amgm-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'congruent-triangles-lab') {
    const lblPresets = isBg ? 'Триъгълници:' : 'Triangles:';
    return `
      <div class="mm-lab" data-lab="congruent-triangles-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-cong-a" value="6" min="2" max="12" /></label>
          <label class="mm-field">b = <input type="number" id="mm-cong-b" value="5" min="2" max="12" /></label>
          <label class="mm-field">γ° = <input type="number" id="mm-cong-g" value="60" min="25" max="145" step="5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cong="4,3,90">3-4-90°</button>
            <button type="button" class="mm-preset-btn" data-cong="6,6,60">6-6-60°</button>
            <button type="button" class="mm-preset-btn" data-cong="7,5,110">7-5-110°</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cong-formula"></div>
          <div class="mm-peano-note" id="mm-cong-note"></div>
          <div class="mm-geo-stage" id="mm-cong-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quadrilaterals-lab') {
    const lblPresets = isBg ? 'Видове:' : 'Shapes:';
    const lblRect = isBg ? 'Правоъгълник' : 'Rectangle';
    const lblRhomb = isBg ? 'Ромб' : 'Rhombus';
    const lblSq = isBg ? 'Квадрат' : 'Square';
    return `
      <div class="mm-lab" data-lab="quadrilaterals-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-quad-a" value="8" min="2" max="12" /></label>
          <label class="mm-field">b = <input type="number" id="mm-quad-b" value="5" min="2" max="12" /></label>
          <label class="mm-field">α° = <input type="number" id="mm-quad-ang" value="60" min="30" max="150" step="5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-quad="8,5,90">${lblRect}</button>
            <button type="button" class="mm-preset-btn" data-quad="6,6,60">${lblRhomb}</button>
            <button type="button" class="mm-preset-btn" data-quad="6,6,90">${lblSq}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-quad-formula"></div>
          <div class="mm-peano-note" id="mm-quad-note"></div>
          <div class="mm-geo-stage" id="mm-quad-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'circle-equation-lab') {
    const lblPresets = isBg ? 'Точки P:' : 'Points P:';
    const lblOn = isBg ? 'На окръжността' : 'On circle';
    const lblIn = isBg ? 'Вътре' : 'Inside';
    const lblOut = isBg ? 'Извън' : 'Outside';
    return `
      <div class="mm-lab" data-lab="circle-equation-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-cir-cx" value="1" min="-4" max="4" /></label>
          <label class="mm-field">b = <input type="number" id="mm-cir-cy" value="-1" min="-4" max="4" /></label>
          <label class="mm-field">R = <input type="number" id="mm-cir-r" value="4" min="1" max="5" /></label>
          <label class="mm-field">x₀ = <input type="number" id="mm-cir-px" value="4" min="-6" max="6" /></label>
          <label class="mm-field">y₀ = <input type="number" id="mm-cir-py" value="3" min="-6" max="6" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cir="0,0,5,3,4">${lblOn}</button>
            <button type="button" class="mm-preset-btn" data-cir="1,-1,4,2,1">${lblIn}</button>
            <button type="button" class="mm-preset-btn" data-cir="1,-1,3,5,2">${lblOut}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cir-formula"></div>
          <div class="mm-peano-note" id="mm-cir-note"></div>
          <div class="mm-geo-stage" id="mm-cir-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'law-of-cosines-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    return `
      <div class="mm-lab" data-lab="law-of-cosines-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-cos-a" value="5" min="3" max="12" /></label>
          <label class="mm-field">b = <input type="number" id="mm-cos-b" value="8" min="3" max="12" /></label>
          <label class="mm-field">γ° = <input type="number" id="mm-cos-g" value="60" min="25" max="145" step="5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cos="5,8,60">5-8-60°</button>
            <button type="button" class="mm-preset-btn" data-cos="6,8,90">6-8-90°</button>
            <button type="button" class="mm-preset-btn" data-cos="3,5,120">3-5-120°</button>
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

  if (type === 'circle-angles-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    const lblThales = isBg ? '180° (Талес)' : '180° (Thales)';
    const lblPos = isBg ? 'Позиция P:' : 'Point P:';
    return `
      <div class="mm-lab" data-lab="circle-angles-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">∠AOB (°) = <input type="number" id="mm-cang-a" value="120" min="20" max="320" step="10" /></label>
          <label class="mm-field">${escapeHtml(lblPos)} <input type="range" id="mm-cang-p" value="0" min="-45" max="45" step="5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cang="120,0">120°</button>
            <button type="button" class="mm-preset-btn" data-cang="180,0">${escapeHtml(lblThales)}</button>
            <button type="button" class="mm-preset-btn" data-cang="90,25">90°</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cang-formula"></div>
          <div class="mm-peano-note" id="mm-cang-note"></div>
          <div class="mm-geo-stage" id="mm-cang-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'solids-volume-lab') {
    const lblPresets = isBg ? 'Радиус R:' : 'Radius R:';
    const lblPause = isBg ? '⏸ Пауза' : '⏸ Pause';
    return `
      <div class="mm-lab" data-lab="solids-volume-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">R = <input type="number" id="mm-sol-r" value="3" min="1" max="10" step="1" /></label>
          <button type="button" class="mm-preset-btn mm-anim-btn is-playing" id="mm-sol-anim">${escapeHtml(lblPause)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-sol="1">R = 1</button>
            <button type="button" class="mm-preset-btn" data-sol="3">R = 3</button>
            <button type="button" class="mm-preset-btn" data-sol="6">R = 6</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-sol-formula"></div>
          <div class="mm-peano-note" id="mm-sol-note"></div>
          <div class="mm-3d-stage" id="mm-sol-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'vectors-plane-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    const lblPerp = isBg ? 'Перпендикулярни' : 'Perpendicular';
    const lblAcute = isBg ? 'Остър ъгъл' : 'Acute';
    const lblObtuse = isBg ? 'Тъп ъгъл' : 'Obtuse';
    return `
      <div class="mm-lab" data-lab="vectors-plane-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">uₓ = <input type="number" id="mm-vec-ux" value="4" min="-6" max="6" /></label>
          <label class="mm-field">uᵧ = <input type="number" id="mm-vec-uy" value="1" min="-6" max="6" /></label>
          <label class="mm-field">vₓ = <input type="number" id="mm-vec-vx" value="2" min="-6" max="6" /></label>
          <label class="mm-field">vᵧ = <input type="number" id="mm-vec-vy" value="4" min="-6" max="6" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-vec="3,1,-1,3">${escapeHtml(lblPerp)}</button>
            <button type="button" class="mm-preset-btn" data-vec="4,1,2,4">${escapeHtml(lblAcute)}</button>
            <button type="button" class="mm-preset-btn" data-vec="4,1,-3,2">${escapeHtml(lblObtuse)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-vec-formula"></div>
          <div class="mm-peano-note" id="mm-vec-note"></div>
          <div class="mm-geo-stage" id="mm-vec-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'trig-identities-lab') {
    const lblPresets = isBg ? 'Ъгли:' : 'Angles:';
    const lblPlay = isBg ? '▶ Анимация' : '▶ Animate';
    return `
      <div class="mm-lab" data-lab="trig-identities-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">α° = <input type="number" id="mm-tid-a" value="45" min="0" max="360" step="5" /></label>
          <label class="mm-field">β° = <input type="number" id="mm-tid-b" value="30" min="0" max="180" step="5" /></label>
          <button type="button" class="mm-preset-btn mm-anim-btn" id="mm-tid-anim">${escapeHtml(lblPlay)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-tid="45,30">45° + 30°</button>
            <button type="button" class="mm-preset-btn" data-tid="30,60">30° + 60°</button>
            <button type="button" class="mm-preset-btn" data-tid="45,45">45° + 45°</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-tid-formula"></div>
          <div class="mm-peano-note" id="mm-tid-note"></div>
          <div class="mm-geo-stage" id="mm-tid-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'polynomial-identities-lab') {
    const lblPresets = isBg ? 'Формули:' : 'Identities:';
    return `
      <div class="mm-lab" data-lab="polynomial-identities-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-poly-a" value="6" min="2" max="12" /></label>
          <label class="mm-field">b = <input type="number" id="mm-poly-b" value="3" min="1" max="10" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-poly="sum,6,3">(a + b)²</button>
            <button type="button" class="mm-preset-btn" data-poly="diff,7,3">a² − b²</button>
            <button type="button" class="mm-preset-btn" data-poly="sum,5,5">a = b = 5</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-poly-formula"></div>
          <div class="mm-peano-note" id="mm-poly-note"></div>
          <div class="mm-geo-stage" id="mm-poly-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'inequalities-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    return `
      <div class="mm-lab" data-lab="inequalities-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">r₁ = <input type="number" id="mm-ineq-r1" value="-1" min="-5" max="5" /></label>
          <label class="mm-field">r₂ = <input type="number" id="mm-ineq-r2" value="3" min="-5" max="5" /></label>
          <label class="mm-field">
            <select id="mm-ineq-op" aria-label="${escapeHtml(isBg ? 'Знак на неравенството' : 'Inequality sign')}">
              <option value="lt" selected>&lt; 0</option>
              <option value="le">&le; 0</option>
              <option value="gt">&gt; 0</option>
              <option value="ge">&ge; 0</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ineq="-1,3,lt">&lt; 0</button>
            <button type="button" class="mm-preset-btn" data-ineq="-2,4,ge">&ge; 0</button>
            <button type="button" class="mm-preset-btn" data-ineq="2,2,gt">r₁ = r₂</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ineq-formula"></div>
          <div class="mm-peano-note" id="mm-ineq-note"></div>
          <div class="mm-geo-stage" id="mm-ineq-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'progressions-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblArith = isBg ? 'Аритметична' : 'Arithmetic';
    const lblGeo2 = isBg ? 'Геометрична (q=2)' : 'Geometric (q=2)';
    const lblGeoHalf = isBg ? 'Намаляваща (q=0.5)' : 'Convergent (q=0.5)';
    return `
      <div class="mm-lab" data-lab="progressions-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a₁ = <input type="number" id="mm-prog-a1" value="1" min="1" max="12" /></label>
          <label class="mm-field">d / q = <input type="number" id="mm-prog-step" value="2" min="-5" max="8" step="0.5" /></label>
          <label class="mm-field">n = <input type="number" id="mm-prog-n" value="6" min="2" max="9" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-prog="arith,1,2,7">${escapeHtml(lblArith)}</button>
            <button type="button" class="mm-preset-btn" data-prog="geo,1,2,6">${escapeHtml(lblGeo2)}</button>
            <button type="button" class="mm-preset-btn" data-prog="geo,8,0.5,6">${escapeHtml(lblGeoHalf)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-prog-formula"></div>
          <div class="mm-peano-note" id="mm-prog-note"></div>
          <div class="mm-geo-stage" id="mm-prog-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'matrix-det-lab') {
    const lblPresets = isBg ? 'Матрици:' : 'Matrices:';
    const lblInv = isBg ? 'Обратима (det=4)' : 'Invertible (det=4)';
    const lblSing = isBg ? 'Изродена (det=0)' : 'Singular (det=0)';
    const lblFlip = isBg ? 'Огледална (det=-3)' : 'Mirror (det=-3)';
    return `
      <div class="mm-lab" data-lab="matrix-det-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-det-a" value="3" min="-4" max="4" /></label>
          <label class="mm-field">b = <input type="number" id="mm-det-b" value="1" min="-4" max="4" /></label>
          <label class="mm-field">c = <input type="number" id="mm-det-c" value="2" min="-4" max="4" /></label>
          <label class="mm-field">d = <input type="number" id="mm-det-d" value="2" min="-4" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-det="3,1,2,2">${escapeHtml(lblInv)}</button>
            <button type="button" class="mm-preset-btn" data-det="2,4,1,2">${escapeHtml(lblSing)}</button>
            <button type="button" class="mm-preset-btn" data-det="1,2,2,1">${escapeHtml(lblFlip)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-det-formula"></div>
          <div class="mm-peano-note" id="mm-det-note"></div>
          <div class="mm-geo-stage" id="mm-det-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'radical-eq-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    const lblExt = isBg ? '1 истински + 1 излишен' : '1 valid + 1 extraneous';
    const lblTwo = isBg ? '2 истински корена' : '2 valid roots';
    const lblNone = isBg ? 'Няма решение' : 'No real root';
    return `
      <div class="mm-lab" data-lab="radical-eq-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-rad-a" value="3" min="-2" max="10" /></label>
          <label class="mm-field">b = <input type="number" id="mm-rad-b" value="1" min="-4" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-rad="3,1">${escapeHtml(lblExt)}</button>
            <button type="button" class="mm-preset-btn" data-rad="0,0">${escapeHtml(lblTwo)}</button>
            <button type="button" class="mm-preset-btn" data-rad="1,2">${escapeHtml(lblNone)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-rad-formula"></div>
          <div class="mm-peano-note" id="mm-rad-note"></div>
          <div class="mm-geo-stage" id="mm-rad-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'exp-log-eq-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblNoSol = isBg ? 'b = −2 (няма)' : 'b = −2 (none)';
    return `
      <div class="mm-lab" data-lab="exp-log-eq-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a =
            <select id="mm-explog-a" aria-label="${escapeHtml(isBg ? 'Основа a' : 'Base a')}">
              <option value="0.5">0.5</option>
              <option value="2" selected>2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </label>
          <label class="mm-field">b = <input type="number" id="mm-explog-b" value="8" min="-4" max="16" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-explog="2,8">2ˣ = 8</button>
            <button type="button" class="mm-preset-btn" data-explog="2,5">2ˣ = 5</button>
            <button type="button" class="mm-preset-btn" data-explog="0.5,4">(1/2)ˣ = 4</button>
            <button type="button" class="mm-preset-btn" data-explog="2,-2">${escapeHtml(lblNoSol)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-explog-formula"></div>
          <div class="mm-peano-note" id="mm-explog-note"></div>
          <div class="mm-geo-stage" id="mm-explog-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'complex-plane-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblRot = isBg ? '× i (завъртане 90°)' : '× i (90° rotation)';
    const lblConj = isBg ? 'Спрегнати z · z̄' : 'Conjugate z · z̄';
    return `
      <div class="mm-lab" data-lab="complex-plane-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-cplx-a" value="2" min="-4" max="4" /></label>
          <label class="mm-field">b = <input type="number" id="mm-cplx-b" value="1" min="-4" max="4" /></label>
          <label class="mm-field">c = <input type="number" id="mm-cplx-c" value="1" min="-4" max="4" /></label>
          <label class="mm-field">d = <input type="number" id="mm-cplx-d" value="2" min="-4" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cplx="2,1,1,2">(2+i)(1+2i)</button>
            <button type="button" class="mm-preset-btn" data-cplx="3,1,0,1">${escapeHtml(lblRot)}</button>
            <button type="button" class="mm-preset-btn" data-cplx="2,3,2,-3">${escapeHtml(lblConj)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cplx-formula"></div>
          <div class="mm-peano-note" id="mm-cplx-note"></div>
          <div class="mm-geo-stage" id="mm-cplx-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'eigen-lab') {
    const lblPresets = isBg ? 'Матрици:' : 'Matrices:';
    const lblTri = isBg ? 'Триъгълна (λ=3,2)' : 'Triangular (λ=3,2)';
    const lblSym = isBg ? 'Симетрична (λ=3,1)' : 'Symmetric (λ=3,1)';
    const lblRot = isBg ? 'Завъртане 90° (λ=±i)' : '90° Rotation (λ=±i)';
    return `
      <div class="mm-lab" data-lab="eigen-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-eig-a" value="3" min="-4" max="4" /></label>
          <label class="mm-field">b = <input type="number" id="mm-eig-b" value="1" min="-4" max="4" /></label>
          <label class="mm-field">c = <input type="number" id="mm-eig-c" value="0" min="-4" max="4" /></label>
          <label class="mm-field">d = <input type="number" id="mm-eig-d" value="2" min="-4" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-eig="3,1,0,2">${escapeHtml(lblTri)}</button>
            <button type="button" class="mm-preset-btn" data-eig="2,1,1,2">${escapeHtml(lblSym)}</button>
            <button type="button" class="mm-preset-btn" data-eig="0,-1,1,0">${escapeHtml(lblRot)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-eig-formula"></div>
          <div class="mm-peano-note" id="mm-eig-note"></div>
          <div class="mm-geo-stage" id="mm-eig-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'pigeonhole-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblSocks = isBg ? 'Чорапи (4 в 3)' : 'Socks (4 in 3)';
    const lblDays = isBg ? 'Седмица (25 в 7)' : 'Weekdays (25 in 7)';
    const lblNoCol = isBg ? 'Без сблъсък (4 в 5)' : 'No collision (4 in 5)';
    return `
      <div class="mm-lab" data-lab="pigeonhole-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">N = <input type="number" id="mm-pig-n" value="10" min="1" max="25" /></label>
          <label class="mm-field">k = <input type="number" id="mm-pig-k" value="4" min="2" max="8" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-pig="4,3">${escapeHtml(lblSocks)}</button>
            <button type="button" class="mm-preset-btn" data-pig="25,7">${escapeHtml(lblDays)}</button>
            <button type="button" class="mm-preset-btn" data-pig="4,5">${escapeHtml(lblNoCol)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pig-formula"></div>
          <div class="mm-peano-note" id="mm-pig-note"></div>
          <div class="mm-geo-stage" id="mm-pig-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'binomial-theorem-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="binomial-theorem-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">n = <input type="number" id="mm-bin-n" value="4" min="1" max="6" /></label>
          <label class="mm-field">a = <input type="number" id="mm-bin-a" value="1" min="1" max="4" /></label>
          <label class="mm-field">b = <input type="number" id="mm-bin-b" value="2" min="-3" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-bin="4,1,2">(1 + 2)⁴</button>
            <button type="button" class="mm-preset-btn" data-bin="5,1,1">(1 + 1)⁵ = 2⁵</button>
            <button type="button" class="mm-preset-btn" data-bin="4,1,-1">(1 − 1)⁴ = 0</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-bin-formula"></div>
          <div class="mm-peano-note" id="mm-bin-note"></div>
          <div class="mm-geo-stage" id="mm-bin-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'bayes-lab') {
    const lblPresets = isBg ? 'Сценарии:' : 'Scenarios:';
    const lblRare = isBg ? 'Рядка болест (2%)' : 'Rare disease (2%)';
    const lblCommon = isBg ? 'Честа (20%)' : 'Common (20%)';
    const lblPrecise = isBg ? 'Точен тест (FPR 1%)' : 'High-spec (FPR 1%)';
    return `
      <div class="mm-lab" data-lab="bayes-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">P(D)% = <input type="number" id="mm-bay-prev" value="2" min="0.5" max="50" step="0.5" /></label>
          <label class="mm-field">P(+|D)% = <input type="number" id="mm-bay-sens" value="95" min="50" max="100" step="1" /></label>
          <label class="mm-field">P(+|D̄)% = <input type="number" id="mm-bay-fpr" value="5" min="0.5" max="30" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-bay="2,95,5">${escapeHtml(lblRare)}</button>
            <button type="button" class="mm-preset-btn" data-bay="20,95,5">${escapeHtml(lblCommon)}</button>
            <button type="button" class="mm-preset-btn" data-bay="2,99,1">${escapeHtml(lblPrecise)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-bay-formula"></div>
          <div class="mm-peano-note" id="mm-bay-note"></div>
          <div class="mm-geo-stage" id="mm-bay-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'binomial-dist-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblCoin = isBg ? 'Монета (n=10, 50%)' : 'Fair coin (n=10, 50%)';
    const lblShot = isBg ? 'Стрелба (n=10, 80%)' : 'Free throws (n=10, 80%)';
    const lblRare = isBg ? 'Рядък успех (n=12, 20%)' : 'Rare hit (n=12, 20%)';
    return `
      <div class="mm-lab" data-lab="binomial-dist-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">n = <input type="number" id="mm-bdist-n" value="10" min="2" max="14" /></label>
          <label class="mm-field">p% = <input type="number" id="mm-bdist-p" value="50" min="10" max="90" step="5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-bdist="10,50">${escapeHtml(lblCoin)}</button>
            <button type="button" class="mm-preset-btn" data-bdist="10,80">${escapeHtml(lblShot)}</button>
            <button type="button" class="mm-preset-btn" data-bdist="12,20">${escapeHtml(lblRare)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-bdist-formula"></div>
          <div class="mm-peano-note" id="mm-bdist-note"></div>
          <div class="mm-geo-stage" id="mm-bdist-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'asymptote-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="asymptote-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-asy-a" value="2" min="-4" max="4" /></label>
          <label class="mm-field">b = <input type="number" id="mm-asy-b" value="1" min="-6" max="6" /></label>
          <label class="mm-field">c = <input type="number" id="mm-asy-c" value="1" min="-3" max="3" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-asy="0,1,0">1 / x</button>
            <button type="button" class="mm-preset-btn" data-asy="2,1,1">(2x+1)/(x−1)</button>
            <button type="button" class="mm-preset-btn" data-asy="-1,4,-2">(−x+4)/(x+2)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-asy-formula"></div>
          <div class="mm-peano-note" id="mm-asy-note"></div>
          <div class="mm-geo-stage" id="mm-asy-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'chain-rule-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="chain-rule-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-chn-a" value="2" min="-3" max="3" /></label>
          <label class="mm-field">b = <input type="number" id="mm-chn-b" value="1" min="-4" max="4" /></label>
          <label class="mm-field">n = <input type="number" id="mm-chn-n" value="3" min="2" max="4" /></label>
          <label class="mm-field">x₀ = <input type="number" id="mm-chn-x0" value="1" min="-2" max="2" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-chn="2,1,2,1">(2x+1)² (x=1)</button>
            <button type="button" class="mm-preset-btn" data-chn="3,-2,3,1">(3x−2)³ (x=1)</button>
            <button type="button" class="mm-preset-btn" data-chn="-1,2,4,0">(−x+2)⁴ (x=0)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-chn-formula"></div>
          <div class="mm-peano-note" id="mm-chn-note"></div>
          <div class="mm-geo-stage" id="mm-chn-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'extrema-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblInf = isBg ? 'x³ (само инфлексия)' : 'x³ (inflection only)';
    return `
      <div class="mm-lab" data-lab="extrema-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-ext-a" value="1" min="0" max="4" step="0.5" /></label>
          <label class="mm-field">b = <input type="number" id="mm-ext-b" value="0" min="-3" max="3" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ext="1,0">x³ − 3x</button>
            <button type="button" class="mm-preset-btn" data-ext="2,1">x³ − 6x + 1</button>
            <button type="button" class="mm-preset-btn" data-ext="0,0">${escapeHtml(lblInf)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ext-formula"></div>
          <div class="mm-peano-note" id="mm-ext-note"></div>
          <div class="mm-geo-stage" id="mm-ext-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'antiderivative-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="antiderivative-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-anti-a" value="3" min="-3" max="3" /></label>
          <label class="mm-field">b = <input type="number" id="mm-anti-b" value="0" min="-4" max="4" /></label>
          <label class="mm-field">C = <input type="number" id="mm-anti-c" value="0" min="-4" max="4" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-anti="3,0,0">3x² (C=0)</button>
            <button type="button" class="mm-preset-btn" data-anti="3,0,2">3x² (C=2)</button>
            <button type="button" class="mm-preset-btn" data-anti="0,2,-2">2x (C=−2)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-anti-formula"></div>
          <div class="mm-peano-note" id="mm-anti-note"></div>
          <div class="mm-geo-stage" id="mm-anti-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'series-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblHarm = isBg ? 'Хармоничен (p=1)' : 'Harmonic (p=1)';
    const lblBasel = isBg ? 'Базелски (p=2)' : 'Basel (p=2)';
    const lblCube = isBg ? 'p = 3 (бърз)' : 'p = 3 (fast)';
    return `
      <div class="mm-lab" data-lab="series-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">p = <input type="number" id="mm-ser-p" value="2" min="0.5" max="3" step="0.5" /></label>
          <label class="mm-field">N = <input type="number" id="mm-ser-n" value="16" min="4" max="30" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ser="1,20">${escapeHtml(lblHarm)}</button>
            <button type="button" class="mm-preset-btn" data-ser="2,20">${escapeHtml(lblBasel)}</button>
            <button type="button" class="mm-preset-btn" data-ser="3,16">${escapeHtml(lblCube)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ser-formula"></div>
          <div class="mm-peano-note" id="mm-ser-note"></div>
          <div class="mm-geo-stage" id="mm-ser-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'mvt-lab') {
    const lblPresets = isBg ? 'Интервали:' : 'Intervals:';
    return `
      <div class="mm-lab" data-lab="mvt-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-mvt-a" value="0" min="0" max="1.5" step="0.5" /></label>
          <label class="mm-field">b = <input type="number" id="mm-mvt-b" value="2" min="0.5" max="2.5" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-mvt="0,2">[0, 2]</button>
            <button type="button" class="mm-preset-btn" data-mvt="0.5,2.5">[0.5, 2.5]</button>
            <button type="button" class="mm-preset-btn" data-mvt="1,2">[1, 2]</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-mvt-formula"></div>
          <div class="mm-peano-note" id="mm-mvt-note"></div>
          <div class="mm-geo-stage" id="mm-mvt-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'taylor-lab') {
    const lblFn = isBg ? 'Функция' : 'Function';
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="taylor-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblFn)}:
            <select id="mm-tay-fn" aria-label="${escapeHtml(lblFn)}">
              <option value="sin" selected>sin(x)</option>
              <option value="exp">eˣ</option>
            </select>
          </label>
          <label class="mm-field">n = <input type="number" id="mm-tay-n" value="3" min="1" max="7" /></label>
          <label class="mm-field">x₀ = <input type="number" id="mm-tay-x" value="1.5" min="-3" max="3" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-tay="sin,1,1.5">sin: T₁</button>
            <button type="button" class="mm-preset-btn" data-tay="sin,5,2">sin: T₅</button>
            <button type="button" class="mm-preset-btn" data-tay="exp,4,1">eˣ: T₄</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-tay-formula"></div>
          <div class="mm-peano-note" id="mm-tay-note"></div>
          <div class="mm-geo-stage" id="mm-tay-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'volume-rev-lab') {
    const lblShape = isBg ? 'Тяло' : 'Solid';
    const lblCone = isBg ? 'Конус' : 'Cone';
    const lblPara = isBg ? 'Параболоид' : 'Paraboloid';
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblPause = isBg ? '⏸ Пауза' : '⏸ Pause';
    return `
      <div class="mm-lab" data-lab="volume-rev-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblShape)}:
            <select id="mm-vol-shape" aria-label="${escapeHtml(lblShape)}">
              <option value="cone" selected>${escapeHtml(lblCone)}</option>
              <option value="paraboloid">${escapeHtml(lblPara)}</option>
            </select>
          </label>
          <label class="mm-field">R = <input type="number" id="mm-vol-r" value="3" min="1" max="5" /></label>
          <label class="mm-field">h = <input type="number" id="mm-vol-h" value="6" min="2" max="8" /></label>
          <label class="mm-field">N = <input type="number" id="mm-vol-n" value="8" min="3" max="16" /></label>
          <button type="button" class="mm-preset-btn mm-anim-btn is-playing" id="mm-vol-anim">${escapeHtml(lblPause)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-vol="cone,3,6,4">${escapeHtml(lblCone)} (N=4)</button>
            <button type="button" class="mm-preset-btn" data-vol="cone,3,6,14">${escapeHtml(lblCone)} (N=14)</button>
            <button type="button" class="mm-preset-btn" data-vol="paraboloid,3,6,10">${escapeHtml(lblPara)} (N=10)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-vol-formula"></div>
          <div class="mm-peano-note" id="mm-vol-note"></div>
          <div class="mm-3d-stage" id="mm-vol-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'inclusion-exclusion-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="inclusion-exclusion-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">N = <input type="number" id="mm-ie-n" value="60" min="12" max="300" step="10" /></label>
          <label class="mm-field">a = <input type="number" id="mm-ie-a" value="2" min="2" max="12" /></label>
          <label class="mm-field">b = <input type="number" id="mm-ie-b" value="3" min="2" max="12" /></label>
          <label class="mm-field">c = <input type="number" id="mm-ie-c" value="5" min="2" max="12" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ie="60,2,3,5">60: (2, 3, 5)</button>
            <button type="button" class="mm-preset-btn" data-ie="100,2,3,7">100: (2, 3, 7)</button>
            <button type="button" class="mm-preset-btn" data-ie="120,3,4,5">120: (3, 4, 5)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ie-formula"></div>
          <div class="mm-peano-note" id="mm-ie-note"></div>
          <div class="mm-geo-stage" id="mm-ie-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'recurrence-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblFib = isBg ? 'Фибоначи (0,1)' : 'Fibonacci (0,1)';
    const lblLuc = isBg ? 'Люка (2,1)' : 'Lucas (2,1)';
    const lblSeed = isBg ? 'Старт (1,5)' : 'Seed (1,5)';
    return `
      <div class="mm-lab" data-lab="recurrence-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a₀ = <input type="number" id="mm-rec-a0" value="0" min="0" max="10" /></label>
          <label class="mm-field">a₁ = <input type="number" id="mm-rec-a1" value="1" min="1" max="10" /></label>
          <label class="mm-field">N = <input type="number" id="mm-rec-n" value="10" min="5" max="16" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-rec="0,1,10">${escapeHtml(lblFib)}</button>
            <button type="button" class="mm-preset-btn" data-rec="2,1,10">${escapeHtml(lblLuc)}</button>
            <button type="button" class="mm-preset-btn" data-rec="1,5,12">${escapeHtml(lblSeed)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-rec-formula"></div>
          <div class="mm-peano-note" id="mm-rec-note"></div>
          <div class="mm-geo-stage" id="mm-rec-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'normal-lab') {
    const lblPresets = isBg ? 'Правило:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="normal-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">z₁ = <input type="number" id="mm-nrm-z1" value="-1" min="-3.5" max="3.5" step="0.5" /></label>
          <label class="mm-field">z₂ = <input type="number" id="mm-nrm-z2" value="1" min="-3.5" max="3.5" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-nrm="-1,1">±1σ (68.3%)</button>
            <button type="button" class="mm-preset-btn" data-nrm="-2,2">±2σ (95.4%)</button>
            <button type="button" class="mm-preset-btn" data-nrm="-1,2">[-1σ, +2σ]</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-nrm-formula"></div>
          <div class="mm-peano-note" id="mm-nrm-note"></div>
          <div class="mm-geo-stage" id="mm-nrm-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'chebyshev-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblCoin = isBg ? 'Монета (50%, k=2)' : 'Coin (50%, k=2)';
    const lblDie = isBg ? 'Зар (17%, k=2)' : 'Die (17%, k=2)';
    const lblStrict = isBg ? 'Строг (50%, k=3)' : 'Tight (50%, k=3)';
    return `
      <div class="mm-lab" data-lab="chebyshev-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">p (%) = <input type="number" id="mm-cheb-p" value="50" min="10" max="90" step="5" /></label>
          <label class="mm-field">N = <input type="number" id="mm-cheb-n" value="160" min="20" max="400" step="20" /></label>
          <label class="mm-field">k = <input type="number" id="mm-cheb-k" value="2" min="1.5" max="4" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cheb="50,160,2">${escapeHtml(lblCoin)}</button>
            <button type="button" class="mm-preset-btn" data-cheb="17,240,2">${escapeHtml(lblDie)}</button>
            <button type="button" class="mm-preset-btn" data-cheb="50,300,3">${escapeHtml(lblStrict)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cheb-formula"></div>
          <div class="mm-peano-note" id="mm-cheb-note"></div>
          <div class="mm-geo-stage" id="mm-cheb-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'horner-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblRoot1 = isBg ? 'Корен c=1 (x³−6x²+11x−6)' : 'Root c=1 (x³−6x²+11x−6)';
    const lblRoot3 = isBg ? 'Корен c=3 (x³−2x²−5x+6)' : 'Root c=3 (x³−2x²−5x+6)';
    const lblRem = isBg ? 'Остатък c=2' : 'Remainder c=2';
    return `
      <div class="mm-lab" data-lab="horner-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">b = <input type="number" id="mm-horner-b" value="-6" min="-12" max="12" step="1" /></label>
          <label class="mm-field">d = <input type="number" id="mm-horner-d" value="11" min="-12" max="12" step="1" /></label>
          <label class="mm-field">e = <input type="number" id="mm-horner-e" value="-6" min="-12" max="12" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-horner-c" value="1" min="-5" max="5" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-horner="-6,11,-6,1">${escapeHtml(lblRoot1)}</button>
            <button type="button" class="mm-preset-btn" data-horner="-2,-5,6,3">${escapeHtml(lblRoot3)}</button>
            <button type="button" class="mm-preset-btn" data-horner="-2,-5,6,2">${escapeHtml(lblRem)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-horner-formula"></div>
          <div class="mm-peano-note" id="mm-horner-note"></div>
          <div class="mm-geo-stage" id="mm-horner-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'vector-span-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblP1 = isBg ? 'Базис (2,1),(1,3)' : 'Basis (2,1),(1,3)';
    const lblP2 = isBg ? 'Кос базис (3,-1),(1,2)' : 'Skew (3,-1),(1,2)';
    const lblP3 = isBg ? 'Зависими (2,1),(4,2)' : 'Dependent (2,1),(4,2)';
    return `
      <div class="mm-lab" data-lab="vector-span-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">v₁x = <input type="number" id="mm-vs-x1" value="2" min="-5" max="5" step="1" /></label>
          <label class="mm-field">v₁y = <input type="number" id="mm-vs-y1" value="1" min="-5" max="5" step="1" /></label>
          <label class="mm-field">v₂x = <input type="number" id="mm-vs-x2" value="1" min="-5" max="5" step="1" /></label>
          <label class="mm-field">v₂y = <input type="number" id="mm-vs-y2" value="3" min="-5" max="5" step="1" /></label>
          <label class="mm-field">wx = <input type="number" id="mm-vs-wx" value="5" min="-5" max="5" step="1" /></label>
          <label class="mm-field">wy = <input type="number" id="mm-vs-wy" value="5" min="-5" max="5" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-vspan="2,1,1,3,5,5">${escapeHtml(lblP1)}</button>
            <button type="button" class="mm-preset-btn" data-vspan="3,-1,1,2,5,3">${escapeHtml(lblP2)}</button>
            <button type="button" class="mm-preset-btn" data-vspan="2,1,4,2,3,2">${escapeHtml(lblP3)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-vs-formula"></div>
          <div class="mm-peano-note" id="mm-vs-note"></div>
          <div class="mm-geo-stage" id="mm-vs-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'gram-schmidt-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblP1 = isBg ? 'Наклонени (3,1),(1,3)' : 'Skewed (3,1),(1,3)';
    const lblP2 = isBg ? 'Диагонал (1,1),(2,0)' : 'Diagonal (1,1),(2,0)';
    const lblP3 = isBg ? 'Питагор (3,4),(2,-1)' : '3-4-5 (3,4),(2,-1)';
    return `
      <div class="mm-lab" data-lab="gram-schmidt-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">v₁x = <input type="number" id="mm-gs-x1" value="3" min="-5" max="5" step="1" /></label>
          <label class="mm-field">v₁y = <input type="number" id="mm-gs-y1" value="1" min="-5" max="5" step="1" /></label>
          <label class="mm-field">v₂x = <input type="number" id="mm-gs-x2" value="1" min="-5" max="5" step="1" /></label>
          <label class="mm-field">v₂y = <input type="number" id="mm-gs-y2" value="3" min="-5" max="5" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-gs="3,1,1,3">${escapeHtml(lblP1)}</button>
            <button type="button" class="mm-preset-btn" data-gs="1,1,2,0">${escapeHtml(lblP2)}</button>
            <button type="button" class="mm-preset-btn" data-gs="3,4,2,-1">${escapeHtml(lblP3)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-gs-formula"></div>
          <div class="mm-peano-note" id="mm-gs-note"></div>
          <div class="mm-geo-stage" id="mm-gs-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quadratic-form-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblPos = isBg ? 'Елипса + (2,1,2)' : 'Ellipse + (2,1,2)';
    const lblSad = isBg ? 'Седло (1,2,1)' : 'Saddle (1,2,1)';
    const lblNeg = isBg ? 'Елипса − (-3,1,-2)' : 'Ellipse − (-3,1,-2)';
    const lblMode = isBg ? '2D Контури' : '2D Contours';
    const lblPause = isBg ? '⏸ Пауза' : '⏸ Pause';
    return `
      <div class="mm-lab" data-lab="quadratic-form-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-qf-a" value="2" min="-5" max="5" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-qf-b" value="1" min="-5" max="5" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-qf-c" value="2" min="-5" max="5" step="1" /></label>
          <button type="button" class="mm-preset-btn" id="mm-qf-mode">${escapeHtml(lblMode)}</button>
          <button type="button" class="mm-preset-btn mm-anim-btn is-playing" id="mm-qf-anim">${escapeHtml(lblPause)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-qf="2,1,2">${escapeHtml(lblPos)}</button>
            <button type="button" class="mm-preset-btn" data-qf="1,2,1">${escapeHtml(lblSad)}</button>
            <button type="button" class="mm-preset-btn" data-qf="-3,1,-2">${escapeHtml(lblNeg)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-qf-formula"></div>
          <div class="mm-peano-note" id="mm-qf-note"></div>
          <div class="mm-3d-stage" id="mm-qf-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'improper-3d-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    const lblHorn = isBg ? 'Тръба (p=2)' : 'Horn (p=2)';
    const lblDiv = isBg ? 'Разходящ (p=1)' : 'Divergent (p=1)';
    const lblSlow = isBg ? 'Бавен (p=1.5)' : 'Slow (p=1.5)';
    const lblAnim = isBg ? '▶ Пусни b → ∞' : '▶ Sweep b → ∞';
    return `
      <div class="mm-lab" data-lab="improper-3d-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">p = <input type="number" id="mm-imp-p" value="2.0" min="0.4" max="3.5" step="0.1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-imp-b" value="6.0" min="1.5" max="16" step="0.5" /></label>
          <button type="button" class="mm-preset-btn mm-anim-btn" id="mm-imp-anim">${escapeHtml(lblAnim)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-imp="2.0,6.0">${escapeHtml(lblHorn)}</button>
            <button type="button" class="mm-preset-btn" data-imp="1.0,8.0">${escapeHtml(lblDiv)}</button>
            <button type="button" class="mm-preset-btn" data-imp="1.5,10.0">${escapeHtml(lblSlow)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-imp-formula"></div>
          <div class="mm-peano-note" id="mm-imp-note"></div>
          <div class="mm-3d-stage" id="mm-imp-stage"></div>
        </div>
      </div>
    `;
  }

  if (type === 'ode-flow-lab') {
    const lblModel = isBg ? 'Модел' : 'Model';
    const lblLog = isBg ? 'Логистичен' : 'Logistic';
    const lblExp = isBg ? 'Експоненциален' : 'Exponential';
    const lblCool = isBg ? 'Охлаждане' : 'Cooling';
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const lblPause = isBg ? '⏸ Пауза' : '⏸ Pause';
    return `
      <div class="mm-lab" data-lab="ode-flow-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblModel)}:
            <select id="mm-ode-model" aria-label="${escapeHtml(lblModel)}">
              <option value="logistic" selected>${escapeHtml(lblLog)}</option>
              <option value="exp">${escapeHtml(lblExp)}</option>
              <option value="cooling">${escapeHtml(lblCool)}</option>
            </select>
          </label>
          <label class="mm-field">k = <input type="number" id="mm-ode-k" value="0.9" min="-1.4" max="1.8" step="0.1" /></label>
          <label class="mm-field">y₀ = <input type="number" id="mm-ode-y0" value="0.6" min="0.2" max="3.8" step="0.2" /></label>
          <button type="button" class="mm-preset-btn mm-anim-btn is-playing" id="mm-ode-anim">${escapeHtml(lblPause)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ode="logistic,1.0,0.5">${escapeHtml(lblLog)}</button>
            <button type="button" class="mm-preset-btn" data-ode="exp,-0.5,3.2">${isBg ? 'Разпад' : 'Decay'}</button>
            <button type="button" class="mm-preset-btn" data-ode="cooling,0.8,3.6">${escapeHtml(lblCool)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ode-formula"></div>
          <div class="mm-peano-note" id="mm-ode-note"></div>
          <div class="mm-geo-stage">
            <canvas class="mm-anim-canvas" id="mm-ode-canvas" width="660" height="308" role="img" aria-label="Animated ODE slope field and solution trajectories"></canvas>
          </div>
        </div>
      </div>
    `;
  }

  if (type === 'multivar-3d-lab') {
    const lblSurf = isBg ? 'Повърхнина' : 'Surface';
    const lblPara = isBg ? 'Параболоид' : 'Paraboloid';
    const lblSad = isBg ? 'Седло' : 'Saddle';
    const lblGauss = isBg ? 'Гаусов хълм' : 'Gaussian peak';
    const lblWave = isBg ? 'Вълни' : 'Waves';
    const lblPresets = isBg ? 'Точки:' : 'Points:';
    const lblPause = isBg ? '⏸ Пауза' : '⏸ Pause';
    return `
      <div class="mm-lab" data-lab="multivar-3d-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblSurf)}:
            <select id="mm-mv-surf" aria-label="${escapeHtml(lblSurf)}">
              <option value="paraboloid" selected>${escapeHtml(lblPara)}</option>
              <option value="saddle">${escapeHtml(lblSad)}</option>
              <option value="gaussian">${escapeHtml(lblGauss)}</option>
              <option value="wave">${escapeHtml(lblWave)}</option>
            </select>
          </label>
          <label class="mm-field">x₀ = <input type="number" id="mm-mv-x" value="0.9" min="-1.8" max="1.8" step="0.2" /></label>
          <label class="mm-field">y₀ = <input type="number" id="mm-mv-y" value="0.6" min="-1.8" max="1.8" step="0.2" /></label>
          <button type="button" class="mm-preset-btn mm-anim-btn is-playing" id="mm-mv-anim">${escapeHtml(lblPause)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-mv="paraboloid,0.9,0.6">${escapeHtml(lblPara)}</button>
            <button type="button" class="mm-preset-btn" data-mv="saddle,0.8,0.8">${escapeHtml(lblSad)}</button>
            <button type="button" class="mm-preset-btn" data-mv="gaussian,0.7,0.5">${escapeHtml(lblGauss)}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-mv-formula"></div>
          <div class="mm-peano-note" id="mm-mv-note"></div>
          <div class="mm-3d-stage" id="mm-mv-stage"></div>
        </div>
      </div>
    `;
  }

  if (type === 'fourier-anim-lab') {
    const lblWave = isBg ? 'Вълна' : 'Wave';
    const lblSq = isBg ? 'Правоъгълна' : 'Square';
    const lblSaw = isBg ? 'Трионообразна' : 'Sawtooth';
    const lblTri = isBg ? 'Триъгълна' : 'Triangle';
    const lblPresets = isBg ? 'Хармоници:' : 'Harmonics:';
    const lblPause = isBg ? '⏸ Пауза' : '⏸ Pause';
    return `
      <div class="mm-lab" data-lab="fourier-anim-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblWave)}:
            <select id="mm-four-wave" aria-label="${escapeHtml(lblWave)}">
              <option value="square" selected>${escapeHtml(lblSq)}</option>
              <option value="sawtooth">${escapeHtml(lblSaw)}</option>
              <option value="triangle">${escapeHtml(lblTri)}</option>
            </select>
          </label>
          <label class="mm-field">N = <input type="number" id="mm-four-n" value="5" min="1" max="15" step="1" /></label>
          <button type="button" class="mm-preset-btn mm-anim-btn is-playing" id="mm-four-anim">${escapeHtml(lblPause)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-four="square,1">N = 1</button>
            <button type="button" class="mm-preset-btn" data-four="square,7">${escapeHtml(lblSq)} (N=7)</button>
            <button type="button" class="mm-preset-btn" data-four="sawtooth,9">${escapeHtml(lblSaw)} (N=9)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-four-formula"></div>
          <div class="mm-peano-note" id="mm-four-note"></div>
          <div class="mm-geo-stage">
            <canvas class="mm-anim-canvas" id="mm-four-canvas" width="680" height="296" role="img" aria-label="Animated Fourier epicycles and synthesized wave"></canvas>
          </div>
        </div>
      </div>
    `;
  }

  return (
    renderDiscreteInteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderDiscrete2InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderAbstractAlgebraInteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompletenessInteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness2InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness3InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness4InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness5InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness6InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness7InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness8InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness9InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness10InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness11InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness12InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness13InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness14InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderCompleteness15InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) ||
    renderMatrixProductLabMarkup(type, headerHtml, lang, ui, escapeHtml)
  );
}

export function bindExtraInteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'distributive-grid') {
    const aEl = document.getElementById('mm-dist-a');
    const bEl = document.getElementById('mm-dist-b');
    const cEl = document.getElementById('mm-dist-c');
    const formulaEl = document.getElementById('mm-dist-formula');
    const noteEl = document.getElementById('mm-dist-note');
    const boardEl = document.getElementById('mm-dist-board');

    const update = () => {
      if (!aEl || !bEl || !cEl) return;
      const a = Math.max(1, Math.min(6, Number.parseInt(aEl.value, 10) || 1));
      const b = Math.max(1, Math.min(7, Number.parseInt(bEl.value, 10) || 1));
      const c = Math.max(1, Math.min(7, Number.parseInt(cEl.value, 10) || 1));
      const ab = a * b;
      const ac = a * c;
      const total = ab + ac;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${a} \\cdot (${b} + ${c}) = ${a} \\cdot ${b} + ${a} \\cdot ${c} = ${ab} + ${ac} = ${total}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Тъмната част съдържа $${a} \\cdot ${b} = ${ab}$ квадратчета, оранжевата част съдържа $${a} \\cdot ${c} = ${ac}$ квадратчета, а заедно образуват $${total}$.`
            : `The dark block holds $${a} \\cdot ${b} = ${ab}$ squares, the copper block holds $${a} \\cdot ${c} = ${ac}$ squares, and together they make $${total}$.`
        );
      }
      if (boardEl) {
        const makeBlock = (rows, cols, kind) => {
          const cells = '<span class="mm-dist-cell"></span>'.repeat(rows * cols);
          return `<div class="mm-dist-block ${kind}" style="grid-template-columns: repeat(${cols}, 26px)">${cells}</div>`;
        };
        boardEl.innerHTML = `
          <div class="mm-dist-visual">
            ${makeBlock(a, b, 'left')}
            <span class="mm-dist-plus" aria-hidden="true">+</span>
            ${makeBlock(a, c, 'right')}
          </div>
        `;
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-dist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-dist') || '3,4,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'fraction-bar') {
    const aEl = document.getElementById('mm-frac-a');
    const bEl = document.getElementById('mm-frac-b');
    const kEl = document.getElementById('mm-frac-k');
    const formulaEl = document.getElementById('mm-frac-formula');
    const noteEl = document.getElementById('mm-frac-note');
    const barsEl = document.getElementById('mm-frac-bars');

    const update = () => {
      if (!aEl || !bEl || !kEl) return;
      const b = Math.max(2, Math.min(12, Number.parseInt(bEl.value, 10) || 3));
      const a = Math.max(1, Math.min(b, Number.parseInt(aEl.value, 10) || 1));
      const k = Math.max(1, Math.min(5, Number.parseInt(kEl.value, 10) || 2));
      if (Number.parseInt(aEl.value, 10) > b) aEl.value = String(b);

      const ak = a * k;
      const bk = b * k;
      const g = gcd(a, b);
      const simpA = a / g;
      const simpB = b / g;

      if (formulaEl) {
        const simpPart =
          g > 1 ? ` = \\frac{${simpA}}{${simpB}}` : '';
        formulaEl.innerHTML = renderMath(
          `$$\\frac{${a}}{${b}} = \\frac{${a} \\cdot ${k}}{${b} \\cdot ${k}} = \\frac{${ak}}{${bk}}${simpPart}$$`
        );
      }
      if (noteEl) {
        const cross = a * bk;
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Проверка на кръст: $${a} \\cdot ${bk} = ${cross}$ и $${b} \\cdot ${ak} = ${cross}$. Двете ленти покриват точно една и съща част от цялото.`
            : `Cross check: $${a} \\cdot ${bk} = ${cross}$ and $${b} \\cdot ${ak} = ${cross}$. Both bars cover the exact same portion of the whole.`
        );
      }
      if (barsEl) {
        const renderBar = (num, den, cls, label) => {
          const segs = [];
          for (let i = 0; i < den; i++) {
            segs.push(`<span class="mm-frac-seg ${i < num ? `filled ${cls}` : ''}"></span>`);
          }
          return `
            <div class="mm-frac-row">
              <span class="mm-frac-row-label">${renderMath(`$${label}$`)}</span>
              <div class="mm-frac-bar" style="grid-template-columns: repeat(${den}, minmax(0, 1fr))">${segs.join('')}</div>
            </div>
          `;
        };
        barsEl.innerHTML =
          renderBar(a, b, 'primary', `\\frac{${a}}{${b}}`) +
          renderBar(ak, bk, 'copper', `\\frac{${ak}}{${bk}}`);
      }
    };

    [aEl, bEl, kEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-frac]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, k] = (btn.getAttribute('data-frac') || '2,3,2').split(',');
        if (bEl) bEl.value = b;
        if (aEl) aEl.value = a;
        if (kEl) kEl.value = k;
        update();
      });
    });
    update();
  }

  if (type === 'triangle-angles') {
    const bEl = document.getElementById('mm-tri-b');
    const gEl = document.getElementById('mm-tri-g');
    const formulaEl = document.getElementById('mm-tri-formula');
    const noteEl = document.getElementById('mm-tri-note');
    const wrapEl = document.getElementById('mm-tri-svg-wrap');

    const update = () => {
      if (!bEl || !gEl) return;
      let alpha = Math.max(20, Math.min(130, Number.parseInt(bEl.value, 10) || 55));
      let beta = Math.max(20, Math.min(130, Number.parseInt(gEl.value, 10) || 65));
      if (alpha + beta > 160) {
        beta = Math.max(20, 160 - alpha);
        gEl.value = String(beta);
      }
      const gamma = 180 - alpha - beta;

      let kindBg = 'остроъгълен триъгълник';
      let kindEn = 'an acute triangle';
      if (alpha === 90 || beta === 90 || gamma === 90) {
        kindBg = 'правоъгълен триъгълник';
        kindEn = 'a right triangle';
      } else if (alpha > 90 || beta > 90 || gamma > 90) {
        kindBg = 'тъпоъгълен триъгълник';
        kindEn = 'an obtuse triangle';
      } else if (alpha === 60 && beta === 60 && gamma === 60) {
        kindBg = 'равностранен триъгълник';
        kindEn = 'an equilateral triangle';
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\alpha + \\beta + \\gamma = ${alpha}^\\circ + ${beta}^\\circ + ${gamma}^\\circ = 180^\\circ$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Третият ъгъл при върха $C$ е $\\gamma = 180^\\circ - (${alpha}^\\circ + ${beta}^\\circ) = ${gamma}^\\circ$. Това е ${kindBg}.`
            : `The top angle at vertex $C$ is $\\gamma = 180^\\circ - (${alpha}^\\circ + ${beta}^\\circ) = ${gamma}^\\circ$. This forms ${kindEn}.`
        );
      }

      if (wrapEl) {
        const { ax, ay, bx, by, cx, cy } = computeTriangleCoords(alpha, beta);
        const lineX1 = Math.max(24, Math.min(ax, cx) - 54);
        const lineX2 = Math.min(416, Math.max(bx, cx) + 54);
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 440 212" role="img" aria-label="Triangle ABC">
            <line x1="${lineX1.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${lineX2.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="6 4" />
            <polygon points="${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="#fef3ec" fill-opacity="0.45" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
            <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.6" fill="#1c1e2a" />
            <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.6" fill="#1c1e2a" />
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.6" fill="#1c1e2a" />
            <text x="${cx.toFixed(1)}" y="${(cy - 12).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#171821">C: γ = ${gamma}°</text>
            <text x="${(ax - 6).toFixed(1)}" y="${(ay + 20).toFixed(1)}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#1c1e2a">A: α = ${alpha}°</text>
            <text x="${(bx + 6).toFixed(1)}" y="${(by + 20).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#c45624">B: β = ${beta}°</text>
          </svg>
        `;
      }
    };

    [bEl, gEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-tri]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [b, g] = (btn.getAttribute('data-tri') || '55,65').split(',');
        if (bEl) bEl.value = b;
        if (gEl) gEl.value = g;
        update();
      });
    });
    update();
  }

  if (type === 'pythagoras-lab') {
    const aEl = document.getElementById('mm-pyth-a');
    const bEl = document.getElementById('mm-pyth-b');
    const formulaEl = document.getElementById('mm-pyth-formula');
    const noteEl = document.getElementById('mm-pyth-note');
    const wrapEl = document.getElementById('mm-pyth-svg-wrap');

    const update = () => {
      if (!aEl || !bEl) return;
      const a = Math.max(1, Math.min(15, Number.parseInt(aEl.value, 10) || 3));
      const b = Math.max(1, Math.min(15, Number.parseInt(bEl.value, 10) || 4));
      const c2 = a * a + b * b;
      const c = Math.sqrt(c2);
      const isExact = Number.isInteger(c);
      const cDisplay = isExact ? String(c) : c.toFixed(3);

      if (formulaEl) {
        const cLatex = isExact ? `${c}` : `\\sqrt{${c2}} \\approx ${cDisplay}`;
        formulaEl.innerHTML = renderMath(
          `$$a^2 + b^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c2} \\implies c = ${cLatex}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isExact
            ? isBg
              ? `Числата $(${a}, ${b}, ${c})$ образуват точна Питагорова тройка от цели числа.`
              : `The numbers $(${a}, ${b}, ${c})$ form an exact Pythagorean triple of whole numbers.`
            : isBg
              ? `Хипотенузата $c = \\sqrt{${c2}}$ не е цяло число (приблизително $${cDisplay}$), но равенството $a^2 + b^2 = c^2$ важи точно.`
              : `The hypotenuse $c = \\sqrt{${c2}}$ is not a whole number (about $${cDisplay}$), yet $a^2 + b^2 = c^2$ holds exactly.`
        );
      }

      if (wrapEl) {
        // Scaled right triangle vertically centered against the right-side area cards
        const maxLeg = Math.max(a, b);
        const scale = 136 / maxLeg;
        const w = Math.max(36, b * scale);
        const h = Math.max(36, a * scale);
        const x0 = 112;
        const y0 = 104 + h / 2;
        const x1 = x0 + w;
        const y1 = y0 - h;
        const sq = Math.min(14, w * 0.24, h * 0.24);
        // Outward normal for hypotenuse from (x0, y1) to (x1, y0)
        const hypLen = Math.hypot(w, h) || 1;
        const nx = h / hypLen;
        const ny = -w / hypLen;
        const cxLbl = (x0 + x1) / 2 + nx * 18;
        const cyLbl = (y0 + y1) / 2 + ny * 18;

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 212" role="img" aria-label="Right triangle with legs a and b">
            <!-- Right angle marker -->
            <path d="M ${x0} ${(y0 - sq).toFixed(1)} L ${(x0 + sq).toFixed(1)} ${(y0 - sq).toFixed(1)} L ${(x0 + sq).toFixed(1)} ${y0.toFixed(1)}" fill="none" stroke="#e06d38" stroke-width="1.8" />
            <!-- Triangle -->
            <polygon points="${x0},${y0.toFixed(1)} ${x1.toFixed(1)},${y0.toFixed(1)} ${x0},${y1.toFixed(1)}" fill="#fef3ec" fill-opacity="0.5" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
            <!-- Labels -->
            <text x="${x0 - 12}" y="${((y0 + y1) / 2 + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a = ${a}</text>
            <text x="${((x0 + x1) / 2).toFixed(1)}" y="${(y0 + 20).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">b = ${b}</text>
            <text x="${cxLbl.toFixed(1)}" y="${cyLbl.toFixed(1)}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">c = ${isExact ? c : `√${c2}`}</text>

            <!-- Area summary bars on right -->
            <rect x="306" y="34" width="134" height="36" rx="8" fill="#1c1e2a" />
            <text x="373" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">a² = ${a * a}</text>
            <rect x="306" y="84" width="134" height="36" rx="8" fill="#f7f8fa" stroke="#c5cad6" stroke-width="1.4" />
            <text x="373" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">b² = ${b * b}</text>
            <rect x="306" y="134" width="134" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
            <text x="373" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">c² = ${c2}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-pyth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-pyth') || '3,4').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'sieve-primes') {
    const LIMIT = 50;
    const SIEVE_STEPS = [
      { primes: [], current: null },
      { primes: [2], current: 2 },
      { primes: [2, 3], current: 3 },
      { primes: [2, 3, 5], current: 5 },
      { primes: [2, 3, 5, 7], current: 7 },
    ];
    let stepIdx = 0;
    let selectedNum = 36;

    const statusEl = document.getElementById('mm-sieve-status');
    const gridEl = document.getElementById('mm-sieve-grid');
    const factorEl = document.getElementById('mm-sieve-factor');
    const prevBtn = document.getElementById('mm-sieve-prev');
    const nextBtn = document.getElementById('mm-sieve-next');
    const resetBtn = document.getElementById('mm-sieve-reset');

    const updateFactorCard = () => {
      if (!factorEl) return;
      const factors = primeFactorize(selectedNum);
      const isPrime = factors.length === 1 && factors[0].exp === 1;
      const latex = formatFactorizationLatex(selectedNum);
      factorEl.innerHTML = renderMath(
        isPrime
          ? isBg
            ? `Избрано число $${selectedNum}$: просто число (дели се само на $1$ и $${selectedNum}$).`
            : `Selected number $${selectedNum}$: prime number (divisible only by $1$ and $${selectedNum}$).`
          : isBg
            ? `Разлагане на $${selectedNum}$ на прости множители: $${selectedNum} = ${latex}$.`
            : `Prime factorization of $${selectedNum}$: $${selectedNum} = ${latex}$.`
      );
    };

    const update = () => {
      const step = SIEVE_STEPS[stepIdx];
      const states = computeSieveStates(LIMIT, step.primes);
      const isFinished = stepIdx === SIEVE_STEPS.length - 1;

      if (statusEl) {
        if (stepIdx === 0) {
          statusEl.innerHTML = renderMath(
            isBg
              ? `Стъпка $0$ от $4$: всички числа от $2$ до $50$ чакат проверка. Натисни „Следваща стъпка“, за да започнеш с $p = 2$.`
              : `Step $0$ of $4$: all numbers from $2$ to $50$ await checking. Click Next step to start with $p = 2$.`
          );
        } else if (isFinished) {
          statusEl.innerHTML = renderMath(
            isBg
              ? `Стъпка $4$ от $4$: отсяхме кратните на $2$, $3$, $5$ и $7$ (до $\\sqrt{50}$). Всички $15$ останали числа са прости.`
              : `Step $4$ of $4$: multiples of $2$, $3$, $5$, and $7$ (up to $\\sqrt{50}$) are crossed out. All $15$ remaining numbers are prime.`
          );
        } else {
          statusEl.innerHTML = renderMath(
            isBg
              ? `Стъпка $${stepIdx}$ от $4$: запазваме простото число $p = ${step.current}$ и задраскваме всички негови кратни.`
              : `Step $${stepIdx}$ of $4$: keep prime $p = ${step.current}$ and cross out all of its multiples.`
          );
        }
      }

      if (gridEl) {
        const cells = [];
        for (let n = 2; n <= LIMIT; n++) {
          const st = states.get(n);
          let cls = 'mm-sieve-cell';
          if (st.status === 'composite') {
            cls += ' is-composite';
            if (st.crossedBy === step.current) cls += ' is-fresh';
          } else if (st.status === 'prime' || isFinished) {
            cls += ' is-prime';
            if (n === step.current) cls += ' is-current';
          }
          if (n === selectedNum) cls += ' is-selected';
          cells.push(
            `<button type="button" class="${cls}" data-sieve-n="${n}">${n}</button>`
          );
        }
        gridEl.innerHTML = cells.join('');
        gridEl.querySelectorAll('[data-sieve-n]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedNum = Number.parseInt(btn.getAttribute('data-sieve-n') || '36', 10);
            update();
          });
        });
      }

      updateFactorCard();
      if (prevBtn) prevBtn.disabled = stepIdx <= 0;
      if (nextBtn) nextBtn.disabled = stepIdx >= SIEVE_STEPS.length - 1;
      if (resetBtn) resetBtn.disabled = stepIdx <= 0;
    };

    prevBtn?.addEventListener('click', () => { stepIdx = Math.max(0, stepIdx - 1); update(); });
    nextBtn?.addEventListener('click', () => { stepIdx = Math.min(SIEVE_STEPS.length - 1, stepIdx + 1); update(); });
    resetBtn?.addEventListener('click', () => { stepIdx = 0; update(); });
    update();
  }

  if (type === 'signed-number-line') {
    const aEl = document.getElementById('mm-neg-a');
    const bEl = document.getElementById('mm-neg-b');
    const formulaEl = document.getElementById('mm-neg-formula');
    const noteEl = document.getElementById('mm-neg-note');
    const wrapEl = document.getElementById('mm-neg-svg-wrap');
    const modeBtns = Array.from(document.querySelectorAll('[data-neg-mode]'));
    let mode = 'mul';

    const fmtSigned = (n) => (n < 0 ? `(${n})` : String(n));

    const update = () => {
      if (!aEl || !bEl) return;
      const a = Math.max(-6, Math.min(6, Number.parseInt(aEl.value, 10) || 0));
      const b = Math.max(-6, Math.min(6, Number.parseInt(bEl.value, 10) || 0));
      const res = mode === 'add' ? a + b : a * b;

      modeBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-neg-mode') === mode);
      });

      if (formulaEl) {
        const op = mode === 'add' ? '+' : '\\cdot';
        formulaEl.innerHTML = renderMath(`$$${fmtSigned(a)} ${op} ${fmtSigned(b)} = ${res}$$`);
      }

      if (noteEl) {
        if (mode === 'add') {
          const dirBg = b > 0 ? `${b} стъпки надясно` : b < 0 ? `${Math.abs(b)} стъпки наляво` : 'оставаме на място';
          const dirEn = b > 0 ? `${b} steps right` : b < 0 ? `${Math.abs(b)} steps left` : 'staying in place';
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Започваме от точката $${a}$ и се придвижваме с ${dirBg}, за да стигнем до $${res}$.`
              : `Start at $${a}$ and move ${dirEn} to land on $${res}$.`
          );
        } else {
          let explainBg = '';
          let explainEn = '';
          if (a < 0 && b < 0) {
            explainBg = `И двете числа са отрицателни, затова посоката се обръща два пъти спрямо нулата и произведението е положително: $${res}$.`;
            explainEn = `Both factors are negative, reversing direction across zero twice to land on the positive value $${res}$.`;
          } else if ((a < 0 && b > 0) || (a > 0 && b < 0)) {
            explainBg = `Единият множител е отрицателен, а другият положителен, затова резултатът лежи отляво на нулата: $${res}$.`;
            explainEn = `One factor is negative and the other positive, placing the product to the left of zero at $${res}$.`;
          } else {
            explainBg = `Няма отрицателен множител, затова оставаме от дясната страна (или в нулата): $${res}$.`;
            explainEn = `With no negative factor, the product stays on the nonnegative side at $${res}$.`;
          }
          noteEl.innerHTML = renderLabNote(isBg ? explainBg : explainEn);
        }
      }

      if (wrapEl) {
        const maxRange = Math.max(10, Math.abs(a) + 2, Math.abs(res) + 2);
        const span = Math.min(36, Math.ceil(maxRange / 2) * 2);
        const xMin = 36;
        const xMax = 604;
        const axisY = 104;
        const mapX = (val) => xMin + ((val + span) / (2 * span)) * (xMax - xMin);
        const tickStep = span <= 12 ? 2 : span <= 20 ? 4 : 6;
        const ticks = [];
        for (let v = -span; v <= span; v += tickStep) {
          const x = mapX(v);
          const isZero = v === 0;
          ticks.push(`
            <line x1="${x.toFixed(1)}" y1="${isZero ? axisY - 10 : axisY - 5}" x2="${x.toFixed(1)}" y2="${isZero ? axisY + 10 : axisY + 5}" stroke="${isZero ? '#1c1e2a' : '#8b90a0'}" stroke-width="${isZero ? 2.2 : 1.2}" />
            <text x="${x.toFixed(1)}" y="${axisY + 26}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="${isZero ? 700 : 500}" fill="${isZero ? '#171821' : '#626778'}">${v}</text>
          `);
        }

        const x0 = mapX(0);
        const xA = mapX(a);
        const xRes = mapX(res);
        const midX = (mode === 'add' ? xA + xRes : x0 + xRes) / 2;
        const arcStart = mode === 'add' ? xA : x0;
        const arcPath =
          Math.abs(xRes - arcStart) > 2
            ? `<path d="M ${arcStart.toFixed(1)} ${axisY - 8} Q ${midX.toFixed(1)} ${axisY - 58} ${xRes.toFixed(1)} ${axisY - 8}" fill="none" stroke="#e06d38" stroke-width="2.2" marker-end="url(#mm-nl-arr)" />`
            : '';

        wrapEl.innerHTML = `
          <svg class="mm-numline-svg" viewBox="0 0 640 152" role="img" aria-label="Signed number line">
            <defs>
              <marker id="mm-nl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
              </marker>
            </defs>
            <line x1="24" y1="${axisY}" x2="616" y2="${axisY}" stroke="#1c1e2a" stroke-width="2" />
            ${ticks.join('')}
            ${arcPath}
            <circle cx="${xA.toFixed(1)}" cy="${axisY}" r="6" fill="#1c1e2a" />
            <text x="${xA.toFixed(1)}" y="${axisY - 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">a = ${a}</text>
            <circle cx="${xRes.toFixed(1)}" cy="${axisY}" r="7.5" fill="#e06d38" stroke="#ffffff" stroke-width="2" />
            <text x="${xRes.toFixed(1)}" y="${axisY - 56}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${res}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-neg-mode') || 'mul';
        update();
      });
    });
    document.querySelectorAll('[data-neg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, m] = (btn.getAttribute('data-neg') || '-2,-3,mul').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        mode = m || 'mul';
        update();
      });
    });
    update();
  }

  if (type === 'decimal-expander') {
    const aEl = document.getElementById('mm-dec-a');
    const bEl = document.getElementById('mm-dec-b');
    const formulaEl = document.getElementById('mm-dec-formula');
    const noteEl = document.getElementById('mm-dec-note');
    const chainEl = document.getElementById('mm-dec-chain');

    const update = () => {
      if (!aEl || !bEl) return;
      const a = Math.max(1, Math.min(20, Number.parseInt(aEl.value, 10) || 1));
      const b = Math.max(2, Math.min(16, Number.parseInt(bEl.value, 10) || 7));
      const info = computeDecimalExpansion(a, b);
      const g = gcd(a, b);
      const redB = b / g;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{${a}}{${b}} = ${info.latex} \\approx ${info.percentStr}\\%$$`
        );
      }

      if (noteEl) {
        const facLatex = formatFactorizationLatex(redB);
        const denExpr = facLatex === String(redB) ? `${redB}` : `${redB} = ${facLatex}`;
        if (info.isTerminating) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Десетичният запис е краен, защото след съкращаване знаменателят $${denExpr}$ има само прости множители $2$ и $5$ и остатъкът стига до $0$.`
              : `This decimal terminates because the reduced denominator $${denExpr}$ uses only prime factors $2$ and $5$, so the remainder reaches $0$.`
          );
        } else {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Десетичният запис е периодичен с период от $${info.repeating.length}$ цифри, защото знаменателят $${denExpr}$ съдържа прост множител, различен от $2$ и $5$.`
              : `This decimal repeats with a period of $${info.repeating.length}$ digits because the reduced denominator $${denExpr}$ has a prime factor other than $2$ and $5$.`
          );
        }
      }

      if (chainEl) {
        if (info.steps.length === 0) {
          chainEl.innerHTML = renderMath(
            isBg ? `Точно цяло число без остатък ($r_0 = 0$).` : `Exact whole number with zero remainder ($r_0 = 0$).`
          );
        } else {
          const remLbl = isBg ? 'ост.' : 'rem';
          const cards = info.steps.map((st, idx) => {
            const cls = st.remainder === 0 ? 'is-zero' : st.inCycle ? 'is-repeat' : '';
            const arrow = idx < info.steps.length - 1 ? '<span class="mm-dec-arrow" aria-hidden="true">&rarr;</span>' : '';
            return `
              <div class="mm-dec-step ${cls}">
                <span class="mm-dec-digit">${st.digit}</span>
                <span class="mm-dec-rem">${remLbl} ${st.remainder}</span>
              </div>
              ${arrow}
            `;
          });
          if (!info.isTerminating) {
            cards.push(`<span class="mm-dec-arrow" aria-hidden="true">&#8634;</span>`);
          }
          chainEl.innerHTML = cards.join('');
        }
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-dec') || '1,7').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'sqrt2-approximator') {
    const pEl = document.getElementById('mm-sq2-p');
    const qEl = document.getElementById('mm-sq2-q');
    const formulaEl = document.getElementById('mm-sq2-formula');
    const noteEl = document.getElementById('mm-sq2-note');
    const wrapEl = document.getElementById('mm-sq2-svg-wrap');

    const update = () => {
      if (!pEl || !qEl) return;
      const p = Math.max(1, Math.min(200, Number.parseInt(pEl.value, 10) || 17));
      const q = Math.max(1, Math.min(150, Number.parseInt(qEl.value, 10) || 12));
      const res = evaluateSqrt2Approx(p, q);
      const sign = res.gap > 0 ? '>' : '<';

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{${res.p}}{${res.q}} \\approx ${res.ratio.toFixed(6)}, \\qquad p^2 - 2q^2 = ${res.pSq} - ${res.twoQSq} = ${res.gap} \\neq 0$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Тъй като $${res.pSq} ${sign} ${res.twoQSq}$, дробта $\\frac{${res.p}}{${res.q}}$ е ${res.side === 'above' ? 'по-голяма' : 'по-малка'} от $\\sqrt{2} \\approx 1.414214$ с грешка $${res.error.toFixed(6)}$. Целочислената разлика никога не може да стане $0$.`
            : `Since $${res.pSq} ${sign} ${res.twoQSq}$, the fraction $\\frac{${res.p}}{${res.q}}$ sits ${res.side === 'above' ? 'above' : 'below'} $\\sqrt{2} \\approx 1.414214$ by $${res.error.toFixed(6)}$. The integer gap can never hit $0$.`
        );
      }

      if (wrapEl) {
        const minVal = Math.min(1.2, res.ratio - 0.05);
        const maxVal = Math.max(1.6, res.ratio + 0.05);
        const mapX = (v) => 48 + ((v - minVal) / (maxVal - minVal)) * 544;
        const xSqrt = mapX(Math.SQRT2);
        const xFrac = mapX(res.ratio);
        const axisY = 82;

        wrapEl.innerHTML = `
          <svg class="mm-numline-svg" viewBox="0 0 640 132" role="img" aria-label="Approximation of sqrt(2)">
            <line x1="36" y1="${axisY}" x2="604" y2="${axisY}" stroke="#1c1e2a" stroke-width="2" />
            <line x1="${xSqrt.toFixed(1)}" y1="${axisY - 22}" x2="${xSqrt.toFixed(1)}" y2="${axisY + 22}" stroke="#1c1e2a" stroke-width="2.4" />
            <circle cx="${xSqrt.toFixed(1)}" cy="${axisY}" r="5.5" fill="#1c1e2a" />
            <text x="${xSqrt.toFixed(1)}" y="${axisY + 40}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">√2 ≈ 1.4142</text>

            <line x1="${xSqrt.toFixed(1)}" y1="${axisY}" x2="${xFrac.toFixed(1)}" y2="${axisY}" stroke="#e06d38" stroke-width="4" />
            <circle cx="${xFrac.toFixed(1)}" cy="${axisY}" r="7" fill="#e06d38" stroke="#ffffff" stroke-width="2" />
            <text x="${xFrac.toFixed(1)}" y="${axisY - 26}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${res.p}/${res.q} ≈ ${res.ratio.toFixed(4)}</text>
          </svg>
        `;
      }
    };

    [pEl, qEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-sq2]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, q] = (btn.getAttribute('data-sq2') || '17,12').split(',');
        if (pEl) pEl.value = p;
        if (qEl) qEl.value = q;
        update();
      });
    });
    update();
  }

  if (type === 'power-ladder') {
    const aEl = document.getElementById('mm-pow-a');
    const mEl = document.getElementById('mm-pow-m');
    const nEl = document.getElementById('mm-pow-n');
    const formulaEl = document.getElementById('mm-pow-formula');
    const noteEl = document.getElementById('mm-pow-note');
    const ladderEl = document.getElementById('mm-pow-ladder');

    const formatPowerVal = (base, exp) => {
      if (exp >= 0) return String(Math.pow(base, exp));
      return `\\frac{1}{${Math.pow(base, -exp)}}`;
    };

    const update = () => {
      if (!aEl || !mEl || !nEl) return;
      const a = Math.max(2, Math.min(10, Number.parseInt(aEl.value, 10) || 2));
      const m = Math.max(-2, Math.min(4, Number.parseInt(mEl.value, 10) || 0));
      const n = Math.max(-2, Math.min(4, Number.parseInt(nEl.value, 10) || 0));
      const sum = m + n;

      if (formulaEl) {
        const valM = formatPowerVal(a, m);
        const valN = formatPowerVal(a, n);
        const valSum = formatPowerVal(a, sum);
        formulaEl.innerHTML = renderMath(
          `$$${a}^{${m}} \\cdot ${a}^{${n}} = ${valM} \\cdot ${valN} = ${a}^{${sum}} = ${valSum}$$`
        );
      }

      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Събираме показателите $${m} + (${n}) = ${sum}$. Всяка стъпка надясно по стълбицата по-долу дели стойността на $${a}$.`
            : `Adding the exponents gives $${m} + (${n}) = ${sum}$. Every step to the right along the ladder below divides the value by $${a}$.`
        );
      }

      if (ladderEl) {
        const minE = Math.min(-2, sum, m, n);
        const maxE = Math.max(3, sum, m, n);
        const rungs = computePowerLadder(a, minE, maxE);
        ladderEl.innerHTML = rungs
          .map((r) => {
            const tags = [];
            if (r.exp === m) tags.push('m');
            if (r.exp === n) tags.push('n');
            if (r.exp === sum) tags.push('m+n');
            const isHi = r.exp === sum;
            const isZero = r.exp === 0;
            return `
              <div class="mm-power-rung ${isHi ? 'is-highlight' : ''} ${isZero ? 'is-zero' : ''}">
                <span class="mm-power-exp">${renderMath(`$${a}^{${r.exp}}$`)}</span>
                <span class="mm-power-val">${renderMath(`$${r.latex}$`)}</span>
                ${tags.length > 0 ? `<span class="mm-power-tag">${tags.join(', ')}</span>` : ''}
              </div>
            `;
          })
          .join('');
      }
    };

    [aEl, mEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-pow]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, m, n] = (btn.getAttribute('data-pow') || '2,3,-1').split(',');
        if (aEl) aEl.value = a;
        if (mEl) mEl.value = m;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'euclid-gcd-lab') {
    const aEl = document.getElementById('mm-euc-a');
    const bEl = document.getElementById('mm-euc-b');
    const formulaEl = document.getElementById('mm-euc-formula');
    const noteEl = document.getElementById('mm-euc-note');
    const stepsEl = document.getElementById('mm-euc-steps');

    const update = () => {
      if (!aEl || !bEl) return;
      const a = Math.max(1, Math.min(5000, Number.parseInt(aEl.value, 10) || 252));
      const b = Math.max(1, Math.min(5000, Number.parseInt(bEl.value, 10) || 105));
      const res = computeEuclideanSteps(a, b);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\gcd(${res.a}, ${res.b}) = ${res.gcd}, \\qquad \\operatorname{lcm}(${res.a}, ${res.b}) = \\frac{${res.a} \\cdot ${res.b}}{${res.gcd}} = ${res.lcm}$$`
        );
      }
      if (noteEl) {
        const coprimeBg = res.gcd === 1 ? ' Числата са взаимно прости.' : '';
        const coprimeEn = res.gcd === 1 ? ' The numbers are coprime.' : '';
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Алгоритъмът на Евклид завършва за $${res.steps.length}$ стъпки. Последният ненулев остатък е $${res.gcd}$.${coprimeBg}`
            : `Euclid’s algorithm finishes in $${res.steps.length}$ steps. The last nonzero remainder is $${res.gcd}$.${coprimeEn}`
        );
      }
      if (stepsEl) {
        stepsEl.innerHTML = res.steps
          .map((st, idx) => {
            const isGcdStep = idx === res.steps.length - 1;
            const badge = isGcdStep
              ? isBg
                ? `НОД = ${res.gcd}`
                : `gcd = ${res.gcd}`
              : isBg
                ? `остатък ${st.r}`
                : `rem ${st.r}`;
            return `
              <div class="mm-euc-row ${isGcdStep ? 'is-final' : ''}">
                <span class="mm-euc-idx">${idx + 1}.</span>
                <span class="mm-euc-eq">${renderMath(`$${st.a} = ${st.b} \\cdot ${st.q} + ${st.r}$`)}</span>
                <span class="mm-euc-badge">${badge}</span>
              </div>
            `;
          })
          .join('');
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-euc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-euc') || '252,105').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'logarithm-scale') {
    const aEl = document.getElementById('mm-log-a');
    const mEl = document.getElementById('mm-log-m');
    const nEl = document.getElementById('mm-log-n');
    const formulaEl = document.getElementById('mm-log-formula');
    const noteEl = document.getElementById('mm-log-note');
    const wrapEl = document.getElementById('mm-log-svg-wrap');

    const update = () => {
      if (!aEl || !mEl || !nEl) return;
      const a = Math.max(2, Math.min(10, Number.parseInt(aEl.value, 10) || 2));
      const m = Math.max(0, Math.min(4, Number.parseInt(mEl.value, 10) || 0));
      const n = Math.max(0, Math.min(4, Number.parseInt(nEl.value, 10) || 0));
      const x = Math.pow(a, m);
      const y = Math.pow(a, n);
      const xy = Math.pow(a, m + n);
      const sum = m + n;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\log_{${a}}(${x} \\cdot ${y}) = \\log_{${a}}(${xy}) = ${m} + ${n} = ${sum}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Тъй като $${a}^{${m}} = ${x}$ и $${a}^{${n}} = ${y}$, умножението $${x} \\cdot ${y} = ${xy}$ на горната скала съответства на събирането $${m} + ${n} = ${sum}$ на долната логаритмична скала.`
            : `Because $${a}^{${m}} = ${x}$ and $${a}^{${n}} = ${y}$, multiplying $${x} \\cdot ${y} = ${xy}$ on the top scale matches adding $${m} + ${n} = ${sum}$ on the bottom logarithmic scale.`
        );
      }
      if (wrapEl) {
        const maxExp = Math.max(5, sum);
        const mapX = (e) => 64 + (e / maxExp) * 512;
        const nodes = [];
        for (let e = 0; e <= maxExp; e++) {
          const cx = mapX(e);
          const pVal = Math.pow(a, e);
          const isHi = e === sum;
          const isPart = e === m || e === n;
          const topFill = isHi ? '#e06d38' : isPart ? '#1c1e2a' : '#f7f8fa';
          const topCol = isHi || isPart ? '#ffffff' : '#171821';
          const botFill = isHi ? '#fef3ec' : isPart ? '#f0f2f6' : '#ffffff';
          const botStroke = isHi ? '#e06d38' : isPart ? '#1c1e2a' : '#d5dae4';
          const botCol = isHi ? '#c45624' : '#171821';

          nodes.push(`
            <rect x="${(cx - 32).toFixed(1)}" y="24" width="64" height="32" rx="7" fill="${topFill}" stroke="#1c1e2a" stroke-width="1.3" />
            <text x="${cx.toFixed(1)}" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${topCol}">${pVal}</text>
            <line x1="${cx.toFixed(1)}" y1="60" x2="${cx.toFixed(1)}" y2="92" stroke="#9ba0b0" stroke-width="1.3" stroke-dasharray="3 3" />
            <rect x="${(cx - 26).toFixed(1)}" y="96" width="52" height="32" rx="7" fill="${botFill}" stroke="${botStroke}" stroke-width="1.6" />
            <text x="${cx.toFixed(1)}" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${botCol}">${e}</text>
          `);
        }

        wrapEl.innerHTML = `
          <svg class="mm-numline-svg" viewBox="0 0 640 146" role="img" aria-label="Logarithmic scale">
            ${nodes.join('')}
          </svg>
        `;
      }
    };

    [aEl, mEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-log]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, m, n] = (btn.getAttribute('data-log') || '2,2,3').split(',');
        if (aEl) aEl.value = a;
        if (mEl) mEl.value = m;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'archimedes-circle-lab') {
    const nEl = document.getElementById('mm-arch-n');
    const rEl = document.getElementById('mm-arch-r');
    const formulaEl = document.getElementById('mm-arch-formula');
    const noteEl = document.getElementById('mm-arch-note');
    const wrapEl = document.getElementById('mm-arch-svg-wrap');

    const update = () => {
      if (!nEl || !rEl) return;
      const n = Math.max(3, Math.min(60, Number.parseInt(nEl.value, 10) || 6));
      const r = Math.max(1, Math.min(20, Number.parseInt(rEl.value, 10) || 5));
      const info = computeArchimedesPolygon(n, r);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$S_{${info.n}} = ${info.polyArea.toFixed(2)} \\;\\longrightarrow\\; S_{\\text{circle}} = \\pi \\cdot ${info.r}^2 \\approx ${info.circleArea.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Вписаният правилен $${info.n}$-ъгълник дава приближение $\\pi \\approx ${info.piApprox.toFixed(4)}$ и покрива $${info.coveragePct.toFixed(1)}\\%$ от лицето на кръга.`
            : `The inscribed regular $${info.n}$-gon approximates $\\pi \\approx ${info.piApprox.toFixed(4)}$ and covers $${info.coveragePct.toFixed(1)}\\%$ of the disk’s area.`
        );
      }
      if (wrapEl) {
        const cx = 148;
        const cy = 104;
        const R = 74;
        const pts = [];
        const spokes = [];
        for (let i = 0; i < info.n; i++) {
          const ang = -Math.PI / 2 + (2 * Math.PI * i) / info.n;
          const px = cx + R * Math.cos(ang);
          const py = cy + R * Math.sin(ang);
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          if (info.n <= 24) {
            spokes.push(
              `<line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#e06d38" stroke-width="1" stroke-opacity="0.55" />`
            );
          }
        }

        const lblPoly = isBg ? `Многоъгълник (n = ${info.n})` : `Polygon (n = ${info.n})`;
        const lblDisk = isBg ? `Точен кръг (πr²)` : `Exact circle (πr²)`;

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 208" role="img" aria-label="Inscribed polygon in circle">
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" stroke-dasharray="4 3" />
            <polygon points="${pts.join(' ')}" fill="#fef3ec" stroke="#e06d38" stroke-width="2" stroke-linejoin="round" />
            ${spokes.join('')}
            <circle cx="${cx}" cy="${cy}" r="3.2" fill="#1c1e2a" />

            <rect x="268" y="42" width="168" height="52" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
            <text x="352" y="63" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblPoly}</text>
            <text x="352" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">S = ${info.polyArea.toFixed(2)}</text>

            <rect x="268" y="110" width="168" height="52" rx="9" fill="#1c1e2a" />
            <text x="352" y="131" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#cfd3df">${lblDisk}</text>
            <text x="352" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">S = ${info.circleArea.toFixed(2)}</text>
          </svg>
        `;
      }
    };

    [nEl, rEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-arch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, r] = (btn.getAttribute('data-arch') || '6,5').split(',');
        if (nEl) nEl.value = n;
        if (rEl) rEl.value = r;
        update();
      });
    });
    update();
  }

  if (type === 'linear-balance-lab') {
    const aEl = document.getElementById('mm-lin-a');
    const bEl = document.getElementById('mm-lin-b');
    const cEl = document.getElementById('mm-lin-c');
    const formulaEl = document.getElementById('mm-lin-formula');
    const noteEl = document.getElementById('mm-lin-note');
    const wrapEl = document.getElementById('mm-lin-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !cEl) return;
      const a = Math.max(-20, Math.min(20, Number.parseInt(aEl.value, 10) || 0));
      const b = Math.max(-50, Math.min(50, Number.parseInt(bEl.value, 10) || 0));
      const c = Math.max(-50, Math.min(50, Number.parseInt(cEl.value, 10) || 0));
      const res = solveLinearEquation(a, b, c);
      const bPart = b === 0 ? '' : b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`;

      if (formulaEl) {
        if (res.status === 'unique') {
          formulaEl.innerHTML = renderMath(
            `$$${a}x${bPart} = ${c} \\iff ${a}x = ${res.rhs} \\iff x = ${res.latex}$$`
          );
        } else {
          formulaEl.innerHTML = renderMath(
            `$$0 \\cdot x${bPart} = ${c} \\iff 0 \\cdot x = ${res.rhs}$$`
          );
        }
      }

      if (noteEl) {
        if (res.status === 'unique') {
          const opBg = b >= 0 ? `изваждаме $${b}$` : `прибавяме $${Math.abs(b)}$`;
          const opEn = b >= 0 ? `subtract $${b}$` : `add $${Math.abs(b)}$`;
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Стъпка 1: ${opBg} от двете страни и получаваме $${a}x = ${res.rhs}$. Стъпка 2: делим двете страни на $${a}$ и намираме единственото решение $x = ${res.latex}$.`
              : `Step 1: ${opEn} on both sides to get $${a}x = ${res.rhs}$. Step 2: divide both sides by $${a}$ to isolate the unique solution $x = ${res.latex}$.`
          );
        } else if (res.status === 'infinite') {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Тъй като $a = 0$ и $b = c$, получаваме тъждеството $0 = 0$: всяко реално число $x \\in \\mathbb{R}$ е решение.`
              : `Because $a = 0$ and $b = c$, we get the identity $0 = 0$: every real number $x \\in \\mathbb{R}$ is a solution.`
          );
        } else {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Тъй като $a = 0$, но $b \\neq c$, получаваме противоречието $0 = ${res.rhs}$: уравнението няма решение.`
              : `Because $a = 0$ while $b \\neq c$, we get the contradiction $0 = ${res.rhs}$: the equation has no solution.`
          );
        }
      }

      if (wrapEl) {
        const leftTxt = `${a}x${b === 0 ? '' : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`}`;
        const solTxt =
          res.status === 'unique'
            ? `x = ${res.den === 1 ? res.num : `${res.num}/${res.den}`}`
            : res.status === 'infinite'
              ? isBg
                ? 'всяко x'
                : 'all x'
              : isBg
                ? 'няма решение'
                : 'no solution';

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 156" role="img" aria-label="Equation balance scale">
            <line x1="70" y1="88" x2="390" y2="88" stroke="#1c1e2a" stroke-width="3" stroke-linecap="round" />
            <polygon points="230,90 210,136 250,136" fill="#1c1e2a" />
            <line x1="184" y1="136" x2="276" y2="136" stroke="#1c1e2a" stroke-width="2.4" stroke-linecap="round" />

            <rect x="64" y="36" width="132" height="42" rx="9" fill="#1c1e2a" />
            <text x="130" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">${leftTxt}</text>

            <rect x="264" y="36" width="132" height="42" rx="9" fill="#1c1e2a" />
            <text x="330" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">${c}</text>

            <rect x="174" y="18" width="112" height="32" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
            <text x="230" y="39" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${solTxt}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-lin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-lin') || '3,-7,11').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'similar-triangles-lab') {
    const aEl = document.getElementById('mm-sim-a');
    const bEl = document.getElementById('mm-sim-b');
    const kEl = document.getElementById('mm-sim-k');
    const formulaEl = document.getElementById('mm-sim-formula');
    const noteEl = document.getElementById('mm-sim-note');
    const wrapEl = document.getElementById('mm-sim-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !kEl) return;
      const res = computeSimilarity(aEl.value, bEl.value, kEl.value);
      const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, ''));
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$k = ${fmt(res.k)}, \\quad \\frac{a'}{a} = \\frac{${fmt(res.aPrime)}}{${fmt(res.a)}} = ${fmt(res.k)}, \\quad \\frac{S'}{S} = \\frac{${fmt(res.areaPrime)}}{${fmt(res.area)}} = ${fmt(res.areaRatio)} = k^2$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Катетите растат от $${fmt(res.a)}$ и $${fmt(res.b)}$ до $${fmt(res.aPrime)}$ и $${fmt(res.bPrime)}$ ($${fmt(res.k)}$ пъти), а лицето нараства от $${fmt(res.area)}$ до $${fmt(res.areaPrime)}$ ($${fmt(res.areaRatio)}$ пъти).`
            : `The legs scale from $${fmt(res.a)}$ and $${fmt(res.b)}$ to $${fmt(res.aPrime)}$ and $${fmt(res.bPrime)}$ ($${fmt(res.k)}\\times$), while area grows from $${fmt(res.area)}$ to $${fmt(res.areaPrime)}$ ($${fmt(res.areaRatio)}\\times$).`
        );
      }
      if (wrapEl) {
        const maxDim = Math.max(res.aPrime, res.bPrime, res.a, res.b, 6);
        const pxPerUnit = 112 / maxDim;
        const w1 = res.b * pxPerUnit;
        const h1 = res.a * pxPerUnit;
        const w2 = res.bPrime * pxPerUnit;
        const h2 = res.aPrime * pxPerUnit;
        const x1 = 54;
        const baseY = 166;
        const x2 = 236;
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 198" role="img" aria-label="Similar right triangles">
            <polygon points="${x1},${baseY} ${x1 + w1},${baseY} ${x1},${baseY - h1}" fill="#1c1e2a" fill-opacity="0.12" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
            <text x="${x1 + w1 / 2}" y="${baseY + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">b = ${fmt(res.b)}</text>
            <text x="${x1 - 8}" y="${baseY - h1 / 2 + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${fmt(res.a)}</text>

            <text x="196" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">×${fmt(res.k)} →</text>

            <polygon points="${x2},${baseY} ${x2 + w2},${baseY} ${x2},${baseY - h2}" fill="#fef3ec" stroke="#e06d38" stroke-width="2.4" stroke-linejoin="round" />
            <text x="${x2 + w2 / 2}" y="${baseY + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">b′ = ${fmt(res.bPrime)}</text>
            <text x="${x2 - 8}" y="${baseY - h2 / 2 + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${fmt(res.aPrime)}</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, kEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-sim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, k] = (btn.getAttribute('data-sim') || '3,4,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (kEl) kEl.value = k;
        update();
      });
    });
    update();
  }

  if (type === 'coordinate-distance-lab') {
    const x1El = document.getElementById('mm-coord-x1');
    const y1El = document.getElementById('mm-coord-y1');
    const x2El = document.getElementById('mm-coord-x2');
    const y2El = document.getElementById('mm-coord-y2');
    const formulaEl = document.getElementById('mm-coord-formula');
    const noteEl = document.getElementById('mm-coord-note');
    const wrapEl = document.getElementById('mm-coord-svg-wrap');

    const update = () => {
      if (!x1El || !y1El || !x2El || !y2El) return;
      const m = computeCoordinateMetrics(x1El.value, y1El.value, x2El.value, y2El.value);
      const distStr = m.isExactInt ? String(m.dist) : m.dist.toFixed(2);
      const fmtCoord = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$d(A, B) = \\sqrt{(${m.dx})^2 + (${m.dy})^2} = \\sqrt{${m.distSq}} ${m.isExactInt ? '=' : '\\approx'} ${distStr}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Хоризонтална стъпка $|\\Delta x| = ${Math.abs(m.dx)}$, вертикална стъпка $|\\Delta y| = ${Math.abs(m.dy)}$. Средата на $AB$ е $M(${fmtCoord(m.midX)}, ${fmtCoord(m.midY)})$.`
            : `Horizontal leg $|\\Delta x| = ${Math.abs(m.dx)}$, vertical leg $|\\Delta y| = ${Math.abs(m.dy)}$. Midpoint of $AB$ is $M(${fmtCoord(m.midX)}, ${fmtCoord(m.midY)})$.`
        );
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 112;
        const step = 15;
        const toX = (x) => cx + x * step;
        const toY = (y) => cy - y * step;
        const ax = toX(m.x1);
        const ay = toY(m.y1);
        const bx = toX(m.x2);
        const by = toY(m.y2);
        const mx = toX(m.midX);
        const my = toY(m.midY);
        const grid = [];
        for (let i = -6; i <= 6; i++) {
          const gx = toX(i);
          const gy = toY(i);
          grid.push(`<line x1="${gx}" y1="${cy - 90}" x2="${gx}" y2="${cy + 90}" stroke="#edf0f5" stroke-width="1" />`);
          grid.push(`<line x1="${cx - 90}" y1="${gy}" x2="${cx + 90}" y2="${gy}" stroke="#edf0f5" stroke-width="1" />`);
        }
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 224" role="img" aria-label="Coordinate plane distance">
            ${grid.join('')}
            <line x1="${cx - 98}" y1="${cy}" x2="${cx + 98}" y2="${cy}" stroke="#9ba0b0" stroke-width="1.5" />
            <line x1="${cx}" y1="${cy - 96}" x2="${cx}" y2="${cy + 96}" stroke="#9ba0b0" stroke-width="1.5" />
            <text x="${cx + 104}" y="${cy + 4}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">x</text>
            <text x="${cx + 6}" y="${cy - 94}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">y</text>

            <polygon points="${ax},${ay} ${bx},${ay} ${bx},${by}" fill="#fef3ec" fill-opacity="0.7" />
            <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${ay}" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="4 3" />
            <line x1="${bx}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="4 3" />
            <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#e06d38" stroke-width="2.8" />

            <circle cx="${ax}" cy="${ay}" r="4.5" fill="#1c1e2a" />
            <circle cx="${bx}" cy="${by}" r="4.5" fill="#1c1e2a" />
            <circle cx="${mx}" cy="${my}" r="3.6" fill="#e06d38" stroke="#ffffff" stroke-width="1.2" />

            <text x="${ax - 6}" y="${ay - 8}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">A(${m.x1},${m.y1})</text>
            <text x="${bx + 6}" y="${by - 8}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">B(${m.x2},${m.y2})</text>
          </svg>
        `;
      }
    };

    [x1El, y1El, x2El, y2El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-coord]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [x1, y1, x2, y2] = (btn.getAttribute('data-coord') || '1,1,4,5').split(',');
        if (x1El) x1El.value = x1;
        if (y1El) y1El.value = y1;
        if (x2El) x2El.value = x2;
        if (y2El) y2El.value = y2;
        update();
      });
    });
    update();
  }

  if (type === 'quadratic-lab') {
    const aEl = document.getElementById('mm-quad-a');
    const bEl = document.getElementById('mm-quad-b');
    const cEl = document.getElementById('mm-quad-c');
    const formulaEl = document.getElementById('mm-quad-formula');
    const noteEl = document.getElementById('mm-quad-note');
    const wrapEl = document.getElementById('mm-quad-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !cEl) return;
      const res = solveQuadraticEquation(aEl.value, bEl.value, cEl.value);
      const fmt = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(2));
      if (formulaEl) {
        const rootsLatex =
          res.status === 'two'
            ? `x_1 = ${fmt(res.roots[0])}, \\quad x_2 = ${fmt(res.roots[1])}`
            : res.status === 'one'
              ? `x = ${fmt(res.roots[0])}`
              : isBg
                ? '\\text{няма реални корени}'
                : '\\text{no real roots}';
        formulaEl.innerHTML = renderMath(
          `$$D = (${res.b})^2 - 4(${res.a})(${res.c}) = ${res.discriminant} \\implies ${rootsLatex}$$`
        );
      }
      if (noteEl) {
        const msgBg =
          res.status === 'two'
            ? `Тъй като $D > 0$, параболата пресича оста $Ox$ в две точки. Върхът е в $V(${fmt(res.vertexX)}, ${fmt(res.vertexY)})$.`
            : res.status === 'one'
              ? `Тъй като $D = 0$, параболата докосва оста $Ox$ точно във върха си $V(${fmt(res.vertexX)}, 0)$.`
              : `Тъй като $D < 0$, параболата остава изцяло от едната страна на оста $Ox$ и няма реални корени.`;
        const msgEn =
          res.status === 'two'
            ? `Because $D > 0$, the parabola crosses the $x$-axis twice. Its vertex is at $V(${fmt(res.vertexX)}, ${fmt(res.vertexY)})$.`
            : res.status === 'one'
              ? `Because $D = 0$, the parabola touches the $x$-axis at its vertex $V(${fmt(res.vertexX)}, 0)$.`
              : `Because $D < 0$, the parabola never crosses the $x$-axis and has no real roots.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 114;
        const sx = 28;
        const sy = 14;
        const pts = [];
        for (let x = -6; x <= 6; x += 0.2) {
          const y = res.a * x * x + res.b * x + res.c;
          if (y >= -7 && y <= 7) {
            pts.push(`${(cx + x * sx).toFixed(1)},${(cy - y * sy).toFixed(1)}`);
          }
        }
        const rootDots = res.roots
          .filter((r) => r >= -6 && r <= 6)
          .map(
            (r) =>
              `<circle cx="${(cx + r * sx).toFixed(1)}" cy="${cy}" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />`
          )
          .join('');
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 220" role="img" aria-label="Quadratic parabola">
            <line x1="48" y1="${cy}" x2="412" y2="${cy}" stroke="#9ba0b0" stroke-width="1.5" />
            <line x1="${cx}" y1="16" x2="${cx}" y2="206" stroke="#9ba0b0" stroke-width="1.5" />
            <text x="408" y="${cy - 6}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">x</text>
            <text x="${cx + 6}" y="24" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">y</text>
            ${pts.length > 1 ? `<polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.6" stroke-linejoin="round" />` : ''}
            ${rootDots}
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-quad]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-quad') || '1,-3,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'linear-system-lab') {
    const a1El = document.getElementById('mm-sys-a1');
    const b1El = document.getElementById('mm-sys-b1');
    const c1El = document.getElementById('mm-sys-c1');
    const a2El = document.getElementById('mm-sys-a2');
    const b2El = document.getElementById('mm-sys-b2');
    const c2El = document.getElementById('mm-sys-c2');
    const formulaEl = document.getElementById('mm-sys-formula');
    const noteEl = document.getElementById('mm-sys-note');
    const wrapEl = document.getElementById('mm-sys-svg-wrap');

    const update = () => {
      if (!a1El || !b1El || !c1El || !a2El || !b2El || !c2El) return;
      const res = solveLinearSystem2x2(a1El.value, b1El.value, c1El.value, a2El.value, b2El.value, c2El.value);
      const fmt = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(2));
      if (formulaEl) {
        const solLatex =
          res.status === 'unique'
            ? `(x, y) = (${fmt(res.x)}, ${fmt(res.y)})`
            : res.status === 'infinite'
              ? isBg
                ? '\\text{безброй решения (съвпадащи прави)}'
                : '\\text{infinitely many solutions}'
              : isBg
                ? '\\text{няма решение (успоредни прави)}'
                : '\\text{no solution (parallel lines)}';
        formulaEl.innerHTML = renderMath(
          `$$\\Delta = ${res.det}, \\quad \\Delta_x = ${res.detX}, \\quad \\Delta_y = ${res.detY} \\implies ${solLatex}$$`
        );
      }
      if (noteEl) {
        const msgBg =
          res.status === 'unique'
            ? `Двете прави се пресичат в точно една точка $(${fmt(res.x)}, ${fmt(res.y)})$: тъмната права е първото уравнение, а медната е второто.`
            : res.status === 'infinite'
              ? `И трите определителя са нула: двете уравнения описват една и съща права и имат безброй общи точки.`
              : `Главният определител е $\\Delta = 0$, но $\\Delta_x$ или $\\Delta_y$ е различен от нула: правите са успоредни и не се пресичат.`;
        const msgEn =
          res.status === 'unique'
            ? `The two lines intersect at the unique point $(${fmt(res.x)}, ${fmt(res.y)})$: dark line for equation 1, copper line for equation 2.`
            : res.status === 'infinite'
              ? `All three determinants vanish: both equations describe the same line with infinitely many solutions.`
              : `Main determinant $\\Delta = 0$ while $\\Delta_x$ or $\\Delta_y$ is nonzero: the lines are parallel and never meet.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 112;
        const scale = 16;
        const toX = (x) => cx + x * scale;
        const toY = (y) => cy - y * scale;
        const lineSvg = (a, b, c, color, dash = '') => {
          if (a === 0 && b === 0) return '';
          let p1;
          let p2;
          if (Math.abs(b) >= Math.abs(a)) {
            p1 = [-7, (c - a * -7) / b];
            p2 = [7, (c - a * 7) / b];
          } else {
            p1 = [(c - b * -6) / a, -6];
            p2 = [(c - b * 6) / a, 6];
          }
          return `<line x1="${toX(p1[0]).toFixed(1)}" y1="${toY(p1[1]).toFixed(1)}" x2="${toX(p2[0]).toFixed(1)}" y2="${toY(p2[1]).toFixed(1)}" stroke="${color}" stroke-width="2.5" ${dash} />`;
        };
        const dot =
          res.status === 'unique' && Math.abs(res.x) <= 7 && Math.abs(res.y) <= 6
            ? `<circle cx="${toX(res.x).toFixed(1)}" cy="${toY(res.y).toFixed(1)}" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />`
            : '';
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 224" role="img" aria-label="Two linear equations graph">
            <line x1="90" y1="${cy}" x2="370" y2="${cy}" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${cx}" y1="16" x2="${cx}" y2="208" stroke="#9ba0b0" stroke-width="1.4" />
            ${lineSvg(res.a1, res.b1, res.c1, '#1c1e2a')}
            ${lineSvg(res.a2, res.b2, res.c2, '#e06d38', res.status === 'infinite' ? 'stroke-dasharray="7 5"' : '')}
            ${dot}
          </svg>
        `;
      }
    };

    [a1El, b1El, c1El, a2El, b2El, c2El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-sys]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a1, b1, c1, a2, b2, c2] = (btn.getAttribute('data-sys') || '1,1,5,1,-1,1').split(',');
        if (a1El) a1El.value = a1;
        if (b1El) b1El.value = b1;
        if (c1El) c1El.value = c1;
        if (a2El) a2El.value = a2;
        if (b2El) b2El.value = b2;
        if (c2El) c2El.value = c2;
        update();
      });
    });
    update();
  }

  if (type === 'line-slope-lab') {
    const kEl = document.getElementById('mm-line-k');
    const nEl = document.getElementById('mm-line-n');
    const formulaEl = document.getElementById('mm-line-formula');
    const noteEl = document.getElementById('mm-line-note');
    const wrapEl = document.getElementById('mm-line-svg-wrap');

    const update = () => {
      if (!kEl || !nEl) return;
      const res = computeLineEquation(kEl.value, nEl.value);
      const fmt = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(2));
      const nPart = res.n === 0 ? '' : res.n > 0 ? ` + ${fmt(res.n)}` : ` - ${fmt(Math.abs(res.n))}`;
      const eqLatex = res.k === 0 ? `y = ${fmt(res.n)}` : `y = ${fmt(res.k)}x${nPart}`;
      if (formulaEl) {
        const xIntLatex = res.xIntercept !== null ? `\\left(${fmt(res.xIntercept)}, 0\\right)` : isBg ? '\\text{няма}' : '\\text{none}';
        formulaEl.innerHTML = renderMath(
          `$$${eqLatex}, \\quad Oy: (0, ${fmt(res.n)}), \\quad Ox: ${xIntLatex}$$`
        );
      }
      if (noteEl) {
        const perpTxt =
          res.perpSlope !== null
            ? isBg
              ? `Перпендикулярната права (пунктир) има наклон $k_\\perp = ${fmt(res.perpSlope)}$.`
              : `The perpendicular line (dashed) has slope $k_\\perp = ${fmt(res.perpSlope)}$.`
            : isBg
              ? `Хоризонталната права има наклон $k = 0$, а перпендикулярната ѝ е вертикална.`
              : `A horizontal line has slope $k = 0$, so any perpendicular line is vertical.`;
        noteEl.innerHTML = renderLabNote(perpTxt);
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 112;
        const scale = 16;
        const toX = (x) => cx + x * scale;
        const toY = (y) => cy - y * scale;
        const yLeft = res.k * -7 + res.n;
        const yRight = res.k * 7 + res.n;
        const perpSvg =
          res.perpSlope !== null
            ? `<line x1="${toX(-7).toFixed(1)}" y1="${toY(res.perpSlope * -7 + res.n).toFixed(1)}" x2="${toX(7).toFixed(1)}" y2="${toY(res.perpSlope * 7 + res.n).toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="6 4" />`
            : `<line x1="${cx}" y1="16" x2="${cx}" y2="208" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="6 4" />`;
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 224" role="img" aria-label="Line equation graph">
            <defs>
              <clipPath id="mm-line-clip"><rect x="86" y="14" width="288" height="196" /></clipPath>
            </defs>
            <line x1="86" y1="${cy}" x2="374" y2="${cy}" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${cx}" y1="14" x2="${cx}" y2="210" stroke="#9ba0b0" stroke-width="1.4" />
            <text x="370" y="${cy - 6}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">x</text>
            <text x="${cx + 8}" y="24" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">y</text>
            <g clip-path="url(#mm-line-clip)">
              ${perpSvg}
              <line x1="${toX(-7).toFixed(1)}" y1="${toY(yLeft).toFixed(1)}" x2="${toX(7).toFixed(1)}" y2="${toY(yRight).toFixed(1)}" stroke="#1c1e2a" stroke-width="2.8" />
              <circle cx="${cx}" cy="${toY(res.n).toFixed(1)}" r="4.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.4" />
            </g>
          </svg>
        `;
      }
    };

    [kEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-line]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, n] = (btn.getAttribute('data-line') || '2,1').split(',');
        if (kEl) kEl.value = k;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'trig-triangle-lab') {
    const aEl = document.getElementById('mm-trig-a');
    const formulaEl = document.getElementById('mm-trig-formula');
    const noteEl = document.getElementById('mm-trig-note');
    const wrapEl = document.getElementById('mm-trig-svg-wrap');

    const update = () => {
      if (!aEl) return;
      const t = computeTrigRatios(aEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\sin ${t.angleDeg}^\\circ \\approx ${t.sinVal.toFixed(3)}, \\quad \\cos ${t.angleDeg}^\\circ \\approx ${t.cosVal.toFixed(3)}, \\quad \\tan ${t.angleDeg}^\\circ \\approx ${t.tanVal.toFixed(3)}$$`
        );
      }
      if (noteEl) {
        const s2 = (t.sinVal * t.sinVal).toFixed(3);
        const c2 = (t.cosVal * t.cosVal).toFixed(3);
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Проверка на основното тъждество: $\\sin^2 ${t.angleDeg}^\\circ + \\cos^2 ${t.angleDeg}^\\circ = ${s2} + ${c2} = 1$.`
            : `Identity check: $\\sin^2 ${t.angleDeg}^\\circ + \\cos^2 ${t.angleDeg}^\\circ = ${s2} + ${c2} = 1$.`
        );
      }
      if (wrapEl) {
        const ox = 152;
        const oy = 164;
        const R = 114;
        const px = ox + R * t.cosVal;
        const py = oy - R * t.sinVal;
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 206" role="img" aria-label="Unit circle trigonometry">
            <path d="M ${ox + R} ${oy} A ${R} ${R} 0 0 0 ${ox} ${oy - R}" fill="none" stroke="#cfd3df" stroke-width="1.6" stroke-dasharray="4 3" />
            <line x1="${ox - 16}" y1="${oy}" x2="${ox + R + 24}" y2="${oy}" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${ox}" y1="${oy + 16}" x2="${ox}" y2="${oy - R - 20}" stroke="#9ba0b0" stroke-width="1.4" />

            <polygon points="${ox},${oy} ${px.toFixed(1)},${oy} ${px.toFixed(1)},${py.toFixed(1)}" fill="#fef3ec" />
            <line x1="${ox}" y1="${oy}" x2="${px.toFixed(1)}" y2="${oy}" stroke="#1c1e2a" stroke-width="2.6" />
            <line x1="${px.toFixed(1)}" y1="${oy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#e06d38" stroke-width="2.8" />
            <line x1="${ox}" y1="${oy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.2" />
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="#e06d38" />

            <rect x="312" y="34" width="128" height="44" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
            <text x="376" y="61" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">sin = ${t.sinVal.toFixed(3)}</text>

            <rect x="312" y="90" width="128" height="44" rx="9" fill="#1c1e2a" />
            <text x="376" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">cos = ${t.cosVal.toFixed(3)}</text>

            <text x="${(ox + px) / 2}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">cos α</text>
            <text x="${(px + 8).toFixed(1)}" y="${((oy + py) / 2 + 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">sin α</text>
          </svg>
        `;
      }
    };

    aEl?.addEventListener('input', update);
    document.querySelectorAll('[data-trig]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (aEl) aEl.value = btn.getAttribute('data-trig') || '30';
        update();
      });
    });
    update();
  }

  if (type === 'pascal-combinatorics-lab') {
    const nEl = document.getElementById('mm-comb-n');
    const kEl = document.getElementById('mm-comb-k');
    const formulaEl = document.getElementById('mm-comb-formula');
    const noteEl = document.getElementById('mm-comb-note');
    const wrapEl = document.getElementById('mm-comb-svg-wrap');

    const update = () => {
      if (!nEl || !kEl) return;
      const res = computeCombinatorics(nEl.value, kEl.value);
      if (Number.parseInt(kEl.value, 10) > res.n) kEl.value = String(res.k);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\binom{${res.n}}{${res.k}} = \\frac{${res.n}!}{${res.k}!\\,(${res.n} - ${res.k})!} = ${res.combinations}, \\quad V_{${res.n}}^{${res.k}} = ${res.variations}, \\quad P_{${res.n}} = ${res.factorialN}$$`
        );
      }
      if (noteEl) {
        const hasParents = res.n >= 1 && res.k > 0 && res.k < res.n;
        const leftP = hasParents ? res.rows[res.n - 1][res.k - 1] : null;
        const rightP = hasParents ? res.rows[res.n - 1][res.k] : null;
        noteEl.innerHTML = renderLabNote(
          hasParents
            ? isBg
              ? `По правилото на Паскал: $\\binom{${res.n - 1}}{${res.k - 1}} + \\binom{${res.n - 1}}{${res.k}} = ${leftP} + ${rightP} = ${res.combinations}$ (двете тъмни клетки над избраната медна клетка).`
              : `By Pascal’s rule: $\\binom{${res.n - 1}}{${res.k - 1}} + \\binom{${res.n - 1}}{${res.k}} = ${leftP} + ${rightP} = ${res.combinations}$ (the two dark parent cells above the copper cell).`
            : isBg
              ? `Крайната клетка в реда винаги е равна на $1$.`
              : `Boundary cells on the edges of Pascal’s triangle always equal $1$.`
        );
      }
      if (wrapEl) {
        const totalRows = res.rows.length;
        const rowH = 26;
        const svgH = Math.max(140, totalRows * rowH + 26);
        const cells = [];
        res.rows.forEach((row, r) => {
          const y = 22 + r * rowH;
          row.forEach((val, c) => {
            const x = 230 + (c - r / 2) * 44;
            const isTarget = r === res.n && c === res.k;
            const isParent = r === res.n - 1 && (c === res.k - 1 || c === res.k);
            const fill = isTarget ? '#e06d38' : isParent ? '#1c1e2a' : '#f7f8fa';
            const stroke = isTarget ? '#c45624' : isParent ? '#1c1e2a' : '#e3e6ed';
            const txt = isTarget || isParent ? '#ffffff' : '#171821';
            cells.push(
              `<rect x="${x - 16}" y="${y - 11}" width="32" height="22" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.2" />` +
                `<text x="${x}" y="${y + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${txt}">${val}</text>`
            );
          });
        });
        wrapEl.innerHTML = `<svg class="mm-geo-svg" viewBox="0 0 460 ${svgH}" role="img" aria-label="Pascal triangle">${cells.join('')}</svg>`;
      }
    };

    [nEl, kEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-comb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, k] = (btn.getAttribute('data-comb') || '5,2').split(',');
        if (nEl) nEl.value = n;
        if (kEl) kEl.value = k;
        update();
      });
    });
    update();
  }

  if (type === 'dice-probability-lab') {
    const modeEl = document.getElementById('mm-dice-mode');
    const sEl = document.getElementById('mm-dice-s');
    const formulaEl = document.getElementById('mm-dice-formula');
    const noteEl = document.getElementById('mm-dice-note');
    const wrapEl = document.getElementById('mm-dice-svg-wrap');

    const update = () => {
      if (!modeEl || !sEl) return;
      const res = computeTwoDiceProb(sEl.value, modeEl.value);
      const sym = res.mode === 'eq' ? '=' : res.mode === 'ge' ? '\\ge' : '\\le';
      const simpLatex =
        res.favorable === 0
          ? '0'
          : res.favorable === res.total
            ? '1'
            : res.den === res.total
              ? ''
              : ` = \\frac{${res.num}}{${res.den}}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$P(s ${sym} ${res.target}) = \\frac{${res.favorable}}{36}${simpLatex} \\approx ${res.pct.toFixed(1)}\\%$$`
        );
      }
      if (noteEl) {
        const compFrac = res.compDen === 1 ? String(res.compNum) : `\\frac{${res.compNum}}{${res.compDen}}`;
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Оцветени са $${res.favorable}$ благоприятни изхода от всички $36$. Противоположното събитие има вероятност $P(\\bar{A}) = 1 - P(A) = ${compFrac}$.`
            : `$${res.favorable}$ favorable outcomes are highlighted out of $36$. The complementary event has probability $P(\\bar{A}) = 1 - P(A) = ${compFrac}$.`
        );
      }
      if (wrapEl) {
        const startX = 118;
        const startY = 30;
        const cell = 34;
        const parts = [];
        for (let i = 1; i <= 6; i++) {
          parts.push(
            `<text x="${startX + (i - 1) * cell + cell / 2}" y="20" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">${i}</text>`
          );
          parts.push(
            `<text x="${startX - 12}" y="${startY + (i - 1) * cell + 21}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">${i}</text>`
          );
        }
        for (const item of res.grid) {
          const x = startX + (item.d2 - 1) * cell;
          const y = startY + (item.d1 - 1) * cell;
          const fill = item.match ? '#fef3ec' : '#f7f8fa';
          const stroke = item.match ? '#e06d38' : '#e3e6ed';
          const txt = item.match ? '#c45624' : '#626778';
          parts.push(
            `<rect x="${x + 2}" y="${y + 2}" width="${cell - 4}" height="${cell - 4}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${item.match ? '1.8' : '1'}" />` +
              `<text x="${x + cell / 2}" y="${y + 21}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${txt}">${item.sum}</text>`
          );
        }
        wrapEl.innerHTML = `<svg class="mm-geo-svg" viewBox="0 0 460 246" role="img" aria-label="Two dice 6x6 outcome grid">${parts.join('')}</svg>`;
      }
    };

    [modeEl, sEl].forEach((el) => el?.addEventListener('input', update));
    modeEl?.addEventListener('change', update);
    document.querySelectorAll('[data-dice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [s, mode] = (btn.getAttribute('data-dice') || '7,eq').split(',');
        if (sEl) sEl.value = s;
        if (modeEl) modeEl.value = mode;
        update();
      });
    });
    update();
  }

  if (type === 'function-explorer-lab') {
    const aEl = document.getElementById('mm-fn-a');
    const bEl = document.getElementById('mm-fn-b');
    const cEl = document.getElementById('mm-fn-c');
    const x0El = document.getElementById('mm-fn-x0');
    const formulaEl = document.getElementById('mm-fn-formula');
    const noteEl = document.getElementById('mm-fn-note');
    const wrapEl = document.getElementById('mm-fn-svg-wrap');

    const fmt = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/\.?0+$/, ''));

    const update = () => {
      if (!aEl || !bEl || !cEl || !x0El) return;
      const res = computeQuadraticFunction(aEl.value, bEl.value, cEl.value, x0El.value);
      const bPart = res.b === 0 ? '' : res.b > 0 ? ` + ${fmt(res.b)}x` : ` - ${fmt(Math.abs(res.b))}x`;
      const cPart = res.c === 0 ? '' : res.c > 0 ? ` + ${fmt(res.c)}` : ` - ${fmt(Math.abs(res.c))}`;
      const aLead = res.a === 1 ? '' : res.a === -1 ? '-' : fmt(res.a);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$f(x) = ${aLead}x^2${bPart}${cPart}, \\quad V(${fmt(res.vx)},\\, ${fmt(res.vy)}), \\quad f(${fmt(res.x0)}) = ${fmt(res.y0)}$$`
        );
      }
      if (noteEl) {
        const extBg = res.opensUp ? 'минимум' : 'максимум';
        const extEn = res.opensUp ? 'minimum' : 'maximum';
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Върхът $V(${fmt(res.vx)}, ${fmt(res.vy)})$ (медната точка) е точният ${extBg}, а тъмната точка показва $(${fmt(res.x0)}, ${fmt(res.y0)})$.`
            : `Vertex $V(${fmt(res.vx)}, ${fmt(res.vy)})$ (copper dot) is the exact ${extEn}, and the dark dot marks $(${fmt(res.x0)}, ${fmt(res.y0)})$.`
        );
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 122;
        const sx = 30;
        const sy = 16;
        const toX = (x) => cx + x * sx;
        const toY = (y) => cy - y * sy;
        const pts = [];
        for (let i = -50; i <= 50; i++) {
          const x = i * 0.1;
          const y = res.a * x * x + res.b * x + res.c;
          pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
        }
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 224" role="img" aria-label="Parabola explorer">
            <defs>
              <clipPath id="mm-fn-clip"><rect x="76" y="14" width="308" height="196" /></clipPath>
            </defs>
            <line x1="76" y1="${cy}" x2="384" y2="${cy}" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${cx}" y1="14" x2="${cx}" y2="210" stroke="#9ba0b0" stroke-width="1.4" />
            <text x="380" y="${cy - 6}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">x</text>
            <text x="${cx + 8}" y="24" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">y</text>
            <g clip-path="url(#mm-fn-clip)">
              <line x1="${toX(res.vx).toFixed(1)}" y1="14" x2="${toX(res.vx).toFixed(1)}" y2="210" stroke="#e06d38" stroke-width="1.3" stroke-dasharray="4 4" />
              <polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
              <circle cx="${toX(res.vx).toFixed(1)}" cy="${toY(res.vy).toFixed(1)}" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
              <circle cx="${toX(res.x0).toFixed(1)}" cy="${toY(res.y0).toFixed(1)}" r="4.8" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.5" />
            </g>
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl, x0El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-fn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, x0] = (btn.getAttribute('data-fn') || '1,-2,-1,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (x0El) x0El.value = x0;
        update();
      });
    });
    update();
  }

  if (type === 'limit-approach-lab') {
    const aEl = document.getElementById('mm-lim-a');
    const hEl = document.getElementById('mm-lim-h');
    const formulaEl = document.getElementById('mm-lim-formula');
    const noteEl = document.getElementById('mm-lim-note');
    const wrapEl = document.getElementById('mm-lim-svg-wrap');

    const update = () => {
      if (!aEl || !hEl) return;
      const res = computeLimitApproach(aEl.value, hEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$f(${res.xLeft.toFixed(3)}) = ${res.fLeft.toFixed(3)}, \\quad f(${res.xRight.toFixed(3)}) = ${res.fRight.toFixed(3)}, \\quad \\lim_{x \\to ${res.a}} f(x) = ${res.limit}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `При стъпка $h = ${res.h}$ двете точки около празната дупка $(${res.a}, ${res.limit})$ са на разстояние само $${res.h}$ от границата.`
            : `At step $h = ${res.h}$, both side values around the open hole $(${res.a}, ${res.limit})$ stay within $${res.h}$ of the limit.`
        );
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 112;
        const spread = Math.min(92, Math.max(18, res.h * 56));
        const lx = cx - spread;
        const ly = cy + spread * 0.55;
        const rx = cx + spread;
        const ry = cy - spread * 0.55;
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 206" role="img" aria-label="Limit approach visualization">
            <line x1="72" y1="172" x2="388" y2="172" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="172" stroke="#cfd3df" stroke-width="1.4" stroke-dasharray="4 3" />
            <line x1="94" y1="187" x2="${cx - 6}" y2="${cy + 3.3}" stroke="#1c1e2a" stroke-width="2.6" stroke-linecap="round" />
            <line x1="${cx + 6}" y1="${cy - 3.3}" x2="366" y2="37" stroke="#1c1e2a" stroke-width="2.6" stroke-linecap="round" />
            <circle cx="${cx}" cy="${cy}" r="6" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
            <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4.8" fill="#1c1e2a" />
            <circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="4.8" fill="#e06d38" />
            <text x="${cx}" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">a = ${res.a}</text>
            <text x="${cx + 12}" y="${cy + 18}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">L = ${res.limit}</text>
            <text x="${lx.toFixed(1)}" y="${(ly - 10).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${res.fLeft.toFixed(2)}</text>
            <text x="${rx.toFixed(1)}" y="${(ry - 10).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${res.fRight.toFixed(2)}</text>
          </svg>
        `;
      }
    };

    [aEl, hEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-lim-h]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (hEl) hEl.value = btn.getAttribute('data-lim-h') || '0.2';
        update();
      });
    });
    update();
  }

  if (type === 'derivative-tangent-lab') {
    const x0El = document.getElementById('mm-der-x0');
    const hEl = document.getElementById('mm-der-h');
    const formulaEl = document.getElementById('mm-der-formula');
    const noteEl = document.getElementById('mm-der-note');
    const wrapEl = document.getElementById('mm-der-svg-wrap');

    const update = () => {
      if (!x0El || !hEl) return;
      const res = computeSecantTangent(x0El.value, hEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$k_{\\text{сек}} = \\frac{(${res.x0} + ${res.h})^2 - (${res.x0})^2}{${res.h}} = ${res.secantSlope.toFixed(3)}, \\quad f'(${res.x0}) = ${res.tangentSlope.toFixed(3)}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Разлика между наклона на секущата (пунктир) и допирателната (плътна медна линия): $|k_{\\text{сек}} - f'(x_0)| = ${res.error.toFixed(3)}$.`
            : `Gap between secant slope (dashed) and tangent slope (solid copper): $|k_{\\text{sec}} - f'(x_0)| = ${res.error.toFixed(3)}$.`
        );
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 186;
        const sx = 46;
        const sy = 22;
        const toX = (x) => cx + x * sx;
        const toY = (y) => cy - y * sy;
        const curve = [];
        for (let i = -32; i <= 32; i++) {
          const x = i * 0.1;
          curve.push(`${toX(x).toFixed(1)},${toY(x * x).toFixed(1)}`);
        }
        const tanL = res.y0 + res.tangentSlope * (-3.5 - res.x0);
        const tanR = res.y0 + res.tangentSlope * (3.5 - res.x0);
        const secL = res.y0 + res.secantSlope * (-3.5 - res.x0);
        const secR = res.y0 + res.secantSlope * (3.5 - res.x0);
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 220" role="img" aria-label="Secant to tangent graph">
            <defs>
              <clipPath id="mm-der-clip"><rect x="74" y="14" width="312" height="192" /></clipPath>
            </defs>
            <line x1="74" y1="${cy}" x2="386" y2="${cy}" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${cx}" y1="14" x2="${cx}" y2="206" stroke="#9ba0b0" stroke-width="1.4" />
            <g clip-path="url(#mm-der-clip)">
              <line x1="${toX(-3.5).toFixed(1)}" y1="${toY(secL).toFixed(1)}" x2="${toX(3.5).toFixed(1)}" y2="${toY(secR).toFixed(1)}" stroke="#e06d38" stroke-width="1.9" stroke-dasharray="6 4" />
              <line x1="${toX(-3.5).toFixed(1)}" y1="${toY(tanL).toFixed(1)}" x2="${toX(3.5).toFixed(1)}" y2="${toY(tanR).toFixed(1)}" stroke="#c45624" stroke-width="2.2" />
              <polyline points="${curve.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
              <circle cx="${toX(res.x0).toFixed(1)}" cy="${toY(res.y0).toFixed(1)}" r="5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.5" />
              <circle cx="${toX(res.x1).toFixed(1)}" cy="${toY(res.y1).toFixed(1)}" r="4.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
            </g>
          </svg>
        `;
      }
    };

    [x0El, hEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-der-h]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (hEl) hEl.value = btn.getAttribute('data-der-h') || '0.5';
        update();
      });
    });
    update();
  }

  if (type === 'riemann-integral-lab') {
    const bEl = document.getElementById('mm-int-b');
    const nEl = document.getElementById('mm-int-n');
    const formulaEl = document.getElementById('mm-int-formula');
    const noteEl = document.getElementById('mm-int-note');
    const wrapEl = document.getElementById('mm-int-svg-wrap');

    const update = () => {
      if (!bEl || !nEl) return;
      const res = computeRiemannSquare(bEl.value, nEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$S_{${res.n}} \\approx ${res.midSum.toFixed(3)}, \\qquad \\int_0^{${res.b}} x^2\\,dx = \\frac{${res.b}^3}{3} = ${res.exact.toFixed(3)}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `При $N = ${res.n}$ правоъгълника (средни височини) грешката спрямо точното лице е само $${res.midError.toFixed(4)}$.`
            : `With $N = ${res.n}$ midpoint rectangles, the error relative to the exact integral is just $${res.midError.toFixed(4)}$.`
        );
      }
      if (wrapEl) {
        const ox = 88;
        const oy = 186;
        const plotW = 284;
        const plotH = 154;
        const maxY = res.b * res.b;
        const toX = (x) => ox + (x / res.b) * plotW;
        const toY = (y) => oy - (y / maxY) * plotH;
        const rectsSvg = res.rects
          .map((r) => {
            const x = toX(r.xl);
            const w = toX(r.xr) - x;
            const y = toY(r.hm);
            const h = oy - y;
            return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#fef3ec" stroke="#e06d38" stroke-width="1.1" />`;
          })
          .join('');
        const curve = [];
        for (let i = 0; i <= 40; i++) {
          const x = (i / 40) * res.b;
          curve.push(`${toX(x).toFixed(1)},${toY(x * x).toFixed(1)}`);
        }
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 218" role="img" aria-label="Riemann sum under parabola">
            ${rectsSvg}
            <line x1="${ox - 12}" y1="${oy}" x2="${ox + plotW + 18}" y2="${oy}" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${ox}" y1="${oy + 12}" x2="${ox}" y2="${oy - plotH - 14}" stroke="#9ba0b0" stroke-width="1.4" />
            <polyline points="${curve.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.8" />
            <text x="${ox}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">0</text>
            <text x="${(ox + plotW).toFixed(1)}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">b = ${res.b}</text>
            <text x="${ox - 8}" y="${(oy - plotH + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">${maxY}</text>
          </svg>
        `;
      }
    };

    [bEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-int-n]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (nEl) nEl.value = btn.getAttribute('data-int-n') || '12';
        update();
      });
    });
    update();
  }

  if (type === 'order-ops-lab') {
    const aEl = document.getElementById('mm-ops-a');
    const bEl = document.getElementById('mm-ops-b');
    const cEl = document.getElementById('mm-ops-c');
    const formulaEl = document.getElementById('mm-ops-formula');
    const noteEl = document.getElementById('mm-ops-note');
    const wrapEl = document.getElementById('mm-ops-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !cEl) return;
      const res = computeOrderOfOperations(aEl.value, bEl.value, cEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${res.a} + ${res.b} \\cdot ${res.c}^2 = ${res.withoutParens}, \\qquad (${res.a} + ${res.b}) \\cdot ${res.c}^2 = ${res.withParens}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Разликата между двата записа е точно $a \\cdot (c^2 - 1) = ${res.a} \\cdot ${res.cSq - 1} = ${res.gap}$.`
            : `The exact gap between the two expressions is $a \\cdot (c^2 - 1) = ${res.a} \\cdot ${res.cSq - 1} = ${res.gap}$.`
        );
      }
      if (wrapEl) {
        const maxVal = Math.max(1, res.withParens, res.withoutParens);
        const wNo = Math.max(36, Math.round((res.withoutParens / maxVal) * 280));
        const wYes = Math.max(36, Math.round((res.withParens / maxVal) * 280));
        const lblNo = isBg ? 'Без скоби' : 'No parens';
        const lblYes = isBg ? 'Със скоби' : 'With parens';
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 176" role="img" aria-label="Order of operations bar comparison">
            <text x="20" y="34" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${lblNo}: ${res.a} + ${res.b}·${res.cSq}</text>
            <rect x="20" y="44" width="${wNo}" height="28" rx="7" fill="#1c1e2a" />
            <text x="${20 + wNo + 10}" y="63" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">${res.withoutParens}</text>

            <text x="20" y="106" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${lblYes}: (${res.a} + ${res.b})·${res.cSq} = ${res.sumAB}·${res.cSq}</text>
            <rect x="20" y="116" width="${wYes}" height="28" rx="7" fill="#e06d38" />
            <text x="${20 + wYes + 10}" y="135" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${res.withParens}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-ops]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-ops') || '2,3,4').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'abs-distance-lab') {
    const aEl = document.getElementById('mm-abs-a');
    const bEl = document.getElementById('mm-abs-b');
    const formulaEl = document.getElementById('mm-abs-formula');
    const noteEl = document.getElementById('mm-abs-note');
    const wrapEl = document.getElementById('mm-abs-svg-wrap');

    const update = () => {
      if (!aEl || !bEl) return;
      const res = computeAbsDistance(aEl.value, bEl.value);
      const cmp = res.isStrict ? '<' : '=';
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$|a - b| = |${res.a} - (${res.b})| = ${res.distance}, \\qquad |a + b| = ${res.absSum} ${cmp} ${res.sumAbs} = |a| + |b|$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? res.isStrict
              ? `Числата имат противоположни знаци, затова стъпките им частично се съкращават и $|a + b| < |a| + |b|$.`
              : `Числата нямат противоположни знаци, затова неравенството на триъгълника става точно равенство: $|a + b| = |a| + |b|$.`
            : res.isStrict
              ? `Opposite signs partially cancel each other, so the triangle inequality is strict: $|a + b| < |a| + |b|$.`
              : `Without opposite signs there is no cancellation, so the triangle inequality reaches equality: $|a + b| = |a| + |b|$.`
        );
      }
      if (wrapEl) {
        const toX = (n) => 230 + n * 19;
        const xA = toX(res.a);
        const xB = toX(res.b);
        const xMin = Math.min(xA, xB);
        const xMax = Math.max(xA, xB);
        const mid = (xMin + xMax) / 2;
        const ticks = [];
        for (let t = -10; t <= 10; t += 2) {
          const tx = toX(t);
          ticks.push(
            `<line x1="${tx}" y1="98" x2="${tx}" y2="110" stroke="${t === 0 ? '#1c1e2a' : '#9ba0b0'}" stroke-width="${t === 0 ? 2 : 1.2}" />` +
              `<text x="${tx}" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="${t === 0 ? 700 : 600}" fill="${t === 0 ? '#171821' : '#626778'}">${t}</text>`
          );
        }
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 156" role="img" aria-label="Absolute distance on number line">
            <line x1="30" y1="104" x2="430" y2="104" stroke="#1c1e2a" stroke-width="2" />
            ${ticks.join('')}
            <line x1="${xMin}" y1="64" x2="${xMax}" y2="64" stroke="#e06d38" stroke-width="3" />
            <line x1="${xA}" y1="64" x2="${xA}" y2="104" stroke="#1c1e2a" stroke-width="1.4" stroke-dasharray="3 3" />
            <line x1="${xB}" y1="64" x2="${xB}" y2="104" stroke="#e06d38" stroke-width="1.4" stroke-dasharray="3 3" />
            <rect x="${Math.max(24, Math.min(350, mid - 43))}" y="30" width="86" height="24" rx="7" fill="#fef3ec" stroke="#e06d38" />
            <text x="${Math.max(67, Math.min(393, mid))}" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">|a − b| = ${res.distance}</text>
            <circle cx="${xA}" cy="104" r="5.5" fill="#1c1e2a" />
            <circle cx="${xB}" cy="104" r="5.5" fill="#e06d38" />
            <text x="${xA}" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">a=${res.a}</text>
            <text x="${xB}" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">b=${res.b}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-abs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-abs') || '-4,3').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'proportion-solver-lab') {
    const aEl = document.getElementById('mm-prop-a');
    const bEl = document.getElementById('mm-prop-b');
    const cEl = document.getElementById('mm-prop-c');
    const formulaEl = document.getElementById('mm-prop-formula');
    const noteEl = document.getElementById('mm-prop-note');
    const wrapEl = document.getElementById('mm-prop-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !cEl) return;
      const res = computeProportion(aEl.value, bEl.value, cEl.value);
      const xDec = Number.isInteger(res.x) ? `${res.x}` : res.x.toFixed(2);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{${res.a}}{${res.b}} = \\frac{${res.c}}{x} \\implies x = \\frac{${res.b} \\cdot ${res.c}}{${res.a}} = ${res.xLatex}${res.xDen === 1 ? '' : ` \\approx ${xDec}`}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Коефициентът на мащабиране е $k = \\frac{c}{a} = ${res.scale.toFixed(2)}$, а произведенията на кръст са равни: $a \\cdot x = b \\cdot c = ${res.crossProduct}$.`
            : `The scale factor is $k = \\frac{c}{a} = ${res.scale.toFixed(2)}$, and both cross-products match: $a \\cdot x = b \\cdot c = ${res.crossProduct}$.`
        );
      }
      if (wrapEl) {
        const maxBar = Math.max(res.a, res.b, res.c, res.x, 1);
        const barW = (val) => Math.max(24, Math.round((val / maxBar) * 260));
        const wA = barW(res.a);
        const wB = barW(res.b);
        const wC = barW(res.c);
        const wX = barW(res.x);
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 186" role="img" aria-label="Proportion bar comparison">
            <text x="18" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a = ${res.a}</text>
            <rect x="92" y="20" width="${wA}" height="20" rx="5" fill="#1c1e2a" />

            <text x="18" y="64" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">b = ${res.b}</text>
            <rect x="92" y="50" width="${wB}" height="20" rx="5" fill="#9ba0b0" />

            <line x1="18" y1="88" x2="440" y2="88" stroke="#e3e6ed" stroke-width="1.4" stroke-dasharray="4 4" />

            <text x="18" y="120" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">c = ${res.c}</text>
            <rect x="92" y="106" width="${wC}" height="20" rx="5" fill="#e06d38" />

            <text x="18" y="150" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">x = ${xDec}</text>
            <rect x="92" y="136" width="${wX}" height="20" rx="5" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-prop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-prop') || '3,5,12').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'scientific-notation-lab') {
    const aEl = document.getElementById('mm-sci-a');
    const mEl = document.getElementById('mm-sci-m');
    const bEl = document.getElementById('mm-sci-b');
    const nEl = document.getElementById('mm-sci-n');
    const formulaEl = document.getElementById('mm-sci-formula');
    const noteEl = document.getElementById('mm-sci-note');
    const wrapEl = document.getElementById('mm-sci-svg-wrap');

    const update = () => {
      if (!aEl || !mEl || !bEl || !nEl) return;
      const res = computeScientificProduct(aEl.value, mEl.value, bEl.value, nEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$(${res.a} \\cdot 10^{${res.m}}) \\cdot (${res.b} \\cdot 10^{${res.n}}) = ${res.rawMantissa} \\cdot 10^{${res.rawExp}} = ${res.normMantissa} \\cdot 10^{${res.normExp}}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? res.carried
              ? `Тъй като $${res.rawMantissa} \\ge 10$, делим значещата част на $10$ и увеличаваме степента с $1$ до $10^{${res.normExp}}$.`
              : `Значещата част $${res.normMantissa}$ вече е в интервала $[1, 10)$, затова записът е директно нормализиран с порядък $10^{${res.normExp}}$.`
            : res.carried
              ? `Since $${res.rawMantissa} \\ge 10$, we divide the significand by $10$ and carry $+1$ into the exponent, reaching $10^{${res.normExp}}$.`
              : `The significand $${res.normMantissa}$ already lies in $[1, 10)$, so the product is normalized right away at order $10^{${res.normExp}}$.`
        );
      }
      if (wrapEl) {
        const minE = -24;
        const maxE = 24;
        const toX = (e) => 40 + ((Math.max(minE, Math.min(maxE, e)) - minE) / (maxE - minE)) * 380;
        const x1 = toX(res.m);
        const x2 = toX(res.n);
        const xRes = toX(res.normExp);
        const ticks = [-20, -10, 0, 10, 20]
          .map((e) => {
            const tx = toX(e);
            return `
              <line x1="${tx.toFixed(1)}" y1="96" x2="${tx.toFixed(1)}" y2="108" stroke="#9ba0b0" stroke-width="1.3" />
              <text x="${tx.toFixed(1)}" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#626778">10^${e}</text>
            `;
          })
          .join('');
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 152" role="img" aria-label="Order of magnitude scale">
            <line x1="36" y1="102" x2="424" y2="102" stroke="#1c1e2a" stroke-width="2" />
            ${ticks}
            <circle cx="${x1.toFixed(1)}" cy="102" r="5" fill="#1c1e2a" />
            <text x="${x1.toFixed(1)}" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">10^${res.m}</text>
            <circle cx="${x2.toFixed(1)}" cy="102" r="5" fill="#626778" />
            <text x="${x2.toFixed(1)}" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">10^${res.n}</text>
            <circle cx="${xRes.toFixed(1)}" cy="102" r="6.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
            <rect x="${Math.max(20, Math.min(340, xRes - 50)).toFixed(1)}" y="24" width="100" height="24" rx="7" fill="#fef3ec" stroke="#e06d38" />
            <text x="${Math.max(70, Math.min(390, xRes)).toFixed(1)}" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${res.normMantissa}·10^${res.normExp}</text>
          </svg>
        `;
      }
    };

    [aEl, mEl, bEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-sci]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, m, b, n] = (btn.getAttribute('data-sci') || '3,8,5,2').split(',');
        if (aEl) aEl.value = a;
        if (mEl) mEl.value = m;
        if (bEl) bEl.value = b;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'division-remainder-lab') {
    const aEl = document.getElementById('mm-divr-a');
    const bEl = document.getElementById('mm-divr-b');
    const formulaEl = document.getElementById('mm-divr-formula');
    const noteEl = document.getElementById('mm-divr-note');
    const wrapEl = document.getElementById('mm-divr-svg-wrap');

    const update = () => {
      if (!aEl || !bEl) return;
      const res = computeDivisionRemainder(aEl.value, bEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${res.a} = ${res.b} \\cdot ${res.q} + ${res.r}, \\qquad 0 \\le ${res.r} < ${res.b}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? res.isExact
              ? `Делението е точно: образуват се $${res.q}$ пълни групи по $${res.b}$ без остатък ($r = 0$).`
              : `Образуват се $${res.q}$ пълни групи по $${res.b}$ и остава остатък $r = ${res.r}$, строго по-малък от $${res.b}$.`
            : res.isExact
              ? `Exact division: $${res.q}$ complete groups of $${res.b}$ fit with zero remainder ($r = 0$).`
              : `We form $${res.q}$ complete groups of $${res.b}$ with remainder $r = ${res.r}$, strictly below $${res.b}$.`
        );
      }
      if (wrapEl) {
        const total = Math.max(1, res.a);
        const barW = 400;
        const unitW = barW / total;
        const blocks = [];
        let cursor = 30;
        for (let i = 0; i < res.q; i++) {
          const w = Math.max(10, res.b * unitW - 3);
          blocks.push(
            `<rect x="${cursor.toFixed(1)}" y="52" width="${w.toFixed(1)}" height="42" rx="6" fill="#1c1e2a" />` +
              (w >= 20
                ? `<text x="${(cursor + w / 2).toFixed(1)}" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${res.b}</text>`
                : '')
          );
          cursor += res.b * unitW;
        }
        if (res.r > 0) {
          const rw = Math.max(16, res.r * unitW - 2);
          blocks.push(
            `<rect x="${cursor.toFixed(1)}" y="52" width="${rw.toFixed(1)}" height="42" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />` +
              `<text x="${(cursor + rw / 2).toFixed(1)}" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">+${res.r}</text>`
          );
        }
        const lblSub = isBg
          ? `Частно q = ${res.q}   |   Остатък r = ${res.r}`
          : `Quotient q = ${res.q}   |   Remainder r = ${res.r}`;
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 144" role="img" aria-label="Division with remainder bar">
            <text x="230" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">a = ${res.a}</text>
            ${blocks.join('')}
            <text x="230" y="122" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${lblSub}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-divr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-divr') || '17,5').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'modular-clock-lab') {
    const mEl = document.getElementById('mm-mod-m');
    const aEl = document.getElementById('mm-mod-a');
    const bEl = document.getElementById('mm-mod-b');
    const formulaEl = document.getElementById('mm-mod-formula');
    const noteEl = document.getElementById('mm-mod-note');
    const wrapEl = document.getElementById('mm-mod-svg-wrap');

    const update = () => {
      if (!mEl || !aEl || !bEl) return;
      const res = computeModularOps(aEl.value, bEl.value, mEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${res.a} + ${res.b} \\equiv ${res.sumMod} \\pmod{${res.m}}, \\qquad ${res.a} \\cdot ${res.b} \\equiv ${res.prodMod} \\pmod{${res.m}}$$`
        );
      }
      if (noteEl) {
        const wrapsBg = res.wraps === 1 ? '$1$ пълно завъртане' : `$${res.wraps}$ пълни завъртания`;
        const wrapsEn = res.wraps === 1 ? '1 full wrap' : `${res.wraps} full wraps`;
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Започваме от $${res.aMod}$, правим $${res.b}$ стъпки по часовника (${wrapsBg}) и кацаме на $${res.sumMod}$.`
            : `Starting at $${res.aMod}$, advancing $${res.b}$ ticks (${wrapsEn}) lands on $${res.sumMod}$.`
        );
      }
      if (wrapEl) {
        const cx = 148;
        const cy = 104;
        const rad = 74;
        const nodes = [];
        for (let k = 0; k < res.m; k++) {
          const ang = -Math.PI / 2 + (k * 2 * Math.PI) / res.m;
          const x = cx + Math.cos(ang) * rad;
          const y = cy + Math.sin(ang) * rad;
          const isSum = k === res.sumMod;
          const isStart = k === res.aMod && !isSum;
          const fill = isSum ? '#e06d38' : isStart ? '#1c1e2a' : '#ffffff';
          const stroke = isSum ? '#e06d38' : isStart ? '#1c1e2a' : '#cfd3df';
          const txtFill = isSum || isStart ? '#ffffff' : '#171821';
          nodes.push(
            `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12.5" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />` +
              `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${txtFill}">${k}</text>`
          );
        }
        const lblStart = isBg ? 'Начало a mod m' : 'Start a mod m';
        const lblSum = isBg ? 'Сбор (a+b) mod m' : 'Sum (a+b) mod m';
        const lblProd = isBg ? 'Произведение (a·b) mod m' : 'Product (a·b) mod m';
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 208" role="img" aria-label="Modular clock diagram">
            <circle cx="${cx}" cy="${cy}" r="${rad}" fill="#f7f8fa" stroke="#d5d9e3" stroke-width="2" />
            ${nodes.join('')}
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">mod ${res.m}</text>

            <rect x="266" y="28" width="174" height="44" rx="9" fill="#1c1e2a" />
            <text x="353" y="46" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="600" fill="#cfd3df">${lblStart}</text>
            <text x="353" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">${res.aMod}</text>

            <rect x="266" y="82" width="174" height="44" rx="9" fill="#fef3ec" stroke="#e06d38" />
            <text x="353" y="100" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${lblSum}</text>
            <text x="353" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${res.sumMod}</text>

            <rect x="266" y="136" width="174" height="44" rx="9" fill="#ffffff" stroke="#e3e6ed" />
            <text x="353" y="154" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#626778">${lblProd}</text>
            <text x="353" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">${res.prodMod}</text>
          </svg>
        `;
      }
    };

    [mEl, aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, a, b] = (btn.getAttribute('data-mod') || '12,9,5').split(',');
        if (mEl) mEl.value = m;
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'percent-growth-lab') {
    const p0El = document.getElementById('mm-pct-p0');
    const rEl = document.getElementById('mm-pct-r');
    const nEl = document.getElementById('mm-pct-n');
    const formulaEl = document.getElementById('mm-pct-formula');
    const noteEl = document.getElementById('mm-pct-note');
    const wrapEl = document.getElementById('mm-pct-svg-wrap');

    const update = () => {
      if (!p0El || !rEl || !nEl) return;
      const res = computeCompoundVsSimple(p0El.value, rEl.value, nEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$S_{${res.n}} = ${res.simple.toFixed(2)}, \\qquad P_{${res.n}} = ${res.compound.toFixed(2)}, \\qquad P_{${res.n}} - S_{${res.n}} = +${res.bonus.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `За $${res.n}$ периода при $${res.ratePct}\\%$ сложната лихва носи допълнителни $+${res.bonus.toFixed(2)}$ над простата лихва.`
            : `Over $${res.n}$ periods at $${res.ratePct}\\%$, compounding adds an extra $+${res.bonus.toFixed(2)}$ beyond simple interest.`
        );
      }
      if (wrapEl) {
        const ox = 66;
        const oy = 176;
        const plotW = 344;
        const plotH = 142;
        const minY = res.p0 * 0.9;
        const maxY = Math.max(res.compound * 1.08, res.p0 * 1.2);
        const toX = (t) => ox + (t / res.n) * plotW;
        const toY = (v) => oy - ((v - minY) / (maxY - minY)) * plotH;
        const simpPts = res.series.map((p) => `${toX(p.t).toFixed(1)},${toY(p.simple).toFixed(1)}`);
        const compPts = res.series.map((p) => `${toX(p.t).toFixed(1)},${toY(p.compound).toFixed(1)}`);
        const areaPath =
          `M ${compPts.join(' L ')} L ${[...simpPts].reverse().join(' L ')} Z`;
        const lastCompY = toY(res.compound);
        const lastSimpY = toY(res.simple);
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 206" role="img" aria-label="Simple vs compound growth chart">
            <line x1="${ox}" y1="${oy}" x2="${ox + plotW + 12}" y2="${oy}" stroke="#9ba0b0" stroke-width="1.4" />
            <line x1="${ox}" y1="${oy + 8}" x2="${ox}" y2="${oy - plotH - 8}" stroke="#9ba0b0" stroke-width="1.4" />
            <path d="${areaPath}" fill="#fef3ec" />
            <polyline points="${simpPts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.2" stroke-dasharray="5 4" />
            <polyline points="${compPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.8" />
            <circle cx="${(ox + plotW).toFixed(1)}" cy="${lastCompY.toFixed(1)}" r="4.5" fill="#e06d38" />
            <circle cx="${(ox + plotW).toFixed(1)}" cy="${lastSimpY.toFixed(1)}" r="4" fill="#1c1e2a" />
            <text x="${ox}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">0</text>
            <text x="${(ox + plotW).toFixed(1)}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#171821">n = ${res.n}</text>
            <text x="${ox - 8}" y="${toY(res.p0).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">${res.p0}</text>
            <text x="${(ox + plotW - 6).toFixed(1)}" y="${Math.max(24, lastCompY - 8).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${res.compound.toFixed(0)}</text>
          </svg>
        `;
      }
    };

    [p0El, rEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-pct]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p0, r, n] = (btn.getAttribute('data-pct') || '1000,10,6').split(',');
        if (p0El) p0El.value = p0;
        if (rEl) rEl.value = r;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'am-gm-lab') {
    const aEl = document.getElementById('mm-amgm-a');
    const bEl = document.getElementById('mm-amgm-b');
    const formulaEl = document.getElementById('mm-amgm-formula');
    const noteEl = document.getElementById('mm-amgm-note');
    const wrapEl = document.getElementById('mm-amgm-svg-wrap');

    const update = () => {
      if (!aEl || !bEl) return;
      const res = computeAmGm(aEl.value, bEl.value);
      const cmp = res.isEqual ? '=' : '>';
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\text{AM} = \\frac{${res.a} + ${res.b}}{2} = ${res.am.toFixed(2)} ${cmp} ${res.gm.toFixed(2)} = \\sqrt{${res.a} \\cdot ${res.b}} = \\text{GM}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? res.isEqual
              ? `Тъй като $a = b = ${res.a}$, височината съвпада с радиуса на полуокръжността и $\\text{AM} = \\text{GM}$.`
              : `Точната разлика е $\\text{AM} - \\text{GM} = ${res.gap.toFixed(3)} = \\frac{(\\sqrt{a} - \\sqrt{b})^2}{2} > 0$.`
            : res.isEqual
              ? `Because $a = b = ${res.a}$, the altitude coincides with the semicircle’s radius and $\\text{AM} = \\text{GM}$.`
              : `The exact gap is $\\text{AM} - \\text{GM} = ${res.gap.toFixed(3)} = \\frac{(\\sqrt{a} - \\sqrt{b})^2}{2} > 0$.`
        );
      }
      if (wrapEl) {
        const cx = 230;
        const baseY = 170;
        const rad = 128;
        const leftX = cx - rad;
        const rightX = cx + rad;
        const splitX = leftX + (res.a / (res.a + res.b)) * (2 * rad);
        const dx = splitX - cx;
        const altPx = Math.sqrt(Math.max(0, rad * rad - dx * dx));
        const topY = baseY - altPx;
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 202" role="img" aria-label="AM-GM semicircle visualization">
            <path d="M ${leftX} ${baseY} A ${rad} ${rad} 0 0 1 ${rightX} ${baseY}" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="${leftX}" y1="${baseY}" x2="${splitX.toFixed(1)}" y2="${baseY}" stroke="#1c1e2a" stroke-width="3.2" />
            <line x1="${splitX.toFixed(1)}" y1="${baseY}" x2="${rightX}" y2="${baseY}" stroke="#e06d38" stroke-width="3.2" />
            <line x1="${cx}" y1="${baseY}" x2="${cx}" y2="${baseY - rad}" stroke="#1c1e2a" stroke-width="1.8" stroke-dasharray="4 3" />
            <line x1="${splitX.toFixed(1)}" y1="${baseY}" x2="${splitX.toFixed(1)}" y2="${topY.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
            <circle cx="${cx}" cy="${baseY}" r="4" fill="#1c1e2a" />
            <circle cx="${splitX.toFixed(1)}" cy="${baseY}" r="4.5" fill="#e06d38" />
            <circle cx="${splitX.toFixed(1)}" cy="${topY.toFixed(1)}" r="4.5" fill="#e06d38" />
            <text x="${cx}" y="${baseY - rad - 10}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">AM = ${res.am.toFixed(2)}</text>
            <text x="${Math.max(76, Math.min(384, splitX + (splitX >= cx ? 44 : -44))).toFixed(1)}" y="${Math.min(baseY - 16, (baseY + topY) / 2).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">GM = ${res.gm.toFixed(2)}</text>
            <text x="${((leftX + splitX) / 2).toFixed(1)}" y="${baseY + 20}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a = ${res.a}</text>
            <text x="${((splitX + rightX) / 2).toFixed(1)}" y="${baseY + 20}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">b = ${res.b}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-amgm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-amgm') || '4,9').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'congruent-triangles-lab') {
    const aEl = document.getElementById('mm-cong-a');
    const bEl = document.getElementById('mm-cong-b');
    const gEl = document.getElementById('mm-cong-g');
    const formulaEl = document.getElementById('mm-cong-formula');
    const noteEl = document.getElementById('mm-cong-note');
    const wrapEl = document.getElementById('mm-cong-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !gEl) return;
      const res = computeTriangleCongruence(aEl.value, bEl.value, gEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\triangle ABC \\cong \\triangle A'B'C', \\qquad c = c' = ${res.c.toFixed(2)}, \\qquad S = ${res.area.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Зададените $a = ${res.a}$, $b = ${res.b}$ и $\\gamma = ${res.gammaDeg}^\\circ$ фиксират еднозначно останалите ъгли $\\alpha \\approx ${res.alphaDeg.toFixed(1)}^\\circ$, $\\beta \\approx ${res.betaDeg.toFixed(1)}^\\circ$ и периметъра $P = ${res.perimeter.toFixed(2)}$.`
            : `Fixing $a = ${res.a}$, $b = ${res.b}$, and $\\gamma = ${res.gammaDeg}^\\circ$ uniquely locks $\\alpha \\approx ${res.alphaDeg.toFixed(1)}^\\circ$, $\\beta \\approx ${res.betaDeg.toFixed(1)}^\\circ$, and perimeter $P = ${res.perimeter.toFixed(2)}$.`
        );
      }
      if (wrapEl) {
        const rad = (res.gammaDeg * Math.PI) / 180;
        const pts = [
          { x: 0, y: 0 },
          { x: res.a, y: 0 },
          { x: res.b * Math.cos(rad), y: -res.b * Math.sin(rad) },
        ];
        const minX = Math.min(...pts.map((p) => p.x));
        const maxX = Math.max(...pts.map((p) => p.x));
        const minY = Math.min(...pts.map((p) => p.y));
        const maxY = Math.max(...pts.map((p) => p.y));
        const spanX = Math.max(1, maxX - minX);
        const spanY = Math.max(1, maxY - minY);
        const scale = Math.min(138 / spanX, 118 / spanY);
        const cxMid = (minX + maxX) / 2;
        const cyMid = (minY + maxY) / 2;

        const mapLeft = (p) => ({
          x: 112 + (p.x - cxMid) * scale,
          y: 108 + (p.y - cyMid) * scale,
        });
        const rot = 0.28;
        const mapRight = (p) => {
          const rx = (p.x - cxMid) * Math.cos(rot) - (p.y - cyMid) * Math.sin(rot);
          const ry = (p.x - cxMid) * Math.sin(rot) + (p.y - cyMid) * Math.cos(rot);
          return { x: 344 + rx * scale, y: 108 + ry * scale };
        };

        const [L0, L1, L2] = pts.map(mapLeft);
        const [R0, R1, R2] = pts.map(mapRight);
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 206" role="img" aria-label="Congruent triangles comparison">
            <rect x="14" y="14" width="196" height="178" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <polygon points="${L0.x.toFixed(1)},${L0.y.toFixed(1)} ${L1.x.toFixed(1)},${L1.y.toFixed(1)} ${L2.x.toFixed(1)},${L2.y.toFixed(1)}" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" stroke-linejoin="round" />
            <line x1="${L0.x.toFixed(1)}" y1="${L0.y.toFixed(1)}" x2="${L1.x.toFixed(1)}" y2="${L1.y.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
            <line x1="${L0.x.toFixed(1)}" y1="${L0.y.toFixed(1)}" x2="${L2.x.toFixed(1)}" y2="${L2.y.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
            <circle cx="${L0.x.toFixed(1)}" cy="${L0.y.toFixed(1)}" r="4" fill="#e06d38" />
            <text x="112" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">△ABC</text>

            <text x="230" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#e06d38">≅</text>

            <rect x="250" y="14" width="196" height="178" rx="10" fill="#fef3ec" stroke="#e06d38" />
            <polygon points="${R0.x.toFixed(1)},${R0.y.toFixed(1)} ${R1.x.toFixed(1)},${R1.y.toFixed(1)} ${R2.x.toFixed(1)},${R2.y.toFixed(1)}" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" stroke-linejoin="round" />
            <line x1="${R0.x.toFixed(1)}" y1="${R0.y.toFixed(1)}" x2="${R1.x.toFixed(1)}" y2="${R1.y.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
            <line x1="${R0.x.toFixed(1)}" y1="${R0.y.toFixed(1)}" x2="${R2.x.toFixed(1)}" y2="${R2.y.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
            <circle cx="${R0.x.toFixed(1)}" cy="${R0.y.toFixed(1)}" r="4" fill="#e06d38" />
            <text x="348" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">△A′B′C′</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, gEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cong]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, g] = (btn.getAttribute('data-cong') || '6,5,60').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (gEl) gEl.value = g;
        update();
      });
    });
    update();
  }

  if (type === 'quadrilaterals-lab') {
    const aEl = document.getElementById('mm-quad-a');
    const bEl = document.getElementById('mm-quad-b');
    const angEl = document.getElementById('mm-quad-ang');
    const formulaEl = document.getElementById('mm-quad-formula');
    const noteEl = document.getElementById('mm-quad-note');
    const wrapEl = document.getElementById('mm-quad-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !angEl) return;
      const res = computeParallelogramMetrics(aEl.value, bEl.value, angEl.value);
      const kindMapBg = {
        square: 'Квадрат (правоъгълник и ромб)',
        rectangle: 'Правоъгълник (d₁ = d₂)',
        rhombus: 'Ромб (d₁ ⊥ d₂)',
        parallelogram: 'Общ успоредник',
      };
      const kindMapEn = {
        square: 'Square (rectangle and rhombus)',
        rectangle: 'Rectangle (d₁ = d₂)',
        rhombus: 'Rhombus (d₁ ⊥ d₂)',
        parallelogram: 'General parallelogram',
      };
      const kindLabel = isBg ? kindMapBg[res.kind] : kindMapEn[res.kind];

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$S = a \\cdot h_a = ${res.area.toFixed(2)}, \\qquad d_1 = ${res.d1.toFixed(2)}, \\qquad d_2 = ${res.d2.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Вид: ${kindLabel}. Височина $h_a = ${res.height.toFixed(2)}$, съседен ъгъл $\\beta = ${res.suppDeg}^\\circ$, периметър $P = ${res.perimeter}$.`
            : `Type: ${kindLabel}. Altitude $h_a = ${res.height.toFixed(2)}$, adjacent angle $\\beta = ${res.suppDeg}^\\circ$, perimeter $P = ${res.perimeter}$.`
        );
      }
      if (wrapEl) {
        const rad = (res.angleDeg * Math.PI) / 180;
        const dx = res.b * Math.cos(rad);
        const dy = res.b * Math.sin(rad);
        const rawPts = [
          { x: 0, y: 0 },
          { x: res.a, y: 0 },
          { x: res.a + dx, y: -dy },
          { x: dx, y: -dy },
        ];
        const minX = Math.min(...rawPts.map((p) => p.x));
        const maxX = Math.max(...rawPts.map((p) => p.x));
        const minY = Math.min(...rawPts.map((p) => p.y));
        const maxY = Math.max(...rawPts.map((p) => p.y));
        const scale = Math.min(280 / Math.max(1, maxX - minX), 124 / Math.max(1, maxY - minY));
        const midX = (minX + maxX) / 2;
        const midY = (minY + maxY) / 2;
        const toSvg = (p) => ({
          x: 230 + (p.x - midX) * scale,
          y: 110 + (p.y - midY) * scale,
        });
        const [A, B, C, D] = rawPts.map(toSvg);
        const O = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 206" role="img" aria-label="Parallelogram geometry diagram">
            <polygon points="${A.x.toFixed(1)},${A.y.toFixed(1)} ${B.x.toFixed(1)},${B.y.toFixed(1)} ${C.x.toFixed(1)},${C.y.toFixed(1)} ${D.x.toFixed(1)},${D.y.toFixed(1)}" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
            <line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${C.x.toFixed(1)}" y2="${C.y.toFixed(1)}" stroke="#e06d38" stroke-width="2" />
            <line x1="${B.x.toFixed(1)}" y1="${B.y.toFixed(1)}" x2="${D.x.toFixed(1)}" y2="${D.y.toFixed(1)}" stroke="#626778" stroke-width="1.8" stroke-dasharray="5 3" />
            <line x1="${D.x.toFixed(1)}" y1="${D.y.toFixed(1)}" x2="${D.x.toFixed(1)}" y2="${A.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="1.5" stroke-dasharray="3 3" />
            <circle cx="${O.x.toFixed(1)}" cy="${O.y.toFixed(1)}" r="4" fill="#e06d38" />
            <text x="${(A.x - 10).toFixed(1)}" y="${(A.y + 14).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A</text>
            <text x="${(B.x + 8).toFixed(1)}" y="${(B.y + 14).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">B</text>
            <text x="${(C.x + 8).toFixed(1)}" y="${(C.y - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">C</text>
            <text x="${(D.x - 12).toFixed(1)}" y="${(D.y - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">D</text>
            <text x="${((A.x + B.x) / 2).toFixed(1)}" y="${(A.y + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">a = ${res.a}</text>
            <text x="230" y="22" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${kindLabel}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, angEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-quad]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, ang] = (btn.getAttribute('data-quad') || '8,5,60').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (angEl) angEl.value = ang;
        update();
      });
    });
    update();
  }

  if (type === 'circle-equation-lab') {
    const cxEl = document.getElementById('mm-cir-cx');
    const cyEl = document.getElementById('mm-cir-cy');
    const rEl = document.getElementById('mm-cir-r');
    const pxEl = document.getElementById('mm-cir-px');
    const pyEl = document.getElementById('mm-cir-py');
    const formulaEl = document.getElementById('mm-cir-formula');
    const noteEl = document.getElementById('mm-cir-note');
    const wrapEl = document.getElementById('mm-cir-svg-wrap');

    const fmtShift = (v, axis) => (v === 0 ? `${axis}^2` : v > 0 ? `(${axis} - ${v})^2` : `(${axis} + ${-v})^2`);

    const update = () => {
      if (!cxEl || !cyEl || !rEl || !pxEl || !pyEl) return;
      const res = computeCircleRelation(cxEl.value, cyEl.value, rEl.value, pxEl.value, pyEl.value);
      const cmp = res.position === 'on' ? '=' : res.position === 'inside' ? '<' : '>';
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${fmtShift(res.cx, 'x')} + ${fmtShift(res.cy, 'y')} = ${res.rSq}, \\qquad d^2 = ${res.distSq} ${cmp} ${res.rSq} = R^2$$`
        );
      }
      if (noteEl) {
        const posBg =
          res.position === 'on'
            ? 'лежи точно върху окръжността'
            : res.position === 'inside'
              ? 'лежи вътре в кръга'
              : 'лежи извън окръжността';
        const posEn =
          res.position === 'on'
            ? 'lies directly on the circle'
            : res.position === 'inside'
              ? 'lies inside the circle'
              : 'lies outside the circle';
        const distLatex = Number.isInteger(res.dist)
          ? `d = \\sqrt{${res.distSq}} = ${res.dist}`
          : `d = \\sqrt{${res.distSq}} \\approx ${res.dist.toFixed(2)}`;
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Разстоянието от $O(${res.cx}, ${res.cy})$ до $P(${res.px}, ${res.py})$ е $${distLatex}$: точката ${posBg}.`
            : `Distance from $O(${res.cx}, ${res.cy})$ to $P(${res.px}, ${res.py})$ is $${distLatex}$: the point ${posEn}.`
        );
      }
      if (wrapEl) {
        const ox = 230;
        const oy = 110;
        const unit = 13.5;
        const toX = (x) => ox + x * unit;
        const toY = (y) => oy - y * unit;
        const gridLines = [];
        for (let i = -7; i <= 7; i++) {
          const gx = toX(i);
          const gy = toY(i);
          gridLines.push(`<line x1="${gx.toFixed(1)}" y1="15" x2="${gx.toFixed(1)}" y2="205" stroke="#eceff5" stroke-width="1" />`);
          gridLines.push(`<line x1="135" y1="${gy.toFixed(1)}" x2="325" y2="${gy.toFixed(1)}" stroke="#eceff5" stroke-width="1" />`);
        }
        const cX = toX(res.cx);
        const cY = toY(res.cy);
        const pX = toX(res.px);
        const pY = toY(res.py);
        const rPx = res.r * unit;
        const badgeColor = res.position === 'on' ? '#e06d38' : res.position === 'inside' ? '#1c1e2a' : '#626778';
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 218" role="img" aria-label="Coordinate circle plot">
            ${gridLines.join('')}
            <line x1="135" y1="${oy}" x2="325" y2="${oy}" stroke="#9ba0b0" stroke-width="1.5" />
            <line x1="${ox}" y1="15" x2="${ox}" y2="205" stroke="#9ba0b0" stroke-width="1.5" />
            <circle cx="${cX.toFixed(1)}" cy="${cY.toFixed(1)}" r="${rPx.toFixed(1)}" fill="#fef3ec" fill-opacity="0.55" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="${cX.toFixed(1)}" y1="${cY.toFixed(1)}" x2="${pX.toFixed(1)}" y2="${pY.toFixed(1)}" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="4 3" />
            <circle cx="${cX.toFixed(1)}" cy="${cY.toFixed(1)}" r="4" fill="#1c1e2a" />
            <circle cx="${pX.toFixed(1)}" cy="${pY.toFixed(1)}" r="5" fill="${badgeColor}" />
            <text x="${(cX - 8).toFixed(1)}" y="${(cY - 8).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">O(${res.cx},${res.cy})</text>
            <text x="${(pX + 8).toFixed(1)}" y="${(pY - 7).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">P(${res.px},${res.py})</text>
          </svg>
        `;
      }
    };

    [cxEl, cyEl, rEl, pxEl, pyEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cx, cy, r, px, py] = (btn.getAttribute('data-cir') || '1,-1,4,4,3').split(',');
        if (cxEl) cxEl.value = cx;
        if (cyEl) cyEl.value = cy;
        if (rEl) rEl.value = r;
        if (pxEl) pxEl.value = px;
        if (pyEl) pyEl.value = py;
        update();
      });
    });
    update();
  }

  if (type === 'law-of-cosines-lab') {
    const aEl = document.getElementById('mm-cos-a');
    const bEl = document.getElementById('mm-cos-b');
    const gEl = document.getElementById('mm-cos-g');
    const formulaEl = document.getElementById('mm-cos-formula');
    const noteEl = document.getElementById('mm-cos-note');
    const wrapEl = document.getElementById('mm-cos-svg-wrap');

    const update = () => {
      if (!aEl || !bEl || !gEl) return;
      const res = computeTriangleLaw(aEl.value, bEl.value, gEl.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$c = \\sqrt{${res.a}^2 + ${res.b}^2 - 2 \\cdot ${res.a} \\cdot ${res.b} \\cos ${res.gammaDeg}^\\circ} = ${res.c.toFixed(2)}, \\qquad R = \\frac{c}{2\\sin ${res.gammaDeg}^\\circ} = ${res.circumRadius.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        const typeBg =
          res.angleType === 'right'
            ? 'Прав ъгъл (Питагор: c² = a² + b²)'
            : res.angleType === 'acute'
              ? 'Остър ъгъл (c² < a² + b²)'
              : 'Тъп ъгъл (c² > a² + b²)';
        const typeEn =
          res.angleType === 'right'
            ? 'Right angle (Pythagoras: c² = a² + b²)'
            : res.angleType === 'acute'
              ? 'Acute angle (c² < a² + b²)'
              : 'Obtuse angle (c² > a² + b²)';
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `${typeBg}. Лице $S = ${res.area.toFixed(2)}$, а останалите ъгли са $\\alpha \\approx ${res.alphaDeg.toFixed(1)}^\\circ$ и $\\beta \\approx ${res.betaDeg.toFixed(1)}^\\circ$.`
            : `${typeEn}. Area $S = ${res.area.toFixed(2)}$, with remaining angles $\\alpha \\approx ${res.alphaDeg.toFixed(1)}^\\circ$ and $\\beta \\approx ${res.betaDeg.toFixed(1)}^\\circ$.`
        );
      }
      if (wrapEl) {
        // Place A(0, 0) bottom-left, B(c, 0) bottom-right, C(b cos alpha, b sin alpha) top
        const aRad = (res.alphaDeg * Math.PI) / 180;
        const Ax = 0;
        const Ay = 0;
        const Bx = res.c;
        const By = 0;
        const Cx = res.b * Math.cos(aRad);
        const Cy = res.b * Math.sin(aRad);
        // Exact circumcenter of A(0,0), B(c,0), C(Cx, Cy)
        const Ox = Bx / 2;
        const Oy = (Cx * Cx + Cy * Cy - Bx * Cx) / (2 * Math.max(1e-6, Cy));
        const R = res.circumRadius;

        const maxR = 80;
        const scale = Math.min(maxR / Math.max(0.5, R), 18);
        const scx = 230;
        const scy = 112;
        const mapPt = (x, y) => ({
          x: scx + (x - Ox) * scale,
          y: scy - (y - Oy) * scale,
        });
        const pA = mapPt(Ax, Ay);
        const pB = mapPt(Bx, By);
        const pC = mapPt(Cx, Cy);
        const rPx = R * scale;
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Triangle ABC with circumcircle">
            <circle cx="${scx}" cy="${scy}" r="${rPx.toFixed(1)}" fill="#f7f8fa" stroke="#cfd3df" stroke-width="1.8" stroke-dasharray="5 3" />
            <polygon points="${pA.x.toFixed(1)},${pA.y.toFixed(1)} ${pB.x.toFixed(1)},${pB.y.toFixed(1)} ${pC.x.toFixed(1)},${pC.y.toFixed(1)}" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
            <line x1="${pA.x.toFixed(1)}" y1="${pA.y.toFixed(1)}" x2="${pB.x.toFixed(1)}" y2="${pB.y.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
            <line x1="${scx}" y1="${scy}" x2="${pC.x.toFixed(1)}" y2="${pC.y.toFixed(1)}" stroke="#626778" stroke-width="1.5" stroke-dasharray="3 3" />
            <circle cx="${scx}" cy="${scy}" r="3.5" fill="#626778" />
            <circle cx="${pA.x.toFixed(1)}" cy="${pA.y.toFixed(1)}" r="4" fill="#1c1e2a" />
            <circle cx="${pB.x.toFixed(1)}" cy="${pB.y.toFixed(1)}" r="4" fill="#1c1e2a" />
            <circle cx="${pC.x.toFixed(1)}" cy="${pC.y.toFixed(1)}" r="4" fill="#e06d38" />
            <text x="${(pA.x - 10).toFixed(1)}" y="${(pA.y + 12).toFixed(1)}" text-anchor="end" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">A</text>
            <text x="${(pB.x + 10).toFixed(1)}" y="${(pB.y + 12).toFixed(1)}" text-anchor="start" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">B</text>
            <text x="${pC.x.toFixed(1)}" y="${(pC.y - 9).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">C</text>
            <text x="36" y="28" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">c = ${res.c.toFixed(2)}</text>
            <text x="36" y="46" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">R = ${res.circumRadius.toFixed(2)}</text>
            <text x="424" y="28" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">γ = ${res.gammaDeg}°</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, gEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cos]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, g] = (btn.getAttribute('data-cos') || '5,8,60').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (gEl) gEl.value = g;
        update();
      });
    });
    update();
  }

  if (type === 'circle-angles-lab') {
    const aEl = document.getElementById('mm-cang-a');
    const pEl = document.getElementById('mm-cang-p');
    const formulaEl = document.getElementById('mm-cang-formula');
    const noteEl = document.getElementById('mm-cang-note');
    const wrapEl = document.getElementById('mm-cang-svg-wrap');

    const update = () => {
      const res = computeCircleAngles(aEl?.value ?? 120);
      const rawOffset = Number(pEl?.value ?? 0);
      const maxOffset = Math.max(5, Math.min(45, (360 - res.centralDeg) / 2 - 14));
      const pOffset = Number.isFinite(rawOffset) ? Math.max(-maxOffset, Math.min(maxOffset, rawOffset)) : 0;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\angle APB = \\frac{1}{2}\\angle AOB = \\frac{${res.centralDeg}^\\circ}{2} = ${res.inscribedDeg}^\\circ$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          res.isRight
            ? isBg
              ? `Теорема на Талес: хордата $AB$ е диаметър, затова $\\angle APB = 90^\\circ$ за всяка точка $P$ по окръжността.`
              : `Thales theorem: chord $AB$ is a diameter, so $\\angle APB = 90^\\circ$ for every point $P$ on the circle.`
            : isBg
              ? `Дъгата $AB$ е $${res.arcPct.toFixed(1)}\\%$ от окръжността. Преместете точка $P$ и наблюдавайте, че вписаният ъгъл остава точно $${res.inscribedDeg}^\\circ$.`
              : `Arc $AB$ covers $${res.arcPct.toFixed(1)}\\%$ of the circle. Slide point $P$ to see the inscribed angle remain exactly $${res.inscribedDeg}^\\circ$.`
        );
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 114;
        const R = 78;
        const degToRad = (d) => (d * Math.PI) / 180;
        // Bottom arc centered around +90 deg (downward in SVG)
        const angA = 90 + res.centralDeg / 2;
        const angB = 90 - res.centralDeg / 2;
        const angP = -90 + pOffset;
        const pt = (deg) => ({
          x: cx + R * Math.cos(degToRad(deg)),
          y: cy + R * Math.sin(degToRad(deg)),
        });
        const pA = pt(angA);
        const pB = pt(angB);
        const pP = pt(angP);
        const largeArc = res.centralDeg > 180 ? 1 : 0;
        // Sweep from B to A clockwise (sweep=1 in SVG goes from angB to angA through 90 deg)
        const arcPath = `M ${pB.x.toFixed(1)} ${pB.y.toFixed(1)} A ${R} ${R} 0 ${largeArc} 1 ${pA.x.toFixed(1)} ${pA.y.toFixed(1)}`;
        const wedgePath = `M ${cx} ${cy} L ${pB.x.toFixed(1)} ${pB.y.toFixed(1)} A ${R} ${R} 0 ${largeArc} 1 ${pA.x.toFixed(1)} ${pA.y.toFixed(1)} Z`;

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Central and inscribed angle">
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffffff" stroke="#cfd3df" stroke-width="2" />
            <path d="${wedgePath}" fill="#fff3ec" stroke="none" />
            <path d="${arcPath}" fill="none" stroke="#e06d38" stroke-width="3.6" stroke-linecap="round" />
            <line x1="${cx}" y1="${cy}" x2="${pA.x.toFixed(1)}" y2="${pA.y.toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
            <line x1="${cx}" y1="${cy}" x2="${pB.x.toFixed(1)}" y2="${pB.y.toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
            <line x1="${pP.x.toFixed(1)}" y1="${pP.y.toFixed(1)}" x2="${pA.x.toFixed(1)}" y2="${pA.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="${pP.x.toFixed(1)}" y1="${pP.y.toFixed(1)}" x2="${pB.x.toFixed(1)}" y2="${pB.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="${pA.x.toFixed(1)}" y1="${pA.y.toFixed(1)}" x2="${pB.x.toFixed(1)}" y2="${pB.y.toFixed(1)}" stroke="#8d93a5" stroke-width="1.4" stroke-dasharray="3 3" />
            <circle cx="${cx}" cy="${cy}" r="3.8" fill="#e06d38" />
            <circle cx="${pA.x.toFixed(1)}" cy="${pA.y.toFixed(1)}" r="4.2" fill="#1c1e2a" />
            <circle cx="${pB.x.toFixed(1)}" cy="${pB.y.toFixed(1)}" r="4.2" fill="#1c1e2a" />
            <circle cx="${pP.x.toFixed(1)}" cy="${pP.y.toFixed(1)}" r="4.6" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
            <text x="${(cx + 8).toFixed(1)}" y="${(cy - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">O</text>
            <text x="${(pP.x).toFixed(1)}" y="${(pP.y - 11).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">P (${res.inscribedDeg}°)</text>
            <text x="34" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">∠AOB = ${res.centralDeg}°</text>
            <text x="34" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">∠APB = ${res.inscribedDeg}°</text>
            ${res.isRight ? `<text x="426" y="34" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#e06d38">90° (Thales)</text>` : ''}
          </svg>
        `;
      }
    };

    [aEl, pEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, p] = (btn.getAttribute('data-cang') || '120,0').split(',');
        if (aEl) aEl.value = a;
        if (pEl) pEl.value = p;
        update();
      });
    });
    update();
  }

  if (type === 'solids-volume-lab') {
    const rEl = document.getElementById('mm-sol-r');
    const animBtn = document.getElementById('mm-sol-anim');
    const formulaEl = document.getElementById('mm-sol-formula');
    const noteEl = document.getElementById('mm-sol-note');
    const wrapEl = document.getElementById('mm-sol-svg-wrap');

    const fmtPiFrac = (num, den) => {
      if (num % den === 0) return `${num / den}\\pi`;
      return `\\frac{${num}}{${den}}\\pi`;
    };

    let disposed = false;
    let sceneCtrl = null;
    let playing = true;
    const hintText = isBg ? '3D · Завърти с мишката · Сечение на Кавалиери' : '3D · Drag to orbit · Cavalieri slice';

    const syncAnimBtn = () => {
      if (!animBtn) return;
      animBtn.classList.toggle('is-playing', playing);
      animBtn.textContent = playing ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Анимация' : '▶ Animate');
    };

    const update = () => {
      const res = computeArchimedesSolids(rEl?.value ?? 3);
      const r3 = res.r * res.r * res.r;
      const coneLatex = fmtPiFrac(2 * r3, 3);
      const sphereLatex = fmtPiFrac(4 * r3, 3);
      const cylLatex = `${2 * r3}\\pi`;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$V_{\\text{cone}} : V_{\\text{sphere}} : V_{\\text{cyl}} = ${coneLatex} : ${sphereLatex} : ${cylLatex} = 1 : 2 : 3$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `При $R = ${res.r}$ и $h = 2R = ${res.h}$: конус $\\approx ${res.coneVol.toFixed(1)}$, сфера $\\approx ${res.sphereVol.toFixed(1)}$, цилиндър $\\approx ${res.cylVol.toFixed(1)}$. Повърхнина на сферата: $S = ${res.sphereAreaCoeff}\\pi$.`
            : `For $R = ${res.r}$ and $h = 2R = ${res.h}$: cone $\\approx ${res.coneVol.toFixed(1)}$, sphere $\\approx ${res.sphereVol.toFixed(1)}$, cylinder $\\approx ${res.cylVol.toFixed(1)}$. Sphere surface area: $S = ${res.sphereAreaCoeff}\\pi$.`
        );
      }
      if (sceneCtrl) {
        sceneCtrl.update(res.r);
      }
    };

    if (wrapEl) {
      wrapEl.innerHTML = `<span class="mm-3d-hint">${hintText}</span>`;
      import('./math-3d.js')
        .then(({ mountArchimedes3D }) => {
          if (disposed || !wrapEl.isConnected) return;
          const res = computeArchimedesSolids(rEl?.value ?? 3);
          sceneCtrl = mountArchimedes3D(wrapEl, res.r);
          sceneCtrl.setPlaying(playing);
        })
        .catch(() => {});
    }

    animBtn?.addEventListener('click', () => {
      playing = !playing;
      syncAnimBtn();
      sceneCtrl?.setPlaying(playing);
    });
    rEl?.addEventListener('input', update);
    document.querySelectorAll('[data-sol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (rEl) rEl.value = btn.getAttribute('data-sol') || '3';
        update();
      });
    });
    syncAnimBtn();
    update();

    return () => {
      disposed = true;
      if (sceneCtrl) {
        sceneCtrl.dispose();
        sceneCtrl = null;
      }
    };
  }

  if (type === 'vectors-plane-lab') {
    const uxEl = document.getElementById('mm-vec-ux');
    const uyEl = document.getElementById('mm-vec-uy');
    const vxEl = document.getElementById('mm-vec-vx');
    const vyEl = document.getElementById('mm-vec-vy');
    const formulaEl = document.getElementById('mm-vec-formula');
    const noteEl = document.getElementById('mm-vec-note');
    const wrapEl = document.getElementById('mm-vec-svg-wrap');

    const update = () => {
      const res = computeVectorMetrics(
        uxEl?.value ?? 4,
        uyEl?.value ?? 1,
        vxEl?.value ?? 2,
        vyEl?.value ?? 4
      );
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\vec{u}+\\vec{v} = (${res.sumX},\\, ${res.sumY}), \\qquad \\vec{u}\\cdot\\vec{v} = (${res.ux})(${res.vx}) + (${res.uy})(${res.vy}) = ${res.dot}$$`
        );
      }
      if (noteEl) {
        const relBg =
          res.relation === 'perp'
            ? 'Векторите са перпендикулярни ($90^\\circ$)'
            : res.relation === 'acute'
              ? `Остър ъгъл $\\theta \\approx ${res.angleDeg.toFixed(1)}^\\circ$`
              : res.relation === 'obtuse'
                ? `Тъп ъгъл $\\theta \\approx ${res.angleDeg.toFixed(1)}^\\circ$`
                : 'Един от векторите е нулев';
        const relEn =
          res.relation === 'perp'
            ? 'Vectors are perpendicular ($90^\\circ$)'
            : res.relation === 'acute'
              ? `Acute angle $\\theta \\approx ${res.angleDeg.toFixed(1)}^\\circ$`
              : res.relation === 'obtuse'
                ? `Obtuse angle $\\theta \\approx ${res.angleDeg.toFixed(1)}^\\circ$`
                : 'One of the vectors is zero';
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `${relBg}. Дължини: $|\\vec{u}| \\approx ${res.lenU.toFixed(2)}$, $|\\vec{v}| \\approx ${res.lenV.toFixed(2)}$, $|\\vec{u}+\\vec{v}| \\approx ${res.lenSum.toFixed(2)}$.`
            : `${relEn}. Lengths: $|\\vec{u}| \\approx ${res.lenU.toFixed(2)}$, $|\\vec{v}| \\approx ${res.lenV.toFixed(2)}$, $|\\vec{u}+\\vec{v}| \\approx ${res.lenSum.toFixed(2)}$.`
        );
      }
      if (wrapEl) {
        const ox = 230;
        const oy = 114;
        const maxCoord = Math.max(
          5,
          Math.abs(res.ux),
          Math.abs(res.uy),
          Math.abs(res.vx),
          Math.abs(res.vy),
          Math.abs(res.sumX),
          Math.abs(res.sumY)
        );
        const step = Math.min(20, 82 / maxCoord);
        const map = (x, y) => ({ x: ox + x * step, y: oy - y * step });
        const pU = map(res.ux, res.uy);
        const pV = map(res.vx, res.vy);
        const pS = map(res.sumX, res.sumY);

        let gridLines = '';
        for (let k = -6; k <= 6; k++) {
          const gx = ox + k * step;
          const gy = oy - k * step;
          if (gx >= 50 && gx <= 410) {
            gridLines += `<line x1="${gx.toFixed(1)}" y1="16" x2="${gx.toFixed(1)}" y2="210" stroke="#eceef4" stroke-width="1" />`;
          }
          if (gy >= 16 && gy <= 210) {
            gridLines += `<line x1="50" y1="${gy.toFixed(1)}" x2="410" y2="${gy.toFixed(1)}" stroke="#eceef4" stroke-width="1" />`;
          }
        }
        const arrowHead = (x1, y1, x2, y2, color) => {
          const dx = x2 - x1;
          const dy = y2 - y1;
          const len = Math.hypot(dx, dy);
          if (len < 4) return '';
          const ux = dx / len;
          const uy = dy / len;
          const px = -uy;
          const py = ux;
          const bx = x2 - ux * 9;
          const by = y2 - uy * 9;
          return `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(bx + px * 4.5).toFixed(1)},${(by + py * 4.5).toFixed(1)} ${(bx - px * 4.5).toFixed(1)},${(by - py * 4.5).toFixed(1)}" fill="${color}" />`;
        };

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Plane vectors and parallelogram sum">
            ${gridLines}
            <line x1="50" y1="${oy}" x2="410" y2="${oy}" stroke="#b8bece" stroke-width="1.4" />
            <line x1="${ox}" y1="16" x2="${ox}" y2="210" stroke="#b8bece" stroke-width="1.4" />
            <line x1="${pU.x.toFixed(1)}" y1="${pU.y.toFixed(1)}" x2="${pS.x.toFixed(1)}" y2="${pS.y.toFixed(1)}" stroke="#cfd3df" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="${pV.x.toFixed(1)}" y1="${pV.y.toFixed(1)}" x2="${pS.x.toFixed(1)}" y2="${pS.y.toFixed(1)}" stroke="#cfd3df" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="${ox}" y1="${oy}" x2="${pS.x.toFixed(1)}" y2="${pS.y.toFixed(1)}" stroke="#e06d38" stroke-width="2.6" />
            ${arrowHead(ox, oy, pS.x, pS.y, '#e06d38')}
            <line x1="${ox}" y1="${oy}" x2="${pU.x.toFixed(1)}" y2="${pU.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.4" />
            ${arrowHead(ox, oy, pU.x, pU.y, '#1c1e2a')}
            <line x1="${ox}" y1="${oy}" x2="${pV.x.toFixed(1)}" y2="${pV.y.toFixed(1)}" stroke="#4f566b" stroke-width="2.4" />
            ${arrowHead(ox, oy, pV.x, pV.y, '#4f566b')}
            <circle cx="${ox}" cy="${oy}" r="3.5" fill="#1c1e2a" />
            <text x="20" y="30" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">u = (${res.ux}, ${res.uy})</text>
            <text x="20" y="48" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">v = (${res.vx}, ${res.vy})</text>
            <text x="20" y="66" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">u+v = (${res.sumX}, ${res.sumY})</text>
            <text x="440" y="30" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">u·v = ${res.dot}</text>
            <text x="440" y="48" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">${res.angleDeg !== null ? `θ = ${res.angleDeg.toFixed(1)}°` : 'θ = —'}</text>
          </svg>
        `;
      }
    };

    [uxEl, uyEl, vxEl, vyEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-vec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [ux, uy, vx, vy] = (btn.getAttribute('data-vec') || '4,1,2,4').split(',');
        if (uxEl) uxEl.value = ux;
        if (uyEl) uyEl.value = uy;
        if (vxEl) vxEl.value = vx;
        if (vyEl) vyEl.value = vy;
        update();
      });
    });
    update();
  }

  if (type === 'trig-identities-lab') {
    const aEl = document.getElementById('mm-tid-a');
    const bEl = document.getElementById('mm-tid-b');
    const animBtn = document.getElementById('mm-tid-anim');
    const formulaEl = document.getElementById('mm-tid-formula');
    const noteEl = document.getElementById('mm-tid-note');
    const wrapEl = document.getElementById('mm-tid-svg-wrap');

    let playing = false;
    let rafId = null;
    let lastTs = 0;
    let animAngle = Number(aEl?.value ?? 45);

    const syncAnimBtn = () => {
      if (!animBtn) return;
      animBtn.classList.toggle('is-playing', playing);
      animBtn.textContent = playing ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Анимация' : '▶ Animate');
    };

    const renderView = (alphaOverride = null) => {
      const alphaVal = alphaOverride !== null ? alphaOverride : Number(aEl?.value ?? 45);
      const betaVal = Number(bEl?.value ?? 30);
      const alphaDeg = Number.isFinite(alphaVal) ? ((Math.round(alphaVal) % 360) + 360) % 360 : 45;
      const betaDeg = Number.isFinite(betaVal) ? Math.max(0, Math.min(180, Math.round(betaVal))) : 30;
      const sumDeg = alphaDeg + betaDeg;
      const aRad = (alphaDeg * Math.PI) / 180;
      const bRad = (betaDeg * Math.PI) / 180;
      const sRad = (sumDeg * Math.PI) / 180;
      const sinSum = Math.sin(sRad);
      const cosSum = Math.cos(sRad);
      const naiveSinSum = Math.sin(aRad) + Math.sin(bRad);
      const sinGap = Math.abs(naiveSinSum - sinSum);
      const sin2Alpha = Math.sin(2 * aRad);
      const cos2Alpha = Math.cos(2 * aRad);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\sin(${alphaDeg}^\\circ + ${betaDeg}^\\circ) = \\sin ${sumDeg}^\\circ \\approx ${sinSum.toFixed(3)}, \\qquad \\cos ${sumDeg}^\\circ \\approx ${cosSum.toFixed(3)}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Наивният сбор дава $\\sin ${alphaDeg}^\\circ + \\sin ${betaDeg}^\\circ \\approx ${naiveSinSum.toFixed(3)}$ (разлика $${sinGap.toFixed(3)}$). Двоен ъгъл: $\\sin(${2 * alphaDeg}^\\circ) \\approx ${sin2Alpha.toFixed(3)}$ и $\\cos(${2 * alphaDeg}^\\circ) \\approx ${cos2Alpha.toFixed(3)}$.`
            : `Naive sum gives $\\sin ${alphaDeg}^\\circ + \\sin ${betaDeg}^\\circ \\approx ${naiveSinSum.toFixed(3)}$ (gap $${sinGap.toFixed(3)}$). Double angle: $\\sin(${2 * alphaDeg}^\\circ) \\approx ${sin2Alpha.toFixed(3)}$ and $\\cos(${2 * alphaDeg}^\\circ) \\approx ${cos2Alpha.toFixed(3)}$.`
        );
      }
      if (wrapEl) {
        const cx = 122;
        const cy = 118;
        const R = 72;
        const ax = cx + R * Math.cos(aRad);
        const ay = cy - R * Math.sin(aRad);
        const sx = cx + R * Math.cos(sRad);
        const sy = cy - R * Math.sin(sRad);

        const maxBarVal = Math.max(1.2, Math.abs(naiveSinSum), Math.abs(sinSum));
        const barMaxW = 148;
        const trueW = (Math.abs(sinSum) / maxBarVal) * barMaxW;
        const naiveW = (Math.abs(naiveSinSum) / maxBarVal) * barMaxW;
        const lblTrue = `sin(${sumDeg}°)`;
        const lblNaive = `sin(${alphaDeg}°)+sin(${betaDeg}°)`;

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 468 232" role="img" aria-label="Unit circle angle addition and sine comparison">
            <defs>
              <marker id="mm-tid-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#4f566b" />
              </marker>
            </defs>
            <!-- Translucent circle fill first so coordinate axes remain sharp and continuous -->
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffffff" fill-opacity="0.72" stroke="#1c1e2a" stroke-width="1.9" />
            <!-- Continuous Cartesian axes with arrowheads, ticks and labels -->
            <line x1="${cx - R - 22}" y1="${cy}" x2="${cx + R + 24}" y2="${cy}" stroke="#4f566b" stroke-width="1.35" marker-end="url(#mm-tid-arr)" />
            <line x1="${cx}" y1="${cy + R + 22}" x2="${cx}" y2="${cy - R - 24}" stroke="#4f566b" stroke-width="1.35" marker-end="url(#mm-tid-arr)" />
            <line x1="${cx + R}" y1="${cy - 3.5}" x2="${cx + R}" y2="${cy + 3.5}" stroke="#4f566b" stroke-width="1.3" />
            <line x1="${cx - R}" y1="${cy - 3.5}" x2="${cx - R}" y2="${cy + 3.5}" stroke="#4f566b" stroke-width="1.3" />
            <line x1="${cx - 3.5}" y1="${cy - R}" x2="${cx + 3.5}" y2="${cy - R}" stroke="#4f566b" stroke-width="1.3" />
            <line x1="${cx - 3.5}" y1="${cy + R}" x2="${cx + 3.5}" y2="${cy + R}" stroke="#4f566b" stroke-width="1.3" />
            <text x="${cx + R + 27}" y="${cy + 4}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" font-style="italic" fill="#4f566b">x</text>
            <text x="${cx + 7}" y="${cy - R - 18}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" font-style="italic" fill="#4f566b">y</text>
            <text x="${cx - 12}" y="${cy + 14}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#626778">O</text>
            <text x="${cx + R + 5}" y="${cy + 14}" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">1</text>

            <!-- Radii & projections -->
            <line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#626778" stroke-width="1.8" stroke-dasharray="4 3" />
            <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.4" />
            <line x1="${sx.toFixed(1)}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#e06d38" stroke-width="3.2" />
            <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${cy}" stroke="#4f566b" stroke-width="2.6" />
            <circle cx="${cx}" cy="${cy}" r="3" fill="#1c1e2a" />
            <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.6" fill="#626778" />
            <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
            <text x="${cx}" y="18" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">α+β = ${sumDeg}°</text>

            <!-- Comparison panel -->
            <rect x="244" y="34" width="206" height="162" rx="10" fill="#f7f8fa" stroke="#e3e6ef" stroke-width="1.5" />
            <text x="260" y="58" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${lblTrue} = ${sinSum.toFixed(3)}</text>
            <rect x="260" y="66" width="${barMaxW}" height="14" rx="4" fill="#e9ecf4" />
            <rect x="260" y="66" width="${trueW.toFixed(1)}" height="14" rx="4" fill="#e06d38" />

            <text x="260" y="106" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">${lblNaive} = ${naiveSinSum.toFixed(3)}</text>
            <rect x="260" y="114" width="${barMaxW}" height="14" rx="4" fill="#e9ecf4" />
            <rect x="260" y="114" width="${naiveW.toFixed(1)}" height="14" rx="4" fill="#8d93a5" />

            <line x1="260" y1="148" x2="432" y2="148" stroke="#dfe3ed" stroke-width="1" />
            <text x="260" y="168" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">sin(2α) = ${sin2Alpha.toFixed(3)}</text>
            <text x="260" y="185" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">cos(2α) = ${cos2Alpha.toFixed(3)}</text>
          </svg>
        `;
      }
    };

    const tick = (ts) => {
      if (!playing) return;
      const dt = lastTs ? Math.min(0.08, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      animAngle = (animAngle + dt * 36) % 360;
      const rounded = Math.round(animAngle);
      if (aEl && Number(aEl.value) !== rounded) {
        aEl.value = String(rounded);
        renderView(rounded);
      }
      rafId = requestAnimationFrame(tick);
    };

    const stopAnim = () => {
      playing = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      syncAnimBtn();
    };

    animBtn?.addEventListener('click', () => {
      if (playing) {
        stopAnim();
      } else {
        playing = true;
        animAngle = Number(aEl?.value ?? 45);
        lastTs = 0;
        syncAnimBtn();
        rafId = requestAnimationFrame(tick);
      }
    });

    [aEl, bEl].forEach((el) =>
      el?.addEventListener('input', () => {
        if (playing) stopAnim();
        renderView();
      })
    );
    document.querySelectorAll('[data-tid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (playing) stopAnim();
        const [a, b] = (btn.getAttribute('data-tid') || '45,30').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        renderView();
      });
    });
    syncAnimBtn();
    renderView();

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      playing = false;
    };
  }

  if (type === 'polynomial-identities-lab') {
    const aEl = document.getElementById('mm-poly-a');
    const bEl = document.getElementById('mm-poly-b');
    const formulaEl = document.getElementById('mm-poly-formula');
    const noteEl = document.getElementById('mm-poly-note');
    const wrapEl = document.getElementById('mm-poly-svg-wrap');
    let mode = 'sum';

    const update = () => {
      const res = computePolyIdentities(aEl?.value ?? 6, bEl?.value ?? 3);
      if (mode === 'sum') {
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            `$$(${res.a} + ${res.b})^2 = ${res.aSq} + 2 \\cdot ${res.a} \\cdot ${res.b} + ${res.bSq} = ${res.sumSq}$$`
          );
        }
        if (noteEl) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Наивният сбор $a^2 + b^2 = ${res.naiveSumSq}$ пропуска двата правоъгълника $2ab = ${res.twoAB}$.`
              : `The naive sum $a^2 + b^2 = ${res.naiveSumSq}$ misses the two cross-term rectangles $2ab = ${res.twoAB}$.`
          );
        }
        if (wrapEl) {
          const total = res.a + res.b;
          const size = 164;
          const wa = (res.a / total) * size;
          const wb = (res.b / total) * size;
          const x0 = 148;
          const y0 = 32;
          wrapEl.innerHTML = `
            <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Area model for (a+b)^2">
              <rect x="${x0}" y="${y0}" width="${wa.toFixed(1)}" height="${wa.toFixed(1)}" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
              <rect x="${(x0 + wa).toFixed(1)}" y="${y0}" width="${wb.toFixed(1)}" height="${wa.toFixed(1)}" fill="#fff3ec" stroke="#e06d38" stroke-width="2" />
              <rect x="${x0}" y="${(y0 + wa).toFixed(1)}" width="${wa.toFixed(1)}" height="${wb.toFixed(1)}" fill="#fff3ec" stroke="#e06d38" stroke-width="2" />
              <rect x="${(x0 + wa).toFixed(1)}" y="${(y0 + wa).toFixed(1)}" width="${wb.toFixed(1)}" height="${wb.toFixed(1)}" fill="#1c1e2a" stroke="#1c1e2a" stroke-width="2" />
              <text x="${(x0 + wa / 2).toFixed(1)}" y="${(y0 + wa / 2 + 5).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a² = ${res.aSq}</text>
              ${wb >= 26 ? `<text x="${(x0 + wa + wb / 2).toFixed(1)}" y="${(y0 + wa / 2 + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${res.a * res.b}</text>` : ''}
              ${wb >= 26 ? `<text x="${(x0 + wa / 2).toFixed(1)}" y="${(y0 + wa + wb / 2 + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">ab = ${res.a * res.b}</text>` : ''}
              ${wb >= 26 ? `<text x="${(x0 + wa + wb / 2).toFixed(1)}" y="${(y0 + wa + wb / 2 + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">${res.bSq}</text>` : ''}
              <text x="24" y="54" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">a² = ${res.aSq}</text>
              <text x="24" y="76" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">2ab = ${res.twoAB}</text>
              <text x="24" y="98" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">b² = ${res.bSq}</text>
              <text x="436" y="54" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">S = ${res.sumSq}</text>
            </svg>
          `;
        }
      } else {
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            `$$${res.a}^2 - ${res.b}^2 = (${res.a} - ${res.b})(${res.a} + ${res.b}) = (${res.aMinusB}) \\cdot ${res.aPlusB} = ${res.diffSq}$$`
          );
        }
        if (noteEl) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Разликата от квадрати $a^2 - b^2 = ${res.aSq} - ${res.bSq} = ${res.diffSq}$ е равна на лицето на правоъгълник с размери $(a - b) = ${res.aMinusB}$ и $(a + b) = ${res.aPlusB}$.`
              : `The difference of squares $a^2 - b^2 = ${res.aSq} - ${res.bSq} = ${res.diffSq}$ equals the area of a rectangle with sides $(a - b) = ${res.aMinusB}$ and $(a + b) = ${res.aPlusB}$.`
          );
        }
        if (wrapEl) {
          const big = Math.max(res.a, res.b);
          const small = Math.min(res.a, res.b);
          const scale = 150 / Math.max(1, big);
          const wBig = big * scale;
          const wSmall = small * scale;
          const x0 = 155;
          const y0 = 36;
          wrapEl.innerHTML = `
            <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Area model for a^2 - b^2">
              <rect x="${x0}" y="${y0}" width="${wBig.toFixed(1)}" height="${wBig.toFixed(1)}" fill="#fff3ec" stroke="#e06d38" stroke-width="2.2" />
              <rect x="${(x0 + wBig - wSmall).toFixed(1)}" y="${y0}" width="${wSmall.toFixed(1)}" height="${wSmall.toFixed(1)}" fill="#ffffff" stroke="#8d93a5" stroke-width="1.8" stroke-dasharray="4 3" />
              <text x="${(x0 + wBig / 2 - wSmall / 4).toFixed(1)}" y="${(y0 + wBig - 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">|a² − b²| = ${Math.abs(res.diffSq)}</text>
              <text x="24" y="56" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">a² = ${res.aSq}</text>
              <text x="24" y="78" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">b² = ${res.bSq}</text>
              <text x="436" y="56" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(a−b)(a+b) = ${res.diffSq}</text>
            </svg>
          `;
        }
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-poly]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, a, b] = (btn.getAttribute('data-poly') || 'sum,6,3').split(',');
        mode = m === 'diff' ? 'diff' : 'sum';
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'inequalities-lab') {
    const r1El = document.getElementById('mm-ineq-r1');
    const r2El = document.getElementById('mm-ineq-r2');
    const opEl = document.getElementById('mm-ineq-op');
    const formulaEl = document.getElementById('mm-ineq-formula');
    const noteEl = document.getElementById('mm-ineq-note');
    const wrapEl = document.getElementById('mm-ineq-svg-wrap');

    const update = () => {
      const res = computeQuadraticInequality(r1El?.value ?? -1, r2El?.value ?? 3, opEl?.value ?? 'lt');
      const opSym = res.op === 'gt' ? '>' : res.op === 'ge' ? '\\ge' : res.op === 'lt' ? '<' : '\\le';
      const closed = res.op === 'ge' || res.op === 'le';
      let solLatex = '';
      if (res.region === 'inner') {
        solLatex = closed ? `[${res.lo},\\, ${res.hi}]` : `(${res.lo},\\, ${res.hi})`;
      } else if (res.region === 'outer') {
        solLatex = closed
          ? `(-\\infty,\\, ${res.lo}] \\cup [${res.hi},\\, +\\infty)`
          : `(-\\infty,\\, ${res.lo}) \\cup (${res.hi},\\, +\\infty)`;
      } else if (res.region === 'all-except') {
        solLatex = `(-\\infty,\\, ${res.lo}) \\cup (${res.lo},\\, +\\infty)`;
      } else if (res.region === 'all') {
        solLatex = `\\mathbb{R}`;
      } else if (res.region === 'empty') {
        solLatex = `\\emptyset`;
      } else {
        solLatex = `\\{${res.lo}\\}`;
      }

      const fmtRoot = (r) => (r === 0 ? 'x' : r > 0 ? `(x - ${r})` : `(x + ${Math.abs(r)})`);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${fmtRoot(res.lo)}${fmtRoot(res.hi)} ${opSym} 0 \\iff x \\in ${solLatex}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          res.same
            ? isBg
              ? `Двоен корен $r = ${res.lo}$: квадратът $(x ${res.lo >= 0 ? '-' : '+'} ${Math.abs(res.lo)})^2$ никога не е отрицателен и само докосва оста $Ox$.`
              : `Repeated root $r = ${res.lo}$: the square $(x ${res.lo >= 0 ? '-' : '+'} ${Math.abs(res.lo)})^2$ is never negative and only kisses the $x$-axis.`
            : isBg
              ? `Знаците по интервалите са $(+)$ наляво от $${res.lo}$, $(-)$ между $${res.lo}$ и $${res.hi}$, и $(+)$ надясно от $${res.hi}$.`
              : `Signs alternate as $(+)$ left of $${res.lo}$, $(-)$ between $${res.lo}$ and $${res.hi}$, and $(+)$ right of $${res.hi}$.`
        );
      }
      if (wrapEl) {
        const minX = -6;
        const maxX = 6;
        const axisY = 128;
        const halfSpan = (res.hi - res.lo) / 2;
        const minVertexVal = Math.max(2, halfSpan * halfSpan);
        const yScale = Math.min(14, 68 / minVertexVal);
        const mapX = (x) => 36 + ((x - minX) / (maxX - minX)) * 388;
        const mapY = (y) => axisY - y * yScale;
        const pts = [];
        for (let x = minX; x <= maxX + 0.001; x += 0.15) {
          const y = (x - res.lo) * (x - res.hi);
          pts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
        }
        const xLo = mapX(res.lo);
        const xHi = mapX(res.hi);

        let highlight = '';
        if (res.region === 'inner') {
          highlight = `<line x1="${xLo.toFixed(1)}" y1="${axisY}" x2="${xHi.toFixed(1)}" y2="${axisY}" stroke="#e06d38" stroke-width="6" />`;
        } else if (res.region === 'outer' || res.region === 'all-except') {
          highlight = `
            <line x1="36" y1="${axisY}" x2="${xLo.toFixed(1)}" y2="${axisY}" stroke="#e06d38" stroke-width="6" />
            <line x1="${xHi.toFixed(1)}" y1="${axisY}" x2="424" y2="${axisY}" stroke="#e06d38" stroke-width="6" />
          `;
        } else if (res.region === 'all') {
          highlight = `<line x1="36" y1="${axisY}" x2="424" y2="${axisY}" stroke="#e06d38" stroke-width="6" />`;
        }

        const dotFill = closed ? '#e06d38' : '#ffffff';
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Quadratic inequality sign chart">
            <defs>
              <clipPath id="mm-ineq-clip">
                <rect x="30" y="16" width="400" height="196" />
              </clipPath>
            </defs>
            <line x1="36" y1="${axisY}" x2="424" y2="${axisY}" stroke="#1c1e2a" stroke-width="1.8" />
            ${highlight}
            <polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.2" clip-path="url(#mm-ineq-clip)" />
            <circle cx="${xLo.toFixed(1)}" cy="${axisY}" r="5.2" fill="${dotFill}" stroke="#e06d38" stroke-width="2.4" />
            ${!res.same ? `<circle cx="${xHi.toFixed(1)}" cy="${axisY}" r="5.2" fill="${dotFill}" stroke="#e06d38" stroke-width="2.4" />` : ''}
            <text x="${xLo.toFixed(1)}" y="${axisY + 22}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${res.lo}</text>
            ${!res.same ? `<text x="${xHi.toFixed(1)}" y="${axisY + 22}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${res.hi}</text>` : ''}
            <text x="${Math.max(52, (36 + xLo) / 2).toFixed(1)}" y="${axisY - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">+</text>
            ${!res.same ? `<text x="${((xLo + xHi) / 2).toFixed(1)}" y="${axisY + 38}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#626778">−</text>` : ''}
            <text x="${Math.min(408, (xHi + 424) / 2).toFixed(1)}" y="${axisY - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">+</text>
          </svg>
        `;
      }
    };

    [r1El, r2El, opEl].forEach((el) => el?.addEventListener('input', update));
    opEl?.addEventListener('change', update);
    document.querySelectorAll('[data-ineq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [r1, r2, op] = (btn.getAttribute('data-ineq') || '-1,3,lt').split(',');
        if (r1El) r1El.value = r1;
        if (r2El) r2El.value = r2;
        if (opEl) opEl.value = op;
        update();
      });
    });
    update();
  }

  if (type === 'progressions-lab') {
    const a1El = document.getElementById('mm-prog-a1');
    const stepEl = document.getElementById('mm-prog-step');
    const nEl = document.getElementById('mm-prog-n');
    const formulaEl = document.getElementById('mm-prog-formula');
    const noteEl = document.getElementById('mm-prog-note');
    const wrapEl = document.getElementById('mm-prog-svg-wrap');
    let mode = 'arith';

    const fmtNum = (x) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/\.?0+$/, ''));

    const update = () => {
      const res = computeProgression(mode, a1El?.value ?? 1, stepEl?.value ?? 2, nEl?.value ?? 6);
      if (formulaEl) {
        if (res.mode === 'arith') {
          formulaEl.innerHTML = renderMath(
            `$$a_{${res.n}} = ${res.a1} + ${res.n - 1} \\cdot (${res.step}) = ${fmtNum(res.last)}, \\qquad S_{${res.n}} = \\frac{${res.a1} + ${fmtNum(res.last)}}{2} \\cdot ${res.n} = ${fmtNum(res.sum)}$$`
          );
        } else {
          formulaEl.innerHTML = renderMath(
            `$$a_{${res.n}} = ${res.a1} \\cdot ${res.step}^{${res.n - 1}} = ${fmtNum(res.last)}, \\qquad S_{${res.n}} = ${fmtNum(res.sum)}$$`
          );
        }
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          res.mode === 'arith'
            ? isBg
              ? `Аритметична прогресия с разлика $d = ${res.step}$: всеки стълб се променя равномерно с $${res.step}$.`
              : `Arithmetic progression with common difference $d = ${res.step}$: each bar changes linearly by $${res.step}$.`
            : res.infSum !== null
              ? isBg
                ? `Безкрайно намаляваща геометрична прогресия ($q = ${res.step}$): сумата $S_n = ${fmtNum(res.sum)}$ приближава границата $S = \\frac{${res.a1}}{1 - ${res.step}} = ${fmtNum(res.infSum)}$.`
                : `Convergent geometric progression ($q = ${res.step}$): partial sum $S_n = ${fmtNum(res.sum)}$ approaches the limit $S = \\frac{${res.a1}}{1 - ${res.step}} = ${fmtNum(res.infSum)}$.`
              : isBg
                ? `Геометрична прогресия с частно $q = ${res.step}$: членовете растат експоненциално чрез умножение.`
                : `Geometric progression with common ratio $q = ${res.step}$: terms grow exponentially by multiplication.`
        );
      }
      if (wrapEl) {
        const maxAbs = Math.max(1, ...res.terms.map((v) => Math.abs(v)));
        const baseY = 178;
        const maxH = 128;
        const totalW = 392;
        const startX = 34;
        const gap = 8;
        const barW = Math.min(48, (totalW - gap * (res.n - 1)) / res.n);
        const offsetX = startX + (totalW - (barW * res.n + gap * (res.n - 1))) / 2;

        const bars = res.terms
          .map((val, i) => {
            const x = offsetX + i * (barW + gap);
            const h = Math.max(4, (Math.abs(val) / maxAbs) * maxH);
            const y = val >= 0 ? baseY - h : baseY;
            const fill = i === res.n - 1 ? '#e06d38' : '#1c1e2a';
            return `
              <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}" />
              <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="${i === res.n - 1 ? '#c45624' : '#1c1e2a'}">${fmtNum(val)}</text>
              <text x="${(x + barW / 2).toFixed(1)}" y="${baseY + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#626778">a${i + 1}</text>
            `;
          })
          .join('');

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Progression terms bar chart">
            <line x1="28" y1="${baseY}" x2="432" y2="${baseY}" stroke="#cfd3df" stroke-width="1.6" />
            ${bars}
          </svg>
        `;
      }
    };

    [a1El, stepEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-prog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, a1, s, n] = (btn.getAttribute('data-prog') || 'arith,1,2,7').split(',');
        mode = m === 'geo' ? 'geo' : 'arith';
        if (a1El) a1El.value = a1;
        if (stepEl) stepEl.value = s;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'matrix-det-lab') {
    const aEl = document.getElementById('mm-det-a');
    const bEl = document.getElementById('mm-det-b');
    const cEl = document.getElementById('mm-det-c');
    const dEl = document.getElementById('mm-det-d');
    const formulaEl = document.getElementById('mm-det-formula');
    const noteEl = document.getElementById('mm-det-note');
    const wrapEl = document.getElementById('mm-det-svg-wrap');

    const update = () => {
      const res = computeMatrix2x2(
        aEl?.value ?? 3,
        bEl?.value ?? 1,
        cEl?.value ?? 2,
        dEl?.value ?? 2
      );
      if (formulaEl) {
        const invPart = res.invertible
          ? `, \\qquad A^{-1} = \\frac{1}{${res.det}} \\begin{pmatrix} ${res.d} & ${-res.b} \\\\ ${-res.c} & ${res.a} \\end{pmatrix}`
          : isBg
            ? `, \\qquad A^{-1} \\text{ не съществува}`
            : `, \\qquad A^{-1} \\text{ does not exist}`;
        formulaEl.innerHTML = renderMath(
          `$$\\det(A) = (${res.a})(${res.d}) - (${res.b})(${res.c}) = ${res.det}${invPart}$$`
        );
      }
      if (noteEl) {
        const msgBg =
          res.orientation === 'collapsed'
            ? 'Детерминантата е $0$: успоредникът се смачква до отсечка с лице $0$, затова матрицата е изродена и необратима.'
            : res.orientation === 'preserved'
              ? `Ориентацията е запазена ($\\det > 0$): единичният квадрат се разтяга до успоредник с лице $${res.absDet}$.`
              : `Ориентацията е обърната ($\\det < 0$, огледално): лицето на успоредника е $|${res.det}| = ${res.absDet}$.`;
        const msgEn =
          res.orientation === 'collapsed'
            ? 'The determinant is $0$: the parallelogram collapses onto a line of area $0$, so the matrix is singular and non-invertible.'
            : res.orientation === 'preserved'
              ? `Orientation preserved ($\\det > 0$): the unit square transforms into a parallelogram of area $${res.absDet}$.`
              : `Orientation flipped ($\\det < 0$, mirror reflection): the parallelogram area is $|${res.det}| = ${res.absDet}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const ox = 230;
        const oy = 114;
        const maxC = Math.max(
          3,
          Math.abs(res.a),
          Math.abs(res.b),
          Math.abs(res.c),
          Math.abs(res.d),
          Math.abs(res.a + res.b),
          Math.abs(res.c + res.d)
        );
        const step = Math.min(26, 82 / maxC);
        const map = (x, y) => ({ x: ox + x * step, y: oy - y * step });
        const p0 = map(0, 0);
        const p1 = map(res.a, res.c);
        const p2 = map(res.a + res.b, res.c + res.d);
        const p3 = map(res.b, res.d);
        const u1 = map(1, 0);
        const u2 = map(1, 1);
        const u3 = map(0, 1);

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="2x2 matrix parallelogram area">
            <line x1="48" y1="${oy}" x2="412" y2="${oy}" stroke="#cfd3df" stroke-width="1.4" />
            <line x1="${ox}" y1="16" x2="${ox}" y2="210" stroke="#cfd3df" stroke-width="1.4" />
            <polygon points="${p0.x.toFixed(1)},${p0.y.toFixed(1)} ${u1.x.toFixed(1)},${u1.y.toFixed(1)} ${u2.x.toFixed(1)},${u2.y.toFixed(1)} ${u3.x.toFixed(1)},${u3.y.toFixed(1)}" fill="#ffffff" stroke="#8d93a5" stroke-width="1.5" stroke-dasharray="4 3" />
            <polygon points="${p0.x.toFixed(1)},${p0.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} ${p3.x.toFixed(1)},${p3.y.toFixed(1)}" fill="${res.invertible ? '#fff3ec' : '#eff0f5'}" fill-opacity="0.85" stroke="#e06d38" stroke-width="2.4" stroke-linejoin="round" />
            <line x1="${p0.x.toFixed(1)}" y1="${p0.y.toFixed(1)}" x2="${p1.x.toFixed(1)}" y2="${p1.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.4" />
            <line x1="${p0.x.toFixed(1)}" y1="${p0.y.toFixed(1)}" x2="${p3.x.toFixed(1)}" y2="${p3.y.toFixed(1)}" stroke="#4f566b" stroke-width="2.4" />
            <circle cx="${p0.x.toFixed(1)}" cy="${p0.y.toFixed(1)}" r="3.5" fill="#1c1e2a" />
            <text x="20" y="30" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">col₁ = (${res.a}, ${res.c})</text>
            <text x="20" y="48" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">col₂ = (${res.b}, ${res.d})</text>
            <text x="440" y="30" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">det(A) = ${res.det}</text>
            <text x="440" y="48" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">S = ${res.absDet}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl, dEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-det]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, d] = (btn.getAttribute('data-det') || '3,1,2,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (dEl) dEl.value = d;
        update();
      });
    });
    update();
  }

  if (type === 'radical-eq-lab') {
    const aEl = document.getElementById('mm-rad-a');
    const bEl = document.getElementById('mm-rad-b');
    const formulaEl = document.getElementById('mm-rad-formula');
    const noteEl = document.getElementById('mm-rad-note');
    const wrapEl = document.getElementById('mm-rad-svg-wrap');

    const fmtNum = (n) => (Math.abs(n - Math.round(n)) < 1e-6 ? String(Math.round(n)) : n.toFixed(2));
    const fmtSign = (k) => (k === 0 ? '' : k > 0 ? `+ ${k}` : `- ${Math.abs(k)}`);

    const update = () => {
      const res = computeRadicalEq(aEl?.value ?? 3, bEl?.value ?? 1);
      if (formulaEl) {
        const validStr =
          res.validRoots.length > 0
            ? res.validRoots.map((r) => fmtNum(r.x)).join(',\\ ')
            : isBg
              ? '\\emptyset'
              : '\\emptyset';
        const extStr =
          res.extraneousRoots.length > 0
            ? `\\quad (${isBg ? '\\text{излишен: }' : '\\text{extraneous: }'} x = ${res.extraneousRoots.map((r) => fmtNum(r.x)).join(',\\ ')})`
            : '';
        formulaEl.innerHTML = renderMath(
          `$$\\sqrt{x ${fmtSign(res.a)}} = x ${fmtSign(res.b)} \\implies x \\in \\{${validStr}\\}${extStr}$$`
        );
      }
      if (noteEl) {
        let msgBg;
        let msgEn;
        if (res.disc < 0) {
          msgBg = `Дискриминантата на $x^2 ${fmtSign(res.B)}x ${fmtSign(res.C)} = 0$ е $D = ${res.disc} < 0$: правата не пресича нито горния, нито долния клон, затова няма реални корени.`;
          msgEn = `The discriminant of $x^2 ${fmtSign(res.B)}x ${fmtSign(res.C)} = 0$ is $D = ${res.disc} < 0$: the line misses both branches, so there are no real solutions.`;
        } else if (res.extraneousRoots.length > 0 && res.validRoots.length > 0) {
          msgBg = `Истинският корен $x = ${fmtNum(res.validRoots[0].x)}$ лежи на горния клон ($x ${fmtSign(res.b)} \\ge 0$), докато $x = ${fmtNum(res.extraneousRoots[0].x)}$ пресича скрития долен клон $-\\sqrt{x ${fmtSign(res.a)}}$ и отпада.`;
          msgEn = `The valid root $x = ${fmtNum(res.validRoots[0].x)}$ lies on the upper branch ($x ${fmtSign(res.b)} \\ge 0$), while $x = ${fmtNum(res.extraneousRoots[0].x)}$ hits the shadow branch $-\\sqrt{x ${fmtSign(res.a)}}$ and is rejected.`;
        } else if (res.validRoots.length > 0) {
          msgBg = `Всички намерени корени ($${res.validRoots.map((r) => fmtNum(r.x)).join(', ')}$) удовлетворяват условието за знак $x ${fmtSign(res.b)} \\ge 0$, затова са истински решения.`;
          msgEn = `Every candidate ($${res.validRoots.map((r) => fmtNum(r.x)).join(', ')}$) satisfies the sign condition $x ${fmtSign(res.b)} \\ge 0$, so all are valid solutions.`;
        } else {
          msgBg = `Всички кандидати нарушават условието $x ${fmtSign(res.b)} \\ge 0$ и са излишни корени: изходното уравнение няма решение.`;
          msgEn = `Every candidate violates $x ${fmtSign(res.b)} \\ge 0$ and is extraneous: the original equation has no real solution.`;
        }
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const xMin = Math.min(-4, -res.a - 1);
        const xMax = Math.max(6, ...res.validRoots.map((r) => r.x + 2));
        const yMin = -4;
        const yMax = 5;
        const mapX = (x) => 46 + ((x - xMin) / (xMax - xMin)) * 372;
        const mapY = (y) => 200 - ((y - yMin) / (yMax - yMin)) * 176;

        const ptsUp = [];
        const ptsDn = [];
        const steps = 80;
        const startX = -res.a;
        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const x = startX + t * t * Math.max(0.5, xMax - startX);
          const s = Math.sqrt(Math.max(0, x + res.a));
          ptsUp.push(`${mapX(x).toFixed(1)},${mapY(s).toFixed(1)}`);
          ptsDn.push(`${mapX(x).toFixed(1)},${mapY(-s).toFixed(1)}`);
        }
        const yAxisX = mapX(0);
        const xAxisY = mapY(0);

        const validDots = res.validRoots
          .map(
            (r) => `
            <circle cx="${mapX(r.x).toFixed(1)}" cy="${mapY(r.y).toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
            <text x="${(mapX(r.x) + 8).toFixed(1)}" y="${(mapY(r.y) - 8).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">x=${fmtNum(r.x)}</text>`
          )
          .join('');
        const extDots = res.extraneousRoots
          .map(
            (r) => `
            <circle cx="${mapX(r.x).toFixed(1)}" cy="${mapY(r.y).toFixed(1)}" r="5.5" fill="#ffffff" stroke="#8d93a5" stroke-width="2.2" />
            <text x="${(mapX(r.x) + 8).toFixed(1)}" y="${(mapY(r.y) + 14).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">× ${fmtNum(r.x)}</text>`
          )
          .join('');

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Radical equation valid and extraneous roots">
            <defs>
              <clipPath id="mm-rad-clip"><rect x="46" y="20" width="372" height="184" /></clipPath>
            </defs>
            <rect x="46" y="20" width="372" height="184" rx="6" fill="#fafbfe" stroke="#e3e6ed" />
            <g clip-path="url(#mm-rad-clip)">
              <line x1="46" y1="${xAxisY.toFixed(1)}" x2="418" y2="${xAxisY.toFixed(1)}" stroke="#cfd3df" stroke-width="1.3" />
              <line x1="${yAxisX.toFixed(1)}" y1="20" x2="${yAxisX.toFixed(1)}" y2="204" stroke="#cfd3df" stroke-width="1.3" />
              <polyline points="${ptsDn.join(' ')}" fill="none" stroke="#8d93a5" stroke-width="1.9" stroke-dasharray="5 4" />
              <polyline points="${ptsUp.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
              <line x1="${mapX(xMin).toFixed(1)}" y1="${mapY(xMin + res.b).toFixed(1)}" x2="${mapX(xMax).toFixed(1)}" y2="${mapY(xMax + res.b).toFixed(1)}" stroke="#e06d38" stroke-width="2.1" />
              ${validDots}
              ${extDots}
            </g>
            <text x="56" y="36" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">+√(x${res.a >= 0 ? '+' + res.a : res.a})</text>
            <text x="410" y="36" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">y = x${res.b >= 0 ? '+' + res.b : res.b}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-rad]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-rad') || '3,1').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'exp-log-eq-lab') {
    const aEl = document.getElementById('mm-explog-a');
    const bEl = document.getElementById('mm-explog-b');
    const formulaEl = document.getElementById('mm-explog-formula');
    const noteEl = document.getElementById('mm-explog-note');
    const wrapEl = document.getElementById('mm-explog-svg-wrap');

    const update = () => {
      const res = computeExpLogEq(aEl?.value ?? 2, bEl?.value ?? 8);
      const baseTex = res.base === 0.5 ? '\\left(\\frac{1}{2}\\right)' : String(res.base);
      const baseSub = res.base === 0.5 ? '1/2' : String(res.base);
      if (formulaEl) {
        if (res.hasSolution) {
          const xStr = res.isExactInt ? String(Math.round(res.x)) : res.x.toFixed(3);
          const eqSign = res.isExactInt ? '=' : '\\approx';
          formulaEl.innerHTML = renderMath(
            `$$${baseTex}^x = ${res.target} \\iff x = \\log_{${baseSub}}(${res.target}) ${eqSign} ${xStr}$$`
          );
        } else {
          formulaEl.innerHTML = renderMath(
            `$$${baseTex}^x = ${res.target} \\implies x \\in \\emptyset \\quad (${baseTex}^x > 0)$$`
          );
        }
      }
      if (noteEl) {
        const msgBg = !res.hasSolution
          ? `Показателната функция $y = ${baseTex}^x$ е строго положителна за всяко $x \\in \\mathbb{R}$, затова хоризонталната права $y = ${res.target} \\le 0$ никога не я пресича.`
          : res.isIncreasing
            ? `При основа $a = ${res.base} > 1$ кривата е строго растяща и пресича $y = ${res.target}$ в единствената точка $x ${res.isExactInt ? '=' : '\\approx'} ${res.isExactInt ? Math.round(res.x) : res.x.toFixed(3)}$.`
            : `При основа $0 < a = 0.5 < 1$ кривата е строго намаляваща, затова по-голяма цел $b = ${res.target}$ дава по-малко $x ${res.isExactInt ? '=' : '\\approx'} ${res.isExactInt ? Math.round(res.x) : res.x.toFixed(3)}$.`;
        const msgEn = !res.hasSolution
          ? `The exponential curve $y = ${baseTex}^x$ stays strictly positive for all $x \\in \\mathbb{R}$, so the horizontal line $y = ${res.target} \\le 0$ never intersects it.`
          : res.isIncreasing
            ? `With base $a = ${res.base} > 1$, the curve is strictly increasing and crosses $y = ${res.target}$ at the unique point $x ${res.isExactInt ? '=' : '\\approx'} ${res.isExactInt ? Math.round(res.x) : res.x.toFixed(3)}$.`
            : `With base $0 < a = 0.5 < 1$, the curve is strictly decreasing, crossing $y = ${res.target}$ uniquely at $x ${res.isExactInt ? '=' : '\\approx'} ${res.isExactInt ? Math.round(res.x) : res.x.toFixed(3)}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const xMin = -3.5;
        const xMax = 4.5;
        const yMin = -4;
        const yMax = Math.max(10, res.target + 2);
        const mapX = (x) => 46 + ((x - xMin) / (xMax - xMin)) * 372;
        const mapY = (y) => 200 - ((y - yMin) / (yMax - yMin)) * 176;
        const pts = [];
        for (let k = 0; k <= 90; k++) {
          const x = xMin + (k / 90) * (xMax - xMin);
          const y = Math.pow(res.base, x);
          if (Number.isFinite(y) && y < yMax * 4) {
            pts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
          }
        }
        const xAxisY = mapY(0);
        const yAxisX = mapX(0);
        const targetY = mapY(res.target);
        const hitMarkup =
          res.hasSolution && res.x >= xMin && res.x <= xMax
            ? `
              <line x1="${mapX(res.x).toFixed(1)}" y1="${targetY.toFixed(1)}" x2="${mapX(res.x).toFixed(1)}" y2="${xAxisY.toFixed(1)}" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 3" />
              <circle cx="${mapX(res.x).toFixed(1)}" cy="${targetY.toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
              <text x="${mapX(res.x).toFixed(1)}" y="${(xAxisY + 15).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">x=${res.isExactInt ? Math.round(res.x) : res.x.toFixed(2)}</text>
            `
            : '';

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Exponential equation curve and horizontal target">
            <defs>
              <clipPath id="mm-explog-clip"><rect x="46" y="20" width="372" height="184" /></clipPath>
            </defs>
            <rect x="46" y="20" width="372" height="184" rx="6" fill="#fafbfe" stroke="#e3e6ed" />
            <g clip-path="url(#mm-explog-clip)">
              <rect x="46" y="${xAxisY.toFixed(1)}" width="372" height="${Math.max(0, 204 - xAxisY).toFixed(1)}" fill="#f3f4f8" />
              <line x1="46" y1="${xAxisY.toFixed(1)}" x2="418" y2="${xAxisY.toFixed(1)}" stroke="#b8bece" stroke-width="1.4" />
              <line x1="${yAxisX.toFixed(1)}" y1="20" x2="${yAxisX.toFixed(1)}" y2="204" stroke="#b8bece" stroke-width="1.4" />
              <line x1="46" y1="${targetY.toFixed(1)}" x2="418" y2="${targetY.toFixed(1)}" stroke="#e06d38" stroke-width="1.9" stroke-dasharray="5 4" />
              <polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
              ${hitMarkup}
            </g>
            <text x="56" y="36" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">y = (${res.base})ˣ</text>
            <text x="410" y="36" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">y = ${res.target}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    aEl?.addEventListener('change', update);
    document.querySelectorAll('[data-explog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-explog') || '2,8').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'complex-plane-lab') {
    const aEl = document.getElementById('mm-cplx-a');
    const bEl = document.getElementById('mm-cplx-b');
    const cEl = document.getElementById('mm-cplx-c');
    const dEl = document.getElementById('mm-cplx-d');
    const formulaEl = document.getElementById('mm-cplx-formula');
    const noteEl = document.getElementById('mm-cplx-note');
    const wrapEl = document.getElementById('mm-cplx-svg-wrap');

    const fmtZ = (re, im) => {
      if (im === 0) return `${re}`;
      if (re === 0) return im === 1 ? 'i' : im === -1 ? '-i' : `${im}i`;
      const sign = im > 0 ? '+' : '-';
      const absIm = Math.abs(im) === 1 ? '' : String(Math.abs(im));
      return `${re} ${sign} ${absIm}i`;
    };

    const update = () => {
      const res = computeComplexOps(
        aEl?.value ?? 2,
        bEl?.value ?? 1,
        cEl?.value ?? 1,
        dEl?.value ?? 2
      );
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$z_1 \\cdot z_2 = (${fmtZ(res.a, res.b)})(${fmtZ(res.c, res.d)}) = ${fmtZ(res.prod.re, res.prod.im)}, \\quad z_1 + z_2 = ${fmtZ(res.sum.re, res.sum.im)}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Модули: $|z_1| \\approx ${res.mod1.toFixed(2)}$, $|z_2| \\approx ${res.mod2.toFixed(2)}$ и $|z_1 z_2| \\approx ${res.modProd.toFixed(2)} = |z_1|\\cdot|z_2|$. Ъгли: $${res.arg1Deg.toFixed(0)}^\\circ + ${res.arg2Deg.toFixed(0)}^\\circ \\to ${res.argProdDeg.toFixed(0)}^\\circ$.`;
        const msgEn = `Moduli: $|z_1| \\approx ${res.mod1.toFixed(2)}$, $|z_2| \\approx ${res.mod2.toFixed(2)}$, and $|z_1 z_2| \\approx ${res.modProd.toFixed(2)} = |z_1|\\cdot|z_2|$. Angles: $${res.arg1Deg.toFixed(0)}^\\circ + ${res.arg2Deg.toFixed(0)}^\\circ \\to ${res.argProdDeg.toFixed(0)}^\\circ$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const ox = 230;
        const oy = 114;
        const maxC = Math.max(
          4,
          Math.abs(res.a),
          Math.abs(res.b),
          Math.abs(res.c),
          Math.abs(res.d),
          Math.abs(res.prod.re),
          Math.abs(res.prod.im)
        );
        const scale = Math.min(26, 84 / maxC);
        const map = (x, y) => ({ x: ox + x * scale, y: oy - y * scale });
        const p1 = map(res.a, res.b);
        const p2 = map(res.c, res.d);
        const pp = map(res.prod.re, res.prod.im);

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Complex plane multiplication">
            <line x1="48" y1="${oy}" x2="412" y2="${oy}" stroke="#cfd3df" stroke-width="1.4" />
            <line x1="${ox}" y1="18" x2="${ox}" y2="208" stroke="#cfd3df" stroke-width="1.4" />
            <circle cx="${ox}" cy="${oy}" r="${(res.mod1 * scale).toFixed(1)}" fill="none" stroke="#e3e6ed" stroke-width="1.2" stroke-dasharray="3 3" />
            <line x1="${ox}" y1="${oy}" x2="${p1.x.toFixed(1)}" y2="${p1.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.5" />
            <circle cx="${p1.x.toFixed(1)}" cy="${p1.y.toFixed(1)}" r="4.5" fill="#1c1e2a" />
            <line x1="${ox}" y1="${oy}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="#4f566b" stroke-width="2.3" />
            <circle cx="${p2.x.toFixed(1)}" cy="${p2.y.toFixed(1)}" r="4.5" fill="#4f566b" />
            <line x1="${ox}" y1="${oy}" x2="${pp.x.toFixed(1)}" y2="${pp.y.toFixed(1)}" stroke="#e06d38" stroke-width="2.8" />
            <circle cx="${pp.x.toFixed(1)}" cy="${pp.y.toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
            <circle cx="${ox}" cy="${oy}" r="3" fill="#1c1e2a" />
            <text x="412" y="${oy - 6}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">Re</text>
            <text x="${ox + 8}" y="28" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">Im</text>
            <text x="20" y="30" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">z₁ = ${fmtZ(res.a, res.b)}</text>
            <text x="20" y="48" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">z₂ = ${fmtZ(res.c, res.d)}</text>
            <text x="440" y="30" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">z₁·z₂ = ${fmtZ(res.prod.re, res.prod.im)}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl, dEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cplx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, d] = (btn.getAttribute('data-cplx') || '2,1,1,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (dEl) dEl.value = d;
        update();
      });
    });
    update();
  }

  if (type === 'eigen-lab') {
    const aEl = document.getElementById('mm-eig-a');
    const bEl = document.getElementById('mm-eig-b');
    const cEl = document.getElementById('mm-eig-c');
    const dEl = document.getElementById('mm-eig-d');
    const formulaEl = document.getElementById('mm-eig-formula');
    const noteEl = document.getElementById('mm-eig-note');
    const wrapEl = document.getElementById('mm-eig-svg-wrap');

    const fmtNum = (n) => (Math.abs(n - Math.round(n)) < 1e-6 ? String(Math.round(n)) : n.toFixed(2));

    const update = () => {
      const res = computeEigen2x2(
        aEl?.value ?? 3,
        bEl?.value ?? 1,
        cEl?.value ?? 0,
        dEl?.value ?? 2
      );
      if (formulaEl) {
        const trSign = res.trace === 0 ? '' : res.trace > 0 ? `- ${res.trace}\\lambda` : `+ ${Math.abs(res.trace)}\\lambda`;
        const detSign = res.det === 0 ? '' : res.det > 0 ? `+ ${res.det}` : `- ${Math.abs(res.det)}`;
        let rootPart;
        if (res.type === 'two-real') {
          rootPart = `\\lambda_1 = ${fmtNum(res.lambdas[0])},\\ \\lambda_2 = ${fmtNum(res.lambdas[1])}`;
        } else if (res.type === 'one-real') {
          rootPart = `\\lambda_{1,2} = ${fmtNum(res.lambdas[0])}`;
        } else {
          rootPart = `\\lambda_{1,2} = ${fmtNum(res.realPart)} \\pm ${fmtNum(res.imagPart)}i`;
        }
        formulaEl.innerHTML = renderMath(
          `$$\\lambda^2 ${trSign} ${detSign} = 0 \\implies ${rootPart}$$`
        );
      }
      if (noteEl) {
        let msgBg;
        let msgEn;
        if (res.type === 'two-real') {
          msgBg = `Две реални собствени стойности ($\\operatorname{tr} = ${res.trace}$, $\\det = ${res.det}$): матрицата разтяга векторите по две инвариантни прави с коефициенти $${fmtNum(res.lambdas[0])}$ и $${fmtNum(res.lambdas[1])}$.`;
          msgEn = `Two real eigenvalues ($\\operatorname{tr} = ${res.trace}$, $\\det = ${res.det}$): the matrix scales vectors along two invariant eigenlines by factors $${fmtNum(res.lambdas[0])}$ and $${fmtNum(res.lambdas[1])}$.`;
        } else if (res.type === 'one-real') {
          msgBg = `Двоен реален корен $\\lambda = ${fmtNum(res.lambdas[0])}$ ($D = 0$): инвариантната права има единствен коефициент на мащабиране.`;
          msgEn = `Repeated real eigenvalue $\\lambda = ${fmtNum(res.lambdas[0])}$ ($D = 0$): vectors along the invariant direction share one scaling factor.`;
        } else {
          msgBg = `Дискриминантата е $D = ${res.disc} < 0$: матрицата завърта всяко направление в равнината и няма реални собствени вектори (само комплексни $\\lambda = ${fmtNum(res.realPart)} \\pm ${fmtNum(res.imagPart)}i$).`;
          msgEn = `The discriminant is $D = ${res.disc} < 0$: this matrix rotates every line through the origin and has no real eigenvectors (only complex $\\lambda = ${fmtNum(res.realPart)} \\pm ${fmtNum(res.imagPart)}i$).`;
        }
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const ox = 230;
        const oy = 114;
        const maxScale = Math.max(2, ...res.lambdas.map((l) => Math.abs(l)));
        const step = Math.min(46, 82 / maxScale);
        const map = (x, y) => ({ x: ox + x * step, y: oy - y * step });

        let overlaySvg = '';
        if (res.type === 'complex') {
          // Show unit circle + sample rotated vector
          const s1 = map(1, 0);
          const t1 = map(res.a / maxScale, res.c / maxScale);
          overlaySvg = `
            <circle cx="${ox}" cy="${oy}" r="${step.toFixed(1)}" fill="none" stroke="#8d93a5" stroke-width="1.5" stroke-dasharray="4 3" />
            <line x1="${ox}" y1="${oy}" x2="${s1.x.toFixed(1)}" y2="${s1.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.5" />
            <line x1="${ox}" y1="${oy}" x2="${t1.x.toFixed(1)}" y2="${t1.y.toFixed(1)}" stroke="#e06d38" stroke-width="2.5" />
            <circle cx="${s1.x.toFixed(1)}" cy="${s1.y.toFixed(1)}" r="4" fill="#1c1e2a" />
            <circle cx="${t1.x.toFixed(1)}" cy="${t1.y.toFixed(1)}" r="4.5" fill="#e06d38" />
          `;
        } else {
          overlaySvg = res.vectors
            .map((v, idx) => {
              const lam = res.lambdas[idx];
              const colLine = idx === 0 ? '#f0c8b4' : '#cfd3df';
              const colAv = idx === 0 ? '#e06d38' : '#4f566b';
              const lA = map(-v.x * 4, -v.y * 4);
              const lB = map(v.x * 4, v.y * 4);
              const pV = map(v.x, v.y);
              const pAv = map(v.x * lam, v.y * lam);
              return `
                <line x1="${lA.x.toFixed(1)}" y1="${lA.y.toFixed(1)}" x2="${lB.x.toFixed(1)}" y2="${lB.y.toFixed(1)}" stroke="${colLine}" stroke-width="1.8" stroke-dasharray="5 4" />
                <line x1="${ox}" y1="${oy}" x2="${pAv.x.toFixed(1)}" y2="${pAv.y.toFixed(1)}" stroke="${colAv}" stroke-width="2.8" />
                <circle cx="${pAv.x.toFixed(1)}" cy="${pAv.y.toFixed(1)}" r="5" fill="${colAv}" stroke="#ffffff" stroke-width="1.4" />
                <line x1="${ox}" y1="${oy}" x2="${pV.x.toFixed(1)}" y2="${pV.y.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.6" />
                <circle cx="${pV.x.toFixed(1)}" cy="${pV.y.toFixed(1)}" r="3.6" fill="#1c1e2a" />
              `;
            })
            .join('');
        }

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="2x2 matrix eigenlines and eigenvectors">
            <defs>
              <clipPath id="mm-eig-clip"><rect x="46" y="16" width="368" height="194" /></clipPath>
            </defs>
            <g clip-path="url(#mm-eig-clip)">
              <line x1="48" y1="${oy}" x2="412" y2="${oy}" stroke="#cfd3df" stroke-width="1.3" />
              <line x1="${ox}" y1="16" x2="${ox}" y2="210" stroke="#cfd3df" stroke-width="1.3" />
              ${overlaySvg}
              <circle cx="${ox}" cy="${oy}" r="3.2" fill="#1c1e2a" />
            </g>
            <text x="20" y="30" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">tr(A) = ${res.trace}</text>
            <text x="20" y="48" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">det(A) = ${res.det}</text>
            <text x="440" y="30" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${res.type === 'complex' ? 'D < 0 (rotation)' : `λ₁ = ${fmtNum(res.lambdas[0])}`}</text>
            ${res.type === 'two-real' ? `<text x="440" y="48" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">λ₂ = ${fmtNum(res.lambdas[1])}</text>` : ''}
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl, dEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-eig]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, d] = (btn.getAttribute('data-eig') || '3,1,0,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (dEl) dEl.value = d;
        update();
      });
    });
    update();
  }

  if (type === 'pigeonhole-lab') {
    const nEl = document.getElementById('mm-pig-n');
    const kEl = document.getElementById('mm-pig-k');
    const formulaEl = document.getElementById('mm-pig-formula');
    const noteEl = document.getElementById('mm-pig-note');
    const wrapEl = document.getElementById('mm-pig-svg-wrap');

    const update = () => {
      const res = computePigeonhole(nEl?.value ?? 10, kEl?.value ?? 4);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$N = ${res.n},\\quad k = ${res.k} \\implies \\left\\lceil \\frac{${res.n}}{${res.k}} \\right\\rceil = ${res.minMax}$$`
        );
      }
      if (noteEl) {
        const msgBg = res.guaranteedCollision
          ? `Дори при най-равномерното възможно разпределение поне една кутия съдържа най-малко $${res.minMax}$ обекта (минимум $${res.worstCaseForSame}$ обекта гарантират $${res.minMax}$ в една кутия).`
          : `Тъй като $N = ${res.n} \\le k = ${res.k}$, обектите могат да се поберат по най-много $1$ в кутия без повторение.`;
        const msgEn = res.guaranteedCollision
          ? `Even in the most balanced placement possible, at least one box must hold at least $${res.minMax}$ objects (minimum $${res.worstCaseForSame}$ objects guarantee $${res.minMax}$ in one box).`
          : `Because $N = ${res.n} \\le k = ${res.k}$, all objects can fit with at most $1$ per box without any collision.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const padX = 24;
        const gap = 10;
        const boxW = (460 - 2 * padX - (res.k - 1) * gap) / res.k;
        const boxesMarkup = res.counts
          .map((cnt, idx) => {
            const x = padX + idx * (boxW + gap);
            const isMax = cnt === res.minMax && res.minMax >= 2;
            const fill = isMax ? '#fef3ec' : '#ffffff';
            const stroke = isMax ? '#e06d38' : '#cfd3df';
            const dotCol = isMax ? '#e06d38' : '#1c1e2a';
            const cols = Math.min(3, Math.max(1, Math.floor((boxW - 10) / 14)));
            const r = cols >= 3 ? 5 : 6;
            const stepX = (boxW - 12) / cols;
            const dots = [];
            for (let d = 0; d < cnt; d++) {
              const col = d % cols;
              const row = Math.floor(d / cols);
              const cx = x + 6 + stepX * (col + 0.5);
              const cy = 166 - row * (r * 2 + 5);
              if (cy > 56) {
                dots.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${dotCol}" />`);
              }
            }
            return `
              <rect x="${x.toFixed(1)}" y="44" width="${boxW.toFixed(1)}" height="140" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${isMax ? 2 : 1.4}" />
              ${dots.join('')}
              <text x="${(x + boxW / 2).toFixed(1)}" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${isMax ? '#c45624' : '#4f566b'}">${cnt}</text>
              <text x="${(x + boxW / 2).toFixed(1)}" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#626778">#${idx + 1}</text>
            `;
          })
          .join('');

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Pigeonhole boxes distribution">
            ${boxesMarkup}
          </svg>
        `;
      }
    };

    [nEl, kEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-pig]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, k] = (btn.getAttribute('data-pig') || '10,4').split(',');
        if (nEl) nEl.value = n;
        if (kEl) kEl.value = k;
        update();
      });
    });
    update();
  }

  if (type === 'binomial-theorem-lab') {
    const nEl = document.getElementById('mm-bin-n');
    const aEl = document.getElementById('mm-bin-a');
    const bEl = document.getElementById('mm-bin-b');
    const formulaEl = document.getElementById('mm-bin-formula');
    const noteEl = document.getElementById('mm-bin-note');
    const wrapEl = document.getElementById('mm-bin-svg-wrap');

    const update = () => {
      const res = computeBinomialExpansion(nEl?.value ?? 4, aEl?.value ?? 1, bEl?.value ?? 2);
      if (formulaEl) {
        const bStr = res.b >= 0 ? `+ ${res.b}` : `- ${Math.abs(res.b)}`;
        const sumParts = res.terms
          .map((t, i) => (i === 0 ? `${t.value}` : t.value >= 0 ? `+ ${t.value}` : `- ${Math.abs(t.value)}`))
          .join(' ');
        formulaEl.innerHTML = renderMath(
          `$$(${res.a} ${bStr})^{${res.n}} = ${sumParts} = ${res.total}$$`
        );
      }
      if (noteEl) {
        const coeffs = res.terms.map((t) => t.coeff).join(', ');
        const msgBg = `Ред $${res.n}$ на Паскал: $[${coeffs}]$ със сбор на коефициентите $2^{${res.n}} = ${res.coeffSum}$. Развитието има $${res.n + 1}$ члена.`;
        const msgEn = `Pascal row $${res.n}$: $[${coeffs}]$ with coefficient sum $2^{${res.n}} = ${res.coeffSum}$. The expansion has $${res.n + 1}$ terms.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const count = res.terms.length;
        const maxAbs = Math.max(1, ...res.terms.map((t) => Math.abs(t.value)));
        const hasNeg = res.terms.some((t) => t.value < 0);
        const zeroY = hasNeg ? 124 : 176;
        const maxH = hasNeg ? 78 : 126;
        const padX = 32;
        const gap = 8;
        const barW = (460 - 2 * padX - (count - 1) * gap) / count;
        const bars = res.terms
          .map((t, i) => {
            const x = padX + i * (barW + gap);
            const h = Math.max(3, (Math.abs(t.value) / maxAbs) * maxH);
            const y = t.value >= 0 ? zeroY - h : zeroY;
            const fill = t.value >= 0 ? '#e06d38' : '#4f566b';
            const valY = t.value >= 0 ? y - 6 : y + h + 13;
            return `
              <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}" />
              <text x="${(x + barW / 2).toFixed(1)}" y="${valY.toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${fill}">${t.value}</text>
              <text x="${(x + barW / 2).toFixed(1)}" y="212" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#626778">C(${res.n},${t.k})=${t.coeff}</text>
            `;
          })
          .join('');

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Binomial expansion term contributions">
            <line x1="24" y1="${zeroY}" x2="436" y2="${zeroY}" stroke="#b8bece" stroke-width="1.4" />
            ${bars}
          </svg>
        `;
      }
    };

    [nEl, aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-bin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, a, b] = (btn.getAttribute('data-bin') || '4,1,2').split(',');
        if (nEl) nEl.value = n;
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'bayes-lab') {
    const prevEl = document.getElementById('mm-bay-prev');
    const sensEl = document.getElementById('mm-bay-sens');
    const fprEl = document.getElementById('mm-bay-fpr');
    const formulaEl = document.getElementById('mm-bay-formula');
    const noteEl = document.getElementById('mm-bay-note');
    const wrapEl = document.getElementById('mm-bay-svg-wrap');

    const update = () => {
      const res = computeBayesTest(prevEl?.value ?? 2, sensEl?.value ?? 95, fprEl?.value ?? 5);
      const tp = res.truePos1000.toFixed(1);
      const fp = res.falsePos1000.toFixed(1);
      const totPos = (res.truePos1000 + res.falsePos1000).toFixed(1);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$P(D \\mid +) = \\frac{${tp}}{${tp} + ${fp}} = \\frac{${tp}}{${totPos}} \\approx ${res.posteriorPct.toFixed(1)}\\%$$`
        );
      }
      if (noteEl) {
        const msgBg = `На $1000$ души има общо $\\approx ${totPos}$ положителни теста: $${tp}$ истински положителни и $${fp}$ фалшиво положителни (здрави с положителен тест).`;
        const msgEn = `Out of $1000$ people, roughly $${totPos}$ test positive: $${tp}$ true positives and $${fp}$ false alarms among healthy people.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const barW = 384;
        const tpFrac = res.posterior;
        const tpW = Math.max(4, Math.min(barW - 4, barW * tpFrac));
        const fpW = barW - tpW;
        const lblBar = isBg ? 'Всички положителни тестове (100% от +)' : 'All positive tests (100% of +)';
        const lblTP = isBg ? `Истински + (${tp})` : `True + (${tp})`;
        const lblFP = isBg ? `Фалшиви + (${fp})` : `False + (${fp})`;
        const lblFN = isBg ? `Пропуснати (${res.falseNeg1000.toFixed(1)})` : `Missed (${res.falseNeg1000.toFixed(1)})`;
        const lblTN = isBg ? `Здрави − (${res.trueNeg1000.toFixed(1)})` : `Healthy − (${res.trueNeg1000.toFixed(1)})`;

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Bayesian positive test breakdown">
            <text x="38" y="34" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#171821">${lblBar}</text>
            <rect x="38" y="46" width="${tpW.toFixed(1)}" height="42" rx="6" fill="#e06d38" />
            <rect x="${(38 + tpW).toFixed(1)}" y="46" width="${fpW.toFixed(1)}" height="42" rx="6" fill="#4f566b" />
            <text x="38" y="106" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">■ ${lblTP} → ${res.posteriorPct.toFixed(1)}%</text>
            <text x="422" y="106" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">■ ${lblFP} → ${(100 - res.posteriorPct).toFixed(1)}%</text>

            <!-- 4-cell natural frequency summary per 1000 -->
            <rect x="38" y="128" width="186" height="36" rx="7" fill="#fef3ec" stroke="#e06d38" />
            <text x="131" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${lblTP}</text>
            <rect x="236" y="128" width="186" height="36" rx="7" fill="#f7f8fa" stroke="#cfd3df" />
            <text x="329" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">${lblFP}</text>
            <rect x="38" y="172" width="186" height="36" rx="7" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="131" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#626778">${lblFN}</text>
            <rect x="236" y="172" width="186" height="36" rx="7" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="329" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#626778">${lblTN}</text>
          </svg>
        `;
      }
    };

    [prevEl, sensEl, fprEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-bay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pr, se, fp] = (btn.getAttribute('data-bay') || '2,95,5').split(',');
        if (prevEl) prevEl.value = pr;
        if (sensEl) sensEl.value = se;
        if (fprEl) fprEl.value = fp;
        update();
      });
    });
    update();
  }

  if (type === 'binomial-dist-lab') {
    const nEl = document.getElementById('mm-bdist-n');
    const pEl = document.getElementById('mm-bdist-p');
    const formulaEl = document.getElementById('mm-bdist-formula');
    const noteEl = document.getElementById('mm-bdist-note');
    const wrapEl = document.getElementById('mm-bdist-svg-wrap');

    const update = () => {
      const res = computeBinomialDist(nEl?.value ?? 10, pEl?.value ?? 50);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$X \\sim B(${res.n},\\ ${res.p.toFixed(2)}) \\implies E[X] = ${res.mean.toFixed(2)},\\quad \\operatorname{Var}(X) = ${res.variance.toFixed(2)},\\quad \\sigma \\approx ${res.std.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        const peakPct = (res.probs[res.modeK].prob * 100).toFixed(1);
        const msgBg = `Най-вероятният брой успехи е $k = ${res.modeK}$ с вероятност $P(X = ${res.modeK}) \\approx ${peakPct}\\%$. Очакваният резултат е $E[X] = ${res.mean.toFixed(2)}$.`;
        const msgEn = `The most likely count is $k = ${res.modeK}$ with probability $P(X = ${res.modeK}) \\approx ${peakPct}\\%$. Expected value is $E[X] = ${res.mean.toFixed(2)}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const count = res.probs.length;
        const padX = 32;
        const gap = 4;
        const barW = (460 - 2 * padX - (count - 1) * gap) / count;
        const baseLineY = 184;
        const maxH = 126;
        const centerOf = (k) => padX + k * (barW + gap) + barW / 2;
        const meanX = padX + res.mean * (barW + gap) + barW / 2;

        const bars = res.probs
          .map((item) => {
            const x = padX + item.k * (barW + gap);
            const h = Math.max(2, (item.prob / Math.max(0.01, res.maxProb)) * maxH);
            const y = baseLineY - h;
            const isMode = item.k === res.modeK;
            return `
              <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${isMode ? '#e06d38' : '#4f566b'}" />
              <text x="${centerOf(item.k).toFixed(1)}" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="${isMode ? 700 : 600}" fill="${isMode ? '#c45624' : '#626778'}">${item.k}</text>
            `;
          })
          .join('');

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 222" role="img" aria-label="Binomial probability histogram">
            <line x1="24" y1="${baseLineY}" x2="436" y2="${baseLineY}" stroke="#b8bece" stroke-width="1.4" />
            ${bars}
            <line x1="${meanX.toFixed(1)}" y1="36" x2="${meanX.toFixed(1)}" y2="${baseLineY}" stroke="#1c1e2a" stroke-width="1.7" stroke-dasharray="4 3" />
            <text x="${Math.max(82, Math.min(378, meanX)).toFixed(1)}" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">E[X] = ${res.mean.toFixed(1)}</text>
            <text x="436" y="26" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">max ${(res.maxProb * 100).toFixed(1)}%</text>
          </svg>
        `;
      }
    };

    [nEl, pEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-bdist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, p] = (btn.getAttribute('data-bdist') || '10,50').split(',');
        if (nEl) nEl.value = n;
        if (pEl) pEl.value = p;
        update();
      });
    });
    update();
  }

  if (type === 'asymptote-lab') {
    const aEl = document.getElementById('mm-asy-a');
    const bEl = document.getElementById('mm-asy-b');
    const cEl = document.getElementById('mm-asy-c');
    const formulaEl = document.getElementById('mm-asy-formula');
    const noteEl = document.getElementById('mm-asy-note');
    const wrapEl = document.getElementById('mm-asy-svg-wrap');

    const update = () => {
      const res = computeHyperbolaAsymptotes(aEl?.value ?? 2, bEl?.value ?? 1, cEl?.value ?? 1);
      const numLatex =
        res.a === 0
          ? `${res.b}`
          : `${res.a === 1 ? '' : res.a === -1 ? '-' : res.a}x${res.b > 0 ? ` + ${res.b}` : res.b < 0 ? ` - ${Math.abs(res.b)}` : ''}`;
      const denLatex = res.c === 0 ? 'x' : res.c > 0 ? `x - ${res.c}` : `x + ${Math.abs(res.c)}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$f(x) = \\frac{${numLatex}}{${denLatex}} \\implies \\lim_{x \\to \\pm\\infty} f(x) = ${res.horiz}$$`
        );
      }
      if (noteEl) {
        const msgBg = res.isDegenerate
          ? `Внимание: тук $ac + b = 0$, затова дробта се съкращава до постоянната функция $f(x) = ${res.a}$ с „дупка“ при $x = ${res.c}$ (няма вертикална асимптота).`
          : `Вертикална асимптота: $x = ${res.vert}$ (нулира знаменателя). Хоризонтална асимптота: $y = ${res.horiz}$ (граница в безкрайност). Остатък: $ac + b = ${res.residue}$.`;
        const msgEn = res.isDegenerate
          ? `Notice: $ac + b = 0$, so the fraction cancels to the constant function $f(x) = ${res.a}$ with a removable hole at $x = ${res.c}$ (no vertical asymptote).`
          : `Vertical asymptote: $x = ${res.vert}$ (zeros the denominator). Horizontal asymptote: $y = ${res.horiz}$ (limit at infinity). Residue: $ac + b = ${res.residue}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 130;
        const sx = 32;
        const sy = 18;
        const toX = (x) => cx + x * sx;
        const toY = (y) => cy - y * sy;

        const buildBranch = (xStart, xEnd) => {
          const pts = [];
          const steps = 90;
          for (let i = 0; i <= steps; i++) {
            const x = xStart + ((xEnd - xStart) * i) / steps;
            const y = res.evalAt(x);
            if (Number.isFinite(y) && Math.abs(y) <= 6.3) {
              pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
            }
          }
          return pts.join(' ');
        };

        const leftPts = res.isDegenerate ? '' : buildBranch(-6, res.c - 0.14);
        const rightPts = res.isDegenerate ? '' : buildBranch(res.c + 0.14, 6);
        const vx = toX(res.vert);
        const hy = toY(res.horiz);
        // When residue > 0, right branch is above y=a (top-right), so top-left of x=c and below y=a on the right are empty.
        // When residue < 0, left branch is above y=a (top-left), so top-right of x=c and above y=a on the right are empty.
        const vOnLeft = res.residue > 0;
        const vLabelX = vOnLeft ? vx - 8 : vx + 8;
        const vAnchor = vOnLeft ? 'end' : 'start';
        const hLabelY = res.residue > 0 ? Math.min(246, hy + 15) : Math.max(20, hy - 7);

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 260" role="img" aria-label="Hyperbola with vertical and horizontal asymptotes">
            <line x1="20" y1="${cy}" x2="440" y2="${cy}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${cx}" y1="16" x2="${cx}" y2="244" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="20" y1="${hy.toFixed(1)}" x2="440" y2="${hy.toFixed(1)}" stroke="#4f566b" stroke-width="1.6" stroke-dasharray="5 4" />
            <text x="438" y="${hLabelY.toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#4f566b">y = ${res.horiz}</text>
            ${
              res.isDegenerate
                ? `<line x1="20" y1="${hy.toFixed(1)}" x2="440" y2="${hy.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.4" />
                   <circle cx="${vx.toFixed(1)}" cy="${hy.toFixed(1)}" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.2" />`
                : `<line x1="${vx.toFixed(1)}" y1="16" x2="${vx.toFixed(1)}" y2="244" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 4" />
                   <text x="${vLabelX.toFixed(1)}" y="28" text-anchor="${vAnchor}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">x = ${res.vert}</text>
                   ${leftPts ? `<polyline points="${leftPts}" fill="none" stroke="#1c1e2a" stroke-width="2.4" />` : ''}
                   ${rightPts ? `<polyline points="${rightPts}" fill="none" stroke="#1c1e2a" stroke-width="2.4" />` : ''}`
            }
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-asy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-asy') || '2,1,1').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'chain-rule-lab') {
    const aEl = document.getElementById('mm-chn-a');
    const bEl = document.getElementById('mm-chn-b');
    const nEl = document.getElementById('mm-chn-n');
    const x0El = document.getElementById('mm-chn-x0');
    const formulaEl = document.getElementById('mm-chn-formula');
    const noteEl = document.getElementById('mm-chn-note');
    const wrapEl = document.getElementById('mm-chn-svg-wrap');

    const update = () => {
      const res = computeChainRule(aEl?.value ?? 2, bEl?.value ?? 1, nEl?.value ?? 3, x0El?.value ?? 1);
      const innerStr = `${res.a === 1 ? '' : res.a === -1 ? '-' : res.a}x${res.b > 0 ? ` + ${res.b}` : res.b < 0 ? ` - ${Math.abs(res.b)}` : ''}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$y = (${innerStr})^{${res.n}} \\implies y'(${res.x0}) = ${res.dyDu} \\cdot (${res.duDx}) = ${res.dyDx}$$`
        );
      }
      if (noteEl) {
        const msgBg = `В точката $x_0 = ${res.x0}$ вътрешната стойност е $u = ${res.u}$ (скорост $\\frac{du}{dx} = ${res.duDx}$), а външната степен $u^{${res.n}}$ има стойност $y = ${res.y}$ и скорост $\\frac{dy}{du} = ${res.dyDu}$.`;
        const msgEn = `At $x_0 = ${res.x0}$, the inner value is $u = ${res.u}$ (rate $\\frac{du}{dx} = ${res.duDx}$), and the outer power $u^{${res.n}}$ outputs $y = ${res.y}$ with rate $\\frac{dy}{du} = ${res.dyDu}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const lblIn = isBg ? 'Вход x₀' : 'Input x₀';
        const lblMid = isBg ? 'Вътрешна u' : 'Inner u';
        const lblOut = isBg ? 'Изход y = uⁿ' : 'Output y = uⁿ';
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 186" role="img" aria-label="Chain rule two-stage rate multiplier diagram">
            <!-- Stage 1 -->
            <rect x="16" y="34" width="102" height="72" rx="10" fill="#ffffff" stroke="#cfd3df" stroke-width="1.6" />
            <text x="67" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">${lblIn}</text>
            <text x="67" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#171821">${res.x0}</text>

            <!-- Arrow 1 -->
            <line x1="122" y1="70" x2="174" y2="70" stroke="#e06d38" stroke-width="2.2" />
            <polygon points="174,70 166,65 166,75" fill="#e06d38" />
            <text x="148" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">du/dx</text>
            <text x="148" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">× ${res.duDx}</text>

            <!-- Stage 2 -->
            <rect x="178" y="34" width="104" height="72" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
            <text x="230" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">${lblMid}</text>
            <text x="230" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#171821">${res.u}</text>

            <!-- Arrow 2 -->
            <line x1="286" y1="70" x2="338" y2="70" stroke="#e06d38" stroke-width="2.2" />
            <polygon points="338,70 330,65 330,75" fill="#e06d38" />
            <text x="312" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">dy/du</text>
            <text x="312" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">× ${res.dyDu}</text>

            <!-- Stage 3 -->
            <rect x="342" y="34" width="102" height="72" rx="10" fill="#ffffff" stroke="#cfd3df" stroke-width="1.6" />
            <text x="393" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">${lblOut}</text>
            <text x="393" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#171821">${res.y}</text>

            <!-- Bottom combined multiplier -->
            <rect x="36" y="128" width="388" height="42" rx="9" fill="#1c1e2a" />
            <text x="230" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">dy/dx = (${res.dyDu}) · (${res.duDx}) = ${res.dyDx}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, nEl, x0El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-chn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, n, x0] = (btn.getAttribute('data-chn') || '2,1,3,1').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (nEl) nEl.value = n;
        if (x0El) x0El.value = x0;
        update();
      });
    });
    update();
  }

  if (type === 'extrema-lab') {
    const aEl = document.getElementById('mm-ext-a');
    const bEl = document.getElementById('mm-ext-b');
    const formulaEl = document.getElementById('mm-ext-formula');
    const noteEl = document.getElementById('mm-ext-note');
    const wrapEl = document.getElementById('mm-ext-svg-wrap');

    const update = () => {
      const res = computeCubicAnalysis(aEl?.value ?? 1, bEl?.value ?? 0);
      const threeA = Number((3 * res.a).toFixed(1));
      const linTerm = res.a === 0 ? '' : ` - ${threeA}x`;
      const constTerm = res.b > 0 ? ` + ${res.b}` : res.b < 0 ? ` - ${Math.abs(res.b)}` : '';
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$f(x) = x^3${linTerm}${constTerm}, \\quad f'(x) = 3x^2${res.a === 0 ? '' : ` - ${threeA}`}, \\quad f''(x) = 6x$$`
        );
      }
      if (noteEl) {
        const msgBg = res.hasExtrema
          ? `Локален максимум при $x = -${res.critX.toFixed(2)}$ ($y = ${res.localMax.y.toFixed(2)}$), локален минимум при $x = ${res.critX.toFixed(2)}$ ($y = ${res.localMin.y.toFixed(2)}$) и инфлексна точка $(0, ${res.b})$.`
          : `При $a = 0$ имаме $f'(x) = 3x^2 \\ge 0$ навсякъде: функцията няма екстремуми, а в $(0, ${res.b})$ има инфлексна точка с хоризонтална допирателна.`;
        const msgEn = res.hasExtrema
          ? `Local maximum at $x = -${res.critX.toFixed(2)}$ ($y = ${res.localMax.y.toFixed(2)}$), local minimum at $x = ${res.critX.toFixed(2)}$ ($y = ${res.localMin.y.toFixed(2)}$), and inflection point at $(0, ${res.b})$.`
          : `At $a = 0$, $f'(x) = 3x^2 \\ge 0$ everywhere: no local extrema exist, only a horizontal inflection point at $(0, ${res.b})$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 126;
        const sx = 58;
        const sy = 12;
        const toX = (x) => cx + x * sx;
        const toY = (y) => cy - y * sy;

        const pts = [];
        for (let i = 0; i <= 160; i++) {
          const x = -3.3 + (6.6 * i) / 160;
          const y = res.evalAt(x);
          if (Math.abs(y) <= 9.2) {
            pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
          }
        }
        const infY = toY(res.inflection.y);
        let extremaSvg = '';
        if (res.hasExtrema) {
          const maxX = toX(res.localMax.x);
          const maxY = Math.max(26, Math.min(224, toY(res.localMax.y)));
          const minX = toX(res.localMin.x);
          const minY = Math.max(26, Math.min(224, toY(res.localMin.y)));
          extremaSvg = `
            <line x1="${(maxX - 24).toFixed(1)}" y1="${maxY.toFixed(1)}" x2="${(maxX + 24).toFixed(1)}" y2="${maxY.toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
            <circle cx="${maxX.toFixed(1)}" cy="${maxY.toFixed(1)}" r="5" fill="#e06d38" />
            <text x="${maxX.toFixed(1)}" y="${Math.max(16, maxY - 10).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">max (${res.localMax.x.toFixed(1)}, ${res.localMax.y.toFixed(1)})</text>
            <line x1="${(minX - 24).toFixed(1)}" y1="${minY.toFixed(1)}" x2="${(minX + 24).toFixed(1)}" y2="${minY.toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
            <circle cx="${minX.toFixed(1)}" cy="${minY.toFixed(1)}" r="5" fill="#e06d38" />
            <text x="${minX.toFixed(1)}" y="${Math.min(242, minY + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">min (${res.localMin.x.toFixed(1)}, ${res.localMin.y.toFixed(1)})</text>
          `;
        }

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 252" role="img" aria-label="Cubic graph with extrema and inflection point">
            <rect x="20" y="14" width="210" height="224" fill="#f7f8fa" />
            <text x="32" y="30" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">f″ &lt; 0 (∩)</text>
            <text x="428" y="230" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">f″ &gt; 0 (∪)</text>
            <line x1="20" y1="${cy}" x2="440" y2="${cy}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${cx}" y1="14" x2="${cx}" y2="238" stroke="#cfd3df" stroke-width="1.3" />
            <polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.5" />
            ${extremaSvg}
            <circle cx="${cx}" cy="${infY.toFixed(1)}" r="4.8" fill="#1c1e2a" />
            <text x="${cx + 9}" y="${(infY - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">I(0, ${res.b})</text>
          </svg>
        `);
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-ext]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-ext') || '1,0').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'antiderivative-lab') {
    const aEl = document.getElementById('mm-anti-a');
    const bEl = document.getElementById('mm-anti-b');
    const cEl = document.getElementById('mm-anti-c');
    const formulaEl = document.getElementById('mm-anti-formula');
    const noteEl = document.getElementById('mm-anti-note');
    const wrapEl = document.getElementById('mm-anti-svg-wrap');

    const fmtCoeff = (num, den, sym, isFirst) => {
      if (num === 0) return '';
      const sign = num < 0 ? (isFirst ? '-' : ' - ') : isFirst ? '' : ' + ';
      const absN = Math.abs(num);
      const g = gcd(absN, den);
      const rn = absN / g;
      const rd = den / g;
      if (rd === 1) return `${sign}${rn === 1 ? '' : rn}${sym}`;
      return `${sign}\\frac{${rn}}{${rd}}${sym}`;
    };

    const update = () => {
      const res = computeAntiderivativeFamily(aEl?.value ?? 3, bEl?.value ?? 0, cEl?.value ?? 0);
      const fPart1 = res.a === 0 ? '' : `${res.a === 1 ? '' : res.a === -1 ? '-' : res.a}x^2`;
      const fPart2 =
        res.b === 0
          ? ''
          : `${res.b > 0 && fPart1 ? ' + ' : res.b < 0 ? (fPart1 ? ' - ' : '-') : ''}${Math.abs(res.b) === 1 ? '' : Math.abs(res.b)}x`;
      const fLatex = fPart1 || fPart2 ? `${fPart1}${fPart2}` : '0';
      const F1 = fmtCoeff(res.a, 3, 'x^3', true);
      const F2 = fmtCoeff(res.b, 2, 'x^2', !F1);
      const cLatex =
        res.c === 0
          ? F1 || F2
            ? ''
            : '0'
          : res.c > 0
            ? F1 || F2
              ? ` + ${res.c}`
              : `${res.c}`
            : F1 || F2
              ? ` - ${Math.abs(res.c)}`
              : `${res.c}`;
      const FLatex = `${F1}${F2}${cLatex}`;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(`$$\\int (${fLatex})\\,dx = ${FLatex} \\qquad (C = ${res.c})$$`);
      }
      if (noteEl) {
        const msgBg = `Независимо от избраната константа $C = ${res.c}$, всяка крива от семейството има един и същ наклон $F'(1) = f(1) = ${res.slopeAt1}$ в $x = 1$ (текуща височина $F(1) = ${res.valueAt1.toFixed(2)}$).`;
        const msgEn = `Regardless of the constant $C = ${res.c}$, every curve in the family has the exact same slope $F'(1) = f(1) = ${res.slopeAt1}$ at $x = 1$ (current height $F(1) = ${res.valueAt1.toFixed(2)}$).`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const cx = 230;
        const cy = 126;
        const sx = 64;
        const sy = 12;
        const toX = (x) => cx + x * sx;
        const toY = (y) => cy - y * sy;

        const buildCurve = (cVal) => {
          const pts = [];
          for (let i = 0; i <= 120; i++) {
            const x = -2.8 + (5.6 * i) / 120;
            const y = res.evalF(x, cVal);
            if (Math.abs(y) <= 9.2) {
              pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
            }
          }
          return pts.join(' ');
        };

        const offsets = [-4, -2, 2, 4];
        const ghostCurves = offsets
          .map((d) => {
            const pts = buildCurve(res.c + d);
            return pts ? `<polyline points="${pts}" fill="none" stroke="#cfd3df" stroke-width="1.6" />` : '';
          })
          .join('');
        const activePts = buildCurve(res.c);
        const x1Px = toX(1);
        const y1Px = Math.max(20, Math.min(232, toY(res.valueAt1)));

        // Parallel tangent ticks at x=1 for C-2, C, C+2
        const dx = 0.42;
        const dy = res.slopeAt1 * dx;
        const tangentMarkup = [-2, 0, 2]
          .map((d) => {
            const y0 = res.evalF(1, res.c + d);
            if (Math.abs(y0) > 8.2) return '';
            const tx1 = toX(1 - dx);
            const ty1 = toY(y0 - dy);
            const tx2 = toX(1 + dx);
            const ty2 = toY(y0 + dy);
            const isMain = d === 0;
            return `<line x1="${tx1.toFixed(1)}" y1="${ty1.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="${isMain ? '#1c1e2a' : '#8d93a5'}" stroke-width="${isMain ? 2 : 1.4}" stroke-dasharray="3 2" />`;
          })
          .join('');

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 252" role="img" aria-label="Family of antiderivative curves shifted by C">
            <line x1="20" y1="${cy}" x2="440" y2="${cy}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${cx}" y1="14" x2="${cx}" y2="238" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${x1Px.toFixed(1)}" y1="18" x2="${x1Px.toFixed(1)}" y2="234" stroke="#b8bece" stroke-width="1.2" stroke-dasharray="4 3" />
            ${ghostCurves}
            ${activePts ? `<polyline points="${activePts}" fill="none" stroke="#e06d38" stroke-width="2.8" />` : ''}
            ${tangentMarkup}
            <circle cx="${x1Px.toFixed(1)}" cy="${y1Px.toFixed(1)}" r="4.8" fill="#e06d38" />
            <text x="${x1Px.toFixed(1)}" y="247" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#626778">x = 1</text>
            <rect x="22" y="14" width="154" height="24" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="99" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">F′(1) = f(1) = ${res.slopeAt1}</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-anti]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-anti') || '3,0,0').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'series-lab') {
    const pEl = document.getElementById('mm-ser-p');
    const nEl = document.getElementById('mm-ser-n');
    const formulaEl = document.getElementById('mm-ser-formula');
    const noteEl = document.getElementById('mm-ser-note');
    const wrapEl = document.getElementById('mm-ser-svg-wrap');

    const update = () => {
      const res = computePSeries(pEl?.value ?? 2, nEl?.value ?? 16);
      if (formulaEl) {
        const limitLatex = res.converges && res.limitApprox
          ? `\\longrightarrow ${res.p === 2 ? '\\frac{\\pi^2}{6} \\approx ' : ''}${res.limitApprox.toFixed(4)}`
          : '\\longrightarrow +\\infty';
        formulaEl.innerHTML = renderMath(
          `$$S_{${res.n}} = \\sum_{k=1}^{${res.n}} \\frac{1}{k^{${res.p}}} \\approx ${res.sum.toFixed(4)} \\quad ${limitLatex}$$`
        );
      }
      if (noteEl) {
        const msgBg = res.converges
          ? `Тъй като $p = ${res.p} > 1$, редът е сходящ: частичните суми $S_N$ никога не преминават границата $\\approx ${res.limitApprox.toFixed(4)}$.`
          : `Тъй като $p = ${res.p} \\le 1$, редът е разходящ: въпреки че $\\frac{1}{k^{${res.p}}} \\to 0$, сумата $S_N$ расте неограничено.`;
        const msgEn = res.converges
          ? `Because $p = ${res.p} > 1$, the series converges: partial sums $S_N$ level off beneath the ceiling $\\approx ${res.limitApprox.toFixed(4)}$.`
          : `Because $p = ${res.p} \\le 1$, the series diverges: even though $\\frac{1}{k^{${res.p}}} \\to 0$, partial sums $S_N$ climb without any ceiling.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const maxY = Math.max(res.sum * 1.15, (res.limitApprox || 0) * 1.15, 2.2);
        const padL = 42;
        const padR = 24;
        const baseY = 196;
        const topY = 28;
        const chartW = 460 - padL - padR;
        const chartH = baseY - topY;
        const toX = (k) => padL + ((k - 1) / Math.max(1, res.n - 1)) * chartW;
        const toY = (val) => baseY - (val / maxY) * chartH;

        const pts = res.partialSums.map((d) => `${toX(d.k).toFixed(1)},${toY(d.sum).toFixed(1)}`).join(' ');
        const dots = res.partialSums
          .map((d, i) => {
            const isLast = i === res.partialSums.length - 1;
            return `<circle cx="${toX(d.k).toFixed(1)}" cy="${toY(d.sum).toFixed(1)}" r="${isLast ? 4.8 : 2.8}" fill="${isLast ? '#e06d38' : '#1c1e2a'}" />`;
          })
          .join('');
        const ceilingSvg =
          res.converges && res.limitApprox
            ? `<line x1="${padL}" y1="${toY(res.limitApprox).toFixed(1)}" x2="${460 - padR}" y2="${toY(res.limitApprox).toFixed(1)}" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="5 4" />
               <rect x="${padL + 8}" y="${Math.max(14, toY(res.limitApprox) - 24).toFixed(1)}" width="136" height="20" rx="5" fill="#fef3ec" stroke="#e06d38" />
               <text x="${padL + 76}" y="${Math.max(28, toY(res.limitApprox) - 10).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">limit ≈ ${res.limitApprox.toFixed(3)}</text>`
            : '';

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 226" role="img" aria-label="Partial sums curve of p-series">
            <line x1="${padL}" y1="${baseY}" x2="${460 - padR}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.4" />
            <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.4" />
            ${ceilingSvg}
            <polyline points="${pts}" fill="none" stroke="#4f566b" stroke-width="2" />
            ${dots}
            <text x="${padL}" y="213" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">1</text>
            <text x="${460 - padR}" y="213" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#c45624">N=${res.n}</text>
            <rect x="292" y="162" width="136" height="24" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="360" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">S(${res.n}) = ${res.sum.toFixed(3)}</text>
          </svg>
        `;
      }
    };

    [pEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-ser]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, n] = (btn.getAttribute('data-ser') || '2,16').split(',');
        if (pEl) pEl.value = p;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'mvt-lab') {
    const aEl = document.getElementById('mm-mvt-a');
    const bEl = document.getElementById('mm-mvt-b');
    const formulaEl = document.getElementById('mm-mvt-formula');
    const noteEl = document.getElementById('mm-mvt-note');
    const wrapEl = document.getElementById('mm-mvt-svg-wrap');

    const update = () => {
      const res = computeMvtCubic(aEl?.value ?? 0, bEl?.value ?? 2);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$m = \\frac{${res.fb.toFixed(2)} - ${res.fa.toFixed(2)}}{${res.b} - ${res.a}} = ${res.secantSlope.toFixed(2)} = f'(c) = 3c^2 \\implies c \\approx ${res.c.toFixed(3)}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Върху $[${res.a}, ${res.b}]$ средната скорост на $f(x) = x^3$ е $m = ${res.secantSlope.toFixed(2)}$. Точно в точката $c \\approx ${res.c.toFixed(3)} \\in (${res.a}, ${res.b})$ оранжевата допирателна е успоредна на секущата.`;
        const msgEn = `On $[${res.a}, ${res.b}]$, the average slope of $f(x) = x^3$ is $m = ${res.secantSlope.toFixed(2)}$. At $c \\approx ${res.c.toFixed(3)} \\in (${res.a}, ${res.b})$, the copper tangent runs strictly parallel to the secant.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const padL = 44;
        const padR = 26;
        const baseY = 208;
        const topY = 24;
        const xMax = 2.6;
        const yMax = 16.5;
        const toX = (x) => padL + (x / xMax) * (460 - padL - padR);
        const toY = (y) => baseY - (y / yMax) * (baseY - topY);

        const curvePts = [];
        for (let i = 0; i <= 100; i++) {
          const x = (xMax * i) / 100;
          const y = x * x * x;
          if (y <= yMax) curvePts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
        }
        // Tangent segment around c of half-width 0.55
        const t1x = Math.max(0, res.c - 0.55);
        const t2x = Math.min(xMax, res.c + 0.55);
        const t1y = res.fc + res.secantSlope * (t1x - res.c);
        const t2y = res.fc + res.secantSlope * (t2x - res.c);

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 236" role="img" aria-label="Mean Value Theorem parallel tangent and secant on x cubed">
            <line x1="${padL}" y1="${baseY}" x2="${460 - padR}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.3" />
            <polyline points="${curvePts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.5" />
            <!-- Secant -->
            <line x1="${toX(res.a).toFixed(1)}" y1="${toY(res.fa).toFixed(1)}" x2="${toX(res.b).toFixed(1)}" y2="${toY(res.fb).toFixed(1)}" stroke="#4f566b" stroke-width="1.9" stroke-dasharray="5 4" />
            <!-- Parallel tangent -->
            <line x1="${toX(t1x).toFixed(1)}" y1="${toY(t1y).toFixed(1)}" x2="${toX(t2x).toFixed(1)}" y2="${toY(t2y).toFixed(1)}" stroke="#e06d38" stroke-width="2.3" />
            <!-- Drop line at c -->
            <line x1="${toX(res.c).toFixed(1)}" y1="${toY(res.fc).toFixed(1)}" x2="${toX(res.c).toFixed(1)}" y2="${baseY}" stroke="#e06d38" stroke-width="1.3" stroke-dasharray="3 2" />
            <circle cx="${toX(res.a).toFixed(1)}" cy="${toY(res.fa).toFixed(1)}" r="4.5" fill="#4f566b" />
            <circle cx="${toX(res.b).toFixed(1)}" cy="${toY(res.fb).toFixed(1)}" r="4.5" fill="#4f566b" />
            <circle cx="${toX(res.c).toFixed(1)}" cy="${toY(res.fc).toFixed(1)}" r="5.5" fill="#e06d38" />
            <text x="${toX(res.a).toFixed(1)}" y="224" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#4f566b">a=${res.a}</text>
            <text x="${toX(res.c).toFixed(1)}" y="224" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">c=${res.c.toFixed(2)}</text>
            <text x="${toX(res.b).toFixed(1)}" y="224" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#4f566b">b=${res.b}</text>
            <rect x="54" y="22" width="176" height="24" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="142" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">f<tspan class="mm-sym-prime" baseline-shift="super" font-size="74%">′</tspan>(c) = m = ${res.secantSlope.toFixed(2)}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-mvt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-mvt') || '0,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        update();
      });
    });
    update();
  }

  if (type === 'taylor-lab') {
    const fnEl = document.getElementById('mm-tay-fn');
    const nEl = document.getElementById('mm-tay-n');
    const xEl = document.getElementById('mm-tay-x');
    const formulaEl = document.getElementById('mm-tay-formula');
    const noteEl = document.getElementById('mm-tay-note');
    const wrapEl = document.getElementById('mm-tay-svg-wrap');

    const update = () => {
      const res = computeTaylorApprox(fnEl?.value ?? 'sin', nEl?.value ?? 3, xEl?.value ?? 1.5);
      const fnLatex = res.fnName === 'exp' ? `e^{${res.xEval}}` : `\\sin(${res.xEval})`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${fnLatex} \\approx ${res.trueVal.toFixed(4)}, \\qquad T_{${res.degree}}(${res.xEval}) \\approx ${res.approxVal.toFixed(4)}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Грешката на полинома от степен $${res.degree}$ в $x_0 = ${res.xEval}$ е $|R_{${res.degree}}(${res.xEval})| \\approx ${res.error.toFixed(5)}$. Увеличавай $n$, за да свиеш грешката към $0$.`;
        const msgEn = `The approximation error of the degree-$${res.degree}$ polynomial at $x_0 = ${res.xEval}$ is $|R_{${res.degree}}(${res.xEval})| \\approx ${res.error.toFixed(5)}$. Raise $n$ to shrink the gap toward $0$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const cx = 230;
        const cy = res.fnName === 'exp' ? 186 : 126;
        const sx = 54;
        const sy = res.fnName === 'exp' ? 20 : 48;
        const toX = (x) => cx + x * sx;
        const toY = (y) => cy - y * sy;
        const yLo = res.fnName === 'exp' ? -2.2 : -2.3;
        const yHi = res.fnName === 'exp' ? 8.2 : 2.3;

        const truePts = [];
        const polyPts = [];
        for (let i = 0; i <= 150; i++) {
          const x = -3.6 + (7.2 * i) / 150;
          const yt = res.fnName === 'exp' ? Math.exp(x) : Math.sin(x);
          const yp = res.evalPoly(x);
          if (yt >= yLo && yt <= yHi) truePts.push(`${toX(x).toFixed(1)},${toY(yt).toFixed(1)}`);
          if (yp >= yLo && yp <= yHi) polyPts.push(`${toX(x).toFixed(1)},${toY(yp).toFixed(1)}`);
        }

        const evalX = toX(res.xEval);
        const trueY = Math.max(16, Math.min(234, toY(res.trueVal)));
        const polyY = Math.max(16, Math.min(234, toY(res.approxVal)));

        const subDigits = '₀₁₂₃₄₅₆₇₈₉';
        const degSub = String(res.degree).replace(/\d/g, (d) => subDigits[Number(d)]);

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 250" role="img" aria-label="Taylor polynomial approximation compared with true function">
            <line x1="20" y1="${cy}" x2="440" y2="${cy}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${cx}" y1="14" x2="${cx}" y2="236" stroke="#cfd3df" stroke-width="1.3" />
            <polyline points="${truePts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.5" />
            <polyline points="${polyPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="6 3" />
            <line x1="${evalX.toFixed(1)}" y1="${trueY.toFixed(1)}" x2="${evalX.toFixed(1)}" y2="${polyY.toFixed(1)}" stroke="#c45624" stroke-width="2" />
            <circle cx="${evalX.toFixed(1)}" cy="${trueY.toFixed(1)}" r="4.4" fill="#1c1e2a" />
            <circle cx="${evalX.toFixed(1)}" cy="${polyY.toFixed(1)}" r="4.6" fill="#e06d38" />
            <rect x="22" y="14" width="166" height="24" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="105" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">|R${degSub}| ≈ ${res.error.toFixed(4)}</text>
            <rect x="314" y="14" width="124" height="24" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="376" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">${res.fnName === 'exp' ? 'eˣ' : 'sin x'} vs T${degSub}</text>
          </svg>
        `;
      }
    };

    [fnEl, nEl, xEl].forEach((el) => el?.addEventListener('input', update));
    fnEl?.addEventListener('change', update);
    document.querySelectorAll('[data-tay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [fn, n, x] = (btn.getAttribute('data-tay') || 'sin,3,1.5').split(',');
        if (fnEl) fnEl.value = fn;
        if (nEl) nEl.value = n;
        if (xEl) xEl.value = x;
        update();
      });
    });
    update();
  }

  if (type === 'volume-rev-lab') {
    const shapeEl = document.getElementById('mm-vol-shape');
    const rEl = document.getElementById('mm-vol-r');
    const hEl = document.getElementById('mm-vol-h');
    const nEl = document.getElementById('mm-vol-n');
    const animBtn = document.getElementById('mm-vol-anim');
    const formulaEl = document.getElementById('mm-vol-formula');
    const noteEl = document.getElementById('mm-vol-note');
    const wrapEl = document.getElementById('mm-vol-svg-wrap');

    let disposed = false;
    let sceneCtrl = null;
    let playing = true;
    const hintText = isBg ? '3D · Завърти с мишката · Метод на дисковете' : '3D · Drag to orbit · Disk method';

    const syncAnimBtn = () => {
      if (!animBtn) return;
      animBtn.classList.toggle('is-playing', playing);
      animBtn.textContent = playing ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Въртене' : '▶ Spin');
    };

    const makeCfg = (res) => ({
      xMin: 0,
      xMax: res.h,
      radiusAt: res.radiusAt,
      disks: res.n,
      scaleX: 3.4 / res.h,
      offsetX: -1.7,
      radiusScale: 1.25 / Math.max(1, res.r),
    });

    const update = () => {
      const res = computeVolumeRevolution(shapeEl?.value ?? 'cone', rEl?.value ?? 3, hEl?.value ?? 6, nEl?.value ?? 8);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$V_{\\text{exact}} = ${res.exactCoeff.toFixed(2)}\\pi \\approx ${res.exactVol.toFixed(2)}, \\qquad V_{${res.n}} \\approx ${res.approxVol.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        const kindBg = res.shape === 'cone' ? 'конуса ($\\frac{1}{3}\\pi R^2 h$)' : 'параболоида ($\\frac{1}{2}\\pi R^2 h$)';
        const kindEn = res.shape === 'cone' ? 'cone ($\\frac{1}{3}\\pi R^2 h$)' : 'paraboloid ($\\frac{1}{2}\\pi R^2 h$)';
        const msgBg = `Сумата от $${res.n}$ средни 3D диска приближава точния обем на ${kindBg} с относителна грешка едва $${res.errorPct.toFixed(2)}\\%$.`;
        const msgEn = `Stacking $${res.n}$ midpoint 3D circular disks approximates the exact ${kindEn} volume within $${res.errorPct.toFixed(2)}\\%$ error.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (sceneCtrl) {
        sceneCtrl.update(makeCfg(res));
      }
    };

    if (wrapEl) {
      wrapEl.innerHTML = `<span class="mm-3d-hint">${hintText}</span>`;
      import('./math-3d.js')
        .then(({ mountRevolution3D }) => {
          if (disposed || !wrapEl.isConnected) return;
          const res = computeVolumeRevolution(shapeEl?.value ?? 'cone', rEl?.value ?? 3, hEl?.value ?? 6, nEl?.value ?? 8);
          sceneCtrl = mountRevolution3D(wrapEl, makeCfg(res));
          sceneCtrl.setPlaying(playing);
        })
        .catch(() => {});
    }

    animBtn?.addEventListener('click', () => {
      playing = !playing;
      syncAnimBtn();
      sceneCtrl?.setPlaying(playing);
    });
    [shapeEl, rEl, hEl, nEl].forEach((el) => el?.addEventListener('input', update));
    shapeEl?.addEventListener('change', update);
    document.querySelectorAll('[data-vol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [shape, r, h, n] = (btn.getAttribute('data-vol') || 'cone,3,6,8').split(',');
        if (shapeEl) shapeEl.value = shape;
        if (rEl) rEl.value = r;
        if (hEl) hEl.value = h;
        if (nEl) nEl.value = n;
        update();
      });
    });
    syncAnimBtn();
    update();

    return () => {
      disposed = true;
      if (sceneCtrl) {
        sceneCtrl.dispose();
        sceneCtrl = null;
      }
    };
  }

  if (type === 'inclusion-exclusion-lab') {
    const nEl = document.getElementById('mm-ie-n');
    const aEl = document.getElementById('mm-ie-a');
    const bEl = document.getElementById('mm-ie-b');
    const cEl = document.getElementById('mm-ie-c');
    const formulaEl = document.getElementById('mm-ie-formula');
    const noteEl = document.getElementById('mm-ie-note');
    const wrapEl = document.getElementById('mm-ie-svg-wrap');

    const update = () => {
      const res = computeInclusionExclusion(nEl?.value ?? 60, aEl?.value ?? 2, bEl?.value ?? 3, cEl?.value ?? 5);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$|A \\cup B \\cup C| = (${res.countA} + ${res.countB} + ${res.countC}) - (${res.countAB} + ${res.countAC} + ${res.countBC}) + ${res.countABC} = ${res.unionCount}$$`
        );
      }
      if (noteEl) {
        const msgBg = `От числата $1..${res.N}$ точно $${res.unionCount}$ се делят на поне едно от $${res.a}, ${res.b}, ${res.c}$, а останалите $${res.outside}$ не се делят на никое от тях.`;
        const msgEn = `Among $1..${res.N}$, exactly $${res.unionCount}$ integers are divisible by at least one of $${res.a}, ${res.b}, ${res.c}$, leaving $${res.outside}$ divisible by none.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const outLbl = isBg ? `Извън: ${res.outside}` : `Outside: ${res.outside}`;
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 248" role="img" aria-label="Three-set Venn diagram with exact integer counts">
            <rect x="14" y="10" width="432" height="228" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <circle cx="192" cy="100" r="62" fill="#e06d38" fill-opacity="0.11" stroke="#1c1e2a" stroke-width="1.8" />
            <circle cx="268" cy="100" r="62" fill="#4f566b" fill-opacity="0.10" stroke="#1c1e2a" stroke-width="1.8" />
            <circle cx="230" cy="160" r="62" fill="#e06d38" fill-opacity="0.14" stroke="#e06d38" stroke-width="2" />
            <!-- Set titles outside circles -->
            <text x="116" y="64" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">÷${res.a}</text>
            <text x="344" y="64" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">÷${res.b}</text>
            <text x="230" y="233" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">÷${res.c}</text>
            <!-- Exact 7 region counts -->
            <text x="164" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${res.onlyA}</text>
            <text x="296" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${res.onlyB}</text>
            <text x="230" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${res.onlyC}</text>
            <text x="230" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">${res.onlyAB}</text>
            <text x="192" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">${res.onlyAC}</text>
            <text x="268" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#4f566b">${res.onlyBC}</text>
            <circle cx="230" cy="122" r="15" fill="#ffffff" stroke="#e06d38" stroke-width="1.6" />
            <text x="230" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${res.countABC}</text>
            <!-- Corner pills -->
            <rect x="24" y="18" width="112" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="80" y="33" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">|U| = ${res.N}</text>
            <rect x="318" y="206" width="118" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="377" y="221" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">${outLbl}</text>
          </svg>
        `;
      }
    };

    [nEl, aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-ie]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, a, b, c] = (btn.getAttribute('data-ie') || '60,2,3,5').split(',');
        if (nEl) nEl.value = n;
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'recurrence-lab') {
    const a0El = document.getElementById('mm-rec-a0');
    const a1El = document.getElementById('mm-rec-a1');
    const nEl = document.getElementById('mm-rec-n');
    const formulaEl = document.getElementById('mm-rec-formula');
    const noteEl = document.getElementById('mm-rec-note');
    const wrapEl = document.getElementById('mm-rec-svg-wrap');

    const update = () => {
      const res = computeFibonacciRecurrence(a0El?.value ?? 0, a1El?.value ?? 1, nEl?.value ?? 10);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$a_{${res.n}} = ${res.lastVal}, \\qquad \\frac{a_{${res.n}}}{a_{${res.n - 1}}} \\approx ${res.lastRatio.toFixed(5)} \\longrightarrow \\varphi \\approx 1.61803$$`
        );
      }
      if (noteEl) {
        const preview = res.terms.slice(0, Math.min(8, res.terms.length)).join(', ');
        const msgBg = `Първи членове: $${preview}, \\dots$ Отклонението от златното сечение при $n = ${res.n}$ е едва $${res.ratioError.toFixed(5)}$.`;
        const msgEn = `Opening terms: $${preview}, \\dots$ By step $n = ${res.n}$, the ratio sits within $${res.ratioError.toFixed(5)}$ of the golden ratio.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const padL = 46;
        const padR = 24;
        const topY = 30;
        const baseY = 196;
        const vals = res.ratios.map((d) => d.ratio);
        const minR = Math.min(1.0, ...vals) - 0.12;
        const maxR = Math.max(2.15, ...vals) + 0.15;
        const toX = (idx) => padL + (idx / Math.max(1, res.ratios.length - 1)) * (460 - padL - padR);
        const toY = (v) => baseY - ((v - minR) / (maxR - minR)) * (baseY - topY);

        const phiY = toY(res.phi);
        const pts = res.ratios.map((d, i) => `${toX(i).toFixed(1)},${toY(d.ratio).toFixed(1)}`).join(' ');
        const dots = res.ratios
          .map((d, i) => {
            const isLast = i === res.ratios.length - 1;
            return `<circle cx="${toX(i).toFixed(1)}" cy="${toY(d.ratio).toFixed(1)}" r="${isLast ? 4.8 : 3}" fill="${isLast ? '#e06d38' : '#1c1e2a'}" />`;
          })
          .join('');

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 226" role="img" aria-label="Convergence of consecutive Fibonacci ratios to the golden ratio">
            <line x1="${padL}" y1="${baseY}" x2="${460 - padR}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${padL}" y1="${phiY.toFixed(1)}" x2="${460 - padR}" y2="${phiY.toFixed(1)}" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="5 4" />
            <polyline points="${pts}" fill="none" stroke="#4f566b" stroke-width="2" />
            ${dots}
            <text x="${padL}" y="213" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">k=2</text>
            <text x="${460 - padR}" y="213" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#c45624">N=${res.n}</text>
            <rect x="296" y="16" width="138" height="22" rx="6" fill="#fef3ec" stroke="#e06d38" />
            <text x="365" y="31" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">φ ≈ 1.61803</text>
            <rect x="276" y="164" width="158" height="24" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="355" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">ratio = ${res.lastRatio.toFixed(4)}</text>
          </svg>
        `;
      }
    };

    [a0El, a1El, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-rec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a0, a1, n] = (btn.getAttribute('data-rec') || '0,1,10').split(',');
        if (a0El) a0El.value = a0;
        if (a1El) a1El.value = a1;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'normal-lab') {
    const z1El = document.getElementById('mm-nrm-z1');
    const z2El = document.getElementById('mm-nrm-z2');
    const formulaEl = document.getElementById('mm-nrm-formula');
    const noteEl = document.getElementById('mm-nrm-note');
    const wrapEl = document.getElementById('mm-nrm-svg-wrap');

    const update = () => {
      const res = computeNormalProb(z1El?.value ?? -1, z2El?.value ?? 1);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$P(${res.z1} \\le Z \\le ${res.z2}) = \\Phi(${res.z2}) - \\Phi(${res.z1}) \\approx ${res.prob.toFixed(4)} \\; (${res.probPct.toFixed(2)}\\%)$$`
        );
      }
      if (noteEl) {
        const msgBg = `Лява опашка: $${res.leftTailPct.toFixed(2)}\\%$, защрихован интервал: $${res.probPct.toFixed(2)}\\%$, дясна опашка: $${res.rightTailPct.toFixed(2)}\\%$.`;
        const msgEn = `Left tail: $${res.leftTailPct.toFixed(2)}\\%$, shaded band: $${res.probPct.toFixed(2)}\\%$, right tail: $${res.rightTailPct.toFixed(2)}\\%$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const padL = 26;
        const padR = 26;
        const baseY = 198;
        const peakH = 140;
        const zSpan = 3.6;
        const toX = (z) => padL + ((z + zSpan) / (2 * zSpan)) * (460 - padL - padR);
        const toY = (pdf) => baseY - (pdf / 0.3989423) * peakH;

        const curvePts = [];
        for (let i = 0; i <= 140; i++) {
          const z = -zSpan + (2 * zSpan * i) / 140;
          curvePts.push(`${toX(z).toFixed(1)},${toY(res.pdfAt(z)).toFixed(1)}`);
        }

        const shadePts = [`${toX(res.z1).toFixed(1)},${baseY}`];
        const steps = 60;
        for (let i = 0; i <= steps; i++) {
          const z = res.z1 + ((res.z2 - res.z1) * i) / steps;
          shadePts.push(`${toX(z).toFixed(1)},${toY(res.pdfAt(z)).toFixed(1)}`);
        }
        shadePts.push(`${toX(res.z2).toFixed(1)},${baseY}`);

        const ticks = [-3, -2, -1, 0, 1, 2, 3]
          .map((t) => {
            const tx = toX(t).toFixed(1);
            const lbl = t === 0 ? '0' : `${t > 0 ? '+' : '−'}${Math.abs(t)}σ`;
            return `<line x1="${tx}" y1="${baseY}" x2="${tx}" y2="${baseY + 4}" stroke="#9aa1b4" stroke-width="1.2" />
                    <text x="${tx}" y="216" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="${t === 0 ? 700 : 600}" fill="${t === 0 ? '#1c1e2a' : '#626778'}">${lbl}</text>`;
          })
          .join('');

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 232" role="img" aria-label="Standard normal distribution bell curve with shaded probability interval">
            <polygon points="${shadePts.join(' ')}" fill="#fad6c2" fill-opacity="0.72" />
            <line x1="${padL}" y1="${baseY}" x2="${460 - padR}" y2="${baseY}" stroke="#9aa1b4" stroke-width="1.4" />
            <line x1="${toX(0).toFixed(1)}" y1="46" x2="${toX(0).toFixed(1)}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.2" stroke-dasharray="4 3" />
            <line x1="${toX(res.z1).toFixed(1)}" y1="${toY(res.pdfAt(res.z1)).toFixed(1)}" x2="${toX(res.z1).toFixed(1)}" y2="${baseY}" stroke="#e06d38" stroke-width="1.8" />
            <line x1="${toX(res.z2).toFixed(1)}" y1="${toY(res.pdfAt(res.z2)).toFixed(1)}" x2="${toX(res.z2).toFixed(1)}" y2="${baseY}" stroke="#e06d38" stroke-width="1.8" />
            <polyline points="${curvePts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.5" />
            ${ticks}
            <rect x="20" y="14" width="128" height="24" rx="6" fill="#fef3ec" stroke="#e06d38" />
            <text x="84" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">P = ${res.probPct.toFixed(2)}%</text>
            <rect x="314" y="14" width="126" height="24" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="377" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">Z ∈ [${res.z1}, ${res.z2}]</text>
          </svg>
        `;
      }
    };

    [z1El, z2El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-nrm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [z1, z2] = (btn.getAttribute('data-nrm') || '-1,1').split(',');
        if (z1El) z1El.value = z1;
        if (z2El) z2El.value = z2;
        update();
      });
    });
    update();
  }

  if (type === 'chebyshev-lab') {
    const pEl = document.getElementById('mm-cheb-p');
    const nEl = document.getElementById('mm-cheb-n');
    const kEl = document.getElementById('mm-cheb-k');
    const formulaEl = document.getElementById('mm-cheb-formula');
    const noteEl = document.getElementById('mm-cheb-note');
    const wrapEl = document.getElementById('mm-cheb-svg-wrap');

    const update = () => {
      const res = computeChebyshevBound(pEl?.value ?? 50, nEl?.value ?? 160, kEl?.value ?? 2);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$P\\left(\\left|\\frac{S_{${res.n}}}{${res.n}} - ${res.p.toFixed(2)}\\right| < ${res.halfWidth.toFixed(3)}\\right) \\ge 1 - \\frac{1}{${res.k}^2} = ${res.insideMinPct.toFixed(1)}\\%$$`
        );
      }
      if (noteEl) {
        const msgBg = `След $${res.n}$ опита емпиричната честота е $${(res.finalFreq * 100).toFixed(1)}\\%$ спрямо теоретичното $p = ${res.pPct}\\%$ (отклонение $${(res.deviation * 100).toFixed(2)}\\%$).`;
        const msgEn = `After $${res.n}$ trials, the running frequency sits at $${(res.finalFreq * 100).toFixed(1)}\\%$ versus true $p = ${res.pPct}\\%$ (gap $${(res.deviation * 100).toFixed(2)}\\%$).`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const padL = 44;
        const padR = 24;
        const topY = 42;
        const baseY = 198;
        const chartW = 460 - padL - padR;
        const chartH = baseY - topY;
        const toX = (step) => padL + ((step - 1) / Math.max(1, res.n - 1)) * chartW;
        const toY = (val) => baseY - Math.max(0, Math.min(1, val)) * chartH;

        const upperPts = res.runningFreqs.map((d) => `${toX(d.step).toFixed(1)},${toY(d.hi).toFixed(1)}`);
        const lowerPts = [...res.runningFreqs].reverse().map((d) => `${toX(d.step).toFixed(1)},${toY(d.lo).toFixed(1)}`);
        const corridorPts = [...upperPts, ...lowerPts].join(' ');
        const freqPts = res.runningFreqs.map((d) => `${toX(d.step).toFixed(1)},${toY(d.freq).toFixed(1)}`).join(' ');
        const lastPt = res.runningFreqs[res.runningFreqs.length - 1];

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 228" role="img" aria-label="Running relative frequency converging inside the Chebyshev corridor">
            <polygon points="${corridorPts}" fill="#fef3ec" stroke="#e06d38" stroke-width="1.2" stroke-dasharray="4 3" />
            <line x1="${padL}" y1="${baseY}" x2="${460 - padR}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${padL}" y1="${topY}" x2="${padL}" y2="${baseY}" stroke="#cfd3df" stroke-width="1.3" />
            <line x1="${padL}" y1="${toY(res.p).toFixed(1)}" x2="${460 - padR}" y2="${toY(res.p).toFixed(1)}" stroke="#9aa1b4" stroke-width="1.4" stroke-dasharray="5 3" />
            <polyline points="${freqPts}" fill="none" stroke="#1c1e2a" stroke-width="2.2" />
            <circle cx="${toX(lastPt.step).toFixed(1)}" cy="${toY(lastPt.freq).toFixed(1)}" r="4.5" fill="#e06d38" />
            <text x="${padL - 6}" y="${toY(res.p).toFixed(1)}" text-anchor="end" dominant-baseline="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#4f566b">p</text>
            <text x="${padL}" y="214" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">1</text>
            <text x="${460 - padR}" y="214" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#c45624">N=${res.n}</text>
            <rect x="20" y="10" width="154" height="22" rx="6" fill="#fef3ec" stroke="#e06d38" />
            <text x="97" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">≥ ${res.insideMinPct.toFixed(1)}% (k=${res.k})</text>
            <rect x="304" y="10" width="134" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="371" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">fₙ = ${(res.finalFreq * 100).toFixed(1)}%</text>
          </svg>
        `;
      }
    };

    [pEl, nEl, kEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cheb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, n, k] = (btn.getAttribute('data-cheb') || '50,160,2').split(',');
        if (pEl) pEl.value = p;
        if (nEl) nEl.value = n;
        if (kEl) kEl.value = k;
        update();
      });
    });
    update();
  }

  if (type === 'horner-lab') {
    const bEl = document.getElementById('mm-horner-b');
    const dEl = document.getElementById('mm-horner-d');
    const eEl = document.getElementById('mm-horner-e');
    const cEl = document.getElementById('mm-horner-c');
    const formulaEl = document.getElementById('mm-horner-formula');
    const noteEl = document.getElementById('mm-horner-note');
    const wrapEl = document.getElementById('mm-horner-svg-wrap');

    const fmtNum = (n) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2).replace(/\.?0+$/, ''));
    const fmtSigned = (n, suffix) => {
      if (Math.abs(n) < 1e-9) return '';
      const sign = n > 0 ? ' + ' : ' - ';
      const absVal = Math.abs(n);
      const numStr = suffix && Math.abs(absVal - 1) < 1e-9 ? '' : fmtNum(absVal);
      return `${sign}${numStr}${suffix}`;
    };

    const update = () => {
      const res = computeHornerDivision(bEl?.value ?? -6, dEl?.value ?? 11, eEl?.value ?? -6, cEl?.value ?? 1);
      const [, b, d, e] = res.coeffs;
      const [, q1, q0] = res.quotient;
      const cTerm = res.c === 0 ? 'x' : res.c > 0 ? `(x - ${fmtNum(res.c)})` : `(x + ${fmtNum(Math.abs(res.c))})`;
      const qExpr = `x^2${fmtSigned(q1, 'x')}${fmtSigned(q0, '')}`;
      const rTerm = Math.abs(res.remainder) < 1e-9 ? '' : res.remainder > 0 ? ` + ${fmtNum(res.remainder)}` : ` - ${fmtNum(Math.abs(res.remainder))}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$P(x) = ${cTerm}\\,(${qExpr})${rTerm}, \\quad R = P(${fmtNum(res.c)}) = ${fmtNum(res.remainder)}$$`
        );
      }
      if (noteEl) {
        const msgBg = res.isRoot
          ? `Точен корен: остатъкът е $R = P(${fmtNum(res.c)}) = 0$, затова $${cTerm}$ дели полинома $P(x) = x^3${fmtSigned(b, 'x^2')}${fmtSigned(d, 'x')}${fmtSigned(e, '')}$ без остатък.`
          : `По теоремата на Безу остатъкът $R = ${fmtNum(res.remainder)}$ съвпада точно с вертикалната координата $P(${fmtNum(res.c)})$ на графиката вдясно.`;
        const msgEn = res.isRoot
          ? `Exact root: remainder $R = P(${fmtNum(res.c)}) = 0$, so $${cTerm}$ divides $P(x) = x^3${fmtSigned(b, 'x^2')}${fmtSigned(d, 'x')}${fmtSigned(e, '')}$ cleanly.`
          : `By Bézout’s theorem, the remainder $R = ${fmtNum(res.remainder)}$ equals the exact height $P(${fmtNum(res.c)})$ marked on the cubic graph.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        // Left: Horner table (x=14..226), Right: cubic curve (x=242..446)
        const xMin = -3.5;
        const xMax = 4.5;
        const sampleYs = [];
        for (let i = 0; i <= 64; i++) {
          const xv = xMin + ((xMax - xMin) * i) / 64;
          sampleYs.push(res.evalAt(xv));
        }
        const yAbs = Math.max(8, ...sampleYs.map((v) => Math.min(40, Math.abs(v))), Math.abs(res.remainder) * 1.25);
        const plotL = 248;
        const plotR = 442;
        const plotT = 42;
        const plotB = 204;
        const toX = (x) => plotL + ((x - xMin) / (xMax - xMin)) * (plotR - plotL);
        const toY = (y) => {
          const clamped = Math.max(-yAbs, Math.min(yAbs, y));
          return plotB - ((clamped + yAbs) / (2 * yAbs)) * (plotB - plotT);
        };
        const curvePts = [];
        for (let i = 0; i <= 64; i++) {
          const xv = xMin + ((xMax - xMin) * i) / 64;
          const yv = res.evalAt(xv);
          if (Math.abs(yv) <= yAbs * 1.15) {
            curvePts.push(`${toX(xv).toFixed(1)},${toY(yv).toFixed(1)}`);
          }
        }
        const cxPt = toX(Math.max(xMin, Math.min(xMax, res.c)));
        const cyPt = toY(res.remainder);
        const yZero = toY(0);
        const xZero = toX(0);
        const badgeText = res.isRoot
          ? isBg
            ? `R = 0 (корен c=${fmtNum(res.c)})`
            : `R = 0 (root c=${fmtNum(res.c)})`
          : `P(${fmtNum(res.c)}) = ${fmtNum(res.remainder)}`;

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 228" role="img" aria-label="Horner synthetic division table and cubic polynomial graph">
            <defs>
              <clipPath id="mm-horner-clip"><rect x="${plotL}" y="${plotT}" width="${plotR - plotL}" height="${plotB - plotT}" /></clipPath>
            </defs>
            <!-- Left Horner card -->
            <rect x="14" y="42" width="218" height="162" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="60" y1="54" x2="60" y2="184" stroke="#1c1e2a" stroke-width="1.6" />
            <line x1="24" y1="132" x2="222" y2="132" stroke="#1c1e2a" stroke-width="1.6" />
            <rect x="22" y="64" width="30" height="24" rx="5" fill="#fef3ec" stroke="#e06d38" />
            <text x="37" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${fmtNum(res.c)}</text>

            <text x="82" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">1</text>
            <text x="122" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">${fmtNum(b)}</text>
            <text x="162" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">${fmtNum(d)}</text>
            <text x="202" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#171821">${fmtNum(e)}</text>

            <text x="82" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#9aa1b4">↓</text>
            <text x="122" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#c45624">${fmtNum(res.muls[1])}</text>
            <text x="162" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#c45624">${fmtNum(res.muls[2])}</text>
            <text x="202" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#c45624">${fmtNum(res.muls[3])}</text>

            <text x="82" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">1</text>
            <text x="122" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${fmtNum(q1)}</text>
            <text x="162" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${fmtNum(q0)}</text>
            <rect x="182" y="141" width="40" height="24" rx="5" fill="${res.isRoot ? '#1c1e2a' : '#fef3ec'}" stroke="${res.isRoot ? '#1c1e2a' : '#e06d38'}" />
            <text x="202" y="157" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${res.isRoot ? '#ffffff' : '#c45624'}">${fmtNum(res.remainder)}</text>
            <text x="122" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#626778">Q(x)</text>
            <text x="202" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#c45624">R</text>

            <!-- Right cubic plot -->
            <rect x="${plotL}" y="${plotT}" width="${plotR - plotL}" height="${plotB - plotT}" rx="8" fill="#ffffff" stroke="#e3e6ed" />
            <line x1="${plotL}" y1="${yZero.toFixed(1)}" x2="${plotR}" y2="${yZero.toFixed(1)}" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="${xZero.toFixed(1)}" y1="${plotT}" x2="${xZero.toFixed(1)}" y2="${plotB}" stroke="#cfd3df" stroke-width="1.2" />
            <g clip-path="url(#mm-horner-clip)">
              <line x1="${cxPt.toFixed(1)}" y1="${yZero.toFixed(1)}" x2="${cxPt.toFixed(1)}" y2="${cyPt.toFixed(1)}" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="4 3" />
              <polyline points="${curvePts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.3" />
              <circle cx="${cxPt.toFixed(1)}" cy="${cyPt.toFixed(1)}" r="4.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.4" />
            </g>

            <!-- Top badges -->
            <rect x="14" y="10" width="164" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="96" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">Horner: bₖ = aₖ + c·bₖ₊₁</text>
            <rect x="272" y="10" width="170" height="22" rx="6" fill="${res.isRoot ? '#1c1e2a' : '#fef3ec'}" stroke="${res.isRoot ? '#1c1e2a' : '#e06d38'}" />
            <text x="357" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="${res.isRoot ? '#ffffff' : '#c45624'}">${badgeText}</text>
          </svg>
        `;
      }
    };

    [bEl, dEl, eEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-horner]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [b, d, e, c] = (btn.getAttribute('data-horner') || '-6,11,-6,1').split(',');
        if (bEl) bEl.value = b;
        if (dEl) dEl.value = d;
        if (eEl) eEl.value = e;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'vector-span-lab') {
    const x1El = document.getElementById('mm-vs-x1');
    const y1El = document.getElementById('mm-vs-y1');
    const x2El = document.getElementById('mm-vs-x2');
    const y2El = document.getElementById('mm-vs-y2');
    const wxEl = document.getElementById('mm-vs-wx');
    const wyEl = document.getElementById('mm-vs-wy');
    const formulaEl = document.getElementById('mm-vs-formula');
    const noteEl = document.getElementById('mm-vs-note');
    const wrapEl = document.getElementById('mm-vs-svg-wrap');

    const fmt = (n) => (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2).replace(/\.?0+$/, ''));

    const update = () => {
      const res = computeVectorSpan(
        x1El?.value ?? 2,
        y1El?.value ?? 1,
        x2El?.value ?? 1,
        y2El?.value ?? 3,
        wxEl?.value ?? 5,
        wyEl?.value ?? 5
      );
      if (formulaEl) {
        if (res.isBasis) {
          formulaEl.innerHTML = renderMath(
            `$$\\det([\\vec{v}_1\\,\\vec{v}_2]) = ${res.det} \\neq 0, \\quad \\vec{w} = (${fmt(res.alpha)})\\,\\vec{v}_1 + (${fmt(res.beta)})\\,\\vec{v}_2$$`
          );
        } else {
          formulaEl.innerHTML = renderMath(
            `$$\\det([\\vec{v}_1\\,\\vec{v}_2]) = 0 \\implies \\dim(\\operatorname{span}) = ${res.spanDim} < 2$$`
          );
        }
      }
      if (noteEl) {
        const msgBg = res.isBasis
          ? `Векторите $\\vec{v}_1(${res.v1.x}, ${res.v1.y})$ и $\\vec{v}_2(${res.v2.x}, ${res.v2.y})$ са линейно независими и образуват базис на $\\mathbb{R}^2$. Целевият вектор $\\vec{w}(${res.w.x}, ${res.w.y})$ има единствени координати $[\\vec{w}]_{\\mathcal{B}} = (${fmt(res.alpha)}, ${fmt(res.beta)})$.`
          : `Детерминантата е нула: $\\vec{v}_1$ и $\\vec{v}_2$ са линейно зависими (колинеарни), затова обвивката им се сплесква до права и не може да покрие цялата равнина $\\mathbb{R}^2$.`;
        const msgEn = res.isBasis
          ? `Vectors $\\vec{v}_1(${res.v1.x}, ${res.v1.y})$ and $\\vec{v}_2(${res.v2.x}, ${res.v2.y})$ are linearly independent and form a basis of $\\mathbb{R}^2$. Target $\\vec{w}(${res.w.x}, ${res.w.y})$ has unique basis coordinates $[\\vec{w}]_{\\mathcal{B}} = (${fmt(res.alpha)}, ${fmt(res.beta)})$.`
          : `Zero determinant: $\\vec{v}_1$ and $\\vec{v}_2$ are linearly dependent (collinear), so their span collapses onto a line and cannot cover $\\mathbb{R}^2$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const ox = 230;
        const oy = 128;
        const scale = 15;
        const toX = (x) => ox + x * scale;
        const toY = (y) => oy - y * scale;

        const gridLines = [];
        if (res.isBasis) {
          for (let k = -4; k <= 4; k++) {
            const p1x = k * res.v1.x - 5 * res.v2.x;
            const p1y = k * res.v1.y - 5 * res.v2.y;
            const p2x = k * res.v1.x + 5 * res.v2.x;
            const p2y = k * res.v1.y + 5 * res.v2.y;
            gridLines.push(
              `<line x1="${toX(p1x).toFixed(1)}" y1="${toY(p1y).toFixed(1)}" x2="${toX(p2x).toFixed(1)}" y2="${toY(p2y).toFixed(1)}" stroke="#e4e7f0" stroke-width="1" />`
            );
            const q1x = k * res.v2.x - 5 * res.v1.x;
            const q1y = k * res.v2.y - 5 * res.v1.y;
            const q2x = k * res.v2.x + 5 * res.v1.x;
            const q2y = k * res.v2.y + 5 * res.v1.y;
            gridLines.push(
              `<line x1="${toX(q1x).toFixed(1)}" y1="${toY(q1y).toFixed(1)}" x2="${toX(q2x).toFixed(1)}" y2="${toY(q2y).toFixed(1)}" stroke="#e4e7f0" stroke-width="1" />`
            );
          }
        } else if (res.spanDim === 1) {
          const ref = res.v1.x !== 0 || res.v1.y !== 0 ? res.v1 : res.v2;
          gridLines.push(
            `<line x1="${toX(-8 * ref.x).toFixed(1)}" y1="${toY(-8 * ref.y).toFixed(1)}" x2="${toX(8 * ref.x).toFixed(1)}" y2="${toY(8 * ref.y).toFixed(1)}" stroke="#e06d38" stroke-width="2" stroke-dasharray="6 4" />`
          );
        }

        const decompSvg = res.isBasis
          ? `<line x1="${ox}" y1="${oy}" x2="${toX(res.alpha * res.v1.x).toFixed(1)}" y2="${toY(res.alpha * res.v1.y).toFixed(1)}" stroke="#4f566b" stroke-width="1.5" stroke-dasharray="4 3" />
             <line x1="${toX(res.alpha * res.v1.x).toFixed(1)}" y1="${toY(res.alpha * res.v1.y).toFixed(1)}" x2="${toX(res.w.x).toFixed(1)}" y2="${toY(res.w.y).toFixed(1)}" stroke="#4f566b" stroke-width="1.5" stroke-dasharray="4 3" />`
          : '';

        const leftPill = res.isBasis
          ? `det = ${res.det} (dim = 2)`
          : isBg
            ? `det = 0 (зависими)`
            : `det = 0 (dependent)`;
        const rightPill = res.isBasis
          ? `(α, β) = (${fmt(res.alpha)}, ${fmt(res.beta)})`
          : `dim(span) = ${res.spanDim}`;

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 228" role="img" aria-label="2D vector space basis and span grid">
            <defs>
              <clipPath id="mm-vspan-clip"><rect x="20" y="40" width="420" height="176" rx="8" /></clipPath>
              <marker id="mm-vspan-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1c1e2a" />
              </marker>
              <marker id="mm-vspan-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#4f566b" />
              </marker>
              <marker id="mm-vspan-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
              </marker>
            </defs>
            <rect x="20" y="40" width="420" height="176" rx="8" fill="#ffffff" stroke="#e3e6ed" />
            <g clip-path="url(#mm-vspan-clip)">
              ${gridLines.join('')}
              <line x1="20" y1="${oy}" x2="440" y2="${oy}" stroke="#cfd3df" stroke-width="1.2" />
              <line x1="${ox}" y1="40" x2="${ox}" y2="216" stroke="#cfd3df" stroke-width="1.2" />
              ${decompSvg}
              <line x1="${ox}" y1="${oy}" x2="${toX(res.v1.x).toFixed(1)}" y2="${toY(res.v1.y).toFixed(1)}" stroke="#1c1e2a" stroke-width="2.6" marker-end="url(#mm-vspan-d)" />
              <line x1="${ox}" y1="${oy}" x2="${toX(res.v2.x).toFixed(1)}" y2="${toY(res.v2.y).toFixed(1)}" stroke="#4f566b" stroke-width="2.4" marker-end="url(#mm-vspan-s)" />
              <line x1="${ox}" y1="${oy}" x2="${toX(res.w.x).toFixed(1)}" y2="${toY(res.w.y).toFixed(1)}" stroke="#e06d38" stroke-width="2.6" marker-end="url(#mm-vspan-c)" />
              <circle cx="${ox}" cy="${oy}" r="3.2" fill="#1c1e2a" />
            </g>
            <rect x="20" y="10" width="166" height="22" rx="6" fill="${res.isBasis ? '#ffffff' : '#fef3ec'}" stroke="${res.isBasis ? '#e3e6ed' : '#e06d38'}" />
            <text x="103" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="${res.isBasis ? '#1c1e2a' : '#c45624'}">${leftPill}</text>
            <rect x="272" y="10" width="168" height="22" rx="6" fill="#fef3ec" stroke="#e06d38" />
            <text x="356" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">${rightPill}</text>
          </svg>
        `;
      }
    };

    [x1El, y1El, x2El, y2El, wxEl, wyEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-vspan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [x1, y1, x2, y2, wx, wy] = (btn.getAttribute('data-vspan') || '2,1,1,3,5,5').split(',');
        if (x1El) x1El.value = x1;
        if (y1El) y1El.value = y1;
        if (x2El) x2El.value = x2;
        if (y2El) y2El.value = y2;
        if (wxEl) wxEl.value = wx;
        if (wyEl) wyEl.value = wy;
        update();
      });
    });
    update();
  }

  if (type === 'gram-schmidt-lab') {
    const x1El = document.getElementById('mm-gs-x1');
    const y1El = document.getElementById('mm-gs-y1');
    const x2El = document.getElementById('mm-gs-x2');
    const y2El = document.getElementById('mm-gs-y2');
    const formulaEl = document.getElementById('mm-gs-formula');
    const noteEl = document.getElementById('mm-gs-note');
    const wrapEl = document.getElementById('mm-gs-svg-wrap');

    const fmt = (n) => (Math.abs(n) < 1e-9 ? '0' : Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2));

    const update = () => {
      const res = computeGramSchmidt2D(x1El?.value ?? 3, y1El?.value ?? 1, x2El?.value ?? 1, y2El?.value ?? 3);
      if (formulaEl) {
        if (res.isIndependent) {
          formulaEl.innerHTML = renderMath(
            `$$\\vec{u}_1 = (${fmt(res.u1.x)},\\,${fmt(res.u1.y)}), \\quad \\vec{u}_2 = (${fmt(res.u2.x)},\\,${fmt(res.u2.y)}), \\quad \\vec{u}_1 \\cdot \\vec{u}_2 = 0$$`
          );
        } else {
          formulaEl.innerHTML = renderMath(
            `$$\\vec{u}_2 = \\vec{0} \\implies \\text{${isBg ? 'колинеарни вектори (няма базис)' : 'collinear vectors (no basis)'}}$$`
          );
        }
      }
      if (noteEl) {
        const msgBg = res.isIndependent
          ? `Проекцията на $\\vec{v}_2$ върху $\\vec{u}_1$ е $(${fmt(res.proj.x)}, ${fmt(res.proj.y)})$. Нормираният базис е $\\vec{e}_1 = (${fmt(res.e1.x)}, ${fmt(res.e1.y)})$ и $\\vec{e}_2 = (${fmt(res.e2.x)}, ${fmt(res.e2.y)})$.`
          : `Двата вектора лежат на една права: след изваждане на проекцията остатъкът $\\vec{u}_2$ се анулира.`;
        const msgEn = res.isIndependent
          ? `Projection of $\\vec{v}_2$ onto $\\vec{u}_1$ is $(${fmt(res.proj.x)}, ${fmt(res.proj.y)})$. Orthonormal basis: $\\vec{e}_1 = (${fmt(res.e1.x)}, ${fmt(res.e1.y)})$ and $\\vec{e}_2 = (${fmt(res.e2.x)}, ${fmt(res.e2.y)})$.`
          : `The two vectors are collinear: subtracting the projection leaves zero residual $\\vec{u}_2 = \\vec{0}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (wrapEl) {
        const ox = 230;
        const oy = 132;
        const scale = 22;
        const toX = (x) => ox + x * scale;
        const toY = (y) => oy - y * scale;

        let rightAngleSvg = '';
        if (res.isIndependent) {
          const s = 0.45;
          const ax = ox + res.e1.x * s * scale;
          const ay = oy - res.e1.y * s * scale;
          const bx = ox + (res.e1.x + res.e2.x) * s * scale;
          const by = oy - (res.e1.y + res.e2.y) * s * scale;
          const cx = ox + res.e2.x * s * scale;
          const cy = oy - res.e2.y * s * scale;
          rightAngleSvg = `<polyline points="${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="none" stroke="#c45624" stroke-width="1.5" />`;
        }

        const badgeRight = res.isIndependent
          ? '‖e₁‖ = ‖e₂‖ = 1'
          : isBg
            ? 'колинеарни'
            : 'collinear';

        const lblU1x = toX(res.u1.x) + (res.u1.x >= 0 ? 10 : -10);
        const lblU1y = toY(res.u1.y) + (res.u1.y >= 0 ? -4 : 12);
        const lblU2x = toX(res.u2.x) + (res.u2.x >= 0 ? 10 : -10);
        const lblU2y = toY(res.u2.y) + (res.u2.y >= 0 ? -4 : 12);

        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 460 228" role="img" aria-label="Gram-Schmidt orthogonalization in 2D">
            <defs>
              <clipPath id="mm-gs-clip"><rect x="20" y="40" width="420" height="176" rx="8" /></clipPath>
              <marker id="mm-gs-a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1c1e2a" />
              </marker>
              <marker id="mm-gs-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e06d38" />
              </marker>
              <marker id="mm-gs-am" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#8b91a3" />
              </marker>
            </defs>
            <rect x="20" y="40" width="420" height="176" rx="8" fill="#ffffff" stroke="#e3e6ed" />
            <g clip-path="url(#mm-gs-clip)">
              <line x1="20" y1="${oy}" x2="440" y2="${oy}" stroke="#e3e6ed" stroke-width="1.2" />
              <line x1="${ox}" y1="40" x2="${ox}" y2="216" stroke="#e3e6ed" stroke-width="1.2" />
              <!-- Unit circle reference -->
              <circle cx="${ox}" cy="${oy}" r="${scale}" fill="none" stroke="#d5d9e4" stroke-width="1.2" stroke-dasharray="3 3" />
              ${rightAngleSvg}
              <!-- Drop line from v2 to proj -->
              <line x1="${toX(res.v2.x).toFixed(1)}" y1="${toY(res.v2.y).toFixed(1)}" x2="${toX(res.proj.x).toFixed(1)}" y2="${toY(res.proj.y).toFixed(1)}" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="4 3" />
              <!-- Original v2 (muted) -->
              <line x1="${ox}" y1="${oy}" x2="${toX(res.v2.x).toFixed(1)}" y2="${toY(res.v2.y).toFixed(1)}" stroke="#8b91a3" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#mm-gs-am)" />
              <!-- u1 = v1 -->
              <line x1="${ox}" y1="${oy}" x2="${toX(res.u1.x).toFixed(1)}" y2="${toY(res.u1.y).toFixed(1)}" stroke="#1c1e2a" stroke-width="2.6" marker-end="url(#mm-gs-a1)" />
              <!-- Orthogonal u2 -->
              ${res.isIndependent ? `<line x1="${ox}" y1="${oy}" x2="${toX(res.u2.x).toFixed(1)}" y2="${toY(res.u2.y).toFixed(1)}" stroke="#e06d38" stroke-width="2.7" marker-end="url(#mm-gs-a2)" />` : ''}
              <!-- Unit e1 and e2 dots -->
              ${res.isIndependent ? `<circle cx="${toX(res.e1.x).toFixed(1)}" cy="${toY(res.e1.y).toFixed(1)}" r="3.5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.1" />` : ''}
              ${res.isIndependent ? `<circle cx="${toX(res.e2.x).toFixed(1)}" cy="${toY(res.e2.y).toFixed(1)}" r="3.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.1" />` : ''}
              <circle cx="${ox}" cy="${oy}" r="3.2" fill="#1c1e2a" />
              <text x="${lblU1x.toFixed(1)}" y="${lblU1y.toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">u₁</text>
              ${res.isIndependent ? `<text x="${lblU2x.toFixed(1)}" y="${lblU2y.toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">u₂</text>` : ''}
            </g>
            <rect x="20" y="10" width="152" height="22" rx="6" fill="#fef3ec" stroke="#e06d38" />
            <text x="96" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">u₁ · u₂ = 0 (90°)</text>
            <rect x="292" y="10" width="148" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
            <text x="366" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">${badgeRight}</text>
          </svg>
        `;
      }
    };

    [x1El, y1El, x2El, y2El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-gs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [x1, y1, x2, y2] = (btn.getAttribute('data-gs') || '3,1,1,3').split(',');
        if (x1El) x1El.value = x1;
        if (y1El) y1El.value = y1;
        if (x2El) x2El.value = x2;
        if (y2El) y2El.value = y2;
        update();
      });
    });
    update();
  }

  if (type === 'quadratic-form-lab') {
    const aEl = document.getElementById('mm-qf-a');
    const bEl = document.getElementById('mm-qf-b');
    const cEl = document.getElementById('mm-qf-c');
    const modeBtn = document.getElementById('mm-qf-mode');
    const animBtn = document.getElementById('mm-qf-anim');
    const formulaEl = document.getElementById('mm-qf-formula');
    const noteEl = document.getElementById('mm-qf-note');
    const wrapEl = document.getElementById('mm-qf-svg-wrap');

    const fmt = (n) => (Math.abs(n) < 1e-9 ? '0' : Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(2));
    let viewMode = '3d';
    let playing = true;
    let disposed = false;
    let sceneCtrl = null;
    const hintText = isBg ? '3D · Завърти повърхнината z = q(x, y)' : '3D · Orbit surface z = q(x, y)';

    const syncButtons = () => {
      if (modeBtn) {
        modeBtn.textContent =
          viewMode === '3d'
            ? isBg ? '2D Контури' : '2D Contours'
            : isBg ? '3D Повърхнина' : '3D Surface';
      }
      if (animBtn) {
        animBtn.style.display = viewMode === '3d' ? '' : 'none';
        animBtn.classList.toggle('is-playing', playing);
        animBtn.textContent = playing ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Въртене' : '▶ Orbit');
      }
    };

    const dispose3D = () => {
      if (sceneCtrl) {
        sceneCtrl.dispose();
        sceneCtrl = null;
      }
    };

    const make3DCfg = (res) => {
      const peak = Math.max(1, Math.abs(res.a) + 2 * Math.abs(res.b) + Math.abs(res.c));
      return {
        fn: (x, y) => res.a * x * x + 2 * res.b * x * y + res.c * y * y,
        range: 1.65,
        zScale: 1.4 / peak,
        showGradient: false,
      };
    };

    const render2DSvg = (res, kindLabels) => {
      if (!wrapEl) return;
      wrapEl.className = 'mm-geo-stage';
      const ox = 230;
      const oy = 128;
      const scale = 34;
      const rotSvgDeg = -res.angleDeg;
      let shapes = '';

      const cosT = Math.cos(res.angleRad);
      const sinT = Math.sin(res.angleRad);
      const axLen = 190;
      shapes += `<line x1="${(ox - cosT * axLen).toFixed(1)}" y1="${(oy + sinT * axLen).toFixed(1)}" x2="${(ox + cosT * axLen).toFixed(1)}" y2="${(oy - sinT * axLen).toFixed(1)}" stroke="#d4d8e4" stroke-width="1.2" stroke-dasharray="4 3" />`;
      shapes += `<line x1="${(ox + sinT * axLen).toFixed(1)}" y1="${(oy + cosT * axLen).toFixed(1)}" x2="${(ox - sinT * axLen).toFixed(1)}" y2="${(oy - cosT * axLen).toFixed(1)}" stroke="#d4d8e4" stroke-width="1.2" stroke-dasharray="4 3" />`;

      if (res.kind === 'pos-def' || res.kind === 'neg-def') {
        const l1 = Math.abs(res.lambda1);
        const l2 = Math.abs(res.lambda2);
        const strokeCol = res.kind === 'pos-def' ? '#e06d38' : '#1c1e2a';
        const fillCol = res.kind === 'pos-def' ? '#fef3ec' : '#f2f4f8';
        [4, 2, 1].forEach((lvl, idx) => {
          const rx = Math.sqrt(lvl / l1) * scale;
          const ry = Math.sqrt(lvl / l2) * scale;
          shapes += `<ellipse cx="${ox}" cy="${oy}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${rotSvgDeg.toFixed(1)} ${ox} ${oy})" fill="${idx === 0 ? fillCol : 'none'}" fill-opacity="0.72" stroke="${idx === 2 ? '#1c1e2a' : strokeCol}" stroke-width="${idx === 1 ? '2.2' : '1.5'}" />`;
        });
      } else if (res.kind === 'indefinite') {
        const lPos = Math.max(res.lambda1, res.lambda2);
        const lNeg = Math.abs(Math.min(res.lambda1, res.lambda2));
        const aAxis = 1 / Math.sqrt(lPos);
        const bAxis = 1 / Math.sqrt(lNeg);
        const buildBranch = (signX, swapAxes) => {
          const pts = [];
          for (let i = -24; i <= 24; i++) {
            const t = i * 0.1;
            const u = swapAxes ? bAxis * Math.sinh(t) : signX * aAxis * Math.cosh(t);
            const v = swapAxes ? signX * bAxis * Math.cosh(t) : bAxis * Math.sinh(t);
            const gx = u * cosT - v * sinT;
            const gy = u * sinT + v * cosT;
            pts.push(`${(ox + gx * scale).toFixed(1)},${(oy - gy * scale).toFixed(1)}`);
          }
          return pts.join(' ');
        };
        shapes += `<polyline points="${buildBranch(1, false)}" fill="none" stroke="#e06d38" stroke-width="2.2" />`;
        shapes += `<polyline points="${buildBranch(-1, false)}" fill="none" stroke="#e06d38" stroke-width="2.2" />`;
        shapes += `<polyline points="${buildBranch(1, true)}" fill="none" stroke="#1c1e2a" stroke-width="2" />`;
        shapes += `<polyline points="${buildBranch(-1, true)}" fill="none" stroke="#1c1e2a" stroke-width="2" />`;
      } else if (res.kind === 'pos-semi' || res.kind === 'neg-semi') {
        const nz = Math.abs(res.lambda1) > Math.abs(res.lambda2) ? Math.abs(res.lambda1) : Math.abs(res.lambda2);
        const useAxis1 = Math.abs(res.lambda1) > Math.abs(res.lambda2);
        const nx = useAxis1 ? cosT : -sinT;
        const ny = useAxis1 ? sinT : cosT;
        const tx = -ny;
        const ty = nx;
        [1, 2].forEach((lvl) => {
          const dist = Math.sqrt(lvl / Math.max(0.1, nz)) * scale;
          [-1, 1].forEach((s) => {
            const cx0 = ox + s * nx * dist;
            const cy0 = oy - s * ny * dist;
            shapes += `<line x1="${(cx0 - tx * 180).toFixed(1)}" y1="${(cy0 + ty * 180).toFixed(1)}" x2="${(cx0 + tx * 180).toFixed(1)}" y2="${(cy0 - ty * 180).toFixed(1)}" stroke="#e06d38" stroke-width="2" />`;
          });
        });
      }

      wrapEl.innerHTML = `
        <svg class="mm-geo-svg" viewBox="0 0 460 228" role="img" aria-label="Level curves of quadratic form q(x, y)">
          <defs>
            <clipPath id="mm-qf-clip"><rect x="20" y="40" width="420" height="176" rx="8" /></clipPath>
            <marker id="mm-qf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#4f566b" />
            </marker>
          </defs>
          <rect x="20" y="40" width="420" height="176" rx="8" fill="#ffffff" stroke="#e3e6ed" />
          <g clip-path="url(#mm-qf-clip)">
            ${shapes}
            <line x1="28" y1="${oy}" x2="430" y2="${oy}" stroke="#4f566b" stroke-width="1.35" marker-end="url(#mm-qf-arr)" />
            <line x1="${ox}" y1="210" x2="${ox}" y2="48" stroke="#4f566b" stroke-width="1.35" marker-end="url(#mm-qf-arr)" />
            <text x="424" y="${oy - 6}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" font-style="italic" fill="#4f566b">x</text>
            <text x="${ox + 7}" y="56" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" font-style="italic" fill="#4f566b">y</text>
            <text x="${ox - 12}" y="${oy + 13}" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">O</text>
            <circle cx="${ox}" cy="${oy}" r="3.2" fill="#1c1e2a" />
          </g>
          <rect x="20" y="10" width="154" height="22" rx="6" fill="#ffffff" stroke="#e3e6ed" />
          <text x="97" y="25" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">Δ₁ = ${res.d1}, Δ₂ = ${res.d2}</text>
          <rect x="242" y="10" width="198" height="22" rx="6" fill="#fef3ec" stroke="#e06d38" />
          <text x="341" y="25" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${kindLabels[res.kind]}</text>
        </svg>
      `;
    };

    const ensure3D = (res) => {
      if (!wrapEl) return;
      wrapEl.className = 'mm-3d-stage';
      if (sceneCtrl) {
        sceneCtrl.update(make3DCfg(res));
        return;
      }
      wrapEl.innerHTML = `<span class="mm-3d-hint">${hintText}</span>`;
      import('./math-3d.js')
        .then(({ mountSurface3D }) => {
          if (disposed || viewMode !== '3d' || !wrapEl.isConnected) return;
          const latest = computeQuadraticForm(aEl?.value ?? 2, bEl?.value ?? 1, cEl?.value ?? 2);
          sceneCtrl = mountSurface3D(wrapEl, make3DCfg(latest));
          sceneCtrl.setPlaying(playing);
        })
        .catch(() => {});
    };

    const update = () => {
      const res = computeQuadraticForm(aEl?.value ?? 2, bEl?.value ?? 1, cEl?.value ?? 2);
      const b2 = 2 * res.b;
      const parts = [];
      if (res.a !== 0) {
        parts.push(res.a === 1 ? 'x^2' : res.a === -1 ? '-x^2' : `${res.a}x^2`);
      }
      if (b2 !== 0) {
        const absB2 = Math.abs(b2);
        const term = `${absB2}xy`;
        parts.push(parts.length ? (b2 > 0 ? `+ ${term}` : `- ${term}`) : b2 > 0 ? term : `-${term}`);
      }
      if (res.c !== 0) {
        const absC = Math.abs(res.c);
        const term = absC === 1 ? 'y^2' : `${absC}y^2`;
        parts.push(parts.length ? (res.c > 0 ? `+ ${term}` : `- ${term}`) : res.c > 0 ? term : `-${term}`);
      }
      const qExpr = parts.length ? parts.join(' ') : '0';
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$q(x, y) = ${qExpr}, \\qquad \\Delta_1 = ${res.d1}, \\qquad \\Delta_2 = ${res.d2}$$`
        );
      }
      const kindLabels = {
        'pos-def': isBg ? 'Положително дефинитна' : 'Positive definite',
        'neg-def': isBg ? 'Отрицателно дефинитна' : 'Negative definite',
        indefinite: isBg ? 'Неопределена (седло)' : 'Indefinite (saddle)',
        'pos-semi': isBg ? 'Положително полудефинитна' : 'Positive semidefinite',
        'neg-semi': isBg ? 'Отрицателно полудефинитна' : 'Negative semidefinite',
        zero: isBg ? 'Нулева форма' : 'Zero form',
      };
      if (noteEl) {
        const msgBg = `Собствените стойности на симетричната матрица са $\\lambda_1 = ${fmt(res.lambda1)}$ и $\\lambda_2 = ${fmt(res.lambda2)}$. Класификация по Силвестър: ${kindLabels[res.kind]}.`;
        const msgEn = `Eigenvalues of the symmetric matrix are $\\lambda_1 = ${fmt(res.lambda1)}$ and $\\lambda_2 = ${fmt(res.lambda2)}$. Sylvester classification: ${kindLabels[res.kind]}.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (viewMode === '3d') {
        ensure3D(res);
      } else {
        dispose3D();
        render2DSvg(res, kindLabels);
      }
    };

    modeBtn?.addEventListener('click', () => {
      viewMode = viewMode === '3d' ? '2d' : '3d';
      if (viewMode === '2d') dispose3D();
      syncButtons();
      update();
    });
    animBtn?.addEventListener('click', () => {
      playing = !playing;
      syncButtons();
      sceneCtrl?.setPlaying(playing);
    });
    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-qf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-qf') || '2,1,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    syncButtons();
    update();

    return () => {
      disposed = true;
      dispose3D();
    };
  }

  if (type === 'improper-3d-lab') {
    const pEl = document.getElementById('mm-imp-p');
    const bEl = document.getElementById('mm-imp-b');
    const animBtn = document.getElementById('mm-imp-anim');
    const formulaEl = document.getElementById('mm-imp-formula');
    const noteEl = document.getElementById('mm-imp-note');
    const stageEl = document.getElementById('mm-imp-stage');

    let disposed = false;
    let sceneCtrl = null;
    let sweeping = false;
    let sweepTimer = null;
    const hintText = isBg ? '3D · Завърти с мишката · r(x) = x^(-p/2)' : '3D · Drag to orbit · r(x) = x^(-p/2)';

    const syncAnimBtn = () => {
      if (!animBtn) return;
      animBtn.classList.toggle('is-playing', sweeping);
      animBtn.textContent = sweeping ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Пусни b → ∞' : '▶ Sweep b → ∞');
    };

    const makeCfg = (res) => ({
      xMin: 1,
      xMax: res.b,
      radiusAt: res.radiusAt,
      disks: 0,
      scaleX: 0.34,
      offsetX: -1.85,
      radiusScale: 1.05,
    });

    const update = () => {
      const res = computeImproperPIntegral(pEl?.value ?? 2.0, bEl?.value ?? 6.0);
      if (formulaEl) {
        const limTex = res.converges ? `\\frac{1}{${(res.p - 1).toFixed(1)}} \\approx ${res.limitArea.toFixed(3)}` : '+\\infty';
        formulaEl.innerHTML = renderMath(
          `$$\\int_1^{${res.b.toFixed(1)}} \\frac{dx}{x^{${res.p.toFixed(1)}}} \\approx ${res.partialArea.toFixed(3)}, \\qquad \\int_1^{\\infty} \\frac{dx}{x^{${res.p.toFixed(1)}}} = ${limTex}$$`
        );
      }
      if (noteEl) {
        const msgBg = res.converges
          ? `При $p = ${res.p.toFixed(1)} > 1$ несобственият интеграл е сходящ. Обемът на 3D тръбата до $b = ${res.b.toFixed(1)}$ е $V(b) \\approx ${res.partialVol.toFixed(2)}$, а границата при $b \\to \\infty$ е $V_{\\infty} \\approx ${res.limitVol.toFixed(2)}$.`
          : `При $p = ${res.p.toFixed(1)} \\le 1$ опашката намалява твърде бавно и интегралът е разходящ: обемът $V(b) \\approx ${res.partialVol.toFixed(2)}$ расте към $+\\infty$.`;
        const msgEn = res.converges
          ? `For $p = ${res.p.toFixed(1)} > 1$ the improper integral converges. The 3D trumpet volume up to $b = ${res.b.toFixed(1)}$ is $V(b) \\approx ${res.partialVol.toFixed(2)}$, approaching the finite ceiling $V_{\\infty} \\approx ${res.limitVol.toFixed(2)}$.`
          : `For $p = ${res.p.toFixed(1)} \\le 1$ the tail decays too slowly and the integral diverges: the volume $V(b) \\approx ${res.partialVol.toFixed(2)}$ climbs toward $+\\infty$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (sceneCtrl) {
        sceneCtrl.update(makeCfg(res));
      }
    };

    const stopSweep = () => {
      sweeping = false;
      if (sweepTimer !== null) {
        clearInterval(sweepTimer);
        sweepTimer = null;
      }
      sceneCtrl?.setPlaying(false);
      syncAnimBtn();
    };

    if (stageEl) {
      stageEl.innerHTML = `<span class="mm-3d-hint">${hintText}</span>`;
      import('./math-3d.js')
        .then(({ mountRevolution3D }) => {
          if (disposed || !stageEl.isConnected) return;
          const res = computeImproperPIntegral(pEl?.value ?? 2.0, bEl?.value ?? 6.0);
          sceneCtrl = mountRevolution3D(stageEl, makeCfg(res));
          sceneCtrl.setPlaying(true);
        })
        .catch(() => {});
    }

    animBtn?.addEventListener('click', () => {
      if (sweeping) {
        stopSweep();
      } else {
        sweeping = true;
        syncAnimBtn();
        sceneCtrl?.setPlaying(true);
        let curB = Number(bEl?.value ?? 2);
        if (curB >= 15.5) curB = 1.5;
        sweepTimer = setInterval(() => {
          if (disposed || !sweeping) return;
          curB += 0.5;
          if (curB > 16) curB = 1.5;
          if (bEl) bEl.value = curB.toFixed(1);
          update();
        }, 180);
      }
    });

    [pEl, bEl].forEach((el) =>
      el?.addEventListener('input', () => {
        if (sweeping) stopSweep();
        update();
      })
    );
    document.querySelectorAll('[data-imp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sweeping) stopSweep();
        const [p, b] = (btn.getAttribute('data-imp') || '2.0,6.0').split(',');
        if (pEl) pEl.value = p;
        if (bEl) bEl.value = b;
        update();
      });
    });
    syncAnimBtn();
    update();

    return () => {
      disposed = true;
      if (sweepTimer !== null) {
        clearInterval(sweepTimer);
        sweepTimer = null;
      }
      if (sceneCtrl) {
        sceneCtrl.dispose();
        sceneCtrl = null;
      }
    };
  }

  if (type === 'ode-flow-lab') {
    const modelEl = document.getElementById('mm-ode-model');
    const kEl = document.getElementById('mm-ode-k');
    const y0El = document.getElementById('mm-ode-y0');
    const animBtn = document.getElementById('mm-ode-anim');
    const formulaEl = document.getElementById('mm-ode-formula');
    const noteEl = document.getElementById('mm-ode-note');
    const canvas = document.getElementById('mm-ode-canvas');

    let playing = true;
    let rafId = null;
    let lastTs = 0;
    let curRes = computeOdeSolution(modelEl?.value ?? 'logistic', kEl?.value ?? 0.9, y0El?.value ?? 0.6);

    // 18 flowing tracer particles distributed across the slope field
    const particles = Array.from({ length: 18 }, (_, i) => ({
      t: (i % 6) * 0.68 + 0.15,
      y: 0.45 + Math.floor(i / 6) * 1.35 + ((i * 0.27) % 0.5),
      trail: [],
    }));

    const syncAnimBtn = () => {
      if (!animBtn) return;
      animBtn.classList.toggle('is-playing', playing);
      animBtn.textContent = playing ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Поток' : '▶ Flow');
    };

    const resetParticles = () => {
      particles.forEach((p, i) => {
        p.t = (i % 6) * 0.66;
        p.y = 0.4 + Math.floor(i / 6) * 1.4 + ((i * 0.31) % 0.6);
        p.trail = [{ t: p.t, y: p.y }];
      });
    };

    const drawCanvas = () => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const W = canvas.width;
      const H = canvas.height;
      const padL = 52;
      const padR = 28;
      const padT = 26;
      const padB = 38;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const tMax = 4.0;
      const yMax = 4.6;
      const toX = (t) => padL + (t / tMax) * plotW;
      const toY = (y) => padT + plotH - (y / yMax) * plotH;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#f8f9fc';
      ctx.fillRect(0, 0, W, H);

      // Subtle gridlines
      ctx.strokeStyle = '#e7eaf2';
      ctx.lineWidth = 1;
      for (let t = 1; t <= 4; t++) {
        const px = toX(t);
        ctx.beginPath();
        ctx.moveTo(px, padT);
        ctx.lineTo(px, padT + plotH);
        ctx.stroke();
      }
      for (let y = 1; y <= 4; y++) {
        const py = toY(y);
        ctx.beginPath();
        ctx.moveTo(padL, py);
        ctx.lineTo(padL + plotW, py);
        ctx.stroke();
      }

      // Equilibrium reference line
      if (curRes.model === 'logistic' || curRes.model === 'cooling') {
        const eqY = curRes.model === 'logistic' ? curRes.K : curRes.Tenv;
        ctx.save();
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = '#9aa1b4';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(padL, toY(eqY));
        ctx.lineTo(padL + plotW, toY(eqY));
        ctx.stroke();
        ctx.restore();
      }

      // Slope field segments with directional tips
      const cols = 15;
      const rows = 9;
      for (let i = 0; i <= cols; i++) {
        const t = (i / cols) * tMax;
        for (let j = 0; j <= rows; j++) {
          const y = 0.25 + (j / rows) * (yMax - 0.5);
          const slope = curRes.slopeAt(t, y);
          const ang = Math.atan(slope * (plotH / yMax) / (plotW / tMax));
          const len = 11;
          const cx = toX(t);
          const cy = toY(y);
          const dx = Math.cos(ang) * len;
          const dy = -Math.sin(ang) * len;
          ctx.strokeStyle = 'rgba(79, 86, 107, 0.36)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(cx - dx * 0.5, cy - dy * 0.5);
          ctx.lineTo(cx + dx * 0.5, cy + dy * 0.5);
          ctx.stroke();
          ctx.fillStyle = 'rgba(79, 86, 107, 0.48)';
          ctx.beginPath();
          ctx.arc(cx + dx * 0.5, cy + dy * 0.5, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Flowing tracer particles
      particles.forEach((p) => {
        if (p.trail.length > 1) {
          ctx.strokeStyle = 'rgba(224, 109, 56, 0.42)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          p.trail.forEach((pt, idx) => {
            const px = toX(pt.t);
            const py = toY(pt.y);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
        }
        if (p.y >= 0 && p.y <= yMax) {
          ctx.fillStyle = '#e06d38';
          ctx.beginPath();
          ctx.arc(toX(p.t), toY(p.y), 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Exact solution curve
      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, plotW, plotH);
      ctx.clip();
      ctx.strokeStyle = '#e06d38';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const t = (i / 120) * tMax;
        const y = curRes.exactAt(t);
        const px = toX(t);
        const py = toY(y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Euler approximation polyline + dots
      ctx.setLineDash([5, 3]);
      ctx.strokeStyle = '#1c1e2a';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      curRes.eulerPts.forEach((pt, idx) => {
        const px = toX(pt.t);
        const py = toY(pt.y);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);
      curRes.eulerPts.forEach((pt) => {
        if (pt.y >= 0 && pt.y <= yMax) {
          ctx.fillStyle = '#1c1e2a';
          ctx.beginPath();
          ctx.arc(toX(pt.t), toY(pt.y), 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();

      // Clean Cartesian axes with arrowheads and labels
      ctx.strokeStyle = '#2d3245';
      ctx.fillStyle = '#2d3245';
      ctx.lineWidth = 1.6;
      // t-axis
      const yAxisBottom = padT + plotH;
      ctx.beginPath();
      ctx.moveTo(padL - 8, yAxisBottom);
      ctx.lineTo(padL + plotW + 12, yAxisBottom);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(padL + plotW + 15, yAxisBottom);
      ctx.lineTo(padL + plotW + 6, yAxisBottom - 4.5);
      ctx.lineTo(padL + plotW + 6, yAxisBottom + 4.5);
      ctx.closePath();
      ctx.fill();
      // y-axis
      ctx.beginPath();
      ctx.moveTo(padL, yAxisBottom + 8);
      ctx.lineTo(padL, padT - 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(padL, padT - 16);
      ctx.lineTo(padL - 4.5, padT - 7);
      ctx.lineTo(padL + 4.5, padT - 7);
      ctx.closePath();
      ctx.fill();

      ctx.font = '700 12px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#2d3245';
      ctx.fillText('t', padL + plotW + 14, yAxisBottom + 16);
      ctx.fillText('y', padL + 8, padT - 6);
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#626778';
      ctx.fillText('O', padL - 15, yAxisBottom + 15);
      for (let t = 1; t <= 4; t++) {
        ctx.fillText(String(t), toX(t) - 3, yAxisBottom + 18);
      }
      for (let y = 1; y <= 4; y++) {
        ctx.fillText(String(y), padL - 18, toY(y) + 4);
      }

      // Initial condition marker (0, y0)
      ctx.fillStyle = '#e06d38';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(toX(0), toY(curRes.y0), 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Legend chips in top-right
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.strokeStyle = '#e3e6ed';
      ctx.lineWidth = 1;
      ctx.fillRect(W - 210, 10, 186, 44);
      ctx.strokeRect(W - 210, 10, 186, 44);
      ctx.fillStyle = '#c45624';
      ctx.font = '700 11px "IBM Plex Mono", monospace';
      ctx.fillText(isBg ? '— Точно решение' : '— Exact solution', W - 198, 28);
      ctx.fillStyle = '#1c1e2a';
      ctx.fillText(isBg ? '-- Метод на Ойлер' : '-- Euler steps', W - 198, 45);
    };

    const update = () => {
      curRes = computeOdeSolution(modelEl?.value ?? 'logistic', kEl?.value ?? 0.9, y0El?.value ?? 0.6);
      if (formulaEl) {
        let eqTex = '';
        if (curRes.model === 'exp') {
          eqTex = `y' = ${curRes.k.toFixed(1)}y, \\qquad y(t) = ${curRes.y0.toFixed(1)}e^{${curRes.k.toFixed(1)}t}`;
        } else if (curRes.model === 'cooling') {
          eqTex = `y' = -${curRes.kPos.toFixed(1)}(y - 1), \\qquad y(t) = 1 + ${(curRes.y0 - 1).toFixed(1)}e^{-${curRes.kPos.toFixed(1)}t}`;
        } else {
          eqTex = `y' = ${curRes.kPos.toFixed(1)}y\\left(1 - \\frac{y}{4}\\right), \\qquad y(0) = ${curRes.y0.toFixed(1)}`;
        }
        formulaEl.innerHTML = renderMath(`$$${eqTex}$$`);
      }
      if (noteEl) {
        const msgBg = `При $t = 4$ точното решение дава $y(4) \\approx ${curRes.exactAt4.toFixed(2)}$, а численият метод на Ойлер ($h = 0.4$) дава $${curRes.eulerAt4.toFixed(2)}$ (отклонение $${curRes.eulerErr.toFixed(2)}$).`;
        const msgEn = `At $t = 4$, the exact solution reaches $y(4) \\approx ${curRes.exactAt4.toFixed(2)}$, while Euler’s method ($h = 0.4$) yields $${curRes.eulerAt4.toFixed(2)}$ (error $${curRes.eulerErr.toFixed(2)}$).`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      resetParticles();
      drawCanvas();
    };

    const stepParticles = (ts) => {
      if (!playing) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      const speed = 0.72;
      particles.forEach((p, idx) => {
        const slope = Math.max(-5, Math.min(5, curRes.slopeAt(p.t, p.y)));
        p.t += dt * speed;
        p.y += slope * dt * speed;
        p.trail.push({ t: p.t, y: p.y });
        if (p.trail.length > 14) p.trail.shift();
        if (p.t > 4.0 || p.y < 0.05 || p.y > 4.55) {
          p.t = 0.02;
          p.y = 0.35 + ((idx * 0.73 + ts * 0.0004) % 3.8);
          p.trail = [{ t: p.t, y: p.y }];
        }
      });
      drawCanvas();
      rafId = requestAnimationFrame(stepParticles);
    };

    animBtn?.addEventListener('click', () => {
      playing = !playing;
      syncAnimBtn();
      if (playing) {
        lastTs = 0;
        rafId = requestAnimationFrame(stepParticles);
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    [modelEl, kEl, y0El].forEach((el) => el?.addEventListener('input', update));
    modelEl?.addEventListener('change', update);
    document.querySelectorAll('[data-ode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, k, y0] = (btn.getAttribute('data-ode') || 'logistic,1.0,0.5').split(',');
        if (modelEl) modelEl.value = m;
        if (kEl) kEl.value = k;
        if (y0El) y0El.value = y0;
        update();
      });
    });

    syncAnimBtn();
    update();
    rafId = requestAnimationFrame(stepParticles);

    return () => {
      playing = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }

  if (type === 'multivar-3d-lab') {
    const surfEl = document.getElementById('mm-mv-surf');
    const xEl = document.getElementById('mm-mv-x');
    const yEl = document.getElementById('mm-mv-y');
    const animBtn = document.getElementById('mm-mv-anim');
    const formulaEl = document.getElementById('mm-mv-formula');
    const noteEl = document.getElementById('mm-mv-note');
    const stageEl = document.getElementById('mm-mv-stage');

    let disposed = false;
    let sceneCtrl = null;
    let playing = true;
    const hintText = isBg ? '3D · Завърти повърхнината · Стрелката е ∇f' : '3D · Orbit surface · Arrow shows ∇f';

    const syncAnimBtn = () => {
      if (!animBtn) return;
      animBtn.classList.toggle('is-playing', playing);
      animBtn.textContent = playing ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Въртене' : '▶ Orbit');
    };

    const makeCfg = (res) => ({
      fn: res.fn,
      grad: res.grad,
      x0: res.x0,
      y0: res.y0,
      range: 1.9,
      zScale: res.surface === 'gaussian' ? 0.65 : 0.68,
      showGradient: true,
    });

    const update = () => {
      const res = computeSurfaceGradient(surfEl?.value ?? 'paraboloid', xEl?.value ?? 0.9, yEl?.value ?? 0.6);
      const surfTexMap = {
        paraboloid: '\\tfrac{1}{2}(x^2 + y^2)',
        saddle: '\\tfrac{1}{2}(x^2 - y^2)',
        gaussian: '2.4\\,e^{-0.45(x^2 + y^2)}',
        wave: '\\sin(1.3x)\\cos(1.3y)',
      };
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$f(x, y) = ${surfTexMap[res.surface]}, \\qquad \\nabla f(${res.x0.toFixed(1)}, ${res.y0.toFixed(1)}) = (${res.fx.toFixed(2)},\\, ${res.fy.toFixed(2)})$$`
        );
      }
      if (noteEl) {
        const msgBg = `Височината в точката е $z_0 = ${res.z0.toFixed(2)}$, а най-стръмният наклон е $\\|\\nabla f\\| = ${res.gradMag.toFixed(2)}$ под ъгъл $${res.angleDeg.toFixed(0)}^\\circ$. Оранжевата плочка показва допирателната равнина.`;
        const msgEn = `Surface height at the point is $z_0 = ${res.z0.toFixed(2)}$, and the steepest slope is $\\|\\nabla f\\| = ${res.gradMag.toFixed(2)}$ at heading $${res.angleDeg.toFixed(0)}^\\circ$. The copper patch marks the tangent plane.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      if (sceneCtrl) {
        sceneCtrl.update(makeCfg(res));
      }
    };

    if (stageEl) {
      stageEl.innerHTML = `<span class="mm-3d-hint">${hintText}</span>`;
      import('./math-3d.js')
        .then(({ mountSurface3D }) => {
          if (disposed || !stageEl.isConnected) return;
          const res = computeSurfaceGradient(surfEl?.value ?? 'paraboloid', xEl?.value ?? 0.9, yEl?.value ?? 0.6);
          sceneCtrl = mountSurface3D(stageEl, makeCfg(res));
          sceneCtrl.setPlaying(playing);
        })
        .catch(() => {});
    }

    animBtn?.addEventListener('click', () => {
      playing = !playing;
      syncAnimBtn();
      sceneCtrl?.setPlaying(playing);
    });
    [surfEl, xEl, yEl].forEach((el) => el?.addEventListener('input', update));
    surfEl?.addEventListener('change', update);
    document.querySelectorAll('[data-mv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [s, x, y] = (btn.getAttribute('data-mv') || 'paraboloid,0.9,0.6').split(',');
        if (surfEl) surfEl.value = s;
        if (xEl) xEl.value = x;
        if (yEl) yEl.value = y;
        update();
      });
    });

    syncAnimBtn();
    update();

    return () => {
      disposed = true;
      if (sceneCtrl) {
        sceneCtrl.dispose();
        sceneCtrl = null;
      }
    };
  }

  if (type === 'fourier-anim-lab') {
    const waveEl = document.getElementById('mm-four-wave');
    const nEl = document.getElementById('mm-four-n');
    const animBtn = document.getElementById('mm-four-anim');
    const formulaEl = document.getElementById('mm-four-formula');
    const noteEl = document.getElementById('mm-four-note');
    const canvas = document.getElementById('mm-four-canvas');

    let playing = true;
    let rafId = null;
    let lastTs = 0;
    let phase = 0.6;
    let curRes = computeFourierWave(waveEl?.value ?? 'square', nEl?.value ?? 5);

    const syncAnimBtn = () => {
      if (!animBtn) return;
      animBtn.classList.toggle('is-playing', playing);
      animBtn.textContent = playing ? (isBg ? '⏸ Пауза' : '⏸ Pause') : (isBg ? '▶ Въртене' : '▶ Play');
    };

    const drawCanvas = () => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#f8f9fc';
      ctx.fillRect(0, 0, W, H);

      const epiCx = 148;
      const epiCy = H * 0.52;
      const ampScale = 72;

      // Clean axes behind epicycles
      ctx.strokeStyle = '#cbd1e0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(28, epiCy);
      ctx.lineTo(268, epiCy);
      ctx.moveTo(epiCx, 28);
      ctx.lineTo(epiCx, H - 22);
      ctx.stroke();

      // Draw rotating epicycles chain
      let x = epiCx;
      let y = epiCy;
      curRes.terms.forEach((term, idx) => {
        const prevX = x;
        const prevY = y;
        const r = Math.abs(term.amp) * ampScale;
        const sign = term.amp >= 0 ? 1 : -1;
        const angle = term.k * phase;
        x += sign * r * Math.cos(angle);
        y -= sign * r * Math.sin(angle);

        ctx.strokeStyle = idx === 0 ? 'rgba(28, 30, 42, 0.28)' : 'rgba(224, 109, 56, 0.34)';
        ctx.lineWidth = idx === 0 ? 1.5 : 1.1;
        ctx.beginPath();
        ctx.arc(prevX, prevY, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = idx === 0 ? '#1c1e2a' : '#e06d38';
        ctx.lineWidth = idx === 0 ? 2.2 : 1.6;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(x, y);
        ctx.stroke();
      });

      // Tip dot on epicycle chain
      ctx.fillStyle = '#e06d38';
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Right panel: synthesized wave on clean arrowed axes
      const waveLeft = 304;
      const waveRight = W - 26;
      const waveW = waveRight - waveLeft;

      // Dashed horizontal projector from epicycle tip to wave start
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#c45624';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(waveLeft, y);
      ctx.stroke();
      ctx.restore();

      // Wave axes with arrowheads
      ctx.strokeStyle = '#2d3245';
      ctx.fillStyle = '#2d3245';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(waveLeft - 6, epiCy);
      ctx.lineTo(waveRight + 6, epiCy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(waveRight + 10, epiCy);
      ctx.lineTo(waveRight + 2, epiCy - 4);
      ctx.lineTo(waveRight + 2, epiCy + 4);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(waveLeft, H - 24);
      ctx.lineTo(waveLeft, 24);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(waveLeft, 19);
      ctx.lineTo(waveLeft - 4, 27);
      ctx.lineTo(waveLeft + 4, 27);
      ctx.closePath();
      ctx.fill();

      ctx.font = '700 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#2d3245';
      ctx.fillText('t', waveRight + 5, epiCy + 16);
      ctx.fillText('S_N', waveLeft + 7, 29);

      // Ideal target wave (dashed slate)
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(79, 86, 107, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const samples = 220;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const theta = phase - u * 2 * Math.PI;
        const px = waveLeft + u * waveW;
        const py = epiCy - curRes.targetAt(theta) * ampScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Synthesized Fourier partial sum curve (bold copper)
      ctx.strokeStyle = '#e06d38';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const theta = phase - u * 2 * Math.PI;
        const px = waveLeft + u * waveW;
        const py = epiCy - curRes.evalAt(theta) * ampScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Leading crest dot
      ctx.fillStyle = '#e06d38';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(waveLeft, y, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Panel headers
      ctx.font = '700 11px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#4f566b';
      ctx.fillText(isBg ? `ЕПИЦИКЛИ (${curRes.harmonics})` : `EPICYCLES (${curRes.harmonics})`, 32, 22);
      ctx.fillStyle = '#c45624';
      ctx.fillText(
        isBg ? `СИНТЕЗ НА ФУРИЕ (${curRes.energyPct.toFixed(1)}% енергия)` : `FOURIER SYNTHESIS (${curRes.energyPct.toFixed(1)}% energy)`,
        waveLeft + 46,
        22
      );
    };

    const update = () => {
      curRes = computeFourierWave(waveEl?.value ?? 'square', nEl?.value ?? 5);
      if (formulaEl) {
        const previewTerms = curRes.terms
          .slice(0, 3)
          .map((item, idx) => {
            const absA = Math.abs(item.amp).toFixed(2);
            const sign = idx === 0 ? (item.amp < 0 ? '-' : '') : item.amp < 0 ? ' - ' : ' + ';
            const freq = item.k === 1 ? 'x' : `${item.k}x`;
            return `${sign}${absA}\\sin(${freq})`;
          })
          .join('');
        const dots = curRes.harmonics > 3 ? ' + \\cdots' : '';
        formulaEl.innerHTML = renderMath(`$$S_{${curRes.harmonics}}(x) = ${previewTerms}${dots}$$`);
      }
      if (noteEl) {
        const maxFreq = curRes.terms[curRes.terms.length - 1]?.k ?? 1;
        const msgBg = `Включени са $${curRes.harmonics}$ хармоници (до честота $${maxFreq}\\omega$), които улавят $${curRes.energyPct.toFixed(1)}\\%$ от енергията на идеалната вълна по Парсевал.`;
        const msgEn = `Summing $${curRes.harmonics}$ harmonics (up to frequency $${maxFreq}\\omega$) captures $${curRes.energyPct.toFixed(1)}\\%$ of the ideal wave’s Parseval energy.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
      drawCanvas();
    };

    const tick = (ts) => {
      if (!playing) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      phase = (phase + dt * 1.45) % (Math.PI * 2);
      drawCanvas();
      rafId = requestAnimationFrame(tick);
    };

    animBtn?.addEventListener('click', () => {
      playing = !playing;
      syncAnimBtn();
      if (playing) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    [waveEl, nEl].forEach((el) => el?.addEventListener('input', update));
    waveEl?.addEventListener('change', update);
    document.querySelectorAll('[data-four]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [w, n] = (btn.getAttribute('data-four') || 'square,5').split(',');
        if (waveEl) waveEl.value = w;
        if (nEl) nEl.value = n;
        update();
      });
    });

    syncAnimBtn();
    update();
    rafId = requestAnimationFrame(tick);

    return () => {
      playing = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }

  bindDiscreteInteractiveLab(type, lang, renderMath, renderLabNote);
  bindDiscrete2InteractiveLab(type, lang, renderMath, renderLabNote);
  bindAbstractAlgebraInteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompletenessInteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness2InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness3InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness4InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness5InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness6InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness7InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness8InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness9InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness10InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness11InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness12InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness13InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness14InteractiveLab(type, lang, renderMath, renderLabNote);
  bindCompleteness15InteractiveLab(type, lang, renderMath, renderLabNote);
  return bindMatrixProductLab(type, lang, renderMath, renderLabNote);
}
